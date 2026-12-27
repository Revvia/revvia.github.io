import { LiveData, ShowKind } from './protocol';

export interface Sample {
    time: number;
    // Counts controllers. The data of two is never combined.
    connection: number;
    // Null when a request wasn't about these
    voltage: number | null;
    current: number | null;
    qCurrent: number | null;
    dCurrent: number | null;
    qVoltage: number | null;
    dVoltage: number | null;
    rpm: number;
    controllerTemp: number;
    motorTemp: number;
    gear: number;
    flags: number;
    status: number;
    faults: number;
}

export interface Metric {
    id: string;
    unit: string;
    decimals: number;
    // Show the lowest value too, because it means something
    lowest?: boolean;
    // The smallest range of the graph, so noise doesn't look like a change
    minRange: number;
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
];

export const FLOATING_MS = 5000;
// More than 4 hours at 4 per second. The statistics also have older ones.
const MAX_SAMPLES = 60000;

export interface Statistics {
    average: number;
    floating: number;
    highest: number;
    last: number;
    lowest: number;
}

export const toSample = (
    live: LiveData,
    time: number,
    connection: number
): Sample => {
    const pair = (kind: ShowKind) =>
        live.kind === kind ? [live.first, live.second] : [null, null];
    const [voltage, current] = pair(ShowKind.BATTERY);
    const [qCurrent, dCurrent] = pair(ShowKind.AXIS_CURRENT);
    const [qVoltage, dVoltage] = pair(ShowKind.AXIS_VOLTAGE);
    const { rpm, controllerTemp, motorTemp, gear, flags, status, faults } = live;

    return {
        time,
        connection,
        voltage,
        current,
        qCurrent,
        dCurrent,
        qVoltage,
        dVoltage,
        rpm,
        controllerTemp,
        motorTemp,
        gear,
        flags,
        status,
        faults,
    };
};

export class History {
    samples: Sample[] = [];
    private _totals = new Map<
        string,
        { count: number; highest: number; lowest: number; sum: number }
    >();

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
                const total = this._totals.get(metric.id) || {
                    count: 0,
                    highest: -Infinity,
                    lowest: Infinity,
                    sum: 0,
                };
                total.count += 1;
                total.sum += value;
                total.highest = Math.max(total.highest, value);
                total.lowest = Math.min(total.lowest, value);
                this._totals.set(metric.id, total);
            }
        }
    }

    clear() {
        this.samples = [];
        this._totals.clear();
    }

    statistics(metric: Metric): Statistics | null {
        const total = this._totals.get(metric.id);

        if (!total) {
            return null;
        }

        let last: number | null = null;
        let start = 0;
        let sum = 0;
        let count = 0;

        const newest = this.samples[this.samples.length - 1];

        for (let i = this.samples.length - 1; i >= 0; i -= 1) {
            const value = metric.value(this.samples[i]);
            const { connection, time } = this.samples[i];

            if (
                connection !== newest.connection ||
                (last !== null && time <= start)
            ) {
                break;
            }

            if (value !== null) {
                if (last === null) {
                    last = value;
                    start = time - FLOATING_MS;
                }

                sum += value;
                count += 1;
            }
        }

        return {
            average: total.sum / total.count,
            floating: sum / count,
            highest: total.highest,
            last: last ?? 0,
            lowest: total.lowest,
        };
    }

    toCsv() {
        const names = Object.keys(this.samples[0] || {}) as (keyof Sample)[];
        const rows = this.samples.map((sample) =>
            names
                .map((name) =>
                    name === 'time'
                        ? new Date(sample.time).toISOString()
                        : (sample[name] ?? '')
                )
                .join(',')
        );

        return [names.join(','), ...rows].join('\r\n') + '\r\n';
    }
}
