import { BehaviorSubject } from 'rxjs';
import { tabIds } from '../controller/tabs';

// The tab of the controller page. It is remembered when going to another page
// and back, and other parts of the app can open one.
export class TabService {
    private _selected = new BehaviorSubject(tabIds[0]);

    select(id: string) {
        if (tabIds.includes(id)) {
            this._selected.next(id);
        }
    }

    selected() {
        return this._selected.asObservable();
    }

    snapshot() {
        return this._selected.getValue();
    }
}
