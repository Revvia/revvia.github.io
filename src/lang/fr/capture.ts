import type { LanguageData } from '../../i18n/languages';

// The French texts of en-us-capture.ts, in the same order
export const frCapture: LanguageData = {
    'capture.title': 'Capture',

    // Choices
    'capture.adapter': 'Adaptateur',
    'capture.source.bluetooth': 'Adaptateur CAN Bluetooth',
    'capture.source.usb': 'Adaptateur USB CAN avec candleLight',
    'capture.source.usbSerial': 'Adaptateur USB CAN comme port série',
    'capture.bitRate': 'Vitesse du bus CAN',
    'capture.kbit': '{count} kbit/s',

    // Recording
    'capture.start': 'Démarrer l’enregistrement',
    'capture.stop': 'Arrêter l’enregistrement',
    'capture.connecting': 'Connexion à l’adaptateur',
    'capture.questionParked':
        'Le véhicule est stationné, et le reste pendant l’enregistrement.',
    'capture.questionAgree': 'Enregistrer avec cet adaptateur',
    // In the bar below every page, so these are short
    'capture.bar.recording': 'Enregistrement CAN',
    'capture.bar.stopping': 'Récupération des dernières trames',
    'capture.bar.disconnected': 'Adaptateur déconnecté',
    'capture.bar.errors': 'Seulement des erreurs, mauvaise vitesse ?',
    'capture.bar.quiet': 'Rien reçu',
    'capture.bar.wrongSpeed':
        'Rien n’est reçu. Arrêtez si le véhicule est allumé',
    'capture.bar.space': 'Peu d’espace restant',
    'capture.bar.lost': 'Trames manquantes',
    'capture.bar.maybe': 'Trames peut-être manquantes',
    'capture.bar.ended':
        'L’enregistrement s’est terminé à cause d’un problème.',
    'capture.bar.notStarted': 'L’enregistrement n’a pas démarré.',
    'capture.bar.cutOff': 'Un enregistrement a été coupé.',
    'capture.bar.cutOffUsb':
        'Un enregistrement a été coupé. Débranchez l’adaptateur USB CAN',
    'capture.bar.show': 'Afficher',
    // For screen readers
    'capture.announce.stored': 'Enregistrement stocké',
    'capture.announce.empty': 'Rien n’a été reçu. L’enregistrement est vide.',
    'capture.announce.short':
        'L’enregistrement s’est terminé à cause d’un problème.',
    'capture.time': 'Temps',
    'capture.frames': 'Trames',
    'capture.rate': 'Par seconde',
    'capture.missing': 'Manquantes',
    'capture.missingUnknown': '{count}, peut-être plus',
    'capture.busErrors':
        'Seules des erreurs sont reçues. La vitesse est probablement mauvaise. Arrêtez, et essayez-en une autre.',
    'capture.warning.damaged':
        'Certains messages de l’adaptateur n’ont pas pu être lus, donc des trames peuvent manquer.',

    // Marks
    'capture.mark': 'Repère',
    'capture.markKey': 'Alt+M',
    'capture.marks': 'Repères',
    'capture.markSet': 'Repère {mark} à {time}',
    'capture.markTitle': 'Repère {mark}',
    'capture.markTime': '{time} ({passed} après le début)',
    'capture.markNote': 'Note pour le repère {mark}',
    'capture.notePlaceholder': 'Que s’est-il passé ?',
    'capture.undo': 'Annuler',
    'capture.undoMark': 'Annuler le repère {mark}',
    'capture.undone': 'Annulé',
    'capture.restore': 'Rétablir',
    'capture.restoreMark': 'Rétablir le repère {mark}',

    // Guided steps
    'capture.steps': 'Étapes guidées',
    'capture.step.quiet': 'Minute calme',
    'capture.step.actions': 'Frein, mode et batterie',
    'capture.quickMark.brake': 'Frein',
    'capture.quickMark.mode': 'Mode changé',
    'capture.quickMark.battery': 'Niveau de batterie',
    'capture.step.settings': 'Lire les réglages',
    'capture.step.live': 'Données en direct',
    'capture.step.program': 'Un autre programme',
    'capture.stepStartButton': 'Démarrer',
    'capture.stepEndButton': 'Terminer',
    'capture.stepRunning': 'En cours',
    'capture.stepLeft': 'Secondes restantes : {count}',
    'capture.stepConnect': 'Connecter le contrôleur',
    'capture.stepDisconnect': 'Déconnecter le contrôleur',
    'capture.notQuiet':
        'Le contrôleur est connecté, donc ce n’est pas calme. Déconnectez-le d’abord.',

    // The recording that just ended
    'capture.result.stored':
        'Enregistrement stocké : {duration}, {frames} trames',
    'capture.result.stored#frames.one':
        'Enregistrement stocké : {duration}, {frames} trame',
    'capture.result.short':
        'L’enregistrement s’est terminé trop tôt. Stocké : {duration}, {frames} trames',
    'capture.result.short#frames.one':
        'L’enregistrement s’est terminé trop tôt. Stocké : {duration}, {frames} trame',
    'capture.result.empty':
        'Rien n’a été reçu, cet enregistrement est donc vide.',
    'capture.emptyHelp':
        'Vérifiez que le véhicule est allumé et que les fils sont connectés, ou essayez une autre vitesse.',
    'capture.notesFirst':
        'Écrivez ci-dessous ce qui s’est passé à chaque repère, puis enregistrez le fichier.',
    'capture.another': 'Un autre enregistrement',

    // Stored recordings
    'capture.recordings': 'Enregistrements sur cet appareil',
    'capture.noRecordings': 'Il n’y a pas encore d’enregistrements.',
    'capture.recordingFrom': '{date}, {time}',
    'capture.recordingDetails': '{duration}, {frames} trames, {size}',
    'capture.recordingDetails#frames.one': '{duration}, {frames} trame, {size}',
    'capture.megabytes': '{count} Mo',
    'capture.space':
        'Les enregistrements utilisent {used}. Il y a encore de la place pour environ {left}.',
    'capture.spaceUnknown': 'Les enregistrements utilisent {used}.',
    'capture.inOtherTab': 'En cours d’enregistrement dans un autre onglet',
    'capture.cutOff': 'La fin manque.',
    'capture.unfinishedUsb':
        'Si l’adaptateur USB CAN est encore branché, débranchez-le maintenant de l’ordinateur. Il est peut-être resté actif sur le bus CAN sans Revvia.',
    'capture.keep': 'Le garder',
    'capture.save': 'Enregistrer le fichier',
    'capture.saving': 'Préparation du fichier : {percent} %',
    'capture.saveFailed': 'Le fichier n’a pas pu être préparé.',
    'capture.showMarks': 'Repères et notes',
    'capture.delete': 'Supprimer',
    'capture.deleteQuestion':
        'Supprimer cet enregistrement de cet appareil ? Cela ne peut pas être annulé. Les fichiers que vous avez enregistrés restent.',
    'capture.deleteDetails': '{date}, {time}, {duration}, {frames} trames',
    'capture.deleteDetails#frames.one':
        '{date}, {time}, {duration}, {frames} trame',
    'capture.notExported': 'Vous ne l’avez pas enregistré dans un fichier.',
    'capture.changedSinceExport':
        'Vous ne l’avez pas enregistré dans un fichier depuis la dernière modification.',

    // Help
};
