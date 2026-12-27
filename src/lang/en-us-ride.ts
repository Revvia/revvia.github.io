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
                When you save a ride as a file to share, positions are left out,
                unless you choose to include them.
            </li>
            <li>
                GPS is only used while the speedometer is open or a ride is
                recorded. You can turn it off again here.
            </li>
        </ul>
    `,
    'gps.turnOn': 'Turn On GPS',
    'gps.turnOff': 'Turn Off GPS',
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
    'ride.stopping': 'Storing the ride',
    'ride.time': 'Time',
    'ride.distance': 'Distance',
    'ride.energy': 'Energy used',
    'ride.nothing':
        'Nothing to record yet. Connect the controller, or turn on GPS on the Speedometer tab.',
    'ride.onlyGps':
        'The controller is not connected, so only GPS is recorded. It is added when you connect.',
    'ride.onlyController':
        'GPS is off, so there is no speed, distance or elevation.',
    'ride.keepOpen':
        'Keep Revvia open and in front. Browsers give no data to hidden pages.',
    'ride.empty': 'There was nothing to record, so no ride was stored.',
    'ride.bar': 'Recording a ride',
    'ride.bar.problem': 'There was a problem with a ride.',

    // List
    'ride.list': 'Rides on this device',
    'ride.none': 'There are no rides yet.',
    'ride.title': '{date}, {time}',
    'ride.noGps': 'no GPS',
    'ride.noController': 'no controller',
    'ride.imported': 'from a file',
    'ride.cutOff': 'the end is missing',
    'ride.inOtherTab': 'Being recorded in another tab',
    'ride.open': 'Show',
    'ride.openNamed': 'Show the ride of {title}',
    'ride.openFile': 'Open Ride File',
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
    'ride.warning.hidden':
        'Revvia was in the background {count} times. There are gaps, because browsers stop the data then.',
    'ride.warning.clock':
        'The clock of this device was changed, or it slept. Times and the duration can be wrong.',
    'ride.warning.distance':
        'The distance is only known for {known} of {all}. The rest had no good GPS signal and is not counted.',
    'ride.warning.energy':
        'The energy is only known for {known} of {all}. The rest had no data from the controller and is not counted.',
    'ride.warning.settings':
        'The settings or the controller changed during this ride.',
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
    'ride.number.controllerTempNear': 'Controller, up to {margin} below limit',
    'ride.number.controllerTempOver': 'Controller, at limit or above',
    'ride.number.motorTempHighest': 'Motor, highest',
    'ride.number.motorTempLimit': 'Motor, first limit',
    'ride.number.motorTempNear': 'Motor, up to {margin} below limit',
    'ride.number.motorTempOver': 'Motor, at limit or above',
    'ride.number.rpmPerKmh': 'RPM for each km/h',
    'ride.number.rpmPerMph': 'RPM for each mph',
    'ride.number.rpmSpread': 'Usual range, for each {speed}',
    'ride.number.speedAt': 'Speed at 1000 RPM',
    'ride.number.climb': 'Up',
    'ride.number.descent': 'Down',
    'ride.number.lift': 'Energy for going up',
    'ride.number.drop': 'Energy set free going down',
    'ride.number.rest': 'Used for everything else',
    'ride.help.energy':
        'Battery voltage times battery current, added up. Negative current probably charges the battery, because the example in the documentation of the protocol has it together with "Regen". Nobody has confirmed this on a vehicle yet. The values for each {distance} need at least 500 m (0.3 mi) with both GPS and controller.',
    'ride.help.heat':
        'The limits are the ones in the settings of the controller, where it starts to reduce power. Without limits here, the settings were not read.',
    'ride.help.rpm':
        'From parts of the ride with a steady speed of at least 20 km/h (12 mph) and a good GPS signal. To check the display, read its speed and the motor speed at the same time, and divide.',
    'ride.help.rpmMissing':
        'This needs at least 5 parts of 5 seconds with a steady speed of at least 20 km/h (12 mph), a good GPS signal, and the controller.',
    'ride.help.hills':
        'Elevations from a phone are not exact. Ups and downs of less than {threshold} are not counted, because they can be errors, so small hills are missing. The energy is only weight times height. The battery gives more than that, because the motor gets warm, and gets back less. "Everything else" needs the weight and values of the whole ride.',
    'ride.help.hillsMissing':
        'This needs elevations from the GPS for at least 500 m (0.3 mi).',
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
        'For a backup, another device, or somebody who helps you, including an AI. The file has all values, your note, the weight, the date and time, and the settings of the controller. Nothing is uploaded.',
    'ride.positions': 'Include positions',
    'ride.positionsHelp':
        'Leave this off when you share the file. Positions show where you were, and where you live. Speed, distance and elevation change are in the file anyway. Somebody who knows the area could still guess a route from them.',
    'ride.save': 'Save Ride File',

    // Comparing
    'ride.compare': 'Compare',
    'ride.compareHelp':
        'Shows another ride next to this one, and what is different in the settings.',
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
