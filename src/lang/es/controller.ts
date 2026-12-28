import type { LanguageData } from '../../i18n/languages';

// The Spanish texts of en-us-controller.ts, in the same order
export const esController: LanguageData = {
    'controller.title': 'Controlador',
    'controller.editing':
        'Toque el nombre de un ajuste para ver qué hace. Sus cambios se quedan en la app hasta que los escriba en el controlador o los guarde como archivo.',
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
    'edit.unlimited':
        'Los límites no se conocen. Tenga cuidado con los valores muy alejados del original.',
    'edit.was': 'Cambiado, era {value}',

    // The list of all changes
    'changes.back': 'Volver a los ajustes',
    'changes.dangerous': 'Peligroso.',
    'changes.discard': 'Descartar todo',
    'changes.discardQuestion':
        '¿Volver a los ajustes que se leyeron o abrieron? Después de eso, sus cambios se pierden.',
    'changes.inController':
        'También tiene cambios en los ajustes del controlador. No están en el controlador.',
    'changes.inControllerMaybe':
        'También tiene cambios en los ajustes del controlador. Puede que estén en el controlador.',
    'changes.inFile': 'También tiene cambios en el archivo abierto.',
    'changes.many': '{count} cambios',
    'changes.maybeInController': '{changes}, quizás en el controlador',
    'changes.none': 'No hay cambios.',
    'changes.notWritten':
        'Estos cambios solo están en la app. La página siguiente los escribe en el controlador, después de que usted los confirme. También puede guardarlos como archivo.',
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
    'write.untested':
        'La escritura todavía no se ha probado en un controlador real, solo en uno simulado. Está hecha a partir de lo que se sabe del software original. No confíe en ella.',
    'write.help':
        'Estos ajustes cambian en el controlador. Todos los demás se quedan como están. Revvia primero vuelve a leer los ajustes y almacena una copia de seguridad; después escribe y vuelve a leer los ajustes para compararlos.',
    'write.paused':
        'Los datos en vivo están detenidos, así que ahora no se leen los ajustes. Inícielos para continuar.',
    'write.source': 'Estos ajustes son de un controlador con: {source}',
    'write.summary': '{count}. Casillas por marcar en esta lista: {needed}.',
    'write.allKnown':
        'Se envían todos los ajustes. En comparación con lo que se leyó de este controlador, {time}: {changes}',
    'write.allUnknown':
        'Se envían todos los ajustes. No se sabe qué es lo que cambia',
    'write.allUnknownEdited':
        'Se envían todos los ajustes. No se sabe qué es lo que cambia. Sus propios cambios: {changes}',
    'write.offline': 'Conéctese al controlador para escribir en él.',
    'write.repairLink':
        'Cómo repararon otras personas un controlador que no conserva ningún ajuste',
    'write.cannot.noChanges': 'No hay cambios que escribir.',
    'write.onlyLeftOut':
        'No hay ninguna otra diferencia. Marque la casilla de arriba si quiere escribir eso.',
    'write.cannot.noController':
        'En este momento no se conocen los ajustes del controlador. Hay que leerlos antes de escribir. Esto ocurre automáticamente mientras el controlador responde.',
    'write.cannot.noSettings': 'No hay ajustes que escribir.',
    'write.cannot.otherModel':
        'Estos ajustes son de otro modelo de controlador, así que no se pueden escribir en este.',
    'write.cannot.unused':
        'Algo de lo que introdujo no se puede usar. Primero termínelo o deshágalo.',
    'write.cannot.which':
        'Primero diga qué controlador es este. La pregunta está arriba.',
    'write.calibration':
        'Escribir también la calibración: {fields}. Pertenece a un solo controlador, y estos ajustes podrían ser de otro.',
    'write.calibrationBack':
        'Volver a escribir también la calibración: {fields}. Se leyó anteriormente de este controlador.',
    'write.can':
        'Escribir también los ajustes del bus CAN: probablemente {can}. Con uno equivocado, puede que ningún adaptador CAN pueda volver a comunicarse con el controlador.',
    'write.origin.backup':
        'Estos ajustes se leyeron anteriormente de este controlador. Se vuelve a escribir todo lo que es diferente, también la calibración.',
    'write.origin.wanted':
        'Esto es lo que este controlador debería tener. Se envió, pero quizás nunca estuvo en el controlador.',
    'write.origin.otherBackup':
        'Estos ajustes se leyeron de un controlador con este dispositivo, pero Revvia no sabe si fue este. Por eso la calibración y los ajustes del bus CAN se quedan como están, a menos que usted elija otra cosa.',
    'write.origin.file':
        'Revvia no sabe de dónde son estos ajustes. Por eso la calibración y los ajustes del bus CAN se quedan como están, a menos que usted elija otra cosa.',
    'write.blindOrigin.backup':
        'Estos ajustes se leyeron de un controlador con este dispositivo, pero Revvia no sabe si fue este. Se envía todo lo que contienen, también la calibración y los ajustes del bus CAN, que pertenecen a un solo controlador.',
    'write.blindOrigin.file':
        'Revvia no sabe de dónde son estos ajustes. Se envía todo lo que contienen, también la calibración y los ajustes del bus CAN, que pertenecen a un solo controlador.',
    'write.edited': 'Este es un cambio suyo. Antes era: {value}',
    'write.unknownStays':
        'También hay diferencias en datos sin significado conocido. Eso no se escribe, porque nadie sabe qué hace.',
    'write.unknownBlind':
        'Hay una excepción: también hay diferencias en datos sin significado conocido, y estos se envían como los tenía antes este controlador, no como están en estos ajustes.',
    'can.setting': 'canal {id}, {speed} (número {raw})',
    'can.automatic': 'canal {id}, velocidad automática (número {raw})',
    'write.unusual':
        'Revvia no permitiría este valor, o no sabe qué hace. Podría ser de un archivo dañado.',
    'write.riskAbove': 'Lo que puede pasar se explica más arriba.',
    'write.tick': 'Quiero este cambio',
    'write.tickField': 'Quiero este cambio: {field}',
    'write.checks': 'Antes de escribir',
    'write.tickedAgain':
        'Los ajustes se volvieron a leer y son los mismos. Confirme de nuevo solo estos.',
    'write.tabs':
        'Cierre todas las demás pestañas y ventanas de Revvia. Una que tenga una versión anterior no sabe que tiene que esperar mientras esta escribe.',
    'write.noLocks':
        'Este navegador no puede impedir que otras pestañas de Revvia envíen datos mientras esta escribe. Por eso es importante que estén cerradas.',
    'write.missingOne': '1 casilla no está marcada.',
    'write.missingMany': '{count} casillas no están marcadas.',
    'write.showMissing': 'Ir a la primera',
    'write.check.canSetting':
        'Este es probablemente el ajuste del bus CAN, y cambia de {from} a {to}. Después de eso, puede que no se pueda acceder al controlador con un adaptador CAN.',
    'write.check.fault':
        'El controlador informa de: {faults}. Con este fallo, puede que almacene mal los ajustes o que no los almacene en absoluto, o que el motor gire cuando no debe. Después de una escritura anterior, "Escritura en memoria" es normal hasta que se reinicia, así que primero apague y encienda el vehículo. Quiero escribir de todos modos.',
    'write.check.backup':
        'No hay ninguna copia de seguridad nueva, así que lo que el controlador tiene ahora se puede perder para siempre.',
    'write.check.canId':
        'Un puerto selecciona un ID CAN. Después de eso, puede que no se pueda acceder al controlador con este adaptador.',
    'write.check.learning':
        'Un puerto está configurado para el autoaprendizaje. El motor puede girar por sí solo la próxima vez que arranque el controlador. El motor está montado firmemente y no hay nadie cerca de la rueda.',
    'write.check.sameInFile':
        '{values} El archivo tiene lo mismo que el controlador. Quiero conservarlo.',
    'write.check.oldFunction': '{ports} Quiero las funciones nuevas.',
    'write.check.otherModel':
        'El número de modelo es diferente: {now} en el controlador, {other} en estos ajustes. Tengo la seguridad de que los ajustes son para este controlador. Algunos programas cambian un número desconocido por otro.',
    'write.check.otherModelStays':
        'El número de modelo es diferente: {now} en el controlador, {other} en estos ajustes. Tengo la seguridad de que los ajustes son para este controlador. El número de modelo en sí no se escribe y se queda como está.',
    'write.oldFunction':
        '{port} era "{old}" antes del autoaprendizaje, y pasa a ser "{new}".',
    'write.check.otherVersion':
        'Los ajustes son de otra versión de hardware o de software, y pueden significar otra cosa en este controlador. He comprobado cada uno de ellos.',
    'write.check.otherVersionStays':
        'Los ajustes son de otra versión de hardware o de software ({other}), y pueden significar otra cosa en este controlador. He comprobado cada uno de ellos. Los números de versión en sí no se escriben y se quedan como están ({now}).',
    'write.check.sameController':
        'Estos ajustes son de este mismo controlador, no solo de uno del mismo tipo. También se reemplaza la calibración, y con la de otro controlador, el voltaje y la corriente se miden mal.',
    'write.check.standing':
        'El vehículo está estacionado y no puede caerse ni rodar. La rueda motriz está levantada del suelo o puede girar libremente. Nadie toca el acelerador. Una escritura se aplica de inmediato y corta la tracción, también mientras el motor gira.',
    'write.check.unknown':
        'No se sabe lo que el controlador tiene ahora, así que Revvia no puede mostrar qué cambia. He comprobado todos los ajustes de la lista de arriba. Los datos sin significado conocido no están en la lista, y también se envían.',
    'write.check.unknownBackup':
        'No se sabe lo que el controlador tiene ahora, así que Revvia no puede mostrar qué cambia. Estos ajustes se conservaron antes en este dispositivo, con los cambios de la lista de arriba, y los quiero todos. También se envían los datos sin significado conocido.',
    'write.check.unknownData':
        'También hay diferencias en datos sin significado conocido. Este controlador los tenía así antes, y quiero recuperarlos.',
    'write.backupHelp':
        'Los ajustes que están ahora en el controlador se almacenan en este dispositivo antes de escribir. Guárdelos también como archivo, por si este dispositivo se estropea.',
    'write.saveNow': 'Guardar los ajustes actuales',
    'write.start': 'Escribir en el controlador',
    'write.blind': 'Escribir sin leer antes',
    'write.blindTitle': 'Escribir sin leer antes',
    'write.formTitle': 'Lo que se escribe',
    'write.showForm': 'Mostrar otros cambios por escribir',
    'write.blindHelp':
        'Solo para un controlador que no responde en absoluto. Se envían todos los ajustes, no solo los cambios, y no hay copia de seguridad. Si al final responde, no se escribe nada.',
    'write.blindOpen':
        'Elija qué enviar: un archivo de ajustes, o una copia de seguridad del final de esta página.',
    'write.blindList':
        'Si no elige otra cosa, se envían los ajustes de la lista de abajo.',
    'write.notBlind': 'No hacerlo',
    'write.silentTitle': 'El controlador no responde',
    'write.silent':
        'Encienda el vehículo y compruebe los conectores. Si nunca responde, por ejemplo después de escribir un ID CAN equivocado, puede enviarle ajustes sin leerlo antes.',
    'write.silentRestart':
        'Eso es normal mientras el vehículo está apagado. Enciéndalo después de 10 segundos, y Revvia continúa automáticamente. Solo si nunca responde, puede enviarle ajustes sin leerlo antes.',
    'write.unreadable.title': 'Algo almacenado aquí no se puede leer',
    'write.unreadable.some':
        'Este dispositivo tiene almacenado algo sobre una escritura o una copia de seguridad que esta versión de Revvia no puede leer. Puede estar dañado, y puede tratar de un problema que no está resuelto. Revvia lo conserva como está.',
    'write.unreadable.all':
        'Lo que este dispositivo tiene almacenado sobre escrituras y copias de seguridad no se puede leer. Puede estar dañado o ser de una versión más nueva de Revvia, y puede tratar de un problema que no está resuelto. Revvia no lo cambia, así que ahora no se puede escribir nada. Si hay una versión más nueva, vuelva a cargar esta página.',
    'write.unreadable.action': 'Apartarlo',
    'write.unreadable.question':
        'Revvia empieza entonces sin ello, y no advierte de lo que contiene. No se elimina: se queda en el almacenamiento de esta página con otro nombre.',
    'write.everything': 'Se reemplazan todos los ajustes',
    'write.question':
        'Deje encendidos el vehículo y el adaptador hasta que esto termine. Tarda unos segundos, o hasta un minuto con una mala conexión. No se sabe qué deja en el controlador una escritura interrumpida.',
    'write.factory.title': '¿Escribir, aunque puede que no se almacene?',
    'write.factory.question':
        'El número 15 como marca del vehículo puede ser un modo de fábrica. Así es en el firmware de dos versiones, la 30 y la 94. Un subvoltaje de exactamente 2.1 V es lo mismo en la versión 94. La versión 30 lo almacena como el límite real, así que la batería apenas queda protegida contra una descarga excesiva. Otros controladores pueden ser diferentes.\n\nEn el modo de fábrica, una escritura no almacena ninguno de los ajustes. Solo cambia el modelo y unos límites superiores ocultos, por ejemplo para el sobrevoltaje y la corriente, y nadie puede leerlos. Los valores nuevos parecen correctos hasta que se reinicia. Después del reinicio, vuelven los antiguos. El controlador puede conservar el número 15, y entonces parece ser de solo lectura.\n\nPara evitarlo, cancele y cambie ese valor.',
    'write.factory.action': 'Escribir de todos modos',
    'write.factory.sent':
        'El número 15 como marca del vehículo puede ser un modo de fábrica que no almacena ninguno de los ajustes. En algunas versiones, un subvoltaje de exactamente 2.1 V es lo mismo, y en otras es el límite real, que apenas protege la batería. Hasta que se reinicie, nadie puede ver cuál de los dos casos es.',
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
    'write.interrupted':
        'Esa escritura se interrumpió después de {count} de {total} partes. Lo que debía cambiar está ahí, pero solo un reinicio muestra si se mantiene.',
    'write.interrupted#total.one':
        'Esa escritura se interrumpió después de {count} de {total} parte. Lo que debía cambiar está ahí, pero solo un reinicio muestra si se mantiene.',
    'write.failed.interrupted': 'La escritura se interrumpió',
    'write.failed.refused': 'Esta vez no se envió nada',
    'write.failed.compare': 'La comparación no funcionó',
    'write.notCompared':
        'Así que esto no dice nada nuevo sobre lo que tiene el controlador. Compruebe la conexión y vuelva a comparar.',
    'write.earlier': 'Última comparación: {time}',
    'write.earlier.details':
        'La última comparación fue: {time}. No dice lo que el controlador tiene ahora.',
    'write.earlier.different':
        'La última comparación fue: {time}. Los ajustes que Revvia ha leído de un controlador no son los mismos, así que puede que esto ya no sea cierto.',
    'write.otherOpenTitle': 'Hay otro problema sin resolver',
    'write.otherOpen':
        'Un controlador todavía tiene un problema de otra escritura. No use ese vehículo.',
    'write.showOther': 'Mostrar ese',
    'write.which':
        'Revvia escribió en un controlador ({time}): {what}. ¿Es el mismo que está conectado ahora? ¿Y se apagó y encendió desde entonces ({since})?',
    'write.whichSilent':
        'Revvia escribió en un controlador ({time}): {what}. ¿Es el mismo que está conectado ahora?',
    'write.whichDifferent':
        'Los ajustes no son los que Revvia conocía en ese momento ({since}).',
    'write.whichTitle': '¿Qué controlador es este?',
    'write.whichHelp':
        'Dos controladores del mismo tipo son iguales para Revvia. Si dice que es el mismo y no es cierto, Revvia ofrece para él ajustes que pertenecen al otro. Si no lo sabe con seguridad, deje el vehículo como está y averígüelo primero.',
    'write.whichOff':
        'Si no sabe si estuvo apagado, diga que no lo estuvo. Puede apagarlo y encenderlo más tarde.',
    'write.isSame': 'Es el mismo',
    'write.isSameOff': 'Es el mismo, estuvo apagado',
    'write.isSameOn': 'Es el mismo, no estuvo apagado',
    'write.isAnother': 'Es otro',
    'write.notConnected':
        'Esto no trata del controlador que está conectado ahora.',
    'write.notStored':
        'Esto no se pudo almacenar en este dispositivo. Revvia solo lo sabe hasta que esta página se cierre o se vuelva a cargar. Libere algo de espacio, o salga de la ventana privada.',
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
    'write.stored.details':
        'Se volvieron a leer dos veces, y todo está como debería.',
    'write.stored.unproven':
        'Hasta que se reinicie, el controlador puede mostrar lo que se envió, aunque no lo haya almacenado. Solo un reinicio muestra si los ajustes se mantienen.',
    'write.stored.others':
        'Los ajustes se volvieron a leer dos veces, y todo lo demás está como debería.',
    'write.otherData.details':
        'Se volvieron a leer dos veces, y cada ajuste de significado conocido está como debería. Hay otra cosa diferente:',
    'write.otherData.meaning':
        'Revvia no sabe qué hace esto. Otras personas han visto diferencias así después de una escritura que funcionó, así que puede ser normal. Pero nadie puede prometerlo.',
    'write.accepted.details':
        'Usted eligió conservar lo que tiene el controlador: {fields}. No es lo que se envió.',
    'write.left.details':
        'Esta parte de los ajustes abiertos no se escribió. El controlador todavía tiene: {fields}.',
    'write.memory.details':
        'Se volvieron a leer y están como deberían. El controlador también informa del fallo 9, "Escritura en memoria". En el firmware de dos versiones, cada escritura lo activa hasta que se reinicia. Así que no dice nada sobre si los ajustes se almacenaron, y solo el reinicio lo muestra.',
    'write.waits':
        'No todo está como se envió. Hasta que se reinicie, eso no dice nada sobre lo que se almacenó.',
    'write.fault9':
        'El controlador también informa del fallo 9, "Escritura en memoria". Eso es normal después de una escritura hasta que se reinicia, y no dice nada sobre si los ajustes se almacenaron.',
    'write.failed.details':
        'El controlador todavía informa del fallo 9, "Escritura en memoria", después de un reinicio. Eso no es lo esperado, y no se conoce la razón. Quizás haya algo mal en los ajustes almacenados.',
    'write.kept.details':
        'Se compararon ({time}) después de apagar y encender el controlador, y están como deberían.',
    'write.learned.details': 'El autoaprendizaje encontró estos: {values}.',
    'write.old.details':
        'Se volvieron a leer dos veces. Son los últimos que eran correctos, de antes de esta escritura o de una anterior que salió mal.',
    'write.old.kept':
        'Se leyeron después de apagar y encender el controlador. Son los últimos que eran correctos, de antes.',
    'write.old.waits':
        'Lo que debía cambiar no está ahí ahora. Solo un reinicio muestra lo que se almacenó.',
    'write.old.refused':
        'Lo que debía cambiar no está ahí, aunque se envió todo. Algunos controladores no permiten que se cambien sus ajustes.',
    'write.old.interrupted':
        'La escritura se interrumpió, y no hay nada de ella ahí.',
    'write.old.lost':
        'Los ajustes nuevos estaban en el controlador después de la escritura, pero este no los conservó.',
    'write.count': 'Como se envió: {count} de {total}.',
    'write.stillOld': '{field}: todavía {now}. Debería ser {wanted}.',
    'write.isOther': '{field}: ahora {now}. Debería ser {wanted}.',
    'write.alsoOther': 'También diferente: {fields}.',
    'write.canOther':
        'Probablemente los ajustes del bus CAN: ahora {now}. Debería ser {wanted}.',
    'write.noMemoryState': 'El controlador no dijo si tiene un fallo.',
    'write.notConfirmed':
        'El controlador no confirmó que los recibió. Eso puede ser normal en esta versión, pero vuelva a comprobarlos después de un reinicio.',
    'write.otherBytes':
        'Han cambiado datos sin significado conocido, en: {bytes}.',
    'write.unknown.details':
        'Se enviaron ajustes, pero no se pudieron volver a leer. El controlador puede tener todos, algunos o ninguno de ellos.',
    'write.unknown.blind':
        'Se envió todo, pero el controlador no respondió. Eso es normal hasta que se haya reiniciado.',
    'write.others':
        'Si eso no funciona o no es lo que quiere, una de estas opciones en su lugar:',
    'write.step.doNotDrive':
        'No use el vehículo, y mantenga la rueda motriz levantada del suelo.',
    'write.step.doNotDriveThat':
        'No use ese vehículo, y mantenga su rueda motriz levantada del suelo.',
    'write.step.keepOn': 'Si puede, deje el vehículo encendido por el momento.',
    'write.step.connect': 'Compruebe los conectores y vuelva a conectar.',
    'write.step.compare': 'Lea el controlador y compare. Eso no cambia nada.',
    'write.step.compareAfter':
        'Cuando responda, diga que es el mismo controlador y que estuvo apagado. Entonces se compara. Si Revvia no pregunta, use "Se apagó y encendió, comparar".',
    'write.step.restart':
        'Apague el vehículo, espere 10 segundos y enciéndalo.',
    'write.step.restartToUse':
        'Apague el vehículo, espere 10 segundos y enciéndalo. Puede que algunos ajustes solo se apliquen después de eso.',
    'write.step.learning':
        '⚠ Antes del próximo arranque: el autoaprendizaje está activado, así que el motor puede girar por sí solo. Móntelo firmemente, levante la rueda motriz y mantenga a todo el mundo alejado.',
    'write.step.learningRestart':
        'Apague el vehículo, espere 10 segundos y enciéndalo. Deje que el motor termine.',
    'write.step.learningPort':
        'Cuando el motor haya terminado, devuelva este puerto a su función anterior, y escriba eso: {ports}. No escriba la copia de seguridad completa, porque desharía lo que se aprendió.',
    'write.step.checkAgain':
        'Cuando Revvia pregunte, diga que es el mismo controlador y que estuvo apagado. Entonces se vuelve a comparar, y solo eso muestra que los ajustes se conservaron. Si Revvia no pregunta, use "Se apagó y encendió, comparar".',
    'write.step.checkMemory':
        'Cuando Revvia pregunte, diga que es el mismo controlador y que estuvo apagado. Entonces se vuelve a comparar. Si Revvia no pregunta, use "Se apagó y encendió, comparar".',
    'write.step.checkOld':
        'Cuando Revvia pregunte, diga que es el mismo controlador y que estuvo apagado. Entonces se vuelve a comparar, y solo eso muestra que los ajustes antiguos se mantienen. Si Revvia no pregunta, use "Se apagó y encendió, comparar".',
    'write.step.test':
        'Pruebe los frenos y el acelerador con la rueda motriz levantada del suelo.',
    'write.step.testAndUse':
        'Pruebe los frenos y el acelerador con la rueda motriz levantada del suelo antes de circular. Con eso habrá terminado.',
    'write.step.canId':
        'Si el controlador no responde después del arranque, puede que ahora su ID CAN o sus ajustes del bus CAN sean diferentes. Conéctese con el conector serie en su lugar, o escriba los ajustes antiguos sin leer antes.',
    'write.step.power':
        'Si no responde, apague el vehículo, espere 10 segundos, enciéndalo y vuelva a conectar.',
    'write.step.oldAgain':
        'El controlador tiene los ajustes de antes, y nada de lo que se envió desde entonces. Puede intentar escribir una vez más.',
    'write.step.tryAgain':
        'Para probar los ajustes nuevos una vez más, use "Abrir lo que debería tener", y escriba eso.',
    'write.step.memoryStays':
        'Hasta entonces, nadie sabe si los ajustes se mantienen. Si el fallo sigue ahí después del reinicio, quizás haya algo mal en los ajustes almacenados.',
    'write.step.repair':
        'Puede que haya que reparar el controlador. Puede reiniciarlo y comparar una vez más.',
    'write.step.accept':
        'Conserve lo que tiene el controlador, si nunca acepta estos valores o si usted los cambió con otro software. Hágalo solo si sabe que son seguros.',
    'write.step.keep':
        'Revvia no puede escribir lo que todavía es diferente. Si sabe que es seguro para este vehículo, conserve lo que tiene el controlador.',
    'write.step.keepOther':
        'Si la diferencia se mantiene y todo funciona, use "Conservar lo que tiene el controlador". Entonces Revvia ya no advierte de ella.',
    'write.step.report': 'Guarde el informe de problemas y pida ayuda con él.',
    'write.step.wrongOne':
        'Si al final este es otro controlador, no escriba en él. Vuelva a conectar y elija "Es otro" cuando Revvia pregunte.',
    'write.step.model':
        'Revvia nunca escribe el número de modelo después de leer. El software original cambia a 5 un número que no conoce, y entonces se queda así.',
    'write.step.maybeLearned':
        'Puede que el autoaprendizaje haya encontrado los valores que son diferentes, o que el controlador no haya conservado lo que se envió. Revvia no puede saber cuál de las dos cosas. Si el motor hizo su autoaprendizaje desde la escritura, use "Conservar lo que tiene el controlador". Si no lo hizo, use "Abrir lo que debería tener", y escriba eso.',
    'write.step.writeAgain': 'Use "Abrir lo que debería tener", y escriba eso.',
    'write.step.stop':
        'No vuelva a escribir lo mismo, porque no funcionó. Guarde el informe de problemas y pida ayuda con él.',
    'write.step.factory':
        'No vuelva a escribir lo mismo. El número 15 como marca del vehículo puede ser un modo de fábrica, como en el firmware de dos versiones. Un subvoltaje de exactamente 2.1 V es lo mismo en una de ellas. Una escritura entonces no almacena ninguno de los ajustes, y solo cambia límites superiores ocultos. Un controlador puede conservar el número 15, y entonces parece ser de solo lectura. El enlace de abajo muestra cómo lo repararon otras personas.',
    'write.step.limited':
        'No vuelva a escribir lo mismo. Puede que el controlador tenga un límite superior oculto para esto, y que haya bajado el valor hasta él. Revvia no puede leer ni cambiar un límite así. Guarde el informe de problemas, o siga con el valor más bajo.',
    'write.step.restore':
        'Volver atrás: use "Abrir los ajustes anteriores", y escríbalos.',
    'write.step.noBackup':
        'No hay copia de seguridad de esta escritura. Para volver atrás, abra un archivo de ajustes y escríbalo.',
    'write.step.connectThat':
        'Conecte el controlador en el que se escribió. Después diga que es el mismo, y se compara.',
    'write.step.blind':
        'Si el controlador nunca responde, abra unos ajustes con uno de los botones de abajo, y escríbalos sin leer antes. Eso se ofrece aquí mientras el controlador está conectado y no responde.',
    'write.step.blindHelp':
        'Use el conector serie del controlador, o pida ayuda. El informe de problemas sirve para eso, y hay un botón para él más abajo.',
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
    'write.closeQuestion':
        'No está resuelto. Revvia no se lo volverá a recordar. Solo pregunta, antes de la próxima escritura, qué controlador es.',
    'write.closeAction': 'Cerrar la advertencia',
    'write.acceptTitle': '¿Conservar lo que tiene el controlador?',
    'write.acceptQuestion':
        'Revvia toma entonces estos valores como correctos, y ya no advierte de ellos. Hágalo solo si sabe que son seguros para este vehículo.',
    'write.backups': 'Copias de seguridad en este dispositivo',
    'write.backupsHelp':
        'Lo que tenía un controlador antes de cada escritura. Abra una para volver a escribirla. Las más antiguas se eliminan después de 20 escrituras, y todas cuando se borran los datos de esta página.',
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
    'risk.batteryCurrent':
        'Demasiada corriente de batería puede quemar el controlador. También puede hacer que la protección de la batería corte la energía durante la marcha.',
    'risk.brakeSwitch':
        'Un manual dice que este es el tipo del interruptor de freno. Cuando no coincide, puede que el controlador no detecte el freno y que el motor siga empujando. Pruebe el freno con la rueda motriz levantada del suelo. En otras versiones, esto es la reducción del ruido del motor. Vea la ayuda de este ajuste.',
    'risk.calibration':
        'Los manuales dicen que no hace falta cambiar esto. Los límites de voltaje y corriente probablemente usan los valores corregidos, así que con un número equivocado puede que no protejan la batería ni el controlador.',
    'risk.canId':
        'Esto probablemente cambia el ID CAN que escucha el controlador. Entonces puede que Revvia, otros programas y la pantalla ya no puedan comunicarse con el controlador, y parece que está averiado.',
    'risk.directionPort':
        'Por su nombre, esta función cambia el sentido de giro del motor, quizás en un ángulo. Cuando eso no coincide con el motor, este puede vibrar, girar en sentido contrario o girar sin control, quizás también durante la marcha. Pruébelo con la rueda motriz levantada del suelo.',
    'risk.fluxWeakening':
        'Demasiado debilitamiento de campo puede debilitar de forma permanente los imanes del motor y quemar el controlador.',
    'risk.interlockPort':
        'Por su nombre, esta función impide que el motor funcione en ciertos momentos, por ejemplo en estacionamiento o con el asiento vacío. Sin ella, o con una señal equivocada, el motor puede funcionar cuando usted no lo espera.',
    'risk.motorMatch':
        'Cuando esto no coincide con el motor, este puede vibrar, girar en sentido contrario o girar sin control. Pruébelo con la rueda motriz levantada del suelo.',
    'risk.outputPort':
        'El controlador entonces alimenta este pin en lugar de leerlo. Si hay un interruptor o un sensor conectado a él, el controlador puede dañarse.',
    'risk.overvoltage':
        'Por encima del voltaje para el que están hechos la batería y el controlador, ambos pueden dañarse.',
    'risk.phaseCurrent':
        'Los manuales dicen que la corriente de fase solo se debe bajar. Demasiada, o durante demasiado tiempo, sobrecalienta y quema el controlador.',
    'risk.powerPort':
        'Este puerto tiene que ver con el relé principal o su precarga. Con un ajuste equivocado, puede que el vehículo no encienda, que se quede sin energía durante la marcha o que el relé se dañe.',
    'risk.regeneration':
        'Esto carga la batería. Cuando es más de lo que la batería admite, la protección de la batería puede desconectarla, y el controlador puede quemarse.',
    'risk.reverseSpeed':
        'Un manual dice que no se use más del 30 % en marcha atrás, por los accidentes.',
    'risk.safetyPort':
        'Este puerto tiene que ver con un freno, el caballete lateral o la parada de emergencia. Con un ajuste equivocado, puede que el motor siga funcionando cuando tiene que parar, o que el freno se active durante la marcha.',
    'risk.secureBoot':
        'Sin esto, puede que el vehículo esté listo para circular en cuanto se enciende, sin usar antes el interruptor de seguridad. Entonces el motor puede girar cuando usted no lo espera.',
    'risk.selfLearning':
        'El motor puede girar por sí solo la próxima vez que arranque el controlador, para aprender su ángulo y sus pares de polos. El manual dice que primero se sujete el motor, para evitar que vibre. Tiene que estar montado firmemente, así que nunca lo sujete con la mano. Mantenga la rueda motriz levantada del suelo, y mantenga las manos y la ropa lejos de ella. Después, devuelva al puerto su función anterior.',
    'risk.startPhaseCurrent':
        'Un manual dice que la corriente de fase de arranque no debe ser mayor que el límite de corriente de fase. El controlador puede sobrecalentarse y quemarse.',
    'risk.temperature':
        'El motor o el controlador se calienta más antes de quedar protegido, y puede dañarse.',
    'risk.temperaturePort':
        'Este puerto tiene el sensor de temperatura del motor. Sin la función correcta, puede que el controlador no detecte que el motor está demasiado caliente. Los manuales dicen que este puerto no se puede cambiar.',
    'risk.throttleEnd':
        'El controlador da toda la potencia a partir de este voltaje. Cuando es más bajo, girar un poco el acelerador puede dar ya toda la potencia.',
    'risk.throttlePort':
        'Por su nombre, esta función toma el acelerador de los mensajes del bus CAN. El motor puede girar sin que se use el acelerador, o no obedecerlo.',
    'risk.throttleProtect':
        'Puede que el controlador ya no detecte un cable roto del acelerador. El motor podría funcionar sin que se use el acelerador.',
    'risk.throttleStart':
        'Si esto está por debajo del voltaje del acelerador cerrado, el motor puede arrancar por sí solo en cuanto se enciende el vehículo.',
    'risk.undervoltage':
        'La batería puede descargarse demasiado. Cuando su protección la desconecta bajo carga, el controlador puede quemarse.',

    // Electrical safety. The second is next to every advice about faults
    // that is about wires, plugs or the relay. The first is above those faults.
    'safety.highVoltage':
        'Peligro, alto voltaje: de 48 a 96 V, y más con la batería llena. Una descarga eléctrica o un cortocircuito puede matar, también cuando el vehículo está apagado. Apáguelo y solo mire. No toque, desconecte ni abra nada. Deje el resto a un taller de vehículos eléctricos.',
    'safety.wiring':
        'Alto voltaje, también cuando el vehículo está apagado. Solo mire, no toque.',

    // Messages above the tabs
    'notice.cancelled':
        'No se eligió ningún adaptador. Si no estaba en la lista, compruebe que está enchufado y tiene alimentación.',
    'notice.closing':
        'Cerrando la última conexión. Después empieza la conexión nueva.',
    'notice.connecting':
        'Conectando. Si el navegador muestra una lista, elija en ella su adaptador.',
    'notice.file':
        'Está viendo el archivo {name}. Esto no es lo que hay en el controlador.',
    'notice.fileUnknown':
        'Está viendo el archivo {name}. No se sabe si el controlador tiene lo mismo.',
    'notice.fileSame':
        'Está viendo el archivo {name}. El controlador tiene los mismos ajustes.',
    'notice.last':
        'Estos ajustes se leyeron antes ({time}). No son en vivo, y pueden ser diferentes ahora.',
    'notice.noAnswer':
        'El controlador no responde. Encienda el vehículo y compruebe que el adaptador está enchufado. Se sigue intentando.',
    'notice.noAnswerBluetooth':
        'El adaptador Bluetooth habitual necesita el conector serie del controlador. No recibe respuesta del bus CAN, por ejemplo en el puerto USB de una Sondors Metacycle.',
    'notice.write.running':
        'Se están escribiendo ajustes en el controlador. Deje el vehículo encendido.',
    'notice.write.problem':
        'Una escritura en un controlador no terminó bien. No use ese vehículo hasta que esté resuelto.',
    'notice.write.compare':
        'Los ajustes nuevos todavía no se han comparado después de un reinicio. Apague y encienda el vehículo, conecte y compare.',
    'notice.write.compareOld':
        'El controlador tiene los ajustes de antes de la última escritura. Apague y encienda el vehículo, conecte y compare.',
    'notice.write.memory':
        'Solo un reinicio muestra lo que almacenó la última escritura. No use el vehículo antes de haberlo apagado y encendido y de haber comparado.',
    'notice.write.otherData':
        'Después de la última escritura, algunos datos sin significado conocido son diferentes en el controlador. Eso puede ser normal. Vea qué hacer.',
    'notice.write.unreadable':
        'Este dispositivo tiene almacenado algo sobre una escritura que no se puede leer. Puede tratar de un problema que no está resuelto.',
    'notice.silent':
        'Si el controlador nunca responde, también puede escribir ajustes en él sin leerlos antes.',
    'notice.write.learning':
        'Un puerto sigue configurado para el autoaprendizaje. El motor puede girar por sí solo en el próximo arranque. Cuando haya terminado, vuelva a poner el puerto como estaba.',
    'notice.reconnecting': 'Se cortó la conexión Bluetooth. Reconectando ...',

    // What happened to changes that were not stored in the controller
    'edits.discarded':
        'Sus cambios se descartaron, porque los ajustes del controlador no son los mismos que cuando los hizo. Puede ser otro controlador. Descartado: {fields}.',
    'edits.fileDiscarded':
        'El archivo se cerró o se reemplazó, así que sus cambios en él se descartaron: {fields}.',
    'edits.kept':
        'Esta es una conexión nueva. El controlador tiene los mismos ajustes que antes, así que sus cambios siguen aquí: {fields}. Deshágalos si este es otro controlador.',

    // Tabs without settings
    'empty.noAnswer':
        'No hay nada que mostrar hasta que el controlador responda. También puede abrir un archivo de ajustes.',
    'empty.notConnected':
        'Conéctese a un controlador para ver sus ajustes y datos en vivo, o abra un archivo de ajustes.',
    'empty.unsupported':
        'Este navegador no puede conectarse a un controlador, pero puede abrir un archivo de ajustes.',
    'empty.waiting':
        'Esperando los datos del controlador. Esto tarda unos segundos.',

    // Times
    'time.minutes': '{count} min',
    'time.seconds': '{count} s',

    // File tab
    'file.settings': 'Ajustes',
    'file.open': 'Abrir archivo de ajustes',
    'file.saveSettings': 'Guardar archivo de ajustes',
    'file.changes':
        'Un archivo guardado tiene {changes}. Guardar no cambia el controlador.',
    'file.read': 'Leer de nuevo',
    'file.showFile': 'Mostrar el archivo abierto',
    'file.writing': 'Copias de seguridad y escritura',
    'file.writingHelp':
        'Aquí puede escribir ajustes y encontrar las copias de seguridad. Cada escritura almacena primero una copia de seguridad en este dispositivo, excepto cuando se escribe, sin leerlo antes, en un controlador que no responde.',
    'file.backups': 'Copias de seguridad y escritura',
    'file.live': 'Datos en vivo',
    'file.liveHelp':
        'Todo desde que se abrió la app, para una hoja de cálculo. Se pierde cuando se cierra la app.',
    'file.saveLive': 'Guardar datos en vivo (CSV)',
    'file.clearLive': 'Borrar datos en vivo',
    'file.clearLiveQuestion':
        '¿Borrar los gráficos, las estadísticas y los fallos? Esto no se puede deshacer.',
    'file.liveCleared': 'Datos en vivo borrados',
    'file.report': 'Informe de problemas',
    'file.reportHelp':
        'Lo que la app y el controlador se dijeron, también durante conexiones anteriores, hasta que usted lo borre. Incluye todos los ajustes de estos controladores, los nombres de los adaptadores, su navegador, el modelo de teléfono y la versión del sistema. Envíelo al autor cuando algo no funcione. Cualquiera que lo reciba puede leer todo esto.',
    'file.saveReport': 'Guardar informe de problemas',
    'file.eraseReport': 'Borrar informe de problemas',
    'file.eraseReportQuestion':
        '¿Borrar el informe de problemas? Un problema puede ser difícil de repetir. Esto no se puede deshacer.',
    'file.reportErased': 'Informe de problemas borrado',
    'file.saved': '{name} se guardó en sus descargas',
    'file.savedChanges':
        '{name} se guardó, con {changes}. Guardar no cambia el controlador.',
    'file.without': 'No está en el archivo, porque no se puede usar: {fields}.',
    'file.unfinished':
        'No está en el archivo, porque no terminó de introducirlo: {fields}.',
    'source.none': 'Todavía no hay ajustes que guardar.',
    'source.controller': 'Se muestra ahora: leído del controlador ({time}).',
    'source.expired':
        'Se muestra ahora: leído del controlador ({time}). No ha respondido todo el tiempo desde entonces, así que esto puede ser diferente ahora.',
    'source.file': 'Se muestra ahora: el archivo {name}, no el controlador.',
    'source.last':
        'Se muestra ahora: leído del controlador ({time}), antes de que se desconectara. No es en vivo.',

    // Problems. The code of the problem is added to these.
    'problem.unknown': 'Algo salió mal. Detalles:',
    'problem.alreadyConnected':
        'Todavía hay otra conexión abierta. Desconéctela primero.',
    'problem.blocked':
        'El navegador bloqueó el acceso al adaptador. Compruebe los permisos de esta página, vuelva a cargarla e inténtelo de nuevo.',
    'problem.bluetoothUnavailable':
        'No se puede usar Bluetooth. Actívelo y permita que el navegador lo use en los ajustes del teléfono o de la computadora.',
    'problem.bluetoothUnreachable':
        'El adaptador no respondió. Asegúrese de que tiene alimentación, acérquese e inténtelo de nuevo. Un adaptador solo puede estar conectado a un dispositivo a la vez.',
    'problem.bluetoothLost':
        'La conexión Bluetooth se perdió y no volvió. Acérquese y vuelva a conectar.',
    'problem.notAnAdapter':
        'Ese dispositivo no es un adaptador serie. Vuelva a conectar y elija otro de la lista.',
    'problem.adapterUnsupported':
        'Este adaptador Bluetooth funciona de una manera que todavía no es compatible. Guarde el informe de problemas en la pestaña "Archivo" y envíelo al autor.',
    'problem.cableLost':
        'Se perdió la conexión con el cable. Compruebe el conector USB y vuelva a conectar.',
    'problem.cableOpen':
        'No se pudo abrir el cable. Cierre otros programas y páginas que lo usen, desenchúfelo, vuelva a enchufarlo e inténtelo de nuevo.',
    'problem.cableIsCanAdapter':
        'Ese es el adaptador CAN para la página "Captura". Elija el cable azul para el controlador.',
    'problem.cableUnsupported':
        'Este dispositivo USB no funciona de esta manera. Pruebe la otra forma de conectar, u otro cable.',
    'problem.sendStuck':
        'El adaptador dejó de aceptar datos, así que se desconectó. Vuelva a conectar.',
    'problem.sendFailed':
        'El envío al adaptador falló, así que se desconectó. Vuelva a conectar.',
    'problem.notPaired':
        'El adaptador todavía no conoce este dispositivo. Mantenga pulsado su botón grande durante 3 segundos hasta que parpadee en cian, empiece de nuevo en un plazo de 60 segundos y permita la vinculación.',
    'problem.notListening':
        'El adaptador no confirma que solo escucha, así que no se graba nada. Desconéctelo del vehículo.',
    'problem.notRecordingAdapter':
        'Ese dispositivo no es un adaptador CAN con el software Revvia Adapter. Empiece de nuevo y elija otro.',
    'problem.adapterFormat':
        'El software del adaptador no corresponde a esta versión de Revvia. Actualice ambos.',
    'problem.adapterSettings':
        'El adaptador no aceptó los ajustes. Apáguelo y enciéndalo mientras el vehículo está estacionado, y empiece de nuevo.',
    'problem.adapterChanged':
        'Otra página u otro programa cambió los ajustes del adaptador, así que la grabación terminó. Todo hasta ese momento está almacenado. Cierre esa página o ese programa, e inicie otra grabación.',
    'problem.adapterInUse':
        'Otra pestaña de Revvia usa el adaptador. Detenga primero la grabación allí.',
    'problem.usbAccess':
        'El navegador no pudo abrir el adaptador USB. Cierre otros programas y páginas que lo usen, o vuelva a enchufarlo. En Linux, el navegador necesita permiso; vea "Adaptador USB CAN en Linux" en esta página.',
    'problem.usbBusy':
        'Otro programa o driver usa el adaptador USB. Ciérrelo. En Linux, suele ser el driver gs_usb; vea "Adaptador USB CAN en Linux" en esta página.',
    'problem.usbUnknown':
        'Este dispositivo USB no funciona aquí como adaptador CAN. Necesita el software candleLight (gs_usb). Si el suyo aparece como un puerto serie, elija el otro tipo de adaptador USB.',
    'problem.usbNotSilent':
        'Este adaptador USB no puede limitarse a escuchar, así que no se usa. Puede que su software sea demasiado antiguo.',
    'problem.usbBitRate':
        'Este adaptador USB no puede usar esta velocidad. Elija otra.',
    'problem.serialAccess':
        'El navegador no pudo abrir el adaptador USB. Cierre otros programas y páginas que lo usen. Si acaba de enchufarlo, espere un minuto. En Linux, usted necesita permiso; vea "Adaptador USB CAN en Linux" en esta página.',
    'problem.serialNotSilent':
        'No es seguro que el software de este adaptador USB solo escuche. Puede perturbar la comunicación del bus CAN del vehículo, así que Revvia no lo usa. Vea "Software para un CANable 2" en esta página.',
    'problem.serialUnknown':
        'Este dispositivo USB no respondió como un adaptador CAN que Revvia conozca. Vuelva a enchufarlo e inténtelo de nuevo, o elija el otro tipo de adaptador USB. Vea también "Software para un CANable 2" en esta página.',
    'problem.usbSetup':
        'El adaptador USB no aceptó los ajustes. Vuelva a enchufarlo e inténtelo de nuevo.',
    'problem.usbLost':
        'Se perdió la conexión con el adaptador USB, así que la grabación terminó. Todo hasta ese momento está almacenado. Desenchufe el adaptador de la computadora, porque todavía puede estar activo en el bus CAN. Después vuelva a enchufarlo e inicie otra grabación.',
    'problem.usbUnplugged':
        'El adaptador USB se desenchufó antes de que empezara la grabación, o se perdió su conexión. Vuelva a enchufarlo e inténtelo de nuevo.',
    'problem.storageFull':
        'No queda espacio en este dispositivo, así que no se puede almacenar nada más. Lo que se almacenó antes sigue ahí. Guarde sus grabaciones y recorridos como archivos, y después elimínelos aquí.',
    'problem.storageFailed':
        'El navegador no pudo almacenar o leer esto. La causa pueden ser las ventanas privadas y los dispositivos llenos. Lo que se almacenó antes sigue ahí.',
    'problem.recordingDeleted':
        'Esto ya no está en este dispositivo. Quizás se eliminó en otra pestaña.',
    'problem.rideFile':
        'Este no es un archivo de recorrido de Revvia, o se cambió o se dañó. No se almacenó nada.',
    'problem.rideFileSize':
        'Este archivo es demasiado grande para un recorrido.',
    'problem.rideOpening':
        'Otra pestaña eliminó este recorrido mientras se abría el archivo. No se almacenó nada de él. Vuelva a abrir el archivo.',
    'problem.rideVersion':
        'Este archivo de recorrido es de otra versión de Revvia. Actualice la app e inténtelo de nuevo.',
    'problem.disconnected': 'La conexión con el controlador terminó.',
    'problem.writeOffline': 'No hay conexión con el controlador.',
    'problem.writeNoRead':
        'El controlador no envió sus ajustes. Compruebe la conexión e inténtelo de nuevo.',
    'problem.writeReadsDiffer':
        'Los ajustes se leyeron dos veces y no fueron los mismos. Puede que la conexión sea mala. Compruebe los conectores e inténtelo de nuevo.',
    'problem.writeChanged':
        'El controlador tiene otros ajustes que los que están en pantalla. Puede ser otro controlador. Vuelva a mirar la lista.',
    'problem.writeNoLive':
        'El controlador no dijo si el motor está parado. Inténtelo de nuevo.',
    'problem.writeMotor':
        'El motor está girando. Espere hasta que esté parado, y no toque el acelerador.',
    'problem.writeFault':
        'El controlador informa de un fallo en sí mismo, en su memoria o de un motor que giró sin control, que no estaba ahí cuando usted confirmó. Apague y encienda el vehículo. Si el fallo se mantiene, la página pregunta si quiere escribir de todos modos.',
    'problem.writeFactory':
        'No se envió nada. Estos ajustes pueden iniciar un modo de fábrica que no almacena ninguno de ellos, y eso no se confirmó para exactamente estos valores. Vuelva a iniciar la escritura y lea la advertencia.',
    'problem.writeNoBackup':
        'La copia de seguridad no se pudo almacenar en este dispositivo. La causa pueden ser las ventanas privadas y los dispositivos llenos.',
    'problem.writeSlept':
        'Este dispositivo estaba en reposo o era demasiado lento, así que se detuvo. Mantenga la pantalla encendida.',
    'problem.writeNotRead':
        'El controlador no envió sus ajustes, o no envió dos veces los mismos.',
    'problem.writeOtherTab':
        'Otra pestaña de Revvia está escribiendo. Vaya a esa.',
    'problem.writeTabBusy':
        'Otra pestaña de Revvia usa la conexión y no se detiene. Cierre todas las demás pestañas e inténtelo de nuevo.',
    'problem.writeAnswers':
        'Al final el controlador sí responde, así que no se escribió nada sin una copia de seguridad. Espere hasta que se muestren sus ajustes, y escriba de la manera normal. Si nunca aparecen, compruebe los conectores.',
    'problem.writeNoise':
        'Llegó algo, pero ninguna respuesta completa. O la conexión es mala, o el adaptador repite todo lo que se envía. Así que nadie sabe si el controlador no responde, y no se escribió nada. Compruebe los conectores, o use otro adaptador.',
    'problem.writeOther':
        'Usted dijo que este es otro controlador. Conecte aquel en el que se escribió para compararlo.',
    'problem.writeWhich':
        'Primero diga si este es el controlador en el que se escribió antes.',
    'problem.writeCompared':
        'Primero se comparó el controlador, y no tiene lo que se escribió antes. Mire eso en esta página, y después decida qué escribir.',
    'problem.writeUnreadable':
        'Este dispositivo tiene almacenado algo sobre escrituras que no se puede leer, y Revvia no lo sobrescribe. Primero apártelo. El botón para eso está en esta página.',
    'problem.fileSize':
        'Este archivo es demasiado grande para un archivo de ajustes. Elija un archivo .ini de este software o del original.',
    'problem.fileRead': 'No se pudo leer el archivo. Vuelva a elegirlo.',
    'problem.fileLine':
        'Este no es un archivo de ajustes. La línea {line} no es un número de -128 a 255.',
    'problem.fileCount':
        'Este no es un archivo de ajustes completo. Tiene {count} números en lugar de {expected}.',
    'problem.fileCount#count.one':
        'Este no es un archivo de ajustes completo. Tiene {count} número en lugar de {expected}.',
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
    'dashboard.legend':
        'La línea es la media de 5 segundos. La zona sombreada va del valor más bajo al más alto.',
    'dashboard.historyNote':
        'Esto se conserva hasta que se cierra la app. Para conservarlo más tiempo, grabe un recorrido en la página "Recorrido", o guárdelo en la pestaña "Archivo".',
    'chart.description':
        'Gráfico de {label}: ahora {last}, mínimo {lowest}, máximo {highest}. Use las teclas de flecha para leer los valores.',

    // Faults that happened
    'faults.title': 'Fallos vistos',
    'faults.active': 'Activo ahora, visto por primera vez: {first}',
    'faults.past': 'Visto por primera vez: {first}, por última vez: {last}',
    'faults.none': 'Sin fallos',
    'faults.noneThen': 'Sin fallos en ese momento',
    'faults.clear': 'Borrar los fallos vistos',
    'faults.clearQuestion':
        '¿Borrar esta lista? Los fallos que siguen activos vuelven a aparecer. Esto no cambia nada en el controlador.',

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
    'fault.12': 'Sobrecalentamiento del controlador',
    'fault.13': 'Sobrecorriente (software)',
    'fault.14': 'Avería del acelerador',
    'fault.15': 'Error del sensor de corriente 1',
    'fault.16': 'Error del sensor de corriente 2',
    'fault.17': 'Avería del freno',
    'fault.18': 'Error de selección del sensor Hall',
    'fault.19': 'Fallo de la etapa de potencia',
    'fault.20': 'Cortocircuito del MOSFET del lado alto',
    'fault.21': 'Cable de fase no conectado',
    'fault.22': 'Cortocircuito de un cable de fase',
    'fault.23': 'Avería del chip del controlador',
    'fault.24': 'Fallo de precarga',
    'fault.27': 'Sobrecalentamiento del motor',
    'fault.31': 'El estado de carga es 0',
    'fault.unknown': 'Fallo desconocido {bit}',

    // What to check
    'faultHelp.1':
        'La corriente fue excesivamente alta. Deténgase, apague el vehículo y busque cables del motor dañados o que se toquen.',
    'faultHelp.2':
        'El voltaje de la batería es demasiado bajo. Cargue la batería. Si está llena, apague el vehículo y mire los conectores de la batería.',
    'faultHelp.3':
        'Apague el vehículo y mire si hay agua o daños en el conector y los cables finos de los sensores Hall del motor.',
    'faultHelp.4':
        'El voltaje de la batería es demasiado alto. Puede ocurrir al frenar con la batería llena. Si no es eso, compruebe el cargador y el límite de sobrevoltaje.',
    'faultHelp.5':
        'El controlador encontró un problema en sí mismo. Apague y encienda el vehículo. Si vuelve a aparecer, puede que haya que reparar el controlador.',
    'faultHelp.6':
        'El motor no pudo girar. Compruebe que nada bloquea el motor ni lo que este mueve, y que los frenos no están atascados.',
    'faultHelp.7':
        'El voltaje del acelerador está fuera de sus límites. Suelte el acelerador, y apague y encienda el vehículo. Si vuelve a aparecer, apáguelo y mire el conector del acelerador.',
    'faultHelp.8':
        'El motor giró cuando no debía. No use el vehículo. Compruebe el acelerador y los ajustes del motor.',
    'faultHelp.9':
        'Después de escribir ajustes, o después del autoaprendizaje, esto es normal hasta que se reinicia. Cuando sigue ahí después de eso, no se conoce la razón, y quizás haya algo mal en los ajustes almacenados. No use el vehículo antes de haberlo apagado y encendido y de haber comparado los ajustes.',
    'faultHelp.11':
        'La lista de fallos no explica este. Esto puede ayudar: apague el vehículo y vuelva a encenderlo sin tocar el acelerador ni los frenos. Si vuelve a aparecer, apáguelo y mire sus conectores.',
    'faultHelp.12':
        'Deténgase y deje que el controlador se enfríe. Compruebe que le llega aire.',
    'faultHelp.13':
        'La corriente superó el límite. Acelere con más suavidad. Si vuelve a aparecer, apague el vehículo y mire los cables del motor.',
    'faultHelp.14':
        'El controlador no recibe una buena señal del acelerador. No use el vehículo. Apáguelo, y mire el conector y los cables del acelerador.',
    'faultHelp.15':
        'El controlador no puede medir la corriente. Apague y encienda el vehículo. Si vuelve a aparecer, puede que haya que reparar el controlador.',
    'faultHelp.16':
        'El controlador no puede medir la corriente. Apague y encienda el vehículo. Si vuelve a aparecer, puede que haya que reparar el controlador.',
    'faultHelp.17':
        'Compruebe que los interruptores de freno funcionan y que el freno no está activado todo el tiempo. Pruebe los frenos antes de usar el vehículo.',
    'faultHelp.18':
        'Los sensores Hall no coinciden con los ajustes. Compruebe los ajustes del motor. Apague el vehículo y mire el conector de los sensores.',
    'faultHelp.19':
        'La parte del controlador que alimenta el motor informa de un fallo. La causa también puede ser el motor o sus cables. Apague el vehículo y mire primero los cables gruesos del motor. Si tienen buen aspecto, haga revisar el motor y el controlador.',
    'faultHelp.20':
        'Un transistor de potencia del controlador falló, o los cables del motor se tocan. Apague el vehículo y no lo mueva lejos. Puede que haya que reparar el controlador.',
    'faultHelp.21':
        'Uno de los tres cables gruesos del motor no hace contacto. Apague el vehículo y mírelos.',
    'faultHelp.22':
        'Los cables gruesos del motor se tocan entre sí o tocan otro metal, o el controlador falló. Apague el vehículo y mire los cables.',
    'faultHelp.23':
        'El controlador tiene un defecto interno. Apague y encienda el vehículo. Si vuelve a aparecer, hay que reparar el controlador.',
    'faultHelp.24':
        'El controlador no pudo cargar sus condensadores al encenderse. Apague el vehículo, y mire los conectores de la batería y el relé principal.',
    'faultHelp.27': 'Deténgase y deje que el motor se enfríe.',
    'faultHelp.31':
        'La batería informa de que está vacía. Cárguela. Si está llena, apague el vehículo y mire sus conectores.',
    'faultHelp.unknown':
        'Este programa no conoce este fallo. Guarde el informe de problemas en la pestaña "Archivo" y envíelo al autor.',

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
    'fieldHelp.voltage':
        'La categoría de voltaje de la batería. Un manual dice que no debe ser mayor que aquello para lo que está hecho el controlador.',
    'field.overvoltage': 'Límite de sobrevoltaje',
    'fieldHelp.overvoltage':
        'Por encima de este voltaje, el controlador no alimenta el motor. Demasiado alto puede dañar el controlador. Demasiado bajo causa problemas con la batería llena.',
    'field.softUndervoltage': 'Límite suave de subvoltaje',
    'fieldHelp.softUndervoltage':
        'Por debajo de este voltaje, el controlador reduce la potencia para proteger la batería.',
    'field.underVoltage': 'Límite de subvoltaje',
    'fieldHelp.underVoltage':
        'Por debajo de este voltaje, el controlador deja de alimentar el motor.',
    'field.undervoltageVariation': 'Recuperación de subvoltaje',
    'fieldHelp.undervoltageVariation':
        'Después de parar por subvoltaje, el voltaje tiene que subir esta cantidad antes de que el vehículo vuelva a funcionar.',
    'field.voltageCalibration': 'Calibración del voltaje',
    'fieldHelp.voltageCalibration':
        'Corrige el voltaje medido de la batería. Es un número sin unidad. Los manuales dicen que no hace falta cambiarlo. Un valor equivocado puede causar fallos falsos de subvoltaje o sobrevoltaje.',
    'field.doubleVoltageDetection': 'Detección de doble voltaje',
    'fieldHelp.doubleVoltageDetection':
        'Permite una batería que está una categoría de voltaje por encima o por debajo del voltaje nominal.',
    'field.doubleVoltageDetectHigh': 'Doble voltaje predeterminado',
    'fieldHelp.doubleVoltageDetectHigh':
        'Si el voltaje nominal es el más bajo o el más alto de los dos.',
    'field.busCurrentLimit': 'Límite de corriente de batería',
    'fieldHelp.busCurrentLimit':
        'El límite de la corriente entre la batería y el controlador. La etiqueta en chino es "límite de corriente de bus", pero otras versiones del software y un manual lo llaman corriente regenerativa: la corriente más alta para cargar la batería.',
    'field.phaseCurrentMax': 'Límite de corriente de fase',
    'fieldHelp.phaseCurrentMax':
        'El límite de la corriente hacia el motor. Es un número sin unidad, porque ningún manual dice qué relación tiene con los amperios. Los manuales dicen que solo se debe bajar desde el valor que corresponde al controlador. Demasiado alto sobrecalienta y destruye el controlador.',
    'field.currentCalibration': 'Calibración de la corriente',
    'fieldHelp.currentCalibration':
        'Corrige la corriente medida de la batería. Es un número sin unidad. Los manuales dicen que no hace falta cambiarlo.',
    'field.throttleLowProtect': 'Voltaje bajo de fallo',
    'fieldHelp.throttleLowProtect':
        'Un voltaje del acelerador más bajo es un fallo del acelerador, por ejemplo un cable roto.',
    'field.throttleStart': 'Voltaje de inicio',
    'fieldHelp.throttleStart':
        'El motor arranca por encima de este voltaje. Tiene que ser mayor que el voltaje del acelerador cerrado.',
    'field.throttleEnd': 'Voltaje del acelerador a fondo',
    'fieldHelp.throttleEnd':
        'Este voltaje y los superiores son el 100% del acelerador.',
    'field.throttleHighProtect': 'Voltaje alto de fallo',
    'fieldHelp.throttleHighProtect':
        'Un voltaje del acelerador más alto es un fallo del acelerador, por ejemplo un cortocircuito.',
    'field.startingTorque': 'Par de arranque',
    'fieldHelp.startingTorque':
        'Par al empezar a moverse. Es para motores con reductora y normalmente debería ser 0.',
    'field.torqueSmoothingFactor': 'Par de acoplamiento',
    'fieldHelp.torqueSmoothingFactor':
        'Suaviza el momento en que engranan los engranajes de un motor con reductora. 0 es sin suavizado.',
    'field.rateOfRise': 'Rapidez de aceleración',
    'fieldHelp.rateOfRise':
        'Con qué rapidez responde la potencia al abrir el acelerador. Más alto es más rápido.',
    'field.rateOfDecline': 'Rapidez de deceleración',
    'fieldHelp.rateOfDecline':
        'Con qué rapidez baja la potencia al cerrar el acelerador. Más alto es más rápido.',
    'field.softStart': 'Arranque suave',
    'fieldHelp.softStart': 'Acelera con suavidad desde parado.',
    'field.softStartGrade': 'Nivel de arranque suave',
    'fieldHelp.softStartGrade':
        'El manual dice que un nivel más alto da más potencia al arrancar.',
    'field.secureBoot': 'Arranque seguro',
    'fieldHelp.secureBoot':
        'Hay que usar el interruptor de seguridad antes de que el vehículo funcione. El original lo llama "Secure boot", pero no tiene nada que ver con la seguridad informática.',
    'field.model': 'Modelo',
    'fieldHelp.model':
        'El modelo que indica el controlador. Un EM-200/2SP indica EM-100S.',
    'field.brand': 'Marca del vehículo',
    'fieldHelp.brand':
        'El fabricante del vehículo. No se conoce el efecto de la mayoría de los números. El número 15 no es una marca: en el firmware de dos versiones, significa que una escritura no almacena ninguno de los ajustes, solo el modelo y unos límites superiores ocultos. El controlador entonces parece ser de solo lectura. Esto se encontró en el código y no se ha probado. Revvia advierte antes de escribir 15.',
    'field.softwareVersion': 'Versión de firmware',
    'fieldHelp.softwareVersion': 'La versión del software del controlador.',
    'field.hardwareVersion': 'Versión de hardware',
    'fieldHelp.hardwareVersion': 'La versión del propio controlador.',

    'field.maxRpmGear1': 'Velocidad de la marcha baja',
    'fieldHelp.maxRpmGear1': 'Porcentaje de la velocidad máxima del motor.',
    'field.maxRpmGear2': 'Velocidad de la marcha media',
    'fieldHelp.maxRpmGear2': 'Porcentaje de la velocidad máxima del motor.',
    'field.maxRpmGear3': 'Velocidad de la marcha alta',
    'fieldHelp.maxRpmGear3': 'Porcentaje de la velocidad máxima del motor.',
    'field.gear1AmpMax': 'Corriente de la marcha baja',
    'fieldHelp.gear1AmpMax': 'Porcentaje de la corriente máxima de batería.',
    'field.gear2AmpMax': 'Corriente de la marcha media',
    'fieldHelp.gear2AmpMax': 'Porcentaje de la corriente máxima de batería.',
    'field.gearChangingSwitch': 'Control de marchas',
    'fieldHelp.gearChangingSwitch':
        'Cómo se cambian las marchas. La función de un puerto tiene que coincidir con esto.',
    'field.defaultGear': 'Marcha al encender',
    'fieldHelp.defaultGear':
        'Solo se usa cuando las marchas se cambian con un pulsador.',
    'field.sportCurrentLimit': 'Límite de corriente del modo sport',
    'fieldHelp.sportCurrentLimit':
        'La corriente de batería más alta en modo sport. En el original, esto está en el grupo "Sport mode".',
    'field.fluxWeakening': 'Debilitamiento de campo del modo sport',
    'fieldHelp.fluxWeakening':
        'Hace girar el motor más rápido a costa del par. Más alto es más rápido, hasta 5000.',
    'field.sportModeTimeLimit': 'El modo sport tiene límite de tiempo',
    'fieldHelp.sportModeTimeLimit':
        'Sale del modo sport después del tiempo de abajo. El original lo llama "Automatic logout".',
    'field.sportModeDuration': 'Duración del modo sport',
    'fieldHelp.sportModeDuration':
        'El tiempo máximo en modo sport, si hay un límite de tiempo.',
    'field.sportModeRecoveryTime': 'Tiempo de recuperación del modo sport',
    'fieldHelp.sportModeRecoveryTime':
        'Después del límite de tiempo, cuánto tarda el modo sport en volver a funcionar.',
    'field.speedLimiter': 'Limitador de velocidad',
    'fieldHelp.speedLimiter':
        'Limita la velocidad del vehículo. El limitador también puede ser una función de un puerto.',
    'field.speedLimit': 'Velocidad limitada',
    'fieldHelp.speedLimit':
        'Porcentaje de la velocidad máxima cuando está limitada.',
    'field.reverseSpeedMax': 'Velocidad en marcha atrás',
    'fieldHelp.reverseSpeedMax':
        'Porcentaje de la velocidad máxima en marcha atrás. Un manual dice que no se use más del 30 %, por los accidentes.',
    'field.cruiseControl': 'Control de crucero',
    'fieldHelp.cruiseControl': 'Necesita un puerto con una función de crucero.',
    'field.hillDescentControlHDC': 'Control de descenso (HDC)',
    'fieldHelp.hillDescentControlHDC':
        'Frena con el motor por encima de la velocidad de abajo. Sondors usó esto para limitar la velocidad máxima. Un manual dice que no es adecuado para motores de buje, porque el eje del motor puede aflojarse.',
    'field.hillDescentControlSpeed': 'Velocidad de descenso',
    'fieldHelp.hillDescentControlSpeed':
        'La velocidad más baja del motor a la que el control de descenso empieza a frenar.',
    'field.hillHoldControlHHC': 'Retención en pendiente (HHC)',
    'fieldHelp.hillHoldControlHHC':
        'Mantiene el vehículo quieto al arrancar en una cuesta. Esto calienta el controlador. Un manual dice que es para vehículos de tres ruedas.',
    'field.movingVehicleBooster': 'Asistencia al empujar',
    'fieldHelp.movingVehicleBooster':
        'El motor ayuda al empujar el vehículo. El original lo llama "Moving vehicle booster".',
    'field.movingVehicleBoosterSpeed': 'Velocidad de la asistencia al empujar',
    'fieldHelp.movingVehicleBoosterSpeed':
        'Porcentaje de la velocidad máxima del motor.',
    'field.movingVehicleBoosterTorque': 'Par de la asistencia al empujar',
    'fieldHelp.movingVehicleBoosterTorque':
        'El par más alto al ayudar. Es un número sin unidad.',

    'field.motorVType': 'Tipo de motor',
    'fieldHelp.motorVType':
        'Cómo están fijados los imanes. Los motores de buje suelen ser de montaje superficial y los motores centrales, de tipo V.',
    'field.polePairs': 'Pares de polos',
    'fieldHelp.polePairs':
        'Número de pares de polos del motor. Un valor equivocado da una velocidad equivocada.',
    'field.hallShiftAngle': 'Ángulo del sensor Hall',
    'fieldHelp.hallShiftAngle':
        'Tiene que coincidir con el motor. Un valor equivocado puede hacer que el motor gire sin control.',
    'field.exchangeHallYellowBlue':
        'Intercambiar los cables Hall amarillo y azul',
    'fieldHelp.exchangeHallYellowBlue':
        'Adapta el controlador al motor sin cambiar los cables.',
    'field.exchangePhaseBlueGreen':
        'Intercambiar los cables de fase azul y verde',
    'fieldHelp.exchangePhaseBlueGreen':
        'Adapta el controlador al motor sin cambiar los cables.',
    'field.motorRotationReversed': 'Sentido de giro del motor',
    'fieldHelp.motorRotationReversed': 'En qué sentido gira el motor.',
    'field.motorKP': 'KP del motor',
    'fieldHelp.motorKP':
        'Ajusta el sonido y la resonancia del motor al arrancar. Bájelo si el motor es ruidoso. El original lo llama por error "High Flux-Weakening Value".',
    'field.fluxWeakeningKI': 'KI del debilitamiento de campo',
    'fieldHelp.fluxWeakeningKI':
        'Ajusta las vibraciones a alta velocidad. De 100 a 1200 en pasos de 50.',
    'field.weakFluxCalibration': 'Coeficiente de flujo débil',
    'fieldHelp.weakFluxCalibration':
        'Ajusta el voltaje y la corriente de los ejes D y Q cuando el debilitamiento de campo hace que el motor vaya más rápido. El manual lo ajusta mirando los valores de los ejes del motor.',
    'field.fluxCompensation': 'Compensación del debilitamiento de campo',
    'fieldHelp.fluxCompensation':
        'Otras versiones lo llaman MTPA, par máximo por amperio: el mayor par con la menor corriente de fase.',
    'field.overModulation': 'Sobremodulación (KD)',
    'fieldHelp.overModulation':
        'Sube la velocidad nominal del motor y baja su corriente sin carga. El manual dice de 0 a 14 para motores de buje y de 10 a 20 para motores centrales.',
    'field.damping': 'Amortiguación',
    'fieldHelp.damping':
        'Evita que el motor gire por sí solo. El manual dice de 10 a 30, pero otras versiones usan esto para el control de tracción, con números mucho más altos.',
    'field.startPhaseCurrent': 'Corriente de fase de arranque',
    'fieldHelp.startPhaseCurrent':
        'Límite de corriente de fase para la primera parte de la aceleración. No debe ser mayor que el límite de corriente de fase. El original lo llama por error "Mid Flux-Weakening Value".',
    'field.phaseLimitCurrent': 'Corriente de fase reducida',
    'fieldHelp.phaseLimitCurrent':
        'Probablemente el límite de corriente de fase después del tiempo de protección. El original lo llama por error "High Flux-Weakening Value".',
    'field.phaseLimitTime': 'Tiempo de protección',
    'fieldHelp.phaseLimitTime':
        'Cuánto tiempo se permite la corriente de fase más alta, para proteger los condensadores. El original lo llama por error "Mid Flux-Weakening Value".',
    'field.motorHighTemp': 'Motor: empezar a reducir la potencia',
    'fieldHelp.motorHighTemp':
        'La primera etapa de protección. Necesita un puerto con el sensor de temperatura del motor correcto.',
    'field.motorOverTemp': 'Motor: reducir más la potencia',
    'fieldHelp.motorOverTemp': 'La segunda etapa de protección.',
    'field.motorMaxTemp': 'Motor: parar',
    'fieldHelp.motorMaxTemp': 'El motor no recibe potencia a esta temperatura.',
    'field.controllerTempLimit': 'Controlador: empezar a reducir la potencia',
    'fieldHelp.controllerTempLimit':
        'El controlador se para por completo a 20 °C (36 °F) por encima de esto.',
    'field.regenerativeBrakingEBS': 'Frenado regenerativo (EBS)',
    'fieldHelp.regenerativeBrakingEBS':
        'Con qué fuerza frena el motor y carga la batería. 0 es desactivado, para baterías que no se pueden cargar de esta manera.',
    'field.lowBrake': 'Freno bajo',
    'fieldHelp.lowBrake':
        'La etiqueta en chino es "activar freno bajo", que es un interruptor de freno que conecta a masa. Otras versiones lo llaman "Motor noise reduction", y dicen que el motor gira demasiado rápido a alta velocidad a menos que se suba en 25 la compensación del debilitamiento de campo.',
    'field.speedometerOutputOneLin': 'Señal del velocímetro',
    'fieldHelp.speedometerOutputOneLin':
        'Lo que necesita la pantalla. La función de un puerto tiene que coincidir con esto. La Sondors Metacycle usa la señal de un hilo.',
    'field.speedometerAdjustment': 'Corrección del velocímetro',
    'fieldHelp.speedometerAdjustment':
        'Corrige la velocidad de la pantalla. Es la velocidad real dividida por la velocidad mostrada, multiplicada por 16384.',

    // Ports
    'ports.intro':
        'Lo que hace cada pin del controlador. Los usados aparecen primero. Toque el nombre de un pin o de un ajuste para ver qué hace. Sus cambios se quedan en la app hasta que los escriba en el controlador o los guarde como archivo.',
    'portPart.Fud': 'Variante',
    'portPartHelp.Fud':
        'Algunas funciones tienen variantes. El software original solo las llama F, U y D. Con la salida Hall del velocímetro, F es para un número y U para la velocidad.',
    'portPart.Io': 'Dirección',
    'portPartHelp.Io':
        'Si el controlador lee este pin o lo alimenta. Tiene que coincidir con la función.',
    'portPart.La': 'Otro nivel activo',
    'portPartHelp.La':
        'Invierte el voltaje que activa la función. El software original lo llama LA.',
    'portPart.Program': 'Función',
    'portPartHelp.Program':
        'Para qué sirve este pin. Tiene que coincidir con lo que está conectado a él, y con otros ajustes que pertenecen a la función.',
    'portPart.Sw': 'Momentáneo',
    'portPartHelp.Sw':
        'Para un pulsador que vuelve por sí solo a su posición, en lugar de un interruptor. El software original lo llama SW.',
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
    'dangerous.intro':
        'Esto puede hacer que un vehículo se mueva, o que un controlador deje de funcionar. Necesita una confirmación, y otra antes de escribirse en el controlador.',
    'dangerous.canId': 'ID CAN',
    'dangerous.canIdHelp':
        'Para cambiar esto, elija la función de un puerto en la pestaña "Puertos". El controlador probablemente escucha uno de ocho ID CAN. Un puerto con una función de "ID CAN A" a "ID CAN H" probablemente lo selecciona. Cuando esto cambia, puede que un programa que use el ID antiguo ya no pueda comunicarse con el controlador, y parece que está averiado.',
    'dangerous.canIdNone':
        'Ningún puerto selecciona uno, así que probablemente es el predeterminado (A).',
    'dangerous.canIdPort': 'seleccionado por el puerto {name}',
    'dangerous.remote': 'Control remoto',
    'dangerous.remoteHelp':
        'El software controla el acelerador y las marchas en lugar del conductor. El motor puede girar.',
    'dangerous.firmware': 'Carga de firmware',
    'dangerous.firmwareHelp':
        'Reemplaza el software del controlador. Esto no estará disponible hasta que se sepa cómo recuperarse de una carga fallida.',
    'dangerous.unavailable': 'Todavía no disponible',
};
