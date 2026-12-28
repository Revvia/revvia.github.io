import type { LanguageData } from '../i18n/languages';

// Text for remote control and for the throttle voltages.
export const enUSRemote: LanguageData = {
    'remote.title': 'Remote Control',
    'remote.open': 'Open Remote Control',
    'remote.intro':
        'Turns the motor from the app, to test it. It only runs while you hold a button.',
    'remote.dangerTitle': 'The wheel will turn',
    'remote.untested':
        'This is new, and nobody has tried it on a real vehicle yet.',
    'remote.dangerWheel':
        'The driven wheel must hang free in the air. Put the vehicle on a stand that can not tip over, and keep hands, clothes and cables away from the wheel.',
    'remote.dangerSwitch':
        'Keep the switch of the vehicle within reach. It is the only stop that always works.',
    'remote.dangerIgnored':
        'Park, the throttle, the brake lever and the side stand do nothing while the app is in control.',
    'remote.confirm':
        'The wheel hangs free, nobody is near it, and I can reach the switch.',
    'remote.level': 'Highest throttle',
    'remote.levelHelp':
        'Start low. The throttle rises to this within 5 seconds. Reverse never gets more than {reverse}%.',
    'remote.percent': '{percent}%',
    'remote.offline': 'Connect to the controller first.',
    'remote.start': 'Take Control',
    'remote.stop': 'STOP',
    'remote.forward': 'Hold for Forward',
    'remote.reverse': 'Hold for Reverse',
    'remote.stillTurning':
        'The wheel still turns the other way. Wait until it stands, and press again.',
    'remote.throttle': 'Throttle',
    'remote.phase.reading': 'Reading the settings',
    'remote.phase.watching': 'Checking that the wheel stands',
    'remote.phase.taking': 'Taking control',
    'remote.phase.ready': 'Ready. Hold a button to turn the wheel.',
    'remote.phase.running': 'Running. Let go to release the throttle.',
    'remote.phase.stopping': 'Giving the control back',
    'remote.phase.coasting': 'Waiting until the wheel stands',
    'remote.mayTurn':
        'The wheel may still turn. Switch the vehicle off, and do not touch the wheel before it stands.',
    'remote.oldFault':
        'The controller now shows the fault "Throttle error", which the original software calls "Hall Fault". It does that after each remote control, and the fault goes away when you drive or restart the vehicle.',
    'remote.gear':
        'The controller is in gear Mid now, not in the one from before. Choose the gear again before you drive.',
    'remote.again': 'Start Again',

    // Why it stopped, or never began
    'remote.ended': 'You stopped it. The vehicle has its control back.',
    'remote.reason.answer': 'Stopped, because the controller did not answer.',
    'remote.reason.battery':
        'The battery voltage of {voltage} V is not within the limits of the controller.',
    'remote.reason.calibration':
        'The voltage or current calibration in the controller is unusual, so remote control is not safe.',
    'remote.reason.current':
        'Stopped, because {current} A is too much for a wheel in the air. Check that nothing blocks it.',
    'remote.reason.fault': 'The controller reports: {faults}',
    'remote.reason.hidden':
        'Stopped, because the app was not on the screen any more.',
    'remote.reason.idle': 'Stopped, because no button was used for a minute.',
    'remote.reason.left': 'Stopped, because you left the page.',
    'remote.reason.lost':
        'The connection failed, or another tab uses it. The controller stops by itself half a second after the last message.',
    'remote.reason.moving':
        'The motor turns with {rpm} RPM. Wait until the wheel stands.',
    'remote.reason.brake': 'The brake is on. Release it, and start again.',
    'remote.reason.notTaken':
        'The controller stayed in park, so it did not accept remote control.',
    'remote.reason.otherButton':
        'Stopped, because both directions were pressed.',
    'remote.reason.paused':
        'Stopped, because the browser paused the app for {ms} ms. Close other apps and try again.',
    'remote.reason.speed':
        'Stopped, because {rpm} RPM is more than expected for this throttle.',
    'remote.reason.throttle':
        'The throttle voltages in the controller do not fit together. Check them first.',
    'remote.reason.unread':
        'The settings could not be read the same way twice. Try again.',

    // Finding the throttle voltages
    'throttle.title': 'Throttle Calibration',
    'throttle.open': 'Compare with the Real Throttle',
    'throttle.intro':
        'Compares the voltages of your throttle with the four settings, and suggests better ones. The controller does not tell the voltage, so you need a multimeter.',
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
        'Set the multimeter to DC volts, with its red lead in the socket for V, not A. Put the black probe on the ground wire of the throttle, from the back of the plug.',
    'throttle.stepSupply':
        'Put the red probe on the supply wire of the throttle, and enter the voltage. It is often near 5 V.',
    'throttle.stepClosed':
        'Put the red probe on the signal wire. Let go of the throttle and enter the voltage. Do it three times: let it close slowly, let it snap shut, and move its cable.',
    'throttle.stepOpen':
        'Open the throttle slowly until the end, only for a moment, and enter the voltage. Do this three times too.',
    'throttle.closed': 'Closed',
    'throttle.opened': 'Fully open',
    'throttle.reading': 'Reading {number}, in V',
    'throttle.supply': 'Supply wire, in V',
    'throttle.needed':
        'To compare, enter the supply, at least two readings of the closed throttle, and one of the open throttle.',
    'throttle.spread':
        'The readings of the same position are far apart. The throttle may stick, or a contact may be bad. Fix that before you change settings.',
    'throttle.result': 'Compare',
    'throttle.noSettings':
        'Connect to the controller or open a file to compare this with its settings.',
    'throttle.now': 'Now {value}.',
    'throttle.suggested': 'Suggested: {value}',
    'throttle.allFit': 'The settings fit your throttle. No change is needed.',
    'throttle.someWrong': 'Settings that do not fit your throttle: {count}',
    'throttle.useHelp':
        'This changes the settings that do not fit, only in the app. You see all changes before you write them. Lift the wheel for the first try after writing.',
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
        'The voltage of the open throttle is too close to the supply, so a short circuit could not be noticed. Measure again, and check the throttle.',
    'throttle.problem.lowClosed':
        'The voltage of the closed throttle is too close to 0 V, so a broken wire could not be noticed. Measure again, and check the throttle.',
    'throttle.problem.number': 'Enter numbers such as 1.25.',
    'throttle.problem.range':
        'The closed and the open throttle are too close to each other for safe settings. Measure again, and check the throttle.',
    'throttle.problem.swapped':
        'The voltage must rise when the throttle opens. Measure again, and do not just swap the numbers. If it really falls, these settings can not work with this throttle, and the motor could start at full power.',
    'throttle.problem.voltage':
        'These voltages are not possible for a throttle. The supply is 3 to 5.5 V, and the signal is lower.',
};
