import { BehaviorSubject, Subject } from 'rxjs';
import type { BridgeHint, CanAdapter, CanPacket, Sending } from './can-adapter';
import type { CanFrame, FrameToSend } from '../recording/frames';
import {
    frameCommand,
    SEND_MODE,
    SlcanCommand,
    speedCommand,
} from '../recording/slcan';
import { pause } from '../controller/async';
import { Problem } from '../controller/problem';
import { FEW_FRAMES, MIN_FRAMES } from './can-adapter';
import { steadyNow } from '../controller/clock';
import type { UsbSlcan } from './usb-slcan';

// Longer ones don't need to be exact.
const SHORT_PAUSE = 5;
// An adapter keeps at least so many frames until they are on the bus, and drops the others.
const MEMORY = 20;

// A timer can take a second while the page is hidden, and then a controller forgets the
// message that was begun. So this blocks the page for these few milliseconds. In an upload of
// firmware, that is about 1 ms before each frame, and 7 seconds together.
const shortPause = async (ms: number) => {
    if (ms > SHORT_PAUSE) {
        // A timer can be a little early.
        await pause(ms + 1);

        return;
    }

    // steadyNow() only has whole milliseconds.
    const end = performance.now() + ms;

    while (performance.now() < end) {
        // Only waits
    }
};

// One connection to a USB CAN adapter with slcan. Most of them say nothing about a frame that
// they send, not even that it failed. So this assumes that every one reached the bus, and only
// an answer shows it.
export class SlcanAdapter implements CanAdapter {
    static timing = {
        // For what is on its way at the end. A write with 17 frames needs about 10 ms.
        drain: 50,
        // Between frames, when there are more than an adapter can keep. Each takes half of this
        // on the bus.
        frame: 1,
        // How long an adapter tries the frames that it still has, each of them once. It has
        // about 30, or 64.
        forget: 100,
        // A bus that is on has enough frames sooner than this.
        silence: 2500,
        // Between looks at the bus
        traffic: 100,
        // A bus that says nothing for so long after a frame was sent has nobody who could
        // confirm it.
        unsent: 1000,
        // For turning the vehicle on
        vehicle: 60000,
    };
    readonly hint = new BehaviorSubject<BridgeHint | null>(null);
    readonly packets = new Subject<CanPacket>();
    private _abort = new AbortController();
    private _bitRate = 0;
    // Of the device. What is late must not reach its next connection.
    private _connected: AbortSignal;
    private _heard = 0;
    // One thing at a time. Never fails.
    private _running: Promise<void> = Promise.resolve();
    // When the last frame was sent
    private _sent = 0;
    // When the first frame was sent that may not have reached the bus. Null for none.
    private _unconfirmed: number | null = null;
    private _unsentTimer: ReturnType<typeof setTimeout> | undefined;

    constructor(
        private _device: UsbSlcan,
        private _log: (text: string) => void
    ) {
        this._connected = _device.signal;
        const subscription = _device.messages.subscribe((message) => {
            if (message.kind === 'frame') {
                this._heard += 1;
                this._confirm();
                this._pass(message.frame);
            }
        });
        this.signal.addEventListener('abort', () => subscription.unsubscribe());
    }

    get signal() {
        return this._abort.signal;
    }

    // It takes one frame after the other.
    async checkSend() {}

    close() {
        clearTimeout(this._unsentTimer);
        this._abort.abort(new Problem('disconnected', 'REV_6720 Disconnected'));
        this.hint.next(null);
    }

    // It always passes on everything.
    hearAll() {}

    // Closing takes it off the bus at once, in the middle of a message. And the firmware of the
    // first CANable would keep what nobody confirmed, for the next connection.
    async leave() {
        this.close();
        await this._running;

        if (this._unconfirmed === null) {
            return;
        }

        let isAlive = false;
        const subscription = this._device.messages.subscribe(({ kind }) => {
            isAlive ||= kind === 'frame';
        });
        await pause(SlcanAdapter.timing.drain);
        subscription.unsubscribe();

        if (!isAlive) {
            await this._forget().catch((error) => this._log(`${error}`));
        }
    }

    // The adapter passes on all frames.
    async start(bitRate: number) {
        this._bitRate = bitRate;
        await this._open(SlcanCommand.AUTO_RETRY_ON);
        await this._waitForTraffic();
    }

    send(frames: readonly FrameToSend[], goesOn = () => true): Sending {
        let count = 0;
        const written = this._running.then(async () => {
            this.signal.throwIfAborted();

            // With more than it can keep, this has to be slower than the bus.
            const least =
                frames.length > MEMORY ? SlcanAdapter.timing.frame : 0;

            for (const frame of frames) {
                if (count && !goesOn()) {
                    break;
                }

                await shortPause(Math.max(frame.pause, least));
                count += 1;
                this._reportOwn(frame);
                this._sent = steadyNow();
                this._unconfirmed ??= this._sent;
                await this._command(frameCommand(frame));
            }

            this._watchUnsent();
        });
        this._running = written.catch((error) => this._log(`${error}`));

        return { reached: this._running.then(() => count), written };
    }

    private async _command(...commands: string[]) {
        this._connected.throwIfAborted();
        await this._device.command(...commands);
    }

    // Before it is written, because the answer could be faster otherwise
    private _reportOwn({ data, id }: FrameToSend) {
        this._pass({
            data: Uint8Array.from(data),
            dlc: data.length,
            id,
            isOwn: true,
        });
    }

    // They have no time of the adapter.
    private _pass(frame: Omit<CanFrame, 'time'>) {
        const time = steadyNow() * 1000;
        this.packets.next({
            frames: [{ ...frame, time }],
            // Most of them don't say it.
            lost: 0,
            received: time,
        });
    }

    // Takes part in the bus, which means that it also confirms the frames of others.
    private async _open(retry: string) {
        const speed = speedCommand(this._bitRate);

        if (!speed) {
            throw new Problem(
                'usbBitRate',
                `REV_6721 No command for ${this._bitRate} kbit/s`
            );
        }

        this._connected.throwIfAborted();
        const version = await this._device.reset();
        this._log(`CAN adapter: ${version}`);
        await this._command(
            speed,
            // Another program can have left the opposite of these.
            SEND_MODE,
            retry,
            SlcanCommand.OPEN_NORMAL
        );
    }

    // Until the vehicle is on. Sending at a wrong bit rate would disturb the bus.
    private async _waitForTraffic() {
        const { silence, traffic, vehicle } = SlcanAdapter.timing;
        const begin = steadyNow();

        try {
            while (this._heard < MIN_FRAMES) {
                if (steadyNow() > begin + vehicle) {
                    throw new Problem('bridgeSilent', 'REV_6722 No traffic');
                }

                if (steadyNow() > begin + silence) {
                    if (this._heard >= FEW_FRAMES) {
                        return;
                    }

                    this.hint.next('vehicle');
                }

                await pause(traffic);
                this.signal.throwIfAborted();
            }
        } finally {
            this.hint.next(null);
        }
    }

    // Something was heard, so what was sent a while ago is on the bus.
    private _confirm() {
        if (this._unconfirmed !== null) {
            const until = steadyNow() - SlcanAdapter.timing.drain;
            this._unconfirmed =
                this._sent <= until ? null : Math.max(this._unconfirmed, until);
        }
    }

    // On a bus without anybody, so that no frame reaches it later. Some firmware keeps them
    // while it is closed.
    private async _forget() {
        await this._open(SlcanCommand.AUTO_RETRY_OFF);
        await pause(SlcanAdapter.timing.forget);
        this._connected.throwIfAborted();
        await this._device.reset();
        // Another program may expect it.
        await this._command(SlcanCommand.AUTO_RETRY_ON);
        this._unconfirmed = null;
    }

    // The adapter repeats a frame until somebody confirms it. When nobody is there, it would
    // still send it after minutes, such as when the vehicle is turned on. Opening it again also
    // brings it back to the bus after too many errors.
    private _watchUnsent() {
        if (!this.signal.aborted && this._unconfirmed !== null) {
            this._unsentTimer ??= setTimeout(
                () => this._checkUnsent(),
                this._unconfirmed + SlcanAdapter.timing.unsent - steadyNow()
            );
        }
    }

    private _checkUnsent() {
        this._unsentTimer = undefined;

        if (
            this._unconfirmed === null ||
            steadyNow() < this._unconfirmed + SlcanAdapter.timing.unsent
        ) {
            this._watchUnsent();

            return;
        }

        this._running = this._running
            .then(async () => {
                this.signal.throwIfAborted();
                await this._forget();
                await this._open(SlcanCommand.AUTO_RETRY_ON);
            })
            .catch((error) => {
                this._log(`${error}`);

                // Only unplugging helps when it hangs.
                if (!this.signal.aborted) {
                    this._device.fail();
                }
            });
    }
}
