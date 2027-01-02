import assert from 'node:assert/strict';
import { test } from 'node:test';
import { Subject } from 'rxjs';
import { ControllerLink } from '../src/controller/controller-link';
import { wait } from './helpers';

const payload = Uint8Array.of(1);

const setup = () => {
    const messages = new Subject<number[]>();
    const sent: number[] = [];
    const device = { send: async () => {} };
    const link = new ControllerLink(
        {
            cancelFirmware: async () => {},
            messages,
            send: (bytes) => {
                sent.push(bytes[0]);

                return device.send();
            },
            sendFirmware: async () => {},
            sendPage: async () => {},
            sendRemote: async () => {},
            sendAdapterChannel: async () => {},
            sendAdapterRestart: async () => {},
            sendRestart: async () => {},
        },
        () => {}
    );

    return { device, link, messages, sent };
};

test('a task with many requests is not interrupted by another one', async () => {
    const { link, messages, sent } = setup();
    link.begin();
    const order: string[] = [];
    const task = (name: string, first: number) =>
        link.exclusive(async ({ request }) => {
            for (let i = 0; i < 3; i += 1) {
                assert.ok(
                    await request(Uint8Array.of(first + i), 50, () => true)
                );
            }

            order.push(name);
        });
    const both = Promise.all([task('a', 10), task('b', 20)]);

    for (let i = 0; i < 6; i += 1) {
        await wait(1);
        messages.next([0]);
    }

    await both;
    assert.deepEqual(order, ['a', 'b']);
    assert.deepEqual(sent, [10, 11, 12, 20, 21, 22]);
});

test('a failed task does not block the next one', async () => {
    const { link } = setup();
    link.begin();
    await assert.rejects(
        link.exclusive(async () => {
            throw new Error('mine');
        }),
        /mine/
    );
    assert.equal(await link.exclusive(async () => 5), 5);
});

test('no reply is false, a stuck or failed send is an error', async () => {
    const { device, link } = setup();
    link.begin();
    const ask = () =>
        link.exclusive(({ request }) => request(payload, 10, () => true));
    assert.equal(await ask(), false);
    device.send = () => new Promise(() => {});
    await assert.rejects(ask(), /REV_4043/);
    device.send = () => Promise.reject(new Error('gone'));
    await assert.rejects(ask(), /REV_4044 .*gone/);
    let fail = (_error: Error) => {};
    device.send = () => new Promise((_resolve, reject) => (fail = reject));
    await assert.rejects(ask(), /REV_4043/);
    // Not an unhandled rejection, which fails the test
    fail(new Error('late'));
    await wait(1);
});

test('nothing is sent after the connection ended', async () => {
    const { link, sent } = setup();
    await assert.rejects(
        link.exclusive(async () => 1),
        /REV_4041/
    );
    const signal = link.begin();
    let step = 0;
    const running = link.exclusive(async ({ request }) => {
        step = 1;
        await wait(5);
        step = 2;
        await request(payload, 50, () => true);
        step = 3;
    });
    const waiting = link.exclusive(({ request }) =>
        request(payload, 50, () => true)
    );
    await wait(1);
    link.end();
    assert.equal(signal.aborted, true);
    await assert.rejects(running, /REV_4042/);
    await assert.rejects(waiting, /REV_4042/);
    // The next connection doesn't make the old task continue.
    link.begin();
    await wait(10);
    assert.equal(step, 2);
    assert.deepEqual(sent, []);
});

test('ending the connection ends a request that waits', async () => {
    const { link } = setup();
    link.begin();
    const request = link.exclusive((session) =>
        session.request(payload, 60000, () => true)
    );
    await wait(1);
    link.end();
    await assert.rejects(request, /REV_4042/);
});

test('quiet waits until messages stop, but not forever', async () => {
    const { link, messages } = setup();
    link.begin();
    let done = false;
    const quiet = link.exclusive(async (session) => {
        await session.quiet(200);
        done = true;
    });

    for (let i = 0; i < 5; i += 1) {
        await wait(50);
        messages.next([0]);
        assert.equal(done, false);
    }

    await quiet;
    const timer = setInterval(() => messages.next([0]), 1);
    await link.exclusive((session) => session.quiet(5));
    clearInterval(timer);
});
