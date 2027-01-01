// The pages of the app. The first part of the address says which one it is, and
// the title is an ID in the language file.
const titles = new Map([
    ['about', 'about.title'],
    ['adapter', 'install.title'],
    ['capture', 'capture.title'],
    ['changes', 'changes.title'],
    ['connect', 'connect.title'],
    ['controller', 'controller.title'],
    ['firmware', 'firmware.title'],
    ['remote', 'remote.title'],
    ['ride', 'ride.page'],
    ['saved', 'saved.title'],
    ['settings', 'settings.title'],
    ['throttle', 'throttle.title'],
    ['unlock', 'unlock.title'],
    ['write', 'write.title'],
]);

// Null for an address that leads to another page, such as "/".
export const pageTitleId = (path: string) =>
    titles.get(path.split('/')[1] ?? '') ?? null;
