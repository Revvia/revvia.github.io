import type { LanguageData } from '../../i18n/languages';

// The German texts of en-us-ride.ts, in the same order
export const deRide: LanguageData = {
    'ride.page': 'Fahrt',
    'tab.speedometer': 'Tacho',
    'tab.rides': 'Fahrten',

    // GPS
    'gps.title': 'Geschwindigkeit per GPS',
    'gps.turnOn': 'GPS einschalten',
    'gps.turnOff': 'GPS ausschalten',
    'gps.signal.checking': 'GPS wird geprüft',
    'gps.signal.good': 'GPS-Signal gut',
    'gps.signal.lost': 'Kein GPS-Signal',
    'gps.signal.off': 'GPS ist aus',
    'gps.signal.unsupported':
        'Dieser Browser hat keinen Standort für Webseiten.',
    'gps.signal.waiting':
        'Es wird auf GPS gewartet. Das funktioniert am besten im Freien.',
    'gps.signal.weak': 'GPS-Signal schwach',
    'gps.accuracy': 'Position ± {accuracy}',
    'gps.retry': 'Erneut versuchen',
    'gps.unknownSpeed': 'Geschwindigkeit unbekannt',

    // Recording
    'ride.start': 'Fahrt starten',
    'ride.stop': 'Fahrt beenden',
    'ride.stopQuestion': 'Diese Fahrt beenden? Sie wird noch aufgezeichnet.',
    'ride.keep': 'Weiter aufzeichnen',
    'ride.stopStore': 'Beenden und speichern',
    'ride.stopping': 'Fahrt wird gespeichert',
    'ride.stored': 'Die Fahrt ist auf diesem Gerät gespeichert.',
    'ride.showStored': 'Diese Fahrt anzeigen',
    'ride.time': 'Zeit',
    'ride.distance': 'Strecke',
    'ride.energy': 'Verbrauchte Energie',
    'ride.nothing':
        'Noch nichts zum Aufzeichnen. Verbinden Sie den Controller, oder schalten Sie GPS auf dem Tab „Tacho“ ein.',
    'ride.nothing.denied':
        'Noch nichts zum Aufzeichnen. Verbinden Sie den Controller, oder erlauben Sie den Standort für diese Website.',
    'ride.nothing.unsupported':
        'Noch nichts zum Aufzeichnen. Verbinden Sie den Controller.',
    'ride.lost.controller':
        'Der Controller ist nicht mehr verbunden. Nur GPS wird aufgezeichnet, bis Sie ihn wieder verbinden.',
    'ride.empty':
        'Es gab nichts zum Aufzeichnen, daher wurde keine Fahrt gespeichert.',
    'ride.bar': 'Fahrt wird aufgezeichnet',
    'ride.bar.cutOff': 'Die letzte Fahrt wurde abgebrochen.',
    'ride.bar.problem': 'Es gab ein Problem mit einer Fahrt.',

    // List
    'ride.list': 'Fahrten auf diesem Gerät',
    'ride.none': 'Es gibt noch keine Fahrten.',
    'ride.title': '{date}, {time}',
    'ride.noGps': 'kein GPS',
    'ride.distanceUnknown': 'Strecke unbekannt',
    'ride.noController': 'kein Controller',
    'ride.energyUnknown': 'Energie unbekannt',
    'ride.imported': 'aus einer Datei',
    'ride.cutOff': 'das Ende fehlt',
    'ride.inOtherTab': 'Wird in einem anderen Tab aufgezeichnet oder geöffnet',
    'ride.open': 'Anzeigen',
    'ride.openNamed': 'Fahrt anzeigen: {title}',
    'ride.openFile': 'Fahrtdatei öffnen',
    'ride.opening':
        'Die Datei wird geöffnet. Bei einer langen Fahrt kann das einen Moment dauern.',
    'ride.space':
        'Fahrten belegen etwa {used}. Es ist noch Platz für etwa {left}.',
    'ride.spaceUnknown': 'Fahrten belegen etwa {used}.',
    'ride.delete': 'Fahrt löschen',
    'ride.deleteQuestion':
        'Diese Fahrt von diesem Gerät löschen? Das kann nicht rückgängig gemacht werden. Dateien, die Sie gespeichert haben, bleiben.',
    'ride.notExported':
        'Sie ist nicht in einer Datei, oder sie wurde seitdem geändert',

    // One ride
    'ride.back': 'Alle Fahrten',
    'ride.loading': 'Fahrt wird geladen',
    'ride.note': 'Notiz',
    'ride.warning.cutOff':
        'Das Ende fehlt, weil die Seite geschlossen wurde oder nichts mehr gespeichert werden konnte.',
    'ride.warning.clock':
        'Die Uhr dieses Geräts wurde umgestellt, oder es war im Ruhezustand. Zeiten und die Dauer können falsch sein.',
    'ride.warning.settings':
        'Die Einstellungen oder der Controller haben sich während dieser Fahrt geändert.',
    'ride.group.ride': 'Fahrt',
    'ride.group.energy': 'Akkuenergie',
    'ride.group.heat': 'Wärme',
    'ride.group.rpm': 'Motordrehzahl und GPS-Geschwindigkeit',
    'ride.group.hills': 'Hügel (Schätzung)',
    'ride.number.duration': 'Dauer',
    'ride.number.distance': 'Strecke',
    'ride.number.averageSpeed': 'Mittlere Geschwindigkeit',
    'ride.number.highestSpeed': 'Höchste Geschwindigkeit',
    'ride.number.positive': 'Verbraucht (positiver Strom)',
    'ride.number.positivePer': 'Verbraucht je {distance}',
    'ride.number.negative': 'Zurückgewonnen (negativer Strom)',
    'ride.number.negativePer': 'Zurückgewonnen je {distance}',
    'ride.number.controllerTempHighest': 'Controller, höchste',
    'ride.number.controllerTempLimit': 'Controller, Grenzwert',
    'ride.number.controllerTempNear':
        'Controller, Zeit höchstens {margin} unter dem Grenzwert',
    'ride.number.controllerTempOver':
        'Controller, Zeit am Grenzwert oder darüber',
    'ride.number.motorTempHighest': 'Motor, höchste',
    'ride.number.motorTempLimit': 'Motor, erster Grenzwert',
    'ride.number.motorTempNear':
        'Motor, Zeit höchstens {margin} unter dem Grenzwert',
    'ride.number.motorTempOver': 'Motor, Zeit am Grenzwert oder darüber',
    'ride.number.rpmPerKmh': 'RPM je km/h',
    'ride.number.rpmPerMph': 'RPM je mph',
    'ride.number.rpmSpread': 'Üblicher Bereich, je {speed}',
    'ride.number.speedAt': 'Geschwindigkeit bei 1000 RPM',
    'ride.number.climb': 'Bergauf',
    'ride.number.descent': 'Bergab',
    'ride.number.lift': 'Energie für das Bergauffahren',
    'ride.number.drop': 'Beim Bergabfahren frei werdende Energie',
    'ride.range': '{low} bis {high} {unit}',
    'ride.tooRough': 'Zu ungenau für eine Angabe',
    'ride.weight': 'Gesamtgewicht in {unit}: Fahrzeug, Fahrer und Ladung',
    'ride.weightInvalid':
        'Geben Sie ein Gewicht von {min} bis {max} {unit} ein.',
    'ride.charts': 'Diagramme',
    'ride.axis': 'Diagramme nach',
    'ride.axis.time': 'Zeit',
    'ride.axis.distance': 'Strecke',
    'ride.chartHelp':
        'Zeigen Sie auf ein Diagramm, um in allen denselben Moment zu sehen. Die Höhe wird ab dem Start gezählt.',
    'metric.gpsSpeed': 'GPS-Geschwindigkeit',
    'metric.elevation': 'Höhenänderung',

    // File
    'ride.file': 'Als Datei speichern',
    'ride.includeHills': 'Hügel mit aufnehmen',
    'ride.includePositions': 'Positionen mit aufnehmen',
    'ride.save': 'Fahrtdatei speichern',

    // Comparing
    'ride.compare': 'Vergleichen',
    'ride.compareWith': 'Andere Fahrt',
    'ride.compareNone': 'Das braucht eine zweite Fahrt.',
    'ride.compareTitle': 'Zwei Fahrten',
    'ride.compareBack': 'Zurück zur Fahrt',
    'ride.first': 'Erste',
    'ride.second': 'Zweite',
    'ride.value': 'Wert',
    'ride.settings': 'Unterschiedliche Einstellungen',
    'ride.settingsSame': 'Die Einstellungen sind gleich.',
    'ride.settingsUnknown':
        'Die Einstellungen einer dieser Fahrten wurden nicht gelesen, daher können sie nicht verglichen werden.',
};
