// GitHub shows this page for every address that has no file. The app is a single page,
// so open that and let main.ts go to the right address. Only the documentation has
// files, so an unknown address there leads to its first page.
if (/^\/docs(?:\/|$)/.test(location.pathname)) {
    location.replace('/docs/en/');
} else {
    try {
        sessionStorage.setItem('redirect', location.href);
    } catch (_ignore) {
        // Not available. The app starts with its first page.
    }

    location.replace('/');
}

export {};
