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
