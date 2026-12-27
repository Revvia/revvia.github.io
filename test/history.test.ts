import assert from 'node:assert/strict';
import { test } from 'node:test';
import { BehaviorSubject, Subject } from 'rxjs';
import {
    CHART_WIDTH,
    chartRange,
    drawChart,
    drawInterval,
    isNewExtreme,
} from '../src/controller/chart';
import { History, metrics, Sample, toSample } from '../src/controller/history';
import { HistoryService } from '../src/services/history.service';
import { ShowKind } from '../src/controller/protocol';
import { steadyNow } from '../src/controller/clock';
import { TemperatureUnit } from '../src/controller/temperature';

const live = {
    kind: ShowKind.BATTERY,
    first: 80,
    second: 10,
    faults: 0,
    rpm: 0,
    controllerTemp: 20,
    motorTemp: 20,
    gear: 0,
    flags: 0,
    status: 0,
};
const sample = (time: number, rpm: number, connection = 1): Sample =>
    toSample({ ...live, rpm }, time, connection);
const metric = (id: string) => metrics.find((x) => x.id === id)!;

test('max, average and the average of the last 5 seconds', () => {
    const history = new History();
    [100, 900, 200, 300, 400].forEach((rpm, i) =>
        history.add(sample(i * 2500, rpm))
    );
    // The last 5 seconds are 7.5 s and 10 s. 5 s is exactly too old.
    assert.deepEqual(history.current(metric('rpm')), {
        floating: 350,
        last: 400,
    });
    assert.deepEqual(history.statistics(metric('rpm')), {
        average: 380,
        highest: 900,
        lowest: 100,
        since: 0,
    });
});

test('statistics of a period only have what is in it', () => {
    const history = new History();
    [100, 900, 200, 300, 400].forEach((rpm, i) =>
        history.add(sample(i * 2500, rpm))
    );
    // Including the one at the start, like the graph
    assert.deepEqual(history.statistics(metric('rpm'), 5000), {
        average: 300,
        highest: 400,
        lowest: 200,
        since: 5000,
    });
    // More than there is
    assert.deepEqual(
        history.statistics(metric('rpm'), -1000),
        history.statistics(metric('rpm'))
    );
    assert.equal(history.statistics(metric('rpm'), 10001), null);
    // Not of the controller before, even in the same period
    history.add(sample(11000, 50, 2));
    assert.deepEqual(history.statistics(metric('rpm'), 5000), {
        average: 50,
        highest: 50,
        lowest: 50,
        since: 11000,
    });
});

test('power is calculated, and axis replies do not count for the battery', () => {
    const history = new History();
    history.add(sample(0, 5));
    history.add(
        toSample(
            { ...live, kind: ShowKind.AXIS_CURRENT, first: 999, rpm: 7 },
            10,
            1
        )
    );
    const power = history.statistics(metric('power'))!;
    assert.equal(power.highest, 0.8);
    assert.equal(history.current(metric('power'))!.last, 0.8);
    assert.equal(history.current(metric('voltage'))!.last, 80);
    assert.equal(history.current(metric('rpm'))!.last, 7);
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
    assert.equal(history.current(metric('rpm')), null);
});

test('csv has a header and empty values', () => {
    const history = new History();
    history.add(sample(0, 5));
    const [header, row] = history.toCsv(TemperatureUnit.CELSIUS).split('\r\n');
    assert.match(header, /^time,connection,voltage,current,qCurrent/);
    assert.match(row, /^1970-01-01T00:00:00.000Z,1,80,10,,,,,5,/);
    assert.equal(new History().toCsv(TemperatureUnit.CELSIUS), '\r\n');
});

test('csv has temperatures in the chosen unit, and says which', () => {
    const history = new History();
    history.add(
        toSample({ ...live, controllerTemp: 37, motorTemp: -40 }, 0, 1)
    );
    const cells = (unit: TemperatureUnit) => {
        const [names, values] = history
            .toCsv(unit)
            .split('\r\n')
            .map((x) => x.split(','));

        return names
            .map((name, i) => `${name}=${values[i]}`)
            .filter((x) => x.includes('Temp'));
    };
    assert.deepEqual(cells(TemperatureUnit.CELSIUS), [
        'controllerTemp (C)=37',
        'motorTemp (C)=-40',
    ]);
    assert.deepEqual(cells(TemperatureUnit.FAHRENHEIT), [
        'controllerTemp (F)=98.6',
        'motorTemp (F)=-40',
    ]);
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
    assert.equal(chart.highest, 0, 'not the top of the graph');
    assert.equal(drawChart([], metric('rpm'), 0, 1000), null);
});

test('the 5-second average has the samples of less than 5 seconds ago', () => {
    const history = new History();
    [
        [0, 1000],
        [5000, 100],
        [5500, 200],
        [10000, 300],
    ].forEach(([time, rpm]) => history.add(sample(time, rpm)));
    // 5 s ago is too old, 4.5 s ago isn't.
    assert.equal(history.current(metric('rpm'))!.floating, 250);
});

test('axis values are kept apart', () => {
    const of = (kind: ShowKind) => {
        const { connection, dCurrent, dVoltage, qCurrent, qVoltage, time } =
            toSample({ ...live, first: 1, kind, second: 2 }, 5, 3);
        assert.deepEqual([time, connection], [5, 3]);

        return { dCurrent, dVoltage, qCurrent, qVoltage };
    };
    const none = {
        dCurrent: null,
        dVoltage: null,
        qCurrent: null,
        qVoltage: null,
    };
    // The first is Q and the second is D.
    assert.deepEqual(of(ShowKind.AXIS_CURRENT), {
        ...none,
        dCurrent: 2,
        qCurrent: 1,
    });
    assert.deepEqual(of(ShowKind.AXIS_VOLTAGE), {
        ...none,
        dVoltage: 2,
        qVoltage: 1,
    });
    assert.deepEqual(of(ShowKind.BATTERY), none);
});

test('statistics start over with another controller, samples stay', () => {
    const history = new History();
    history.add(sample(0, 5000));
    history.add(sample(1000, 100, 2));
    assert.deepEqual(history.current(metric('rpm')), {
        floating: 100,
        last: 100,
    });
    assert.deepEqual(history.statistics(metric('rpm')), {
        average: 100,
        highest: 100,
        lowest: 100,
        since: 1000,
    });
    assert.equal(history.samples.length, 2);
    assert.match(
        history.toCsv(TemperatureUnit.CELSIUS),
        /Z,1,80.*\r\n.*Z,2,80/
    );
    // No battery values from the other one either
    history.add(toSample({ ...live, kind: ShowKind.AXIS_CURRENT }, 1100, 3));
    assert.equal(history.statistics(metric('voltage')), null);
    assert.equal(history.current(metric('voltage')), null);
});

test('clearing also forgets the highest values', () => {
    const history = new History();
    history.add(sample(0, 5000));
    history.clear();
    history.add(sample(1, 10));
    assert.equal(history.statistics(metric('rpm'))!.highest, 10);
});

test('a chart has the right shape', () => {
    // From 0 to 100 and back to 50 in 3 samples, more than 5 seconds apart
    const samples = [sample(0, 0), sample(6000, 100), sample(12000, 50)];
    const chart = drawChart(samples, metric('rpm'), 0, 12000)!;
    assert.deepEqual([chart.low, chart.high], [0, 100]);
    assert.deepEqual([chart.lowest, chart.highest], [0, 100]);
    // The height is 80 with a border of 3, and 0 is at the top.
    assert.deepEqual(
        chart.points.map(({ average, x, y }) => [x, y, average]),
        [
            [0, 77, 0],
            [150, 3, 100],
            [300, 40, 50],
        ]
    );
    // These are more than 5 seconds apart, so nothing connects them.
    assert.equal(chart.line, 'M0.0 77.0h0.1M150.0 3.0h0.1M300.0 40.0h0.1');
});

test('the band goes from the lowest to the highest value', () => {
    // Two columns of 1 s with 3 samples each. The first value isn't an extreme.
    const samples = [
        [0, 50],
        [100, 0],
        [200, 100],
        [1000, 50],
        [1100, 60],
        [1200, 40],
    ].map(([time, rpm]) => sample(time, rpm));
    const chart = drawChart(samples, metric('rpm'), 0, CHART_WIDTH * 1000)!;
    assert.equal(chart.points.length, 2);
    // y is 77 for 0 and 3 for 100. Along the highest ones, and back.
    assert.equal(chart.band, 'M0.0 3.0L1.0 32.6L1.0 47.4L0.0 77.0Z');
    assert.equal(chart.line, 'M0.0 40.0L1.0 40.0h0.1');
    // The point has the last time.
    assert.equal(chart.points[0].time, 200);
});

test('the line does not connect two controllers', () => {
    const samples = [
        sample(0, 1000),
        sample(1000, 1000),
        sample(2000, 100, 2),
        sample(3000, 100, 2),
    ];
    const chart = drawChart(samples, metric('rpm'), 0, 10000)!;
    assert.equal(chart.line.match(/M/g)!.length, 2);
    // The average doesn't have values of the other one.
    assert.equal(chart.points[2].average, 100);
    // Also when both are in the same column
    const short = drawChart(samples, metric('rpm'), 0, 10000000)!;
    assert.equal(short.points.length, 2);
});

test('the range of the graphs', () => {
    const samples = [sample(0, 0), sample(3600000, 0)];
    assert.deepEqual(chartRange(samples, 5), { from: 3300000, to: 3600000 });
    assert.deepEqual(chartRange(samples, 0), { from: 0, to: 3600000 });
    // At least 10 seconds
    assert.deepEqual(chartRange([sample(50000, 0)], 0), {
        from: 40000,
        to: 50000,
    });
});

test('long graphs are not drawn as often', () => {
    assert.equal(drawInterval({ from: 0, to: 60000 }), 1000);
    assert.equal(drawInterval({ from: 0, to: 5 * 60000 }), 1000);
    assert.equal(drawInterval({ from: 0, to: 30 * 60000 }), 6000);
    assert.equal(drawInterval({ from: 0, to: 240 * 60000 }), 10000);
});

test('times never go back, also when the clock does', () => {
    const realNow = Date.now;
    let time = realNow() + 1000;
    Date.now = () => time;

    try {
        const first = steadyNow();
        assert.equal(first, time);
        time -= 3600000;
        assert.equal(steadyNow(), first);
        time += 250;
        assert.equal(steadyNow(), first + 250);
        time += 250;
        assert.equal(steadyNow(), first + 500);
    } finally {
        Date.now = realNow;
    }
});

test('most samples stay when there are too many', () => {
    const history = new History(100);

    for (let i = 0; i <= 100; i += 1) {
        history.add(sample(i, i));
    }

    // Removing some at once is less work, but only the oldest tenth.
    assert.equal(history.samples.length, 90);
    assert.equal(history.samples[0].time, 11);
    assert.equal(history.samples.at(-1)!.time, 100);
});

test('a chart ends where it should, and is as high as it should be', () => {
    const samples = [sample(0, 10), sample(1000, 40), sample(9000, 5000)];
    const chart = drawChart(samples, metric('rpm'), 0, 2000)!;
    assert.equal(chart.highest, 40);
    assert.equal(chart.points.length, 2);
    // At least 100 high. Nothing is below 0, so the rest is above.
    assert.deepEqual([chart.low, chart.high], [0, 100]);
    const above = drawChart([sample(0, 1000)], metric('rpm'), 0, 2000)!;
    assert.deepEqual([above.low, above.high], [950, 1050]);
    assert.deepEqual(
        [9, 10, 25, 40, 41].map((x) => isNewExtreme(chart, x)),
        [true, false, false, false, true]
    );
});

const recorder = () => {
    const status = new BehaviorSubject({
        connection: 1,
        state: 'notConnected',
    });
    const data = new Subject<any>();
    const calls: string[] = [];
    const service = new HistoryService(
        {
            live: () => data,
            snapshot: () => status.getValue(),
            status: () => status,
        } as any,
        {
            release: () => calls.push('release'),
            request: () => calls.push('request'),
        } as any
    );
    const active: number[][] = [];
    service.activeFaults().subscribe((x) => active.push(x));

    return {
        active,
        calls,
        service,
        receive: (faults = 0) => data.next({ ...live, faults }),
        state: (state: string, connection = 1) =>
            status.next({ connection, state }),
    };
};

test('old data is not live, also when live data starts', () => {
    const t = recorder();
    t.state('live');
    assert.equal(t.service.isLive(), false, 'nothing arrived');
    t.receive();
    assert.equal(t.service.isLive(), true);
    t.state('live');
    assert.equal(t.service.isLive(), true);
    t.state('paused');
    assert.equal(t.service.isLive(), false);
    t.state('live');
    assert.equal(t.service.isLive(), false, 'this is from before the pause');
    t.receive();
    assert.equal(t.service.isLive(), true);
    // Without another state in between
    t.state('live', 2);
    assert.equal(t.service.isLive(), false);
});

test('faults of another controller are gone', () => {
    const t = recorder();
    t.state('live');
    t.receive(0b1100);
    assert.deepEqual(t.active.at(-1), [2, 3]);
    t.state('live', 2);
    assert.deepEqual(t.active.at(-1), [], 'not active on this one');
    assert.equal(t.service.faults.records().length, 2);
    t.receive(0b10000);
    assert.deepEqual(t.active.at(-1), [4]);
    assert.deepEqual(
        t.service.faults.records().map((x) => x.bit),
        [4]
    );
});

test('the screen stays on while recording', () => {
    const t = recorder();
    t.state('connecting');
    assert.deepEqual(t.calls, [], 'not while choosing an adapter');
    const show = (visibilityState: string) => {
        (document as any).visibilityState = visibilityState;
        document.dispatchEvent(new Event('visibilitychange'));
    };

    try {
        show('visible');
        assert.deepEqual(t.calls, []);
        t.state('reading');
        t.state('live');
        assert.deepEqual(t.calls, ['request']);
        // The browser turns it off when another app is used.
        show('hidden');
        assert.deepEqual(t.calls, ['request']);
        show('visible');
        assert.deepEqual(t.calls, ['request', 'request']);
        t.state('paused');
        assert.deepEqual(t.calls, ['request', 'request', 'release']);
        show('visible');
        assert.equal(t.calls.length, 3);
    } finally {
        (document as any).visibilityState = 'visible';
    }
});
