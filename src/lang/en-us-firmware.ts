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
        'Park the vehicle on its stand, with the battery charged and the charger unplugged.',
    'firmware.needAdapter': 'Connect with the blue USB adapter first.',
    'firmware.silent':
        'The controller does not answer. Only continue if an upload failed before.',
    'firmware.choose': 'Choose File',
    'firmware.known': 'Version {version} for "{controller}"',
    'firmware.unknown': 'Unknown firmware. The file is not damaged.',
    'firmware.unknownQuestion':
        'Revvia does not know this file. Are you sure that it is for this controller?',
    'firmware.start': 'Upload',
    'firmware.phase.reading': 'Reading the settings',
    'firmware.phase.storing': 'Sending the file to the adapter',
    'firmware.phase.installing':
        'The adapter updates the controller. Do not unplug or switch off anything.',
    'firmware.phase.checking':
        'Waiting for the controller. Do not unplug or switch off anything.',
    'firmware.result.cancelled': 'Cancelled. The controller was not changed.',
    'firmware.result.notStarted':
        'Nothing was uploaded. The controller was not changed.',
    'firmware.result.same':
        'The controller answers, and its settings are the same.',
    'firmware.result.different':
        'The controller answers, but some settings are different. Those from before are in the file that was just saved.',
    'firmware.result.answers': 'The controller answers again.',
    'firmware.result.silent': 'The controller does not answer.',
    'firmware.result.interrupted':
        'The connection ended during the upload. The controller may have no working firmware now.',
    'firmware.unproven':
        'The adapter does not tell if the new firmware is installed.',
    'firmware.retry':
        'Switch the vehicle off, and on again after 30 seconds. If it still does not answer, plug the adapter in again, connect, and upload the file again.',
    'firmware.again': 'Back',

    'problem.firmwareFile':
        'This is not firmware for a controller with CAN bus, or the file is damaged.',
    'problem.firmwareAdapter':
        'Firmware can only be uploaded with the blue USB adapter.',
    'problem.firmwareRefused':
        'The adapter did not take the file. Plug it in again, connect, and try again.',
};
