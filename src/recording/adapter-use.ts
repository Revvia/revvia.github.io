import { ADAPTER_NAME } from './adapter-protocol';
import { Problem } from '../controller/problem';

// This page has one Bluetooth connection to each device. The Revvia CAN Bridge can be
// used for a recording or for the settings, but a recording must only listen. Whoever
// comes second would also disconnect the first one when it gives up. Other tabs have
// their own connection, and only the status of the adapter tells about them.
const devices = {
    recording: null as BluetoothDevice | null,
    settings: null as BluetoothDevice | null,
};
type Use = keyof typeof devices;

// Every tab holds a lock of its own while it uses a Revvia CAN Bridge. The browser also
// gives it back when the tab is closed.
const LOCK = 'revvia-can-bridge ';
const ownLock = `${LOCK}${Math.random()}`;
const locks: Partial<Record<Use, () => void>> = {};

const hold = (use: Use) => {
    locks[use]?.();
    const held = new Promise<void>((done) => (locks[use] = done));
    globalThis.navigator?.locks
        ?.request(ownLock, { mode: 'shared' }, () => held)
        .catch(() => {});
};

// Chrome on Linux keeps the Bluetooth connection of a paired device, also when the tab is
// closed. Then the adapter still has what that tab turned on, which looks like a tab that
// uses it. Without an answer of the browser, it is one.
export const isBridgeElsewhere = async () => {
    const { held } = (await globalThis.navigator?.locks?.query()) ?? {};

    return (
        !held ||
        held.some(({ name }) => name?.startsWith(LOCK) && name !== ownLock)
    );
};

// Until releaseAdapter(). Throws when the device has the other use.
export const claimAdapter = (use: Use, device: BluetoothDevice) => {
    if (use === 'settings' && devices.recording === device) {
        throw new Problem('bridgeRecords', 'REV_6332 This page is recording');
    }

    if (use === 'recording' && devices.settings === device) {
        throw new Problem(
            'bridgeForSettings',
            'REV_6333 Used for the settings'
        );
    }

    devices[use] = device;

    if (device.name === ADAPTER_NAME) {
        hold(use);
    }
};

// Installing restarts the adapter, which would interrupt a write. Nobody knows whether the
// one at the USB port is the same, also when this one is connected over Bluetooth.
export const assertBridgeUnused = () => {
    if (devices.settings?.name === ADAPTER_NAME) {
        throw new Problem(
            'installForSettings',
            'REV_7216 Used for the settings'
        );
    }
};

// Not when somebody claimed another one meanwhile
export const releaseAdapter = (use: Use, device: BluetoothDevice | null) => {
    if (devices[use] !== device) {
        return;
    }

    devices[use] = null;
    locks[use]?.();
    delete locks[use];
};
