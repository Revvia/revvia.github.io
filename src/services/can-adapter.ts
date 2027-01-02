import type { BehaviorSubject, Observable } from 'rxjs';
import type { CanFrame } from '../recording/frames';
import type { FrameToSend, IdRange } from '../controller/bridge-protocol';

// What the user has to do before the adapter goes on. The language file has
// "notice.bridge.<hint>".
export type BridgeHint = 'busFailed' | 'otherAdapter' | 'pair' | 'vehicle';

// Messages that were on the CAN bus
export interface CanPacket {
    // In the order of the bus. The own ones have "isOwn".
    frames: CanFrame[];
    // How many are missing right before these
    lost: number;
    // In microseconds since 1970
    received: number;
}

export interface Sending {
    // How many of the frames may have reached the bus. Never fails.
    reached: Promise<number>;
    // The adapter has them. Fails when it doesn't.
    written: Promise<void>;
}

// One connection to an adapter that passes on any CAN frames, and knows nothing about what
// they mean. VotolConnection talks to a controller through it.
export interface CanAdapter {
    // Fails when this can't send so many frames with short IDs at once, before anything is
    // sent, and after the bus failed.
    checkSend(count: number): Promise<void>;
    // It disconnected, or it will now.
    close(): void;
    // Everything on the bus, or only what start() asked for. Also before
    // start(). Without waiting, because nothing depends on it.
    hearAll(wantsAll: boolean): void;
    // Null after close(). "busFailed" stays until then, and nothing is sent any more.
    readonly hint: BehaviorSubject<BridgeHint | null>;
    // What start() or hearAll() asked for
    readonly packets: Observable<CanPacket>;
    // Before this disconnects, so that the adapter doesn't go on without it. Never fails.
    leave(): Promise<void>;
    // They go out in this order, without others of this adapter between them, and also when
    // this disconnects meanwhile. Nothing else may be sent before "reached".
    send(frames: readonly FrameToSend[]): Sending;
    // Ends with close()
    readonly signal: AbortSignal;
    // With a bit rate in kbit/s. Resolves when it may send. Before that, it has heard the bus
    // without many errors. Other frames than the wanted ones can arrive, too.
    start(bitRate: number, wanted: readonly IdRange[]): Promise<void>;
}
