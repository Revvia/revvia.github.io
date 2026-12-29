import { html } from 'fudgel';
import type { LanguageData } from '../../i18n/languages';

// The German texts of en-us-capture.ts, in the same order
export const deCapture: LanguageData = {
    'capture.title': 'Mitschnitt',

    // Choices
    'capture.adapter': 'Adapter',
    'capture.source.bluetooth': 'Bluetooth-CAN-Adapter',
    'capture.source.usb': 'USB-CAN-Adapter mit candleLight',
    'capture.source.usbSerial': 'USB-CAN-Adapter als serielle Schnittstelle',
    'capture.unsupported.bluetooth': 'Dieser Browser hat kein Bluetooth.',
    'capture.unsupported.usb': 'Dieser Browser kann keine USB-Geräte benutzen.',
    'capture.unsupported.usbSerial':
        'Dieser Browser kann keine seriellen Schnittstellen benutzen.',
    'capture.bitRate': 'Geschwindigkeit des CAN-Busses',
    'capture.kbit': '{count} kbit/s',
    'capture.bitRateHelp': 'Beginnen Sie mit 250.',
    'capture.safetyHtml': html`
        <p>
            ⚠ Stecken Sie den Adapter nie während der Fahrt ein, und setzen Sie
            ihn nie während der Fahrt zurück. Schalten Sie seinen
            Abschlusswiderstand aus (120 Ohm).
        </p>
    `,

    // Recording
    'capture.start': 'Aufzeichnung starten',
    'capture.stop': 'Aufzeichnung stoppen',
    'capture.connecting': 'Verbindung zum Adapter wird hergestellt',
    'capture.connectingHelp':
        'Wählen Sie Ihren Adapter in der Liste. Wenn das Telefon fragt, ob gekoppelt werden soll, erlauben Sie es.',
    'capture.question': 'Dieser Adapter kann das Fahrzeug stören',
    'capture.questionHtml': html`
        <p>
            Er bestätigt die Nachrichten anderer. Bei einer falschen
            Geschwindigkeit stört er den CAN-Bus: Teile des Fahrzeugs können
            Fehler melden oder nicht mehr funktionieren, bis das Fahrzeug aus-
            und wieder eingeschaltet wird. Ein schlechter Adapter kann das auch
            bei der richtigen Geschwindigkeit tun.
        </p>
        <p>
            Wenn das Fahrzeug einen Fehler anzeigt, stoppen Sie die
            Aufzeichnung, ziehen Sie den Adapter vom Computer ab und schalten
            Sie das Fahrzeug aus und wieder ein. Ziehen Sie ihn auch ab, wenn
            diese Seite abstürzt oder neu geladen wird oder der Adapter nicht
            mehr antwortet. Er kann ohne Revvia aktiv bleiben.
        </p>
        <p>
            Er ist noch nicht aktiv. Wenn Sie nicht sicher sind, brechen Sie ab.
        </p>
    `,
    'capture.questionParked':
        'Das Fahrzeug ist geparkt und bleibt während der Aufzeichnung geparkt.',
    'capture.questionSpeed':
        'Ich habe nachgesehen: Der CAN-Bus dieses Fahrzeugs hat eine Geschwindigkeit von {count} kbit/s.',
    'capture.questionAgree': 'Mit diesem Adapter aufzeichnen',
    'capture.stopping':
        'Die letzten Frames werden gespeichert. Das kann einige Sekunden dauern.',

    // In the bar below every page, so these are short
    'capture.bar.recording': 'CAN-Aufzeichnung',
    'capture.bar.stopping': 'Letzte Frames werden geholt',
    'capture.bar.disconnected': 'Adapter getrennt',
    'capture.bar.errors': 'Nur Fehler, falsche Geschwindigkeit?',
    'capture.bar.quiet': 'Nichts empfangen',
    'capture.bar.wrongSpeed':
        'Nichts empfangen. Stoppen, wenn das Fahrzeug an ist',
    'capture.bar.space': 'Wenig Platz übrig',
    'capture.bar.lost': 'Frames fehlen',
    'capture.bar.maybe': 'Vielleicht fehlen Frames',
    'capture.bar.ended': 'Die Aufzeichnung endete wegen eines Problems.',
    'capture.bar.notStarted': 'Die Aufzeichnung hat nicht begonnen.',
    'capture.bar.cutOff': 'Eine Aufzeichnung wurde abgebrochen.',
    'capture.bar.cutOffUsb':
        'Eine Aufzeichnung wurde abgebrochen. Ziehen Sie den USB-CAN-Adapter ab',
    'capture.bar.show': 'Anzeigen',
    // For screen readers
    'capture.announce.stored': 'Aufzeichnung gespeichert',
    'capture.announce.empty':
        'Es wurde nichts empfangen. Die Aufzeichnung ist leer.',
    'capture.announce.short': 'Die Aufzeichnung endete wegen eines Problems.',
    'capture.time': 'Zeit',
    'capture.frames': 'Frames',
    'capture.rate': 'Pro Sekunde',
    'capture.missing': 'Fehlend',
    'capture.missingUnknown': '{count}, vielleicht mehr',
    'capture.neverReceived':
        'Es wird nichts empfangen. Ist das Fahrzeug an? Sind CAN H und CAN L verbunden und nicht vertauscht? Wenn das alles stimmt, versuchen Sie eine andere Geschwindigkeit.',
    'capture.neverReceivedSpeed':
        'Es wird nichts empfangen. Das ist normal, solange das Fahrzeug aus ist. Wenn es an ist, stoppen Sie jetzt und ziehen Sie den Adapter vom Computer ab: Die Geschwindigkeit ist wahrscheinlich falsch, und er stört den CAN-Bus. Versuchen Sie keine anderen Geschwindigkeiten. Prüfen Sie zuerst CAN H und CAN L.',
    'capture.nothingNow':
        'Im Moment wird nichts empfangen. Wenn das Fahrzeug an ist, stoppen Sie, stecken Sie den Adapter neu ein, während das Fahrzeug geparkt ist, und starten Sie eine neue Aufzeichnung.',
    'capture.busErrors':
        'Es werden nur Fehler empfangen. Die Geschwindigkeit ist wahrscheinlich falsch. Stoppen Sie und versuchen Sie eine andere.',
    'capture.interrupted':
        'Der Adapter ist getrennt. Es wird versucht, ihn wieder zu verbinden. Gehen Sie näher heran und prüfen Sie, ob er Strom hat.',
    'capture.lowSpace':
        'Dieses Gerät ist fast voll. Die Aufzeichnung endet, wenn es voll ist.',
    'capture.warning.lost':
        'Es fehlen Frames, weil der Adapter oder die Verbindung zu langsam war.',
    'capture.warning.lostUnknown':
        'Es fehlen Frames, und niemand weiß, wie viele.',
    'capture.warning.damaged':
        'Einige Nachrichten des Adapters konnten nicht gelesen werden, daher können Frames fehlen.',
    'capture.warning.interrupted':
        'Die Verbindung zum Adapter war unterbrochen, daher können Frames fehlen.',
    'capture.warning.background':
        'Diese Seite war im Hintergrund, daher können Frames fehlen.',

    // Marks
    'capture.mark': 'Markieren',
    'capture.markKey': 'Alt+M',
    'capture.marks': 'Markierungen',
    'capture.marksHelp':
        'Drücken Sie „Markieren“, wenn etwas passiert, zum Beispiel wenn Sie die Bremse betätigen.',
    'capture.markSet': 'Markierung {mark} um {time}',
    'capture.markTitle': 'Markierung {mark}',
    'capture.markTime': '{time} ({passed} nach dem Start)',
    'capture.markNote': 'Notiz zu Markierung {mark}',
    'capture.notePlaceholder': 'Was ist passiert?',
    'capture.undo': 'Rückgängig',
    'capture.undoMark': 'Markierung {mark} rückgängig machen',
    'capture.undone': 'Rückgängig gemacht',
    'capture.restore': 'Wiederherstellen',
    'capture.restoreMark': 'Markierung {mark} wiederherstellen',

    // Guided steps
    'capture.steps': 'Geführte Schritte',
    'capture.step.quiet': 'Ruhige Minute',
    'capture.stepHelp.quiet':
        'Trennen Sie Revvia vom Controller. Lassen Sie das Fahrzeug eingeschaltet und geparkt, und berühren Sie eine Minute lang nichts.',
    'capture.step.actions': 'Bremse, Modus und Akku',
    'capture.stepHelp.actions':
        'Eines nach dem anderen: Drücken Sie in diesem Moment die passende Schaltfläche und warten Sie dann einige Sekunden. Halten Sie die Bremse eine Weile. Schreiben Sie den Akkustand in die Notiz.',
    'capture.quickMark.brake': 'Bremse',
    'capture.quickMark.mode': 'Modus gewechselt',
    'capture.quickMark.battery': 'Akkustand',
    'capture.step.settings': 'Einstellungen lesen',
    'capture.stepHelp.settings':
        'Liest die Einstellungen noch einmal. Braucht den Controller mit seinem eigenen Adapter.',
    'capture.step.live': 'Livedaten',
    'capture.stepHelp.live':
        'Liest eine Minute lang Livedaten, um bekannte Werte zu vergleichen. Braucht den Controller mit seinem eigenen Adapter.',
    'capture.step.program': 'Ein anderes Programm',
    'capture.stepHelp.program':
        'Zum Beispiel Firmware aufspielen. Starten Sie kurz davor, und beenden Sie den Schritt, wenn es fertig ist.',
    'capture.stepStartButton': 'Starten',
    'capture.stepEndButton': 'Beenden',
    'capture.stepRunning': 'Läuft',
    'capture.stepLeft': 'Verbleibende Sekunden: {count}',
    'capture.stepConnect': 'Controller verbinden',
    'capture.stepDisconnect': 'Controller trennen',
    'capture.notQuiet':
        'Der Controller ist verbunden, daher ist das nicht ruhig. Trennen Sie ihn zuerst.',

    // The recording that just ended
    'capture.result.stored':
        'Aufzeichnung gespeichert: {duration}, {frames} Frames',
    'capture.result.stored#frames.one':
        'Aufzeichnung gespeichert: {duration}, {frames} Frame',
    'capture.result.short':
        'Die Aufzeichnung endete zu früh. Gespeichert: {duration}, {frames} Frames',
    'capture.result.short#frames.one':
        'Die Aufzeichnung endete zu früh. Gespeichert: {duration}, {frames} Frame',
    'capture.result.empty':
        'Es wurde nichts empfangen, daher ist diese Aufzeichnung leer.',
    'capture.emptyHelp':
        'Prüfen Sie, dass das Fahrzeug an ist und die Leitungen verbunden sind, oder versuchen Sie eine andere Geschwindigkeit.',
    'capture.emptyHelpSpeed':
        'Ziehen Sie den Adapter vom Computer ab. Prüfen Sie dann die Leitungen und ob das Fahrzeug an ist. Versuchen Sie mit diesem Adapter keine anderen Geschwindigkeiten: Eine falsche stört den CAN-Bus. Wenn jetzt etwas im Fahrzeug nicht funktioniert, schalten Sie es aus und wieder ein.',
    'capture.notesFirst':
        'Schreiben Sie unten auf, was bei jeder Markierung passiert ist, und speichern Sie dann die Datei.',
    'capture.share':
        'Um zu helfen, speichern Sie die Datei und senden Sie sie an den Autor (siehe „Info“).',
    'capture.another': 'Neue Aufzeichnung',

    // Stored recordings
    'capture.recordings': 'Aufzeichnungen auf diesem Gerät',
    'capture.noRecordings': 'Es gibt noch keine Aufzeichnungen.',
    'capture.recordingFrom': '{date}, {time}',
    'capture.recordingDetails': '{duration}, {frames} Frames, {size}',
    'capture.recordingDetails#frames.one': '{duration}, {frames} Frame, {size}',
    'capture.megabytes': '{count} MB',
    'capture.space':
        'Aufzeichnungen belegen {used}. Es ist noch Platz für etwa {left}.',
    'capture.spaceUnknown': 'Aufzeichnungen belegen {used}.',
    'capture.inOtherTab': 'Wird in einem anderen Tab aufgezeichnet',
    'capture.cutOff': 'Das Ende fehlt.',
    'capture.unfinished':
        'Die Aufzeichnung vom {date}, {time} wurde abgebrochen. Sie ist bis {end} gespeichert.',
    'capture.unfinishedUsb':
        'Wenn der USB-CAN-Adapter noch eingesteckt ist, ziehen Sie ihn jetzt vom Computer ab. Er ist möglicherweise ohne Revvia auf dem CAN-Bus aktiv geblieben.',
    'capture.keep': 'Behalten',
    'capture.save': 'Datei speichern',
    'capture.saving': 'Datei wird vorbereitet: {percent} %',
    'capture.saveFailed': 'Die Datei konnte nicht vorbereitet werden.',
    'capture.saveIncomplete':
        'Die Datei wurde gespeichert, aber der Browser konnte nicht alle Frames lesen. In der Datei steht, wie viele fehlen.',
    'capture.showMarks': 'Markierungen und Notizen',
    'capture.delete': 'Löschen',
    'capture.deleteQuestion':
        'Diese Aufzeichnung von diesem Gerät löschen? Das kann nicht rückgängig gemacht werden. Dateien, die Sie gespeichert haben, bleiben.',
    'capture.deleteDetails': '{date}, {time}, {duration}, {frames} Frames',
    'capture.deleteDetails#frames.one':
        '{date}, {time}, {duration}, {frames} Frame',
    'capture.deleteAll': 'Alle Aufzeichnungen löschen',
    'capture.deleteAllQuestion':
        'Alle diese Aufzeichnungen von diesem Gerät löschen? Das kann nicht rückgängig gemacht werden. Gespeicherte Dateien bleiben, und auch eine Aufzeichnung, die noch läuft.',
    'capture.deleteAllDetails':
        'Aufzeichnungen: {count}. Nicht als Datei gespeichert oder seitdem geändert: {unsaved}.',
    'capture.deletingAll': 'Aufzeichnungen werden gelöscht',
    'capture.notExported': 'Sie haben sie nicht als Datei gespeichert.',
    'capture.changedSinceExport':
        'Sie haben sie seit der letzten Änderung nicht als Datei gespeichert.',

    // Help
    'capture.private':
        'Bevor Sie eine Datei weitergeben: Sie enthält alle Nachrichten des Fahrzeugs, Ihre Notizen, vielleicht Einstellungen und, wenn ein Aufspielen aufgezeichnet wurde, die Firmware.',
};
