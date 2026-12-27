let last = 0;
let offset = 0;

// The time in ms, like Date.now(), but it never goes back. Phones correct their
// clock while recording, and users change it. Time that passes while a phone
// sleeps counts, which performance.now() doesn't promise.
export const steadyNow = () => {
    const now = Date.now() + offset;

    if (now < last) {
        offset += last - now;
    } else {
        last = now;
    }

    return last;
};
