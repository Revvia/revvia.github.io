import { BehaviorSubject } from 'rxjs';
import { LocalStorageService } from './local-storage.service';

// Increase this when "welcome.termsOfUseHtml" changes, so that everybody is
// asked again. A test reminds of this.
export const TERMS_VERSION = 2;

// Remembers that the user agreed to the terms, for as long as they are the same.
export class TermsService {
    private _storage = LocalStorageService.number('termsAccepted');
    private _accepted = new BehaviorSubject(
        this._storage.getItem() === TERMS_VERSION
    );

    accept() {
        this._storage.setItem(TERMS_VERSION);
        // Also when it can't be saved. Then it is only until the app is closed.
        this._accepted.next(true);
    }

    accepted() {
        return this._accepted.asObservable();
    }
}
