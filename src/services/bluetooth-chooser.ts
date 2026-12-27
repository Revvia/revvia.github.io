import { errorName, Problem } from '../controller/problem';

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

// Translates the DOMExceptions of Web Bluetooth into messages that tell the user
// what to do next. The GATT errors are otherwise opaque, especially on Android.
export const bluetoothProblem = (error: unknown) => {
    if (error instanceof Problem) {
        return error;
    }

    if (errorName(error) === 'SecurityError') {
        return new Problem('blocked', `REV_1003 ${error}`);
    }

    return new Problem('bluetoothUnreachable', `REV_1004 ${error}`);
};
