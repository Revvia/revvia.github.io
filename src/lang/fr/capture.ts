import { html } from 'fudgel';
import type { LanguageData } from '../../i18n/languages';

// The French texts of en-us-capture.ts, in the same order
export const frCapture: LanguageData = {
    'capture.title': 'Capture',
    'capture.intro':
        'Enregistre dans un fichier les messages du bus CAN du véhicule, pour découvrir ce qu’ils signifient. Il faut pour cela un deuxième adaptateur qui écoute. Le contrôleur peut être connecté en même temps avec son propre câble, mais ce n’est pas obligatoire.',
    'capture.notReport':
        'Pour les problèmes avec Revvia, utilisez plutôt le rapport de problème dans l’onglet « Fichier » de la page du contrôleur.',

    // Choices
    'capture.adapter': 'Adaptateur',
    'capture.source.bluetooth': 'Adaptateur CAN Bluetooth',
    'capture.source.usb': 'Adaptateur USB CAN avec candleLight',
    'capture.source.usbSerial': 'Adaptateur USB CAN comme port série',
    'capture.sourceHelp.bluetooth':
        'L’adaptateur fait maison avec le logiciel Revvia Adapter, nommé « BLE Adapter ». La première fois, maintenez son grand bouton appuyé pendant 3 secondes jusqu’à ce qu’il clignote en cyan. Démarrez ensuite dans les 60 secondes et autorisez l’association. L’adaptateur Bluetooth habituel pour le connecteur série ne fonctionne pas ici.',
    'capture.sourceHelp.usb':
        'Un adaptateur avec le logiciel candleLight (gs_usb), sur un ordinateur. Si le vôtre n’est pas dans la liste affichée par le navigateur, fermez la liste et choisissez celui qui est un port série. Le câble USB bleu pour le contrôleur ne fonctionne pas ici.',
    'capture.sourceHelp.usbSerial':
        'Un CANable 2 qui apparaît comme un port série, sur un ordinateur. Le logiciel avec lequel il est souvent vendu ne se contente pas d’écouter. Il confirme la réception des messages des autres. Si le vôtre l’a, Revvia vous pose la question avant de démarrer. Avec le logiciel CANable 2.5, il écoute seulement. Voir « Logiciel pour un CANable 2 » ci-dessous. Si le vôtre n’est pas dans la liste affichée par le navigateur, fermez la liste et choisissez celui avec candleLight. Le câble USB bleu pour le contrôleur ne fonctionne pas ici.',
    'capture.unsupported.bluetooth':
        'Ce navigateur n’a pas de Bluetooth. Utilisez Chrome sur Android, ou Chrome ou Edge sur un ordinateur.',
    'capture.unsupported.usb':
        'Ce navigateur ne peut pas utiliser d’appareils USB. Utilisez Chrome ou Edge sur un ordinateur.',
    'capture.unsupported.usbSerial':
        'Ce navigateur ne peut pas utiliser de ports série. Utilisez Chrome ou Edge sur un ordinateur.',
    'capture.bitRate': 'Vitesse du bus CAN',
    'capture.kbit': '{count} kbit/s',
    'capture.bitRateHelp':
        'Commencez par 250. Par exemple, des propriétaires de la Sondors Metacycle indiquent 250.',
    'capture.safety': 'Avant de le connecter',
    'capture.safetyHtml': html`
        <ul>
            <li>
                Connectez l’adaptateur seulement quand le véhicule est
                stationné. Ne le branchez jamais et ne le réinitialisez jamais
                en roulant.
            </li>
            <li>
                Désactivez la résistance de terminaison de l’adaptateur (120
                ohms, souvent un petit interrupteur ou un cavalier). Le véhicule
                a la sienne.
            </li>
            <li>
                Revvia n’envoie jamais de messages sur le bus CAN avec
                l’adaptateur. L’adaptateur écoute seulement, avec une
                exception : un CANable 2 avec le logiciel avec lequel il est
                souvent vendu confirme aussi la réception des messages des
                autres. Revvia le remarque et vous pose d’abord la question.
                L’adaptateur Bluetooth confirme qu’il écoute seulement, sinon
                Revvia ne démarre pas. Tout autre adaptateur USB qui est un port
                série doit aussi le dire, mais Revvia ne peut pas vérifier son
                matériel. Un adaptateur avec candleLight reçoit toujours l’ordre
                d’écouter seulement, mais il ne peut pas confirmer qu’il le
                fait.
            </li>
        </ul>
    `,

    // Recording
    'capture.start': 'Démarrer l’enregistrement',
    'capture.stop': 'Arrêter l’enregistrement',
    'capture.connecting': 'Connexion à l’adaptateur',
    'capture.connectingHelp':
        'Si le navigateur affiche une liste, choisissez-y votre adaptateur. Si le téléphone demande s’il faut l’associer, autorisez-le.',
    'capture.question': 'Cet adaptateur ne se contente pas d’écouter',
    'capture.questionHtml': html`
        <p>
            Le logiciel de cet adaptateur ignore la commande d’écouter
            seulement. Il confirme la réception des messages sur le bus CAN,
            comme tout autre appareil qui s’y trouve. Il n’envoie aucun message
            de lui-même, et Revvia n’en envoie aucun avec lui.
        </p>
        <p>
            À une mauvaise vitesse, il perturbe le bus CAN du véhicule. Des
            parties du véhicule peuvent alors signaler des erreurs, ou cesser de
            fonctionner jusqu’à ce que le véhicule soit éteint et rallumé. Son
            horloge n’est pas très exacte, donc il peut aussi perturber des
            messages à la bonne vitesse. Avec un mauvais adaptateur, cela peut
            se produire encore et encore.
        </p>
        <p>
            Si le véhicule affiche une erreur, arrêtez l’enregistrement,
            débranchez l’adaptateur de l’ordinateur, puis éteignez et rallumez
            le véhicule. Débranchez aussi l’adaptateur si cette page plante ou
            est rechargée, ou si l’adaptateur ne répond plus. Il peut rester
            actif sur le bus CAN sans Revvia.
        </p>
        <p>
            L’adaptateur n’est pas encore actif sur le bus CAN. En cas de doute,
            annulez. Avec un autre logiciel, il écoute seulement. C’est
            facultatif, voir « Logiciel pour un CANable 2 » sur cette page.
        </p>
    `,
    'capture.questionParked':
        'Le véhicule est stationné, et le reste pendant l’enregistrement.',
    'capture.questionSpeed':
        '{count} kbit/s est la bonne vitesse pour le bus CAN de ce véhicule.',
    'capture.questionAgree': 'Enregistrer avec cet adaptateur',
    'capture.stopping':
        'Récupération des dernières trames de l’adaptateur et stockage. Cela peut prendre quelques secondes.',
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
        'Rien n’est reçu. Le véhicule est-il allumé ? CAN H et CAN L sont-ils connectés, et pas inversés ? Si tout est correct, essayez une autre vitesse.',
    'capture.neverReceivedSpeed':
        'Rien n’est reçu. C’est normal tant que le véhicule est encore éteint. S’il est allumé et que rien n’arrive toujours, arrêtez maintenant et débranchez l’adaptateur de l’ordinateur. La vitesse est probablement mauvaise, et dans ce cas, cet adaptateur perturbe le bus CAN. Il ne peut pas le signaler. N’essayez pas d’autres vitesses avec lui. Avant un autre enregistrement, vérifiez que CAN H et CAN L sont connectés et ne sont pas inversés.',
    'capture.nothingNow':
        'Rien n’est reçu en ce moment. Le véhicule est-il toujours allumé ? Si oui, arrêtez, rebranchez l’adaptateur pendant que le véhicule est stationné, et démarrez un autre enregistrement.',
    'capture.busErrors':
        'Seules des erreurs sont reçues. La vitesse est probablement mauvaise. Arrêtez, et essayez-en une autre.',
    'capture.interrupted':
        'L’adaptateur est déconnecté. Tentative de reconnexion. Rapprochez-vous, et vérifiez que l’adaptateur est alimenté.',
    'capture.lowSpace':
        'Il reste peu d’espace sur cet appareil. L’enregistrement se termine quand il est plein.',
    'capture.warning.lost':
        'Des trames manquent dans cet enregistrement, car l’adaptateur ou la connexion étaient trop lents.',
    'capture.warning.lostUnknown':
        'Des trames manquent dans cet enregistrement, et personne ne sait combien.',
    'capture.warning.damaged':
        'Certains messages de l’adaptateur n’ont pas pu être lus, donc des trames peuvent manquer.',
    'capture.warning.interrupted':
        'La connexion à l’adaptateur a été interrompue pendant un moment, donc des trames peuvent manquer.',
    'capture.warning.background':
        'Cette page a été en arrière-plan pendant un moment, donc des trames peuvent manquer. Gardez-la ouverte pendant l’enregistrement.',

    // Marks
    'capture.mark': 'Repère',
    'capture.markKey': 'Alt+M',
    'capture.marks': 'Repères',
    'capture.marksHelp':
        'Appuyez sur « Repère » au moment où quelque chose se passe, par exemple quand vous serrez le frein. Vous pourrez noter plus tard ce que c’était.',
    'capture.markSet': 'Repère {mark} à {time}',
    'capture.markTitle': 'Repère {mark}',
    'capture.markTime': '{time} ({passed} après le début)',
    'capture.markNote': 'Note pour le repère {mark}',
    'capture.noMarks': 'Il n’y a pas encore de repères.',
    'capture.notePlaceholder': 'Que s’est-il passé ?',
    'capture.undo': 'Annuler',
    'capture.undoMark': 'Annuler le repère {mark}',
    'capture.undone': 'Annulé',
    'capture.restore': 'Rétablir',
    'capture.restoreMark': 'Rétablir le repère {mark}',

    // Guided steps
    'capture.steps': 'Étapes guidées',
    'capture.stepsHelp':
        'Elles sont facultatives. Chacune place un repère à son début et à sa fin.',
    'capture.step.quiet': 'Minute calme',
    'capture.stepHelp.quiet':
        'Seul l’adaptateur est connecté, et pas le câble du contrôleur. Le véhicule est allumé et stationné. Ne touchez à rien pendant une minute. Cela montre ce qui est envoyé sans être demandé.',
    'capture.step.actions': 'Frein, mode et batterie',
    'capture.stepHelp.actions':
        'Faites une seule chose à la fois, appuyez à ce moment sur son bouton, et attendez quelques secondes entre chaque action. Gardez le levier de frein serré un moment. Pour la batterie, écrivez dans la note le niveau affiché sur l’écran du véhicule.',
    'capture.quickMark.brake': 'Frein',
    'capture.quickMark.mode': 'Mode changé',
    'capture.quickMark.battery': 'Niveau de batterie',
    'capture.step.settings': 'Lire les réglages',
    'capture.stepHelp.settings':
        'Nécessite le contrôleur avec son propre câble. Relit les réglages et se termine quand c’est fait.',
    'capture.step.live': 'Données en direct',
    'capture.stepHelp.live':
        'Nécessite le contrôleur avec son propre câble. Demande des données en direct pendant une minute, pour pouvoir comparer les valeurs connues avec les messages CAN.',
    'capture.step.program': 'Un autre programme',
    'capture.stepHelp.program':
        'Pour une action faite par un programme sur un ordinateur, par exemple un téléversement de firmware. Démarrez cette étape juste avant le début de l’action, et terminez-la quand c’est fini.',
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
        'Débranchez l’adaptateur de l’ordinateur. Vérifiez ensuite que le véhicule est allumé et que les fils sont connectés. N’essayez pas d’autres vitesses avec cet adaptateur, car il perturbe le bus CAN quand la vitesse est mauvaise. Si quelque chose dans le véhicule ne fonctionne pas maintenant, éteignez et rallumez le véhicule.',
    'capture.notesFirst':
        'Écrivez ci-dessous ce qui s’est passé à chaque repère, puis enregistrez le fichier.',
    'capture.share':
        'Les enregistrements restent sur cet appareil. Revvia ne les envoie pas sur Internet. Pour aider, enregistrez le fichier et envoyez-le à l’auteur (voir « À propos »).',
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
        'L’enregistrement du {date}, {time} a été coupé, par exemple parce que la page a été fermée. Tout jusqu’à {end} est stocké.',
    'capture.unfinishedUsb':
        'Si l’adaptateur USB CAN est encore branché, débranchez-le maintenant de l’ordinateur. Il est peut-être resté actif sur le bus CAN sans Revvia.',
    'capture.keep': 'Le garder',
    'capture.save': 'Enregistrer le fichier',
    'capture.saving': 'Préparation du fichier : {percent} %',
    'capture.saveFailed': 'Le fichier n’a pas pu être préparé.',
    'capture.saveIncomplete':
        'Le fichier a été enregistré, mais le navigateur n’a pas pu lire toutes les trames de cet enregistrement. Le fichier indique combien il en manque.',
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
    'capture.private':
        'Avant de partager un fichier : il contient tout ce que le véhicule a envoyé sur le bus CAN, et vos notes. Si le contrôleur était connecté, il contient aussi ses réglages. Si un téléversement de firmware a été enregistré, le fichier peut contenir le firmware.',

    // Help
    'capture.how': 'Comment connecter les adaptateurs ?',
    'capture.howHtml': html`
        <p>
            L’adaptateur qui écoute se connecte à CAN H et CAN L du véhicule.
            Pour enregistrer ce que fait Revvia ou un autre programme, le câble
            USB bleu pour le contrôleur est connecté en même temps aux deux
            mêmes fils.
        </p>
        <p>
            Par exemple, le port USB dans le compartiment de rangement d’une
            Sondors Metacycle a ces fils. Les deux adaptateurs y ont besoin d’un
            répartiteur qui relie les quatre contacts, et non d’un hub USB.
        </p>
        <p>
            Gardez cette page ouverte et au premier plan pendant
            l’enregistrement. Vous pouvez utiliser les autres pages de Revvia
            pendant ce temps.
        </p>
    `,
    'capture.canable': 'Logiciel pour un CANable 2',
    'capture.canableHtml': html`
        <p>
            De nombreux adaptateurs CANable 2 sont vendus avec un logiciel qui
            ignore la commande d’écouter seulement. Il confirme la réception de
            chaque message sur le bus CAN. Quand la vitesse est mauvaise, il
            perturbe aussi le bus. C’est le logiciel dont le nom dans
            <code>lsusb</code> se termine par
            <code>normaldotcom/canable2.git</code>. Revvia le remarque, et vous
            pose la question chaque fois avant de démarrer.
        </p>
        <p>
            Tout CANable 2 peut rester actif sur le bus CAN quand cette page
            plante ou est rechargée, ou quand l’adaptateur ne répond plus.
            Débranchez-le alors de l’ordinateur.
        </p>
        <p>
            Avec un autre logiciel, l’adaptateur écoute seulement. C’est
            facultatif, mais plus sûr pour le véhicule. Par exemple, Revvia
            fonctionne avec
            <a
                href="https://github.com/Elmue/CANable-2.5-firmware-Slcan-and-Candlelight"
                >CANable 2.5</a
            >, qui dit lui-même qu’il écoute seulement. Il n’est pas de l’auteur
            de Revvia. Son manuel indique quel fichier convient à votre
            adaptateur et comment l’installer. Prenez un fichier qui commence
            par « Slcan2.5 » pour utiliser l’adaptateur comme port série. Ceux
            qui commencent par « Candlelight2.5 » sont pour l’autre choix.
        </p>
        <p>
            Faites cela pendant que l’adaptateur n’est pas connecté au véhicule.
            Désactivez à nouveau la résistance de terminaison si vous avez
            changé un interrupteur ou un cavalier.
        </p>
    `,
    'capture.linux': 'Adaptateur USB CAN sous Linux',
    'capture.linuxHtml': html`
        <h3>Comme port série</h3>
        <p>
            Vous avez besoin d’une autorisation pour utiliser les ports série.
            Sur la plupart des systèmes, le groupe <code>dialout</code> l’a.
            Faites ceci une seule fois, puis fermez votre session et
            rouvrez-la :
        </p>
        <p><code>sudo usermod -aG dialout $USER</code></p>
        <p>
            Rien d’autre n’est nécessaire. N’utilisez pas
            <code>slcand</code> en même temps. Si l’adaptateur ne peut pas être
            ouvert juste après l’avoir branché, attendez une minute et
            réessayez. Le service ModemManager cherche des modems et est
            peut-être en train de l’utiliser.
        </p>
        <h3>Avec candleLight</h3>
        <p>
            Linux a son propre pilote pour ces adaptateurs, nommé gs_usb. Tant
            qu’il utilise l’adaptateur, le navigateur ne le peut pas. Le
            navigateur a aussi besoin d’une autorisation pour l’ouvrir.
        </p>
        <ol>
            <li>
                Une seule fois : mettez cette ligne dans le fichier
                <code>/etc/udev/rules.d/70-candle-usb.rules</code>. Si votre
                adaptateur a d’autres numéros (voir <code>lsusb</code>),
                changez-les.
                <p>
                    <code
                        >SUBSYSTEMS=="usb", ATTRS{idVendor}=="1d50",
                        ATTRS{idProduct}=="606f", MODE="660",
                        TAG+="uaccess"</code
                    >
                </p>
                Exécutez ensuite <code>sudo udevadm control --reload</code>.
            </li>
            <li>Branchez l’adaptateur.</li>
            <li>
                Ensuite, à chaque fois, retirez-le au pilote :
                <p><code>sudo modprobe -r gs_usb</code></p>
            </li>
        </ol>
        <p>
            Sans Revvia, le pilote et <code>candump</code> de can-utils peuvent
            aussi enregistrer, mais sans repères :
        </p>
        <p>
            <code
                >sudo modprobe gs_usb<br />sudo ip link set can0 up type can
                bitrate 250000 listen-only on<br />candump -L can0 &gt;
                recording.log</code
            >
        </p>
    `,
};
