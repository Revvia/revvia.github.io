import { di } from 'fudgel';
import { I18nService } from '../i18n/i18n.service';
import { Observable, Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { TextValues } from '../i18n/fill-text';

// What most components need. Use this instead of copying it.
export abstract class BaseComponent {
    private readonly _destroyed = new Subject<void>();
    private readonly _i18nService = di(I18nService);

    // Call this one too when a component has its own.
    onDestroy() {
        this._destroyed.next();
        this._destroyed.complete();
    }

    text(id: string, values?: TextValues) {
        return this._i18nService.get(id, values);
    }

    // The same, to give to a function
    protected readonly _text = (id: string, values?: TextValues) =>
        this.text(id, values);

    // Subscribes for as long as the component exists.
    protected _watch<T>(source: Observable<T>, next: (value: T) => void) {
        source.pipe(takeUntil(this._destroyed)).subscribe(next);
    }
}
