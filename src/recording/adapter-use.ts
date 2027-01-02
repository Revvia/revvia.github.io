import { ADAPTER_NAME } from './adapter-protocol';
import { Problem } from '../controller/problem';

// This page has one Bluetooth connection to each device. The Revvia CAN Bridge can be
// used for a recording or for the settings, but a recording must only listen. Whoever
// comes second would also disconnect the first one when it gives up. Other tabs have
// their own connection. The status of the adapter tells about them, see isBridgeElsewhere().
const devices = {
    recording: null as BluetoothDevice | null,
    settings: null as BluetoothDevice | null,
};
type Use = keyof typeof devices;

// Each use of a Revvia CAN Bridge holds a lock of its own. The browser also gives it back
// when the tab is closed.
const LOCK = 'revvia-can-bridge ';
const TAB = Math.random();
const lockOf = (use: Use) => `${LOCK}${use} ${TAB}`;
const locks: Partial<Record<Use, () => void>> = {};
// In localStorage while something is turned on in the adapter. It is one for all adapters,
// and can be old after one was unplugged.
const CHANGED = 'revvia-can-bridge-changed';
// Until the settings have left the adapter. Never fails.
let leaving: Promise<void> = Promise.resolve();

const hold = (use: Use) => {
    locks[use]?.();
    const held = new Promise<void>((done) => (locks[use] = done));
    globalThis.navigator?.locks
        ?.request(lockOf(use), () => held)
        .catch(() => {});
};

// Before this turns something on in the adapter, and after turning it off
export const markChanged = (isChanged: boolean) => {
    try {
        if (isChanged) {
            localStorage.setItem(CHANGED, '1');
        } else {
            localStorage.removeItem(CHANGED);
        }
    } catch (_ignore) {
        // Then what a closed tab leaves counts as somebody else's.
    }
};

// Chrome on Linux keeps the Bluetooth connection of a paired device, also when the tab is
// closed. Then the adapter still has what that tab turned on, as if somebody used it. Only
// that may be changed. It can also be from another browser, program or website, which has no
// lock here.
export const isBridgeElsewhere = async (use: Use) => {
    try {
        if (localStorage.getItem(CHANGED) === null) {
            return true;
        }

        const { held } = (await globalThis.navigator?.locks?.query()) ?? {};

        return (
            !held ||
            held.some(
                ({ name }) => name?.startsWith(LOCK) && name !== lockOf(use)
            )
        );
    } catch (_ignore) {
        return true;
    }
};

export const leaveAdapter = (left: Promise<void>) => (leaving = left);
export const adapterLeft = () => leaving;

// A USB adapter that records can have its port open elsewhere, in SerialSource.
export const isRecording = (device: unknown) =>
    !!device && devices.recording === device;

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

    // Some browsers don't tell the name.
    if (!device.name || device.name === ADAPTER_NAME) {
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
