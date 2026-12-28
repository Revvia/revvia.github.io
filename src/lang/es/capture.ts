import { html } from 'fudgel';
import type { LanguageData } from '../../i18n/languages';

// The Spanish texts of en-us-capture.ts, in the same order
export const esCapture: LanguageData = {
    'capture.title': 'Captura',
    'capture.intro':
        'Graba en un archivo los mensajes del bus CAN del vehículo, para averiguar qué significan. Para esto se necesita un segundo adaptador que escuche. El controlador puede estar conectado al mismo tiempo con su propio cable, pero no es necesario.',
    'capture.notReport':
        'Para problemas con Revvia, use en su lugar el informe de problemas en la pestaña "Archivo" de la página del controlador.',

    // Choices
    'capture.adapter': 'Adaptador',
    'capture.source.bluetooth': 'Adaptador CAN Bluetooth',
    'capture.source.usb': 'Adaptador USB CAN con candleLight',
    'capture.source.usbSerial': 'Adaptador USB CAN como puerto serie',
    'capture.sourceHelp.bluetooth':
        'El adaptador casero con el software Revvia Adapter, llamado "BLE Adapter". La primera vez, mantenga pulsado su botón grande durante 3 segundos hasta que parpadee en cian. Después empiece en un plazo de 60 segundos y permita la vinculación. El adaptador Bluetooth habitual para el conector serie no funciona aquí.',
    'capture.sourceHelp.usb':
        'Un adaptador con el software candleLight (gs_usb), en una computadora. Si el suyo no está en la lista que muestra el navegador, cierre la lista y elija el que es un puerto serie. El cable USB azul para el controlador no funciona aquí.',
    'capture.sourceHelp.usbSerial':
        'Un CANable 2 que aparece como puerto serie, en una computadora. El software con el que se suele vender no se limita a escuchar. Confirma los mensajes de los demás. Si el suyo lo tiene, Revvia le pregunta antes de empezar. Con el software CANable 2.5, solo escucha. Vea "Software para un CANable 2" más abajo. Si el suyo no está en la lista que muestra el navegador, cierre la lista y elija el que tiene candleLight. El cable USB azul para el controlador no funciona aquí.',
    'capture.unsupported.bluetooth':
        'Este navegador no tiene Bluetooth. Use Chrome en Android, o Chrome o Edge en una computadora.',
    'capture.unsupported.usb':
        'Este navegador no puede usar dispositivos USB. Use Chrome o Edge en una computadora.',
    'capture.unsupported.usbSerial':
        'Este navegador no puede usar puertos serie. Use Chrome o Edge en una computadora.',
    'capture.bitRate': 'Velocidad del bus CAN',
    'capture.kbit': '{count} kbit/s',
    'capture.bitRateHelp':
        'Empiece con 250. Por ejemplo, propietarios de la Sondors Metacycle informan de 250.',
    'capture.safety': 'Antes de conectarlo',
    'capture.safetyHtml': html`
        <ul>
            <li>
                Conecte el adaptador solo mientras el vehículo está estacionado.
                Nunca lo enchufe ni lo reinicie durante la marcha.
            </li>
            <li>
                Desactive la resistencia de terminación del adaptador (120
                ohmios, a menudo un pequeño interruptor o puente). El vehículo
                tiene la suya.
            </li>
            <li>
                Revvia nunca envía ningún mensaje al bus CAN con el adaptador.
                El adaptador solo escucha, con una excepción: un CANable 2 con
                el software con el que se suele vender también confirma los
                mensajes de los demás. Revvia lo detecta y le pregunta antes. El
                adaptador Bluetooth confirma que solo escucha; si no, Revvia no
                empieza. Cualquier otro adaptador USB que sea un puerto serie
                también tiene que decirlo, pero Revvia no puede comprobar su
                hardware. A uno con candleLight siempre se le ordena que solo
                escuche, pero no puede confirmar que lo hace.
            </li>
        </ul>
    `,

    // Recording
    'capture.start': 'Iniciar grabación',
    'capture.stop': 'Detener grabación',
    'capture.connecting': 'Conectando con el adaptador',
    'capture.connectingHelp':
        'Si el navegador muestra una lista, elija en ella su adaptador. Si el teléfono pregunta si desea vincularlo, permítalo.',
    'capture.question': 'Este adaptador no solo escucha',
    'capture.questionHtml': html`
        <p>
            El software de este adaptador ignora la orden de solo escuchar.
            Confirma los mensajes del bus CAN, como todos los demás dispositivos
            conectados a él. No envía mensajes propios, y Revvia no envía
            ninguno con él.
        </p>
        <p>
            A una velocidad equivocada, perturba la comunicación del bus CAN del
            vehículo. Entonces algunas partes del vehículo pueden indicar
            errores, o dejar de funcionar hasta que el vehículo se apague y se
            encienda. Su reloj no es muy exacto, así que también puede perturbar
            mensajes a la velocidad correcta. Con un adaptador malo, eso puede
            ocurrir una y otra vez.
        </p>
        <p>
            Si el vehículo muestra un error, detenga la grabación, desenchufe el
            adaptador de la computadora, y apague y encienda el vehículo.
            Desenchufe también el adaptador si esta página se bloquea o se
            vuelve a cargar, o si el adaptador ya no responde. Puede seguir
            activo en el bus CAN sin Revvia.
        </p>
        <p>
            El adaptador todavía no está activo en el bus CAN. Si no lo sabe con
            seguridad, cancele. Con otro software, solo escucha. Eso es
            opcional; vea "Software para un CANable 2" en esta página.
        </p>
    `,
    'capture.questionParked':
        'El vehículo está estacionado, y sigue estacionado durante la grabación.',
    'capture.questionSpeed':
        '{count} kbit/s es la velocidad correcta para el bus CAN de este vehículo.',
    'capture.questionAgree': 'Grabar con este adaptador',
    'capture.stopping':
        'Obteniendo las últimas tramas del adaptador y almacenándolas. Esto puede tardar algunos segundos.',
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
        'No se recibe nada. ¿Está encendido el vehículo? ¿Están conectados CAN H y CAN L, y no intercambiados? Si eso es correcto, pruebe otra velocidad.',
    'capture.neverReceivedSpeed':
        'No se recibe nada. Esto es normal mientras el vehículo todavía está apagado. Si está encendido y sigue sin llegar nada, detenga ahora y desenchufe el adaptador de la computadora. La velocidad probablemente es equivocada, y entonces este adaptador perturba la comunicación del bus CAN. No puede informar de eso. No pruebe otras velocidades con él. Antes de otra grabación, compruebe que CAN H y CAN L están conectados y no intercambiados.',
    'capture.nothingNow':
        'En este momento no se recibe nada. ¿Sigue encendido el vehículo? Si es así, detenga, vuelva a enchufar el adaptador mientras el vehículo está estacionado, e inicie otra grabación.',
    'capture.busErrors':
        'Solo se reciben errores. La velocidad probablemente es equivocada. Detenga y pruebe otra.',
    'capture.interrupted':
        'El adaptador está desconectado. Intentando conectar de nuevo. Acérquese, y compruebe que el adaptador tiene alimentación.',
    'capture.lowSpace':
        'Queda poco espacio en este dispositivo. La grabación terminará cuando esté lleno.',
    'capture.warning.lost':
        'Faltan tramas en esta grabación, porque el adaptador o la conexión eran demasiado lentos.',
    'capture.warning.lostUnknown':
        'Faltan tramas en esta grabación, y nadie sabe cuántas.',
    'capture.warning.damaged':
        'Algunos mensajes del adaptador no se pudieron leer, así que pueden faltar tramas.',
    'capture.warning.interrupted':
        'La conexión con el adaptador se interrumpió durante un tiempo, así que pueden faltar tramas.',
    'capture.warning.background':
        'Esta página estuvo en segundo plano durante un tiempo, así que pueden faltar tramas. Manténgala abierta durante la grabación.',

    // Marks
    'capture.mark': 'Marcar',
    'capture.markKey': 'Alt+M',
    'capture.marks': 'Marcas',
    'capture.marksHelp':
        'Pulse "Marcar" en el momento en que ocurre algo, por ejemplo cuando acciona el freno. Después puede anotar qué fue.',
    'capture.markSet': 'Marca {mark}: {time}',
    'capture.markTitle': 'Marca {mark}',
    'capture.markTime': '{time} ({passed} después del inicio)',
    'capture.markNote': 'Nota de la marca {mark}',
    'capture.noMarks': 'Todavía no hay marcas.',
    'capture.notePlaceholder': '¿Qué ocurrió?',
    'capture.undo': 'Deshacer',
    'capture.undoMark': 'Deshacer la marca {mark}',
    'capture.undone': 'Deshecha',
    'capture.restore': 'Restaurar',
    'capture.restoreMark': 'Restaurar la marca {mark}',

    // Guided steps
    'capture.steps': 'Pasos guiados',
    'capture.stepsHelp':
        'Son opcionales. Cada uno pone una marca en su inicio y en su final.',
    'capture.step.quiet': 'Minuto en calma',
    'capture.stepHelp.quiet':
        'Solo está conectado el adaptador, y no el cable del controlador. El vehículo está encendido y estacionado. No toque nada durante un minuto. Esto muestra lo que se envía sin que nadie lo pida.',
    'capture.step.actions': 'Freno, modo y batería',
    'capture.stepHelp.actions':
        'Haga una cosa a la vez, pulse su botón en ese momento y espere algunos segundos entre una y otra. Mantenga accionada la palanca de freno durante un rato. Para la batería, escriba en la nota el nivel que muestra la pantalla del vehículo.',
    'capture.quickMark.brake': 'Freno',
    'capture.quickMark.mode': 'Modo cambiado',
    'capture.quickMark.battery': 'Nivel de la batería',
    'capture.step.settings': 'Leer ajustes',
    'capture.stepHelp.settings':
        'Necesita el controlador con su propio cable. Vuelve a leer los ajustes y termina cuando eso está hecho.',
    'capture.step.live': 'Datos en vivo',
    'capture.stepHelp.live':
        'Necesita el controlador con su propio cable. Pide datos en vivo durante un minuto, para poder comparar los valores conocidos con los mensajes CAN.',
    'capture.step.program': 'Otro programa',
    'capture.stepHelp.program':
        'Para algo que hace un programa en una computadora, por ejemplo cargar un firmware. Inicie este paso justo antes de que empiece, y termínelo cuando esté hecho.',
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
        'Desenchufe el adaptador de la computadora. Después compruebe que el vehículo está encendido y que los cables están conectados. No pruebe otras velocidades con este adaptador, porque a una equivocada perturba la comunicación del bus CAN. Si algo del vehículo no funciona ahora, apague y encienda el vehículo.',
    'capture.notesFirst':
        'Escriba abajo qué ocurrió en cada marca, y después guarde el archivo.',
    'capture.share':
        'Las grabaciones se quedan en este dispositivo. Revvia no las sube. Para ayudar, guarde el archivo y envíelo al autor (vea "Acerca de").',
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
        'La grabación de {date}, {time} quedó cortada, por ejemplo porque se cerró la página. Está almacenado todo hasta {end}.',
    'capture.unfinishedUsb':
        'Si el adaptador USB CAN sigue enchufado, desenchúfelo ahora de la computadora. Puede haber seguido activo en el bus CAN sin Revvia.',
    'capture.keep': 'Conservarla',
    'capture.save': 'Guardar archivo',
    'capture.saving': 'Preparando el archivo: {percent} %',
    'capture.saveFailed': 'No se pudo preparar el archivo.',
    'capture.saveIncomplete':
        'El archivo se guardó, pero el navegador no pudo leer todas las tramas de esta grabación. El archivo dice cuántas faltan.',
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
    'capture.private':
        'Antes de compartir un archivo: contiene todo lo que el vehículo envió por el bus CAN, y sus notas. Con el controlador conectado, también contiene sus ajustes. Si se grabó una carga de firmware, el archivo puede contener el firmware.',

    // Help
    'capture.how': '¿Cómo conecto los adaptadores?',
    'capture.howHtml': html`
        <p>
            El adaptador para escuchar va a CAN H y CAN L del vehículo. Para
            grabar lo que hace Revvia u otro programa, el cable USB azul para el
            controlador se conecta al mismo tiempo a los mismos dos cables.
        </p>
        <p>
            Por ejemplo, el puerto USB del compartimento de almacenamiento de
            una Sondors Metacycle tiene estos cables. Ambos adaptadores
            necesitan ahí un divisor que conecte los cuatro contactos, y no un
            hub USB.
        </p>
        <p>
            Mantenga esta página abierta y en primer plano durante la grabación.
            Mientras tanto puede usar las demás páginas de Revvia.
        </p>
    `,
    'capture.canable': 'Software para un CANable 2',
    'capture.canableHtml': html`
        <p>
            Muchos adaptadores CANable 2 se venden con un software que ignora la
            orden de solo escuchar. Confirma cada mensaje del bus CAN. Cuando la
            velocidad es equivocada, también perturba la comunicación del bus.
            Este es el software cuyo nombre en <code>lsusb</code> termina en
            <code>normaldotcom/canable2.git</code>. Revvia lo detecta, y le
            pregunta cada vez antes de empezar.
        </p>
        <p>
            Cualquier CANable 2 puede seguir activo en el bus CAN cuando esta
            página se bloquea o se vuelve a cargar, o cuando el adaptador ya no
            responde. Entonces desenchúfelo de la computadora.
        </p>
        <p>
            Con otro software, el adaptador solo escucha. Esto es opcional, pero
            más seguro para el vehículo. Por ejemplo, Revvia funciona con
            <a
                href="https://github.com/Elmue/CANable-2.5-firmware-Slcan-and-Candlelight"
                >CANable 2.5</a
            >, que indica por sí mismo que solo escucha. No es del autor de
            Revvia. Su manual dice qué archivo corresponde a su adaptador y cómo
            instalarlo. Tome un archivo que empiece por "Slcan2.5" para usar el
            adaptador como puerto serie. Los que empiezan por "Candlelight2.5"
            son para la otra opción.
        </p>
        <p>
            Haga esto mientras el adaptador no está conectado al vehículo.
            Vuelva a desactivar la resistencia de terminación si cambió un
            interruptor o un puente.
        </p>
    `,
    'capture.linux': 'Adaptador USB CAN en Linux',
    'capture.linuxHtml': html`
        <h3>Como puerto serie</h3>
        <p>
            Necesita permiso para usar puertos serie. En la mayoría de los
            sistemas lo tiene el grupo <code>dialout</code>. Haga esto una sola
            vez, y después cierre la sesión y vuelva a iniciarla:
        </p>
        <p><code>sudo usermod -aG dialout $USER</code></p>
        <p>
            No hace falta nada más. No use <code>slcand</code> al mismo tiempo.
            Si el adaptador no se puede abrir justo después de enchufarlo,
            espere un minuto e inténtelo de nuevo. El servicio ModemManager
            busca módems y puede estar usándolo.
        </p>
        <h3>Con candleLight</h3>
        <p>
            Linux tiene su propio driver para estos adaptadores, llamado gs_usb.
            Mientras este usa el adaptador, el navegador no puede hacerlo. El
            navegador también necesita permiso para abrirlo.
        </p>
        <ol>
            <li>
                Una sola vez: ponga esta línea en el archivo
                <code>/etc/udev/rules.d/70-candle-usb.rules</code>. Si su
                adaptador tiene otros números (vea <code>lsusb</code>),
                cámbielos.
                <p>
                    <code
                        >SUBSYSTEMS=="usb", ATTRS{idVendor}=="1d50",
                        ATTRS{idProduct}=="606f", MODE="660",
                        TAG+="uaccess"</code
                    >
                </p>
                Después ejecute <code>sudo udevadm control --reload</code>.
            </li>
            <li>Enchufe el adaptador.</li>
            <li>
                Cada vez después de eso, quíteselo al driver:
                <p><code>sudo modprobe -r gs_usb</code></p>
            </li>
        </ol>
        <p>
            Sin Revvia, el driver y <code>candump</code> de can-utils también
            pueden grabar, pero sin marcas:
        </p>
        <p>
            <code
                >sudo modprobe gs_usb<br />sudo ip link set can0 up type can
                bitrate 250000 listen-only on<br />candump -L can0 &gt;
                recording.log</code
            >
        </p>
    `,
};
