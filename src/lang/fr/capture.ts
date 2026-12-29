import { html } from 'fudgel';
import type { LanguageData } from '../../i18n/languages';

// The French texts of en-us-capture.ts, in the same order
export const frCapture: LanguageData = {
    'capture.title': 'Capture',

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
    'capture.bitRateHelp': 'Commencez par 250.',
    'capture.safetyHtml': html`
        <p>
            ⚠ En roulant, ne branchez jamais l’adaptateur et ne le réinitialisez
            jamais. Désactivez sa résistance de terminaison (120 ohms).
        </p>
    `,

    // Recording
    'capture.start': 'Démarrer l’enregistrement',
    'capture.stop': 'Arrêter l’enregistrement',
    'capture.connecting': 'Connexion à l’adaptateur',
    'capture.connectingHelp':
        'Choisissez votre adaptateur dans la liste. Si le téléphone demande s’il faut l’associer, autorisez-le.',
    'capture.question': 'Cet adaptateur peut perturber le véhicule',
    'capture.questionHtml': html`
        <p>
            Il confirme la réception des messages des autres. À une mauvaise
            vitesse, il perturbe le bus CAN : des parties du véhicule peuvent
            signaler des erreurs, ou cesser de fonctionner jusqu’à ce que le
            véhicule soit éteint et rallumé. Un mauvais adaptateur peut aussi
            faire cela à la bonne vitesse.
        </p>
        <p>
            Si le véhicule affiche une erreur, arrêtez l’enregistrement,
            débranchez l’adaptateur de l’ordinateur, et éteignez puis rallumez
            le véhicule. Débranchez-le aussi si cette page plante ou est
            rechargée, ou si l’adaptateur ne répond plus. Il peut rester actif
            sans Revvia.
        </p>
        <p>
            Il n’est pas encore actif. Si vous n’en avez pas la certitude,
            annulez.
        </p>
    `,
    'capture.questionParked':
        'Le véhicule est stationné, et le reste pendant l’enregistrement.',
    'capture.questionSpeed':
        'J’ai vérifié : le bus CAN de ce véhicule a une vitesse de {count} kbit/s.',
    'capture.questionAgree': 'Enregistrer avec cet adaptateur',
    'capture.stopping':
        'Stockage des dernières trames. Cela peut prendre quelques secondes.',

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
    'capture.neverReceived':
        'Rien n’est reçu. Le véhicule est-il allumé ? CAN H et CAN L sont-ils connectés, et pas inversés ? Si tout cela est correct, essayez une autre vitesse.',
    'capture.neverReceivedSpeed':
        'Rien n’est reçu. C’est normal tant que le véhicule est éteint. S’il est allumé, arrêtez maintenant et débranchez l’adaptateur de l’ordinateur : la vitesse est probablement mauvaise, et il perturbe le bus CAN. N’essayez pas d’autres vitesses. Vérifiez d’abord CAN H et CAN L.',
    'capture.nothingNow':
        'Rien n’est reçu en ce moment. Si le véhicule est allumé, arrêtez, rebranchez l’adaptateur pendant que le véhicule est stationné, et démarrez un autre enregistrement.',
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
        'Appuyez sur « Repère » quand quelque chose se passe, par exemple quand vous serrez le frein.',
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
    'capture.stepHelp.quiet':
        'Déconnectez Revvia du contrôleur. Laissez le véhicule allumé et stationné, et ne touchez à rien pendant une minute.',
    'capture.step.actions': 'Frein, mode et batterie',
    'capture.stepHelp.actions':
        'Une chose à la fois : appuyez à ce moment-là sur son bouton, puis attendez quelques secondes. Gardez le frein serré un moment. Écrivez le niveau de la batterie dans la note.',
    'capture.quickMark.brake': 'Frein',
    'capture.quickMark.mode': 'Mode changé',
    'capture.quickMark.battery': 'Niveau de batterie',
    'capture.step.settings': 'Lire les réglages',
    'capture.stepHelp.settings':
        'Relit les réglages. Nécessite le contrôleur avec son propre adaptateur.',
    'capture.step.live': 'Données en direct',
    'capture.stepHelp.live':
        'Lit des données en direct pendant une minute, pour comparer des valeurs connues. Nécessite le contrôleur avec son propre adaptateur.',
    'capture.step.program': 'Un autre programme',
    'capture.stepHelp.program':
        'Par exemple un téléversement de firmware. Démarrez juste avant, et terminez quand c’est fini.',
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
    'capture.emptyHelpSpeed':
        'Débranchez l’adaptateur de l’ordinateur, puis vérifiez les fils et que le véhicule est allumé. N’essayez pas d’autres vitesses avec cet adaptateur : une mauvaise vitesse perturbe le bus CAN. Si quelque chose dans le véhicule ne fonctionne pas maintenant, éteignez-le et rallumez-le.',
    'capture.notesFirst':
        'Écrivez ci-dessous ce qui s’est passé à chaque repère, puis enregistrez le fichier.',
    'capture.share':
        'Pour aider, enregistrez le fichier et envoyez-le à l’auteur (voir « À propos »).',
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
    'capture.unfinished':
        'L’enregistrement du {date}, {time} a été coupé. Il est stocké jusqu’à {end}.',
    'capture.unfinishedUsb':
        'Si l’adaptateur USB CAN est encore branché, débranchez-le maintenant de l’ordinateur. Il est peut-être resté actif sur le bus CAN sans Revvia.',
    'capture.keep': 'Le garder',
    'capture.save': 'Enregistrer le fichier',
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
    'capture.changedSinceExport':
        'Vous ne l’avez pas enregistré dans un fichier depuis la dernière modification.',

    // Help
    'capture.private':
        'Avant de partager un fichier : il contient tous les messages du véhicule, vos notes, peut-être des réglages, et avec un téléversement enregistré, le firmware.',
};
