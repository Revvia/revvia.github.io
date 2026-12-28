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
            Das benutzt das GPS Ihres Telefons oder Computers, um
            Geschwindigkeit, Strecke und Höhe zu messen. Es funktioniert mit
            oder ohne Controller. Ihr Browser fragt als Nächstes nach der
            Berechtigung.
        </p>
        <ul>
            <li>
                Ihre Position wird nur in Fahrten gespeichert, die Sie
                aufzeichnen, auf diesem Gerät. Revvia lädt sie nie hoch, und es
                gibt keine Karte.
            </li>
            <li>
                Wenn Sie eine Fahrt als Datei zum Weitergeben speichern, werden
                Positionen und Hügel weggelassen, außer Sie wählen, dass sie
                enthalten sein sollen.
            </li>
            <li>
                GPS wird nur benutzt, solange der Tacho offen ist oder eine
                Fahrt aufgezeichnet wird. Sie können es hier wieder ausschalten.
            </li>
        </ul>
    `,
    'gps.turnOn': 'GPS einschalten',
    'gps.turnOff': 'GPS ausschalten',
    'gps.signal.checking': 'GPS wird geprüft',
    'gps.signal.denied':
        'Der Browser erlaubt Revvia nicht, den Standort zu benutzen. Erlauben Sie es in den Einstellungen des Browsers für diese Website, und prüfen Sie, ob der Standort eingeschaltet ist.',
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
        'Dieses Gerät liefert keine Geschwindigkeit, daher wird sie aus Positionen berechnet. Sie kommt einige Sekunden zu spät und ist weniger genau.',
    'gps.retry': 'Erneut versuchen',
    'gps.unknownSpeed': 'Geschwindigkeit unbekannt',
    'gps.notice':
        'Schauen Sie auf die Straße, nicht hierauf. Starten Sie, bevor Sie losfahren, und berühren Sie während der Fahrt nichts. Das ersetzt nicht den Tacho des Fahrzeugs.',
    'gps.units':
        'Die Einheiten können in den „App-Einstellungen“ geändert werden.',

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
        'Es wird noch nichts aufgezeichnet. Das GPS hat kein Signal, und der Controller ist nicht verbunden.',
    'ride.nothing.waiting':
        'Es wird noch nichts aufgezeichnet. Das GPS hat kein Signal, und der Controller ist nicht verbunden.',
    'ride.lost':
        'Im Moment wird nichts aufgezeichnet. Die Fahrt geht weiter, wenn der Controller oder das GPS wieder da ist.',
    'ride.lost.controller':
        'Der Controller ist nicht mehr verbunden. Nur GPS wird aufgezeichnet, bis Sie ihn wieder verbinden.',
    'ride.noSignal':
        'Das GPS hat kein Signal, daher gibt es keine Geschwindigkeit, Strecke und Höhe, bis es wieder da ist. Der Controller wird aufgezeichnet.',
    'ride.onlyGps':
        'Der Controller ist nicht verbunden, daher wird nur GPS aufgezeichnet, mit Ihren Positionen. Sie bleiben auf diesem Gerät. Der Controller kommt hinzu, wenn Sie ihn verbinden.',
    'ride.withGps':
        'GPS ist an, daher enthält eine Fahrt auch Ihre Positionen. Sie bleiben auf diesem Gerät.',
    'ride.onlyController':
        'Ohne GPS gibt es keine Geschwindigkeit, Strecke oder Höhe. Sie können es auf dem Tab „Tacho“ einschalten.',
    'ride.keepOpen':
        'Lassen Sie Revvia offen und im Vordergrund. Browser geben verborgenen Seiten keine Daten.',
    'ride.empty':
        'Es gab nichts zum Aufzeichnen, daher wurde keine Fahrt gespeichert.',
    'ride.bar': 'Fahrt wird aufgezeichnet',
    'ride.bar.cutOff': 'Die letzte Fahrt wurde abgebrochen.',
    'ride.bar.problem': 'Es gab ein Problem mit einer Fahrt.',
    'ride.cutOffNews':
        'Die letzte Fahrt wurde abgebrochen, weil die Seite geschlossen oder neu geladen wurde. Alles bis dahin ist gespeichert. Jetzt wird nichts aufgezeichnet. Starten Sie eine neue Fahrt, um weiterzumachen.',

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
    'ride.notePlaceholder':
        'Was war besonders? Zum Beispiel eine geänderte Einstellung',
    'ride.warning.cutOff':
        'Das Ende fehlt, weil die Seite geschlossen wurde oder nichts mehr gespeichert werden konnte.',
    'ride.warning.hiddenOnce':
        'Revvia war einmal im Hintergrund. Es gibt eine Lücke, weil Browser dann die Daten anhalten.',
    'ride.warning.hidden':
        'Revvia war {count} Mal im Hintergrund. Es gibt Lücken, weil Browser dann die Daten anhalten.',
    'ride.warning.clock':
        'Die Uhr dieses Geräts wurde umgestellt, oder es war im Ruhezustand. Zeiten und die Dauer können falsch sein.',
    'ride.warning.distance':
        'Die Strecke ist nur für {known} von {all} bekannt. Der Rest hatte kein gutes GPS-Signal und wird nicht gezählt.',
    'ride.warning.noDistance':
        'Die Strecke ist nicht bekannt. Das GPS hat Positionen geliefert, aber zu selten, nicht genau genug oder ohne eine Geschwindigkeit.',
    'ride.warning.calculated':
        'Geschwindigkeiten wurden aus Positionen berechnet, weil dieses Gerät nicht alle geliefert hat. Die höchste Geschwindigkeit wäre zu ungenau, daher fehlt sie.',
    'ride.warning.energy':
        'Die Energie ist nur für {known} von {all} bekannt. Der Rest hatte keine Daten vom Controller und wird nicht gezählt.',
    'ride.warning.noEnergy':
        'Die Energie ist nicht bekannt. Der Controller hat Werte geliefert, aber zu selten.',
    'ride.warning.settings':
        'Die Einstellungen oder der Controller haben sich während dieser Fahrt geändert.',
    'ride.warning.noHills':
        'Hügel wurden beim Speichern dieser Datei weggelassen, daher gibt es keine Höhe. Wer sie gespeichert hat, kann sie mit aufnehmen.',
    'ride.group.ride': 'Fahrt',
    'ride.group.energy': 'Akkuenergie',
    'ride.group.heat': 'Wärme',
    'ride.group.rpm': 'Motordrehzahl und GPS-Geschwindigkeit',
    'ride.group.hills': 'Hügel (Schätzung)',
    'ride.number.duration': 'Dauer',
    'ride.number.distance': 'Strecke',
    'ride.number.averageSpeed': 'Durchschnittsgeschwindigkeit',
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
        'Akkuspannung mal Akkustrom, aufsummiert. Negativer Strom lädt wahrscheinlich den Akku, denn das Beispiel in der Dokumentation des Protokolls zeigt ihn zusammen mit „Regen“ (Rekuperation). Das hat noch niemand an einem Fahrzeug bestätigt. Die Werte je {distance} brauchen mindestens 500 m (0,3 mi) mit GPS und Controller zugleich.',
    'ride.help.heat':
        'Die Grenzwerte sind die aus den Einstellungen des Controllers, bei denen er beginnt, die Leistung zu verringern. Wenn hier keine Grenzwerte stehen, wurden die Einstellungen nicht gelesen.',
    'ride.help.rpm':
        'Aus Teilen der Fahrt mit einer gleichmäßigen Geschwindigkeit von mindestens 20 km/h (12 mph) und einem guten GPS-Signal. So prüfen Sie das Display: Teilen Sie die Motordrehzahl (RPM) durch die Geschwindigkeit auf dem Display im selben Moment. Wenn das Ergebnis niedriger ist als die Zahl hier, zeigt das Display zu viel an. Lesen Sie nie Zahlen ab, während Sie fahren. Lassen Sie das einen Mitfahrer tun, oder lassen Sie eine Kamera beides filmen.',
    'ride.help.rpmMissing':
        'Das braucht mindestens 5 Teile von 5 Sekunden mit einer gleichmäßigen Geschwindigkeit von mindestens 20 km/h (12 mph), ein gutes GPS-Signal und den Controller.',
    'ride.help.hills':
        'Die Höhe von einem Telefon ist oft um 10 m (33 ft) falsch, und der Fehler ändert sich langsam, was wie Hügel aussieht. Daher kann ein Telefon keine kleinen Hügel zeigen. Die erste Zahl enthält nur Hügel von mindestens {threshold}. Die zweite enthält jede kleine Änderung, auch Fehler. Der echte Wert liegt höchstwahrscheinlich dazwischen, aber sehr kurze Hügel können in beiden fehlen. Die ersten Höhen einer Fahrt sind oft falsch, und auch die ersten, nachdem das Signal verloren ging. Daher zählt ein Hügel nicht, der nur in den 2 Minuten danach vorkommt. Wenn die beiden zu weit auseinanderliegen oder es keinen großen Hügel gibt, gibt es keine Zahl. Die Energie ist nur Gewicht mal Höhe. Der Akku gibt mehr ab als das, weil ein Teil als Wärme verloren geht. Das Bergabfahren bewegt auch das Fahrzeug, ziehen Sie das also nicht von der verbrauchten Energie ab, um Fahrten zu vergleichen.',
    'ride.help.hillsMissing':
        'Das braucht Höhen und ein gutes GPS-Signal für fast die ganze Fahrt und mindestens 500 m (0,3 mi). Wenn das Telefon beim Fahren mehr als eine Minute lang dieselbe Höhe wiederholt, wird sie nicht verwendet.',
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
    'ride.fileHelp':
        'Für ein Backup, ein anderes Gerät oder jemanden, der Ihnen hilft, auch eine KI. Die Datei enthält immer alle anderen Werte, Ihre Notiz, das Gewicht, Datum und Uhrzeit und die Einstellungen des Controllers. Positionen, Höhen und wie viel es bergauf und bergab ging, sind nur darin, wenn Sie sie unten auswählen. Die Uhrzeit im Namen der Datei ist UTC, daher zeigt sie nicht Ihre Zeitzone. Es wird nichts hochgeladen.',
    'ride.includeHills': 'Hügel mit aufnehmen',
    'ride.includePositions': 'Positionen mit aufnehmen',
    'ride.placesHelp':
        'Geben Sie diese Datei nur an Menschen weiter, denen Sie vertrauen. Sie enthält immer Ihre Notiz, das Gewicht, Geschwindigkeit, Strecke und, mit dem Controller, die Leistung. Die Leistung zeigt auch ungefähr, wo es bergauf ging. Mit einer Karte kann ein Programm daraus manchmal Ihre Route ermitteln, und damit auch, wo Sie wohnen. Mit Hügeln ist das viel leichter. Positionen zeigen es direkt. Nehmen Sie für ein Backup beides mit auf.',
    'ride.save': 'Fahrtdatei speichern',

    // Comparing
    'ride.compare': 'Vergleichen',
    'ride.compareHelp':
        'Zeigt eine andere Fahrt neben dieser und was in den Einstellungen anders ist.',
    'ride.compareFair':
        'Vergleichen Sie Fahrten auf derselben Route, bei ähnlichem Wetter und mit einem Controller, der am Anfang gleich warm war. Sonst unterscheiden sich Wärme und Energie auch ohne eine Änderung der Einstellungen.',
    'ride.compareMissing':
        '„-“ bedeutet, dass das für die Fahrt nicht bekannt ist. Die Energie für Hügel braucht das Gewicht, das Sie auf der Seite jeder Fahrt eingeben können.',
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
