import { html } from 'fudgel';

// The page for recording the CAN bus, and what else belongs to it
export const enUSCapture = {
    'capture.title': 'Capture',
    'capture.intro':
        'Records the messages on the CAN bus of the vehicle in a file, to find out what they mean. This needs a second adapter that listens. The controller can be connected with its own cable at the same time, but does not have to be.',
    'capture.notReport':
        'For problems with Revvia, use the problem report on the File tab of the controller page instead.',

    // Choices
    'capture.adapter': 'Adapter',
    'capture.source.bluetooth': 'Bluetooth CAN Adapter',
    'capture.source.usb': 'USB CAN Adapter with candleLight',
    'capture.source.usbSerial': 'USB CAN Adapter as serial port',
    'capture.sourceHelp.bluetooth':
        'The homemade adapter with the Revvia Adapter software, named "BLE Adapter". The first time, hold its large button for 3 seconds until it blinks in cyan. Then start within 60 seconds and allow pairing. The usual Bluetooth adapter for the serial connector does not work here.',
    'capture.sourceHelp.usb':
        'An adapter with candleLight software (gs_usb), on a computer. If yours is not in the list that the browser shows, close the list and choose the one that is a serial port. The blue USB cable for the controller does not work here.',
    'capture.sourceHelp.usbSerial':
        'A CANable 2 that shows up as a serial port, on a computer. The software that it is often sold with does not only listen. It confirms the messages of others. If yours has it, Revvia asks you before it starts. With CANable 2.5 software, it only listens. See "Software for a CANable 2" below. If yours is not in the list that the browser shows, close the list and choose the one with candleLight. The blue USB cable for the controller does not work here.',
    'capture.unsupported.bluetooth':
        'This browser has no Bluetooth. Use Chrome on Android or Chrome or Edge on a computer.',
    'capture.unsupported.usb':
        'This browser can not use USB devices. Use Chrome or Edge on a computer.',
    'capture.unsupported.usbSerial':
        'This browser can not use serial ports. Use Chrome or Edge on a computer.',
    'capture.bitRate': 'Speed of the CAN bus',
    'capture.kbit': '{count} kbit/s',
    'capture.bitRateHelp':
        'Start with 250. For example, owners of the Sondors Metacycle report 250.',
    'capture.safety': 'Before you connect it',
    'capture.safetyHtml': html`
        <ul>
            <li>
                Connect the adapter only while the vehicle is parked. Never plug
                it in or reset it while riding.
            </li>
            <li>
                Turn off the terminating resistor of the adapter (120 ohms,
                often a small switch or jumper). The vehicle has its own.
            </li>
            <li>
                Revvia never sends any messages on the CAN bus with the adapter.
                The adapter only listens, with one exception: a CANable 2 with
                the software that it is often sold with also confirms the
                messages of others. Revvia notices that and asks you first. The
                Bluetooth adapter confirms that it only listens, or Revvia does
                not start. Any other USB adapter that is a serial port has to
                say so too, but Revvia can not check its hardware. One with
                candleLight is always told to only listen, but it can not
                confirm that it does.
            </li>
        </ul>
    `,

    // Recording
    'capture.start': 'Start Recording',
    'capture.stop': 'Stop Recording',
    'capture.connecting': 'Connecting to the adapter',
    'capture.connectingHelp':
        'If the browser shows a list, choose your adapter in it. If the phone asks whether to pair, allow it.',
    'capture.question': 'This adapter does not only listen',
    'capture.questionHtml': html`
        <p>
            The software of this adapter ignores the command to only listen. It
            confirms the messages on the CAN bus, like every other device there.
            It sends no messages of its own, and Revvia sends none with it.
        </p>
        <p>
            At a wrong speed, it disturbs the CAN bus of the vehicle. Then parts
            of the vehicle can report errors, or stop working until the vehicle
            is switched off and on. Its clock is not very exact, so it can also
            disturb messages at the right speed. With a bad adapter, that can
            happen again and again.
        </p>
        <p>
            If the vehicle shows an error, stop the recording, unplug the
            adapter from the computer, and switch the vehicle off and on. Also
            unplug the adapter if this page crashes or is reloaded, or if the
            adapter does not answer any more. It can stay active on the CAN bus
            without Revvia.
        </p>
        <p>
            The adapter is not active on the CAN bus yet. If you are not sure,
            cancel. With other software, it only listens. That is optional, see
            "Software for a CANable 2" on this page.
        </p>
    `,
    'capture.questionParked':
        'The vehicle is parked, and stays parked while recording.',
    'capture.questionSpeed':
        '{count} kbit/s is the right speed for the CAN bus of this vehicle.',
    'capture.questionAgree': 'Record With This Adapter',
    'capture.stopping':
        'Getting the last frames from the adapter and storing them. This can take some seconds.',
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
        'Nothing is received. Is the vehicle on? Are CAN H and CAN L connected, and not swapped? If that is right, try another speed.',
    'capture.neverReceivedSpeed':
        'Nothing is received. This is normal while the vehicle is still off. If it is on and still nothing arrives, stop now and unplug the adapter from the computer. The speed is probably wrong, and then this adapter disturbs the CAN bus. It can not report that. Do not try other speeds with it. Before another recording, check that CAN H and CAN L are connected and not swapped.',
    'capture.nothingNow':
        'Nothing is received at the moment. Is the vehicle still on? If it is, stop, plug the adapter in again while the vehicle is parked, and start another recording.',
    'capture.busErrors':
        'Only errors are received. The speed is probably wrong. Stop, and try another one.',
    'capture.interrupted':
        'The adapter is disconnected. Trying to connect again. Move closer, and check that the adapter has power.',
    'capture.lowSpace':
        'There is little space left on this device. The recording ends when it is full.',
    'capture.warning.lost':
        'Frames are missing in this recording, because the adapter or the connection was too slow.',
    'capture.warning.lostUnknown':
        'Frames are missing in this recording, and nobody knows how many.',
    'capture.warning.damaged':
        'Some messages of the adapter could not be read, so frames can be missing.',
    'capture.warning.interrupted':
        'The connection to the adapter was interrupted for a while, so frames can be missing.',
    'capture.warning.background':
        'This page was in the background for a while, so frames can be missing. Keep it open while recording.',

    // Marks
    'capture.mark': 'Mark',
    'capture.markKey': 'Alt+M',
    'capture.marks': 'Marks',
    'capture.marksHelp':
        'Press Mark in the moment when something happens, such as when you press the brake. You can write down what it was later.',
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
        'These are optional. Each one sets a mark at its start and its end.',
    'capture.step.quiet': 'Quiet minute',
    'capture.stepHelp.quiet':
        'Only the adapter is connected, and not the cable of the controller. The vehicle is on and parked. Do not touch anything for a minute. This shows what is sent without being asked.',
    'capture.step.actions': 'Brake, mode and battery',
    'capture.stepHelp.actions':
        'Do one thing at a time, press its button in that moment, and wait for some seconds in between. Hold the brake lever for a while. For the battery, write the level on the display of the vehicle into the note.',
    'capture.quickMark.brake': 'Brake',
    'capture.quickMark.mode': 'Mode changed',
    'capture.quickMark.battery': 'Battery level',
    'capture.step.settings': 'Read settings',
    'capture.stepHelp.settings':
        'Needs the controller with its own cable. Reads the settings again and ends when that is done.',
    'capture.step.live': 'Live data',
    'capture.stepHelp.live':
        'Needs the controller with its own cable. Asks for live data for a minute, so the known values can be compared with the CAN messages.',
    'capture.step.program': 'Another program',
    'capture.stepHelp.program':
        'For something that a program on a computer does, such as a firmware upload. Start this step right before it begins, and end it when it is done.',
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
        'Unplug the adapter from the computer. Then check that the vehicle is on and the wires are connected. Do not try other speeds with this adapter, because it disturbs the CAN bus at a wrong one. If something in the vehicle does not work now, switch the vehicle off and on.',
    'capture.notesFirst':
        'Write what happened at each mark below, then save the file.',
    'capture.share':
        'Recordings stay on this device. Revvia does not upload them. To help, save the file and send it to the author (see About).',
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
        'The recording from {date}, {time} was cut off, for example because the page was closed. Everything until {end} is stored.',
    'capture.unfinishedUsb':
        'If the USB CAN adapter is still plugged in, unplug it from the computer now. It may have stayed active on the CAN bus without Revvia.',
    'capture.keep': 'Keep It',
    'capture.save': 'Save File',
    'capture.saving': 'Preparing the file: {percent} %',
    'capture.saveFailed': 'The file could not be prepared.',
    'capture.saveIncomplete':
        'The file was saved, but the browser could not read all frames of this recording. The file says how many are missing.',
    'capture.showMarks': 'Marks and Notes',
    'capture.delete': 'Delete',
    'capture.deleteQuestion':
        'Delete this recording from this device? This can not be undone. Files that you saved stay.',
    'capture.deleteDetails': '{date}, {time}, {duration}, {frames} frames',
    'capture.deleteAll': 'Delete All Recordings',
    'capture.deleteAllQuestion':
        'Delete all of these recordings from this device? This can not be undone. Files that you saved stay. A recording that is still being made stays too.',
    'capture.deleteAllDetails':
        'Recordings: {count}. Not saved as a file, or changed since then: {unsaved}.',
    'capture.deletingAll': 'Deleting the recordings',
    'capture.notExported': 'You have not saved it as a file.',
    'capture.changedSinceExport':
        'You have not saved it as a file since the last change.',
    'capture.private':
        'Before you share a file: it has everything that the vehicle sent on the CAN bus, and your notes. With the controller connected, it also has its settings. If a firmware upload was recorded, the file can contain the firmware.',

    // Help
    'capture.how': 'How do I connect the adapters?',
    'capture.howHtml': html`
        <p>
            The adapter for listening goes to CAN H and CAN L of the vehicle. To
            record what Revvia or another program does, the blue USB cable for
            the controller is connected to the same two wires at the same time.
        </p>
        <p>
            For example, the USB port in the storage compartment of a Sondors
            Metacycle has these wires. Both adapters need a splitter there that
            connects all four contacts, and not a USB hub.
        </p>
        <p>
            Keep this page open and in front while recording. You can use the
            other pages of Revvia meanwhile.
        </p>
    `,
    'capture.canable': 'Software for a CANable 2',
    'capture.canableHtml': html`
        <p>
            Many CANable 2 adapters are sold with software that ignores the
            command to only listen. It confirms every message on the CAN bus.
            When the speed is wrong, it also disturbs the bus. This is the
            software whose name in <code>lsusb</code> ends with
            <code>normaldotcom/canable2.git</code>. Revvia notices it, and asks
            you each time before it starts.
        </p>
        <p>
            Any CANable 2 can stay active on the CAN bus when this page crashes
            or is reloaded, or when the adapter does not answer any more. Then
            unplug it from the computer.
        </p>
        <p>
            With other software, the adapter only listens. This is optional, but
            safer for the vehicle. For example, Revvia works with
            <a
                href="https://github.com/Elmue/CANable-2.5-firmware-Slcan-and-Candlelight"
                >CANable 2.5</a
            >, which says itself that it only listens. It is not from the author
            of Revvia. Its manual tells which file fits your adapter and how to
            install it. Take a file that begins with "Slcan2.5" to use the
            adapter as a serial port. Those that begin with "Candlelight2.5" are
            for the other choice.
        </p>
        <p>
            Do this while the adapter is not connected to the vehicle. Turn off
            the terminating resistor again if you changed a switch or jumper.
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
