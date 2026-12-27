import { ControllerService } from './controller.service';
import { di } from 'fudgel';
import { History, Sample, toSample } from '../controller/history';
import { WakeLockService } from './wake-lock.service';

// Remembers the live data for as long as the app is open, on every page.
export class HistoryService {
    history = new History();
    latest: Sample | null = null;
    private _live = false;
    private _wakeLockService = di(WakeLockService);

    constructor() {
        const controllerService = di(ControllerService);
        controllerService.live().subscribe((live) => {
            this.latest = toSample(live, Date.now());
            this.history.add(this.latest);
        });

        // A phone that goes to sleep stops recording.
        controllerService.status().subscribe(({ live }) => {
            if (live !== this._live) {
                this._live = live;

                if (live) {
                    this._wakeLockService.request();
                } else {
                    this._wakeLockService.release();
                }
            }
        });
        document.addEventListener('visibilitychange', () => {
            if (this._live && document.visibilityState === 'visible') {
                this._wakeLockService.request();
            }
        });
    }
}
