import { BehaviorSubject, Subscription } from 'rxjs';
import { BluetoothSource } from '../recording/bluetooth-source';
import { CanFrame, FrameBuffer } from '../recording/frames';
import {
    ClockEstimator,
    ClockRelation,
    MAX_CLOCKS,
} from '../recording/clock-relation';
import { ControllerService } from './controller.service';
import { di } from 'fudgel';
import { GetText } from '../i18n/fill-text';
import { GpsService } from './gps.service';
import { I18nService } from '../i18n/i18n.service';
import {
    isMark,
    Mark,
    RecordingEvent,
    RecordingInfo,
    SourceKind,
} from '../recording/recording';
import { NO_SCRIPT, ScriptLine, scriptLines } from '../recording/scripts';
import { PreferenceService } from './preference.service';
import { Problem, problemText } from '../controller/problem';
import { RecordingSource, SourceSink } from '../recording/source';
import { RecordingStore } from './recording-store';
import { ReportService } from './report.service';
import { isRiding, RideService } from './ride.service';
import { SerialSource } from '../recording/serial-source';
import { steadyNow } from '../controller/clock';
import { toSample } from '../controller/history';
import { UsbSource } from '../recording/usb-source';
import { versionText } from '../controller/version';
import { WakeLockService } from './wake-lock.service';
import { within } from '../controller/async';

export type RecordingPhase = 'idle' | 'connecting' | 'recording' | 'stopping';

// What the next marks are for
export interface ScriptState {
    id: string;
    lines: ScriptLine[];
    // The numbers of the marks for the last lines before "next", which can still be
    // undone. Null for one that was skipped. Another mark after the script ends that.
    marks: (number | null)[];
    // The index of the line that the next mark is for
    next: number;
}

export interface RecordingState {
    // The bus has errors, and nothing can be read.
    busErrors: boolean;
    // Why it could not start or ended, in plain language
    error: string | null;
    // What the error ended, until the user closes it. Null for other errors.
    failed: 'recording' | 'start' | null;
    // The recording that is being made, was made last, or was opened
    info: RecordingInfo | null;
    // The source is trying to come back.
    interrupted: boolean;
    // The newest mark that is really stored. Not changed when it is undone.
    lastSet: Mark | null;
    lowSpace: boolean;
    // Those of "info"
    marks: Mark[];
    phase: RecordingPhase;
    // The adapter can't only listen. It waits until the user agrees, or stops it.
    question: { bitRate: number } | null;
    // Nothing arrived for some seconds.
    quiet: boolean;
    // Frames per second
    rate: number;
    // If "info" is the recording that just ended, and whether its end is missing
    result: 'stored' | 'short' | null;
    script: ScriptState;
}

export interface RecordingList {
    // Null until it was read. Also when that failed; see "error".
    all: RecordingInfo[] | null;
    // Why the browser can't store anything
    error: string | null;
    // Another tab is recording these.
    held: number[];
    // Bytes that are left
    space: number | null;
    // The page was closed or crashed while recording these.
    unfinished: RecordingInfo[];
}

// What is counted while recording, for RecordingInfo
type Tally = Required<
    Pick<
        RecordingInfo,
        | 'background'
        | 'damaged'
        | 'frames'
        | 'interrupted'
        | 'live'
        | 'lost'
        | 'lostUnknown'
        | 'positions'
    >
>;

const newTally = (): Tally => ({
    background: 0,
    damaged: 0,
    frames: 0,
    interrupted: 0,
    live: 0,
    lost: 0,
    lostUnknown: 0,
    positions: 0,
});
const NO_RELATION: ClockRelation = { accuracy: null, drift: 0, offset: 0 };
const LOW_SPACE = 100e6;
// Each one is a line in the file. A broken adapter can report any number.
const MAX_LOSSES = 20;
const ENDED_BY_PROBLEM = 'the recording ended because of a problem';

export const isActive = ({ phase }: RecordingState) => phase !== 'idle';

const newScript = (id: string, own: string): ScriptState => ({
    id,
    lines: scriptLines(id, own),
    marks: [],
    next: 0,
});

// Records what is on the CAN bus, together with what this app and the controller
// say to each other, and with positions if the user wants that. All of it has times
// from the same clock. It never sends anything, and an adapter that doesn't only
// listen is only used when the user agrees. It continues on every page of the app.
export class RecordingService {
    timing = {
        // Frames that are kept until they are stored
        maxFrames: 8192,
        // Parts that wait for a slow disk
        maxWaiting: 30,
        quiet: 3000,
        space: 60000,
        // For the adapter to stop. It has its own limits, which are shorter.
        stop: 30000,
        store: 2000,
        // For the last parts to be stored
        write: 60000,
        // The clock was set, or the phone slept
        clockJump: 50,
        tick: 500,
    };
    // Recordings whose notice in the bar was closed. The bar is made again for
    // another language.
    closedCutOff: number[] = [];
    // What the source waits for while there is a question
    private _agree: (bitRate: number) => void = () => {};
    private _attempt = 0;
    private _confirmsFrames = false;
    private _broken = false;
    private _buffer = new FrameBuffer();
    // Since the last time that it was written down
    private _busErrors = 0;
    private _closing = new Set<() => void>();
    private _clocks: ClockEstimator[] = [];
    private _clockSkew = 0;
    // Messages that could not be read, since the last time that it was written down
    private _damaged = 0;
    private _counts: { frames: number; time: number }[] = [];
    private _events: RecordingEvent[] = [];
    private _failure: Error | null = null;
    private _gpsService = di(GpsService);
    // For the whole app, only because of the recordings
    private _hasTurnedGpsOn = false;
    private _i18nService = di(I18nService);
    // Only while recording. Without the counts and clocks, see _currentInfo().
    private _info: RecordingInfo | null = null;
    private _lastBusError = -Infinity;
    private _lastFrame = 0;
    private _lastSpaceCheck = 0;
    private _lastStore = 0;
    // The recordings that ended here. Their locks aren't free right away.
    private _finished = new Set<number>();
    private _list = new BehaviorSubject<RecordingList>({
        all: null,
        error: null,
        held: [],
        space: null,
        unfinished: [],
    });
    // Losses since the last time that something was stored
    private _losses = { count: 0, known: 0, unknown: 0 };
    private _nextEvent = 1;
    private _nextMark = 1;
    private _preferenceService = di(PreferenceService);
    private _release = () => {};
    private _releaseSource = () => {};
    private _reportService = di(ReportService);
    private _rideService = di(RideService);
    private _source: RecordingSource | null = null;
    private _state = new BehaviorSubject<RecordingState>({
        busErrors: false,
        error: null,
        failed: null,
        info: null,
        interrupted: false,
        lastSet: null,
        lowSpace: false,
        marks: [],
        phase: 'idle',
        question: null,
        quiet: false,
        rate: 0,
        result: null,
        script: newScript(
            this._preferenceService.captureScript() || NO_SCRIPT,
            this._preferenceService.captureOwnScript()
        ),
    });
    // What was stored last
    private _stored: RecordingInfo | null = null;
    private _subscriptions = new Subscription();
    private _tally = newTally();
    private _waiting = 0;
    private _wakeLockService = di(WakeLockService);
    private _writing: Promise<void> = Promise.resolve();

    constructor(
        private _sources: Record<SourceKind, RecordingSource> = {
            bluetooth: new BluetoothSource(),
            usb: new UsbSource(),
            usbSerial: new SerialSource(),
        },
        private _store = di(RecordingStore),
        private _controllerService = di(ControllerService)
    ) {
        document.addEventListener('visibilitychange', () =>
            this._visibilityChanged()
        );
        // The last chance when the page is closed
        window.addEventListener('pagehide', () => {
            this._closing.forEach((action) => action());
            this._save();
        });
    }

    // The user knows that the adapter confirms frames, and what a wrong speed does.
    // This isn't asked again for the same speed.
    agree(bitRate: number) {
        const { question } = this.snapshot();

        if (question) {
            if (question.bitRate === bitRate) {
                this._preferenceService.agreeBitRate(bitRate);
            }

            this._confirmsFrames = true;
            this._update({ question: null });
            this._agree(bitRate);
        }
    }

    clearError() {
        this._update({ error: null, failed: null });
    }

    // The script starts over, also when it is the same one.
    chooseScript(id: string) {
        this._preferenceService.setCaptureScript(id);
        this._update({
            script: newScript(id, this._preferenceService.captureOwnScript()),
        });
    }

    // Keeps one that was cut off. It is complete until then.
    async keep(id: number) {
        try {
            // The list can be old, and another tab still be recording this one.
            if (!(await this._store.held()).includes(id)) {
                await this._store.update(id, (info) =>
                    info.ended === null
                        ? { ...info, ended: info.saved, unfinished: true }
                        : null
                );
            }
        } catch (error) {
            this._update({ error: this._problem(error) });
        }

        await this.refresh();
    }

    list() {
        return this._list.asObservable();
    }

    listSnapshot() {
        return this._list.getValue();
    }

    // Stored right away. The time is from when the button was pressed.
    async mark(text = '', time = steadyNow()) {
        if (!this._info || this.snapshot().phase !== 'recording') {
            return;
        }

        const mark: Mark = {
            kind: 'mark',
            mark: this._nextMark,
            n: this._nextEvent,
            text,
            time,
        };
        this._nextEvent += 1;
        this._nextMark += 1;
        this._events.push(mark);
        this._update({ marks: [...this.snapshot().marks, mark] });
        const { id } = this._info;
        const isStored = await this._save();

        // Nothing may confirm a mark that is lost.
        if (
            isStored &&
            this._info?.id === id &&
            this.snapshot().phase === 'recording'
        ) {
            this._update({ lastSet: mark });
            // For somebody who looks at the brake and not at the screen.
            // Browsers without it ignore this.
            navigator.vibrate?.(50);
        }
    }

    // For the next line of the script, if there is one. What is in the app has English
    // notes, because they go into files, which the author has to read.
    async markNext(time = steadyNow()) {
        const { phase, script } = this.snapshot();
        const line = script.lines[script.next];

        if (phase !== 'recording') {
            return;
        }

        this._update({
            script: line
                ? {
                      ...script,
                      marks: [...script.marks, this._nextMark],
                      next: script.next + 1,
                  }
                : { ...script, marks: [] },
        });
        await this.mark(
            !line
                ? ''
                : 'text' in line
                  ? line.text
                  : this._i18nService.english(`capture.line.${line.id}`),
            time
        );
    }

    // Remembers that there is a file of it, and if it has everything.
    async markExported(id: number, isComplete = true) {
        await this._change(id, (info) =>
            isComplete || !info.positions
                ? { ...info, exported: true, exportedPart: false }
                : { ...info, exportedPart: !info.exported }
        );
    }

    // Shows the marks of a recording that is stored.
    async open(id: number) {
        const info = this._find(id);

        if (!info || isActive(this.snapshot())) {
            return;
        }

        try {
            const marks = (await this._store.events(id)).filter(isMark);

            if (!isActive(this.snapshot())) {
                this._update({ info, marks, result: null });
            }
        } catch (error) {
            this._update({ error: this._problem(error) });
        }
    }

    async refresh() {
        try {
            const all = await this._store.list();
            const ids = (await this._store.held()).filter(
                (id) => !this._finished.has(id)
            );
            const held = ids.filter((id) => id !== this._info?.id);
            this._list.next({
                all,
                error: null,
                held,
                space: await this._store.space(),
                unfinished: all.filter(
                    ({ ended, id }) => ended === null && !ids.includes(id)
                ),
            });
        } catch (error) {
            this._list.next({
                ...this.listSnapshot(),
                error: this._problem(error),
            });
        }
    }

    async remove(id: number) {
        try {
            await this._remove(id);
        } catch (error) {
            this._update({ error: this._problem(error) });
        }

        await this.refresh();
    }

    // Only these, because there can be new ones since the user was asked. One after
    // the other, so that a recording that is being made can store its parts
    // meanwhile. One that fails doesn't keep the others.
    async removeAll(ids: number[]) {
        let failure: unknown;

        for (const id of ids) {
            try {
                await this._remove(id);
            } catch (error) {
                failure ??= error;
            }
        }

        if (failure) {
            this._update({ error: this._problem(failure) });
        }

        await this.refresh();
    }

    // Calls this before everything is stored for the last time, because nothing
    // that is stored after that arrives. Returns a function that ends it.
    onClosing(action: () => void) {
        this._closing.add(action);

        return () => {
            this._closing.delete(action);
        };
    }

    // The last mark for a line was wrong, so it is undone and the line comes again.
    async scriptBack() {
        const { phase, script } = this.snapshot();
        const [mark] = script.marks.slice(-1);

        if (phase !== 'recording' || mark === undefined) {
            return;
        }

        this._update({
            script: {
                ...script,
                marks: script.marks.slice(0, -1),
                next: script.next - 1,
            },
        });

        if (mark !== null) {
            await this.setUndone(mark, true);
        }
    }

    // Not every vehicle has everything.
    scriptSkip() {
        const { phase, script } = this.snapshot();

        if (phase === 'recording' && script.next < script.lines.length) {
            this._update({
                script: {
                    ...script,
                    marks: [...script.marks, null],
                    next: script.next + 1,
                },
            });
        }
    }

    // Turning it on makes the browser ask the user, now or when recording.
    setGps(enabled: boolean) {
        if (enabled && !this.wantsGps()) {
            this._hasTurnedGpsOn = !this._preferenceService.gps();
        }

        this._preferenceService.setCaptureGps(enabled);

        if (
            enabled &&
            (!this._preferenceService.gps() ||
                ['denied', 'off'].includes(this._gpsService.snapshot().signal))
        ) {
            this._gpsService.setEnabled(true);
        } else if (
            !enabled &&
            this._hasTurnedGpsOn &&
            !isRiding(this._rideService.snapshot())
        ) {
            // It was off before, so the next ride doesn't get positions either.
            this._gpsService.setEnabled(false);
            this._hasTurnedGpsOn = false;
        }

        this._useGps();
    }

    async setNote(number: number, text: string) {
        await this._changeMark(number, { text });
    }

    // What the user writes while it runs doesn't start it over.
    setOwnScript(text: string) {
        this._preferenceService.setCaptureOwnScript(text);
        const { script } = this.snapshot();
        const { lines } = newScript(script.id, text);
        const next = Math.min(script.next, lines.length);
        this._update({
            script: {
                ...script,
                lines,
                // Only for lines that are still there
                marks: script.marks.slice(
                    0,
                    Math.max(0, script.marks.length - (script.next - next))
                ),
                next,
            },
        });
    }

    async setUndone(number: number, undone: boolean) {
        await this._changeMark(number, { undone });
    }

    snapshot() {
        return this._state.getValue();
    }

    // Must be called right after a tap, because of the list of devices.
    async start(kind: SourceKind, bitRate: number) {
        if (isActive(this.snapshot())) {
            return;
        }

        const attempt = (this._attempt += 1);
        const source = this._sources[kind];
        this._source = source;
        this._reset();
        this._update({
            error: null,
            failed: null,
            info: null,
            marks: [],
            phase: 'connecting',
            result: null,
        });

        try {
            // Tabs share the connection to a Bluetooth device, so another one
            // would change its settings and stop it. The browser doesn't let two
            // tabs open the same USB device or serial port.
            if (kind === 'bluetooth') {
                await this._claim(kind, attempt);

                if (attempt !== this._attempt) {
                    return;
                }
            }

            const description = await source.start(
                bitRate,
                this._sink(attempt),
                (rate) => this._ask(rate, attempt)
            );

            // Cancelled, here or in the list
            if (description === null || attempt !== this._attempt) {
                if (attempt === this._attempt) {
                    this._update({ phase: 'idle' });
                }

                return;
            }

            await this._begin(kind, bitRate, description, attempt);
        } catch (error) {
            if (attempt === this._attempt) {
                this._attempt += 1;
                this._update({ question: null });
                await source.stop();
                this._update({
                    error: this._problem(error),
                    failed: 'start',
                    phase: 'idle',
                });
            }
        }
    }

    state() {
        return this._state.asObservable();
    }

    // Also cancels connecting.
    async stop() {
        const { phase } = this.snapshot();

        if (phase === 'connecting') {
            this._attempt += 1;
            this._update({ phase: 'stopping', question: null });
            await this._limit(this._source!.stop(), this.timing.stop);
            this._update({ phase: 'idle' });
        } else if (phase === 'recording') {
            await this._finish(null);
        }
    }

    supported(kind: SourceKind) {
        return this._sources[kind].supported();
    }

    // If positions are recorded, also without a ride. The user can turn GPS off for
    // the whole app.
    wantsGps() {
        return (
            this._preferenceService.captureGps() &&
            this._preferenceService.gps()
        );
    }

    private _ask(bitRate: number, attempt: number) {
        if (
            attempt === this._attempt &&
            this._preferenceService.hasAgreedBitRate(bitRate)
        ) {
            this._confirmsFrames = true;

            return Promise.resolve(bitRate);
        }

        return new Promise<number>((resolve) => {
            if (attempt === this._attempt) {
                this._agree = resolve;
                this._update({ question: { bitRate } });
            }
        });
    }

    private async _begin(
        kind: SourceKind,
        bitRate: number,
        source: string,
        attempt: number
    ) {
        const time = steadyNow();
        const info = {
            ...this._tally,
            app: versionText(__BUILD_DATE__, __REVVIA_VERSION__),
            bitRate,
            ...(this._confirmsFrames && { confirmsFrames: true }),
            ended: null,
            ...(this._sources[kind].isBridge && { isBridge: true }),
            saved: time,
            segments: [],
            source,
            sourceKind: kind,
            started: time,
        };
        this._store.protect();
        const id = await this._store.create(info);

        if (attempt !== this._attempt) {
            await this._store.remove(id);

            return;
        }

        this._info = { ...info, id };
        this._release = this._store.hold(id);
        this._lastFrame = time;
        this._lastSpaceCheck = time;
        this._wakeLockService.request('recording');
        this._addEvent('source', source);
        this._subscriptions = this._listenToController();
        this._subscriptions.add(this._listenToGps());
        const timer = setInterval(() => this._tick(), this.timing.tick);
        this._subscriptions.add(() => clearInterval(timer));
        this._update({ info: this._currentInfo(), phase: 'recording' });
        // With the frames that arrived while this was made
        this._save();

        if (this._failure) {
            await this._finish(this._failure);
        }
    }

    private _addEvent(
        kind: RecordingEvent['kind'],
        text = '',
        more: Partial<RecordingEvent> = {}
    ) {
        this._events.push({
            time: steadyNow(),
            ...more,
            kind,
            n: this._nextEvent,
            text,
        });
        this._nextEvent += 1;
    }

    // Changes one that is complete.
    private async _change(
        id: number,
        change: (info: RecordingInfo) => RecordingInfo,
        events: RecordingEvent[] = []
    ) {
        try {
            if (!(await this._store.update(id, change, events))) {
                this._forget(id);
            }
        } catch (error) {
            this._update({ error: this._problem(error) });
        }

        await this.refresh();
    }

    private async _changeMark(number: number, changes: Partial<Mark>) {
        const { info, marks } = this.snapshot();
        const before = marks.find((x) => x.mark === number);

        if (!info || !before) {
            return;
        }

        const mark = { ...before, ...changes };
        this._update({ marks: marks.map((x) => (x === before ? mark : x)) });

        if (this._info) {
            this._events.push(mark);
            this._save();
        } else {
            // The file doesn't have this.
            await this._change(
                info.id,
                (x) =>
                    x.exported || x.exportedPart
                        ? { ...x, exported: false, exportedPart: false }
                        : x,
                [mark]
            );
        }
    }

    private async _claim(kind: SourceKind, attempt: number) {
        const release = await this._store.claim(kind);

        if (attempt !== this._attempt) {
            release?.();
        } else if (release) {
            this._releaseSource = release;
        } else {
            throw new Problem(
                'adapterInUse',
                'REV_6405 Another tab uses the adapter'
            );
        }
    }

    private _clock(device: number, received: number, sent?: number) {
        // Normally, both clocks of the browser run at the same speed.
        const skew = steadyNow() - performance.now();

        if (Math.abs(skew - this._clockSkew) > this.timing.clockJump) {
            this._nextClock(
                `this phone or computer slept, or its clock was set: ${Math.round(skew - this._clockSkew)} ms`
            );
        }

        this._clockSkew = skew;
        this._clocks[this._clocks.length - 1].add(device, received, sent);
    }

    // Never null while recording
    private _currentInfo(): RecordingInfo {
        return {
            ...this._info!,
            ...this._tally,
            segments: this._clocks.map((x) => x.relation() ?? NO_RELATION),
        };
    }

    private _find(id: number) {
        return this.listSnapshot().all?.find((x) => x.id === id);
    }

    // Ends the recording. When it is ending already, the user still has to know.
    private _fail(error: Error) {
        this._failure ??= error;
        this._finish(error);
    }

    private async _finish(error: Error | null) {
        if (!this._info || this.snapshot().phase !== 'recording') {
            return;
        }

        this._update({ phase: 'stopping' });
        // Getting the rest from the adapter can take a while.
        this._save();
        const isDone = await this._limit(
            error ? this._source!.stop() : this._source!.finish(),
            this.timing.stop
        );

        if (!isDone) {
            this._tally.lostUnknown += 1;
            this._addEvent('lost', this._lossText(0, 1));
        }

        if (this._failure) {
            this._addEvent('source', ENDED_BY_PROBLEM);
        }

        // Nothing more gets in from here on.
        this._attempt += 1;
        this._subscriptions.unsubscribe();
        this._gpsService.release('recording');
        this._info = { ...this._info, ended: steadyNow() };
        this._save();
        const info = await this._written();
        this._finished.add(info.id);
        this._release();
        this._wakeLockService.release('recording');
        this._info = null;
        // The list has it when the page shows it.
        await this._limit(this.refresh(), this.timing.quiet);
        const failure = this._failure as Error | null;
        this._update({
            error: failure && this._problem(failure),
            failed: failure && 'recording',
            info,
            interrupted: false,
            phase: 'idle',
            rate: 0,
            result: failure ? 'short' : 'stored',
        });
    }

    // It was deleted, here or in another tab.
    private _forget(id: number) {
        if (!this._info && this.snapshot().info?.id === id) {
            this._update({ info: null, marks: [], result: null });
        }
    }

    // Resolves to false when it fails or takes too long.
    private _limit(action: Promise<unknown>, ms: number) {
        return within(action, ms, () => new Error('Too long')).then(
            () => true,
            () => false
        );
    }

    private _listenToController() {
        const subscription = this._reportService
            .messages()
            .subscribe(({ bytes, kind }) =>
                this._addEvent(kind === 'TX' ? 'sent' : 'received', bytes)
            );
        let last = '';
        subscription.add(
            this._controllerService.status().subscribe(({ state }) => {
                if (state !== last) {
                    last = state;
                    this._addEvent('controller', state);
                }
            })
        );

        subscription.add(
            this._controllerService.live().subscribe((live) => {
                const sample = toSample(
                    live,
                    steadyNow(),
                    this._controllerService.snapshot().connection
                );
                this._tally.live += 1;
                this._addEvent('live', '', { sample, time: sample.time });
            })
        );

        return subscription;
    }

    private _listenToGps() {
        let isAsked = false;
        const subscription = this._gpsService.fixes().subscribe((fix) => {
            // The speedometer can use the GPS too, and that isn't for the recording.
            if (this.wantsGps() || isRiding(this._rideService.snapshot())) {
                this._tally.positions += 1;
                this._addEvent('gps', '', { fix, time: fix.time });
            }
        });
        this._useGps();
        subscription.add(
            this._gpsService.state().subscribe(({ signal }) => {
                // The browser wants to ask again, and the user knows why.
                if (signal === 'off' && this.wantsGps() && !isAsked) {
                    isAsked = true;
                    this._gpsService.setEnabled(true);
                }
            })
        );

        return subscription;
    }

    private _lossText(known: number, unknown: number) {
        return known
            ? `${known} frames${unknown ? ', maybe more' : ''}`
            : 'an unknown number of frames';
    }

    private _nextClock(reason: string) {
        // One that wasn't used yet is good enough.
        if (this._clocks[this._clocks.length - 1]?.relation() !== null) {
            this._clocks.push(new ClockEstimator());
        }

        this._rideService.can.restart(this);
        this._addEvent('clock', reason, { clock: this._clocks.length - 1 });

        if (this._clocks.length > MAX_CLOCKS) {
            this._fail(
                new Problem(
                    'adapterFormat',
                    'REV_6406 The clock of the adapter starts over all the time'
                )
            );
        }
    }

    private _problem(error: unknown) {
        return problemText(error, this._text);
    }

    private _receiveFrames(frames: CanFrame[], received: number) {
        const time = steadyNow();
        this._clock(frames[frames.length - 1].time, received);
        // A ride has everything too, for when one of them is deleted.
        this._rideService.can.add(this, frames, received);

        for (const frame of frames) {
            this._buffer.add(frame, this._clocks.length - 1);
        }

        this._tally.frames += frames.length;
        this._lastFrame = time;

        // The browser slows timers down while the page is in the background.
        if (
            this._buffer.count >= this.timing.maxFrames ||
            time - this._lastStore >= this.timing.store
        ) {
            this._save();
        }
    }

    private async _remove(id: number) {
        // Never one that is still being made, here or in another tab.
        const held = await this._store.held();

        if (held.includes(id) && !this._finished.has(id)) {
            return;
        }

        await this._store.remove(id);

        if (!(await this._store.get(id))) {
            this._forget(id);
        }
    }

    private _reset() {
        this._broken = false;
        this._buffer = new FrameBuffer();
        this._busErrors = 0;
        this._clocks = [new ClockEstimator()];
        this._rideService.can.restart(this);
        this._clockSkew = steadyNow() - performance.now();
        this._confirmsFrames = false;
        this._counts = [];
        this._damaged = 0;
        this._events = [];
        this._failure = null;
        this._info = null;
        this._lastBusError = -Infinity;
        this._lastStore = steadyNow();
        this._losses = { count: 0, known: 0, unknown: 0 };
        this._nextEvent = 1;
        this._nextMark = 1;
        this._stored = null;
        this._tally = newTally();
        this._waiting = 0;
        this._writing = Promise.resolve();
        this._update({
            busErrors: false,
            interrupted: false,
            lastSet: null,
            lowSpace: false,
            question: null,
            quiet: false,
            rate: 0,
            script: { ...this.snapshot().script, marks: [], next: 0 },
        });
    }

    // Stores everything since the last time. The parts wait for each other, so
    // that nothing is missing in the middle. Tells if this part is stored.
    private async _save(): Promise<boolean> {
        if (!this._info || this._broken) {
            return false;
        }

        if (this._busErrors) {
            this._addEvent('errors', `${this._busErrors} errors on the bus`);
            this._busErrors = 0;
        }

        if (this._damaged) {
            this._addEvent('damaged', `${this._damaged} messages`);
            this._damaged = 0;
        }

        const { known, unknown } = this._losses;

        if (known || unknown) {
            this._addEvent(
                'lost',
                `${this._lossText(known, unknown)}, in several places before this`
            );
        }

        this._losses = { count: 0, known: 0, unknown: 0 };
        const part = {
            events: this._events.splice(0),
            frames: this._buffer.take(),
            info: { ...this._currentInfo(), saved: steadyNow() },
        };
        this._lastStore = steadyNow();
        this._waiting += 1;
        let isStored = false;
        const writing = this._writing.then(async () => {
            if (this._broken) {
                return;
            }

            try {
                await this._store.append(part);
                this._stored = part.info;
                this._waiting -= 1;
                isStored = true;
            } catch (error) {
                this._storageFailed(error as Error);
            }
        });
        this._writing = writing;

        if (this._waiting > this.timing.maxWaiting) {
            this._storageFailed(
                new Problem('storageFailed', 'REV_6403 Storing takes too long')
            );
        }

        await writing;

        return isStored;
    }

    private _sink(attempt: number): SourceSink {
        // Nothing of an earlier recording may get into this one.
        const only =
            <T extends unknown[]>(action: (...values: T) => void) =>
            (...values: T) => {
                if (attempt === this._attempt && !this._broken) {
                    action(...values);
                }
            };

        return {
            busErrors: only((count) => {
                this._busErrors += count;
                this._lastBusError = steadyNow();
            }),
            clock: only((device, received, sent) =>
                this._clock(device, received, sent)
            ),
            damaged: only(() => {
                this._tally.damaged += 1;
                this._damaged += 1;
            }),
            failed: only((error) => this._fail(error)),
            frames: only((frames, received) =>
                this._receiveFrames(frames, received)
            ),
            interrupted: only(() => {
                this._tally.interrupted += 1;
                this._addEvent('interrupted');
                this._update({
                    info: this._info && this._currentInfo(),
                    interrupted: true,
                });
                this._save();
            }),
            lost: only((count, before) => {
                const isUnknown = count === null;
                this._rideService.can.lose(count ?? 1);
                this._tally[isUnknown ? 'lostUnknown' : 'lost'] += count ?? 1;
                this._losses.count += 1;

                if (this._losses.count > MAX_LOSSES) {
                    this._losses[isUnknown ? 'unknown' : 'known'] += count ?? 1;

                    return;
                }

                this._addEvent(
                    'lost',
                    this._lossText(count ?? 0, isUnknown ? 1 : 0),
                    before === null
                        ? {}
                        : {
                              device: {
                                  segment: this._clocks.length - 1,
                                  time: before,
                              },
                          }
                );
            }),
            restarted: only((isCertain) => {
                this._tally.lostUnknown += 1;
                this._nextClock(
                    isCertain
                        ? 'the adapter started again'
                        : 'the adapter started again, or the clock of this phone or computer was set'
                );
            }),
            resumed: only(() => {
                this._addEvent('resumed');
                // It was not the bus that was quiet until now.
                this._lastFrame = steadyNow();
                this._update({ interrupted: false, quiet: false });
            }),
        };
    }

    private _storageFailed(error: Error) {
        if (!this._broken) {
            this._broken = true;
            this._fail(error);
        }
    }

    private readonly _text: GetText = (id, values) =>
        this._i18nService.get(id, values);

    private _tick() {
        const time = steadyNow();

        if (time - this._lastStore >= this.timing.store) {
            this._save();
        }

        if (time - this._lastSpaceCheck >= this.timing.space) {
            this._lastSpaceCheck = time;
            this._store.space().then((space) =>
                this._update({
                    lowSpace: space !== null && space < LOW_SPACE,
                })
            );
        }

        // The average of the last 2 seconds
        const { frames } = this._tally;
        this._counts.push({ frames, time });
        this._counts = this._counts.slice(-5);
        const [first] = this._counts;
        const passed = (time - first.time) / 1000;
        const quiet = time - this._lastFrame >= this.timing.quiet;
        this._update({
            busErrors: quiet && time - this._lastBusError < this.timing.quiet,
            info: this._currentInfo(),
            quiet,
            rate: passed ? Math.round((frames - first.frames) / passed) : 0,
        });
    }

    private _update(changes: Partial<RecordingState>) {
        if (changes.phase === 'idle') {
            this._releaseSource();
            this._releaseSource = () => {};
        }

        this._state.next({ ...this.snapshot(), ...changes });
    }

    private _useGps() {
        if (this._info && !this._subscriptions.closed && this.wantsGps()) {
            this._gpsService.use('recording');
        } else {
            this._gpsService.release('recording');
        }
    }

    private _visibilityChanged() {
        const { phase } = this.snapshot();

        if (document.visibilityState === 'hidden') {
            this._closing.forEach((action) => action());
        }

        if (!this._info || !['recording', 'stopping'].includes(phase)) {
            return;
        }

        if (document.visibilityState === 'hidden') {
            this._tally.background += 1;
            this._addEvent('background');
            this._update({ info: this._currentInfo() });
            this._save();
        } else {
            this._addEvent('foreground');
        }
    }

    // Waits until everything is stored, and returns what that was.
    private async _written(): Promise<RecordingInfo> {
        let writing;

        // A note can still be added meanwhile.
        do {
            writing = this._writing;

            if (!(await this._limit(writing, this.timing.write))) {
                this._storageFailed(
                    new Problem(
                        'storageFailed',
                        'REV_6407 Storing the end takes too long'
                    )
                );
            }
        } while (!this._broken && writing !== this._writing);

        if (!this._broken) {
            return this._stored!;
        }

        this._addEvent('source', ENDED_BY_PROBLEM);
        const [event] = this._events.slice(-1);
        const { marks } = this.snapshot();
        const cutOff = (info: RecordingInfo): RecordingInfo => ({
            ...info,
            ended: info.saved,
            unfinished: true,
        });
        let info = cutOff(this._stored ?? this._info!);
        // This is small, so it may still fit. The marks can be missing because of
        // the same problem. If it fails as well, the recording looks like one that
        // was cut off, and nothing of what was stored is lost. A part that was only
        // slow can be there by now.
        await this._limit(
            this._store
                .update(info.id, cutOff, [...marks, event])
                .then((x) => (info = x ?? info)),
            this.timing.quiet
        );

        return info;
    }
}
