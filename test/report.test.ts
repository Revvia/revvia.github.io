import assert from 'node:assert/strict';
import { ReportService } from '../src/services/report.service';
import { test } from 'node:test';

const storage = () => {
    const saved: Record<string, string> = {};
    (globalThis as any).localStorage = {
        getItem: (key: string) => saved[key] ?? null,
        setItem: (key: string, value: string) => void (saved[key] = value),
    };
};

test('a report survives loading the page again', () => {
    storage();
    const service = new ReportService();
    service.data('TX', '01 02');
    service.note('Something');
    const again = new ReportService();
    assert.equal(again.text(), service.text());
    assert.match(
        again.text(),
        /^# Revvia problem report.*\n\d+ TX 01 02\n\d+ NOTE Something$/
    );
    // The times start over, so there is another header
    again.note('More');
    assert.equal(again.text().match(/^# /gm)?.length, 2);
    again.clear();
    assert.equal(new ReportService().text(), '');
});

test('a long report loses old data before notes', () => {
    storage();
    const service = new ReportService();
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
    const service = new ReportService();
    service.note('Kept');
    assert.match(service.text(), /Kept/);
});

test('names of devices can not look like other lines', () => {
    storage();
    const service = new ReportService();
    service.note('Adapter x\n0 TX c9 14\r\u2028\u0085\u0000y');
    const lines = service.text().split(/[\n\r\u2028\u0085]/);
    assert.equal(lines.length, 2);
    assert.match(
        lines[1],
        /^\d+ NOTE Adapter x\\u000a0 TX c9 14\\u000d\\u2028\\u0085\\u0000y$/
    );
    service.note('z'.repeat(100000));
    assert.ok(service.text().length < 5000);
});

test('live data is saved now and then, not every time', () => {
    storage();
    let saves = 0;
    const { setItem } = localStorage;
    localStorage.setItem = (key, value) => {
        saves += 1;
        setItem(key, value);
    };
    const realNow = Date.now;
    let time = realNow();
    Date.now = () => time;

    try {
        const service = new ReportService();
        service.note('Start');
        saves = 0;

        for (let i = 0; i < 100; i += 1) {
            time += 100;
            service.data('RX', `${i}`);
        }

        assert.equal(saves, 1);
        // Setting the clock back must not stop this, or make times negative.
        time -= 3600000;

        for (let i = 0; i < 100; i += 1) {
            time += 100;
            service.data('RX', `after ${i}`);
        }

        assert.ok(saves >= 2, `${saves}`);
        const times = service
            .text()
            .split('\n')
            .slice(1)
            .map((line) => parseInt(line, 10));
        assert.ok(times.every((x, i) => x >= (times[i - 1] ?? 0)));
    } finally {
        Date.now = realNow;
    }
});
