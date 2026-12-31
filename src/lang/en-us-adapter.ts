// The page that installs the firmware of the homemade Bluetooth CAN adapter
export const enUSAdapter = {
    'install.title': 'Install Adapter Firmware',
    'install.intro':
        'This installs "Revvia CAN Bridge" on an M5Stack AtomS3-Lite and makes it a Bluetooth CAN adapter. It is not for the blue adapter, and it does not change the controller. Revvia refuses most other boards, but it can not recognize all of them.',
    'install.warning':
        'Only connect USB-C, and nothing else. Never connect the adapter to the vehicle at the same time.',
    'install.replaces':
        'This replaces the program on the adapter. It also forgets all paired phones. If a phone was paired before, remove "Revvia CAN Bridge" in its Bluetooth settings.',
    'install.unsupported':
        'This browser can not use serial ports. Use Chrome or Edge on a computer.',
    'install.before': 'Before Installing',
    'install.step.unplug':
        'Disconnect the adapter from everything, also from the vehicle.',
    'install.step.plug':
        'Connect the adapter to this computer with a USB-C cable that can carry data. Some cables can only charge.',
    'install.step.hold':
        'Hold the small button on the side for about 2 seconds, until a green light comes on. Then release it. The light goes out again.',
    'install.step.choose':
        'Tap "Install", and choose "USB JTAG/serial debug unit" in the list.',
    'install.start': 'Install',
    'install.again': 'Install Again',
    'install.keepConnected':
        'Do not unplug the adapter, and leave this page open.',
    'install.state.loading': 'Loading and checking the firmware file',
    'install.state.connecting': 'Connecting to the adapter',
    'install.state.checking': 'Checking that it is the right board',
    'install.state.writing': 'Installing: {percent} %',
    'install.state.verifying': 'Comparing what was installed',
    'install.state.restarting': 'Restarting the adapter',
    'install.done': 'Installed',
    'install.doneCheck': 'The adapter has exactly the firmware of this file.',
    'install.after.press':
        'Press the small button on the side once, briefly. This starts the new firmware. The light can stay dark until then.',
    'install.after.base':
        'Unplug USB-C. If the adapter is not on its CAN base, put it on. Then connect USB-C again.',
    'install.after.light':
        'It works when the light slowly pulses in blue. If it stays dark, install again.',

    'problem.firmwareDamaged':
        'The firmware file is not the right one, so nothing was installed. Load this page again.',
    'problem.firmwareMissing':
        'The firmware could not be loaded, so nothing was installed. Check the internet connection.',
    'problem.installConnect':
        'The adapter does not answer. This attempt changed nothing on it. Unplug it, connect it again, hold the button on the side until the green light comes on, and try again.',
    'problem.installIncomplete':
        'The installation did not finish, so the adapter does not work now. This can be repaired: unplug it, connect it again, hold the button on the side until the green light comes on, and install again.',
    'problem.installInUse':
        'The adapter could not be opened, so nothing was changed on it. Close other programs and tabs that use it, unplug it, connect it again, and try again.',
    'problem.installOtherBoard':
        'This is not an M5Stack AtomS3-Lite, or it is locked. Nothing was changed on it.',
    'problem.installOtherDevice':
        'This is another device, so nothing was changed on it. Choose "USB JTAG/serial debug unit".',
    'problem.installRecording':
        'A recording is running. Stop it before you install.',
};
