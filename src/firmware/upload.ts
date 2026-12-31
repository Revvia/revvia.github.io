import { FirmwareImage } from './image';
import { Observable } from 'rxjs';
import { Problem } from '../controller/problem';

// Gives a firmware file to the blue adapter. It stores the whole file, and then sends
// it to the controller by itself. So until the last part, the controller isn't
// involved, and stopping is harmless. See docs/firmware.md.
//
// The messages are exactly the ones of Votol's program in a recorded update.

const SOH = 0x01;
const STX = 0x02;
const EOT = 0x04;
const ACK = 0x06;
const CANCEL = 0x18;
const ASK = 0x43;
const DONE = 0x44;

const BIG = 1024;
const SMALL = 128;
const FILLER = 0x1a;
// The adapter ignores it. The name of the user's file is nobody's business.
const NAME = 'votol.bin';

const ascii = (text: string) => [...text].map((x) => x.charCodeAt(0));

// "BLOOD" with its envelope. In a controller that is connected directly, this starts
// an update as well, but such a controller needs other firmware. So it may only go to
// the blue adapter.
const START_MESSAGE = [
    ...[0xc9, 0x14, 0x02],
    ...ascii('BLOOD'),
    ...new Array<number>(14).fill(0),
    ...[0x95, 0x0d],
];

// CRC-16/XMODEM
const blockCrc = (bytes: readonly number[]) =>
    bytes.reduce((crc, byte) => {
        let next = crc ^ (byte << 8);

        for (let i = 0; i < 8; i += 1) {
            next = next & 0x8000 ? (next << 1) ^ 0x1021 : next << 1;
        }

        return next & 0xffff;
    }, 0);

// Like YMODEM, but with the low byte of the CRC first
const block = (
    number: number,
    size: typeof BIG | typeof SMALL,
    data: readonly number[],
    filler: number
) => {
    const filled = [
        ...data,
        ...new Array<number>(size - data.length).fill(filler),
    ];
    const crc = blockCrc(filled);

    return [
        size === BIG ? STX : SOH,
        number,
        ~number & 0xff,
        ...filled,
        crc & 0xff,
        crc >> 8,
    ];
};

const makeParts = (file: Uint8Array) => {
    const blocks: number[][] = [];

    // The last block has only filler in it. Votol's program sends it, too, and the
    // adapter cuts it off.
    for (let at = 0, n = 1; at < file.length + BIG; at += BIG, n += 1) {
        blocks.push(block(n, BIG, [...file.slice(at, at + BIG)], FILLER));
    }

    return [
        START_MESSAGE,
        block(0, SMALL, [...ascii(NAME), 0, ...ascii(`${file.length}`)], 0),
        ...blocks,
        [EOT],
        [EOT],
        block(0, SMALL, [], 0),
    ];
};

// What is sent for one update, part by part. MessageService sends nothing else that has
// to do with firmware.
export class FirmwareOrder {
    readonly #parts: number[][];
    #next = 0;
    #isCancelled = false;

    constructor(image: FirmwareImage) {
        this.#parts = makeParts(image.bytes());
    }

    get count() {
        return this.#parts.length;
    }

    // The last part was taken. From then on, the adapter may be updating the controller.
    get isComplete() {
        return this.#next === this.#parts.length;
    }

    // There is no way back, so nothing is sent twice.
    static take(order: FirmwareOrder) {
        if (order.isComplete || order.#isCancelled) {
            throw new Error('REV_4805 Everything was sent');
        }

        order.#next += 1;

        return Uint8Array.from(order.#parts[order.#next - 1]);
    }

    // The message that ends it early
    static cancel(order: FirmwareOrder) {
        if (order.isComplete || order.#isCancelled) {
            throw new Error('REV_4806 Too late to cancel');
        }

        order.#isCancelled = true;

        return Uint8Array.of(CANCEL, CANCEL);
    }
}

export interface UploadPort {
    cancel(order: FirmwareOrder): Promise<void>;
    // Everything that arrives
    raw: Observable<Uint8Array>;
    send(order: FirmwareOrder): Promise<void>;
}

export interface UploadOptions {
    isCancelled(): boolean;
    // After each part, from 0 to 1
    progress(part: number): void;
    // For each answer, in milliseconds
    timeout: number;
}

// The bytes of the adapter, one after the other
class Answers {
    private readonly _bytes: number[] = [];
    private _wake = () => {};

    add(bytes: Uint8Array) {
        this._bytes.push(...bytes);
        this._wake();
    }

    // Null when nothing came in time
    async next(ms: number): Promise<number | null> {
        if (!this._bytes.length) {
            await new Promise<void>((resolve) => {
                const timer = setTimeout(resolve, ms);
                this._wake = () => {
                    clearTimeout(timer);
                    resolve();
                };
            });
        }

        return this._bytes.shift() ?? null;
    }
}

// Resolves to true when the adapter has the file, and to false when the user cancelled
// it. When this rejects and the order isn't complete, the controller got nothing.
export const storeInAdapter = async (
    order: FirmwareOrder,
    port: UploadPort,
    { isCancelled, progress, timeout }: UploadOptions
): Promise<boolean> => {
    const answers = new Answers();
    const subscription = port.raw.subscribe((bytes) => answers.add(bytes));
    let sent = 0;
    const send = async () => {
        await port.send(order);
        sent += 1;
        progress(sent / order.count);
    };
    const expect = async (wanted: number) => {
        const end = performance.now() + timeout;
        let answer: number | null;

        // It asks again and again while it waits, so a letter C can be older than what
        // it was sent.
        do {
            answer = await answers.next(Math.max(0, end - performance.now()));
        } while (answer === ASK && wanted !== ASK);

        if (answer !== wanted) {
            throw new Problem(
                'firmwareRefused',
                `REV_4807 Part ${sent} of ${order.count}, answer ${answer}`
            );
        }
    };

    try {
        await send();
        await expect(ASK);

        while (!order.isComplete) {
            if (isCancelled()) {
                await port.cancel(order);
                // Until then, it doesn't listen to anything else.
                await answers.next(timeout);

                return false;
            }

            await send();
            await expect(ACK);

            if (sent === 2) {
                // After the header, it asks for the file.
                await expect(ASK);
            }
        }

        await expect(DONE);

        return true;
    } catch (error) {
        if (!order.isComplete) {
            // It may wait for more. It also gives up by itself, after some seconds.
            await port.cancel(order).catch(() => {});
        }

        throw error;
    } finally {
        subscription.unsubscribe();
    }
};
