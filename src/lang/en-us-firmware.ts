import type { LanguageData } from '../i18n/languages';

// Text for updating the firmware.
export const enUSFirmware: LanguageData = {
    'firmware.title': 'Firmware',
    'firmware.open': 'Open Firmware',
    'firmware.dangerTitle': 'This can disable the vehicle',
    'firmware.dangerFile':
        'Only use a file for exactly this controller. A wrong one can make it unusable.',
    'firmware.dangerFail':
        'If the upload fails, the vehicle does not run until another one works.',
    'firmware.dangerReady':
        'Charge the battery, unplug the charger, and park the vehicle.',
    'firmware.needAdapter':
        'Connect with Revvia CAN Bridge, a USB CAN adapter or the blue USB adapter first.',
    'firmware.silent':
        'The controller does not answer. Only continue if an upload failed before.',
    'firmware.waiting': 'Waiting for an answer from the controller.',
    'firmware.choose': 'Choose File',
    'firmware.known': 'Version {version} for "{controller}"',
    'firmware.unknown': 'Unknown firmware. The file is not damaged.',
    'firmware.unknownQuestion':
        'Revvia does not know this file. Are you sure that it is for this controller?',
    'firmware.silentQuestion':
        'Revvia cannot check what is connected. Is it the blue adapter with black tape, and is the file for this controller?',
    'firmware.silentQuestionDirect':
        'Revvia cannot check what is connected. Is the file for this controller?',
    'firmware.start': 'Upload',
    'firmware.phase.reading': 'Reading the settings',
    'firmware.phase.storing': 'Sending the file to the adapter',
    'firmware.phase.installing':
        'The adapter updates the controller. This takes about 15 seconds. Do not unplug or switch off anything.',
    'firmware.phase.sending':
        'Sending the file to the controller. Do not unplug or switch off anything.',
    'firmware.phase.checking':
        'Waiting for the controller, for up to a minute. Do not unplug or switch off anything.',
    'firmware.result.cancelled': 'Cancelled. The controller was not changed.',
    'firmware.result.notStarted': 'Nothing was uploaded to the controller.',
    'firmware.result.same':
        'The controller answers, and its settings are the same.',
    'firmware.result.different':
        'The controller answers, but some settings are different. Those from before are in the file that was just saved.',
    'firmware.result.answers': 'The controller answers again.',
    'firmware.result.silent': 'The controller does not answer.',
    'firmware.result.interrupted':
        'The upload did not finish. The controller may have no working firmware now.',
    'firmware.confirmed': 'The controller confirmed the new firmware.',
    'firmware.signals':
        'Only the adapter knows how the update ended. Two quick beeps and a green light: it worked. Three beeps and a blinking red light: it failed, so upload the file again.',
    'firmware.retry':
        'First leave everything as it is until the adapter beeps three times, or for 2 minutes. It may still be working. Then switch the vehicle off, and on again after 30 seconds. Unplug the adapter, plug it in again, and connect. If the controller does not answer, upload the same file again.',
    'firmware.retryDirect':
        'Connect again if the connection ended. Then upload the same file again. If the controller does not ask for it, leave the adapter connected, switch the vehicle off, and on again after 30 seconds. Then upload the file again. If Revvia can not connect, switch the vehicle off, begin to connect, and switch the vehicle on when Revvia asks for it.',
    'firmware.again': 'Back',

    'problem.firmwareFile':
        'This is not firmware for a controller with CAN bus, or the file is damaged.',
    'problem.firmwareChannel':
        'The controller uses another CAN channel. Move it to channel A first.',
    'problem.firmwareAdapter':
        'This adapter can not upload firmware. Use Revvia CAN Bridge, a USB CAN adapter or the blue USB adapter.',
    'problem.firmwareRefused':
        'The adapter did not take the file. Plug it in again, connect, and try again.',
    'problem.firmwareBusy':
        'The adapter does not answer. It may still be working, so wait 2 minutes. Then plug it in again, connect, and try again.',
    'problem.firmwareNotSent':
        'Nothing was sent to the controller. Disconnect other adapters, connect again, and try again.',
    'problem.firmwareNoStart': 'The controller does not ask for the file.',
    'problem.firmwareStopped': 'The controller did not take the whole file.',
    'problem.firmwareUnsure':
        'The adapter did not confirm the whole file. Upload it again, unless the adapter gave two quick beeps.',
};
