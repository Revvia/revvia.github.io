import { BehaviorSubject, Subject, Subscription } from 'rxjs';
import { BluetoothService } from './bluetooth.service';
import { CanCollector } from '../ride/can-collector';
import { ControllerService } from './controller.service';
import { di } from 'fudgel';
import type {
    Fix,
    Ride,
    RideChunk,
    RideEvent,
    RideInfo,
    RideMessage,
} from '../ride/ride';
import { FRAME_BYTES } from '../recording/frames';
import { GetText } from '../i18n/fill-text';
import { GpsService } from './gps.service';
import { HistoryService } from './history.service';
import { I18nService } from '../i18n/i18n.service';
import { MAX_FILE_SIZE, parseRide } from '../ride/ride-file';
import { packFrames, unpackFrames } from '../ride/packed-frames';
import { PreferenceService } from './preference.service';
import { Problem, problemText } from '../controller/problem';
import { ReportedMessage, ReportService } from './report.service';
import { RideCounter } from '../ride/counters';
import { RideStore } from './ride-store';
import type { Sample } from '../controller/history';
import { SettingsService } from './settings.service';
import { steadyNow } from '../controller/clock';
import { versionText } from '../controller/version';
import { WakeLockService } from './wake-lock.service';
import { within } from '../controller/async';

export interface RideState {
    // Why the last thing didn't work, in plain language
    error: string | null;
    // The ride that is being recorded
    info: RideInfo | null;
    // A file is being stored.
    isOpening: boolean;
    phase: 'idle' | 'recording' | 'starting' | 'stopping';
}

export interface RideList {
    // Null until it was read
    all: RideInfo[] | null;
    // Another tab is recording these.
    held: number[];
    // Bytes that are left
    space: number | null;
}

// Rows of an opened file that are stored at once
const IMPORT_ROWS = 5000;

const newChunk = () => ({
    fixes: [] as Fix[],
    messages: [] as RideMessage[],
    samples: [] as Sample[],
});

export const cutOffNews = ({ all }: RideList) =>
    (all ?? []).filter((x) => x.cutOffNews);

export const isRiding = ({ phase }: RideState) => phase !== 'idle';

// Records rides: the live data of the controller, and what the GPS says. Either
// can be missing. Everything that the controller, the GPS and CAN adapters said is
// kept too, so that old rides can be read again when more is known about it. This
// only listens and sends nothing. It continues on every page, and stores everything
// every few seconds.
export class RideService {
    // RecordingService adds what its adapter hears.
    can = new CanCollector();
    // How many places on the page show and stop the ride. The bar isn't needed
    // next to them.
    controls = new BehaviorSubject(0);
    // The user wants to see them.
    controlsWanted = new Subject<void>();
    timing = {
        // The clock was set, or the phone slept
        clockJump: 1000,
        // For the browser to show something
        paint: 50,
        store: 2000,
        // For the last part to be stored
        write: 30000,
    };
    private _bluetoothService = di(BluetoothService);
    private _chunk = newChunk();
    private _clockSkew = 0;
    private _counter = new RideCounter();
    private _events: RideEvent[] = [];
    private _finished = new Set<number>();
    private _gpsService = di(GpsService);
    private _i18nService = di(I18nService);
    // A file that is being stored
    private _importing: number | null = null;
    // Only while recording
    private _info: RideInfo | null = null;
    private _known = new Set<number>();
    private _list = new BehaviorSubject<RideList>({
        all: null,
        held: [],
        space: null,
    });
    private _nextEvent = 1;
    private _preferenceService = di(PreferenceService);
    private _release = () => {};
    private _reportService = di(ReportService);
    private _settingsService = di(SettingsService);
    private _state = new BehaviorSubject<RideState>({
        error: null,
        info: null,
        isOpening: false,
        phase: 'idle',
    });
    // What was stored last
    private _stored: RideInfo | null = null;
    private _subscriptions = new Subscription();
    private _wakeLockService = di(WakeLockService);
    private _writing: Promise<void> = Promise.resolve();

    constructor(
        private _store = di(RideStore),
        private _controllerService = di(ControllerService),
        private _historyService = di(HistoryService)
    ) {
        document.addEventListener('visibilitychange', () =>
            this._visibilityChanged()
        );
        // The last chance when the page is closed
        window.addEventListener('pagehide', () => this._save());
    }

    clearError() {
        this._update({ error: null });
    }

    // The user knows about the rides that were cut off.
    async clearCutOff() {
        try {
            for (const { id } of cutOffNews(this.listSnapshot())) {
                await this._store.update(id, (info) => ({
                    ...info,
                    cutOffNews: false,
                }));
            }
        } catch (error) {
            this._fail(error);
        }

        await this.refresh();
    }

    list() {
        return this._list.asObservable();
    }

    listSnapshot() {
        return this._list.getValue();
    }

    // One ride. Null when it can't be read, and then the state says why. "withRaw" is
    // for a file, which has everything.
    async load(id: number, withRaw = false): Promise<Ride | null> {
        try {
            const info = await this._store.get(id);

            if (!info) {
                throw new Problem('recordingDeleted', 'REV_6503 It is gone');
            }

            const events = await this._store.events(id);
            const { messages, ...rows } = newChunk();
            let count = 0;
            const read = (add?: (frames: Uint8Array) => Promise<void>) =>
                this._store.forEachChunk(id, async (chunk) => {
                    chunk.fixes.forEach((x) => rows.fixes.push(x));
                    chunk.samples.forEach((x) => rows.samples.push(x));

                    if (add) {
                        chunk.messages?.forEach((x) => messages.push(x));
                    }

                    if (add && chunk.frames?.length) {
                        count += chunk.frames.length / FRAME_BYTES;
                        await add(chunk.frames);
                    }
                });

            // A ride from before has nothing of it.
            if (!withRaw || info.messages === undefined) {
                await read();

                return { ...rows, events, info };
            }

            const packed = await packFrames(read);
            const clocks = info.clocks ?? [];

            return {
                ...rows,
                events,
                info,
                raw: {
                    can: count ? { clocks, count, packed } : null,
                    messages,
                },
            };
        } catch (error) {
            this._fail(error);

            return null;
        }
    }

    markExported(id: number) {
        return this._change(id, { exported: true });
    }

    // Stores a ride from a file, and returns its ID. Null when that didn't work, or
    // while another one is being stored.
    async openFile(file: Pick<File, 'size' | 'text'>) {
        if (this.snapshot().isOpening) {
            return null;
        }

        this._update({ error: null, isOpening: true });
        // Reading a long ride keeps the page busy, so it has to be visible before.
        await new Promise((resolve) => setTimeout(resolve, this.timing.paint));
        let id: number | null = null;
        let release = () => {};

        try {
            if (file.size > MAX_FILE_SIZE) {
                throw new Problem('rideFileSize', 'REV_6504 Too big');
            }

            const text = await file.text().catch(() => {
                throw new Problem('fileRead', 'REV_6505 Reading failed');
            });
            const { events, info, ...ride } = parseRide(text);
            const { id: _id, ...rest } = info;
            // Without its end until all of it is stored, or a part would look
            // complete after the page was closed.
            id = await this._store.create({ ...rest, ended: null });
            this._importing = id;
            release = this._store.hold(id);
            await this._import({ ...info, id }, events, ride);
        } catch (error) {
            // Nothing of it stays.
            if (id !== null) {
                await this._store.remove(id).catch(() => {});
            }

            id = null;
            this._fail(error);
        }

        if (this._importing !== null) {
            this._finished.add(this._importing);
            this._importing = null;
            release();
        }

        await this.refresh();
        this._update({ isOpening: false });

        return id;
    }

    async refresh() {
        try {
            let all = await this._store.list();
            const held = (await this._store.held()).filter(
                (id) => !this._finished.has(id)
            );
            const cutOff = all.filter(
                ({ ended, id }) =>
                    ended === null &&
                    !held.includes(id) &&
                    id !== this._importing &&
                    id !== this._info?.id
            );

            // The page was closed or crashed.
            for (const { id, imported } of cutOff) {
                if (imported) {
                    // The user still has the file with all of it.
                    await this._store.remove(id, (x) => x.ended === null);
                } else {
                    // Everything until then is there.
                    await this._store.update(id, (info) =>
                        info.ended === null
                            ? { ...this._cutOff(info), cutOffNews: true }
                            : null
                    );
                }
            }

            if (cutOff.length) {
                all = await this._store.list();
            }

            this._list.next({
                // One from a file can be older than the others.
                all: all
                    .filter((x) => x.id !== this._importing)
                    .sort((a, b) => b.started - a.started),
                held: held.filter((id) => id !== this._info?.id),
                space: await this._store.space(),
            });
        } catch (error) {
            this._fail(error);
        }
    }

    // Never one that is still being recorded, here or in another tab.
    async remove(id: number) {
        try {
            const held = await this._store.held();

            if (
                id !== this._info?.id &&
                (!held.includes(id) || this._finished.has(id))
            ) {
                await this._store.remove(id);
            }
        } catch (error) {
            this._fail(error);
        }

        await this.refresh();
    }

    async setNote(id: number, note: string) {
        await this._change(id, { exported: false, note });
    }

    // In kg. Also used for the next rides.
    async setWeight(id: number, weight: number | null) {
        if (weight === null) {
            this._preferenceService.weight.reset();
        } else {
            this._preferenceService.weight.setItem(weight);
        }

        await this._change(id, { exported: false, weight });
    }

    snapshot() {
        return this._state.getValue();
    }

    async start() {
        if (isRiding(this.snapshot())) {
            return;
        }

        this._update({ error: null, phase: 'starting' });
        const time = steadyNow();
        const info: Omit<RideInfo, 'id'> = {
            app: versionText(__BUILD_DATE__, __REVVIA_VERSION__),
            clockJumps: 0,
            cutOffNews: false,
            distance: null,
            ended: null,
            exported: false,
            fixes: 0,
            frames: 0,
            hidden: 0,
            imported: false,
            messages: 0,
            negative: null,
            note: '',
            positive: null,
            rows: 0,
            saved: time,
            started: time,
            unfinished: false,
            weight: this._preferenceService.weight.getItem(),
        };

        try {
            this._store.protect();
            const id = await this._store.create(info);
            this._info = { ...info, id };
            this._release = this._store.hold(id);
        } catch (error) {
            this._update({ phase: 'idle' });
            this._fail(error);

            return;
        }

        this._clockSkew = steadyNow() - performance.now();
        this._counter = new RideCounter();
        this._chunk = newChunk();
        this._events = [];
        this._known.clear();
        this._nextEvent = 1;
        this._stored = this._info;
        this._writing = Promise.resolve();
        this._wakeLockService.request('ride');
        this._gpsService.use('ride');
        this._subscriptions = new Subscription();
        this._subscriptions.add(
            // The history service listens first, so it already has this data.
            this._controllerService
                .live()
                .subscribe(() => this._addSample(this._historyService.latest!))
        );
        this._subscriptions.add(
            this._gpsService.fixes().subscribe((fix) => this._addFix(fix))
        );
        this._listenToAll();
        const timer = setInterval(() => this._save(), this.timing.store);
        this._subscriptions.add(() => clearInterval(timer));
        this._update({ info: this._info, phase: 'recording' });

        if (cutOffNews(this.listSnapshot()).length) {
            await this.clearCutOff();
        }
    }

    state() {
        return this._state.asObservable();
    }

    // Returns the ID of the ride. Null when nothing was recorded, and then there
    // is no ride either.
    async stop(): Promise<number | null> {
        if (!this._info || this.snapshot().phase !== 'recording') {
            return null;
        }

        const { id } = this._info;
        this._update({ phase: 'stopping' });
        this._subscriptions.unsubscribe();
        this._bluetoothService.hearAll(false);
        this._gpsService.release('ride');
        this._wakeLockService.release('ride');
        this._checkClock();
        this._info = { ...this._info, ended: steadyNow() };
        this._save();
        this.can.end();
        await within(this._writing, this.timing.write, () => {
            this._stored = this._cutOff(this._stored!);

            return new Problem(
                'storageFailed',
                'REV_6507 Storing took too long'
            );
        }).catch((error) => this._fail(error));
        const { frames, rows } = this._stored!;
        const isEmpty = !rows && !frames;
        this._finished.add(id);
        this._release();
        this._info = null;

        if (isEmpty) {
            await this._store.remove(id).catch(() => {});
        }

        await this.refresh();
        this._update({ info: null, phase: 'idle' });

        return isEmpty ? null : id;
    }

    private _addEvent(kind: 'clock' | 'hidden' | 'shown') {
        this._events.push({ kind, n: this._nextEvent, time: steadyNow() });
        this._nextEvent += 1;
    }

    private _addFix(fix: Fix) {
        this._chunk.fixes.push(fix);
        this._counter.addFix(fix);
    }

    private _addSample(sample: Sample) {
        const { connection } = sample;

        // Live data only comes from a controller whose settings were just read, so
        // these are the ones that it uses. Without the changes of the user.
        if (!this._known.has(connection)) {
            this._known.add(connection);
            const settings =
                this._settingsService.snapshot().controller?.original;

            if (settings) {
                this._events.push({
                    connection,
                    kind: 'settings',
                    n: this._nextEvent,
                    settings,
                    time: sample.time,
                });
                this._nextEvent += 1;
            }
        }

        this._chunk.samples.push(sample);
        this._counter.addSample(sample);
    }

    private _addMessage({ bytes, kind }: ReportedMessage) {
        this._chunk.messages.push({
            bytes: bytes.replace(/ /g, ''),
            isSent: kind === 'TX',
            time: steadyNow(),
        });
    }

    private async _change(id: number, changes: Partial<RideInfo>) {
        try {
            if (
                !(await this._store.update(id, (x) => ({ ...x, ...changes })))
            ) {
                throw new Problem('recordingDeleted', 'REV_6506 It is gone');
            }
        } catch (error) {
            this._fail(error);
        }

        await this.refresh();
    }

    private _checkClock() {
        // Normally, both clocks of the browser run at the same speed.
        const skew = steadyNow() - performance.now();

        if (Math.abs(skew - this._clockSkew) > this.timing.clockJump) {
            const info = this._info!;
            this._addEvent('clock');
            this._info = { ...info, clockJumps: info.clockJumps + 1 };
        }

        this._clockSkew = skew;
    }

    private _cutOff(info: RideInfo): RideInfo {
        return { ...info, ended: info.saved, unfinished: true };
    }

    private _fail(error: unknown) {
        this._update({ error: problemText(error, this._text) });
    }

    // Stores a ride from a file in parts. It only gets its end with the last one.
    private async _import(
        info: RideInfo,
        events: RideEvent[],
        { fixes, raw, samples }: Omit<Ride, 'events' | 'info'>
    ) {
        const { can = null, messages = [] } = raw ?? {};
        const length = Math.max(
            1,
            fixes.length,
            messages.length,
            samples.length
        );
        let rest = events;
        let stored: RideInfo = {
            ...info,
            ended: null,
            ...(raw && { frames: 0, messages: 0 }),
            rows: 0,
        };
        const store = async (chunk: RideChunk, isLast: boolean) => {
            const { frames, messages: some } = chunk;
            stored = {
                ...stored,
                ...(raw && {
                    frames:
                        stored.frames! + (frames?.length ?? 0) / FRAME_BYTES,
                    messages: stored.messages! + (some?.length ?? 0),
                }),
                rows: stored.rows + chunk.fixes.length + chunk.samples.length,
            };
            const first = rest;
            rest = [];
            await this._store.append(
                isLast ? { ...stored, ended: info.ended } : stored,
                chunk,
                first
            );
        };

        for (let i = 0; i < length; i += IMPORT_ROWS) {
            const part = <T>(all: T[]) => all.slice(i, i + IMPORT_ROWS);
            await store(
                {
                    fixes: part(fixes),
                    messages: part(messages),
                    samples: part(samples),
                },
                !can && i + IMPORT_ROWS >= length
            );
        }

        if (can) {
            await unpackFrames(can, (frames) =>
                store({ fixes: [], frames, samples: [] }, false)
            );
            await store({ fixes: [], samples: [] }, true);
        }
    }

    // What isn't understood now can be later.
    private _listenToAll() {
        this.can.begin();
        this._subscriptions.add(
            this._reportService
                .messages()
                .subscribe((message) => this._addMessage(message))
        );
        this._subscriptions.add(
            this._bluetoothService
                .canPackets()
                .subscribe(({ frames, lost, received, source }) => {
                    this.can.lose(lost);
                    this.can.add(source, frames, received);
                })
        );
        this._bluetoothService.hearAll(true);
    }

    // Stores everything since the last time. The parts wait for each other, so
    // that nothing is missing in the middle.
    private _save() {
        if (!this._info) {
            return;
        }

        // Nothing happens after the end.
        if (this._info.ended === null) {
            this._checkClock();
        }

        const { clocks, frames, lost } = this.can.take();

        if (lost) {
            this._events.push({
                count: lost,
                kind: 'lost',
                n: this._nextEvent,
                time: steadyNow(),
            });
            this._nextEvent += 1;
        }

        const chunk = { ...this._chunk, frames };
        const events = this._events;
        const { fixes, messages, samples } = chunk;
        this._chunk = newChunk();
        this._events = [];
        this._info = {
            ...this._info,
            ...this._counter.totals,
            clocks,
            fixes: this._info.fixes + fixes.length,
            frames: this._info.frames! + frames.length / FRAME_BYTES,
            messages: this._info.messages! + messages.length,
            rows: this._info.rows + fixes.length + samples.length,
            saved: steadyNow(),
        };
        const info = this._info;
        const isLast = info.ended !== null;
        this._writing = this._writing.then(async () => {
            // After a failure, what comes later would hide the gap.
            if (this._stored?.unfinished) {
                return;
            }

            try {
                await this._store.append(info, chunk, events);
                this._stored = info;
            } catch (error) {
                this._stored = this._cutOff(this._stored!);
                this._storageFailed(error, isLast);
            }
        });
        this._update({ info });
    }

    // Everything until the last time is stored. Often there is still space for the
    // few bytes that say so. If not, refresh() does it later.
    private _storageFailed(error: unknown, isStopping: boolean) {
        const { id } = this._stored!;
        this._store
            .update(id, (info) => this._cutOff(info))
            .catch(() => {})
            .then(() => (isStopping ? null : this.stop()))
            .then(() => this._fail(error));
    }

    private readonly _text: GetText = (id, values) =>
        this._i18nService.get(id, values);

    private _update(changes: Partial<RideState>) {
        this._state.next({ ...this.snapshot(), ...changes });
    }

    private _visibilityChanged() {
        if (!this._info || this._info.ended !== null) {
            return;
        }

        if (document.visibilityState === 'hidden') {
            this._info = { ...this._info, hidden: this._info.hidden + 1 };
            this._addEvent('hidden');
            this._save();
        } else {
            this._addEvent('shown');
        }
    }
}
