// Writes a recording as text. docs/capture-format.md describes this for people
// and programs that read it, so change both together.

import { ClockRelation, toHostTime } from './clock-relation';
import {
    CanFrame,
    EXTENDED,
    FRAME_BYTES,
    readFrame,
    REMOTE,
    StoredFrame,
} from './frames';
import { fixText, sampleText } from '../ride/ride-file';
import {
    adapterKind,
    RecordingEvent,
    RecordingInfo,
    SourceKind,
} from './recording';

const HEX = Array.from({ length: 256 }, (_unused, i) =>
    i.toString(16).toUpperCase().padStart(2, '0')
);
const LISTEN_ONLY: Record<SourceKind, string> = {
    bluetooth: 'confirmed by the adapter',
    usb: 'but this adapter can not confirm it',
    usbSerial: 'the software of the adapter says so',
};
// More than any note or message
const MAX_LENGTH = 2000;

// Seconds since 1970 with 6 decimals, from microseconds
export const logTime = (time: number) => {
    const digits = String(Math.max(0, Math.round(time))).padStart(7, '0');

    return `(${digits.slice(0, -6)}.${digits.slice(-6)})`;
};

// "<id>#<data>", like candump -L
export const frameText = ({ data, dlc, id }: CanFrame) => {
    const number = (id & 0x1fffffff).toString(16).toUpperCase();
    let text = `${number.padStart(id & EXTENDED ? 8 : 3, '0')}#`;

    if (id & REMOTE) {
        text += `R${Math.min(dlc, 8) || ''}`;
    } else {
        for (const byte of data) {
            text += HEX[byte];
        }
    }

    return dlc > 8 ? `${text}_${dlc.toString(16).toUpperCase()}` : text;
};

// Notes come from the user. They must not look like other lines.
const oneLine = (text: string) =>
    text
        .slice(0, MAX_LENGTH)
        .replace(/[\u0000-\u001f\u007f-\u009f\u2028\u2029]+/g, ' ')
        .trim();

const eventText = (event: RecordingEvent, withPositions: boolean) => {
    // Another kind, because a note can begin with any word.
    const words = [event.undone ? `${event.kind}-undone` : event.kind];

    if (event.clock !== undefined) {
        words.push(String(event.clock + 1));
    }

    if (event.mark !== undefined) {
        words.push(String(event.mark));
    }

    if (event.fix) {
        words.push(fixText(event.fix, withPositions));
    }

    if (event.sample) {
        words.push(sampleText(event.sample));
    }

    words.push(oneLine(event.text));

    return words.filter(Boolean).join(' ');
};

const seconds = (microseconds: number) => (microseconds / 1e6).toFixed(6);

const clockText = (relation: ClockRelation, index: number) =>
    [
        `# clock ${index + 1}: time = adapter * ${(1 + relation.drift).toFixed(9)} + ${seconds(relation.offset)}`,
        relation.accuracy === null
            ? 'accuracy unknown, times can be too late'
            : `accuracy about ${seconds(relation.accuracy)} s`,
    ].join(', ');

// "found" is how many frames are in the file. It should be all of them.
export const headerText = (
    info: RecordingInfo,
    marks: number,
    found = info.frames,
    withPositions = true
) => {
    const missing = [
        `${info.lost} counted`,
        `${info.lostUnknown} times an unknown number`,
        `${info.interrupted} interruptions`,
        `${info.damaged} damaged messages`,
        `${info.background} times in the background`,
    ];
    const end = info.ended ?? info.saved;

    return [
        '# Revvia CAN recording, format 1',
        '# description: https://github.com/Revvia/revvia.github.io/blob/master/docs/capture-format.md',
        `# app: Revvia ${info.app}`,
        `# source: ${info.source}`,
        `# bit rate: ${info.bitRate} kbit/s`,
        info.confirmsFrames
            ? '# listen-only: no, the adapter confirmed the frames of others'
            : `# listen-only: yes, ${LISTEN_ONLY[adapterKind(info)]}`,
        '# ID filter: off',
        `# started: ${new Date(info.started).toISOString()}`,
        `# ended: ${new Date(end).toISOString()}${info.unfinished || info.ended === null ? ', cut off' : ''}`,
        `# frames: ${found}`,
        ...(found === info.frames
            ? []
            : [
                  `# incomplete: ${info.frames} frames were recorded, but only ${found} could be read`,
              ]),
        `# missing: ${missing.join(', ')}`,
        `# marks: ${marks}`,
        ...(info.live ? [`# live data: ${info.live}`] : []),
        ...(info.positions
            ? [
                  `# gps: ${info.positions}${withPositions ? '' : ', positions and elevations were left out'}`,
              ]
            : []),
        ...info.segments.map(clockText),
        '',
    ].join('\n');
};

// Puts the events between the frames, in the order of time. Frames come in
// chunks, in the order in which they were stored.
export class RecordingWriter {
    // Those that begin a clock are not placed by their time, which is when it was
    // noticed, but right before the first frame of that clock.
    private readonly _clocks: { clock: number; text: string; time: number }[];
    private readonly _events: { text: string; time: number }[];
    private _next = 0;

    constructor(
        private readonly _segments: ClockRelation[],
        events: RecordingEvent[],
        withPositions = true
    ) {
        const all = events
            .map((event) => ({
                clock: event.clock ?? null,
                text: eventText(event, withPositions),
                time: event.device
                    ? this._hostTime(event.device.segment, event.device.time)
                    : event.time * 1000,
            }))
            // Those at the same time stay in their order.
            .sort((a, b) => a.time - b.time);
        this._events = all.filter((x) => x.clock === null);
        this._clocks = all.flatMap((x) =>
            x.clock === null ? [] : [{ ...x, clock: x.clock }]
        );
    }

    add(chunk: Uint8Array) {
        const lines: string[] = [];

        for (let i = 0; i < chunk.length / FRAME_BYTES; i += 1) {
            const frame: StoredFrame = readFrame(chunk, i);
            const { segment } = frame;
            const time = this._hostTime(segment, frame.time);
            this._eventsUntil(time, lines);

            while (this._clocks.length && this._clocks[0].clock <= segment) {
                lines.push(
                    `# ${logTime(time)} ${this._clocks.shift()!.text}\n`
                );
            }

            lines.push(`${logTime(time)} can0 ${frameText(frame)}\n`);
        }

        return lines.join('');
    }

    // Everything after the last frame
    end() {
        const lines: string[] = [];

        // Without frames, there is only the time when it was noticed.
        for (const { text, time } of this._clocks.splice(0)) {
            this._eventsUntil(time, lines);
            lines.push(`# ${logTime(time)} ${text}\n`);
        }

        this._eventsUntil(Infinity, lines);

        return lines.join('');
    }

    private _eventsUntil(time: number, lines: string[]) {
        while (
            this._next < this._events.length &&
            this._events[this._next].time <= time
        ) {
            const event = this._events[this._next];
            lines.push(`# ${logTime(event.time)} ${event.text}\n`);
            this._next += 1;
        }
    }

    private _hostTime(segment: number, time: number) {
        const relation = this._segments[segment];

        // Without one, nothing is known about this clock. This never happens,
        // because every frame says something about it.
        return relation ? toHostTime(relation, time) : time;
    }
}
