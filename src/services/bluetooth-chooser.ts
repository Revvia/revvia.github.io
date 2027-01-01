import { errorName, Problem } from '../controller/problem';
import { ADAPTER_NAME } from '../recording/adapter-protocol';
import { isUsbBridge } from './usb-bridge';
import { pause } from '../controller/async';

// Lets the user choose a device. Returns null when the list was closed without
// choosing. Must be called right after a tap.
export const chooseBluetoothDevice = async (options: RequestDeviceOptions) => {
    try {
        return await navigator.bluetooth.requestDevice(options);
    } catch (error) {
        if (errorName(error) !== 'NotFoundError') {
            throw error;
        }

        // Chrome has the same name for "User cancelled the requestDevice()
        // chooser" and "Bluetooth adapter not available".
        if (/not available|disabled|denied|permission/i.test(`${error}`)) {
            throw new Problem('bluetoothUnavailable', `REV_1002 ${error}`);
        }

        return null;
    }
};

// The Revvia CAN Bridge can have forgotten this phone, and disconnects it then.
export const unreachable = (
    device: BluetoothDevice | null | undefined,
    details: string
) =>
    new Problem(
        isUsbBridge(device)
            ? 'cableLost'
            : device?.name === ADAPTER_NAME
              ? 'bridgeUnreachable'
              : 'bluetoothUnreachable',
        details
    );

// Chrome on Linux keeps the connection of a paired device when this disconnects. Then it
// says that the values are on, but they still go to what the page had before. Turning them
// off first also ends that. Over USB there is nothing to turn off, and when it fails, they
// may still start.
export const restartNotifications = async (
    characteristic: BluetoothRemoteGATTCharacteristic
) => {
    await characteristic.stopNotifications?.().catch(() => {});
    await characteristic.startNotifications();
};

// Right after the Revvia CAN Bridge was plugged in again, the first attempt can fail.
export const connectTwice = async (
    device: BluetoothDevice,
    ms: number,
    cancelled: () => boolean,
    connect: () => Promise<void>
) => {
    try {
        await connect();
    } catch (error) {
        if (
            cancelled() ||
            errorName(error) !== 'NetworkError' ||
            device.name !== ADAPTER_NAME
        ) {
            throw error;
        }

        device.gatt!.disconnect();
        await pause(ms);

        if (cancelled()) {
            throw error;
        }

        await connect();
    }
};

// Translates the DOMExceptions of Web Bluetooth into messages that tell the user
// what to do next. The GATT errors are otherwise opaque, especially on Android.
export const bluetoothProblem = (
    error: unknown,
    device?: BluetoothDevice | null
) => {
    if (error instanceof Problem) {
        return error;
    }

    if (errorName(error) === 'SecurityError') {
        return new Problem('blocked', `REV_1003 ${error}`);
    }

    return unreachable(device, `REV_1004 ${error}`);
};
