import { LogStore } from './log-store';
import { Problem } from '../controller/problem';
import type { RideChunk, RideEvent, RideInfo } from '../ride/ride';

// Rides, with all positions. Nothing of this leaves the device by itself.
export class RideStore extends LogStore<RideInfo, RideEvent, RideChunk> {
    constructor() {
        super('revvia-rides', 'rows', 'revvia-ride-');
    }

    // The number of a chunk is how much of everything there is with it. When a ride from a
    // file was removed meanwhile, this fails, or only the rest would come back.
    async append(info: RideInfo, chunk: RideChunk, events: RideEvent[]) {
        const isStored = await this._append(
            {
                chunk:
                    chunk.samples.length ||
                    chunk.fixes.length ||
                    chunk.messages?.length ||
                    chunk.frames?.length
                        ? chunk
                        : null,
                count: info.rows + (info.messages ?? 0) + (info.frames ?? 0),
                events,
                info,
            },
            info.imported
        );

        if (!isStored) {
            throw new Problem('rideOpening', 'REV_6508 It is gone');
        }
    }
}
