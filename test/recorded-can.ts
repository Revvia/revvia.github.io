// Messages between the usual blue adapter and the controller of a Sondors Metacycle,
// recorded on 2026-12-31 while Revvia read, wrote and restarted it. One frame in a line

import { fromHex } from './helpers';

export const READ_ANSWER = fromHex(`
    07 55 aa aa 00 00 00 02
    37 5a 00 00 00 02 5c 03
    3a 02 0a 78 00 e8 26 26
    02 00 00 00 00 fa 00 50
    64 64 b8 0b e0 2e 70 17
    04 25 08 78 1e 0a 78 00
    8c af b4 69 00 54 24 d4
    24 0a 70 10 23 00 00 04
    cc 0c e8 03 b0 04 51 5a
    14 2c 01 88 13 28 00 0a
    00 c0 00 c0 80 c8 0b c0
    25 c0 11 c3 00 c0 00 58
    00 00 c0 0f c0 8a c0 09
    c2 10 c1 07 c2 00 c0 92
    cb 00 3a c7 0f df 52 ff
    00 00 00 00 51 00 d2 05
    00 00 00 da da 00 00 00
`);

// The first write was the same except for its start, byte 0 of the settings, which the
// controller ignores, setting 30, and the checksum.
export const WRITE_START = fromHex('07 55 aa aa 00 aa 00 00');
export const WRITTEN = { 0: 0x2e, 30: 0x09 };
export const WRITE_END = fromHex('00 00 00 da 0a 00 00 00');
export const WRITE_ANSWER = fromHex('55 00 33 32 00 00 09 00');

export const LIVE_REQUEST = fromHex(`
    09 55 aa aa 00 aa 00 00
    00 0a aa 05 d2 00 51 50
`);
export const LIVE_ANSWER = fromHex(`
    09 55 aa aa 00 00 00 02
    f5 ff ff 00 00 00 00 00
    00 00 33 32 00 00 09 00
`);

export const RESTART = fromHex('02 55 aa aa 00 aa 00 00');
export const RESTART_ANSWER = fromHex('02 55 33 32 00 00 09 00');
