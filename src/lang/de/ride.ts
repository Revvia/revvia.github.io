import { html } from 'fudgel';
import type { LanguageData } from '../../i18n/languages';

// The German texts of en-us-ride.ts, in the same order
export const deRide: LanguageData = {
    'ride.page': 'Fahrt',
    'tab.speedometer': 'Tacho',
    'tab.rides': 'Fahrten',

    // GPS
    'gps.title': 'Geschwindigkeit per GPS',
    'gps.explainHtml': html`
        <p>
            Geschwindigkeit, Strecke und Höhe. Ihre Position wird nur in Fahrten
            gespeichert, die Sie aufzeichnen, auf diesem Gerät, und nie
            hochgeladen.
        </p>
    `,
    'gps.turnOn': 'GPS einschalten',
    'gps.turnOff': 'GPS ausschalten',
    'gps.signal.checking': 'GPS wird geprüft',
    'gps.signal.denied':
        'Der Browser blockiert den Standort. Erlauben Sie ihn für diese Website in den Einstellungen des Browsers, und prüfen Sie, ob der Standort eingeschaltet ist.',
    'gps.signal.good': 'GPS-Signal gut',
    'gps.signal.lost': 'Kein GPS-Signal',
    'gps.signal.off': 'GPS ist aus',
    'gps.signal.unsupported':
        'Dieser Browser hat keinen Standort für Webseiten.',
    'gps.signal.waiting':
        'Es wird auf GPS gewartet. Das funktioniert am besten im Freien.',
    'gps.signal.weak': 'GPS-Signal schwach',
    'gps.accuracy': 'Position ± {accuracy}',
    'gps.derived':
        'Aus Positionen berechnet: einige Sekunden zu spät und weniger genau.',
    'gps.retry': 'Erneut versuchen',
    'gps.unknownSpeed': 'Geschwindigkeit unbekannt',
    'gps.notice':
        'Schauen Sie auf die Straße, nicht hierauf. Berühren Sie während der Fahrt nichts. Das ersetzt nicht den Tacho des Fahrzeugs.',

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
    'ride.nothing.lost':
        'Es wird noch nichts aufgezeichnet: kein GPS-Signal und kein Controller.',
    'ride.nothing.waiting':
        'Es wird noch nichts aufgezeichnet: kein GPS-Signal und kein Controller.',
    'ride.lost':
        'Im Moment wird nichts aufgezeichnet. Die Fahrt geht weiter, wenn der Controller oder das GPS wieder da ist.',
    'ride.lost.controller':
        'Der Controller ist nicht mehr verbunden. Nur GPS wird aufgezeichnet, bis Sie ihn wieder verbinden.',
    'ride.noSignal':
        'Kein GPS-Signal, daher wird nur der Controller aufgezeichnet, ohne Geschwindigkeit, Strecke und Höhe.',
    'ride.onlyGps':
        'Ohne den Controller wird nur GPS aufgezeichnet, mit Ihren Positionen. Sie bleiben auf diesem Gerät.',
    'ride.withGps':
        'Eine Fahrt enthält auch Ihre Positionen. Sie bleiben auf diesem Gerät.',
    'ride.onlyController':
        'Für Geschwindigkeit, Strecke und Höhe schalten Sie GPS auf dem Tab „Tacho“ ein.',
    'ride.keepOpen': 'Lassen Sie Revvia offen und im Vordergrund.',
    'ride.empty':
        'Es gab nichts zum Aufzeichnen, daher wurde keine Fahrt gespeichert.',
    'ride.bar': 'Fahrt wird aufgezeichnet',
    'ride.bar.cutOff': 'Die letzte Fahrt wurde abgebrochen.',
    'ride.bar.problem': 'Es gab ein Problem mit einer Fahrt.',
    'ride.cutOffNews':
        'Die letzte Fahrt wurde abgebrochen, weil die Seite geschlossen oder neu geladen wurde. Alles bis dahin ist gespeichert.',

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
    'ride.notePlaceholder': 'Was war besonders?',
    'ride.warning.cutOff':
        'Das Ende fehlt, weil die Seite geschlossen wurde oder nichts mehr gespeichert werden konnte.',
    'ride.warning.hiddenOnce':
        'Es gibt eine Lücke, weil Revvia einmal im Hintergrund war.',
    'ride.warning.hidden':
        'Es gibt Lücken, weil Revvia {count} Mal im Hintergrund war.',
    'ride.warning.clock':
        'Die Uhr dieses Geräts wurde umgestellt, oder es war im Ruhezustand. Zeiten und die Dauer können falsch sein.',
    'ride.warning.distance':
        'Die Strecke zählt nur {known} von {all}. Der Rest hatte kein gutes GPS-Signal.',
    'ride.warning.noDistance':
        'Die Strecke ist nicht bekannt. Das GPS hat zu wenige Positionen geliefert, oder nicht genau genug oder ohne eine Geschwindigkeit.',
    'ride.warning.calculated':
        'Dieses Gerät hat nicht alle Geschwindigkeiten geliefert, daher wurden sie aus Positionen berechnet. Das ist zu ungenau für die höchste Geschwindigkeit.',
    'ride.warning.energy':
        'Die Energie zählt nur {known} von {all}. Der Rest hatte keine Daten vom Controller.',
    'ride.warning.noEnergy':
        'Die Energie ist nicht bekannt, weil der Controller zu selten Werte geliefert hat.',
    'ride.warning.settings':
        'Die Einstellungen oder der Controller haben sich während dieser Fahrt geändert.',
    'ride.warning.noHills':
        'Diese Datei wurde ohne Hügel gespeichert, daher gibt es keine Höhe. Wer sie gespeichert hat, kann sie mit aufnehmen.',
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
    'ride.help.energy':
        'Akkuspannung mal Akkustrom, aufsummiert. Negativer Strom lädt wahrscheinlich den Akku, aber das hat noch niemand bestätigt. Die Werte je {distance} brauchen mindestens 500 m (0,3 mi) mit GPS und Controller.',
    'ride.help.heat':
        'Grenzwerte: wo der Controller beginnt, die Leistung zu verringern. Wenn hier keine stehen, wurden die Einstellungen nicht gelesen.',
    'ride.help.rpm':
        'Aus Teilen mit einer gleichmäßigen Geschwindigkeit von mindestens 20 km/h (12 mph) und gutem GPS. Um das Display zu prüfen, teilen Sie die Motordrehzahl (RPM) durch die Geschwindigkeit darauf im selben Moment. Wenn das niedriger ist als die Zahl hier, zeigt das Display zu viel an. Lesen Sie nie Zahlen ab, während Sie fahren. Lassen Sie das einen Mitfahrer oder eine Kamera tun.',
    'ride.help.rpmMissing':
        'Nicht genug Daten: Das braucht den Controller, gutes GPS und mindestens 5 Teile von 5 Sekunden mit gleichmäßig 20 km/h (12 mph) oder mehr.',
    'ride.help.hills':
        'Die Höhe von einem Telefon ist oft um 10 m (33 ft) falsch. Die erste Zahl enthält nur Hügel von mindestens {threshold}, die zweite jede kleine Änderung, auch Fehler. Der echte Wert liegt höchstwahrscheinlich dazwischen. Sehr kurze Hügel und die in den ersten 2 Minuten oder nach einem verlorenen Signal können fehlen. Die Energie ist nur Gewicht mal Höhe. Der Akku gibt wegen der Verluste mehr ab. Auch das Bergabfahren bewegt das Fahrzeug, ziehen Sie das also nicht von der verbrauchten Energie ab.',
    'ride.help.hillsMissing':
        'Nicht genug Daten: Das braucht gutes GPS mit Höhen für fast die ganze Fahrt und mindestens 500 m (0,3 mi).',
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
    'ride.placesHelp':
        'Geben Sie diese Datei nur an Menschen weiter, denen Sie vertrauen. Geschwindigkeit, Strecke und vor allem Hügel können zeigen, wo Sie wohnen, und Positionen zeigen es direkt. Sie enthält auch Ihre Notiz, das Gewicht, die Leistung und die Einstellungen. Nehmen Sie für ein Backup beides mit auf.',
    'ride.save': 'Fahrtdatei speichern',

    // Comparing
    'ride.compare': 'Vergleichen',
    'ride.compareFair':
        'Vergleichen Sie nur Fahrten auf derselben Route, bei ähnlichem Wetter und mit einem Controller, der am Anfang gleich warm war.',
    'ride.compareMissing':
        '„-“ bedeutet nicht bekannt. Die Energie für Hügel braucht das Gewicht, das Sie auf der Seite jeder Fahrt eingeben können.',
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
