import { LogStore } from './log-store';
import { Problem } from '../controller/problem';
import type { RideEvent, RideInfo, RideRows } from '../ride/ride';

// Rides, with all positions. Nothing of this leaves the device by itself.
export class RideStore extends LogStore<RideInfo, RideEvent, RideRows> {
    constructor() {
        super('revvia-rides', 'rows', 'revvia-ride-');
    }

    // The number of a chunk is how many rows there are with it. When a ride from a
    // file was removed meanwhile, this fails, or only the rest would come back.
    async append(info: RideInfo, rows: RideRows, events: RideEvent[]) {
        const isStored = await this._append(
            {
                chunk: rows.samples.length || rows.fixes.length ? rows : null,
                count: info.rows,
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
