import { concat, Observable, of, Subject } from 'rxjs';
import { filter, map } from 'rxjs/operators';

export const TERMS_ACCEPTED = 'termsAccepted';

interface SessionStorageChangeEvent {
    key: string;
    newValue: any;
}

// Saves values in session storage and also allows observables to notice when
// the value changes for the current tab.
export class SessionStorageService {
    private readonly _subject = new Subject<SessionStorageChangeEvent>();

    observe(key: string): Observable<any> {
        let value = null;

        try {
            value = JSON.parse(sessionStorage.getItem(key) ?? '');
        } catch (_ignore) {
            value = null;
        }

        return concat(of(value), this._subject.asObservable().pipe(
            filter((event: SessionStorageChangeEvent) => event.key === key),
            map((event: SessionStorageChangeEvent) => event.newValue)
        ));
    }

    set(key: string, value: any): void {
        try {
            sessionStorage.setItem(key, JSON.stringify(value));
        } catch (_ignore) {
            // Not available or full. It is only forgotten after a reload.
        }

        this._subject.next({ key, newValue: value });
    }
}
