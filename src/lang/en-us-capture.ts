import { html } from 'fudgel';

// The page for recording the CAN bus, and what else belongs to it
export const enUSCapture = {
    'capture.title': 'Capture',
    'capture.contentsHtml': html`
        <p>
            The capture file has everything from the CAN adapter, the other
            connected adapter, and the GPS if you turn it on here or for a ride.
            It is <b>not</b> automatically uploaded anywhere.
        </p>
    `,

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
    'capture.safety': 'Do not use the phone while riding.',

    // Recording
    'capture.start': 'Start Recording',
    'capture.stop': 'Stop Recording',
    'capture.connecting': 'Connecting to the adapter',
    'capture.connectingHelp':
        'Choose your adapter in the list. If the phone asks whether to pair, allow it.',
    'capture.question':
        'This adapter takes part in the CAN bus. If the speed of the CAN bus is not really {count} kbit/s, parts of the vehicle can stop working until the vehicle is switched off and on.',
    'capture.continue': 'Continue',
    'capture.stopping': 'Storing the last frames. This can take some seconds.',
    // In the bar below every page, so these are short
    'capture.bar.recording': 'Recording CAN',
    'capture.bar.stopping': 'Getting the last frames',
    'capture.bar.disconnected': 'Adapter disconnected',
    'capture.bar.errors': 'Only errors, wrong speed?',
    'capture.bar.quiet': 'Nothing received',
    'capture.bar.wrongSpeed':
        'Nothing received. Stop recording if the vehicle is on',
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
    'capture.live': 'Live data',
    'capture.positions': 'Positions',
    'capture.missingUnknown': '{count}, maybe more',
    'capture.neverReceived':
        'Nothing is received. Is the vehicle on? Are CAN H and CAN L connected, and not swapped? If all that is right, try another speed.',
    'capture.neverReceivedSpeed':
        'Nothing is received. If the vehicle is on, stop recording and unplug the adapter from the computer: the speed is probably wrong, and that disturbs the CAN bus.',
    'capture.nothingNow':
        'Nothing is received now. If the vehicle is on, stop recording, plug the adapter in again, and start another one.',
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

    // Also recorded
    'capture.gps': 'Record GPS positions',
    'capture.connect': 'Connect the controller to record its live data too',

    // Scripts: what to do for each mark
    'capture.script': 'Script',
    'capture.script.none': 'None, only number the marks',
    'capture.script.brakes': 'Brakes',
    'capture.script.switches': 'Lights and switches',
    'capture.script.gears': 'Gears',
    'capture.script.own': 'My own',
    'capture.ownScript': 'Your script, one line for each mark',
    'capture.scriptHelp':
        'Do what the line says, press Mark, and wait 2 seconds.',
    'capture.scriptAgain': 'Start Over',
    'capture.scriptDone': 'The script is done.',
    'capture.back': 'Back',
    'capture.skip': 'Skip',
    'capture.line.frontOn': 'Press the front brake',
    'capture.line.frontOff': 'Release the front brake',
    'capture.line.rearOn': 'Press the rear brake',
    'capture.line.rearOff': 'Release the rear brake',
    'capture.line.lightOn': 'Switch the light on',
    'capture.line.lightOff': 'Switch the light off',
    'capture.line.leftOn': 'Switch the left turn signal on',
    'capture.line.leftOff': 'Switch the left turn signal off',
    'capture.line.rightOn': 'Switch the right turn signal on',
    'capture.line.rightOff': 'Switch the right turn signal off',
    'capture.line.hornOn': 'Press the horn',
    'capture.line.hornOff': 'Release the horn',
    'capture.line.standDown': 'Put the side stand down',
    'capture.line.standUp': 'Put the side stand up',
    'capture.line.gearLow': 'Switch to the low gear',
    'capture.line.gearMid': 'Switch to the mid gear',
    'capture.line.gearHigh': 'Switch to the high gear',
    'capture.line.reverseOn': 'Switch reverse on',
    'capture.line.reverseOff': 'Switch reverse off',

    // The recording that just ended
    'capture.result.stored': 'Recording stored: {duration}, {frames} frames',
    'capture.result.short':
        'The recording ended too early. Stored: {duration}, {frames} frames',
    'capture.result.empty': 'Nothing was received, so this recording is empty.',
    'capture.emptyHelp':
        'Check that the vehicle is on and the wires are connected, or try another speed.',
    'capture.emptyHelpSpeed':
        'Unplug the adapter from the computer, then check the wires and the speed. If something in the vehicle does not work now, switch the vehicle off and on.',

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
    'capture.save': 'Save File',
    'capture.saveWith': 'Save With Positions',
    'capture.saveWithout': 'Save Without Positions',
    'capture.positionsHelp':
        'This recording has GPS positions, which can show where you live.',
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
    'capture.exportedPart': 'You have only saved it without positions.',
    'capture.changedSinceExport':
        'You have not saved it as a file since the last change.',
    'capture.private':
        'A file has all messages of the vehicle, your notes, and maybe settings and firmware.',
};
