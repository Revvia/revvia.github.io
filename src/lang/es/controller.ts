import type { LanguageData } from '../../i18n/languages';

// The Spanish texts of en-us-controller.ts, in the same order
export const esController: LanguageData = {
    'controller.title': 'Controlador',
    'controller.original': 'Software original:',
    'controller.raw': 'Almacenado como',
    'controller.unknownValue': 'Desconocido',

    // What the connection is doing. These are in the header, so keep them short.
    'state.notConnected': 'Sin conexión',
    'state.connecting': 'Conectando',
    'state.reconnecting': 'Reconectando',
    'state.reading': 'Leyendo',
    'state.noAnswer': 'Sin respuesta',
    'state.live': 'En vivo',
    'state.paused': 'En pausa',
    'state.writing': 'Escribiendo',
    'state.comparing': 'Comparando',
    'header.connection': 'Conexión:',
    'header.fault': 'Fallo. Mostrarlo en el panel.',

    // Buttons
    'action.cancel': 'Cancelar',
    'action.close': 'Cerrar este mensaje',
    'action.closeFile': 'Cerrar archivo',
    'action.connect': 'Conectar',
    'action.disconnect': 'Desconectar',
    'confirm.wait':
        'El botón para continuar se podrá usar después de {count} segundos.',
    'confirm.wait#count.one':
        'El botón para continuar se podrá usar después de {count} segundo.',
    'confirm.left': 'El botón para continuar se podrá usar en {count} s.',
    'confirm.ready': 'El botón para continuar ya se puede usar.',
    'action.keep': 'Cancelar',
    'action.reconnect': 'Reconectar',
    'action.showFaults': 'Mostrar',
    'action.showVehicle': 'Mostrar los ajustes del controlador',
    'action.showWrite': 'Mostrar',
    'action.tryAgain': 'Intentar de nuevo',

    // Changing settings
    'edit.onlyFits':
        'Eso es solo lo que se puede almacenar. Ninguna fuente dice qué valores son seguros.',
    'edit.range': '{min} a {max}',
    'edit.riskAction': 'Cambiarlo',
    'edit.riskNote':
        'Esto todavía no cambia el controlador. Más tarde escribirá todos los cambios juntos.',
    'edit.rounded':
        'El controlador no puede almacenar {typed} exactamente. Será {stored}.',
    'edit.still': 'No se usa, sigue siendo {value}',
    'edit.undo': 'Deshacer',
    'edit.undoField': 'Deshacer: {field}',
    'edit.was': 'Cambiado, era {value}',

    // The list of all changes
    'changes.back': 'Volver a los ajustes',
    'changes.dangerous': 'Peligroso.',
    'changes.discard': 'Descartar todo',
    'changes.inFile': 'También tiene cambios en el archivo abierto.',
    'changes.many': '{count} cambios',
    'changes.maybeInController': '{changes}, quizás en el controlador',
    'changes.none': 'No hay cambios.',
    'changes.notInController': '{changes}, no en el controlador',
    'changes.one': '1 cambio',
    'changes.review': 'Revisar',
    'changes.show': 'Mostrar',
    'changes.some': '{count} de {total} cambios',
    'changes.some#total.one': '{count} de {total} cambio',
    'changes.title': 'Revisar cambios',
    'changes.to': 'cambia a',
    'changes.unused': 'Todavía no se usa.',
    'changes.write': 'Escribir en el controlador ...',

    // Writing to the controller
    'write.title': 'Escribir en el controlador',
    'write.summary': '{count}. Casillas por marcar en esta lista: {needed}.',
    'write.allKnown':
        'Se envían todos los ajustes. En comparación con lo que se leyó de este controlador, {time}: {changes}',
    'write.allUnknown':
        'Se envían todos los ajustes. No se sabe qué es lo que cambia',
    'write.allUnknownEdited':
        'Se envían todos los ajustes. No se sabe qué es lo que cambia. Sus propios cambios: {changes}',
    'write.cannot.noChanges': 'No hay cambios que escribir.',
    'write.cannot.noSettings': 'No hay ajustes que escribir.',
    'can.setting': 'canal {id}, {speed} (número {raw})',
    'can.automatic': 'canal {id}, velocidad automática (número {raw})',
    'write.tick': 'Quiero este cambio',
    'write.tickField': 'Quiero este cambio: {field}',
    'write.checks': 'Antes de escribir',
    'write.missingOne': '1 casilla no está marcada.',
    'write.missingMany': '{count} casillas no están marcadas.',
    'write.showMissing': 'Ir a la primera',
    'write.check.sameInFile':
        '{values} El archivo tiene lo mismo que el controlador. Quiero conservarlo.',
    'write.check.oldFunction': '{ports} Quiero las funciones nuevas.',
    'write.oldFunction':
        '{port} era "{old}" antes del autoaprendizaje, y pasa a ser "{new}".',
    'write.check.unknownData':
        'También hay diferencias en datos sin significado conocido. Este controlador los tenía así antes, y quiero recuperarlos.',
    'write.saveNow': 'Guardar los ajustes actuales',
    'write.start': 'Escribir en el controlador',
    'write.blind': 'Escribir sin leer antes',
    'write.blindTitle': 'Escribir sin leer antes',
    'write.formTitle': 'Lo que se escribe',
    'write.showForm': 'Mostrar otros cambios por escribir',
    'write.notBlind': 'No hacerlo',
    'write.silentTitle': 'El controlador no responde',
    'write.unreadable.title': 'Algo almacenado aquí no se puede leer',
    'write.unreadable.action': 'Apartarlo',
    'write.everything': 'Se reemplazan todos los ajustes',
    'write.factory.title': '¿Escribir, aunque puede que no se almacene?',
    'write.factory.action': 'Escribir de todos modos',
    'write.questionTitle': '¿Escribir ahora en el controlador?',
    'write.learningNote':
        '⚠ El autoaprendizaje está activado. El motor puede girar por sí solo en el próximo arranque. Móntelo firmemente y mantenga a todo el mundo lejos de la rueda.',
    'write.phase.reading': 'Leyendo y comprobando el controlador',
    'write.phase.comparing': 'Leyendo y comparando',
    'write.phase.sending': 'Escribiendo',
    'write.phase.verifying': 'Volviendo a leer y comparando',
    'write.attempt':
        'Intento {count} de {total}. Esto puede tardar hasta medio minuto.',
    'write.keepOpen':
        'No apague el vehículo, no desconecte nada ni cierre esta página.',
    'write.phaseCompare': 'No se cambia nada en el controlador.',
    'write.pages': 'Partes que se enviaron: {count} de {total}.',
    'write.failed.interrupted': 'La escritura se interrumpió',
    'write.failed.refused': 'Esta vez no se envió nada',
    'write.failed.compare': 'La comparación no funcionó',
    'write.earlier': 'Última comparación: {time}',
    'write.otherOpenTitle': 'Hay otro problema sin resolver',
    'write.otherOpen':
        'Un controlador todavía tiene un problema de otra escritura. No use ese vehículo.',
    'write.showOther': 'Mostrar ese',
    'write.whichDifferent':
        'Los ajustes no son los que Revvia conocía en ese momento ({since}).',
    'write.whichTitle': '¿Qué controlador es este?',
    'write.isSame': 'Es el mismo',
    'write.isSameOff': 'Es el mismo, estuvo apagado',
    'write.isSameOn': 'Es el mismo, no estuvo apagado',
    'write.isAnother': 'Es otro',
    'write.notConnected':
        'Esto no trata del controlador que está conectado ahora.',
    'write.written': 'Escrito ({time}): {what}.',
    'write.sent': 'Enviado ({time}): {what}.',
    'write.started': 'Iniciado ({time}): {what}.',
    'write.valueNow': '{field}: {value}',
    'write.canSettings': 'probablemente los ajustes del bus CAN',
    'write.withoutField':
        'ajustes del bus CAN o datos sin significado conocido',
    'write.unknownData': 'datos sin significado conocido',
    'write.verdict.stored': 'El controlador tiene los ajustes nuevos por ahora',
    'write.verdict.kept': 'El controlador conservó los ajustes nuevos',
    'write.verdict.storedBack':
        'El controlador vuelve a tener los ajustes anteriores, por ahora',
    'write.verdict.keptBack': 'El controlador conservó los ajustes anteriores',
    'write.verdict.storedAccepted':
        'El controlador tiene lo que usted eligió conservar',
    'write.verdict.keptAccepted':
        'El controlador conservó lo que usted eligió conservar',
    'write.verdict.left': 'No se escribió todo lo que hay en estos ajustes',
    'write.verdict.otherData':
        'Los ajustes son correctos, pero hay otros datos diferentes',
    'write.verdict.learned': 'El autoaprendizaje cambió los ajustes',
    'write.verdict.memory':
        'Solo un reinicio muestra si los ajustes se almacenaron',
    'write.verdict.failed':
        'Puede que el controlador no haya almacenado los ajustes',
    'write.verdict.old': 'El controlador todavía tiene los ajustes antiguos',
    'write.verdict.lost': 'El controlador vuelve a tener los ajustes antiguos',
    'write.verdict.partly': 'No todo está como debería',
    'write.verdict.unchecked':
        'Los ajustes se volvieron a leer, pero falta una comprobación',
    'write.verdict.unknown': 'No se sabe lo que el controlador tiene ahora',
    'write.learned.details': 'El autoaprendizaje encontró estos: {values}.',
    'write.old.interrupted':
        'La escritura se interrumpió, y no hay nada de ella ahí.',
    'write.count': 'Como se envió: {count} de {total}.',
    'write.stillOld': '{field}: todavía {now}. Debería ser {wanted}.',
    'write.isOther': '{field}: ahora {now}. Debería ser {wanted}.',
    'write.alsoOther': 'También diferente: {fields}.',
    'write.canOther':
        'Probablemente los ajustes del bus CAN: ahora {now}. Debería ser {wanted}.',
    'write.noMemoryState': 'El controlador no dijo si tiene un fallo.',
    'write.otherBytes':
        'Han cambiado datos sin significado conocido, en: {bytes}.',
    'write.step.doNotDrive':
        'No use el vehículo, y mantenga la rueda motriz levantada del suelo.',
    'write.step.doNotDriveThat':
        'No use ese vehículo, y mantenga su rueda motriz levantada del suelo.',
    'write.step.keepOn': 'Si puede, deje el vehículo encendido por el momento.',
    'write.step.connect': 'Compruebe los conectores y vuelva a conectar.',
    'write.step.learningRestart':
        'Apague el vehículo, espere 10 segundos y enciéndalo. Deje que el motor termine.',
    'write.step.test':
        'Pruebe los frenos y el acelerador con la rueda motriz levantada del suelo.',
    'write.step.power':
        'Si no responde, apague el vehículo, espere 10 segundos, enciéndalo y vuelva a conectar.',
    'write.step.memoryStays':
        'Hasta entonces, nadie sabe si los ajustes se mantienen. Si el fallo sigue ahí después del reinicio, quizás haya algo mal en los ajustes almacenados.',
    'write.step.report': 'Guarde el informe de problemas y pida ayuda con él.',
    'write.step.writeAgain': 'Use "Abrir lo que debería tener", y escriba eso.',
    'write.step.stop':
        'No vuelva a escribir lo mismo, porque no funcionó. Guarde el informe de problemas y pida ayuda con él.',
    'write.button.compare': 'Leer y comparar',
    'write.button.connect': 'Conectar',
    'write.button.isSame': 'Sí que es el mismo',
    'write.button.report': 'Guardar informe de problemas',
    'write.button.restarted': 'Se apagó y encendió, comparar',
    'write.button.accept': 'Conservar lo que tiene el controlador',
    'write.showSteps': 'Mostrar qué hacer ahora',
    'write.button.base': 'Abrir los ajustes anteriores',
    'write.button.wanted': 'Abrir lo que debería tener',
    'write.button.close': 'Cerrar este mensaje',
    'write.closeTitle': '¿Cerrar esta advertencia?',
    'write.closeAction': 'Cerrar la advertencia',
    'write.acceptTitle': '¿Conservar lo que tiene el controlador?',
    'write.backups': 'Copias de seguridad en este dispositivo',
    'write.backupLabel': '{time}, antes de cambiar: {what}',
    'write.sentName': 'Deseado ({time})',
    'write.beforeName': 'Antes ({time})',
    'write.open': 'Abrir',
    'write.openLabel': 'Abrir: {name}',
    'write.showAll': 'Mostrar todo',
    'write.showRows': 'Mostrar todos los ajustes',
    'write.save': 'Guardar como archivo',
    'write.saveLabel': 'Guardar como archivo: {name}',

    // What a dangerous change can do. See controller/risks.ts for the sources.
    'risk.phaseCurrent':
        'Los manuales dicen que la corriente de fase solo se debe bajar. Demasiada, o durante demasiado tiempo, sobrecalienta y quema el controlador.',
    'risk.reverseSpeed':
        'Un manual dice que no se use más del 30 % en marcha atrás, por los accidentes.',
    'risk.startPhaseCurrent':
        'Un manual dice que la corriente de fase de arranque no debe ser mayor que el límite de corriente de fase. El controlador puede sobrecalentarse y quemarse.',
    'risk.temperature':
        'El motor o el controlador se calienta más antes de quedar protegido, y puede dañarse.',
    'risk.throttleStart':
        'Si esto está por debajo del voltaje del acelerador cerrado, el motor puede arrancar por sí solo en cuanto se enciende el vehículo.',

    // Electrical safety. The second is next to every advice about faults
    // that is about wires, plugs or the relay. The first is above those faults.
    'safety.wiring':
        'Alto voltaje, también cuando el vehículo está apagado. Solo mire, no toque.',

    // Messages above the tabs
    'notice.fileSame':
        'Está viendo el archivo {name}. El controlador tiene los mismos ajustes.',
    'notice.write.compare':
        'Los ajustes nuevos todavía no se han comparado después de un reinicio. Apague y encienda el vehículo, conecte y compare.',
    'notice.write.compareOld':
        'El controlador tiene los ajustes de antes de la última escritura. Apague y encienda el vehículo, conecte y compare.',
    'notice.write.memory':
        'Solo un reinicio muestra lo que almacenó la última escritura. No use el vehículo antes de haberlo apagado y encendido y de haber comparado.',
    'notice.write.learning':
        'Un puerto sigue configurado para el autoaprendizaje. El motor puede girar por sí solo en el próximo arranque. Cuando haya terminado, vuelva a poner el puerto como estaba.',
    'notice.reconnecting': 'Se cortó la conexión Bluetooth. Reconectando ...',

    // What happened to changes that were not stored in the controller

    // Tabs without settings
    'empty.unsupported':
        'Este navegador no puede conectarse a un controlador, pero puede abrir un archivo de ajustes.',

    // Times
    'time.minutes': '{count} min',
    'time.seconds': '{count} s',

    // File tab
    'file.settings': 'Ajustes',
    'file.open': 'Abrir archivo de ajustes',
    'file.saveSettings': 'Guardar archivo de ajustes',
    'file.read': 'Leer de nuevo',
    'file.showFile': 'Mostrar el archivo abierto',
    'file.writing': 'Copias de seguridad y escritura',
    'file.backups': 'Copias de seguridad y escritura',
    'file.live': 'Datos en vivo',
    'file.saveLive': 'Guardar datos en vivo (CSV)',
    'file.clearLive': 'Borrar datos en vivo',
    'file.liveCleared': 'Datos en vivo borrados',
    'file.report': 'Informe de problemas',
    'file.saveReport': 'Guardar informe de problemas',
    'file.eraseReport': 'Borrar informe de problemas',
    'file.eraseReportQuestion':
        '¿Borrar el informe de problemas? Un problema puede ser difícil de repetir. Esto no se puede deshacer.',
    'file.reportErased': 'Informe de problemas borrado',
    'file.saved': '{name} se guardó en sus descargas',
    'file.without': 'No está en el archivo, porque no se puede usar: {fields}.',
    'source.none': 'Todavía no hay ajustes que guardar.',
    'source.file': 'Se muestra ahora: el archivo {name}, no el controlador.',

    // Problems. The code of the problem is added to these.
    'problem.unknown': 'Algo salió mal. Detalles:',
    'problem.alreadyConnected':
        'Todavía hay otra conexión abierta. Desconéctela primero.',
    'problem.notPaired':
        'El adaptador todavía no conoce este dispositivo. Mantenga pulsado su botón grande durante 3 segundos hasta que parpadee en cian, empiece de nuevo en un plazo de 60 segundos y permita la vinculación.',
    'problem.notListening':
        'El adaptador no confirma que solo escucha, así que no se graba nada. Desconéctelo del vehículo.',
    'problem.usbNotSilent':
        'Este adaptador USB no puede limitarse a escuchar, así que no se usa. Puede que su software sea demasiado antiguo.',
    'problem.usbSetup':
        'El adaptador USB no aceptó los ajustes. Vuelva a enchufarlo e inténtelo de nuevo.',
    'problem.rideFileSize':
        'Este archivo es demasiado grande para un recorrido.',
    'problem.disconnected': 'La conexión con el controlador terminó.',
    'problem.writeOffline': 'No hay conexión con el controlador.',
    'problem.writeNoRead':
        'El controlador no envió sus ajustes. Compruebe la conexión e inténtelo de nuevo.',
    'problem.writeNoLive':
        'El controlador no dijo si el motor está parado. Inténtelo de nuevo.',
    'problem.writeMotor':
        'El motor está girando. Espere hasta que esté parado, y no toque el acelerador.',
    'problem.writeSlept':
        'Este dispositivo estaba en reposo o era demasiado lento, así que se detuvo. Mantenga la pantalla encendida.',
    'problem.writeOtherTab':
        'Otra pestaña de Revvia está escribiendo. Vaya a esa.',
    'problem.writeWhich':
        'Primero diga si este es el controlador en el que se escribió antes.',
    'problem.fileRead': 'No se pudo leer el archivo. Vuelva a elegirlo.',
    'problem.fileLine':
        'Este no es un archivo de ajustes. La línea {line} no es un número de -128 a 255.',
    'problem.fileUnchanged': 'No se cambió nada.',
    'problem.readOnly': 'Esto no se puede cambiar.',
    'problem.notANumber': 'Introduzca un número, con punto para los decimales.',
    'problem.notAnOption': 'Elija una de las opciones.',
    'problem.notWhole': 'Introduzca un número entero.',
    'problem.tooManyDecimals':
        'Cifras después del punto: {decimals} como máximo.',
    'problem.tooLow': 'El valor más bajo es {limit}.',
    'problem.tooHigh': 'El valor más alto es {limit}.',

    // Tabs
    'tab.dashboard': 'Panel',
    'tab.basic': 'Básico',
    'tab.gears': 'Marchas',
    'tab.motor': 'Motor',
    'tab.ports': 'Puertos',
    'tab.file': 'Archivo',
    'tab.dangerous': 'Peligroso',

    // Dashboard
    'dashboard.start': 'Iniciar',
    'dashboard.pause': 'Pausar',
    'dashboard.axes': 'Mostrar los valores de los ejes del motor',
    'dashboard.range': 'Período de los gráficos',
    'dashboard.all': 'Todo',
    'dashboard.period': 'Período',
    'dashboard.lastMinutes': 'Últimos {minutes} min',
    'dashboard.since': 'Desde: {time}',
    'dashboard.highest': 'Máx.',
    'dashboard.lowest': 'Mín.',
    'dashboard.average': 'Media',
    'dashboard.floating': 'Media de 5 s',
    'dashboard.ago': 'hace {time}',
    'dashboard.now': 'ahora',
    'dashboard.lastData': 'Últimos datos: {time}, no en vivo.',
    'dashboard.gear': 'Marcha',
    'dashboard.status': 'Estado',
    'chart.description':
        'Gráfico de {label}: ahora {last}, mínimo {lowest}, máximo {highest}. Use las teclas de flecha para leer los valores.',

    // Faults that happened
    'faults.title': 'Fallos vistos',
    'faults.active': 'Activo ahora, visto por primera vez: {first}',
    'faults.past': 'Visto por primera vez: {first}, por última vez: {last}',
    'faults.none': 'Sin fallos',
    'faults.noneThen': 'Sin fallos en ese momento',
    'faults.clear': 'Borrar los fallos vistos',

    'metric.rpm': 'Velocidad del motor',
    'metric.power': 'Potencia de la batería',
    'metric.current': 'Corriente de la batería',
    'metric.voltage': 'Voltaje de la batería',
    'metric.controllerTemp': 'Temperatura del controlador',
    'metric.motorTemp': 'Temperatura del motor',
    'metric.qCurrent': 'Corriente del eje Q',
    'metric.dCurrent': 'Corriente del eje D',
    'metric.qVoltage': 'Voltaje del eje Q',
    'metric.dVoltage': 'Voltaje del eje D',
    'gear.0': 'Baja',
    'gear.1': 'Media',
    'gear.2': 'Alta',
    'gear.3': 'Sport',
    'status.0': 'Inactivo',
    'status.1': 'Inicialización',
    'status.2': 'Arranque',
    'status.3': 'En marcha',
    'status.4': 'Parada',
    'status.5': 'Freno',
    'status.6': 'Espera',
    'status.7': 'Fallo',
    'flag.reverse': 'Marcha atrás',
    'flag.park': 'Estacionamiento',
    'flag.brake': 'Freno',
    'flag.lock': 'Bloqueo antirrobo',
    'flag.sideStand': 'Caballete lateral',
    'flag.regen': 'Regeneración',

    // Faults, by bit
    'fault.0': 'El freno está activado',
    'fault.1': 'Sobrecorriente (hardware)',
    'fault.2': 'Subvoltaje',
    'fault.3': 'Error del sensor Hall del motor',
    'fault.4': 'Sobrevoltaje',
    'fault.5': 'Error del controlador',
    'fault.6': 'Motor bloqueado',
    'fault.7': 'Error del acelerador',
    'fault.8': 'El motor gira sin control',
    'fault.9':
        'Escritura en memoria: normal después de una escritura hasta que se reinicia',
    'fault.11': 'La comprobación de arranque falló',
    'fault.13': 'Sobrecorriente (software)',
    'fault.14': 'Avería del acelerador',
    'fault.15': 'Error del sensor de corriente 1',
    'fault.16': 'Error del sensor de corriente 2',
    'fault.17': 'Avería del freno',
    'fault.19': 'Fallo de la etapa de potencia',
    'fault.20': 'Cortocircuito del MOSFET del lado alto',
    'fault.21': 'Cable de fase no conectado',
    'fault.22': 'Cortocircuito de un cable de fase',
    'fault.23': 'Avería del chip del controlador',
    'fault.24': 'Fallo de precarga',
    'fault.31': 'El estado de carga es 0',
    'fault.unknown': 'Fallo desconocido {bit}',

    // What to check
    'faultHelp.1':
        'La corriente fue excesivamente alta. Deténgase, apague el vehículo y busque cables del motor dañados o que se toquen.',
    'faultHelp.7':
        'El voltaje del acelerador está fuera de sus límites. Suelte el acelerador, y apague y encienda el vehículo. Si vuelve a aparecer, apáguelo y mire el conector del acelerador.',
    'faultHelp.8':
        'El motor giró cuando no debía. No use el vehículo. Compruebe el acelerador y los ajustes del motor.',
    'faultHelp.15':
        'El controlador no puede medir la corriente. Apague y encienda el vehículo. Si vuelve a aparecer, puede que haya que reparar el controlador.',
    'faultHelp.16':
        'El controlador no puede medir la corriente. Apague y encienda el vehículo. Si vuelve a aparecer, puede que haya que reparar el controlador.',
    'faultHelp.17':
        'Compruebe que los interruptores de freno funcionan y que el freno no está activado todo el tiempo. Pruebe los frenos antes de usar el vehículo.',
    'faultHelp.20':
        'Un transistor de potencia del controlador falló, o los cables del motor se tocan. Apague el vehículo y no lo mueva lejos. Puede que haya que reparar el controlador.',
    'faultHelp.21':
        'Uno de los tres cables gruesos del motor no hace contacto. Apague el vehículo y mírelos.',
    'faultHelp.24':
        'El controlador no pudo cargar sus condensadores al encenderse. Apague el vehículo, y mire los conectores de la batería y el relé principal.',
    'faultHelp.31':
        'La batería informa de que está vacía. Cárguela. Si está llena, apague el vehículo y mire sus conectores.',

    // Groups
    'group.battery': 'Voltaje de la batería',
    'group.current': 'Corriente',
    'group.throttle': 'Voltaje del acelerador',
    'group.start': 'Aceleración y arranque',
    'group.device': 'Controlador',
    'group.gearSpeed': 'Velocidad de cada marcha',
    'group.gearCurrent': 'Corriente de cada marcha',
    'group.gearSelection': 'Cambio de marchas',
    'group.sportMode': 'Modo sport',
    'group.speedLimits': 'Límites de velocidad y control de crucero',
    'group.hills': 'Cuestas',
    'group.walkAssist': 'Asistencia al empujar',
    'group.motorProfile': 'Perfil del motor',
    'group.motorTuning': 'Ajuste fino del motor',
    'group.phaseProtection': 'Protección de la corriente de fase',
    'group.temperature': 'Protección térmica',
    'group.braking': 'Frenado regenerativo',
    'group.speedometer': 'Velocímetro',

    // Values
    'option.on': 'Activado',
    'option.off': 'Desactivado',
    'option.voltage.0': '48 V',
    'option.voltage.1': '60 V',
    'option.voltage.2': '72 V',
    'option.voltage.3': '84 V',
    'option.voltage.4': '96 V',
    'option.voltageLow': 'Voltaje más bajo',
    'option.voltageHigh': 'Voltaje más alto',
    'option.model.5': 'EM-30S',
    'option.model.10': 'EM-50S',
    'option.model.20': 'EM-100S',
    'option.model.30': 'EM-150S',
    'option.model.40': 'EM-200S',
    'option.brand.0': 'Común',
    'option.brand.1': 'Lvyuan',
    'option.brand.2': 'Lima',
    'option.brand.3': 'Lvjia',
    'option.brand.4': 'Lvjia-1',
    'option.brand.5': 'Guangyang',
    'option.gearButton': 'Pulsador',
    'option.gearSwitch': 'Interruptor de tres posiciones',
    'option.gear.high': 'Alta',
    'option.gear.mid': 'Media',
    'option.gear.low': 'Baja',
    'option.motorSurface': 'Montaje superficial',
    'option.motorV': 'Tipo V',
    'option.forward': 'Hacia delante',
    'option.reverse': 'Hacia atrás',
    'option.portMode.F': 'F',
    'option.portMode.U': 'U',
    'option.portMode.D': 'D',
    'option.input': 'Entrada',
    'option.output': 'Salida',
    'option.speedometerHall': 'Señal Hall',
    'option.speedometerOneLin': 'Un hilo (One-Lin)',

    // Settings and what they do
    'field.voltage': 'Voltaje nominal de la batería',
    'field.overvoltage': 'Límite de sobrevoltaje',
    'field.softUndervoltage': 'Límite suave de subvoltaje',
    'field.underVoltage': 'Límite de subvoltaje',
    'field.undervoltageVariation': 'Recuperación de subvoltaje',
    'field.voltageCalibration': 'Calibración del voltaje',
    'field.doubleVoltageDetection': 'Detección de doble voltaje',
    'field.doubleVoltageDetectHigh': 'Doble voltaje predeterminado',
    'field.phaseCurrentMax': 'Límite de corriente de fase',
    'field.currentCalibration': 'Calibración de la corriente',
    'field.throttleLowProtect': 'Voltaje bajo de fallo',
    'field.throttleStart': 'Voltaje de inicio',
    'field.throttleEnd': 'Voltaje del acelerador a fondo',
    'field.throttleHighProtect': 'Voltaje alto de fallo',
    'field.startingTorque': 'Par de arranque',
    'field.torqueSmoothingFactor': 'Par de acoplamiento',
    'field.rateOfRise': 'Rapidez de aceleración',
    'field.rateOfDecline': 'Rapidez de deceleración',
    'field.softStart': 'Arranque suave',
    'field.softStartGrade': 'Nivel de arranque suave',
    'field.secureBoot': 'Arranque seguro',
    'field.model': 'Modelo',
    'field.brand': 'Marca del vehículo',
    'field.softwareVersion': 'Versión de firmware',
    'field.hardwareVersion': 'Versión de hardware',

    'field.maxRpmGear1': 'Velocidad de la marcha baja',
    'field.maxRpmGear2': 'Velocidad de la marcha media',
    'field.maxRpmGear3': 'Velocidad de la marcha alta',
    'field.gear1AmpMax': 'Corriente de la marcha baja',
    'field.gear2AmpMax': 'Corriente de la marcha media',
    'field.gearChangingSwitch': 'Control de marchas',
    'field.defaultGear': 'Marcha al encender',
    'field.sportCurrentLimit': 'Límite de corriente del modo sport',
    'field.fluxWeakening': 'Debilitamiento de campo del modo sport',
    'field.sportModeTimeLimit': 'El modo sport tiene límite de tiempo',
    'field.sportModeDuration': 'Duración del modo sport',
    'field.sportModeRecoveryTime': 'Tiempo de recuperación del modo sport',
    'field.speedLimiter': 'Limitador de velocidad',
    'field.speedLimit': 'Velocidad limitada',
    'field.reverseSpeedMax': 'Velocidad en marcha atrás',
    'field.cruiseControl': 'Control de crucero',
    'field.hillDescentControlHDC': 'Control de descenso (HDC)',
    'field.hillDescentControlSpeed': 'Velocidad de descenso',
    'field.hillHoldControlHHC': 'Retención en pendiente (HHC)',
    'field.movingVehicleBooster': 'Asistencia al empujar',
    'field.movingVehicleBoosterSpeed': 'Velocidad de la asistencia al empujar',
    'field.movingVehicleBoosterTorque': 'Par de la asistencia al empujar',

    'field.motorVType': 'Tipo de motor',
    'field.polePairs': 'Pares de polos',
    'field.hallShiftAngle': 'Ángulo del sensor Hall',
    'field.exchangeHallYellowBlue':
        'Intercambiar los cables Hall amarillo y azul',
    'field.exchangePhaseBlueGreen':
        'Intercambiar los cables de fase azul y verde',
    'field.motorRotationReversed': 'Sentido de giro del motor',
    'field.fluxCompensation': 'Compensación del debilitamiento de campo',
    'field.overModulation': 'Sobremodulación (KD)',
    'field.damping': 'Amortiguación',
    'field.startPhaseCurrent': 'Corriente de fase de arranque',
    'field.phaseLimitCurrent': 'Corriente de fase reducida',
    'field.phaseLimitTime': 'Tiempo de protección',
    'field.motorHighTemp': 'Motor: empezar a reducir la potencia',
    'field.controllerTempLimit': 'Controlador: empezar a reducir la potencia',
    'field.regenerativeBrakingEBS': 'Frenado regenerativo (EBS)',
    'field.lowBrake': 'Freno bajo',
    'field.speedometerOutputOneLin': 'Señal del velocímetro',
    'field.speedometerAdjustment': 'Corrección del velocímetro',

    // Ports
    'portPart.Fud': 'Variante',
    'portPart.Io': 'Dirección',
    'portPart.La': 'Otro nivel activo',
    'portPart.Program': 'Función',
    'portPart.Sw': 'Momentáneo',
    'portPartOriginal.Fud': 'Page 5, F/U/D',
    'portPartOriginal.Io': 'Page 5, IO',
    'portPartOriginal.La': 'Page 5, LA',
    'portPartOriginal.Program': 'Page 5, {number}: {name}',
    'portPartOriginal.Sw': 'Page 5, SW',
    'ports.activeLevel': 'otro nivel activo (LA)',
    'ports.input': 'Entrada',
    'ports.momentary': 'momentáneo (SW)',
    'ports.output': 'Salida (IO)',
    'ports.unknown': 'Función desconocida ({number})',
    'ports.unknownGroup': 'Funciones desconocidas',
    'ports.variant': 'variante {mode}',
    'portFunction.0': 'No se usa',
    'portFunction.1': 'Interruptor de velocidad baja',
    'portFunction.2': 'Luz de marcha baja',
    'portFunction.3': 'Luz de marcha media',
    'portFunction.4': 'Luz de marcha alta',
    'portFunction.5': 'Interruptor de velocidad alta',
    'portFunction.6': 'Botón de marchas',
    'portFunction.7': 'Antirrobo',
    'portFunction.8': 'Modo de emergencia (limp home)',
    'portFunction.9': 'Marcha atrás',
    'portFunction.10': 'Pantalla de un hilo',
    'portFunction.11': 'Caballete lateral',
    'portFunction.12': 'Salida Hall del velocímetro',
    'portFunction.13': 'Arranque suave',
    'portFunction.14': 'Botón de control de crucero',
    'portFunction.15': 'Freno, activo en alto',
    'portFunction.16': 'Estacionamiento',
    'portFunction.17': 'Modo sport',
    'portFunction.19':
        'Parada de emergencia (arranque seguro en algunas versiones)',
    'portFunction.23': 'Limitador de velocidad',
    'portFunction.24': 'Frenado electrónico activado o desactivado',
    'portFunction.25': 'Control de crucero y modo de emergencia (limp home)',
    'portFunction.26': 'Marchas y modo de emergencia (limp home)',
    'portFunction.27': 'Freno, activo en bajo',
    'portFunction.29': 'Estacionamiento y modo de emergencia (limp home)',
    'portFunction.30': 'Marcha atrás mientras se pulsa',
    'portFunction.31': 'Control de descenso desactivado',
    'portFunction.32': 'Selección de voltaje',
    'portFunction.33': 'Control de crucero automático',
    'portFunction.34': 'Botón de marcha adelante',
    'portFunction.35': 'Botón de marcha atrás',
    'portFunction.36': 'Control electrónico del freno',
    'portFunction.37': 'Sensor de temperatura del motor KTY83-122',
    'portFunction.38': 'Precarga',
    'portFunction.39': 'Relé principal',
    'portFunction.46': 'Dos marchas',
    'portFunction.47': 'Cuatro marchas',
    'portFunction.49': 'Habilitar el acelerador',
    'portFunction.50': 'Habilitar la marcha por inercia',
    'portFunction.51': 'Sensor de temperatura del motor KTY84-150',
    'portFunction.52': 'Sensor de temperatura del motor MF52-103 (B3380)',
    'portFunction.53': 'Subir marcha',
    'portFunction.54': 'Bajar marcha',
    'portFunction.55':
        'Estacionamiento, puede activarse o desactivarse por sí solo',
    'portFunction.56': 'Batería de plomo-ácido o de litio',
    'portFunction.58': 'Control de crucero y marcha atrás',
    'portFunction.60': 'Interruptor del asiento',
    'portFunction.61': 'Ventilador',
    'portFunction.65': 'Control de tracción desactivado',
    // Only names in the original software say what these do, except for
    // self-learning, which has a manual. Some versions have them in Chinese,
    // and those don't always agree with the others.
    'portFunction.21': 'Autoaprendizaje, el motor puede girar',
    'portFunction.40': 'Freno, activo en alto (plus)',
    'portFunction.41': 'Freno, activo en bajo (plus)',
    'portFunction.42': 'Sentido de giro del motor (+180° en algunas versiones)',
    'portFunction.44':
        'Sentido de giro del motor (120, o 120N en algunas versiones)',
    'portFunction.45':
        'Sentido de giro del motor (60, o 120P en algunas versiones)',
    'portFunction.57': 'Detección de retención en estacionamiento',
    'portFunction.63': 'Acelerador por CAN',
    'portFunction.64':
        'Estacionamiento, marcha atrás, control de crucero y modo de emergencia (limp home)',
    'portFunction.66':
        'Estacionamiento, marcha atrás, marchas y modo de emergencia (limp home)',
    'portFunction.67': 'Bloqueo por llave (key interlock)',
    // It isn't known what these do. The number is the one in the original
    // software, which counts from 1. Its name is shown below this.
    'portFunction.18': 'Función desconocida (19)',
    'portFunction.20': 'Función desconocida (21)',
    'portFunction.22': 'Función desconocida (23)',
    'portFunction.28': 'Función desconocida (29)',
    'portFunction.43': 'Función desconocida (44)',
    'portFunction.48': 'Función desconocida (49)',
    'portFunction.59': 'Función desconocida (60)',
    'portFunction.62': 'Función desconocida (63)',
    'portFunction.70': 'Función desconocida (71)',
    'portFunction.71': 'Función desconocida (72)',
    'portFunction.72': 'Función desconocida (73)',
    'portFunction.73': 'Función desconocida (74)',
    'portFunction.74': 'Función desconocida (75)',
    'portFunction.118': 'Función desconocida (119)',
    'portFunction.119': 'Función desconocida (120)',
    // The CAN ID of the controller
    'portFunction.120': 'ID CAN H',
    'portFunction.121': 'ID CAN G',
    'portFunction.122': 'ID CAN F',
    'portFunction.123': 'ID CAN E',
    'portFunction.124': 'ID CAN D',
    'portFunction.125': 'ID CAN C',
    'portFunction.126': 'ID CAN B',
    'portFunction.127': 'ID CAN A',

    // Dangerous
    'dangerous.canId': 'ID CAN',
    'dangerous.canIdNone':
        'Ningún puerto selecciona uno, así que probablemente es el predeterminado (A).',
    'dangerous.canIdPort': 'seleccionado por el puerto {name}',
    'dangerous.remote': 'Control remoto',
    'dangerous.firmware': 'Carga de firmware',
    'dangerous.unavailable': 'Todavía no disponible',
};
