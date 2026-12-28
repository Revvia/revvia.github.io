import { html } from 'fudgel';

// The page for the speedometer and saved rides
export const enUSRide = {
    'ride.page': 'Ride',
    'tab.speedometer': 'Speedometer',
    'tab.rides': 'Rides',

    // GPS
    'gps.title': 'Speed from GPS',
    'gps.explainHtml': html`
        <p>
            Speed, distance and elevation from your phone or computer. Your
            browser asks for permission next.
        </p>
        <ul>
            <li>
                Your position is only stored in rides that you record, on this
                device. Revvia never uploads it.
            </li>
            <li>
                Files of rides leave out positions and hills, unless you choose
                to include them.
            </li>
            <li>
                GPS is only used while the speedometer is open or a ride is
                recorded. You can turn it off here.
            </li>
        </ul>
    `,
    'gps.turnOn': 'Turn On GPS',
    'gps.turnOff': 'Turn Off GPS',
    'gps.signal.checking': 'Checking the GPS',
    'gps.signal.denied':
        'The browser blocks the location. Allow it for this site in the settings of the browser, and check that location is turned on.',
    'gps.signal.good': 'GPS signal good',
    'gps.signal.lost': 'No GPS signal',
    'gps.signal.off': 'GPS is off',
    'gps.signal.unsupported': 'This browser has no location for web pages.',
    'gps.signal.waiting': 'Waiting for GPS. This works best outside.',
    'gps.signal.weak': 'GPS signal weak',
    'gps.accuracy': 'position ± {accuracy}',
    'gps.derived':
        'Calculated from positions, because this device gives no speed. Some seconds late and less exact.',
    'gps.retry': 'Try Again',
    'gps.unknownSpeed': 'Speed unknown',
    'gps.notice':
        "Look at the road, not at this. Start before you ride and touch nothing while riding. This does not replace the vehicle's speedometer.",
    'gps.units': 'Units: see the App Settings.',

    // Recording
    'ride.start': 'Start Ride',
    'ride.stop': 'Stop Ride',
    'ride.stopQuestion': 'End this ride? It is still being recorded.',
    'ride.keep': 'Keep Recording',
    'ride.stopStore': 'Stop and Store',
    'ride.stopping': 'Storing the ride',
    'ride.stored': 'The ride is stored on this device.',
    'ride.showStored': 'Show This Ride',
    'ride.time': 'Time',
    'ride.distance': 'Distance',
    'ride.energy': 'Energy used',
    'ride.nothing':
        'Nothing to record yet. Connect the controller, or turn on GPS on the Speedometer tab.',
    'ride.nothing.denied':
        'Nothing to record yet. Connect the controller, or allow the location for this site.',
    'ride.nothing.unsupported':
        'Nothing to record yet. Connect the controller.',
    'ride.nothing.lost':
        'Nothing is recorded yet: no GPS signal, and no controller.',
    'ride.nothing.waiting':
        'Nothing is recorded yet: no GPS signal, and no controller.',
    'ride.lost':
        'Nothing is recorded now. The ride continues when the controller or the GPS is back.',
    'ride.lost.controller':
        'The controller is not connected any more. Only GPS is recorded until you connect it again.',
    'ride.noSignal':
        'No GPS signal, so only the controller is recorded, without speed, distance and elevation.',
    'ride.onlyGps':
        'Without the controller, only GPS is recorded, with your positions. They stay on this device.',
    'ride.withGps': 'A ride also has your positions. They stay on this device.',
    'ride.onlyController':
        'For speed, distance and elevation, turn on GPS in the Speedometer tab.',
    'ride.keepOpen':
        'Keep Revvia open and in front. Browsers give no data to hidden pages.',
    'ride.empty': 'There was nothing to record, so no ride was stored.',
    'ride.bar': 'Recording a ride',
    'ride.bar.cutOff': 'The last ride was cut off.',
    'ride.bar.problem': 'There was a problem with a ride.',
    'ride.cutOffNews':
        'The last ride was cut off, because the page was closed or loaded again. Everything until then is stored. Nothing is recorded now. Start a new ride to continue.',

    // List
    'ride.list': 'Rides on this device',
    'ride.none': 'There are no rides yet.',
    'ride.title': '{date}, {time}',
    'ride.noGps': 'no GPS',
    'ride.distanceUnknown': 'distance unknown',
    'ride.noController': 'no controller',
    'ride.energyUnknown': 'energy unknown',
    'ride.imported': 'from a file',
    'ride.cutOff': 'the end is missing',
    'ride.inOtherTab': 'Being recorded or opened in another tab',
    'ride.open': 'Show',
    'ride.openNamed': 'Show the ride of {title}',
    'ride.openFile': 'Open Ride File',
    'ride.opening': 'Opening the file. A long ride can take a moment.',
    'ride.space':
        'Rides use about {used}. There is room for about {left} more.',
    'ride.spaceUnknown': 'Rides use about {used}.',
    'ride.delete': 'Delete Ride',
    'ride.deleteQuestion':
        'Delete this ride from this device? This can not be undone. Files that you saved stay.',
    'ride.notExported': 'It is not in a file, or it was changed since then',

    // One ride
    'ride.back': 'All Rides',
    'ride.loading': 'Loading the ride',
    'ride.note': 'Note',
    'ride.notePlaceholder': 'What was special?',
    'ride.warning.cutOff':
        'The end is missing, because the page was closed or nothing more could be stored.',
    'ride.warning.hiddenOnce':
        'There is a gap, because Revvia was in the background once.',
    'ride.warning.hidden':
        'There are gaps, because Revvia was in the background {count} times.',
    'ride.warning.clock':
        'The clock of this device was changed, or it slept. Times and the duration can be wrong.',
    'ride.warning.distance':
        'The distance only counts {known} of {all}. The rest had no good GPS signal.',
    'ride.warning.noDistance':
        'The distance is not known. The GPS gave too few positions, or not exact enough or without a speed.',
    'ride.warning.calculated':
        'This device did not give all speeds, so they were calculated from positions. That is too inexact for the highest speed.',
    'ride.warning.energy':
        'The energy only counts {known} of {all}. The rest had no data from the controller.',
    'ride.warning.noEnergy':
        'The energy is not known, because the controller gave values too rarely.',
    'ride.warning.settings':
        'The settings or the controller changed during this ride.',
    'ride.warning.noHills':
        'This file was saved without hills, so there is no elevation. Whoever saved it can include them.',
    'ride.group.ride': 'Ride',
    'ride.group.energy': 'Battery energy',
    'ride.group.heat': 'Heat',
    'ride.group.rpm': 'Motor speed and GPS speed',
    'ride.group.hills': 'Hills (estimate)',
    'ride.number.duration': 'Duration',
    'ride.number.distance': 'Distance',
    'ride.number.averageSpeed': 'Average speed',
    'ride.number.highestSpeed': 'Highest speed',
    'ride.number.positive': 'Used (positive current)',
    'ride.number.positivePer': 'Used for each {distance}',
    'ride.number.negative': 'Recovered (negative current)',
    'ride.number.negativePer': 'Recovered for each {distance}',
    'ride.number.controllerTempHighest': 'Controller, highest',
    'ride.number.controllerTempLimit': 'Controller, limit',
    'ride.number.controllerTempNear':
        'Controller, time within {margin} of the limit',
    'ride.number.controllerTempOver': 'Controller, time at the limit or above',
    'ride.number.motorTempHighest': 'Motor, highest',
    'ride.number.motorTempLimit': 'Motor, first limit',
    'ride.number.motorTempNear': 'Motor, time within {margin} of the limit',
    'ride.number.motorTempOver': 'Motor, time at the limit or above',
    'ride.number.rpmPerKmh': 'RPM for each km/h',
    'ride.number.rpmPerMph': 'RPM for each mph',
    'ride.number.rpmSpread': 'Usual range, for each {speed}',
    'ride.number.speedAt': 'Speed at 1000 RPM',
    'ride.number.climb': 'Up',
    'ride.number.descent': 'Down',
    'ride.number.lift': 'Energy for going up',
    'ride.number.drop': 'Energy set free going down',
    'ride.range': '{low} to {high} {unit}',
    'ride.tooRough': 'Too rough to tell',
    'ride.help.energy':
        'Battery voltage times battery current, added up. Negative current probably charges the battery, but nobody has confirmed that yet. Values for each {distance} need at least 500 m (0.3 mi) with GPS and controller.',
    'ride.help.heat':
        'Limits: where the controller starts to reduce power. None here means that the settings were not read.',
    'ride.help.rpm':
        'From parts with a steady speed of at least 20 km/h (12 mph) and good GPS. To check the display, divide the motor speed (RPM) by the speed on it at the same moment. If that is lower than the number here, the display shows too much. Never read numbers while you ride. Let a passenger or a camera do it.',
    'ride.help.rpmMissing':
        'Not enough data: this needs the controller, good GPS, and at least 5 parts of 5 seconds with a steady speed of at least 20 km/h (12 mph).',
    'ride.help.hills':
        'The elevation from a phone is often wrong by 10 m (33 ft), which can look like hills. The first number only has hills of at least {threshold}, the second one every small change, errors too. The real value is most likely between them, but very short hills can be missing in both. Hills that are only in the first 2 minutes, or in the 2 minutes after a lost signal, do not count. Without a large hill, or when the two are too far apart, there is no number. The energy is only weight times height. The battery gives more, because of losses. Going down also moves the vehicle, so do not subtract this from the energy used to compare rides.',
    'ride.help.hillsMissing':
        'Not enough data: this needs good GPS with elevations for nearly the whole ride, and at least 500 m (0.3 mi).',
    'ride.weight': 'Total weight in {unit}: vehicle, rider and load',
    'ride.weightInvalid': 'Enter a weight from {min} to {max} {unit}.',
    'ride.charts': 'Graphs',
    'ride.axis': 'Graphs by',
    'ride.axis.time': 'Time',
    'ride.axis.distance': 'Distance',
    'ride.chartHelp':
        'Point at a graph to see the same moment in all of them. The elevation is counted from the start.',
    'metric.gpsSpeed': 'GPS speed',
    'metric.elevation': 'Elevation change',

    // File
    'ride.file': 'Save as a file',
    'ride.fileHelp':
        'For a backup, another device, or somebody who helps you. Nothing is uploaded. The file has your note, the weight, date and time, the settings of the controller, and all other values. Positions and hills are only in it when you choose them here.',
    'ride.includeHills': 'Include hills',
    'ride.includePositions': 'Include positions',
    'ride.placesHelp':
        'Only share this file with people you trust. It always has your note, weight, speed, distance and power. With a map, a program can sometimes work out your route from these, and so where you live. With hills, that is much easier. Positions show it directly. For a backup, include both.',
    'ride.save': 'Save Ride File',

    // Comparing
    'ride.compare': 'Compare',
    'ride.compareHelp':
        'Shows another ride next to this one, and which settings are different.',
    'ride.compareFair':
        'Only compare rides on the same route, in similar weather, and with a controller that was equally warm at the start.',
    'ride.compareMissing':
        '"-" means not known. The energy for hills needs the weight, which you can enter on the page of each ride.',
    'ride.compareWith': 'Other ride',
    'ride.compareNone': 'This needs a second ride.',
    'ride.compareTitle': 'Two rides',
    'ride.compareBack': 'Back to the Ride',
    'ride.first': 'First',
    'ride.second': 'Second',
    'ride.value': 'Value',
    'ride.settings': 'Different settings',
    'ride.settingsSame': 'The settings are the same.',
    'ride.settingsUnknown':
        'The settings of one of these rides were not read, so they can not be compared.',
};
