import assert from 'node:assert/strict';
import { startsLearning } from '../src/controller/write-plan';
import { AsyncLocalStorage } from 'node:async_hooks';
import { BehaviorSubject, Subject } from 'rxjs';
import { di } from 'fudgel';
import { PreferenceService } from '../src/services/preference.service';
import {
    ControllerRecord,
    isAnother,
    isOpen,
    isOutdated,
    writeTask,
    writeVerdict,
} from '../src/controller/write-state';
import { copyField, readField } from '../src/controller/field-values';
import { EXAMPLE, openTab, stored, verdictOf } from './write-tab';
import { FieldName, fields } from '../src/fields';
import { SimulatedController, without } from './write-controller';
import { test } from 'node:test';
import { text } from './helpers';
import { TemperatureUnit } from '../src/controller/temperature';
import type { WriteChoices } from '../src/controller/show-write';
import { WriteOutcome, writeOutcome } from '../src/controller/show-outcome';

// Random things happen to controllers and to the page: refused values, lost
// connections, phones that sleep, two tabs, a full or damaged storage, other
// software. Everything runs with its own clock, so nothing depends on how fast
// the computer is, and hours pass in a moment.
//
// The model here knows what every controller really has, and what the user wanted
// it to have. It uses nothing of write-state.ts for that, except what was learned.
// To follow the page like a user, and for records that were mixed up, it uses what
// the page says. After every step it judges that:
//
// - never better than the truth, and never green when it has read something else
// - an answer of the user is enough, and nothing that is different stays hidden
// - no unsolved problem disappears
// - following the page solves everything in the end
//
// More of it: SEEDS=120 FIRST=1 npx tsx ... (see the README). A seed that
// failed: FIRST=<seed> SEEDS=1 TRACE=1.

const COUNT = Number(process.env.SEEDS ?? 12);
const FIRST = Number(process.env.FIRST ?? 1);
const STEPS = 22;
// The function of a port for self-learning
const LEARNING = 21;
const MEMORY_FAULT = 1 << 9;
const CAN = 101;
// Nothing in the page says what it does.
const UNKNOWN_BIT = { byte: 51, mask: 0x80 };

// ---- The clock, the storage and the locks of the browser ----

// Whose code runs now. When a tab is closed, nothing of it goes on.
const running = new AsyncLocalStorage<Tab>();
const dead = new WeakSet<Tab>();
const realImmediate = setImmediate;
const drain = () => new Promise<void>((resolve) => realImmediate(resolve));

const world = {
    // Tabs in the background get their events later.
    isLate: false,
    limit: Infinity,
    listeners: [] as {
        name: string;
        run: (event?: { key: string }) => void;
        tab: Tab;
    }[],
    now: Date.now(),
    timers: new Map<number, { at: number; run: () => void; tab?: Tab }>(),
    timerId: 0,
};

const passes = async (ms: number) => {
    const end = world.now + ms;
    await drain();

    for (;;) {
        let next: [number, number] | null = null;

        for (const [id, { at }] of world.timers) {
            if (!next || at < next[1]) {
                next = [id, at];
            }
        }

        if (!next || next[1] > end) {
            break;
        }

        const { run, tab } = world.timers.get(next[0])!;
        world.timers.delete(next[0]);
        world.now = Math.max(world.now, next[1]);

        if (!tab || !dead.has(tab)) {
            run();
            await drain();
        }
    }

    world.now = Math.max(world.now, end);
};

const ends = async (what: Promise<unknown>) => {
    let isDone = false;
    let failure: unknown = null;
    what.then(
        () => (isDone = true),
        (error) => {
            isDone = true;
            failure = error;
        }
    );

    for (let i = 0; i < 4000 && !isDone; i += 1) {
        await passes(50);
    }

    assert.ok(isDone, 'it ends');
    assert.equal(failure, null);
};

const installWorld = () => {
    const globals = globalThis as any;
    globals.setTimeout = (run: any, ms = 0) => {
        world.timerId += 1;
        const tab = running.getStore();
        const bound = () => (tab ? running.run(tab, run) : run());
        world.timers.set(world.timerId, {
            at: world.now + Math.max(0, ms),
            run: bound,
            tab,
        });

        return world.timerId;
    };
    globals.clearTimeout = (id: number) => world.timers.delete(id);
    Date.now = () => world.now;
    performance.now = () => world.now;
    const addEventListener = (name: string, run: any) => {
        const tab = running.getStore();

        if (tab) {
            world.listeners.push({ name, run, tab });
        }
    };
    globals.window.addEventListener = addEventListener;
    globals.document.addEventListener = addEventListener;
    globals.localStorage = {
        getItem: (key: string) => stored.get(key) ?? null,
        removeItem: (key: string) => {
            stored.delete(key);
            tellOthers(key);
        },
        setItem: (key: string, value: string) => {
            const others = [...stored].filter(([x]) => x !== key);
            const size = others.reduce((sum, [, x]) => sum + x.length, 0);

            if (size + value.length > world.limit) {
                throw new Error('QuotaExceededError');
            }

            stored.set(key, value);
            tellOthers(key);
        },
    };
};

const tell = (
    name: string,
    task: (tab: Tab, run: (event?: { key: string }) => void) => void
) =>
    world.listeners
        .filter((x) => x.name === name && !dead.has(x.tab))
        .forEach(({ run, tab }) => task(tab, run));

const tellOthers = (key: string) => {
    const from = running.getStore();
    tell('storage', (tab, run) => {
        if (tab !== from && !world.isLate) {
            running.run(tab, () => setTimeout(() => run({ key }), 1));
        }
    });
};

const setHidden = (isHidden: boolean) => {
    Object.assign(document, { hidden: isHidden });
    tell('visibilitychange', (tab, run) => running.run(tab, () => run()));
};

interface Held {
    mode: string;
    name: string;
    tab?: Tab;
}

// As in the specification of Web Locks: in the order of the requests
class Locks {
    held: Held[] = [];
    private _waiting: (Held & { start: () => void })[] = [];

    async query() {
        return { held: this.held.map(({ mode, name }) => ({ mode, name })) };
    }

    async request(name: string, options: any, task: (lock: any) => any) {
        const { ifAvailable, mode = 'exclusive', signal } = options;
        const lock: Held = { mode, name, tab: running.getStore() };

        if (
            this._isFree(lock) &&
            !this._waiting.some((x) => x.name === lock.name)
        ) {
            this.held.push(lock);
        } else if (ifAvailable) {
            return task(null);
        } else {
            await new Promise<void>((resolve, reject) => {
                const entry = { ...lock, start: resolve };
                Object.assign(lock, { entry });
                this._waiting.push(entry);
                signal?.addEventListener('abort', () => {
                    if (this._waiting.includes(entry)) {
                        this._waiting = this._waiting.filter(
                            (x) => x !== entry
                        );
                        this._next();
                        reject(signal.reason);
                    }
                });
            });
            this.held.push(lock);
        }

        try {
            return await task({ mode, name });
        } finally {
            this.held = this.held.filter((x) => x !== lock);
            this._next();
        }
    }

    // The browser does that when a tab is closed.
    release(tab: Tab) {
        this.held = this.held.filter((x) => x.tab !== tab);
        this._waiting = this._waiting.filter((x) => x.tab !== tab);
        this._next();
    }

    private _isFree({ mode, name }: Held) {
        return !this.held.some(
            (x) =>
                x.name === name &&
                (mode === 'exclusive' || x.mode === 'exclusive')
        );
    }

    private _next() {
        const [next] = this._waiting;

        if (next && this._isFree(next)) {
            this._waiting.shift();
            next.start();
        }
    }
}

// ---- What is really true ----

// The user and the vehicles. Settings are compared without the bytes that say
// nothing.
class Vehicle {
    readonly device: SimulatedController;
    // Everything that was read from it
    history: string[] = [];
    // The settings changed by themselves at a start.
    hasLearned = false;
    // Nobody has decided yet if that is what the user wants.
    isLearnedOpen = false;
    // The user closed the message.
    isClosed = false;
    // The user kept what it has since the last write.
    isKept = false;
    // The user left out something of a backup.
    isLeft = false;
    // Something may have been sent since "read".
    isUnread = false;
    // It had the memory fault when it was read after a restart.
    hasFailed = false;
    // How often it was off. The page can't know that, but the user can.
    offs = 0;
    offsAtRead = 0;
    offsAtWrite = 0;
    // What the page read last, after a write
    read: number[] | null = null;
    refused: number[] = [];
    // Settings that it had while everything was as the user wanted
    settled = new Set<string>();
    // What the user wants it to have. Null when nothing was written.
    wanted: number[] | null = null;
    // The user goes on without a proof of a restart.
    isUnproven = false;
    // It reported the memory fault when it was read.
    wasFaulty = false;

    constructor(
        readonly name: string,
        settings: readonly number[]
    ) {
        this.device = new SimulatedController(settings);
        this.device.stores = (next, now) =>
            next.map((x, i) => (this.refused.includes(i) ? now[i] : x));
        this.device.rebootDelay = 1000;
        this.device.rebooted = () => {
            if (
                learningFields.some(
                    (x) =>
                        readField(this.device.running, fields[x]) === LEARNING
                )
            ) {
                this.device.wrong.push('The motor turned by itself');
            }

            this.offs += 1;
            this.device.restart();
        };
    }

    get now() {
        return without(this.device.running);
    }

    get isOpen() {
        return (
            !!this.wanted &&
            (this.isUnread ||
                (this.wasFaulty && !this.isUnproven) ||
                (!same(this.read!, this.wanted) &&
                    !this.settled.has(seen(this.read!))))
        );
    }

    // The page has read it.
    isRead() {
        const isFaulty = !!this.device.faults;
        const isOff = this.offs > Math.max(this.offsAtRead, this.offsAtWrite);
        this.hasFailed = isFaulty && (this.hasFailed || isOff);
        this.offsAtRead = this.offs;
    }

    // The user goes on with what it has.
    isAccepted() {
        this.wanted = [...this.read!];
        this.isKept = true;
        this.settled.add(seen(this.read!));
    }

    // Nobody knows any more what was written.
    forget() {
        this.wanted = null;
        this.isUnread = false;
        this.wasFaulty = false;
        this.read = null;
    }

    // Off for some seconds
    async restarts(ms: number) {
        this.offs += 1;
        const { silent } = this.device;
        this.device.silent = true;
        await passes(ms);
        this.device.restart();

        if (
            learningFields.some(
                (x) => readField(this.device.running, fields[x]) === LEARNING
            )
        ) {
            this.hasLearned = true;
            this.isLearnedOpen = true;
            const { byte } = fields.polePairs;
            this.device.running[byte] = (this.device.running[byte] % 30) + 1;
            this.device.memory = [...this.device.running];
        }

        this.device.silent = silent;
    }
}

const learningFields = (Object.keys(fields) as FieldName[]).filter((x) =>
    x.endsWith('Program')
);
const same = (a: readonly number[], b: readonly number[]) =>
    without(a).join() === without(b).join();
const seen = (settings: readonly number[]) => without(settings).join();

// ---- A tab, and what the user does in it ----

type Tab = ReturnType<typeof makeTab>;

const makeTab = (locks: Locks) => {
    const self = {} as { tab: Tab };
    const bytes = new Subject<Uint8Array>();
    const ready = new BehaviorSubject(false);
    let from: { unsubscribe: () => void } | null = null;
    const adapter = {
        ready,
        port: {
            ready: () => ready.asObservable(),
            receive: () => bytes.asObservable(),
            sendBytes: async (data: Uint8Array) => {
                if (dead.has(self.tab)) {
                    await new Promise(() => {});
                }

                if (!ready.getValue()) {
                    throw new Error('The cable is out');
                }

                await tab.vehicle?.device.port.sendBytes(data);
            },
        },
    };
    const tab = {
        adapter,
        app: null as unknown as ReturnType<typeof openTab>,
        vehicle: null as Vehicle | null,
        // Another controller at the same adapter, without the page knowing it
        plugInto(vehicle: Vehicle | null) {
            from?.unsubscribe();
            tab.vehicle = vehicle;
            from =
                vehicle?.device.port.receive().subscribe((x) => {
                    if (ready.getValue() && !dead.has(tab)) {
                        running.run(tab, () => bytes.next(x));
                    }
                }) ?? null;
        },
    };
    self.tab = tab;
    running.run(tab, () => {
        tab.app = openTab(locks as unknown as LockManager);
        // The ones of the real app
        tab.app.controller.timing = {
            liveInterval: 250,
            liveTimeout: 1000,
            readAttempts: 3,
            readTimeout: 3000,
            retryInterval: 3000,
            settle: 300,
            trust: 2000,
            writeTimeout: 2000,
            bridgeTimeout: 2000,
            remoteTimeout: 1000,
            channel: 5,
            searchTimeout: 200,
        };
        tab.app.write.timing = {
            answer: 3000,
            otherTab: 1000,
            pause: 100,
            reads: 6,
            silentReads: 3,
            store: 1000,
            start: 4000,
            look: 2000,
            looks: 4,
        };
    });

    return tab;
};

const inTab = <T>(tab: Tab, task: () => T) => running.run(tab, task);
const factsOf = (tab: Tab) => tab.app.write.snapshot();
const askedBy = (tab: Tab, isWriting: boolean) => tab.app.asked(isWriting);
const pageOf = (tab: Tab): WriteOutcome | null => {
    const facts = factsOf(tab);
    const { contact, record } = facts;
    const { controller, current, last } = tab.app.settings.snapshot();
    const isPaused = tab.app.controller.snapshot().state === 'paused';

    return writeOutcome(
        {
            ...facts,
            isAsked:
                !!record &&
                (current || (!!controller && isPaused)) &&
                askedBy(tab, false)?.id === record.id,
            isOutdated:
                !!record &&
                !isAnother(contact, record) &&
                isOutdated(record, controller ?? last),
            isConnected: ![
                'connecting',
                'notConnected',
                'reconnecting',
            ].includes(tab.app.controller.snapshot().state),
        },
        TemperatureUnit.CELSIUS,
        text
    );
};

const usual: FieldName[] = [
    'busCurrentLimit',
    'cruiseControl',
    'hillHoldControlHHC',
    'overvoltage',
    'polePairs',
    'softStartGrade',
    'weakFluxCalibration',
];
const MODEL = fields.model.byte;
const withoutModel = (settings: readonly number[]) =>
    without(settings).map((x, i) => (i === MODEL ? 0 : x));

interface Order {
    // Null is everything, without reading.
    bytes: readonly number[] | null;
    desired: readonly number[];
    fields: readonly FieldName[];
    // The user has seen the warning about the factory mode.
    isConfirmed: boolean;
    isLeft: boolean;
    isWhole: boolean;
}

class Game {
    bad: string[] = [];
    trace: string[] = [];
    // Everything that could not be read has to stay somewhere.
    private _markers: string[] = [];
    private _locks = new Locks();
    // How many of them the user has put aside
    private _asideCount = 0;
    private _readTimes = new Map<number, number>();
    // What happens in the middle of the next write, before this page
    private _trouble: { page: number; run: () => void } | null = null;
    private _order: Order | null = null;
    private _owners = new Map<number, Vehicle>();
    private _seed: number;
    // What was known right before the write
    private _known: readonly ControllerRecord[] = [];
    // Settings when the first page was sent
    private _sentFrom: number[] = [];
    // What each tab has read last, and from which one
    private _loaded = new WeakMap<Tab, { from: Vehicle; settings: string }>();
    private _tabs: Tab[] = [];
    private _vehicles: Vehicle[];

    constructor(seed: number) {
        this._seed = seed * 7919 + 13;
        Math.random = () => this._random();
        stored.clear();
        world.limit = Infinity;
        world.listeners = [];
        world.timers.clear();
        setHidden(false);
        this._vehicles = [
            new Vehicle('A', EXAMPLE),
            // The same settings, so the page can't know which one it is.
            new Vehicle('B', EXAMPLE),
            new Vehicle('C', EXAMPLE.with(4, 77)),
        ];
        const [, b, c] = this._vehicles.map((x) => x.device);
        b.setsFault = this._is(0.5);
        b.usesLater = this._is(0.2);
        b.obeysReset = this._is(0.8);
        b.answersReset = this._is(0.8);
        di(PreferenceService).setNeedsProof(this._is(0.7));
        // It has low values, so that writing all of them changes nothing else.
        const isLimited = this._is(0.4);

        for (const at of isLimited ? [2, 7, 9, 17] : []) {
            c.memory.splice(at, 2, 0, 5);
            c.limits[at] = 60;
        }

        // The brand of the factory mode
        if (this._is(0.3)) {
            c.memory[1] |= 0xf0;
        }

        c.running = [...c.memory];

        for (const vehicle of this._vehicles) {
            vehicle.device.delay = 8;
            const { before } = vehicle.device;
            vehicle.device.before = (count, command) => {
                before(count, command);

                if (command === 'LDGET') {
                    vehicle.history.push(seen(vehicle.device.running));
                }
            };
        }
    }

    async play() {
        const list = Object.entries(this._steps()).flatMap(
            ([name, [weight, run]]) =>
                Array.from({ length: weight }, () => ({ name, run }))
        );
        await this._opens(this._vehicles[0]);

        for (let i = 0; i < STEPS && !this.bad.length; i += 1) {
            const { name, run } = this._pick(list);
            const result = await run();
            await passes(2500);
            this._judge();
            this._note(`${name} ${result ?? ''}`);
        }

        if (!this.bad.length) {
            await this._solves();
        }

        for (const { device, name } of this._vehicles) {
            device.wrong.forEach((x) => this.bad.push(`${name}: ${x}`));
        }

        [...this._tabs].forEach((x) => this._kills(x));
    }

    // ---- What is random ----

    private _random() {
        this._seed = (this._seed * 1103515245 + 12345) & 0x7fffffff;

        return (this._seed >> 8) / 0x800000;
    }

    private _below(count: number) {
        return Math.floor(this._random() * count);
    }

    private _is(chance: number) {
        return this._random() < chance;
    }

    private _pick<T>(list: readonly T[]) {
        return list[this._below(list.length)];
    }

    private get _tab() {
        return this._tabs[0];
    }

    private get _vehicle() {
        return this._tab.vehicle!;
    }

    // ---- What can happen ----

    private _steps(): Record<string, [number, () => Promise<unknown>]> {
        return {
            accept: [4, () => this._accepts()],
            again: [3, () => this._writesAgain('wanted')],
            back: [4, () => this._writesAgain('base')],
            backup: [2, () => this._writesBackup()],
            blink: [5, () => this._blinks()],
            blind: [2, () => this._writesBlind()],
            cable: [4, () => this._pullsCable()],
            closes: [2, () => this._closes()],
            compares: [4, () => this._compares()],
            damage: [1, () => this._damagesStorage()],
            edit: [8, () => this._edits()],
            fault: [2, () => this._changesFault()],
            file: [3, () => this._writesFile()],
            full: [1, () => this._fillsStorage()],
            hides: [2, () => this._hidesPage()],
            late: [3, () => this._usesLateTab()],
            learning: [2, () => this._startsLearning()],
            other: [1, () => this._usesOtherSoftware()],
            pause: [1, () => this._pauses()],
            refuses: [3, () => this._refuses()],
            reload: [2, () => this._reloads()],
            restart: [5, () => this._restarts()],
            second: [2, () => this._usesOtherTab()],
            silence: [2, () => this._isSilent()],
            sleep: [2, () => this._sleeps()],
            swap: [3, () => this._swaps()],
            trouble: [6, () => this._writesWithTrouble()],
            write: [6, () => this._editsAndWrites()],
        };
    }

    private async _accepts() {
        const tab = this._tab;
        const { record } = factsOf(tab);

        if (!record || !pageOf(tab)!.buttons.includes('accept')) {
            return 'not possible';
        }

        const vehicle = this._owners.get(record.id)!;
        await ends(inTab(tab, async () => tab.app.write.accept()));
        await passes(5);
        const now = factsOf(tab).records.find((x) => x.id === record.id)!;

        if (writeVerdict(now) === 'partly') {
            return 'changed meanwhile';
        }

        vehicle.isAccepted();

        return 'done';
    }

    // Off for so short that the page may not notice it, and sometimes something is
    // lost then.
    private async _blinks() {
        const ms = 300 + this._below(2700);
        const { device } = this._vehicle;

        if (this._is(0.4)) {
            device.memory = device.memory.with(
                fields.softStartGrade.byte,
                this._below(20)
            );
        }

        await this._vehicle.restarts(ms);
        await passes(4000);

        return ms;
    }

    // The user knows which vehicle it is, and nearly always if it was off.
    private async _answers(isWriting: boolean) {
        const tab = this._tab;

        for (let i = 0; i < 9; i += 1) {
            const asked = askedBy(tab, isWriting);

            if (!asked) {
                return;
            }

            const vehicle = tab.vehicle!;
            const isSame = this._owners.get(asked.id) === vehicle;
            const wasOff =
                vehicle.offs >
                Math.max(vehicle.offsAtRead, vehicle.offsAtWrite);
            const isSilent = vehicle.device.silent;
            await this._does((x) =>
                x.write.answer(
                    asked.id,
                    isSame,
                    isSilent ? null : wasOff && this._is(0.9)
                )
            );

            // Once is enough, also while the live data is stopped.
            if (isSame && askedBy(tab, isWriting)?.id === asked.id) {
                this.bad.push('it asks the same again');

                return;
            }
        }
    }

    private async _changesFault() {
        const { device } = this._vehicle;
        device.faults = device.faults ? 0 : MEMORY_FAULT;

        return device.faults ? 'on' : 'off';
    }

    private async _closes() {
        const tab = this._tab;
        const { record } = factsOf(tab);

        if (record) {
            await this._does((x) => x.write.close());
            const now = factsOf(tab).records.find((x) => x.id === record.id);
            const vehicle = this._owners.get(record.id);

            if (now?.isClosed && vehicle) {
                vehicle.isClosed = true;
            }
        }
    }

    private async _compares() {
        if (!factsOf(this._tab).record) {
            return 'nothing';
        }

        await this._answers(false);
        const vehicle = this._owners.get(factsOf(this._tab).record!.id);
        const buttons = pageOf(this._tab)!.buttons;
        // The user never says that when it isn't true.
        const wasOff =
            vehicle === this._vehicle &&
            vehicle.offs > vehicle.offsAtRead &&
            buttons.includes('restarted') &&
            this._is(0.7);

        if (!wasOff && !buttons.includes('compare')) {
            return 'not possible';
        }

        const isAnyway = !wasOff && buttons.includes('anyway') && this._is(0.3);
        await this._does((x) =>
            isAnyway ? x.write.checkAnyway() : x.write.check(wasOff)
        );

        return wasOff ? 'after a restart' : '';
    }

    private async _damagesStorage() {
        const marker = `marker-${this._below(1e9)}`;
        const key = this._pick(['writeState', 'writeBackups']);
        const text = stored.get(key);

        // Once is enough.
        if (!text || this._markers.length > this._asideCount) {
            return 'nothing stored';
        }

        const vehicle = this._vehicle;
        [...this._tabs].forEach((x) => this._kills(x));
        const [version, items] = JSON.parse(text);
        const damaged = items.length ? this._below(items.length) : 0;
        const ownerOf = (x: any) => this._owners.get(x?.id);
        // With two records of the same one, nobody could say what is known.
        const isOnly = !items.some(
            (x: any, i: number) =>
                i !== damaged && ownerOf(x) === ownerOf(items[damaged])
        );
        const kind = this._pick(['version', 'text', isOnly ? 'entry' : 'text']);
        stored.set(
            key,
            {
                entry: () =>
                    JSON.stringify([
                        version,
                        items.map((x: any, i: number) =>
                            i === damaged ? { ...x, id: marker } : x
                        ),
                    ]),
                text: () => `${text.slice(0, -9)}${marker}`,
                version: () => JSON.stringify([99, items, marker]),
            }[kind]!()
        );

        if (stored.get(key)!.includes(marker)) {
            this._markers.push(marker);
        }

        // What nobody knows any more isn't judged.
        if (key === 'writeState') {
            items.forEach((x: any, i: number) => {
                if (kind !== 'entry' || i === damaged) {
                    this._owners.get(x.id)?.forget();
                    this._owners.delete(x.id);
                }
            });
        }

        await this._opens(vehicle);

        return `${key} ${kind}`;
    }

    private async _edits() {
        const { settings } = this._tab.app;

        if (!settings.snapshot().viewed) {
            return 'nothing to edit';
        }

        // It can start the factory mode.
        if (this._is(0.08)) {
            inTab(this._tab, () => settings.setText('underVoltage', '2.1'));

            return 'undervoltage 2.1';
        }

        const field = this._pick(usual);
        const value =
            fields[field].type === 'boolean'
                ? this._below(2)
                : 1 + this._below(15);
        inTab(this._tab, () => settings.setText(field, String(value)));

        return `${field} ${value}`;
    }

    private async _editsAndWrites() {
        if (this._is(0.6)) {
            await this._edits();
        }

        return this._writes();
    }

    private async _fillsStorage() {
        const size = [...stored.values()].reduce((x, y) => x + y.length, 0);
        world.limit =
            world.limit < Infinity ? Infinity : size + this._below(3000);

        return world.limit;
    }

    private async _hidesPage() {
        const isOff = this._is(0.5);
        setHidden(true);

        if (isOff) {
            await this._vehicle.restarts(9000);
        } else {
            this._vehicle.device.silent = true;
            await passes(9000);
            this._vehicle.device.silent = false;
        }

        await passes(4000);
        setHidden(false);
        await passes(3000);

        return isOff ? 'and off' : 'and silent';
    }

    // It is still on, but the page can't know that.
    private async _isSilent() {
        const isLong = this._is(0.5);
        const { device } = this._vehicle;
        device.silent = true;
        await passes(isLong ? 12000 : 1500);
        device.silent = false;
        await passes(4000);

        return isLong ? 'long' : 'short';
    }

    private async _opens(vehicle: Vehicle) {
        const tab = makeTab(this._locks);
        const { port } = tab.adapter;
        const { sendBytes } = port;
        port.sendBytes = async (data) => {
            this._sees(tab, [...data]);
            await sendBytes(data);
        };
        tab.app.write.state().subscribe(() => this._reads(tab));
        this._tabs.unshift(tab);
        await this._plugsIn(tab, vehicle);

        return tab;
    }

    private async _pauses() {
        const { controller } = this._tab.app;
        inTab(this._tab, () => controller.pause());
        await passes(this._below(9000));
        const isOff = this._is(0.5);

        // Nothing is asked for, so the page doesn't see that.
        if (isOff) {
            await this._vehicle.restarts(5000);
        }

        const result = this._is(0.7) ? await this._compares() : '';
        this._judge();
        inTab(this._tab, () => controller.startLive());
        await passes(4000);

        return `${isOff ? 'and off' : ''} ${result}`;
    }

    private async _plugsIn(tab: Tab, vehicle: Vehicle) {
        tab.plugInto(vehicle);
        await ends(
            inTab(tab, () =>
                tab.app.connect(tab.adapter as any, tab.adapter.port as any)
            )
        );
        await passes(3000);
    }

    // The connection is lost, and the vehicle was on all the time or not. The next
    // one can be to another vehicle.
    private async _pullsCable() {
        const isOff = this._is(0.3);
        const next = this._is(0.6) ? this._vehicle : this._pick(this._vehicles);

        for (const tab of this._tabs) {
            inTab(tab, () =>
                this._is(0.5) ? tab.app.unplug() : tab.app.disconnect()
            );
        }

        if (isOff) {
            await this._vehicle.restarts(6000);
        }

        await passes(this._below(9000));

        for (const tab of this._tabs) {
            await this._plugsIn(tab, next);
        }

        return `${isOff ? 'and off' : ''} then ${next.name}`;
    }

    private async _refuses() {
        const vehicle = this._vehicle;
        vehicle.refused = this._is(0.4) ? [] : [fields[this._pick(usual)].byte];
        vehicle.device.forgets = this._is(0.15);
        vehicle.device.storesAtEnd = this._is(0.6);

        return `${vehicle.refused} ${vehicle.device.forgets ? 'forgets' : ''}`;
    }

    private async _reloads() {
        const vehicle = this._vehicle;
        this._kills(this._tab);
        await this._opens(vehicle);
    }

    private async _restarts() {
        await this._vehicle.restarts(9000);
        await passes(4000);
    }

    // The time goes on, and nothing runs.
    private async _sleeps() {
        const isOff = this._is(0.5);
        const next = this._is(0.7) ? this._vehicle : this._pick(this._vehicles);

        if (isOff) {
            await this._vehicle.restarts(0);
        }

        this._tabs.forEach((x) => x.plugInto(next));
        world.now += 5000 + this._below(100000);
        await passes(4000);

        return `${isOff ? 'and off' : ''} then ${next.name}`;
    }

    private async _startsLearning() {
        const { settings } = this._tab.app;
        const { controller } = settings.snapshot();
        const field = 'portPb3Program';

        if (!controller) {
            return 'nothing to edit';
        }

        const isOn = readField(controller.original, fields[field]) === LEARNING;
        inTab(this._tab, () =>
            settings.setText(field, String(isOn ? 1 : LEARNING))
        );

        return this._writes();
    }

    // Another vehicle at the same adapter. The page only sees the silence.
    private async _swaps() {
        const next = this._pick(this._vehicles);
        this._tabs.forEach((x) => x.plugInto(null));
        await passes(5000 + this._below(9000));
        this._tabs.forEach((x) => x.plugInto(next));
        await passes(5000);

        return next.name;
    }

    // It changes a model that it doesn't know, and maybe more.
    private async _usesOtherSoftware() {
        const { device } = this._vehicle;
        device.running[MODEL] = 5;
        device.memory[MODEL] = 5;
    }

    // The other tab still shows what was known before this one wrote something.
    private async _usesLateTab() {
        const [, other] = this._tabs;

        if (!other) {
            return this._usesOtherTab();
        }

        const { record } = factsOf(other);
        world.isLate = true;
        await this._edits();
        const result = await this._writes();
        const { write } = other.app;
        const press = this._pick(['accept', 'close'] as const);

        if (record && pageOf(other)!.buttons.includes(press)) {
            const now = factsOf(this._tab).records.find(
                (x) => x.id === record.id
            );
            // What this tab shows about another one can still be right.
            const isRight =
                same(now!.wanted, record.wanted) &&
                now!.write.time === record.write.time &&
                now!.readTime === record.readTime;
            await ends(inTab(other, async () => write[press]()));
            const owner = this._owners.get(record.id);

            if (isRight && owner && press === 'close') {
                owner.isClosed = true;
            } else if (isRight && owner) {
                owner.isAccepted();
            }
        }

        world.isLate = false;
        tellOthers('writeState');

        return `${press} ${result}`;
    }

    private async _usesOtherTab() {
        const vehicle = this._vehicle;

        if (this._tabs.length < 2) {
            await this._opens(vehicle);

            return 'new';
        }

        this._tabs.reverse();

        return 'the other one';
    }

    private _writesAgain(which: 'base' | 'wanted') {
        const tab = this._tab;
        const { record } = factsOf(tab);
        const settings = record?.[which];

        return !record || !settings || !pageOf(tab)!.buttons.includes(which)
            ? Promise.resolve('not possible')
            : this._writesSettings(settings, which === 'base');
    }

    private async _writesBackup() {
        const { backups } = factsOf(this._tab);
        const before = backups.length && this._pick(backups).before;

        return before ? this._writesSettings(before, false) : 'none';
    }

    private async _writesBlind() {
        // The same cable can be in another one by now.
        if (this._is(0.4)) {
            const next = this._pick(this._vehicles);
            this._tabs.forEach((x) => x.plugInto(next));
        }

        const vehicle = this._vehicle;
        const { device } = vehicle;
        device.silent = true;
        await passes(14000);

        if (this._is(0.3)) {
            const file = [...vehicle.device.memory];
            file[UNKNOWN_BIT.byte] ^= UNKNOWN_BIT.mask;
            inTab(this._tab, () =>
                this._tab.app.settings.load(file, {
                    file: 'opened',
                    time: new Date(world.now),
                })
            );
        }

        const result = await this._writes({ blind: true });
        device.silent = false;
        await passes(4000);

        return result;
    }

    private async _writesFile() {
        const settings = [
            ...(this._is(0.8) ? this._vehicle.device.memory : EXAMPLE),
        ];

        for (let i = this._below(4); i >= 0; i -= 1) {
            const { byte } = fields[this._pick(usual)];
            settings[byte] = (settings[byte] & 0xf0) | (1 + this._below(15));
        }

        if (this._is(0.3)) {
            settings[CAN] ^= 1;
        }

        if (this._is(0.3)) {
            settings[UNKNOWN_BIT.byte] ^= UNKNOWN_BIT.mask;
        }

        if (this._is(0.2)) {
            settings[MODEL] = 3;
        }

        if (this._is(0.1)) {
            settings[1] |= 0xf0;
        }

        return this._writesSettings(settings, false, {
            withCalibration: this._pick([null, true, false]),
            withCan: this._pick([null, true, false]),
        });
    }

    private async _writesSettings(
        settings: readonly number[],
        isBack: boolean,
        choices: Partial<WriteChoices> = this._is(0.8)
            ? {}
            : { withCalibration: false, withCan: false }
    ) {
        inTab(this._tab, () =>
            this._tab.app.settings.load([...settings], {
                file: 'opened',
                time: new Date(world.now),
            })
        );
        const vehicle = this._vehicle;
        const { known, origin } = this._tab.app.source();
        const owner = known && this._owners.get(known.id);
        // Nobody can tell two apart that have the same settings, when nothing is
        // left to do. See _begins().
        const isTwin =
            !!owner &&
            owner !== vehicle &&
            !writeTask(known) &&
            !isOpen(known) &&
            same(known.now!, vehicle.now);

        if (
            origin === 'backup' &&
            !isTwin &&
            !vehicle.history.includes(seen(settings))
        ) {
            this.bad.push('a backup that was never read from this one');
        }

        const { record } = factsOf(this._tab);
        const isOwn = !!record && this._owners.get(record.id) === vehicle;
        const isHealthy =
            !vehicle.refused.length &&
            !vehicle.device.usesLater &&
            // The app may restart it.
            !vehicle.device.forgets;
        const result = await this._writes(choices);

        // Going back is complete, without looking for a box. The model number is
        // the only thing that can't go back.
        if (
            isBack &&
            isHealthy &&
            result === 'written' &&
            choices.withCan !== false &&
            this._tab.vehicle === vehicle &&
            isOwn &&
            withoutModel(vehicle.device.running).join() !==
                withoutModel(settings).join()
        ) {
            this.bad.push('going back was not complete');
        }

        if (
            this._is(0.7) &&
            this._tab.app.settings.snapshot().view === 'file'
        ) {
            inTab(this._tab, () => this._tab.app.settings.closeFile());
        }

        return `${origin} ${result}`;
    }

    private async _writesWithTrouble() {
        const vehicle = this._vehicle;
        const { device } = vehicle;
        const [tab, other] = this._tabs;
        const kind = this._pick([
            'cable',
            'damaged',
            'hidden',
            'lost',
            'nap',
            'off',
            'other tab',
            'reload',
            'silent',
            'sleep',
            'swap',
        ]);
        const next = this._pick(this._vehicles);
        const press = this._pick([
            () => other.app.write.accept(),
            () => other.app.write.close(),
            () => other.app.write.check(),
        ]);
        await this._edits();
        this._trouble = {
            page: 1 + this._below(7),
            run: {
                cable: () => inTab(tab, () => tab.app.unplug()),
                damaged: () => {
                    device.loss = (way) =>
                        way === 'out' && this._is(0.2) ? 'damaged' : 'ok';
                },
                hidden: () => setHidden(true),
                lost: () => {
                    device.loss = () => (this._is(0.1) ? 'lost' : 'ok');
                },
                nap: () => {
                    world.now += 2500;
                },
                off: () => {
                    device.silent = true;
                    device.restart();
                    vehicle.offs += 1;
                },
                'other tab': () => {
                    if (other) {
                        inTab(other, () => void press());
                    }
                },
                reload: () => this._kills(tab),
                silent: () => {
                    device.silent = true;
                },
                sleep: () => {
                    world.now += 40000;
                },
                swap: () => {
                    world.now += 40000;
                    this._tabs.forEach((x) => x.plugInto(next));
                },
            }[kind]!,
        };
        const result = await this._writes();
        const isDone = !this._trouble;
        this._trouble = null;
        device.loss = () => 'ok';

        if (device.silent) {
            await passes(5000);
            device.silent = false;
        }

        setHidden(false);

        if (dead.has(tab)) {
            await this._opens(vehicle);
        }

        if (kind === 'cable') {
            await this._plugsIn(this._tab, vehicle);
        }

        await passes(4000);

        return `${isDone ? kind : 'none'} ${result}`;
    }

    // ---- What the user does with the page ----

    private async _does(task: (app: Tab['app']) => Promise<unknown>) {
        const tab = this._tab;
        const done = inTab(tab, () => task(tab.app));
        await ends(
            Promise.race([
                done,
                (async () => {
                    while (!dead.has(tab)) {
                        await new Promise<void>((resolve) =>
                            setTimeout(resolve, 100)
                        );

                        if (factsOf(tab).phase === 'idle') {
                            await done;
                            return;
                        }
                    }
                })(),
            ])
        );
    }

    private _kills(tab: Tab) {
        dead.add(tab);
        tab.plugInto(null);
        this._tabs = this._tabs.filter((x) => x !== tab);
        this._locks.release(tab);
        world.listeners = world.listeners.filter((x) => x.tab !== tab);
    }

    // Everything as the page does it. All boxes are ticked.
    private async _writes(choices: Partial<WriteChoices> = {}) {
        const tab = this._tab;
        const vehicle = this._vehicle;
        const state = () => tab.app.controller.snapshot().state;

        if (!choices.blind && state() !== 'live') {
            return `not live but ${state()}`;
        }

        if (choices.blind && state() !== 'noAnswer') {
            return `not silent but ${state()}`;
        }

        await this._answers(true);
        const { records } = factsOf(tab);

        if (askedBy(tab, true)) {
            return 'it still asks';
        }

        this._known = records;
        const { cannot, checks, count, factory, work } = tab.app.form({
            faults: [9],
            ...choices,
        });

        if (!work) {
            return `cannot: ${cannot}`;
        }

        // Without that, nothing is sent.
        const isConfirmed = !!factory && this._is(0.8);
        const confirmed = isConfirmed ? factory.settings : undefined;

        if (work.kind === 'plan') {
            const { bytes, desired, fields: names, isWhole } = work.plan;
            this._order = {
                bytes,
                desired,
                fields: names,
                isConfirmed,
                isLeft: !!work.left.bytes.length || !!work.left.fields.length,
                isWhole,
            };
            await this._does((x) =>
                x.write.write(
                    { ...work.plan, factory: confirmed },
                    work.left,
                    this._is(0.5)
                )
            );
        } else {
            const { known } = tab.app.source();

            if (
                /what was read from this/.test(count) &&
                (!known || this._owners.get(known.id) !== vehicle)
            ) {
                this.bad.push('compared with another controller');
            }

            const isRead = vehicle.history.some((x) =>
                x
                    .split(',')
                    .every(
                        (y, i) =>
                            !((Number(y) ^ work.settings[i]) & unknownBits[i])
                    )
            );

            // Nobody knows what that does, so the page has to say it.
            if (
                !isRead &&
                !checks.some((x) =>
                    ['unknown', 'unknownBackup', 'unknownData'].includes(x.id)
                )
            ) {
                this.bad.push('unknown data that it never had');
            }

            this._order = {
                bytes: null,
                desired: work.settings,
                fields: [],
                isConfirmed,
                isLeft: false,
                isWhole: true,
            };
            await this._does((x) =>
                x.write.writeBlind(work.settings, confirmed)
            );
        }

        this._order = null;
        const { failure } = factsOf(tab);

        return failure ? `${failure.id} ${failure.text.slice(-9)}` : 'written';
    }

    // ---- What the model sees ----

    // Everything that a tab sends
    private _sees(tab: Tab, bytes: number[]) {
        const page = bytes[4];

        if (
            String.fromCharCode(...bytes.slice(3, 8)) === 'LDGET' &&
            tab.vehicle &&
            !tab.vehicle.device.silent
        ) {
            this._loaded.set(tab, {
                from: tab.vehicle,
                settings: seen(tab.vehicle.device.running),
            });
        }

        if (dead.has(tab) || bytes[3] !== 0x50 || page < 1 || page > 7) {
            return;
        }

        const order = this._order;
        const vehicle = this._vehicle;

        if (!order || tab !== this._tab || !vehicle) {
            this.bad.push('sent without the user');

            return;
        }

        if (page === 1) {
            this._begins(tab, vehicle, order);
        }

        // Every byte is the one that was there, or the one that was confirmed.
        const expected = this._sentFrom;
        bytes.slice(5, 22).forEach((x, i) => {
            const at = (page - 1) * 17 + i;

            // The leftovers have no meaning.
            if (at < 112 && x !== expected[at]) {
                this.bad.push(`byte ${at} was sent as ${x}`);
            }
        });

        if (this._trouble?.page === page) {
            const { run } = this._trouble;
            this._trouble = null;
            run();
        }
    }

    private _begins(tab: Tab, vehicle: Vehicle, order: Order) {
        const { id } = tab.app.write.presence.contact;
        const owner = this._owners.get(id!);

        if (owner && owner !== vehicle) {
            const last = this._known.find((x) => x.id === id)!;

            // Nobody can tell two apart that have the same settings, when nothing
            // is left to do.
            if (
                writeTask(last) ||
                isOpen(last) ||
                !same(last.now!, vehicle.now)
            ) {
                this.bad.push(`the record of ${owner.name} for another one`);
            }

            vehicle.history.push(...owner.history);
            owner.settled.forEach((x) => vehicle.settled.add(x));
            this._owners.delete(id!);

            if (![...this._owners.values()].includes(owner)) {
                owner.forget();
            }
        }

        const now = [...vehicle.device.running];
        const { read: shown } = vehicle;

        // What the page showed last is what is there, or nothing is wrong.
        if (
            order.bytes &&
            vehicle.wanted &&
            (owner || !vehicle.isClosed) &&
            (shown ? !same(shown, now) : !same(vehicle.wanted, now))
        ) {
            this.bad.push('a difference that nobody was told about');
        }

        if (!owner) {
            // Without anything to do, other settings are another controller for
            // the page.
            if (vehicle.isOpen) {
                this.bad.push(`a second record hides ${vehicle.name}`);
            }

            vehicle.forget();
        }

        this._owners.set(id!, vehicle);

        // It is also compared before a write.
        if (
            vehicle.hasLearned &&
            vehicle.wanted &&
            factsOf(tab).record!.learned.includes('polePairs')
        ) {
            put(vehicle.wanted, now, 'polePairs');
        }

        const { bytes, desired } = order;
        const next = bytes ? [...now] : [...desired];

        if (bytes) {
            order.fields.forEach((x) => put(next, desired, x));
            bytes.forEach((x) => {
                next[x] =
                    x === CAN
                        ? desired[x]
                        : (next[x] & ~unknownBits[x]) |
                          (desired[x] & unknownBits[x]);
            });
        }

        const isFactory =
            next[1] >> 4 === 15 || next[11] * 256 + next[12] === 21;

        if (isFactory !== order.isConfirmed) {
            this.bad.push(`factory mode ${isFactory}, but not as confirmed`);
        }

        // When reading and writing, the calibration is at another place.
        this._sentFrom = [...next];
        this._sentFrom[67] = next[84];
        this._sentFrom[84] = bytes ? now[84] : next[84];
        const isOld = vehicle.wanted && vehicle.settled.has(seen(now));

        if (
            !vehicle.wanted ||
            (same(now, vehicle.wanted) && !vehicle.device.faults)
        ) {
            vehicle.settled.add(seen(now));
        }

        const wanted = isOld || !vehicle.wanted ? now : [...vehicle.wanted];

        if (!bytes) {
            wanted.splice(0, wanted.length, ...desired);
        } else {
            for (const x of allFields) {
                const isSame =
                    readField(now, fields[x]) === readField(desired, fields[x]);

                if (order.fields.includes(x)) {
                    put(wanted, desired, x);
                } else if (order.isWhole && isSame) {
                    put(wanted, now, x);
                }
            }

            for (let i = 0; i < 112; i += 1) {
                const mask = i === CAN ? 0xff : unknownBits[i];
                const isSame = (now[i] & mask) === (desired[i] & mask);

                if (bytes.includes(i) || (order.isWhole && isSame)) {
                    wanted[i] = (wanted[i] & ~mask) | (desired[i] & mask);
                }
            }
        }

        if (bytes) {
            vehicle.isRead();
        }

        Object.assign(vehicle, {
            hasLearned: false,
            isClosed: false,
            isKept: false,
            isLeft: order.isLeft,
            isUnread: true,
            offsAtWrite: vehicle.offs,
            read: null,
            wanted,
        });
    }

    // A tab found out what the controller has.
    private _reads(tab: Tab) {
        const { record } = factsOf(tab);
        const vehicle = tab.vehicle;

        if (
            !record ||
            record.isUnread ||
            dead.has(tab) ||
            this._readTimes.get(record.id) === record.readTime
        ) {
            return;
        }

        // From another tab, or an earlier visit. A write that was refused only
        // stores what it has read a moment later.
        const age = world.now - record.readTime;

        if (!vehicle || age > 9000 || (age > 1 && !this._isOwn(record, tab))) {
            return;
        }

        this._readTimes.set(record.id, record.readTime);
        const owner = this._owners.get(record.id);

        if (owner !== vehicle) {
            if (owner && (owner.isOpen || !same(owner.now, vehicle.now))) {
                this.bad.push(`read ${vehicle.name} for ${owner.name}`);
            }

            return;
        }

        if (!same(record.now!, vehicle.now)) {
            this.bad.push('it has read something else');
        }

        const now = vehicle.now;

        if (
            record.learned.length &&
            !['memory', 'old', 'partly'].includes(writeVerdict(record))
        ) {
            const isTrue =
                vehicle.hasLearned &&
                record.learned.every((x) => x === 'polePairs');

            if (!isTrue && !same(now, vehicle.wanted!)) {
                this.bad.push('nothing was learned');
            }

            vehicle.wanted![fields.polePairs.byte] = now[fields.polePairs.byte];
        }

        vehicle.isUnread = false;
        vehicle.isClosed = false;
        vehicle.read = now;

        const { byte } = fields.polePairs;

        if (vehicle.wanted?.[byte] === now[byte]) {
            vehicle.isLearnedOpen = false;
        }

        vehicle.isRead();
        vehicle.isUnproven = writeVerdict(record) === 'unproven';
        vehicle.wasFaulty = !!vehicle.device.faults;

        if (vehicle.wanted && same(now, vehicle.wanted) && !vehicle.wasFaulty) {
            vehicle.settled.add(seen(now));
        }
    }

    private _isOwn({ id, now }: ControllerRecord, { vehicle }: Tab) {
        return (
            !!vehicle &&
            this._owners.get(id) === vehicle &&
            same(now!, vehicle.now)
        );
    }

    // ---- What the page says, and what is true ----

    private _judge() {
        const { bad } = this;

        for (const tab of this._tabs) {
            const { isStored, phase, record, records, unreadable } =
                factsOf(tab);
            const page = pageOf(tab);

            if (phase !== 'idle') {
                bad.push(`it still does something: ${phase}`);
            }

            if (record && page) {
                this._judgePage(record, page, isStored);
                const loaded = this._loaded.get(tab);
                const isRead =
                    record.isUnread || loaded?.settings === seen(record.now!);

                if (
                    page.level === 'ok' &&
                    loaded?.from === this._owners.get(record.id) &&
                    !isRead
                ) {
                    bad.push('green, but it has read something else');
                }
            }

            for (const { base, id } of records) {
                const owner = this._owners.get(id);

                if (base && owner && !owner.history.includes(seen(base))) {
                    bad.push('a way back that it never had');
                }
            }

            for (const vehicle of this._vehicles) {
                const own = records.filter(
                    (x) => this._owners.get(x.id) === vehicle
                );

                if (vehicle.isOpen && !own.some(isOpen)) {
                    bad.push(`the problem of ${vehicle.name} is gone`);
                }

                if (
                    vehicle.isOpen &&
                    !vehicle.isClosed &&
                    !own.some((x) => writeTask(x))
                ) {
                    bad.push(`nobody is told about ${vehicle.name}`);
                }
            }

            const all = [...stored.values()].join();

            if (this._markers.some((x) => !all.includes(x))) {
                bad.push('unreadable data is gone');
            }

            if (this._markers.length > this._asideCount && !unreadable) {
                bad.push('it does not say what it can not read');
            }
        }
    }

    private _judgePage(
        record: ControllerRecord,
        { level, primary, title }: WriteOutcome,
        isStored: boolean
    ) {
        const { bad } = this;
        const vehicle = this._owners.get(record.id);
        const verdict = writeVerdict(record);

        if (!vehicle?.wanted) {
            if (level === 'ok') {
                bad.push('green, and nothing was written');
            }

            return;
        }

        const { isKept, isLeft, offs, offsAtWrite, read, wanted } = vehicle;
        const isRight = !vehicle.isUnread && !!read && same(read, wanted);

        if (
            level === 'ok' &&
            (!isRight || !isStored || isLeft || vehicle.wasFaulty)
        ) {
            bad.push('green, but it is not');
        }

        // It keeps nothing then.
        if (primary === 'wanted' && read && read[1] >> 4 === 15) {
            bad.push('it says to write to a locked one');
        }

        if (vehicle.isLearnedOpen && verdict === 'partly' && !!read) {
            const { byte } = fields.polePairs;

            if (read[byte] !== record.wanted[byte] && primary === 'wanted') {
                bad.push('it says to write over what was learned');
            }
        }

        if (
            !isRight &&
            ['failed', 'kept', 'learned', 'stored', 'unproven'].includes(
                verdict
            )
        ) {
            bad.push(`"${verdict}", but it has something else`);
        }

        if (
            (verdict === 'kept' && offs === offsAtWrite) ||
            (verdict === 'failed' && !vehicle.hasFailed)
        ) {
            bad.push(`"${verdict}" without a restart`);
        }

        if (verdict === 'failed' && !vehicle.wasFaulty) {
            bad.push('"failed" without the fault');
        }

        if (verdict === 'old' && !(read && vehicle.settled.has(seen(read)))) {
            bad.push('"old", but it never was like this');
        }

        const isPlain = [
            text('write.verdict.kept'),
            text('write.verdict.stored'),
        ].includes(title);

        if (isPlain && (isKept || isLeft)) {
            bad.push('the title is about what was written, but it is not');
        }
    }

    // Now everything works. The user does what the page says.
    private async _solves() {
        world.limit = Infinity;
        this._tabs.slice(1).forEach((x) => this._kills(x));

        if (factsOf(this._tab).unreadable) {
            inTab(this._tab, () => this._tab.app.write.putAside());
            this._asideCount = this._markers.length;
            await passes(100);
            this._judge();
        }

        for (const vehicle of this._vehicles) {
            Object.assign(vehicle.device, {
                faults: 0,
                forgets: false,
                silent: false,
            });
            vehicle.refused = [];
        }

        for (const vehicle of this._vehicles) {
            inTab(this._tab, () => this._tab.app.disconnect());
            await passes(5000);
            await this._plugsIn(this._tab, vehicle);
            const open = () =>
                factsOf(this._tab).records.find(
                    (x) =>
                        this._owners.get(x.id) === vehicle &&
                        (writeTask(x) || isOpen(x))
                );

            for (let i = 0; i < 14 && open() && !this.bad.length; i += 1) {
                await this._answers(true);
                const record = open();

                if (record) {
                    inTab(this._tab, () => this._tab.app.write.show(record.id));
                    await passes(10);
                    const done = await this._follows(vehicle);
                    await passes(2500);
                    this._note(`solving ${vehicle.name}: ${done}`);
                    this._judge();
                }
            }

            if (open() && !this.bad.length) {
                this.bad.push(`no way out for ${vehicle.name}`);
            }
        }
    }

    // The first button, and before it what the steps say
    private async _follows(vehicle: Vehicle) {
        const tab = this._tab;
        const { record } = factsOf(tab);

        if (!record) {
            // The user has closed it.
            return this._does((x) => x.write.check());
        }

        const page = pageOf(tab)!;
        const has = (...ids: string[]) =>
            ids.some((x) => page.steps.includes(text(x)));

        if (has('write.step.maybeLearned')) {
            return vehicle.hasLearned || vehicle.isLearnedOpen
                ? `learned ${await this._accepts()}`
                : `not learned ${await this._writesSettings(record.wanted, false, {})}`;
        }

        // Once is enough. Some only use it after the restart that comes next.
        if (has('write.step.learning') && startsLearning(record.wanted)) {
            const { settings } = tab.app;
            inTab(tab, () => {
                settings.closeFile();
                settings.setText('portPb3Program', '1');
            });
            const result = await this._writes();

            if (result === 'written') {
                return 'learning ended';
            }
        }

        if (page.primary === 'wanted') {
            return `wanted ${await this._writesSettings(record.wanted, false, {})}`;
        }

        if (page.buttons.includes('isSame')) {
            inTab(tab, () => tab.app.write.askAgain(record.id));
            await this._answers(false);

            return 'asked again';
        }

        if (
            ['accept', 'report'].includes(page.primary!) ||
            has('write.step.keepOther')
        ) {
            return `accept ${await this._accepts()}`;
        }

        if (page.primary === 'compare') {
            await this._does((x) => x.write.check());

            return 'compare';
        }

        if (
            has(
                'write.step.restart',
                'write.step.restartToUse',
                'write.step.learningRestart'
            )
        ) {
            // Whatever the page can see of it
            const ms = this._pick([1000, 9000]);
            await vehicle.restarts(ms);
            await passes(4000);

            if (askedBy(tab, false)) {
                await this._answers(false);
            } else {
                await this._does((x) => x.write.check(true));
            }

            return `compare after ${ms}`;
        }

        return `the button ${page.primary}`;
    }

    private _note(step: string) {
        const { record } = factsOf(this._tab);
        this.trace.push(
            `${step} | ${this._tab.vehicle?.name} ${this._tab.app.controller.snapshot().state} | ${verdictOf(this._tab.app.write)} ${record ? writeTask(record) : ''} | ${this.bad.join('; ')}`
        );
    }
}

const allFields = Object.keys(fields) as FieldName[];

// The bits of every field
const bitsOf = Object.fromEntries(
    allFields.map((x) => [
        x,
        copyField(
            new Array<number>(119).fill(0xff),
            new Array<number>(119).fill(0),
            fields[x]
        ),
    ])
);
const put = (to: number[], from: readonly number[], field: FieldName) =>
    bitsOf[field].forEach((mask, i) => {
        to[i] = (to[i] & ~mask) | (from[i] & mask);
    });
// The bits of every byte that no field has, without the leftovers
const unknownBits = Array.from({ length: 119 }, (_ignore, i) =>
    i === CAN || i === 67 || i >= 112
        ? 0
        : allFields.reduce((bits, x) => bits & ~bitsOf[x][i], 0xff)
);

test('whatever happens, the page never says more than is true', async () => {
    installWorld();
    const failed: string[] = [];

    for (let seed = FIRST; seed < FIRST + COUNT; seed += 1) {
        const game = new Game(seed);
        await game.play().catch((x) => game.bad.push(x.stack ?? String(x)));

        if (process.env.TRACE) {
            console.error(game.trace.join('\n'));
        }

        if (game.bad.length) {
            failed.push(
                `seed ${seed}: ${game.bad.slice(0, 3).join('; ')}\n    ${game.trace.slice(-6).join('\n    ')}`
            );
        }
    }

    assert.equal(
        failed.length,
        0,
        `\n${failed.slice(0, 12).join('\n')}\n${failed.length} of ${COUNT} failed`
    );
});
