import { settingsTabs } from './layout';

// The tabs of the controller page, in order. The language file has "tab.<id>".
export const tabIds = [
    'dashboard',
    ...settingsTabs.map((x) => x.id),
    'ports',
    'file',
    'dangerous',
];

// The tab to go to with a key, or null when it isn't for tabs.
// From right to left, the next one is on the left.
export const tabForKey = (
    ids: string[],
    current: string,
    key: string,
    isRtl = false
) => {
    const { length } = ids;
    const index = ids.indexOf(current);
    const before = (index + length - 1) % length;
    const after = (index + 1) % length;
    const next = {
        ArrowLeft: isRtl ? after : before,
        ArrowRight: isRtl ? before : after,
        End: length - 1,
        Home: 0,
    }[key];

    return next === undefined ? null : ids[next];
};

const MIN_PINNED_HEIGHT = 500;

// Messages and tabs stay in view while scrolling, unless that would leave too
// little room for what is below them. Sizes are in pixels.
export const canPin = (pinnedHeight: number, windowHeight: number) =>
    windowHeight >= MIN_PINNED_HEIGHT && pinnedHeight <= windowHeight / 3;
