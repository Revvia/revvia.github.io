import { html } from 'fudgel';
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
    'about.html': html`
        <p>
            Revvia est une app gratuite et open source qui affiche et modifie
            les réglages des contrôleurs de moteur Votol, et affiche leurs
            données en direct. Ceux-ci se trouvent dans des motos, des scooters,
            des karts et d’autres véhicules électriques, comme la Sondors
            Metacycle. Les modifications restent à l’écran jusqu’à ce que vous
            les enregistriez dans un fichier ou que vous les écriviez dans le
            contrôleur. De mauvais réglages peuvent rendre un véhicule dangereux
            ou l’endommager. L’app peut être utilisée avec ou sans installation.
            Une fois chargée, elle fonctionne aussi hors ligne.
        </p>
        <p>
            Vous avez une suggestion, un bug à signaler ou une autre idée pour
            améliorer ce logiciel ? Allez sur la page du projet sur
            <a href="https://github.com/Revvia/revvia.github.io/">GitHub</a> et
            créez un ticket (issue). Vous pouvez aussi contacter directement
            l’auteur <a href="mailto:fidian@rumkin.com">par e-mail</a>.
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
    'connect.bluetoothUnsupported':
        'Ce navigateur n’a pas de Bluetooth. Utilisez Chrome sur Android, ou Chrome ou Edge sur un ordinateur.',
    'connect.cable': 'Câble USB',
    'connect.cableUnsupported':
        'Ce navigateur ne peut pas utiliser de câbles USB. Utilisez Chrome sur Android, ou Chrome ou Edge sur un ordinateur.',
    'connect.choose':
        'Si le navigateur affiche une liste, choisissez-y votre adaptateur.',
    'connect.general':
        'Connectez un adaptateur au contrôleur, allumez le véhicule, et choisissez. Un câble USB est pour le bus CAN ou pour le connecteur série, selon le câble. Un téléphone avec USB-C a besoin d’un adaptateur USB-C vers USB-A (OTG) pour le câble. L’adaptateur Bluetooth est seulement pour les véhicules où vous pouvez accéder au connecteur série du contrôleur.',
    // Only on iPhones and iPads, when the browser has no Bluetooth
    'connect.iphoneHtml': html`
        <p>
            Sur un iPhone ou un iPad, une de ces apps peut ajouter le Bluetooth.
            Seuls les adaptateurs Bluetooth y fonctionnent, et non le câble USB.
            Personne n’a encore essayé Revvia avec ces apps. Veuillez indiquer
            sur
            <a href="https://github.com/Revvia/revvia.github.io/issues"
                >GitHub</a
            >
            comment cela s’est passé.
        </p>
        <ul>
            <li>
                <a href="https://apps.apple.com/us/app/id1492822055">Bluefy</a>,
                un navigateur séparé, gratuit dans l’App Store  : sa politique
                de confidentialité lui permet de collecter des identifiants
                d’appareil, des données d’utilisation et les noms de domaine des
                sites web. Comme c’est un navigateur séparé, il ne voit que ce
                que vous y ouvrez.
            </li>
            <li>
                <a href="https://apps.apple.com/us/app/id6761301368">beacio</a>,
                une extension pour Safari, gratuite dans l’App Store  : elle
                indique à son éditeur quels sites web utilisent le Bluetooth,
                avec votre adresse IP et un identifiant, et vous ne pouvez pas
                désactiver cela. Autorisez-la seulement pour Revvia, pas pour
                tous les sites web.
            </li>
        </ul>
        <p>
            Les deux viennent d’autres entreprises. Ces apps pourraient lire ce
            que Revvia stocke et modifier ce que Revvia envoie. Les réglages et
            les trajets stockés dans un navigateur ne sont pas dans l’autre.
            Essayez de lire les réglages avant d’en écrire.
        </p>
    `,
    'connect.metacycle':
        'Sondors Metacycle : utilisez le câble USB bleu avec une bande de ruban adhésif noir (CAN). Sa fiche bleue se branche dans votre téléphone ou ordinateur. Ses fils ont besoin d’une deuxième fiche USB pour le port dans le compartiment de rangement, voir ci-dessous. L’adaptateur Bluetooth habituel ne fonctionne pas sur ce port.',
    'connect.otherCable': 'Essayer l’autre méthode USB',
    'connect.otherCableHelp':
        'Le navigateur a deux façons d’utiliser les câbles USB. Celle qui fonctionne dépend du câble et de l’appareil.',
    'connect.show': 'Afficher les réglages et les données en direct',
    'connect.title': 'Connexion',
    'connect.wiring': 'Comment connecter l’adaptateur ?',
    'connect.wiringBluetooth':
        'Pourquoi l’adaptateur Bluetooth habituel ne fonctionne pas',
    'connect.wiringGuides':
        'Les deux pages sont sur le site web Metacyclopedia. Le port USB a le bus CAN, et l’adaptateur Bluetooth habituel n’a qu’une connexion série.',
    'connect.wiringCable': 'Comment câbler le câble USB bleu',
    'connect.wiringHelp':
        'Un câble ou un adaptateur convient soit au bus CAN, soit au connecteur série du contrôleur, pas aux deux. Leur emplacement dépend du véhicule, consultez donc son schéma de câblage. Parfois la fiche convient, et parfois vous devez fabriquer un câble.',
    'connect.wiringMetacycle':
        'Le port USB est dans le compartiment de rangement, où vous pouvez charger un téléphone. La fiche bleue du câble avec une bande de ruban adhésif noir ne va pas dans ce port. Elle se branche dans votre téléphone ou ordinateur. Le port a besoin d’une deuxième fiche, prise sur un câble de données USB avec une fiche USB-A : coupez son autre extrémité, et reliez seulement ses deux fils de données au câble bleu, comme dans le guide ci-dessous. Gardez les fils rouge et noir séparés et isolés. Cette deuxième fiche se branche uniquement dans le port USB de la Metacycle, ne la branchez jamais dans un ordinateur, un téléphone ou un chargeur.',
    'connect.wiringPort':
        'Cela ne peut pas fonctionner si seulement deux fils vont au port USB de votre Metacycle, car ceux-ci servent à l’alimentation. Il faut quatre fils.',
    'connect.wiringSafety':
        'Éteignez d’abord le véhicule, et fabriquez les câbles pendant qu’ils ne sont branchés à rien. D’autres fils et connecteurs du véhicule ont une tension dangereuse : 48 à 96 V, plus avec une batterie pleine, et même quand il est éteint. Ne les touchez pas et ne les débranchez pas.',
    'connect.wiringTitle': 'Sondors Metacycle',
    'connect.which': 'Quel adaptateur ai-je ?',
    'adapter.bluetooth': 'Adaptateur Bluetooth',
    'adapter.bluetoothAlt': 'Petit boîtier avec une fiche',
    'adapter.bluetoothHtml': html`
        <p>Le boîtier est noir ou blanc. Utilisez « Adaptateur Bluetooth ».</p>
        <p>
            Il se connecte au connecteur série du contrôleur et n’a pas de bus
            CAN. Il ne fonctionne donc pas sur le port USB d’une Sondors
            Metacycle.
        </p>
    `,
    'adapter.can': 'Câble USB vers CAN',
    'adapter.canAlt': 'Fiche USB bleue avec du ruban adhésif noir et un câble',
    'adapter.canHtml': html`
        <p>
            Bleu translucide avec une bande de ruban isolant noir. Utilisez
            « Câble USB ».
        </p>
        <p>
            Confirmé avec EM200-2SP. Devrait fonctionner avec EM50-4, EM80GTSP
            (avec CAN), EM100SP, EM150-2SP, EM260SP, SV120 (avec CAN).
        </p>
    `,
    'adapter.blue': 'Câble USB vers série bleu, sans ruban adhésif',
    'adapter.blueAlt': 'Fiche USB bleue avec un câble',
    'adapter.blueHtml': html`
        <p>
            Pas encore pris en charge, mais vous pouvez essayer « Câble USB ».
            Il n’a pas de bus CAN.
        </p>
        <p>
            Pour EM25P, EM30SP, EM50SP LIN, EM50-4 (sans CAN), EM50-6, EM80GTSP
            (sans CAN), SV120 (sans CAN).
        </p>
    `,
    'adapter.black': 'Câble plus ancien, recouvert de ruban adhésif noir',
    'adapter.blackAlt':
        'Fiche USB recouverte de ruban adhésif noir avec un câble',
    'adapter.blackHtml': html`
        <p>
            Pas encore pris en charge, mais vous pouvez essayer « Câble USB ».
            Il devrait avoir le bus CAN.
        </p>
        <p>
            Pour EM50 (EM50S), EM100 (EM100S), EM100-4P, EM150 (EM150SP), EM200
            (EM200SP).
        </p>
    `,

    // Install
    'installPwa.action': 'Installer',
    'installPwa.message': 'Installer sur l’écran d’accueil',

    // Choosing a language. The languages have their own names.
    'language.auto': 'Comme le navigateur ({name})',
    'language.failed':
        'Cette langue n’a pas pu être chargée. Vérifiez la connexion Internet et réessayez.',
    'language.helpHtml': html`
        <p>
            Toutes les langues sauf l’anglais ont été traduites avec l’aide
            d’une machine, et aucun locuteur natif ne les a encore vérifiées. En
            cas de doute, comparez avec le texte anglais. Veuillez signaler les
            erreurs sur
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

    // Settings
    'settings.colors': 'Couleurs',
    'settings.colors.dark': 'Sombre',
    'settings.colors.light': 'Clair',
    'settings.colors.system': 'Automatique',
    'settings.colorsHelp':
        '« Automatique » suit le téléphone ou l’ordinateur. « Clair » est plus facile à lire au soleil.',
    'settings.speed': 'Vitesse et distance',
    'settings.speedHelp':
        'Pour la vitesse GPS et les trajets, en km, m et kg, ou en miles, pieds et livres.',
    'settings.temperature': 'Température',
    'settings.temperatureHelp':
        'Pour les données en direct, les graphiques, les limites et les données en direct enregistrées dans un fichier. Les fichiers de réglages restent toujours en °C, comme dans le logiciel d’origine.',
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
    'updatePwa.waiting.writing':
        'La mise à jour attend que les réglages soient écrits dans le contrôleur.',

    // Welcome page
    'welcome.accept': 'J’accepte ces conditions',
    'welcome.acceptUnsupported': 'J’accepte, continuer sans connexion',
    'welcome.moreHtml': html`
        <p>
            Revvia n’est ni parrainé ni approuvé par Votol. Veuillez envoyer les
            signalements de bugs et les suggestions à la
            <a href="https://github.com/Revvia/revvia.github.io/"
                >page GitHub</a
            >
            ou à <a href="mailto:fidian@rumkin.com">l’auteur</a>.
        </p>
    `,
    'welcome.summary':
        'Affiche et modifie les réglages du contrôleur de moteur Votol de votre véhicule électrique, comme une moto, un scooter ou un kart. Affiche aussi les données en direct. Vous pouvez enregistrer les réglages dans un fichier, ou les écrire dans le contrôleur. Rien n’est jamais écrit sans que vous le demandiez et le confirmiez. De mauvais réglages peuvent rendre un véhicule dangereux ou l’endommager.',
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
        'Ce navigateur n’a ni USB ni Bluetooth pour les pages web, il ne peut donc pas se connecter à un contrôleur. Vous pouvez quand même ouvrir un fichier de réglages et lire à quoi servent les réglages. Pour vous connecter, utilisez Chrome sur Android, ou Chrome ou Edge sur un ordinateur.',
};
