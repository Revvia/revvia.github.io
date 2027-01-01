// The page that installs the firmware of the homemade Bluetooth CAN adapter
export const enUSAdapter = {
    'install.title': 'Install Adapter Firmware',
    'install.about': 'About the Bluetooth CAN Adapter',
    'install.board':
        'Only for an M5Stack AtomS3-Lite. Revvia refuses most other boards, but it can not recognize all of them.',
    'install.warning':
        'Only connect USB-C, and nothing else. Never connect the adapter to the vehicle at the same time.',
    'install.replaces':
        'This replaces the program on the adapter. If it has working firmware that Revvia installed, phones and computers stay paired. Otherwise, the adapter forgets them, and the steps after installing say how to pair again.',
    'install.unsupported':
        'This browser can not install firmware. Use Chrome or Edge on a computer.',
    'install.before': 'Before Installing',
    'install.picture':
        'The adapter on its CAN base. The circle marks the small button on the side.',
    'install.step.unplug':
        'Disconnect the adapter from everything, also from the vehicle. Disconnect other boards like it from this computer, because the wrong one could be overwritten.',
    'install.step.plug':
        'Connect the adapter to this computer with an unchanged USB-C cable. Never use the one that you made for the vehicle. Some cables can only charge, and do not work.',
    'install.step.hold':
        'Hold the small button on the side for about 2 seconds, until a green light comes on. Then release it. The light goes out again.',
    'install.step.choose':
        'Press "Install", and choose the adapter in the list. It is usually called "USB JTAG/serial debug unit".',
    'install.start': 'Install',
    'install.again': 'Install Again',
    'install.cancelled':
        'Nothing was chosen. If the list was empty, use another USB-C cable that can carry data, or another USB port. Then hold the button on the side again until the green light comes on.',
    'install.keepConnected':
        'Do not unplug the adapter, and leave this page open.',
    'install.state.loading': 'Loading and checking the firmware file',
    'install.state.connecting': 'Connecting to the adapter',
    'install.state.checking': 'Checking that it is the right board',
    'install.state.writing': 'Installing',
    'install.state.verifying': 'Comparing what was installed',
    'install.state.restarting': 'Restarting the adapter',
    'install.state.done':
        'The firmware is on the adapter, and was read back to check it.',
    'install.done': 'Installed',
    'install.after.press':
        'Press the small button on the side once, briefly. This starts the new firmware. The light can stay dark until then.',
    'install.after.base':
        'Unplug USB-C. If the adapter is not on its CAN base, put it on. Then connect USB-C again.',
    'install.after.light':
        'It works when the light slowly pulses in blue. If it stays dark, install again. A long red light with short gaps means that the CAN hardware did not start. Do not connect it to the vehicle then.',
    'install.after.pair':
        'For Bluetooth, pair each phone or computer, one after the other. If it was paired before, first remove "Revvia CAN Bridge" in its Bluetooth settings. On it, open the "Capture" page and choose "Bluetooth CAN Adapter". Then hold the large button on top of the adapter for 3 seconds until it blinks in cyan, and release it. Within 60 seconds, press "Start Recording" and allow pairing.',
    'install.after.paired':
        'Phones and computers that were paired before are still paired. They can also read and write the settings of a Votol controller now. To pair a new one, hold the large button on top for 3 seconds until it blinks in cyan, release it, and connect within 60 seconds. To forget all of them, hold the large button on top for 10 seconds, until it turns white.',
    'install.after.use':
        'Use it on the "Capture" page to record. For the settings of a Votol controller, press "Bluetooth Adapter" or "USB Adapter" on the "Connection" page. It cannot record and handle settings at the same time.',

    'problem.firmwareDamaged':
        'The firmware file does not fit this version of Revvia, so nothing was installed. If Revvia offers an update, install it. Then try again.',
    'problem.firmwareMissing':
        'The firmware could not be loaded, so nothing was installed. Check the internet connection. If Revvia offers an update, install it. Then try again.',
    'problem.installConnect':
        'The adapter does not answer. This attempt changed nothing on it. Unplug it, connect it again, hold the button on the side until the green light comes on, and try again.',
    'problem.installIncomplete':
        'The installation did not finish, so the adapter does not work now. This can be repaired: unplug it, connect it again, hold the button on the side until the green light comes on, and install again.',
    'problem.installForSettings':
        'The adapter is connected for the settings. Disconnect it on the Connection page before you install.',
    'problem.installInUse':
        'The adapter could not be opened, so nothing was changed on it. Close other programs and tabs that use it. Then unplug it, connect it again, and wait a minute. For Linux, see "How do I get started?".',
    'problem.installOtherBoard':
        'This does not seem to be an M5Stack AtomS3-Lite, or it is locked. Nothing was changed on it. If it is one, unplug it and try again. If not, unplug it and connect it again to start its own program.',
    'problem.installOtherDevice':
        'This is another device, so nothing was changed on it. Choose the adapter in the list.',
    'problem.installRecording':
        'A recording is running. Stop it before you install.',
};
