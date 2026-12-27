import { Problem } from '../controller/problem';

type Locks = Pick<LockManager, 'query' | 'request'>;

// Held by the tab that writes, from the first check to the last comparison
const WRITE_LOCK = 'revvia-write';
// Shared while a request waits for its answer, and exclusive during a write
const SEND_LOCK = 'revvia-send';

// Tabs share the connection to a Bluetooth adapter, and a message is sent in two
// parts. So a request of another tab could end up inside of a page of settings,
// and that page would be lost. With this, all other tabs wait during a write.
export class TabLockService {
    // For a request that is on its way in another tab
    timeout = 10000;

    constructor(
        // Older browsers don't have it.
        private _locks: Locks | null = globalThis.navigator?.locks ?? null
    ) {}

    // Without locks, nothing here waits for anything.
    get isSupported() {
        return !!this._locks;
    }

    async isOtherWriting() {
        const locks = await this._locks?.query().catch(() => null);

        return !!locks?.held?.some((x) => x.name === WRITE_LOCK);
    }

    // For everything that is sent. "alone" is for writing. "onWait" is called
    // before the task when another tab was alone until then.
    async send<T>(
        alone: boolean,
        signal: AbortSignal,
        task: () => Promise<T>,
        onWait = () => {}
    ): Promise<T> {
        if (!this._locks) {
            return task();
        }

        signal.throwIfAborted();
        let isWaiting = false;

        if (!alone) {
            const done = await this._locks.request(
                SEND_LOCK,
                { ifAvailable: true, mode: 'shared' },
                async (lock) => lock && { result: await task() }
            );

            if (done) {
                return done.result;
            }

            isWaiting = true;
        }

        const wait = new AbortController();
        const stop = () => wait.abort(signal.reason);
        signal.addEventListener('abort', stop);
        const timer = setTimeout(
            () =>
                alone &&
                wait.abort(
                    new Problem('writeTabBusy', 'REV_4724 No exclusive lock')
                ),
            this.timeout
        );

        try {
            return await this._locks.request(
                SEND_LOCK,
                { mode: alone ? 'exclusive' : 'shared', signal: wait.signal },
                // From here on, the time limit does nothing.
                () => {
                    if (isWaiting) {
                        onWait();
                    }

                    return task();
                }
            );
        } finally {
            clearTimeout(timer);
            signal.removeEventListener('abort', stop);
        }
    }

    // Never writes after waiting for another tab, because the user confirmed it
    // for this moment.
    async write(task: () => Promise<void>): Promise<void> {
        if (!this._locks) {
            return task();
        }

        await this._locks.request(
            WRITE_LOCK,
            { ifAvailable: true },
            async (lock) => {
                if (!lock) {
                    throw new Problem('writeOtherTab', 'REV_4723 Another tab');
                }

                await task();
            }
        );
    }
}
