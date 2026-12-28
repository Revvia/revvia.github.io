import type { LanguageData } from '../../i18n/languages';

// The German texts of en-us-controller.ts, in the same order
export const deController: LanguageData = {
    'controller.title': 'Controller',
    'controller.editing':
        'Tippen Sie auf den Namen einer Einstellung, um zu sehen, was sie bewirkt. Ihre Änderungen bleiben in der App, bis Sie sie in den Controller schreiben oder als Datei speichern.',
    'controller.original': 'Originalsoftware:',
    'controller.raw': 'Gespeichert als',
    'controller.unknownValue': 'Unbekannt',

    // What the connection is doing. These are in the header, so keep them short.
    'state.notConnected': 'Offline',
    'state.connecting': 'Verbindet',
    'state.reconnecting': 'Verbindet neu',
    'state.reading': 'Liest',
    'state.noAnswer': 'Keine Antwort',
    'state.live': 'Live',
    'state.paused': 'Pausiert',
    'state.writing': 'Schreibt',
    'state.comparing': 'Vergleicht',
    'header.connection': 'Verbindung:',
    'header.fault': 'Fehler. Auf dem Dashboard anzeigen.',

    // Buttons
    'action.cancel': 'Abbrechen',
    'action.close': 'Diese Meldung schließen',
    'action.closeFile': 'Datei schließen',
    'action.connect': 'Verbinden',
    'action.disconnect': 'Trennen',
    'confirm.wait':
        'Die Schaltfläche zum Fortfahren kann nach {count} Sekunden benutzt werden.',
    'confirm.wait#count.one':
        'Die Schaltfläche zum Fortfahren kann nach {count} Sekunde benutzt werden.',
    'confirm.left':
        'Die Schaltfläche zum Fortfahren kann in {count} s benutzt werden.',
    'confirm.ready':
        'Die Schaltfläche zum Fortfahren kann jetzt benutzt werden.',
    'action.keep': 'Abbrechen',
    'action.reconnect': 'Neu verbinden',
    'action.showFaults': 'Anzeigen',
    'action.showVehicle': 'Einstellungen des Controllers anzeigen',
    'action.showWrite': 'Anzeigen',
    'action.tryAgain': 'Erneut versuchen',

    // Changing settings
    'edit.onlyFits':
        'Das ist nur, was gespeichert werden kann. Keine Quelle sagt, welche Werte sicher sind.',
    'edit.range': '{min} bis {max}',
    'edit.riskAction': 'Ändern',
    'edit.riskNote':
        'Das ändert den Controller noch nicht. Sie schreiben alle Änderungen später zusammen.',
    'edit.rounded':
        'Der Controller kann {typed} nicht genau speichern. Es wird {stored}.',
    'edit.still': 'Nicht übernommen, weiterhin {value}',
    'edit.undo': 'Rückgängig',
    'edit.undoField': 'Rückgängig: {field}',
    'edit.unlimited':
        'Die Grenzen sind nicht bekannt. Seien Sie vorsichtig mit Werten, die weit vom Original entfernt sind.',
    'edit.was': 'Geändert, war {value}',

    // The list of all changes
    'changes.back': 'Zurück zu den Einstellungen',
    'changes.dangerous': 'Gefährlich.',
    'changes.discard': 'Alle verwerfen',
    'changes.discardQuestion':
        'Zurück zu den Einstellungen, die gelesen oder geöffnet wurden? Ihre Änderungen sind danach weg.',
    'changes.inController':
        'Sie haben auch Änderungen an den Einstellungen des Controllers. Sie sind nicht im Controller.',
    'changes.inControllerMaybe':
        'Sie haben auch Änderungen an den Einstellungen des Controllers. Sie sind möglicherweise im Controller.',
    'changes.inFile': 'Sie haben auch Änderungen an der geöffneten Datei.',
    'changes.many': '{count} Änderungen',
    'changes.many#count.one': '{count} Änderung',
    'changes.maybeInController': '{changes}, möglicherweise im Controller',
    'changes.none': 'Es gibt keine Änderungen.',
    'changes.notWritten':
        'Diese Änderungen sind nur in der App. Die nächste Seite schreibt sie in den Controller, nachdem Sie sie bestätigt haben. Sie können sie auch als Datei speichern.',
    'changes.notInController': '{changes}, nicht im Controller',
    'changes.one': '1 Änderung',
    'changes.review': 'Prüfen',
    'changes.show': 'Anzeigen',
    'changes.some': '{count} von {total} Änderungen',
    'changes.some#total.one': '{count} von {total} Änderung',
    'changes.title': 'Änderungen prüfen',
    'changes.to': 'ändert sich in',
    'changes.unused': 'Noch nicht übernommen.',
    'changes.write': 'In den Controller schreiben ...',

    // Writing to the controller
    'write.title': 'In den Controller schreiben',
    'write.untested':
        'Das Schreiben wurde noch nicht an einem echten Controller ausprobiert, nur an einem simulierten. Es beruht auf dem, was über die Originalsoftware bekannt ist. Verlassen Sie sich nicht darauf.',
    'write.help':
        'Diese Einstellungen ändern sich im Controller. Alle anderen bleiben, wie sie sind. Revvia liest zuerst die Einstellungen noch einmal und speichert ein Backup, schreibt dann und liest sie zum Vergleichen zurück.',
    'write.paused':
        'Die Livedaten sind angehalten, daher werden die Einstellungen jetzt nicht gelesen. Starten Sie sie, um fortzufahren.',
    'write.source':
        'Diese Einstellungen stammen von einem Controller mit: {source}',
    'write.summary':
        '{count}. Kästchen zum Ankreuzen in dieser Liste: {needed}.',
    'write.allKnown':
        'Alle Einstellungen werden gesendet. Verglichen mit dem, was von diesem Controller gelesen wurde ({time}): {changes}',
    'write.allUnknown':
        'Alle Einstellungen werden gesendet. Was sich ändert, ist nicht bekannt',
    'write.allUnknownEdited':
        'Alle Einstellungen werden gesendet. Was sich ändert, ist nicht bekannt. Ihre eigenen Änderungen: {changes}',
    'write.offline':
        'Verbinden Sie sich mit dem Controller, um in ihn zu schreiben.',
    'write.repairLink':
        'Wie andere einen Controller repariert haben, der keine Einstellungen behält',
    'write.cannot.noChanges': 'Es gibt keine Änderungen zum Schreiben.',
    'write.onlyLeftOut':
        'Sonst ist nichts anders. Kreuzen Sie das Kästchen oben an, wenn Sie das schreiben möchten.',
    'write.cannot.noController':
        'Die Einstellungen des Controllers sind im Moment nicht bekannt. Sie müssen vor dem Schreiben gelesen werden. Das geschieht von selbst, solange der Controller antwortet.',
    'write.cannot.noSettings': 'Es gibt keine Einstellungen zum Schreiben.',
    'write.cannot.otherModel':
        'Diese Einstellungen stammen von einem anderen Controller-Modell, daher können sie nicht in diesen geschrieben werden.',
    'write.cannot.unused':
        'Eine Ihrer Eingaben kann nicht verwendet werden. Stellen Sie sie zuerst fertig oder machen Sie sie rückgängig.',
    'write.cannot.which':
        'Geben Sie zuerst an, welcher Controller das ist. Die Frage steht oben.',
    'write.calibration':
        'Auch die Kalibrierung schreiben: {fields}. Sie gehört zu einem bestimmten Controller, und diese Einstellungen können von einem anderen stammen.',
    'write.calibrationBack':
        'Auch die Kalibrierung zurückschreiben: {fields}. Sie wurde früher von diesem Controller gelesen.',
    'write.can':
        'Auch die CAN-Bus-Einstellungen schreiben: wahrscheinlich {can}. Mit einer falschen erreicht möglicherweise kein CAN-Adapter mehr den Controller.',
    'write.origin.backup':
        'Diese Einstellungen wurden früher von diesem Controller gelesen. Alles, was anders ist, wird zurückgeschrieben, auch die Kalibrierung.',
    'write.origin.wanted':
        'Das ist, was dieser Controller haben sollte. Es wurde gesendet, war aber vielleicht nie im Controller.',
    'write.origin.otherBackup':
        'Diese Einstellungen wurden mit diesem Gerät von einem Controller gelesen, aber Revvia weiß nicht, ob es dieser war. Daher bleiben die Kalibrierung und die CAN-Bus-Einstellungen, wie sie sind, außer Sie wählen etwas anderes.',
    'write.origin.file':
        'Revvia weiß nicht, woher diese Einstellungen stammen. Daher bleiben die Kalibrierung und die CAN-Bus-Einstellungen, wie sie sind, außer Sie wählen etwas anderes.',
    'write.blindOrigin.backup':
        'Diese Einstellungen wurden mit diesem Gerät von einem Controller gelesen, aber Revvia weiß nicht, ob es dieser war. Alles darin wird gesendet, auch die Kalibrierung und die CAN-Bus-Einstellungen, die zu einem bestimmten Controller gehören.',
    'write.blindOrigin.file':
        'Revvia weiß nicht, woher diese Einstellungen stammen. Alles darin wird gesendet, auch die Kalibrierung und die CAN-Bus-Einstellungen, die zu einem bestimmten Controller gehören.',
    'write.edited': 'Das ist Ihre eigene Änderung. Vorher war es: {value}',
    'write.unknownStays':
        'Daten ohne bekannte Bedeutung sind ebenfalls anders. Diese werden nicht geschrieben, weil niemand weiß, was sie bewirken.',
    'write.unknownBlind':
        'Es gibt eine Ausnahme: Daten ohne bekannte Bedeutung sind ebenfalls anders, und sie werden so gesendet, wie dieser Controller sie vorher hatte, nicht so, wie sie in diesen Einstellungen stehen.',
    'can.setting': 'Kanal {id}, {speed} (Nummer {raw})',
    'can.automatic': 'Kanal {id}, automatische Geschwindigkeit (Nummer {raw})',
    'write.unusual':
        'Revvia würde diesen Wert nicht zulassen oder weiß nicht, was er bewirkt. Er kann aus einer beschädigten Datei stammen.',
    'write.riskAbove': 'Was passieren kann, ist weiter oben erklärt.',
    'write.tick': 'Ich möchte diese Änderung',
    'write.tickField': 'Ich möchte diese Änderung: {field}',
    'write.checks': 'Vor dem Schreiben',
    'write.tickedAgain':
        'Die Einstellungen wurden noch einmal gelesen und sind gleich. Bitte bestätigen Sie nur diese Punkte noch einmal.',
    'write.tabs':
        'Schließen Sie alle anderen Tabs und Fenster von Revvia. Einer mit einer älteren Version weiß nicht, dass er warten muss, während dieser schreibt.',
    'write.noLocks':
        'Dieser Browser kann andere Tabs von Revvia nicht am Senden hindern, während dieser schreibt. Daher ist es wichtig, dass sie geschlossen sind.',
    'write.missingOne': '1 Kästchen ist nicht angekreuzt.',
    'write.missingMany': '{count} Kästchen sind nicht angekreuzt.',
    'write.missingMany#count.one': '{count} Kästchen ist nicht angekreuzt.',
    'write.showMissing': 'Zum ersten gehen',
    'write.check.canSetting':
        'Das ist wahrscheinlich die CAN-Bus-Einstellung, und sie ändert sich von {from} auf {to}. Der Controller ist danach möglicherweise nicht mehr mit einem CAN-Adapter erreichbar.',
    'write.check.fault':
        'Der Controller meldet: {faults}. Mit diesem Fehler speichert er die Einstellungen möglicherweise falsch oder gar nicht, oder der Motor dreht sich möglicherweise, wenn er es nicht soll. Nach einem früheren Schreibvorgang ist „Schreiben in den Speicher“ bis zu einem Neustart normal, also schalten Sie das Fahrzeug zuerst aus und wieder ein. Ich möchte trotzdem schreiben.',
    'write.check.backup':
        'Es gibt kein neues Backup, daher kann das, was der Controller jetzt hat, endgültig verloren gehen.',
    'write.check.canId':
        'Ein Port wählt eine CAN-ID. Der Controller ist danach möglicherweise nicht mehr mit diesem Adapter erreichbar.',
    'write.check.learning':
        'Ein Port ist auf Selbstlernen eingestellt. Der Motor kann sich von selbst drehen, wenn der Controller das nächste Mal startet. Der Motor ist fest montiert, und niemand ist in der Nähe des Rads.',
    'write.check.sameInFile':
        '{values} In der Datei steht das Gleiche wie im Controller. Ich möchte das behalten.',
    'write.check.oldFunction': '{ports} Ich möchte die neuen Funktionen.',
    'write.check.otherModel':
        'Die Modellnummer ist anders: {now} im Controller, {other} in diesen Einstellungen. Ich bin sicher, dass die Einstellungen für diesen Controller sind. Manche Software ändert eine unbekannte Nummer in eine andere.',
    'write.check.otherModelStays':
        'Die Modellnummer ist anders: {now} im Controller, {other} in diesen Einstellungen. Ich bin sicher, dass die Einstellungen für diesen Controller sind. Die Modellnummer selbst wird nicht geschrieben und bleibt, wie sie ist.',
    'write.oldFunction':
        '{port} war vor dem Selbstlernen „{old}“ und wird „{new}“.',
    'write.check.otherVersion':
        'Die Einstellungen stammen von einer anderen Hardware- oder Softwareversion und können in diesem Controller etwas anderes bedeuten. Ich habe jede einzelne geprüft.',
    'write.check.otherVersionStays':
        'Die Einstellungen stammen von einer anderen Hardware- oder Softwareversion ({other}) und können in diesem Controller etwas anderes bedeuten. Ich habe jede einzelne geprüft. Die Versionsnummern selbst werden nicht geschrieben und bleiben, wie sie sind ({now}).',
    'write.check.sameController':
        'Diese Einstellungen stammen von genau diesem Controller, nicht nur von einem der gleichen Art. Auch die Kalibrierung wird ersetzt, und mit der eines anderen Controllers werden Spannung und Strom falsch gemessen.',
    'write.check.standing':
        'Das Fahrzeug ist geparkt und kann nicht umfallen oder wegrollen. Das Antriebsrad ist vom Boden abgehoben oder kann sich frei drehen. Niemand berührt den Gasgriff. Ein Schreibvorgang wirkt sofort und unterbricht den Antrieb, auch während sich der Motor dreht.',
    'write.check.unknown':
        'Was der Controller jetzt hat, ist nicht bekannt, daher kann Revvia nicht zeigen, was sich ändert. Ich habe alle Einstellungen in der Liste oben geprüft. Daten ohne bekannte Bedeutung stehen nicht in der Liste und werden ebenfalls gesendet.',
    'write.check.unknownBackup':
        'Was der Controller jetzt hat, ist nicht bekannt, daher kann Revvia nicht zeigen, was sich ändert. Diese Einstellungen wurden früher auf diesem Gerät aufbewahrt, mit den Änderungen in der Liste oben, und ich möchte sie alle. Daten ohne bekannte Bedeutung werden ebenfalls gesendet.',
    'write.check.unknownData':
        'Daten ohne bekannte Bedeutung sind ebenfalls anders. Dieser Controller hatte sie früher so, und ich möchte sie zurück.',
    'write.backupHelp':
        'Die Einstellungen, die jetzt im Controller sind, werden vor dem Schreiben auf diesem Gerät gespeichert. Speichern Sie sie auch als Datei, falls dieses Gerät kaputtgeht.',
    'write.saveNow': 'Jetzige Einstellungen speichern',
    'write.start': 'In den Controller schreiben',
    'write.blind': 'Schreiben, ohne vorher zu lesen',
    'write.blindTitle': 'Schreiben, ohne vorher zu lesen',
    'write.formTitle': 'Was geschrieben wird',
    'write.showForm': 'Andere Änderungen zum Schreiben anzeigen',
    'write.blindHelp':
        'Nur für einen Controller, der überhaupt nicht antwortet. Alle Einstellungen werden gesendet, nicht nur die Änderungen, und es gibt kein Backup. Wenn er doch antwortet, wird nichts geschrieben.',
    'write.blindOpen':
        'Wählen Sie, was gesendet wird: eine Einstellungsdatei oder ein Backup vom Ende dieser Seite.',
    'write.blindList':
        'Wenn Sie nichts anderes wählen, werden die Einstellungen in der Liste unten gesendet.',
    'write.notBlind': 'Das nicht tun',
    'write.silentTitle': 'Der Controller antwortet nicht',
    'write.silent':
        'Schalten Sie das Fahrzeug ein und prüfen Sie die Stecker. Wenn der Controller nie antwortet, zum Beispiel nachdem eine falsche CAN-ID geschrieben wurde, können Sie Einstellungen an ihn senden, ohne ihn vorher zu lesen.',
    'write.silentRestart':
        'Das ist normal, solange das Fahrzeug aus ist. Schalten Sie es nach 10 Sekunden ein, dann macht Revvia von selbst weiter. Nur wenn der Controller nie antwortet, können Sie Einstellungen an ihn senden, ohne ihn vorher zu lesen.',
    'write.unreadable.title':
        'Etwas, das hier gespeichert ist, kann nicht gelesen werden',
    'write.unreadable.some':
        'Dieses Gerät hat etwas über einen Schreibvorgang oder ein Backup gespeichert, das diese Version von Revvia nicht lesen kann. Es kann beschädigt sein, und es kann um ein Problem gehen, das nicht gelöst ist. Revvia behält es, wie es ist.',
    'write.unreadable.all':
        'Was dieses Gerät über Schreibvorgänge und Backups gespeichert hat, kann nicht gelesen werden. Es kann beschädigt sein oder von einer neueren Version von Revvia stammen, und es kann um ein Problem gehen, das nicht gelöst ist. Revvia ändert es nicht, daher kann jetzt nichts geschrieben werden. Wenn es eine neuere Version gibt, laden Sie diese Seite neu.',
    'write.unreadable.action': 'Beiseitelegen',
    'write.unreadable.question':
        'Revvia startet dann ohne diese Daten und warnt nicht vor dem, was darin steht. Sie werden nicht gelöscht: Sie bleiben unter einem anderen Namen im Speicher dieser Seite.',
    'write.everything': 'Alle Einstellungen werden ersetzt',
    'write.question':
        'Lassen Sie das Fahrzeug und den Adapter eingeschaltet, bis das fertig ist. Es dauert ein paar Sekunden, oder bis zu einer Minute bei einer schlechten Verbindung. Was ein unterbrochener Schreibvorgang im Controller hinterlässt, ist nicht bekannt.',
    'write.factory.title':
        'Schreiben, obwohl es möglicherweise nicht gespeichert wird?',
    'write.factory.question':
        'Die Nummer 15 als Marke kann ein Werksmodus sein. So ist es in der Firmware von zwei Versionen, 30 und 94. Eine Unterspannung von genau 2,1 V bewirkt in Version 94 dasselbe. Version 30 speichert sie als echten Grenzwert, sodass der Akku kaum vor zu tiefer Entladung geschützt ist. Andere Controller können anders sein.\n\nIm Werksmodus speichert ein Schreibvorgang keine der Einstellungen. Er ändert nur das Modell und verborgene Obergrenzen, zum Beispiel für die Überspannung und den Strom, und niemand kann diese lesen. Die neuen Werte sehen bis zu einem Neustart richtig aus. Danach sind die alten wieder da. Der Controller kann die Nummer 15 behalten, und dann scheint er schreibgeschützt zu sein.\n\nUm das zu vermeiden, brechen Sie ab und ändern Sie diesen Wert.',
    'write.factory.action': 'Trotzdem schreiben',
    'write.factory.sent':
        'Die Nummer 15 als Marke kann ein Werksmodus sein, der keine der Einstellungen speichert. In manchen Versionen bewirkt eine Unterspannung von genau 2,1 V dasselbe, und in anderen ist sie der echte Grenzwert, der den Akku kaum schützt. Bis zu einem Neustart kann niemand sehen, was davon zutrifft.',
    'write.questionTitle': 'Jetzt in den Controller schreiben?',
    'write.learningNote':
        '⚠ Selbstlernen ist eingeschaltet. Der Motor kann sich beim nächsten Start von selbst drehen. Montieren Sie ihn fest und halten Sie alle vom Rad fern.',
    'write.phase.reading': 'Controller wird gelesen und geprüft',
    'write.phase.comparing': 'Lesen und Vergleichen',
    'write.phase.sending': 'Schreiben',
    'write.phase.verifying': 'Zurücklesen und Vergleichen',
    'write.attempt':
        'Versuch {count} von {total}. Das kann bis zu einer halben Minute dauern.',
    'write.keepOpen':
        'Schalten Sie das Fahrzeug nicht aus, stecken Sie nichts ab und schließen Sie diese Seite nicht.',
    'write.phaseCompare': 'Im Controller wird nichts geändert.',
    'write.pages': 'Gesendete Teile: {count} von {total}.',
    'write.interrupted':
        'Dieser Schreibvorgang wurde nach {count} von {total} Teilen unterbrochen. Was sich ändern sollte, ist da, aber nur ein Neustart zeigt, ob es bleibt.',
    'write.interrupted#total.one':
        'Dieser Schreibvorgang wurde nach {count} von {total} Teil unterbrochen. Was sich ändern sollte, ist da, aber nur ein Neustart zeigt, ob es bleibt.',
    'write.failed.interrupted': 'Der Schreibvorgang wurde unterbrochen',
    'write.failed.refused': 'Diesmal wurde nichts gesendet',
    'write.failed.compare': 'Das Vergleichen hat nicht funktioniert',
    'write.notCompared':
        'Das sagt also nichts Neues darüber, was der Controller hat. Prüfen Sie die Verbindung und vergleichen Sie noch einmal.',
    'write.earlier': 'Zuletzt verglichen: {time}',
    'write.earlier.details':
        'Letzter Vergleich: {time}. Er sagt nicht, was der Controller jetzt hat.',
    'write.earlier.different':
        'Letzter Vergleich: {time}. Die Einstellungen, die Revvia von einem Controller gelesen hat, sind nicht dieselben, daher stimmt das möglicherweise nicht mehr.',
    'write.otherOpenTitle': 'Ein anderes Problem ist nicht gelöst',
    'write.otherOpen':
        'Ein Controller hat noch ein Problem von einem anderen Schreibvorgang. Benutzen Sie das betreffende Fahrzeug nicht.',
    'write.showOther': 'Dieses anzeigen',
    'write.which':
        'Revvia hat in einen Controller geschrieben ({time}): {what}. Ist der jetzt verbundene derselbe? Und wurde er nach diesem Zeitpunkt aus- und wieder eingeschaltet: {since}?',
    'write.whichSilent':
        'Revvia hat in einen Controller geschrieben ({time}): {what}. Ist der jetzt verbundene derselbe?',
    'write.whichDifferent':
        'Die Einstellungen sind nicht die, die Revvia zu diesem Zeitpunkt kannte: {since}.',
    'write.whichTitle': 'Welcher Controller ist das?',
    'write.whichHelp':
        'Zwei der gleichen Art sehen für Revvia gleich aus. Wenn Sie sagen, dass es derselbe ist, und das falsch ist, bietet Revvia für ihn Einstellungen an, die zu dem anderen gehören. Wenn Sie nicht sicher sind, lassen Sie das Fahrzeug, wie es ist, und finden Sie es zuerst heraus.',
    'write.whichOff':
        'Wenn Sie nicht wissen, ob er aus war, sagen Sie, dass er es nicht war. Sie können ihn später aus- und wieder einschalten.',
    'write.isSame': 'Derselbe',
    'write.isSameOff': 'Derselbe, er war aus',
    'write.isSameOn': 'Derselbe, er war nicht aus',
    'write.isAnother': 'Ein anderer',
    'write.notConnected':
        'Hier geht es nicht um den Controller, der jetzt verbunden ist.',
    'write.notStored':
        'Das konnte nicht auf diesem Gerät gespeichert werden. Revvia weiß es nur, bis diese Seite geschlossen oder neu geladen wird. Schaffen Sie freien Speicherplatz oder verlassen Sie das private Fenster.',
    'write.written': 'Geschrieben ({time}): {what}.',
    'write.sent': 'Gesendet ({time}): {what}.',
    'write.started': 'Begonnen ({time}): {what}.',
    'write.valueNow': '{field}: {value}',
    'write.canSettings': 'wahrscheinlich die CAN-Bus-Einstellungen',
    'write.withoutField':
        'CAN-Bus-Einstellungen oder Daten ohne bekannte Bedeutung',
    'write.unknownData': 'Daten ohne bekannte Bedeutung',
    'write.verdict.stored':
        'Der Controller hat vorerst die neuen Einstellungen',
    'write.verdict.kept': 'Der Controller hat die neuen Einstellungen behalten',
    'write.verdict.storedBack':
        'Der Controller hat vorerst wieder die Einstellungen von vorher',
    'write.verdict.keptBack':
        'Der Controller hat die Einstellungen von vorher behalten',
    'write.verdict.storedAccepted':
        'Der Controller hat das, was Sie behalten wollten',
    'write.verdict.keptAccepted':
        'Der Controller hat das behalten, was Sie behalten wollten',
    'write.verdict.left':
        'Nicht alles aus diesen Einstellungen wurde geschrieben',
    'write.verdict.otherData':
        'Die Einstellungen sind richtig, aber andere Daten sind anders',
    'write.verdict.learned': 'Das Selbstlernen hat die Einstellungen geändert',
    'write.verdict.memory':
        'Nur ein Neustart zeigt, ob die Einstellungen gespeichert wurden',
    'write.verdict.failed':
        'Der Controller hat die Einstellungen möglicherweise nicht gespeichert',
    'write.verdict.old': 'Der Controller hat noch die alten Einstellungen',
    'write.verdict.lost': 'Der Controller hat wieder die alten Einstellungen',
    'write.verdict.partly': 'Nicht alles ist, wie es sein sollte',
    'write.verdict.unchecked':
        'Die Einstellungen wurden zurückgelesen, aber eine Prüfung fehlt',
    'write.verdict.unknown':
        'Es ist nicht bekannt, was der Controller jetzt hat',
    'write.stored.details':
        'Sie wurden zweimal zurückgelesen, und alles ist, wie es sein sollte.',
    'write.stored.unproven':
        'Bis zu einem Neustart kann der Controller das anzeigen, was gesendet wurde, auch wenn er es nicht gespeichert hat. Nur ein Neustart zeigt, ob die Einstellungen bleiben.',
    'write.stored.others':
        'Die Einstellungen wurden zweimal zurückgelesen, und alles andere ist, wie es sein sollte.',
    'write.otherData.details':
        'Sie wurden zweimal zurückgelesen, und jede Einstellung mit bekannter Bedeutung ist, wie sie sein sollte. Etwas anderes weicht ab:',
    'write.otherData.meaning':
        'Revvia weiß nicht, was das bewirkt. Andere haben solche Unterschiede nach einem Schreibvorgang gesehen, der funktioniert hat, es kann also normal sein. Aber das kann niemand versprechen.',
    'write.accepted.details':
        'Sie haben gewählt, das zu behalten, was der Controller hat: {fields}. Das ist nicht, was gesendet wurde.',
    'write.left.details':
        'Dieser Teil der geöffneten Einstellungen wurde nicht geschrieben. Der Controller hat noch: {fields}.',
    'write.memory.details':
        'Sie wurden zurückgelesen und sind, wie sie sein sollten. Der Controller meldet außerdem Fehler 9, „Schreiben in den Speicher“. In der Firmware von zwei Versionen setzt jeder Schreibvorgang diesen bis zu einem Neustart. Er sagt also nichts darüber, ob die Einstellungen gespeichert wurden, und nur der Neustart zeigt das.',
    'write.waits':
        'Nicht alles ist so, wie es gesendet wurde. Bis zu einem Neustart sagt das nichts darüber, was gespeichert wurde.',
    'write.fault9':
        'Der Controller meldet außerdem Fehler 9, „Schreiben in den Speicher“. Das ist nach einem Schreibvorgang bis zu einem Neustart normal und sagt nichts darüber, ob die Einstellungen gespeichert wurden.',
    'write.failed.details':
        'Der Controller meldet nach einem Neustart immer noch Fehler 9, „Schreiben in den Speicher“. Das ist nicht zu erwarten, und der Grund ist nicht bekannt. Vielleicht stimmt etwas mit den gespeicherten Einstellungen nicht.',
    'write.kept.details':
        'Sie wurden verglichen ({time}), nachdem der Controller aus und wieder an war, und sind, wie sie sein sollten.',
    'write.learned.details': 'Das Selbstlernen hat diese ermittelt: {values}.',
    'write.old.details':
        'Sie wurden zweimal zurückgelesen. Es sind die letzten, die richtig waren, von vor diesem Schreibvorgang oder vor einem früheren, der schiefging.',
    'write.old.kept':
        'Sie wurden gelesen, nachdem der Controller aus und wieder an war. Es sind die letzten, die richtig waren, von vorher.',
    'write.old.waits':
        'Was sich ändern sollte, ist jetzt nicht da. Nur ein Neustart zeigt, was gespeichert wurde.',
    'write.old.refused':
        'Was sich ändern sollte, ist nicht da, obwohl alles gesendet wurde. Manche Controller lassen nicht zu, dass ihre Einstellungen geändert werden.',
    'write.old.interrupted':
        'Der Schreibvorgang wurde unterbrochen, und nichts davon ist da.',
    'write.old.lost':
        'Die neuen Einstellungen waren nach dem Schreibvorgang im Controller, aber er hat sie nicht behalten.',
    'write.count': 'Wie gesendet: {count} von {total}.',
    'write.stillOld': '{field}: noch {now}. Es sollte {wanted} sein.',
    'write.isOther': '{field}: jetzt {now}. Es sollte {wanted} sein.',
    'write.alsoOther': 'Ebenfalls anders: {fields}.',
    'write.canOther':
        'Wahrscheinlich die CAN-Bus-Einstellungen: jetzt {now}. Es sollte {wanted} sein.',
    'write.noMemoryState':
        'Der Controller hat nicht gemeldet, ob er einen Fehler hat.',
    'write.notConfirmed':
        'Der Controller hat nicht bestätigt, dass er sie empfangen hat. Das kann bei dieser Version normal sein, aber prüfen Sie sie nach einem Neustart noch einmal.',
    'write.otherBytes':
        'Daten ohne bekannte Bedeutung haben sich geändert, an: {bytes}.',
    'write.unknown.details':
        'Einstellungen wurden gesendet, konnten aber nicht zurückgelesen werden. Der Controller kann alle, einige oder keine davon haben.',
    'write.unknown.blind':
        'Alles wurde gesendet, aber der Controller hat nicht geantwortet. Das ist normal, bis er neu gestartet wurde.',
    'write.others':
        'Wenn das nicht funktioniert oder nicht das ist, was Sie möchten, stattdessen eines davon:',
    'write.step.doNotDrive':
        'Benutzen Sie das Fahrzeug nicht, und lassen Sie das Antriebsrad vom Boden abgehoben.',
    'write.step.doNotDriveThat':
        'Benutzen Sie das betreffende Fahrzeug nicht, und lassen Sie sein Antriebsrad vom Boden abgehoben.',
    'write.step.keepOn':
        'Wenn Sie können, lassen Sie das Fahrzeug vorerst eingeschaltet.',
    'write.step.connect':
        'Prüfen Sie die Stecker und verbinden Sie sich noch einmal.',
    'write.step.compare':
        'Lesen Sie den Controller und vergleichen Sie. Das ändert nichts.',
    'write.step.compareAfter':
        'Wenn der Controller antwortet, sagen Sie, dass es derselbe Controller ist und dass er aus war. Dann wird er verglichen. Wenn Revvia nicht fragt, benutzen Sie „War aus und an, vergleichen“.',
    'write.step.restart':
        'Schalten Sie das Fahrzeug aus, warten Sie 10 Sekunden und schalten Sie es ein.',
    'write.step.restartToUse':
        'Schalten Sie das Fahrzeug aus, warten Sie 10 Sekunden und schalten Sie es ein. Manche Einstellungen werden möglicherweise erst danach verwendet.',
    'write.step.learning':
        '⚠ Vor dem nächsten Start: Selbstlernen ist eingeschaltet, daher kann sich der Motor von selbst drehen. Montieren Sie ihn fest, heben Sie das Antriebsrad an und halten Sie alle fern.',
    'write.step.learningRestart':
        'Schalten Sie das Fahrzeug aus, warten Sie 10 Sekunden und schalten Sie es ein. Lassen Sie den Motor fertig werden.',
    'write.step.learningPort':
        'Wenn der Motor fertig ist, stellen Sie diesen Port auf seine alte Funktion zurück und schreiben Sie das: {ports}. Schreiben Sie nicht das ganze Backup, denn das würde rückgängig machen, was gelernt wurde.',
    'write.step.checkAgain':
        'Wenn Revvia fragt, sagen Sie, dass es derselbe Controller ist und dass er aus war. Er wird dann noch einmal verglichen, und nur das zeigt, dass die Einstellungen behalten wurden. Wenn Revvia nicht fragt, benutzen Sie „War aus und an, vergleichen“.',
    'write.step.checkMemory':
        'Wenn Revvia fragt, sagen Sie, dass es derselbe Controller ist und dass er aus war. Er wird dann noch einmal verglichen. Wenn Revvia nicht fragt, benutzen Sie „War aus und an, vergleichen“.',
    'write.step.checkOld':
        'Wenn Revvia fragt, sagen Sie, dass es derselbe Controller ist und dass er aus war. Er wird dann noch einmal verglichen, und nur das zeigt, dass die alten Einstellungen bleiben. Wenn Revvia nicht fragt, benutzen Sie „War aus und an, vergleichen“.',
    'write.step.test':
        'Testen Sie die Bremsen und den Gasgriff mit vom Boden abgehobenem Antriebsrad.',
    'write.step.testAndUse':
        'Testen Sie die Bremsen und den Gasgriff mit vom Boden abgehobenem Antriebsrad, bevor Sie fahren. Dann ist das erledigt.',
    'write.step.canId':
        'Wenn der Controller nach dem Start nicht antwortet, sind seine CAN-ID oder CAN-Bus-Einstellungen jetzt möglicherweise anders. Verbinden Sie sich stattdessen über den seriellen Anschluss, oder schreiben Sie die alten Einstellungen, ohne vorher zu lesen.',
    'write.step.power':
        'Wenn der Controller nicht antwortet, schalten Sie das Fahrzeug aus, warten Sie 10 Sekunden, schalten Sie es ein und verbinden Sie sich noch einmal.',
    'write.step.oldAgain':
        'Der Controller hat die Einstellungen von vorher und nichts von dem, was seitdem gesendet wurde. Sie können versuchen, noch einmal zu schreiben.',
    'write.step.tryAgain':
        'Um die neuen Einstellungen noch einmal zu versuchen, benutzen Sie „Soll-Einstellungen öffnen“ und schreiben Sie diese.',
    'write.step.memoryStays':
        'Bis dahin weiß niemand, ob die Einstellungen bleiben. Wenn der Fehler nach dem Neustart noch da ist, stimmt vielleicht etwas mit den gespeicherten Einstellungen nicht.',
    'write.step.repair':
        'Der Controller muss möglicherweise repariert werden. Sie können ihn neu starten und noch einmal vergleichen.',
    'write.step.accept':
        'Behalten Sie, was der Controller hat, wenn er diese Werte nie annimmt oder wenn Sie sie mit anderer Software geändert haben. Tun Sie das nur, wenn Sie wissen, dass sie sicher sind.',
    'write.step.keep':
        'Was noch anders ist, kann von Revvia nicht geschrieben werden. Wenn Sie wissen, dass es für dieses Fahrzeug sicher ist, behalten Sie, was der Controller hat.',
    'write.step.keepOther':
        'Wenn der Unterschied bleibt und alles funktioniert, benutzen Sie „Werte im Controller behalten“. Dann warnt Revvia nicht mehr davor.',
    'write.step.report':
        'Speichern Sie den Problembericht und bitten Sie damit um Hilfe.',
    'write.step.wrongOne':
        'Wenn das doch ein anderer Controller ist, schreiben Sie nicht in ihn. Verbinden Sie sich noch einmal und wählen Sie „Ein anderer“, wenn Revvia fragt.',
    'write.step.model':
        'Revvia schreibt nach dem Lesen nie die Modellnummer. Die Originalsoftware ändert eine, die sie nicht kennt, in 5, und dann bleibt sie so.',
    'write.step.maybeLearned':
        'Das Selbstlernen hat möglicherweise die abweichenden Werte ermittelt, oder der Controller hat nicht behalten, was gesendet wurde. Revvia kann nicht wissen, was davon zutrifft. Wenn der Motor seit dem Schreibvorgang sein Selbstlernen durchgeführt hat, benutzen Sie „Werte im Controller behalten“. Wenn nicht, benutzen Sie „Soll-Einstellungen öffnen“ und schreiben Sie diese.',
    'write.step.writeAgain':
        'Benutzen Sie „Soll-Einstellungen öffnen“ und schreiben Sie diese.',
    'write.step.stop':
        'Schreiben Sie nicht noch einmal dasselbe, denn es hat nicht funktioniert. Speichern Sie den Problembericht und bitten Sie damit um Hilfe.',
    'write.step.factory':
        'Schreiben Sie nicht noch einmal dasselbe. Die Nummer 15 als Marke kann ein Werksmodus sein, wie in der Firmware von zwei Versionen. Eine Unterspannung von genau 2,1 V bewirkt in einer davon dasselbe. Ein Schreibvorgang speichert dann keine der Einstellungen und ändert nur verborgene Obergrenzen. Ein Controller kann die Nummer 15 behalten, und dann scheint er schreibgeschützt zu sein. Der Link unten zeigt, wie andere das repariert haben.',
    'write.step.limited':
        'Schreiben Sie nicht noch einmal dasselbe. Der Controller hat dafür möglicherweise eine verborgene Obergrenze und hat den Wert möglicherweise auf diese gesenkt. Revvia kann eine solche Grenze nicht lesen oder ändern. Speichern Sie den Problembericht, oder machen Sie mit dem niedrigeren Wert weiter.',
    'write.step.restore':
        'Zurückgehen: Benutzen Sie „Vorherige Einstellungen öffnen“ und schreiben Sie diese.',
    'write.step.noBackup':
        'Es gibt kein Backup von diesem Schreibvorgang. Um zurückzugehen, öffnen Sie eine Einstellungsdatei und schreiben Sie sie.',
    'write.step.connectThat':
        'Verbinden Sie den Controller, in den geschrieben wurde. Sagen Sie dann, dass es derselbe ist, und er wird verglichen.',
    'write.step.blind':
        'Wenn der Controller nie antwortet, öffnen Sie mit den Schaltflächen unten eine der Einstellungen und schreiben Sie sie, ohne vorher zu lesen. Das wird hier angeboten, solange der Controller verbunden ist und nicht antwortet.',
    'write.step.blindHelp':
        'Benutzen Sie den seriellen Anschluss des Controllers, oder bitten Sie um Hilfe. Der Problembericht hilft dabei, und unten gibt es eine Schaltfläche dafür.',
    'write.button.compare': 'Lesen und vergleichen',
    'write.button.connect': 'Verbinden',
    'write.button.isSame': 'Es ist doch derselbe',
    'write.button.report': 'Problembericht speichern',
    'write.button.restarted': 'War aus und an, vergleichen',
    'write.button.accept': 'Werte im Controller behalten',
    'write.showSteps': 'Nächste Schritte anzeigen',
    'write.button.base': 'Vorherige Einstellungen öffnen',
    'write.button.wanted': 'Soll-Einstellungen öffnen',
    'write.button.close': 'Diese Meldung schließen',
    'write.closeTitle': 'Diese Warnung schließen?',
    'write.closeQuestion':
        'Das Problem ist nicht gelöst. Revvia wird Sie nicht noch einmal erinnern. Es fragt nur vor dem nächsten Schreibvorgang, welcher Controller es ist.',
    'write.closeAction': 'Warnung schließen',
    'write.acceptTitle': 'Werte im Controller behalten?',
    'write.acceptQuestion':
        'Revvia nimmt diese Werte dann als richtig an und warnt nicht mehr davor. Tun Sie das nur, wenn Sie wissen, dass sie für dieses Fahrzeug sicher sind.',
    'write.backups': 'Backups auf diesem Gerät',
    'write.backupsHelp':
        'Was ein Controller vor jedem Schreibvorgang hatte. Öffnen Sie eines, um es zurückzuschreiben. Die ältesten werden nach 20 Schreibvorgängen gelöscht, und alle, wenn die Daten dieser Seite gelöscht werden.',
    'write.backupLabel': '{time}, vor der Änderung: {what}',
    'write.sentName': 'Gewünscht ({time})',
    'write.beforeName': 'Vor dem Schreiben ({time})',
    'write.open': 'Öffnen',
    'write.openLabel': 'Öffnen: {name}',
    'write.showAll': 'Alle anzeigen',
    'write.showRows': 'Alle Einstellungen anzeigen',
    'write.save': 'Als Datei speichern',
    'write.saveLabel': 'Als Datei speichern: {name}',

    // What a dangerous change can do. See controller/risks.ts for the sources.
    'risk.batteryCurrent':
        'Zu viel Akkustrom kann den Controller durchbrennen lassen. Er kann auch dazu führen, dass die Schutzschaltung des Akkus während der Fahrt den Strom abschaltet.',
    'risk.brakeSwitch':
        'Ein Handbuch sagt, dass dies die Art des Bremsschalters ist. Wenn sie nicht passt, bemerkt der Controller die Bremse möglicherweise nicht, und der Motor zieht möglicherweise weiter. Testen Sie die Bremse mit vom Boden abgehobenem Antriebsrad. In anderen Versionen ist das die Geräuschminderung des Motors. Siehe die Hilfe zu dieser Einstellung.',
    'risk.calibration':
        'Die Handbücher sagen, dass es nicht nötig ist, das zu ändern. Die Grenzwerte für Spannung und Strom verwenden wahrscheinlich die korrigierten Werte, daher schützen sie mit einer falschen Zahl den Akku und den Controller möglicherweise nicht.',
    'risk.canId':
        'Das ändert wahrscheinlich die CAN-ID, auf die der Controller hört. Dann erreichen Revvia, andere Programme und das Display den Controller möglicherweise nicht mehr, und er sieht aus, als wäre er defekt.',
    'risk.directionPort':
        'Dem Namen nach ändert diese Funktion die Drehrichtung des Motors, vielleicht um einen Winkel. Wenn das nicht zum Motor passt, kann er rütteln, sich in die falsche Richtung drehen oder durchgehen, vielleicht auch während der Fahrt. Testen Sie es mit vom Boden abgehobenem Antriebsrad.',
    'risk.fluxWeakening':
        'Zu viel Feldschwächung kann die Magnete des Motors dauerhaft schwächen und den Controller durchbrennen lassen.',
    'risk.interlockPort':
        'Dem Namen nach verhindert diese Funktion zu bestimmten Zeiten, dass der Motor läuft, zum Beispiel im Parkmodus oder bei leerem Sitz. Ohne sie oder mit einem falschen Signal kann der Motor laufen, wenn Sie es nicht erwarten.',
    'risk.motorMatch':
        'Wenn das nicht zum Motor passt, kann er rütteln, sich in die falsche Richtung drehen oder durchgehen. Testen Sie es mit vom Boden abgehobenem Antriebsrad.',
    'risk.outputPort':
        'Der Controller steuert diesen Pin dann an, statt ihn zu lesen. Wenn ein Schalter oder ein Sensor daran angeschlossen ist, kann der Controller beschädigt werden.',
    'risk.overvoltage':
        'Oberhalb der Spannung, für die der Akku und der Controller gebaut sind, können beide beschädigt werden.',
    'risk.phaseCurrent':
        'Die Handbücher sagen, dass man den Phasenstrom nur senken soll. Zu viel oder zu lange überhitzt den Controller und lässt ihn durchbrennen.',
    'risk.powerPort':
        'Dieser Port hat mit dem Hauptrelais oder seiner Vorladung zu tun. Mit einer falschen Einstellung kann es sein, dass sich das Fahrzeug nicht einschalten lässt, während der Fahrt die Stromversorgung verliert oder das Relais beschädigt.',
    'risk.regeneration':
        'Das lädt den Akku. Wenn es mehr ist, als der Akku aufnehmen kann, kann die Schutzschaltung des Akkus ihn abschalten, und der Controller kann durchbrennen.',
    'risk.reverseSpeed':
        'Ein Handbuch sagt, dass man wegen der Unfallgefahr rückwärts nicht mehr als 30 % verwenden soll.',
    'risk.safetyPort':
        'Dieser Port hat mit einer Bremse, dem Seitenständer oder dem Not-Aus zu tun. Mit einer falschen Einstellung läuft der Motor möglicherweise weiter, wenn er anhalten muss, oder die Bremse greift möglicherweise während der Fahrt.',
    'risk.secureBoot':
        'Ohne dies ist das Fahrzeug möglicherweise fahrbereit, sobald es eingeschaltet ist, ohne dass zuerst der Sicherheitsschalter benutzt wird. Der Motor kann sich dann drehen, wenn Sie es nicht erwarten.',
    'risk.selfLearning':
        'Der Motor kann sich von selbst drehen, wenn der Controller das nächste Mal startet, um seinen Winkel und seine Polpaare zu lernen. Das Handbuch sagt, dass man den Motor zuerst befestigen soll, damit er nicht rüttelt. Er muss fest montiert sein, halten Sie ihn also nie mit der Hand. Lassen Sie das Antriebsrad vom Boden abgehoben und halten Sie Hände und Kleidung davon fern. Geben Sie dem Port danach seine alte Funktion zurück.',
    'risk.startPhaseCurrent':
        'Ein Handbuch sagt, dass der Anfahr-Phasenstrom nicht höher sein darf als der Phasenstrom-Grenzwert. Der Controller kann überhitzen und durchbrennen.',
    'risk.temperature':
        'Der Motor oder der Controller wird heißer, bevor er geschützt wird, und kann beschädigt werden.',
    'risk.temperaturePort':
        'An diesem Port ist der Motortemperatursensor. Ohne die richtige Funktion bemerkt der Controller möglicherweise nicht, dass der Motor zu heiß ist. Die Handbücher sagen, dass dieser Port nicht geändert werden kann.',
    'risk.throttleEnd':
        'Ab dieser Spannung gibt der Controller volle Leistung. Wenn sie niedriger ist, kann schon ein leichtes Drehen am Gasgriff volle Leistung geben.',
    'risk.throttlePort':
        'Dem Namen nach übernimmt diese Funktion das Gas aus Nachrichten auf dem CAN-Bus. Der Motor kann sich drehen, ohne dass der Gasgriff benutzt wird, oder ihm nicht folgen.',
    'risk.throttleProtect':
        'Der Controller bemerkt eine gebrochene Leitung des Gasgriffs möglicherweise nicht mehr. Der Motor könnte laufen, ohne dass der Gasgriff benutzt wird.',
    'risk.throttleStart':
        'Wenn das unter der Spannung des geschlossenen Gasgriffs liegt, kann der Motor von selbst anlaufen, sobald das Fahrzeug eingeschaltet ist.',
    'risk.undervoltage':
        'Der Akku kann zu tief entladen werden. Wenn seine Schutzschaltung ihn unter Last abschaltet, kann der Controller durchbrennen.',

    // Electrical safety. The second is next to every advice about faults
    // that is about wires, plugs or the relay. The first is above those faults.
    'safety.highVoltage':
        'Gefahr, Hochspannung: 48 bis 96 V, und mehr bei vollem Akku. Ein Stromschlag oder ein Kurzschluss kann tödlich sein, auch wenn das Fahrzeug aus ist. Schalten Sie es aus und schauen Sie nur. Berühren, trennen oder öffnen Sie nichts. Überlassen Sie den Rest einer Werkstatt für Elektrofahrzeuge.',
    'safety.wiring':
        'Hochspannung, auch wenn das Fahrzeug aus ist. Nur schauen, nicht berühren.',

    // Messages above the tabs
    'notice.cancelled':
        'Es wurde kein Adapter gewählt. Wenn er nicht in der Liste war, prüfen Sie, ob er eingesteckt ist und Strom hat.',
    'notice.closing':
        'Die letzte Verbindung wird geschlossen. Danach beginnt das Verbinden.',
    'notice.connecting':
        'Verbindung wird hergestellt. Wenn der Browser eine Liste zeigt, wählen Sie darin Ihren Adapter.',
    'notice.file':
        'Angezeigt wird die Datei {name}. Das ist nicht, was im Controller ist.',
    'notice.fileUnknown':
        'Angezeigt wird die Datei {name}. Es ist nicht bekannt, ob der Controller das Gleiche hat.',
    'notice.fileSame':
        'Angezeigt wird die Datei {name}. Der Controller hat dieselben Einstellungen.',
    'notice.last':
        'Diese Einstellungen wurden um {time} gelesen. Sie sind nicht live und können jetzt anders sein.',
    'notice.noAnswer':
        'Der Controller antwortet nicht. Schalten Sie das Fahrzeug ein und prüfen Sie, ob der Adapter eingesteckt ist. Es wird weiter versucht.',
    'notice.noAnswerBluetooth':
        'Der übliche Bluetooth-Adapter braucht den seriellen Anschluss des Controllers. Vom CAN-Bus bekommt er keine Antwort, zum Beispiel an der USB-Buchse einer Sondors Metacycle.',
    'notice.write.running':
        'Einstellungen werden in den Controller geschrieben. Lassen Sie das Fahrzeug eingeschaltet.',
    'notice.write.problem':
        'Das Schreiben in einen Controller ist nicht gut ausgegangen. Benutzen Sie das betreffende Fahrzeug nicht, bis das gelöst ist.',
    'notice.write.compare':
        'Die neuen Einstellungen wurden noch nicht nach einem Neustart verglichen. Schalten Sie das Fahrzeug aus und wieder ein, verbinden Sie sich und vergleichen Sie.',
    'notice.write.compareOld':
        'Der Controller hat die Einstellungen von vor dem letzten Schreibvorgang. Schalten Sie das Fahrzeug aus und wieder ein, verbinden Sie sich und vergleichen Sie.',
    'notice.write.memory':
        'Nur ein Neustart zeigt, was der letzte Schreibvorgang gespeichert hat. Benutzen Sie das Fahrzeug nicht, bevor Sie es aus- und wieder eingeschaltet und verglichen haben.',
    'notice.write.otherData':
        'Nach dem letzten Schreibvorgang sind einige Daten ohne bekannte Bedeutung im Controller anders. Das kann normal sein. Sehen Sie nach, was zu tun ist.',
    'notice.write.unreadable':
        'Dieses Gerät hat etwas über einen Schreibvorgang gespeichert, das nicht gelesen werden kann. Es kann um ein Problem gehen, das nicht gelöst ist.',
    'notice.silent':
        'Wenn der Controller nie antwortet, können Sie auch Einstellungen in ihn schreiben, ohne sie vorher zu lesen.',
    'notice.write.learning':
        'Ein Port ist noch auf Selbstlernen eingestellt. Der Motor kann sich beim nächsten Start von selbst drehen. Stellen Sie den Port zurück, wenn das Selbstlernen fertig ist.',
    'notice.reconnecting':
        'Die Bluetooth-Verbindung ist abgebrochen. Verbindet neu ...',

    // What happened to changes that were not stored in the controller
    'edits.discarded':
        'Ihre Änderungen wurden verworfen, weil die Einstellungen im Controller nicht mehr dieselben sind wie zu dem Zeitpunkt, als Sie sie gemacht haben. Es kann ein anderer Controller sein. Verworfen: {fields}.',
    'edits.fileDiscarded':
        'Die Datei wurde geschlossen oder ersetzt, daher wurden Ihre Änderungen daran verworfen: {fields}.',
    'edits.kept':
        'Das ist eine neue Verbindung. Der Controller hat dieselben Einstellungen wie vorher, daher sind Ihre Änderungen noch da: {fields}. Machen Sie sie rückgängig, wenn das ein anderer Controller ist.',

    // Tabs without settings
    'empty.noAnswer':
        'Es gibt nichts anzuzeigen, bis der Controller antwortet. Sie können auch eine Einstellungsdatei öffnen.',
    'empty.notConnected':
        'Verbinden Sie sich mit einem Controller, um seine Einstellungen und Livedaten zu sehen, oder öffnen Sie eine Einstellungsdatei.',
    'empty.unsupported':
        'Dieser Browser kann sich nicht mit einem Controller verbinden, aber Sie können eine Einstellungsdatei öffnen.',
    'empty.waiting':
        'Es wird auf die Daten des Controllers gewartet. Das dauert ein paar Sekunden.',

    // Times
    'time.minutes': '{count} min',
    'time.seconds': '{count} s',

    // File tab
    'file.settings': 'Einstellungen',
    'file.open': 'Einstellungsdatei öffnen',
    'file.saveSettings': 'Einstellungsdatei speichern',
    'file.changes':
        'Eine gespeicherte Datei enthält {changes}. Das Speichern ändert den Controller nicht.',
    'file.read': 'Neu lesen',
    'file.showFile': 'Geöffnete Datei anzeigen',
    'file.writing': 'Backups und Schreiben',
    'file.writingHelp':
        'Hier können Sie Einstellungen schreiben und finden die Backups. Jeder Schreibvorgang speichert zuerst ein Backup auf diesem Gerät, außer wenn in einen Controller, der nicht antwortet, geschrieben wird, ohne ihn zu lesen.',
    'file.backups': 'Backups und Schreiben',
    'file.live': 'Livedaten',
    'file.liveHelp':
        'Alles, seit die App geöffnet wurde, für eine Tabellenkalkulation. Es ist weg, wenn die App geschlossen wird.',
    'file.saveLive': 'Livedaten speichern (CSV)',
    'file.clearLive': 'Livedaten löschen',
    'file.clearLiveQuestion':
        'Diagramme, Statistik und Fehler löschen? Das kann nicht rückgängig gemacht werden.',
    'file.liveCleared': 'Livedaten gelöscht',
    'file.report': 'Problembericht',
    'file.reportHelp':
        'Was die App und der Controller einander gesendet haben, auch während früherer Verbindungen, bis Sie ihn löschen. Er enthält alle Einstellungen dieser Controller, die Namen von Adaptern, Ihren Browser, das Telefonmodell und die Systemversion. Senden Sie ihn an den Autor, wenn etwas nicht funktioniert. Jeder, der ihn bekommt, kann all das lesen.',
    'file.saveReport': 'Problembericht speichern',
    'file.eraseReport': 'Problembericht löschen',
    'file.eraseReportQuestion':
        'Den Problembericht löschen? Ein Problem lässt sich vielleicht schwer wiederholen. Das kann nicht rückgängig gemacht werden.',
    'file.reportErased': 'Problembericht gelöscht',
    'file.saved': '{name} wurde in Ihren Downloads gespeichert',
    'file.savedChanges':
        '{name} wurde gespeichert, mit {changes}. Das Speichern ändert den Controller nicht.',
    'file.without':
        'Nicht in der Datei, weil es nicht verwendet werden kann: {fields}.',
    'file.unfinished':
        'Nicht in der Datei, weil Sie die Eingabe nicht abgeschlossen haben: {fields}.',
    'source.none': 'Es gibt noch keine Einstellungen zum Speichern.',
    'source.controller': 'Jetzt angezeigt: um {time} vom Controller gelesen.',
    'source.expired':
        'Jetzt angezeigt: um {time} vom Controller gelesen. Er hat seitdem nicht die ganze Zeit geantwortet, daher kann das jetzt anders sein.',
    'source.file': 'Jetzt angezeigt: die Datei {name}, nicht der Controller.',
    'source.last':
        'Jetzt angezeigt: um {time} vom Controller gelesen, bevor er getrennt wurde. Nicht live.',

    // Problems. The code of the problem is added to these.
    'problem.unknown': 'Etwas ist schiefgegangen. Einzelheiten:',
    'problem.alreadyConnected':
        'Eine andere Verbindung ist noch offen. Trennen Sie sie zuerst.',
    'problem.blocked':
        'Der Browser hat den Zugriff auf den Adapter blockiert. Prüfen Sie die Berechtigungen dieser Seite, laden Sie sie neu und versuchen Sie es noch einmal.',
    'problem.bluetoothUnavailable':
        'Bluetooth kann nicht benutzt werden. Schalten Sie es ein und erlauben Sie dem Browser in den Einstellungen des Telefons oder Computers, es zu benutzen.',
    'problem.bluetoothUnreachable':
        'Der Adapter hat nicht reagiert. Stellen Sie sicher, dass er Strom hat, gehen Sie näher heran und versuchen Sie es noch einmal. Ein Adapter kann immer nur mit einem Gerät verbunden sein.',
    'problem.bluetoothLost':
        'Die Bluetooth-Verbindung ging verloren und kam nicht zurück. Gehen Sie näher heran und verbinden Sie sich noch einmal.',
    'problem.notAnAdapter':
        'Dieses Gerät ist kein serieller Adapter. Verbinden Sie sich noch einmal und wählen Sie ein anderes aus der Liste.',
    'problem.adapterUnsupported':
        'Dieser Bluetooth-Adapter arbeitet auf eine Weise, die noch nicht unterstützt wird. Bitte speichern Sie den Problembericht auf dem Tab „Datei“ und senden Sie ihn an den Autor.',
    'problem.cableLost':
        'Die Verbindung zum Kabel ging verloren. Prüfen Sie den USB-Stecker und verbinden Sie sich noch einmal.',
    'problem.cableOpen':
        'Das Kabel konnte nicht geöffnet werden. Schließen Sie andere Programme und Seiten, die es benutzen, ziehen Sie es ab, stecken Sie es wieder ein und versuchen Sie es noch einmal.',
    'problem.cableIsCanAdapter':
        'Das ist der CAN-Adapter für die Seite „Mitschnitt“. Wählen Sie das blaue Kabel für den Controller.',
    'problem.cableUnsupported':
        'Dieses USB-Gerät funktioniert auf diese Weise nicht. Versuchen Sie die andere Verbindungsart oder ein anderes Kabel.',
    'problem.sendStuck':
        'Der Adapter hat keine Daten mehr angenommen, daher wurde er getrennt. Verbinden Sie sich noch einmal.',
    'problem.sendFailed':
        'Das Senden an den Adapter ist fehlgeschlagen, daher wurde er getrennt. Verbinden Sie sich noch einmal.',
    'problem.notPaired':
        'Der Adapter kennt dieses Gerät noch nicht. Halten Sie seine große Taste 3 Sekunden lang gedrückt, bis er cyan blinkt, starten Sie innerhalb von 60 Sekunden noch einmal und erlauben Sie das Koppeln.',
    'problem.notListening':
        'Der Adapter bestätigt nicht, dass er nur mithört, daher wird nichts aufgezeichnet. Trennen Sie ihn vom Fahrzeug.',
    'problem.notRecordingAdapter':
        'Dieses Gerät ist kein CAN-Adapter mit der Software „Revvia Adapter“. Starten Sie noch einmal und wählen Sie ein anderes.',
    'problem.adapterFormat':
        'Die Software des Adapters passt nicht zu dieser Version von Revvia. Aktualisieren Sie beide.',
    'problem.adapterSettings':
        'Der Adapter hat die Einstellungen nicht übernommen. Schalten Sie ihn aus und wieder ein, während das Fahrzeug geparkt ist, und starten Sie noch einmal.',
    'problem.adapterChanged':
        'Eine andere Seite oder ein anderes Programm hat die Einstellungen des Adapters geändert, daher wurde die Aufzeichnung beendet. Alles bis dahin ist gespeichert. Schließen Sie diese Seite oder dieses Programm und starten Sie eine neue Aufzeichnung.',
    'problem.adapterInUse':
        'Ein anderer Tab von Revvia benutzt den Adapter. Stoppen Sie dort zuerst die Aufzeichnung.',
    'problem.usbAccess':
        'Der Browser konnte den USB-Adapter nicht öffnen. Schließen Sie andere Programme und Seiten, die ihn benutzen, oder stecken Sie ihn neu ein. Unter Linux braucht der Browser eine Berechtigung, siehe „USB-CAN-Adapter unter Linux“ auf dieser Seite.',
    'problem.usbBusy':
        'Ein anderes Programm oder ein Treiber benutzt den USB-Adapter. Schließen Sie es. Unter Linux ist das meistens der Treiber gs_usb, siehe „USB-CAN-Adapter unter Linux“ auf dieser Seite.',
    'problem.usbUnknown':
        'Dieses USB-Gerät funktioniert hier nicht als CAN-Adapter. Es braucht die Software candleLight (gs_usb). Wenn Ihres als serielle Schnittstelle erscheint, wählen Sie die andere Art von USB-Adapter.',
    'problem.usbNotSilent':
        'Dieser USB-Adapter kann nicht nur mithören, daher wird er nicht benutzt. Seine Software ist möglicherweise zu alt.',
    'problem.usbBitRate':
        'Dieser USB-Adapter kann diese Geschwindigkeit nicht verwenden. Wählen Sie eine andere.',
    'problem.serialAccess':
        'Der Browser konnte den USB-Adapter nicht öffnen. Schließen Sie andere Programme und Seiten, die ihn benutzen. Wenn Sie ihn gerade erst eingesteckt haben, warten Sie eine Minute. Unter Linux brauchen Sie eine Berechtigung, siehe „USB-CAN-Adapter unter Linux“ auf dieser Seite.',
    'problem.serialNotSilent':
        'Es ist nicht sicher, dass die Software dieses USB-Adapters nur mithört. Er kann den CAN-Bus des Fahrzeugs stören, daher benutzt Revvia ihn nicht. Siehe „Software für einen CANable 2“ auf dieser Seite.',
    'problem.serialUnknown':
        'Dieses USB-Gerät hat nicht wie ein CAN-Adapter geantwortet, den Revvia kennt. Stecken Sie es neu ein und versuchen Sie es noch einmal, oder wählen Sie die andere Art von USB-Adapter. Siehe auch „Software für einen CANable 2“ auf dieser Seite.',
    'problem.usbSetup':
        'Der USB-Adapter hat die Einstellungen nicht übernommen. Stecken Sie ihn neu ein und versuchen Sie es noch einmal.',
    'problem.usbLost':
        'Die Verbindung zum USB-Adapter ging verloren, daher wurde die Aufzeichnung beendet. Alles bis dahin ist gespeichert. Ziehen Sie den Adapter vom Computer ab, denn er kann auf dem CAN-Bus noch aktiv sein. Stecken Sie ihn dann wieder ein und starten Sie eine neue Aufzeichnung.',
    'problem.usbUnplugged':
        'Der USB-Adapter wurde abgezogen, bevor die Aufzeichnung begann, oder seine Verbindung ging verloren. Stecken Sie ihn wieder ein und versuchen Sie es noch einmal.',
    'problem.storageFull':
        'Auf diesem Gerät ist kein Platz mehr, daher kann nichts mehr gespeichert werden. Was vorher gespeichert wurde, ist noch da. Speichern Sie Ihre Aufzeichnungen und Fahrten als Dateien und löschen Sie sie dann hier.',
    'problem.storageFailed':
        'Der Browser konnte das nicht speichern oder lesen. Private Fenster und volle Geräte können der Grund sein. Was vorher gespeichert wurde, ist noch da.',
    'problem.recordingDeleted':
        'Das ist nicht mehr auf diesem Gerät. Vielleicht wurde es in einem anderen Tab gelöscht.',
    'problem.rideFile':
        'Das ist keine Fahrtdatei von Revvia, oder sie wurde geändert oder beschädigt. Es wurde nichts gespeichert.',
    'problem.rideFileSize': 'Diese Datei ist zu groß für eine Fahrt.',
    'problem.rideOpening':
        'Ein anderer Tab hat diese Fahrt entfernt, während die Datei geöffnet wurde. Nichts davon wurde gespeichert. Öffnen Sie die Datei noch einmal.',
    'problem.rideVersion':
        'Diese Fahrtdatei stammt von einer anderen Version von Revvia. Aktualisieren Sie die App und versuchen Sie es noch einmal.',
    'problem.disconnected': 'Die Verbindung zum Controller wurde beendet.',
    'problem.writeOffline': 'Es gibt keine Verbindung zum Controller.',
    'problem.writeNoRead':
        'Der Controller hat seine Einstellungen nicht gesendet. Prüfen Sie die Verbindung und versuchen Sie es noch einmal.',
    'problem.writeReadsDiffer':
        'Die Einstellungen wurden zweimal gelesen und waren nicht gleich. Die Verbindung ist möglicherweise schlecht. Prüfen Sie die Stecker und versuchen Sie es noch einmal.',
    'problem.writeChanged':
        'Der Controller hat andere Einstellungen als die auf dem Bildschirm. Es kann ein anderer Controller sein. Sehen Sie sich die Liste noch einmal an.',
    'problem.writeNoLive':
        'Der Controller hat nicht gemeldet, ob der Motor stillsteht. Versuchen Sie es noch einmal.',
    'problem.writeMotor':
        'Der Motor dreht sich. Warten Sie, bis er stillsteht, und berühren Sie den Gasgriff nicht.',
    'problem.writeFault':
        'Der Controller meldet einen Fehler, der noch nicht da war, als Sie bestätigt haben: ein Problem mit sich selbst, mit seinem Speicher oder mit einem durchgegangenen Motor. Schalten Sie das Fahrzeug aus und wieder ein. Wenn der Fehler bleibt, fragt die Seite, ob Sie trotzdem schreiben möchten.',
    'problem.writeFactory':
        'Es wurde nichts gesendet. Diese Einstellungen können einen Werksmodus starten, der keine davon speichert, und das wurde nicht für genau diese Werte bestätigt. Starten Sie das Schreiben noch einmal und lesen Sie die Warnung.',
    'problem.writeNoBackup':
        'Das Backup konnte nicht auf diesem Gerät gespeichert werden. Private Fenster und volle Geräte können der Grund sein.',
    'problem.writeSlept':
        'Dieses Gerät war im Ruhezustand oder zu langsam, daher wurde angehalten. Lassen Sie den Bildschirm eingeschaltet.',
    'problem.writeNotRead':
        'Der Controller hat seine Einstellungen nicht gesendet, oder nicht zweimal dieselben.',
    'problem.writeOtherTab':
        'Ein anderer Tab von Revvia schreibt gerade. Gehen Sie zu diesem.',
    'problem.writeTabBusy':
        'Ein anderer Tab von Revvia benutzt die Verbindung und hört nicht auf. Schließen Sie alle anderen Tabs und versuchen Sie es noch einmal.',
    'problem.writeAnswers':
        'Der Controller antwortet doch, daher wurde nichts ohne Backup geschrieben. Warten Sie, bis seine Einstellungen angezeigt werden, und schreiben Sie auf dem normalen Weg. Wenn sie nie erscheinen, prüfen Sie die Stecker.',
    'problem.writeNoise':
        'Etwas ist angekommen, aber keine vollständige Antwort. Entweder ist die Verbindung schlecht, oder der Adapter wiederholt alles, was gesendet wird. Daher weiß niemand, ob der Controller schweigt, und es wurde nichts geschrieben. Prüfen Sie die Stecker oder benutzen Sie einen anderen Adapter.',
    'problem.writeOther':
        'Sie haben gesagt, dass das ein anderer Controller ist. Verbinden Sie den, in den geschrieben wurde, um ihn zu vergleichen.',
    'problem.writeWhich':
        'Geben Sie zuerst an, ob das der Controller ist, in den vorher geschrieben wurde.',
    'problem.writeCompared':
        'Der Controller wurde zuerst verglichen und hat nicht das, was vorher geschrieben wurde. Sehen Sie sich das auf dieser Seite an und entscheiden Sie dann, was Sie schreiben.',
    'problem.writeUnreadable':
        'Dieses Gerät hat etwas über Schreibvorgänge gespeichert, das nicht gelesen werden kann, und Revvia überschreibt es nicht. Legen Sie es zuerst beiseite. Die Schaltfläche dafür ist auf dieser Seite.',
    'problem.fileSize':
        'Diese Datei ist zu groß für eine Einstellungsdatei. Wählen Sie eine .ini-Datei von dieser oder der Originalsoftware.',
    'problem.fileRead':
        'Die Datei konnte nicht gelesen werden. Wählen Sie sie noch einmal.',
    'problem.fileLine':
        'Das ist keine Einstellungsdatei. Zeile {line} ist keine Zahl von -128 bis 255.',
    'problem.fileCount':
        'Das ist keine vollständige Einstellungsdatei. Sie enthält {count} Zahlen statt {expected}.',
    'problem.fileCount#count.one':
        'Das ist keine vollständige Einstellungsdatei. Sie enthält {count} Zahl statt {expected}.',
    'problem.fileUnchanged': 'Es wurde nichts geändert.',
    'problem.readOnly': 'Das kann nicht geändert werden.',
    'problem.notANumber':
        'Geben Sie eine Zahl ein, mit einem Punkt für Nachkommastellen.',
    'problem.notAnOption': 'Wählen Sie eine der Möglichkeiten.',
    'problem.notWhole': 'Geben Sie eine ganze Zahl ein.',
    'problem.tooManyDecimals': 'Stellen nach dem Punkt: höchstens {decimals}.',
    'problem.tooLow': 'Der niedrigste Wert ist {limit}.',
    'problem.tooHigh': 'Der höchste Wert ist {limit}.',

    // Tabs
    'tab.dashboard': 'Dashboard',
    'tab.basic': 'Basis',
    'tab.gears': 'Stufen',
    'tab.motor': 'Motor',
    'tab.ports': 'Ports',
    'tab.file': 'Datei',
    'tab.dangerous': 'Gefährlich',

    // Dashboard
    'dashboard.start': 'Start',
    'dashboard.pause': 'Pause',
    'dashboard.axes': 'Achsenwerte des Motors anzeigen',
    'dashboard.range': 'Zeitraum der Diagramme',
    'dashboard.all': 'Alles',
    'dashboard.period': 'Zeitraum',
    'dashboard.lastMinutes': 'Letzte {minutes} min',
    'dashboard.since': 'Seit {time}',
    'dashboard.highest': 'Max',
    'dashboard.lowest': 'Min',
    'dashboard.average': 'Mittel',
    'dashboard.floating': '5-s-Mittel',
    'dashboard.ago': 'vor {time}',
    'dashboard.now': 'jetzt',
    'dashboard.lastData': 'Letzte Daten um {time}, nicht live.',
    'dashboard.gear': 'Fahrstufe',
    'dashboard.status': 'Status',
    'dashboard.legend':
        'Die Linie ist der 5-Sekunden-Mittelwert. Die schattierte Fläche reicht vom niedrigsten bis zum höchsten Wert.',
    'dashboard.historyNote':
        'Das bleibt erhalten, bis die App geschlossen wird. Um es länger zu behalten, zeichnen Sie auf der Seite „Fahrt“ eine Fahrt auf, oder speichern Sie es auf dem Tab „Datei“.',
    'chart.description':
        'Diagramm für {label}: jetzt {last}, niedrigster Wert {lowest}, höchster Wert {highest}. Mit den Pfeiltasten können Sie Werte ablesen.',

    // Faults that happened
    'faults.title': 'Aufgetretene Fehler',
    'faults.active': 'Jetzt aktiv, zuerst gesehen um {first}',
    'faults.past': 'Zuerst gesehen um {first}, zuletzt um {last}',
    'faults.none': 'Keine Fehler',
    'faults.noneThen': 'Keine Fehler zu dieser Zeit',
    'faults.clear': 'Fehlerliste leeren',
    'faults.clearQuestion':
        'Diese Liste leeren? Fehler, die noch aktiv sind, kommen wieder. Das ändert nichts im Controller.',

    'metric.rpm': 'Motordrehzahl',
    'metric.power': 'Akkuleistung',
    'metric.current': 'Akkustrom',
    'metric.voltage': 'Akkuspannung',
    'metric.controllerTemp': 'Controllertemperatur',
    'metric.motorTemp': 'Motortemperatur',
    'metric.qCurrent': 'Strom der Q-Achse',
    'metric.dCurrent': 'Strom der D-Achse',
    'metric.qVoltage': 'Spannung der Q-Achse',
    'metric.dVoltage': 'Spannung der D-Achse',
    'gear.0': 'Niedrig',
    'gear.1': 'Mittel',
    'gear.2': 'Hoch',
    'gear.3': 'Sport',
    'status.0': 'Leerlauf',
    'status.1': 'Init',
    'status.2': 'Start',
    'status.3': 'Läuft',
    'status.4': 'Stopp',
    'status.5': 'Bremse',
    'status.6': 'Warten',
    'status.7': 'Fehler',
    'flag.reverse': 'Rückwärts',
    'flag.park': 'Parken',
    'flag.brake': 'Bremse',
    'flag.lock': 'Diebstahlsperre',
    'flag.sideStand': 'Seitenständer',
    'flag.regen': 'Rekuperation',

    // Faults, by bit
    'fault.0': 'Bremse ist betätigt',
    'fault.1': 'Überstrom (Hardware)',
    'fault.2': 'Unterspannung',
    'fault.3': 'Fehler am Hallsensor des Motors',
    'fault.4': 'Überspannung',
    'fault.5': 'Controllerfehler',
    'fault.6': 'Motor blockiert',
    'fault.7': 'Gasgriff-Fehler',
    'fault.8': 'Motor geht durch',
    'fault.9':
        'Schreiben in den Speicher: normal nach einem Schreibvorgang bis zu einem Neustart',
    'fault.11': 'Startprüfung fehlgeschlagen',
    'fault.12': 'Controller überhitzt',
    'fault.13': 'Überstrom (Software)',
    'fault.14': 'Gasgriff ausgefallen',
    'fault.15': 'Stromsensor-Fehler 1',
    'fault.16': 'Stromsensor-Fehler 2',
    'fault.17': 'Bremse ausgefallen',
    'fault.18': 'Falsche Hallsensor-Auswahl',
    'fault.19': 'Treiberstufe ausgefallen',
    'fault.20': 'Kurzschluss MOSFET-High-Side',
    'fault.21': 'Phasenleitung nicht angeschlossen',
    'fault.22': 'Kurzschluss der Phasenleitung',
    'fault.23': 'Controller-Chip ausgefallen',
    'fault.24': 'Vorladung fehlgeschlagen',
    'fault.27': 'Motor überhitzt',
    'fault.31': 'Ladezustand ist 0',
    'fault.unknown': 'Unbekannter Fehler {bit}',

    // What to check
    'faultHelp.1':
        'Der Strom war viel zu hoch. Halten Sie an, schalten Sie das Fahrzeug aus und schauen Sie nach beschädigten oder sich berührenden Motorleitungen.',
    'faultHelp.2':
        'Die Akkuspannung ist zu niedrig. Laden Sie den Akku. Wenn er voll ist, schalten Sie das Fahrzeug aus und sehen Sie sich die Stecker des Akkus an.',
    'faultHelp.3':
        'Schalten Sie das Fahrzeug aus und sehen Sie sich den Stecker und die dünnen Leitungen der Hallsensoren des Motors auf Wasser und Schäden an.',
    'faultHelp.4':
        'Die Akkuspannung ist zu hoch. Das kann beim Bremsen mit vollem Akku passieren. Prüfen Sie sonst das Ladegerät und den Überspannungs-Grenzwert.',
    'faultHelp.5':
        'Der Controller hat ein Problem bei sich selbst gefunden. Schalten Sie das Fahrzeug aus und wieder ein. Wenn der Fehler wiederkommt, muss der Controller möglicherweise repariert werden.',
    'faultHelp.6':
        'Der Motor konnte sich nicht drehen. Prüfen Sie, dass nichts den Motor oder das, was er antreibt, blockiert und dass die Bremsen nicht festsitzen.',
    'faultHelp.7':
        'Die Spannung des Gasgriffs liegt außerhalb ihrer Grenzwerte. Lassen Sie den Gasgriff los und schalten Sie das Fahrzeug aus und wieder ein. Wenn der Fehler wiederkommt, schalten Sie es aus und sehen Sie sich den Stecker des Gasgriffs an.',
    'faultHelp.8':
        'Der Motor hat sich gedreht, als er es nicht sollte. Benutzen Sie das Fahrzeug nicht. Prüfen Sie den Gasgriff und die Motoreinstellungen.',
    'faultHelp.9':
        'Nachdem Einstellungen geschrieben wurden oder nach dem Selbstlernen ist das bis zu einem Neustart normal. Wenn der Fehler danach noch da ist, ist der Grund nicht bekannt, und vielleicht stimmt etwas mit den gespeicherten Einstellungen nicht. Benutzen Sie das Fahrzeug nicht, bevor Sie es aus- und wieder eingeschaltet und die Einstellungen verglichen haben.',
    'faultHelp.11':
        'Die Fehlerliste erklärt diesen nicht. Das kann helfen: Schalten Sie das Fahrzeug aus und wieder ein, ohne den Gasgriff und die Bremsen zu berühren. Wenn der Fehler wiederkommt, schalten Sie es aus und sehen Sie sich deren Stecker an.',
    'faultHelp.12':
        'Halten Sie an und lassen Sie den Controller abkühlen. Prüfen Sie, dass Luft an ihn herankommt.',
    'faultHelp.13':
        'Der Strom lag über dem Grenzwert. Beschleunigen Sie sanfter. Wenn der Fehler wiederkommt, schalten Sie das Fahrzeug aus und sehen Sie sich die Motorleitungen an.',
    'faultHelp.14':
        'Der Controller bekommt kein gutes Signal vom Gasgriff. Benutzen Sie das Fahrzeug nicht. Schalten Sie es aus und sehen Sie sich den Stecker und die Leitungen des Gasgriffs an.',
    'faultHelp.15':
        'Der Controller kann den Strom nicht messen. Schalten Sie das Fahrzeug aus und wieder ein. Wenn der Fehler wiederkommt, muss der Controller möglicherweise repariert werden.',
    'faultHelp.16':
        'Der Controller kann den Strom nicht messen. Schalten Sie das Fahrzeug aus und wieder ein. Wenn der Fehler wiederkommt, muss der Controller möglicherweise repariert werden.',
    'faultHelp.17':
        'Prüfen Sie, dass die Bremsschalter funktionieren und dass die Bremse nicht die ganze Zeit betätigt ist. Testen Sie die Bremsen, bevor Sie das Fahrzeug benutzen.',
    'faultHelp.18':
        'Die Hallsensoren passen nicht zu den Einstellungen. Prüfen Sie die Motoreinstellungen. Schalten Sie das Fahrzeug aus und sehen Sie sich den Stecker der Sensoren an.',
    'faultHelp.19':
        'Der Teil des Controllers, der den Motor ansteuert, meldet einen Ausfall. Die Ursache kann auch der Motor sein, oder seine Leitungen. Schalten Sie das Fahrzeug aus und sehen Sie sich zuerst die dicken Motorleitungen an. Wenn sie gut aussehen, lassen Sie den Motor und den Controller prüfen.',
    'faultHelp.20':
        'Ein Leistungstransistor im Controller ist ausgefallen, oder Motorleitungen berühren sich. Schalten Sie das Fahrzeug aus und bewegen Sie es nicht weit. Der Controller muss möglicherweise repariert werden.',
    'faultHelp.21':
        'Eine der drei dicken Motorleitungen hat keinen Kontakt. Schalten Sie das Fahrzeug aus und sehen Sie sie sich an.',
    'faultHelp.22':
        'Die dicken Motorleitungen berühren einander oder anderes Metall, oder der Controller ist ausgefallen. Schalten Sie das Fahrzeug aus und sehen Sie sich die Leitungen an.',
    'faultHelp.23':
        'Der Controller hat innen einen Defekt. Schalten Sie das Fahrzeug aus und wieder ein. Wenn der Fehler wiederkommt, muss der Controller repariert werden.',
    'faultHelp.24':
        'Der Controller konnte beim Einschalten seine Kondensatoren nicht laden. Schalten Sie das Fahrzeug aus und sehen Sie sich die Stecker des Akkus und des Hauptrelais an.',
    'faultHelp.27': 'Halten Sie an und lassen Sie den Motor abkühlen.',
    'faultHelp.31':
        'Der Akku meldet, dass er leer ist. Laden Sie ihn. Wenn er voll ist, schalten Sie das Fahrzeug aus und sehen Sie sich seine Stecker an.',
    'faultHelp.unknown':
        'Dieses Programm kennt diesen Fehler nicht. Speichern Sie den Problembericht auf dem Tab „Datei“ und senden Sie ihn an den Autor.',

    // Groups
    'group.battery': 'Akkuspannung',
    'group.current': 'Strom',
    'group.throttle': 'Gasgriff-Spannung',
    'group.start': 'Beschleunigung und Anfahren',
    'group.device': 'Controller',
    'group.gearSpeed': 'Geschwindigkeit je Fahrstufe',
    'group.gearCurrent': 'Strom je Fahrstufe',
    'group.gearSelection': 'Fahrstufe wechseln',
    'group.sportMode': 'Sportmodus',
    'group.speedLimits': 'Geschwindigkeitsgrenzen und Tempomat',
    'group.hills': 'Steigungen',
    'group.walkAssist': 'Schiebehilfe',
    'group.motorProfile': 'Motorprofil',
    'group.motorTuning': 'Motorabstimmung',
    'group.phaseProtection': 'Phasenstrom-Schutz',
    'group.temperature': 'Temperaturschutz',
    'group.braking': 'Rekuperation',
    'group.speedometer': 'Tacho',

    // Values
    'option.on': 'Ein',
    'option.off': 'Aus',
    'option.voltage.0': '48 V',
    'option.voltage.1': '60 V',
    'option.voltage.2': '72 V',
    'option.voltage.3': '84 V',
    'option.voltage.4': '96 V',
    'option.voltageLow': 'Niedrigere Spannung',
    'option.voltageHigh': 'Höhere Spannung',
    'option.model.5': 'EM-30S',
    'option.model.10': 'EM-50S',
    'option.model.20': 'EM-100S',
    'option.model.30': 'EM-150S',
    'option.model.40': 'EM-200S',
    'option.brand.0': 'Allgemein',
    'option.brand.1': 'Lvyuan',
    'option.brand.2': 'Lima',
    'option.brand.3': 'Lvjia',
    'option.brand.4': 'Lvjia-1',
    'option.brand.5': 'Guangyang',
    'option.gearButton': 'Drucktaster',
    'option.gearSwitch': 'Schalter mit drei Stellungen',
    'option.gear.high': 'Hoch',
    'option.gear.mid': 'Mittel',
    'option.gear.low': 'Niedrig',
    'option.motorSurface': 'Oberflächenmagnete',
    'option.motorV': 'V-Typ',
    'option.forward': 'Vorwärts',
    'option.reverse': 'Rückwärts',
    'option.portMode.F': 'F',
    'option.portMode.U': 'U',
    'option.portMode.D': 'D',
    'option.input': 'Eingang',
    'option.output': 'Ausgang',
    'option.speedometerHall': 'Hallsignal',
    'option.speedometerOneLin': 'Eindraht (One-Lin)',

    // Settings and what they do
    'field.voltage': 'Nennspannung des Akkus',
    'fieldHelp.voltage':
        'Die Spannungsklasse des Akkus. Ein Handbuch sagt, dass sie nicht höher sein darf als die, für die der Controller gebaut ist.',
    'field.overvoltage': 'Überspannungs-Grenzwert',
    'fieldHelp.overvoltage':
        'Über dieser Spannung versorgt der Controller den Motor nicht. Zu hoch kann den Controller beschädigen. Zu niedrig verursacht Probleme mit einem vollen Akku.',
    'field.softUndervoltage': 'Weicher Unterspannungs-Grenzwert',
    'fieldHelp.softUndervoltage':
        'Unter dieser Spannung verringert der Controller die Leistung, um den Akku zu schützen.',
    'field.underVoltage': 'Unterspannungs-Grenzwert',
    'fieldHelp.underVoltage':
        'Unter dieser Spannung versorgt der Controller den Motor nicht mehr.',
    'field.undervoltageVariation': 'Erholung nach Unterspannung',
    'fieldHelp.undervoltageVariation':
        'Nach dem Anhalten wegen Unterspannung muss die Spannung um so viel steigen, bevor das Fahrzeug wieder läuft.',
    'field.voltageCalibration': 'Spannungskalibrierung',
    'fieldHelp.voltageCalibration':
        'Korrigiert die gemessene Akkuspannung. Das ist eine Zahl ohne Einheit. Die Handbücher sagen, dass es nicht nötig ist, sie zu ändern. Ein falscher Wert kann falsche Unter- oder Überspannungsfehler verursachen.',
    'field.doubleVoltageDetection': 'Doppelspannungs-Erkennung',
    'fieldHelp.doubleVoltageDetection':
        'Erlaubt einen Akku, der eine Spannungsklasse über oder unter der Nennspannung liegt.',
    'field.doubleVoltageDetectHigh': 'Doppelspannung, Standard',
    'fieldHelp.doubleVoltageDetectHigh':
        'Ob die Nennspannung die niedrigere oder die höhere der beiden ist.',
    'field.busCurrentLimit': 'Akkustrom-Grenzwert',
    'fieldHelp.busCurrentLimit':
        'Der Grenzwert für den Strom zwischen Akku und Controller. Die chinesische Bezeichnung ist „Busstrom-Grenzwert“, aber andere Versionen der Software und ein Handbuch nennen das den Rekuperationsstrom: den höchsten Strom zum Laden des Akkus.',
    'field.phaseCurrentMax': 'Phasenstrom-Grenzwert',
    'fieldHelp.phaseCurrentMax':
        'Der Grenzwert für den Strom zum Motor. Das ist eine Zahl ohne Einheit, weil kein Handbuch sagt, wie sie mit Ampere zusammenhängt. Die Handbücher sagen, dass man sie gegenüber dem Wert, der zum Controller gehört, nur senken soll. Zu hoch überhitzt und zerstört den Controller.',
    'field.currentCalibration': 'Stromkalibrierung',
    'fieldHelp.currentCalibration':
        'Korrigiert den gemessenen Akkustrom. Das ist eine Zahl ohne Einheit. Die Handbücher sagen, dass es nicht nötig ist, sie zu ändern.',
    'field.throttleLowProtect': 'Untere Fehlerspannung',
    'fieldHelp.throttleLowProtect':
        'Eine niedrigere Gasgriff-Spannung ist ein Gasgriff-Fehler, zum Beispiel eine gebrochene Leitung.',
    'field.throttleStart': 'Startspannung',
    'fieldHelp.throttleStart':
        'Der Motor läuft über dieser Spannung an. Sie muss höher sein als die Spannung bei geschlossenem Gasgriff.',
    'field.throttleEnd': 'Vollgas-Spannung',
    'fieldHelp.throttleEnd': 'Diese Spannung und höhere sind 100 % Gas.',
    'field.throttleHighProtect': 'Obere Fehlerspannung',
    'fieldHelp.throttleHighProtect':
        'Eine höhere Gasgriff-Spannung ist ein Gasgriff-Fehler, zum Beispiel ein Kurzschluss.',
    'field.startingTorque': 'Anfahr-Drehmoment',
    'fieldHelp.startingTorque':
        'Drehmoment beim Losfahren. Das ist für Motoren mit Getriebe und sollte normalerweise 0 sein.',
    'field.torqueSmoothingFactor': 'Einrück-Drehmoment',
    'fieldHelp.torqueSmoothingFactor':
        'Glättet den Moment, in dem die Zahnräder eines Motors mit Getriebe ineinandergreifen. 0 ist keine Glättung.',
    'field.rateOfRise': 'Beschleunigungsrate',
    'fieldHelp.rateOfRise':
        'Wie schnell die Leistung beim Öffnen des Gasgriffs folgt. Höher ist schneller.',
    'field.rateOfDecline': 'Verzögerungsrate',
    'fieldHelp.rateOfDecline':
        'Wie schnell die Leistung beim Schließen des Gasgriffs abfällt. Höher ist schneller.',
    'field.softStart': 'Sanftanlauf',
    'fieldHelp.softStart': 'Beschleunigt sanft aus dem Stand.',
    'field.softStartGrade': 'Stufe des Sanftanlaufs',
    'fieldHelp.softStartGrade':
        'Das Handbuch sagt, dass eine höhere Stufe beim Anfahren mehr Leistung gibt.',
    'field.secureBoot': 'Sicherer Start',
    'fieldHelp.secureBoot':
        'Der Sicherheitsschalter muss benutzt werden, bevor das Fahrzeug läuft. Das Original nennt das „Secure boot“, aber es hat nichts mit Softwaresicherheit zu tun.',
    'field.model': 'Modell',
    'fieldHelp.model':
        'Das Modell, das der Controller meldet. Ein EM-200/2SP meldet EM-100S.',
    'field.brand': 'Marke',
    'fieldHelp.brand':
        'Der Hersteller des Fahrzeugs. Die Wirkung der meisten Nummern ist unbekannt. Die Nummer 15 ist keine Marke: In der Firmware von zwei Versionen bedeutet sie, dass ein Schreibvorgang keine der Einstellungen speichert, nur das Modell und verborgene Obergrenzen. Der Controller scheint dann schreibgeschützt zu sein. Das wurde im Code gefunden und nicht ausprobiert. Revvia warnt, bevor es 15 schreibt.',
    'field.softwareVersion': 'Firmwareversion',
    'fieldHelp.softwareVersion': 'Die Version der Software im Controller.',
    'field.hardwareVersion': 'Hardwareversion',
    'fieldHelp.hardwareVersion': 'Die Version des Controllers selbst.',

    'field.maxRpmGear1': 'Drehzahl in Stufe Niedrig',
    'fieldHelp.maxRpmGear1': 'Prozent der höchsten Motordrehzahl.',
    'field.maxRpmGear2': 'Drehzahl in Stufe Mittel',
    'fieldHelp.maxRpmGear2': 'Prozent der höchsten Motordrehzahl.',
    'field.maxRpmGear3': 'Drehzahl in Stufe Hoch',
    'fieldHelp.maxRpmGear3': 'Prozent der höchsten Motordrehzahl.',
    'field.gear1AmpMax': 'Strom in Stufe Niedrig',
    'fieldHelp.gear1AmpMax': 'Prozent des höchsten Akkustroms.',
    'field.gear2AmpMax': 'Strom in Stufe Mittel',
    'fieldHelp.gear2AmpMax': 'Prozent des höchsten Akkustroms.',
    'field.gearChangingSwitch': 'Fahrstufen-Bedienung',
    'fieldHelp.gearChangingSwitch':
        'Wie die Fahrstufen gewechselt werden. Die Funktion eines Ports muss dazu passen.',
    'field.defaultGear': 'Fahrstufe beim Einschalten',
    'fieldHelp.defaultGear':
        'Nur verwendet, wenn die Fahrstufen mit einem Drucktaster gewechselt werden.',
    'field.sportCurrentLimit': 'Strom-Grenzwert im Sportmodus',
    'fieldHelp.sportCurrentLimit':
        'Der höchste Akkustrom im Sportmodus. Im Original steht das in der Gruppe „Sport mode“.',
    'field.fluxWeakening': 'Feldschwächung im Sportmodus',
    'fieldHelp.fluxWeakening':
        'Dreht den Motor schneller, auf Kosten des Drehmoments. Höher ist schneller, bis 5000.',
    'field.sportModeTimeLimit': 'Sportmodus ist zeitlich begrenzt',
    'fieldHelp.sportModeTimeLimit':
        'Verlässt den Sportmodus nach der Zeit unten. Das Original nennt das „Automatic logout“.',
    'field.sportModeDuration': 'Dauer des Sportmodus',
    'fieldHelp.sportModeDuration':
        'Die längste Zeit im Sportmodus, wenn er zeitlich begrenzt ist.',
    'field.sportModeRecoveryTime': 'Erholungszeit des Sportmodus',
    'fieldHelp.sportModeRecoveryTime':
        'Wie lange es nach Ablauf der Zeit dauert, bis der Sportmodus wieder funktioniert.',
    'field.speedLimiter': 'Geschwindigkeitsbegrenzer',
    'fieldHelp.speedLimiter':
        'Begrenzt die Geschwindigkeit des Fahrzeugs. Der Begrenzer kann auch eine Funktion eines Ports sein.',
    'field.speedLimit': 'Begrenzte Geschwindigkeit',
    'fieldHelp.speedLimit':
        'Prozent der höchsten Geschwindigkeit, wenn begrenzt wird.',
    'field.reverseSpeedMax': 'Geschwindigkeit rückwärts',
    'fieldHelp.reverseSpeedMax':
        'Prozent der höchsten Geschwindigkeit bei Rückwärtsfahrt. Ein Handbuch sagt, dass man wegen der Unfallgefahr nicht mehr als 30 % verwenden soll.',
    'field.cruiseControl': 'Tempomat',
    'fieldHelp.cruiseControl':
        'Braucht einen Port mit einer Tempomat-Funktion.',
    'field.hillDescentControlHDC': 'Bergabfahrhilfe (HDC)',
    'fieldHelp.hillDescentControlHDC':
        'Bremst oberhalb der Drehzahl unten mit dem Motor. Sondors hat das benutzt, um die Höchstgeschwindigkeit zu begrenzen. Ein Handbuch sagt, dass es für Radnabenmotoren nicht geeignet ist, weil sich die Motorwelle lockern kann.',
    'field.hillDescentControlSpeed': 'Drehzahl der Bergabfahrhilfe',
    'fieldHelp.hillDescentControlSpeed':
        'Die niedrigste Motordrehzahl, bei der die Bergabfahrhilfe zu bremsen beginnt.',
    'field.hillHoldControlHHC': 'Berganfahrhilfe (HHC)',
    'fieldHelp.hillHoldControlHHC':
        'Hält das Fahrzeug beim Anfahren am Berg fest. Das erwärmt den Controller. Ein Handbuch sagt, dass es für Dreiräder ist.',
    'field.movingVehicleBooster': 'Schiebehilfe',
    'fieldHelp.movingVehicleBooster':
        'Der Motor hilft beim Schieben des Fahrzeugs. Das Original nennt das „Moving vehicle booster“.',
    'field.movingVehicleBoosterSpeed': 'Drehzahl der Schiebehilfe',
    'fieldHelp.movingVehicleBoosterSpeed':
        'Prozent der höchsten Motordrehzahl.',
    'field.movingVehicleBoosterTorque': 'Drehmoment der Schiebehilfe',
    'fieldHelp.movingVehicleBoosterTorque':
        'Das höchste Drehmoment beim Helfen. Das ist eine Zahl ohne Einheit.',

    'field.motorVType': 'Motortyp',
    'fieldHelp.motorVType':
        'Wie die Magnete befestigt sind. Radnabenmotoren haben meistens Oberflächenmagnete, und Mittelmotoren sind meistens vom V-Typ.',
    'field.polePairs': 'Polpaare',
    'fieldHelp.polePairs':
        'Anzahl der Polpaare im Motor. Ein falscher Wert ergibt eine falsche Geschwindigkeit.',
    'field.hallShiftAngle': 'Hallsensor-Winkel',
    'fieldHelp.hallShiftAngle':
        'Muss zum Motor passen. Mit einem falschen Wert kann der Motor durchgehen.',
    'field.exchangeHallYellowBlue': 'Gelbe und blaue Hall-Leitung tauschen',
    'fieldHelp.exchangeHallYellowBlue':
        'Passt den Controller an den Motor an, ohne die Leitungen zu ändern.',
    'field.exchangePhaseBlueGreen': 'Blaue und grüne Phasenleitung tauschen',
    'fieldHelp.exchangePhaseBlueGreen':
        'Passt den Controller an den Motor an, ohne die Leitungen zu ändern.',
    'field.motorRotationReversed': 'Drehrichtung des Motors',
    'fieldHelp.motorRotationReversed':
        'In welche Richtung sich der Motor dreht.',
    'field.motorKP': 'Motor-KP',
    'fieldHelp.motorKP':
        'Passt Geräusch und Resonanz des Motors beim Anfahren an. Senken Sie den Wert bei einem lauten Motor. Das Original nennt das fälschlich „High Flux-Weakening Value“.',
    'field.fluxWeakeningKI': 'Feldschwächung KI',
    'fieldHelp.fluxWeakeningKI':
        'Stimmt Vibrationen bei hoher Geschwindigkeit ab. Von 100 bis 1200 in Schritten von 50.',
    'field.weakFluxCalibration': 'Feldschwächungs-Koeffizient',
    'fieldHelp.weakFluxCalibration':
        'Passt Spannung und Strom der D- und Q-Achse an, wenn die Feldschwächung den Motor schneller macht. Laut Handbuch stimmt man das ab, während man die Achsenwerte des Motors beobachtet.',
    'field.fluxCompensation': 'Feldschwächungs-Kompensation',
    'fieldHelp.fluxCompensation':
        'Andere Versionen nennen das MTPA, maximales Drehmoment pro Ampere: das meiste Drehmoment für den geringsten Phasenstrom.',
    'field.overModulation': 'Übermodulation (KD)',
    'fieldHelp.overModulation':
        'Erhöht die Nenndrehzahl des Motors und senkt seinen Strom ohne Last. Das Handbuch sagt 0 bis 14 für Radnabenmotoren und 10 bis 20 für Mittelmotoren.',
    'field.damping': 'Dämpfung',
    'fieldHelp.damping':
        'Verhindert, dass sich der Motor von selbst dreht. Das Handbuch sagt 10 bis 30, aber andere Versionen verwenden das für die Traktionskontrolle, mit viel höheren Zahlen.',
    'field.startPhaseCurrent': 'Anfahr-Phasenstrom',
    'fieldHelp.startPhaseCurrent':
        'Phasenstrom-Grenzwert für den ersten Teil des Beschleunigens. Darf nicht höher sein als der Phasenstrom-Grenzwert. Das Original nennt das fälschlich „Mid Flux-Weakening Value“.',
    'field.phaseLimitCurrent': 'Verringerter Phasenstrom',
    'fieldHelp.phaseLimitCurrent':
        'Wahrscheinlich der Phasenstrom-Grenzwert nach der Schutzzeit. Das Original nennt das fälschlich „High Flux-Weakening Value“.',
    'field.phaseLimitTime': 'Schutzzeit',
    'fieldHelp.phaseLimitTime':
        'Wie lange der höchste Phasenstrom erlaubt ist, um die Kondensatoren zu schützen. Das Original nennt das fälschlich „Mid Flux-Weakening Value“.',
    'field.motorHighTemp': 'Motor: Leistung verringern ab',
    'fieldHelp.motorHighTemp':
        'Die erste Schutzstufe. Braucht einen Port mit dem richtigen Motortemperatursensor.',
    'field.motorOverTemp': 'Motor: Leistung stärker verringern ab',
    'fieldHelp.motorOverTemp': 'Die zweite Schutzstufe.',
    'field.motorMaxTemp': 'Motor: Stopp ab',
    'fieldHelp.motorMaxTemp':
        'Bei dieser Temperatur bekommt der Motor keine Leistung.',
    'field.controllerTempLimit': 'Controller: Leistung verringern ab',
    'fieldHelp.controllerTempLimit':
        'Der Controller stoppt ganz bei 20 °C (36 °F) darüber.',
    'field.regenerativeBrakingEBS': 'Rekuperation (EBS)',
    'fieldHelp.regenerativeBrakingEBS':
        'Wie stark der Motor bremst und den Akku lädt. 0 ist aus, für Akkus, die nicht auf diese Weise geladen werden können.',
    'field.lowBrake': 'Low-Bremse',
    'fieldHelp.lowBrake':
        'Die chinesische Bezeichnung ist „Low-Bremse aktivieren“. Das ist ein Bremsschalter, der gegen Masse schaltet. Andere Versionen nennen das „Motor noise reduction“ (Geräuschminderung des Motors) und sagen, dass sich der Motor bei hoher Geschwindigkeit zu schnell dreht, wenn die Feldschwächungs-Kompensation nicht um 25 erhöht wird.',
    'field.speedometerOutputOneLin': 'Tachosignal',
    'fieldHelp.speedometerOutputOneLin':
        'Was das Display braucht. Die Funktion eines Ports muss dazu passen. Die Sondors Metacycle verwendet das Eindraht-Signal.',
    'field.speedometerAdjustment': 'Tachokorrektur',
    'fieldHelp.speedometerAdjustment':
        'Korrigiert die Geschwindigkeit auf dem Display. Das ist die echte Geschwindigkeit geteilt durch die angezeigte Geschwindigkeit, mal 16384.',

    // Ports
    'ports.intro':
        'Was jeder Pin des Controllers tut. Benutzte stehen zuerst. Tippen Sie auf den Namen eines Pins oder einer Einstellung, um zu sehen, was er oder sie bewirkt. Ihre Änderungen bleiben in der App, bis Sie sie in den Controller schreiben oder als Datei speichern.',
    'portPart.Fud': 'Variante',
    'portPartHelp.Fud':
        'Manche Funktionen haben Varianten. Die Originalsoftware nennt sie nur F, U und D. Beim Hall-Tachoausgang steht F für eine Zahl und U für die Geschwindigkeit.',
    'portPart.Io': 'Richtung',
    'portPartHelp.Io':
        'Ob der Controller diesen Pin liest oder ansteuert. Das muss zur Funktion passen.',
    'portPart.La': 'Anderer aktiver Pegel',
    'portPartHelp.La':
        'Kehrt um, welche Spannung die Funktion einschaltet. Die Originalsoftware nennt das LA.',
    'portPart.Program': 'Funktion',
    'portPartHelp.Program':
        'Wofür dieser Pin ist. Das muss zu dem passen, was daran angeschlossen ist, und zu anderen Einstellungen, die zu der Funktion gehören.',
    'portPart.Sw': 'Taster',
    'portPartHelp.Sw':
        'Für eine Taste, die zurückspringt, statt eines Schalters. Die Originalsoftware nennt das SW.',
    'portPartOriginal.Fud': 'Page 5, F/U/D',
    'portPartOriginal.Io': 'Page 5, IO',
    'portPartOriginal.La': 'Page 5, LA',
    'portPartOriginal.Program': 'Page 5, {number}: {name}',
    'portPartOriginal.Sw': 'Page 5, SW',
    'ports.activeLevel': 'anderer aktiver Pegel (LA)',
    'ports.input': 'Eingang',
    'ports.momentary': 'Taster (SW)',
    'ports.output': 'Ausgang (IO)',
    'ports.unknown': 'Unbekannte Funktion ({number})',
    'ports.unknownGroup': 'Unbekannte Funktionen',
    'ports.variant': 'Variante {mode}',
    'portFunction.0': 'Nicht benutzt',
    'portFunction.1': 'Schalter für niedrige Geschwindigkeit',
    'portFunction.2': 'Leuchte für Stufe Niedrig',
    'portFunction.3': 'Leuchte für Stufe Mittel',
    'portFunction.4': 'Leuchte für Stufe Hoch',
    'portFunction.5': 'Schalter für hohe Geschwindigkeit',
    'portFunction.6': 'Fahrstufen-Taste',
    'portFunction.7': 'Diebstahlschutz',
    'portFunction.8': 'Notlauf',
    'portFunction.9': 'Rückwärts',
    'portFunction.10': 'Eindraht-Display',
    'portFunction.11': 'Seitenständer',
    'portFunction.12': 'Hall-Tachoausgang',
    'portFunction.13': 'Sanftanlauf',
    'portFunction.14': 'Tempomat-Taste',
    'portFunction.15': 'Bremse, high-aktiv',
    'portFunction.16': 'Parken',
    'portFunction.17': 'Sportmodus',
    'portFunction.19': 'Not-Aus (sicherer Start in manchen Versionen)',
    'portFunction.23': 'Geschwindigkeitsbegrenzer',
    'portFunction.24': 'Elektronisches Bremsen ein oder aus',
    'portFunction.25': 'Tempomat und Notlauf',
    'portFunction.26': 'Fahrstufen und Notlauf',
    'portFunction.27': 'Bremse, low-aktiv',
    'portFunction.29': 'Parken und Notlauf',
    'portFunction.30': 'Rückwärts, solange gedrückt',
    'portFunction.31': 'Bergabfahrhilfe aus',
    'portFunction.32': 'Spannungsauswahl',
    'portFunction.33': 'Automatischer Tempomat',
    'portFunction.34': 'Fahren-Taste',
    'portFunction.35': 'Rückwärts-Taste',
    'portFunction.36': 'Elektronische Bremssteuerung',
    'portFunction.37': 'Motortemperatursensor KTY83-122',
    'portFunction.38': 'Vorladung',
    'portFunction.39': 'Hauptrelais',
    'portFunction.46': 'Zwei Fahrstufen',
    'portFunction.47': 'Vier Fahrstufen',
    'portFunction.49': 'Gasgriff freigeben',
    'portFunction.50': 'Ausrollen freigeben',
    'portFunction.51': 'Motortemperatursensor KTY84-150',
    'portFunction.52': 'Motortemperatursensor MF52-103 (B3380)',
    'portFunction.53': 'Fahrstufe höher',
    'portFunction.54': 'Fahrstufe niedriger',
    'portFunction.55': 'Parken, kann sich von selbst ein- oder ausschalten',
    'portFunction.56': 'Blei- oder Lithium-Akku',
    'portFunction.58': 'Tempomat und Rückwärts',
    'portFunction.60': 'Sitzschalter',
    'portFunction.61': 'Lüfter',
    'portFunction.65': 'Traktionskontrolle aus',
    // Only names in the original software say what these do, except for
    // self-learning, which has a manual. Some versions have them in Chinese,
    // and those don't always agree with the others.
    'portFunction.21': 'Selbstlernen, der Motor kann sich drehen',
    'portFunction.40': 'Bremse, high-aktiv (plus)',
    'portFunction.41': 'Bremse, low-aktiv (plus)',
    'portFunction.42': 'Drehrichtung des Motors (+180° in manchen Versionen)',
    'portFunction.44':
        'Drehrichtung des Motors (120, oder 120N in manchen Versionen)',
    'portFunction.45':
        'Drehrichtung des Motors (60, oder 120P in manchen Versionen)',
    'portFunction.57': 'Parkhalte-Erkennung',
    'portFunction.63': 'Gas über CAN',
    'portFunction.64': 'Parken, Rückwärts, Tempomat und Notlauf',
    'portFunction.66': 'Parken, Rückwärts, Fahrstufen und Notlauf',
    'portFunction.67': 'Schlüsselverriegelung',
    // It isn't known what these do. The number is the one in the original
    // software, which counts from 1. Its name is shown below this.
    'portFunction.18': 'Unbekannte Funktion (19)',
    'portFunction.20': 'Unbekannte Funktion (21)',
    'portFunction.22': 'Unbekannte Funktion (23)',
    'portFunction.28': 'Unbekannte Funktion (29)',
    'portFunction.43': 'Unbekannte Funktion (44)',
    'portFunction.48': 'Unbekannte Funktion (49)',
    'portFunction.59': 'Unbekannte Funktion (60)',
    'portFunction.62': 'Unbekannte Funktion (63)',
    'portFunction.70': 'Unbekannte Funktion (71)',
    'portFunction.71': 'Unbekannte Funktion (72)',
    'portFunction.72': 'Unbekannte Funktion (73)',
    'portFunction.73': 'Unbekannte Funktion (74)',
    'portFunction.74': 'Unbekannte Funktion (75)',
    'portFunction.118': 'Unbekannte Funktion (119)',
    'portFunction.119': 'Unbekannte Funktion (120)',
    // The CAN ID of the controller
    'portFunction.120': 'CAN-ID H',
    'portFunction.121': 'CAN-ID G',
    'portFunction.122': 'CAN-ID F',
    'portFunction.123': 'CAN-ID E',
    'portFunction.124': 'CAN-ID D',
    'portFunction.125': 'CAN-ID C',
    'portFunction.126': 'CAN-ID B',
    'portFunction.127': 'CAN-ID A',

    // Dangerous
    'dangerous.intro':
        'Diese können ein Fahrzeug in Bewegung setzen oder dazu führen, dass ein Controller nicht mehr funktioniert. Sie brauchen eine Bestätigung und noch eine, bevor sie in den Controller geschrieben werden.',
    'dangerous.canId': 'CAN-ID',
    'dangerous.canIdHelp':
        'Um das zu ändern, wählen Sie auf dem Tab „Ports“ die Funktion eines Ports. Der Controller hört wahrscheinlich auf eine von acht CAN-IDs. Ein Port mit einer Funktion von „CAN-ID A“ bis „CAN-ID H“ wählt sie wahrscheinlich aus. Wenn sich das ändert, erreicht ein Programm, das die alte ID verwendet, den Controller möglicherweise nicht mehr, und das sieht aus, als wäre er defekt.',
    'dangerous.canIdNone':
        'Kein Port wählt eine aus, daher ist es wahrscheinlich die Standard-ID (A).',
    'dangerous.canIdPort': 'ausgewählt von Port {name}',
    'dangerous.remote': 'Fernsteuerung',
    'dangerous.remoteHelp':
        'Die Software steuert Gas und Fahrstufen anstelle des Fahrers. Der Motor kann sich drehen.',
    'dangerous.firmware': 'Firmware aufspielen',
    'dangerous.firmwareHelp':
        'Ersetzt die Software im Controller. Das bleibt nicht verfügbar, bis bekannt ist, wie man den Controller nach einem fehlgeschlagenen Aufspielen wiederherstellt.',
    'dangerous.unavailable': 'Noch nicht verfügbar',
};
