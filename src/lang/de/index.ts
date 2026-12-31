import { html } from 'fudgel';
import type { LanguageData } from '../../i18n/languages';
import { deAdapter } from './adapter';
import { deCapture } from './capture';
import { deController } from './controller';
import { deRide } from './ride';

export { terms } from './terms';

// The German texts of en-us.ts, in the same order
export const strings: LanguageData = {
    ...deAdapter,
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
            Kostenlose, quelloffene App für Votol-Motorcontroller. Funktioniert
            offline, sobald sie geladen ist. Falsche Einstellungen können ein
            Fahrzeug gefährlich machen oder beschädigen.
        </p>
        <p>
            Vorschläge und Fehlerberichte:
            <a href="https://github.com/Revvia/revvia.github.io/">GitHub</a>
            oder <a href="mailto:fidian@rumkin.com">E-Mail an den Autor</a>.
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
    // Only on iPhones and iPads, when the browser has no Bluetooth
    'connect.bluetoothUnsupported': 'Dieser Browser hat kein Bluetooth.',
    'connect.cable': 'USB-Adapter',
    'connect.cableUnsupported':
        'Dieser Browser kann keine USB-Adapter benutzen.',
    'connect.choose': 'Wählen Sie Ihren Adapter in der Liste.',
    'connect.iphone':
        'Eine zusätzliche App kann einem iPhone oder iPad Bluetooth hinzufügen. Sie könnte lesen und ändern, was Revvia sendet.',
    'connect.otherCable': 'Andere USB-Methode versuchen',
    'connect.show': 'Einstellungen und Livedaten anzeigen',
    'connect.title': 'Verbindung',

    // Install
    'installPwa.action': 'Installieren',
    'installPwa.message': 'Auf dem Startbildschirm installieren',

    // Choosing a language. The languages have their own names.
    'language.auto': 'Wie der Browser ({name})',
    'language.failed':
        'Diese Sprache konnte nicht geladen werden. Prüfen Sie die Internetverbindung und versuchen Sie es noch einmal.',
    'language.helpHtml': html`
        <p>
            Alle Sprachen außer Englisch sind maschinell übersetzt und nicht von
            einem Muttersprachler geprüft. Vergleichen Sie im Zweifel mit dem
            englischen Text. Bitte melden Sie Fehler auf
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
    'settings.afterWriting': 'Nach dem Schreiben von Einstellungen',
    'settings.afterWriting.ask': 'Mich entscheiden lassen',
    'settings.afterWriting.restart': 'Neu starten und prüfen',
    'settings.afterWritingHelp':
        'Ein Neustart zeigt, ob der Controller die Einstellungen behalten hat. Nach manchen Schreibvorgängen müssen Sie das Fahrzeug immer selbst aus- und wieder einschalten.',

    // Settings
    'settings.colors': 'Farben',
    'settings.colors.dark': 'Dunkel',
    'settings.colors.light': 'Hell',
    'settings.colors.system': 'Automatisch',
    'settings.restartProof': 'Nachweis eines Neustarts verlangen',
    'settings.restartProofHelp':
        'Manche Controller zeigen nie, dass sie neu gestartet sind. Wenn das aus ist, genügen übereinstimmende Einstellungen, auch wenn der Controller sie möglicherweise nicht gespeichert hat.',
    'settings.speed': 'Geschwindigkeit und Strecke',
    'settings.temperature': 'Temperatur',
    'settings.temperatureHelp': 'Einstellungsdateien verwenden immer °C.',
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
    'updatePwa.waiting.firmware':
        'Das Update wartet, bis die Firmware aufgespielt ist.',
    'updatePwa.waiting.installing':
        'Das Update wartet, bis die Firmware installiert ist.',
    'updatePwa.waiting.recording':
        'Das Update wartet, bis die Aufzeichnung beendet ist.',
    'updatePwa.waiting.writing':
        'Das Update wartet, bis die Einstellungen geschrieben sind.',

    // Welcome page
    'welcome.accept': 'Ich stimme diesen Bedingungen zu',
    'welcome.acceptUnsupported': 'Ich stimme zu, weiter ohne Verbindung',
    'welcome.moreHtml': html`
        <p>Revvia wird von Votol weder gesponsert noch unterstützt.</p>
    `,
    'welcome.summary':
        'Livedaten und Einstellungen von Votol-Motorcontrollern. In den Controller wird nichts geschrieben, außer Sie bestätigen es. Falsche Einstellungen können ein Fahrzeug gefährlich machen oder beschädigen.',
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
        'Dieser Browser kann sich nicht mit einem Controller verbinden. Benutzen Sie Chrome oder Edge auf einem Computer oder Chrome unter Android. Eine Einstellungsdatei können Sie hier trotzdem öffnen.',
};
