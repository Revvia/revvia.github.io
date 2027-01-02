import type { Fix, Ride } from '../src/ride/ride';
import { ShowKind } from '../src/controller/protocol';
import { toSample } from '../src/controller/history';
import { EXAMPLE_PAGES } from './helpers';

// Rides whose real values are known, with the errors of a phone on top.

// The same numbers every time
export const randomNumbers = (seed: number) => {
    let state = seed;

    return () => {
        state = (state + 0x6d2b79f5) | 0;
        let t = Math.imul(state ^ (state >>> 15), 1 | state);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;

        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
};

export const normalNumbers = (seed: number) => {
    const random = randomNumbers(seed);

    return () =>
        Math.sqrt(-2 * Math.log(1 - random())) *
        Math.cos(2 * Math.PI * random());
};

export const START = Date.UTC(2026, 11, 26, 18, 50);
const METERS_PER_DEGREE = 111195;

export interface Simulation {
    // The error of the phone's elevations in m, which changes slowly
    altitudeError?: number;
    altitudeAccuracy?: number | null;
    // In W, for a moment in seconds
    power?: (second: number) => number;
    // In RPM per m/s
    ratio?: number;
    seconds?: number;
    seed?: number;
    // In m/s
    speed?: (second: number) => number;
    // In m above the start, for a distance from it in m
    height?: (distance: number) => number;
    // Moments without a position
    noGps?: (second: number) => boolean;
    // Moments without values of the controller
    noController?: (second: number) => boolean;
    temperature?: (second: number) => number;
}

// 4 values of the controller and one position per second
export const simulateRide = ({
    altitudeAccuracy = 4,
    altitudeError = 0,
    height = () => 0,
    noController = () => false,
    noGps = () => false,
    power = () => 1000,
    ratio = 150,
    seconds = 600,
    seed = 1,
    speed = () => 20,
    temperature = () => 40,
}: Simulation = {}): Ride => {
    const normal = normalNumbers(seed);
    const fixes: Fix[] = [];
    const samples: Ride['samples'] = [];
    let distance = 0;
    // The error of a GPS wanders, with about a minute until it is another one.
    let wander = normal() * altitudeError;
    const keep = Math.exp(-1 / 60);

    for (let quarter = 0; quarter <= seconds * 4; quarter += 1) {
        const second = quarter / 4;
        const time = START + quarter * 250;

        if (quarter) {
            distance += speed(second - 0.125) / 4;
        }

        if (!noController(second)) {
            samples.push(
                toSample(
                    {
                        controllerTemp: Math.round(temperature(second)),
                        faults: 0,
                        first: 80,
                        flags: power(second) < 0 ? 0x82 : 0x02,
                        gear: 2,
                        kind: ShowKind.BATTERY,
                        motorTemp: Math.round(temperature(second)) + 10,
                        rpm: Math.round(speed(second) * ratio),
                        second: Math.round((power(second) / 80) * 10) / 10,
                        status: 3,
                    },
                    time,
                    1
                )
            );
        }

        if (quarter % 4) {
            continue;
        }

        wander =
            wander * keep +
            normal() * altitudeError * Math.sqrt(1 - keep * keep);

        if (!noGps(second)) {
            fixes.push({
                accuracy: 5,
                altitude: 200 + height(distance) + wander,
                altitudeAccuracy,
                derived: false,
                heading: 0,
                latitude: 40 + distance / METERS_PER_DEGREE,
                longitude: -90,
                measured: time - 300,
                speed: Math.max(0, speed(second) + normal() * 0.1),
                time,
            });
        }
    }

    const end = START + seconds * 1000;

    return {
        events: [
            {
                connection: 1,
                kind: 'settings',
                n: 1,
                settings: EXAMPLE_PAGES.flat(),
                time: START,
            },
        ],
        fixes,
        info: {
            app: 'test',
            clockJumps: 0,
            cutOffNews: false,
            distance: null,
            ended: end,
            exported: false,
            fixes: fixes.length,
            hidden: 0,
            id: 1,
            imported: false,
            negative: null,
            note: '',
            positive: null,
            rows: fixes.length + samples.length,
            saved: end,
            started: START,
            unfinished: false,
            weight: null,
        },
        samples,
    };
};
