import { LogStore } from './log-store';
import type { RecordingEvent, RecordingInfo } from '../recording/recording';

// What is stored at once
export interface RecordingPart {
    events: RecordingEvent[];
    frames: Uint8Array | null;
    info: RecordingInfo;
}

const CLAIM_TIME = 300;
// With the kind of adapter, while some tab uses it
const SOURCE_LOCK_NAME = 'revvia-source-';

// Recordings of the CAN bus. A chunk is what FrameBuffer makes, and its number is
// how many frames there are with it.
export class RecordingStore extends LogStore<
    RecordingInfo,
    RecordingEvent,
    Uint8Array
> {
    constructor() {
        super('revvia-recordings', 'frames', 'revvia-recording-');
    }

    async append({ events, frames, info }: RecordingPart) {
        await this._append({
            chunk: frames?.length ? frames : null,
            count: info.frames,
            events,
            info,
        });
    }

    // Makes sure that only one tab uses this kind of adapter. Returns a function to
    // give it back, or null when another tab has it. Waits a moment, because one
    // that was given back isn't free right away.
    claim(kind: string) {
        const abort = new AbortController();
        const timer = setTimeout(() => abort.abort(), CLAIM_TIME);

        return new Promise<(() => void) | null>((resolve) => {
            if (!navigator.locks) {
                resolve(() => {});

                return;
            }

            navigator.locks
                .request(
                    `${SOURCE_LOCK_NAME}${kind}`,
                    { signal: abort.signal },
                    () => new Promise<void>((release) => resolve(release))
                )
                .catch(() => resolve(null));
        }).finally(() => clearTimeout(timer));
    }
}
