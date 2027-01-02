import type { LanguageData } from '../../i18n/languages';

// The French texts of en-us-controller.ts, in the same order
export const frController: LanguageData = {
    'controller.title': 'Contrôleur',
    'controller.original': 'Logiciel d’origine :',
    'controller.raw': 'Mémorisé sous la forme',
    'controller.unknownValue': 'Inconnu',

    // What the connection is doing. These are in the header, so keep them short.
    'state.notConnected': 'Hors ligne',
    'state.connecting': 'Connexion…',
    'state.reconnecting': 'Reconnexion…',
    'state.reading': 'Lecture…',
    'state.searching': 'Recherche…',
    'state.noAnswer': 'Sans réponse ?',
    'state.live': 'En direct',
    'state.paused': 'En pause',
    'state.writing': 'Écriture…',
    'state.comparing': 'Comparaison…',
    'state.remote': 'Télécommande…',
    'state.updating': 'Mise à jour…',
    'state.restarting': 'Redémarrage…',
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
    'action.moveChannel': 'Passer au canal A',
    'action.restartAdapter': 'Redémarrer l’adaptateur',
    'action.showFaults': 'Afficher',
    'action.showUnlock': 'Déverrouiller',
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
    'edit.unlimited': 'Les limites ne sont pas connues.',
    'edit.was': 'Modifié, avant : {value}',
    'ports.outputRisk':
        '« Sortie » sur une broche avec un interrupteur ou un capteur peut endommager le contrôleur.',
    'info.start': 'Par où commencer ?',
    'info.more': 'Qu’est-ce que cela signifie ?',
    'info.plain': 'À quoi cela sert',
    'info.careful': 'À quoi cela sert, et les risques',
    'careful.any': 'Risque',
    'careful.higher': 'Risque avec des valeurs plus hautes',
    'careful.lower': 'Risque avec des valeurs plus basses',
    'careful.on': 'Risque en activant cela',
    'careful.off': 'Risque en désactivant cela',

    // The list of all changes
    'changes.back': 'Retour aux réglages',
    'changes.dangerous': 'Dangereux.',
    'changes.discard': 'Tout abandonner',
    'changes.discardQuestion':
        'Abandonner toutes les modifications et revenir aux réglages qui ont été lus ou ouverts ?',
    'changes.inController':
        'Vous avez aussi des modifications des réglages du contrôleur. Elles ne sont pas dans le contrôleur.',
    'changes.inControllerMaybe':
        'Vous avez aussi des modifications des réglages du contrôleur. Elles sont peut-être dans le contrôleur.',
    'changes.inFile': 'Vous avez aussi des modifications du fichier ouvert.',
    'changes.many': '{count} modifications',
    'changes.many#count.one': '{count} modification',
    'changes.maybeInController': '{changes}, peut-être dans le contrôleur',
    'changes.none': 'Il n’y a aucune modification.',
    'changes.notWritten':
        'Seulement dans l’app pour l’instant. La page suivante vous demande de confirmer avant l’écriture.',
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
    'write.paused':
        'Les données en direct sont arrêtées, donc les réglages ne sont pas lus. Démarrez-les pour continuer.',
    'write.source': 'D’un contrôleur avec : {source}',
    'write.summary': '{count}. Cases à cocher dans cette liste : {needed}.',
    'write.allKnown':
        'Tous les réglages sont envoyés. Par rapport à ce qui a été lu dans ce contrôleur, {time} : {changes}',
    'write.allUnknown':
        'Tous les réglages sont envoyés. On ne sait pas ce qui change',
    'write.allUnknownEdited':
        'Tous les réglages sont envoyés. On ne sait pas ce qui change. Vos propres modifications : {changes}',
    'write.offline': 'Connectez-vous d’abord au contrôleur.',
    'write.repairLink': 'Pourquoi un contrôleur ne garde aucun réglage',
    'write.cannot.fromCan':
        'Ces réglages, ou ce que l’on sait de ce contrôleur, ont été lus par le bus CAN. Il ne permet pas de lire tous les nombres, donc ces réglages ne peuvent être écrits que dans un contrôleur qui répond.',
    'write.cannot.mixed':
        'La dernière écriture n’a pas été confirmée. Redémarrez d’abord le contrôleur et comparez, comme décrit ci-dessus.',
    'write.cannot.noChanges': 'Il n’y a aucune modification à écrire.',
    'write.onlyLeftOut':
        'Rien d’autre n’est différent. Cochez la case ci-dessus pour écrire cela.',
    'write.cannot.noController':
        'Les réglages du contrôleur ne sont pas encore connus. Ils sont lus dès qu’il répond.',
    'write.cannot.noSettings': 'Il n’y a aucun réglage à écrire.',
    'write.cannot.otherModel':
        'Ces réglages viennent d’un autre modèle de contrôleur et ne peuvent pas être écrits dans celui-ci.',
    'write.cannot.unused':
        'Une saisie ne peut pas être utilisée. Terminez-la ou annulez-la d’abord.',
    'write.cannot.which':
        'Dites d’abord ci-dessus de quel contrôleur il s’agit.',
    'write.calibration':
        'Écrire aussi l’étalonnage : {fields}. Il est propre à un seul contrôleur, et ces réglages viennent peut-être d’un autre.',
    'write.calibrationBack':
        'Réécrire aussi l’étalonnage : {fields}. Il a été lu auparavant dans ce contrôleur.',
    'write.can':
        'Écrire aussi les réglages du bus CAN : probablement {can}. S’ils sont faux, il se peut que plus aucun adaptateur CAN ne puisse joindre le contrôleur.',
    'write.origin.backup':
        'Lus auparavant dans ce contrôleur. Toutes les différences sont réécrites, y compris l’étalonnage.',
    'write.origin.wanted':
        'Ce que ce contrôleur devrait contenir. Cela a été envoyé, mais n’a peut-être jamais été dans le contrôleur.',
    'write.origin.otherBackup':
        'Viennent peut-être d’un autre contrôleur. L’étalonnage et les réglages du bus CAN restent tels quels, sauf si vous choisissez autre chose.',
    'write.origin.file':
        'On ne sait pas de quel contrôleur viennent ces réglages. L’étalonnage et les réglages du bus CAN restent tels quels, sauf si vous choisissez autre chose.',
    'write.blindOrigin.backup':
        'Viennent peut-être d’un autre contrôleur. Tout est envoyé, y compris l’étalonnage et les réglages du bus CAN, qui sont propres à un seul contrôleur.',
    'write.blindOrigin.file':
        'On ne sait pas de quel contrôleur viennent ces réglages. Tout est envoyé, y compris l’étalonnage et les réglages du bus CAN, qui sont propres à un seul contrôleur.',
    'write.edited': 'Votre modification. Avant : {value}',
    'write.unknownStays':
        'Des données sans signification connue sont aussi différentes. Elles ne sont pas écrites.',
    'write.unknownBlind':
        'Une exception : les données sans signification connue sont envoyées telles que ce contrôleur les avait auparavant, et non telles qu’elles sont dans ces réglages.',
    'can.unknown': 'inconnu, car cet adaptateur ne peut pas le lire',
    'can.setting': 'canal {id}, {speed} (numéro {raw})',
    'can.automatic': 'canal {id}, vitesse automatique (numéro {raw})',
    'write.unusual':
        'Revvia n’autoriserait pas cette valeur, ou ne sait pas ce qu’elle fait. Le fichier est peut-être endommagé.',
    'write.riskAbove': 'Risque : expliqué plus haut.',
    'write.tick': 'Je veux cette modification',
    'write.tickField': 'Je veux cette modification : {field}',
    'write.checks': 'Avant d’écrire',
    'write.tickedAgain':
        'Les réglages ont été relus et sont identiques. Confirmez à nouveau seulement ceux-ci.',
    'write.tabs':
        'Fermez tous les autres onglets et fenêtres de Revvia. Ils peuvent perturber l’écriture.',
    'write.noLocks':
        'Ce navigateur ne peut pas empêcher d’autres onglets de Revvia d’envoyer des données pendant l’écriture.',
    'write.prepare':
        'Stationnez le véhicule. Ne touchez pas à l’accélérateur. Une écriture coupe l’entraînement immédiatement. Laissez le véhicule et l’adaptateur allumés jusqu’à la fin, jusqu’à une minute.',
    'write.missingOne': '1 case n’est pas cochée.',
    'write.missingMany': '{count} cases ne sont pas cochées.',
    'write.missingMany#count.one': '{count} case n’est pas cochée.',
    'write.showMissing': 'Aller à la première',
    'write.check.canSetting':
        'C’est probablement le réglage du bus CAN. Il passe de {from} à {to}. Il se peut qu’un adaptateur CAN ne puisse plus joindre le contrôleur après cela.',
    'write.check.fault':
        'Le contrôleur signale : {faults}. Il se peut qu’il mémorise mal les réglages ou ne les mémorise pas du tout, ou que le moteur tourne de façon inattendue. (« Écriture en mémoire » est normal après une écriture. Redémarrez d’abord.) Je veux écrire quand même.',
    'write.check.backup':
        'Il n’y a pas de nouvelle sauvegarde. Ce que le contrôleur contient maintenant peut être perdu définitivement.',
    'write.check.canId':
        'Un port sélectionne un autre ID CAN. Il se peut que d’autres programmes et l’écran du véhicule ne puissent plus joindre le contrôleur après cela.',
    'write.check.learning':
        'L’auto-apprentissage est activé, donc le moteur peut se mettre à tourner tout seul au prochain démarrage. Le moteur est solidement fixé et peut tourner librement.',
    'write.check.sameInFile':
        '{values} Le fichier contient la même chose que le contrôleur. Je veux garder cela.',
    'write.check.oldFunction': '{ports} Je veux les nouvelles fonctions.',
    'write.check.otherModel':
        'Numéro de modèle {now} dans le contrôleur, {other} dans ces réglages. Certains logiciels changent les numéros inconnus. J’ai la certitude que les réglages sont destinés à ce contrôleur.',
    'write.check.otherModelStays':
        'Numéro de modèle {now} dans le contrôleur, {other} dans ces réglages. Il n’est pas écrit. J’ai la certitude que les réglages sont destinés à ce contrôleur.',
    'write.oldFunction':
        '{port} était « {old} » avant l’auto-apprentissage, et devient « {new} ».',
    'write.check.otherVersion':
        'Les réglages viennent d’une autre version de matériel ou de logiciel, et peuvent avoir une autre signification ici. Je les ai tous vérifiés un par un.',
    'write.check.otherVersionStays':
        'Les réglages viennent d’une autre version de matériel ou de logiciel ({other}), et peuvent avoir une autre signification ici ({now}). Je les ai tous vérifiés un par un. Les numéros de version ne sont pas écrits.',
    'write.check.sameController':
        'Ces réglages viennent exactement de ce contrôleur, et non pas seulement d’un contrôleur du même type. L’étalonnage est aussi remplacé. Avec un mauvais étalonnage, le contrôleur mesure mal la tension et le courant.',
    'write.check.unknown':
        'Revvia ne peut pas montrer ce qui change, car il ne sait pas ce que le contrôleur contient. J’ai vérifié tous les réglages ci-dessus. Les données sans signification connue sont envoyées aussi, et ne sont pas dans la liste.',
    'write.check.unknownBackup':
        'Revvia ne peut pas montrer ce qui change, car il ne sait pas ce que le contrôleur contient. Je veux tous ces réglages, avec les modifications ci-dessus. Les données sans signification connue sont envoyées aussi.',
    'write.check.unknownModel':
        'Le modèle et les versions ne peuvent pas être lus par le bus CAN. Revvia ne peut donc pas vérifier si ce fichier est pour ce contrôleur. J’ai la certitude qu’il l’est.',
    'write.check.unknownData':
        'Des données sans signification connue sont aussi différentes. Ce contrôleur les avait ainsi auparavant, et je veux les retrouver.',
    'write.saveNow': 'Enregistrer les réglages actuels',
    'write.start': 'Écrire dans le contrôleur',
    'write.blind': 'Écrire sans lire d’abord',
    'write.blindTitle': 'Écrire sans lire d’abord',
    'write.showForm': 'Afficher d’autres modifications à écrire',
    'write.blindHelp':
        'Seulement pour un contrôleur qui ne répond jamais. Tous les réglages sont envoyés, et non pas seulement les modifications, et il n’y a pas de sauvegarde. S’il répond finalement, rien n’est écrit.',
    'write.blindOpen':
        'Ouvrez un fichier de réglages, ou une sauvegarde à la fin de cette page.',
    'write.blindList':
        'Si vous n’ouvrez rien, les réglages ci-dessous sont envoyés.',
    'write.notBlind': 'Ne pas faire cela',
    'write.silentTitle': 'Le contrôleur ne répond pas',
    'write.silent':
        'Si « Réessayer » n’aide pas, vous pouvez écrire sans lire d’abord.',
    'write.silentRestart':
        'Normal tant que le véhicule est éteint. Rallumez-le, et Revvia continue tout seul. Sinon, appuyez sur « Réessayer ». N’écrivez sans lire d’abord que si cela n’aide pas non plus.',
    'write.unreadable.title': 'Une donnée stockée ici ne peut pas être lue',
    'write.unreadable.some':
        'Certaines données stockées à propos d’une écriture ou d’une sauvegarde ne peuvent pas être lues. Elles sont peut-être endommagées, et concernent peut-être un problème qui n’est pas résolu. Elles restent telles quelles.',
    'write.unreadable.all':
        'Les données stockées à propos des écritures et des sauvegardes ne peuvent pas être lues, donc rien ne peut être écrit maintenant. Elles sont peut-être endommagées ou viennent d’une version plus récente, et concernent peut-être un problème qui n’est pas résolu. Elles restent telles quelles. Rechargez cette page pour chercher une version plus récente.',
    'write.unreadable.action': 'Mettre de côté',
    'write.unreadable.question':
        'Revvia démarre sans ces données et n’avertit pas de ce qu’elles contiennent. Elles ne sont pas supprimées, seulement stockées sous un autre nom.',
    'write.everything': 'Tous les réglages sont remplacés',
    'write.factory.title': 'Écrire, même si ce n’est peut-être pas mémorisé ?',
    'write.factory.question':
        'Le numéro 15 comme marque est un mode usine. Dans le firmware 94 et quelques autres, une sous-tension d’exactement 2,1 V a le même effet. Dans la plupart des versions, c’est la vraie limite, qui ne protège presque pas la batterie.\n\nEn mode usine, une écriture ne mémorise aucun des réglages, seulement le modèle et des limites supérieures cachées que personne ne peut lire. Après un redémarrage, les anciens réglages sont de retour. Si le contrôleur garde le 15, il semble être en lecture seule.\n\nPour éviter cela, annulez et modifiez cette valeur.',
    'write.factory.action': 'Écrire quand même',
    'write.factory.sent':
        'Le numéro 15 comme marque est un mode usine qui ne mémorise aucun des réglages. Dans certaines versions, une sous-tension d’exactement 2,1 V a le même effet. Dans d’autres, c’est la vraie limite, qui ne protège presque pas la batterie. Seul un redémarrage montre lequel des deux cas s’applique.',
    'write.learningNote':
        '⚠ L’auto-apprentissage est activé. Le moteur peut se mettre à tourner tout seul au prochain démarrage.',
    'write.phase.reading': 'Lecture et vérification du contrôleur',
    'write.phase.comparing': 'Lecture et comparaison',
    'write.phase.restarting': 'Redémarrage du contrôleur',
    'write.phase.sending': 'Écriture',
    'write.phase.verifying': 'Relecture et comparaison',
    'write.attempt':
        'Essai {count} sur {total}. Cela peut prendre jusqu’à une demi-minute.',
    'write.keepOpen':
        'N’éteignez pas le véhicule, ne débranchez rien et ne fermez pas cette page.',
    'write.phaseCompare': 'Rien n’est modifié dans le contrôleur.',
    'write.pages': 'Parties envoyées : {count} sur {total}.',
    'write.interrupted':
        'Interrompue après {count} parties sur {total}. Les modifications sont là, mais seul un redémarrage montre si elles restent.',
    'write.interrupted#count.one':
        'Interrompue après {count} partie sur {total}. Les modifications sont là, mais seul un redémarrage montre si elles restent.',
    'write.failed.interrupted': 'L’écriture a été interrompue',
    'write.failed.refused': 'Rien n’a été envoyé cette fois',
    'write.failed.compare': 'La comparaison n’a pas fonctionné',
    'write.failed.restart': 'Le redémarrage n’a pas été confirmé',
    'write.failed.notRestarted': 'Le contrôleur n’a pas été redémarré',
    'write.after.title': 'Les réglages ont été envoyés. Et maintenant ?',
    'write.after.note':
        '« Redémarrer » coupe l’entraînement, puis compare. Cela seul montre si les réglages restent. « Vérifier » compare sans redémarrage.',
    'write.restart.title': 'Redémarrer le contrôleur ?',
    'write.restart.note':
        'Cela coupe l’entraînement pendant quelques secondes, puis compare les réglages. Ne touchez pas à l’accélérateur.',
    'write.after.restart': 'Redémarrer',
    'write.after.check': 'Vérifier',
    'write.after.done': 'Terminé',
    'write.notCompared':
        'On ne sait toujours pas mieux qu’avant ce que le contrôleur contient. Vérifiez la connexion, et comparez à nouveau.',
    'write.earlier': 'Dernière comparaison à {time}',
    'write.earlier.details':
        'Cette comparaison ne dit pas ce que le contrôleur contient maintenant.',
    'write.earlier.different':
        'Depuis cette comparaison, Revvia a lu d’autres réglages dans un contrôleur, donc elle n’est peut-être plus vraie.',
    'write.otherOpenTitle': 'Un autre problème n’est pas résolu',
    'write.otherOpen':
        'Un contrôleur a encore un problème dû à une autre écriture.',
    'write.showOther': 'Afficher ce problème',
    'write.which':
        'Revvia a écrit dans un contrôleur à {time} : {what}. Est-ce le même ? Et a-t-il été éteint et rallumé depuis {since} ?',
    'write.whichSilent':
        'Revvia a écrit dans un contrôleur à {time} : {what}. Est-ce le même ?',
    'write.whichDifferent':
        'Les réglages ne sont pas ceux que Revvia connaissait à {since}.',
    'write.whichTitle': 'De quel contrôleur s’agit-il ?',
    'write.whichHelp':
        'Revvia ne peut pas distinguer deux contrôleurs du même type. Si vous choisissez « Le même » à tort, il propose des réglages de l’autre. Si vous n’en avez pas la certitude, vérifiez d’abord.',
    'write.whichOff':
        'Vous ne savez pas s’il a été éteint ? Dites qu’il ne l’a pas été. Vous pourrez l’éteindre et le rallumer plus tard.',
    'write.isSame': 'Le même',
    'write.isSameOff': 'Le même, il a été éteint',
    'write.isSameOn': 'Le même, il n’a pas été éteint',
    'write.isAnother': 'Un autre',
    'write.notConnected':
        'Cela ne concerne pas le contrôleur qui est connecté maintenant.',
    'write.notStored':
        'Cela n’a pas pu être stocké sur cet appareil, et est perdu quand cette page est fermée ou rechargée. Libérez de l’espace, ou quittez la fenêtre privée.',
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
    'write.verdict.mixed': 'Redémarrez le contrôleur avant toute autre chose',
    'write.verdict.failed':
        'Le contrôleur n’a peut-être pas mémorisé les réglages',
    'write.verdict.old': 'Le contrôleur a toujours les anciens réglages',
    'write.verdict.lost': 'Le contrôleur a de nouveau les anciens réglages',
    'write.verdict.partly': 'Tout n’est pas comme prévu',
    'write.verdict.unchecked':
        'Les réglages ont été relus, mais il manque une vérification',
    'write.verdict.unproven': 'Les réglages sont dans le contrôleur',
    'write.verdict.unknown':
        'On ne sait pas ce que le contrôleur contient maintenant',
    'write.stored.details': 'Relus deux fois. Tout est comme prévu.',
    'write.stored.unproven':
        'Avant un redémarrage, le contrôleur peut montrer ce qui a été envoyé sans l’avoir mémorisé. Seul un redémarrage montre si les réglages restent.',
    'write.stored.others': 'Relus deux fois. Tout le reste est comme prévu.',
    'write.otherData.details':
        'Relus deux fois. Chaque réglage dont la signification est connue est comme prévu, mais autre chose est différent :',
    'write.otherData.meaning':
        'On ne sait pas à quoi cela sert. D’autres ont vu cela après une écriture qui a fonctionné, donc c’est peut-être normal.',
    'write.accepted.details':
        'Vous avez choisi de garder ce que le contrôleur contient, et non ce qui a été envoyé : {fields}.',
    'write.left.details':
        'Cela n’a pas été écrit. Le contrôleur a toujours : {fields}.',
    'write.memory.details':
        'Relus, et comme prévu. Le contrôleur signale aussi le défaut 9, « Écriture en mémoire », ce qui peut être normal jusqu’à un redémarrage. Seul le redémarrage montre si les réglages ont été mémorisés.',
    'write.mixed.details':
        'Le contrôleur n’a pas confirmé cette écriture. Jusqu’à un redémarrage, il peut montrer un mélange d’anciens et de nouveaux réglages, donc rien ne peut être écrit avant cela.',
    'write.waits':
        'Tout n’est pas tel que cela a été envoyé. Avant un redémarrage, cela ne dit rien sur ce qui a été mémorisé.',
    'write.fault9':
        'Le défaut 9, « Écriture en mémoire », est normal entre une écriture et un redémarrage. Il ne dit rien sur la mémorisation des réglages.',
    'write.failed.details':
        'Le défaut 9, « Écriture en mémoire », est toujours là après un redémarrage. Ce n’est pas attendu. Il y a peut-être un problème avec les réglages mémorisés.',
    'write.kept.details':
        'Comparés à {time}, après un redémarrage du contrôleur. Tout est comme prévu.',
    'write.learned.details': 'L’auto-apprentissage a trouvé : {values}.',
    'write.old.details':
        'Relus deux fois. Ce sont les derniers réglages qui étaient corrects, d’avant cette écriture ou d’avant une écriture précédente qui a mal tourné.',
    'write.old.kept':
        'Lus après un redémarrage du contrôleur. Ce sont les derniers réglages qui étaient corrects.',
    'write.old.waits':
        'Les modifications ne sont pas là. Seul un redémarrage montre ce qui a été mémorisé.',
    'write.old.refused':
        'Tout a été envoyé, mais les modifications ne sont pas là. Certains contrôleurs ne permettent pas de modifications.',
    'write.old.interrupted':
        'L’écriture a été interrompue, et rien n’en est resté.',
    'write.old.lost':
        'Les nouveaux réglages étaient là après l’écriture, mais le contrôleur ne les a pas gardés.',
    'write.count': 'Tel qu’envoyé : {count} sur {total}.',
    'write.stillOld':
        '{field} : toujours {now}. La valeur devrait être {wanted}.',
    'write.isOther':
        '{field} : maintenant {now}. La valeur devrait être {wanted}.',
    'write.alsoOther': 'Aussi différents : {fields}.',
    'write.canOther':
        'Probablement les réglages du bus CAN : maintenant {now}. La valeur devrait être {wanted}.',
    'write.noMemoryState': 'Le contrôleur n’a pas dit s’il a un défaut.',
    'write.notConfirmed':
        'Le contrôleur n’a pas confirmé qu’il les a reçus. C’est peut-être normal pour cette version. Vérifiez à nouveau après un redémarrage.',
    'write.otherBytes':
        'Des données sans signification connue ont changé, à : {bytes}.',
    'write.unknown.details':
        'Les réglages ont été envoyés, mais n’ont pas pu être relus. Le contrôleur les a peut-être tous, en partie ou pas du tout.',
    'write.unknown.blind':
        'Tout a été envoyé, mais le contrôleur n’a pas répondu. C’est normal jusqu’à un redémarrage.',
    'write.others':
        'Si cela ne fonctionne pas ou n’est pas ce que vous voulez :',
    'write.step.doNotDrive':
        'N’utilisez pas le véhicule tant que ce n’est pas résolu.',
    'write.step.doNotDriveThat':
        'N’utilisez pas ce véhicule-là tant que ce n’est pas résolu.',
    'write.step.keepOn':
        'Si vous le pouvez, laissez le véhicule allumé pour le moment.',
    'write.step.connect':
        'Vérifiez les connecteurs, et connectez-vous à nouveau.',
    'write.step.compare': 'Lisez et comparez. Cela ne modifie rien.',
    'write.step.compareAfter':
        'Quand Revvia pose la question, choisissez « Le même, il a été éteint ». S’il ne la pose pas, utilisez « Éteint et rallumé, comparer ».',
    'write.step.restart':
        'Éteignez le véhicule, attendez quelques secondes, et rallumez-le.',
    'write.step.anyway':
        'Ou utilisez « Vérifier quand même », si une correspondance vous suffit.',
    'write.step.restartButton':
        'Appuyez sur « Redémarrer le contrôleur ». Revvia fait le reste. Si cela ne fonctionne pas, suivez ces étapes :',
    'write.step.restartNow': 'Éteignez et rallumez le véhicule.',
    'write.step.restartToUse':
        'Éteignez le véhicule, attendez quelques secondes, et rallumez-le. Certains réglages ne sont peut-être utilisés qu’après cela.',
    'write.step.learning':
        '⚠ L’auto-apprentissage est activé : le moteur peut se mettre à tourner tout seul au prochain démarrage. D’abord, fixez-le solidement, ou mettez le véhicule sur un support, avec les roues motrices décollées du sol.',
    'write.step.learningRestart':
        'Éteignez le véhicule, attendez 10 secondes, et rallumez-le. Laissez le moteur terminer.',
    'write.step.learningPort':
        'Quand le moteur a terminé, remettez ce port sur son ancienne fonction, et écrivez cela : {ports}. N’écrivez pas toute la sauvegarde. Cela annulerait ce qui a été appris.',
    'write.step.checkAgain':
        'Quand Revvia pose la question, choisissez « Le même, il a été éteint ». S’il ne la pose pas, utilisez « Éteint et rallumé, comparer ». Cela seul montre que les réglages ont été gardés.',
    'write.step.checkMemory':
        'Quand Revvia pose la question, choisissez « Le même, il a été éteint ». S’il ne la pose pas, utilisez « Éteint et rallumé, comparer ».',
    'write.step.checkOld':
        'Quand Revvia pose la question, choisissez « Le même, il a été éteint ». S’il ne la pose pas, utilisez « Éteint et rallumé, comparer ». Cela seul montre que les anciens réglages restent.',
    'write.step.canId':
        'Le contrôleur ne répond pas après le démarrage ? L’ID CAN ou les réglages du bus CAN sont peut-être différents maintenant. Appuyez sur « Réessayer », et Revvia cherche aussi d’autres ID CAN. Si cela n’aide pas, utilisez le connecteur série, ou écrivez les anciens réglages sans lire d’abord.',
    'write.step.power':
        'S’il ne répond pas, éteignez le véhicule, attendez 10 secondes, rallumez-le, et connectez-vous à nouveau.',
    'write.step.oldAgain':
        'Le contrôleur a les réglages d’avant, et il n’a rien de ce qui a été envoyé depuis. Vous pouvez essayer encore une fois.',
    'write.step.tryAgain':
        'Pour essayer encore une fois, utilisez « Ouvrir ce qu’il devrait contenir », et écrivez cela.',
    'write.step.memoryStays':
        'Jusque-là, personne ne sait si les réglages restent. Si le défaut est toujours là après le redémarrage, il y a peut-être un problème avec les réglages mémorisés.',
    'write.step.repair':
        'Le contrôleur a peut-être besoin d’être réparé. Vous pouvez le redémarrer et comparer encore une fois.',
    'write.step.accept':
        'S’il n’accepte jamais ces valeurs, ou si vous les avez modifiées avec un autre logiciel, vous pouvez garder ce que le contrôleur contient.',
    'write.step.keep':
        'Revvia ne peut pas écrire ce qui est encore différent. Vous pouvez garder ce que le contrôleur contient.',
    'write.step.keepOther':
        'Si la différence reste et que tout fonctionne, utilisez « Garder ce que le contrôleur contient ». Revvia n’avertit alors plus.',
    'write.step.report':
        'Enregistrez le rapport de problème, et demandez de l’aide avec celui-ci.',
    'write.step.wrongOne':
        'Si c’est finalement un autre contrôleur, n’y écrivez pas. Connectez-vous à nouveau, et choisissez « Un autre ».',
    'write.step.model':
        'Revvia n’écrit jamais le numéro de modèle après une lecture. Le logiciel d’origine remplace un numéro inconnu par 5, et cela reste ainsi.',
    'write.step.maybeLearned':
        'Si le moteur a fait son auto-apprentissage depuis l’écriture, utilisez « Garder ce que le contrôleur contient ». S’il ne l’a pas fait, le contrôleur n’a pas gardé ce qui a été envoyé : utilisez « Ouvrir ce qu’il devrait contenir », et écrivez cela.',
    'write.step.writeAgain':
        'Utilisez « Ouvrir ce qu’il devrait contenir », et écrivez cela.',
    'write.step.stop':
        'N’écrivez pas à nouveau la même chose, car cela n’a pas fonctionné. Enregistrez le rapport de problème, et demandez de l’aide avec celui-ci.',
    'write.step.factory':
        'N’écrivez pas à nouveau la même chose. En mode usine, une écriture ne mémorise aucun des réglages, seulement des limites supérieures cachées. Le numéro 15 comme marque peut l’activer, et dans certaines versions une sous-tension d’exactement 2,1 V. Le lien ci-dessous explique comment en sortir.',
    'write.step.limited':
        'N’écrivez pas à nouveau la même chose. Le contrôleur a peut-être abaissé la valeur à une limite cachée, que Revvia ne peut ni lire ni modifier. Enregistrez le rapport de problème, ou continuez avec la valeur plus basse.',
    'write.step.restore':
        'Pour revenir en arrière, utilisez « Ouvrir les réglages d’avant », et écrivez-les.',
    'write.step.noBackup':
        'Cette écriture n’a pas de sauvegarde. Pour revenir en arrière, ouvrez un fichier de réglages et écrivez-le.',
    'write.step.connectThat':
        'Connectez le contrôleur dans lequel l’écriture a eu lieu, et dites que c’est le même. Il est alors comparé.',
    'write.step.blind':
        'Si le contrôleur ne répond jamais, ouvrez des réglages avec les boutons ci-dessous, et écrivez-les sans lire d’abord. Cela est proposé tant qu’il est connecté et ne répond pas.',
    'write.step.blindHelp':
        'Utilisez le connecteur série du contrôleur, ou enregistrez le rapport de problème ci-dessous et demandez de l’aide.',
    'write.button.compare': 'Lire et comparer',
    'write.button.connect': 'Connecter',
    'write.button.isSame': 'C’est finalement le même',
    'write.button.report': 'Enregistrer le rapport de problème',
    'write.button.restart': 'Redémarrer le contrôleur',
    'write.button.restarted': 'Éteint et rallumé, comparer',
    'write.button.accept': 'Garder ce que le contrôleur contient',
    'write.button.anyway': 'Vérifier quand même',
    'write.button.base': 'Ouvrir les réglages d’avant',
    'write.button.wanted': 'Ouvrir ce qu’il devrait contenir',
    'write.button.close': 'Fermer ce message',
    'write.closeTitle': 'Fermer cet avertissement ?',
    'write.closeQuestion':
        'Ce n’est pas résolu, et Revvia ne vous le rappellera plus. Il demande seulement de quel contrôleur il s’agit avant la prochaine écriture.',
    'write.closeAction': 'Fermer l’avertissement',
    'write.acceptTitle': 'Garder ce que le contrôleur contient ?',
    'write.acceptQuestion':
        'Revvia considère ces valeurs comme correctes et n’avertit plus.',
    'write.backups': 'Sauvegardes sur cet appareil',
    'write.backupsHelp':
        'D’avant chacune des 20 dernières écritures. Effacer les données de cette page les supprime.',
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
    'risk.batteryCurrent':
        'Un courant de batterie trop élevé, aussi lors de la charge en freinant, peut griller le contrôleur. La protection de la batterie peut aussi couper l’alimentation pendant la conduite.',
    'risk.brakeSwitch':
        'Si cela ne correspond pas au contacteur de frein, le moteur peut continuer à tirer pendant que vous freinez. Dans d’autres versions, c’est la réduction du bruit du moteur, et le moteur peut tourner trop vite à haute vitesse.',
    'risk.calibration':
        'Avec un nombre faux, il se peut que les limites de tension et de courant ne protègent pas la batterie et le contrôleur. Les manuels ne voient pas de raison de le modifier.',
    'risk.canId':
        'Cela change probablement l’ID CAN du contrôleur. Il se peut que d’autres programmes et l’écran du véhicule ne puissent plus le joindre.',
    'risk.directionPort':
        'D’après son nom, cette fonction change le sens de rotation du moteur, peut-être d’un certain angle. Si cela ne correspond pas, le moteur peut trembler, tourner dans le mauvais sens ou s’emballer, peut-être aussi pendant la conduite.',
    'risk.fluxWeakening':
        'Une valeur trop élevée peut affaiblir définitivement les aimants du moteur et griller le contrôleur.',
    'risk.interlockPort':
        'D’après son nom, cette fonction arrête le moteur à certains moments, par exemple en mode parking ou avec un siège vide. Sans elle, ou avec un mauvais signal, le moteur peut tourner de façon inattendue.',
    'risk.limpHomePort':
        'Tant que ceci est activé, le véhicule peut rouler sans l’accélérateur, en marche avant ou en marche arrière. En général, il faut d’abord un défaut de l’accélérateur ou du frein, mais certaines versions n’en ont pas besoin. Le véhicule peut continuer à rouler quand ceci est désactivé. Dans ce cas, maintenez le frein serré et éteignez le véhicule. Essayez le mode dégradé uniquement avec les roues motrices décollées du sol.',
    'risk.motorMatch':
        'Si cela ne correspond pas au moteur, il peut trembler, tourner dans le mauvais sens ou s’emballer.',
    'risk.outputPort':
        'Le contrôleur commande alors cette broche au lieu de la lire. Si un interrupteur ou un capteur y est connecté, le contrôleur peut être endommagé.',
    'risk.overvoltage':
        'Si elle est trop élevée, la batterie et le contrôleur peuvent être endommagés.',
    'risk.phaseCurrent':
        'Les manuels disent de seulement réduire le courant de phase. Un courant trop élevé, ou élevé trop longtemps, fait surchauffer et grille le contrôleur.',
    'risk.powerPort':
        'Pour le relais principal ou sa précharge. Avec un mauvais réglage, il se peut que le véhicule ne s’allume pas, perde sa puissance pendant la conduite, ou endommage le relais.',
    'risk.regeneration':
        'Cela charge la batterie. Si c’est trop, la protection de la batterie peut la couper, et le contrôleur peut griller.',
    'risk.reversePort':
        'Le véhicule peut rouler tout seul en marche arrière, sans l’accélérateur, tant que ceci est activé. Le frein le retient. Dans certaines versions, il se peut que cela ne s’arrête pas quand ceci est désactivé, mais seulement quand le véhicule est éteint. Essayez-le uniquement avec les roues motrices décollées du sol.',
    'risk.reverseSpeed':
        'Un manuel dit de ne pas utiliser plus de 30 % en marche arrière, à cause des accidents.',
    'risk.safetyPort':
        'Pour un frein, la béquille latérale ou l’arrêt d’urgence. Avec un mauvais réglage, il se peut que le moteur continue à tourner alors qu’il doit s’arrêter, ou que le frein s’active pendant la conduite.',
    'risk.secureBoot':
        'Il se peut que le véhicule soit prêt à rouler dès qu’il est allumé, sans l’interrupteur de sécurité. Le moteur peut tourner de façon inattendue.',
    'risk.selfLearning':
        'Le moteur peut se mettre à tourner tout seul au prochain démarrage, pour apprendre son angle et ses paires de pôles. Fixez-le solidement, ou mettez le véhicule sur un support, avec les roues motrices décollées du sol. Redonnez ensuite au port son ancienne fonction. Seules certaines versions font cela.',
    'risk.startPhaseCurrent':
        'Un manuel dit que le courant de phase au démarrage ne doit pas être supérieur à la limite du courant de phase. Le contrôleur peut surchauffer et griller.',
    'risk.temperature':
        'Le moteur ou le contrôleur devient plus chaud avant d’être protégé, et peut être endommagé.',
    'risk.temperaturePort':
        'Ce port a le capteur de température du moteur. Sans la bonne fonction, il se peut que le contrôleur ne remarque pas un moteur trop chaud. Les manuels disent de ne pas le modifier.',
    'risk.throttleEnd':
        'La pleine puissance commence à cette tension. Si elle est plus basse, ouvrir un peu l’accélérateur peut déjà donner la pleine puissance.',
    'risk.throttlePort':
        'Dans certaines versions, cette fonction prend l’accélérateur sur le bus CAN. Il se peut que le moteur tourne sans que l’on utilise l’accélérateur, ou qu’il ne le suive pas.',
    'risk.throttleProtect':
        'Il se peut que le contrôleur ne remarque pas un fil d’accélérateur coupé. Le moteur pourrait tourner sans que l’on utilise l’accélérateur.',
    'risk.throttleStart':
        'Si cette valeur est inférieure à la tension de l’accélérateur relâché, le moteur peut démarrer tout seul dès que le véhicule est allumé.',
    'risk.undervoltage':
        'La batterie peut être trop déchargée. Si sa protection la coupe pendant qu’elle fournit du courant, le contrôleur peut griller.',
    'risk.weakFlux':
        'Avec un nombre faux, le moteur peut trembler, perdre de la puissance ou devenir trop chaud à haute vitesse. Un manuel dit de ne pas le modifier. Procédez par petites étapes, et regardez les valeurs des axes du moteur.',
    'risk.brand':
        '15 n’est pas une marque. Une écriture ne mémorise alors aucun des réglages, seulement le modèle et des limites supérieures cachées, et le contrôleur semble être en lecture seule.',
    'risk.currentTimeOff':
        'Dans une version du firmware, la limite de courant du mode sport s’applique alors tout le temps, à tous les niveaux de vitesse, au lieu de descendre à « Limite du courant de charge ».',
    'risk.hillDescent':
        'Un manuel dit que cela ne convient pas aux moteurs-roues, car l’arbre du moteur peut se desserrer.',
    'risk.hillHold':
        'Cela cesse de retenir le véhicule quand le contrôleur devient trop chaud, et le véhicule peut se mettre à rouler.',
    'risk.phaseTime':
        'Un courant trop élevé pendant trop longtemps fait surchauffer et grille le contrôleur. 0 désactive cette protection.',
    'risk.rateOfDecline':
        'Le moteur peut continuer à tirer plus longtemps que prévu après que vous avez relâché l’accélérateur.',
    'risk.speedLimitsOff':
        'Les limites pour les niveaux de vitesse, le limiteur de vitesse, la marche arrière et l’aide à la poussée ne fonctionnent que lorsque cela est activé. Le véhicule peut aller beaucoup plus vite que prévu, aussi en marche arrière.',
    'risk.startingTorque':
        'Avec plus de 0, le véhicule pourrait partir tout seul quand il est allumé.',

    // Electrical safety. The second is next to every advice about faults
    // that is about wires, plugs or the relay. The first is above those faults.
    'safety.highVoltage':
        'Danger, haute tension : 48 à 96 V, plus avec une batterie pleine. Un choc électrique ou un court-circuit peut tuer, même quand le véhicule est éteint.',
    'safety.wiring': 'Haute tension, même quand le véhicule est éteint.',
    'notice.bridge.busFailed':
        'Il y a eu trop d’erreurs sur le bus CAN, donc l’adaptateur a cessé d’envoyer. Vérifiez les connecteurs et les fils, puis déconnectez-vous et reconnectez-vous.',
    'notice.bridge.otherAdapter':
        'Un autre adaptateur parle aussi au contrôleur. Déconnectez-le, ou débranchez-le.',
    'notice.bridge.pair':
        'Si votre appareil demande l’association, acceptez-la. Cet adaptateur est-il nouveau pour cet appareil, ou a-t-il oublié cet appareil ? Alors supprimez « Revvia CAN Bridge » dans les réglages Bluetooth de cet appareil s’il s’y trouve. Maintenez le grand bouton de l’adaptateur appuyé pendant 3 secondes jusqu’à ce qu’il clignote en cyan (bleu-vert), relâchez-le, et connectez-vous à nouveau dans les 60 secondes.',
    'notice.bridge.vehicle':
        'L’adaptateur n’entend rien sur le bus CAN. Allumez le véhicule, et vérifiez les connecteurs.',

    // Messages above the tabs
    'notice.cancelled':
        'Aucun adaptateur n’a été choisi. S’il n’était pas dans la liste, vérifiez sa fiche et son alimentation.',
    'notice.closing': 'Fermeture de la dernière connexion d’abord.',
    'notice.connecting':
        'Connexion en cours. Si le navigateur affiche une liste, choisissez votre adaptateur.',
    'notice.file': 'Affichage du fichier {name}, pas du contrôleur.',
    'notice.fileUnknown':
        'Affichage du fichier {name}. Le contrôleur a peut-être d’autres réglages.',
    'notice.fileSame':
        'Affichage du fichier {name}. Le contrôleur a les mêmes réglages.',
    'notice.last':
        'Lu à {time}, pas en direct. Le contrôleur est peut-être différent maintenant.',
    'notice.locked':
        'Ce contrôleur est verrouillé. Avec le numéro 15 comme marque, il ne mémorise aucun des réglages que vous écrivez.',
    'notice.channel':
        'Ce contrôleur utilise le canal CAN {channel}, donc il se peut que d’autres appareils ne l’entendent pas. Laissez le véhicule allumé jusqu’à ce que le contrôleur soit de nouveau sur le canal A.',
    'notice.noAnswer':
        'Pas de réponse du contrôleur. Allumez le véhicule, et vérifiez l’adaptateur.',
    'notice.noAnswerBluetooth':
        'L’adaptateur Bluetooth habituel n’a pas de bus CAN. Il fonctionne seulement sur le connecteur série du contrôleur.',
    'notice.write.running':
        'Écriture des réglages dans le contrôleur. Laissez le véhicule allumé.',
    'notice.write.problem': 'Une écriture ne s’est pas bien terminée.',
    'notice.write.compare':
        'Les nouveaux réglages n’ont pas encore été comparés après un redémarrage. Éteignez et rallumez le véhicule, connectez-vous, et comparez.',
    'notice.write.compareOld':
        'Le contrôleur a les réglages d’avant la dernière écriture. Éteignez et rallumez le véhicule, connectez-vous, et comparez.',
    'notice.write.memory':
        'Seul un redémarrage montre ce que la dernière écriture a mémorisé. Éteignez et rallumez le véhicule, connectez-vous, et comparez.',
    'notice.write.otherData':
        'Après la dernière écriture, certaines données sans signification connue sont différentes. C’est peut-être normal.',
    'notice.write.unreadable':
        'Certaines données stockées à propos d’une écriture ne peuvent pas être lues. Elles concernent peut-être un problème qui n’est pas résolu.',
    'notice.silent':
        'Si le contrôleur ne répond jamais, vous pouvez aussi écrire sans lire d’abord.',
    'notice.write.learning':
        'Un port est encore réglé sur l’auto-apprentissage. Le moteur peut se mettre à tourner tout seul au prochain démarrage. Remettez le port sur son ancienne fonction quand c’est terminé.',
    'notice.reconnecting': 'La connexion a été coupée. Reconnexion ...',

    // Tabs without settings

    // What happened to changes that were not stored in the controller
    'edits.discarded':
        'Vos modifications ont été abandonnées, car le contrôleur a d’autres réglages maintenant. C’est peut-être un autre contrôleur. Abandonné : {fields}.',
    'edits.fileDiscarded':
        'Le fichier a été fermé ou remplacé. Modifications abandonnées : {fields}.',
    'edits.kept':
        'Nouvelle connexion, mêmes réglages, donc vos modifications sont toujours là : {fields}. Annulez-les si c’est un autre contrôleur.',
    'empty.noAnswer': 'Rien à afficher tant que le contrôleur ne répond pas.',
    'empty.notConnected':
        'Connectez-vous à un contrôleur, ou ouvrez un fichier de réglages.',
    'empty.unsupported':
        'Ce navigateur ne peut pas se connecter à un contrôleur, mais vous pouvez ouvrir un fichier de réglages.',
    'empty.waiting': 'En attente du contrôleur.',

    // Times
    'time.minutes': '{count} min',
    'time.seconds': '{count} s',

    // File tab
    'file.settings': 'Réglages',
    'file.open': 'Ouvrir un fichier de réglages',
    'file.saveSettings': 'Enregistrer le fichier de réglages',
    'file.changes': 'Un fichier enregistré contient {changes}.',
    'file.read': 'Relire',
    'file.showFile': 'Afficher le fichier ouvert',
    'file.writing': 'Sauvegardes et écriture',
    'file.backups': 'Sauvegardes et écriture',
    'file.live': 'Données en direct',
    'file.liveHelp':
        'Depuis l’ouverture de l’app. Perdu quand elle est fermée.',
    'file.saveLive': 'Enregistrer les données en direct (CSV)',
    'file.clearLive': 'Effacer les données en direct',
    'file.clearLiveQuestion':
        'Effacer les graphiques, les statistiques et les défauts ? Cela ne peut pas être annulé.',
    'file.liveCleared': 'Données en direct effacées',
    'file.report': 'Rapport de problème',
    'file.reportHelp':
        'Pour l’auteur, quand quelque chose ne fonctionne pas. Il contient vos réglages, vos adaptateurs, votre navigateur et le modèle de votre téléphone, aussi des connexions précédentes. Toute personne qui le reçoit peut lire cela.',
    'file.saveReport': 'Enregistrer le rapport de problème',
    'file.eraseReport': 'Effacer le rapport de problème',
    'file.eraseReportQuestion':
        'Effacer le rapport de problème ? Un problème peut être difficile à reproduire. Cela ne peut pas être annulé.',
    'file.reportErased': 'Rapport de problème effacé',
    'file.saved': '{name} enregistré dans vos téléchargements',
    'file.savedChanges':
        '{name} enregistré, avec {changes}. Le contrôleur n’est pas modifié.',
    'file.without':
        'Pas dans le fichier, car cela ne peut pas être utilisé : {fields}.',
    'file.unfinished':
        'Pas dans le fichier, car ce n’est pas terminé : {fields}.',
    'source.none': 'Il n’y a pas encore de réglages à enregistrer.',
    'source.controller': 'Affiché maintenant : le contrôleur, lu à {time}.',
    'source.expired':
        'Affiché maintenant : le contrôleur, lu à {time}. Il n’a pas toujours répondu depuis, et est peut-être différent maintenant.',
    'source.file': 'Affiché maintenant : le fichier {name}, pas le contrôleur.',
    'source.last':
        'Affiché maintenant : le contrôleur, lu à {time} avant sa déconnexion. Pas en direct.',

    // Saved settings and comparing
    'saved.title': 'Réglages enregistrés',
    'saved.link': 'Réglages enregistrés et comparaison',
    'saved.new': 'Enregistrer sous un nom',
    'saved.name': 'Nom',
    'saved.note': 'Note',
    'saved.save': 'Enregistrer',
    'saved.done': 'Enregistré : {name}',
    'saved.withChanges': 'Inclut {changes} de votre part.',
    'saved.without':
        'Non inclus, car cela ne peut pas encore être utilisé : {fields}.',
    'saved.noName': 'Saisissez un nom.',
    'saved.nameTaken': 'Ce nom est déjà utilisé.',
    'saved.failed':
        'Cela n’a pas pu être stocké. Le navigateur n’a pas assez de place ou ne le permet pas.',
    'saved.unreadable':
        'Ce qui est stocké ici est endommagé ou vient d’une version plus récente de Revvia. Rien n’y est modifié.',
    'saved.gone': 'Ces réglages ont été supprimés dans un autre onglet.',
    'saved.list': 'Enregistrés dans ce navigateur',
    'saved.none': 'Rien n’est encore enregistré.',
    'saved.help':
        'Effacer les données de cette page les supprime. Enregistrez aussi les plus importants dans un fichier.',
    'saved.rename': 'Renommer',
    'saved.renameLabel': 'Renommer : {name}',
    'saved.delete': 'Supprimer',
    'saved.deleteQuestion':
        'Supprimer ces réglages enregistrés ? Cela ne peut pas être annulé.',
    'saved.sameAsController': 'Identique au contrôleur',
    'saved.different': 'Différences avec le contrôleur : {count}',
    'saved.same': 'Le contrôleur a les mêmes réglages que : {name}.',
    'saved.differentFrom':
        'Réglages du contrôleur qui diffèrent de « {name} » : {count}.',
    'saved.compare': 'Comparer',
    'saved.compareLabel': 'Comparer : {name}',
    'saved.compareHelp':
        'Pour cela, enregistrez des réglages, ouvrez un fichier ou lisez le contrôleur.',
    'saved.controller': 'Contrôleur, lu : {time}',
    'saved.file': 'Fichier : {name}',
    'saved.backup': 'Sauvegarde : {name}',
    'saved.count': 'Différences : {count}',
    'saved.noDifference': 'Aucune différence',
    'saved.ignored':
        'Non comparés, car le contrôleur les modifie lui-même : octets {bytes}.',
    'saved.unknownData': 'Données sans signification connue',
    'saved.byte': 'Octet {number}',

    // Problems. The code of the problem is added to these.
    'problem.unknown': 'Un problème est survenu. Détails :',
    'problem.alreadyConnected':
        'Une autre connexion est encore ouverte. Fermez-la d’abord.',
    'problem.blocked':
        'Le navigateur a bloqué l’adaptateur. Vérifiez les autorisations de cette page, et rechargez-la.',
    'problem.bluetoothUnavailable':
        'Le Bluetooth n’est pas disponible. Activez-le, et autorisez-le pour le navigateur.',
    'problem.bluetoothUnreachable':
        'L’adaptateur n’a pas répondu. Vérifiez son alimentation, rapprochez-vous, et déconnectez-le des autres appareils.',
    'problem.bluetoothLost':
        'La connexion Bluetooth a été perdue. Rapprochez-vous, et connectez-vous à nouveau.',
    'problem.notAnAdapter':
        'Cet appareil n’est pas un adaptateur série. Connectez-vous à nouveau et choisissez-en un autre.',
    'problem.adapterUnsupported':
        'Cet adaptateur Bluetooth n’est pas encore pris en charge. Veuillez enregistrer le rapport de problème dans l’onglet « Fichier » et l’envoyer à l’auteur.',
    'problem.bridgeBusFailed':
        'Il y a eu trop d’erreurs sur le bus CAN, donc rien n’a été envoyé. Vérifiez les connecteurs et les fils, puis déconnectez-vous et reconnectez-vous.',
    'problem.bridgeForSettings':
        'Cet adaptateur est connecté pour les réglages. Déconnectez-le d’abord sur la page « Connexion », puis relancez l’enregistrement.',
    'problem.bridgeInUse':
        'Un autre téléphone, ordinateur ou programme utilise cet adaptateur, par Bluetooth ou USB. Déconnectez-le d’abord là-bas, puis réessayez.',
    'problem.bridgeIncomplete':
        'Tous les réglages ne sont pas arrivés au contrôleur, donc il n’a rien mémorisé.',
    'problem.bridgeNoUsb':
        'Pas de réponse par USB. Il faut pour cela un Revvia CAN Bridge avec la version 2.2 du logiciel ou une version plus récente. S’il en a une plus ancienne, installez la plus récente, ou connectez-le par Bluetooth.',
    'problem.bridgeNotRestarted':
        'L’adaptateur n’a pas redémarré le contrôleur. Éteignez et rallumez le véhicule.',
    'problem.bridgeNotSent':
        'L’adaptateur n’a rien écrit. Vérifiez les réglages, et réessayez.',
    'problem.bridgeReadFirst':
        'Cet adaptateur n’écrit dans un contrôleur qu’après avoir lu ses réglages.',
    'problem.bridgeRecords':
        'Cet adaptateur enregistre en ce moment. Arrêtez d’abord l’enregistrement sur la page « Capture », puis connectez-vous à nouveau.',
    'problem.bridgeRefused':
        'Le contrôleur a refusé les réglages et n’a rien mémorisé.',
    'problem.bridgeSilent':
        'L’adaptateur n’entend rien sur le bus CAN. Allumez le véhicule, vérifiez les connecteurs, et connectez-vous à nouveau.',
    'problem.bridgeSmallPackets':
        'Le Bluetooth n’envoie ici que de petits paquets, et les réglages en demandent de plus grands. Déconnectez-vous et reconnectez-vous. Si cela n’aide pas, utilisez un autre téléphone ou ordinateur.',
    'problem.bridgeTooOld':
        'Le logiciel de ce Revvia CAN Bridge est trop ancien pour cela. Installez le plus récent.',
    'problem.bridgeUnreachable':
        'L’adaptateur n’a pas répondu. Vérifiez son alimentation, rapprochez-vous, et déconnectez-le des autres appareils. A-t-il oublié cet appareil ? Alors supprimez « Revvia CAN Bridge » dans les réglages Bluetooth de cet appareil, maintenez le grand bouton de l’adaptateur appuyé pendant 3 secondes jusqu’à ce qu’il clignote en cyan, et connectez-vous à nouveau dans les 60 secondes.',
    'problem.bridgeUnsupported': 'Cet adaptateur ne peut pas faire cela.',
    'problem.cableLost':
        'La connexion à l’adaptateur a été perdue. Vérifiez la fiche USB, et connectez-vous à nouveau.',
    'problem.cableOpen':
        'L’adaptateur ne s’est pas ouvert. Fermez les autres programmes et pages qui l’utilisent, ou rebranchez-le.',
    'problem.cableUnsupported':
        'Cet appareil USB ne fonctionne pas de cette manière. Essayez l’autre méthode USB, ou un autre adaptateur.',
    'problem.sendStuck':
        'L’adaptateur n’accepte plus de données. Connectez-vous à nouveau.',
    'problem.sendFailed':
        'L’envoi à l’adaptateur a échoué. Connectez-vous à nouveau.',
    'problem.notPaired':
        'L’adaptateur ne connaît pas cet appareil. Si « Revvia CAN Bridge » se trouve dans les réglages Bluetooth de cet appareil, supprimez-le d’abord à cet endroit. Ensuite, maintenez le grand bouton de l’adaptateur appuyé pendant 3 secondes jusqu’à ce qu’il clignote en cyan, recommencez dans les 60 secondes, et autorisez l’association. Si le voyant est devenu vert fixe, mais que cet appareil ne s’est pas connecté, un autre appareil a été associé : maintenez le bouton appuyé pendant 10 secondes pour que l’adaptateur les oublie tous, et refaites l’association.',
    'problem.notListening':
        'L’adaptateur ne fait pas qu’écouter en ce moment, donc rien n’est enregistré. Si un autre onglet ou programme l’utilise, déconnectez-le d’abord là-bas, puis recommencez. Sinon, débranchez-le du véhicule.',
    'problem.notRecordingAdapter':
        'Ce n’est pas un adaptateur CAN avec le logiciel Revvia CAN Bridge. Choisissez-en un autre.',
    'problem.adapterFormat':
        'Le logiciel de l’adaptateur ne correspond pas à cette version de Revvia. Mettez les deux à jour.',
    'problem.adapterSettings':
        'L’adaptateur n’a pas accepté les réglages. Pendant que le véhicule est stationné, éteignez et rallumez l’adaptateur, et recommencez.',
    'problem.adapterChanged':
        'Une autre page ou un autre programme a modifié les réglages de l’adaptateur, l’enregistrement s’est donc terminé. Tout ce qui précède est stocké. Fermez cette page ou ce programme, et recommencez.',
    'problem.adapterInUse':
        'Un autre onglet de Revvia utilise l’adaptateur. Arrêtez d’abord son enregistrement.',
    'problem.usbAccess':
        'L’adaptateur USB ne s’est pas ouvert. Fermez les autres programmes et pages qui l’utilisent, ou rebranchez-le. Pour Linux, voir « Par où commencer ? ».',
    'problem.usbBusy':
        'Un autre programme ou pilote utilise l’adaptateur USB, par exemple gs_usb sous Linux. Voir « Par où commencer ? ».',
    'problem.usbUnknown':
        'Ce n’est pas un adaptateur CAN avec le logiciel candleLight (gs_usb). Si c’est un port série, choisissez l’autre type d’adaptateur USB.',
    'problem.usbNotSilent':
        'Cet adaptateur USB ne peut pas écouter seulement, il n’est donc pas utilisé. Son logiciel est peut-être trop ancien.',
    'problem.usbBitRate':
        'Cet adaptateur USB n’a pas cette vitesse. Choisissez-en une autre.',
    'problem.serialAccess':
        'L’adaptateur USB ne s’est pas ouvert. Fermez les autres programmes et pages qui l’utilisent, ou attendez une minute après l’avoir branché. Pour Linux, voir « Par où commencer ? ».',
    'problem.serialNotSilent':
        'Cet adaptateur USB n’est pas utilisé, car il se peut qu’il n’écoute pas seulement, et qu’il perturbe le bus CAN. Voir « Par où commencer ? » pour un autre logiciel.',
    'problem.serialUnknown':
        'Cet appareil USB n’a pas répondu comme un adaptateur CAN. Rebranchez-le, ou choisissez l’autre type.',
    'problem.usbSetup':
        'L’adaptateur USB n’a pas accepté les réglages. Rebranchez-le et réessayez.',
    'problem.usbLost':
        'L’adaptateur USB a été perdu, l’enregistrement s’est donc terminé. Tout ce qui précède est stocké. Débranchez l’adaptateur de l’ordinateur, car il peut encore être actif sur le bus CAN. Démarrez ensuite un autre enregistrement.',
    'problem.usbUnplugged':
        'L’adaptateur USB a été perdu avant le début de l’enregistrement. Rebranchez-le et réessayez.',
    'problem.storageFull':
        'Cet appareil est plein. Ce qui a été stocké avant est toujours là. Enregistrez vos enregistrements et vos trajets dans des fichiers, puis supprimez-les ici.',
    'problem.storageFailed':
        'Le navigateur n’a pas pu stocker ou lire cela, peut-être à cause d’une fenêtre privée ou d’un appareil plein. Ce qui a été stocké avant est toujours là.',
    'problem.recordingDeleted':
        'Cela n’est plus sur cet appareil. Un autre onglet l’a peut-être supprimé.',
    'problem.rideFile':
        'Ce n’est pas un fichier de trajet de Revvia, ou il a été modifié ou endommagé. Rien n’a été stocké.',
    'problem.rideFileSize': 'Ce fichier est trop gros pour un trajet.',
    'problem.rideOpening':
        'Un autre onglet a supprimé ce trajet pendant son ouverture. Rien n’a été stocké. Ouvrez à nouveau le fichier.',
    'problem.rideVersion':
        'Ce fichier de trajet vient d’une autre version de Revvia. Mettez l’app à jour.',
    'problem.disconnected': 'La connexion au contrôleur s’est terminée.',
    'problem.writeOffline': 'Il n’y a pas de connexion au contrôleur.',
    'problem.writeNoRead':
        'Le contrôleur n’a pas envoyé ses réglages. Vérifiez la connexion et réessayez.',
    'problem.writeReadsDiffer':
        'Deux lectures des réglages n’étaient pas identiques. Vérifiez les connecteurs et réessayez.',
    'problem.writeChanged':
        'Le contrôleur a d’autres réglages que ceux de l’écran, ou c’est un autre contrôleur. Regardez à nouveau la liste.',
    'problem.writeNoLive':
        'Le contrôleur n’a pas dit si le moteur est à l’arrêt. Réessayez.',
    'problem.writeMixed':
        'La dernière écriture n’a pas été confirmée, donc les réglages peuvent être un mélange d’anciens et de nouveaux. Rien n’a été envoyé. Redémarrez d’abord le contrôleur.',
    'problem.writeMotor':
        'Le moteur tourne. Attendez qu’il soit à l’arrêt, et ne touchez pas à l’accélérateur.',
    'problem.writeFault':
        'Le contrôleur signale un nouveau défaut : concernant lui-même, sa mémoire ou un moteur qui s’est emballé. Éteignez et rallumez le véhicule. Si le défaut reste, cette page demande si vous voulez écrire quand même.',
    'problem.writeFactory':
        'Rien n’a été envoyé. Ces réglages peuvent activer un mode usine qui n’en mémorise aucun, et vous n’avez pas confirmé cela pour exactement ces valeurs. Recommencez l’écriture, et lisez l’avertissement.',
    'problem.writeNoBackup':
        'La sauvegarde n’a pas pu être stockée, peut-être à cause d’une fenêtre privée ou d’un appareil plein.',
    'problem.writeSlept':
        'Cet appareil était en veille ou trop lent, donc l’opération s’est arrêtée. Gardez l’écran allumé.',
    'problem.writeNotRead':
        'Le contrôleur n’a pas envoyé ses réglages, ou n’a pas envoyé deux fois les mêmes.',
    'problem.writeOnlyByHand':
        'L’auto-apprentissage ou le mode usine est peut-être activé. Revvia ne redémarre donc pas ce contrôleur tout seul.',
    'problem.writeOtherTab':
        'Un autre onglet de Revvia est en train d’écrire. Allez dans cet onglet.',
    'problem.writeTabBusy':
        'Un autre onglet de Revvia continue d’utiliser la connexion. Fermez tous les autres onglets, et réessayez.',
    'problem.writeAnswers':
        'Le contrôleur répond finalement, donc rien n’a été écrit sans sauvegarde. Attendez ses réglages, et écrivez de la manière normale. S’ils n’apparaissent jamais, vérifiez les connecteurs.',
    'problem.writeNoise':
        'Rien n’a été écrit. Quelque chose est arrivé, mais ce n’était pas une réponse complète : une mauvaise connexion, ou un adaptateur qui répète ce qui est envoyé. Vérifiez les connecteurs, ou utilisez un autre adaptateur.',
    'problem.writeOther':
        'Vous avez dit que c’est un autre contrôleur. Pour comparer, connectez celui dans lequel l’écriture a eu lieu.',
    'problem.writeWhich':
        'Dites d’abord si c’est le contrôleur dans lequel l’écriture précédente a eu lieu.',
    'problem.writeCompared':
        'Le contrôleur a d’abord été comparé, et ne contient pas ce qui a été écrit auparavant. Regardez cela sur cette page avant d’écrire.',
    'problem.writeUnreadable':
        'Certaines données stockées à propos d’écritures ne peuvent pas être lues, et Revvia ne les écrase pas. Mettez-les d’abord de côté, avec le bouton sur cette page.',
    'problem.fileSize':
        'Trop gros pour un fichier de réglages. Choisissez un fichier .ini de cette app ou du logiciel d’origine.',
    'problem.fileRead':
        'Le fichier n’a pas pu être lu. Choisissez-le à nouveau.',
    'problem.fileLine':
        'Ce n’est pas un fichier de réglages. La ligne {line} n’est pas un nombre de -128 à 255.',
    'problem.fileCount':
        'Ce fichier de réglages n’est pas complet. Il contient {count} nombres au lieu de {expected}.',
    'problem.fileCount#count.one':
        'Ce fichier de réglages n’est pas complet. Il contient {count} nombre au lieu de {expected}.',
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
    'dashboard.axes': 'Afficher les valeurs des axes du moteur (sans unité)',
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
    'dashboard.legend':
        'Ligne : moyenne sur 5 secondes, entourée de la plage de la valeur la plus basse à la plus haute. Rouge : au-delà d’une limite des réglages, des pièces ou la batterie peuvent être endommagées. Jaune : près d’une telle limite, et la puissance est peut-être déjà réduite. Sans couleurs, aucune limite n’est connue ou proche.',
    'dashboard.historyNote':
        'Gardé jusqu’à la fermeture de l’app. Pour en garder plus, enregistrez un trajet sur la page « Trajet », ou enregistrez cela dans l’onglet « Fichier ».',
    'dashboard.batteryLevelNote':
        'Le niveau de la batterie est envoyé par la batterie elle-même sur le bus CAN. Il peut être faux sur certains véhicules.',
    'chart.danger': 'zone rouge',
    'chart.dangerReached': 'La zone rouge a été atteinte.',
    'chart.warning': 'zone jaune',
    'chart.warningReached': 'La zone jaune a été atteinte.',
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

    'faults.clearQuestion':
        'Effacer cette liste ? Les défauts actifs reviennent. Rien ne change dans le contrôleur.',
    'metric.rpm': 'Vitesse du moteur',
    'metric.power': 'Puissance de la batterie',
    'metric.current': 'Courant de batterie',
    'metric.voltage': 'Tension de la batterie',
    'metric.batteryLevel': 'Niveau de la batterie',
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
    'fault.11': 'Moteur trop rapide',
    'fault.12': 'Moteur trop chaud',
    'fault.13': 'Surintensité (logiciel)',
    'fault.14': 'Panne de l’accélérateur',
    'fault.15': 'Erreur du capteur de courant 1',
    'fault.16': 'Erreur du capteur de courant 2',
    'fault.17': 'Panne du frein',
    'fault.18': 'Relais principal fermé trop tôt ou coincé',
    'fault.19': 'Panne de l’étage de commande (driver)',
    'fault.20': 'Court-circuit d’un MOSFET côté haut',
    'fault.21': 'Fil de phase non connecté',
    'fault.22': 'Court-circuit d’un fil de phase',
    'fault.23': 'Panne d’une puce du contrôleur',
    'fault.24': 'Échec de la précharge',
    'fault.27': 'Contrôleur trop chaud',
    'fault.31': 'L’état de charge est 0',
    'fault.unknown': 'Défaut inconnu {bit}',

    // What to check
    'faultHelp.1':
        'Le courant était beaucoup trop élevé. Arrêtez-vous, éteignez le véhicule, et cherchez des fils du moteur endommagés ou qui se touchent.',
    'faultHelp.2':
        'Chargez la batterie. Si elle est pleine, éteignez le véhicule et regardez ses connecteurs.',
    'faultHelp.3':
        'Éteignez le véhicule. Regardez s’il y a de l’eau ou des dommages sur le connecteur et les fils fins des capteurs Hall du moteur.',
    'faultHelp.4':
        'Cela peut arriver en freinant avec une batterie pleine. Sinon, vérifiez le chargeur et la limite de surtension.',
    'faultHelp.5':
        'Les capteurs de courant n’étaient pas à zéro au démarrage. Éteignez et rallumez le véhicule. Si le défaut revient, le contrôleur a peut-être besoin d’être réparé.',
    'faultHelp.6':
        'Vérifiez que rien ne bloque le moteur ou ce qu’il entraîne, et que les freins ne sont pas coincés.',
    'faultHelp.7':
        'Normal après la commande à distance. Sinon, la tension de l’accélérateur est hors de ses limites. Relâchez l’accélérateur, puis éteignez et rallumez le véhicule. Si le défaut revient, éteignez le véhicule et regardez le connecteur de l’accélérateur.',
    'faultHelp.8':
        'Le moteur a tourné alors qu’il ne devait pas. Vérifiez l’accélérateur et les réglages du moteur.',
    'faultHelp.9':
        'Normal après une écriture ou l’auto-apprentissage, jusqu’à un redémarrage. Si le défaut reste, il y a peut-être un problème avec les réglages mémorisés. Éteignez et rallumez le véhicule, et comparez les réglages.',
    'faultHelp.11':
        'Le moteur a tourné plus vite que le contrôleur ne le permet. Relâchez l’accélérateur, freinez et laissez le véhicule s’arrêter. Si le défaut reste, éteignez et rallumez le véhicule. S’il revient, roulez moins vite. Dans certaines versions, il peut aussi signifier que le courant du moteur est incorrect. S’il apparaît aussi à basse vitesse, ne roulez plus.',
    'faultHelp.12':
        'Arrêtez-vous et laissez refroidir le moteur. Dans les firmwares 94 et 30, il s’agit du moteur. D’autres versions peuvent désigner le contrôleur, regardez donc les deux températures.',
    'faultHelp.13':
        'Accélérez plus doucement. Si le défaut revient, éteignez le véhicule et regardez les fils du moteur.',
    'faultHelp.14':
        'Le contrôleur ne reçoit pas de bon signal de l’accélérateur. Éteignez le véhicule, et regardez le connecteur et les fils de l’accélérateur.',
    'faultHelp.15':
        'Le contrôleur ne peut pas mesurer le courant. Éteignez et rallumez le véhicule. Si le défaut revient, le contrôleur a peut-être besoin d’être réparé.',
    'faultHelp.16':
        'Le contrôleur ne peut pas mesurer le courant. Éteignez et rallumez le véhicule. Si le défaut revient, le contrôleur a peut-être besoin d’être réparé.',
    'faultHelp.17':
        'Le frein était actionné pendant le démarrage du contrôleur. Relâchez-le, puis éteignez et rallumez le véhicule. Si le défaut revient, vérifiez que les contacteurs de frein fonctionnent et que le frein n’est pas actionné en permanence.',
    'faultHelp.18':
        'Il y avait de la tension derrière le relais principal avant qu’il doive se fermer. Éteignez le véhicule, et regardez les connecteurs du relais. Il a peut-être besoin d’être remplacé.',
    'faultHelp.19':
        'La partie du contrôleur qui commande le moteur est en panne, ou le moteur ou ses fils. Éteignez le véhicule, et regardez les gros fils du moteur. S’ils semblent en bon état, faites contrôler le moteur et le contrôleur.',
    'faultHelp.20':
        'Un transistor de puissance du contrôleur est en panne, ou des fils du moteur se touchent. Éteignez le véhicule et ne le déplacez pas loin. Le contrôleur a peut-être besoin d’être réparé.',
    'faultHelp.21':
        'Un des trois gros fils du moteur n’a pas de contact. Éteignez le véhicule et regardez-les.',
    'faultHelp.22':
        'Les gros fils du moteur se touchent ou touchent un autre métal, ou le contrôleur est en panne. Éteignez le véhicule et regardez les fils.',
    'faultHelp.23':
        'Un défaut à l’intérieur du contrôleur. Éteignez et rallumez le véhicule. Si le défaut revient, le contrôleur a besoin d’être réparé.',
    'faultHelp.24':
        'Le contrôleur n’a pas pu charger ses condensateurs à l’allumage. Éteignez le véhicule, et regardez les connecteurs de la batterie et le relais principal.',
    'faultHelp.27':
        'Arrêtez-vous et laissez refroidir le contrôleur. Dans les firmwares 94 et 30, il s’agit du contrôleur. D’autres versions peuvent désigner le moteur, regardez donc les deux températures. Vérifiez que l’air peut atteindre le contrôleur.',
    'faultHelp.31':
        'La batterie signale qu’elle est vide. Chargez-la. Si elle est pleine, éteignez le véhicule et regardez les connecteurs de la batterie.',
    'faultHelp.unknown':
        'Revvia ne connaît pas ce défaut. Enregistrez le rapport de problème dans l’onglet « Fichier » et envoyez-le à l’auteur.',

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
    'option.voltage.5': '108 V',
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
    'fieldHelp.voltage':
        'La tension nominale. Une batterie pleine a plus. Ne dépassez pas ce pour quoi le contrôleur est prévu. Les limites de tension ci-dessous ne suivent pas ce réglage.',
    'field.overvoltage': 'Limite de surtension',
    'fieldHelp.overvoltage':
        'Au-dessus, le moteur ne reçoit pas de puissance. Si elle est trop basse, il se peut que le véhicule ne roule pas avec une batterie pleine. Réglez-la selon votre batterie.',
    'field.softUndervoltage': 'Limite de sous-tension (puissance réduite)',
    'fieldHelp.softUndervoltage':
        'En dessous, la puissance baisse progressivement, jusqu’à zéro à la limite de sous-tension. Les manuels disent 3 V au-dessus de cette limite.',
    'field.underVoltage': 'Limite de sous-tension',
    'fieldHelp.underVoltage':
        'En dessous, le moteur ne reçoit pas de puissance. Une valeur plus haute laisse plus d’énergie dans la batterie. Réglez-la selon votre batterie.',
    'field.undervoltageVariation': 'Reprise après sous-tension',
    'fieldHelp.undervoltageVariation':
        'De combien la tension doit remonter après un arrêt pour sous-tension avant que le véhicule fonctionne à nouveau. Les manuels disent 1 V.',
    'field.voltageCalibration': 'Étalonnage de la tension',
    'fieldHelp.voltageCalibration':
        'Corrige la tension de batterie mesurée. Une mauvaise valeur peut causer de faux défauts de sous-tension ou de surtension. Sans unité.',
    'field.doubleVoltageDetection': 'Détection de double tension',
    'fieldHelp.doubleVoltageDetection':
        'Autorise aussi une batterie d’une catégorie de tension au-dessus ou en dessous. Un manuel dit qu’un port a aussi besoin de la fonction pour cela. Dans les firmwares 94, 30 et 260S, l’autre tension reçoit alors de mauvaises valeurs, par exemple pour la vitesse. Laissez donc cela désactivé.',
    'field.doubleVoltageDetectHigh': 'Double tension, valeur par défaut',
    'fieldHelp.doubleVoltageDetectHigh':
        'Si la tension nominale est la plus basse ou la plus haute des deux.',
    'field.busCurrentLimit': 'Limite du courant de charge',
    'fieldHelp.busCurrentLimit':
        'Le courant le plus élevé pour charger la batterie quand le moteur freine. Au maximum ce que la batterie autorise. Certaines batteries ne peuvent pas être chargées en freinant, demandez donc au fabricant de la vôtre. Dans une version du firmware, le courant de batterie pendant la conduite descend à cette valeur après un certain temps, si « Le mode sport a une limite de temps » est activé.',
    'field.phaseCurrentMax': 'Limite du courant de phase',
    'fieldHelp.phaseCurrentMax':
        'Le courant vers le moteur, qui crée le couple. Une valeur plus haute accélère plus et produit plus de chaleur. La valeur la plus haute dépend du modèle. Sans unité.',
    'field.currentCalibration': 'Étalonnage du courant',
    'fieldHelp.currentCalibration':
        'Corrige le courant de batterie mesuré. Sans unité.',
    'field.throttleLowProtect': 'Tension de défaut basse',
    'fieldHelp.throttleLowProtect':
        'Une tension plus basse est un défaut de l’accélérateur, par exemple un fil coupé. Doit être en dessous de la tension de l’accélérateur relâché.',
    'field.throttleStart': 'Tension de départ',
    'fieldHelp.throttleStart':
        'Le moteur démarre au-dessus. Doit être au-dessus de la tension de l’accélérateur relâché. Si la valeur est beaucoup plus haute, la première partie de l’accélérateur ne fait rien.',
    'field.throttleEnd': 'Tension à fond',
    'fieldHelp.throttleEnd':
        'Pleine puissance à partir de cette tension. Si votre accélérateur ne l’atteint jamais, vous n’avez jamais la pleine puissance.',
    'field.throttleHighProtect': 'Tension de défaut haute',
    'fieldHelp.throttleHighProtect':
        'Une tension plus haute est un défaut de l’accélérateur, par exemple un court-circuit. Doit être au-dessus de la tension de l’accélérateur à fond, et en dessous de son alimentation de 5 V.',
    'field.startingTorque': 'Couple de démarrage',
    'fieldHelp.startingTorque':
        'Seulement pour les moteurs à réducteur : rattrape le jeu entre les dents au démarrage. Généralement 0.',
    'field.torqueSmoothingFactor': 'Couple d’engrènement',
    'fieldHelp.torqueSmoothingFactor':
        'Seulement pour les moteurs à réducteur : engrène les pignons sans à-coup. Une valeur plus haute retarde le couple maximal. 0 signifie désactivé.',
    'field.rateOfRise': 'Rapidité d’accélération',
    'fieldHelp.rateOfRise':
        'À quelle vitesse la puissance suit quand vous ouvrez l’accélérateur. Une valeur plus haute est plus rapide.',
    'field.rateOfDecline': 'Rapidité de décélération',
    'fieldHelp.rateOfDecline':
        'À quelle vitesse la puissance baisse quand vous relâchez l’accélérateur. Une valeur plus haute est plus rapide.',
    'field.softStart': 'Démarrage progressif',
    'fieldHelp.softStart': 'Accélère doucement à partir de l’arrêt.',
    'field.softStartGrade': 'Niveau du démarrage progressif',
    'fieldHelp.softStartGrade':
        'Le manuel dit qu’une valeur plus haute donne plus de puissance au démarrage.',
    'field.secureBoot': 'Démarrage sécurisé',
    'fieldHelp.secureBoot':
        'L’interrupteur de sécurité doit être utilisé avant que le véhicule fonctionne. Sans un tel interrupteur, il se peut qu’il ne fonctionne pas du tout. Le logiciel d’origine appelle cela « Secure boot ».',
    'field.model': 'Modèle',
    'fieldHelp.model':
        'Tel que signalé par le contrôleur. Il peut différer de l’étiquette. L’adaptateur bleu USB vers CAN affiche EM-100S (20) pour chaque contrôleur.',
    'field.brand': 'Marque',
    'fieldHelp.brand':
        'Le fabricant du véhicule. L’effet de la plupart des numéros est inconnu.',
    'field.softwareVersion': 'Version du firmware',
    'fieldHelp.softwareVersion':
        'Des versions différentes peuvent signaler le même numéro. L’adaptateur bleu USB vers CAN affiche 2.32 pour chaque contrôleur.',
    'field.hardwareVersion': 'Version du matériel',

    'fieldHelp.hardwareVersion':
        'N’est peut-être pas exacte. L’adaptateur bleu USB vers CAN affiche 1.13 pour chaque contrôleur.',
    'field.maxRpmGear1': 'Vitesse du niveau bas',
    'fieldHelp.maxRpmGear1':
        'La vitesse maximale du moteur au niveau bas, en pourcentage de « Vitesse du contrôle de descente ». Ne fonctionne que lorsque le contrôle de descente est activé.',
    'field.maxRpmGear2': 'Vitesse du niveau moyen',
    'fieldHelp.maxRpmGear2':
        'La vitesse maximale du moteur au niveau moyen, en pourcentage de « Vitesse du contrôle de descente ». Ne fonctionne que lorsque le contrôle de descente est activé.',
    'field.maxRpmGear3': 'Vitesse du niveau haut',
    'fieldHelp.maxRpmGear3':
        'La vitesse maximale du moteur au niveau haut, en pourcentage de « Vitesse du contrôle de descente ». Ne fonctionne que lorsque le contrôle de descente est activé.',
    'field.gear1AmpMax': 'Courant du niveau bas',
    'fieldHelp.gear1AmpMax':
        'En pourcentage du courant de batterie le plus élevé. Une valeur plus basse donne moins de puissance.',
    'field.gear2AmpMax': 'Courant du niveau moyen',
    'fieldHelp.gear2AmpMax':
        'En pourcentage du courant de batterie le plus élevé. Une valeur plus basse donne moins de puissance.',
    'field.gearChangingSwitch': 'Commande des niveaux',
    'fieldHelp.gearChangingSwitch':
        'Un bouton pour le niveau suivant, ou un commutateur avec une position pour chacun. La fonction d’un port doit correspondre.',
    'field.defaultGear': 'Niveau à l’allumage',
    'fieldHelp.defaultGear':
        'Utilisé seulement quand les niveaux changent avec un bouton-poussoir.',
    'field.sportCurrentLimit': 'Limite de courant du mode sport',
    'fieldHelp.sportCurrentLimit':
        'Le courant de batterie le plus élevé à tous les niveaux. Les niveaux bas et moyen en reçoivent un pourcentage. Une valeur plus haute donne plus de puissance et de chaleur.',
    'field.fluxWeakening': 'Défluxage du mode sport',
    'fieldHelp.fluxWeakening':
        'Fait tourner le moteur plus vite, avec moins de couple. Les versions plus anciennes n’utilisent cela qu’en mode sport, les plus récentes à tous les niveaux de vitesse. Les manuels indiquent 3000, 4000 et 5000 comme valeur la plus haute. Ce qui est sûr dépend du moteur.',
    'field.sportModeTimeLimit': 'Le mode sport a une limite de temps',
    'fieldHelp.sportModeTimeLimit':
        'Autorise le courant élevé du mode sport seulement pendant le temps ci-dessous, contre la surchauffe. Le logiciel d’origine appelle cela « Automatic logout ».',
    'field.sportModeDuration': 'Durée du mode sport',
    'fieldHelp.sportModeDuration':
        'Le temps le plus long en mode sport. Dans une version du firmware, avec un courant élevé à n’importe quel niveau.',
    'field.sportModeRecoveryTime': 'Temps de récupération du mode sport',
    'fieldHelp.sportModeRecoveryTime':
        'L’attente après cela jusqu’à ce que le mode sport fonctionne à nouveau. Dans une version du firmware, le courant élevé à n’importe quel niveau.',
    'field.speedLimiter': 'Limiteur de vitesse',
    'fieldHelp.speedLimiter':
        'Limite la vitesse au pourcentage ci-dessous. Peut aussi être une fonction d’un port. Votol dit que le niveau ne peut pas être changé quand cela est activé.',
    'field.speedLimit': 'Vitesse limitée',
    'fieldHelp.speedLimit': 'En pourcentage de la vitesse maximale.',
    'field.reverseSpeedMax': 'Vitesse en marche arrière',
    'fieldHelp.reverseSpeedMax': 'En pourcentage de la vitesse maximale.',
    'field.cruiseControl': 'Régulateur de vitesse',
    'fieldHelp.cruiseControl':
        'Maintient la vitesse sans l’accélérateur. Freiner ou faire quoi que ce soit d’autre y met fin. Nécessite un port avec une fonction de régulateur de vitesse.',
    'field.hillDescentControlHDC': 'Contrôle de descente (HDC)',
    'fieldHelp.hillDescentControlHDC':
        'Limite le moteur à la vitesse ci-dessous, et freine au-dessus. Les autres limites de vitesse ne fonctionnent que lorsque cela est activé. Les programmes Votol plus récents appellent cela « Constant speed ».',
    'field.hillDescentControlSpeed': 'Vitesse du contrôle de descente',
    'fieldHelp.hillDescentControlSpeed':
        'La vitesse maximale du moteur. Le contrôle de descente freine au-dessus. Les limites pour les niveaux, le limiteur de vitesse, la marche arrière et l’aide à la poussée en sont des pourcentages.',
    'field.hillHoldControlHHC': 'Maintien en côte (HHC)',
    'fieldHelp.hillHoldControlHHC':
        'Empêche le véhicule de reculer au démarrage en côte, pendant un moment. Chauffe le contrôleur. Un manuel dit que c’est pour les véhicules à trois roues.',
    'field.movingVehicleBooster': 'Aide à la poussée',
    'fieldHelp.movingVehicleBooster':
        'Le moteur aide quand vous poussez le véhicule. Le logiciel d’origine appelle cela « Moving vehicle booster ».',
    'field.movingVehicleBoosterSpeed': 'Vitesse de l’aide à la poussée',
    'fieldHelp.movingVehicleBoosterSpeed':
        'En pourcentage de la vitesse maximale du moteur. Les manuels disent la vitesse de la marche, au maximum 3 km/h.',
    'field.movingVehicleBoosterTorque': 'Couple de l’aide à la poussée',

    'fieldHelp.movingVehicleBoosterTorque':
        'Avec quelle force le moteur aide. Sans unité.',
    'field.motorVType': 'Type de moteur',
    'fieldHelp.motorVType':
        'Où sont les aimants dans le rotor : à sa surface (habituel pour les moteurs-roues), ou à l’intérieur en V (habituel pour les moteurs centraux).',
    'field.polePairs': 'Paires de pôles',
    'fieldHelp.polePairs':
        'Paires de pôles magnétiques dans le moteur. Demandez à son fabricant. Un nombre faux donne une vitesse fausse.',
    'field.hallShiftAngle': 'Angle des capteurs Hall',
    'fieldHelp.hallShiftAngle':
        'Comment les capteurs de position (capteurs Hall) sont placés dans le moteur. Les manuels disent que c’est généralement -60 pour les moteurs-roues.',
    'field.exchangeHallYellowBlue': 'Inverser les fils Hall jaune et bleu',
    'fieldHelp.exchangeHallYellowBlue':
        'Comme si l’on inversait ces deux fils fins des capteurs, pour correspondre au moteur.',
    'field.exchangePhaseBlueGreen': 'Inverser les fils de phase bleu et vert',
    'fieldHelp.exchangePhaseBlueGreen':
        'Comme si l’on inversait ces deux gros fils du moteur, pour correspondre au moteur.',
    'field.motorRotationReversed': 'Sens de rotation du moteur',
    'fieldHelp.motorRotationReversed':
        'Dans quel sens le moteur tourne en marche avant. Dépend de la façon dont il est monté.',
    'field.motorKP': 'Régulation du courant KP',
    'fieldHelp.motorKP':
        'Avec quelle force le contrôleur corrige le courant du moteur. Baissez cette valeur si le moteur est bruyant. Un manuel dit de ne pas la modifier. Dans les versions plus anciennes, c’est le défluxage au niveau haut.',
    'field.fluxWeakeningKI': 'Régulation du courant KI',
    'fieldHelp.fluxWeakeningKI':
        'Corrige les erreurs du courant du moteur qui persistent. Si le moteur tremble à haute vitesse, ne modifiez cette valeur que de 50 à la fois : deux manuels l’augmentent, un la baisse. Le logiciel d’origine l’appelle « Flux-Weakening Value ».',
    'field.weakFluxCalibration': 'Coefficient de défluxage',
    'fieldHelp.weakFluxCalibration':
        'Ajuste finement les axes du moteur quand le défluxage rend le moteur plus rapide. Le manuel fait cela en regardant les valeurs des axes du moteur, et ne voit pas de raison de le modifier.',
    'field.fluxCompensation': 'Compensation du défluxage',
    'fieldHelp.fluxCompensation':
        'Répartit le courant du moteur pour obtenir le plus de couple (MTPA). Pour les moteurs-roues, les manuels disent 15, ou 10 à 20. Les moteurs centraux ont besoin de plus.',
    'field.overModulation': 'Surmodulation (KD)',
    'fieldHelp.overModulation':
        'Un peu plus de vitesse avec la même tension. Un manuel dit 0 à 14 pour les moteurs-roues et 10 à 20 pour les moteurs centraux, un autre dit de ne pas la modifier.',
    'field.damping': 'Amortissement',
    'fieldHelp.damping':
        'Empêche le moteur de tourner tout seul. Si la valeur est trop haute, il s’arrête trop vite et est bruyant à l’arrêt. Le manuel dit 10 à 30. D’autres versions utilisent cela pour l’antipatinage, avec des nombres beaucoup plus hauts.',
    'field.startPhaseCurrent': 'Courant de phase au démarrage',
    'fieldHelp.startPhaseCurrent':
        'La limite du courant de phase au début de l’accélération. Une valeur plus haute démarre plus fort. Dans les versions plus anciennes, c’est le défluxage au niveau moyen.',
    'field.phaseLimitCurrent': 'Courant de phase réduit',
    'fieldHelp.phaseLimitCurrent':
        'Le courant de phase qui est autorisé tout le temps. Plus n’est autorisé que pendant le temps de protection ci-dessous.',
    'field.phaseLimitTime': 'Temps de protection',
    'fieldHelp.phaseLimitTime':
        'Pendant combien de temps plus que le courant de phase réduit est autorisé, pour protéger les condensateurs. Sans unité.',
    'field.motorHighTemp': 'Moteur : début de réduction de puissance',
    'fieldHelp.motorHighTemp':
        'La puissance baisse à partir de cette température. Nécessite un port avec le bon capteur de température du moteur.',
    'field.motorOverTemp': 'Moteur : arrêt',
    'fieldHelp.motorOverTemp':
        'Le moteur ne reçoit pas de puissance à partir de cette température. Réglez-la entre les deux autres. Nécessite un port avec le bon capteur de température du moteur.',
    'field.motorMaxTemp': 'Moteur : fin de réduction de puissance',
    'fieldHelp.motorMaxTemp':
        'Où la puissance atteindrait zéro, mais le moteur s’arrête déjà à la température ci-dessus. Une valeur plus basse fait baisser la puissance plus vite. Votol dit 10 °C (18 °F) de plus que celle ci-dessus. Nécessite un port avec le bon capteur de température du moteur.',
    'field.controllerTempLimit': 'Contrôleur : début de réduction de puissance',
    'fieldHelp.controllerTempLimit':
        'La puissance baisse à partir de cette température, et s’arrête à environ 20 °C (36 °F) de plus. Une version du firmware utilise 120 °C au lieu de valeurs en dessous de 51 °C ou au-dessus de 199 °C. Certaines versions n’utilisent pas cela, ou l’utilisent pour autre chose.',
    'field.regenerativeBrakingEBS': 'Freinage régénératif (EBS)',
    'fieldHelp.regenerativeBrakingEBS':
        'Avec quelle force le moteur freine et charge la batterie. Une valeur trop élevée peut faire glisser les roues sur une route mouillée. Les manuels disent 8 à 20 % pour deux roues, et 20 à 30 % pour trois ou quatre. 0 signifie désactivé, pour les batteries qui ne peuvent pas être chargées de cette manière.',
    'field.lowBrake': 'Frein à l’état bas (Low brake)',
    'fieldHelp.lowBrake':
        'Un contacteur de frein qui relie à la masse. D’autres versions appellent cela « Motor noise reduction », et disent d’augmenter « Coefficient de défluxage » de 25 avec cela, sinon le moteur tourne trop vite à haute vitesse.',
    'field.speedometerOutputOneLin': 'Signal du compteur de vitesse',
    'fieldHelp.speedometerOutputOneLin':
        'Ce dont l’écran du véhicule a besoin. La fonction d’un port doit correspondre.',
    'field.speedometerAdjustment': 'Correction du compteur de vitesse',
    'fieldHelp.speedometerAdjustment':
        'Corrige l’écran, pas la vitesse du véhicule. Dans une version du firmware, 9428 signifie aucune correction. Sinon : vitesse réelle divisée par vitesse affichée, fois 64, arrondi, fois 256. Certaines versions n’utilisent pas cela, ou l’utilisent pour autre chose. Dans ce cas, n’y touchez pas.',

    // Ports
    'portPart.Fud': 'Variante',
    'portPartHelp.Fud':
        'Le logiciel d’origine les appelle seulement F, U et D. Avec la sortie Hall du compteur de vitesse, F est pour un nombre et U pour la vitesse.',
    'portPart.Io': 'Direction',
    'portPartHelp.Io':
        'Si le contrôleur lit cette broche (un interrupteur) ou la commande (un voyant). Doit correspondre à la fonction.',
    'portPart.La': 'Autre niveau actif',
    'portPartHelp.La':
        'Inverse la tension qui active la fonction. LA dans le logiciel d’origine.',
    'portPart.Program': 'Fonction',
    'portPartHelp.Program':
        'Doit correspondre à ce qui est connecté, et aux autres réglages de la fonction. Un ID CAN ici peut rendre le contrôleur injoignable pour les programmes.',
    'portPart.Sw': 'À impulsion',
    'portPartHelp.Sw':
        'Pour un bouton qui revient tout seul, pas un interrupteur. SW dans le logiciel d’origine.',
    'portPartOriginal.Fud': 'Page 5, F/U/D',
    'portPartOriginal.Io': 'Page 5, IO',
    'portPartOriginal.La': 'Page 5, LA',
    'portPartOriginal.Program': 'Page 5, {number}: {name}',
    'portPartOriginal.Sw': 'Page 5, SW',
    'ports.activeLevel': 'autre niveau actif (LA)',
    'ports.input': 'Entrée',
    'ports.momentary': 'à impulsion (SW)',
    'ports.nothing.94': 'Ne fait rien dans le firmware 94.',
    'ports.nothing.30': 'Ne fait rien dans le firmware 30.',
    'ports.nothing.both': 'Ne fait rien dans les firmwares 94 et 30.',
    'ports.output': 'Sortie (IO)',
    'ports.unknown': 'Fonction inconnue',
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
    // Their names say little. These are what firmware 94 does.
    'portFunction.18': 'Options de freinage et d’accélérateur',
    'portFunction.43':
        'Interrupteur de vitesse basse, avec celui de vitesse haute',
    'portFunction.62':
        'Frein magnétique (témoin ou accélérateur dans certaines versions)',
    'portFunction.70': 'Marche arrière par appui long',
    'portFunction.118': 'Glissement limité pour deux contrôleurs',
    'portFunction.119': 'Accélérateur doux',
    // The CAN ID of the controller
    'portFunction.120': 'ID CAN H',
    'portFunction.121': 'ID CAN G',
    'portFunction.122': 'ID CAN F',
    'portFunction.123': 'ID CAN E',
    'portFunction.124': 'ID CAN D',
    'portFunction.125': 'ID CAN C',
    'portFunction.126': 'ID CAN B',
    'portFunction.127': 'ID CAN A',
    'portFunctionHelp.6':
        'Dans les firmwares 94, 260S, EM100GT et FD, maintenir ce bouton appuyé quand le véhicule est presque à l’arrêt active aussi la marche arrière, si un autre port a une fonction qui permet la marche arrière, comme « Marche arrière ». Il se peut que ce bouton ne l’arrête pas. Éteindre le véhicule l’arrête.',
    'portFunctionHelp.18':
        'Dans les firmwares 94 et 30, les options de ce port changent la façon dont le véhicule roule, et sa broche n’est pas utilisée. « À impulsion » : le moteur freine quand l’accélérateur est relâché, avec la force indiquée par « Freinage régénératif (EBS) ». « Autre niveau actif » : avec l’accélérateur partiellement ouvert, la puissance baisse à mesure que le moteur tourne plus vite. Avec les deux, il se peut que le moteur freine aussi pendant que l’accélérateur est ouvert. Si plusieurs ports ont cette fonction ou un ID CAN, un seul d’entre eux compte.',
    'portFunctionHelp.30':
        'Dans le firmware 30 et beaucoup d’autres versions, le véhicule roule tout seul en marche arrière, sans l’accélérateur, tant que ceci est activé. Dans les firmwares 94, 260S et quelques autres versions, l’accélérateur n’a aucun effet tant que ceci est activé, et peut-être aussi ensuite, jusqu’à ce que le véhicule soit éteint. Avec ces versions aussi, le véhicule peut rouler tout seul.',
    'portFunctionHelp.43':
        'Dans les firmwares 94 et 30 : vitesse basse quand seule cette fonction est active, mode sport quand seul « Interrupteur de vitesse haute » sur un autre port est actif, et vitesse moyenne sinon.',
    'portFunctionHelp.52':
        'Dans les firmwares 94 et 30, le contrôleur ne mesure pas la température du moteur avec ceci. Il affiche toujours 25 °C, et ne protège pas le moteur de la chaleur. Il se peut que d’autres versions l’utilisent.',
    'portFunctionHelp.62':
        'Dans le firmware 94, ce frein retient le véhicule quand il est à l’arrêt et que l’accélérateur est relâché. Il utilise toujours la même broche du contrôleur, pas ce port. Après n’importe quel défaut, le frein s’active même pendant la conduite, et reste actif jusqu’à ce que le véhicule soit éteint.',
    'portFunctionHelp.70':
        'Dans les firmwares 94 et 260S, maintenir le bouton appuyé quand le véhicule est presque à l’arrêt active la marche arrière, et un appui court l’arrête. Un autre port a besoin d’une fonction qui permet la marche arrière, comme « Régulateur de vitesse et mode dégradé ».',
    'portFunctionHelp.118':
        'Dans le firmware 94, ceci est pour deux contrôleurs reliés entre eux par le bus CAN. Avec un seul, cela peut maintenir le moteur très lent.',
    'portFunctionHelp.119':
        'Dans le firmware 94, les petits mouvements de l’accélérateur agissent plus doucement, sauf en mode sport.',

    // Dangerous
    'dangerous.intro':
        'Ces réglages peuvent faire bouger un véhicule, ou empêcher un contrôleur de fonctionner.',
    'dangerous.canId': 'ID CAN',
    'dangerous.canIdHelp':
        'Sélectionné par le port PD15 dans l’onglet « Ports », avec « ID CAN A » à « ID CAN H ». La plupart des programmes ne peuvent joindre qu’un contrôleur sur A. Revvia trouve les autres avec « Réessayer ».',
    'dangerous.canIdNone':
        'Aucun port n’en sélectionne un, donc la valeur par défaut (A) est probable.',
    'dangerous.canIdPort': 'sélectionné par le port {name}',
    'dangerous.restart': 'Redémarrage',
    'dangerous.restartHelp':
        'Cela coupe l’entraînement pendant quelques secondes. Cela efface aussi les défauts qui ont disparu.',
    'dangerous.restartLearning':
        '⚠ L’auto-apprentissage est peut-être activé. Dans ce cas, le moteur peut se mettre à tourner tout seul au prochain démarrage.',
    'dangerous.restartSilent':
        'Le contrôleur ne répond pas, donc Revvia ne peut pas voir si le moteur tourne. Un redémarrage coupe l’entraînement.',
    'dangerous.remote': 'Commande à distance',
    'dangerous.firmware': 'Téléversement du firmware',

    // Firmware
    'firmware.title': 'Téléversement du firmware',
    'firmware.open': 'Ouvrir le firmware',
    'firmware.dangerTitle': 'Cela peut immobiliser le véhicule',
    'firmware.dangerFile':
        'Utilisez uniquement un fichier prévu pour ce contrôleur précis. Un mauvais fichier peut le rendre inutilisable.',
    'firmware.dangerFail':
        'Si le téléversement échoue, le véhicule ne fonctionne pas tant qu’un autre n’a pas réussi.',
    'firmware.dangerReady':
        'Chargez la batterie, débranchez le chargeur et stationnez le véhicule.',
    'firmware.needAdapter':
        'Connectez-vous d’abord avec Revvia CAN Bridge, un adaptateur USB CAN ou l’adaptateur USB bleu.',
    'firmware.silent':
        'Le contrôleur ne répond pas. Continuez uniquement si un téléversement a échoué auparavant.',
    'firmware.waiting': 'En attente d’une réponse du contrôleur.',
    'firmware.choose': 'Choisir un fichier',
    'firmware.known': 'Version {version} pour « {controller} »',
    'firmware.unknown': 'Firmware inconnu. Le fichier n’est pas endommagé.',
    'firmware.unknownQuestion':
        'Revvia ne connaît pas ce fichier. Êtes-vous sûr qu’il est prévu pour ce contrôleur ?',
    'firmware.silentQuestion':
        'Revvia ne peut pas vérifier ce qui est branché. Est-ce l’adaptateur bleu avec du ruban noir, et le fichier est-il prévu pour ce contrôleur ?',
    'firmware.silentQuestionDirect':
        'Revvia ne peut pas vérifier ce qui est branché. Le fichier est-il prévu pour ce contrôleur ?',
    'firmware.start': 'Téléverser',
    'firmware.phase.reading': 'Lecture des réglages',
    'firmware.phase.storing': 'Envoi du fichier à l’adaptateur',
    'firmware.phase.installing':
        'L’adaptateur met à jour le contrôleur. Cela prend environ 15 secondes. Ne débranchez rien et n’éteignez rien.',
    'firmware.phase.sending':
        'Envoi du fichier au contrôleur. Ne débranchez rien et n’éteignez rien.',
    'firmware.phase.checking':
        'En attente du contrôleur, pendant une minute au plus. Ne débranchez rien et n’éteignez rien.',
    'firmware.result.cancelled': 'Annulé. Le contrôleur n’a pas été modifié.',
    'firmware.result.notStarted': 'Rien n’a été téléversé dans le contrôleur.',
    'firmware.result.same':
        'Le contrôleur répond, et ses réglages sont les mêmes.',
    'firmware.result.different':
        'Le contrôleur répond, mais certains réglages sont différents. Ceux d’avant sont dans le fichier qui vient d’être enregistré.',
    'firmware.result.answers': 'Le contrôleur répond à nouveau.',
    'firmware.result.silent': 'Le contrôleur ne répond pas.',
    'firmware.result.interrupted':
        'Le téléversement n’est pas allé jusqu’au bout. Le contrôleur n’a peut-être plus de firmware qui fonctionne.',
    'firmware.confirmed': 'Le contrôleur a confirmé le nouveau firmware.',
    'firmware.signals':
        'Seul l’adaptateur sait comment la mise à jour s’est terminée. Deux bips rapides et une lumière verte : elle a réussi. Trois bips et une lumière rouge qui clignote : elle a échoué, alors téléversez à nouveau le fichier.',
    'firmware.retry':
        'Laissez d’abord tout en l’état jusqu’à ce que l’adaptateur émette trois bips, ou pendant 2 minutes. Il travaille peut-être encore. Ensuite, éteignez le véhicule, et rallumez-le après 30 secondes. Débranchez l’adaptateur, rebranchez-le et connectez-vous. Si le contrôleur ne répond pas, téléversez à nouveau le même fichier.',
    'firmware.retryDirect':
        'Reconnectez-vous si la connexion s’est terminée. Ensuite, téléversez à nouveau le même fichier. Si le contrôleur ne le demande pas, laissez l’adaptateur branché, éteignez le véhicule, et rallumez-le après 30 secondes. Ensuite, téléversez à nouveau le fichier. Si Revvia n’arrive pas à se connecter, éteignez le véhicule, lancez la connexion, et allumez-le quand Revvia le demande.',
    'firmware.again': 'Retour',
    'problem.firmwareFile':
        'Ce n’est pas un firmware pour un contrôleur avec bus CAN, ou le fichier est endommagé.',
    'problem.firmwareChannel':
        'Le contrôleur utilise un autre canal CAN. Passez-le d’abord au canal A.',
    'problem.firmwareAdapter':
        'Cet adaptateur ne peut pas téléverser de firmware. Utilisez Revvia CAN Bridge, un adaptateur USB CAN ou l’adaptateur USB bleu.',
    'problem.firmwareRefused':
        'L’adaptateur n’a pas accepté le fichier. Rebranchez-le, connectez-vous et réessayez.',
    'problem.firmwareBusy':
        'L’adaptateur ne répond pas. Il travaille peut-être encore, alors attendez 2 minutes. Ensuite, rebranchez-le, connectez-vous et réessayez.',
    'problem.firmwareNotSent':
        'Rien n’a été envoyé au contrôleur. Déconnectez les autres adaptateurs, reconnectez-vous et réessayez.',
    'problem.firmwareNoStart': 'Le contrôleur ne demande pas le fichier.',
    'problem.firmwareStopped':
        'Le contrôleur n’a pas accepté le fichier entier.',
    'problem.firmwareUnsure':
        'L’adaptateur n’a pas confirmé le fichier entier. Téléversez-le à nouveau, sauf si l’adaptateur a émis deux bips rapides.',

    // Ending the factory mode
    'unlock.title': 'Déverrouiller le contrôleur',
    'unlock.intro':
        'Ce contrôleur est en mode usine, avec le numéro 15 comme marque. Beaucoup appellent cela un « busbar limit » verrouillé. Il ne mémorise aucun des réglages que vous écrivez, donc après un redémarrage, les anciens sont de retour.',
    'unlock.what':
        'Le déverrouillage met fin à cela. La marque devient « Commune », et les autres réglages sont réécrits tels qu’ils ont été lus. Revvia écrit plusieurs fois, et redémarre le contrôleur après chaque écriture. Cela prend environ une minute.',
    'unlock.limitRisk':
        'Le contrôleur reçoit aussi une nouvelle valeur maximale réglable pour « Limite de courant du mode sport » et « Limite du courant de charge ». Trop de courant peut endommager la batterie, les fils et le contrôleur, ou provoquer un incendie.',
    'unlock.others':
        'Pour « Limite de surtension », « Limite du courant de phase » et « Défluxage du mode sport », la valeur maximale réglable devient la valeur actuelle.',
    'unlock.limit': 'Nouveau courant maximal (A)',
    'unlock.range': '{min} à {max} A',
    'unlock.start': 'Déverrouiller',
    'unlock.question':
        'Déverrouiller ce contrôleur, et autoriser jusqu’à {limit} A ?',
    'unlock.keep':
        'N’éteignez pas le véhicule, ne touchez pas à l’accélérateur, et ne fermez pas cette page.',
    'unlock.step.limits': 'Étape 1 sur 3 : nouvelles limites',
    'unlock.step.brand': 'Étape 2 sur 3 : nouvelle marque',
    'unlock.step.brandAgain':
        'Étape 2 sur 3 : nouvelle marque, encore une fois',
    'unlock.step.undervoltage': 'Étape 3 sur 3 : fin du mode usine',
    'unlock.step.restore':
        'Rétablissement de la limite de sous-tension d’avant',
    'unlock.result.unlocked':
        'Le contrôleur est déverrouillé et mémorise à nouveau les réglages. Les limites du courant sont encore comme avant. Vous pouvez les modifier maintenant.',
    'unlock.result.locked':
        'Le contrôleur est toujours verrouillé. Ses réglages sont les mêmes qu’avant.',
    'unlock.result.notRestarted':
        'Rien ne montre que le contrôleur a redémarré, donc Revvia s’est arrêté. Éteignez et rallumez le véhicule, et reconnectez-vous. Comparez ensuite sur la page d’écriture.',
    'unlock.result.different':
        'Le contrôleur n’a pas les réglages qu’il devrait avoir. N’utilisez pas le véhicule tant qu’ils ne sont pas corrects. La page d’écriture montre ce qui est différent.',
    'unlock.result.failed':
        'Le déverrouillage s’est arrêté avant la fin. Éteignez et rallumez le véhicule, reconnectez-vous, et comparez sur la page d’écriture. Ensuite, vous pouvez réessayer.',
    'unlock.result.notStarted': 'Rien n’a été envoyé au contrôleur.',
    'unlock.result.unstored':
        'Le contrôleur est toujours verrouillé. Après le redémarrage, il a d’autres réglages qu’avant. Peut-être qu’il n’a jamais mémorisé ceux d’avant. N’utilisez pas le véhicule tant que les réglages ne sont pas corrects. Ensuite, vous pouvez réessayer.',
    'unlock.undervoltageRisk':
        'N’utilisez pas le véhicule avant d’avoir comparé. La limite de sous-tension est peut-être de 2,1 V, ce qui ne protège presque pas la batterie.',
    'unlock.showWrite': 'Ouvrir la page d’écriture',
    'unlock.cannot.notLocked':
        'Ce contrôleur n’est pas verrouillé. Son numéro de marque n’est pas 15.',
    'unlock.cannot.fault':
        'Le contrôleur signale un défaut concernant lui-même ou sa mémoire, ou que le moteur a tourné alors qu’il ne devait pas. Revvia ne le déverrouille pas avec ce défaut.',
    'unlock.cannot.edits': 'Annulez d’abord vos modifications.',
    'unlock.cannot.learning':
        'Un port est réglé sur l’auto-apprentissage, donc le moteur peut se mettre à tourner tout seul lors d’un redémarrage. Revvia ne déverrouille pas un contrôleur dans cet état.',
    'unlock.cannot.restart':
        'Le contrôleur affiche peut-être des réglages qu’il n’a pas mémorisés. Éteignez et rallumez le véhicule, et reconnectez-vous. Si quelque chose a été écrit avec Revvia, comparez-le d’abord sur la page d’écriture. Si ce message reste, le contrôleur a peut-être un défaut. Revvia ne peut pas le déverrouiller avec ce défaut.',
    'unlock.cannot.which':
        'Indiquez d’abord sur la page d’écriture si c’est le contrôleur dans lequel on a écrit auparavant.',
    'unlock.cannot.unusual':
        'Le déverrouillage pourrait modifier un réglage : une tension ou un courant est très élevé, ou la limite de sous-tension est de 2,1 V.',
    'problem.unlockLimit': 'Saisissez un nombre entier de {min} à {max}.',
    'problem.unlockRefused':
        'Le contrôleur n’est pas comme il était avant, donc Revvia s’est arrêté.',
    'problem.unlockFault':
        'Le contrôleur signale un défaut concernant lui-même ou sa mémoire, ou que le moteur a tourné alors qu’il ne devait pas. Revvia s’est donc arrêté.',

    'remote.title': 'Commande à distance',
    'remote.open': 'Ouvrir la commande à distance',
    'remote.dangerTitle': 'Le moteur va tourner',
    'remote.dangerWheel':
        'Mettez le véhicule sur un support, avec les roues motrices décollées du sol.',
    'remote.dangerSwitch':
        'Gardez l’interrupteur du véhicule à portée de main. C’est le seul arrêt qui fonctionne toujours.',
    'remote.dangerIgnored':
        'Pendant ce temps, le mode parking, l’accélérateur, les freins et la béquille latérale ne font rien.',
    'remote.confirm':
        'Le véhicule est sur un support, avec les roues motrices décollées du sol, et je peux atteindre l’interrupteur.',
    'remote.level': 'Accélérateur, maximum',
    'remote.percent': '{percent} %',
    'remote.offline': 'Connectez-vous d’abord au contrôleur.',
    'remote.start': 'Prendre les commandes',
    'remote.stop': 'ARRÊT',
    'remote.forward': 'Maintenir : avant',
    'remote.reverse': 'Maintenir : arrière',
    'remote.stillTurning':
        'Le moteur tourne encore. Attendez qu’il soit à l’arrêt, et appuyez à nouveau.',
    'remote.throttle': 'Accélérateur',
    'remote.phase.reading': 'Lecture des réglages',
    'remote.phase.watching': 'Vérification que le moteur est à l’arrêt',
    'remote.phase.taking': 'Prise des commandes',
    'remote.phase.ready':
        'Prêt. Maintenez un bouton appuyé pour faire tourner le moteur.',
    'remote.phase.running':
        'En marche. Lâchez le bouton pour relâcher l’accélérateur.',
    'remote.phase.stopping': 'Restitution des commandes',
    'remote.phase.coasting': 'En attente de l’arrêt du moteur',
    'remote.mayTurn':
        'Il se peut que le moteur tourne encore. Éteignez le véhicule.',
    'remote.oldFault':
        '« Erreur de l’accélérateur » est normal après la commande à distance. Cela disparaît quand vous roulez ou redémarrez le véhicule.',
    'remote.gear':
        'Le niveau de vitesse est maintenant « Moyen ». Choisissez à nouveau le vôtre avant de rouler.',
    'remote.again': 'Recommencer',
    'remote.ended': 'Vous l’avez arrêtée. Le véhicule a repris les commandes.',
    'remote.reason.answer': 'Arrêté : le contrôleur n’a pas répondu.',
    'remote.reason.battery':
        'La tension de la batterie de {voltage} V est hors des limites du contrôleur.',
    'remote.reason.calibration':
        'L’étalonnage de la tension ou du courant dans le contrôleur est inhabituel, donc la commande à distance n’est pas sûre.',
    'remote.reason.current':
        'Arrêté : {current} A, c’est trop pour un moteur sans charge. Vérifiez que rien ne le bloque.',
    'remote.reason.fault': 'Le contrôleur signale : {faults}',
    'remote.reason.hidden': 'Arrêté : l’app n’était plus à l’écran.',
    'remote.reason.idle':
        'Arrêté : aucun bouton n’a été utilisé pendant une minute.',
    'remote.reason.left': 'Arrêté : vous avez quitté la page.',
    'remote.reason.lost':
        'La connexion a échoué, ou un autre onglet l’utilise. Le contrôleur s’arrête tout seul une demi-seconde après le dernier message.',
    'remote.reason.moving':
        'Le moteur tourne à {rpm} RPM. Attendez qu’il soit à l’arrêt.',
    'remote.reason.brake':
        'Le frein est actionné. Relâchez-le, et recommencez.',
    'remote.reason.notTaken':
        'Le contrôleur est resté en mode parking et n’a pas accepté la commande à distance.',
    'remote.reason.otherButton': 'Arrêté : vous avez appuyé sur les deux sens.',
    'remote.reason.paused':
        'Arrêté : le navigateur a mis l’app en pause pendant {ms} ms. Fermez les autres apps et réessayez.',
    'remote.reason.speed':
        'Arrêté : {rpm} RPM, c’est plus que prévu pour cette position de l’accélérateur.',
    'remote.reason.throttle':
        'Les tensions de l’accélérateur dans le contrôleur ne vont pas ensemble. Vérifiez-les d’abord.',
    'remote.reason.unread':
        'Les réglages ont été lus deux fois, et n’étaient pas identiques. Réessayez.',
    'throttle.title': 'Étalonnage de l’accélérateur',
    'throttle.open': 'Comparer avec le vrai accélérateur',
    'throttle.how': 'Comment mesurer',
    'throttle.measure': 'Mesurer',
    'throttle.safety':
        'Mettez le véhicule sur un support, avec les roues motrices décollées du sol. Sans le mode parking, le moteur tourne à pleine vitesse quand vous ouvrez l’accélérateur.',
    'throttle.wires':
        'Ne touchez que les fils fins de l’accélérateur, et n’en reliez jamais deux entre eux. Les gros portent la tension dangereuse de la batterie.',
    'throttle.stepStand':
        'Allumez le véhicule, et laissez-le en mode parking s’il en a un.',
    'throttle.stepProbe':
        'Multimètre : volts continus (DC), cordon rouge dans la prise pour V, et non A. Pointe noire sur le fil de masse, par l’arrière du connecteur.',
    'throttle.stepSupply':
        'Pointe rouge sur le fil d’alimentation : souvent près de 5 V.',
    'throttle.stepClosed':
        'Pointe rouge sur le fil de signal, accélérateur relâché. Trois mesures : après l’avoir fermé lentement, après l’avoir laissé se refermer d’un coup, et en bougeant son câble.',
    'throttle.stepOpen':
        'Ouvrez l’accélérateur lentement jusqu’au bout, seulement un instant. Trois mesures.',
    'throttle.closed': 'Relâché',
    'throttle.opened': 'À fond',
    'throttle.reading': 'Mesure {number}, en V',
    'throttle.supply': 'Fil d’alimentation, en V',
    'throttle.needed':
        'Saisissez l’alimentation, au moins deux mesures de l’accélérateur relâché, et une de l’accélérateur à fond.',
    'throttle.spread':
        'Les mesures de la même position sont très différentes. L’accélérateur coince peut-être, ou un contact est peut-être mauvais. Réparez cela avant de modifier des réglages.',
    'throttle.result': 'Comparer',
    'throttle.noSettings':
        'Connectez-vous au contrôleur ou ouvrez un fichier pour comparer.',
    'throttle.now': 'Maintenant {value}.',
    'throttle.suggested': 'Suggéré : {value}',
    'throttle.allFit':
        'Les réglages conviennent à votre accélérateur. Aucune modification n’est nécessaire.',
    'throttle.someWrong':
        'Réglages qui ne conviennent pas à votre accélérateur : {count}',
    'throttle.use': 'Utiliser les valeurs suggérées',
    'throttle.verdict.close': 'Trop près du réglage voisin.',
    'throttle.verdict.creeps': 'Trop bas : le moteur peut tourner tout seul.',
    'throttle.verdict.early': 'Bas : la pleine puissance arrive tôt.',
    'throttle.verdict.faults':
        'Une utilisation normale cause un défaut de l’accélérateur.',
    'throttle.verdict.fits': 'Convient.',
    'throttle.verdict.late':
        'Haut : la première partie de l’accélérateur ne fait rien.',
    'throttle.verdict.never':
        'Trop haut : la pleine puissance n’est pas toujours atteinte.',
    'throttle.verdict.tight': 'Fonctionne, mais tout juste.',
    'throttle.verdict.unnoticed':
        'Il se peut qu’un fil coupé ou un court-circuit ne soit pas remarqué.',
    'throttle.problem.highOpen':
        'Accélérateur à fond : trop près de la tension d’alimentation pour remarquer un court-circuit. Mesurez à nouveau, et vérifiez l’accélérateur.',
    'throttle.problem.lowClosed':
        'Accélérateur relâché : trop près de 0 V pour remarquer un fil coupé. Mesurez à nouveau, et vérifiez l’accélérateur.',
    'throttle.problem.number': 'Saisissez des nombres comme 1.25.',
    'throttle.problem.range':
        'Les tensions de l’accélérateur relâché et à fond sont trop proches l’une de l’autre pour des réglages sûrs. Mesurez à nouveau, et vérifiez l’accélérateur.',
    'throttle.problem.swapped':
        'La tension doit monter quand l’accélérateur s’ouvre. Mesurez à nouveau, et ne vous contentez pas d’échanger les nombres. Si elle baisse vraiment, n’utilisez pas ces réglages : le moteur pourrait démarrer à pleine puissance.',
    'throttle.problem.voltage':
        'Ces tensions ne sont pas possibles pour un accélérateur. L’alimentation est de 3 à 5,5 V, et le signal est plus bas.',
};
