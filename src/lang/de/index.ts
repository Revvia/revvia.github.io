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
    'settings.speed': 'Geschwindigkeit und Strecke',
    'settings.temperature': 'Temperatur',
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

    // Welcome page
    'welcome.accept': 'Ich stimme diesen Bedingungen zu',
    'welcome.acceptUnsupported': 'Ich stimme zu, weiter ohne Verbindung',
    'welcome.terms': 'Nutzungsbedingungen',
    // Above the terms in other languages
    'welcome.termsEnglish': 'Die Bedingungen gibt es vorerst nur auf Englisch.',
    'welcome.termsOriginal': 'Das ist der englische Text, der gilt.',
    'welcome.termsShowEnglish': 'Englische Bedingungen anzeigen',
    'welcome.termsShowTranslation': 'Übersetzung anzeigen',
    'welcome.termsTranslated':
        'Das ist eine mit maschineller Hilfe erstellte Übersetzung. Wenn sie vom englischen Text abweicht, gilt der englische Text.',
    'welcome.title': 'Willkommen bei Revvia',
};
