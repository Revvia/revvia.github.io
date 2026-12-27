// Keeps an update from reloading the app while something must not be cut off,
// such as writing settings to a controller.
//
// One tab can activate an update for all of them, so being busy is shared
// between tabs with the Web Locks API: a busy tab holds a shared lock, and an
// update needs the exclusive one. The browser drops the locks of a tab that is
// closed or crashes, so that can't block updates forever.

export const BUSY_LOCK_NAME = 'revvia-busy';

type Locks = Pick<LockManager, 'request'>;

export class BusyService {
    // Also counted here, because it takes a moment to get a lock. This tab is
    // protected as soon as begin() returns.
    private _count = 0;
    private _idleCallbacks: (() => void)[] = [];
    private _locks: Locks | undefined;

    // Without Web Locks (old browsers, not HTTPS), tabs only know about
    // themselves.
    constructor(locks: Locks | undefined = globalThis.navigator?.locks) {
        this._locks = locks;
    }

    // Starts being busy. Call the returned function when done, in a "finally"
    // block. Calling it again does nothing. Can be nested.
    begin(): () => void {
        let release = () => {};
        const released = new Promise<void>((resolve) => (release = resolve));
        let done = false;
        this._count += 1;
        this._locks
            ?.request(BUSY_LOCK_NAME, { mode: 'shared' }, () => released)
            // This tab is still protected by the count.
            .catch(() => {});

        return () => {
            if (done) {
                return;
            }

            done = true;
            release();
            this._count -= 1;

            if (!this._count) {
                this._idleCallbacks.splice(0).forEach((callback) => callback());
            }
        };
    }

    // Runs the action once no tab is busy, right away if possible.
    async whenIdle(action: () => void): Promise<void> {
        let finished = false;
        const attempt = () => {
            // This tab may have become busy while waiting for the lock.
            if (!this._count) {
                finished = true;
                action();
            }
        };

        while (!finished) {
            await this._tabIdle();

            if (!this._locks) {
                attempt();
                continue;
            }

            try {
                await this._locks.request(BUSY_LOCK_NAME, attempt);
            } catch (error) {
                if (finished) {
                    // The action failed, not the lock.
                    throw error;
                }

                // Locks don't work here, so only this tab can be checked.
                this._locks = undefined;
            }
        }
    }

    private _tabIdle() {
        return this._count
            ? new Promise<void>((resolve) => this._idleCallbacks.push(resolve))
            : Promise.resolve();
    }
}
