import type { ClockRelation } from './clock-relation';
import type { Fix } from '../ride/ride';
import type { Sample } from '../controller/history';

// What is kept about a recording. The frames and events are separate, because
// there can be millions of them. See RecordingStore.

// "usb" is candleLight, and "usbSerial" looks like a serial port.
export type SourceKind = 'bluetooth' | 'usb' | 'usbSerial';

type Adapter = Pick<RecordingInfo, 'isBridge' | 'sourceKind'>;

// What to expect of it. The Revvia CAN Bridge counts every loss, and stops by itself. It
// does that over USB too.
export const adapterKind = ({ isBridge, sourceKind }: Adapter): SourceKind =>
    isBridge ? 'bluetooth' : sourceKind;

// These can stay active on the CAN bus when the page ends without stopping them.
export const isUsb = (info: Adapter) => adapterKind(info) !== 'bluetooth';

export interface RecordingInfo {
    // Version of this app
    app: string;
    // How often the page was hidden
    background: number;
    bitRate: number;
    // The adapter was not only listening. It confirmed the frames of others, and the
    // user agreed to that.
    confirmsFrames?: boolean;
    // Messages of the adapter that could not be read
    damaged: number;
    // When it ended, in ms since 1970. Null while recording, and when the page
    // was closed or crashed.
    ended: number | null;
    // It was saved as a file. False when a mark or note was changed after that.
    exported?: boolean;
    // It was saved as a file without its positions, and not with them.
    exportedPart?: boolean;
    frames: number;
    // Set by RecordingStore
    id: number;
    interrupted: number;
    // The Revvia CAN Bridge, over USB
    isBridge?: boolean;
    // How many events have live data. Missing in recordings of older versions.
    live?: number;
    // Known to be missing
    lost: number;
    // How often frames were lost without a number of how many
    lostUnknown: number;
    // How many events have a position. Missing in recordings of older versions.
    positions?: number;
    // The last time that something was stored
    saved: number;
    // One for each clock. It changes when the adapter starts again, and when the
    // clock of the phone or computer is set.
    segments: ClockRelation[];
    // In English, for the file. No names or serial numbers.
    source: string;
    sourceKind: SourceKind;
    started: number;
    // Its end is missing: the page was closed, or nothing more could be stored.
    unfinished?: boolean;
}

export type EventKind =
    | 'background'
    | 'clock'
    | 'controller'
    | 'damaged'
    | 'errors'
    | 'foreground'
    | 'gps'
    | 'interrupted'
    | 'live'
    | 'lost'
    | 'mark'
    | 'received'
    | 'resumed'
    | 'sent'
    | 'source';

export interface RecordingEvent {
    // For clocks: the index of the one that begins. Its frames come after this.
    clock?: number;
    // For losses, which are between frames: the time on the adapter's clock
    device?: { segment: number; time: number };
    // Only for "gps"
    fix?: Fix;
    kind: EventKind;
    // Only for marks. The number stays when others are undone.
    mark?: number;
    // Unique in its recording
    n: number;
    // Only for "live"
    sample?: Sample;
    text: string;
    // In ms since 1970, on this phone or computer
    time: number;
    undone?: boolean;
}

export interface Mark extends RecordingEvent {
    kind: 'mark';
    mark: number;
}

export const isMark = (event: RecordingEvent): event is Mark =>
    event.kind === 'mark';

// The language file has "capture.warning.<id>" for each.
export type WarningId =
    'lost' | 'lostUnknown' | 'damaged' | 'interrupted' | 'background';

const WARNINGS: WarningId[] = [
    'lost',
    'lostUnknown',
    'damaged',
    'interrupted',
    'background',
];

// Everything that can be the reason for missing frames. These stay, because a
// gap doesn't go away.
export const recordingWarnings = (info: RecordingInfo) =>
    WARNINGS.filter((id) => info[id] > 0);

// How much space it needs, roughly. Live data also has what was sent and received
// for it.
export const recordingBytes = ({
    frames,
    live = 0,
    positions = 0,
}: RecordingInfo) => frames * 24 + live * 600 + positions * 200;
