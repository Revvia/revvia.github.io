import { html } from 'fudgel';
import type { LanguageData } from '../../i18n/languages';
import { frAdapter } from './adapter';
import { frCapture } from './capture';
import { frController } from './controller';
import { frRide } from './ride';

export { terms } from './terms';

// The French texts of en-us.ts, in the same order
export const strings: LanguageData = {
    ...frAdapter,
    ...frCapture,
    ...frController,
    ...frRide,

    // About page
    'about.build': 'Compilé le {date} avec Node.js {node} ({system})',
    'about.changes': 'Changements dans cette version',
    'about.copied': 'Version copiée',
    'about.copy': 'Copier la version',
    'about.html': html`
        <p>
            App gratuite et open source pour les contrôleurs de moteur Votol.
            Fonctionne hors ligne une fois chargée. De mauvais réglages peuvent
            rendre un véhicule dangereux ou l’endommager.
        </p>
        <p>
            Suggestions et signalements de bugs :
            <a href="https://github.com/Revvia/revvia.github.io/">GitHub</a> ou
            <a href="mailto:fidian@rumkin.com">e-mail à l’auteur</a>.
        </p>
    `,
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
    'connect.bluetoothUnsupported': 'Ce navigateur n’a pas de Bluetooth.',
    'connect.cable': 'Adaptateur USB',
    'connect.cableUnsupported':
        'Ce navigateur ne peut pas utiliser d’adaptateurs USB.',
    'connect.choose': 'Choisissez votre adaptateur dans la liste.',
    'connect.iphone':
        'Une app supplémentaire peut ajouter le Bluetooth à un iPhone ou un iPad. Elle pourrait lire et modifier ce que Revvia envoie.',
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
    'language.helpHtml': html`
        <p>
            Toutes les langues sauf l’anglais sont traduites par une machine, et
            ne sont pas vérifiées par un locuteur natif. En cas de doute,
            comparez avec le texte anglais. Veuillez signaler les erreurs sur
            <a href="https://github.com/Revvia/revvia.github.io/issues"
                >GitHub</a
            >
            ou <a href="mailto:fidian@rumkin.com">à l’auteur</a>.
        </p>
    `,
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
    'settings.afterWriting': 'Après l’écriture de réglages',
    'settings.afterWriting.ask': 'Me laisser décider',
    'settings.afterWriting.restart': 'Redémarrer et vérifier',
    'settings.afterWritingHelp':
        'Un redémarrage montre si le contrôleur a gardé les réglages. Après certaines écritures, vous devez toujours éteindre et rallumer le véhicule vous-même.',

    // Settings
    'settings.colors': 'Couleurs',
    'settings.colors.dark': 'Sombre',
    'settings.colors.light': 'Clair',
    'settings.colors.system': 'Automatique',
    'settings.restartProof': 'Exiger la preuve d’un redémarrage',
    'settings.restartProofHelp':
        'Certains contrôleurs ne montrent jamais qu’ils ont redémarré. Quand cela est désactivé, des réglages qui correspondent suffisent, même si le contrôleur ne les a peut-être pas mémorisés.',
    'settings.speed': 'Vitesse et distance',
    'settings.temperature': 'Température',
    'settings.temperatureHelp':
        'Les fichiers de réglages utilisent toujours les °C.',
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
    'updatePwa.waiting.firmware':
        'La mise à jour attend que le firmware soit téléversé.',
    'updatePwa.waiting.installing':
        'La mise à jour attend que le firmware soit installé.',
    'updatePwa.waiting.recording':
        'La mise à jour attend la fin de l’enregistrement.',
    'updatePwa.waiting.writing':
        'La mise à jour attend que les réglages soient écrits.',

    // Welcome page
    'welcome.accept': 'J’accepte ces conditions',
    'welcome.acceptUnsupported': 'J’accepte, continuer sans connexion',
    'welcome.moreHtml': html`
        <p>Revvia n’est ni parrainé ni approuvé par Votol.</p>
    `,
    'welcome.summary':
        'Données en direct et réglages des contrôleurs de moteur Votol. Rien n’est écrit dans le contrôleur sans que vous le confirmiez. De mauvais réglages peuvent rendre un véhicule dangereux ou l’endommager.',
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
    'welcome.unsupported':
        'Ce navigateur ne peut pas se connecter à un contrôleur. Utilisez Chrome ou Edge sur un ordinateur, ou Chrome sur Android. Vous pouvez quand même ouvrir un fichier de réglages ici.',
};
