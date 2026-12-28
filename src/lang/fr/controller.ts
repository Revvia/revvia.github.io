import type { LanguageData } from '../../i18n/languages';

// The French texts of en-us-controller.ts, in the same order
export const frController: LanguageData = {
    'controller.title': 'Contrôleur',
    'controller.editing':
        'Touchez le nom d’un réglage pour voir à quoi il sert. Vos modifications restent dans l’app jusqu’à ce que vous les écriviez dans le contrôleur ou que vous les enregistriez dans un fichier.',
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
    'edit.unlimited':
        'Les limites ne sont pas connues. Faites attention aux valeurs très éloignées de l’original.',
    'edit.was': 'Modifié, avant : {value}',

    // The list of all changes
    'changes.back': 'Retour aux réglages',
    'changes.dangerous': 'Dangereux.',
    'changes.discard': 'Tout abandonner',
    'changes.discardQuestion':
        'Revenir aux réglages qui ont été lus ou ouverts ? Vos modifications seront alors perdues.',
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
        'Ces modifications sont seulement dans l’app. La page suivante les écrit dans le contrôleur, après votre confirmation. Vous pouvez aussi les enregistrer dans un fichier.',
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
    'write.untested':
        'L’écriture n’a pas encore été essayée sur un vrai contrôleur, seulement sur un contrôleur simulé. Elle est basée sur ce que l’on sait du logiciel d’origine. Ne vous y fiez pas.',
    'write.help':
        'Ces réglages changent dans le contrôleur. Tous les autres restent tels quels. Revvia lit d’abord les réglages encore une fois et stocke une sauvegarde, puis écrit, et les relit pour comparer.',
    'write.paused':
        'Les données en direct sont arrêtées, donc les réglages ne sont pas lus en ce moment. Démarrez-les pour continuer.',
    'write.source': 'Ces réglages viennent d’un contrôleur avec : {source}',
    'write.summary': '{count}. Cases à cocher dans cette liste : {needed}.',
    'write.allKnown':
        'Tous les réglages sont envoyés. Par rapport à ce qui a été lu dans ce contrôleur, {time} : {changes}',
    'write.allUnknown':
        'Tous les réglages sont envoyés. On ne sait pas ce qui change',
    'write.allUnknownEdited':
        'Tous les réglages sont envoyés. On ne sait pas ce qui change. Vos propres modifications : {changes}',
    'write.offline': 'Connectez-vous au contrôleur pour y écrire.',
    'write.repairLink':
        'Comment d’autres ont réparé un contrôleur qui ne garde aucun réglage',
    'write.cannot.noChanges': 'Il n’y a aucune modification à écrire.',
    'write.onlyLeftOut':
        'Rien d’autre n’est différent. Cochez la case ci-dessus si vous voulez écrire cela.',
    'write.cannot.noController':
        'Les réglages du contrôleur ne sont pas connus en ce moment. Ils doivent être lus avant l’écriture. Cela se fait tout seul tant que le contrôleur répond.',
    'write.cannot.noSettings': 'Il n’y a aucun réglage à écrire.',
    'write.cannot.otherModel':
        'Ces réglages viennent d’un autre modèle de contrôleur, ils ne peuvent donc pas être écrits dans celui-ci.',
    'write.cannot.unused':
        'Une de vos saisies ne peut pas être utilisée. Terminez-la ou annulez-la d’abord.',
    'write.cannot.which':
        'Dites d’abord de quel contrôleur il s’agit. La question est ci-dessus.',
    'write.calibration':
        'Écrire aussi l’étalonnage : {fields}. Il est propre à un seul contrôleur, et ces réglages viennent peut-être d’un autre.',
    'write.calibrationBack':
        'Réécrire aussi l’étalonnage : {fields}. Il a été lu auparavant dans ce contrôleur.',
    'write.can':
        'Écrire aussi les réglages du bus CAN : probablement {can}. S’ils sont faux, il se peut que plus aucun adaptateur CAN ne puisse joindre le contrôleur.',
    'write.origin.backup':
        'Ces réglages ont été lus auparavant dans ce contrôleur. Tout ce qui est différent est réécrit, y compris l’étalonnage.',
    'write.origin.wanted':
        'Voici ce que ce contrôleur devrait contenir. Cela a été envoyé, mais n’a peut-être jamais été dans le contrôleur.',
    'write.origin.otherBackup':
        'Ces réglages ont été lus avec cet appareil dans un contrôleur, mais Revvia ne sait pas si c’était ce contrôleur-ci. L’étalonnage et les réglages du bus CAN restent donc tels quels, sauf si vous choisissez autre chose.',
    'write.origin.file':
        'Revvia ne sait pas d’où viennent ces réglages. L’étalonnage et les réglages du bus CAN restent donc tels quels, sauf si vous choisissez autre chose.',
    'write.blindOrigin.backup':
        'Ces réglages ont été lus avec cet appareil dans un contrôleur, mais Revvia ne sait pas si c’était ce contrôleur-ci. Tout leur contenu est envoyé, y compris l’étalonnage et les réglages du bus CAN, qui sont propres à un seul contrôleur.',
    'write.blindOrigin.file':
        'Revvia ne sait pas d’où viennent ces réglages. Tout leur contenu est envoyé, y compris l’étalonnage et les réglages du bus CAN, qui sont propres à un seul contrôleur.',
    'write.edited': 'C’est votre propre modification. Avant, c’était : {value}',
    'write.unknownStays':
        'Des données sans signification connue sont aussi différentes. Elles ne sont pas écrites, car personne ne sait à quoi elles servent.',
    'write.unknownBlind':
        'Il y a une exception : des données sans signification connue sont aussi différentes, et elles sont envoyées telles que ce contrôleur les avait auparavant, et non telles qu’elles sont dans ces réglages.',
    'can.setting': 'canal {id}, {speed} (numéro {raw})',
    'can.automatic': 'canal {id}, vitesse automatique (numéro {raw})',
    'write.unusual':
        'Revvia n’autoriserait pas cette valeur, ou ne sait pas ce qu’elle fait. Elle vient peut-être d’un fichier endommagé.',
    'write.riskAbove': 'Ce qui peut arriver est expliqué plus haut.',
    'write.tick': 'Je veux cette modification',
    'write.tickField': 'Je veux cette modification : {field}',
    'write.checks': 'Avant d’écrire',
    'write.tickedAgain':
        'Les réglages ont été relus et sont identiques. Veuillez confirmer à nouveau seulement ceux-ci.',
    'write.tabs':
        'Fermez tous les autres onglets et fenêtres de Revvia. Un onglet avec une version plus ancienne ne sait pas qu’il doit attendre pendant que celui-ci écrit.',
    'write.noLocks':
        'Ce navigateur ne peut pas empêcher d’autres onglets de Revvia d’envoyer des données pendant que celui-ci écrit. Il est donc important qu’ils soient fermés.',
    'write.missingOne': '1 case n’est pas cochée.',
    'write.missingMany': '{count} cases ne sont pas cochées.',
    'write.missingMany#count.one': '{count} case n’est pas cochée.',
    'write.showMissing': 'Aller à la première',
    'write.check.canSetting':
        'C’est probablement le réglage du bus CAN, et il passe de {from} à {to}. Il se peut que le contrôleur ne soit plus joignable avec un adaptateur CAN après cela.',
    'write.check.fault':
        'Le contrôleur signale : {faults}. Avec ce défaut, il se peut qu’il mémorise mal les réglages ou ne les mémorise pas du tout, ou que le moteur tourne alors qu’il ne devrait pas. Après une écriture précédente, « Écriture en mémoire » est normal jusqu’à un redémarrage, donc éteignez et rallumez d’abord le véhicule. Je veux écrire quand même.',
    'write.check.backup':
        'Il n’y a pas de nouvelle sauvegarde, donc ce que le contrôleur contient maintenant peut être perdu définitivement.',
    'write.check.canId':
        'Un port sélectionne un ID CAN. Il se peut que le contrôleur ne soit plus joignable avec cet adaptateur après cela.',
    'write.check.learning':
        'Un port est réglé sur l’auto-apprentissage. Le moteur peut se mettre à tourner tout seul au prochain démarrage du contrôleur. Le moteur est solidement fixé, et personne n’est près de la roue.',
    'write.check.sameInFile':
        '{values} Le fichier contient la même chose que le contrôleur. Je veux garder cela.',
    'write.check.oldFunction': '{ports} Je veux les nouvelles fonctions.',
    'write.check.otherModel':
        'Le numéro de modèle est différent : {now} dans le contrôleur, {other} dans ces réglages. J’ai la certitude que les réglages sont destinés à ce contrôleur. Certains logiciels remplacent un numéro inconnu par un autre.',
    'write.check.otherModelStays':
        'Le numéro de modèle est différent : {now} dans le contrôleur, {other} dans ces réglages. J’ai la certitude que les réglages sont destinés à ce contrôleur. Le numéro de modèle lui-même n’est pas écrit et reste tel quel.',
    'write.oldFunction':
        '{port} était « {old} » avant l’auto-apprentissage, et devient « {new} ».',
    'write.check.otherVersion':
        'Les réglages viennent d’une autre version de matériel ou de logiciel, et peuvent avoir une autre signification dans ce contrôleur. Je les ai tous vérifiés un par un.',
    'write.check.otherVersionStays':
        'Les réglages viennent d’une autre version de matériel ou de logiciel ({other}), et peuvent avoir une autre signification dans ce contrôleur. Je les ai tous vérifiés un par un. Les numéros de version eux-mêmes ne sont pas écrits et restent tels quels ({now}).',
    'write.check.sameController':
        'Ces réglages viennent de ce contrôleur-ci, et ne viennent pas seulement d’un contrôleur du même type. L’étalonnage est aussi remplacé, et avec celui d’un autre contrôleur, la tension et le courant sont mal mesurés.',
    'write.check.standing':
        'Le véhicule est stationné et ne peut pas tomber ni se mettre à rouler. La roue motrice est décollée du sol ou peut tourner librement. Personne ne touche à l’accélérateur. Une écriture s’applique immédiatement et coupe l’entraînement, même pendant que le moteur tourne.',
    'write.check.unknown':
        'On ne sait pas ce que le contrôleur contient maintenant, donc Revvia ne peut pas montrer ce qui change. J’ai vérifié tous les réglages de la liste ci-dessus. Les données sans signification connue ne sont pas dans la liste, et sont envoyées aussi.',
    'write.check.unknownBackup':
        'On ne sait pas ce que le contrôleur contient maintenant, donc Revvia ne peut pas montrer ce qui change. Ces réglages ont été conservés auparavant sur cet appareil, avec les modifications de la liste ci-dessus, et je les veux tous. Les données sans signification connue sont envoyées aussi.',
    'write.check.unknownData':
        'Des données sans signification connue sont aussi différentes. Ce contrôleur les avait ainsi auparavant, et je veux les retrouver.',
    'write.backupHelp':
        'Les réglages qui sont maintenant dans le contrôleur sont stockés sur cet appareil avant l’écriture. Enregistrez-les aussi dans un fichier, au cas où cet appareil tomberait en panne.',
    'write.saveNow': 'Enregistrer les réglages actuels',
    'write.start': 'Écrire dans le contrôleur',
    'write.blind': 'Écrire sans lire d’abord',
    'write.blindTitle': 'Écrire sans lire d’abord',
    'write.formTitle': 'Ce qui est écrit',
    'write.showForm': 'Afficher d’autres modifications à écrire',
    'write.blindHelp':
        'Seulement pour un contrôleur qui ne répond pas du tout. Tous les réglages sont envoyés, et non pas seulement les modifications, et il n’y a pas de sauvegarde. S’il répond finalement, rien n’est écrit.',
    'write.blindOpen':
        'Choisissez ce qu’il faut envoyer : un fichier de réglages, ou une sauvegarde à la fin de cette page.',
    'write.blindList':
        'Si vous ne choisissez rien d’autre, les réglages de la liste ci-dessous sont envoyés.',
    'write.notBlind': 'Ne pas faire cela',
    'write.silentTitle': 'Le contrôleur ne répond pas',
    'write.silent':
        'Allumez le véhicule et vérifiez les connecteurs. S’il ne répond jamais, par exemple après l’écriture d’un mauvais ID CAN, vous pouvez lui envoyer des réglages sans le lire d’abord.',
    'write.silentRestart':
        'C’est normal tant que le véhicule est éteint. Rallumez-le après 10 secondes, et Revvia continue tout seul. C’est seulement s’il ne répond jamais que vous pouvez lui envoyer des réglages sans le lire d’abord.',
    'write.unreadable.title': 'Une donnée stockée ici ne peut pas être lue',
    'write.unreadable.some':
        'Cet appareil a stocké quelque chose à propos d’une écriture ou d’une sauvegarde que cette version de Revvia ne peut pas lire. C’est peut-être endommagé, et cela concerne peut-être un problème qui n’est pas résolu. Revvia le garde tel quel.',
    'write.unreadable.all':
        'Ce que cet appareil a stocké à propos des écritures et des sauvegardes ne peut pas être lu. C’est peut-être endommagé, ou cela vient d’une version plus récente de Revvia, et cela concerne peut-être un problème qui n’est pas résolu. Revvia n’y touche pas, donc rien ne peut être écrit maintenant. S’il existe une version plus récente, rechargez cette page.',
    'write.unreadable.action': 'Mettre de côté',
    'write.unreadable.question':
        'Revvia démarre alors sans ces données, et n’avertit pas de ce qu’elles contiennent. Elles ne sont pas supprimées : elles restent dans le stockage de cette page sous un autre nom.',
    'write.everything': 'Tous les réglages sont remplacés',
    'write.question':
        'Laissez le véhicule et l’adaptateur allumés jusqu’à la fin. Cela prend quelques secondes, ou jusqu’à une minute avec une mauvaise connexion. On ne sait pas ce qu’une écriture interrompue laisse dans le contrôleur.',
    'write.factory.title': 'Écrire, même si ce n’est peut-être pas mémorisé ?',
    'write.factory.question':
        'Le numéro 15 comme marque peut être un mode usine. C’est le cas dans le firmware de deux versions, 30 et 94. Une sous-tension d’exactement 2,1 V a le même effet dans la version 94. La version 30 la mémorise comme la vraie limite, donc la batterie n’est presque pas protégée contre une décharge trop profonde. D’autres contrôleurs peuvent être différents.\n\nEn mode usine, une écriture ne mémorise aucun des réglages. Elle change seulement le modèle et des limites supérieures cachées, par exemple pour la surtension et le courant, et personne ne peut les lire. Les nouvelles valeurs semblent correctes jusqu’à un redémarrage. Ensuite, les anciennes sont de retour. Le contrôleur peut garder le numéro 15, et il semble alors être en lecture seule.\n\nPour éviter cela, annulez, et modifiez cette valeur.',
    'write.factory.action': 'Écrire quand même',
    'write.factory.sent':
        'Le numéro 15 comme marque peut être un mode usine qui ne mémorise aucun des réglages. Dans certaines versions, une sous-tension d’exactement 2,1 V a le même effet, et dans d’autres, c’est la vraie limite, qui ne protège presque pas la batterie. Jusqu’à un redémarrage, personne ne peut voir lequel des deux cas s’applique.',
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
    'write.interrupted':
        'Cette écriture a été interrompue après {count} parties sur {total}. Ce qui devait changer est là, mais seul un redémarrage montre si cela reste.',
    'write.interrupted#count.one':
        'Cette écriture a été interrompue après {count} partie sur {total}. Ce qui devait changer est là, mais seul un redémarrage montre si cela reste.',
    'write.failed.interrupted': 'L’écriture a été interrompue',
    'write.failed.refused': 'Rien n’a été envoyé cette fois',
    'write.failed.compare': 'La comparaison n’a pas fonctionné',
    'write.notCompared':
        'Cela ne dit donc rien de nouveau sur ce que le contrôleur contient. Vérifiez la connexion, et comparez à nouveau.',
    'write.earlier': 'Dernière comparaison à {time}',
    'write.earlier.details':
        'La dernière comparaison a eu lieu à {time}. Elle ne dit pas ce que le contrôleur contient maintenant.',
    'write.earlier.different':
        'La dernière comparaison a eu lieu à {time}. Les réglages que Revvia a lus dans un contrôleur ne sont pas les mêmes, donc cela n’est peut-être plus vrai.',
    'write.otherOpenTitle': 'Un autre problème n’est pas résolu',
    'write.otherOpen':
        'Un contrôleur a encore un problème dû à une autre écriture. N’utilisez pas ce véhicule-là.',
    'write.showOther': 'Afficher ce problème',
    'write.which':
        'Revvia a écrit dans un contrôleur à {time} : {what}. Celui qui est connecté maintenant est-il le même ? Et a-t-il été éteint et rallumé depuis {since} ?',
    'write.whichSilent':
        'Revvia a écrit dans un contrôleur à {time} : {what}. Celui qui est connecté maintenant est-il le même ?',
    'write.whichDifferent':
        'Les réglages ne sont pas ceux que Revvia connaissait à {since}.',
    'write.whichTitle': 'De quel contrôleur s’agit-il ?',
    'write.whichHelp':
        'Pour Revvia, deux contrôleurs du même type se ressemblent. Si vous dites que c’est le même et que c’est faux, Revvia propose pour lui des réglages qui appartiennent à l’autre. Si vous n’en avez pas la certitude, laissez le véhicule tel quel et vérifiez d’abord.',
    'write.whichOff':
        'Si vous ne savez pas s’il a été éteint, dites qu’il ne l’a pas été. Vous pourrez l’éteindre et le rallumer plus tard.',
    'write.isSame': 'Le même',
    'write.isSameOff': 'Le même, il a été éteint',
    'write.isSameOn': 'Le même, il n’a pas été éteint',
    'write.isAnother': 'Un autre',
    'write.notConnected':
        'Cela ne concerne pas le contrôleur qui est connecté maintenant.',
    'write.notStored':
        'Cela n’a pas pu être stocké sur cet appareil. Revvia ne le sait que jusqu’à ce que cette page soit fermée ou rechargée. Libérez de l’espace, ou quittez la fenêtre privée.',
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
    'write.stored.details':
        'Ils ont été relus deux fois, et tout est comme prévu.',
    'write.stored.unproven':
        'Jusqu’à un redémarrage, le contrôleur peut montrer ce qui a été envoyé, même s’il ne l’a pas mémorisé. Seul un redémarrage montre si les réglages restent.',
    'write.stored.others':
        'Les réglages ont été relus deux fois, et tout le reste est comme prévu.',
    'write.otherData.details':
        'Ils ont été relus deux fois, et chaque réglage dont la signification est connue est comme prévu. Autre chose est différent :',
    'write.otherData.meaning':
        'Revvia ne sait pas à quoi cela sert. D’autres ont vu de telles différences après une écriture qui a fonctionné, donc c’est peut-être normal. Mais personne ne peut le promettre.',
    'write.accepted.details':
        'Vous avez choisi de garder ce que le contrôleur contient : {fields}. Ce n’est pas ce qui a été envoyé.',
    'write.left.details':
        'Cette partie des réglages ouverts n’a pas été écrite. Le contrôleur a toujours : {fields}.',
    'write.memory.details':
        'Ils ont été relus et sont comme prévu. Le contrôleur signale aussi le défaut 9, « Écriture en mémoire ». Dans le firmware de deux versions, chaque écriture le déclenche jusqu’à un redémarrage. Il ne dit donc pas si les réglages ont été mémorisés, et seul le redémarrage le montre.',
    'write.waits':
        'Tout n’est pas tel que cela a été envoyé. Jusqu’à un redémarrage, cela ne dit rien sur ce qui a été mémorisé.',
    'write.fault9':
        'Le contrôleur signale aussi le défaut 9, « Écriture en mémoire ». C’est normal après une écriture jusqu’à un redémarrage, et cela ne dit rien sur la mémorisation des réglages.',
    'write.failed.details':
        'Le contrôleur signale toujours le défaut 9, « Écriture en mémoire », après un redémarrage. Ce n’est pas attendu, et la raison n’est pas connue. Il y a peut-être un problème avec les réglages mémorisés.',
    'write.kept.details':
        'Ils ont été comparés à {time}, après que le contrôleur a été éteint et rallumé, et sont comme prévu.',
    'write.learned.details': 'L’auto-apprentissage a trouvé : {values}.',
    'write.old.details':
        'Ils ont été relus deux fois. Ce sont les derniers qui étaient corrects, d’avant cette écriture ou d’avant une écriture précédente qui a mal tourné.',
    'write.old.kept':
        'Ils ont été lus après que le contrôleur a été éteint et rallumé. Ce sont les derniers qui étaient corrects, d’avant.',
    'write.old.waits':
        'Ce qui devait changer n’est pas là maintenant. Seul un redémarrage montre ce qui a été mémorisé.',
    'write.old.refused':
        'Ce qui devait changer n’est pas là, bien que tout ait été envoyé. Certains contrôleurs ne permettent pas de modifier leurs réglages.',
    'write.old.interrupted':
        'L’écriture a été interrompue, et rien n’en est resté.',
    'write.old.lost':
        'Les nouveaux réglages étaient dans le contrôleur après l’écriture, mais il ne les a pas gardés.',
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
        'Le contrôleur n’a pas confirmé qu’il les a reçus. C’est peut-être normal pour cette version, mais vérifiez-les à nouveau après un redémarrage.',
    'write.otherBytes':
        'Des données sans signification connue ont changé, à : {bytes}.',
    'write.unknown.details':
        'Des réglages ont été envoyés, mais n’ont pas pu être relus. Le contrôleur les a peut-être tous, en partie ou pas du tout.',
    'write.unknown.blind':
        'Tout a été envoyé, mais le contrôleur n’a pas répondu. C’est normal tant qu’il n’a pas été redémarré.',
    'write.others':
        'Si cela ne fonctionne pas ou si ce n’est pas ce que vous voulez, faites plutôt une de ces choses :',
    'write.step.doNotDrive':
        'N’utilisez pas le véhicule, et gardez la roue motrice décollée du sol.',
    'write.step.doNotDriveThat':
        'N’utilisez pas ce véhicule-là, et gardez sa roue motrice décollée du sol.',
    'write.step.keepOn':
        'Si vous le pouvez, laissez le véhicule allumé pour le moment.',
    'write.step.connect':
        'Vérifiez les connecteurs, et connectez-vous à nouveau.',
    'write.step.compare':
        'Lisez le contrôleur et comparez. Cela ne modifie rien.',
    'write.step.compareAfter':
        'Quand il répond, dites que c’est le même contrôleur et qu’il a été éteint. Il est alors comparé. Si Revvia ne pose pas la question, utilisez « Éteint et rallumé, comparer ».',
    'write.step.restart':
        'Éteignez le véhicule, attendez 10 secondes, et rallumez-le.',
    'write.step.restartToUse':
        'Éteignez le véhicule, attendez 10 secondes, et rallumez-le. Certains réglages ne sont peut-être utilisés qu’après cela.',
    'write.step.learning':
        '⚠ Avant le prochain démarrage : l’auto-apprentissage est activé, donc le moteur peut se mettre à tourner tout seul. Fixez-le solidement, soulevez la roue motrice, et tenez tout le monde éloigné.',
    'write.step.learningRestart':
        'Éteignez le véhicule, attendez 10 secondes, et rallumez-le. Laissez le moteur terminer.',
    'write.step.learningPort':
        'Quand le moteur a terminé, remettez ce port sur son ancienne fonction, et écrivez cela : {ports}. N’écrivez pas toute la sauvegarde, car cela annulerait ce qui a été appris.',
    'write.step.checkAgain':
        'Quand Revvia pose la question, dites que c’est le même contrôleur et qu’il a été éteint. Il est alors comparé à nouveau, et cela seul montre que les réglages ont été gardés. Si Revvia ne pose pas la question, utilisez « Éteint et rallumé, comparer ».',
    'write.step.checkMemory':
        'Quand Revvia pose la question, dites que c’est le même contrôleur et qu’il a été éteint. Il est alors comparé à nouveau. Si Revvia ne pose pas la question, utilisez « Éteint et rallumé, comparer ».',
    'write.step.checkOld':
        'Quand Revvia pose la question, dites que c’est le même contrôleur et qu’il a été éteint. Il est alors comparé à nouveau, et cela seul montre que les anciens réglages restent. Si Revvia ne pose pas la question, utilisez « Éteint et rallumé, comparer ».',
    'write.step.test':
        'Testez les freins et l’accélérateur avec la roue motrice décollée du sol.',
    'write.step.testAndUse':
        'Testez les freins et l’accélérateur avec la roue motrice décollée du sol avant de rouler. Ensuite, c’est terminé.',
    'write.step.canId':
        'Si le contrôleur ne répond pas après le démarrage, son ID CAN ou ses réglages du bus CAN sont peut-être différents maintenant. Connectez-vous plutôt par le connecteur série, ou écrivez les anciens réglages sans lire d’abord.',
    'write.step.power':
        'S’il ne répond pas, éteignez le véhicule, attendez 10 secondes, rallumez-le, et connectez-vous à nouveau.',
    'write.step.oldAgain':
        'Le contrôleur a les réglages d’avant, et il n’a rien de ce qui a été envoyé depuis. Vous pouvez essayer d’écrire encore une fois.',
    'write.step.tryAgain':
        'Pour essayer encore une fois les nouveaux réglages, utilisez « Ouvrir ce qu’il devrait contenir », et écrivez cela.',
    'write.step.memoryStays':
        'Jusque-là, personne ne sait si les réglages restent. Si le défaut est toujours là après le redémarrage, il y a peut-être un problème avec les réglages mémorisés.',
    'write.step.repair':
        'Le contrôleur a peut-être besoin d’être réparé. Vous pouvez le redémarrer et comparer encore une fois.',
    'write.step.accept':
        'Gardez ce que le contrôleur contient, s’il n’accepte jamais ces valeurs, ou si vous les avez modifiées avec un autre logiciel. Ne le faites que si vous savez qu’elles sont sûres.',
    'write.step.keep':
        'Ce qui est encore différent ne peut pas être écrit par Revvia. Si vous savez que c’est sûr pour ce véhicule, gardez ce que le contrôleur contient.',
    'write.step.keepOther':
        'Si la différence reste et que tout fonctionne, utilisez « Garder ce que le contrôleur contient ». Revvia n’avertit alors plus à ce sujet.',
    'write.step.report':
        'Enregistrez le rapport de problème, et demandez de l’aide avec celui-ci.',
    'write.step.wrongOne':
        'Si c’est finalement un autre contrôleur, n’y écrivez pas. Connectez-vous à nouveau, et choisissez « Un autre » quand Revvia pose la question.',
    'write.step.model':
        'Revvia n’écrit jamais le numéro de modèle après une lecture. Le logiciel d’origine remplace un numéro qu’il ne connaît pas par 5, et cela reste ensuite ainsi.',
    'write.step.maybeLearned':
        'L’auto-apprentissage a peut-être trouvé les valeurs qui sont différentes, ou le contrôleur n’a pas gardé ce qui a été envoyé. Revvia ne peut pas savoir lequel des deux. Si le moteur a fait son auto-apprentissage depuis l’écriture, utilisez « Garder ce que le contrôleur contient ». S’il ne l’a pas fait, utilisez « Ouvrir ce qu’il devrait contenir », et écrivez cela.',
    'write.step.writeAgain':
        'Utilisez « Ouvrir ce qu’il devrait contenir », et écrivez cela.',
    'write.step.stop':
        'N’écrivez pas à nouveau la même chose, car cela n’a pas fonctionné. Enregistrez le rapport de problème, et demandez de l’aide avec celui-ci.',
    'write.step.factory':
        'N’écrivez pas à nouveau la même chose. Le numéro 15 comme marque peut être un mode usine, comme dans le firmware de deux versions. Une sous-tension d’exactement 2,1 V a le même effet dans l’une d’elles. Une écriture ne mémorise alors aucun des réglages, et change seulement des limites supérieures cachées. Un contrôleur peut garder le numéro 15, et il semble alors être en lecture seule. Le lien ci-dessous montre comment d’autres ont réparé cela.',
    'write.step.limited':
        'N’écrivez pas à nouveau la même chose. Le contrôleur a peut-être une limite supérieure cachée pour cela, et a peut-être abaissé la valeur à cette limite. Revvia ne peut pas lire ni modifier une telle limite. Enregistrez le rapport de problème, ou continuez avec la valeur plus basse.',
    'write.step.restore':
        'Revenez en arrière : utilisez « Ouvrir les réglages d’avant », et écrivez-les.',
    'write.step.noBackup':
        'Il n’y a pas de sauvegarde de cette écriture. Pour revenir en arrière, ouvrez un fichier de réglages et écrivez-le.',
    'write.step.connectThat':
        'Connectez le contrôleur dans lequel l’écriture a eu lieu. Dites ensuite que c’est le même, et il est comparé.',
    'write.step.blind':
        'Si le contrôleur ne répond jamais, ouvrez un des jeux de réglages avec les boutons ci-dessous, et écrivez-le sans lire d’abord. Cela est proposé ici tant que le contrôleur est connecté et ne répond pas.',
    'write.step.blindHelp':
        'Utilisez le connecteur série du contrôleur, ou demandez de l’aide. Le rapport de problème est utile pour cela, et il y a un bouton pour l’enregistrer ci-dessous.',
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
    'write.closeQuestion':
        'Ce n’est pas résolu. Revvia ne vous le rappellera plus. Il demande seulement de quel contrôleur il s’agit avant la prochaine écriture.',
    'write.closeAction': 'Fermer l’avertissement',
    'write.acceptTitle': 'Garder ce que le contrôleur contient ?',
    'write.acceptQuestion':
        'Revvia considère alors ces valeurs comme correctes, et n’avertit plus à leur sujet. Ne le faites que si vous savez qu’elles sont sûres pour ce véhicule.',
    'write.backups': 'Sauvegardes sur cet appareil',
    'write.backupsHelp':
        'Ce qu’un contrôleur contenait avant chaque écriture. Ouvrez une sauvegarde pour la réécrire. Les plus anciennes sont supprimées après 20 écritures, et toutes le sont quand les données de cette page sont effacées.',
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
        'Un courant de batterie trop élevé peut griller le contrôleur. Il peut aussi amener la protection de la batterie à couper l’alimentation pendant la conduite.',
    'risk.brakeSwitch':
        'Un manuel dit que c’est le type du contacteur de frein. S’il ne correspond pas, il se peut que le contrôleur ne détecte pas le frein et que le moteur continue à tirer. Testez le frein avec la roue motrice décollée du sol. Dans d’autres versions, c’est la réduction du bruit du moteur. Voir l’aide de ce réglage.',
    'risk.calibration':
        'Les manuels disent qu’il n’est pas nécessaire de modifier cela. Les limites de tension et de courant utilisent probablement les valeurs corrigées, donc avec un nombre faux, il se peut qu’elles ne protègent pas la batterie et le contrôleur.',
    'risk.canId':
        'Cela change probablement l’ID CAN que le contrôleur écoute. Il se peut alors que Revvia, d’autres programmes et l’écran du véhicule ne puissent plus joindre le contrôleur, et il semble en panne.',
    'risk.directionPort':
        'D’après son nom, cette fonction change le sens de rotation du moteur, peut-être d’un certain angle. Si cela ne correspond pas au moteur, il peut trembler, tourner dans le mauvais sens ou s’emballer, peut-être aussi pendant la conduite. Testez-la avec la roue motrice décollée du sol.',
    'risk.fluxWeakening':
        'Trop de défluxage peut affaiblir définitivement les aimants du moteur et griller le contrôleur.',
    'risk.interlockPort':
        'D’après son nom, cette fonction empêche le moteur de tourner à certains moments, par exemple en mode parking ou avec un siège vide. Sans elle, ou avec un mauvais signal, le moteur peut tourner quand vous ne vous y attendez pas.',
    'risk.motorMatch':
        'Si cela ne correspond pas au moteur, il peut trembler, tourner dans le mauvais sens ou s’emballer. Testez-le avec la roue motrice décollée du sol.',
    'risk.outputPort':
        'Le contrôleur commande alors cette broche au lieu de la lire. Si un interrupteur ou un capteur y est connecté, le contrôleur peut être endommagé.',
    'risk.overvoltage':
        'Au-dessus de la tension pour laquelle la batterie et le contrôleur sont prévus, les deux peuvent être endommagés.',
    'risk.phaseCurrent':
        'Les manuels disent de seulement réduire le courant de phase. Un courant trop élevé, ou élevé trop longtemps, fait surchauffer et grille le contrôleur.',
    'risk.powerPort':
        'Ce port concerne le relais principal ou sa précharge. Avec un mauvais réglage, il se peut que le véhicule ne s’allume pas, perde sa puissance pendant la conduite, ou endommage le relais.',
    'risk.regeneration':
        'Cela charge la batterie. Si c’est plus que ce que la batterie peut accepter, la protection de la batterie peut la couper, et le contrôleur peut griller.',
    'risk.reverseSpeed':
        'Un manuel dit de ne pas utiliser plus de 30 % en marche arrière, à cause des accidents.',
    'risk.safetyPort':
        'Ce port concerne un frein, la béquille latérale ou l’arrêt d’urgence. Avec un mauvais réglage, il se peut que le moteur continue à tourner alors qu’il doit s’arrêter, ou que le frein s’active pendant la conduite.',
    'risk.secureBoot':
        'Sans cela, il se peut que le véhicule soit prêt à rouler dès qu’il est allumé, sans utiliser d’abord l’interrupteur de sécurité. Le moteur peut alors tourner quand vous ne vous y attendez pas.',
    'risk.selfLearning':
        'Le moteur peut se mettre à tourner tout seul au prochain démarrage du contrôleur, pour apprendre son angle et ses paires de pôles. Le manuel dit de fixer d’abord le moteur, pour éviter les tremblements. Il doit être solidement fixé, donc ne le tenez jamais à la main. Gardez la roue motrice décollée du sol, et tenez les mains et les vêtements éloignés de celle-ci. Redonnez ensuite au port son ancienne fonction.',
    'risk.startPhaseCurrent':
        'Un manuel dit que le courant de phase au démarrage ne doit pas être supérieur à la limite du courant de phase. Le contrôleur peut surchauffer et griller.',
    'risk.temperature':
        'Le moteur ou le contrôleur devient plus chaud avant d’être protégé, et peut être endommagé.',
    'risk.temperaturePort':
        'Ce port reçoit le capteur de température du moteur. Sans la bonne fonction, il se peut que le contrôleur ne remarque pas que le moteur est trop chaud. Les manuels disent que ce port ne peut pas être modifié.',
    'risk.throttleEnd':
        'Le contrôleur donne la pleine puissance à partir de cette tension. Si elle est plus basse, tourner un peu l’accélérateur peut déjà donner la pleine puissance.',
    'risk.throttlePort':
        'D’après son nom, cette fonction prend la commande d’accélérateur dans des messages sur le bus CAN. Le moteur peut tourner sans que l’on utilise l’accélérateur, ou ne pas le suivre.',
    'risk.throttleProtect':
        'Il se peut que le contrôleur ne remarque plus un fil d’accélérateur coupé. Le moteur pourrait tourner sans que l’on utilise l’accélérateur.',
    'risk.throttleStart':
        'Si cette valeur est inférieure à la tension de l’accélérateur relâché, le moteur peut démarrer tout seul dès que le véhicule est allumé.',
    'risk.undervoltage':
        'La batterie peut être trop déchargée. Quand sa protection la coupe pendant qu’elle fournit du courant, le contrôleur peut griller.',

    // Electrical safety. The second is next to every advice about faults
    // that is about wires, plugs or the relay. The first is above those faults.
    'safety.highVoltage':
        'Danger, haute tension : 48 à 96 V, et plus avec une batterie pleine. Un choc électrique ou un court-circuit peut tuer, même quand le véhicule est éteint. Éteignez-le et regardez seulement. Ne touchez, ne débranchez et n’ouvrez rien. Laissez le reste à un atelier spécialisé dans les véhicules électriques.',
    'safety.wiring':
        'Haute tension, même quand le véhicule est éteint. Regardez seulement, ne touchez pas.',

    // Messages above the tabs
    'notice.cancelled':
        'Aucun adaptateur n’a été choisi. S’il n’était pas dans la liste, vérifiez qu’il est branché et alimenté.',
    'notice.closing':
        'Fermeture de la dernière connexion. La nouvelle connexion commence ensuite.',
    'notice.connecting':
        'Connexion en cours. Si le navigateur affiche une liste, choisissez-y votre adaptateur.',
    'notice.file':
        'Affichage du fichier {name}. Ce n’est pas ce qui est dans le contrôleur.',
    'notice.fileUnknown':
        'Affichage du fichier {name}. On ne sait pas si le contrôleur contient la même chose.',
    'notice.fileSame':
        'Affichage du fichier {name}. Le contrôleur a les mêmes réglages.',
    'notice.last':
        'Ces réglages ont été lus à {time}. Ils ne sont pas en direct, et sont peut-être différents maintenant.',
    'notice.noAnswer':
        'Le contrôleur ne répond pas. Allumez le véhicule et vérifiez que l’adaptateur est branché. Les essais continuent.',
    'notice.noAnswerBluetooth':
        'L’adaptateur Bluetooth habituel a besoin du connecteur série du contrôleur. Il ne reçoit aucune réponse du bus CAN, par exemple sur le port USB d’une Sondors Metacycle.',
    'notice.write.running':
        'Des réglages sont en cours d’écriture dans le contrôleur. Laissez le véhicule allumé.',
    'notice.write.problem':
        'L’écriture dans un contrôleur s’est mal terminée. N’utilisez pas ce véhicule-là tant que ce n’est pas résolu.',
    'notice.write.compare':
        'Les nouveaux réglages n’ont pas encore été comparés après un redémarrage. Éteignez et rallumez le véhicule, connectez-vous, et comparez.',
    'notice.write.compareOld':
        'Le contrôleur a les réglages d’avant la dernière écriture. Éteignez et rallumez le véhicule, connectez-vous, et comparez.',
    'notice.write.memory':
        'Seul un redémarrage montre ce que la dernière écriture a mémorisé. N’utilisez pas le véhicule avant de l’avoir éteint et rallumé et d’avoir comparé.',
    'notice.write.otherData':
        'Après la dernière écriture, certaines données sans signification connue sont différentes dans le contrôleur. C’est peut-être normal. Voyez ce qu’il faut faire.',
    'notice.write.unreadable':
        'Cet appareil a stocké quelque chose à propos d’une écriture qui ne peut pas être lu. Cela concerne peut-être un problème qui n’est pas résolu.',
    'notice.silent':
        'Si le contrôleur ne répond jamais, vous pouvez aussi y écrire des réglages sans les lire d’abord.',
    'notice.write.learning':
        'Un port est encore réglé sur l’auto-apprentissage. Le moteur peut se mettre à tourner tout seul au prochain démarrage. Remettez le port sur son ancienne fonction quand c’est terminé.',
    'notice.reconnecting':
        'La connexion Bluetooth a été coupée. Reconnexion ...',

    // What happened to changes that were not stored in the controller
    'edits.discarded':
        'Vos modifications ont été abandonnées, car les réglages dans le contrôleur ne sont pas les mêmes que lorsque vous les avez faites. C’est peut-être un autre contrôleur. Abandonné : {fields}.',
    'edits.fileDiscarded':
        'Le fichier a été fermé ou remplacé, donc les modifications que vous y aviez faites ont été abandonnées : {fields}.',
    'edits.kept':
        'C’est une nouvelle connexion. Le contrôleur a les mêmes réglages qu’avant, donc vos modifications sont toujours là : {fields}. Annulez-les si c’est un autre contrôleur.',

    // Tabs without settings
    'empty.noAnswer':
        'Il n’y a rien à afficher tant que le contrôleur ne répond pas. Vous pouvez aussi ouvrir un fichier de réglages.',
    'empty.notConnected':
        'Connectez-vous à un contrôleur pour voir ses réglages et ses données en direct, ou ouvrez un fichier de réglages.',
    'empty.unsupported':
        'Ce navigateur ne peut pas se connecter à un contrôleur, mais vous pouvez ouvrir un fichier de réglages.',
    'empty.waiting':
        'En attente des données du contrôleur. Cela prend quelques secondes.',

    // Times
    'time.minutes': '{count} min',
    'time.seconds': '{count} s',

    // File tab
    'file.settings': 'Réglages',
    'file.open': 'Ouvrir un fichier de réglages',
    'file.saveSettings': 'Enregistrer le fichier de réglages',
    'file.changes':
        'Un fichier enregistré contient {changes}. Enregistrer un fichier ne modifie pas le contrôleur.',
    'file.read': 'Relire',
    'file.showFile': 'Afficher le fichier ouvert',
    'file.writing': 'Sauvegardes et écriture',
    'file.writingHelp':
        'Ici, vous pouvez écrire des réglages et trouver les sauvegardes. Chaque écriture stocke d’abord une sauvegarde sur cet appareil, sauf quand on écrit dans un contrôleur qui ne répond pas, sans le lire.',
    'file.backups': 'Sauvegardes et écriture',
    'file.live': 'Données en direct',
    'file.liveHelp':
        'Tout depuis l’ouverture de l’app, pour un tableur. Ces données sont perdues quand l’app est fermée.',
    'file.saveLive': 'Enregistrer les données en direct (CSV)',
    'file.clearLive': 'Effacer les données en direct',
    'file.clearLiveQuestion':
        'Effacer les graphiques, les statistiques et les défauts ? Cela ne peut pas être annulé.',
    'file.liveCleared': 'Données en direct effacées',
    'file.report': 'Rapport de problème',
    'file.reportHelp':
        'Ce que l’app et le contrôleur se sont dit, y compris pendant les connexions précédentes, jusqu’à ce que vous l’effaciez. Il comprend tous les réglages de ces contrôleurs, les noms des adaptateurs, votre navigateur, le modèle de votre téléphone et la version du système. Envoyez-le à l’auteur quand quelque chose ne fonctionne pas. Toute personne qui le reçoit peut lire tout cela.',
    'file.saveReport': 'Enregistrer le rapport de problème',
    'file.eraseReport': 'Effacer le rapport de problème',
    'file.eraseReportQuestion':
        'Effacer le rapport de problème ? Un problème peut être difficile à reproduire. Cela ne peut pas être annulé.',
    'file.reportErased': 'Rapport de problème effacé',
    'file.saved': '{name} enregistré dans vos téléchargements',
    'file.savedChanges':
        '{name} enregistré, avec {changes}. Enregistrer un fichier ne modifie pas le contrôleur.',
    'file.without':
        'Pas dans le fichier, car cela ne peut pas être utilisé : {fields}.',
    'file.unfinished':
        'Pas dans le fichier, car vous n’avez pas terminé la saisie : {fields}.',
    'source.none': 'Il n’y a pas encore de réglages à enregistrer.',
    'source.controller':
        'Affiché maintenant : réglages lus dans le contrôleur à {time}.',
    'source.expired':
        'Affiché maintenant : réglages lus dans le contrôleur à {time}. Il n’a pas répondu tout le temps depuis, donc ils sont peut-être différents maintenant.',
    'source.file': 'Affiché maintenant : le fichier {name}, pas le contrôleur.',
    'source.last':
        'Affiché maintenant : réglages lus dans le contrôleur à {time}, avant sa déconnexion. Pas en direct.',

    // Problems. The code of the problem is added to these.
    'problem.unknown': 'Un problème est survenu. Détails :',
    'problem.alreadyConnected':
        'Une autre connexion est encore ouverte. Fermez-la d’abord.',
    'problem.blocked':
        'Le navigateur a bloqué l’accès à l’adaptateur. Vérifiez les autorisations de cette page, rechargez-la et réessayez.',
    'problem.bluetoothUnavailable':
        'Le Bluetooth ne peut pas être utilisé. Activez-le, et autorisez le navigateur à l’utiliser dans les réglages du téléphone ou de l’ordinateur.',
    'problem.bluetoothUnreachable':
        'L’adaptateur n’a pas répondu. Assurez-vous qu’il est alimenté, rapprochez-vous et réessayez. Un adaptateur ne peut être connecté qu’à un seul appareil à la fois.',
    'problem.bluetoothLost':
        'La connexion Bluetooth a été perdue et n’est pas revenue. Rapprochez-vous et connectez-vous à nouveau.',
    'problem.notAnAdapter':
        'Cet appareil n’est pas un adaptateur série. Connectez-vous à nouveau et choisissez-en un autre dans la liste.',
    'problem.adapterUnsupported':
        'Cet adaptateur Bluetooth fonctionne d’une manière qui n’est pas encore prise en charge. Veuillez enregistrer le rapport de problème dans l’onglet « Fichier » et l’envoyer à l’auteur.',
    'problem.cableLost':
        'La connexion au câble a été perdue. Vérifiez la fiche USB et connectez-vous à nouveau.',
    'problem.cableOpen':
        'Le câble n’a pas pu être ouvert. Fermez les autres programmes et pages qui l’utilisent, débranchez-le, rebranchez-le et réessayez.',
    'problem.cableIsCanAdapter':
        'C’est l’adaptateur CAN pour la page « Capture ». Choisissez le câble bleu pour le contrôleur.',
    'problem.cableUnsupported':
        'Cet appareil USB ne fonctionne pas de cette manière. Essayez l’autre façon de se connecter, ou un autre câble.',
    'problem.sendStuck':
        'L’adaptateur n’acceptait plus de données, il a donc été déconnecté. Connectez-vous à nouveau.',
    'problem.sendFailed':
        'L’envoi à l’adaptateur a échoué, il a donc été déconnecté. Connectez-vous à nouveau.',
    'problem.notPaired':
        'L’adaptateur ne connaît pas encore cet appareil. Maintenez son grand bouton appuyé pendant 3 secondes jusqu’à ce qu’il clignote en cyan, recommencez dans les 60 secondes, et autorisez l’association.',
    'problem.notListening':
        'L’adaptateur ne confirme pas qu’il écoute seulement, donc rien n’est enregistré. Débranchez-le du véhicule.',
    'problem.notRecordingAdapter':
        'Cet appareil n’est pas un adaptateur CAN avec le logiciel Revvia Adapter. Recommencez et choisissez-en un autre.',
    'problem.adapterFormat':
        'Le logiciel de l’adaptateur ne correspond pas à cette version de Revvia. Mettez les deux à jour.',
    'problem.adapterSettings':
        'L’adaptateur n’a pas accepté les réglages. Éteignez-le et rallumez-le pendant que le véhicule est stationné, et recommencez.',
    'problem.adapterChanged':
        'Une autre page ou un autre programme a modifié les réglages de l’adaptateur, l’enregistrement s’est donc terminé. Tout ce qui précède est stocké. Fermez cette page ou ce programme, et démarrez un autre enregistrement.',
    'problem.adapterInUse':
        'Un autre onglet de Revvia utilise l’adaptateur. Arrêtez-y d’abord l’enregistrement.',
    'problem.usbAccess':
        'Le navigateur n’a pas pu ouvrir l’adaptateur USB. Fermez les autres programmes et pages qui l’utilisent, ou rebranchez-le. Sous Linux, le navigateur a besoin d’une autorisation, voir « Adaptateur USB CAN sous Linux » sur cette page.',
    'problem.usbBusy':
        'Un autre programme ou pilote utilise l’adaptateur USB. Fermez-le. Sous Linux, c’est généralement le pilote gs_usb, voir « Adaptateur USB CAN sous Linux » sur cette page.',
    'problem.usbUnknown':
        'Cet appareil USB ne fonctionne pas ici comme adaptateur CAN. Il a besoin du logiciel candleLight (gs_usb). Si le vôtre apparaît comme un port série, choisissez l’autre type d’adaptateur USB.',
    'problem.usbNotSilent':
        'Cet adaptateur USB ne peut pas écouter seulement, il n’est donc pas utilisé. Son logiciel est peut-être trop ancien.',
    'problem.usbBitRate':
        'Cet adaptateur USB ne peut pas utiliser cette vitesse. Choisissez-en une autre.',
    'problem.serialAccess':
        'Le navigateur n’a pas pu ouvrir l’adaptateur USB. Fermez les autres programmes et pages qui l’utilisent. Si vous venez de le brancher, attendez une minute. Sous Linux, vous avez besoin d’une autorisation, voir « Adaptateur USB CAN sous Linux » sur cette page.',
    'problem.serialNotSilent':
        'Il n’est pas certain que le logiciel de cet adaptateur USB écoute seulement. Il peut perturber le bus CAN du véhicule, donc Revvia ne l’utilise pas. Voir « Logiciel pour un CANable 2 » sur cette page.',
    'problem.serialUnknown':
        'Cet appareil USB n’a pas répondu comme un adaptateur CAN que Revvia connaît. Rebranchez-le et réessayez, ou choisissez l’autre type d’adaptateur USB. Voir aussi « Logiciel pour un CANable 2 » sur cette page.',
    'problem.usbSetup':
        'L’adaptateur USB n’a pas accepté les réglages. Rebranchez-le et réessayez.',
    'problem.usbLost':
        'La connexion à l’adaptateur USB a été perdue, l’enregistrement s’est donc terminé. Tout ce qui précède est stocké. Débranchez l’adaptateur de l’ordinateur, car il peut encore être actif sur le bus CAN. Rebranchez-le ensuite et démarrez un autre enregistrement.',
    'problem.usbUnplugged':
        'L’adaptateur USB a été débranché avant le début de l’enregistrement, ou sa connexion a été perdue. Rebranchez-le et réessayez.',
    'problem.storageFull':
        'Il n’y a plus d’espace sur cet appareil, donc rien de plus ne peut être stocké. Ce qui a été stocké avant est toujours là. Enregistrez vos enregistrements et vos trajets dans des fichiers, puis supprimez-les ici.',
    'problem.storageFailed':
        'Le navigateur n’a pas pu stocker ou lire cela. Une fenêtre privée ou un appareil plein peut en être la raison. Ce qui a été stocké avant est toujours là.',
    'problem.recordingDeleted':
        'Cela n’est plus sur cet appareil. Cela a peut-être été supprimé dans un autre onglet.',
    'problem.rideFile':
        'Ce n’est pas un fichier de trajet de Revvia, ou il a été modifié ou endommagé. Rien n’a été stocké.',
    'problem.rideFileSize': 'Ce fichier est trop gros pour un trajet.',
    'problem.rideOpening':
        'Un autre onglet a supprimé ce trajet pendant l’ouverture du fichier. Rien n’en a été stocké. Ouvrez à nouveau le fichier.',
    'problem.rideVersion':
        'Ce fichier de trajet vient d’une autre version de Revvia. Mettez l’app à jour et réessayez.',
    'problem.disconnected': 'La connexion au contrôleur s’est terminée.',
    'problem.writeOffline': 'Il n’y a pas de connexion au contrôleur.',
    'problem.writeNoRead':
        'Le contrôleur n’a pas envoyé ses réglages. Vérifiez la connexion et réessayez.',
    'problem.writeReadsDiffer':
        'Les réglages ont été lus deux fois, et n’étaient pas identiques. La connexion est peut-être mauvaise. Vérifiez les connecteurs et réessayez.',
    'problem.writeChanged':
        'Le contrôleur a d’autres réglages que ceux de l’écran. C’est peut-être un autre contrôleur. Regardez à nouveau la liste.',
    'problem.writeNoLive':
        'Le contrôleur n’a pas dit si le moteur est à l’arrêt. Réessayez.',
    'problem.writeMotor':
        'Le moteur tourne. Attendez qu’il soit à l’arrêt, et ne touchez pas à l’accélérateur.',
    'problem.writeFault':
        'Le contrôleur signale un défaut concernant lui-même, sa mémoire ou un moteur qui s’est emballé, et ce défaut n’était pas là quand vous avez confirmé. Éteignez et rallumez le véhicule. Si le défaut reste, la page demande si vous voulez écrire quand même.',
    'problem.writeFactory':
        'Rien n’a été envoyé. Ces réglages peuvent activer un mode usine qui n’en mémorise aucun, et cela n’a pas été confirmé pour exactement ces valeurs. Recommencez l’écriture, et lisez l’avertissement.',
    'problem.writeNoBackup':
        'La sauvegarde n’a pas pu être stockée sur cet appareil. Une fenêtre privée ou un appareil plein peut en être la raison.',
    'problem.writeSlept':
        'Cet appareil était en veille ou trop lent, donc l’opération s’est arrêtée. Gardez l’écran allumé.',
    'problem.writeNotRead':
        'Le contrôleur n’a pas envoyé ses réglages, ou n’a pas envoyé deux fois les mêmes.',
    'problem.writeOtherTab':
        'Un autre onglet de Revvia est en train d’écrire. Allez dans cet onglet.',
    'problem.writeTabBusy':
        'Un autre onglet de Revvia utilise la connexion et ne s’arrête pas. Fermez tous les autres onglets, et réessayez.',
    'problem.writeAnswers':
        'Le contrôleur répond finalement, donc rien n’a été écrit sans sauvegarde. Attendez que ses réglages soient affichés, et écrivez de la manière normale. S’ils n’apparaissent jamais, vérifiez les connecteurs.',
    'problem.writeNoise':
        'Quelque chose est arrivé, mais ce n’était pas une réponse complète. Soit la connexion est mauvaise, soit l’adaptateur répète tout ce qui est envoyé. Personne ne sait donc si le contrôleur est muet, et rien n’a été écrit. Vérifiez les connecteurs, ou utilisez un autre adaptateur.',
    'problem.writeOther':
        'Vous avez dit que c’est un autre contrôleur. Connectez celui dans lequel l’écriture a eu lieu pour le comparer.',
    'problem.writeWhich':
        'Dites d’abord si c’est le contrôleur dans lequel l’écriture précédente a eu lieu.',
    'problem.writeCompared':
        'Le contrôleur a d’abord été comparé, et ne contient pas ce qui a été écrit auparavant. Regardez cela sur cette page, puis décidez ce qu’il faut écrire.',
    'problem.writeUnreadable':
        'Cet appareil a stocké quelque chose à propos d’écritures qui ne peut pas être lu, et Revvia ne l’écrase pas. Mettez-le d’abord de côté. Le bouton pour cela est sur cette page.',
    'problem.fileSize':
        'Ce fichier est trop gros pour un fichier de réglages. Choisissez un fichier .ini de cette app ou du logiciel d’origine.',
    'problem.fileRead':
        'Le fichier n’a pas pu être lu. Choisissez-le à nouveau.',
    'problem.fileLine':
        'Ce n’est pas un fichier de réglages. La ligne {line} n’est pas un nombre de -128 à 255.',
    'problem.fileCount':
        'Ce n’est pas un fichier de réglages complet. Il contient {count} nombres au lieu de {expected}.',
    'problem.fileCount#count.one':
        'Ce n’est pas un fichier de réglages complet. Il contient {count} nombre au lieu de {expected}.',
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
    'dashboard.legend':
        'La ligne est la moyenne sur 5 secondes. La zone ombrée va de la valeur la plus basse à la plus haute.',
    'dashboard.historyNote':
        'Ces données sont gardées jusqu’à la fermeture de l’app. Pour les garder plus longtemps, enregistrez un trajet sur la page « Trajet », ou enregistrez-les dans un fichier depuis l’onglet « Fichier ».',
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
        'Effacer cette liste ? Les défauts encore actifs reviennent. Cela ne modifie rien dans le contrôleur.',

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
    'fault.12': 'Surchauffe du contrôleur',
    'fault.13': 'Surintensité (logiciel)',
    'fault.14': 'Panne de l’accélérateur',
    'fault.15': 'Erreur du capteur de courant 1',
    'fault.16': 'Erreur du capteur de courant 2',
    'fault.17': 'Panne du frein',
    'fault.18': 'Erreur de sélection des capteurs Hall',
    'fault.19': 'Panne de l’étage de commande (driver)',
    'fault.20': 'Court-circuit d’un MOSFET côté haut',
    'fault.21': 'Fil de phase non connecté',
    'fault.22': 'Court-circuit d’un fil de phase',
    'fault.23': 'Panne d’une puce du contrôleur',
    'fault.24': 'Échec de la précharge',
    'fault.27': 'Surchauffe du moteur',
    'fault.31': 'L’état de charge est 0',
    'fault.unknown': 'Défaut inconnu {bit}',

    // What to check
    'faultHelp.1':
        'Le courant était beaucoup trop élevé. Arrêtez-vous, éteignez le véhicule, et cherchez des fils du moteur endommagés ou qui se touchent.',
    'faultHelp.2':
        'La tension de la batterie est trop basse. Chargez la batterie. Si elle est pleine, éteignez le véhicule et regardez les connecteurs de la batterie.',
    'faultHelp.3':
        'Éteignez le véhicule, et regardez s’il y a de l’eau ou des dommages sur le connecteur et les fils fins des capteurs Hall du moteur.',
    'faultHelp.4':
        'La tension de la batterie est trop élevée. Cela peut arriver en freinant avec une batterie pleine. Sinon, vérifiez le chargeur et la limite de surtension.',
    'faultHelp.5':
        'Le contrôleur a détecté un problème avec lui-même. Éteignez et rallumez le véhicule. Si le défaut revient, le contrôleur a peut-être besoin d’être réparé.',
    'faultHelp.6':
        'Le moteur n’a pas pu tourner. Vérifiez que rien ne bloque le moteur ou ce qu’il entraîne, et que les freins ne sont pas coincés.',
    'faultHelp.7':
        'La tension de l’accélérateur est hors de ses limites. Relâchez l’accélérateur, puis éteignez et rallumez le véhicule. Si le défaut revient, éteignez le véhicule et regardez le connecteur de l’accélérateur.',
    'faultHelp.8':
        'Le moteur a tourné alors qu’il ne devait pas. N’utilisez pas le véhicule. Vérifiez l’accélérateur et les réglages du moteur.',
    'faultHelp.9':
        'Après l’écriture de réglages, ou après l’auto-apprentissage, c’est normal jusqu’à un redémarrage. Si le défaut est toujours là ensuite, la raison n’est pas connue, et il y a peut-être un problème avec les réglages mémorisés. N’utilisez pas le véhicule avant de l’avoir éteint et rallumé, et d’avoir comparé les réglages.',
    'faultHelp.11':
        'La liste des défauts n’explique pas celui-ci. Ceci peut aider : éteignez le véhicule, et rallumez-le sans toucher à l’accélérateur ni aux freins. Si le défaut revient, éteignez le véhicule et regardez leurs connecteurs.',
    'faultHelp.12':
        'Arrêtez-vous et laissez refroidir le contrôleur. Vérifiez que l’air peut l’atteindre.',
    'faultHelp.13':
        'Le courant était au-dessus de la limite. Accélérez plus doucement. Si le défaut revient, éteignez le véhicule et regardez les fils du moteur.',
    'faultHelp.14':
        'Le contrôleur ne reçoit pas de bon signal de l’accélérateur. N’utilisez pas le véhicule. Éteignez-le, et regardez le connecteur et les fils de l’accélérateur.',
    'faultHelp.15':
        'Le contrôleur ne peut pas mesurer le courant. Éteignez et rallumez le véhicule. Si le défaut revient, le contrôleur a peut-être besoin d’être réparé.',
    'faultHelp.16':
        'Le contrôleur ne peut pas mesurer le courant. Éteignez et rallumez le véhicule. Si le défaut revient, le contrôleur a peut-être besoin d’être réparé.',
    'faultHelp.17':
        'Vérifiez que les contacteurs de frein fonctionnent et que le frein n’est pas actionné en permanence. Testez les freins avant d’utiliser le véhicule.',
    'faultHelp.18':
        'Les capteurs Hall ne correspondent pas aux réglages. Vérifiez les réglages du moteur. Éteignez le véhicule, et regardez le connecteur des capteurs.',
    'faultHelp.19':
        'La partie du contrôleur qui commande le moteur signale une panne. La cause peut aussi être le moteur ou ses fils. Éteignez le véhicule, et regardez d’abord les gros fils du moteur. S’ils semblent en bon état, faites contrôler le moteur et le contrôleur.',
    'faultHelp.20':
        'Un transistor de puissance du contrôleur est en panne, ou des fils du moteur se touchent. Éteignez le véhicule et ne le déplacez pas loin. Le contrôleur a peut-être besoin d’être réparé.',
    'faultHelp.21':
        'Un des trois gros fils du moteur n’a pas de contact. Éteignez le véhicule et regardez-les.',
    'faultHelp.22':
        'Les gros fils du moteur se touchent ou touchent un autre métal, ou le contrôleur est en panne. Éteignez le véhicule et regardez les fils.',
    'faultHelp.23':
        'Le contrôleur a un défaut interne. Éteignez et rallumez le véhicule. Si le défaut revient, le contrôleur a besoin d’être réparé.',
    'faultHelp.24':
        'Le contrôleur n’a pas pu charger ses condensateurs à l’allumage. Éteignez le véhicule, et regardez les connecteurs de la batterie et le relais principal.',
    'faultHelp.27': 'Arrêtez-vous et laissez refroidir le moteur.',
    'faultHelp.31':
        'La batterie signale qu’elle est vide. Chargez-la. Si elle est pleine, éteignez le véhicule et regardez les connecteurs de la batterie.',
    'faultHelp.unknown':
        'Ce programme ne connaît pas ce défaut. Enregistrez le rapport de problème dans l’onglet « Fichier » et envoyez-le à l’auteur.',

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
    'fieldHelp.voltage':
        'La catégorie de tension de la batterie. Un manuel dit qu’elle ne doit pas être supérieure à celle pour laquelle le contrôleur est prévu.',
    'field.overvoltage': 'Limite de surtension',
    'fieldHelp.overvoltage':
        'Au-dessus de cette tension, le contrôleur n’alimente pas le moteur. Une valeur trop haute peut endommager le contrôleur. Une valeur trop basse cause des problèmes avec une batterie pleine.',
    'field.softUndervoltage': 'Limite de sous-tension (puissance réduite)',
    'fieldHelp.softUndervoltage':
        'En dessous de cette tension, le contrôleur réduit la puissance pour protéger la batterie.',
    'field.underVoltage': 'Limite de sous-tension',
    'fieldHelp.underVoltage':
        'En dessous de cette tension, le contrôleur cesse d’alimenter le moteur.',
    'field.undervoltageVariation': 'Reprise après sous-tension',
    'fieldHelp.undervoltageVariation':
        'Après un arrêt pour sous-tension, la tension doit remonter de cette valeur avant que le véhicule fonctionne à nouveau.',
    'field.voltageCalibration': 'Étalonnage de la tension',
    'fieldHelp.voltageCalibration':
        'Corrige la tension mesurée de la batterie. C’est un nombre sans unité. Les manuels disent qu’il n’est pas nécessaire de le modifier. Une valeur fausse peut causer de faux défauts de sous-tension ou de surtension.',
    'field.doubleVoltageDetection': 'Détection de double tension',
    'fieldHelp.doubleVoltageDetection':
        'Permet une batterie d’une catégorie de tension au-dessus ou en dessous de la tension nominale.',
    'field.doubleVoltageDetectHigh': 'Double tension, valeur par défaut',
    'fieldHelp.doubleVoltageDetectHigh':
        'Indique si la tension nominale est la plus basse ou la plus haute des deux.',
    'field.busCurrentLimit': 'Limite du courant de batterie',
    'fieldHelp.busCurrentLimit':
        'La limite du courant entre la batterie et le contrôleur. Le libellé chinois est « limite du courant de bus », mais d’autres versions du logiciel et un manuel appellent cela le courant de régénération : le courant le plus élevé pour charger la batterie.',
    'field.phaseCurrentMax': 'Limite du courant de phase',
    'fieldHelp.phaseCurrentMax':
        'La limite du courant vers le moteur. C’est un nombre sans unité, car aucun manuel ne dit quel est son rapport avec les ampères. Les manuels disent de seulement la réduire à partir de la valeur propre au contrôleur. Une valeur trop haute fait surchauffer et détruit le contrôleur.',
    'field.currentCalibration': 'Étalonnage du courant',
    'fieldHelp.currentCalibration':
        'Corrige le courant mesuré de la batterie. C’est un nombre sans unité. Les manuels disent qu’il n’est pas nécessaire de le modifier.',
    'field.throttleLowProtect': 'Tension de défaut basse',
    'fieldHelp.throttleLowProtect':
        'Une tension d’accélérateur plus basse est un défaut de l’accélérateur, par exemple un fil coupé.',
    'field.throttleStart': 'Tension de départ',
    'fieldHelp.throttleStart':
        'Le moteur démarre au-dessus de cette tension. Elle doit être supérieure à la tension de l’accélérateur relâché.',
    'field.throttleEnd': 'Tension à fond',
    'fieldHelp.throttleEnd':
        'À partir de cette tension, l’accélérateur est à 100 %.',
    'field.throttleHighProtect': 'Tension de défaut haute',
    'fieldHelp.throttleHighProtect':
        'Une tension d’accélérateur plus haute est un défaut de l’accélérateur, par exemple un court-circuit.',
    'field.startingTorque': 'Couple de démarrage',
    'fieldHelp.startingTorque':
        'Couple au moment où le véhicule se met en mouvement. C’est pour les moteurs à réducteur et devrait normalement être 0.',
    'field.torqueSmoothingFactor': 'Couple d’engrènement',
    'fieldHelp.torqueSmoothingFactor':
        'Adoucit le moment où les engrenages d’un moteur à réducteur entrent en prise. 0 signifie sans adoucissement.',
    'field.rateOfRise': 'Rapidité d’accélération',
    'fieldHelp.rateOfRise':
        'La rapidité avec laquelle la puissance suit quand on ouvre l’accélérateur. Plus la valeur est haute, plus c’est rapide.',
    'field.rateOfDecline': 'Rapidité de décélération',
    'fieldHelp.rateOfDecline':
        'La rapidité avec laquelle la puissance baisse quand on relâche l’accélérateur. Plus la valeur est haute, plus c’est rapide.',
    'field.softStart': 'Démarrage progressif',
    'fieldHelp.softStart': 'Accélère en douceur à partir de l’arrêt.',
    'field.softStartGrade': 'Niveau du démarrage progressif',
    'fieldHelp.softStartGrade':
        'Le manuel dit qu’un niveau plus élevé donne plus de puissance au démarrage.',
    'field.secureBoot': 'Démarrage sécurisé',
    'fieldHelp.secureBoot':
        'L’interrupteur de sécurité doit être utilisé avant que le véhicule fonctionne. Le logiciel d’origine appelle cela « Secure boot », mais cela n’a rien à voir avec la sécurité informatique.',
    'field.model': 'Modèle',
    'fieldHelp.model':
        'Le modèle que le contrôleur indique. Un EM-200/2SP indique EM-100S.',
    'field.brand': 'Marque',
    'fieldHelp.brand':
        'Le constructeur du véhicule. L’effet de la plupart des numéros est inconnu. Le numéro 15 n’est pas une marque : dans le firmware de deux versions, il signifie qu’une écriture ne mémorise aucun des réglages, seulement le modèle et des limites supérieures cachées. Le contrôleur semble alors être en lecture seule. Cela a été trouvé dans le code et n’a pas été essayé. Revvia avertit avant d’écrire 15.',
    'field.softwareVersion': 'Version du firmware',
    'fieldHelp.softwareVersion': 'La version du logiciel dans le contrôleur.',
    'field.hardwareVersion': 'Version du matériel',
    'fieldHelp.hardwareVersion': 'La version du contrôleur lui-même.',

    'field.maxRpmGear1': 'Vitesse du niveau bas',
    'fieldHelp.maxRpmGear1': 'Pourcentage de la vitesse maximale du moteur.',
    'field.maxRpmGear2': 'Vitesse du niveau moyen',
    'fieldHelp.maxRpmGear2': 'Pourcentage de la vitesse maximale du moteur.',
    'field.maxRpmGear3': 'Vitesse du niveau haut',
    'fieldHelp.maxRpmGear3': 'Pourcentage de la vitesse maximale du moteur.',
    'field.gear1AmpMax': 'Courant du niveau bas',
    'fieldHelp.gear1AmpMax': 'Pourcentage du courant de batterie maximal.',
    'field.gear2AmpMax': 'Courant du niveau moyen',
    'fieldHelp.gear2AmpMax': 'Pourcentage du courant de batterie maximal.',
    'field.gearChangingSwitch': 'Commande des niveaux',
    'fieldHelp.gearChangingSwitch':
        'La façon de changer de niveau. La fonction d’un port doit y correspondre.',
    'field.defaultGear': 'Niveau à l’allumage',
    'fieldHelp.defaultGear':
        'Utilisé seulement quand on change de niveau avec un bouton-poussoir.',
    'field.sportCurrentLimit': 'Limite de courant du mode sport',
    'fieldHelp.sportCurrentLimit':
        'Le courant de batterie maximal en mode sport. Dans le logiciel d’origine, c’est dans le groupe « Sport mode ».',
    'field.fluxWeakening': 'Défluxage du mode sport',
    'fieldHelp.fluxWeakening':
        'Fait tourner le moteur plus vite au détriment du couple. Plus la valeur est haute, plus c’est rapide, jusqu’à 5000.',
    'field.sportModeTimeLimit': 'Le mode sport a une limite de temps',
    'fieldHelp.sportModeTimeLimit':
        'Quitte le mode sport après la durée ci-dessous. Le logiciel d’origine appelle cela « Automatic logout ».',
    'field.sportModeDuration': 'Durée du mode sport',
    'fieldHelp.sportModeDuration':
        'La durée maximale en mode sport, s’il y a une limite de temps.',
    'field.sportModeRecoveryTime': 'Temps de récupération du mode sport',
    'fieldHelp.sportModeRecoveryTime':
        'Après la limite de temps, le temps jusqu’à ce que le mode sport fonctionne à nouveau.',
    'field.speedLimiter': 'Limiteur de vitesse',
    'fieldHelp.speedLimiter':
        'Limite la vitesse du véhicule. Le limiteur peut aussi être une fonction d’un port.',
    'field.speedLimit': 'Vitesse limitée',
    'fieldHelp.speedLimit':
        'Pourcentage de la vitesse maximale quand elle est limitée.',
    'field.reverseSpeedMax': 'Vitesse en marche arrière',
    'fieldHelp.reverseSpeedMax':
        'Pourcentage de la vitesse maximale en marche arrière. Un manuel dit de ne pas utiliser plus de 30 %, à cause des accidents.',
    'field.cruiseControl': 'Régulateur de vitesse',
    'fieldHelp.cruiseControl':
        'Nécessite un port avec une fonction de régulateur de vitesse.',
    'field.hillDescentControlHDC': 'Contrôle de descente (HDC)',
    'fieldHelp.hillDescentControlHDC':
        'Freine avec le moteur au-dessus de la vitesse ci-dessous. Sondors a utilisé cela pour limiter la vitesse maximale. Un manuel dit que cela ne convient pas aux moteurs-roues, car l’arbre du moteur peut se desserrer.',
    'field.hillDescentControlSpeed': 'Vitesse du contrôle de descente',
    'fieldHelp.hillDescentControlSpeed':
        'La vitesse du moteur la plus basse à laquelle le contrôle de descente commence à freiner.',
    'field.hillHoldControlHHC': 'Maintien en côte (HHC)',
    'fieldHelp.hillHoldControlHHC':
        'Maintient le véhicule immobile lors d’un démarrage en côte. Cela chauffe le contrôleur. Un manuel dit que c’est pour les véhicules à trois roues.',
    'field.movingVehicleBooster': 'Aide à la poussée',
    'fieldHelp.movingVehicleBooster':
        'Le moteur aide quand on pousse le véhicule. Le logiciel d’origine appelle cela « Moving vehicle booster ».',
    'field.movingVehicleBoosterSpeed': 'Vitesse de l’aide à la poussée',
    'fieldHelp.movingVehicleBoosterSpeed':
        'Pourcentage de la vitesse maximale du moteur.',
    'field.movingVehicleBoosterTorque': 'Couple de l’aide à la poussée',
    'fieldHelp.movingVehicleBoosterTorque':
        'Le couple maximal de l’aide. C’est un nombre sans unité.',

    'field.motorVType': 'Type de moteur',
    'fieldHelp.motorVType':
        'La façon dont les aimants sont montés. Les moteurs-roues ont généralement des aimants en surface et les moteurs centraux des aimants en V.',
    'field.polePairs': 'Paires de pôles',
    'fieldHelp.polePairs':
        'Nombre de paires de pôles du moteur. Une valeur fausse donne une vitesse fausse.',
    'field.hallShiftAngle': 'Angle des capteurs Hall',
    'fieldHelp.hallShiftAngle':
        'Doit correspondre au moteur. Une valeur fausse peut provoquer l’emballement du moteur.',
    'field.exchangeHallYellowBlue': 'Inverser les fils Hall jaune et bleu',
    'fieldHelp.exchangeHallYellowBlue':
        'Adapte le contrôleur au moteur sans changer les fils.',
    'field.exchangePhaseBlueGreen': 'Inverser les fils de phase bleu et vert',
    'fieldHelp.exchangePhaseBlueGreen':
        'Adapte le contrôleur au moteur sans changer les fils.',
    'field.motorRotationReversed': 'Sens de rotation du moteur',
    'fieldHelp.motorRotationReversed': 'Le sens dans lequel le moteur tourne.',
    'field.motorKP': 'KP du moteur',
    'fieldHelp.motorKP':
        'Ajuste le bruit et la résonance du moteur au démarrage. Réduisez-le pour un moteur bruyant. Le logiciel d’origine appelle cela à tort « High Flux-Weakening Value ».',
    'field.fluxWeakeningKI': 'KI du défluxage',
    'fieldHelp.fluxWeakeningKI':
        'Règle les vibrations à haute vitesse. De 100 à 1200 par pas de 50.',
    'field.weakFluxCalibration': 'Coefficient de flux faible',
    'fieldHelp.weakFluxCalibration':
        'Ajuste la tension et le courant des axes D et Q quand le défluxage accélère le moteur. Le manuel règle cela en observant les valeurs des axes du moteur.',
    'field.fluxCompensation': 'Compensation du défluxage',
    'fieldHelp.fluxCompensation':
        'D’autres versions appellent cela MTPA, couple maximal par ampère : le plus de couple pour le moins de courant de phase.',
    'field.overModulation': 'Surmodulation (KD)',
    'fieldHelp.overModulation':
        'Augmente la vitesse nominale du moteur et réduit son courant à vide. Le manuel dit 0 à 14 pour les moteurs-roues et 10 à 20 pour les moteurs centraux.',
    'field.damping': 'Amortissement',
    'fieldHelp.damping':
        'Empêche le moteur de tourner tout seul. Le manuel dit 10 à 30, mais d’autres versions utilisent cela pour l’antipatinage, avec des nombres beaucoup plus élevés.',
    'field.startPhaseCurrent': 'Courant de phase au démarrage',
    'fieldHelp.startPhaseCurrent':
        'Limite du courant de phase pour la première partie de l’accélération. Ne doit pas être supérieure à la limite du courant de phase. Le logiciel d’origine appelle cela à tort « Mid Flux-Weakening Value ».',
    'field.phaseLimitCurrent': 'Courant de phase réduit',
    'fieldHelp.phaseLimitCurrent':
        'Probablement la limite du courant de phase après le temps de protection. Le logiciel d’origine appelle cela à tort « High Flux-Weakening Value ».',
    'field.phaseLimitTime': 'Temps de protection',
    'fieldHelp.phaseLimitTime':
        'Combien de temps le courant de phase maximal est autorisé, pour protéger les condensateurs. Le logiciel d’origine appelle cela à tort « Mid Flux-Weakening Value ».',
    'field.motorHighTemp': 'Moteur : début de réduction de puissance',
    'fieldHelp.motorHighTemp':
        'Le premier niveau de protection. Nécessite un port avec le bon capteur de température du moteur.',
    'field.motorOverTemp': 'Moteur : réduction de puissance plus forte',
    'fieldHelp.motorOverTemp': 'Le deuxième niveau de protection.',
    'field.motorMaxTemp': 'Moteur : arrêt',
    'fieldHelp.motorMaxTemp':
        'Le moteur ne reçoit aucune puissance à cette température.',
    'field.controllerTempLimit': 'Contrôleur : début de réduction de puissance',
    'fieldHelp.controllerTempLimit':
        'Le contrôleur s’arrête complètement à 20 °C (36 °F) au-dessus de cette valeur.',
    'field.regenerativeBrakingEBS': 'Freinage régénératif (EBS)',
    'fieldHelp.regenerativeBrakingEBS':
        'La force avec laquelle le moteur freine et charge la batterie. 0 signifie désactivé, pour les batteries qui ne peuvent pas être chargées de cette manière.',
    'field.lowBrake': 'Frein à l’état bas (Low brake)',
    'fieldHelp.lowBrake':
        'Le libellé chinois est « activation du frein à l’état bas », c’est-à-dire un contacteur de frein relié à la masse. D’autres versions appellent cela « Motor noise reduction », et disent que le moteur tourne trop vite à haute vitesse si la compensation du défluxage n’est pas augmentée de 25.',
    'field.speedometerOutputOneLin': 'Signal du compteur de vitesse',
    'fieldHelp.speedometerOutputOneLin':
        'Ce dont l’écran du véhicule a besoin. La fonction d’un port doit y correspondre. La Sondors Metacycle utilise le signal à un fil.',
    'field.speedometerAdjustment': 'Correction du compteur de vitesse',
    'fieldHelp.speedometerAdjustment':
        'Corrige la vitesse sur l’écran du véhicule. C’est la vitesse réelle divisée par la vitesse affichée, multipliée par 16384.',

    // Ports
    'ports.intro':
        'Ce que fait chaque broche du contrôleur. Celles qui sont utilisées sont en premier. Touchez le nom d’une broche ou d’un réglage pour voir à quoi il sert. Vos modifications restent dans l’app jusqu’à ce que vous les écriviez dans le contrôleur ou que vous les enregistriez dans un fichier.',
    'portPart.Fud': 'Variante',
    'portPartHelp.Fud':
        'Certaines fonctions ont des variantes. Le logiciel d’origine les appelle seulement F, U et D. Avec la sortie Hall du compteur de vitesse, F est pour un nombre et U pour la vitesse.',
    'portPart.Io': 'Direction',
    'portPartHelp.Io':
        'Indique si le contrôleur lit cette broche ou la commande. Cela doit correspondre à la fonction.',
    'portPart.La': 'Autre niveau actif',
    'portPartHelp.La':
        'Inverse la tension qui active la fonction. Le logiciel d’origine appelle cela LA.',
    'portPart.Program': 'Fonction',
    'portPartHelp.Program':
        'À quoi sert cette broche. Cela doit correspondre à ce qui y est connecté, et aux autres réglages qui vont avec la fonction.',
    'portPart.Sw': 'À impulsion',
    'portPartHelp.Sw':
        'Pour un bouton qui revient tout seul, au lieu d’un interrupteur. Le logiciel d’origine appelle cela SW.',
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
    'dangerous.intro':
        'Ces réglages peuvent faire bouger un véhicule, ou empêcher un contrôleur de fonctionner. Ils demandent une confirmation, et une autre avant d’être écrits dans le contrôleur.',
    'dangerous.canId': 'ID CAN',
    'dangerous.canIdHelp':
        'Pour modifier cela, choisissez la fonction d’un port dans l’onglet « Ports ». Le contrôleur écoute probablement un ID CAN parmi huit. Un port avec une fonction de « ID CAN A » à « ID CAN H » le sélectionne probablement. Quand cela change, il se peut qu’un programme qui utilise l’ancien ID ne puisse plus joindre le contrôleur, qui semble alors en panne.',
    'dangerous.canIdNone':
        'Aucun port n’en sélectionne un, donc la valeur par défaut (A) est probable.',
    'dangerous.canIdPort': 'sélectionné par le port {name}',
    'dangerous.remote': 'Commande à distance',
    'dangerous.remoteHelp':
        'Le logiciel commande l’accélérateur et les niveaux de vitesse à la place du conducteur. Le moteur peut tourner.',
    'dangerous.firmware': 'Téléversement du firmware',
    'dangerous.firmwareHelp':
        'Remplace le logiciel dans le contrôleur. Cela reste indisponible tant que l’on ne sait pas comment récupérer après un téléversement raté.',
    'dangerous.unavailable': 'Non disponible pour l’instant',
};
