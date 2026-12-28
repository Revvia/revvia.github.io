import { showDecimal, withUnit } from '../i18n/format';

export enum SpeedUnit {
    KMH = 'kmh',
    MPH = 'mph',
}

// Countries with signs in miles per hour. Languages without a country say nothing.
export const defaultSpeedUnit = (language: string) =>
    /[-_](US|GB|LR|MM|PR)\b/i.test(language) ? SpeedUnit.MPH : SpeedUnit.KMH;

interface Unit {
    // From m/s, m and kg
    factor: number;
    unit: string;
}

export interface Units {
    distance: Unit;
    height: Unit;
    speed: Unit;
    weight: Unit;
}

// Everything is stored in m, s and kg. This is only for showing.
export const units: Record<SpeedUnit, Units> = {
    [SpeedUnit.KMH]: {
        distance: { factor: 1 / 1000, unit: 'km' },
        height: { factor: 1, unit: 'm' },
        speed: { factor: 3.6, unit: 'km/h' },
        weight: { factor: 1, unit: 'kg' },
    },
    [SpeedUnit.MPH]: {
        distance: { factor: 1 / 1609.344, unit: 'mi' },
        height: { factor: 1 / 0.3048, unit: 'ft' },
        speed: { factor: 3600 / 1609.344, unit: 'mph' },
        weight: { factor: 1 / 0.45359237, unit: 'lb' },
    },
};

export const inUnit = (value: number, { factor, unit }: Unit, decimals = 0) =>
    withUnit(showDecimal(value * factor, decimals), unit);
