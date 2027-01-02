import { FRAME_BYTES, OWN } from '../recording/frames';
import { Problem } from '../controller/problem';
import type { RideCan } from './ride';

// The CAN messages in a ride file: compressed with gzip, and then base64. That is about
// a fifth of what readable lines need, so a ride of several hours fits into one file.

// For base64, which makes 4 letters of 3 bytes
const TEXT_PART = 24576;
// What is stored at once
const STORED_PART = 5000 * FRAME_BYTES;

// Cuts a stream into parts of this size. Only the last one can be shorter.
const inParts = async (
    stream: ReadableStream<Uint8Array>,
    size: number,
    action: (part: Uint8Array) => unknown
) => {
    const reader = stream.getReader();
    let part = new Uint8Array(size);
    let length = 0;

    try {
        for (;;) {
            const { done, value } = await reader.read();

            if (done) {
                break;
            }

            for (let at = 0; at < value.length;) {
                const some = value.subarray(at, at + size - length);
                part.set(some, length);
                length += some.length;
                at += some.length;

                if (length === size) {
                    await action(part);
                    part = new Uint8Array(size);
                    length = 0;
                }
            }
        }

        if (length) {
            await action(part.slice(0, length));
        }
    } finally {
        // After an error, nobody reads the rest.
        reader.cancel().catch(() => {});
    }
};

// "give" has to pass on all frames, one part after the other.
export const packFrames = async (
    give: (add: (frames: Uint8Array) => Promise<void>) => Promise<unknown>
) => {
    const { readable, writable } = new CompressionStream('gzip');
    const writer = writable.getWriter();
    const texts: string[] = [];
    const write = async () => {
        try {
            await give((frames) => writer.write(frames.slice()));
            await writer.close();
        } catch (error) {
            // Or reading would wait forever.
            await writer.abort(error).catch(() => {});
            throw error;
        }
    };
    await Promise.all([
        write(),
        inParts(readable, TEXT_PART, (part) => {
            texts.push(btoa(String.fromCharCode(...part)));
        }),
    ]);

    return texts.join('');
};

const invalid = (what: string) =>
    new Problem('rideFile', `REV_6509 Not valid in the CAN messages: ${what}`);

const checkFrames = (frames: Uint8Array, clocks: number) => {
    const view = new DataView(frames.buffer, frames.byteOffset, frames.length);

    for (let at = 0; at < frames.length; at += FRAME_BYTES) {
        const time = view.getFloat64(at);

        if (
            !(time >= 0 && time <= Number.MAX_SAFE_INTEGER) ||
            view.getUint16(at + 12) >= clocks ||
            (view.getUint8(at + 14) & ~OWN) > 15 ||
            view.getUint8(at + 15) > 8
        ) {
            throw invalid('a message');
        }
    }
};

// The file can be from anybody. Gives its frames in parts, so that they are never all in
// memory, also when a small file has very many.
export const unpackFrames = async (
    { clocks, count, packed }: RideCan,
    action: (frames: Uint8Array) => Promise<unknown>
) => {
    let found = 0;

    try {
        const bytes = Uint8Array.from(atob(packed), (x) => x.charCodeAt(0));
        const stream = new Blob([bytes])
            .stream()
            .pipeThrough(new DecompressionStream('gzip'));
        await inParts(stream, STORED_PART, async (part) => {
            found += part.length / FRAME_BYTES;

            if (found > count || !Number.isInteger(found)) {
                throw invalid('their number');
            }

            checkFrames(part, clocks.length);
            await action(part);
        });
    } catch (error) {
        throw error instanceof Problem ? error : invalid(`${error}`);
    }

    if (found !== count) {
        throw invalid('their number');
    }
};
