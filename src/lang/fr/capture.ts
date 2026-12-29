import { html } from 'fudgel';
import type { LanguageData } from '../../i18n/languages';

// The French texts of en-us-capture.ts, in the same order
export const frCapture: LanguageData = {
    'capture.title': 'Capture',
    'capture.contentsHtml': html` <p>
        Le fichier de capture contient tout ce qui vient de l’adaptateur CAN, de
        l’autre adaptateur connecté, et du GPS si vous l’activez ici ou pour un
        trajet. Il n’est <b>pas</b> envoyé automatiquement où que ce soit.
    </p>`,

    // Choices
    'capture.adapter': 'Adaptateur',
    'capture.source.bluetooth': 'Adaptateur CAN Bluetooth',
    'capture.source.usb': 'Adaptateur USB CAN avec candleLight',
    'capture.source.usbSerial': 'Adaptateur USB CAN comme port série',
    'capture.unsupported.bluetooth': 'Ce navigateur n’a pas de Bluetooth.',
    'capture.unsupported.usb':
        'Ce navigateur ne peut pas utiliser d’appareils USB.',
    'capture.unsupported.usbSerial':
        'Ce navigateur ne peut pas utiliser de ports série.',
    'capture.bitRate': 'Vitesse du bus CAN',
    'capture.kbit': '{count} kbit/s',
    'capture.safety': 'N’utilisez pas le téléphone en roulant.',

    // Recording
    'capture.start': 'Démarrer l’enregistrement',
    'capture.stop': 'Arrêter l’enregistrement',
    'capture.connecting': 'Connexion à l’adaptateur',
    'capture.connectingHelp':
        'Choisissez votre adaptateur dans la liste. Si le téléphone demande s’il faut l’associer, autorisez-le.',
    'capture.question':
        'Cet adaptateur participe au bus CAN. Si la vitesse du bus n’est pas vraiment de {count} kbit/s, des parties du véhicule peuvent cesser de fonctionner jusqu’à ce que le véhicule soit éteint et rallumé.',
    'capture.continue': 'Continuer',
    'capture.stopping':
        'Stockage des dernières trames. Cela peut prendre quelques secondes.',
    // In the bar below every page, so these are short
    'capture.bar.recording': 'Enregistrement CAN',
    'capture.bar.stopping': 'Récupération des dernières trames',
    'capture.bar.disconnected': 'Adaptateur déconnecté',
    'capture.bar.errors': 'Seulement des erreurs, mauvaise vitesse ?',
    'capture.bar.quiet': 'Rien reçu',
    'capture.bar.wrongSpeed':
        'Rien n’est reçu. Arrêtez l’enregistrement si le véhicule est allumé',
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
    'capture.live': 'Données en direct',
    'capture.positions': 'Positions',
    'capture.missingUnknown': '{count}, peut-être plus',
    'capture.neverReceived':
        'Rien n’est reçu. Le véhicule est-il allumé ? CAN H et CAN L sont-ils connectés, et pas inversés ? Si tout cela est correct, essayez une autre vitesse.',
    'capture.neverReceivedSpeed':
        'Rien n’est reçu. Si le véhicule est allumé, arrêtez l’enregistrement et débranchez l’adaptateur de l’ordinateur : la vitesse est probablement mauvaise, et cela perturbe le bus CAN.',
    'capture.nothingNow':
        'Rien n’est reçu en ce moment. Si le véhicule est allumé, arrêtez l’enregistrement, rebranchez l’adaptateur et démarrez un autre enregistrement.',
    'capture.busErrors':
        'Seules des erreurs sont reçues. La vitesse est probablement mauvaise. Arrêtez, et essayez-en une autre.',
    'capture.interrupted':
        'L’adaptateur est déconnecté. Tentative de reconnexion. Rapprochez-vous, et vérifiez son alimentation.',
    'capture.lowSpace':
        'Cet appareil est presque plein. L’enregistrement se termine quand il est plein.',
    'capture.warning.lost':
        'Des trames manquent, car l’adaptateur ou la connexion étaient trop lents.',
    'capture.warning.lostUnknown':
        'Des trames manquent, et personne ne sait combien.',
    'capture.warning.damaged':
        'Certains messages de l’adaptateur n’ont pas pu être lus, donc des trames peuvent manquer.',
    'capture.warning.interrupted':
        'La connexion à l’adaptateur a été interrompue, donc des trames peuvent manquer.',
    'capture.warning.background':
        'Cette page a été en arrière-plan, donc des trames peuvent manquer.',

    // Marks
    'capture.mark': 'Repère',
    'capture.markKey': 'Alt+M',
    'capture.marks': 'Repères',
    'capture.marksHelp':
        'Appuyez sur « Repère » quand quelque chose se passe, par exemple quand vous actionnez le frein.',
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

    // Also recorded
    'capture.gps': 'Enregistrer les positions GPS',
    'capture.connect':
        'Connecter le contrôleur pour enregistrer aussi ses données en direct',

    // Scripts: what to do for each mark
    'capture.script': 'Scénario',
    'capture.script.none': 'Aucun, seulement numéroter les repères',
    'capture.script.brakes': 'Freins',
    'capture.script.switches': 'Feux et commandes',
    'capture.script.gears': 'Niveaux de vitesse',
    'capture.script.own': 'Le mien',
    'capture.ownScript': 'Votre scénario, une ligne par repère',
    'capture.scriptHelp':
        'Faites ce que dit la ligne, appuyez sur « Repère » et attendez 2 secondes.',
    'capture.scriptAgain': 'Recommencer',
    'capture.scriptDone': 'Le scénario est terminé.',
    'capture.back': 'Précédent',
    'capture.skip': 'Passer',
    'capture.line.frontOn': 'Actionnez le frein avant',
    'capture.line.frontOff': 'Relâchez le frein avant',
    'capture.line.rearOn': 'Actionnez le frein arrière',
    'capture.line.rearOff': 'Relâchez le frein arrière',
    'capture.line.lightOn': 'Allumez l’éclairage',
    'capture.line.lightOff': 'Éteignez l’éclairage',
    'capture.line.leftOn': 'Allumez le clignotant gauche',
    'capture.line.leftOff': 'Éteignez le clignotant gauche',
    'capture.line.rightOn': 'Allumez le clignotant droit',
    'capture.line.rightOff': 'Éteignez le clignotant droit',
    'capture.line.hornOn': 'Appuyez sur le klaxon',
    'capture.line.hornOff': 'Relâchez le klaxon',
    'capture.line.standDown': 'Abaissez la béquille latérale',
    'capture.line.standUp': 'Relevez la béquille latérale',
    'capture.line.gearLow': 'Passez au niveau de vitesse bas',
    'capture.line.gearMid': 'Passez au niveau de vitesse moyen',
    'capture.line.gearHigh': 'Passez au niveau de vitesse haut',
    'capture.line.reverseOn': 'Activez la marche arrière',
    'capture.line.reverseOff': 'Désactivez la marche arrière',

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
    'capture.emptyHelpSpeed':
        'Débranchez l’adaptateur de l’ordinateur, puis vérifiez les fils et la vitesse. Si quelque chose dans le véhicule ne fonctionne pas maintenant, éteignez le véhicule et rallumez-le.',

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
    'capture.unfinished':
        'L’enregistrement du {date}, {time} a été coupé. Il est stocké jusqu’à {end}.',
    'capture.unfinishedUsb':
        'Si l’adaptateur USB CAN est encore branché, débranchez-le maintenant de l’ordinateur. Il est peut-être resté actif sur le bus CAN sans Revvia.',
    'capture.save': 'Enregistrer le fichier',
    'capture.saveWith': 'Enregistrer le fichier avec positions',
    'capture.saveWithout': 'Enregistrer le fichier sans positions',
    'capture.positionsHelp':
        'Cet enregistrement contient des positions GPS, qui peuvent montrer où vous habitez.',
    'capture.saving': 'Préparation du fichier : {percent} %',
    'capture.saveFailed': 'Le fichier n’a pas pu être préparé.',
    'capture.saveIncomplete':
        'Le fichier a été enregistré, mais le navigateur n’a pas pu lire toutes les trames. Le fichier indique combien il en manque.',
    'capture.showMarks': 'Repères et notes',
    'capture.delete': 'Supprimer',
    'capture.deleteQuestion':
        'Supprimer cet enregistrement de cet appareil ? Cela ne peut pas être annulé. Les fichiers que vous avez enregistrés restent.',
    'capture.deleteDetails': '{date}, {time}, {duration}, {frames} trames',
    'capture.deleteDetails#frames.one':
        '{date}, {time}, {duration}, {frames} trame',
    'capture.deleteAll': 'Supprimer tous les enregistrements',
    'capture.deleteAllQuestion':
        'Supprimer tous ces enregistrements de cet appareil ? Cela ne peut pas être annulé. Les fichiers enregistrés restent, et un enregistrement encore en cours aussi.',
    'capture.deleteAllDetails':
        'Enregistrements : {count}. Pas enregistrés dans un fichier, ou modifiés depuis : {unsaved}.',
    'capture.deletingAll': 'Suppression des enregistrements',
    'capture.notExported': 'Vous ne l’avez pas enregistré dans un fichier.',
    'capture.exportedPart':
        'Vous l’avez seulement enregistré dans un fichier sans positions.',
    'capture.changedSinceExport':
        'Vous ne l’avez pas enregistré dans un fichier depuis la dernière modification.',
    'capture.private':
        'Un fichier contient tous les messages du véhicule, vos notes, et peut-être des réglages et du firmware.',
};
