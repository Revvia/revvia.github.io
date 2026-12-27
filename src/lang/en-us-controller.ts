import type { LanguageData } from '../i18n/languages';

// Text for the controller page: settings, ports, live data and faults.
export const enUSController: LanguageData = {
    'controller.title': 'Controller',
    'controller.fromController': 'Settings read from the controller at',
    'controller.fromFile': 'Settings from the file',
    'controller.noSettings':
        'Connect to a controller to read its settings, or open a settings file.',
    'controller.readOnly': 'Read only. Revvia never changes the controller.',
    'controller.problem': 'Problem:',
    'controller.connect': 'Connect',
    'controller.disconnect': 'Disconnect',
    'controller.read': 'Read Again',
    'controller.tryAgain': 'Try Again',
    'controller.backToController': 'Show Controller Settings',
    'controller.open': 'Open File',
    'controller.save': 'Save Settings',
    'controller.log': 'Save Log',
    'controller.eraseLog': 'Erase Log',
    'controller.eraseLogConfirm': 'Tap Again to Erase',
    'controller.original': 'Original software:',
    'controller.raw': 'Stored as',
    'controller.unknownValue': 'Unknown',

    // What the connection is doing
    'state.notConnected': 'Not connected',
    'state.connecting': 'Connecting ...',
    'state.reconnecting': 'Bluetooth dropped. Reconnecting ...',
    'state.reading': 'Reading settings ...',
    'state.noAnswer': 'No answer',
    'state.live': 'Live',
    'state.paused': 'Paused',
    'state.noAnswerHelp':
        'The adapter is connected, but the vehicle does not answer. Turn the vehicle on and check the cable. This keeps trying.',

    // Problems. The code of the problem is added to these.
    'problem.unknown': 'Something went wrong:',
    'problem.alreadyConnected':
        'Another connection is still open. Disconnect it first.',
    'problem.blocked':
        'The browser blocked access to the adapter. Check the permissions of this page, reload it and try again.',
    'problem.bluetoothUnavailable':
        'Bluetooth can not be used. Turn it on, and allow the browser to use it in the settings of the phone or computer.',
    'problem.bluetoothUnreachable':
        'The adapter did not respond. Make sure that it has power, move closer and try again. An adapter can only be connected to one device at a time.',
    'problem.bluetoothLost':
        'The Bluetooth connection was lost and did not come back. Move closer and connect again.',
    'problem.notAnAdapter':
        'That device is not a serial adapter. Connect again and choose another one from the list.',
    'problem.adapterUnsupported':
        'This Bluetooth adapter works in a way that is not supported yet. Please save the log and send it to the author.',
    'problem.cableLost':
        'The connection to the cable was lost. Check the USB plug and connect again.',
    'problem.cableOpen':
        'The cable could not be opened. Close other programs and pages that use it, unplug it, plug it in again and retry.',
    'problem.cableUnsupported':
        'This USB device does not work in this way. Try the other way to connect, or another cable.',
    'problem.sendStuck':
        'The adapter stopped accepting data, so it was disconnected. Connect again.',
    'problem.sendFailed':
        'Sending to the adapter failed, so it was disconnected. Connect again.',
    'problem.fileSize':
        'This file is too big for a settings file. Choose an .ini file from this or the original software.',
    'problem.fileRead': 'The file could not be read. Choose it again.',
    'problem.fileLine':
        'This is not a settings file. Line {line} is not a number from 0 to 255.',
    'problem.fileCount':
        'This is not a complete settings file. It has {count} numbers instead of {expected}.',
    'problem.fileUnchanged': 'Nothing was changed.',
    'problem.readOnly': 'This can not be changed.',
    'problem.notANumber': 'Enter a number, with a point for decimals.',
    'problem.notAnOption': 'Choose one of the options.',
    'problem.notWhole': 'Enter a whole number.',
    'problem.tooManyDecimals': 'Only {decimals} decimals can be stored.',
    'problem.tooLow': 'The lowest value is {limit}.',
    'problem.tooHigh': 'The highest value is {limit}.',

    // Tabs
    'tab.dashboard': 'Dashboard',
    'tab.basic': 'Basic',
    'tab.gears': 'Gears',
    'tab.motor': 'Motor',
    'tab.ports': 'Ports',
    'tab.dangerous': 'Dangerous',

    // Dashboard
    'dashboard.start': 'Start',
    'dashboard.pause': 'Pause',
    'dashboard.clear': 'Clear History',
    'dashboard.clearConfirm': 'Tap Again to Clear',
    'dashboard.csv': 'Save History',
    'dashboard.axes': 'Motor axis values',
    'dashboard.empty': 'Live data appears here while connected.',
    'dashboard.range.1': '1 min',
    'dashboard.range.5': '5 min',
    'dashboard.range.30': '30 min',
    'dashboard.range.0': 'All',
    'dashboard.highest': 'Max',
    'dashboard.lowest': 'Min',
    'dashboard.average': 'Average',
    'dashboard.floating': '5 s average',
    'dashboard.ago': 'ago',
    'dashboard.now': 'now',
    'dashboard.gear': 'Gear',
    'dashboard.status': 'Status',
    'dashboard.noFaults': 'No faults',
    'dashboard.legend':
        'The line is the 5-second average. The shaded area goes from the lowest to the highest value.',
    'dashboard.historyNote':
        'The history is kept until the app is closed. Save it to keep it longer.',
    'metric.rpm': 'Motor speed',
    'metric.power': 'Battery power',
    'metric.current': 'Battery current',
    'metric.voltage': 'Battery voltage',
    'metric.controllerTemp': 'Controller temperature',
    'metric.motorTemp': 'Motor temperature',
    'metric.qCurrent': 'Q axis current',
    'metric.dCurrent': 'D axis current',
    'metric.qVoltage': 'Q axis voltage',
    'metric.dVoltage': 'D axis voltage',
    'gear.0': 'Low',
    'gear.1': 'Mid',
    'gear.2': 'High',
    'gear.3': 'Sport',
    'status.0': 'Idle',
    'status.1': 'Init',
    'status.2': 'Start',
    'status.3': 'Run',
    'status.4': 'Stop',
    'status.5': 'Brake',
    'status.6': 'Wait',
    'status.7': 'Fault',
    'flag.reverse': 'Reverse',
    'flag.park': 'Park',
    'flag.brake': 'Brake',
    'flag.lock': 'Anti-theft lock',
    'flag.sideStand': 'Side stand',
    'flag.regen': 'Regen',

    // Faults, by bit
    'fault.0': 'Brake is on',
    'fault.1': 'Overcurrent (hardware)',
    'fault.2': 'Undervoltage',
    'fault.3': 'Motor Hall sensor error',
    'fault.4': 'Overvoltage',
    'fault.5': 'Controller error',
    'fault.6': 'Motor blocked',
    'fault.7': 'Throttle error',
    'fault.8': 'Runaway',
    'fault.9': 'Writing to memory failed',
    'fault.11': 'Startup check failed',
    'fault.12': 'Controller overheating',
    'fault.13': 'Overcurrent (software)',
    'fault.14': 'Throttle failure',
    'fault.15': 'Current sensor error 1',
    'fault.16': 'Current sensor error 2',
    'fault.17': 'Brake failure',
    'fault.18': 'Hall sensor selection error',
    'fault.19': 'Driver failure',
    'fault.20': 'MOSFET high side short circuit',
    'fault.21': 'Phase wire not connected',
    'fault.22': 'Phase wire short circuit',
    'fault.23': 'Controller chip failure',
    'fault.24': 'Pre-charge failure',
    'fault.27': 'Motor overheating',
    'fault.31': 'State of charge is 0',
    'fault.unknown': 'Unknown fault, bit',

    // Groups
    'group.battery': 'Battery voltage',
    'group.current': 'Current',
    'group.throttle': 'Throttle voltage',
    'group.start': 'Acceleration and starting',
    'group.device': 'Controller',
    'group.gearSpeed': 'Speed for each gear',
    'group.gearCurrent': 'Current for each gear',
    'group.gearSelection': 'Changing gears',
    'group.sportMode': 'Sport mode',
    'group.speedLimits': 'Speed limits and cruise control',
    'group.hills': 'Hills',
    'group.walkAssist': 'Walk assist',
    'group.motorProfile': 'Motor profile',
    'group.motorTuning': 'Motor tuning',
    'group.phaseProtection': 'Phase current protection',
    'group.temperature': 'Temperature protection',
    'group.braking': 'Regenerative braking',
    'group.speedometer': 'Speedometer',

    // Values
    'option.on': 'On',
    'option.off': 'Off',
    'option.voltage.0': '48 V',
    'option.voltage.1': '60 V',
    'option.voltage.2': '72 V',
    'option.voltage.3': '84 V',
    'option.voltage.4': '96 V',
    'option.voltageLow': 'Lower voltage',
    'option.voltageHigh': 'Higher voltage',
    'option.model.5': 'EM-30S',
    'option.model.10': 'EM-50S',
    'option.model.20': 'EM-100S',
    'option.model.30': 'EM-150S',
    'option.model.40': 'EM-200S',
    'option.brand.0': 'Common',
    'option.brand.1': 'Lvyuan',
    'option.brand.2': 'Lima',
    'option.brand.3': 'Lvjia',
    'option.brand.4': 'Lvjia-1',
    'option.brand.5': 'Guangyang',
    'option.gearButton': 'Push button',
    'option.gearSwitch': 'Three-position switch',
    'option.gear.high': 'High',
    'option.gear.mid': 'Mid',
    'option.gear.low': 'Low',
    'option.motorSurface': 'Surface-mount',
    'option.motorV': 'V-type',
    'option.forward': 'Forward',
    'option.reverse': 'Reverse',
    'option.portMode.F': 'F',
    'option.portMode.U': 'U',
    'option.portMode.D': 'D',
    'option.speedometerHall': 'Hall signal',
    'option.speedometerOneLin': 'One-wire (One-Lin)',

    // Settings and what they do
    'field.voltage': 'Rated battery voltage',
    'fieldHelp.voltage': 'The voltage category of the battery.',
    'field.overvoltage': 'Overvoltage limit',
    'fieldHelp.overvoltage':
        'Above this voltage, the controller does not power the motor. Too high can damage the controller. Too low causes problems with a full battery.',
    'field.softUndervoltage': 'Soft undervoltage limit',
    'fieldHelp.softUndervoltage':
        'Below this voltage, the controller reduces power to protect the battery.',
    'field.underVoltage': 'Undervoltage limit',
    'fieldHelp.underVoltage':
        'Below this voltage, the controller stops powering the motor.',
    'field.undervoltageVariation': 'Undervoltage recovery',
    'fieldHelp.undervoltageVariation':
        'After stopping for undervoltage, the voltage must rise by this much before the vehicle runs again.',
    'field.voltageCalibration': 'Voltage calibration',
    'fieldHelp.voltageCalibration':
        'Corrects the measured battery voltage. This is a number without a unit. A wrong value can cause false undervoltage or overvoltage faults.',
    'field.doubleVoltageDetection': 'Dual voltage detection',
    'fieldHelp.doubleVoltageDetection':
        'Allows a battery that is one voltage category above or below the rated voltage.',
    'field.doubleVoltageDetectHigh': 'Dual voltage default',
    'fieldHelp.doubleVoltageDetectHigh':
        'If the rated voltage is the lower or the higher of the two.',
    'field.busCurrentLimit': 'Battery current limit',
    'fieldHelp.busCurrentLimit':
        'The limit for the current between battery and controller. The Chinese label is "bus current limit", but other versions of the software and a manual call this the regenerative current: the highest current for charging the battery.',
    'field.phaseCurrentMax': 'Phase current limit',
    'fieldHelp.phaseCurrentMax':
        'The limit for the current to the motor. This is a number without a unit, because no manual says how it relates to amps. The manuals say to only lower it from the value that belongs to the controller. Too high overheats and destroys the controller.',
    'field.currentCalibration': 'Current calibration',
    'fieldHelp.currentCalibration':
        'Corrects the measured battery current. This is a number without a unit.',
    'field.throttleLowProtect': 'Low fault voltage',
    'fieldHelp.throttleLowProtect':
        'A lower throttle voltage is a throttle fault, such as a broken wire.',
    'field.throttleStart': 'Start voltage',
    'fieldHelp.throttleStart':
        'The motor starts above this voltage. It must be higher than the voltage of a closed throttle.',
    'field.throttleEnd': 'Full throttle voltage',
    'fieldHelp.throttleEnd': 'This voltage and higher is 100% throttle.',
    'field.throttleHighProtect': 'High fault voltage',
    'fieldHelp.throttleHighProtect':
        'A higher throttle voltage is a throttle fault, such as a short circuit.',
    'field.startingTorque': 'Starting torque',
    'fieldHelp.startingTorque':
        'Torque when starting to move. This is for motors with a gearbox and should normally be 0.',
    'field.torqueSmoothingFactor': 'Engagement torque',
    'fieldHelp.torqueSmoothingFactor':
        'Smooths the moment that the gears of a motor with a gearbox engage. 0 is no smoothing.',
    'field.rateOfRise': 'Acceleration rate',
    'fieldHelp.rateOfRise':
        'How quickly power follows when opening the throttle. Higher is faster.',
    'field.rateOfDecline': 'Deceleration rate',
    'fieldHelp.rateOfDecline':
        'How quickly power drops when closing the throttle. Higher is faster.',
    'field.softStart': 'Soft start',
    'fieldHelp.softStart': 'Accelerates gently from a standstill.',
    'field.softStartGrade': 'Soft start level',
    'fieldHelp.softStartGrade':
        'The manual says that a higher level gives more power when starting.',
    'field.secureBoot': 'Safe start',
    'fieldHelp.secureBoot':
        'The safety switch must be used before the vehicle runs. The original calls this "Secure boot", but it has nothing to do with software security.',
    'field.model': 'Model',
    'fieldHelp.model':
        'The model that the controller reports. An EM-200/2SP reports EM-100S.',
    'field.brand': 'Brand',
    'fieldHelp.brand': 'The vehicle manufacturer. The effect is unknown.',
    'field.softwareVersion': 'Firmware version',
    'fieldHelp.softwareVersion': 'The version of the software in the controller.',
    'field.hardwareVersion': 'Hardware version',
    'fieldHelp.hardwareVersion': 'The version of the controller itself.',

    'field.maxRpmGear1': 'Low gear speed',
    'fieldHelp.maxRpmGear1': 'Percentage of the highest motor speed.',
    'field.maxRpmGear2': 'Mid gear speed',
    'fieldHelp.maxRpmGear2': 'Percentage of the highest motor speed.',
    'field.maxRpmGear3': 'High gear speed',
    'fieldHelp.maxRpmGear3': 'Percentage of the highest motor speed.',
    'field.gear1AmpMax': 'Low gear current',
    'fieldHelp.gear1AmpMax': 'Percentage of the highest battery current.',
    'field.gear2AmpMax': 'Mid gear current',
    'fieldHelp.gear2AmpMax': 'Percentage of the highest battery current.',
    'field.gearChangingSwitch': 'Gear control',
    'fieldHelp.gearChangingSwitch':
        'How the rider changes gears. The function of a port must match this.',
    'field.defaultGear': 'Gear when turned on',
    'fieldHelp.defaultGear': 'Only used when gears change with a push button.',
    'field.sportCurrentLimit': 'Sport mode current limit',
    'fieldHelp.sportCurrentLimit':
        'The highest battery current in sport mode. This is in the "Sport mode" group in the original.',
    'field.fluxWeakening': 'Sport mode flux weakening',
    'fieldHelp.fluxWeakening':
        'Spins the motor faster at the cost of torque. Higher is faster, up to 5000.',
    'field.sportModeTimeLimit': 'Sport mode has a time limit',
    'fieldHelp.sportModeTimeLimit':
        'Leaves sport mode after the time below. The original calls this "Automatic logout".',
    'field.sportModeDuration': 'Sport mode duration',
    'fieldHelp.sportModeDuration':
        'The longest time in sport mode, if there is a time limit.',
    'field.sportModeRecoveryTime': 'Sport mode recovery time',
    'fieldHelp.sportModeRecoveryTime':
        'After the time limit, how long until sport mode works again.',
    'field.speedLimiter': 'Speed limiter',
    'fieldHelp.speedLimiter':
        'Limits the speed of the vehicle. The limiter can also be a function of a port.',
    'field.speedLimit': 'Limited speed',
    'fieldHelp.speedLimit': 'Percentage of the highest speed when limited.',
    'field.reverseSpeedMax': 'Reverse speed',
    'fieldHelp.reverseSpeedMax': 'Percentage of the highest speed in reverse.',
    'field.cruiseControl': 'Cruise control',
    'fieldHelp.cruiseControl': 'Needs a port with a cruise function.',
    'field.hillDescentControlHDC': 'Hill descent control (HDC)',
    'fieldHelp.hillDescentControlHDC':
        'Brakes with the motor above the speed below. Sondors used this to limit the top speed.',
    'field.hillDescentControlSpeed': 'Hill descent speed',
    'fieldHelp.hillDescentControlSpeed':
        'The lowest motor speed at which hill descent control starts to brake.',
    'field.hillHoldControlHHC': 'Hill hold control (HHC)',
    'fieldHelp.hillHoldControlHHC':
        'Holds the vehicle still when starting on a hill. This heats the controller. A manual says it is for three-wheelers.',
    'field.movingVehicleBooster': 'Walk assist',
    'fieldHelp.movingVehicleBooster':
        'The motor helps when pushing the vehicle. The original calls this "Moving vehicle booster".',
    'field.movingVehicleBoosterSpeed': 'Walk assist speed',
    'fieldHelp.movingVehicleBoosterSpeed':
        'Percentage of the highest motor speed.',
    'field.movingVehicleBoosterTorque': 'Walk assist torque',
    'fieldHelp.movingVehicleBoosterTorque':
        'The highest torque when helping. This is a number without a unit.',

    'field.motorVType': 'Motor type',
    'fieldHelp.motorVType':
        'How the magnets are attached. Hub motors are usually surface-mount and mid-drive motors V-type.',
    'field.polePairs': 'Pole pairs',
    'fieldHelp.polePairs':
        'Number of pole pairs in the motor. A wrong value gives a wrong speed.',
    'field.hallShiftAngle': 'Hall sensor angle',
    'fieldHelp.hallShiftAngle':
        'Must match the motor. A wrong value can make the motor run away.',
    'field.exchangeHallYellowBlue': 'Swap yellow and blue Hall wires',
    'fieldHelp.exchangeHallYellowBlue':
        'Matches the controller to the motor without changing the wires.',
    'field.exchangePhaseBlueGreen': 'Swap blue and green phase wires',
    'fieldHelp.exchangePhaseBlueGreen':
        'Matches the controller to the motor without changing the wires.',
    'field.motorRotationReversed': 'Motor direction',
    'fieldHelp.motorRotationReversed': 'Which way the motor turns.',
    'field.motorKP': 'Motor KP',
    'fieldHelp.motorKP':
        'Adjusts sound and resonance of the motor when starting. Lower it for a loud motor. The original wrongly calls this "High Flux-Weakening Value".',
    'field.fluxWeakeningKI': 'Flux weakening KI',
    'fieldHelp.fluxWeakeningKI':
        'Tunes vibrations at high speed. From 100 to 1200 in steps of 50.',
    'field.weakFluxCalibration': 'Weak flux coefficient',
    'fieldHelp.weakFluxCalibration':
        'Adjusts the voltage and current of the D and Q axis when flux weakening makes the motor faster. The manual tunes this while looking at the motor axis values.',
    'field.fluxCompensation': 'Flux weakening compensation',
    'fieldHelp.fluxCompensation':
        'Other versions call this MTPA, maximum torque per ampere: the most torque for the least phase current.',
    'field.overModulation': 'Overmodulation (KD)',
    'fieldHelp.overModulation':
        'Raises the rated speed of the motor and lowers its current without load. The manual says 0 to 14 for hub motors and 10 to 20 for mid-drive motors.',
    'field.damping': 'Damping',
    'fieldHelp.damping':
        'Prevents the motor from turning by itself. The manual says 10 to 30, but other versions use this for traction control, with much higher numbers.',
    'field.startPhaseCurrent': 'Starting phase current',
    'fieldHelp.startPhaseCurrent':
        'Phase current limit for the first part of accelerating. Must not be higher than the phase current limit. The original wrongly calls this "Mid Flux-Weakening Value".',
    'field.phaseLimitCurrent': 'Reduced phase current',
    'fieldHelp.phaseLimitCurrent':
        'Probably the phase current limit after the protection time. The original wrongly calls this "High Flux-Weakening Value".',
    'field.phaseLimitTime': 'Protection time',
    'fieldHelp.phaseLimitTime':
        'How long the highest phase current is allowed, to protect the capacitors. The original wrongly calls this "Mid Flux-Weakening Value".',
    'field.motorHighTemp': 'Motor: start reducing power',
    'fieldHelp.motorHighTemp':
        'The first stage of protection. Needs a port with the right motor temperature sensor.',
    'field.motorOverTemp': 'Motor: reduce power more',
    'fieldHelp.motorOverTemp': 'The second stage of protection.',
    'field.motorMaxTemp': 'Motor: stop',
    'fieldHelp.motorMaxTemp': 'The motor gets no power at this temperature.',
    'field.controllerTempLimit': 'Controller: start reducing power',
    'fieldHelp.controllerTempLimit':
        'The controller stops completely at 20 °C above this.',
    'field.regenerativeBrakingEBS': 'Regenerative braking (EBS)',
    'fieldHelp.regenerativeBrakingEBS':
        'How strongly the motor brakes and charges the battery. 0 is off.',
    'field.lowBrake': 'Low brake',
    'fieldHelp.lowBrake':
        'The Chinese label is "low brake enable", which is a brake switch that connects to ground. Other versions call this "Motor noise reduction".',
    'field.speedometerOutputOneLin': 'Speedometer signal',
    'fieldHelp.speedometerOutputOneLin':
        'What the display needs. The function of a port must match this. A Metacycle uses the one-wire signal.',
    'field.speedometerAdjustment': 'Speedometer correction',
    'fieldHelp.speedometerAdjustment':
        'Corrects the speed on the display. This is the real speed divided by the shown speed, times 16384.',

    // Ports
    'ports.intro':
        'What each controller pin does. The number is the one in the original software.',
    'ports.input': 'Options',
    'ports.none': 'None',
    'ports.mode': 'Mode',
    'ports.legend':
        'IO: the pin is an output. SW: momentary. LA: which level is active. F, U and D select a variant of the function.',
    'portFunction.0': 'Not used',
    'portFunction.1': 'Low speed switch',
    'portFunction.2': 'Low gear light',
    'portFunction.3': 'Mid gear light',
    'portFunction.4': 'High gear light',
    'portFunction.5': 'High speed switch',
    'portFunction.6': 'Gear button',
    'portFunction.7': 'Anti-theft',
    'portFunction.8': 'Limp home',
    'portFunction.9': 'Reverse',
    'portFunction.10': 'One-wire display',
    'portFunction.11': 'Side stand',
    'portFunction.12': 'Hall speedometer output',
    'portFunction.13': 'Soft start',
    'portFunction.14': 'Cruise control button',
    'portFunction.15': 'Brake, active high',
    'portFunction.16': 'Park',
    'portFunction.17': 'Sport mode',
    'portFunction.19': 'Emergency stop',
    'portFunction.23': 'Speed limiter',
    'portFunction.24': 'Electronic braking on or off',
    'portFunction.25': 'Cruise control and limp home',
    'portFunction.26': 'Gears and limp home',
    'portFunction.27': 'Brake, active low',
    'portFunction.29': 'Park and limp home',
    'portFunction.30': 'Reverse while pressed',
    'portFunction.31': 'Hill descent off',
    'portFunction.32': 'Voltage selection',
    'portFunction.33': 'Automatic cruise control',
    'portFunction.34': 'Drive button',
    'portFunction.35': 'Reverse button',
    'portFunction.36': 'Electronic brake control',
    'portFunction.37': 'Motor temperature sensor KTY83-122',
    'portFunction.38': 'Pre-charge',
    'portFunction.39': 'Main relay',
    'portFunction.46': 'Two gears',
    'portFunction.47': 'Four gears',
    'portFunction.49': 'Throttle enable',
    'portFunction.50': 'Coasting enable',
    'portFunction.51': 'Motor temperature sensor KTY84-150',
    'portFunction.52': 'Motor temperature sensor MF52-103 (B3380)',
    'portFunction.53': 'Gear up',
    'portFunction.54': 'Gear down',
    'portFunction.55': 'Automatic park',
    'portFunction.56': 'Lead-acid or lithium battery',
    'portFunction.58': 'Cruise control and reverse',
    'portFunction.60': 'Seat switch',
    'portFunction.61': 'Fan',
    'portFunction.65': 'Traction control off',
    // It isn't known what these do. This is how the original software calls them.
    'portFunction.18': 'undef_IO_option',
    'portFunction.20': 'LY_undef_IO_option',
    'portFunction.21': 'LY_e_gear',
    'portFunction.22': 'LY_single_wire_communication',
    'portFunction.28': 'half_test_single_wire_communication',
    'portFunction.40': 'high_brake_plus_deal',
    'portFunction.41': 'low_brake_plus_deal',
    'portFunction.42': 'change_motor_direct',
    'portFunction.43': 'low_speed_switch_button',
    'portFunction.44': '120_change_motor_direct',
    'portFunction.45': '60_change_motor_direct',
    'portFunction.48': 'egear_two_current',
    'portFunction.57': 'park_hold_detect',
    'portFunction.59': 'remove_speed_limit_with_58',
    'portFunction.62': 'e_brake_ctl',
    'portFunction.63': 'footplate_through_CAN',
    'portFunction.64': 'park_R_cruise_lamehome',
    'portFunction.66': 'park_R_egear_lamehome',
    'portFunction.67': 'Key_power_InterLock',
    'portFunction.70': 'long_press_enter_Reverse',
    'portFunction.71': 'LED_ERR_flash',
    'portFunction.72': 'Res_VOL_ctl_output',
    'portFunction.73': 'Pb_Li_switch',
    'portFunction.74': 'Vol_switch',
    'portFunction.118': 'Limited_Slip_Differential',
    'portFunction.119': 'accelerator_moden_select',
    // The CAN ID of the controller
    'portFunction.120': 'CAN ID H',
    'portFunction.121': 'CAN ID G',
    'portFunction.122': 'CAN ID F',
    'portFunction.123': 'CAN ID E',
    'portFunction.124': 'CAN ID D',
    'portFunction.125': 'CAN ID C',
    'portFunction.126': 'CAN ID B',
    'portFunction.127': 'CAN ID A',

    // Dangerous
    'dangerous.intro':
        'These can make a vehicle move, or make a controller stop working. They will need a confirmation. None of them can be used yet.',
    'dangerous.canId': 'CAN ID',
    'dangerous.canIdHelp':
        'The controller listens to one of eight CAN IDs. A port with a function from "A_CAN_ID" to "H_CAN_ID" selects it. When this changes, a program that uses the old ID can no longer reach the controller, which looks like it is broken.',
    'dangerous.canIdNone': 'No port selects one, so the default (A) is likely.',
    'dangerous.canIdPort': 'Selected by port',
    'dangerous.remote': 'Remote control',
    'dangerous.remoteHelp':
        'The software controls throttle and gears instead of the rider. The motor can turn.',
    'dangerous.firmware': 'Firmware download',
    'dangerous.firmwareHelp':
        'Replaces the software in the controller. This stays unavailable until it is known how to recover from a failed download.',
    'dangerous.unavailable': 'Not available yet',
};
