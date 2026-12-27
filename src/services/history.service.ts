import { BehaviorSubject } from 'rxjs';
import { ControllerService } from './controller.service';
import { di } from 'fudgel';
import { FaultHistory } from '../controller/faults';
import { History, Sample, toSample } from '../controller/history';
import { steadyNow } from '../controller/clock';
import { WakeLockService } from './wake-lock.service';

// Remembers the live data for as long as the app is open, on every page.
export class HistoryService {
    faults = new FaultHistory();
    history = new History();
    latest: Sample | null = null;
    private _activeFaults = new BehaviorSubject<number[]>([]);
    private _recording = false;

    constructor(
        controllerService = di(ControllerService),
        private _wakeLockService = di(WakeLockService)
    ) {
        controllerService.live().subscribe((live) => {
            const { connection } = controllerService.snapshot();

            // The faults of another controller say nothing about this one.
            if (this.latest && this.latest.connection !== connection) {
                this.faults.clear();
            }

            this.latest = toSample(live, steadyNow(), connection);
            this.history.add(this.latest);
            this.faults.add(live.faults, this.latest.time);
            this._updateFaults();
        });

        // A phone that goes to sleep stops recording.
        controllerService.status().subscribe(({ state }) => {
            const recording = ![
                'notConnected',
                'connecting',
                'paused',
            ].includes(state);

            if (state !== 'live') {
                this.faults.end();
                this._updateFaults();
            }

            if (recording !== this._recording) {
                this._recording = recording;

                if (recording) {
                    this._wakeLockService.request();
                } else {
                    this._wakeLockService.release();
                }
            }
        });
        document.addEventListener('visibilitychange', () => {
            if (this._recording && document.visibilityState === 'visible') {
                this._wakeLockService.request();
            }
        });
    }

    // The bits of the faults in the last live data. Only sent when they change.
    activeFaults() {
        return this._activeFaults.asObservable();
    }

    clear() {
        this.clearFaults();
        this.history.clear();
        this.latest = null;
    }

    // Faults that are still active come back with the next data.
    clearFaults() {
        this.faults.clear();
        this._updateFaults();
    }

    private _updateFaults() {
        const bits = this.faults
            .records()
            .filter((x) => x.active)
            .map((x) => x.bit)
            .sort((a, b) => a - b);

        if (bits.join() !== this._activeFaults.getValue().join()) {
            this._activeFaults.next(bits);
        }
    }
}
