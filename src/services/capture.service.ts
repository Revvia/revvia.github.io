const STORAGE_KEY = 'controllerCapture';
const MAX_LINES = 5000;
const SAVE_INTERVAL = 5000;

// Keeps what is said to and by the controller as text, to find out what went
// wrong. It survives loading the page again.
export class CaptureService {
    private _lastSave = 0;
    private _lines: string[] = [];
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
        this._save();
    }

    // Live data is sent several times per second, so this doesn't always save.
    data(kind: 'RX' | 'TX', text: string) {
        this._add(kind, text);

        if (Date.now() - this._lastSave > SAVE_INTERVAL) {
            this._save();
        }
    }

    note(text: string) {
        this._add('NOTE', text);
        this._save();
    }

    text() {
        return this._lines.join('\n');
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

        if (this._lines.length > MAX_LINES) {
            this._trim();
        }
    }

    // Removes the oldest data first. The notes have the settings and errors.
    _trim() {
        let excess = this._lines.length - MAX_LINES * 0.8;
        this._lines = this._lines.filter(
            (line) => excess <= 0 || !/^\d+ [RT]X /.test(line) || !excess--
        );

        if (this._lines.length > MAX_LINES * 0.8) {
            this._lines = this._lines.slice(-MAX_LINES * 0.8);
        }
    }

    _save() {
        this._lastSave = Date.now();

        try {
            localStorage.setItem(STORAGE_KEY, this.text());
        } catch (_ignore) {
            // Not available or full. The capture is still in memory.
        }
    }
}
