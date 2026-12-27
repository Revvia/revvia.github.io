import assert from 'node:assert/strict';
import { BehaviorSubject, Subject } from 'rxjs';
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
import { writeVerdict } from '../src/controller/write-verdict';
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
    messages
        .state()
        .subscribe((x) =>
            transport.next(x === MessageState.OPEN ? 'open' : 'closed')
        );
    const unplug = () => port?.ready.next(false);
    const controller = new ControllerService(
        {
            close: unplug,
            events: new Subject<string>(),
            lost: new Subject<Error>(),
            messages: messages.listen(),
            raw: new Subject<Uint8Array>(),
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
        liveTimeout: 20,
        readAttempts: 2,
        readTimeout: 20,
        retryInterval: 5,
        settle: 3,
        trust: 1000,
        writeTimeout: 50,
    };
    const write = new WriteService(controller, settings, tabLock);
    write.timing = {
        answer: 25,
        gone: 10,
        otherTab: 5,
        pause: 1,
        reads: 6,
        silentReads: 3,
    };
    const form = (choices: Partial<WriteChoices> = {}) =>
        writeForm(
            settings.snapshot(),
            {
                blind: false,
                faults: [],
                withCalibration: false,
                withCan: false,
                ...choices,
            },
            TemperatureUnit.CELSIUS,
            text
        );
    whenDone(unplug);

    return {
        connect: async (to: SimulatedController, adapter = to.port) => {
            unplug();
            port = to;
            to.ready.next(true);
            messages.open(adapter);
            await until(
                'an answer or none',
                () => !['reading'].includes(controller.snapshot().state)
            );
        },
        controller,
        form,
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
        settings,
        tabLock,
        unplug,
        write,
    };
};

export const start = async (memory = EXAMPLE) => {
    const device = new SimulatedController(memory);
    const tab = openTab();
    // Checked at the end of every test
    whenDone(() => assert.deepEqual(device.wrong, []));
    await tab.connect(device);
    assert.equal(tab.controller.snapshot().state, 'live');

    return { ...tab, device };
};
