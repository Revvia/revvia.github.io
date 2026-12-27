// GitHub shows this page for every address except "/". The app is a single page,
// so open that and let main.ts go to the right address.
try {
    sessionStorage.setItem('redirect', location.href);
} catch (_ignore) {
    // Not available. The app starts with its first page.
}

location.replace('/');

export {};
