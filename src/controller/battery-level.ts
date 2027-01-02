import { CanFrame, EXTENDED } from '../recording/frames';

// The battery sends this every 0.1 s. See /docs/en/can-messages/battery/ for how it was found.
export const BATTERY_ID = EXTENDED + 0x10261051;
const LEVEL_BYTE = 4;
// The battery is gone or off when it is silent for so long.
const MAX_AGE_MS = 3000;

// How full the battery is in %, as it says itself. Never calculated from anything.
export class BatteryLevel {
    private _last: { time: number; value: number } | null = null;

    receive({ data, id }: CanFrame, now: number) {
        const value = data[LEVEL_BYTE];

        // Another vehicle can use this ID for something else.
        if (id === BATTERY_ID && data.length === 8 && value <= 100) {
            this._last = { time: now, value };
        }
    }

    // Null when it isn't known now
    value(now: number) {
        return this._last && now - this._last.time <= MAX_AGE_MS
            ? this._last.value
            : null;
    }
}
