import type { LanguageData } from '../../i18n/languages';

// The German texts of en-us-controller.ts, in the same order
export const deController: LanguageData = {
    'controller.title': 'Controller',
    'controller.original': 'Originalsoftware:',
    'controller.raw': 'Gespeichert als',
    'controller.unknownValue': 'Unbekannt',

    // What the connection is doing. These are in the header, so keep them short.
    'state.notConnected': 'Offline',
    'state.connecting': 'Verbindet…',
    'state.reconnecting': 'Verbindet neu…',
    'state.reading': 'Liest…',
    'state.searching': 'Sucht…',
    'state.noAnswer': 'Keine Antwort?',
    'state.live': 'Live',
    'state.paused': 'Pausiert',
    'state.writing': 'Schreibt…',
    'state.comparing': 'Vergleicht…',
    'state.remote': 'Fernsteuerung…',
    'state.updating': 'Update läuft…',
    'state.restarting': 'Neustart…',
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
    'action.moveChannel': 'Auf Kanal A umstellen',
    'action.restartAdapter': 'Adapter neu starten',
    'action.showFaults': 'Anzeigen',
    'action.showUnlock': 'Entsperren',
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
    'edit.unlimited': 'Die Grenzen sind nicht bekannt.',
    'edit.was': 'Geändert, war {value}',
    'ports.outputRisk':
        '„Ausgang“ an einem Pin mit einem Schalter oder einem Sensor kann den Controller beschädigen.',
    'info.start': 'Wie fange ich an?',
    'info.more': 'Was bedeutet das?',
    'info.plain': 'Was es bewirkt',
    'info.careful': 'Was es bewirkt, und die Risiken',
    'careful.any': 'Risiko',
    'careful.higher': 'Risiko bei höheren Werten',
    'careful.lower': 'Risiko bei niedrigeren Werten',
    'careful.on': 'Risiko beim Einschalten',
    'careful.off': 'Risiko beim Ausschalten',

    // The list of all changes
    'changes.back': 'Zurück zu den Einstellungen',
    'changes.dangerous': 'Gefährlich.',
    'changes.discard': 'Alle verwerfen',
    'changes.discardQuestion':
        'Alle Änderungen verwerfen und zu den Einstellungen zurückgehen, die gelesen oder geöffnet wurden?',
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
        'Bisher nur in der App. Die nächste Seite bittet Sie um eine Bestätigung, bevor geschrieben wird.',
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
    'write.paused':
        'Die Livedaten sind angehalten, daher werden die Einstellungen nicht gelesen. Starten Sie sie, um fortzufahren.',
    'write.source': 'Von einem Controller mit: {source}',
    'write.summary':
        '{count}. Kästchen zum Ankreuzen in dieser Liste: {needed}.',
    'write.allKnown':
        'Alle Einstellungen werden gesendet. Verglichen mit dem, was von diesem Controller gelesen wurde ({time}): {changes}',
    'write.allUnknown':
        'Alle Einstellungen werden gesendet. Was sich ändert, ist nicht bekannt',
    'write.allUnknownEdited':
        'Alle Einstellungen werden gesendet. Was sich ändert, ist nicht bekannt. Ihre eigenen Änderungen: {changes}',
    'write.offline': 'Verbinden Sie sich zuerst mit dem Controller.',
    'write.repairLink': 'Warum ein Controller keine Einstellungen behält',
    'write.cannot.fromCan':
        'Diese Einstellungen, oder was über diesen Controller bekannt ist, wurden über den CAN-Bus gelesen. Dort lassen sich nicht alle Zahlen lesen, daher können diese Einstellungen nur in einen Controller geschrieben werden, der antwortet.',
    'write.cannot.mixed':
        'Der letzte Schreibvorgang wurde nicht bestätigt. Starten Sie zuerst den Controller neu und vergleichen Sie, wie oben beschrieben.',
    'write.cannot.noChanges': 'Es gibt keine Änderungen zum Schreiben.',
    'write.onlyLeftOut':
        'Sonst ist nichts anders. Kreuzen Sie das Kästchen oben an, um das zu schreiben.',
    'write.cannot.noController':
        'Die Einstellungen des Controllers sind noch nicht bekannt. Sie werden gelesen, sobald er antwortet.',
    'write.cannot.noSettings': 'Es gibt keine Einstellungen zum Schreiben.',
    'write.cannot.otherModel':
        'Diese Einstellungen stammen von einem anderen Controller-Modell und können nicht in diesen geschrieben werden.',
    'write.cannot.unused':
        'Eine Eingabe kann nicht verwendet werden. Stellen Sie sie zuerst fertig oder machen Sie sie rückgängig.',
    'write.cannot.which':
        'Geben Sie zuerst oben an, welcher Controller das ist.',
    'write.calibration':
        'Auch die Kalibrierung schreiben: {fields}. Sie gehört zu einem bestimmten Controller, und diese Einstellungen können von einem anderen stammen.',
    'write.calibrationBack':
        'Auch die Kalibrierung zurückschreiben: {fields}. Sie wurde früher von diesem Controller gelesen.',
    'write.can':
        'Auch die CAN-Bus-Einstellungen schreiben: wahrscheinlich {can}. Wenn das falsch ist, erreicht möglicherweise kein CAN-Adapter mehr den Controller.',
    'write.origin.backup':
        'Früher von diesem Controller gelesen. Alle Unterschiede werden zurückgeschrieben, auch die Kalibrierung.',
    'write.origin.wanted':
        'Was dieser Controller haben sollte. Es wurde gesendet, war aber vielleicht nie im Controller.',
    'write.origin.otherBackup':
        'Vielleicht von einem anderen Controller. Kalibrierung und CAN-Bus-Einstellungen bleiben, wie sie sind, außer Sie wählen etwas anderes.',
    'write.origin.file':
        'Es ist nicht bekannt, von welchem Controller diese stammen. Kalibrierung und CAN-Bus-Einstellungen bleiben, wie sie sind, außer Sie wählen etwas anderes.',
    'write.blindOrigin.backup':
        'Vielleicht von einem anderen Controller. Alles wird gesendet, auch die Kalibrierung und die CAN-Bus-Einstellungen, die zu einem bestimmten Controller gehören.',
    'write.blindOrigin.file':
        'Es ist nicht bekannt, von welchem Controller diese stammen. Alles wird gesendet, auch die Kalibrierung und die CAN-Bus-Einstellungen, die zu einem bestimmten Controller gehören.',
    'write.edited': 'Ihre Änderung. Vorher: {value}',
    'write.unknownStays':
        'Daten ohne bekannte Bedeutung sind ebenfalls anders. Sie werden nicht geschrieben.',
    'write.unknownBlind':
        'Eine Ausnahme: Daten ohne bekannte Bedeutung werden so gesendet, wie dieser Controller sie vorher hatte, nicht wie in diesen Einstellungen.',
    'can.unknown': 'nicht bekannt, weil dieser Adapter es nicht lesen kann',
    'can.setting': 'Kanal {id}, {speed} (Nummer {raw})',
    'can.automatic': 'Kanal {id}, automatische Geschwindigkeit (Nummer {raw})',
    'write.unusual':
        'Revvia würde diesen Wert nicht zulassen oder weiß nicht, was er bewirkt. Die Datei ist möglicherweise beschädigt.',
    'write.riskAbove': 'Risiko: weiter oben erklärt.',
    'write.tick': 'Ich möchte diese Änderung',
    'write.tickField': 'Ich möchte diese Änderung: {field}',
    'write.checks': 'Vor dem Schreiben',
    'write.tickedAgain':
        'Die Einstellungen wurden noch einmal gelesen und sind gleich. Bestätigen Sie nur diese Punkte noch einmal.',
    'write.tabs':
        'Schließen Sie alle anderen Tabs und Fenster von Revvia. Sie können den Schreibvorgang stören.',
    'write.noLocks':
        'Dieser Browser kann andere Tabs von Revvia nicht daran hindern, während des Schreibvorgangs zu senden.',
    'write.prepare':
        'Parken Sie das Fahrzeug. Berühren Sie den Gasgeber nicht. Das Schreiben unterbricht den Antrieb sofort. Lassen Sie das Fahrzeug und den Adapter eingeschaltet, bis das fertig ist, bis zu einer Minute.',
    'write.missingOne': '1 Kästchen ist nicht angekreuzt.',
    'write.missingMany': '{count} Kästchen sind nicht angekreuzt.',
    'write.missingMany#count.one': '{count} Kästchen ist nicht angekreuzt.',
    'write.showMissing': 'Zum ersten gehen',
    'write.check.canSetting':
        'Das ist wahrscheinlich die CAN-Bus-Einstellung. Sie ändert sich von {from} auf {to}. Danach erreicht ein CAN-Adapter den Controller möglicherweise nicht.',
    'write.check.fault':
        'Der Controller meldet: {faults}. Er speichert die Einstellungen möglicherweise falsch oder gar nicht, oder der Motor dreht sich möglicherweise unerwartet. („Schreiben in den Speicher“ ist nach einem Schreibvorgang normal. Machen Sie zuerst einen Neustart.) Ich möchte trotzdem schreiben.',
    'write.check.backup':
        'Es gibt kein neues Backup. Was der Controller jetzt hat, kann endgültig verloren gehen.',
    'write.check.canId':
        'Ein Port wählt eine andere CAN-ID. Andere Programme und das Display erreichen den Controller danach möglicherweise nicht.',
    'write.check.learning':
        'Selbstlernen ist eingeschaltet, daher kann sich der Motor beim nächsten Start von selbst drehen. Der Motor ist fest montiert und kann sich frei drehen.',
    'write.check.sameInFile':
        '{values} In der Datei steht das Gleiche wie im Controller. Ich möchte das behalten.',
    'write.check.oldFunction': '{ports} Ich möchte die neuen Funktionen.',
    'write.check.otherModel':
        'Modellnummer {now} im Controller, {other} in diesen Einstellungen. Manche Software ändert unbekannte Nummern. Ich bin sicher, dass die Einstellungen für diesen Controller sind.',
    'write.check.otherModelStays':
        'Modellnummer {now} im Controller, {other} in diesen Einstellungen. Sie wird nicht geschrieben. Ich bin sicher, dass die Einstellungen für diesen Controller sind.',
    'write.oldFunction':
        '{port} war vor dem Selbstlernen „{old}“ und wird „{new}“.',
    'write.check.otherVersion':
        'Die Einstellungen stammen von einer anderen Hardware- oder Softwareversion und können hier etwas anderes bedeuten. Ich habe jede einzelne geprüft.',
    'write.check.otherVersionStays':
        'Die Einstellungen stammen von einer anderen Hardware- oder Softwareversion ({other}) und können hier etwas anderes bedeuten ({now}). Ich habe jede einzelne geprüft. Die Versionsnummern werden nicht geschrieben.',
    'write.check.sameController':
        'Diese Einstellungen stammen von genau diesem Controller, nicht nur von einem der gleichen Art. Auch die Kalibrierung wird ersetzt. Mit einer falschen misst der Controller Spannung und Strom falsch.',
    'write.check.unknown':
        'Revvia kann nicht zeigen, was sich ändert, weil es nicht weiß, was der Controller hat. Ich habe alle Einstellungen oben geprüft. Daten ohne bekannte Bedeutung werden ebenfalls gesendet und stehen nicht in der Liste.',
    'write.check.unknownBackup':
        'Revvia kann nicht zeigen, was sich ändert, weil es nicht weiß, was der Controller hat. Ich möchte alle diese Einstellungen, mit den Änderungen oben. Daten ohne bekannte Bedeutung werden ebenfalls gesendet.',
    'write.check.unknownModel':
        'Das Modell und die Versionen lassen sich über den CAN-Bus nicht lesen. Daher kann Revvia nicht prüfen, ob diese Datei für diesen Controller ist. Ich bin sicher, dass sie es ist.',
    'write.check.unknownData':
        'Daten ohne bekannte Bedeutung sind ebenfalls anders. Dieser Controller hatte sie früher so, und ich möchte sie zurück.',
    'write.saveNow': 'Jetzige Einstellungen speichern',
    'write.start': 'In den Controller schreiben',
    'write.blind': 'Schreiben, ohne vorher zu lesen',
    'write.blindTitle': 'Schreiben, ohne vorher zu lesen',
    'write.showForm': 'Andere Änderungen zum Schreiben anzeigen',
    'write.blindHelp':
        'Nur für einen Controller, der nie antwortet. Alle Einstellungen werden gesendet, nicht nur die Änderungen, und es gibt kein Backup. Wenn er doch antwortet, wird nichts geschrieben.',
    'write.blindOpen':
        'Öffnen Sie eine Einstellungsdatei oder ein Backup vom Ende dieser Seite.',
    'write.blindList':
        'Wenn Sie nichts öffnen, werden die Einstellungen unten gesendet.',
    'write.notBlind': 'Das nicht tun',
    'write.silentTitle': 'Der Controller antwortet nicht',
    'write.silent':
        'Wenn „Erneut versuchen“ nicht hilft, können Sie schreiben, ohne vorher zu lesen.',
    'write.silentRestart':
        'Das ist normal, solange das Fahrzeug aus ist. Schalten Sie es wieder ein, und Revvia macht von selbst weiter. Wenn nicht, drücken Sie „Erneut versuchen“. Nur wenn auch das nicht hilft, schreiben Sie, ohne vorher zu lesen.',
    'write.unreadable.title':
        'Etwas, das hier gespeichert ist, kann nicht gelesen werden',
    'write.unreadable.some':
        'Einige gespeicherte Daten über einen Schreibvorgang oder ein Backup können nicht gelesen werden. Sie sind möglicherweise beschädigt, und es kann um ein ungelöstes Problem gehen. Sie bleiben, wie sie sind.',
    'write.unreadable.all':
        'Die gespeicherten Daten über Schreibvorgänge und Backups können nicht gelesen werden, daher kann jetzt nichts geschrieben werden. Sie sind möglicherweise beschädigt oder von einer neueren Version, und es kann um ein ungelöstes Problem gehen. Sie bleiben, wie sie sind. Laden Sie diese Seite neu, um nach einer neueren Version zu suchen.',
    'write.unreadable.action': 'Beiseitelegen',
    'write.unreadable.question':
        'Revvia startet ohne diese Daten und warnt nicht vor dem, was darin steht. Sie werden nicht gelöscht, nur unter einem anderen Namen gespeichert.',
    'write.everything': 'Alle Einstellungen werden ersetzt',
    'write.factory.title':
        'Schreiben, obwohl es möglicherweise nicht gespeichert wird?',
    'write.factory.question':
        'Die Nummer 15 als Marke ist ein Werksmodus. In Firmware 94 und manchen anderen gilt das auch für eine Unterspannung von genau 2,1 V. In den meisten Versionen ist das der echte Grenzwert, der den Akku kaum schützt.\n\nIm Werksmodus speichert ein Schreibvorgang keine der Einstellungen, nur das Modell und verborgene Obergrenzen, die niemand lesen kann. Nach einem Neustart sind die alten Einstellungen wieder da. Wenn der Controller die 15 behält, scheint er schreibgeschützt zu sein.\n\nUm das zu vermeiden, brechen Sie ab und ändern Sie diesen Wert.',
    'write.factory.action': 'Trotzdem schreiben',
    'write.factory.sent':
        'Die Nummer 15 als Marke ist ein Werksmodus, der keine der Einstellungen speichert. In manchen Versionen bewirkt eine Unterspannung von genau 2,1 V dasselbe. In anderen ist sie der echte Grenzwert, der den Akku kaum schützt. Nur ein Neustart zeigt, was davon zutrifft.',
    'write.learningNote':
        '⚠ Selbstlernen ist eingeschaltet. Der Motor kann sich beim nächsten Start von selbst drehen.',
    'write.phase.reading': 'Controller wird gelesen und geprüft',
    'write.phase.comparing': 'Lesen und Vergleichen',
    'write.phase.restarting': 'Controller wird neu gestartet',
    'write.phase.sending': 'Schreiben',
    'write.phase.verifying': 'Zurücklesen und Vergleichen',
    'write.attempt':
        'Versuch {count} von {total}. Das kann bis zu einer halben Minute dauern.',
    'write.keepOpen':
        'Schalten Sie das Fahrzeug nicht aus, stecken Sie nichts ab und schließen Sie diese Seite nicht.',
    'write.phaseCompare': 'Im Controller wird nichts geändert.',
    'write.pages': 'Gesendete Teile: {count} von {total}.',
    'write.interrupted':
        'Unterbrochen nach {count} von {total} Teilen. Die Änderungen sind da, aber nur ein Neustart zeigt, ob sie bleiben.',
    'write.interrupted#total.one':
        'Unterbrochen nach {count} von {total} Teil. Die Änderungen sind da, aber nur ein Neustart zeigt, ob sie bleiben.',
    'write.failed.interrupted': 'Der Schreibvorgang wurde unterbrochen',
    'write.failed.refused': 'Diesmal wurde nichts gesendet',
    'write.failed.compare': 'Das Vergleichen hat nicht funktioniert',
    'write.failed.restart': 'Der Neustart wurde nicht bestätigt',
    'write.failed.notRestarted': 'Der Controller wurde nicht neu gestartet',
    'write.after.title': 'Die Einstellungen wurden gesendet. Was nun?',
    'write.after.note':
        '„Neustart“ unterbricht den Antrieb und vergleicht dann. Nur das zeigt, ob die Einstellungen bleiben. „Prüfen“ vergleicht ohne einen Neustart.',
    'write.restart.title': 'Den Controller neu starten?',
    'write.restart.note':
        'Das unterbricht den Antrieb für ein paar Sekunden und vergleicht dann die Einstellungen. Berühren Sie den Gasgeber nicht.',
    'write.after.restart': 'Neustart',
    'write.after.check': 'Prüfen',
    'write.after.done': 'Fertig',
    'write.notCompared':
        'Was der Controller hat, ist immer noch nicht besser bekannt als vorher. Prüfen Sie die Verbindung und vergleichen Sie noch einmal.',
    'write.earlier': 'Zuletzt verglichen: {time}',
    'write.earlier.details':
        'Dieser Vergleich sagt nicht, was der Controller jetzt hat.',
    'write.earlier.different':
        'Seit diesem Vergleich hat Revvia andere Einstellungen von einem Controller gelesen, daher stimmt er möglicherweise nicht mehr.',
    'write.otherOpenTitle': 'Ein anderes Problem ist nicht gelöst',
    'write.otherOpen':
        'Ein Controller hat noch ein Problem von einem anderen Schreibvorgang.',
    'write.showOther': 'Dieses anzeigen',
    'write.which':
        'Revvia hat in einen Controller geschrieben ({time}): {what}. Ist das derselbe? Und wurde er seit diesem Zeitpunkt aus- und wieder eingeschaltet: {since}?',
    'write.whichSilent':
        'Revvia hat in einen Controller geschrieben ({time}): {what}. Ist das derselbe?',
    'write.whichDifferent':
        'Die Einstellungen sind nicht die, die Revvia zu diesem Zeitpunkt kannte: {since}.',
    'write.whichTitle': 'Welcher Controller ist das?',
    'write.whichHelp':
        'Revvia kann zwei der gleichen Art nicht unterscheiden. Wenn Sie fälschlich „Derselbe“ wählen, bietet es Einstellungen des anderen an. Wenn Sie nicht sicher sind, finden Sie es zuerst heraus.',
    'write.whichOff':
        'Nicht sicher, ob er aus war? Sagen Sie, dass er es nicht war. Sie können ihn später aus- und wieder einschalten.',
    'write.isSame': 'Derselbe',
    'write.isSameOff': 'Derselbe, er war aus',
    'write.isSameOn': 'Derselbe, er war nicht aus',
    'write.isAnother': 'Ein anderer',
    'write.notConnected':
        'Hier geht es nicht um den Controller, der jetzt verbunden ist.',
    'write.notStored':
        'Das konnte nicht auf diesem Gerät gespeichert werden und geht verloren, wenn diese Seite geschlossen oder neu geladen wird. Schaffen Sie freien Speicherplatz oder verlassen Sie das private Fenster.',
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
    'write.verdict.mixed':
        'Starten Sie den Controller neu, bevor Sie etwas anderes tun',
    'write.verdict.failed':
        'Der Controller hat die Einstellungen möglicherweise nicht gespeichert',
    'write.verdict.old': 'Der Controller hat noch die alten Einstellungen',
    'write.verdict.lost': 'Der Controller hat wieder die alten Einstellungen',
    'write.verdict.partly': 'Nicht alles ist, wie es sein sollte',
    'write.verdict.unchecked':
        'Die Einstellungen wurden zurückgelesen, aber eine Prüfung fehlt',
    'write.verdict.unproven': 'Die Einstellungen sind im Controller',
    'write.verdict.unknown':
        'Es ist nicht bekannt, was der Controller jetzt hat',
    'write.stored.details':
        'Zweimal zurückgelesen. Alles ist, wie es sein sollte.',
    'write.stored.unproven':
        'Vor einem Neustart kann der Controller anzeigen, was gesendet wurde, ohne es gespeichert zu haben. Nur ein Neustart zeigt, ob die Einstellungen bleiben.',
    'write.stored.others':
        'Zweimal zurückgelesen. Alles andere ist, wie es sein sollte.',
    'write.otherData.details':
        'Zweimal zurückgelesen. Jede Einstellung mit bekannter Bedeutung ist, wie sie sein sollte, aber etwas anderes weicht ab:',
    'write.otherData.meaning':
        'Es ist nicht bekannt, was das bewirkt. Andere haben das nach einem Schreibvorgang gesehen, der funktioniert hat, es kann also normal sein.',
    'write.accepted.details':
        'Sie haben gewählt, das zu behalten, was der Controller hat, nicht das, was gesendet wurde: {fields}.',
    'write.left.details':
        'Nicht geschrieben. Der Controller hat noch: {fields}.',
    'write.memory.details':
        'Zurückgelesen, und wie sie sein sollten. Der Controller meldet außerdem Fehler 9, „Schreiben in den Speicher“, was bis zu einem Neustart normal sein kann. Nur der Neustart zeigt, ob die Einstellungen gespeichert wurden.',
    'write.mixed.details':
        'Der Controller hat diesen Schreibvorgang nicht bestätigt. Bis zu einem Neustart kann er eine Mischung aus alten und neuen Einstellungen anzeigen, daher kann vorher nichts geschrieben werden.',
    'write.waits':
        'Nicht alles ist so, wie es gesendet wurde. Vor einem Neustart sagt das nichts darüber, was gespeichert wurde.',
    'write.fault9':
        'Fehler 9, „Schreiben in den Speicher“, ist zwischen einem Schreibvorgang und einem Neustart normal. Er sagt nichts darüber, ob die Einstellungen gespeichert wurden.',
    'write.failed.details':
        'Fehler 9, „Schreiben in den Speicher“, ist nach einem Neustart immer noch da. Das ist nicht zu erwarten. Vielleicht stimmt etwas mit den gespeicherten Einstellungen nicht.',
    'write.kept.details':
        'Verglichen um {time}, nach einem Neustart des Controllers. Alles ist, wie es sein sollte.',
    'write.learned.details': 'Das Selbstlernen hat diese ermittelt: {values}.',
    'write.old.details':
        'Zweimal zurückgelesen. Das sind die letzten Einstellungen, die richtig waren, von vor diesem Schreibvorgang oder vor einem früheren, der schiefging.',
    'write.old.kept':
        'Nach einem Neustart des Controllers gelesen. Das sind die letzten Einstellungen, die richtig waren.',
    'write.old.waits':
        'Die Änderungen sind nicht da. Nur ein Neustart zeigt, was gespeichert wurde.',
    'write.old.refused':
        'Alles wurde gesendet, aber die Änderungen sind nicht da. Manche Controller lassen keine Änderungen zu.',
    'write.old.interrupted':
        'Der Schreibvorgang wurde unterbrochen, und nichts davon ist da.',
    'write.old.lost':
        'Die neuen Einstellungen waren nach dem Schreibvorgang da, aber der Controller hat sie nicht behalten.',
    'write.count': 'Wie gesendet: {count} von {total}.',
    'write.stillOld': '{field}: noch {now}. Es sollte {wanted} sein.',
    'write.isOther': '{field}: jetzt {now}. Es sollte {wanted} sein.',
    'write.alsoOther': 'Ebenfalls anders: {fields}.',
    'write.canOther':
        'Wahrscheinlich die CAN-Bus-Einstellungen: jetzt {now}. Es sollte {wanted} sein.',
    'write.noMemoryState':
        'Der Controller hat nicht gemeldet, ob er einen Fehler hat.',
    'write.notConfirmed':
        'Der Controller hat nicht bestätigt, dass er sie empfangen hat. Das kann bei dieser Version normal sein. Prüfen Sie nach einem Neustart noch einmal.',
    'write.otherBytes':
        'Daten ohne bekannte Bedeutung haben sich geändert, an: {bytes}.',
    'write.unknown.details':
        'Die Einstellungen wurden gesendet, konnten aber nicht zurückgelesen werden. Der Controller kann alle, einige oder keine davon haben.',
    'write.unknown.blind':
        'Alles wurde gesendet, aber der Controller hat nicht geantwortet. Das ist bis zu einem Neustart normal.',
    'write.others':
        'Wenn das nicht funktioniert oder nicht das ist, was Sie möchten:',
    'write.step.doNotDrive':
        'Benutzen Sie das Fahrzeug nicht, bis das gelöst ist.',
    'write.step.doNotDriveThat':
        'Benutzen Sie das betreffende Fahrzeug nicht, bis das gelöst ist.',
    'write.step.keepOn':
        'Wenn Sie können, lassen Sie das Fahrzeug vorerst eingeschaltet.',
    'write.step.connect':
        'Prüfen Sie die Stecker und verbinden Sie sich noch einmal.',
    'write.step.compare': 'Lesen und vergleichen Sie. Das ändert nichts.',
    'write.step.compareAfter':
        'Wenn Revvia fragt, wählen Sie „Derselbe, er war aus“. Wenn es nicht fragt, benutzen Sie „War aus und an, vergleichen“.',
    'write.step.restart':
        'Schalten Sie das Fahrzeug aus, warten Sie ein paar Sekunden und schalten Sie es ein.',
    'write.step.anyway':
        'Oder benutzen Sie „Trotzdem prüfen“, wenn Ihnen eine Übereinstimmung genügt.',
    'write.step.restartButton':
        'Drücken Sie „Controller neu starten“. Revvia erledigt den Rest. Wenn das nicht funktioniert, machen Sie diese Schritte:',
    'write.step.restartNow': 'Schalten Sie das Fahrzeug aus und wieder ein.',
    'write.step.restartToUse':
        'Schalten Sie das Fahrzeug aus, warten Sie ein paar Sekunden und schalten Sie es ein. Manche Einstellungen werden möglicherweise erst danach verwendet.',
    'write.step.learning':
        '⚠ Selbstlernen ist eingeschaltet: Der Motor kann sich beim nächsten Start von selbst drehen. Montieren Sie ihn zuerst fest, oder stellen Sie das Fahrzeug auf einen Ständer, mit den Antriebsrädern vom Boden abgehoben.',
    'write.step.learningRestart':
        'Schalten Sie das Fahrzeug aus, warten Sie 10 Sekunden und schalten Sie es ein. Lassen Sie den Motor fertig werden.',
    'write.step.learningPort':
        'Wenn der Motor fertig ist, stellen Sie diesen Port auf seine alte Funktion zurück und schreiben Sie das: {ports}. Schreiben Sie nicht das ganze Backup. Es würde rückgängig machen, was gelernt wurde.',
    'write.step.checkAgain':
        'Wenn Revvia fragt, wählen Sie „Derselbe, er war aus“. Wenn es nicht fragt, benutzen Sie „War aus und an, vergleichen“. Nur das zeigt, dass die Einstellungen behalten wurden.',
    'write.step.checkMemory':
        'Wenn Revvia fragt, wählen Sie „Derselbe, er war aus“. Wenn es nicht fragt, benutzen Sie „War aus und an, vergleichen“.',
    'write.step.checkOld':
        'Wenn Revvia fragt, wählen Sie „Derselbe, er war aus“. Wenn es nicht fragt, benutzen Sie „War aus und an, vergleichen“. Nur das zeigt, dass die alten Einstellungen bleiben.',
    'write.step.canId':
        'Keine Antwort nach dem Start? Die CAN-ID oder die CAN-Bus-Einstellungen sind jetzt möglicherweise anders. Drücken Sie „Erneut versuchen“, dann sucht Revvia auch nach anderen CAN-IDs. Wenn das nicht hilft, benutzen Sie den seriellen Anschluss, oder schreiben Sie die alten Einstellungen, ohne vorher zu lesen.',
    'write.step.power':
        'Wenn der Controller nicht antwortet, schalten Sie das Fahrzeug aus, warten Sie 10 Sekunden, schalten Sie es ein und verbinden Sie sich noch einmal.',
    'write.step.oldAgain':
        'Der Controller hat die Einstellungen von vorher und nichts von dem, was seitdem gesendet wurde. Sie können es noch einmal versuchen.',
    'write.step.tryAgain':
        'Um es noch einmal zu versuchen, benutzen Sie „Soll-Einstellungen öffnen“ und schreiben Sie diese.',
    'write.step.memoryStays':
        'Bis dahin weiß niemand, ob die Einstellungen bleiben. Wenn der Fehler nach dem Neustart noch da ist, stimmt vielleicht etwas mit den gespeicherten Einstellungen nicht.',
    'write.step.repair':
        'Der Controller muss möglicherweise repariert werden. Sie können ihn neu starten und noch einmal vergleichen.',
    'write.step.accept':
        'Wenn er diese Werte nie annimmt oder Sie sie mit anderer Software geändert haben, können Sie behalten, was der Controller hat.',
    'write.step.keep':
        'Revvia kann nicht schreiben, was noch anders ist. Sie können behalten, was der Controller hat.',
    'write.step.keepOther':
        'Wenn der Unterschied bleibt und alles funktioniert, benutzen Sie „Werte im Controller behalten“. Dann warnt Revvia nicht mehr.',
    'write.step.report':
        'Speichern Sie den Problembericht und bitten Sie damit um Hilfe.',
    'write.step.wrongOne':
        'Wenn das doch ein anderer Controller ist, schreiben Sie nicht in ihn. Verbinden Sie sich noch einmal und wählen Sie „Ein anderer“.',
    'write.step.model':
        'Revvia schreibt nach dem Lesen nie die Modellnummer. Die Originalsoftware ändert eine unbekannte in 5, und dann bleibt sie so.',
    'write.step.maybeLearned':
        'Wenn der Motor seit dem Schreibvorgang sein Selbstlernen durchgeführt hat, benutzen Sie „Werte im Controller behalten“. Wenn nicht, hat der Controller nicht behalten, was gesendet wurde: Benutzen Sie „Soll-Einstellungen öffnen“ und schreiben Sie diese.',
    'write.step.writeAgain':
        'Benutzen Sie „Soll-Einstellungen öffnen“ und schreiben Sie diese.',
    'write.step.stop':
        'Schreiben Sie nicht noch einmal dasselbe, denn es hat nicht funktioniert. Speichern Sie den Problembericht und bitten Sie damit um Hilfe.',
    'write.step.factory':
        'Schreiben Sie nicht noch einmal dasselbe. In einem Werksmodus speichert ein Schreibvorgang keine der Einstellungen, nur verborgene Obergrenzen. Die Nummer 15 als Marke kann ihn starten, und in manchen Versionen eine Unterspannung von genau 2,1 V. Der Link unten erklärt den Ausweg.',
    'write.step.limited':
        'Schreiben Sie nicht noch einmal dasselbe. Der Controller hat den Wert möglicherweise auf eine verborgene Grenze gesenkt, die Revvia nicht lesen oder ändern kann. Speichern Sie den Problembericht, oder machen Sie mit dem niedrigeren Wert weiter.',
    'write.step.restore':
        'Um zurückzugehen, benutzen Sie „Vorherige Einstellungen öffnen“ und schreiben Sie diese.',
    'write.step.noBackup':
        'Dieser Schreibvorgang hat kein Backup. Um zurückzugehen, öffnen Sie eine Einstellungsdatei und schreiben Sie sie.',
    'write.step.connectThat':
        'Verbinden Sie den Controller, in den geschrieben wurde, und sagen Sie, dass es derselbe ist. Dann wird er verglichen.',
    'write.step.blind':
        'Wenn der Controller nie antwortet, öffnen Sie Einstellungen mit den Schaltflächen unten und schreiben Sie sie, ohne vorher zu lesen. Das wird angeboten, solange er verbunden ist und nicht antwortet.',
    'write.step.blindHelp':
        'Benutzen Sie den seriellen Anschluss des Controllers, oder speichern Sie unten den Problembericht und bitten Sie um Hilfe.',
    'write.button.compare': 'Lesen und vergleichen',
    'write.button.connect': 'Verbinden',
    'write.button.isSame': 'Es ist doch derselbe',
    'write.button.report': 'Problembericht speichern',
    'write.button.restart': 'Controller neu starten',
    'write.button.restarted': 'War aus und an, vergleichen',
    'write.button.accept': 'Werte im Controller behalten',
    'write.button.anyway': 'Trotzdem prüfen',
    'write.button.base': 'Vorherige Einstellungen öffnen',
    'write.button.wanted': 'Soll-Einstellungen öffnen',
    'write.button.close': 'Diese Meldung schließen',
    'write.closeTitle': 'Diese Warnung schließen?',
    'write.closeQuestion':
        'Es ist nicht gelöst, und Revvia wird Sie nicht noch einmal erinnern. Es fragt nur vor dem nächsten Schreibvorgang, welcher Controller es ist.',
    'write.closeAction': 'Warnung schließen',
    'write.acceptTitle': 'Werte im Controller behalten?',
    'write.acceptQuestion':
        'Revvia nimmt diese Werte als richtig an und warnt nicht mehr.',
    'write.backups': 'Backups auf diesem Gerät',
    'write.backupsHelp':
        'Von vor jedem der letzten 20 Schreibvorgänge. Wenn die Daten dieser Seite gelöscht werden, sind auch sie weg.',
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
        'Zu viel Akkustrom, auch beim Laden durch Bremsen, kann den Controller durchbrennen lassen. Die Schutzschaltung des Akkus kann auch während der Fahrt den Strom abschalten.',
    'risk.brakeSwitch':
        'Wenn das nicht zum Bremsschalter passt, zieht der Motor möglicherweise weiter, während Sie bremsen. In anderen Versionen ist das die Geräuschminderung des Motors, und der Motor dreht sich bei hoher Geschwindigkeit möglicherweise zu schnell.',
    'risk.calibration':
        'Mit einer falschen Zahl schützen die Grenzwerte für Spannung und Strom den Akku und den Controller möglicherweise nicht. Die Handbücher sehen keinen Grund, das zu ändern.',
    'risk.canId':
        'Das ändert wahrscheinlich die CAN-ID des Controllers. Andere Programme und das Display erreichen ihn dann möglicherweise nicht mehr.',
    'risk.directionPort':
        'Dem Namen nach ändert das die Drehrichtung des Motors, vielleicht um einen Winkel. Wenn es nicht passt, kann der Motor rütteln, sich in die falsche Richtung drehen oder durchgehen, vielleicht auch während der Fahrt.',
    'risk.fluxWeakening':
        'Zu viel kann die Magnete des Motors dauerhaft schwächen und den Controller durchbrennen lassen.',
    'risk.interlockPort':
        'Dem Namen nach hält das den Motor zu bestimmten Zeiten an, zum Beispiel im Parkmodus oder bei leerem Sitz. Ohne das oder mit einem falschen Signal kann der Motor unerwartet laufen.',
    'risk.limpHomePort':
        'Solange dies eingeschaltet ist, kann das Fahrzeug ohne den Gasgeber fahren, vorwärts oder rückwärts. Meist ist dafür zuerst ein Fehler am Gasgeber oder an der Bremse nötig, aber nicht in jeder Version. Das Fahrzeug fährt möglicherweise weiter, wenn dies wieder aus ist. Halten Sie dann die Bremse gedrückt und schalten Sie das Fahrzeug aus. Probieren Sie den Notlauf nur mit vom Boden abgehobenen Antriebsrädern aus.',
    'risk.motorMatch':
        'Wenn das nicht zum Motor passt, kann er rütteln, sich in die falsche Richtung drehen oder durchgehen.',
    'risk.outputPort':
        'Der Controller steuert diesen Pin dann an, statt ihn zu lesen. Wenn ein Schalter oder ein Sensor daran angeschlossen ist, kann der Controller beschädigt werden.',
    'risk.overvoltage':
        'Wenn er zu hoch ist, können der Akku und der Controller beschädigt werden.',
    'risk.phaseCurrent':
        'Die Handbücher sagen, dass man den Phasenstrom nur senken soll. Zu viel oder zu lange überhitzt den Controller und lässt ihn durchbrennen.',
    'risk.powerPort':
        'Für das Hauptrelais oder seine Vorladung. Wenn das falsch ist, lässt sich das Fahrzeug möglicherweise nicht einschalten, verliert während der Fahrt die Stromversorgung oder beschädigt das Relais.',
    'risk.regeneration':
        'Das lädt den Akku. Wenn es zu viel ist, kann die Schutzschaltung des Akkus ihn abschalten, und der Controller kann durchbrennen.',
    'risk.reversePort':
        'Das Fahrzeug kann ohne den Gasgeber von selbst rückwärts fahren, solange dies eingeschaltet ist. Die Bremse hält es zurück. In manchen Versionen endet das möglicherweise nicht, wenn dies wieder aus ist, sondern erst, wenn das Fahrzeug ausgeschaltet wird. Probieren Sie es nur mit vom Boden abgehobenen Antriebsrädern aus.',
    'risk.reverseSpeed':
        'Ein Handbuch sagt, dass man wegen der Unfallgefahr rückwärts nicht mehr als 30 % verwenden soll.',
    'risk.safetyPort':
        'Für eine Bremse, den Seitenständer oder den Not-Aus. Wenn das falsch ist, läuft der Motor möglicherweise weiter, wenn er anhalten muss, oder die Bremse greift möglicherweise während der Fahrt.',
    'risk.secureBoot':
        'Das Fahrzeug ist möglicherweise fahrbereit, sobald es an ist, ohne den Sicherheitsschalter. Der Motor kann sich unerwartet drehen.',
    'risk.selfLearning':
        'Der Motor kann sich beim nächsten Start von selbst drehen, um seinen Winkel und seine Polpaare zu lernen. Montieren Sie ihn fest, oder stellen Sie das Fahrzeug auf einen Ständer, mit den Antriebsrädern vom Boden abgehoben. Geben Sie dem Port danach seine alte Funktion zurück. Nur manche Versionen tun das.',
    'risk.startPhaseCurrent':
        'Ein Handbuch sagt, dass der Anfahr-Phasenstrom nicht höher sein darf als der Phasenstrom-Grenzwert. Der Controller kann überhitzen und durchbrennen.',
    'risk.temperature':
        'Der Motor oder der Controller wird heißer, bevor er geschützt wird, und kann beschädigt werden.',
    'risk.temperaturePort':
        'An diesem Port ist der Motortemperatursensor. Ohne die richtige Funktion bemerkt der Controller möglicherweise nicht, dass der Motor zu heiß ist. Die Handbücher sagen, dass man das nicht ändern soll.',
    'risk.throttleEnd':
        'Volle Leistung beginnt bei dieser Spannung. Wenn sie niedriger ist, gibt schon ein leichtes Öffnen des Gasgebers möglicherweise volle Leistung.',
    'risk.throttlePort':
        'In manchen Versionen kommt das Gas damit vom CAN-Bus. Der Motor kann sich drehen, ohne dass der Gasgeber benutzt wird, oder ihm nicht folgen.',
    'risk.throttleProtect':
        'Der Controller bemerkt eine gebrochene Leitung des Gasgebers möglicherweise nicht. Der Motor könnte laufen, ohne dass der Gasgeber benutzt wird.',
    'risk.throttleStart':
        'Wenn das unter der Spannung des geschlossenen Gasgebers liegt, kann der Motor von selbst anlaufen, sobald das Fahrzeug eingeschaltet ist.',
    'risk.undervoltage':
        'Der Akku kann zu tief entladen werden. Wenn seine Schutzschaltung ihn unter Last abschaltet, kann der Controller durchbrennen.',
    'risk.weakFlux':
        'Mit einer falschen Zahl kann der Motor bei hoher Geschwindigkeit rütteln, Leistung verlieren oder zu heiß werden. Ein Handbuch sagt, dass man das nicht ändern soll. Gehen Sie in kleinen Schritten vor, und sehen Sie sich die Achsenwerte des Motors an.',
    'risk.brand':
        '15 ist keine Marke. Ein Schreibvorgang speichert dann keine der Einstellungen, nur das Modell und verborgene Obergrenzen, und der Controller scheint schreibgeschützt zu sein.',
    'risk.currentTimeOff':
        'In einer Firmwareversion gilt der Strom-Grenzwert des Sportmodus dann die ganze Zeit, in jeder Fahrstufe, statt auf den „Ladestrom-Grenzwert“ zu sinken.',
    'risk.hillDescent':
        'Ein Handbuch sagt, dass das für Radnabenmotoren nicht geeignet ist, weil sich die Motorwelle lösen kann.',
    'risk.hillHold':
        'Sie hält nicht mehr, wenn der Controller zu heiß wird, und das Fahrzeug kann wegrollen.',
    'risk.phaseTime':
        'Zu viel Strom über zu lange Zeit überhitzt den Controller und lässt ihn durchbrennen. 0 schaltet diesen Schutz aus.',
    'risk.rateOfDecline':
        'Der Motor zieht möglicherweise länger weiter, als Sie erwarten, nachdem Sie das Gas weggenommen haben.',
    'risk.speedLimitsOff':
        'Die Grenzen für Fahrstufen, Geschwindigkeitsbegrenzer, Rückwärtsfahrt und Schiebehilfe wirken nur, solange das eingeschaltet ist. Das Fahrzeug fährt möglicherweise viel schneller als erwartet, auch rückwärts.',
    'risk.startingTorque':
        'Mit mehr als 0 könnte das Fahrzeug beim Einschalten von selbst losfahren.',

    // Electrical safety. The second is next to every advice about faults
    // that is about wires, plugs or the relay. The first is above those faults.
    'safety.highVoltage':
        'Gefahr, Hochspannung: 48 bis 96 V, mehr bei vollem Akku. Ein Stromschlag oder ein Kurzschluss kann tödlich sein, auch wenn das Fahrzeug aus ist.',
    'safety.wiring': 'Hochspannung, auch wenn das Fahrzeug aus ist.',
    'notice.bridge.busFailed':
        'Es gab zu viele Fehler auf dem CAN-Bus, daher sendet der Adapter nicht mehr. Prüfen Sie die Stecker und Kabel, dann trennen und verbinden Sie neu.',
    'notice.bridge.otherAdapter':
        'Ein anderer Adapter spricht auch mit dem Controller. Trennen Sie seine Verbindung, oder ziehen Sie ihn ab.',
    'notice.bridge.pair':
        'Wenn Ihr Gerät koppeln möchte, erlauben Sie das. Ist dieser Adapter neu für dieses Gerät, oder hat er dieses Gerät vergessen? Dann entfernen Sie „Revvia CAN Bridge“ in den Bluetooth-Einstellungen dieses Geräts, falls es dort steht. Halten Sie die große Taste des Adapters 3 Sekunden lang gedrückt, bis er cyan (blaugrün) blinkt, lassen Sie sie los, und verbinden Sie innerhalb von 60 Sekunden noch einmal.',
    'notice.bridge.vehicle':
        'Der Adapter hört nichts auf dem CAN-Bus. Schalten Sie das Fahrzeug ein, und prüfen Sie die Stecker.',

    // Messages above the tabs
    'notice.cancelled':
        'Es wurde kein Adapter gewählt. Wenn er nicht in der Liste war, prüfen Sie seinen Stecker und ob er Strom hat.',
    'notice.closing': 'Die letzte Verbindung wird zuerst geschlossen.',
    'notice.connecting':
        'Verbindung wird hergestellt. Wenn der Browser eine Liste zeigt, wählen Sie Ihren Adapter.',
    'notice.file': 'Angezeigt wird die Datei {name}, nicht der Controller.',
    'notice.fileUnknown':
        'Angezeigt wird die Datei {name}. Der Controller hat möglicherweise andere Einstellungen.',
    'notice.fileSame':
        'Angezeigt wird die Datei {name}. Der Controller hat dieselben Einstellungen.',
    'notice.last':
        'Um {time} gelesen, nicht live. Der Controller kann jetzt anders sein.',
    'notice.locked':
        'Dieser Controller ist gesperrt. Mit der Nummer 15 als Marke speichert er keine der Einstellungen, die Sie schreiben.',
    'notice.channel':
        'Dieser Controller benutzt den CAN-Kanal {channel}, daher hören andere Geräte ihn möglicherweise nicht. Lassen Sie das Fahrzeug eingeschaltet, bis er wieder auf Kanal A ist.',
    'notice.noAnswer':
        'Keine Antwort vom Controller. Schalten Sie das Fahrzeug ein und prüfen Sie den Adapter.',
    'notice.noAnswerBluetooth':
        'Der übliche Bluetooth-Adapter hat keinen CAN-Bus. Er funktioniert nur am seriellen Anschluss des Controllers.',
    'notice.write.running':
        'Einstellungen werden in den Controller geschrieben. Lassen Sie das Fahrzeug eingeschaltet.',
    'notice.write.problem': 'Ein Schreibvorgang ist nicht gut ausgegangen.',
    'notice.write.compare':
        'Die neuen Einstellungen wurden noch nicht nach einem Neustart verglichen. Schalten Sie das Fahrzeug aus und wieder ein, verbinden Sie sich und vergleichen Sie.',
    'notice.write.compareOld':
        'Der Controller hat die Einstellungen von vor dem letzten Schreibvorgang. Schalten Sie das Fahrzeug aus und wieder ein, verbinden Sie sich und vergleichen Sie.',
    'notice.write.memory':
        'Nur ein Neustart zeigt, was der letzte Schreibvorgang gespeichert hat. Schalten Sie das Fahrzeug aus und wieder ein, verbinden Sie sich und vergleichen Sie.',
    'notice.write.otherData':
        'Nach dem letzten Schreibvorgang sind einige Daten ohne bekannte Bedeutung anders. Das kann normal sein.',
    'notice.write.unreadable':
        'Einige gespeicherte Daten über einen Schreibvorgang können nicht gelesen werden. Es kann um ein ungelöstes Problem gehen.',
    'notice.silent':
        'Wenn der Controller nie antwortet, können Sie auch schreiben, ohne vorher zu lesen.',
    'notice.write.learning':
        'Ein Port ist noch auf Selbstlernen eingestellt. Der Motor kann sich beim nächsten Start von selbst drehen. Stellen Sie den Port zurück, wenn das Selbstlernen fertig ist.',
    'notice.reconnecting': 'Die Verbindung ist abgebrochen. Verbindet neu ...',

    // Tabs without settings

    // What happened to changes that were not stored in the controller
    'edits.discarded':
        'Ihre Änderungen wurden verworfen, weil der Controller jetzt andere Einstellungen hat. Es kann ein anderer Controller sein. Verworfen: {fields}.',
    'edits.fileDiscarded':
        'Die Datei wurde geschlossen oder ersetzt. Verworfene Änderungen: {fields}.',
    'edits.kept':
        'Neue Verbindung, gleiche Einstellungen, daher sind Ihre Änderungen noch da: {fields}. Machen Sie sie rückgängig, wenn das ein anderer Controller ist.',
    'empty.noAnswer':
        'Es gibt nichts anzuzeigen, bis der Controller antwortet.',
    'empty.notConnected':
        'Verbinden Sie sich mit einem Controller, oder öffnen Sie eine Einstellungsdatei.',
    'empty.unsupported':
        'Dieser Browser kann sich nicht mit einem Controller verbinden, aber Sie können eine Einstellungsdatei öffnen.',
    'empty.waiting': 'Es wird auf den Controller gewartet.',

    // Times
    'time.minutes': '{count} min',
    'time.seconds': '{count} s',

    // File tab
    'file.settings': 'Einstellungen',
    'file.open': 'Einstellungsdatei öffnen',
    'file.saveSettings': 'Einstellungsdatei speichern',
    'file.changes': 'Eine gespeicherte Datei enthält {changes}.',
    'file.read': 'Neu lesen',
    'file.showFile': 'Geöffnete Datei anzeigen',
    'file.writing': 'Backups und Schreiben',
    'file.backups': 'Backups und Schreiben',
    'file.live': 'Livedaten',
    'file.liveHelp':
        'Seit die App geöffnet wurde. Geht verloren, wenn sie geschlossen wird.',
    'file.saveLive': 'Livedaten speichern (CSV)',
    'file.clearLive': 'Livedaten löschen',
    'file.clearLiveQuestion':
        'Diagramme, Statistik und Fehler löschen? Das kann nicht rückgängig gemacht werden.',
    'file.liveCleared': 'Livedaten gelöscht',
    'file.report': 'Problembericht',
    'file.reportHelp':
        'Für den Autor, wenn etwas nicht funktioniert. Er enthält Ihre Einstellungen, Adapter, Browser und Telefonmodell, auch von früheren Verbindungen. Jeder, der ihn bekommt, kann das lesen.',
    'file.saveReport': 'Problembericht speichern',
    'file.eraseReport': 'Problembericht löschen',
    'file.eraseReportQuestion':
        'Den Problembericht löschen? Ein Problem lässt sich vielleicht schwer wiederholen. Das kann nicht rückgängig gemacht werden.',
    'file.reportErased': 'Problembericht gelöscht',
    'file.saved': '{name} wurde in Ihren Downloads gespeichert',
    'file.savedChanges':
        '{name} wurde gespeichert, mit {changes}. Der Controller wurde nicht geändert.',
    'file.without':
        'Nicht in der Datei, weil es nicht verwendet werden kann: {fields}.',
    'file.unfinished':
        'Nicht in der Datei, weil es nicht fertig ist: {fields}.',
    'source.none': 'Es gibt noch keine Einstellungen zum Speichern.',
    'source.controller': 'Jetzt angezeigt: der Controller, gelesen um {time}.',
    'source.expired':
        'Jetzt angezeigt: der Controller, gelesen um {time}. Er hat seitdem nicht immer geantwortet und kann jetzt anders sein.',
    'source.file': 'Jetzt angezeigt: die Datei {name}, nicht der Controller.',
    'source.last':
        'Jetzt angezeigt: der Controller, gelesen um {time}, bevor er getrennt wurde. Nicht live.',

    // Saved settings and comparing
    'saved.title': 'Gespeicherte Einstellungen',
    'saved.link': 'Gespeicherte Einstellungen und Vergleich',
    'saved.new': 'Unter einem Namen speichern',
    'saved.name': 'Name',
    'saved.note': 'Notiz',
    'saved.save': 'Speichern',
    'saved.done': 'Gespeichert: {name}',
    'saved.withChanges': 'Enthält {changes} von Ihnen.',
    'saved.without':
        'Nicht enthalten, weil es noch nicht verwendet werden kann: {fields}.',
    'saved.noName': 'Geben Sie einen Namen ein.',
    'saved.nameTaken': 'Dieser Name wird schon verwendet.',
    'saved.failed':
        'Das konnte nicht gespeichert werden. Der Browser hat keinen Platz dafür oder erlaubt es nicht.',
    'saved.unreadable':
        'Was hier gespeichert ist, ist beschädigt oder von einer neueren Version von Revvia. Es wird nicht verändert.',
    'saved.gone': 'Diese Einstellungen wurden in einem anderen Tab gelöscht.',
    'saved.list': 'In diesem Browser gespeichert',
    'saved.none': 'Es ist noch nichts gespeichert.',
    'saved.help':
        'Wenn die Daten dieser Seite gelöscht werden, sind auch sie weg. Speichern Sie wichtige auch als Datei.',
    'saved.rename': 'Umbenennen',
    'saved.renameLabel': 'Umbenennen: {name}',
    'saved.delete': 'Löschen',
    'saved.deleteQuestion':
        'Diese gespeicherten Einstellungen löschen? Das kann nicht rückgängig gemacht werden.',
    'saved.sameAsController': 'Wie im Controller',
    'saved.different': 'Unterschiede zum Controller: {count}',
    'saved.same': 'Der Controller hat dieselben Einstellungen wie: {name}.',
    'saved.differentFrom':
        'Einstellungen des Controllers, die von „{name}“ abweichen: {count}.',
    'saved.compare': 'Vergleichen',
    'saved.compareLabel': 'Vergleichen: {name}',
    'saved.compareHelp':
        'Speichern Sie dafür Einstellungen, öffnen Sie eine Datei oder lesen Sie den Controller.',
    'saved.controller': 'Controller, gelesen: {time}',
    'saved.file': 'Datei: {name}',
    'saved.backup': 'Backup: {name}',
    'saved.count': 'Unterschiede: {count}',
    'saved.noDifference': 'Keine Unterschiede',
    'saved.ignored':
        'Nicht verglichen, weil der Controller sie selbst ändert: Bytes {bytes}.',
    'saved.unknownData': 'Daten ohne bekannte Bedeutung',
    'saved.byte': 'Byte {number}',

    // Problems. The code of the problem is added to these.
    'problem.unknown': 'Etwas ist schiefgegangen. Einzelheiten:',
    'problem.alreadyConnected':
        'Eine andere Verbindung ist noch offen. Trennen Sie sie zuerst.',
    'problem.blocked':
        'Der Browser hat den Adapter blockiert. Prüfen Sie die Berechtigungen dieser Seite und laden Sie sie neu.',
    'problem.bluetoothUnavailable':
        'Bluetooth ist nicht verfügbar. Schalten Sie es ein und erlauben Sie es für den Browser.',
    'problem.bluetoothUnreachable':
        'Der Adapter hat nicht reagiert. Prüfen Sie, ob er Strom hat, gehen Sie näher heran und trennen Sie ihn von anderen Geräten.',
    'problem.bluetoothLost':
        'Die Bluetooth-Verbindung ging verloren. Gehen Sie näher heran und verbinden Sie sich noch einmal.',
    'problem.notAnAdapter':
        'Dieses Gerät ist kein serieller Adapter. Verbinden Sie sich noch einmal und wählen Sie ein anderes.',
    'problem.adapterUnsupported':
        'Dieser Bluetooth-Adapter wird noch nicht unterstützt. Bitte speichern Sie den Problembericht auf dem Tab „Datei“ und senden Sie ihn an den Autor.',
    'problem.bridgeBusFailed':
        'Es gab zu viele Fehler auf dem CAN-Bus, daher wurde nichts gesendet. Prüfen Sie die Stecker und Kabel, dann trennen und verbinden Sie neu.',
    'problem.bridgeForSettings':
        'Dieser Adapter ist für die Einstellungen verbunden. Trennen Sie ihn zuerst auf der Seite „Verbindung“, und starten Sie dann die Aufzeichnung noch einmal.',
    'problem.bridgeInUse':
        'Ein anderes Telefon, ein anderer Computer oder ein anderes Programm benutzt diesen Adapter, über Bluetooth oder USB. Trennen Sie ihn zuerst dort, und versuchen Sie es dann noch einmal.',
    'problem.bridgeIncomplete':
        'Nicht alle Einstellungen haben den Controller erreicht, daher hat er nichts gespeichert.',
    'problem.bridgeNoUsb':
        'Keine Antwort über USB. Dafür ist eine Revvia CAN Bridge mit Software ab Version 3.1 nötig. Hat sie eine ältere, installieren Sie die neueste, oder verbinden Sie sie über Bluetooth.',
    'problem.bridgeNotRestarted':
        'Der Adapter hat den Controller nicht neu gestartet. Schalten Sie das Fahrzeug aus und wieder ein.',
    'problem.bridgeNotSent':
        'Der Adapter hat nichts geschrieben. Prüfen Sie die Einstellungen, und versuchen Sie es noch einmal.',
    'problem.bridgeReadFirst':
        'Dieser Adapter schreibt erst in einen Controller, nachdem er dessen Einstellungen gelesen hat.',
    'problem.bridgeRecords':
        'Dieser Adapter zeichnet gerade auf. Beenden Sie zuerst die Aufzeichnung auf der Seite „Mitschnitt“, und verbinden Sie dann noch einmal.',
    'problem.bridgeRefused':
        'Der Controller hat die Einstellungen abgelehnt und nichts gespeichert.',
    'problem.bridgeSilent':
        'Der Adapter hört nichts auf dem CAN-Bus. Schalten Sie das Fahrzeug ein, prüfen Sie die Stecker, und verbinden Sie noch einmal.',
    'problem.bridgeSmallPackets':
        'Bluetooth sendet hier nur kleine Pakete, und die Einstellungen brauchen größere. Trennen und verbinden Sie neu. Wenn das nicht hilft, verwenden Sie ein anderes Telefon oder einen anderen Computer.',
    'problem.bridgeTooOld':
        'Die Software auf dieser Revvia CAN Bridge ist dafür zu alt. Installieren Sie die neueste.',
    'problem.bridgeUnreachable':
        'Der Adapter hat nicht reagiert. Prüfen Sie, ob er Strom hat, gehen Sie näher heran, und trennen Sie ihn von anderen Geräten. Hat er dieses Gerät vergessen? Dann entfernen Sie „Revvia CAN Bridge“ in den Bluetooth-Einstellungen dieses Geräts, halten Sie die große Taste des Adapters 3 Sekunden lang gedrückt, bis er cyan blinkt, und verbinden Sie innerhalb von 60 Sekunden noch einmal.',
    'problem.bridgeUnsupported': 'Dieser Adapter kann das nicht.',
    'problem.cableLost':
        'Die Verbindung zum Adapter ging verloren. Prüfen Sie den USB-Stecker und verbinden Sie sich noch einmal.',
    'problem.cableOpen':
        'Der Adapter ließ sich nicht öffnen. Schließen Sie andere Programme und Seiten, die ihn benutzen, oder stecken Sie ihn neu ein.',
    'problem.cableUnsupported':
        'Dieses USB-Gerät funktioniert auf diese Weise nicht. Versuchen Sie die andere USB-Methode oder einen anderen Adapter.',
    'problem.sendStuck':
        'Der Adapter nimmt keine Daten mehr an. Verbinden Sie sich noch einmal.',
    'problem.sendFailed':
        'Das Senden an den Adapter ist fehlgeschlagen. Verbinden Sie sich noch einmal.',
    'problem.notPaired':
        'Der Adapter kennt dieses Gerät nicht. Wenn „Revvia CAN Bridge“ in den Bluetooth-Einstellungen dieses Geräts steht, entfernen Sie es dort zuerst. Halten Sie dann die große Taste des Adapters 3 Sekunden lang gedrückt, bis er cyan blinkt, starten Sie innerhalb von 60 Sekunden noch einmal, und erlauben Sie das Koppeln. Wenn das Licht dauerhaft grün leuchtet, aber dieses Gerät nicht verbunden wurde, wurde ein anderes Gerät gekoppelt: Halten Sie die Taste 10 Sekunden lang gedrückt, damit der Adapter alle vergisst, und koppeln Sie noch einmal.',
    'problem.notListening':
        'Der Adapter hört im Moment nicht nur mit, daher wird nichts aufgezeichnet. Wenn ein anderer Tab oder ein anderes Programm ihn verwendet, trennen Sie ihn dort zuerst, und starten Sie dann noch einmal. Trennen Sie ihn sonst vom Fahrzeug.',
    'problem.notRecordingAdapter':
        'Das ist kein CAN-Adapter mit der Software „Revvia CAN Bridge“. Wählen Sie einen anderen.',
    'problem.adapterFormat':
        'Die Software des Adapters passt nicht zu dieser Version von Revvia. Aktualisieren Sie beide.',
    'problem.adapterSettings':
        'Der Adapter hat die Einstellungen nicht übernommen. Schalten Sie ihn aus und wieder ein, während das Fahrzeug geparkt ist, und starten Sie noch einmal.',
    'problem.adapterChanged':
        'Eine andere Seite oder ein anderes Programm hat die Einstellungen des Adapters geändert, daher wurde die Aufzeichnung beendet. Alles bis dahin ist gespeichert. Schließen Sie die andere Seite oder das andere Programm und starten Sie noch einmal.',
    'problem.adapterInUse':
        'Ein anderer Tab von Revvia benutzt den Adapter. Stoppen Sie zuerst dessen Aufzeichnung.',
    'problem.usbAccess':
        'Der USB-Adapter ließ sich nicht öffnen. Schließen Sie andere Programme und Seiten, die ihn benutzen, oder stecken Sie ihn neu ein. Für Linux siehe „Wie fange ich an?“.',
    'problem.usbBusy':
        'Ein anderes Programm oder ein Treiber benutzt den USB-Adapter, zum Beispiel gs_usb unter Linux. Siehe „Wie fange ich an?“.',
    'problem.usbUnknown':
        'Das ist kein CAN-Adapter mit der Software candleLight (gs_usb). Wenn er eine serielle Schnittstelle ist, wählen Sie die andere Art von USB-Adapter.',
    'problem.usbNotSilent':
        'Dieser USB-Adapter kann nicht nur mithören, daher wird er nicht benutzt. Seine Software ist möglicherweise zu alt.',
    'problem.usbBitRate':
        'Dieser USB-Adapter hat diese Geschwindigkeit nicht. Wählen Sie eine andere.',
    'problem.serialAccess':
        'Der USB-Adapter ließ sich nicht öffnen. Schließen Sie andere Programme und Seiten, die ihn benutzen, oder warten Sie nach dem Einstecken eine Minute. Für Linux siehe „Wie fange ich an?“.',
    'problem.serialNotSilent':
        'Nicht benutzt, weil dieser USB-Adapter möglicherweise nicht nur mithört und den CAN-Bus stören kann. Andere Software: siehe „Wie fange ich an?“.',
    'problem.serialUnknown':
        'Dieses USB-Gerät hat nicht wie ein CAN-Adapter geantwortet. Stecken Sie es neu ein, oder wählen Sie die andere Art.',
    'problem.usbSetup':
        'Der USB-Adapter hat die Einstellungen nicht übernommen. Stecken Sie ihn neu ein und versuchen Sie es noch einmal.',
    'problem.usbLost':
        'Die Verbindung zum USB-Adapter ging verloren, daher wurde die Aufzeichnung beendet. Alles bis dahin ist gespeichert. Ziehen Sie den Adapter vom Computer ab, denn er kann auf dem CAN-Bus noch aktiv sein. Starten Sie dann eine neue Aufzeichnung.',
    'problem.usbUnplugged':
        'Die Verbindung zum USB-Adapter ging verloren, bevor die Aufzeichnung begann. Stecken Sie ihn wieder ein und versuchen Sie es noch einmal.',
    'problem.storageFull':
        'Dieses Gerät ist voll. Was vorher gespeichert wurde, ist noch da. Speichern Sie Ihre Aufzeichnungen und Fahrten als Dateien und löschen Sie sie dann hier.',
    'problem.storageFailed':
        'Der Browser konnte das nicht speichern oder lesen, vielleicht wegen eines privaten Fensters oder eines vollen Geräts. Was vorher gespeichert wurde, ist noch da.',
    'problem.recordingDeleted':
        'Das ist nicht mehr auf diesem Gerät. Vielleicht hat ein anderer Tab es gelöscht.',
    'problem.rideFile':
        'Das ist keine Fahrtdatei von Revvia, oder sie wurde geändert oder beschädigt. Es wurde nichts gespeichert.',
    'problem.rideFileSize': 'Diese Datei ist zu groß für eine Fahrt.',
    'problem.rideOpening':
        'Ein anderer Tab hat diese Fahrt entfernt, während sie geöffnet wurde. Es wurde nichts gespeichert. Öffnen Sie die Datei noch einmal.',
    'problem.rideVersion':
        'Diese Fahrtdatei stammt von einer anderen Version von Revvia. Aktualisieren Sie die App.',
    'problem.disconnected': 'Die Verbindung zum Controller wurde beendet.',
    'problem.writeOffline': 'Es gibt keine Verbindung zum Controller.',
    'problem.writeNoRead':
        'Der Controller hat seine Einstellungen nicht gesendet. Prüfen Sie die Verbindung und versuchen Sie es noch einmal.',
    'problem.writeReadsDiffer':
        'Die Einstellungen wurden zweimal gelesen und waren nicht gleich. Prüfen Sie die Stecker und versuchen Sie es noch einmal.',
    'problem.writeChanged':
        'Der Controller hat andere Einstellungen als die auf dem Bildschirm, oder es ist ein anderer Controller. Sehen Sie sich die Liste noch einmal an.',
    'problem.writeNoLive':
        'Der Controller hat nicht gemeldet, ob der Motor stillsteht. Versuchen Sie es noch einmal.',
    'problem.writeMixed':
        'Der letzte Schreibvorgang wurde nicht bestätigt, daher können die Einstellungen eine Mischung aus alten und neuen sein. Es wurde nichts gesendet. Starten Sie zuerst den Controller neu.',
    'problem.writeMotor':
        'Der Motor dreht sich. Warten Sie, bis er stillsteht, und berühren Sie den Gasgeber nicht.',
    'problem.writeFault':
        'Der Controller meldet einen neuen Fehler: bei sich selbst, bei seinem Speicher oder wegen eines durchgegangenen Motors. Schalten Sie das Fahrzeug aus und wieder ein. Wenn der Fehler bleibt, fragt diese Seite, ob Sie trotzdem schreiben möchten.',
    'problem.writeFactory':
        'Es wurde nichts gesendet. Diese Einstellungen können einen Werksmodus starten, der keine davon speichert, und Sie haben das nicht für genau diese Werte bestätigt. Starten Sie das Schreiben noch einmal und lesen Sie die Warnung.',
    'problem.writeNoBackup':
        'Das Backup konnte nicht gespeichert werden, vielleicht wegen eines privaten Fensters oder eines vollen Geräts.',
    'problem.writeSlept':
        'Dieses Gerät war im Ruhezustand oder zu langsam, daher wurde angehalten. Lassen Sie den Bildschirm eingeschaltet.',
    'problem.writeNotRead':
        'Der Controller hat seine Einstellungen nicht gesendet, oder nicht zweimal dieselben.',
    'problem.writeOnlyByHand':
        'Selbstlernen oder der Werksmodus ist möglicherweise eingeschaltet. Daher startet Revvia diesen Controller nicht von selbst neu.',
    'problem.writeOtherTab':
        'Ein anderer Tab von Revvia schreibt gerade. Gehen Sie zu diesem.',
    'problem.writeTabBusy':
        'Ein anderer Tab von Revvia benutzt die Verbindung weiterhin. Schließen Sie alle anderen Tabs und versuchen Sie es noch einmal.',
    'problem.writeAnswers':
        'Der Controller antwortet doch, daher wurde nichts ohne Backup geschrieben. Warten Sie auf seine Einstellungen und schreiben Sie auf dem normalen Weg. Wenn sie nie erscheinen, prüfen Sie die Stecker.',
    'problem.writeNoise':
        'Es wurde nichts geschrieben. Etwas ist angekommen, aber keine vollständige Antwort: eine schlechte Verbindung oder ein Adapter, der wiederholt, was gesendet wird. Prüfen Sie die Stecker, oder benutzen Sie einen anderen Adapter.',
    'problem.writeOther':
        'Sie haben gesagt, dass das ein anderer Controller ist. Verbinden Sie zum Vergleichen den, in den geschrieben wurde.',
    'problem.writeWhich':
        'Geben Sie zuerst an, ob das der Controller ist, in den vorher geschrieben wurde.',
    'problem.writeCompared':
        'Der Controller wurde zuerst verglichen und hat nicht das, was vorher geschrieben wurde. Sehen Sie sich das auf dieser Seite an, bevor Sie schreiben.',
    'problem.writeUnreadable':
        'Einige gespeicherte Daten über Schreibvorgänge können nicht gelesen werden, und Revvia überschreibt sie nicht. Legen Sie sie zuerst beiseite, mit der Schaltfläche auf dieser Seite.',
    'problem.fileSize':
        'Zu groß für eine Einstellungsdatei. Wählen Sie eine .ini-Datei von dieser oder der Originalsoftware.',
    'problem.fileRead':
        'Die Datei konnte nicht gelesen werden. Wählen Sie sie noch einmal.',
    'problem.fileLine':
        'Das ist keine Einstellungsdatei. Zeile {line} ist keine Zahl von -128 bis 255.',
    'problem.fileCount':
        'Diese Einstellungsdatei ist nicht vollständig. Sie enthält {count} Zahlen statt {expected}.',
    'problem.fileCount#count.one':
        'Diese Einstellungsdatei ist nicht vollständig. Sie enthält {count} Zahl statt {expected}.',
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
    'dashboard.axes': 'Achsenwerte des Motors anzeigen (ohne Einheit)',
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
        'Linie: 5-Sekunden-Mittelwert, darum herum der niedrigste bis höchste Wert. Rot: jenseits eines Grenzwerts in den Einstellungen, Teile oder der Akku können beschädigt werden. Gelb: nahe daran, und die Leistung ist möglicherweise schon verringert. Ohne Farben ist kein Grenzwert bekannt oder in der Nähe.',
    'dashboard.historyNote':
        'Bleibt erhalten, bis die App geschlossen wird. Um mehr zu behalten, zeichnen Sie auf der Seite „Fahrt“ eine Fahrt auf, oder speichern Sie es auf dem Tab „Datei“.',
    'dashboard.batteryLevelNote':
        'Den Akkustand sendet der Akku selbst auf dem CAN-Bus. Bei manchen Fahrzeugen kann er falsch sein.',
    'chart.danger': 'roter Bereich',
    'chart.dangerReached': 'Der rote Bereich wurde erreicht.',
    'chart.warning': 'gelber Bereich',
    'chart.warningReached': 'Der gelbe Bereich wurde erreicht.',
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
        'Diese Liste leeren? Aktive Fehler kommen wieder. Im Controller ändert sich nichts.',
    'metric.rpm': 'Motordrehzahl',
    'metric.power': 'Akkuleistung',
    'metric.current': 'Akkustrom',
    'metric.voltage': 'Akkuspannung',
    'metric.batteryLevel': 'Akkustand',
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
    'fault.7': 'Gasgeber-Fehler',
    'fault.8': 'Motor geht durch',
    'fault.9':
        'Schreiben in den Speicher: normal nach einem Schreibvorgang bis zu einem Neustart',
    'fault.11': 'Motor zu schnell',
    'fault.12': 'Motor zu heiß',
    'fault.13': 'Überstrom (Software)',
    'fault.14': 'Gasgeber ausgefallen',
    'fault.15': 'Stromsensor-Fehler 1',
    'fault.16': 'Stromsensor-Fehler 2',
    'fault.17': 'Bremse ausgefallen',
    'fault.18': 'Hauptrelais zu früh geschlossen oder klemmt',
    'fault.19': 'Treiberstufe ausgefallen',
    'fault.20': 'Kurzschluss MOSFET-High-Side',
    'fault.21': 'Phasenleitung nicht angeschlossen',
    'fault.22': 'Kurzschluss der Phasenleitung',
    'fault.23': 'Controller-Chip ausgefallen',
    'fault.24': 'Vorladung fehlgeschlagen',
    'fault.27': 'Controller zu heiß',
    'fault.31': 'Ladezustand ist 0',
    'fault.unknown': 'Unbekannter Fehler {bit}',

    // What to check
    'faultHelp.1':
        'Der Strom war viel zu hoch. Halten Sie an, schalten Sie das Fahrzeug aus und schauen Sie nach beschädigten oder sich berührenden Motorleitungen.',
    'faultHelp.2':
        'Laden Sie den Akku. Wenn er voll ist, schalten Sie das Fahrzeug aus und sehen Sie sich seine Stecker an.',
    'faultHelp.3':
        'Schalten Sie das Fahrzeug aus. Sehen Sie nach, ob am Stecker und an den dünnen Leitungen der Hallsensoren des Motors Wasser oder Schäden sind.',
    'faultHelp.4':
        'Das kann beim Bremsen mit vollem Akku passieren. Prüfen Sie sonst das Ladegerät und den Überspannungs-Grenzwert.',
    'faultHelp.5':
        'Die Stromsensoren waren beim Start nicht auf null. Schalten Sie das Fahrzeug aus und wieder ein. Wenn der Fehler wiederkommt, muss der Controller möglicherweise repariert werden.',
    'faultHelp.6':
        'Prüfen Sie, dass nichts den Motor oder das, was er antreibt, blockiert und dass die Bremsen nicht festsitzen.',
    'faultHelp.7':
        'Nach der Fernsteuerung normal. Sonst liegt die Spannung des Gasgebers außerhalb ihrer Grenzwerte. Lassen Sie den Gasgeber los und schalten Sie das Fahrzeug aus und wieder ein. Wenn der Fehler wiederkommt, schalten Sie es aus und sehen Sie sich den Stecker des Gasgebers an.',
    'faultHelp.8':
        'Der Motor hat sich gedreht, als er es nicht sollte. Prüfen Sie den Gasgeber und die Motoreinstellungen.',
    'faultHelp.9':
        'Nach einem Schreibvorgang oder dem Selbstlernen bis zu einem Neustart normal. Wenn der Fehler bleibt, stimmt vielleicht etwas mit den gespeicherten Einstellungen nicht. Schalten Sie das Fahrzeug aus und wieder ein, und vergleichen Sie die Einstellungen.',
    'faultHelp.11':
        'Der Motor hat sich schneller gedreht, als der Controller erlaubt. Lassen Sie den Gasgeber los, bremsen Sie und lassen Sie das Fahrzeug anhalten. Wenn der Fehler bleibt, schalten Sie das Fahrzeug aus und wieder ein. Wenn er wiederkommt, fahren Sie langsamer. In manchen Versionen kann er auch bedeuten, dass der Strom des Motors falsch ist. Wenn der Fehler auch bei niedriger Geschwindigkeit auftritt, fahren Sie nicht mit dem Fahrzeug.',
    'faultHelp.12':
        'Halten Sie an und lassen Sie den Motor abkühlen. In Firmware 94 und 30 geht es hier um den Motor. Andere Versionen können den Controller meinen, sehen Sie sich also beide Temperaturen an.',
    'faultHelp.13':
        'Beschleunigen Sie sanfter. Wenn der Fehler wiederkommt, schalten Sie das Fahrzeug aus und sehen Sie sich die Motorleitungen an.',
    'faultHelp.14':
        'Kein gutes Signal vom Gasgeber. Schalten Sie das Fahrzeug aus und sehen Sie sich den Stecker und die Leitungen des Gasgebers an.',
    'faultHelp.15':
        'Der Controller kann den Strom nicht messen. Schalten Sie das Fahrzeug aus und wieder ein. Wenn der Fehler wiederkommt, muss der Controller möglicherweise repariert werden.',
    'faultHelp.16':
        'Der Controller kann den Strom nicht messen. Schalten Sie das Fahrzeug aus und wieder ein. Wenn der Fehler wiederkommt, muss der Controller möglicherweise repariert werden.',
    'faultHelp.17':
        'Die Bremse war betätigt, während der Controller startete. Lassen Sie sie los, und schalten Sie das Fahrzeug aus und wieder ein. Wenn der Fehler wiederkommt, prüfen Sie, dass die Bremsschalter funktionieren und dass die Bremse nicht die ganze Zeit betätigt ist.',
    'faultHelp.18':
        'Hinter dem Hauptrelais war Spannung, bevor es schließen sollte. Schalten Sie das Fahrzeug aus und sehen Sie sich die Stecker des Relais an. Es muss möglicherweise ersetzt werden.',
    'faultHelp.19':
        'Der Teil des Controllers, der den Motor ansteuert, ist ausgefallen, oder der Motor oder seine Leitungen. Schalten Sie das Fahrzeug aus und sehen Sie sich die dicken Motorleitungen an. Wenn sie gut aussehen, lassen Sie Motor und Controller prüfen.',
    'faultHelp.20':
        'Ein Leistungstransistor im Controller ist ausgefallen, oder Motorleitungen berühren sich. Schalten Sie das Fahrzeug aus und bewegen Sie es nicht weit. Der Controller muss möglicherweise repariert werden.',
    'faultHelp.21':
        'Eine der drei dicken Motorleitungen hat keinen Kontakt. Schalten Sie das Fahrzeug aus und sehen Sie sie sich an.',
    'faultHelp.22':
        'Die dicken Motorleitungen berühren sich oder anderes Metall, oder der Controller ist ausgefallen. Schalten Sie das Fahrzeug aus und sehen Sie sich die Leitungen an.',
    'faultHelp.23':
        'Ein Defekt im Controller. Schalten Sie das Fahrzeug aus und wieder ein. Wenn der Fehler wiederkommt, muss der Controller repariert werden.',
    'faultHelp.24':
        'Der Controller konnte beim Einschalten seine Kondensatoren nicht laden. Schalten Sie das Fahrzeug aus und sehen Sie sich die Stecker des Akkus und des Hauptrelais an.',
    'faultHelp.27':
        'Halten Sie an und lassen Sie den Controller abkühlen. In Firmware 94 und 30 geht es hier um den Controller. Andere Versionen können den Motor meinen, sehen Sie sich also beide Temperaturen an. Prüfen Sie, dass Luft an den Controller kommt.',
    'faultHelp.31':
        'Der Akku meldet, dass er leer ist. Laden Sie ihn. Wenn er voll ist, schalten Sie das Fahrzeug aus und sehen Sie sich seine Stecker an.',
    'faultHelp.unknown':
        'Revvia kennt diesen Fehler nicht. Speichern Sie den Problembericht auf dem Tab „Datei“ und senden Sie ihn an den Autor.',

    // Groups
    'group.battery': 'Akkuspannung',
    'group.current': 'Strom',
    'group.throttle': 'Gasgeber-Spannung',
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
    'option.voltage.5': '108 V',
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
        'Die Nennspannung. Ein voller Akku hat mehr. Gehen Sie nicht über das hinaus, wofür der Controller gebaut ist. Die Spannungsgrenzwerte unten passen sich nicht daran an.',
    'field.overvoltage': 'Überspannungs-Grenzwert',
    'fieldHelp.overvoltage':
        'Darüber bekommt der Motor keine Leistung. Wenn er zu niedrig ist, fährt das Fahrzeug mit vollem Akku möglicherweise nicht. Stellen Sie ihn passend zu Ihrem Akku ein.',
    'field.softUndervoltage': 'Weicher Unterspannungs-Grenzwert',
    'fieldHelp.softUndervoltage':
        'Darunter sinkt die Leistung allmählich, bis auf null am Unterspannungs-Grenzwert. Die Handbücher sagen 3 V über diesem Grenzwert.',
    'field.underVoltage': 'Unterspannungs-Grenzwert',
    'fieldHelp.underVoltage':
        'Darunter bekommt der Motor keine Leistung. Höher lässt mehr im Akku. Stellen Sie ihn passend zu Ihrem Akku ein.',
    'field.undervoltageVariation': 'Erholung nach Unterspannung',
    'fieldHelp.undervoltageVariation':
        'Wie viel die Spannung nach einem Unterspannungs-Stopp steigen muss, bevor das Fahrzeug wieder läuft. Die Handbücher sagen 1 V.',
    'field.voltageCalibration': 'Spannungskalibrierung',
    'fieldHelp.voltageCalibration':
        'Korrigiert die gemessene Akkuspannung. Ein falscher Wert kann falsche Unter- oder Überspannungsfehler verursachen. Keine Einheit.',
    'field.doubleVoltageDetection': 'Doppelspannungs-Erkennung',
    'fieldHelp.doubleVoltageDetection':
        'Erlaubt auch einen Akku, der eine Spannungsklasse darüber oder darunter liegt. Ein Handbuch sagt, dass dafür auch ein Port die Funktion braucht. In Firmware 94, 30 und 260S bekommt die andere Spannung dann falsche Werte, zum Beispiel für die Geschwindigkeit. Lassen Sie das daher ausgeschaltet.',
    'field.doubleVoltageDetectHigh': 'Doppelspannung, Standard',
    'fieldHelp.doubleVoltageDetectHigh':
        'Ob die Nennspannung die niedrigere oder die höhere der beiden ist.',
    'field.busCurrentLimit': 'Ladestrom-Grenzwert',
    'fieldHelp.busCurrentLimit':
        'Der höchste Strom, mit dem der Akku geladen wird, wenn der Motor bremst. Höchstens das, was der Akku erlaubt. Nicht jeder Akku kann durch Bremsen geladen werden, fragen Sie daher seinen Hersteller. In einer Firmwareversion sinkt der Akkustrom beim Fahren nach einiger Zeit auf diesen Wert, wenn „Sportmodus ist zeitlich begrenzt“ eingeschaltet ist.',
    'field.phaseCurrentMax': 'Phasenstrom-Grenzwert',
    'fieldHelp.phaseCurrentMax':
        'Der Strom zum Motor, der das Drehmoment erzeugt. Höher beschleunigt stärker und erzeugt mehr Wärme. Der höchste Wert hängt vom Modell ab. Keine Einheit.',
    'field.currentCalibration': 'Stromkalibrierung',
    'fieldHelp.currentCalibration':
        'Korrigiert den gemessenen Akkustrom. Keine Einheit.',
    'field.throttleLowProtect': 'Untere Fehlerspannung',
    'fieldHelp.throttleLowProtect':
        'Niedriger ist ein Gasgeber-Fehler, zum Beispiel eine gebrochene Leitung. Muss unter der Spannung des geschlossenen Gasgebers liegen.',
    'field.throttleStart': 'Startspannung',
    'fieldHelp.throttleStart':
        'Darüber läuft der Motor an. Muss über der Spannung des geschlossenen Gasgebers liegen. Wenn sie viel höher ist, bewirkt der erste Teil des Gasgebers nichts.',
    'field.throttleEnd': 'Vollgas-Spannung',
    'fieldHelp.throttleEnd':
        'Volle Leistung ab dieser Spannung. Wenn Ihr Gasgeber sie nie erreicht, bekommen Sie nie volle Leistung.',
    'field.throttleHighProtect': 'Obere Fehlerspannung',
    'fieldHelp.throttleHighProtect':
        'Höher ist ein Gasgeber-Fehler, zum Beispiel ein Kurzschluss. Muss über der Spannung des ganz geöffneten Gasgebers und unter seiner Versorgung von 5 V liegen.',
    'field.startingTorque': 'Anfahr-Drehmoment',
    'fieldHelp.startingTorque':
        'Nur für Motoren mit Getriebe: schließt beim Anfahren den Spalt zwischen den Zähnen. Meistens 0.',
    'field.torqueSmoothingFactor': 'Einrück-Drehmoment',
    'fieldHelp.torqueSmoothingFactor':
        'Nur für Motoren mit Getriebe: lässt die Zahnräder ohne Ruck greifen. Höher verzögert das volle Drehmoment. 0 ist aus.',
    'field.rateOfRise': 'Beschleunigungsrate',
    'fieldHelp.rateOfRise':
        'Wie schnell die Leistung folgt, wenn Sie Gas geben. Höher ist schneller.',
    'field.rateOfDecline': 'Verzögerungsrate',
    'fieldHelp.rateOfDecline':
        'Wie schnell die Leistung sinkt, wenn Sie das Gas wegnehmen. Höher ist schneller.',
    'field.softStart': 'Sanftanlauf',
    'fieldHelp.softStart': 'Beschleunigt sanft aus dem Stand.',
    'field.softStartGrade': 'Stufe des Sanftanlaufs',
    'fieldHelp.softStartGrade':
        'Das Handbuch sagt, dass höher beim Anfahren mehr Leistung gibt.',
    'field.secureBoot': 'Sicherer Start',
    'fieldHelp.secureBoot':
        'Der Sicherheitsschalter muss benutzt werden, bevor das Fahrzeug läuft. Ohne einen solchen Schalter läuft es möglicherweise gar nicht. Im Original heißt das „Secure boot“.',
    'field.model': 'Modell',
    'fieldHelp.model':
        'Wie vom Controller gemeldet. Es kann vom Etikett abweichen. Der blaue USB-zu-CAN-Adapter zeigt EM-100S (20) für jeden Controller.',
    'field.brand': 'Marke',
    'fieldHelp.brand':
        'Der Hersteller des Fahrzeugs. Was die meisten Nummern bewirken, ist nicht bekannt.',
    'field.softwareVersion': 'Firmwareversion',
    'fieldHelp.softwareVersion':
        'Verschiedene Versionen können dieselbe Nummer melden. Der blaue USB-zu-CAN-Adapter zeigt 2.32 für jeden Controller.',
    'field.hardwareVersion': 'Hardwareversion',

    'fieldHelp.hardwareVersion':
        'Möglicherweise nicht genau. Der blaue USB-zu-CAN-Adapter zeigt 1.13 für jeden Controller.',
    'field.maxRpmGear1': 'Drehzahl in Stufe Niedrig',
    'fieldHelp.maxRpmGear1':
        'Die höchste Motordrehzahl in Stufe Niedrig, in Prozent von „Drehzahl der Bergabfahrhilfe“. Wirkt nur, solange die Bergabfahrhilfe eingeschaltet ist.',
    'field.maxRpmGear2': 'Drehzahl in Stufe Mittel',
    'fieldHelp.maxRpmGear2':
        'Die höchste Motordrehzahl in Stufe Mittel, in Prozent von „Drehzahl der Bergabfahrhilfe“. Wirkt nur, solange die Bergabfahrhilfe eingeschaltet ist.',
    'field.maxRpmGear3': 'Drehzahl in Stufe Hoch',
    'fieldHelp.maxRpmGear3':
        'Die höchste Motordrehzahl in Stufe Hoch, in Prozent von „Drehzahl der Bergabfahrhilfe“. Wirkt nur, solange die Bergabfahrhilfe eingeschaltet ist.',
    'field.gear1AmpMax': 'Strom in Stufe Niedrig',
    'fieldHelp.gear1AmpMax':
        'In Prozent des höchsten Akkustroms. Niedriger ist weniger Leistung.',
    'field.gear2AmpMax': 'Strom in Stufe Mittel',
    'fieldHelp.gear2AmpMax':
        'In Prozent des höchsten Akkustroms. Niedriger ist weniger Leistung.',
    'field.gearChangingSwitch': 'Fahrstufen-Bedienung',
    'fieldHelp.gearChangingSwitch':
        'Eine Taste für die nächste Fahrstufe oder ein Schalter mit einer Stellung für jede. Die Funktion eines Ports muss dazu passen.',
    'field.defaultGear': 'Fahrstufe beim Einschalten',
    'fieldHelp.defaultGear':
        'Wird nur verwendet, wenn die Fahrstufen mit einem Drucktaster gewechselt werden.',
    'field.sportCurrentLimit': 'Strom-Grenzwert im Sportmodus',
    'fieldHelp.sportCurrentLimit':
        'Der höchste Akkustrom in allen Fahrstufen. Niedrig und Mittel bekommen einen Prozentsatz davon. Höher gibt mehr Leistung und Wärme.',
    'field.fluxWeakening': 'Feldschwächung im Sportmodus',
    'fieldHelp.fluxWeakening':
        'Dreht den Motor schneller, mit weniger Drehmoment. Ältere Versionen benutzen das nur im Sportmodus, neuere in jeder Fahrstufe. Die Handbücher nennen 3000, 4000 und 5000 als höchsten Wert. Was sicher ist, hängt vom Motor ab.',
    'field.sportModeTimeLimit': 'Sportmodus ist zeitlich begrenzt',
    'fieldHelp.sportModeTimeLimit':
        'Erlaubt den hohen Strom des Sportmodus nur für die Zeit unten, gegen Überhitzung. Im Original heißt das „Automatic logout“.',
    'field.sportModeDuration': 'Dauer des Sportmodus',
    'fieldHelp.sportModeDuration':
        'Die längste Zeit im Sportmodus. In einer Firmwareversion: mit hohem Strom in jeder Fahrstufe.',
    'field.sportModeRecoveryTime': 'Erholungszeit des Sportmodus',
    'fieldHelp.sportModeRecoveryTime':
        'Die Wartezeit danach, bis der Sportmodus wieder funktioniert. In einer Firmwareversion: der hohe Strom in jeder Fahrstufe.',
    'field.speedLimiter': 'Geschwindigkeitsbegrenzer',
    'fieldHelp.speedLimiter':
        'Begrenzt die Geschwindigkeit auf den Prozentsatz unten. Kann auch die Funktion eines Ports sein. Votol sagt, dass die Fahrstufen nicht gewechselt werden können, solange er eingeschaltet ist.',
    'field.speedLimit': 'Begrenzte Geschwindigkeit',
    'fieldHelp.speedLimit': 'In Prozent der höchsten Geschwindigkeit.',
    'field.reverseSpeedMax': 'Geschwindigkeit rückwärts',
    'fieldHelp.reverseSpeedMax': 'In Prozent der höchsten Geschwindigkeit.',
    'field.cruiseControl': 'Tempomat',
    'fieldHelp.cruiseControl':
        'Hält die Geschwindigkeit ohne Gasgeber. Bremsen oder alles andere, was Sie tun, beendet das. Braucht einen Port mit einer Tempomat-Funktion.',
    'field.hillDescentControlHDC': 'Bergabfahrhilfe (HDC)',
    'fieldHelp.hillDescentControlHDC':
        'Begrenzt den Motor auf die Drehzahl unten und bremst darüber. Die anderen Geschwindigkeitsgrenzen wirken nur, solange das eingeschaltet ist. Neuere Votol-Programme nennen es „Constant speed“.',
    'field.hillDescentControlSpeed': 'Drehzahl der Bergabfahrhilfe',
    'fieldHelp.hillDescentControlSpeed':
        'Die höchste Motordrehzahl. Die Bergabfahrhilfe bremst darüber. Die Grenzen für Fahrstufen, Geschwindigkeitsbegrenzer, Rückwärtsfahrt und Schiebehilfe sind Prozentsätze davon.',
    'field.hillHoldControlHHC': 'Berganfahrhilfe (HHC)',
    'fieldHelp.hillHoldControlHHC':
        'Verhindert eine Weile, dass das Fahrzeug beim Anfahren an einer Steigung zurückrollt. Erwärmt den Controller. Ein Handbuch sagt, dass das für Dreiräder ist.',
    'field.movingVehicleBooster': 'Schiebehilfe',
    'fieldHelp.movingVehicleBooster':
        'Der Motor hilft, wenn Sie das Fahrzeug schieben. Im Original heißt das „Moving vehicle booster“.',
    'field.movingVehicleBoosterSpeed': 'Drehzahl der Schiebehilfe',
    'fieldHelp.movingVehicleBoosterSpeed':
        'In Prozent der höchsten Motordrehzahl. Die Handbücher sagen Schrittgeschwindigkeit, höchstens 3 km/h.',
    'field.movingVehicleBoosterTorque': 'Drehmoment der Schiebehilfe',

    'fieldHelp.movingVehicleBoosterTorque':
        'Wie stark der Motor hilft. Keine Einheit.',
    'field.motorVType': 'Motortyp',
    'fieldHelp.motorVType':
        'Wo die Magnete im Rotor sind: auf seiner Oberfläche (üblich bei Radnabenmotoren) oder innen in V-Form (üblich bei Mittelmotoren).',
    'field.polePairs': 'Polpaare',
    'fieldHelp.polePairs':
        'Paare von Magnetpolen im Motor. Fragen Sie den Hersteller. Eine falsche Zahl ergibt eine falsche Geschwindigkeit.',
    'field.hallShiftAngle': 'Hallsensor-Winkel',
    'fieldHelp.hallShiftAngle':
        'Wie die Positionssensoren (Hallsensoren) im Motor angeordnet sind. Die Handbücher sagen, dass es bei Radnabenmotoren meistens -60 ist.',
    'field.exchangeHallYellowBlue': 'Gelbe und blaue Hall-Leitung tauschen',
    'fieldHelp.exchangeHallYellowBlue':
        'Als würde man diese beiden dünnen Sensorleitungen tauschen, passend zum Motor.',
    'field.exchangePhaseBlueGreen': 'Blaue und grüne Phasenleitung tauschen',
    'fieldHelp.exchangePhaseBlueGreen':
        'Als würde man diese beiden dicken Motorleitungen tauschen, passend zum Motor.',
    'field.motorRotationReversed': 'Drehrichtung des Motors',
    'fieldHelp.motorRotationReversed':
        'In welche Richtung sich der Motor beim Vorwärtsfahren dreht. Hängt davon ab, wie er montiert ist.',
    'field.motorKP': 'Stromregelung KP',
    'fieldHelp.motorKP':
        'Wie stark der Controller den Motorstrom korrigiert. Senken Sie es bei einem lauten Motor. Ein Handbuch sagt, dass man es nicht ändern soll. In älteren Versionen ist das die Feldschwächung in Stufe Hoch.',
    'field.fluxWeakeningKI': 'Stromregelung KI',
    'fieldHelp.fluxWeakeningKI':
        'Korrigiert bleibende Abweichungen des Motorstroms. Wenn der Motor bei hoher Geschwindigkeit rüttelt, ändern Sie es nur um jeweils 50: Zwei Handbücher erhöhen es, eines senkt es. Im Original heißt es „Flux-Weakening Value“.',
    'field.weakFluxCalibration': 'Feldschwächungs-Koeffizient',
    'fieldHelp.weakFluxCalibration':
        'Feinabstimmung der Motorachsen, wenn die Feldschwächung den Motor schneller macht. Das Handbuch tut das mit Blick auf die Achsenwerte des Motors und sieht keinen Grund, es zu ändern.',
    'field.fluxCompensation': 'Feldschwächungs-Kompensation',
    'fieldHelp.fluxCompensation':
        'Teilt den Motorstrom für das meiste Drehmoment auf (MTPA). Für Radnabenmotoren sagen die Handbücher 15, oder 10 bis 20. Mittelmotoren brauchen mehr.',
    'field.overModulation': 'Übermodulation (KD)',
    'fieldHelp.overModulation':
        'Etwas mehr Geschwindigkeit bei gleicher Spannung. Ein Handbuch sagt 0 bis 14 für Radnabenmotoren und 10 bis 20 für Mittelmotoren, ein anderes, dass man es nicht ändern soll.',
    'field.damping': 'Dämpfung',
    'fieldHelp.damping':
        'Verhindert, dass sich der Motor von selbst dreht. Wenn sie zu hoch ist, stoppt er zu schnell und ist im Stand laut. Das Handbuch sagt 10 bis 30. Andere Versionen benutzen das für die Traktionskontrolle, mit viel höheren Zahlen.',
    'field.startPhaseCurrent': 'Anfahr-Phasenstrom',
    'fieldHelp.startPhaseCurrent':
        'Der Phasenstrom-Grenzwert am Anfang des Beschleunigens. Höher fährt stärker an. In älteren Versionen ist das die Feldschwächung in Stufe Mittel.',
    'field.phaseLimitCurrent': 'Verringerter Phasenstrom',
    'fieldHelp.phaseLimitCurrent':
        'Der Phasenstrom, der die ganze Zeit erlaubt ist. Mehr ist nur für die Schutzzeit unten erlaubt.',
    'field.phaseLimitTime': 'Schutzzeit',
    'fieldHelp.phaseLimitTime':
        'Wie lange mehr als der verringerte Phasenstrom erlaubt ist, um die Kondensatoren zu schützen. Keine Einheit.',
    'field.motorHighTemp': 'Motor: Leistung verringern ab',
    'fieldHelp.motorHighTemp':
        'Ab dieser Temperatur sinkt die Leistung. Braucht einen Port mit dem richtigen Motortemperatursensor.',
    'field.motorOverTemp': 'Motor: Stopp',
    'fieldHelp.motorOverTemp':
        'Ab dieser Temperatur bekommt der Motor keine Leistung. Stellen Sie sie zwischen den anderen beiden ein. Braucht einen Port mit dem richtigen Motortemperatursensor.',
    'field.motorMaxTemp': 'Motor: Leistung verringern bis',
    'fieldHelp.motorMaxTemp':
        'Wo die Leistung null erreichen würde, aber der Motor stoppt schon bei der Temperatur oben. Niedriger lässt die Leistung schneller sinken. Votol sagt 10 °C (18 °F) mehr als die Temperatur oben. Braucht einen Port mit dem richtigen Motortemperatursensor.',
    'field.controllerTempLimit': 'Controller: Leistung verringern ab',
    'fieldHelp.controllerTempLimit':
        'Ab dieser Temperatur sinkt die Leistung, und bei etwa 20 °C (36 °F) mehr stoppt sie. Eine Firmwareversion benutzt 120 °C statt Werten unter 51 °C oder über 199 °C. Manche Versionen benutzen das nicht oder für etwas anderes.',
    'field.regenerativeBrakingEBS': 'Rekuperation (EBS)',
    'fieldHelp.regenerativeBrakingEBS':
        'Wie stark der Motor bremst und den Akku lädt. Zu viel kann die Räder auf nasser Straße rutschen lassen. Die Handbücher sagen 8 bis 20 % für zwei Räder und 20 bis 30 % für drei oder vier. 0 ist aus, für Akkus, die nicht auf diese Weise geladen werden können.',
    'field.lowBrake': 'Low-Bremse',
    'fieldHelp.lowBrake':
        'Ein Bremsschalter, der mit Masse verbindet. Andere Versionen nennen das „Motor noise reduction“ und sagen, dass man damit „Feldschwächungs-Koeffizient“ um 25 erhöhen soll, sonst dreht sich der Motor bei hoher Geschwindigkeit zu schnell.',
    'field.speedometerOutputOneLin': 'Tachosignal',
    'fieldHelp.speedometerOutputOneLin':
        'Was das Display braucht. Die Funktion eines Ports muss dazu passen.',
    'field.speedometerAdjustment': 'Tachokorrektur',
    'fieldHelp.speedometerAdjustment':
        'Korrigiert das Display, nicht die Geschwindigkeit des Fahrzeugs. In einer Firmwareversion bedeutet 9428 „keine Korrektur“. Sonst: echte Geschwindigkeit geteilt durch angezeigte Geschwindigkeit, mal 64, gerundet, mal 256. Manche Versionen benutzen das nicht oder für etwas anderes. Dann lassen Sie es, wie es ist.',

    // Ports
    'portPart.Fud': 'Variante',
    'portPartHelp.Fud':
        'Die Originalsoftware nennt diese nur F, U und D. Beim Hall-Tachoausgang steht F für eine Zahl und U für die Geschwindigkeit.',
    'portPart.Io': 'Richtung',
    'portPartHelp.Io':
        'Ob der Controller diesen Pin liest (ein Schalter) oder ansteuert (eine Leuchte). Muss zur Funktion passen.',
    'portPart.La': 'Anderer aktiver Pegel',
    'portPartHelp.La':
        'Kehrt um, welche Spannung die Funktion einschaltet. LA in der Originalsoftware.',
    'portPart.Program': 'Funktion',
    'portPartHelp.Program':
        'Muss zu dem passen, was angeschlossen ist, und zu anderen Einstellungen der Funktion. Eine CAN-ID kann hier dazu führen, dass Programme den Controller nicht mehr erreichen.',
    'portPart.Sw': 'Taster',
    'portPartHelp.Sw':
        'Für eine Taste, die zurückspringt, nicht für einen Schalter. SW in der Originalsoftware.',
    'portPartOriginal.Fud': 'Page 5, F/U/D',
    'portPartOriginal.Io': 'Page 5, IO',
    'portPartOriginal.La': 'Page 5, LA',
    'portPartOriginal.Program': 'Page 5, {number}: {name}',
    'portPartOriginal.Sw': 'Page 5, SW',
    'ports.activeLevel': 'anderer aktiver Pegel (LA)',
    'ports.input': 'Eingang',
    'ports.momentary': 'Taster (SW)',
    'ports.nothing.94': 'Bewirkt nichts in Firmware 94.',
    'ports.nothing.30': 'Bewirkt nichts in Firmware 30.',
    'ports.nothing.both': 'Bewirkt nichts in Firmware 94 und 30.',
    'ports.output': 'Ausgang (IO)',
    'ports.unknown': 'Unbekannte Funktion',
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
    'portFunction.49': 'Gasgeber freigeben',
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
    // Their names say little. These are what firmware 94 does.
    'portFunction.18': 'Brems- und Gasoptionen',
    'portFunction.43':
        'Schalter für niedrige Geschwindigkeit, mit dem für hohe',
    'portFunction.62': 'Magnetbremse (Leuchte oder Gas in manchen Versionen)',
    'portFunction.70': 'Rückwärts durch langes Drücken',
    'portFunction.118': 'Schlupfbegrenzung für zwei Controller',
    'portFunction.119': 'Sanftes Gas',
    // The CAN ID of the controller
    'portFunction.120': 'CAN-ID H',
    'portFunction.121': 'CAN-ID G',
    'portFunction.122': 'CAN-ID F',
    'portFunction.123': 'CAN-ID E',
    'portFunction.124': 'CAN-ID D',
    'portFunction.125': 'CAN-ID C',
    'portFunction.126': 'CAN-ID B',
    'portFunction.127': 'CAN-ID A',
    'portFunctionHelp.6':
        'In Firmware 94, 260S, EM100GT und FD schaltet langes Halten dieser Taste fast im Stand auch die Rückwärtsfahrt ein, wenn ein anderer Port eine Funktion hat, die rückwärts fahren kann, wie „Rückwärts“. Diese Taste beendet sie möglicherweise nicht. Das Ausschalten des Fahrzeugs beendet sie.',
    'portFunctionHelp.18':
        'In Firmware 94 und 30 ändern die Optionen dieses Ports, wie das Fahrzeug fährt, und sein Pin wird nicht benutzt. „Taster“: Der Motor bremst, wenn das Gas losgelassen wird, so stark, wie „Rekuperation (EBS)“ es angibt. „Anderer aktiver Pegel“: Bei teilweise geöffnetem Gas sinkt die Leistung, je schneller sich der Motor dreht. Mit beiden kann der Motor auch bremsen, während das Gas geöffnet ist. Wenn mehrere Ports diese Funktion oder eine CAN-ID haben, zählt nur einer davon.',
    'portFunctionHelp.30':
        'In Firmware 30 und vielen anderen Versionen fährt das Fahrzeug ohne den Gasgeber von selbst rückwärts, solange dies eingeschaltet ist. In Firmware 94, 260S und einigen anderen Versionen hat der Gasgeber keine Wirkung, solange dies eingeschaltet ist, vielleicht auch danach, bis das Fahrzeug ausgeschaltet wird. Auch dort kann das Fahrzeug von selbst fahren.',
    'portFunctionHelp.43':
        'In Firmware 94 und 30: niedrige Geschwindigkeit, wenn nur dies an ist, Sportmodus, wenn nur „Schalter für hohe Geschwindigkeit“ an einem anderen Port an ist, und sonst mittlere Geschwindigkeit.',
    'portFunctionHelp.52':
        'In Firmware 94 und 30 misst der Controller die Motortemperatur damit nicht. Er zeigt immer 25 °C an und schützt den Motor nicht vor Hitze. Andere Versionen benutzen diese Funktion möglicherweise.',
    'portFunctionHelp.62':
        'In Firmware 94 hält diese Bremse, während das Fahrzeug steht und das Gas losgelassen ist. Sie benutzt immer denselben Pin des Controllers, nicht diesen Port. Nach jedem Fehler geht die Bremse an, sogar während der Fahrt, und bleibt an, bis das Fahrzeug ausgeschaltet wird.',
    'portFunctionHelp.70':
        'In Firmware 94 und 260S schaltet langes Halten der Taste fast im Stand die Rückwärtsfahrt ein, und ein kurzer Druck beendet sie. Ein anderer Port braucht eine Funktion, die rückwärts fahren kann, wie „Tempomat und Notlauf“.',
    'portFunctionHelp.118':
        'In Firmware 94 ist dies für zwei Controller, die über CAN miteinander verbunden sind. Mit nur einem kann es den Motor sehr langsam halten.',
    'portFunctionHelp.119':
        'In Firmware 94 wirken kleine Bewegungen des Gasgebers sanfter, außer im Sportmodus.',

    // Dangerous
    'dangerous.intro':
        'Diese können ein Fahrzeug in Bewegung setzen oder dazu führen, dass ein Controller nicht mehr funktioniert.',
    'dangerous.canId': 'CAN-ID',
    'dangerous.canIdHelp':
        'Mit dem Port PD15 auf dem Tab „Ports“ ausgewählt, mit „CAN-ID A“ bis „CAN-ID H“. Die meisten Programme erreichen nur einen Controller auf A. Revvia findet die anderen mit „Erneut versuchen“.',
    'dangerous.canIdNone':
        'Kein Port wählt eine aus, daher ist es wahrscheinlich die Standard-ID (A).',
    'dangerous.canIdPort': 'ausgewählt von Port {name}',
    'dangerous.restart': 'Neustart',
    'dangerous.restartHelp':
        'Das unterbricht den Antrieb für ein paar Sekunden. Es löscht auch Fehler, die vorbei sind.',
    'dangerous.restartLearning':
        '⚠ Selbstlernen kann eingeschaltet sein. Dann kann sich der Motor beim nächsten Start von selbst drehen.',
    'dangerous.restartSilent':
        'Der Controller antwortet nicht, deshalb kann Revvia nicht sehen, ob sich der Motor dreht. Ein Neustart unterbricht den Antrieb.',
    'dangerous.remote': 'Fernsteuerung',
    'dangerous.firmware': 'Firmware aufspielen',

    // Firmware
    'firmware.title': 'Firmware aufspielen',
    'firmware.open': 'Firmware öffnen',
    'firmware.dangerTitle': 'Das kann das Fahrzeug lahmlegen',
    'firmware.dangerFile':
        'Benutzen Sie nur eine Datei für genau diesen Controller. Eine falsche kann ihn unbrauchbar machen.',
    'firmware.dangerFail':
        'Wenn das Aufspielen fehlschlägt, fährt das Fahrzeug nicht, bis ein weiterer Versuch gelingt.',
    'firmware.dangerReady':
        'Laden Sie den Akku, stecken Sie das Ladegerät aus, und parken Sie das Fahrzeug.',
    'firmware.needAdapter':
        'Verbinden Sie sich zuerst mit Revvia CAN Bridge, einem USB-CAN-Adapter oder dem blauen USB-Adapter.',
    'firmware.silent':
        'Der Controller antwortet nicht. Machen Sie nur weiter, wenn zuvor ein Aufspielen fehlgeschlagen ist.',
    'firmware.waiting': 'Wartet auf eine Antwort vom Controller.',
    'firmware.choose': 'Datei auswählen',
    'firmware.known': 'Version {version} für „{controller}“',
    'firmware.unknown': 'Unbekannte Firmware. Die Datei ist nicht beschädigt.',
    'firmware.unknownQuestion':
        'Revvia kennt diese Datei nicht. Sind Sie sicher, dass sie für diesen Controller ist?',
    'firmware.silentQuestion':
        'Revvia kann nicht prüfen, was angeschlossen ist. Ist es der blaue Adapter mit schwarzem Klebeband, und ist die Datei für diesen Controller?',
    'firmware.silentQuestionDirect':
        'Revvia kann nicht prüfen, was angeschlossen ist. Ist die Datei für diesen Controller?',
    'firmware.start': 'Aufspielen',
    'firmware.phase.reading': 'Liest die Einstellungen',
    'firmware.phase.storing': 'Sendet die Datei an den Adapter',
    'firmware.phase.installing':
        'Der Adapter aktualisiert den Controller. Das dauert etwa 15 Sekunden. Stecken Sie nichts aus und schalten Sie nichts ab.',
    'firmware.phase.sending':
        'Sendet die Datei an den Controller. Stecken Sie nichts aus und schalten Sie nichts ab.',
    'firmware.phase.checking':
        'Wartet auf den Controller, höchstens etwa eine Minute. Stecken Sie nichts aus und schalten Sie nichts ab.',
    'firmware.result.cancelled':
        'Abgebrochen. Der Controller wurde nicht verändert.',
    'firmware.result.notStarted':
        'Es wurde nichts auf den Controller aufgespielt.',
    'firmware.result.same':
        'Der Controller antwortet, und seine Einstellungen sind dieselben.',
    'firmware.result.different':
        'Der Controller antwortet, aber einige Einstellungen sind anders. Die von vorher stehen in der Datei, die gerade gespeichert wurde.',
    'firmware.result.answers': 'Der Controller antwortet wieder.',
    'firmware.result.silent': 'Der Controller antwortet nicht.',
    'firmware.result.interrupted':
        'Das Aufspielen wurde nicht abgeschlossen. Der Controller hat jetzt vielleicht keine funktionierende Firmware.',
    'firmware.confirmed': 'Der Controller hat die neue Firmware bestätigt.',
    'firmware.signals':
        'Nur der Adapter weiß, wie die Aktualisierung ausging. Zwei kurze Pieptöne und ein grünes Licht: Es hat geklappt. Drei Pieptöne und ein rot blinkendes Licht: Es ist fehlgeschlagen, also spielen Sie die Datei noch einmal auf.',
    'firmware.retry':
        'Lassen Sie zuerst alles so, wie es ist, bis der Adapter dreimal piept, oder 2 Minuten lang. Er arbeitet vielleicht noch. Schalten Sie dann das Fahrzeug aus und nach 30 Sekunden wieder ein. Stecken Sie den Adapter aus und wieder ein, und verbinden Sie sich. Wenn der Controller nicht antwortet, spielen Sie dieselbe Datei noch einmal auf.',
    'firmware.retryDirect':
        'Verbinden Sie sich wieder, falls die Verbindung beendet wurde. Spielen Sie dann dieselbe Datei noch einmal auf. Wenn der Controller sie nicht anfordert, lassen Sie den Adapter eingesteckt, und schalten Sie das Fahrzeug aus und nach 30 Sekunden wieder ein. Spielen Sie die Datei danach noch einmal auf. Wenn Revvia sich nicht verbinden kann, schalten Sie das Fahrzeug aus, starten Sie die Verbindung, und schalten Sie das Fahrzeug ein, wenn Revvia dazu auffordert.',
    'firmware.again': 'Zurück',
    'problem.firmwareFile':
        'Das ist keine Firmware für einen Controller mit CAN-Bus, oder die Datei ist beschädigt.',
    'problem.firmwareChannel':
        'Der Controller benutzt einen anderen CAN-Kanal. Stellen Sie ihn zuerst auf Kanal A um.',
    'problem.firmwareAdapter':
        'Dieser Adapter kann keine Firmware aufspielen. Benutzen Sie Revvia CAN Bridge, einen USB-CAN-Adapter oder den blauen USB-Adapter.',
    'problem.firmwareRefused':
        'Der Adapter hat die Datei nicht angenommen. Stecken Sie ihn neu ein, verbinden Sie sich, und versuchen Sie es noch einmal.',
    'problem.firmwareBusy':
        'Der Adapter antwortet nicht. Er arbeitet vielleicht noch, also warten Sie 2 Minuten. Stecken Sie ihn dann neu ein, verbinden Sie sich, und versuchen Sie es noch einmal.',
    'problem.firmwareNotSent':
        'Es wurde nichts an den Controller gesendet. Trennen Sie andere Adapter, verbinden Sie sich neu, und versuchen Sie es noch einmal.',
    'problem.firmwareNoStart': 'Der Controller fordert die Datei nicht an.',
    'problem.firmwareStopped':
        'Der Controller hat nicht die ganze Datei angenommen.',
    'problem.firmwareUnsure':
        'Der Adapter hat nicht die ganze Datei bestätigt. Spielen Sie sie noch einmal auf, außer wenn der Adapter zweimal kurz gepiept hat.',

    // Ending the factory mode
    'unlock.title': 'Controller entsperren',
    'unlock.intro':
        'Dieser Controller ist im Werksmodus, mit der Nummer 15 als Marke. Viele nennen das ein gesperrtes „busbar limit“. Er speichert keine der Einstellungen, die Sie schreiben, daher sind nach einem Neustart die alten wieder da.',
    'unlock.what':
        'Das Entsperren beendet das. Die Marke wird zu „Allgemein“, und die anderen Einstellungen werden so zurückgeschrieben, wie sie gelesen wurden. Revvia schreibt ein paar Mal und startet den Controller jedes Mal danach neu. Das dauert ungefähr eine Minute.',
    'unlock.limitRisk':
        'Der Controller bekommt auch einen neuen höchsten einstellbaren Wert für „Strom-Grenzwert im Sportmodus“ und „Ladestrom-Grenzwert“. Zu viel Strom kann den Akku, die Leitungen und den Controller beschädigen oder einen Brand auslösen.',
    'unlock.others':
        'Bei „Überspannungs-Grenzwert“, „Phasenstrom-Grenzwert“ und „Feldschwächung im Sportmodus“ wird der jetzige Wert zum höchsten einstellbaren Wert.',
    'unlock.limit': 'Neuer höchster Strom (A)',
    'unlock.range': '{min} bis {max} A',
    'unlock.start': 'Entsperren',
    'unlock.question':
        'Diesen Controller entsperren und bis zu {limit} A erlauben?',
    'unlock.keep':
        'Schalten Sie das Fahrzeug nicht aus, berühren Sie den Gasgeber nicht, und schließen Sie diese Seite nicht.',
    'unlock.step.limits': 'Schritt 1 von 3: neue Grenzwerte',
    'unlock.step.brand': 'Schritt 2 von 3: neue Marke',
    'unlock.step.brandAgain': 'Schritt 2 von 3: neue Marke, noch einmal',
    'unlock.step.undervoltage': 'Schritt 3 von 3: Werksmodus wird beendet',
    'unlock.step.restore':
        'Der Unterspannungs-Grenzwert wird auf den alten Wert zurückgestellt',
    'unlock.result.unlocked':
        'Der Controller ist entsperrt und speichert wieder Einstellungen. Die Grenzwerte für den Strom sind noch wie vorher. Sie können sie jetzt ändern.',
    'unlock.result.locked':
        'Der Controller ist noch gesperrt. Seine Einstellungen sind dieselben wie vorher.',
    'unlock.result.notRestarted':
        'Nichts zeigt, dass der Controller neu gestartet ist, daher hat Revvia aufgehört. Schalten Sie das Fahrzeug aus und wieder ein, und verbinden Sie sich erneut. Vergleichen Sie dann auf der Seite zum Schreiben.',
    'unlock.result.different':
        'Der Controller hat nicht die Einstellungen, die er haben sollte. Benutzen Sie das Fahrzeug nicht, bis sie richtig sind. Die Seite zum Schreiben zeigt, was anders ist.',
    'unlock.result.failed':
        'Das Entsperren wurde vorzeitig beendet. Schalten Sie das Fahrzeug aus und wieder ein, verbinden Sie sich erneut, und vergleichen Sie auf der Seite zum Schreiben. Dann können Sie es noch einmal versuchen.',
    'unlock.result.notStarted': 'Es wurde nichts an den Controller gesendet.',
    'unlock.result.unstored':
        'Der Controller ist noch gesperrt. Nach dem Neustart hat er andere Einstellungen als vorher. Vielleicht hat er die von vorher nie gespeichert. Benutzen Sie das Fahrzeug nicht, bis die Einstellungen richtig sind. Dann können Sie es noch einmal versuchen.',
    'unlock.undervoltageRisk':
        'Benutzen Sie das Fahrzeug nicht, bevor Sie verglichen haben. Der Unterspannungs-Grenzwert beträgt möglicherweise 2,1 V, was den Akku kaum schützt.',
    'unlock.showWrite': 'Seite zum Schreiben öffnen',
    'unlock.cannot.notLocked':
        'Dieser Controller ist nicht gesperrt. Die Nummer seiner Marke ist nicht 15.',
    'unlock.cannot.fault':
        'Der Controller meldet einen Fehler bei sich selbst oder seinem Speicher, oder dass sich der Motor gedreht hat, als er es nicht sollte. Revvia entsperrt ihn mit diesem Fehler nicht.',
    'unlock.cannot.edits': 'Machen Sie zuerst Ihre Änderungen rückgängig.',
    'unlock.cannot.learning':
        'Ein Port ist auf Selbstlernen eingestellt, daher kann sich der Motor bei einem Neustart von selbst drehen. Revvia entsperrt einen solchen Controller nicht.',
    'unlock.cannot.restart':
        'Der Controller zeigt möglicherweise Einstellungen an, die er nicht gespeichert hat. Schalten Sie das Fahrzeug aus und wieder ein, und verbinden Sie sich erneut. Wenn etwas mit Revvia geschrieben wurde, vergleichen Sie es zuerst auf der Seite zum Schreiben. Wenn diese Meldung bleibt, hat der Controller möglicherweise einen Fehler. Mit diesem Fehler kann Revvia ihn nicht entsperren.',
    'unlock.cannot.which':
        'Geben Sie zuerst auf der Seite zum Schreiben an, ob das der Controller ist, in den zuvor geschrieben wurde.',
    'unlock.cannot.unusual':
        'Das Entsperren könnte eine Einstellung ändern: Ein Strom oder eine Spannung ist sehr hoch, oder der Unterspannungs-Grenzwert beträgt 2,1 V.',
    'problem.unlockLimit': 'Geben Sie eine ganze Zahl von {min} bis {max} ein.',
    'problem.unlockRefused':
        'Der Controller ist nicht so, wie er vorher war, daher hat Revvia aufgehört.',
    'problem.unlockFault':
        'Der Controller meldet einen Fehler bei sich selbst oder seinem Speicher, oder dass sich der Motor gedreht hat, als er es nicht sollte. Daher hat Revvia aufgehört.',

    'remote.title': 'Fernsteuerung',
    'remote.open': 'Fernsteuerung öffnen',
    'remote.dangerTitle': 'Der Motor wird sich drehen',
    'remote.dangerWheel':
        'Stellen Sie das Fahrzeug auf einen Ständer, mit den Antriebsrädern vom Boden abgehoben.',
    'remote.dangerSwitch':
        'Halten Sie den Schalter des Fahrzeugs in Reichweite. Er ist der einzige Stopp, der immer funktioniert.',
    'remote.dangerIgnored':
        'Parkmodus, Gasgeber, Bremsen und Seitenständer bewirken währenddessen nichts.',
    'remote.confirm':
        'Das Fahrzeug steht auf einem Ständer, mit den Antriebsrädern vom Boden abgehoben, und ich kann den Schalter erreichen.',
    'remote.level': 'Höchstes Gas',
    'remote.percent': '{percent} %',
    'remote.offline': 'Verbinden Sie sich zuerst mit dem Controller.',
    'remote.start': 'Steuerung übernehmen',
    'remote.stop': 'STOPP',
    'remote.forward': 'Halten: vorwärts',
    'remote.reverse': 'Halten: rückwärts',
    'remote.stillTurning':
        'Der Motor dreht sich noch. Warten Sie, bis er stillsteht, und drücken Sie noch einmal.',
    'remote.throttle': 'Gas',
    'remote.phase.reading': 'Einstellungen werden gelesen',
    'remote.phase.watching': 'Es wird geprüft, ob der Motor stillsteht',
    'remote.phase.taking': 'Steuerung wird übernommen',
    'remote.phase.ready':
        'Bereit. Halten Sie eine Schaltfläche gedrückt, um den Motor zu drehen.',
    'remote.phase.running': 'Läuft. Lassen Sie los, um das Gas wegzunehmen.',
    'remote.phase.stopping': 'Steuerung wird zurückgegeben',
    'remote.phase.coasting': 'Warten, bis der Motor stillsteht',
    'remote.mayTurn':
        'Der Motor dreht sich möglicherweise noch. Schalten Sie das Fahrzeug aus.',
    'remote.oldFault':
        '„Gasgeber-Fehler“ ist nach der Fernsteuerung normal. Er verschwindet, wenn Sie fahren oder das Fahrzeug neu starten.',
    'remote.gear':
        'Die Fahrstufe ist jetzt Mittel. Wählen Sie wieder Ihre, bevor Sie fahren.',
    'remote.again': 'Noch einmal starten',
    'remote.ended':
        'Sie haben gestoppt. Das Fahrzeug hat seine Steuerung zurück.',
    'remote.reason.answer': 'Gestoppt: Der Controller hat nicht geantwortet.',
    'remote.reason.battery':
        'Die Akkuspannung von {voltage} V liegt außerhalb der Grenzwerte des Controllers.',
    'remote.reason.calibration':
        'Die Spannungs- oder Stromkalibrierung im Controller ist ungewöhnlich, daher ist die Fernsteuerung nicht sicher.',
    'remote.reason.current':
        'Gestoppt: {current} A sind zu viel für einen Motor ohne Last. Prüfen Sie, dass nichts ihn blockiert.',
    'remote.reason.fault': 'Der Controller meldet: {faults}',
    'remote.reason.hidden':
        'Gestoppt: Die App war nicht mehr auf dem Bildschirm.',
    'remote.reason.idle':
        'Gestoppt: Eine Minute lang wurde keine Schaltfläche benutzt.',
    'remote.reason.left': 'Gestoppt: Sie haben die Seite verlassen.',
    'remote.reason.lost':
        'Die Verbindung ist ausgefallen, oder ein anderer Tab benutzt sie. Der Controller stoppt von selbst eine halbe Sekunde nach der letzten Nachricht.',
    'remote.reason.moving':
        'Der Motor dreht sich mit {rpm} RPM. Warten Sie, bis er stillsteht.',
    'remote.reason.brake':
        'Die Bremse ist betätigt. Lassen Sie sie los und starten Sie noch einmal.',
    'remote.reason.notTaken':
        'Der Controller blieb im Parkmodus und hat die Fernsteuerung nicht angenommen.',
    'remote.reason.otherButton': 'Gestoppt: Beide Richtungen wurden gedrückt.',
    'remote.reason.paused':
        'Gestoppt: Der Browser hat die App für {ms} ms angehalten. Schließen Sie andere Apps und versuchen Sie es noch einmal.',
    'remote.reason.speed':
        'Gestoppt: {rpm} RPM sind mehr, als bei diesem Gas zu erwarten ist.',
    'remote.reason.throttle':
        'Die Gasgeber-Spannungen im Controller passen nicht zusammen. Prüfen Sie sie zuerst.',
    'remote.reason.unread':
        'Die Einstellungen wurden zweimal gelesen und waren nicht gleich. Versuchen Sie es noch einmal.',
    'throttle.title': 'Gasgeber-Kalibrierung',
    'throttle.open': 'Mit dem echten Gasgeber vergleichen',
    'throttle.how': 'So messen Sie',
    'throttle.measure': 'Messen',
    'throttle.safety':
        'Stellen Sie das Fahrzeug auf einen Ständer, mit den Antriebsrädern vom Boden abgehoben. Ohne Parkmodus dreht sich der Motor mit voller Geschwindigkeit, wenn Sie Gas geben.',
    'throttle.wires':
        'Berühren Sie nur die dünnen Leitungen des Gasgebers, und verbinden Sie nie zwei davon. Die dicken führen die gefährliche Spannung des Akkus.',
    'throttle.stepStand':
        'Schalten Sie das Fahrzeug ein, und lassen Sie es im Parkmodus, wenn es einen hat.',
    'throttle.stepProbe':
        'Multimeter: Gleichspannung (V), rote Messleitung in der Buchse für V, nicht A. Schwarze Messspitze an die Masseleitung, von der Rückseite des Steckers.',
    'throttle.stepSupply':
        'Rote Messspitze an die Versorgungsleitung: oft nahe 5 V.',
    'throttle.stepClosed':
        'Rote Messspitze an die Signalleitung, Gasgeber losgelassen. Drei Messwerte: nach langsamem Schließen, nach dem Zurückschnappen und während Sie sein Kabel bewegen.',
    'throttle.stepOpen':
        'Öffnen Sie den Gasgeber langsam bis zum Ende, nur für einen Moment. Drei Messwerte.',
    'throttle.closed': 'Geschlossen',
    'throttle.opened': 'Ganz geöffnet',
    'throttle.reading': 'Messwert {number}, in V',
    'throttle.supply': 'Versorgungsleitung, in V',
    'throttle.needed':
        'Geben Sie die Versorgung, mindestens zwei Messwerte des geschlossenen Gasgebers und einen des geöffneten Gasgebers ein.',
    'throttle.spread':
        'Messwerte derselben Stellung liegen weit auseinander. Der Gasgeber klemmt möglicherweise, oder ein Kontakt ist möglicherweise schlecht. Beheben Sie das, bevor Sie Einstellungen ändern.',
    'throttle.result': 'Vergleichen',
    'throttle.noSettings':
        'Verbinden Sie sich mit dem Controller oder öffnen Sie eine Datei, um zu vergleichen.',
    'throttle.now': 'Jetzt {value}.',
    'throttle.suggested': 'Vorschlag: {value}',
    'throttle.allFit':
        'Die Einstellungen passen zu Ihrem Gasgeber. Es ist keine Änderung nötig.',
    'throttle.someWrong':
        'Einstellungen, die nicht zu Ihrem Gasgeber passen: {count}',
    'throttle.use': 'Vorgeschlagene Werte verwenden',
    'throttle.verdict.close': 'Zu nah an der Einstellung daneben.',
    'throttle.verdict.creeps':
        'Zu niedrig: Der Motor kann sich von selbst drehen.',
    'throttle.verdict.early': 'Niedrig: Vollgas kommt früh.',
    'throttle.verdict.faults':
        'Normale Benutzung verursacht einen Gasgeber-Fehler.',
    'throttle.verdict.fits': 'Passt.',
    'throttle.verdict.late':
        'Hoch: Der erste Teil des Gasgebers bewirkt nichts.',
    'throttle.verdict.never': 'Zu hoch: Vollgas wird nicht immer erreicht.',
    'throttle.verdict.tight': 'Funktioniert, aber nur knapp.',
    'throttle.verdict.unnoticed':
        'Eine gebrochene Leitung oder ein Kurzschluss wird möglicherweise nicht bemerkt.',
    'throttle.problem.highOpen':
        'Geöffneter Gasgeber: zu nah an der Versorgungsspannung, um einen Kurzschluss zu bemerken. Messen Sie noch einmal, und prüfen Sie den Gasgeber.',
    'throttle.problem.lowClosed':
        'Geschlossener Gasgeber: zu nah an 0 V, um eine gebrochene Leitung zu bemerken. Messen Sie noch einmal, und prüfen Sie den Gasgeber.',
    'throttle.problem.number': 'Geben Sie Zahlen wie 1.25 ein.',
    'throttle.problem.range':
        'Geschlossener und geöffneter Gasgeber liegen für sichere Einstellungen zu nah beieinander. Messen Sie noch einmal, und prüfen Sie den Gasgeber.',
    'throttle.problem.swapped':
        'Die Spannung muss steigen, wenn sich der Gasgeber öffnet. Messen Sie noch einmal, und vertauschen Sie nicht einfach die Zahlen. Wenn sie wirklich sinkt, verwenden Sie diese Einstellungen nicht: Der Motor könnte mit voller Leistung anlaufen.',
    'throttle.problem.voltage':
        'Diese Spannungen sind bei einem Gasgeber nicht möglich. Die Versorgung beträgt 3 bis 5,5 V, und das Signal ist niedriger.',
};
