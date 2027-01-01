import type { LanguageData } from '../i18n/languages';

// Text for ending the factory mode of a controller.
export const enUSUnlock: LanguageData = {
    'unlock.title': 'Unlock the Controller',
    'unlock.intro':
        'This controller is in the factory mode, with brand number 15. Many call this a locked busbar limit. It stores none of the settings that you write, so after a restart the old ones are back.',
    'unlock.what':
        'Unlocking ends that. The brand becomes "Common", and the other settings are written back as they were read. Revvia writes a few times, and restarts the controller after each time. This takes about a minute.',
    'unlock.tested':
        'This worked on one controller with firmware 94. Nobody has tried it on others.',
    'unlock.limitRisk':
        'The controller also gets a new highest value that can be set for "Sport mode current limit" and "Charging current limit". Too much current can damage the battery, the wires and the controller, or start a fire.',
    'unlock.others':
        'For "Overvoltage limit", "Phase current limit" and "Sport mode flux weakening", the highest value that can be set becomes the present one.',
    'unlock.limit': 'New highest current (A)',
    'unlock.range': '{min} to {max} A',
    'unlock.start': 'Unlock',
    'unlock.question': 'Unlock this controller, and allow up to {limit} A?',
    'unlock.keep':
        'Do not turn off the vehicle, touch the throttle, or close this page.',
    'unlock.step.limits': 'Step 1 of 3: new limits',
    'unlock.step.brand': 'Step 2 of 3: new brand',
    'unlock.step.brandAgain': 'Step 2 of 3: new brand, once more',
    'unlock.step.undervoltage': 'Step 3 of 3: ending the factory mode',
    'unlock.step.restore': 'Putting the undervoltage limit back',
    'unlock.result.unlocked':
        'The controller is unlocked and stores settings again. The limits for the current are still as before. You can change them now.',
    'unlock.result.locked':
        'The controller is still locked. Its settings are the same as before.',
    'unlock.result.notRestarted':
        'Nothing shows that the controller restarted, so Revvia stopped. Turn the vehicle off and on, and connect again. Then compare on the page for writing.',
    'unlock.result.different':
        'The controller does not have the settings that it should have. Do not use the vehicle until they are right. The page for writing shows what is different.',
    'unlock.result.failed':
        'Unlocking stopped early. Turn the vehicle off and on, connect again, and compare on the page for writing. Then you can try again.',
    'unlock.result.notStarted': 'Nothing was sent to the controller.',
    'unlock.result.unstored':
        'The controller is still locked. After the restart, it has other settings than before. Maybe it never stored the ones from before. Do not use the vehicle until the settings are right. Then you can try again.',
    'unlock.undervoltageRisk':
        'Do not use the vehicle before you compared. The undervoltage limit may be 2.1 V, which hardly protects the battery.',
    'unlock.showWrite': 'Open the Page for Writing',
    'unlock.cannot.notLocked':
        'This controller is not locked. Its brand number is not 15.',
    'unlock.cannot.adapter':
        'This adapter can not unlock a controller. Use the blue USB adapter, or one for the serial connector.',
    'unlock.cannot.fault':
        'The controller reports a fault with itself or its memory, or that the motor turned when it should not. Revvia does not unlock it with that fault.',
    'unlock.cannot.edits': 'Undo your changes first.',
    'unlock.cannot.learning':
        'A port is set to self-learning, so the motor may turn by itself at a restart. Revvia does not unlock a controller like that.',
    'unlock.cannot.restart':
        'The controller may show settings that it did not store. Turn the vehicle off and on, and connect again. If something was written with Revvia, compare it on the page for writing first. If this message stays, the controller may have a fault. Revvia can not unlock it with that fault.',
    'unlock.cannot.which':
        'First say on the page for writing if this is the controller that was written to before.',
    'unlock.cannot.unusual':
        'Unlocking could change a setting: a current or voltage is very high, or the undervoltage limit is 2.1 V.',

    'problem.unlockLimit': 'Type a whole number from {min} to {max}.',
    'problem.unlockRefused':
        'The controller is not as it was before, so Revvia stopped.',
    'problem.unlockFault':
        'The controller reports a fault with itself or its memory, or that the motor turned when it should not. So Revvia stopped.',
};
