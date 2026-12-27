import { GetText } from '../i18n/fill-text';

type Time = Date | number;

// Such as "6:50 PM"
export const shortTime = (time: Time) =>
    new Date(time).toLocaleTimeString([], {
        hour: 'numeric',
        minute: '2-digit',
    });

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

export const duration = (ms: number, text: GetText) => {
    const seconds = Math.round(ms / 1000);

    return seconds < 120
        ? text('time.seconds', { count: seconds })
        : text('time.minutes', { count: Math.round(seconds / 60) });
};
