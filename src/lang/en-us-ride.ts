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
            This uses the GPS of your phone or computer to measure speed,
            distance and elevation. It works with or without a controller. Your
            browser asks for permission next.
        </p>
        <ul>
            <li>
                Your position is only stored in rides that you record, on this
                device. Revvia never uploads it, and there is no map.
            </li>
            <li>
                When you save a ride as a file to share, positions and hills are
                left out, unless you choose to include them.
            </li>
            <li>
                GPS is only used while the speedometer is open or a ride is
                recorded. You can turn it off again here.
            </li>
        </ul>
    `,
    'gps.turnOn': 'Turn On GPS',
    'gps.turnOff': 'Turn Off GPS',
    'gps.signal.checking': 'Checking the GPS',
    'gps.signal.denied':
        'The browser does not allow Revvia to use the location. Allow it in the settings of the browser for this site, and check that location is turned on.',
    'gps.signal.good': 'GPS signal good',
    'gps.signal.lost': 'No GPS signal',
    'gps.signal.off': 'GPS is off',
    'gps.signal.unsupported': 'This browser has no location for web pages.',
    'gps.signal.waiting': 'Waiting for GPS. This works best outside.',
    'gps.signal.weak': 'GPS signal weak',
    'gps.accuracy': 'position ± {accuracy}',
    'gps.derived':
        'This device gives no speed, so it is calculated from positions. It is late by some seconds and less exact.',
    'gps.retry': 'Try Again',
    'gps.unknownSpeed': 'Speed unknown',
    'gps.notice':
        "Look at the road, not at this. Start before you ride and touch nothing while riding. This does not replace the vehicle's speedometer.",
    'gps.units': 'The units can be changed in the App Settings.',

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
        'Nothing is recorded yet. The GPS has no signal, and the controller is not connected.',
    'ride.nothing.waiting':
        'Nothing is recorded yet. The GPS has no signal, and the controller is not connected.',
    'ride.lost':
        'Nothing is recorded at the moment. The ride continues when the controller or the GPS is back.',
    'ride.lost.controller':
        'The controller is not connected any more. Only GPS is recorded until you connect it again.',
    'ride.noSignal':
        'The GPS has no signal, so there are no speed, distance and elevation until it is back. The controller is recorded.',
    'ride.onlyGps':
        'The controller is not connected, so only GPS is recorded, with your positions. They stay on this device. The controller is added when you connect.',
    'ride.withGps':
        'GPS is on, so a ride also has your positions. They stay on this device.',
    'ride.onlyController':
        'Without GPS, there is no speed, distance or elevation. You can turn it on in the Speedometer tab.',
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
    'ride.notePlaceholder': 'What was special? For example, a changed setting',
    'ride.warning.cutOff':
        'The end is missing, because the page was closed or nothing more could be stored.',
    'ride.warning.hiddenOnce':
        'Revvia was in the background once. There is a gap, because browsers stop the data then.',
    'ride.warning.hidden':
        'Revvia was in the background {count} times. There are gaps, because browsers stop the data then.',
    'ride.warning.clock':
        'The clock of this device was changed, or it slept. Times and the duration can be wrong.',
    'ride.warning.distance':
        'The distance is only known for {known} of {all}. The rest had no good GPS signal and is not counted.',
    'ride.warning.noDistance':
        'The distance is not known. The GPS gave positions, but too rarely, not exact enough or without a speed.',
    'ride.warning.calculated':
        'Speeds were calculated from positions, because this device did not give all of them. The highest speed would be too inexact, so it is missing.',
    'ride.warning.energy':
        'The energy is only known for {known} of {all}. The rest had no data from the controller and is not counted.',
    'ride.warning.noEnergy':
        'The energy is not known. The controller gave values, but too rarely.',
    'ride.warning.settings':
        'The settings or the controller changed during this ride.',
    'ride.warning.noHills':
        'Hills were left out when this file was saved, so there is no elevation. Whoever saved it can include them.',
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
        'Battery voltage times battery current, added up. Negative current probably charges the battery, because the example in the documentation of the protocol has it together with "Regen". Nobody has confirmed this on a vehicle yet. The values for each {distance} need at least 500 m (0.3 mi) with both GPS and controller.',
    'ride.help.heat':
        'The limits are the ones in the settings of the controller, where it starts to reduce power. Without limits here, the settings were not read.',
    'ride.help.rpm':
        'From parts of the ride with a steady speed of at least 20 km/h (12 mph) and a good GPS signal. To check the display: divide the motor speed (RPM) by the speed on the display at the same moment. If the result is lower than the number here, the display shows too much. Never read numbers while you ride. Let a passenger do it, or let a camera film both.',
    'ride.help.rpmMissing':
        'This needs at least 5 parts of 5 seconds with a steady speed of at least 20 km/h (12 mph), a good GPS signal, and the controller.',
    'ride.help.hills':
        'The elevation from a phone is often wrong by 10 m (33 ft), and the error changes slowly, which looks like hills. So a phone can not show small hills. The first number only has hills of at least {threshold}. The second one has every small change, errors too. The real value is most likely between them, but very short hills can be missing in both. The first elevations of a ride are often wrong, and also the first ones after the signal was lost. So a hill that is only in the 2 minutes after that does not count. When the two are too far apart, or there is no large hill, there is no number. The energy is only weight times height. The battery gives more than that, because some is lost as heat. Going down also moves the vehicle, so do not subtract this from the energy used to compare rides.',
    'ride.help.hillsMissing':
        'This needs elevations and a good GPS signal for nearly the whole ride, and at least 500 m (0.3 mi). When the phone repeats the same elevation for more than a minute of driving, it is not used.',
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
        'For a backup, another device, or somebody who helps you, including an AI. The file always has all other values, your note, the weight, the date and time, and the settings of the controller. Positions, elevations and how much it went up and down are only in it when you choose them below. The time in the name of the file is UTC, so it does not show your time zone. Nothing is uploaded.',
    'ride.includeHills': 'Include hills',
    'ride.includePositions': 'Include positions',
    'ride.placesHelp':
        'Only share this file with people you trust. It always has your note, the weight, speed, distance and, with the controller, power. Power also shows roughly where it went uphill. With a map, a program can sometimes work out your route from these, and so where you live. With hills, that is much easier. Positions show it directly. For a backup, include both.',
    'ride.save': 'Save Ride File',

    // Comparing
    'ride.compare': 'Compare',
    'ride.compareHelp':
        'Shows another ride next to this one, and what is different in the settings.',
    'ride.compareFair':
        'Compare rides on the same route, with similar weather, and with a controller that was equally warm at the start. Otherwise heat and energy differ without any change of the settings.',
    'ride.compareMissing':
        '"-" means that this is not known for the ride. The energy for hills needs the weight, which you can enter on the page of each ride.',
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
