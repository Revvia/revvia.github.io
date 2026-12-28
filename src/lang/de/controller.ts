import type { LanguageData } from '../../i18n/languages';

// The German texts of en-us-controller.ts, in the same order
export const deController: LanguageData = {
    'controller.title': 'Controller',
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
    'edit.was': 'Geändert, war {value}',

    // The list of all changes
    'changes.back': 'Zurück zu den Einstellungen',
    'changes.dangerous': 'Gefährlich.',
    'changes.discard': 'Alle verwerfen',
    'changes.inFile': 'Sie haben auch Änderungen an der geöffneten Datei.',
    'changes.many': '{count} Änderungen',
    'changes.many#count.one': '{count} Änderung',
    'changes.maybeInController': '{changes}, möglicherweise im Controller',
    'changes.none': 'Es gibt keine Änderungen.',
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
    'write.summary':
        '{count}. Kästchen zum Ankreuzen in dieser Liste: {needed}.',
    'write.allKnown':
        'Alle Einstellungen werden gesendet. Verglichen mit dem, was von diesem Controller gelesen wurde ({time}): {changes}',
    'write.allUnknown':
        'Alle Einstellungen werden gesendet. Was sich ändert, ist nicht bekannt',
    'write.allUnknownEdited':
        'Alle Einstellungen werden gesendet. Was sich ändert, ist nicht bekannt. Ihre eigenen Änderungen: {changes}',
    'write.cannot.noChanges': 'Es gibt keine Änderungen zum Schreiben.',
    'write.cannot.noSettings': 'Es gibt keine Einstellungen zum Schreiben.',
    'can.setting': 'Kanal {id}, {speed} (Nummer {raw})',
    'can.automatic': 'Kanal {id}, automatische Geschwindigkeit (Nummer {raw})',
    'write.tick': 'Ich möchte diese Änderung',
    'write.tickField': 'Ich möchte diese Änderung: {field}',
    'write.checks': 'Vor dem Schreiben',
    'write.missingOne': '1 Kästchen ist nicht angekreuzt.',
    'write.missingMany': '{count} Kästchen sind nicht angekreuzt.',
    'write.missingMany#count.one': '{count} Kästchen ist nicht angekreuzt.',
    'write.showMissing': 'Zum ersten gehen',
    'write.check.sameInFile':
        '{values} In der Datei steht das Gleiche wie im Controller. Ich möchte das behalten.',
    'write.check.oldFunction': '{ports} Ich möchte die neuen Funktionen.',
    'write.oldFunction':
        '{port} war vor dem Selbstlernen „{old}“ und wird „{new}“.',
    'write.check.unknownData':
        'Daten ohne bekannte Bedeutung sind ebenfalls anders. Dieser Controller hatte sie früher so, und ich möchte sie zurück.',
    'write.saveNow': 'Jetzige Einstellungen speichern',
    'write.start': 'In den Controller schreiben',
    'write.blind': 'Schreiben, ohne vorher zu lesen',
    'write.blindTitle': 'Schreiben, ohne vorher zu lesen',
    'write.formTitle': 'Was geschrieben wird',
    'write.showForm': 'Andere Änderungen zum Schreiben anzeigen',
    'write.notBlind': 'Das nicht tun',
    'write.silentTitle': 'Der Controller antwortet nicht',
    'write.unreadable.title':
        'Etwas, das hier gespeichert ist, kann nicht gelesen werden',
    'write.unreadable.action': 'Beiseitelegen',
    'write.everything': 'Alle Einstellungen werden ersetzt',
    'write.factory.title':
        'Schreiben, obwohl es möglicherweise nicht gespeichert wird?',
    'write.factory.action': 'Trotzdem schreiben',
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
    'write.failed.interrupted': 'Der Schreibvorgang wurde unterbrochen',
    'write.failed.refused': 'Diesmal wurde nichts gesendet',
    'write.failed.compare': 'Das Vergleichen hat nicht funktioniert',
    'write.earlier': 'Zuletzt verglichen: {time}',
    'write.otherOpenTitle': 'Ein anderes Problem ist nicht gelöst',
    'write.otherOpen':
        'Ein Controller hat noch ein Problem von einem anderen Schreibvorgang. Benutzen Sie das betreffende Fahrzeug nicht.',
    'write.showOther': 'Dieses anzeigen',
    'write.whichDifferent':
        'Die Einstellungen sind nicht die, die Revvia zu diesem Zeitpunkt kannte: {since}.',
    'write.whichTitle': 'Welcher Controller ist das?',
    'write.isSame': 'Derselbe',
    'write.isSameOff': 'Derselbe, er war aus',
    'write.isSameOn': 'Derselbe, er war nicht aus',
    'write.isAnother': 'Ein anderer',
    'write.notConnected':
        'Hier geht es nicht um den Controller, der jetzt verbunden ist.',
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
    'write.learned.details': 'Das Selbstlernen hat diese ermittelt: {values}.',
    'write.old.interrupted':
        'Der Schreibvorgang wurde unterbrochen, und nichts davon ist da.',
    'write.count': 'Wie gesendet: {count} von {total}.',
    'write.stillOld': '{field}: noch {now}. Es sollte {wanted} sein.',
    'write.isOther': '{field}: jetzt {now}. Es sollte {wanted} sein.',
    'write.alsoOther': 'Ebenfalls anders: {fields}.',
    'write.canOther':
        'Wahrscheinlich die CAN-Bus-Einstellungen: jetzt {now}. Es sollte {wanted} sein.',
    'write.noMemoryState':
        'Der Controller hat nicht gemeldet, ob er einen Fehler hat.',
    'write.otherBytes':
        'Daten ohne bekannte Bedeutung haben sich geändert, an: {bytes}.',
    'write.step.doNotDrive':
        'Benutzen Sie das Fahrzeug nicht, und lassen Sie das Antriebsrad vom Boden abgehoben.',
    'write.step.doNotDriveThat':
        'Benutzen Sie das betreffende Fahrzeug nicht, und lassen Sie sein Antriebsrad vom Boden abgehoben.',
    'write.step.keepOn':
        'Wenn Sie können, lassen Sie das Fahrzeug vorerst eingeschaltet.',
    'write.step.connect':
        'Prüfen Sie die Stecker und verbinden Sie sich noch einmal.',
    'write.step.learningRestart':
        'Schalten Sie das Fahrzeug aus, warten Sie 10 Sekunden und schalten Sie es ein. Lassen Sie den Motor fertig werden.',
    'write.step.test':
        'Testen Sie die Bremsen und den Gasgriff mit vom Boden abgehobenem Antriebsrad.',
    'write.step.power':
        'Wenn der Controller nicht antwortet, schalten Sie das Fahrzeug aus, warten Sie 10 Sekunden, schalten Sie es ein und verbinden Sie sich noch einmal.',
    'write.step.memoryStays':
        'Bis dahin weiß niemand, ob die Einstellungen bleiben. Wenn der Fehler nach dem Neustart noch da ist, stimmt vielleicht etwas mit den gespeicherten Einstellungen nicht.',
    'write.step.report':
        'Speichern Sie den Problembericht und bitten Sie damit um Hilfe.',
    'write.step.writeAgain':
        'Benutzen Sie „Soll-Einstellungen öffnen“ und schreiben Sie diese.',
    'write.step.stop':
        'Schreiben Sie nicht noch einmal dasselbe, denn es hat nicht funktioniert. Speichern Sie den Problembericht und bitten Sie damit um Hilfe.',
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
    'write.closeAction': 'Warnung schließen',
    'write.acceptTitle': 'Werte im Controller behalten?',
    'write.backups': 'Backups auf diesem Gerät',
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
    'risk.phaseCurrent':
        'Die Handbücher sagen, dass man den Phasenstrom nur senken soll. Zu viel oder zu lange überhitzt den Controller und lässt ihn durchbrennen.',
    'risk.reverseSpeed':
        'Ein Handbuch sagt, dass man wegen der Unfallgefahr rückwärts nicht mehr als 30 % verwenden soll.',
    'risk.startPhaseCurrent':
        'Ein Handbuch sagt, dass der Anfahr-Phasenstrom nicht höher sein darf als der Phasenstrom-Grenzwert. Der Controller kann überhitzen und durchbrennen.',
    'risk.temperature':
        'Der Motor oder der Controller wird heißer, bevor er geschützt wird, und kann beschädigt werden.',
    'risk.throttleStart':
        'Wenn das unter der Spannung des geschlossenen Gasgriffs liegt, kann der Motor von selbst anlaufen, sobald das Fahrzeug eingeschaltet ist.',

    // Electrical safety. The second is next to every advice about faults
    // that is about wires, plugs or the relay. The first is above those faults.
    'safety.wiring':
        'Hochspannung, auch wenn das Fahrzeug aus ist. Nur schauen, nicht berühren.',

    // Messages above the tabs
    'notice.fileSame':
        'Angezeigt wird die Datei {name}. Der Controller hat dieselben Einstellungen.',
    'notice.write.compare':
        'Die neuen Einstellungen wurden noch nicht nach einem Neustart verglichen. Schalten Sie das Fahrzeug aus und wieder ein, verbinden Sie sich und vergleichen Sie.',
    'notice.write.compareOld':
        'Der Controller hat die Einstellungen von vor dem letzten Schreibvorgang. Schalten Sie das Fahrzeug aus und wieder ein, verbinden Sie sich und vergleichen Sie.',
    'notice.write.memory':
        'Nur ein Neustart zeigt, was der letzte Schreibvorgang gespeichert hat. Benutzen Sie das Fahrzeug nicht, bevor Sie es aus- und wieder eingeschaltet und verglichen haben.',
    'notice.write.learning':
        'Ein Port ist noch auf Selbstlernen eingestellt. Der Motor kann sich beim nächsten Start von selbst drehen. Stellen Sie den Port zurück, wenn das Selbstlernen fertig ist.',
    'notice.reconnecting':
        'Die Bluetooth-Verbindung ist abgebrochen. Verbindet neu ...',

    // What happened to changes that were not stored in the controller

    // Tabs without settings
    'empty.unsupported':
        'Dieser Browser kann sich nicht mit einem Controller verbinden, aber Sie können eine Einstellungsdatei öffnen.',

    // Times
    'time.minutes': '{count} min',
    'time.seconds': '{count} s',

    // File tab
    'file.settings': 'Einstellungen',
    'file.open': 'Einstellungsdatei öffnen',
    'file.saveSettings': 'Einstellungsdatei speichern',
    'file.read': 'Neu lesen',
    'file.showFile': 'Geöffnete Datei anzeigen',
    'file.writing': 'Backups und Schreiben',
    'file.backups': 'Backups und Schreiben',
    'file.live': 'Livedaten',
    'file.saveLive': 'Livedaten speichern (CSV)',
    'file.clearLive': 'Livedaten löschen',
    'file.liveCleared': 'Livedaten gelöscht',
    'file.report': 'Problembericht',
    'file.saveReport': 'Problembericht speichern',
    'file.eraseReport': 'Problembericht löschen',
    'file.eraseReportQuestion':
        'Den Problembericht löschen? Ein Problem lässt sich vielleicht schwer wiederholen. Das kann nicht rückgängig gemacht werden.',
    'file.reportErased': 'Problembericht gelöscht',
    'file.saved': '{name} wurde in Ihren Downloads gespeichert',
    'file.without':
        'Nicht in der Datei, weil es nicht verwendet werden kann: {fields}.',
    'source.none': 'Es gibt noch keine Einstellungen zum Speichern.',
    'source.file': 'Jetzt angezeigt: die Datei {name}, nicht der Controller.',

    // Problems. The code of the problem is added to these.
    'problem.unknown': 'Etwas ist schiefgegangen. Einzelheiten:',
    'problem.alreadyConnected':
        'Eine andere Verbindung ist noch offen. Trennen Sie sie zuerst.',
    'problem.notPaired':
        'Der Adapter kennt dieses Gerät noch nicht. Halten Sie seine große Taste 3 Sekunden lang gedrückt, bis er cyan blinkt, starten Sie innerhalb von 60 Sekunden noch einmal und erlauben Sie das Koppeln.',
    'problem.notListening':
        'Der Adapter bestätigt nicht, dass er nur mithört, daher wird nichts aufgezeichnet. Trennen Sie ihn vom Fahrzeug.',
    'problem.usbNotSilent':
        'Dieser USB-Adapter kann nicht nur mithören, daher wird er nicht benutzt. Seine Software ist möglicherweise zu alt.',
    'problem.usbSetup':
        'Der USB-Adapter hat die Einstellungen nicht übernommen. Stecken Sie ihn neu ein und versuchen Sie es noch einmal.',
    'problem.rideFileSize': 'Diese Datei ist zu groß für eine Fahrt.',
    'problem.disconnected': 'Die Verbindung zum Controller wurde beendet.',
    'problem.writeOffline': 'Es gibt keine Verbindung zum Controller.',
    'problem.writeNoRead':
        'Der Controller hat seine Einstellungen nicht gesendet. Prüfen Sie die Verbindung und versuchen Sie es noch einmal.',
    'problem.writeNoLive':
        'Der Controller hat nicht gemeldet, ob der Motor stillsteht. Versuchen Sie es noch einmal.',
    'problem.writeMotor':
        'Der Motor dreht sich. Warten Sie, bis er stillsteht, und berühren Sie den Gasgriff nicht.',
    'problem.writeSlept':
        'Dieses Gerät war im Ruhezustand oder zu langsam, daher wurde angehalten. Lassen Sie den Bildschirm eingeschaltet.',
    'problem.writeOtherTab':
        'Ein anderer Tab von Revvia schreibt gerade. Gehen Sie zu diesem.',
    'problem.writeWhich':
        'Geben Sie zuerst an, ob das der Controller ist, in den vorher geschrieben wurde.',
    'problem.fileRead':
        'Die Datei konnte nicht gelesen werden. Wählen Sie sie noch einmal.',
    'problem.fileLine':
        'Das ist keine Einstellungsdatei. Zeile {line} ist keine Zahl von -128 bis 255.',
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
    'chart.description':
        'Diagramm für {label}: jetzt {last}, niedrigster Wert {lowest}, höchster Wert {highest}. Mit den Pfeiltasten können Sie Werte ablesen.',

    // Faults that happened
    'faults.title': 'Aufgetretene Fehler',
    'faults.active': 'Jetzt aktiv, zuerst gesehen um {first}',
    'faults.past': 'Zuerst gesehen um {first}, zuletzt um {last}',
    'faults.none': 'Keine Fehler',
    'faults.noneThen': 'Keine Fehler zu dieser Zeit',
    'faults.clear': 'Fehlerliste leeren',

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
    'fault.13': 'Überstrom (Software)',
    'fault.14': 'Gasgriff ausgefallen',
    'fault.15': 'Stromsensor-Fehler 1',
    'fault.16': 'Stromsensor-Fehler 2',
    'fault.17': 'Bremse ausgefallen',
    'fault.19': 'Treiberstufe ausgefallen',
    'fault.20': 'Kurzschluss MOSFET-High-Side',
    'fault.21': 'Phasenleitung nicht angeschlossen',
    'fault.22': 'Kurzschluss der Phasenleitung',
    'fault.23': 'Controller-Chip ausgefallen',
    'fault.24': 'Vorladung fehlgeschlagen',
    'fault.31': 'Ladezustand ist 0',
    'fault.unknown': 'Unbekannter Fehler {bit}',

    // What to check
    'faultHelp.1':
        'Der Strom war viel zu hoch. Halten Sie an, schalten Sie das Fahrzeug aus und schauen Sie nach beschädigten oder sich berührenden Motorleitungen.',
    'faultHelp.7':
        'Die Spannung des Gasgriffs liegt außerhalb ihrer Grenzwerte. Lassen Sie den Gasgriff los und schalten Sie das Fahrzeug aus und wieder ein. Wenn der Fehler wiederkommt, schalten Sie es aus und sehen Sie sich den Stecker des Gasgriffs an.',
    'faultHelp.8':
        'Der Motor hat sich gedreht, als er es nicht sollte. Benutzen Sie das Fahrzeug nicht. Prüfen Sie den Gasgriff und die Motoreinstellungen.',
    'faultHelp.15':
        'Der Controller kann den Strom nicht messen. Schalten Sie das Fahrzeug aus und wieder ein. Wenn der Fehler wiederkommt, muss der Controller möglicherweise repariert werden.',
    'faultHelp.16':
        'Der Controller kann den Strom nicht messen. Schalten Sie das Fahrzeug aus und wieder ein. Wenn der Fehler wiederkommt, muss der Controller möglicherweise repariert werden.',
    'faultHelp.17':
        'Prüfen Sie, dass die Bremsschalter funktionieren und dass die Bremse nicht die ganze Zeit betätigt ist. Testen Sie die Bremsen, bevor Sie das Fahrzeug benutzen.',
    'faultHelp.20':
        'Ein Leistungstransistor im Controller ist ausgefallen, oder Motorleitungen berühren sich. Schalten Sie das Fahrzeug aus und bewegen Sie es nicht weit. Der Controller muss möglicherweise repariert werden.',
    'faultHelp.21':
        'Eine der drei dicken Motorleitungen hat keinen Kontakt. Schalten Sie das Fahrzeug aus und sehen Sie sie sich an.',
    'faultHelp.24':
        'Der Controller konnte beim Einschalten seine Kondensatoren nicht laden. Schalten Sie das Fahrzeug aus und sehen Sie sich die Stecker des Akkus und des Hauptrelais an.',
    'faultHelp.31':
        'Der Akku meldet, dass er leer ist. Laden Sie ihn. Wenn er voll ist, schalten Sie das Fahrzeug aus und sehen Sie sich seine Stecker an.',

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
    'field.overvoltage': 'Überspannungs-Grenzwert',
    'field.softUndervoltage': 'Weicher Unterspannungs-Grenzwert',
    'field.underVoltage': 'Unterspannungs-Grenzwert',
    'field.undervoltageVariation': 'Erholung nach Unterspannung',
    'field.voltageCalibration': 'Spannungskalibrierung',
    'field.doubleVoltageDetection': 'Doppelspannungs-Erkennung',
    'field.doubleVoltageDetectHigh': 'Doppelspannung, Standard',
    'field.phaseCurrentMax': 'Phasenstrom-Grenzwert',
    'field.currentCalibration': 'Stromkalibrierung',
    'field.throttleLowProtect': 'Untere Fehlerspannung',
    'field.throttleStart': 'Startspannung',
    'field.throttleEnd': 'Vollgas-Spannung',
    'field.throttleHighProtect': 'Obere Fehlerspannung',
    'field.startingTorque': 'Anfahr-Drehmoment',
    'field.torqueSmoothingFactor': 'Einrück-Drehmoment',
    'field.rateOfRise': 'Beschleunigungsrate',
    'field.rateOfDecline': 'Verzögerungsrate',
    'field.softStart': 'Sanftanlauf',
    'field.softStartGrade': 'Stufe des Sanftanlaufs',
    'field.secureBoot': 'Sicherer Start',
    'field.model': 'Modell',
    'field.brand': 'Marke',
    'field.softwareVersion': 'Firmwareversion',
    'field.hardwareVersion': 'Hardwareversion',

    'field.maxRpmGear1': 'Drehzahl in Stufe Niedrig',
    'field.maxRpmGear2': 'Drehzahl in Stufe Mittel',
    'field.maxRpmGear3': 'Drehzahl in Stufe Hoch',
    'field.gear1AmpMax': 'Strom in Stufe Niedrig',
    'field.gear2AmpMax': 'Strom in Stufe Mittel',
    'field.gearChangingSwitch': 'Fahrstufen-Bedienung',
    'field.defaultGear': 'Fahrstufe beim Einschalten',
    'field.sportCurrentLimit': 'Strom-Grenzwert im Sportmodus',
    'field.fluxWeakening': 'Feldschwächung im Sportmodus',
    'field.sportModeTimeLimit': 'Sportmodus ist zeitlich begrenzt',
    'field.sportModeDuration': 'Dauer des Sportmodus',
    'field.sportModeRecoveryTime': 'Erholungszeit des Sportmodus',
    'field.speedLimiter': 'Geschwindigkeitsbegrenzer',
    'field.speedLimit': 'Begrenzte Geschwindigkeit',
    'field.reverseSpeedMax': 'Geschwindigkeit rückwärts',
    'field.cruiseControl': 'Tempomat',
    'field.hillDescentControlHDC': 'Bergabfahrhilfe (HDC)',
    'field.hillDescentControlSpeed': 'Drehzahl der Bergabfahrhilfe',
    'field.hillHoldControlHHC': 'Berganfahrhilfe (HHC)',
    'field.movingVehicleBooster': 'Schiebehilfe',
    'field.movingVehicleBoosterSpeed': 'Drehzahl der Schiebehilfe',
    'field.movingVehicleBoosterTorque': 'Drehmoment der Schiebehilfe',

    'field.motorVType': 'Motortyp',
    'field.polePairs': 'Polpaare',
    'field.hallShiftAngle': 'Hallsensor-Winkel',
    'field.exchangeHallYellowBlue': 'Gelbe und blaue Hall-Leitung tauschen',
    'field.exchangePhaseBlueGreen': 'Blaue und grüne Phasenleitung tauschen',
    'field.motorRotationReversed': 'Drehrichtung des Motors',
    'field.fluxCompensation': 'Feldschwächungs-Kompensation',
    'field.overModulation': 'Übermodulation (KD)',
    'field.damping': 'Dämpfung',
    'field.startPhaseCurrent': 'Anfahr-Phasenstrom',
    'field.phaseLimitCurrent': 'Verringerter Phasenstrom',
    'field.phaseLimitTime': 'Schutzzeit',
    'field.motorHighTemp': 'Motor: Leistung verringern ab',
    'field.controllerTempLimit': 'Controller: Leistung verringern ab',
    'field.regenerativeBrakingEBS': 'Rekuperation (EBS)',
    'field.lowBrake': 'Low-Bremse',
    'field.speedometerOutputOneLin': 'Tachosignal',
    'field.speedometerAdjustment': 'Tachokorrektur',

    // Ports
    'portPart.Fud': 'Variante',
    'portPart.Io': 'Richtung',
    'portPart.La': 'Anderer aktiver Pegel',
    'portPart.Program': 'Funktion',
    'portPart.Sw': 'Taster',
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
    'dangerous.canId': 'CAN-ID',
    'dangerous.canIdNone':
        'Kein Port wählt eine aus, daher ist es wahrscheinlich die Standard-ID (A).',
    'dangerous.canIdPort': 'ausgewählt von Port {name}',
    'dangerous.remote': 'Fernsteuerung',
    'dangerous.firmware': 'Firmware aufspielen',
    'dangerous.unavailable': 'Noch nicht verfügbar',
};
