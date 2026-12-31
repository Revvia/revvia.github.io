import { createHash } from 'node:crypto';
import { inflateSync } from 'node:zlib';

// An imitated ESP32-S3 on its built-in USB: the loader in the chip, and the small
// program that esptool puts into its RAM. The commands are those of Espressif's
// serial protocol.
const EFUSE = 0x60007044;
const SPI = 0x60002000;
const REVERSE_ESCAPES: Record<number, number> = { 0xdc: 0xc0, 0xdd: 0xdb };

export const FLASH_BYTES = 8 * 1024 * 1024;

export class Esp32Device extends EventTarget {
    chipId = 9;
    // The third byte of the flash's answer: 0x17 is 8 MB.
    flashSize = 0x17;
    flash = Buffer.alloc(FLASH_BYTES, 0x5a);
    flashCrypt = 0;
    // Everything that was sent, as numbers of commands
    commands: number[] = [];
    // 1 is 8 MB inside of the chip.
    flashInChip = 1;
    // Changes one byte in the flash after writing
    isFaulty = false;
    isOpen = false;
    // Never answers
    isSilent = false;
    // What setting the signals does, once the port is open
    onSignals: () => Promise<void> = async () => {};
    // Flags of the security information, 1 is secure boot and 4 secure download mode
    securityFlags = 0;
    // Takes no more data after this many blocks, without an answer
    stallAfter = Infinity;
    locks = 0;
    // 0 is the ESP32-S3 alone, 1 is the ESP32-S3-PICO-1 of the AtomS3R.
    packageNumber = 0;
    psram = 0;
    signals: SerialOutputSignals[] = [];
    // Unplugged after this many blocks
    unplugAfter = Infinity;
    readable: ReadableStream<Uint8Array> | null = null;
    writable: WritableStream<Uint8Array> | null = null;
    usb: SerialPortInfo = { usbProductId: 0x1001, usbVendorId: 0x303a };
    private _blocks: Buffer[] = [];
    private _controller: ReadableStreamDefaultController<Uint8Array> | null =
        null;
    private _input: number[] = [];
    private _registers = new Map<number, number>();
    private _start = { address: 0, size: 0 };
    private _stub = false;

    async close() {
        this.isOpen = false;
        this.readable = null;
        this.writable = null;
    }

    getInfo() {
        return this.usb;
    }

    async open() {
        if (this.isOpen) {
            throw new DOMException('Already open', 'InvalidStateError');
        }

        this.isOpen = true;
        this.readable = new ReadableStream({
            start: (controller) => void (this._controller = controller),
        });
        this.writable = new WritableStream({
            write: (bytes) =>
                this._blocks.length >= this.stallAfter
                    ? new Promise<void>(() => {})
                    : this._receive(bytes),
        });
    }

    async setSignals(signals: SerialOutputSignals) {
        this.signals.push(signals);
        await this.onSignals();

        // What the loader says after a reset, before anybody asks
        if (signals.requestToSend === false) {
            this._controller?.enqueue(
                Buffer.from('ESP-ROM:esp32s3\r\nwaiting for download\r\n')
            );
        }
    }

    // The loader answers with one more status byte pair than there is data.
    private _answer(op: number, value = 0, data: number[] = [], status = 0) {
        const body = [...data, status, 0];
        const packet = Buffer.alloc(8 + body.length);
        packet[0] = 1;
        packet[1] = op;
        packet.writeUInt16LE(body.length, 2);
        packet.writeUInt32LE(value >>> 0, 4);
        packet.set(body, 8);
        this._send(packet);
    }

    private _handle(packet: Buffer) {
        const op = packet[1];
        const data = packet.subarray(8);
        const word = (index: number) => data.readUInt32LE(index * 4);
        this.commands.push(op);

        if (this.isSilent) {
            return;
        }

        switch (op) {
            case 0x08:
                // The program in RAM would answer with 0.
                this._stub = false;

                for (let i = 0; i < 8; i += 1) {
                    this._answer(op, 0x20120707);
                }

                return;
            case 0x14: {
                const info = Buffer.alloc(20);
                info.writeUInt32LE(this.securityFlags, 0);
                info[4] = this.flashCrypt;
                info.writeUInt32LE(this.chipId, 12);
                this._answer(op, 0, [...info]);

                return;
            }
            case 0x0a:
                this._answer(op, this._read(word(0)));

                return;
            case 0x09:
                this._registers.set(word(0), word(1));
                // A command for the flash: the answer to "who are you"
                if (word(0) === SPI) {
                    this._registers.set(SPI, 0);
                    this._registers.set(
                        SPI + 0x58,
                        0x4020 | (this.flashSize << 16)
                    );
                }

                this._answer(op);

                return;
            case 0x06:
                this._answer(op);
                this._stub = true;
                this._send(Buffer.from('OHAI'));

                return;
            case 0x10:
                this._start = { address: word(3), size: word(0) };
                this._blocks = [];
                this._answer(op);

                return;
            case 0x11: {
                const block = data.subarray(16);
                const checksum = block.reduce((sum, x) => sum ^ x, 0xef);

                if (this._blocks.length >= this.unplugAfter) {
                    this._unplug();

                    return;
                }

                this._blocks.push(Buffer.from(block));
                this._answer(
                    op,
                    0,
                    [],
                    checksum === packet.readUInt32LE(4) ? 0 : 1
                );

                return;
            }
            case 0x12:
                this._store();
                this._answer(op);

                return;
            case 0x13:
                this._answer(op, 0, [
                    ...createHash('md5')
                        .update(this.flash.subarray(word(0), word(0) + word(1)))
                        .digest(),
                ]);

                return;
            case 0x05:
            case 0x07:
                this._answer(op);

                return;
            default:
                throw new Error(`Unexpected command ${op.toString(16)}`);
        }
    }

    private _read(address: number) {
        if (address === EFUSE + 12) {
            return (this.packageNumber << 21) | (this.flashInChip << 27);
        }

        if (address === EFUSE + 16) {
            return this.psram << 3;
        }

        return this._registers.get(address) ?? 0;
    }

    private _receive(bytes: Uint8Array) {
        for (const byte of bytes) {
            if (byte !== 0xc0) {
                this._input.push(byte);
                continue;
            }

            const packet: number[] = [];

            for (let i = 0; i < this._input.length; i += 1) {
                packet.push(
                    this._input[i] === 0xdb
                        ? REVERSE_ESCAPES[this._input[(i += 1)]]
                        : this._input[i]
                );
            }

            this._input = [];

            if (packet.length) {
                this._handle(Buffer.from(packet));
            }
        }
    }

    private _send(packet: Buffer) {
        const escaped = [...packet].flatMap((x) =>
            x === 0xc0 ? [0xdb, 0xdc] : x === 0xdb ? [0xdb, 0xdd] : [x]
        );
        this._controller?.enqueue(Uint8Array.from([0xc0, ...escaped, 0xc0]));
    }

    private _store() {
        if (!this._stub) {
            throw new Error('Only the program in RAM is imitated for writing');
        }

        const { address, size } = this._start;
        const data = inflateSync(Buffer.concat(this._blocks));

        if (data.length !== size) {
            throw new Error(`${data.length} bytes instead of ${size}`);
        }

        // The flash can only be erased in parts of this size.
        const end = Math.ceil((address + size) / 0x1000) * 0x1000;
        this.flash.fill(0xff, address, end);
        this.flash.set(data, address);

        if (this.isFaulty) {
            this.flash[address + 0x12345] ^= 1;
        }
    }

    private _unplug() {
        this._controller?.error(
            new DOMException('The device has been lost.', 'NetworkError')
        );
        this.readable = null;
        this.writable = null;
    }
}
