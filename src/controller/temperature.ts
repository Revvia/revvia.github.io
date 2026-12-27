// The controller, files and the program use °C. This is only for showing.
export enum TemperatureUnit {
    CELSIUS = 'C',
    FAHRENHEIT = 'F',
}

// Languages without a country say nothing about units.
export const defaultTemperatureUnit = (language: string) =>
    /[-_]US\b/i.test(language)
        ? TemperatureUnit.FAHRENHEIT
        : TemperatureUnit.CELSIUS;

export interface DisplayUnit {
    convert: (value: number) => number;
    unit: string;
}

// How to show a number that has this unit. Only °C can change.
export const displayUnit = (
    unit: string,
    temperatureUnit: TemperatureUnit
): DisplayUnit =>
    unit === '°C' && temperatureUnit === TemperatureUnit.FAHRENHEIT
        ? { convert: (value) => (value * 9) / 5 + 32, unit: '°F' }
        : { convert: (value) => value, unit };
