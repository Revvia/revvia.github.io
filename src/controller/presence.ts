import { Contact, NO_CONTACT } from './write-state';
import type { ControllerState } from '../services/controller.service';
import { steadyNow } from './clock';

// Finds out if it is still the same controller. It only sees what happens on the
// connection, and the clock. After every interruption that can hide another one,
// only the user knows which one it is, and if it was off. See the rules 3 and 4 in
// /docs/en/revvia/writing/.
export class Presence {
    contact = NO_CONTACT;
    timing = {
        // The shortest silence that can hide another controller
        gone: 3000,
        // Nothing takes that long after sending, only a phone that slept. The
        // adapter can be on another controller by then.
        slept: 30000,
    };
    // Who it was before it became silent. That is still true after a moment.
    private _held: Contact | null = null;
    private _isHolding = false;
    // The last answer to this page
    private _lastSeen: number | null = null;

    constructor(private _now = steadyNow) {}

    // It answered. When that took too long, it can be another one, also when
    // this page didn't notice it.
    answered() {
        const now = this._now();
        const passed = now - (this._lastSeen ?? -Infinity);
        this._lastSeen = now;

        if (this._isHolding && passed < this.timing.slept) {
            return;
        }

        if (passed >= this.timing.gone) {
            this.contact = NO_CONTACT;
        } else if (this._held && this.contact === NO_CONTACT) {
            this.contact = this._held;
        }

        this._held = null;
    }

    // From the first page of settings until they were read back, the controller
    // is silent for some seconds. A break ends the write. And what the user said
    // is true until it was compared.
    hold(isHolding: boolean) {
        this._isHolding = isHolding;

        if (isHolding) {
            this._lastSeen = this._now();
        }
    }

    // This page is awake while it waits.
    waiting() {
        const now = this._now();

        if (this._isHolding && now - this._lastSeen! < this.timing.slept) {
            this._lastSeen = now;
        }
    }

    // What the connection does while nothing is answered
    quiet(state: ControllerState) {
        if (['connecting', 'notConnected', 'reconnecting'].includes(state)) {
            // The next connection can be to anything.
            this.contact = NO_CONTACT;
            this._held = null;
        } else if (
            !this._held &&
            state !== 'paused' &&
            this._lastSeen !== null
        ) {
            this._held = this.contact;
            this.contact = NO_CONTACT;
        }
    }
}
