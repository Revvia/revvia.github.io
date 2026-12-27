import assert from 'node:assert/strict';
import { NO_CONTACT } from '../src/controller/write-state';
import { Presence } from '../src/controller/presence';
import { test } from 'node:test';

const IT = { doubt: null, id: 1, others: [] };

// A page that knows the controller, and has its own clock
const start = () => {
    let now = 1e12;
    const presence = new Presence(() => now);
    presence.answered();
    presence.contact = IT;

    return {
        passes: (seconds: number) => {
            for (let i = 0; i < seconds; i += 1) {
                now += 1000;
                presence.tick();
            }
        },
        presence,
        sleeps: (seconds: number) => void (now += seconds * 1000),
    };
};

test('a long silence can be a restart, and another controller', () => {
    for (const [seconds, isSame, wasOff] of [
        [2, true, false],
        [4, false, false],
        [6, false, false],
        [7, false, true],
        [600, false, true],
    ] as const) {
        const { passes, presence } = start();
        presence.quiet('noAnswer', false, 5);
        passes(seconds);
        assert.equal(presence.contact, NO_CONTACT, 'not while it is silent');
        presence.received();
        presence.answered();
        assert.equal(presence.contact === IT, isSame, `${seconds}`);
        assert.equal(presence.wasOff(5), wasOff, `${seconds}`);
        assert.equal(presence.wasOff(6), false, 'found out after it');
    }
});

test('nothing else is a restart', () => {
    const cases: [string, (x: ReturnType<typeof start>) => void][] = [
        [
            'a lost connection',
            ({ presence }) => {
                presence.quiet('reconnecting', false, 5);
            },
        ],
        [
            'no connection',
            ({ presence }) => {
                presence.quiet('notConnected', false, 5);
            },
        ],
        ['a pause', ({ presence }) => presence.quiet('paused', false, 5)],
        [
            'a hidden page',
            ({ presence }) => {
                presence.quiet('noAnswer', true, 5);
            },
        ],
        [
            'a phone that slept',
            ({ presence, sleeps }) => {
                presence.quiet('noAnswer', false, 5);
                sleeps(600);
            },
        ],
        [
            'damaged answers in between',
            ({ passes, presence }) => {
                presence.quiet('noAnswer', false, 5);
                passes(5);
                presence.received();
            },
        ],
        [
            'silence before the connection was lost',
            ({ passes, presence }) => {
                presence.quiet('noAnswer', false, 5);
                passes(20);
                presence.quiet('notConnected', false, 5);
            },
        ],
    ];

    for (const [name, happens] of cases) {
        const tab = start();
        happens(tab);
        tab.passes(6);
        tab.presence.received();
        tab.presence.answered();
        assert.equal(tab.presence.wasOff(5), false, name);
        assert.equal(tab.presence.contact, NO_CONTACT, name);
    }
});

test('a controller that never answered was not off', () => {
    let now = 1e12;
    const presence = new Presence(() => now);
    presence.quiet('noAnswer', false, 5);

    for (let i = 0; i < 20; i += 1) {
        now += 1000;
        presence.tick();
    }

    presence.received();
    presence.answered();
    assert.equal(presence.wasOff(5), false);
});

test('it may be silent after sending, but not for as long as a sleep', () => {
    for (const [seconds, isSame] of [
        [20, true],
        [40, false],
    ] as const) {
        const { presence, sleeps } = start();
        presence.sending(true);
        sleeps(seconds);
        presence.waiting();
        presence.answered();
        assert.equal(presence.contact === IT, isSame);
        assert.equal(presence.wasOff(5), false);
    }
});
