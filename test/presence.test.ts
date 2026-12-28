import assert from 'node:assert/strict';
import { Contact, NO_CONTACT } from '../src/controller/write-state';
import { Presence } from '../src/controller/presence';
import { test } from 'node:test';

const IT: Contact = { ...NO_CONTACT, id: 1 };

// A page that knows the controller, and has its own clock
const start = () => {
    let now = 1e12;
    const presence = new Presence(() => now);
    presence.answered();
    presence.contact = IT;

    return {
        passes: (seconds: number) => void (now += seconds * 1000),
        presence,
    };
};

test('a silence can hide another controller', () => {
    for (const [seconds, isSame] of [
        [2, true],
        [4, false],
        [600, false],
    ] as const) {
        const { passes, presence } = start();
        presence.quiet('noAnswer');
        passes(seconds);
        assert.equal(presence.contact, NO_CONTACT, 'not while it is silent');
        presence.answered();
        assert.equal(presence.contact === IT, isSame, `${seconds}`);
    }
});

test('so can a pause, and a page that slept', () => {
    const { passes, presence } = start();
    presence.quiet('paused');
    assert.equal(presence.contact, IT);
    passes(4);
    presence.answered();
    assert.equal(presence.contact, NO_CONTACT);
});

test('the next connection can be to anything', () => {
    for (const state of [
        'connecting',
        'notConnected',
        'reconnecting',
    ] as const) {
        const { presence } = start();
        presence.quiet(state);
        presence.answered();
        assert.equal(presence.contact, NO_CONTACT, state);
    }
});

test('while something is held, only a sleep ends it', () => {
    for (const [seconds, isSame] of [
        [20, true],
        [40, false],
    ] as const) {
        const { presence, passes } = start();
        // Such as after a pause, when the user says which one it is
        passes(100);
        presence.hold(true);
        passes(seconds);
        presence.waiting();
        presence.answered();
        assert.equal(presence.contact === IT, isSame);
        // After it, everything is as before.
        presence.contact = IT;
        presence.hold(false);
        passes(4);
        presence.answered();
        assert.equal(presence.contact, NO_CONTACT);
    }
});
