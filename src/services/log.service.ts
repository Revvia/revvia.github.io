import { steadyNow } from '../controller/clock';
import { Subject } from 'rxjs';

export class LogService {
    private _events = new Subject<string>();
    private _startTime = steadyNow();

    // What happens to a connection, apart from the data. The problem report includes these.
    events() {
        return this._events.asObservable();
    }

    event(message: string) {
        this.log(message);
        this._events.next(message);
    }

    // Only for the browser's console. The problem report has all data.
    log(message: string) {
        const time = ((steadyNow() - this._startTime) / 1000).toFixed(3);
        console.log(`${time} ${message}`);
    }
}
