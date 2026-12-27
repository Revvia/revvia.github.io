import assert from 'node:assert/strict';
import { BehaviorSubject, Subject, Subscription } from 'rxjs';
import { ControllerService } from '../src/services/controller.service';
import { EXAMPLE_PAGES, text, until } from './helpers';
import { MessageService, MessageState } from '../src/services/message.service';
import { SettingsService } from '../src/services/settings.service';
import { SimulatedController } from './write-controller';
import { TabLockService } from '../src/services/tab-lock.service';
import { TemperatureUnit } from '../src/controller/temperature';
import {
    WriteChoices,
    writeForm,
    writeOutcome,
} from '../src/controller/show-write';
import { WriteService } from '../src/services/write.service';
import { askAbout, writeVerdict } from '../src/controller/write-state';
import { Problem } from '../src/controller/problem';
import type { TransportState } from '../src/services/controller.service';

// What the tests of writing share: tabs of the app, and a browser's storage.

export const EXAMPLE = EXAMPLE_PAGES.flat();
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
};
export const endTest = () => running.splice(0).forEach((stop) => stop());

// What the page says about the last write
export const verdictOf = (write: WriteService) => {
    const { record } = write.snapshot();

    return record && writeVerdict(record);
};
export const outcomeOf = (write: WriteService) =>
    writeOutcome(write.snapshot(), TemperatureUnit.CELSIUS, text);

// The app in one tab: everything between the port and the page is real. The locks
// are the ones of Node, which work like in a browser. Null is a browser without.
export const openTab = (locks: LockManager | null = navigator.locks) => {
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
            close: disconnect,
            events: new Subject<string>(),
            lost,
            messages: messages.listen(),
            raw,
            restart: () => false,
            send: (x) => messages.sendMessage(x),
            sendPage: (order, sending) => messages.sendPage(order, sending),
            state: transport,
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
    };
    const write = new WriteService(controller, settings, tabLock);
    write.timing = {
        answer: 25,
        // A busy computer is no silence. A test that needs one makes it shorter.
        gone: 1000,
        otherTab: 5,
        pause: 1,
        reads: 6,
        silentReads: 3,
        slept: 30000,
    };
    const form = (choices: Partial<WriteChoices> = {}) =>
        writeForm(
            settings.snapshot(),
            {
                blind: false,
                faults: [],
                isBackup: false,
                isWhich: false,
                known: null,
                withCalibration: false,
                withCan: false,
                ...choices,
            },
            TemperatureUnit.CELSIUS,
            text
        );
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
        controller,
        disconnect,
        form,
        // The user says that this is the controller of this record, and none of
        // the others. Then it is compared.
        isSame: async (id = write.snapshot().record!.id) => {
            for (;;) {
                const { contact, records } = write.snapshot();
                const asked = askAbout(contact, records);
                assert.ok(asked, 'there is a question');
                await write.answer(asked.id, asked.id === id);

                if (asked.id === id) {
                    return;
                }
            }
        },
        // As the page does it
        blindly: () => {
            const { work } = form({ blind: true });
            assert.ok(work?.kind === 'blind', 'there is something to write');

            return write.writeBlind(work.settings, work.before);
        },
        plan: (choices: Partial<WriteChoices> = {}) => {
            const { work } = form(choices);
            assert.ok(work?.kind === 'plan', 'there is something to write');

            return work.plan;
        },
        raw: (bytes: Uint8Array) => raw.next(bytes),
        settings,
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
