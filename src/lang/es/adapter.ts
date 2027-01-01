import type { LanguageData } from '../../i18n/languages';

// The Spanish texts of en-us-adapter.ts, in the same order
export const esAdapter: LanguageData = {
    'install.title': 'Instalar el firmware del adaptador',
    'install.about': 'Acerca del adaptador CAN Bluetooth',
    'install.board':
        'Solo para un M5Stack AtomS3-Lite. Revvia rechaza la mayoría de las demás placas, pero no puede reconocerlas todas.',
    'install.warning':
        'Conecte solo el USB-C, y nada más. Nunca conecte el adaptador al vehículo al mismo tiempo.',
    'install.replaces':
        'Esto reemplaza el programa del adaptador. Si el adaptador tiene un firmware que funciona y que instaló Revvia, los teléfonos y computadoras siguen vinculados. Si no, el adaptador los olvida, y los pasos después de la instalación dicen cómo vincularlos de nuevo.',
    'install.unsupported':
        'Este navegador no puede instalar firmware. Use Chrome o Edge en una computadora.',
    'install.before': 'Antes de instalar',
    'install.picture':
        'El adaptador en su base CAN. El círculo marca el botón pequeño del lateral.',
    'install.step.unplug':
        'Desconecte el adaptador de todo, también del vehículo. Desconecte de esta computadora otras placas parecidas, porque se podría sobrescribir la equivocada.',
    'install.step.plug':
        'Conecte el adaptador a esta computadora con un cable USB-C sin modificar. Nunca use el que hizo para el vehículo. Algunos cables solo pueden cargar, y no funcionan.',
    'install.step.hold':
        'Mantenga pulsado el botón pequeño del lateral durante unos 2 segundos, hasta que se encienda una luz verde. Después suéltelo. La luz se apaga de nuevo.',
    'install.step.choose':
        'Pulse "Instalar" y elija el adaptador en la lista. Normalmente se llama "USB JTAG/serial debug unit".',
    'install.start': 'Instalar',
    'install.again': 'Instalar de nuevo',
    'install.cancelled':
        'No se eligió nada. Si la lista estaba vacía, use otro cable USB-C que pueda transmitir datos, u otro puerto USB. Después mantenga pulsado de nuevo el botón del lateral hasta que se encienda la luz verde.',
    'install.keepConnected':
        'No desenchufe el adaptador, y deje esta página abierta.',
    'install.state.loading': 'Cargando y comprobando el archivo de firmware',
    'install.state.connecting': 'Conectando con el adaptador',
    'install.state.checking': 'Comprobando que es la placa correcta',
    'install.state.writing': 'Instalando',
    'install.state.verifying': 'Comparando lo que se instaló',
    'install.state.restarting': 'Reiniciando el adaptador',
    'install.state.done':
        'El firmware está en el adaptador, y se volvió a leer para comprobarlo.',
    'install.done': 'Instalado',
    'install.after.press':
        'Pulse una vez, brevemente, el botón pequeño del lateral. Esto inicia el nuevo firmware. La luz puede seguir apagada hasta entonces.',
    'install.after.base':
        'Desenchufe el USB-C. Si el adaptador no está en su base CAN, póngalo en ella. Después vuelva a conectar el USB-C.',
    'install.after.light':
        'Funciona cuando la luz late lentamente en azul. Si sigue apagada, instale de nuevo. Una luz roja larga con pausas cortas significa que el hardware CAN no arrancó. En ese caso, no conecte el adaptador al vehículo.',
    'install.after.pair':
        'Para usar Bluetooth, vincule cada teléfono o computadora, uno tras otro. Si ya estaba vinculado antes, primero elimine "Revvia CAN Bridge" en sus ajustes de Bluetooth. En ese dispositivo, abra la página "Captura" y elija "Adaptador CAN Bluetooth". Después mantenga pulsado el botón grande de la parte superior del adaptador durante 3 segundos hasta que parpadee en cian, y suéltelo. En un plazo de 60 segundos, pulse "Iniciar grabación" y permita la vinculación.',
    'install.after.paired':
        'Los teléfonos y computadoras que estaban vinculados antes siguen vinculados. Ahora también pueden leer y escribir los ajustes de un controlador Votol. Para vincular un dispositivo nuevo, mantenga pulsado el botón grande de arriba durante 3 segundos hasta que parpadee en cian, suéltelo y conecte en un plazo de 60 segundos. Para que el adaptador los olvide todos, mantenga pulsado el botón grande de arriba durante 10 segundos, hasta que se ponga blanco.',
    'install.after.use':
        'Úselo en la página "Captura" para grabar. Para los ajustes de un controlador Votol, pulse "Adaptador Bluetooth" o "Adaptador USB" en la página "Conexión". No puede grabar y manejar los ajustes al mismo tiempo.',

    'problem.firmwareDamaged':
        'El archivo de firmware no corresponde a esta versión de Revvia, así que no se instaló nada. Si Revvia ofrece una actualización, instálela. Después inténtelo de nuevo.',
    'problem.firmwareMissing':
        'No se pudo cargar el firmware, así que no se instaló nada. Compruebe la conexión a internet. Si Revvia ofrece una actualización, instálela. Después inténtelo de nuevo.',
    'problem.installConnect':
        'El adaptador no responde. Este intento no cambió nada en él. Desenchúfelo, vuelva a conectarlo, mantenga pulsado el botón del lateral hasta que se encienda la luz verde e inténtelo de nuevo.',
    'problem.installIncomplete':
        'La instalación no terminó, así que el adaptador no funciona ahora. Esto se puede reparar: desenchúfelo, vuelva a conectarlo, mantenga pulsado el botón del lateral hasta que se encienda la luz verde e instale de nuevo.',
    'problem.installForSettings':
        'El adaptador está conectado para los ajustes. Desconéctelo en la página "Conexión" antes de instalar.',
    'problem.installInUse':
        'No se pudo abrir el adaptador, así que no se cambió nada en él. Cierre otros programas y pestañas que lo usen. Después desenchúfelo, vuelva a conectarlo y espere un minuto. Para Linux, vea "¿Cómo empiezo?".',
    'problem.installOtherBoard':
        'Esto no parece ser un M5Stack AtomS3-Lite, o está bloqueado. No se cambió nada en la placa. Si es ese modelo, desenchúfelo e inténtelo de nuevo. Si no lo es, desenchufe la placa y vuelva a conectarla para iniciar su propio programa.',
    'problem.installOtherDevice':
        'Este es otro dispositivo, así que no se cambió nada en él. Elija el adaptador en la lista.',
    'problem.installRecording':
        'Hay una grabación en curso. Deténgala antes de instalar.',
};
