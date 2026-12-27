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
    const base = [...recent].reverse().find(({ time }) => {
        const age = fix.time - time;

        return age >= MIN_BASE && age <= MAX_BASE;
    });

    if (!base) {
        return null;
    }

    const error = Math.hypot(base.accuracy, fix.accuracy);
    const seconds = (fix.time - base.time) / 1000;
    const distance = distanceBetween(base, fix);

    if (distance === null || error / seconds > MAX_ERROR) {
        return null;
    }

    return distance <= error ? 0 : distance / seconds;
};

const known = (value: number | null | undefined, low: number, high: number) =>
    typeof value === 'number' && value >= low && value <= high ? value : null;

// Null for a position that can't be right. "recent" are the ones before it.
export const toFix = (
    { coords }: GeolocationPosition,
    time: number,
    recent: Fix[]
): Fix | null => {
    const latitude = known(coords.latitude, -90, 90);
    const longitude = known(coords.longitude, -180, 180);
    const accuracy = known(coords.accuracy, 0, 1e7);

    if (latitude === null || longitude === null || accuracy === null) {
        return null;
    }

    const speed = known(coords.speed, 0, 200);
    const fix: Fix = {
        time,
        latitude,
        longitude,
        accuracy,
        altitude: known(coords.altitude, -1000, 20000),
        altitudeAccuracy: known(coords.altitudeAccuracy, 0, 1e5),
        speed,
        derived: false,
    };

    if (speed !== null) {
        return fix;
    }

    const calculated = speedFromPositions(recent, fix);

    return calculated === null
        ? fix
        : { ...fix, derived: true, speed: calculated };
};

// In m/s. Null when nobody knows.
export const usableSpeed = ({ accuracy, speed }: Fix) =>
    accuracy <= USABLE_ACCURACY ? speed : null;

// For adding up distance, where the noise while standing would count
export const movingSpeed = (fix: Fix) => {
    const speed = usableSpeed(fix);

    return speed !== null && speed < STANDING ? 0 : speed;
};
