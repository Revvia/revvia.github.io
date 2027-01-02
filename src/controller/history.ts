import { displayUnit, TemperatureUnit } from './temperature';
import { LiveData, ShowKind } from './protocol';

export interface Sample {
    time: number;
    // Counts controllers. The data of two is never combined.
    connection: number;
    // Null when a request wasn't about these
    voltage: number | null;
    current: number | null;
    // The numbers that the controller sent. Nobody knows their unit.
    qCurrentRaw: number | null;
    dCurrentRaw: number | null;
    qVoltageRaw: number | null;
    dVoltageRaw: number | null;
    // A tenth of them, only in older rides and recordings that are stored
    qCurrent?: number | null;
    dCurrent?: number | null;
    qVoltage?: number | null;
    dVoltage?: number | null;
    rpm: number;
    controllerTemp: number;
    motorTemp: number;
    gear: number;
    flags: number;
    status: number;
    faults: number;
    // Null when the battery didn't send it. Rides from before 2027 don't have it.
    batteryLevel?: number | null;
}

export interface Metric {
    id: string;
    // The controller's. Temperatures may be shown in another one.
    unit: string;
    decimals: number;
    // Show the lowest value too, because it means something
    lowest?: boolean;
    // No graph goes above this.
    max?: number;
    // Most connections never have it, so it is only shown when there is a value.
    optional?: boolean;
    // The smallest range of the graph, so noise doesn't look like a change
    minRange: number;
    // A text below the graphs, only when this is shown
    note?: string;
    value: (sample: Sample) => number | null;
}

// Everything that is shown as a graph with statistics. Add a line here for
// another one, and its name to the language file as "metric.<id>".
export const metrics: Metric[] = [
    { id: 'rpm', unit: 'RPM', decimals: 0, minRange: 100, value: (s) => s.rpm },
    {
        id: 'power',
        unit: 'kW',
        decimals: 2,
        lowest: true,
        minRange: 0.5,
        value: (s) =>
            s.voltage === null || s.current === null
                ? null
                : (s.voltage * s.current) / 1000,
    },
    {
        id: 'current',
        unit: 'A',
        decimals: 1,
        lowest: true,
        minRange: 5,
        value: (s) => s.current,
    },
    {
        id: 'voltage',
        unit: 'V',
        decimals: 1,
        lowest: true,
        minRange: 2,
        value: (s) => s.voltage,
    },
    {
        id: 'controllerTemp',
        unit: '°C',
        decimals: 0,
        minRange: 10,
        value: (s) => s.controllerTemp,
    },
    {
        id: 'motorTemp',
        unit: '°C',
        decimals: 0,
        minRange: 10,
        value: (s) => s.motorTemp,
    },
    {
        id: 'batteryLevel',
        unit: '%',
        decimals: 0,
        lowest: true,
        max: 100,
        minRange: 10,
        note: 'dashboard.batteryLevelNote',
        optional: true,
        value: (s) => s.batteryLevel ?? null,
    },
];

export const FLOATING_MS = 5000;
// More than 4 hours at 4 per second. The statistics also have older ones.
const MAX_SAMPLES = 60000;

export interface Statistics {
    average: number;
    highest: number;
    lowest: number;
    // The time of the first value
    since: number;
}

interface Total {
    count: number;
    highest: number;
    lowest: number;
    since: number;
    sum: number;
}

const newTotal = (since: number): Total => ({
    count: 0,
    highest: -Infinity,
    lowest: Infinity,
    since,
    sum: 0,
});

const addToTotal = (total: Total, value: number) => {
    total.count += 1;
    total.sum += value;
    total.highest = Math.max(total.highest, value);
    total.lowest = Math.min(total.lowest, value);
};

export const toSample = (
    live: LiveData,
    time: number,
    connection: number
): Sample => {
    const pair = (kind: ShowKind) =>
        live.kind === kind ? [live.first, live.second] : [null, null];
    const [voltage, current] = pair(ShowKind.BATTERY);
    const [qCurrentRaw, dCurrentRaw] = pair(ShowKind.AXIS_CURRENT);
    const [qVoltageRaw, dVoltageRaw] = pair(ShowKind.AXIS_VOLTAGE);
    const { rpm, controllerTemp, motorTemp, gear, flags, status, faults } =
        live;

    return {
        time,
        connection,
        voltage,
        current,
        qCurrentRaw,
        dCurrentRaw,
        qVoltageRaw,
        dVoltageRaw,
        rpm,
        controllerTemp,
        motorTemp,
        gear,
        flags,
        status,
        faults,
        batteryLevel: live.batteryLevel ?? null,
    };
};

export class History {
    samples: Sample[] = [];
    private _totals = new Map<string, Total>();

    constructor(private _maxSamples = MAX_SAMPLES) {}

    add(sample: Sample) {
        const last = this.samples[this.samples.length - 1];

        // The samples of the other controller stay, for the graphs and the file.
        if (last && last.connection !== sample.connection) {
            this._totals.clear();
        }

        this.samples.push(sample);

        // Not one at a time, because that moves the whole list every time.
        if (this.samples.length > this._maxSamples) {
            this.samples = this.samples.slice(-this._maxSamples * 0.9);
        }

        for (const metric of metrics) {
            const value = metric.value(sample);

            if (value !== null) {
                const total =
                    this._totals.get(metric.id) || newTotal(sample.time);
                addToTotal(total, value);
                this._totals.set(metric.id, total);
            }
        }
    }

    clear() {
        this.samples = [];
        this._totals.clear();
    }

    // The newest value, and the average of the last 5 seconds before it
    current(metric: Metric): { floating: number; last: number } | null {
        let last: number | null = null;
        let from = -Infinity;
        let sum = 0;
        let count = 0;

        for (const { time, value } of this._newest(metric)) {
            if (last === null) {
                last = value;
                from = time - FLOATING_MS;
            }

            if (time <= from) {
                break;
            }

            sum += value;
            count += 1;
        }

        return last === null ? null : { floating: sum / count, last };
    }

    // About the controller that sent the newest data. Without a start, this has
    // everything since it was connected, also samples that are no longer kept.
    statistics(metric: Metric, from = -Infinity): Statistics | null {
        let total = this._totals.get(metric.id);

        if (total && total.since < from) {
            const part = newTotal(from);

            for (const { time, value } of this._newest(metric)) {
                if (time < from) {
                    break;
                }

                addToTotal(part, value);
                part.since = time;
            }

            total = part;
        }

        if (!total?.count) {
            return null;
        }

        const { count, highest, lowest, since, sum } = total;

        return { average: sum / count, highest, lowest, since };
    }

    // Temperatures are in the unit of the user, which the header says.
    toCsv(temperatureUnit: TemperatureUnit) {
        const names = Object.keys(this.samples[0] || {}) as (keyof Sample)[];
        const temperatures = ['controllerTemp', 'motorTemp'];
        const { convert } = displayUnit('°C', temperatureUnit);
        const cell = (sample: Sample, name: keyof Sample) => {
            const value = sample[name];

            if (value == null) {
                return '';
            }

            if (name === 'time') {
                return new Date(value).toISOString();
            }

            return temperatures.includes(name)
                ? // Without the noise of 1.8 not being exact
                  +convert(value).toFixed(1)
                : value;
        };

        return [
            names.map((name) =>
                temperatures.includes(name)
                    ? `${name} (${temperatureUnit})`
                    : name
            ),
            ...this.samples.map((sample) =>
                names.map((name) => cell(sample, name))
            ),
        ]
            .map((cells) => `${cells.join(',')}\r\n`)
            .join('');
    }

    // The values of the newest controller, newest first
    private *_newest(metric: Metric) {
        const { samples } = this;
        const connection = samples[samples.length - 1]?.connection;

        for (let i = samples.length - 1; i >= 0; i -= 1) {
            const sample = samples[i];

            if (sample.connection !== connection) {
                return;
            }

            const value = metric.value(sample);

            if (value !== null) {
                yield { time: sample.time, value };
            }
        }
    }
}
