import type { LanguageData } from '../i18n/languages';

// Text for remote control and for the throttle voltages.
export const enUSRemote: LanguageData = {
    'remote.title': 'Remote Control',
    'remote.open': 'Open Remote Control',
    'remote.dangerTitle': 'The wheel will turn',
    'remote.untested':
        'This is new. It was only tried on one Sondors Metacycle, with the wheel in the air.',
    'remote.dangerWheel':
        'The driven wheel must hang free in the air, on a stand that can not tip over. Keep hands, clothes and cables away from it.',
    'remote.dangerSwitch':
        'Keep the switch of the vehicle within reach. It is the only stop that always works.',
    'remote.dangerIgnored':
        'Park, throttle, brake lever and side stand do nothing while the app is in control.',
    'remote.confirm':
        'The wheel hangs free, nobody is near it, and I can reach the switch.',
    'remote.level': 'Highest throttle',
    // On the screen with the buttons
    'remote.levelNow': 'Highest throttle (reverse: {reverse}% at most)',
    'remote.levelHelp':
        'Start low. The throttle rises to this within 5 seconds, in reverse to {reverse}% at most. You can change it later, between two presses.',
    'remote.percent': '{percent}%',
    'remote.offline': 'Connect to the controller first.',
    'remote.start': 'Take Control',
    'remote.stop': 'STOP',
    'remote.forward': 'Hold for Forward',
    'remote.reverse': 'Hold for Reverse',
    'remote.stillTurning':
        'The wheel still turns. Wait until it stands, and press again.',
    'remote.throttle': 'Throttle',
    'remote.phase.reading': 'Reading the settings',
    'remote.phase.watching': 'Checking that the wheel stands',
    'remote.phase.taking': 'Taking control',
    'remote.phase.ready':
        'Ready. Hold a button to turn the wheel, for up to {seconds} s.',
    'remote.phase.running':
        'Running, for up to {seconds} s. Let go to release the throttle.',
    'remote.phase.stopping': 'Giving the control back',
    'remote.phase.coasting': 'Waiting until the wheel stands',
    'remote.mayTurn':
        'The wheel may still turn. Switch the vehicle off, and do not touch the wheel before it stands.',
    'remote.oldFault':
        'The controller now shows the fault "Throttle error" ("Hall Fault" in the original software). That is normal after remote control. It goes away when you drive or restart the vehicle.',
    'remote.gear':
        'The controller is in gear Mid now. Choose your gear again before you drive.',
    'remote.again': 'Start Again',

    // Why it stopped, or never began
    'remote.ended': 'You stopped it. The vehicle has its control back.',
    'remote.reason.answer': 'Stopped: the controller did not answer.',
    'remote.reason.battery':
        'The battery voltage of {voltage} V is outside of the limits of the controller.',
    'remote.reason.calibration':
        'The voltage or current calibration in the controller is unusual, so remote control is not safe.',
    'remote.reason.current':
        'Stopped: {current} A is too much for a wheel in the air. Check that nothing blocks it.',
    'remote.reason.fault': 'The controller reports: {faults}',
    'remote.reason.hidden': 'Stopped: the app was not on the screen any more.',
    'remote.reason.idle': 'Stopped: no button was used for a minute.',
    'remote.reason.left': 'Stopped: you left the page.',
    'remote.reason.lost':
        'The connection failed, or another tab uses it. The controller stops by itself half a second after the last message.',
    'remote.reason.moving':
        'The motor turns with {rpm} RPM. Wait until the wheel stands.',
    'remote.reason.brake': 'The brake is on. Release it, and start again.',
    'remote.reason.notTaken':
        'The controller stayed in park and did not accept remote control.',
    'remote.reason.otherButton': 'Stopped: both directions were pressed.',
    'remote.reason.paused':
        'Stopped: the browser paused the app for {ms} ms. Close other apps and try again.',
    'remote.reason.speed':
        'Stopped: {rpm} RPM is more than expected for this throttle.',
    'remote.reason.throttle':
        'The throttle voltages in the controller do not fit together. Check them first.',
    'remote.reason.unread':
        'The settings were read twice, and were not the same. Try again.',

    // Finding the throttle voltages
    'throttle.title': 'Throttle Calibration',
    'throttle.open': 'Compare with the Real Throttle',
    'throttle.intro':
        'Measure your throttle with a multimeter, and Revvia suggests settings that fit it.',
    'throttle.measure': 'Measure',
    'throttle.untested':
        'This is new, and nobody has tried it on a real vehicle yet. Keep the wheel off the ground.',
    'throttle.safety':
        'Secure the vehicle so that it can not tip over. Without park, the wheel turns at full speed when you open the throttle. Keep people, clothes and cables away from it.',
    'throttle.wires':
        'Only touch the thin wires of the throttle, and never connect two of them with a probe. The thick wires have the dangerous voltage of the battery.',
    'throttle.stepStand':
        'Lift the driven wheel, switch the vehicle on, and leave it in park if it has that.',
    'throttle.stepProbe':
        'Multimeter: DC volts, red lead in the socket for V, not A. Black probe on the ground wire of the throttle, from the back of the plug.',
    'throttle.stepSupply':
        'Red probe on the supply wire: enter the voltage, often near 5 V.',
    'throttle.stepClosed':
        'Red probe on the signal wire, throttle released. Enter three readings: after closing it slowly, after letting it snap shut, and while moving its cable.',
    'throttle.stepOpen':
        'Open the throttle slowly until the end, only for a moment. Enter three readings.',
    'throttle.closed': 'Closed',
    'throttle.opened': 'Fully open',
    'throttle.reading': 'Reading {number}, in V',
    'throttle.supply': 'Supply wire, in V',
    'throttle.needed':
        'Enter the supply, at least two readings of the closed throttle, and one of the open throttle.',
    'throttle.spread':
        'Readings of the same position are far apart. The throttle may stick, or a contact may be bad. Fix that before you change settings.',
    'throttle.result': 'Compare',
    'throttle.noSettings':
        'Connect to the controller or open a file to compare this with its settings.',
    'throttle.now': 'Now {value}.',
    'throttle.suggested': 'Suggested: {value}',
    'throttle.allFit': 'The settings fit your throttle. No change is needed.',
    'throttle.someWrong': 'Settings that do not fit your throttle: {count}',
    'throttle.useHelp':
        'Changes the settings that do not fit, only in the app. You see all changes before you write them. After writing, lift the wheel for the first try.',
    'throttle.use': 'Use the Suggested Values',
    'throttle.verdict.close': 'Too close to the setting next to it.',
    'throttle.verdict.creeps': 'Too low: the motor can turn by itself.',
    'throttle.verdict.early': 'Low: full throttle comes early.',
    'throttle.verdict.faults': 'Normal use causes a throttle fault.',
    'throttle.verdict.fits': 'Fits.',
    'throttle.verdict.late':
        'High: the first part of the throttle does nothing.',
    'throttle.verdict.never': 'Too high: full throttle is not always reached.',
    'throttle.verdict.tight': 'Works, but only just.',
    'throttle.verdict.unnoticed':
        'A broken wire or a short circuit may not be noticed.',
    'throttle.problem.highOpen':
        'Open throttle: too close to the supply voltage to notice a short circuit. Measure again, and check the throttle.',
    'throttle.problem.lowClosed':
        'Closed throttle: too close to 0 V to notice a broken wire. Measure again, and check the throttle.',
    'throttle.problem.number': 'Enter numbers such as 1.25.',
    'throttle.problem.range':
        'Closed and open throttle are too close to each other for safe settings. Measure again, and check the throttle.',
    'throttle.problem.swapped':
        'The voltage must rise when the throttle opens. Measure again, and do not just swap the numbers. If it really falls, these settings can not work with this throttle, and the motor could start at full power.',
    'throttle.problem.voltage':
        'These voltages are not possible for a throttle. The supply is 3 to 5.5 V, and the signal is lower.',
};
