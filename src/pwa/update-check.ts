// Browsers only look for a new service worker when the app is opened, so
// an app that stays open (a spare phone used as a flashlight or clock)
// would never hear about an update. This asks now and then, and when the
// app comes back into view. A new version found this way shows the usual
// update prompt.

export interface UpdatableRegistration {
    installing: unknown;
    update(): Promise<unknown>;
}

export interface UpdateCheckOptions {
    // How often to check while the app is open.
    intervalMs?: number;
    // Coming back into view only checks if the last check is this old.
    minimumGapMs?: number;
    document?: Pick<
        Document,
        'addEventListener' | 'removeEventListener' | 'visibilityState'
    >;
}

export const UPDATE_CHECK_INTERVAL_MS = 60 * 60 * 1000;
export const UPDATE_CHECK_MINIMUM_GAP_MS = 15 * 60 * 1000;

// Returns a function that stops the checks.
export function scheduleUpdateChecks(
    registration: UpdatableRegistration,
    options: UpdateCheckOptions = {}
) {
    const intervalMs = options.intervalMs ?? UPDATE_CHECK_INTERVAL_MS;
    const minimumGapMs = options.minimumGapMs ?? UPDATE_CHECK_MINIMUM_GAP_MS;
    const doc = options.document ?? document;
    // The browser checked when the app was opened.
    let lastCheck = Date.now();

    const check = () => {
        const offline =
            typeof navigator !== 'undefined' && navigator.onLine === false;

        // Already downloading one, or no way to reach the site.
        if (registration.installing || offline) {
            return;
        }

        lastCheck = Date.now();
        // Fails when the network drops mid-check; the next check retries.
        registration.update().catch(() => {});
    };
    const onVisibilityChange = () => {
        if (
            doc.visibilityState === 'visible' &&
            Date.now() - lastCheck >= minimumGapMs
        ) {
            check();
        }
    };
    const timer = setInterval(check, intervalMs);
    doc.addEventListener('visibilitychange', onVisibilityChange);

    return () => {
        clearInterval(timer);
        doc.removeEventListener('visibilitychange', onVisibilityChange);
    };
}
