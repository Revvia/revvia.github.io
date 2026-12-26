import { ControllerStateService } from './controller-state.service';
import { Subscription } from 'rxjs';
import type { Observable } from 'rxjs';

export interface CaptureConnection {
    // Payloads of complete messages, 20 bytes each
    messages: Observable<number[]>;
    // Everything that arrives, exactly as it was delivered
    raw: Observable<Uint8Array>;
    send(payload: Uint8Array): Promise<void>;
}

export interface CaptureTiming {
    replyTimeout: number;
    showCount: number;
    showInterval: number;
    controlsCount: number;
}

export const SHOW_BATTERY = 0x00;
export const SHOW_AXIS_CURRENT = 0x08;
export const SHOW_AXIS_VOLTAGE = 0x10;

const STORAGE_KEY = 'controllerCapture';
const PAGES = 7;
const PAGE_BYTES = 17;
// The rest of the last page isn't used. The controller leaves other data there.
const SETTINGS_BYTES = 112;
const READ_ATTEMPTS = 3;
const ascii = (text: string) => [...text].map((c) => c.charCodeAt(0));
const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const toHex = (bytes: Iterable<number>) =>
    Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join(' ');

export const ldgetPayload = () => {
    const payload = new Uint8Array(20);
    payload.set([0x02, ...ascii('LDGET')]);

    return payload;
};

// The controller uses the calibration values in this request, so they must be
// the ones that were just read from it. "aa" is local mode: the throttle and
// gear in the request are ignored.
export const showPayload = (settings: number[], mask: number) =>
    Uint8Array.from([
        0x02,
        ...ascii('SHOW'),
        ...[0, 0, 0, 0, 0],
        0xaa,
        ...[0, 0],
        mask,
        settings[33],
        0xaa,
        ...settings.slice(13, 17),
    ]);

// Records a conversation with the controller as text. This only sends requests
// that read: LDGET and SHOW. It never sends P (program) or RESET.
export class CaptureService {
    timing: CaptureTiming = {
        replyTimeout: 3000,
        showCount: 12,
        showInterval: 250,
        controlsCount: 120,
    };
    private _lines: string[] = [];
    private _settings: number[] | null = null;
    private _started = false;
    private _startTime = 0;

    constructor() {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);
            this._lines = saved ? saved.split('\n') : [];
        } catch (_ignore) {
            // Not available. The capture is only kept in memory.
        }
    }

    clear() {
        this._lines = [];
        this._settings = null;
        this._save();
    }

    note(text: string) {
        this._add('NOTE', text);
        this._save();
    }

    text() {
        return this._lines.join('\n');
    }

    // Reads the settings twice and then each kind of live data.
    async captureAll(
        connection: CaptureConnection,
        progress: (message: string) => void
    ): Promise<number[]> {
        return this._record(connection, async () => {
            progress('Reading settings (1 of 2)');
            const first = await this._readSettings(connection);
            progress('Reading settings (2 of 2)');
            const second = await this._readSettings(connection);
            this._settings = second;
            this.note(`SETTINGS ${toHex(second)}`);
            this.note(
                toHex(first.slice(0, SETTINGS_BYTES)) ===
                    toHex(second.slice(0, SETTINGS_BYTES))
                    ? 'Both reads are the same'
                    : 'THE TWO READS ARE DIFFERENT'
            );

            const kinds: [string, number][] = [
                ['battery', SHOW_BATTERY],
                ['axis current', SHOW_AXIS_CURRENT],
                ['axis voltage', SHOW_AXIS_VOLTAGE],
            ];

            for (const [name, mask] of kinds) {
                progress(`Reading live data: ${name}`);
                const replies = await this._show(
                    connection,
                    second,
                    mask,
                    this.timing.showCount
                );
                this.note(`SHOW ${name}: ${replies} replies`);

                if (!replies) {
                    throw new Error(`No reply to SHOW (${name})`);
                }
            }

            return second;
        });
    }

    // Reads live data for a while, so changes of the brake, side stand and gear
    // are visible in the status bits.
    async captureControls(
        connection: CaptureConnection,
        progress: (message: string) => void
    ): Promise<void> {
        const settings = this._settings;

        if (!settings) {
            throw new Error('Read the settings first');
        }

        await this._record(connection, async () => {
            this.note('Recording while the controls are used');
            const replies = await this._show(
                connection,
                settings,
                SHOW_BATTERY,
                this.timing.controlsCount,
                (left) => progress(`Recording controls: ${left} seconds left`)
            );
            this.note(`Controls: ${replies} replies`);

            if (!replies) {
                throw new Error('No reply to SHOW');
            }
        });
    }

    _add(kind: string, text: string) {
        // Also after the page is loaded again, because the times start over.
        if (!this._started || !this._lines.length) {
            this._started = true;
            this._startTime = Date.now();
            this._lines.push(
                `# Revvia capture, times in ms since ${new Date().toISOString()}`
            );
        }

        this._lines.push(`${Date.now() - this._startTime} ${kind} ${text}`);
    }

    async _readSettings(connection: CaptureConnection): Promise<number[]> {
        for (let attempt = 1; attempt <= READ_ATTEMPTS; attempt += 1) {
            const pages = new Map<number, number[]>();
            let done = () => {};
            const finished = new Promise<void>((resolve) => (done = resolve));
            const subscription = connection.messages.subscribe((payload) => {
                if (payload[0] === 0x05 && payload[1] === 0x52) {
                    pages.set(payload[2], payload.slice(3));

                    if (pages.size === PAGES) {
                        done();
                    }
                }
            });

            try {
                await this._send(connection, ldgetPayload());
                await Promise.race([
                    finished,
                    wait(this.timing.replyTimeout),
                ]);
            } finally {
                subscription.unsubscribe();
            }

            const settings = Array.from(
                { length: PAGES },
                (_ignore, i) => pages.get(i + 1) ?? []
            ).flat();

            if (settings.length === PAGES * PAGE_BYTES) {
                return settings;
            }

            this.note(
                `Read ${attempt}: got pages ${[...pages.keys()].join(', ') || 'none'}`
            );
        }

        throw new Error('The controller did not send its settings');
    }

    // Keeps what was received, also when something goes wrong.
    async _record<T>(
        connection: CaptureConnection,
        action: () => Promise<T>
    ): Promise<T> {
        const subscription = new Subscription();
        subscription.add(
            connection.raw.subscribe((bytes) => this._add('RX', toHex(bytes)))
        );

        try {
            return await action();
        } catch (error) {
            this.note(`FAILED ${error}`);
            throw error;
        } finally {
            subscription.unsubscribe();
            this._save();
        }
    }

    _save() {
        try {
            localStorage.setItem(STORAGE_KEY, this.text());
        } catch (_ignore) {
            // Not available or full. The capture is still in memory.
        }
    }

    async _send(connection: CaptureConnection, payload: Uint8Array) {
        this._add('TX', toHex(payload));
        await connection.send(payload);
    }

    async _show(
        connection: CaptureConnection,
        settings: number[],
        mask: number,
        count: number,
        tick: (secondsLeft: number) => void = () => {}
    ): Promise<number> {
        let replies = 0;
        const subscription = connection.messages.subscribe((payload) => {
            if (payload[0] === 0x0d && payload[1] === 0x59) {
                replies += 1;
            }
        });

        try {
            for (let i = 0; i < count; i += 1) {
                tick(Math.ceil(((count - i) * this.timing.showInterval) / 1000));
                await this._send(connection, showPayload(settings, mask));
                await wait(this.timing.showInterval);
            }
        } finally {
            subscription.unsubscribe();
        }

        return replies;
    }
}

export const settingsState = (settings: number[]) => {
    const state = new ControllerStateService();
    state.fromHex(toHex(settings).replace(/ /g, ''));

    return state;
};
