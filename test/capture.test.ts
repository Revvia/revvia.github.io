import assert from 'node:assert/strict';
import { test } from 'node:test';
import { CaptureService } from '../src/services/capture.service';

const storage = () => {
    const saved: Record<string, string> = {};
    (globalThis as any).localStorage = {
        getItem: (key: string) => saved[key] ?? null,
        setItem: (key: string, value: string) => void (saved[key] = value),
    };
};

test('a capture survives loading the page again', () => {
    storage();
    const service = new CaptureService();
    service.data('TX', '01 02');
    service.note('Something');
    const again = new CaptureService();
    assert.equal(again.text(), service.text());
    assert.match(again.text(), /^# Revvia capture.*\n\d+ TX 01 02\n\d+ NOTE Something$/);
    // The times start over, so there is another header
    again.note('More');
    assert.equal(again.text().match(/^# /gm)?.length, 2);
    again.clear();
    assert.equal(new CaptureService().text(), '');
});

test('a long capture loses old data before notes', () => {
    storage();
    const service = new CaptureService();
    service.note('SETTINGS 01');

    for (let i = 0; i < 12000; i += 1) {
        service.data('RX', `n${i}`);
    }

    const lines = service.text().split('\n');
    assert.ok(lines.length <= 5000 && lines.length >= 4000, `${lines.length}`);
    assert.match(service.text(), /NOTE SETTINGS 01/);
    assert.match(lines[lines.length - 1], /RX n11999$/);
    assert.doesNotMatch(service.text(), /RX n0$/m);
});

test('works without storage', () => {
    (globalThis as any).localStorage = {
        getItem: () => {
            throw new Error('no');
        },
        setItem: () => {
            throw new Error('no');
        },
    };
    const service = new CaptureService();
    service.note('Kept');
    assert.match(service.text(), /Kept/);
});
