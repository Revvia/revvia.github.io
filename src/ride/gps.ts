import type { Fix } from './ride';

// In m. A position that is less exact says nothing about the speed.
export const USABLE_ACCURACY = 50;
export const GOOD_ACCURACY = 20;
// Speeds of the GPS are almost never exactly 0 while standing. In m/s.
const STANDING = 1;
// Speed from positions: from one that is this old, in ms
const MIN_BASE = 4000;
const MAX_BASE = 8000;
// In m/s. It isn't known when it can be further off than this.
const MAX_ERROR = 2;
const EARTH = 6371008.8;

type Place = Pick<Fix, 'latitude' | 'longitude'>;

// In m. Null without positions.
export const distanceBetween = (a: Place, b: Place) => {
    if (
        a.latitude === null ||
        a.longitude === null ||
        b.latitude === null ||
        b.longitude === null
    ) {
        return null;
    }

    const radians = Math.PI / 180;
    const north = ((b.latitude - a.latitude) * radians) / 2;
    const east = ((b.longitude - a.longitude) * radians) / 2;
    const h =
        Math.sin(north) ** 2 +
        Math.cos(a.latitude * radians) *
            Math.cos(b.latitude * radians) *
            Math.sin(east) ** 2;

    return 2 * EARTH * Math.asin(Math.min(1, Math.sqrt(h)));
};

// For devices that give no speed. Null when the positions are too far apart or
// not accurate enough. A distance that is smaller than the error of the
// positions counts as standing, or their noise would look like driving.
export const speedFromPositions = (recent: Fix[], fix: Fix) => {
    const errorTo = (base: Fix) => Math.hypot(base.accuracy, fix.accuracy);
    // The newest one that is exact enough. The older it is, the less its error
    // counts.
    const base = [...recent].reverse().find((x) => {
        const age = fix.time - x.time;

        return (
            age >= MIN_BASE &&
            age <= MAX_BASE &&
            errorTo(x) <= (MAX_ERROR * age) / 1000
        );
    });
    const distance = base ? distanceBetween(base, fix) : null;

    if (!base || distance === null) {
        return null;
    }

    return distance <= errorTo(base)
        ? 0
        : distance / ((fix.time - base.time) / 1000);
};

const rounded = (value: number, decimals: number) => +value.toFixed(decimals);

// With as many decimals as a ride file has. So the ride has the same numbers
// after it was saved and opened again.
const known = (
    value: number | null | undefined,
    low: number,
    high: number,
    decimals: number
) =>
    typeof value === 'number' && value >= low && value <= high
        ? rounded(value, decimals)
        : null;

// Null for a position that can't be right. "recent" are the ones before it.
export const toFix = (
    { coords, timestamp }: GeolocationPosition,
    time: number,
    recent: Fix[]
): Fix | null => {
    const latitude = known(coords.latitude, -90, 90, 7);
    const longitude = known(coords.longitude, -180, 180, 7);
    const accuracy = known(coords.accuracy, 0, 1e7, 1);

    if (latitude === null || longitude === null || accuracy === null) {
        return null;
    }

    const speed = known(coords.speed, 0, 200, 3);
    const fix: Fix = {
        time,
        latitude,
        longitude,
        accuracy,
        altitude: known(coords.altitude, -1000, 20000, 1),
        altitudeAccuracy: known(coords.altitudeAccuracy, 0, 1e5, 1),
        speed,
        derived: false,
        // The browser gives NaN while standing.
        heading: known(coords.heading, 0, 360, 1),
        measured: Number.isFinite(timestamp) ? Math.round(timestamp) : null,
    };

    if (speed !== null) {
        return fix;
    }

    const calculated = speedFromPositions(recent, fix);

    return calculated === null
        ? fix
        : { ...fix, derived: true, speed: rounded(calculated, 3) };
};

// In m/s. Null when nobody knows.
export const usableSpeed = ({ accuracy, speed }: Fix) =>
    accuracy <= USABLE_ACCURACY ? speed : null;

// For adding up distance, where the noise while standing would count
export const movingSpeed = (fix: Fix) => {
    const speed = usableSpeed(fix);

    return speed !== null && speed < STANDING ? 0 : speed;
};
