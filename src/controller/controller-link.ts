import { Observable } from 'rxjs';
import { Problem } from './problem';

export interface LinkTransport {
    // Payloads of complete messages, 20 bytes each
    messages: Observable<number[]>;
    send(payload: Uint8Array): Promise<void>;
}

export interface LinkSession {
    // Aborted when this connection ends
    signal: AbortSignal;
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
}

// Rejects when the connection of this signal ends.
const unlessAborted = <T>(signal: AbortSignal, promise: Promise<T>) =>
    new Promise<T>((resolve, reject) => {
        const abort = () => reject(signal.reason);

        if (signal.aborted) {
            abort();
        }

        signal.addEventListener('abort', abort);
        promise
            .then(resolve, reject)
            .finally(() => signal.removeEventListener('abort', abort));
    });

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
        private _sending: (payload: Uint8Array) => void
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
        this._abort.abort(new Error('REV_4042 Disconnected'));
    }

    exclusive<T>(task: (session: LinkSession) => Promise<T>): Promise<T> {
        const { signal } = this._abort;
        const run = () => {
            signal.throwIfAborted();

            return unlessAborted(signal, task(this._session(signal)));
        };
        const result = this._queue.then(run);
        this._queue = result.catch(() => {});

        return result;
    }

    private _session(signal: AbortSignal): LinkSession {
        return {
            quiet: (ms) => this._quiet(signal, ms),
            request: (payload, timeout, accept) =>
                this._request(signal, payload, timeout, accept),
            signal,
        };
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
            () =>
                sent
                    ? done(false)
                    : fail(
                          new Problem(
                              'sendStuck',
                              'REV_4043 Sending did not finish in time'
                          )
                      ),
            timeout
        );

        try {
            this._sending(payload);
            this._transport.send(payload).then(
                () => (sent = true),
                (error) =>
                    fail(
                        new Problem(
                            'sendFailed',
                            `REV_4044 Sending failed: ${error}`
                        )
                    )
            );

            return await unlessAborted(signal, answered);
        } finally {
            clearTimeout(timer);
            subscription.unsubscribe();
        }
    }
}
