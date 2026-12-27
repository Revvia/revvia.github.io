import { BehaviorSubject, Subject } from 'rxjs';
import { di } from 'fudgel';
import type { Fix } from '../ride/ride';
import { GOOD_ACCURACY, toFix, usableSpeed } from '../ride/gps';
import { PreferenceService } from './preference.service';
import { steadyNow } from '../controller/clock';

// The language file has "gps.signal.<signal>" for each.
export type GpsSignal =
    // Not known yet if the browser allows it
    | 'checking'
    | 'denied'
    | 'good'
    | 'lost'
    | 'off'
    | 'unsupported'
    | 'waiting'
    // Not accurate, or without a speed
    | 'weak';

export interface GpsState {
    // The last one, which can be old. See "signal".
    fix: Fix | null;
    signal: GpsSignal;
    // In m/s, now. Null when nobody knows.
    speed: number | null;
}

// How many positions are kept, to work out a speed. More than 8 s.
const RECENT = 20;

// Asks the phone or computer where it is, but only after the user turned it on,
// and only while something needs it. Positions stay in this app.
export class GpsService {
    timing = {
        // Without a new position for this long, there is no signal.
        lost: 4000,
        tick: 500,
    };
    // If the browser gives positions without asking the user, as far as known. It
    // must not ask before this app has explained what for.
    private _consent: 'checking' | 'given' | 'missing' | null = null;
    private _failed: 'denied' | null = null;
    // The user turned it on since the page was loaded, so the browser can ask.
    private _isExplained = false;
    private _fixes = new Subject<Fix>();
    private _lastStamp = 0;
    private _preferenceService = di(PreferenceService);
    private _recent: Fix[] = [];
    private _state = new BehaviorSubject<GpsState>({
        fix: null,
        signal: 'off',
        speed: null,
    });
    private _stop: (() => void) | null = null;
    private _users = new Set<string>();

    constructor() {
        // Turning it off in one tab is for all of them.
        window.addEventListener('storage', ({ key }) => {
            if (key === 'gps' || key === null) {
                this._preferenceService.readGps();
                this._update();
            }
        });
        this._show();
    }

    // Finds out if there will be positions, before something needs them. The
    // browser doesn't ask the user for this.
    check() {
        this._forget();
        this._update();
    }

    // Every new position
    fixes() {
        return this._fixes.asObservable();
    }

    release(user: string) {
        this._users.delete(user);
        this._update();
    }

    // Only for a button that says what it does. The browser asks too. This also
    // tries again after it was refused.
    setEnabled(enabled: boolean) {
        this._preferenceService.setGps(enabled);
        this._stop?.();
        this._failed = null;
        this._isExplained = enabled;
        this._consent = enabled ? 'given' : null;
        this._update();
    }

    snapshot() {
        return this._state.getValue();
    }

    state() {
        return this._state.asObservable();
    }

    // Until release() with the same name. Nothing happens while it is turned off.
    // When the browser would ask, it is off until the user turns it on again.
    use(user: string) {
        this._forget();
        this._users.add(user);
        this._update();
    }

    // A permission can end with the page, so this is new each time.
    private async _check() {
        this._consent = 'checking';
        let state: PermissionState = 'prompt';

        try {
            ({ state } = await navigator.permissions.query({
                name: 'geolocation',
            }));
        } catch (_ignore) {
            // This browser doesn't say.
        }

        // The user can be faster.
        if (this._consent === 'checking') {
            this._consent = state === 'prompt' ? 'missing' : 'given';
            this._failed = state === 'denied' ? 'denied' : null;
            this._update();
        }
    }

    // While nothing uses it, the permission can change.
    private _forget() {
        if (!this._users.size) {
            this._consent = this._isExplained ? 'given' : null;
        }
    }

    private _receive(position: GeolocationPosition) {
        // Some devices repeat the last one when they have nothing new.
        if (position.timestamp === this._lastStamp) {
            return;
        }

        this._lastStamp = position.timestamp;
        const fix = toFix(position, steadyNow(), this._recent);
        this._failed = null;

        if (fix) {
            this._recent = [...this._recent, fix].slice(-RECENT);
            this._fixes.next(fix);
        }

        this._show();
    }

    // Only sends what is different.
    private _show() {
        const fix = this._recent[this._recent.length - 1] ?? null;
        const signal = this._signal(fix);
        const speed =
            fix && (signal === 'good' || signal === 'weak')
                ? usableSpeed(fix)
                : null;
        const last = this.snapshot();

        if (
            fix !== last.fix ||
            signal !== last.signal ||
            speed !== last.speed
        ) {
            this._state.next({ fix, signal, speed });
        }
    }

    private _signal(fix: Fix | null): GpsSignal {
        if (!navigator.geolocation) {
            return 'unsupported';
        }

        if (!this._preferenceService.gps() || this._consent === 'missing') {
            return 'off';
        }

        if (this._failed) {
            return this._failed;
        }

        if (this._consent !== 'given') {
            return 'checking';
        }

        if (!fix) {
            return 'waiting';
        }

        if (steadyNow() - fix.time > this.timing.lost) {
            return 'lost';
        }

        return fix.accuracy <= GOOD_ACCURACY && usableSpeed(fix) !== null
            ? 'good'
            : 'weak';
    }

    private _start() {
        const { geolocation } = navigator;
        let isActive = true;
        const only =
            <T>(action: (value: T) => void) =>
            (value: T) => {
                if (isActive) {
                    action(value);
                }
            };
        const watch = geolocation.watchPosition(
            only((position) => this._receive(position)),
            only(({ code }) => {
                // 1 is for a refused permission. Others can go away by themselves,
                // and the browser keeps trying.
                if (code === 1) {
                    this._failed = 'denied';
                    this._isExplained = false;
                    this._show();
                }
            }),
            { enableHighAccuracy: true, maximumAge: 0 }
        );
        const timer = setInterval(() => this._show(), this.timing.tick);
        this._stop = () => {
            isActive = false;
            geolocation.clearWatch(watch);
            clearInterval(timer);
            this._failed = null;
            this._recent = [];
            this._stop = null;
        };
    }

    private _update() {
        const isOn = this._preferenceService.gps() && !!navigator.geolocation;

        if (!isOn) {
            this._stop?.();
            this._consent = null;
            this._isExplained = false;
        } else if (!this._users.size && this._stop) {
            this._stop();
            this._forget();
        }

        if (isOn && !this._consent) {
            this._check();
        } else if (
            this._consent === 'given' &&
            this._users.size &&
            !this._stop
        ) {
            this._start();
        }

        this._show();
    }
}
