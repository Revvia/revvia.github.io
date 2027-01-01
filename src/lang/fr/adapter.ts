import type { LanguageData } from '../../i18n/languages';

// The French texts of en-us-adapter.ts, in the same order
export const frAdapter: LanguageData = {
    'install.title': 'Installer le firmware de l’adaptateur',
    'install.about': 'À propos de l’adaptateur CAN Bluetooth',
    'install.board':
        'Seulement pour un M5Stack AtomS3-Lite. Revvia refuse la plupart des autres cartes, mais ne peut pas toutes les reconnaître.',
    'install.warning':
        'Branchez seulement l’USB-C, et ne branchez rien d’autre. Ne connectez jamais l’adaptateur au véhicule en même temps.',
    'install.replaces':
        'Cela remplace le programme de l’adaptateur. S’il a un firmware qui fonctionne et que Revvia a installé, les téléphones et ordinateurs restent associés. Sinon, l’adaptateur les oublie, et les étapes après l’installation disent comment les associer à nouveau.',
    'install.unsupported':
        'Ce navigateur ne peut pas installer de firmware. Utilisez Chrome ou Edge sur un ordinateur.',
    'install.before': 'Avant l’installation',
    'install.picture':
        'L’adaptateur sur sa base CAN. Le cercle indique le petit bouton sur le côté.',
    'install.step.unplug':
        'Déconnectez l’adaptateur de tout, y compris du véhicule. Déconnectez de cet ordinateur les autres cartes de ce genre, car le programme de la mauvaise carte pourrait être écrasé.',
    'install.step.plug':
        'Branchez l’adaptateur à cet ordinateur avec un câble USB-C non modifié. N’utilisez jamais celui que vous avez fabriqué pour le véhicule. Certains câbles peuvent seulement charger, et ne fonctionnent pas.',
    'install.step.hold':
        'Maintenez appuyé le petit bouton sur le côté pendant environ 2 secondes, jusqu’à ce qu’une lumière verte s’allume. Relâchez-le ensuite. La lumière s’éteint à nouveau.',
    'install.step.choose':
        'Appuyez sur « Installer », et choisissez l’adaptateur dans la liste. Il s’appelle généralement « USB JTAG/serial debug unit ».',
    'install.start': 'Installer',
    'install.again': 'Installer à nouveau',
    'install.cancelled':
        'Rien n’a été choisi. Si la liste était vide, utilisez un autre câble USB-C capable de transmettre des données, ou un autre port USB. Ensuite, maintenez à nouveau appuyé le bouton sur le côté jusqu’à ce que la lumière verte s’allume.',
    'install.keepConnected':
        'Ne débranchez pas l’adaptateur, et laissez cette page ouverte.',
    'install.state.loading':
        'Chargement et vérification du fichier du firmware',
    'install.state.connecting': 'Connexion à l’adaptateur',
    'install.state.checking': 'Vérification qu’il s’agit de la bonne carte',
    'install.state.writing': 'Installation',
    'install.state.verifying': 'Comparaison de ce qui a été installé',
    'install.state.restarting': 'Redémarrage de l’adaptateur',
    'install.state.done':
        'Le firmware est sur l’adaptateur, et a été relu pour le vérifier.',
    'install.done': 'Installé',
    'install.after.press':
        'Appuyez une fois, brièvement, sur le petit bouton sur le côté. Cela démarre le nouveau firmware. La lumière peut rester éteinte jusque-là.',
    'install.after.base':
        'Débranchez l’USB-C. Si l’adaptateur n’est pas sur sa base CAN, mettez-le dessus. Rebranchez ensuite l’USB-C.',
    'install.after.light':
        'Il fonctionne quand la lumière pulse lentement en bleu. Si elle reste éteinte, installez à nouveau. Une longue lumière rouge avec de courtes pauses signifie que le matériel CAN n’a pas démarré. Dans ce cas, ne connectez pas l’adaptateur au véhicule.',
    'install.after.pair':
        'Pour le Bluetooth, associez chaque téléphone ou ordinateur, l’un après l’autre. S’il était associé auparavant, supprimez d’abord « Revvia CAN Bridge » dans ses réglages Bluetooth. Sur cet appareil, ouvrez la page « Capture » et choisissez « Adaptateur CAN Bluetooth ». Maintenez ensuite appuyé le grand bouton sur le dessus de l’adaptateur pendant 3 secondes jusqu’à ce qu’il clignote en cyan, puis relâchez-le. Dans les 60 secondes, appuyez sur « Démarrer l’enregistrement » et autorisez l’association.',
    'install.after.paired':
        'Les téléphones et ordinateurs associés auparavant le sont toujours. Ils peuvent maintenant aussi lire et écrire les réglages d’un contrôleur Votol. Pour associer un nouvel appareil, maintenez appuyé le grand bouton du dessus pendant 3 secondes jusqu’à ce qu’il clignote en cyan, relâchez-le, et connectez-vous dans les 60 secondes. Pour que l’adaptateur les oublie tous, maintenez appuyé le grand bouton du dessus pendant 10 secondes, jusqu’à ce qu’il devienne blanc.',
    'install.after.use':
        'Utilisez-le sur la page « Capture » pour enregistrer. Pour les réglages d’un contrôleur Votol, appuyez sur « Adaptateur Bluetooth » ou « Adaptateur USB » sur la page « Connexion ». Il ne peut pas enregistrer et gérer les réglages en même temps.',

    'problem.firmwareDamaged':
        'Le fichier du firmware ne correspond pas à cette version de Revvia, donc rien n’a été installé. Si Revvia propose une mise à jour, installez-la. Réessayez ensuite.',
    'problem.firmwareMissing':
        'Le firmware n’a pas pu être chargé, donc rien n’a été installé. Vérifiez la connexion Internet. Si Revvia propose une mise à jour, installez-la. Réessayez ensuite.',
    'problem.installConnect':
        'L’adaptateur ne répond pas. Cette tentative n’y a rien modifié. Débranchez-le, rebranchez-le, maintenez appuyé le bouton sur le côté jusqu’à ce que la lumière verte s’allume, et réessayez.',
    'problem.installIncomplete':
        'L’installation ne s’est pas terminée, donc l’adaptateur ne fonctionne pas maintenant. Cela peut être réparé : débranchez-le, rebranchez-le, maintenez appuyé le bouton sur le côté jusqu’à ce que la lumière verte s’allume, et installez à nouveau.',
    'problem.installForSettings':
        'L’adaptateur est connecté pour les réglages. Déconnectez-le sur la page « Connexion » avant d’installer.',
    'problem.installInUse':
        'L’adaptateur n’a pas pu être ouvert, donc rien n’y a été modifié. Fermez les autres programmes et onglets qui l’utilisent. Débranchez-le ensuite, rebranchez-le, et attendez une minute. Pour Linux, voir « Par où commencer ? ».',
    'problem.installOtherBoard':
        'Cela ne semble pas être un M5Stack AtomS3-Lite, ou la carte est verrouillée. Rien n’y a été modifié. Si c’en est un, débranchez-le et réessayez. Si ce n’en est pas un, débranchez la carte et rebranchez-la pour démarrer son propre programme.',
    'problem.installOtherDevice':
        'C’est un autre appareil, donc rien n’y a été modifié. Choisissez l’adaptateur dans la liste.',
    'problem.installRecording':
        'Un enregistrement est en cours. Arrêtez-le avant d’installer.',
};
