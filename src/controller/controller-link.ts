import type { CanUploadOptions } from '../firmware/can-upload';
import type { FirmwareImage } from '../firmware/image';
import { FirmwareOrder } from '../firmware/upload';
import { Observable } from 'rxjs';
import { Problem } from './problem';
import { RemoteOrder } from './remote-control';
import { unlessAborted, within } from './async';
import { WriteOrder } from './write-order';

export interface LinkTransport {
    cancelFirmware(order: FirmwareOrder): Promise<void>;
    // Payloads of complete messages, 20 bytes each
    messages: Observable<number[]>;
    send(payload: Uint8Array): Promise<void>;
    // Sends the next part of a firmware file. Nobody is told about its bytes.
    sendFirmware(order: FirmwareOrder): Promise<void>;
    // Sends the next page of settings. "sending" gets it right before that.
    sendPage(
        order: WriteOrder,
        sending: (payload: Uint8Array) => void
    ): Promise<void>;
    // The same for a message of remote control
    sendRemote(
        order: RemoteOrder,
        sending: (payload: Uint8Array) => void
    ): Promise<void>;
    // Moves the adapter to another CAN channel. Only the blue adapter needs a message for
    // that.
    sendAdapterChannel(
        channel: string,
        sending: (payload: Uint8Array) => void
    ): Promise<void>;
    // The same for the messages that restart the blue adapter, or the controller
    sendAdapterRestart(sending: (payload: Uint8Array) => void): Promise<void>;
    sendRestart(sending: (payload: Uint8Array) => void): Promise<void>;
    // As updateOverCan(). Only for an adapter that passes on CAN frames.
    updateFirmware?(
        image: FirmwareImage,
        options: CanUploadOptions
    ): Promise<boolean>;
}

export interface LinkSession {
    pause(ms: number): Promise<void>;
    // Resolves when no message arrived for this long, so late replies are gone.
    // Gives up after 10 times as long.
    quiet(ms: number): Promise<void>;
    // Sends and waits until a message is accepted. Returns false when there
    // wasn't one in time. Rejects when sending fails or doesn't finish in time.
    // Then a part of the message may be sent, so the connection can't be used.
    request(
        payload: Uint8Array,
        timeout: number,
        accept: (payload: number[]) => boolean
    ): Promise<boolean>;
    // Sends the next page of settings, without waiting for an answer. Rejects
    // like request().
    sendPage(order: WriteOrder, timeout: number): Promise<void>;
    // The same for a message of remote control
    sendRemote(order: RemoteOrder, timeout: number): Promise<void>;
    // The same for moving the adapter to another CAN channel
    sendAdapterChannel(channel: string, timeout: number): Promise<void>;
    // The same for the messages that restart the blue adapter, or the controller
    sendAdapterRestart(timeout: number): Promise<void>;
    sendRestart(timeout: number): Promise<void>;
    // The same for the next part of a firmware file, and for ending it early
    sendFirmware(order: FirmwareOrder, timeout: number): Promise<void>;
    cancelFirmware(order: FirmwareOrder, timeout: number): Promise<void>;
    // As updateOverCan(). It has time limits of its own.
    updateFirmware(
        image: FirmwareImage,
        options: CanUploadOptions
    ): Promise<boolean>;
}

// Runs a task while other tabs don't send, or not at the same time when it has to
// be alone. Rejects when the signal ends before it started.
export type LinkGuard = <T>(
    alone: boolean,
    signal: AbortSignal,
    task: () => Promise<T>
) => Promise<T>;

// A Problem is from before anything was sent.
const failed = (error: unknown) =>
    error instanceof Problem
        ? error
        : new Problem('sendFailed', `REV_4044 Sending failed: ${error}`);
const stuck = () =>
    new Problem('sendStuck', 'REV_4043 Sending did not finish in time');

// Replies don't say to which request they belong, so there may only be one at a
// time. Everything that is sent goes through exclusive(). A task that needs more
// than one request, such as writing all settings, is never interrupted by the
// requests of others. When the connection ends, its tasks end with an error and
// never continue on the next connection.
export class ControllerLink {
    private _abort = new AbortController();
    private _queue: Promise<unknown> = Promise.resolve();

    constructor(
        private _transport: LinkTransport,
        private _sending: (payload: Uint8Array) => void,
        private _guard: LinkGuard = (_alone, _signal, task) => task()
    ) {
        this._abort.abort(new Error('REV_4041 Not connected'));
    }

    // Starts a connection. The signal ends with it.
    begin() {
        this.end();
        this._abort = new AbortController();

        return this._abort.signal;
    }

    end() {
        this._abort.abort(new Problem('disconnected', 'REV_4042 Disconnected'));
    }

    // "alone" is for writing settings: other tabs don't send either until then.
    exclusive<T>(
        task: (session: LinkSession) => Promise<T>,
        alone = false
    ): Promise<T> {
        const { signal } = this._abort;
        const run = () => {
            signal.throwIfAborted();

            return unlessAborted(
                signal,
                this._guard(alone, signal, async () => {
                    signal.throwIfAborted();

                    return task(this._session(signal));
                })
            );
        };
        const result = this._queue.then(run);
        this._queue = result.catch(() => {});

        return result;
    }

    private _session(signal: AbortSignal): LinkSession {
        return {
            cancelFirmware: (order, timeout) =>
                this._sendOnce(signal, timeout, () =>
                    this._transport.cancelFirmware(order)
                ),
            pause: (ms) => this._pause(signal, ms),
            quiet: (ms) => this._quiet(signal, ms),
            request: (payload, timeout, accept) =>
                this._request(signal, payload, timeout, accept),
            sendAdapterChannel: (channel, timeout) =>
                this._sendOnce(signal, timeout, () =>
                    this._transport.sendAdapterChannel(channel, this._sending)
                ),
            sendAdapterRestart: (timeout) =>
                this._sendOnce(signal, timeout, () =>
                    this._transport.sendAdapterRestart(this._sending)
                ),
            sendFirmware: (order, timeout) =>
                this._sendOnce(signal, timeout, () =>
                    this._transport.sendFirmware(order)
                ),
            sendPage: (order, timeout) =>
                this._sendOnce(signal, timeout, () =>
                    this._transport.sendPage(order, this._sending)
                ),
            sendRemote: (order, timeout) =>
                this._sendOnce(signal, timeout, () =>
                    this._transport.sendRemote(order, this._sending)
                ),
            sendRestart: (timeout) =>
                this._sendOnce(signal, timeout, () =>
                    this._transport.sendRestart(this._sending)
                ),
            updateFirmware: async (image, options) => {
                if (!this._transport.updateFirmware) {
                    throw new Problem(
                        'firmwareAdapter',
                        'REV_4045 No CAN frames'
                    );
                }

                return unlessAborted(
                    signal,
                    this._transport.updateFirmware(image, options)
                );
            },
        };
    }

    private async _pause(signal: AbortSignal, ms: number) {
        let timer: ReturnType<typeof setTimeout> | undefined;

        try {
            await unlessAborted(
                signal,
                new Promise((resolve) => (timer = setTimeout(resolve, ms)))
            );
        } finally {
            clearTimeout(timer);
        }
    }

    private async _quiet(signal: AbortSignal, ms: number) {
        let done = () => {};
        const finished = new Promise<void>((resolve) => (done = resolve));
        const limit = setTimeout(done, ms * 10);
        let timer = setTimeout(done, ms);
        const subscription = this._transport.messages.subscribe(() => {
            clearTimeout(timer);
            timer = setTimeout(done, ms);
        });

        try {
            await unlessAborted(signal, finished);
        } finally {
            clearTimeout(limit);
            clearTimeout(timer);
            subscription.unsubscribe();
        }
    }

    private async _request(
        signal: AbortSignal,
        payload: Uint8Array,
        timeout: number,
        accept: (payload: number[]) => boolean
    ) {
        signal.throwIfAborted();
        let done = (_accepted: boolean) => {};
        let fail = (_error: Error) => {};
        let sent = false;
        const answered = new Promise<boolean>((resolve, reject) => {
            done = resolve;
            fail = reject;
        });
        const subscription = this._transport.messages.subscribe((message) => {
            if (accept(message)) {
                done(true);
            }
        });
        const timer = setTimeout(
            () => (sent ? done(false) : fail(stuck())),
            timeout
        );

        try {
            this._sending(payload);
            this._transport.send(payload).then(
                () => (sent = true),
                (error) => fail(failed(error))
            );

            return await unlessAborted(signal, answered);
        } finally {
            clearTimeout(timer);
            subscription.unsubscribe();
        }
    }

    private async _sendOnce(
        signal: AbortSignal,
        timeout: number,
        send: () => Promise<void>
    ) {
        signal.throwIfAborted();
        const sending = send().catch((error) => {
            throw failed(error);
        });

        return unlessAborted(signal, within(sending, timeout, stuck));
    }
}
