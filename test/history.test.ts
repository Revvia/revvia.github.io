import assert from 'node:assert/strict';
import { test } from 'node:test';
import { drawChart } from '../src/controller/chart';
import { History, metrics, Sample, toSample } from '../src/controller/history';
import { ShowKind } from '../src/controller/protocol';

const live = {
    kind: ShowKind.BATTERY,
    first: 80,
    second: 10,
    faults: 0,
    rpm: 0,
    controllerTemp: 20,
    motorTemp: 20,
    tempCoefficient: 0,
    gear: 0,
    flags: 0,
    status: 0,
};
const sample = (time: number, rpm: number): Sample =>
    toSample({ ...live, rpm }, time);
const metric = (id: string) => metrics.find((x) => x.id === id)!;

test('max, average and the average of the last 5 seconds', () => {
    const history = new History();
    [100, 900, 200, 300, 400].forEach((rpm, i) =>
        history.add(sample(i * 2500, rpm))
    );
    // The last 5 seconds are 7.5 s and 10 s. 5 s is exactly too old.
    assert.deepEqual(history.statistics(metric('rpm')), {
        average: 380,
        floating: 350,
        highest: 900,
        last: 400,
        lowest: 100,
    });
});

test('power is calculated, and axis replies do not count for the battery', () => {
    const history = new History();
    history.add(sample(0, 5));
    history.add(
        toSample({ ...live, kind: ShowKind.AXIS_CURRENT, first: 999, rpm: 7 }, 10)
    );
    const power = history.statistics(metric('power'))!;
    assert.equal(power.last, 0.8);
    assert.equal(power.highest, 0.8);
    assert.equal(history.statistics(metric('voltage'))!.last, 80);
    assert.equal(history.statistics(metric('rpm'))!.last, 7);
    assert.equal(history.samples[1].qCurrent, 999);
});

test('statistics remember samples that are no longer kept', () => {
    const history = new History(10);

    for (let i = 0; i < 100; i += 1) {
        history.add(sample(i, i ? 1 : 5000));
    }

    assert.ok(history.samples.length <= 10);
    assert.equal(history.statistics(metric('rpm'))!.highest, 5000);
    history.clear();
    assert.equal(history.statistics(metric('rpm')), null);
});

test('csv has a header and empty values', () => {
    const history = new History();
    history.add(sample(0, 5));
    const [header, row] = history.toCsv().split('\r\n');
    assert.match(header, /^time,voltage,current,qCurrent/);
    assert.match(row, /^1970-01-01T00:00:00.000Z,80,10,,,,,5,/);
});

test('a chart keeps peaks, breaks at gaps and has finite numbers', () => {
    const samples: Sample[] = [];

    for (let i = 0; i < 8000; i += 1) {
        const time = i * 250;

        if (time < 900000 || time > 1000000) {
            samples.push(sample(time, i === 1234 ? 7777 : 100));
        }
    }

    const chart = drawChart(samples, metric('rpm'), 0, 2000000)!;
    assert.equal(chart.high, 7777);
    assert.ok(chart.points.length <= 301);
    assert.equal(chart.line.match(/M/g)!.length, 2);
    assert.doesNotMatch(chart.line + chart.band, /NaN|Infinity/);
});

test('the line is the 5-second average, also at the start of the range', () => {
    const samples = [0, 1000, 2000, 3000].map((time) => sample(time, time));
    const chart = drawChart(samples, metric('rpm'), 3000, 10000)!;
    assert.equal(chart.points.length, 1);
    assert.equal(chart.points[0].average, 1500);
});

test('flat values have a range, and nothing to draw is null', () => {
    const chart = drawChart([sample(0, 0)], metric('rpm'), 0, 1000)!;
    assert.equal(chart.low, 0);
    assert.equal(chart.high, 100);
    assert.equal(drawChart([], metric('rpm'), 0, 1000), null);
});
