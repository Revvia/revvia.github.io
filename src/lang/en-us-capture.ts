import { html } from 'fudgel';

// The page for recording the CAN bus, and what else belongs to it
export const enUSCapture = {
    'capture.title': 'Capture',
    'capture.intro':
        'Records the CAN bus of the vehicle in a file, to find out what its messages mean. Needs a second adapter that listens.',
    'capture.notReport':
        'For problems with Revvia, use the problem report on the File tab of the controller page.',

    // Choices
    'capture.adapter': 'Adapter',
    'capture.source.bluetooth': 'Bluetooth CAN Adapter',
    'capture.source.usb': 'USB CAN Adapter with candleLight',
    'capture.source.usbSerial': 'USB CAN Adapter as serial port',
    'capture.sourceHelp.bluetooth':
        'The homemade "BLE Adapter". The first time, hold its large button for 3 seconds until it blinks in cyan, start within 60 seconds, and allow pairing.',
    'capture.sourceHelp.usb':
        'With candleLight software (gs_usb), on a computer. Not the blue USB adapter for the controller.',
    'capture.sourceHelp.usbSerial':
        'A CANable 2 on a computer. Not the blue USB adapter for the controller. Many also confirm the messages of others. Revvia asks before it starts one of those, see "Software for a CANable 2" below.',
    'capture.unsupported.bluetooth':
        'This browser has no Bluetooth. Use Chrome on Android, or Chrome or Edge on a computer.',
    'capture.unsupported.usb':
        'This browser can not use USB devices. Use Chrome or Edge on a computer.',
    'capture.unsupported.usbSerial':
        'This browser can not use serial ports. Use Chrome or Edge on a computer.',
    'capture.bitRate': 'Speed of the CAN bus',
    'capture.kbit': '{count} kbit/s',
    'capture.bitRateHelp':
        'Start with 250, which owners of the Sondors Metacycle report.',
    'capture.safety': 'Before you connect it',
    'capture.safetyHtml': html`
        <ul>
            <li>
                Connect it only while the vehicle is parked. Never plug it in or
                reset it while riding.
            </li>
            <li>
                Turn off its terminating resistor (120 ohms, often a small
                switch or jumper).
            </li>
            <li>
                It only listens, except for many CANable 2: those also confirm
                the messages of others, and Revvia asks you first. One with
                candleLight can not prove that it only listens.
            </li>
        </ul>
    `,

    // Recording
    'capture.start': 'Start Recording',
    'capture.stop': 'Stop Recording',
    'capture.connecting': 'Connecting to the adapter',
    'capture.connectingHelp':
        'If the browser shows a list, choose your adapter. If the phone asks whether to pair, allow it.',
    'capture.question': 'This adapter does not only listen',
    'capture.questionHtml': html`
        <p>
            It does not only listen, but confirms the messages of others. It
            sends none of its own.
        </p>
        <p>
            At a wrong speed, it disturbs the CAN bus. Parts of the vehicle can
            then report errors, or stop working until the vehicle is switched
            off and on. A bad adapter can do that at the right speed, too.
        </p>
        <p>
            If the vehicle shows an error: stop, unplug the adapter from the
            computer, and switch the vehicle off and on. Also unplug it if this
            page crashes or is reloaded, or if the adapter does not answer any
            more. It can stay active without Revvia.
        </p>
        <p>
            It is not active yet. If you are not sure, cancel. For software that
            only listens, see "Software for a CANable 2" on this page.
        </p>
    `,
    'capture.questionParked':
        'The vehicle is parked, and stays parked while recording.',
    'capture.questionSpeed':
        '{count} kbit/s is the right speed for the CAN bus of this vehicle.',
    'capture.questionAgree': 'Record With This Adapter',
    'capture.stopping': 'Storing the last frames. This can take some seconds.',
    // In the bar below every page, so these are short
    'capture.bar.recording': 'Recording CAN',
    'capture.bar.stopping': 'Getting the last frames',
    'capture.bar.disconnected': 'Adapter disconnected',
    'capture.bar.errors': 'Only errors, wrong speed?',
    'capture.bar.quiet': 'Nothing received',
    'capture.bar.wrongSpeed': 'Nothing received. Stop if the vehicle is on',
    'capture.bar.space': 'Little space left',
    'capture.bar.lost': 'Frames missing',
    'capture.bar.maybe': 'Frames may be missing',
    'capture.bar.ended': 'The recording ended because of a problem.',
    'capture.bar.notStarted': 'The recording did not start.',
    'capture.bar.cutOff': 'A recording was cut off.',
    'capture.bar.cutOffUsb':
        'A recording was cut off. Unplug the USB CAN adapter',
    'capture.bar.show': 'Show',
    // For screen readers
    'capture.announce.stored': 'Recording stored',
    'capture.announce.empty': 'Nothing was received. The recording is empty.',
    'capture.announce.short': 'The recording ended because of a problem.',
    'capture.time': 'Time',
    'capture.frames': 'Frames',
    'capture.rate': 'Per second',
    'capture.missing': 'Missing',
    'capture.missingUnknown': '{count}, maybe more',
    'capture.neverReceived':
        'Nothing is received. Is the vehicle on? Are CAN H and CAN L connected, and not swapped? If so, try another speed.',
    'capture.neverReceivedSpeed':
        'Nothing is received. This is normal while the vehicle is off. If it is on, stop now and unplug the adapter from the computer: the speed is probably wrong, and it disturbs the CAN bus. Do not try other speeds. First check that CAN H and CAN L are connected and not swapped.',
    'capture.nothingNow':
        'Nothing is received now. If the vehicle is still on, stop, plug the adapter in again while the vehicle is parked, and start another recording.',
    'capture.busErrors':
        'Only errors are received. The speed is probably wrong. Stop, and try another one.',
    'capture.interrupted':
        'The adapter is disconnected. Trying to connect again. Move closer, and check its power.',
    'capture.lowSpace':
        'This device is nearly full. The recording ends when it is full.',
    'capture.warning.lost':
        'Frames are missing, because the adapter or the connection was too slow.',
    'capture.warning.lostUnknown':
        'Frames are missing, and nobody knows how many.',
    'capture.warning.damaged':
        'Some messages of the adapter could not be read, so frames can be missing.',
    'capture.warning.interrupted':
        'The connection to the adapter was interrupted, so frames can be missing.',
    'capture.warning.background':
        'This page was in the background, so frames can be missing. Keep it open while recording.',

    // Marks
    'capture.mark': 'Mark',
    'capture.markKey': 'Alt+M',
    'capture.marks': 'Marks',
    'capture.marksHelp':
        'Press Mark when something happens, such as when you press the brake. You can write down what it was later.',
    'capture.markSet': 'Mark {mark} at {time}',
    'capture.markTitle': 'Mark {mark}',
    'capture.markTime': '{time} ({passed} after the start)',
    'capture.markNote': 'Note for mark {mark}',
    'capture.noMarks': 'There are no marks yet.',
    'capture.notePlaceholder': 'What happened?',
    'capture.undo': 'Undo',
    'capture.undoMark': 'Undo mark {mark}',
    'capture.undone': 'Undone',
    'capture.restore': 'Restore',
    'capture.restoreMark': 'Restore mark {mark}',

    // Guided steps
    'capture.steps': 'Guided steps',
    'capture.stepsHelp':
        'Optional. Each one sets a mark at its start and its end.',
    'capture.step.quiet': 'Quiet minute',
    'capture.stepHelp.quiet':
        'Disconnect the adapter of the controller. Leave the vehicle on and parked, and touch nothing for a minute.',
    'capture.step.actions': 'Brake, mode and battery',
    'capture.stepHelp.actions':
        'One at a time: press its button in that moment, then wait some seconds. For the battery, note the level on the display.',
    'capture.quickMark.brake': 'Brake',
    'capture.quickMark.mode': 'Mode changed',
    'capture.quickMark.battery': 'Battery level',
    'capture.step.settings': 'Read settings',
    'capture.stepHelp.settings':
        'Reads the settings again. Needs the controller with its own adapter.',
    'capture.step.live': 'Live data',
    'capture.stepHelp.live':
        'Asks for live data for a minute, to compare known values with the CAN messages. Needs the controller with its own adapter.',
    'capture.step.program': 'Another program',
    'capture.stepHelp.program':
        'For what another program does, such as a firmware upload. Start right before it begins, and end when it is done.',
    'capture.stepStart': 'Start: {step}',
    'capture.stepEnd': 'End: {step}',
    'capture.stepStartButton': 'Start',
    'capture.stepEndButton': 'End',
    'capture.stepRunning': 'Running',
    'capture.stepLeft': 'Seconds left: {count}',
    'capture.stepConnect': 'Connect the Controller',
    'capture.stepDisconnect': 'Disconnect the Controller',
    'capture.notQuiet':
        'The controller is connected, so this is not quiet. Disconnect it first.',

    // The recording that just ended
    'capture.result.stored': 'Recording stored: {duration}, {frames} frames',
    'capture.result.short':
        'The recording ended too early. Stored: {duration}, {frames} frames',
    'capture.result.empty': 'Nothing was received, so this recording is empty.',
    'capture.emptyHelp':
        'Check that the vehicle is on and the wires are connected, or try another speed.',
    'capture.emptyHelpSpeed':
        'Unplug the adapter from the computer, then check the wires and that the vehicle is on. Do not try other speeds with this adapter: a wrong one disturbs the CAN bus. If something in the vehicle does not work now, switch it off and on.',
    'capture.notesFirst':
        'Write what happened at each mark below, then save the file.',
    'capture.share':
        'Recordings stay on this device. To help, save the file and send it to the author (see About).',
    'capture.another': 'Another recording',

    // Stored recordings
    'capture.recordings': 'Recordings on this device',
    'capture.noRecordings': 'There are no recordings yet.',
    'capture.recordingFrom': '{date}, {time}',
    'capture.recordingDetails': '{duration}, {frames} frames, {size}',
    'capture.megabytes': '{count} MB',
    'capture.space':
        'Recordings use {used}. There is room for about {left} more.',
    'capture.spaceUnknown': 'Recordings use {used}.',
    'capture.inOtherTab': 'Being recorded in another tab',
    'capture.cutOff': 'The end is missing.',
    'capture.unfinished':
        'The recording from {date}, {time} was cut off, for example because the page was closed. It is stored until {end}.',
    'capture.unfinishedUsb':
        'If the USB CAN adapter is still plugged in, unplug it from the computer now. It may have stayed active on the CAN bus without Revvia.',
    'capture.keep': 'Keep It',
    'capture.save': 'Save File',
    'capture.saving': 'Preparing the file: {percent} %',
    'capture.saveFailed': 'The file could not be prepared.',
    'capture.saveIncomplete':
        'The file was saved, but the browser could not read all frames. The file says how many are missing.',
    'capture.showMarks': 'Marks and Notes',
    'capture.delete': 'Delete',
    'capture.deleteQuestion':
        'Delete this recording from this device? This can not be undone. Files that you saved stay.',
    'capture.deleteDetails': '{date}, {time}, {duration}, {frames} frames',
    'capture.deleteAll': 'Delete All Recordings',
    'capture.deleteAllQuestion':
        'Delete all of these recordings from this device? This can not be undone. Saved files stay, and so does a recording that is still being made.',
    'capture.deleteAllDetails':
        'Recordings: {count}. Not saved as a file, or changed since then: {unsaved}.',
    'capture.deletingAll': 'Deleting the recordings',
    'capture.notExported': 'You have not saved it as a file.',
    'capture.changedSinceExport':
        'You have not saved it as a file since the last change.',
    'capture.private':
        'Before you share a file: it has all messages of the vehicle, your notes and, with the controller connected, its settings. A recorded firmware upload can contain the firmware.',

    // Help
    'capture.how': 'How do I connect the adapters?',
    'capture.howHtml': html`
        <p>
            Connect the listening adapter to CAN H and CAN L of the vehicle. To
            record what Revvia or another program does, connect the blue USB
            adapter for the controller to the same two wires.
        </p>
        <p>
            Sondors Metacycle: they are in the USB port in the storage
            compartment. For two adapters, use a splitter that connects all four
            contacts, not a USB hub.
        </p>
        <p>Keep Revvia open and in front while recording.</p>
    `,
    'capture.canable': 'Software for a CANable 2',
    'capture.canableHtml': html`
        <p>
            Many are sold with software that does not only listen. It confirms
            every message, and disturbs the CAN bus at a wrong speed. Its name
            in <code>lsusb</code> ends with
            <code>normaldotcom/canable2.git</code>. Revvia asks before it starts
            one.
        </p>
        <p>
            Any CANable 2 can stay active when this page crashes or is reloaded,
            or when it does not answer any more. Then unplug it from the
            computer.
        </p>
        <p>
            Safer is software that only listens, such as
            <a
                href="https://github.com/Elmue/CANable-2.5-firmware-Slcan-and-Candlelight"
                >CANable 2.5</a
            >, which is not from the author of Revvia. Install it while the
            adapter is not connected to the vehicle, as its manual says:
            "Slcan2.5" for a serial port, or "Candlelight2.5". Then turn off the
            terminating resistor again if you changed a switch or jumper.
        </p>
    `,
    'capture.linux': 'USB CAN adapter on Linux',
    'capture.linuxHtml': html`
        <h3>As serial port</h3>
        <p>
            You need permission to use serial ports. On most systems, the group
            <code>dialout</code> has it. Only once, do this and then log out and
            in again:
        </p>
        <p><code>sudo usermod -aG dialout $USER</code></p>
        <p>
            Nothing else is needed. Do not use <code>slcand</code> at the same
            time. If the adapter can not be opened right after you plugged it
            in, wait a minute and try again. The service ModemManager looks for
            modems and may be using it.
        </p>
        <h3>With candleLight</h3>
        <p>
            Linux has its own driver for these adapters, named gs_usb. While it
            uses the adapter, the browser can not. The browser also needs
            permission to open it.
        </p>
        <ol>
            <li>
                Only once: put this line into the file
                <code>/etc/udev/rules.d/70-candle-usb.rules</code>. If your
                adapter has other numbers (see <code>lsusb</code>), change them.
                <p>
                    <code
                        >SUBSYSTEMS=="usb", ATTRS{idVendor}=="1d50",
                        ATTRS{idProduct}=="606f", MODE="660",
                        TAG+="uaccess"</code
                    >
                </p>
                Then run <code>sudo udevadm control --reload</code>.
            </li>
            <li>Plug the adapter in.</li>
            <li>
                Each time after that, take it from the driver:
                <p><code>sudo modprobe -r gs_usb</code></p>
            </li>
        </ol>
        <p>
            Without Revvia, the driver and <code>candump</code> from can-utils
            can record as well, but without marks:
        </p>
        <p>
            <code
                >sudo modprobe gs_usb<br />sudo ip link set can0 up type can
                bitrate 250000 listen-only on<br />candump -L can0 &gt;
                recording.log</code
            >
        </p>
    `,
};
