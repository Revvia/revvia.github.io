import { GetText } from '../i18n/fill-text';

type Time = Date | number;

// Such as "6:50 PM"
export const shortTime = (time: Time) =>
    new Date(time).toLocaleTimeString([], {
        hour: 'numeric',
        minute: '2-digit',
    });

// The same, with the date when it wasn't today: "12/26/2026 6:50 PM"
export const dayTime = (time: Time, now: Time = Date.now()) => {
    const date = new Date(time).toLocaleDateString();

    return date === new Date(now).toLocaleDateString()
        ? shortTime(time)
        : `${date} ${shortTime(time)}`;
};

// Such as "6:50:12 PM"
export const longTime = (time: Time) => new Date(time).toLocaleTimeString();

// For names of files, in the time of the user, such as "2026-12-26T18-50-12"
export const fileTime = (time: Date) => {
    const two = (value: number) => String(value).padStart(2, '0');
    const date = [
        time.getFullYear(),
        two(time.getMonth() + 1),
        two(time.getDate()),
    ];
    const clock = [time.getHours(), time.getMinutes(), time.getSeconds()];

    return `${date.join('-')}T${clock.map(two).join('-')}`;
};

// The same in UTC, such as "2026-12-26T23-50-12Z". It doesn't show the time zone.
export const utcFileTime = (time: number) =>
    `${new Date(time).toISOString().slice(0, 19).replace(/:/g, '-')}Z`;

// Such as "1:05" or "1:02:05", for how long something takes
export const passedTime = (ms: number) => {
    const seconds = Math.max(0, Math.floor(ms / 1000));
    const parts = [
        Math.floor(seconds / 3600),
        Math.floor(seconds / 60) % 60,
        seconds % 60,
    ];
    const shown = parts[0] ? parts : parts.slice(1);

    return shown.map((x, i) => (i ? String(x).padStart(2, '0') : x)).join(':');
};

export const duration = (ms: number, text: GetText) => {
    const seconds = Math.round(ms / 1000);

    return seconds < 120
        ? text('time.seconds', { count: seconds })
        : text('time.minutes', { count: Math.round(seconds / 60) });
};
