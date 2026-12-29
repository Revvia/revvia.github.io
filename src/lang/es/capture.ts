import { html } from 'fudgel';
import type { LanguageData } from '../../i18n/languages';

// The Spanish texts of en-us-capture.ts, in the same order
export const esCapture: LanguageData = {
    'capture.title': 'Captura',
    'capture.contentsHtml': html` <p>
        El archivo de captura contiene todo lo del adaptador CAN, del otro
        adaptador conectado y también del GPS si lo activa aquí o para un
        recorrido. <b>No</b> se sube automáticamente a ningún sitio.
    </p>`,

    // Choices
    'capture.adapter': 'Adaptador',
    'capture.source.bluetooth': 'Adaptador CAN Bluetooth',
    'capture.source.usb': 'Adaptador USB CAN con candleLight',
    'capture.source.usbSerial': 'Adaptador USB CAN como puerto serie',
    'capture.unsupported.bluetooth': 'Este navegador no tiene Bluetooth.',
    'capture.unsupported.usb': 'Este navegador no puede usar dispositivos USB.',
    'capture.unsupported.usbSerial':
        'Este navegador no puede usar puertos serie.',
    'capture.bitRate': 'Velocidad del bus CAN',
    'capture.kbit': '{count} kbit/s',
    'capture.safety': 'No use el teléfono durante la marcha.',

    // Recording
    'capture.start': 'Iniciar grabación',
    'capture.stop': 'Detener grabación',
    'capture.connecting': 'Conectando con el adaptador',
    'capture.connectingHelp':
        'Elija su adaptador en la lista. Si el teléfono pregunta si desea vincularlo, permítalo.',
    'capture.question':
        'Este adaptador participa en el bus CAN. Si la velocidad del bus no es realmente de {count} kbit/s, partes del vehículo pueden dejar de funcionar hasta que se apague y encienda el vehículo.',
    'capture.continue': 'Continuar',
    'capture.stopping':
        'Almacenando las últimas tramas. Esto puede tardar algunos segundos.',
    // In the bar below every page, so these are short
    'capture.bar.recording': 'Grabando CAN',
    'capture.bar.stopping': 'Obteniendo las últimas tramas',
    'capture.bar.disconnected': 'Adaptador desconectado',
    'capture.bar.errors': 'Solo errores, ¿velocidad equivocada?',
    'capture.bar.quiet': 'No se recibe nada',
    'capture.bar.wrongSpeed':
        'No se recibe nada. Detenga la grabación si el vehículo está encendido',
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
    'capture.live': 'Datos en vivo',
    'capture.positions': 'Posiciones',
    'capture.missingUnknown': '{count}, quizás más',
    'capture.neverReceived':
        'No se recibe nada. ¿Está encendido el vehículo? ¿Están conectados CAN H y CAN L, y no intercambiados? Si todo eso es correcto, pruebe otra velocidad.',
    'capture.neverReceivedSpeed':
        'No se recibe nada. Si el vehículo está encendido, detenga la grabación y desenchufe el adaptador de la computadora: la velocidad probablemente es equivocada, y eso perturba la comunicación del bus CAN.',
    'capture.nothingNow':
        'Ahora no se recibe nada. Si el vehículo está encendido, detenga la grabación, vuelva a enchufar el adaptador e inicie otra grabación.',
    'capture.busErrors':
        'Solo se reciben errores. La velocidad probablemente es equivocada. Detenga y pruebe otra.',
    'capture.interrupted':
        'El adaptador está desconectado. Intentando conectar de nuevo. Acérquese, y compruebe su alimentación.',
    'capture.lowSpace':
        'Este dispositivo está casi lleno. La grabación terminará cuando esté lleno.',
    'capture.warning.lost':
        'Faltan tramas, porque el adaptador o la conexión eran demasiado lentos.',
    'capture.warning.lostUnknown': 'Faltan tramas, y nadie sabe cuántas.',
    'capture.warning.damaged':
        'Algunos mensajes del adaptador no se pudieron leer, así que pueden faltar tramas.',
    'capture.warning.interrupted':
        'La conexión con el adaptador se interrumpió, así que pueden faltar tramas.',
    'capture.warning.background':
        'Esta página estuvo en segundo plano, así que pueden faltar tramas.',

    // Marks
    'capture.mark': 'Marcar',
    'capture.markKey': 'Alt+M',
    'capture.marks': 'Marcas',
    'capture.marksHelp':
        'Pulse "Marcar" cuando ocurra algo, por ejemplo cuando acciona el freno.',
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

    // Also recorded
    'capture.gps': 'Grabar posiciones GPS',
    'capture.connect':
        'Conectar el controlador para grabar también sus datos en vivo',

    // Scripts: what to do for each mark
    'capture.script': 'Guion',
    'capture.script.none': 'Ninguno, solo numerar las marcas',
    'capture.script.brakes': 'Frenos',
    'capture.script.switches': 'Luces e interruptores',
    'capture.script.gears': 'Marchas',
    'capture.script.own': 'Uno propio',
    'capture.ownScript': 'Su guion, una línea para cada marca',
    'capture.scriptHelp':
        'Haga lo que dice la línea, pulse "Marcar" y espere 2 segundos.',
    'capture.scriptAgain': 'Repetir',
    'capture.scriptDone': 'El guion ha terminado.',
    'capture.back': 'Anterior',
    'capture.skip': 'Omitir',
    'capture.line.frontOn': 'Accione el freno delantero',
    'capture.line.frontOff': 'Suelte el freno delantero',
    'capture.line.rearOn': 'Accione el freno trasero',
    'capture.line.rearOff': 'Suelte el freno trasero',
    'capture.line.lightOn': 'Encienda la luz',
    'capture.line.lightOff': 'Apague la luz',
    'capture.line.leftOn': 'Encienda el intermitente izquierdo',
    'capture.line.leftOff': 'Apague el intermitente izquierdo',
    'capture.line.rightOn': 'Encienda el intermitente derecho',
    'capture.line.rightOff': 'Apague el intermitente derecho',
    'capture.line.hornOn': 'Pulse la bocina',
    'capture.line.hornOff': 'Suelte la bocina',
    'capture.line.standDown': 'Baje el caballete lateral',
    'capture.line.standUp': 'Suba el caballete lateral',
    'capture.line.gearLow': 'Ponga la marcha baja',
    'capture.line.gearMid': 'Ponga la marcha media',
    'capture.line.gearHigh': 'Ponga la marcha alta',
    'capture.line.reverseOn': 'Ponga la marcha atrás',
    'capture.line.reverseOff': 'Quite la marcha atrás',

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
    'capture.emptyHelpSpeed':
        'Desenchufe el adaptador de la computadora, y después compruebe los cables y la velocidad. Si algo del vehículo no funciona ahora, apague y encienda el vehículo.',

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
    'capture.unfinished':
        'La grabación de {date}, {time} quedó cortada. Está almacenada hasta {end}.',
    'capture.unfinishedUsb':
        'Si el adaptador USB CAN sigue enchufado, desenchúfelo ahora de la computadora. Puede haber seguido activo en el bus CAN sin Revvia.',
    'capture.save': 'Guardar archivo',
    'capture.saveWith': 'Guardar con posiciones GPS',
    'capture.saveWithout': 'Guardar sin posiciones',
    'capture.positionsHelp':
        'Esta grabación tiene posiciones GPS, que pueden mostrar dónde vive usted.',
    'capture.saving': 'Preparando el archivo: {percent} %',
    'capture.saveFailed': 'No se pudo preparar el archivo.',
    'capture.saveIncomplete':
        'El archivo se guardó, pero el navegador no pudo leer todas las tramas. El archivo dice cuántas faltan.',
    'capture.showMarks': 'Marcas y notas',
    'capture.delete': 'Eliminar',
    'capture.deleteQuestion':
        '¿Eliminar esta grabación de este dispositivo? Esto no se puede deshacer. Los archivos que guardó se conservan.',
    'capture.deleteDetails': '{date}, {time}, {duration}, {frames} tramas',
    'capture.deleteDetails#frames.one':
        '{date}, {time}, {duration}, {frames} trama',
    'capture.deleteAll': 'Eliminar todas las grabaciones',
    'capture.deleteAllQuestion':
        '¿Eliminar todas estas grabaciones de este dispositivo? Esto no se puede deshacer. Los archivos guardados se conservan, y también una grabación que todavía está en curso.',
    'capture.deleteAllDetails':
        'Grabaciones: {count}. No guardadas como archivo, o cambiadas desde entonces: {unsaved}.',
    'capture.deletingAll': 'Eliminando las grabaciones',
    'capture.notExported': 'No la ha guardado como archivo.',
    'capture.exportedPart': 'Solo la ha guardado sin posiciones.',
    'capture.changedSinceExport':
        'No la ha guardado como archivo desde el último cambio.',
    'capture.private':
        'Un archivo contiene todos los mensajes del vehículo, sus notas y quizás ajustes y firmware.',
};
