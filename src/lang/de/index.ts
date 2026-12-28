import { html } from 'fudgel';
import type { LanguageData } from '../../i18n/languages';
import { deCapture } from './capture';
import { deController } from './controller';
import { deRide } from './ride';

export { terms } from './terms';

// The German texts of en-us.ts, in the same order
export const strings: LanguageData = {
    ...deCapture,
    ...deController,
    ...deRide,

    // About page
    'about.build': 'Erstellt am {date} mit Node.js {node} ({system})',
    'about.changes': 'Änderungen in dieser Version',
    'about.copied': 'Version kopiert',
    'about.copy': 'Version kopieren',
    'about.html': html`
        <p>
            Revvia ist eine kostenlose, quelloffene App, die die Einstellungen
            von Votol-Motorcontrollern anzeigt und ändert und ihre Livedaten
            anzeigt. Diese stecken in Motorrädern, Rollern, Gokarts und anderen
            Elektrofahrzeugen, zum Beispiel in der Sondors Metacycle. Änderungen
            bleiben auf dem Bildschirm, bis Sie sie als Datei speichern oder in
            den Controller schreiben. Falsche Einstellungen können ein Fahrzeug
            gefährlich machen oder beschädigen. Die App kann mit oder ohne
            Installation benutzt werden. Einmal geladen, funktioniert sie auch
            offline.
        </p>
        <p>
            Haben Sie einen Vorschlag, einen Fehlerbericht oder eine andere
            Idee, wie diese Software besser werden kann? Gehen Sie zur
            Projektseite auf
            <a href="https://github.com/Revvia/revvia.github.io/">GitHub</a> und
            erstellen Sie ein Issue. Sie können den Autor auch direkt
            <a href="mailto:fidian@rumkin.com">per E-Mail</a> erreichen.
        </p>
    `,
    'about.notCopied': 'Der Browser erlaubt das Kopieren nicht',
    'about.title': 'Info',
    'about.version': 'Version {version}',

    // Application-related and global strings
    'app.pageTitle': '{page} - Revvia',
    'app.subtitle': ' - Einstellungen und Livedaten für Votol-Controller',
    'app.title': 'Revvia',

    // Connection page
    'connect.bluetooth': 'Bluetooth-Adapter',
    'connect.bluetoothUnsupported':
        'Dieser Browser hat kein Bluetooth. Benutzen Sie Chrome unter Android oder Chrome oder Edge auf einem Computer.',
    'connect.cable': 'USB-Kabel',
    'connect.cableUnsupported':
        'Dieser Browser kann keine USB-Kabel benutzen. Benutzen Sie Chrome unter Android oder Chrome oder Edge auf einem Computer.',
    'connect.choose':
        'Wenn der Browser eine Liste zeigt, wählen Sie darin Ihren Adapter.',
    'connect.general':
        'Verbinden Sie einen Adapter mit dem Controller, schalten Sie das Fahrzeug ein und wählen Sie. Ein USB-Kabel ist für den CAN-Bus oder den seriellen Anschluss, je nach Kabel. Ein Telefon mit USB-C braucht für das Kabel einen Adapter von USB-C auf USB-A (OTG). Der Bluetooth-Adapter ist nur für Fahrzeuge, bei denen Sie an den seriellen Anschluss des Controllers herankommen.',
    // Only on iPhones and iPads, when the browser has no Bluetooth
    'connect.iphoneHtml': html`
        <p>
            Auf einem iPhone oder iPad kann eine dieser Apps Bluetooth
            hinzufügen. Dort funktionieren nur Bluetooth-Adapter, nicht das
            USB-Kabel. Niemand hat Revvia bisher mit diesen Apps ausprobiert.
            Bitte berichten Sie auf
            <a href="https://github.com/Revvia/revvia.github.io/issues"
                >GitHub</a
            >, wie es gelaufen ist.
        </p>
        <ul>
            <li>
                <a href="https://apps.apple.com/us/app/id1492822055">Bluefy</a>,
                ein eigener Browser, kostenlos im App Store: Seine
                Datenschutzerklärung erlaubt ihm, Geräte-IDs, Nutzungsdaten und
                die Domainnamen von Websites zu sammeln. Als eigener Browser
                sieht er nur, was Sie in ihm öffnen.
            </li>
            <li>
                <a href="https://apps.apple.com/us/app/id6761301368">beacio</a>,
                eine Erweiterung für Safari, kostenlos im App Store: Sie teilt
                ihrem Hersteller mit, welche Websites Bluetooth benutzen, mit
                Ihrer IP-Adresse und einer ID, und Sie können das nicht
                abschalten. Erlauben Sie sie nur für Revvia, nicht für jede
                Website.
            </li>
        </ul>
        <p>
            Beide sind von anderen Firmen. Sie könnten lesen, was Revvia
            speichert, und ändern, was es sendet. Einstellungen und Fahrten, die
            in einem Browser gespeichert sind, sind nicht im anderen. Versuchen
            Sie, die Einstellungen zu lesen, bevor Sie welche schreiben.
        </p>
    `,
    'connect.metacycle':
        'Sondors Metacycle: Benutzen Sie das blaue USB-Kabel mit einem Ring aus schwarzem Klebeband (CAN). Sein blauer Stecker kommt in Ihr Telefon oder Ihren Computer. Seine Leitungen brauchen einen zweiten USB-Stecker für die Buchse im Staufach, siehe unten. Der übliche Bluetooth-Adapter funktioniert an dieser Buchse nicht.',
    'connect.otherCable': 'Andere USB-Methode versuchen',
    'connect.otherCableHelp':
        'Der Browser kann USB-Kabel auf zwei Arten benutzen. Welche funktioniert, hängt vom Kabel und vom Gerät ab.',
    'connect.show': 'Einstellungen und Livedaten anzeigen',
    'connect.title': 'Verbindung',
    'connect.wiring': 'Wie schließe ich den Adapter an?',
    'connect.wiringBluetooth':
        'Warum der übliche Bluetooth-Adapter nicht funktioniert',
    'connect.wiringGuides':
        'Beide Seiten sind auf der Website Metacyclopedia. Die USB-Buchse hat CAN-Bus, und der übliche Bluetooth-Adapter hat nur eine serielle Verbindung.',
    'connect.wiringCable': 'So wird das blaue USB-Kabel verdrahtet',
    'connect.wiringHelp':
        'Ein Kabel oder Adapter passt entweder an den CAN-Bus oder an den seriellen Anschluss des Controllers, nicht an beide. Wo diese sind, hängt vom Fahrzeug ab, sehen Sie also in seinem Schaltplan nach. Manchmal passt der Stecker, und manchmal müssen Sie ein Kabel anfertigen.',
    'connect.wiringMetacycle':
        'Die USB-Buchse ist im Staufach, wo Sie ein Telefon laden können. Der blaue Stecker des Kabels mit einem Ring aus schwarzem Klebeband kommt nicht dort hinein. Er kommt in Ihr Telefon oder Ihren Computer. Die Buchse braucht einen zweiten Stecker, von einem USB-Datenkabel mit USB-A-Stecker: Schneiden Sie sein anderes Ende ab und verbinden Sie nur seine zwei Datenleitungen mit dem blauen Kabel, wie in der Anleitung unten. Halten Sie die rote und die schwarze Leitung getrennt und isoliert. Dieser zweite Stecker kommt nur in die USB-Buchse der Metacycle, niemals in einen Computer, ein Telefon oder ein Ladegerät.',
    'connect.wiringPort':
        'Es kann nicht funktionieren, wenn nur zwei Leitungen zur USB-Buchse Ihrer Metacycle gehen, denn diese sind für die Stromversorgung. Vier Leitungen sind nötig.',
    'connect.wiringSafety':
        'Schalten Sie zuerst das Fahrzeug aus, und fertigen Sie Kabel an, während sie nirgends eingesteckt sind. Andere Leitungen und Stecker des Fahrzeugs haben eine gefährliche Spannung: 48 bis 96 V, mehr bei vollem Akku, und auch, wenn es aus ist. Berühren oder trennen Sie sie nicht.',
    'connect.wiringTitle': 'Sondors Metacycle',
    'connect.which': 'Welchen Adapter habe ich?',
    'adapter.bluetooth': 'Bluetooth-Adapter',
    'adapter.bluetoothAlt': 'Kleines Kästchen mit einem Stecker',
    'adapter.bluetoothHtml': html`
        <p>
            Das Gehäuse ist schwarz oder weiß. Benutzen Sie „Bluetooth-Adapter“.
        </p>
        <p>
            Er wird an den seriellen Anschluss des Controllers angeschlossen und
            hat keinen CAN-Bus. Daher funktioniert er nicht an der USB-Buchse
            einer Sondors Metacycle.
        </p>
    `,
    'adapter.can': 'USB-CAN-Kabel',
    'adapter.canAlt':
        'Blauer USB-Stecker mit schwarzem Klebeband und einem Kabel',
    'adapter.canHtml': html`
        <p>
            Durchscheinend blau mit einem Ring aus schwarzem Isolierband.
            Benutzen Sie „USB-Kabel“.
        </p>
        <p>
            Bestätigt mit EM200-2SP. Sollte funktionieren mit EM50-4, EM80GTSP
            (mit CAN), EM100SP, EM150-2SP, EM260SP, SV120 (mit CAN).
        </p>
    `,
    'adapter.blue': 'Blaues serielles USB-Kabel, ohne Klebeband',
    'adapter.blueAlt': 'Blauer USB-Stecker mit einem Kabel',
    'adapter.blueHtml': html`
        <p>
            Noch nicht unterstützt, aber Sie können „USB-Kabel“ versuchen. Es
            hat keinen CAN-Bus.
        </p>
        <p>
            Für EM25P, EM30SP, EM50SP LIN, EM50-4 (ohne CAN), EM50-6, EM80GTSP
            (ohne CAN), SV120 (ohne CAN).
        </p>
    `,
    'adapter.black': 'Älteres Kabel, mit schwarzem Klebeband umwickelt',
    'adapter.blackAlt':
        'USB-Stecker, mit schwarzem Klebeband umwickelt, mit einem Kabel',
    'adapter.blackHtml': html`
        <p>
            Noch nicht unterstützt, aber Sie können „USB-Kabel“ versuchen. Es
            sollte CAN-Bus haben.
        </p>
        <p>
            Für EM50 (EM50S), EM100 (EM100S), EM100-4P, EM150 (EM150SP), EM200
            (EM200SP).
        </p>
    `,

    // Install
    'installPwa.action': 'Installieren',
    'installPwa.message': 'Auf dem Startbildschirm installieren',

    // Choosing a language. The languages have their own names.
    'language.auto': 'Wie der Browser ({name})',
    'language.failed':
        'Diese Sprache konnte nicht geladen werden. Prüfen Sie die Internetverbindung und versuchen Sie es noch einmal.',
    'language.helpHtml': html`
        <p>
            Alle Sprachen außer Englisch wurden mit maschineller Hilfe
            übersetzt, und noch kein Muttersprachler hat sie geprüft.
            Vergleichen Sie im Zweifel mit dem englischen Text. Bitte melden Sie
            Fehler auf
            <a href="https://github.com/Revvia/revvia.github.io/issues"
                >GitHub</a
            >
            oder <a href="mailto:fidian@rumkin.com">dem Autor</a>.
        </p>
    `,
    'language.loading': 'Sprache wird geladen ...',
    'language.title': 'Sprache',

    // Menu - Navigation between pages
    'menu.about': 'Info',
    'menu.capture': 'Mitschnitt',
    'menu.connect': 'Verbindung',
    'menu.controller': 'Controller',
    'menu.ride': 'Fahrt',
    'menu.settings': 'App-Einstellungen',
    'menu.title': 'Menü',

    // Settings
    'settings.colors': 'Farben',
    'settings.colors.dark': 'Dunkel',
    'settings.colors.light': 'Hell',
    'settings.colors.system': 'Automatisch',
    'settings.colorsHelp':
        '„Automatisch“ richtet sich nach dem Telefon oder Computer. „Hell“ ist in der Sonne leichter zu lesen.',
    'settings.speed': 'Geschwindigkeit und Strecke',
    'settings.speedHelp':
        'Für GPS-Geschwindigkeit und Fahrten, mit km, m und kg oder mit Meilen, Fuß und Pfund.',
    'settings.temperature': 'Temperatur',
    'settings.temperatureHelp':
        'Für Livedaten, Diagramme, Grenzwerte und gespeicherte Livedaten. Einstellungsdateien bleiben immer in °C, wie in der Originalsoftware.',
    'settings.title': 'App-Einstellungen',

    // Services
    'service.wakeLock.released': 'Bildschirm darf sich ausschalten',
    'service.wakeLock.obtained': 'Bildschirm bleibt an',

    // Update
    'updatePwa.message': 'Update verfügbar!',
    'updatePwa.reload': 'Jetzt neu laden',
    'updatePwa.skip': 'Beim nächsten Start',
    'updatePwa.waiting.edits':
        'Das Update wartet, bis es keine geänderten Einstellungen mehr gibt.',
    'updatePwa.waiting.recording':
        'Das Update wartet, bis die Aufzeichnung beendet ist.',
    'updatePwa.waiting.writing':
        'Das Update wartet, bis die Einstellungen in den Controller geschrieben sind.',

    // Welcome page
    'welcome.accept': 'Ich stimme diesen Bedingungen zu',
    'welcome.acceptUnsupported': 'Ich stimme zu, weiter ohne Verbindung',
    'welcome.moreHtml': html`
        <p>
            Revvia wird von Votol weder gesponsert noch unterstützt. Bitte
            senden Sie Fehlerberichte und Vorschläge an die
            <a href="https://github.com/Revvia/revvia.github.io/"
                >GitHub-Seite</a
            >
            oder an <a href="mailto:fidian@rumkin.com">den Autor</a>.
        </p>
    `,
    'welcome.summary':
        'Zeigt und ändert die Einstellungen des Votol-Motorcontrollers in Ihrem Elektrofahrzeug, zum Beispiel in einem Motorrad, Roller oder Gokart. Zeigt auch Livedaten. Sie können Einstellungen als Datei speichern oder in den Controller schreiben. Die App schreibt nie etwas, außer Sie verlangen und bestätigen es. Falsche Einstellungen können ein Fahrzeug gefährlich machen oder beschädigen.',
    'welcome.terms': 'Nutzungsbedingungen',
    // Above the terms in other languages
    'welcome.termsEnglish': 'Die Bedingungen gibt es vorerst nur auf Englisch.',
    'welcome.termsOriginal': 'Das ist der englische Text, der gilt.',
    'welcome.termsShowEnglish': 'Englische Bedingungen anzeigen',
    'welcome.termsShowTranslation': 'Übersetzung anzeigen',
    'welcome.termsTranslated':
        'Das ist eine mit maschineller Hilfe erstellte Übersetzung. Wenn sie vom englischen Text abweicht, gilt der englische Text.',
    'welcome.title': 'Willkommen bei Revvia',
    'welcome.unsupported':
        'Dieser Browser hat für Webseiten kein USB und kein Bluetooth, daher kann er sich nicht mit einem Controller verbinden. Sie können trotzdem eine Einstellungsdatei öffnen und lesen, was die Einstellungen bewirken. Zum Verbinden benutzen Sie Chrome unter Android oder Chrome oder Edge auf einem Computer.',
};
