import assert from 'node:assert/strict';
import { test } from 'node:test';
import { BATTERY_ID, BatteryLevel } from '../src/controller/battery-level';

// From a recording of a Sondors Metacycle
const RECORDED = [0xff, 0x02, 0x54, 0x00, 0x42, 0x03, 0x05, 0x00];
const frame = (data: number[], id = BATTERY_ID) => ({
    data: Uint8Array.from(data),
    dlc: data.length,
    id,
    time: 0,
});

test('the battery says how full it is', () => {
    const level = new BatteryLevel();
    assert.equal(level.value(0), null);
    level.receive(frame(RECORDED), 1000);
    assert.equal(level.value(1000), 66);
    assert.equal(level.value(4000), 66);
    assert.equal(level.value(4001), null, 'it is silent');

    for (const value of [0, 100]) {
        level.receive(frame(RECORDED.with(4, value)), 5000);
        assert.equal(level.value(5000), value);
    }
});

test('other messages are no battery level', () => {
    const level = new BatteryLevel();
    level.receive(frame(RECORDED.with(4, 101)), 0);
    level.receive(frame(RECORDED.slice(0, 5)), 0);
    level.receive(frame([]), 0);
    level.receive(frame(RECORDED, 0x10261051), 0);
    level.receive(frame(RECORDED, BATTERY_ID + 1), 0);
    assert.equal(level.value(0), null);
});
