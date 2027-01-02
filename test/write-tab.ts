import assert from 'node:assert/strict';
import { BehaviorSubject, Subject, Subscription } from 'rxjs';
import { di } from 'fudgel';
import { PreferenceService } from '../src/services/preference.service';
import { ControllerService } from '../src/services/controller.service';
import { SERIAL, text, until } from './helpers';
import { MessageService, MessageState } from '../src/services/message.service';
import { SettingsService } from '../src/services/settings.service';
import { SimulatedController } from './write-controller';
import { TabLockService } from '../src/services/tab-lock.service';
import { TemperatureUnit } from '../src/controller/temperature';
import { Presence } from '../src/controller/presence';
import { steadyNow } from '../src/controller/clock';
import { WriteChoices, writeForm } from '../src/controller/show-write';
import { writeOutcome } from '../src/controller/show-outcome';
import { WriteService } from '../src/services/write.service';
import { askAbout, writeVerdict } from '../src/controller/write-state';
import { Problem } from '../src/controller/problem';
import type {
    ControllerConnection,
    TransportState,
} from '../src/services/controller.service';

// What the tests of writing share: tabs of the app, and a browser's storage.

// As on the serial connector, because there everything is from the controller
export const EXAMPLE = SERIAL;
export const stored = new Map<string, string>();
export const storage = {
    getItem: (key: string) => stored.get(key) ?? null,
    removeItem: (key: string) => void stored.delete(key),
    setItem: (key: string, value: string) => void stored.set(key, value),
} as any;

const running: (() => void)[] = [];
export const whenDone = (stop: () => void) => void running.push(stop);

export const beginTest = () => {
    stored.clear();
    globalThis.localStorage = storage;
    // Most tests are about what can be proven. Usually, this is off.
    di(PreferenceService).setNeedsProof(true);
};
export const endTest = () => running.splice(0).forEach((stop) => stop());

// What the page says about the last write
export const verdictOf = (write: WriteService) => {
    const { record } = write.snapshot();

    return record && writeVerdict(record);
};
export const outcomeOf = (write: WriteService) =>
    writeOutcome(
        {
            ...write.snapshot(),
            isConnected: true,
            needsProof: di(PreferenceService).needsProof(),
        },
        TemperatureUnit.CELSIUS,
        text
    );

// The app in one tab: everything between the port and the page is real. The locks
// are the ones of Node, which work like in a browser. Null is a browser without.
export const openTab = (
    locks: LockManager | null = navigator.locks,
    adapter: Partial<ControllerConnection> = {}
) => {
    const messages = new MessageService();
    const tabLock = new TabLockService(locks);
    tabLock.timeout = 1000;
    const settings = new SettingsService();
    const transport = new BehaviorSubject<TransportState>('closed');
    let port: SimulatedController | null = null;
    const lost = new Subject<Error>();
    const raw = new Subject<Uint8Array>();
    let listening = new Subscription();
    messages
        .state()
        .subscribe((x) =>
            transport.next(x === MessageState.OPEN ? 'open' : 'closed')
        );
    const disconnect = () => port?.ready.next(false);
    // The browser says that it wasn't asked for.
    const unplug = () => {
        if (transport.getValue() === 'open') {
            disconnect();
            lost.next(new Problem('disconnected', 'REV_4042 Unplugged'));
        }
    };
    const controller = new ControllerService(
        {
            cancelFirmware: () => assert.fail('This uploads nothing'),
            close: disconnect,
            events: new Subject<string>(),
            lost,
            messages: messages.listen(),
            raw,
            restart: () => false,
            send: (x) => messages.sendMessage(x),
            sendFirmware: () => assert.fail('This uploads nothing'),
            sendPage: (order, sending) => messages.sendPage(order, sending),
            sendRemote: (order, sending) => messages.sendRemote(order, sending),
            sendAdapterChannel: (channel, sending) =>
                messages.sendAdapterChannel(channel, sending),
            sendAdapterRestart: (sending) =>
                messages.sendAdapterRestart(sending),
            sendRestart: (sending) => messages.sendRestart(sending),
            state: transport,
            ...adapter,
        },
        settings,
        tabLock
    );
    controller.timing = {
        liveInterval: 2,
        // Long enough for a busy computer
        liveTimeout: 200,
        readAttempts: 2,
        readTimeout: 200,
        retryInterval: 5,
        settle: 3,
        trust: 1000,
        writeTimeout: 50,
        bridgeTimeout: 1000,
        remoteTimeout: 50,
        channel: 30,
        searchTimeout: 200,
    };
    // No test waits for a silence. The clock moves instead.
    let passed = 0;
    const presence = new Presence(() => steadyNow() + passed);
    const write = new WriteService(controller, settings, tabLock, presence);
    write.timing = {
        answer: 25,
        otherTab: 5,
        pause: 1,
        reads: 6,
        silentReads: 3,
        store: 5,
        start: 20,
        look: 10,
        looks: 3,
    };
    const source = () => write.source();
    const form = (choices: Partial<WriteChoices> = {}) =>
        writeForm(
            settings.snapshot(),
            {
                blind: false,
                faults: [],
                isWhich: false,
                source: source(),
                withCalibration: null,
                withCan: null,
                ...choices,
            },
            TemperatureUnit.CELSIUS,
            text
        );
    const passes = (ms: number) => void (passed += ms);
    // What the user would answer
    let wasOff = false;
    // What the page may ask before writing, or null
    const asked = (isWriting = true) => {
        const { contact, records } = write.snapshot();
        const { controller: read, current } = settings.snapshot();

        return askAbout(
            contact,
            records,
            isWriting,
            read && current ? read.original : null
        );
    };
    whenDone(disconnect);

    return {
        connect: async (to: SimulatedController, adapter = to.port) => {
            disconnect();
            listening.unsubscribe();
            port = to;
            // In the order of the app, before the messages
            listening = adapter.receive().subscribe((x) => raw.next(x));
            to.ready.next(true);
            messages.open(adapter);
            await until(
                'an answer or none',
                () => !['reading'].includes(controller.snapshot().state)
            );
        },
        asked,
        controller,
        disconnect,
        form,
        // The user says that this is the controller of this record, and none of
        // the others, and if it was off. Then it is compared.
        isSame: async (id = write.snapshot().record!.id) => {
            for (;;) {
                const about = asked();
                assert.ok(about, 'there is a question');
                await write.answer(about.id, about.id === id, wasOff);

                if (about.id === id) {
                    wasOff = false;

                    return;
                }
            }
        },
        // As the page does it
        blindly: () => {
            const { work } = form({ blind: true });
            assert.ok(work?.kind === 'blind', 'there is something to write');

            return write.writeBlind(work.settings);
        },
        plan: (choices: Partial<WriteChoices> = {}) => {
            const { work } = form(choices);
            assert.ok(work?.kind === 'plan', 'there is something to write');

            return work.plan;
        },
        // The connection stays, the controller is off, and the page sees that.
        turnsOff: async (ms = 8000) => {
            const device = port!;
            device.silent = true;
            await until(
                'silence',
                () => controller.snapshot().state === 'noAnswer'
            );
            passes(ms);
            wasOff = true;
            device.silent = false;
            await until('live', () => controller.snapshot().state === 'live');
        },
        passes,
        presence,
        raw: (bytes: Uint8Array) => raw.next(bytes),
        settings,
        source,
        tabLock,
        unplug,
        write,
    };
};

export const start = async (
    memory = EXAMPLE,
    locks: LockManager | null = navigator.locks
) => {
    const device = new SimulatedController(memory);
    const tab = openTab(locks);
    // Checked at the end of every test
    whenDone(() => assert.deepEqual(device.wrong, []));
    await tab.connect(device);
    assert.equal(tab.controller.snapshot().state, 'live');

    return { ...tab, device };
};
