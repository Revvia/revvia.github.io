// The user agent hides the real Android version, which decides what works.
export const describeBrowser = async () => {
    const apis = ['bluetooth', 'serial', 'usb'].filter((x) => x in navigator);
    const data = (navigator as any).userAgentData;
    const { model, platform, platformVersion } =
        (await data
            ?.getHighEntropyValues(['model', 'platformVersion'])
            .catch(() => null)) || {};

    return `Browser offers ${apis.join(', ') || 'no connections'}; ${platform || 'unknown system'} ${platformVersion || ''} ${model || ''}`.trim();
};
