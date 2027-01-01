import type { CanFrame } from './frames';

// What records CAN frames. Both kinds of adapters look the same to the rest of
// the app. All times are in microseconds, "received" and "sent" on the clock of
// this phone or computer and the others on the one of the adapter.
export interface RecordingSource {
    // Like stop(), but gets what the adapter still has first. That can take some
    // seconds, and what doesn't come is reported as lost.
    finish(): Promise<void>;
    // After the start: it is the Revvia CAN Bridge, whatever it is connected with.
    readonly isBridge?: boolean;
    // Chooses a device if there is none yet, and starts. Must be called right
    // after a tap. Only uses "agree" for an adapter that can't only listen. Resolves to
    // the description of the source for the file, or null when the user cancelled it. Rejects with a Problem.
    start(
        bitRate: number,
        sink: SourceSink,
        agree: AskToAgree
    ): Promise<string | null>;
    // Never rejects. Also stops connecting.
    stop(): Promise<void>;
    supported(): boolean;
}

// Asks the user whether to use an adapter that confirms frames, and whether the bit
// rate is right. Resolves to the bit rate that the user confirmed. It never does when
// the user doesn't want to. Then stop() is called.
export type AskToAgree = (bitRate: number) => Promise<number>;

export interface SourceSink {
    // Errors on the bus since the last time. Usually the bit rate is wrong.
    busErrors(count: number): void;
    // See ClockEstimator.
    clock(device: number, received: number, sent?: number): void;
    // A message could not be read.
    damaged(): void;
    // The recording ends, because this can't continue by itself.
    failed(error: Error): void;
    // In the order in which they were on the bus
    frames(frames: CanFrame[], received: number): void;
    // The frames stopped, until resumed(). What is missing is reported later.
    interrupted(): void;
    // Before the time "before" on the adapter's clock. Null when nobody knows how
    // many.
    lost(count: number | null, before: number | null): void;
    // The adapter's clock and numbers started over, or probably did when that isn't
    // certain. Frames can be missing.
    restarted(isCertain: boolean): void;
    resumed(): void;
}
