// Bits of the faults in live data. The language file has "fault.<bit>".
export const knownFaultBits = [
    0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21,
    22, 23, 24, 27, 31,
];

// What to check for these is about wires, plugs or the relay, which can have a
// dangerous voltage. A test compares this with the texts.
const WIRING_BITS = [1, 2, 3, 7, 11, 13, 14, 18, 19, 20, 21, 22, 24, 31];

export const isAboutWiring = (bit: number) => WIRING_BITS.includes(bit);

export const faultBits = (faults: number) =>
    Array.from({ length: 32 }, (_ignore, bit) => bit).filter(
        (bit) => (faults >>> bit) & 1
    );

// "Brake is on". It is with the faults, but nothing is wrong.
const BRAKE_BIT = 0;

export const alarmBits = (faults: number) =>
    faultBits(faults).filter((bit) => bit !== BRAKE_BIT);

export interface FaultRecord {
    // In the last live data. False after the connection ended.
    active: boolean;
    bit: number;
    first: number;
    last: number;
}

// Remembers which faults happened, because many are gone before anybody looks.
export class FaultHistory {
    private _records = new Map<number, FaultRecord>();

    add(faults: number, time: number) {
        const bits = alarmBits(faults);
        this.end();

        for (const bit of bits) {
            const first = this._records.get(bit)?.first ?? time;
            this._records.set(bit, { active: true, bit, first, last: time });
        }
    }

    clear() {
        this._records.clear();
    }

    // Nothing is known about the present any more.
    end() {
        for (const [bit, record] of this._records) {
            if (record.active) {
                this._records.set(bit, { ...record, active: false });
            }
        }
    }

    // Active ones first, and then the latest
    records(): FaultRecord[] {
        return [...this._records.values()].sort(
            (a, b) => +b.active - +a.active || b.last - a.last || a.bit - b.bit
        );
    }
}

// Bits next to the gear in live data. The language file has "flag.<id>".
export const flags = [
    { id: 'reverse', bit: 0x04 },
    { id: 'park', bit: 0x08 },
    { id: 'brake', bit: 0x10 },
    { id: 'lock', bit: 0x20 },
    { id: 'sideStand', bit: 0x40 },
    { id: 'regen', bit: 0x80 },
];

export const activeFlags = (value: number) =>
    flags.filter(({ bit }) => value & bit).map(({ id }) => id);
