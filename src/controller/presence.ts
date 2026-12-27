import { Contact, NO_CONTACT } from './write-state';
import type { ControllerState } from '../services/controller.service';
import { steadyNow } from './clock';

// Finds out if it is still the same controller, and if it may have been off. It
// only sees what happens on the connection, and the clock. See the rules 3 and 4
// in docs/writing.md.
export class Presence {
    contact = NO_CONTACT;
    timing = {
        // The shortest silence that can hide another controller
        gone: 3000,
        // The shortest one that counts as a restart. A silent controller is asked
        // about every 6 seconds. So this is longer: then it didn't answer at least
        // twice. Otherwise one lost answer would look like a restart. The user is
        // told to wait 10 seconds.
        off: 7000,
        // Nothing takes that long after sending, only a phone that slept. The
        // adapter can be on another controller by then.
        slept: 30000,
        // How often tick() is called. After more than two of them without a
        // call, the page was asleep and has seen nothing.
        step: 1000,
    };
    // It answered on this connection. Silence from the start says nothing.
    private _hasAnswered = false;
    // Who it was before it became silent. That is still true after a moment.
    private _held: Contact | null = null;
    private _isSending = false;
    // The last answer to this page
    private _lastSeen: number | null = null;
    // What was known when the last silence began that was long enough. Whatever
    // was found out later is from after it.
    private _offAt = -1;
    // How long this page has watched it, and what was known when it began
    private _silence: { last: number; revision: number; ms: number } | null =
        null;

    constructor(private _now = steadyNow) {}

    get isSilent() {
        return !!this._silence;
    }

    // It answered. When that took too long, it can be another one, also when
    // this page didn't notice it.
    answered() {
        const now = this._now();
        const passed = now - (this._lastSeen ?? -Infinity);
        this._hasAnswered = true;
        this._lastSeen = now;

        // It is silent for some seconds then. A break ends the write.
        if (this._isSending && passed < this.timing.slept) {
            return;
        }

        if (passed >= this.timing.gone) {
            this.contact = NO_CONTACT;
        } else if (this._held && this.contact === NO_CONTACT) {
            this.contact = this._held;
        }

        this._held = null;
        this._silence = null;
    }

    // Bytes end a silence, also damaged ones.
    received() {
        if (this._silence) {
            this.tick();

            if (this._silence.ms >= this.timing.off) {
                this._offAt = this._silence.revision;
            }

            this._silence.ms = 0;
        }
    }

    // From the first page of settings until they were read back
    sending(isSending: boolean) {
        this._isSending = isSending;

        if (isSending) {
            this._lastSeen = this._now();
        }
    }

    // This page is awake while it waits.
    waiting() {
        const now = this._now();

        if (this._isSending && now - this._lastSeen! < this.timing.slept) {
            this._lastSeen = now;
        }
    }

    tick() {
        if (this._silence) {
            const now = this._now();
            const passed = now - this._silence.last;
            this._silence.ms =
                passed > 2.5 * this.timing.step ? 0 : this._silence.ms + passed;
            this._silence.last = now;
        }
    }

    // What the connection does while nothing is answered. "revision" is a number
    // that grows with everything that is found out about a controller.
    quiet(state: ControllerState, isHidden: boolean, revision: number) {
        const isOpen = !['connecting', 'notConnected', 'reconnecting'].includes(
            state
        );

        // The next connection can be to anything, so what was before it says
        // nothing about it.
        if (!isOpen) {
            this.contact = NO_CONTACT;
            this._hasAnswered = false;
            this._held = null;
            this._offAt = -1;
            this._silence = null;

            return;
        }

        if (!this._held && state !== 'paused' && this._lastSeen !== null) {
            this._held = this.contact;
            this.contact = NO_CONTACT;
        }

        if (isHidden || state === 'paused') {
            this._silence = null;
        } else if (state === 'noAnswer' && this._hasAnswered) {
            this._silence ??= { last: this._now(), ms: 0, revision };
        }
    }

    // If it may have been off since this was found out
    wasOff(revision: number) {
        return revision <= this._offAt;
    }
}
