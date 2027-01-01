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

export const releaseAdapter = (use: Use) => {
    devices[use] = null;
};
