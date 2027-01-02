import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, test } from 'node:test';
import {
    answerToCan,
    answerToSerial,
    crc16,
    metacycleSettings,
    parseHex,
    samples,
    settingPlaces,
    settings,
    settingsToCan,
    showRequest,
    showToCan,
    swapWords,
    swappedWords,
    toHex,
    xor,
} from '../src/lib/votol.ts';

const settingAt = (byte: number) => {
    const setting = settings.find(({ first }) => first === byte);
    assert.ok(setting, `byte ${byte}`);

    return setting;
};

describe('checksums', () => {
    test('XOR matches a captured LDGET request', () => {
        const message = parseHex(
            'c9 14 02 4c 44 47 45 54 00 00 00 00 00 00 00 00 00 00 00 00 00 00 81 0d'
        );
        assert.equal(xor(message.slice(0, 22)), message[22]);
    });

    test('CRC matches the published check value of CRC-16/XMODEM', () => {
        assert.equal(
            crc16([...'123456789'].map((c) => c.charCodeAt(0))),
            0x31c3
        );
    });
});

describe('live data', () => {
    test('the request of a Metacycle is the captured one', () => {
        const serial = showRequest({
            weakFlux: 10,
            voltage: 1490,
            current: 81,
        });
        assert.equal(
            toHex(serial),
            'c9 14 02 53 48 4f 57 00 00 00 00 00 aa 00 00 00 0a aa 05 d2 00 51 50 0d'
        );
    });

    test('the request on CAN is the one recorded with an EM260', () => {
        const serial = showRequest({
            weakFlux: 24,
            voltage: 1500,
            current: 26,
        });
        assert.equal(
            toHex(showToCan(serial)),
            '09 55 aa aa 00 aa 00 00 00 18 aa 05 dc 00 1a 07'
        );
    });

    test('an answer becomes the message that the adapter gave', () => {
        const can = parseHex(
            '09 55 aa aa 00 00 00 03 03 00 00 00 00 00 00 00 00 00 32 32 00 00 49 00'
        );
        assert.equal(
            toHex(answerToSerial(can)),
            'c0 14 0d 59 42 03 03 00 00 00 00 00 00 00 00 00 32 32 00 00 49 00 8b 0d'
        );
        assert.deepEqual(answerToCan(answerToSerial(can)), can);
    });
});

describe('settings', () => {
    test('the list has every byte exactly once', () => {
        const all = settings.flatMap(({ first, last }) =>
            Array.from({ length: last - first + 1 }, (_, i) => first + i)
        );
        assert.deepEqual(
            all,
            Array.from({ length: 119 }, (_, i) => i)
        );
        assert.equal(metacycleSettings.length, 119);
    });

    // Written by hand, so that a mistake in the list of settings is found.
    test('exactly these values have two bytes, swapped on CAN', () => {
        assert.deepEqual(
            swappedWords,
            [
                2, 4, 7, 9, 11, 13, 15, 17, 22, 24, 26, 34, 39, 41, 43, 52, 54,
                56, 61, 63, 65, 68, 70, 72, 74, 76, 78, 80, 82, 85, 87, 89, 91,
                93, 95, 97, 99, 108, 110,
            ]
        );
    });

    test('swapping changes only those, and twice changes nothing', () => {
        const numbers = Array.from({ length: 119 }, (_, i) => i);
        const swapped = swapWords(numbers);
        assert.deepEqual(swapped.slice(0, 10), [0, 1, 3, 2, 5, 4, 6, 8, 7, 10]);
        assert.deepEqual(
            numbers.filter((i) => swapped[i] !== i),
            swappedWords.flatMap((first) => [first, first + 1])
        );
        assert.deepEqual(swapWords(swapped), numbers);
    });

    for (const [first, name] of [
        [13, 'Voltage calibration'],
        [15, 'Current calibration'],
        [34, 'Hall shift angle'],
        [37, 'Motor temperature, stop'],
        [46, 'direction'],
        [67, 'Weak flux calibration when written'],
        [84, 'Weak flux calibration when read'],
        [101, 'CAN channel and speed'],
        [108, 'Starting torque'],
    ] as const) {
        test(`byte ${first} is ${name}`, () => {
            assert.ok(settingAt(first).name.includes(name));
        });
    }

    test('the ports are in the order of the messages', () => {
        const ports = settings.filter(({ name }) => name.startsWith('Port '));
        assert.equal(
            ports.map(({ name }) => name.slice(5)).join(' '),
            'PD0 JTCK SWD PA11 PB3 PD1 PA12 PC15 PA0 PB9 PB4 PA15 PB2 PC14 PB5 PD15'
        );
    });

    // The bytes that were recorded on the bus of a Metacycle.
    test('on CAN, some bytes are at other places or empty', () => {
        const can = settingsToCan(metacycleSettings);
        assert.equal(can.length, 119);
        assert.equal(can[0], 0);
        assert.equal(toHex(can.slice(2, 4)), '5c 03');
        assert.equal(toHex(can.slice(13, 17)), '00 00 00 00');
        assert.equal(toHex(can.slice(49, 51)), '00 00');
        assert.deepEqual([can[67], can[84], can[101]], [10, 0, 0]);
        assert.equal(toHex(can.slice(112)), '51 00 d2 05 00 00 00');
    });

    test('the settings of a Metacycle are the captured ones', () => {
        assert.equal(crc16(swapWords(metacycleSettings)), 0xe483);
    });

    // Counted by hand from the structure of the messages.
    test('the places in the messages', () => {
        assert.deepEqual(settingPlaces(settingAt(7)), {
            canFrom: '3.3',
            canTo: '3.4',
            page: 1,
            serialFrom: 12,
            serialTo: 13,
        });
        assert.deepEqual(settingPlaces(settingAt(112)), {
            canFrom: '16.4',
            canTo: '17.2',
            page: 7,
            serialFrom: 15,
            serialTo: 21,
        });
    });

    test('the samples', () => {
        assert.deepEqual(samples(settingAt(2)), {
            can: [0x5c, 3],
            serial: [3, 0x5c],
        });
    });

    test('the page has one row for each setting, in order', () => {
        const page = readFileSync(
            join(
                import.meta.dirname,
                '../src/content/docs/en/settings/index.mdx'
            ),
            'utf8'
        );
        assert.deepEqual(
            [...page.matchAll(/<SettingsRow id="byte-(\d+)"/g)].map(
                ([, byte]) => Number(byte)
            ),
            settings.map(({ first }) => first)
        );
    });
});
