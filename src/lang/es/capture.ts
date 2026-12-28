import type { LanguageData } from '../../i18n/languages';

// The Spanish texts of en-us-capture.ts, in the same order
export const esCapture: LanguageData = {
    'capture.title': 'Captura',

    // Choices
    'capture.adapter': 'Adaptador',
    'capture.source.bluetooth': 'Adaptador CAN Bluetooth',
    'capture.source.usb': 'Adaptador USB CAN con candleLight',
    'capture.source.usbSerial': 'Adaptador USB CAN como puerto serie',
    'capture.bitRate': 'Velocidad del bus CAN',
    'capture.kbit': '{count} kbit/s',

    // Recording
    'capture.start': 'Iniciar grabación',
    'capture.stop': 'Detener grabación',
    'capture.connecting': 'Conectando con el adaptador',
    'capture.questionParked':
        'El vehículo está estacionado, y sigue estacionado durante la grabación.',
    'capture.questionAgree': 'Grabar con este adaptador',
    // In the bar below every page, so these are short
    'capture.bar.recording': 'Grabando CAN',
    'capture.bar.stopping': 'Obteniendo las últimas tramas',
    'capture.bar.disconnected': 'Adaptador desconectado',
    'capture.bar.errors': 'Solo errores, ¿velocidad equivocada?',
    'capture.bar.quiet': 'No se recibe nada',
    'capture.bar.wrongSpeed':
        'No se recibe nada. Detenga si el vehículo está encendido',
    'capture.bar.space': 'Queda poco espacio',
    'capture.bar.lost': 'Faltan tramas',
    'capture.bar.maybe': 'Pueden faltar tramas',
    'capture.bar.ended': 'La grabación terminó por un problema.',
    'capture.bar.notStarted': 'La grabación no empezó.',
    'capture.bar.cutOff': 'Una grabación quedó cortada.',
    'capture.bar.cutOffUsb':
        'Una grabación quedó cortada. Desenchufe el adaptador USB CAN',
    'capture.bar.show': 'Mostrar',
    // For screen readers
    'capture.announce.stored': 'Grabación almacenada',
    'capture.announce.empty': 'No se recibió nada. La grabación está vacía.',
    'capture.announce.short': 'La grabación terminó por un problema.',
    'capture.time': 'Tiempo',
    'capture.frames': 'Tramas',
    'capture.rate': 'Por segundo',
    'capture.missing': 'Faltan',
    'capture.missingUnknown': '{count}, quizás más',
    'capture.busErrors':
        'Solo se reciben errores. La velocidad probablemente es equivocada. Detenga y pruebe otra.',
    'capture.warning.damaged':
        'Algunos mensajes del adaptador no se pudieron leer, así que pueden faltar tramas.',

    // Marks
    'capture.mark': 'Marcar',
    'capture.markKey': 'Alt+M',
    'capture.marks': 'Marcas',
    'capture.markSet': 'Marca {mark}: {time}',
    'capture.markTitle': 'Marca {mark}',
    'capture.markTime': '{time} ({passed} después del inicio)',
    'capture.markNote': 'Nota de la marca {mark}',
    'capture.notePlaceholder': '¿Qué ocurrió?',
    'capture.undo': 'Deshacer',
    'capture.undoMark': 'Deshacer la marca {mark}',
    'capture.undone': 'Deshecha',
    'capture.restore': 'Restaurar',
    'capture.restoreMark': 'Restaurar la marca {mark}',

    // Guided steps
    'capture.steps': 'Pasos guiados',
    'capture.step.quiet': 'Minuto en calma',
    'capture.step.actions': 'Freno, modo y batería',
    'capture.quickMark.brake': 'Freno',
    'capture.quickMark.mode': 'Modo cambiado',
    'capture.quickMark.battery': 'Nivel de la batería',
    'capture.step.settings': 'Leer ajustes',
    'capture.step.live': 'Datos en vivo',
    'capture.step.program': 'Otro programa',
    'capture.stepStartButton': 'Iniciar',
    'capture.stepEndButton': 'Terminar',
    'capture.stepRunning': 'En curso',
    'capture.stepLeft': 'Segundos restantes: {count}',
    'capture.stepConnect': 'Conectar el controlador',
    'capture.stepDisconnect': 'Desconectar el controlador',
    'capture.notQuiet':
        'El controlador está conectado, así que esto no está en calma. Desconéctelo primero.',

    // The recording that just ended
    'capture.result.stored':
        'Grabación almacenada: {duration}, {frames} tramas',
    'capture.result.stored#frames.one':
        'Grabación almacenada: {duration}, {frames} trama',
    'capture.result.short':
        'La grabación terminó demasiado pronto. Almacenado: {duration}, {frames} tramas',
    'capture.result.short#frames.one':
        'La grabación terminó demasiado pronto. Almacenado: {duration}, {frames} trama',
    'capture.result.empty':
        'No se recibió nada, así que esta grabación está vacía.',
    'capture.emptyHelp':
        'Compruebe que el vehículo está encendido y que los cables están conectados, o pruebe otra velocidad.',
    'capture.notesFirst':
        'Escriba abajo qué ocurrió en cada marca, y después guarde el archivo.',
    'capture.another': 'Otra grabación',

    // Stored recordings
    'capture.recordings': 'Grabaciones en este dispositivo',
    'capture.noRecordings': 'Todavía no hay grabaciones.',
    'capture.recordingFrom': '{date}, {time}',
    'capture.recordingDetails': '{duration}, {frames} tramas, {size}',
    'capture.recordingDetails#frames.one': '{duration}, {frames} trama, {size}',
    'capture.megabytes': '{count} MB',
    'capture.space':
        'Las grabaciones usan {used}. Hay espacio para unos {left} más.',
    'capture.spaceUnknown': 'Las grabaciones usan {used}.',
    'capture.inOtherTab': 'Se está grabando en otra pestaña',
    'capture.cutOff': 'Falta el final.',
    'capture.unfinishedUsb':
        'Si el adaptador USB CAN sigue enchufado, desenchúfelo ahora de la computadora. Puede haber seguido activo en el bus CAN sin Revvia.',
    'capture.keep': 'Conservarla',
    'capture.save': 'Guardar archivo',
    'capture.saving': 'Preparando el archivo: {percent} %',
    'capture.saveFailed': 'No se pudo preparar el archivo.',
    'capture.showMarks': 'Marcas y notas',
    'capture.delete': 'Eliminar',
    'capture.deleteQuestion':
        '¿Eliminar esta grabación de este dispositivo? Esto no se puede deshacer. Los archivos que guardó se conservan.',
    'capture.deleteDetails': '{date}, {time}, {duration}, {frames} tramas',
    'capture.deleteDetails#frames.one':
        '{date}, {time}, {duration}, {frames} trama',
    'capture.notExported': 'No la ha guardado como archivo.',
    'capture.changedSinceExport':
        'No la ha guardado como archivo desde el último cambio.',

    // Help
};
