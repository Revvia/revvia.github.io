import type { LanguageData } from '../../i18n/languages';

// The French texts of en-us-controller.ts, in the same order
export const frController: LanguageData = {
    'controller.title': 'Contrôleur',
    'controller.original': 'Logiciel d’origine :',
    'controller.raw': 'Mémorisé sous la forme',
    'controller.unknownValue': 'Inconnu',

    // What the connection is doing. These are in the header, so keep them short.
    'state.notConnected': 'Hors ligne',
    'state.connecting': 'Connexion',
    'state.reconnecting': 'Reconnexion',
    'state.reading': 'Lecture',
    'state.noAnswer': 'Sans réponse',
    'state.live': 'En direct',
    'state.paused': 'En pause',
    'state.writing': 'Écriture',
    'state.comparing': 'Comparaison',
    'header.connection': 'Connexion :',
    'header.fault': 'Défaut. L’afficher sur le tableau de bord.',

    // Buttons
    'action.cancel': 'Annuler',
    'action.close': 'Fermer ce message',
    'action.closeFile': 'Fermer le fichier',
    'action.connect': 'Connecter',
    'action.disconnect': 'Déconnecter',
    'confirm.wait':
        'Le bouton pour continuer est utilisable après {count} secondes.',
    'confirm.wait#count.one':
        'Le bouton pour continuer est utilisable après {count} seconde.',
    'confirm.left': 'Le bouton pour continuer est utilisable dans {count} s.',
    'confirm.ready': 'Le bouton pour continuer est utilisable maintenant.',
    'action.keep': 'Annuler',
    'action.reconnect': 'Reconnecter',
    'action.showFaults': 'Afficher',
    'action.showVehicle': 'Afficher les réglages du contrôleur',
    'action.showWrite': 'Afficher',
    'action.tryAgain': 'Réessayer',

    // Changing settings
    'edit.onlyFits':
        'C’est seulement ce qui peut être mémorisé. Aucune source ne dit quelles valeurs sont sûres.',
    'edit.range': '{min} à {max}',
    'edit.riskAction': 'Modifier',
    'edit.riskNote':
        'Cela ne modifie pas encore le contrôleur. Vous écrirez toutes les modifications ensemble plus tard.',
    'edit.rounded':
        'Le contrôleur ne peut pas mémoriser {typed} exactement. Ce sera {stored}.',
    'edit.still': 'Non utilisé, toujours {value}',
    'edit.undo': 'Annuler',
    'edit.undoField': 'Annuler la modification : {field}',
    'edit.was': 'Modifié, avant : {value}',

    // The list of all changes
    'changes.back': 'Retour aux réglages',
    'changes.dangerous': 'Dangereux.',
    'changes.discard': 'Tout abandonner',
    'changes.inFile': 'Vous avez aussi des modifications du fichier ouvert.',
    'changes.many': '{count} modifications',
    'changes.many#count.one': '{count} modification',
    'changes.maybeInController': '{changes}, peut-être dans le contrôleur',
    'changes.none': 'Il n’y a aucune modification.',
    'changes.notInController': '{changes}, pas dans le contrôleur',
    'changes.one': '1 modification',
    'changes.review': 'Vérifier',
    'changes.show': 'Afficher',
    'changes.some': '{count} sur {total} modifications',
    'changes.some#total.one': '{count} sur {total} modification',
    'changes.title': 'Vérifier les modifications',
    'changes.to': 'devient',
    'changes.unused': 'Pas encore utilisé.',
    'changes.write': 'Écrire dans le contrôleur ...',

    // Writing to the controller
    'write.title': 'Écrire dans le contrôleur',
    'write.summary': '{count}. Cases à cocher dans cette liste : {needed}.',
    'write.allKnown':
        'Tous les réglages sont envoyés. Par rapport à ce qui a été lu dans ce contrôleur, {time} : {changes}',
    'write.allUnknown':
        'Tous les réglages sont envoyés. On ne sait pas ce qui change',
    'write.allUnknownEdited':
        'Tous les réglages sont envoyés. On ne sait pas ce qui change. Vos propres modifications : {changes}',
    'write.cannot.noChanges': 'Il n’y a aucune modification à écrire.',
    'write.cannot.noSettings': 'Il n’y a aucun réglage à écrire.',
    'can.setting': 'canal {id}, {speed} (numéro {raw})',
    'can.automatic': 'canal {id}, vitesse automatique (numéro {raw})',
    'write.tick': 'Je veux cette modification',
    'write.tickField': 'Je veux cette modification : {field}',
    'write.checks': 'Avant d’écrire',
    'write.missingOne': '1 case n’est pas cochée.',
    'write.missingMany': '{count} cases ne sont pas cochées.',
    'write.missingMany#count.one': '{count} case n’est pas cochée.',
    'write.showMissing': 'Aller à la première',
    'write.check.sameInFile':
        '{values} Le fichier contient la même chose que le contrôleur. Je veux garder cela.',
    'write.check.oldFunction': '{ports} Je veux les nouvelles fonctions.',
    'write.oldFunction':
        '{port} était « {old} » avant l’auto-apprentissage, et devient « {new} ».',
    'write.check.unknownData':
        'Des données sans signification connue sont aussi différentes. Ce contrôleur les avait ainsi auparavant, et je veux les retrouver.',
    'write.saveNow': 'Enregistrer les réglages actuels',
    'write.start': 'Écrire dans le contrôleur',
    'write.blind': 'Écrire sans lire d’abord',
    'write.blindTitle': 'Écrire sans lire d’abord',
    'write.formTitle': 'Ce qui est écrit',
    'write.showForm': 'Afficher d’autres modifications à écrire',
    'write.notBlind': 'Ne pas faire cela',
    'write.silentTitle': 'Le contrôleur ne répond pas',
    'write.unreadable.title': 'Une donnée stockée ici ne peut pas être lue',
    'write.unreadable.action': 'Mettre de côté',
    'write.everything': 'Tous les réglages sont remplacés',
    'write.factory.title': 'Écrire, même si ce n’est peut-être pas mémorisé ?',
    'write.factory.action': 'Écrire quand même',
    'write.questionTitle': 'Écrire maintenant dans le contrôleur ?',
    'write.learningNote':
        '⚠ L’auto-apprentissage est activé. Le moteur peut se mettre à tourner tout seul au prochain démarrage. Fixez-le solidement et tenez tout le monde éloigné de la roue.',
    'write.phase.reading': 'Lecture et vérification du contrôleur',
    'write.phase.comparing': 'Lecture et comparaison',
    'write.phase.sending': 'Écriture',
    'write.phase.verifying': 'Relecture et comparaison',
    'write.attempt':
        'Essai {count} sur {total}. Cela peut prendre jusqu’à une demi-minute.',
    'write.keepOpen':
        'N’éteignez pas le véhicule, ne débranchez rien et ne fermez pas cette page.',
    'write.phaseCompare': 'Rien n’est modifié dans le contrôleur.',
    'write.pages': 'Parties envoyées : {count} sur {total}.',
    'write.failed.interrupted': 'L’écriture a été interrompue',
    'write.failed.refused': 'Rien n’a été envoyé cette fois',
    'write.failed.compare': 'La comparaison n’a pas fonctionné',
    'write.earlier': 'Dernière comparaison à {time}',
    'write.otherOpenTitle': 'Un autre problème n’est pas résolu',
    'write.otherOpen':
        'Un contrôleur a encore un problème dû à une autre écriture. N’utilisez pas ce véhicule-là.',
    'write.showOther': 'Afficher ce problème',
    'write.whichDifferent':
        'Les réglages ne sont pas ceux que Revvia connaissait à {since}.',
    'write.whichTitle': 'De quel contrôleur s’agit-il ?',
    'write.isSame': 'Le même',
    'write.isSameOff': 'Le même, il a été éteint',
    'write.isSameOn': 'Le même, il n’a pas été éteint',
    'write.isAnother': 'Un autre',
    'write.notConnected':
        'Cela ne concerne pas le contrôleur qui est connecté maintenant.',
    'write.written': 'Écrit à {time} : {what}.',
    'write.sent': 'Envoyé à {time} : {what}.',
    'write.started': 'Commencé à {time} : {what}.',
    'write.valueNow': '{field} : {value}',
    'write.canSettings': 'probablement les réglages du bus CAN',
    'write.withoutField':
        'réglages du bus CAN ou données sans signification connue',
    'write.unknownData': 'données sans signification connue',
    'write.verdict.stored':
        'Le contrôleur a les nouveaux réglages pour le moment',
    'write.verdict.kept': 'Le contrôleur a gardé les nouveaux réglages',
    'write.verdict.storedBack':
        'Le contrôleur a de nouveau les réglages d’avant, pour le moment',
    'write.verdict.keptBack': 'Le contrôleur a gardé les réglages d’avant',
    'write.verdict.storedAccepted':
        'Le contrôleur contient ce que vous avez choisi de garder',
    'write.verdict.keptAccepted':
        'Le contrôleur a gardé ce que vous avez choisi de garder',
    'write.verdict.left': 'Ces réglages n’ont pas tous été écrits',
    'write.verdict.otherData':
        'Les réglages sont corrects, mais d’autres données sont différentes',
    'write.verdict.learned': 'L’auto-apprentissage a modifié les réglages',
    'write.verdict.memory':
        'Seul un redémarrage montre si les réglages ont été mémorisés',
    'write.verdict.failed':
        'Le contrôleur n’a peut-être pas mémorisé les réglages',
    'write.verdict.old': 'Le contrôleur a toujours les anciens réglages',
    'write.verdict.lost': 'Le contrôleur a de nouveau les anciens réglages',
    'write.verdict.partly': 'Tout n’est pas comme prévu',
    'write.verdict.unchecked':
        'Les réglages ont été relus, mais il manque une vérification',
    'write.verdict.unknown':
        'On ne sait pas ce que le contrôleur contient maintenant',
    'write.learned.details': 'L’auto-apprentissage a trouvé : {values}.',
    'write.old.interrupted':
        'L’écriture a été interrompue, et rien n’en est resté.',
    'write.count': 'Tel qu’envoyé : {count} sur {total}.',
    'write.stillOld':
        '{field} : toujours {now}. La valeur devrait être {wanted}.',
    'write.isOther':
        '{field} : maintenant {now}. La valeur devrait être {wanted}.',
    'write.alsoOther': 'Aussi différents : {fields}.',
    'write.canOther':
        'Probablement les réglages du bus CAN : maintenant {now}. La valeur devrait être {wanted}.',
    'write.noMemoryState': 'Le contrôleur n’a pas dit s’il a un défaut.',
    'write.otherBytes':
        'Des données sans signification connue ont changé, à : {bytes}.',
    'write.step.doNotDrive':
        'N’utilisez pas le véhicule, et gardez la roue motrice décollée du sol.',
    'write.step.doNotDriveThat':
        'N’utilisez pas ce véhicule-là, et gardez sa roue motrice décollée du sol.',
    'write.step.keepOn':
        'Si vous le pouvez, laissez le véhicule allumé pour le moment.',
    'write.step.connect':
        'Vérifiez les connecteurs, et connectez-vous à nouveau.',
    'write.step.learningRestart':
        'Éteignez le véhicule, attendez 10 secondes, et rallumez-le. Laissez le moteur terminer.',
    'write.step.test':
        'Testez les freins et l’accélérateur avec la roue motrice décollée du sol.',
    'write.step.power':
        'S’il ne répond pas, éteignez le véhicule, attendez 10 secondes, rallumez-le, et connectez-vous à nouveau.',
    'write.step.memoryStays':
        'Jusque-là, personne ne sait si les réglages restent. Si le défaut est toujours là après le redémarrage, il y a peut-être un problème avec les réglages mémorisés.',
    'write.step.report':
        'Enregistrez le rapport de problème, et demandez de l’aide avec celui-ci.',
    'write.step.writeAgain':
        'Utilisez « Ouvrir ce qu’il devrait contenir », et écrivez cela.',
    'write.step.stop':
        'N’écrivez pas à nouveau la même chose, car cela n’a pas fonctionné. Enregistrez le rapport de problème, et demandez de l’aide avec celui-ci.',
    'write.button.compare': 'Lire et comparer',
    'write.button.connect': 'Connecter',
    'write.button.isSame': 'C’est finalement le même',
    'write.button.report': 'Enregistrer le rapport de problème',
    'write.button.restarted': 'Éteint et rallumé, comparer',
    'write.button.accept': 'Garder ce que le contrôleur contient',
    'write.showSteps': 'Afficher ce qu’il faut faire ensuite',
    'write.button.base': 'Ouvrir les réglages d’avant',
    'write.button.wanted': 'Ouvrir ce qu’il devrait contenir',
    'write.button.close': 'Fermer ce message',
    'write.closeTitle': 'Fermer cet avertissement ?',
    'write.closeAction': 'Fermer l’avertissement',
    'write.acceptTitle': 'Garder ce que le contrôleur contient ?',
    'write.backups': 'Sauvegardes sur cet appareil',
    'write.backupLabel': '{time}, avant la modification de : {what}',
    'write.sentName': 'Voulu à {time}',
    'write.beforeName': 'Avant {time}',
    'write.open': 'Ouvrir',
    'write.openLabel': 'Ouvrir : {name}',
    'write.showAll': 'Tout afficher',
    'write.showRows': 'Afficher tous les réglages',
    'write.save': 'Enregistrer dans un fichier',
    'write.saveLabel': 'Enregistrer dans un fichier : {name}',

    // What a dangerous change can do. See controller/risks.ts for the sources.
    'risk.phaseCurrent':
        'Les manuels disent de seulement réduire le courant de phase. Un courant trop élevé, ou élevé trop longtemps, fait surchauffer et grille le contrôleur.',
    'risk.reverseSpeed':
        'Un manuel dit de ne pas utiliser plus de 30 % en marche arrière, à cause des accidents.',
    'risk.startPhaseCurrent':
        'Un manuel dit que le courant de phase au démarrage ne doit pas être supérieur à la limite du courant de phase. Le contrôleur peut surchauffer et griller.',
    'risk.temperature':
        'Le moteur ou le contrôleur devient plus chaud avant d’être protégé, et peut être endommagé.',
    'risk.throttleStart':
        'Si cette valeur est inférieure à la tension de l’accélérateur relâché, le moteur peut démarrer tout seul dès que le véhicule est allumé.',

    // Electrical safety. The second is next to every advice about faults
    // that is about wires, plugs or the relay. The first is above those faults.
    'safety.wiring':
        'Haute tension, même quand le véhicule est éteint. Regardez seulement, ne touchez pas.',

    // Messages above the tabs
    'notice.fileSame':
        'Affichage du fichier {name}. Le contrôleur a les mêmes réglages.',
    'notice.write.compare':
        'Les nouveaux réglages n’ont pas encore été comparés après un redémarrage. Éteignez et rallumez le véhicule, connectez-vous, et comparez.',
    'notice.write.compareOld':
        'Le contrôleur a les réglages d’avant la dernière écriture. Éteignez et rallumez le véhicule, connectez-vous, et comparez.',
    'notice.write.memory':
        'Seul un redémarrage montre ce que la dernière écriture a mémorisé. N’utilisez pas le véhicule avant de l’avoir éteint et rallumé et d’avoir comparé.',
    'notice.write.learning':
        'Un port est encore réglé sur l’auto-apprentissage. Le moteur peut se mettre à tourner tout seul au prochain démarrage. Remettez le port sur son ancienne fonction quand c’est terminé.',
    'notice.reconnecting':
        'La connexion Bluetooth a été coupée. Reconnexion ...',

    // What happened to changes that were not stored in the controller

    // Tabs without settings
    'empty.unsupported':
        'Ce navigateur ne peut pas se connecter à un contrôleur, mais vous pouvez ouvrir un fichier de réglages.',

    // Times
    'time.minutes': '{count} min',
    'time.seconds': '{count} s',

    // File tab
    'file.settings': 'Réglages',
    'file.open': 'Ouvrir un fichier de réglages',
    'file.saveSettings': 'Enregistrer le fichier de réglages',
    'file.read': 'Relire',
    'file.showFile': 'Afficher le fichier ouvert',
    'file.writing': 'Sauvegardes et écriture',
    'file.backups': 'Sauvegardes et écriture',
    'file.live': 'Données en direct',
    'file.saveLive': 'Enregistrer les données en direct (CSV)',
    'file.clearLive': 'Effacer les données en direct',
    'file.liveCleared': 'Données en direct effacées',
    'file.report': 'Rapport de problème',
    'file.saveReport': 'Enregistrer le rapport de problème',
    'file.eraseReport': 'Effacer le rapport de problème',
    'file.eraseReportQuestion':
        'Effacer le rapport de problème ? Un problème peut être difficile à reproduire. Cela ne peut pas être annulé.',
    'file.reportErased': 'Rapport de problème effacé',
    'file.saved': '{name} enregistré dans vos téléchargements',
    'file.without':
        'Pas dans le fichier, car cela ne peut pas être utilisé : {fields}.',
    'source.none': 'Il n’y a pas encore de réglages à enregistrer.',
    'source.file': 'Affiché maintenant : le fichier {name}, pas le contrôleur.',

    // Problems. The code of the problem is added to these.
    'problem.unknown': 'Un problème est survenu. Détails :',
    'problem.alreadyConnected':
        'Une autre connexion est encore ouverte. Fermez-la d’abord.',
    'problem.notPaired':
        'L’adaptateur ne connaît pas encore cet appareil. Maintenez son grand bouton appuyé pendant 3 secondes jusqu’à ce qu’il clignote en cyan, recommencez dans les 60 secondes, et autorisez l’association.',
    'problem.notListening':
        'L’adaptateur ne confirme pas qu’il écoute seulement, donc rien n’est enregistré. Débranchez-le du véhicule.',
    'problem.usbNotSilent':
        'Cet adaptateur USB ne peut pas écouter seulement, il n’est donc pas utilisé. Son logiciel est peut-être trop ancien.',
    'problem.usbSetup':
        'L’adaptateur USB n’a pas accepté les réglages. Rebranchez-le et réessayez.',
    'problem.rideFileSize': 'Ce fichier est trop gros pour un trajet.',
    'problem.disconnected': 'La connexion au contrôleur s’est terminée.',
    'problem.writeOffline': 'Il n’y a pas de connexion au contrôleur.',
    'problem.writeNoRead':
        'Le contrôleur n’a pas envoyé ses réglages. Vérifiez la connexion et réessayez.',
    'problem.writeNoLive':
        'Le contrôleur n’a pas dit si le moteur est à l’arrêt. Réessayez.',
    'problem.writeMotor':
        'Le moteur tourne. Attendez qu’il soit à l’arrêt, et ne touchez pas à l’accélérateur.',
    'problem.writeSlept':
        'Cet appareil était en veille ou trop lent, donc l’opération s’est arrêtée. Gardez l’écran allumé.',
    'problem.writeOtherTab':
        'Un autre onglet de Revvia est en train d’écrire. Allez dans cet onglet.',
    'problem.writeWhich':
        'Dites d’abord si c’est le contrôleur dans lequel l’écriture précédente a eu lieu.',
    'problem.fileRead':
        'Le fichier n’a pas pu être lu. Choisissez-le à nouveau.',
    'problem.fileLine':
        'Ce n’est pas un fichier de réglages. La ligne {line} n’est pas un nombre de -128 à 255.',
    'problem.fileUnchanged': 'Rien n’a été modifié.',
    'problem.readOnly': 'Cela ne peut pas être modifié.',
    'problem.notANumber':
        'Saisissez un nombre, avec un point pour les décimales.',
    'problem.notAnOption': 'Choisissez une des options.',
    'problem.notWhole': 'Saisissez un nombre entier.',
    'problem.tooManyDecimals':
        'Chiffres après le point : {decimals} au maximum.',
    'problem.tooLow': 'La valeur la plus basse est {limit}.',
    'problem.tooHigh': 'La valeur la plus haute est {limit}.',

    // Tabs
    'tab.dashboard': 'Tableau de bord',
    'tab.basic': 'Base',
    'tab.gears': 'Niveaux',
    'tab.motor': 'Moteur',
    'tab.ports': 'Ports',
    'tab.file': 'Fichier',
    'tab.dangerous': 'Dangereux',

    // Dashboard
    'dashboard.start': 'Démarrer',
    'dashboard.pause': 'Pause',
    'dashboard.axes': 'Afficher les valeurs des axes du moteur',
    'dashboard.range': 'Période des graphiques',
    'dashboard.all': 'Tout',
    'dashboard.period': 'Période',
    'dashboard.lastMinutes': 'Dernières {minutes} min',
    'dashboard.since': 'Depuis {time}',
    'dashboard.highest': 'Max',
    'dashboard.lowest': 'Min',
    'dashboard.average': 'Moyenne',
    'dashboard.floating': 'Moyenne sur 5 s',
    'dashboard.ago': 'il y a {time}',
    'dashboard.now': 'maintenant',
    'dashboard.lastData': 'Dernières données à {time}, pas en direct.',
    'dashboard.gear': 'Niveau',
    'dashboard.status': 'État',
    'chart.description':
        'Graphique de {label} : maintenant {last}, minimum {lowest}, maximum {highest}. Utilisez les touches fléchées pour lire les valeurs.',

    // Faults that happened
    'faults.title': 'Défauts observés',
    'faults.active': 'Actif maintenant, vu pour la première fois à {first}',
    'faults.past':
        'Vu pour la première fois à {first}, pour la dernière fois à {last}',
    'faults.none': 'Aucun défaut',
    'faults.noneThen': 'Aucun défaut à ce moment-là',
    'faults.clear': 'Effacer les défauts observés',

    'metric.rpm': 'Vitesse du moteur',
    'metric.power': 'Puissance de la batterie',
    'metric.current': 'Courant de batterie',
    'metric.voltage': 'Tension de la batterie',
    'metric.controllerTemp': 'Température du contrôleur',
    'metric.motorTemp': 'Température du moteur',
    'metric.qCurrent': 'Courant de l’axe Q',
    'metric.dCurrent': 'Courant de l’axe D',
    'metric.qVoltage': 'Tension de l’axe Q',
    'metric.dVoltage': 'Tension de l’axe D',
    'gear.0': 'Bas',
    'gear.1': 'Moyen',
    'gear.2': 'Haut',
    'gear.3': 'Sport',
    'status.0': 'Au repos',
    'status.1': 'Init.',
    'status.2': 'Démarrage',
    'status.3': 'Marche',
    'status.4': 'Arrêt',
    'status.5': 'Frein',
    'status.6': 'Attente',
    'status.7': 'Défaut',
    'flag.reverse': 'Marche arrière',
    'flag.park': 'Parking',
    'flag.brake': 'Frein',
    'flag.lock': 'Verrouillage antivol',
    'flag.sideStand': 'Béquille latérale',
    'flag.regen': 'Régénération',

    // Faults, by bit
    'fault.0': 'Le frein est actionné',
    'fault.1': 'Surintensité (matériel)',
    'fault.2': 'Sous-tension',
    'fault.3': 'Erreur des capteurs Hall du moteur',
    'fault.4': 'Surtension',
    'fault.5': 'Erreur du contrôleur',
    'fault.6': 'Moteur bloqué',
    'fault.7': 'Erreur de l’accélérateur',
    'fault.8': 'Emballement',
    'fault.9':
        'Écriture en mémoire : normal après une écriture jusqu’à un redémarrage',
    'fault.11': 'Échec du contrôle au démarrage',
    'fault.13': 'Surintensité (logiciel)',
    'fault.14': 'Panne de l’accélérateur',
    'fault.15': 'Erreur du capteur de courant 1',
    'fault.16': 'Erreur du capteur de courant 2',
    'fault.17': 'Panne du frein',
    'fault.19': 'Panne de l’étage de commande (driver)',
    'fault.20': 'Court-circuit d’un MOSFET côté haut',
    'fault.21': 'Fil de phase non connecté',
    'fault.22': 'Court-circuit d’un fil de phase',
    'fault.23': 'Panne d’une puce du contrôleur',
    'fault.24': 'Échec de la précharge',
    'fault.31': 'L’état de charge est 0',
    'fault.unknown': 'Défaut inconnu {bit}',

    // What to check
    'faultHelp.1':
        'Le courant était beaucoup trop élevé. Arrêtez-vous, éteignez le véhicule, et cherchez des fils du moteur endommagés ou qui se touchent.',
    'faultHelp.7':
        'La tension de l’accélérateur est hors de ses limites. Relâchez l’accélérateur, puis éteignez et rallumez le véhicule. Si le défaut revient, éteignez le véhicule et regardez le connecteur de l’accélérateur.',
    'faultHelp.8':
        'Le moteur a tourné alors qu’il ne devait pas. N’utilisez pas le véhicule. Vérifiez l’accélérateur et les réglages du moteur.',
    'faultHelp.15':
        'Le contrôleur ne peut pas mesurer le courant. Éteignez et rallumez le véhicule. Si le défaut revient, le contrôleur a peut-être besoin d’être réparé.',
    'faultHelp.16':
        'Le contrôleur ne peut pas mesurer le courant. Éteignez et rallumez le véhicule. Si le défaut revient, le contrôleur a peut-être besoin d’être réparé.',
    'faultHelp.17':
        'Vérifiez que les contacteurs de frein fonctionnent et que le frein n’est pas actionné en permanence. Testez les freins avant d’utiliser le véhicule.',
    'faultHelp.20':
        'Un transistor de puissance du contrôleur est en panne, ou des fils du moteur se touchent. Éteignez le véhicule et ne le déplacez pas loin. Le contrôleur a peut-être besoin d’être réparé.',
    'faultHelp.21':
        'Un des trois gros fils du moteur n’a pas de contact. Éteignez le véhicule et regardez-les.',
    'faultHelp.24':
        'Le contrôleur n’a pas pu charger ses condensateurs à l’allumage. Éteignez le véhicule, et regardez les connecteurs de la batterie et le relais principal.',
    'faultHelp.31':
        'La batterie signale qu’elle est vide. Chargez-la. Si elle est pleine, éteignez le véhicule et regardez les connecteurs de la batterie.',

    // Groups
    'group.battery': 'Tension de la batterie',
    'group.current': 'Courant',
    'group.throttle': 'Tension de l’accélérateur',
    'group.start': 'Accélération et démarrage',
    'group.device': 'Contrôleur',
    'group.gearSpeed': 'Vitesse pour chaque niveau',
    'group.gearCurrent': 'Courant pour chaque niveau',
    'group.gearSelection': 'Changement de niveau',
    'group.sportMode': 'Mode sport',
    'group.speedLimits': 'Limites et régulateur de vitesse',
    'group.hills': 'Côtes',
    'group.walkAssist': 'Aide à la poussée',
    'group.motorProfile': 'Profil du moteur',
    'group.motorTuning': 'Réglage fin du moteur',
    'group.phaseProtection': 'Protection du courant de phase',
    'group.temperature': 'Protection thermique',
    'group.braking': 'Freinage régénératif',
    'group.speedometer': 'Compteur de vitesse',

    // Values
    'option.on': 'Activé',
    'option.off': 'Désactivé',
    'option.voltage.0': '48 V',
    'option.voltage.1': '60 V',
    'option.voltage.2': '72 V',
    'option.voltage.3': '84 V',
    'option.voltage.4': '96 V',
    'option.voltageLow': 'Tension la plus basse',
    'option.voltageHigh': 'Tension la plus haute',
    'option.model.5': 'EM-30S',
    'option.model.10': 'EM-50S',
    'option.model.20': 'EM-100S',
    'option.model.30': 'EM-150S',
    'option.model.40': 'EM-200S',
    'option.brand.0': 'Commune',
    'option.brand.1': 'Lvyuan',
    'option.brand.2': 'Lima',
    'option.brand.3': 'Lvjia',
    'option.brand.4': 'Lvjia-1',
    'option.brand.5': 'Guangyang',
    'option.gearButton': 'Bouton-poussoir',
    'option.gearSwitch': 'Commutateur à trois positions',
    'option.gear.high': 'Haut',
    'option.gear.mid': 'Moyen',
    'option.gear.low': 'Bas',
    'option.motorSurface': 'Aimants en surface',
    'option.motorV': 'Aimants en V',
    'option.forward': 'Normal',
    'option.reverse': 'Inversé',
    'option.portMode.F': 'F',
    'option.portMode.U': 'U',
    'option.portMode.D': 'D',
    'option.input': 'Entrée',
    'option.output': 'Sortie',
    'option.speedometerHall': 'Signal Hall',
    'option.speedometerOneLin': 'Un fil (One-Lin)',

    // Settings and what they do
    'field.voltage': 'Tension nominale de la batterie',
    'field.overvoltage': 'Limite de surtension',
    'field.softUndervoltage': 'Limite de sous-tension (puissance réduite)',
    'field.underVoltage': 'Limite de sous-tension',
    'field.undervoltageVariation': 'Reprise après sous-tension',
    'field.voltageCalibration': 'Étalonnage de la tension',
    'field.doubleVoltageDetection': 'Détection de double tension',
    'field.doubleVoltageDetectHigh': 'Double tension, valeur par défaut',
    'field.phaseCurrentMax': 'Limite du courant de phase',
    'field.currentCalibration': 'Étalonnage du courant',
    'field.throttleLowProtect': 'Tension de défaut basse',
    'field.throttleStart': 'Tension de départ',
    'field.throttleEnd': 'Tension à fond',
    'field.throttleHighProtect': 'Tension de défaut haute',
    'field.startingTorque': 'Couple de démarrage',
    'field.torqueSmoothingFactor': 'Couple d’engrènement',
    'field.rateOfRise': 'Rapidité d’accélération',
    'field.rateOfDecline': 'Rapidité de décélération',
    'field.softStart': 'Démarrage progressif',
    'field.softStartGrade': 'Niveau du démarrage progressif',
    'field.secureBoot': 'Démarrage sécurisé',
    'field.model': 'Modèle',
    'field.brand': 'Marque',
    'field.softwareVersion': 'Version du firmware',
    'field.hardwareVersion': 'Version du matériel',

    'field.maxRpmGear1': 'Vitesse du niveau bas',
    'field.maxRpmGear2': 'Vitesse du niveau moyen',
    'field.maxRpmGear3': 'Vitesse du niveau haut',
    'field.gear1AmpMax': 'Courant du niveau bas',
    'field.gear2AmpMax': 'Courant du niveau moyen',
    'field.gearChangingSwitch': 'Commande des niveaux',
    'field.defaultGear': 'Niveau à l’allumage',
    'field.sportCurrentLimit': 'Limite de courant du mode sport',
    'field.fluxWeakening': 'Défluxage du mode sport',
    'field.sportModeTimeLimit': 'Le mode sport a une limite de temps',
    'field.sportModeDuration': 'Durée du mode sport',
    'field.sportModeRecoveryTime': 'Temps de récupération du mode sport',
    'field.speedLimiter': 'Limiteur de vitesse',
    'field.speedLimit': 'Vitesse limitée',
    'field.reverseSpeedMax': 'Vitesse en marche arrière',
    'field.cruiseControl': 'Régulateur de vitesse',
    'field.hillDescentControlHDC': 'Contrôle de descente (HDC)',
    'field.hillDescentControlSpeed': 'Vitesse du contrôle de descente',
    'field.hillHoldControlHHC': 'Maintien en côte (HHC)',
    'field.movingVehicleBooster': 'Aide à la poussée',
    'field.movingVehicleBoosterSpeed': 'Vitesse de l’aide à la poussée',
    'field.movingVehicleBoosterTorque': 'Couple de l’aide à la poussée',

    'field.motorVType': 'Type de moteur',
    'field.polePairs': 'Paires de pôles',
    'field.hallShiftAngle': 'Angle des capteurs Hall',
    'field.exchangeHallYellowBlue': 'Inverser les fils Hall jaune et bleu',
    'field.exchangePhaseBlueGreen': 'Inverser les fils de phase bleu et vert',
    'field.motorRotationReversed': 'Sens de rotation du moteur',
    'field.fluxCompensation': 'Compensation du défluxage',
    'field.overModulation': 'Surmodulation (KD)',
    'field.damping': 'Amortissement',
    'field.startPhaseCurrent': 'Courant de phase au démarrage',
    'field.phaseLimitCurrent': 'Courant de phase réduit',
    'field.phaseLimitTime': 'Temps de protection',
    'field.motorHighTemp': 'Moteur : début de réduction de puissance',
    'field.controllerTempLimit': 'Contrôleur : début de réduction de puissance',
    'field.regenerativeBrakingEBS': 'Freinage régénératif (EBS)',
    'field.lowBrake': 'Frein à l’état bas (Low brake)',
    'field.speedometerOutputOneLin': 'Signal du compteur de vitesse',
    'field.speedometerAdjustment': 'Correction du compteur de vitesse',

    // Ports
    'portPart.Fud': 'Variante',
    'portPart.Io': 'Direction',
    'portPart.La': 'Autre niveau actif',
    'portPart.Program': 'Fonction',
    'portPart.Sw': 'À impulsion',
    'portPartOriginal.Fud': 'Page 5, F/U/D',
    'portPartOriginal.Io': 'Page 5, IO',
    'portPartOriginal.La': 'Page 5, LA',
    'portPartOriginal.Program': 'Page 5, {number}: {name}',
    'portPartOriginal.Sw': 'Page 5, SW',
    'ports.activeLevel': 'autre niveau actif (LA)',
    'ports.input': 'Entrée',
    'ports.momentary': 'à impulsion (SW)',
    'ports.output': 'Sortie (IO)',
    'ports.unknown': 'Fonction inconnue ({number})',
    'ports.unknownGroup': 'Fonctions inconnues',
    'ports.variant': 'variante {mode}',
    'portFunction.0': 'Non utilisé',
    'portFunction.1': 'Interrupteur de vitesse basse',
    'portFunction.2': 'Témoin du niveau bas',
    'portFunction.3': 'Témoin du niveau moyen',
    'portFunction.4': 'Témoin du niveau haut',
    'portFunction.5': 'Interrupteur de vitesse haute',
    'portFunction.6': 'Bouton de niveau',
    'portFunction.7': 'Antivol',
    'portFunction.8': 'Mode dégradé',
    'portFunction.9': 'Marche arrière',
    'portFunction.10': 'Écran à un fil',
    'portFunction.11': 'Béquille latérale',
    'portFunction.12': 'Sortie Hall du compteur de vitesse',
    'portFunction.13': 'Démarrage progressif',
    'portFunction.14': 'Bouton du régulateur de vitesse',
    'portFunction.15': 'Frein, actif à l’état haut',
    'portFunction.16': 'Parking',
    'portFunction.17': 'Mode sport',
    'portFunction.19':
        'Arrêt d’urgence (démarrage sécurisé dans certaines versions)',
    'portFunction.23': 'Limiteur de vitesse',
    'portFunction.24': 'Freinage électronique activé ou désactivé',
    'portFunction.25': 'Régulateur de vitesse et mode dégradé',
    'portFunction.26': 'Niveaux et mode dégradé',
    'portFunction.27': 'Frein, actif à l’état bas',
    'portFunction.29': 'Parking et mode dégradé',
    'portFunction.30': 'Marche arrière tant que le bouton est appuyé',
    'portFunction.31': 'Contrôle de descente désactivé',
    'portFunction.32': 'Sélection de la tension',
    'portFunction.33': 'Régulateur de vitesse automatique',
    'portFunction.34': 'Bouton de marche avant (Drive)',
    'portFunction.35': 'Bouton de marche arrière',
    'portFunction.36': 'Commande du frein électronique',
    'portFunction.37': 'Capteur de température du moteur KTY83-122',
    'portFunction.38': 'Précharge',
    'portFunction.39': 'Relais principal',
    'portFunction.46': 'Deux niveaux',
    'portFunction.47': 'Quatre niveaux',
    'portFunction.49': 'Activation de l’accélérateur',
    'portFunction.50': 'Activation de la roue libre',
    'portFunction.51': 'Capteur de température du moteur KTY84-150',
    'portFunction.52': 'Capteur de température du moteur MF52-103 (B3380)',
    'portFunction.53': 'Niveau supérieur',
    'portFunction.54': 'Niveau inférieur',
    'portFunction.55': 'Parking, peut s’activer ou se désactiver tout seul',
    'portFunction.56': 'Batterie au plomb ou au lithium',
    'portFunction.58': 'Régulateur de vitesse et marche arrière',
    'portFunction.60': 'Contacteur de siège',
    'portFunction.61': 'Ventilateur',
    'portFunction.65': 'Antipatinage désactivé',
    // Only names in the original software say what these do, except for
    // self-learning, which has a manual. Some versions have them in Chinese,
    // and those don't always agree with the others.
    'portFunction.21': 'Auto-apprentissage, le moteur peut tourner',
    'portFunction.40': 'Frein, actif à l’état haut (plus)',
    'portFunction.41': 'Frein, actif à l’état bas (plus)',
    'portFunction.42':
        'Sens de rotation du moteur (+180° dans certaines versions)',
    'portFunction.44':
        'Sens de rotation du moteur (120, ou 120N dans certaines versions)',
    'portFunction.45':
        'Sens de rotation du moteur (60, ou 120P dans certaines versions)',
    'portFunction.57': 'Détection du maintien en parking',
    'portFunction.63': 'Accélérateur par le bus CAN',
    'portFunction.64':
        'Parking, marche arrière, régulateur de vitesse et mode dégradé',
    'portFunction.66': 'Parking, marche arrière, niveaux et mode dégradé',
    'portFunction.67': 'Verrouillage par clé (Key interlock)',
    // It isn't known what these do. The number is the one in the original
    // software, which counts from 1. Its name is shown below this.
    'portFunction.18': 'Fonction inconnue (19)',
    'portFunction.20': 'Fonction inconnue (21)',
    'portFunction.22': 'Fonction inconnue (23)',
    'portFunction.28': 'Fonction inconnue (29)',
    'portFunction.43': 'Fonction inconnue (44)',
    'portFunction.48': 'Fonction inconnue (49)',
    'portFunction.59': 'Fonction inconnue (60)',
    'portFunction.62': 'Fonction inconnue (63)',
    'portFunction.70': 'Fonction inconnue (71)',
    'portFunction.71': 'Fonction inconnue (72)',
    'portFunction.72': 'Fonction inconnue (73)',
    'portFunction.73': 'Fonction inconnue (74)',
    'portFunction.74': 'Fonction inconnue (75)',
    'portFunction.118': 'Fonction inconnue (119)',
    'portFunction.119': 'Fonction inconnue (120)',
    // The CAN ID of the controller
    'portFunction.120': 'ID CAN H',
    'portFunction.121': 'ID CAN G',
    'portFunction.122': 'ID CAN F',
    'portFunction.123': 'ID CAN E',
    'portFunction.124': 'ID CAN D',
    'portFunction.125': 'ID CAN C',
    'portFunction.126': 'ID CAN B',
    'portFunction.127': 'ID CAN A',

    // Dangerous
    'dangerous.canId': 'ID CAN',
    'dangerous.canIdNone':
        'Aucun port n’en sélectionne un, donc la valeur par défaut (A) est probable.',
    'dangerous.canIdPort': 'sélectionné par le port {name}',
    'dangerous.remote': 'Commande à distance',
    'dangerous.firmware': 'Téléversement du firmware',
    'dangerous.unavailable': 'Non disponible pour l’instant',
};
