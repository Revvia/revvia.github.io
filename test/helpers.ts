import assert from 'node:assert/strict';
import { enUS } from '../src/lang/en-us';
import { FieldName, fields } from '../src/fields';
import { fillText, GetText } from '../src/i18n/fill-text';
import { readField } from '../src/controller/field-values';
import type { SettingsService } from '../src/services/settings.service';

// What several tests need.

export const wait = (ms: number) =>
    new Promise((resolve) => setTimeout(resolve, ms));

export const tick = () => new Promise((resolve) => setImmediate(resolve));

// Some tests change the clock.
const realTime = performance.now.bind(performance);

// Fails when the condition isn't true after some seconds. Then the test ends,
// and says what it was waiting for.
export const until = async (what: string, condition: () => boolean) => {
    const end = realTime() + 4000;

    while (!condition()) {
        if (realTime() > end) {
            assert.fail(`Never happened: ${what}`);
        }

        await wait(1);
    }
};

// Stops both clocks. Time only passes with pass(), so nothing depends on how fast
// the computer is. When a phone sleeps or its clock is set, only one of them goes
// on. The timers are not changed.
export const stopClocks = () => {
    const { now } = Date;
    let date = now();
    let passed = realTime();
    Date.now = () => date;
    performance.now = () => passed;

    return {
        pass: (ms: number, both = true) => {
            date += ms;
            passed += both ? ms : 0;
        },
        restore: () => {
            Date.now = now;
            performance.now = realTime;
        },
    };
};

// The English text. Fails when there is none.
export const text: GetText = (id, values = {}) => {
    assert.ok(enUS[id], `no text for ${id}`);

    return fillText(enUS[id], values);
};

// All settings of a controller, as 0
export const zeros = () => new Array<number>(119).fill(0);

// Bytes from text such as "05 d2"
export const fromHex = (hex: string) =>
    hex
        .trim()
        .split(/\s+/)
        .map((x) => parseInt(x, 16));

// The settings and live data of the example on
// https://metacyclopedia.github.io/serial-protocol/
export const EXAMPLE_PAGES = [
    '14 02 03 5c 02 3a 0a 00 78 22 60 02 26 05 d2 00 51',
    '00 dc 50 4b 64 0b b8 2e e0 17 70 04 25 08 78 1e 0a',
    '00 78 8c af b4 00 69 24 54 24 d4 0a 70 10 19 e8 71',
    '04 0c cc 03 e8 04 b0 51 44 14 01 2c 13 88 00 28 03',
    'c0 00 c0 00 c8 80 c0 0b c0 25 c3 11 c0 00 58 00 0a',
    'c0 00 c0 0f c0 8a c2 09 c1 10 c2 07 c0 00 cb 92 20',
    '3a c7 0f df 52 14 00 00 00 00 00 00 00 00 00 00 00',
].map(fromHex);

// Those are from a blue adapter, which makes the versions and the CAN bus settings itself.
// With others, they are what a controller says on the serial connector.
export const SERIAL = EXAMPLE_PAGES.flat().with(101, 0x60);
export const LDGET_MESSAGE =
    'c9 14 02 4c 44 47 45 54 00 00 00 00 00 00 00 00 00 00 00 00 00 00 81 0d';
export const SHOW_MESSAGE =
    'c9 14 02 53 48 4f 57 00 00 00 00 00 aa 00 00 00 0a aa 05 d2 00 51 50 0d';

// A message from the controller, with its envelope
export const envelope = (payload: number[]) => {
    const message = [0xc0, 0x14, ...payload];

    return [...message, message.reduce((a, b) => a ^ b), 0x0d];
};

// The number of a setting that is shown, with the changes
export const valueOf = (service: SettingsService, field: FieldName) =>
    readField(service.snapshot().viewed!.current, fields[field]);
