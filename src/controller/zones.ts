import { readField, Settings } from './field-values';
import { fields } from '../fields';

// Where a graph is red or yellow
export interface Zone {
    from: number;
    // Danger is where the controller reduces or cuts the power to protect itself,
    // the motor or the battery. A warning is close to that.
    level: 'danger' | 'warning';
    to: number;
}

export interface Zones {
    // The graph always goes up to this, so that the way to the zone can be seen.
    // Null when that would hide small changes, which matter for the voltage. Then
    // a zone only shows up when the values come close to it.
    reach: number | null;
    zones: Zone[];
}

// In °C below the limit
export const NEAR_LIMIT = 10;

const NO_ZONES: Zones = { reach: null, zones: [] };

const above = (limit: number): Zones => ({
    reach: limit + NEAR_LIMIT,
    zones: [
        { from: limit - NEAR_LIMIT, level: 'warning', to: limit },
        { from: limit, level: 'danger', to: Infinity },
    ],
});

// These are the limits in the settings of the controller. It is not known what its
// parts can really take, so there is nothing for current, power and motor speed.
export const findZones = (
    metric: string,
    settings: Settings | null | undefined
): Zones => {
    if (!settings) {
        return NO_ZONES;
    }

    if (metric === 'controllerTemp') {
        const limit = readField(settings, fields.controllerTempLimit);

        // Firmware doesn't use others, see the help of this setting.
        return limit >= 51 && limit <= 199 ? above(limit) : NO_ZONES;
    }

    if (metric === 'motorTemp') {
        const limit = readField(settings, fields.motorHighTemp);

        return limit > 0 ? above(limit) : NO_ZONES;
    }

    if (metric === 'voltage') {
        const lowest = readField(settings, fields.underVoltage);
        const soft = readField(settings, fields.softUndervoltage);
        const highest = readField(settings, fields.overvoltage);
        const zones: Zone[] = [];

        if (lowest > 0) {
            zones.push({ from: -Infinity, level: 'danger', to: lowest });
        }

        if (soft > lowest) {
            zones.push({ from: lowest, level: 'warning', to: soft });
        }

        if (highest > Math.max(lowest, soft)) {
            zones.push({ from: highest, level: 'danger', to: Infinity });
        }

        return { reach: null, zones };
    }

    return NO_ZONES;
};

// For values from several connections. None when their limits are different,
// because the zones are the same for the whole graph.
export const commonZones = (metric: string, all: Settings[]): Zones => {
    const [first, ...others] = all.map((x) => findZones(metric, x));

    return first &&
        others.every((x) => JSON.stringify(x) === JSON.stringify(first))
        ? first
        : NO_ZONES;
};
