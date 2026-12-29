import { html } from 'fudgel';
import type { LanguageData } from '../../i18n/languages';

// The Spanish texts of en-us-capture.ts, in the same order
export const esCapture: LanguageData = {
    'capture.title': 'Captura',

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
    'capture.bitRateHelp': 'Empiece con 250.',
    'capture.safetyHtml': html`
        <p>
            ⚠ Nunca enchufe ni reinicie el adaptador durante la marcha.
            Desactive su resistencia de terminación (120 ohmios).
        </p>
    `,

    // Recording
    'capture.start': 'Iniciar grabación',
    'capture.stop': 'Detener grabación',
    'capture.connecting': 'Conectando con el adaptador',
    'capture.connectingHelp':
        'Elija su adaptador en la lista. Si el teléfono pregunta si desea vincularlo, permítalo.',
    'capture.question': 'Este adaptador puede perturbar el vehículo',
    'capture.questionHtml': html`
        <p>
            Confirma los mensajes de los demás. A una velocidad equivocada,
            perturba la comunicación del bus CAN: partes del vehículo pueden
            informar de errores, o dejar de funcionar hasta que se apague y
            encienda el vehículo. Un adaptador malo también puede hacerlo a la
            velocidad correcta.
        </p>
        <p>
            Si el vehículo muestra un error, detenga la grabación, desenchufe el
            adaptador de la computadora, y apague y encienda el vehículo.
            Desenchúfelo también si esta página se bloquea o se vuelve a cargar,
            o si el adaptador ya no responde. Puede seguir activo sin Revvia.
        </p>
        <p>Todavía no está activo. Si no lo sabe con seguridad, cancele.</p>
    `,
    'capture.questionParked':
        'El vehículo está estacionado, y sigue estacionado durante la grabación.',
    'capture.questionSpeed':
        'Lo he consultado: el bus CAN de este vehículo tiene una velocidad de {count} kbit/s.',
    'capture.questionAgree': 'Grabar con este adaptador',
    'capture.stopping':
        'Almacenando las últimas tramas. Esto puede tardar algunos segundos.',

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
    'capture.neverReceived':
        'No se recibe nada. ¿Está encendido el vehículo? ¿Están conectados CAN H y CAN L, y no intercambiados? Si todo eso es correcto, pruebe otra velocidad.',
    'capture.neverReceivedSpeed':
        'No se recibe nada. Eso es normal mientras el vehículo está apagado. Si está encendido, detenga ahora y desenchufe el adaptador de la computadora: la velocidad probablemente es equivocada, y perturba la comunicación del bus CAN. No pruebe otras velocidades. Primero compruebe CAN H y CAN L.',
    'capture.nothingNow':
        'Ahora no se recibe nada. Si el vehículo está encendido, detenga, vuelva a enchufar el adaptador con el vehículo estacionado, e inicie otra grabación.',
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

    // Guided steps
    'capture.steps': 'Pasos guiados',
    'capture.step.quiet': 'Minuto en calma',
    'capture.stepHelp.quiet':
        'Desconecte Revvia del controlador. Deje el vehículo encendido y estacionado, y no toque nada durante un minuto.',
    'capture.step.actions': 'Freno, modo y batería',
    'capture.stepHelp.actions':
        'Una cosa a la vez: pulse su botón en ese momento, y después espere algunos segundos. Mantenga accionado el freno durante un rato. Escriba el nivel de la batería en la nota.',
    'capture.quickMark.brake': 'Freno',
    'capture.quickMark.mode': 'Modo cambiado',
    'capture.quickMark.battery': 'Nivel de la batería',
    'capture.step.settings': 'Leer ajustes',
    'capture.stepHelp.settings':
        'Vuelve a leer los ajustes. Necesita el controlador con su propio adaptador.',
    'capture.step.live': 'Datos en vivo',
    'capture.stepHelp.live':
        'Lee datos en vivo durante un minuto, para comparar valores conocidos. Necesita el controlador con su propio adaptador.',
    'capture.step.program': 'Otro programa',
    'capture.stepHelp.program':
        'Por ejemplo, una carga de firmware. Inicie justo antes, y termine cuando esté hecha.',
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
    'capture.emptyHelpSpeed':
        'Desenchufe el adaptador de la computadora. Después compruebe los cables y que el vehículo está encendido. No pruebe otras velocidades con este adaptador: una equivocada perturba la comunicación del bus CAN. Si algo del vehículo no funciona ahora, apáguelo y enciéndalo.',
    'capture.notesFirst':
        'Escriba abajo qué ocurrió en cada marca, y después guarde el archivo.',
    'capture.share':
        'Para ayudar, guarde el archivo y envíelo al autor (vea "Acerca de").',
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
    'capture.unfinished':
        'La grabación de {date}, {time} quedó cortada. Está almacenada hasta {end}.',
    'capture.unfinishedUsb':
        'Si el adaptador USB CAN sigue enchufado, desenchúfelo ahora de la computadora. Puede haber seguido activo en el bus CAN sin Revvia.',
    'capture.keep': 'Conservarla',
    'capture.save': 'Guardar archivo',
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
    'capture.changedSinceExport':
        'No la ha guardado como archivo desde el último cambio.',

    // Help
    'capture.private':
        'Antes de compartir un archivo: contiene todos los mensajes del vehículo, sus notas, quizás ajustes y, si se grabó una carga, el firmware.',
};
