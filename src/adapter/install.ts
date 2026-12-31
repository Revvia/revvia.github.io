import type * as Esptool from './esptool';
import type { ESP32S3ROM } from '@espressif/esptool-js/lib/targets/esp32s3.js';
import { errorName, Problem } from '../controller/problem';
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
const CLOSE_TIME = 5000;
// It takes about 10 s. Without this, a chip that takes no more data would be waited for
// forever, because sending has no time limit of its own.
const INSTALL_TIME = 180000;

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
    // In ms, for everything
    timeLimit?: number;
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

    // The AtomS3R looks alike and also has 8 MB of flash, but other pins. It has a
    // chip with more RAM in another package.
    const rom = loader.chip as ESP32S3ROM;
    const packageNumber = await rom.getPkgVersion(loader);
    const extraRam = await rom.getPsramCap(loader);

    if (packageNumber || extraRam) {
        throw new Problem(
            'installOtherBoard',
            `REV_7211 Another board: package ${packageNumber}, RAM ${extraRam}`
        );
    }
};

const connect = async (loader: Esptool.ESPLoader) => {
    try {
        await loader.detectChip();
    } catch (error) {
        // This page has it open already, or the system refused to open it.
        if (
            ['InvalidStateError', 'NetworkError'].includes(
                errorName(error) ?? ''
            )
        ) {
            throw new Problem('installInUse', `REV_7206 ${error}`);
        }

        // A chip that the library doesn't know
        const isOther = /Unexpected chip/i.test(`${error}`);

        throw isOther
            ? new Problem('installOtherBoard', `REV_7215 ${error}`)
            : new Problem('installConnect', `REV_7207 ${error}`);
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
    timeLimit = INSTALL_TIME,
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
    let isWriting = false;
    // It doesn't matter when this fails, because the button does it too.
    const restart = () =>
        loader
            .after('hard_reset', false)
            .catch((error) => log(`Restarting failed: ${error}`));

    const steps = async () => {
        onStep('connecting');
        await connect(loader);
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

        onStep('writing');
        isWriting = true;
        // Also reads back the hash of what was written, and rejects when it differs.
        await loader.writeFlash({
            compress: true,
            eraseAll: false,
            fileArray: [{ address: 0, data: firmware }],
            flashFreq: 'keep',
            flashMode: 'keep',
            flashSize: 'keep',
            reportProgress: (_file, written, total) =>
                onProgress(written / total),
        });
        isWriting = false;
        onStep('restarting');
        await restart();
    };

    try {
        await within(steps(), timeLimit, () => new Error('It took too long'));
    } catch (error) {
        log(`Installing failed: ${error}`);

        if (isWriting) {
            throw new Problem('installIncomplete', `REV_7209 ${error}`);
        }

        // Nothing was changed, so its own program can go on.
        if (isConnected) {
            await restart();
        }

        throw error instanceof Problem
            ? error
            : new Problem('installConnect', `REV_7210 ${error}`);
    } finally {
        // Fails when the adapter was unplugged.
        await within(
            transport.disconnect(),
            CLOSE_TIME,
            () => new Error('Closing took too long')
        ).catch((error) => log(`Closing the port failed: ${error}`));
    }
};
