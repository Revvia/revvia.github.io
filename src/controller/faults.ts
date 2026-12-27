// Bits of the faults in live data. The language file has "fault.<bit>".
export const knownFaultBits = [
    0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22,
    23, 24, 27, 31,
];

export const faultBits = (faults: number) =>
    Array.from({ length: 32 }, (_ignore, bit) => bit).filter(
        (bit) => (faults >>> bit) & 1
    );

// Bits next to the gear in live data. The language file has "flag.<id>".
export const flags = [
    { id: 'reverse', bit: 0x04 },
    { id: 'park', bit: 0x08 },
    { id: 'brake', bit: 0x10 },
    { id: 'lock', bit: 0x20 },
    { id: 'sideStand', bit: 0x40 },
    { id: 'regen', bit: 0x80 },
];
