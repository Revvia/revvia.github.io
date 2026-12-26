import assert from 'node:assert/strict';
import { test } from 'node:test';
import { BehaviorSubject, Subject } from 'rxjs';
import {
    CaptureService,
    ldgetPayload,
    showPayload,
    toHex,
} from '../src/services/capture.service';
import { MessageService } from '../src/services/message.service';

// 119 settings with the calibration bytes from the documented example
const settings = Array.from({ length: 119 }, (_ignore, i) => i);
settings.splice(13, 4, 0x05, 0xd2, 0x00, 0x51);
settings[33] = 0x0a;

const envelope = (payload: number[]) => {
    const message = [0xc0, 0x14, ...payload];
    message.push(message.reduce((sum, byte) => sum ^ byte, 0), 0x0d);

    return Uint8Array.from(message);
};
const page = (i: number) =>
    envelope([0x05, 0x52, i + 1, ...settings.slice(i * 17, i * 17 + 17)]);
const showReply = envelope([0x0d, 0x59, 0x42, ...new Array(17).fill(0)]);

// A controller that answers like the documentation says.
const setup = (answer?: (command: string, count: number) => Uint8Array[]) => {
    const saved: Record<string, string> = {};
    (globalThis as any).localStorage = {
        getItem: (key: string) => saved[key] ?? null,
        setItem: (key: string, value: string) => void (saved[key] = value),
    };
    const raw = new Subject<Uint8Array>();
    const sent: string[] = [];
    const messages = new MessageService();
    messages.open({
        disconnect: () => {},
        ready: () => new BehaviorSubject(true).asObservable(),
        receive: () => raw.asObservable(),
        sendBytes: async (data) => {
            const command = String.fromCharCode(...data.slice(3, 7));
            sent.push(command);
            const replies = answer
                ? answer(command, sent.length)
                : command === 'LDGE'
                  ? settings.slice(0, 7).map((_ignore, i) => page(i))
                  : [showReply];
            setTimeout(() => replies.forEach((reply) => raw.next(reply)));
        },
    });
    const service = new CaptureService();
    service.timing = {
        replyTimeout: 20,
        showCount: 2,
        showInterval: 3,
        controlsCount: 3,
    };

    return {
        connection: {
            messages: messages.listen(),
            raw: raw.asObservable(),
            send: (payload: Uint8Array) => messages.sendMessage(payload),
        },
        sent,
        service,
    };
};

test('requests match the documented examples', () => {
    assert.equal(
        toHex(ldgetPayload()),
        '02 4c 44 47 45 54 00 00 00 00 00 00 00 00 00 00 00 00 00 00'
    );
    assert.equal(
        toHex(showPayload(settings, 0)),
        '02 53 48 4f 57 00 00 00 00 00 aa 00 00 00 0a aa 05 d2 00 51'
    );
});

test('captures settings and live data, and only sends read requests', async () => {
    const { connection, sent, service } = setup();
    assert.deepEqual(await service.captureAll(connection, () => {}), settings);
    await service.captureControls(connection, () => {});
    assert.deepEqual(new Set(sent), new Set(['LDGE', 'SHOW']));
    assert.match(service.text(), /SETTINGS 00 01 02/);
    assert.match(service.text(), /Both reads are the same/);
    assert.match(service.text(), /SHOW axis voltage: 2 replies/);
    // A new page load still has the capture
    assert.equal(new CaptureService().text(), service.text());
});

// A page 7 with one changed byte, answered to the second read.
const changedPage = (index: number) => {
    const payload = [0x05, 0x52, 7, ...settings.slice(102, 119)];
    payload[3 + index] ^= 0xff;

    return envelope(payload);
};

for (const [index, expected] of [
    [9, /THE TWO READS ARE DIFFERENT/],
    [10, /Both reads are the same/],
] as [number, RegExp][]) {
    test(`compares reads, byte ${index} of page 7`, async () => {
        const all = settings.slice(0, 7).map((_ignore, i) => page(i));
        const { connection, service } = setup((command, count) => {
            if (command !== 'LDGE') {
                return [showReply];
            }

            return count === 1 ? all : [...all.slice(0, 6), changedPage(index)];
        });
        await service.captureAll(connection, () => {});
        assert.match(service.text(), expected);
    });
}

test('retries when pages are missing', async () => {
    const all = settings.slice(0, 7).map((_ignore, i) => page(i));
    const { connection, service } = setup((command, count) =>
        command === 'LDGE' ? (count === 1 ? all.slice(0, 5) : all) : [showReply]
    );
    await service.captureAll(connection, () => {});
    assert.match(service.text(), /Read 1: got pages 1, 2, 3, 4, 5/);
});

test('never sends SHOW without settings from this controller', async () => {
    const { connection, sent, service } = setup(() => []);
    await assert.rejects(
        service.captureAll(connection, () => {}),
        /did not send its settings/
    );
    await assert.rejects(service.captureControls(connection, () => {}));
    assert.deepEqual(sent, ['LDGE', 'LDGE', 'LDGE']);
    assert.match(service.text(), /FAILED/);
});

test('says when the times start over after the page is loaded again', () => {
    const items = new Map<string, string>();
    Object.defineProperty(globalThis, 'localStorage', {
        configurable: true,
        value: {
            getItem: (key: string) => items.get(key) ?? null,
            setItem: (key: string, value: string) => items.set(key, value),
        },
    });

    try {
        new CaptureService().note('before');
        const service = new CaptureService();
        service.note('after');
        service.note('more');
        assert.deepEqual(
            service.text().split('\n').map((line) => line.replace(/\d.*(NOTE|Z)/, '')),
            [
                '# Revvia capture, times in ms since ',
                ' before',
                '# Revvia capture, times in ms since ',
                ' after',
                ' more',
            ]
        );
    } finally {
        delete (globalThis as any).localStorage;
    }
});
