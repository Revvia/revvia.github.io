import { html } from 'fudgel';

// The page for recording the CAN bus, and what else belongs to it
export const enUSCapture = {
    'capture.title': 'Capture',

    // Choices
    'capture.adapter': 'Adapter',
    'capture.source.bluetooth': 'Bluetooth CAN Adapter',
    'capture.source.usb': 'USB CAN Adapter with candleLight',
    'capture.source.usbSerial': 'USB CAN Adapter as serial port',
    'capture.unsupported.bluetooth': 'This browser has no Bluetooth.',
    'capture.unsupported.usb': 'This browser can not use USB devices.',
    'capture.unsupported.usbSerial': 'This browser can not use serial ports.',
    'capture.bitRate': 'Speed of the CAN bus',
    'capture.kbit': '{count} kbit/s',
    'capture.bitRateHelp': 'Start with 250.',
    'capture.safetyHtml': html`
        <p>
            ⚠ Never plug the adapter in or reset it while riding. Turn off its
            terminating resistor (120 ohms).
        </p>
    `,

    // Recording
    'capture.start': 'Start Recording',
    'capture.stop': 'Stop Recording',
    'capture.connecting': 'Connecting to the adapter',
    'capture.connectingHelp':
        'Choose your adapter in the list. If the phone asks whether to pair, allow it.',
    'capture.question': 'This adapter can disturb the vehicle',
    'capture.questionHtml': html`
        <p>
            It confirms the messages of others. At a wrong speed, it disturbs
            the CAN bus: parts of the vehicle can report errors, or stop working
            until the vehicle is switched off and on. A bad adapter can do that
            at the right speed, too.
        </p>
        <p>
            If the vehicle shows an error, stop the recording, unplug the
            adapter from the computer, and switch the vehicle off and on. Also
            unplug it if this page crashes or is reloaded, or the adapter does
            not answer any more. It can stay active without Revvia.
        </p>
        <p>It is not active yet. If you are not sure, cancel.</p>
    `,
    'capture.questionParked':
        'The vehicle is parked, and stays parked while recording.',
    'capture.questionSpeed':
        'I looked it up: the CAN bus of this vehicle has a speed of {count} kbit/s.',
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
        'Nothing is received. Is the vehicle on? Are CAN H and CAN L connected, and not swapped? If all that is right, try another speed.',
    'capture.neverReceivedSpeed':
        'Nothing is received. That is normal while the vehicle is off. If it is on, stop now and unplug the adapter from the computer: the speed is probably wrong, and it disturbs the CAN bus. Do not try other speeds. First check CAN H and CAN L.',
    'capture.nothingNow':
        'Nothing is received now. If the vehicle is on, stop, plug the adapter in again while parked, and start another recording.',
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
        'This page was in the background, so frames can be missing.',

    // Marks
    'capture.mark': 'Mark',
    'capture.markKey': 'Alt+M',
    'capture.marks': 'Marks',
    'capture.marksHelp':
        'Press Mark when something happens, such as when you press the brake.',
    'capture.markSet': 'Mark {mark} at {time}',
    'capture.markTitle': 'Mark {mark}',
    'capture.markTime': '{time} ({passed} after the start)',
    'capture.markNote': 'Note for mark {mark}',
    'capture.notePlaceholder': 'What happened?',
    'capture.undo': 'Undo',
    'capture.undoMark': 'Undo mark {mark}',
    'capture.undone': 'Undone',
    'capture.restore': 'Restore',
    'capture.restoreMark': 'Restore mark {mark}',

    // Guided steps
    'capture.steps': 'Guided steps',
    'capture.step.quiet': 'Quiet minute',
    'capture.stepHelp.quiet':
        'Disconnect Revvia from the controller. Leave the vehicle on and parked, and touch nothing for a minute.',
    'capture.step.actions': 'Brake, mode and battery',
    'capture.stepHelp.actions':
        'One at a time: press its button in that moment, then wait some seconds. Hold the brake for a while. Write the battery level into the note.',
    'capture.quickMark.brake': 'Brake',
    'capture.quickMark.mode': 'Mode changed',
    'capture.quickMark.battery': 'Battery level',
    'capture.step.settings': 'Read settings',
    'capture.stepHelp.settings':
        'Reads the settings again. Needs the controller with its own adapter.',
    'capture.step.live': 'Live data',
    'capture.stepHelp.live':
        'Reads live data for a minute, to compare known values. Needs the controller with its own adapter.',
    'capture.step.program': 'Another program',
    'capture.stepHelp.program':
        'Such as a firmware upload. Start right before it, and end when it is done.',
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
        'To help, save the file and send it to the author (see About).',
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
        'The recording from {date}, {time} was cut off. It is stored until {end}.',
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
        'Before you share a file: it has all messages of the vehicle, your notes, maybe settings, and with a recorded upload, the firmware.',

    // Help
};
