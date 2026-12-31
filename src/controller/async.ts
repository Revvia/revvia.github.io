export const pause = (ms: number) =>
    new Promise<void>((resolve) => setTimeout(resolve, ms));

// Fails when something takes too long. It can't be stopped, so the caller has
// to clean up when it finishes anyway.
export const within = <T>(
    promise: Promise<T>,
    ms: number,
    problem: () => Error
): Promise<T> =>
    new Promise((resolve, reject) => {
        const timer = setTimeout(() => reject(problem()), ms);
        promise.then(resolve, reject).finally(() => clearTimeout(timer));
    });

// Rejects when this signal ends.
export const unlessAborted = <T>(signal: AbortSignal, promise: Promise<T>) =>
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
