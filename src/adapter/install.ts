import type * as Esptool from './esptool';
import type { ESP32S3ROM } from '@espressif/esptool-js/lib/targets/esp32s3.js';
import { Problem } from '../controller/problem';
import { usbId } from '../services/usb-serial-port';
import { within } from '../controller/async';

// The serial port that is built into the ESP32-S3. The blue adapter (1a86:55d8) and
// USB CAN adapters (such as 16d0:117e) have other numbers, so they are never opened.
export const ADAPTER_USB = { usbProductId: 0x1001, usbVendorId: 0x303a };
const CHIP = 'ESP32-S3';
const FLASH = '8MB';
// USB has its own speed. When both of esptool's are the same, it doesn't open the port
// a second time.
const BAUD_RATE = 115200;
// In ms. Installing takes about 10 s. The library has no time limit for sending, so a
// chip that takes no more data would be waited for forever.
const TIMING = { close: 5000, prepare: 30000, write: 120000 };

export type InstallStep = 'connecting' | 'checking' | 'writing' | 'restarting';

export interface InstallOptions {
    esptool: Pick<typeof Esptool, 'ESPLoader' | 'Transport'>;
    // Everything from address 0 on, already checked
    firmware: Uint8Array;
    log: (message: string) => void;
    // How much is written, from 0 to 1
    onProgress: (part: number) => void;
    onStep: (step: InstallStep) => void;
    port: SerialPort;
    timing?: typeof TIMING;
}

export const assertAdapterPort = (port: Pick<SerialPort, 'getInfo'>) => {
    const { usbProductId, usbVendorId } = port.getInfo();

    if (
        usbProductId !== ADAPTER_USB.usbProductId ||
        usbVendorId !== ADAPTER_USB.usbVendorId
    ) {
        throw new Problem(
            'installOtherDevice',
            `REV_7203 Not an ESP32-S3: ${usbId(usbVendorId, usbProductId)}`
        );
    }
};

// Other boards have the same USB numbers. Reads only.
const assertBoard = async (loader: Esptool.ESPLoader) => {
    const chip = loader.chip.CHIP_NAME;

    if (chip !== CHIP) {
        throw new Problem('installOtherBoard', `REV_7204 The chip is ${chip}`);
    }

    // Somebody locked it for their own programs. Ours could not start there.
    const { flags, flashCryptCnt, parsedFlags } =
        await loader.getSecurityInfo();

    if (
        loader.secureDownloadMode ||
        parsedFlags.SECURE_BOOT_EN ||
        flashCryptCnt
    ) {
        throw new Problem(
            'installOtherBoard',
            `REV_7205 The chip is locked: ${flags} ${flashCryptCnt}`
        );
    }

    // The AtomS3-Lite has 8 MB of flash in its chip (1) and no extra RAM. The AtomS3R
    // looks alike, but has a chip in another package, with RAM and other pins.
    const rom = loader.chip as ESP32S3ROM;
    const flash = await rom.getFlashCap(loader);
    const packageNumber = await rom.getPkgVersion(loader);
    const ram = await rom.getPsramCap(loader);

    if (flash !== 1 || packageNumber || ram) {
        throw new Problem(
            'installOtherBoard',
            `REV_7211 Another board: ${flash}, ${packageNumber}, ${ram}`
        );
    }
};

// Installs over the loader that is built into the chip. That one can't be overwritten,
// so an installation that failed can always be repeated. Rejects with a Problem.
export const install = async ({
    esptool,
    firmware,
    log,
    onProgress,
    onStep,
    port,
    timing = TIMING,
}: InstallOptions) => {
    assertAdapterPort(port);
    const transport = new esptool.Transport(port);
    const loader = new esptool.ESPLoader({
        baudrate: BAUD_RATE,
        romBaudrate: BAUD_RATE,
        terminal: { clean() {}, write: log, writeLine: log },
        transport,
    });
    let isConnected = false;
    // What takes too long can't be stopped, but it must not do anything any more.
    let isOver = false;
    let isOpening = false;
    let isWriting = false;
    const inTime = <T>(promise: Promise<T>, ms: number) =>
        within(promise, ms, () => new Error('It took too long'));
    const ignore = (what: string, promise: Promise<void>) =>
        inTime(promise, timing.close).catch((error) =>
            log(`${what} failed: ${error}`)
        );
    // The button does the same, so it doesn't matter when this fails.
    const restart = () =>
        ignore('Restarting', loader.after('hard_reset', false));
    const assertGoesOn = () => {
        if (isOver) {
            throw new Error('Given up already');
        }
    };

    const open = transport.connect.bind(transport);

    // The library opens the port, and maybe a second time.
    transport.connect = async (...options) => {
        assertGoesOn();
        isOpening = true;
        await open(...options);
        isOpening = false;

        if (isOver) {
            await transport.disconnect();
            assertGoesOn();
        }
    };

    // Changes nothing in the flash
    const prepare = async () => {
        await loader.detectChip();
        assertGoesOn();
        isConnected = true;
        onStep('checking');
        await assertBoard(loader);
        // A small program in the chip's RAM, which writes faster and can compare
        await loader.runStub();
        const flash = await loader.detectFlashSize();

        if (flash !== FLASH) {
            throw new Problem(
                'installOtherBoard',
                `REV_7208 The size of the flash is ${flash}`
            );
        }
    };

    try {
        onStep('connecting');
        await inTime(prepare(), timing.prepare);
        onStep('writing');
        isWriting = true;
        // Also reads back the hash of what was written, and rejects when it differs.
        await inTime(
            loader.writeFlash({
                compress: true,
                eraseAll: false,
                fileArray: [{ address: 0, data: firmware }],
                flashFreq: 'keep',
                flashMode: 'keep',
                flashSize: 'keep',
                reportProgress: (_file, written, total) =>
                    !isOver && onProgress(written / total),
            }),
            timing.write
        );
        onStep('restarting');
        await restart();
    } catch (error) {
        isOver = true;
        log(`Installing failed: ${error}`);

        if (isWriting) {
            throw new Problem('installIncomplete', `REV_7209 ${error}`);
        }

        // Nothing was changed, so its own program can go on.
        if (isConnected) {
            await restart();
        }

        if (error instanceof Problem) {
            throw error;
        }

        if (isOpening) {
            throw new Problem('installInUse', `REV_7206 ${error}`);
        }

        // A chip that the library doesn't know
        throw /Unexpected chip/i.test(`${error}`)
            ? new Problem('installOtherBoard', `REV_7215 ${error}`)
            : new Problem('installConnect', `REV_7207 ${error}`);
    } finally {
        isOver = true;
        // Fails when the adapter was unplugged.
        await ignore('Closing the port', transport.disconnect());
    }
};
