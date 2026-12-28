import type { LanguageData } from '../../i18n/languages';
import { frCapture } from './capture';
import { frController } from './controller';
import { frRide } from './ride';

export { terms } from './terms';

// The French texts of en-us.ts, in the same order
export const strings: LanguageData = {
    ...frCapture,
    ...frController,
    ...frRide,

    // About page
    'about.build': 'Compilé le {date} avec Node.js {node} ({system})',
    'about.changes': 'Changements dans cette version',
    'about.copied': 'Version copiée',
    'about.copy': 'Copier la version',
    'about.notCopied': 'Le navigateur n’autorise pas la copie',
    'about.title': 'À propos',
    'about.version': 'Version {version}',

    // Application-related and global strings
    'app.pageTitle': '{page} - Revvia',
    'app.subtitle': ' - Réglages et données en direct des contrôleurs Votol',
    'app.title': 'Revvia',

    // Connection page
    'connect.bluetooth': 'Adaptateur Bluetooth',
    // Only on iPhones and iPads, when the browser has no Bluetooth
    'connect.otherCable': 'Essayer l’autre méthode USB',
    'connect.show': 'Afficher les réglages et les données en direct',
    'connect.title': 'Connexion',

    // Install
    'installPwa.action': 'Installer',
    'installPwa.message': 'Installer sur l’écran d’accueil',

    // Choosing a language. The languages have their own names.
    'language.auto': 'Comme le navigateur ({name})',
    'language.failed':
        'Cette langue n’a pas pu être chargée. Vérifiez la connexion Internet et réessayez.',
    'language.loading': 'Chargement de la langue ...',
    'language.title': 'Langue',

    // Menu - Navigation between pages
    'menu.about': 'À propos',
    'menu.capture': 'Capture',
    'menu.connect': 'Connexion',
    'menu.controller': 'Contrôleur',
    'menu.ride': 'Trajet',
    'menu.settings': 'Réglages de l’app',
    'menu.title': 'Menu',

    // Settings
    'settings.colors': 'Couleurs',
    'settings.colors.dark': 'Sombre',
    'settings.colors.light': 'Clair',
    'settings.colors.system': 'Automatique',
    'settings.speed': 'Vitesse et distance',
    'settings.temperature': 'Température',
    'settings.title': 'Réglages de l’app',

    // Services
    'service.wakeLock.released': 'L’écran peut s’éteindre',
    'service.wakeLock.obtained': 'L’écran reste allumé',

    // Update
    'updatePwa.message': 'Mise à jour disponible !',
    'updatePwa.reload': 'Recharger',
    'updatePwa.skip': 'Au prochain lancement',
    'updatePwa.waiting.edits':
        'La mise à jour attend qu’il n’y ait plus de réglages modifiés.',
    'updatePwa.waiting.recording':
        'La mise à jour attend la fin de l’enregistrement.',

    // Welcome page
    'welcome.accept': 'J’accepte ces conditions',
    'welcome.acceptUnsupported': 'J’accepte, continuer sans connexion',
    'welcome.terms': 'Conditions d’utilisation',
    // Above the terms in other languages
    'welcome.termsEnglish':
        'Pour l’instant, les conditions sont disponibles seulement en anglais.',
    'welcome.termsOriginal': 'Voici le texte anglais, qui fait foi.',
    'welcome.termsShowEnglish': 'Afficher les conditions en anglais',
    'welcome.termsShowTranslation': 'Afficher la traduction',
    'welcome.termsTranslated':
        'Ceci est une traduction faite avec l’aide d’une machine. Si elle diffère du texte anglais, le texte anglais s’applique.',
    'welcome.title': 'Bienvenue dans Revvia',
};
