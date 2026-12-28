import type { LanguageData } from '../../i18n/languages';

// The German texts of en-us-capture.ts, in the same order
export const deCapture: LanguageData = {
    'capture.title': 'Mitschnitt',

    // Choices
    'capture.adapter': 'Adapter',
    'capture.source.bluetooth': 'Bluetooth-CAN-Adapter',
    'capture.source.usb': 'USB-CAN-Adapter mit candleLight',
    'capture.source.usbSerial': 'USB-CAN-Adapter als serielle Schnittstelle',
    'capture.bitRate': 'Geschwindigkeit des CAN-Busses',
    'capture.kbit': '{count} kbit/s',

    // Recording
    'capture.start': 'Aufzeichnung starten',
    'capture.stop': 'Aufzeichnung stoppen',
    'capture.connecting': 'Verbindung zum Adapter wird hergestellt',
    'capture.questionParked':
        'Das Fahrzeug ist geparkt und bleibt während der Aufzeichnung geparkt.',
    'capture.questionAgree': 'Mit diesem Adapter aufzeichnen',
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
    'capture.busErrors':
        'Es werden nur Fehler empfangen. Die Geschwindigkeit ist wahrscheinlich falsch. Stoppen Sie und versuchen Sie eine andere.',
    'capture.warning.damaged':
        'Einige Nachrichten des Adapters konnten nicht gelesen werden, daher können Frames fehlen.',

    // Marks
    'capture.mark': 'Markieren',
    'capture.markKey': 'Alt+M',
    'capture.marks': 'Markierungen',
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
    'capture.step.actions': 'Bremse, Modus und Akku',
    'capture.quickMark.brake': 'Bremse',
    'capture.quickMark.mode': 'Modus gewechselt',
    'capture.quickMark.battery': 'Akkustand',
    'capture.step.settings': 'Einstellungen lesen',
    'capture.step.live': 'Livedaten',
    'capture.step.program': 'Ein anderes Programm',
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
    'capture.notesFirst':
        'Schreiben Sie unten auf, was bei jeder Markierung passiert ist, und speichern Sie dann die Datei.',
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
    'capture.unfinishedUsb':
        'Wenn der USB-CAN-Adapter noch eingesteckt ist, ziehen Sie ihn jetzt vom Computer ab. Er ist möglicherweise ohne Revvia auf dem CAN-Bus aktiv geblieben.',
    'capture.keep': 'Behalten',
    'capture.save': 'Datei speichern',
    'capture.saving': 'Datei wird vorbereitet: {percent} %',
    'capture.saveFailed': 'Die Datei konnte nicht vorbereitet werden.',
    'capture.showMarks': 'Markierungen und Notizen',
    'capture.delete': 'Löschen',
    'capture.deleteQuestion':
        'Diese Aufzeichnung von diesem Gerät löschen? Das kann nicht rückgängig gemacht werden. Dateien, die Sie gespeichert haben, bleiben.',
    'capture.deleteDetails': '{date}, {time}, {duration}, {frames} Frames',
    'capture.deleteDetails#frames.one':
        '{date}, {time}, {duration}, {frames} Frame',
    'capture.notExported': 'Sie haben sie nicht als Datei gespeichert.',
    'capture.changedSinceExport':
        'Sie haben sie seit der letzten Änderung nicht als Datei gespeichert.',

    // Help
};
