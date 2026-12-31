import { Problem } from '../controller/problem';

// This page has one Bluetooth connection to each device. The Revvia CAN Bridge can be
// used for a recording or for the settings, but a recording must only listen. Whoever
// comes second would also disconnect the first one when it gives up. Other tabs have
// their own connection, and only the status of the adapter tells about them.
type Use = 'recording' | 'settings';
const devices = new Map<Use, BluetoothDevice>();

// Until releaseAdapter(). Throws when the device has the other use.
export const claimAdapter = (use: Use, device: BluetoothDevice) => {
    if (use === 'settings' && devices.get('recording') === device) {
        throw new Problem('bridgeRecords', 'REV_6332 This page is recording');
    }

    if (use === 'recording' && devices.get('settings') === device) {
        throw new Problem(
            'bridgeForSettings',
            'REV_6333 Used for the settings'
        );
    }

    devices.set(use, device);
};

export const releaseAdapter = (use: Use) => devices.delete(use);
