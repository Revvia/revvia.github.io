import { steadyNow } from '../controller/clock';
import { Subject } from 'rxjs';

const STORAGE_KEY = 'controllerCapture';
const MAX_LINES = 5000;
const SAVE_INTERVAL = 5000;
// More than a full USB packet or all settings
const MAX_LENGTH = 2000;

// Names of devices come from the devices. They must not look like other lines.
const oneLine = (text: string) =>
    text
        .slice(0, MAX_LENGTH)
        .replace(
            /[\u0000-\u001f\u007f-\u009f\u2028\u2029]/g,
            (x) => `\\u${x.charCodeAt(0).toString(16).padStart(4, '0')}`
        );

export interface ReportedMessage {
    bytes: string;
    kind: 'RX' | 'TX';
}

// The problem report: keeps what is said to and by the controller as text, to
// find out what went wrong. It survives loading the page again. This has nothing
// to do with recordings of the CAN bus, which are in src/recording.
export class ReportService {
    private _lastSave = 0;
    private _lines: string[] = [];
    private _messages = new Subject<ReportedMessage>();
    private _started = false;
    private _startTime = 0;

    constructor() {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);
            this._lines = saved ? saved.split('\n') : [];
        } catch (_ignore) {
            // Not available. The report is only kept in memory.
        }
    }

    clear() {
        this._lines = [];
        this._save();
    }

    // Live data is sent several times per second, so this doesn't always save.
    data(kind: ReportedMessage['kind'], bytes: string) {
        this._messages.next({ bytes, kind });
        this._add(kind, bytes);

        if (steadyNow() - this._lastSave > SAVE_INTERVAL) {
            this._save();
        }
    }

    // What is sent and received from now on, without the notes
    messages() {
        return this._messages.asObservable();
    }

    note(text: string) {
        this._add('NOTE', text);
        this._save();
    }

    text() {
        return this._lines.join('\n');
    }

    private _add(kind: string, text: string) {
        // Also after the page is loaded again, because the times start over.
        if (!this._started || !this._lines.length) {
            this._started = true;
            this._startTime = steadyNow();
            this._lines.push(
                `# Revvia problem report, times in ms since ${new Date().toISOString()}`
            );
        }

        this._lines.push(
            `${steadyNow() - this._startTime} ${kind} ${oneLine(text)}`
        );

        if (this._lines.length > MAX_LINES) {
            this._trim();
        }
    }

    // Removes the oldest data first. The notes have the settings and errors.
    private _trim() {
        let excess = this._lines.length - MAX_LINES * 0.8;
        this._lines = this._lines.filter(
            (line) => excess <= 0 || !/^\d+ [RT]X /.test(line) || !excess--
        );

        if (this._lines.length > MAX_LINES * 0.8) {
            this._lines = this._lines.slice(-MAX_LINES * 0.8);
        }
    }

    private _save() {
        this._lastSave = steadyNow();

        try {
            localStorage.setItem(STORAGE_KEY, this.text());
        } catch (_ignore) {
            // Not available or full. The report is still in memory.
        }
    }
}
