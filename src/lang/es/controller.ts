import type { LanguageData } from '../../i18n/languages';

// The Spanish texts of en-us-controller.ts, in the same order
export const esController: LanguageData = {
    'controller.title': 'Controlador',
    'controller.original': 'Software original:',
    'controller.raw': 'Almacenado como',
    'controller.unknownValue': 'Desconocido',

    // What the connection is doing. These are in the header, so keep them short.
    'state.notConnected': 'Sin conexión',
    'state.connecting': 'Conectando…',
    'state.reconnecting': 'Reconectando…',
    'state.reading': 'Leyendo…',
    'state.searching': 'Buscando…',
    'state.noAnswer': '¿Sin respuesta?',
    'state.live': 'En vivo',
    'state.paused': 'En pausa',
    'state.writing': 'Escribiendo…',
    'state.comparing': 'Comparando…',
    'state.remote': 'Control remoto…',
    'state.updating': 'Actualizando…',
    'state.restarting': 'Reiniciando…',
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
    'action.moveChannel': 'Mover al canal A',
    'action.restartAdapter': 'Reiniciar el adaptador',
    'action.showFaults': 'Mostrar',
    'action.showUnlock': 'Desbloquear',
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
    'edit.unlimited': 'Los límites no se conocen.',
    'edit.was': 'Cambiado, era {value}',
    'ports.outputRisk':
        '"Salida" en un pin con un interruptor o un sensor puede dañar el controlador.',
    'info.start': '¿Cómo empiezo?',
    'info.more': '¿Qué significa esto?',
    'info.plain': 'Qué hace',
    'info.careful': 'Qué hace, y sus riesgos',
    'careful.any': 'Riesgo',
    'careful.higher': 'Riesgo con valores más altos',
    'careful.lower': 'Riesgo con valores más bajos',
    'careful.on': 'Riesgo al activarlo',
    'careful.off': 'Riesgo al desactivarlo',

    // The list of all changes
    'changes.back': 'Volver a los ajustes',
    'changes.dangerous': 'Peligroso.',
    'changes.discard': 'Descartar todo',
    'changes.discardQuestion':
        '¿Descartar todos los cambios y volver a los ajustes que se leyeron o abrieron?',
    'changes.inController':
        'También tiene cambios en los ajustes del controlador. No están en el controlador.',
    'changes.inControllerMaybe':
        'También tiene cambios en los ajustes del controlador. Puede que estén en el controlador.',
    'changes.inFile': 'También tiene cambios en el archivo abierto.',
    'changes.many': '{count} cambios',
    'changes.maybeInController': '{changes}, quizás en el controlador',
    'changes.none': 'No hay cambios.',
    'changes.notWritten':
        'Por ahora, solo en la app. La página siguiente le pide que confirme antes de escribir.',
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
    'write.paused':
        'Los datos en vivo están detenidos, así que no se leen los ajustes. Inícielos para continuar.',
    'write.source': 'De un controlador con: {source}',
    'write.summary': '{count}. Casillas por marcar en esta lista: {needed}.',
    'write.allKnown':
        'Se envían todos los ajustes. En comparación con lo que se leyó de este controlador, {time}: {changes}',
    'write.allUnknown':
        'Se envían todos los ajustes. No se sabe qué es lo que cambia',
    'write.allUnknownEdited':
        'Se envían todos los ajustes. No se sabe qué es lo que cambia. Sus propios cambios: {changes}',
    'write.offline': 'Primero conéctese al controlador.',
    'write.repairLink': 'Por qué un controlador no conserva ningún ajuste',
    'write.cannot.fromCan':
        'Estos ajustes, o lo que se sabe de este controlador, se leyeron por el bus CAN. Por él no se pueden leer todos los números, así que estos ajustes solo se pueden escribir en un controlador que responda.',
    'write.cannot.mixed':
        'La última escritura no se confirmó. Primero reinicie el controlador y compare, como se describe arriba.',
    'write.cannot.noChanges': 'No hay cambios que escribir.',
    'write.onlyLeftOut':
        'No hay ninguna otra diferencia. Marque la casilla de arriba para escribir eso.',
    'write.cannot.noController':
        'Todavía no se conocen los ajustes del controlador. Se leen en cuanto responde.',
    'write.cannot.noSettings': 'No hay ajustes que escribir.',
    'write.cannot.otherModel':
        'Estos ajustes son de otro modelo de controlador y no se pueden escribir en este.',
    'write.cannot.unused':
        'Algo introducido no se puede usar. Primero termínelo o deshágalo.',
    'write.cannot.which': 'Primero diga arriba qué controlador es este.',
    'write.calibration':
        'Escribir también la calibración: {fields}. Pertenece a un solo controlador, y estos ajustes podrían ser de otro.',
    'write.calibrationBack':
        'Volver a escribir también la calibración: {fields}. Se leyó anteriormente de este controlador.',
    'write.can':
        'Escribir también los ajustes del bus CAN: probablemente {can}. Si son equivocados, puede que ningún adaptador CAN pueda volver a comunicarse con el controlador.',
    'write.origin.backup':
        'Se leyeron anteriormente de este controlador. Se vuelven a escribir todas las diferencias, también la calibración.',
    'write.origin.wanted':
        'Lo que este controlador debería tener. Se envió, pero quizás nunca estuvo en el controlador.',
    'write.origin.otherBackup':
        'Quizás de otro controlador. La calibración y los ajustes del bus CAN se quedan como están, a menos que usted elija otra cosa.',
    'write.origin.file':
        'No se sabe de qué controlador son. La calibración y los ajustes del bus CAN se quedan como están, a menos que usted elija otra cosa.',
    'write.blindOrigin.backup':
        'Quizás de otro controlador. Se envía todo, también la calibración y los ajustes del bus CAN, que pertenecen a un solo controlador.',
    'write.blindOrigin.file':
        'No se sabe de qué controlador son. Se envía todo, también la calibración y los ajustes del bus CAN, que pertenecen a un solo controlador.',
    'write.edited': 'Su cambio. Antes: {value}',
    'write.unknownStays':
        'También hay diferencias en datos sin significado conocido. Eso no se escribe.',
    'write.unknownBlind':
        'Una excepción: los datos sin significado conocido se envían como los tenía antes este controlador, no como en estos ajustes.',
    'can.unknown': 'no se conoce, porque este adaptador no puede leerlo',
    'can.setting': 'canal {id}, {speed} (número {raw})',
    'can.automatic': 'canal {id}, velocidad automática (número {raw})',
    'write.unusual':
        'Revvia no permitiría este valor, o no sabe qué hace. El archivo puede estar dañado.',
    'write.riskAbove': 'Riesgo: se explica más arriba.',
    'write.tick': 'Quiero este cambio',
    'write.tickField': 'Quiero este cambio: {field}',
    'write.checks': 'Antes de escribir',
    'write.tickedAgain':
        'Los ajustes se volvieron a leer y son los mismos. Confirme de nuevo solo estos.',
    'write.tabs':
        'Cierre todas las demás pestañas y ventanas de Revvia. Pueden perturbar la escritura.',
    'write.noLocks':
        'Este navegador no puede impedir que otras pestañas de Revvia envíen datos durante la escritura.',
    'write.prepare':
        'Estacione el vehículo. No toque el acelerador. Escribir corta la tracción de inmediato. Deje encendidos el vehículo y el adaptador hasta que esto termine, hasta un minuto.',
    'write.missingOne': '1 casilla no está marcada.',
    'write.missingMany': '{count} casillas no están marcadas.',
    'write.showMissing': 'Ir a la primera',
    'write.check.canSetting':
        'Este es probablemente el ajuste del bus CAN. Cambia de {from} a {to}. Después de eso, puede que un adaptador CAN no pueda comunicarse con el controlador.',
    'write.check.fault':
        'El controlador informa de: {faults}. Puede que almacene mal los ajustes o que no los almacene en absoluto, o que el motor gire de forma inesperada. ("Escritura en memoria" es normal después de una escritura. Reinicie primero). Quiero escribir de todos modos.',
    'write.check.backup':
        'No hay ninguna copia de seguridad nueva. Lo que el controlador tiene ahora se puede perder para siempre.',
    'write.check.canId':
        'Un puerto selecciona otro ID CAN. Después de eso, puede que otros programas y la pantalla no puedan comunicarse con el controlador.',
    'write.check.learning':
        'El autoaprendizaje está activado, así que el motor puede girar por sí solo en el próximo arranque. El motor está montado firmemente y puede girar libremente.',
    'write.check.sameInFile':
        '{values} El archivo tiene lo mismo que el controlador. Quiero conservarlo.',
    'write.check.oldFunction': '{ports} Quiero las funciones nuevas.',
    'write.check.otherModel':
        'Número de modelo {now} en el controlador, {other} en estos ajustes. Algunos programas cambian los números desconocidos. Tengo la seguridad de que los ajustes son para este controlador.',
    'write.check.otherModelStays':
        'Número de modelo {now} en el controlador, {other} en estos ajustes. No se escribe. Tengo la seguridad de que los ajustes son para este controlador.',
    'write.oldFunction':
        '{port} era "{old}" antes del autoaprendizaje, y pasa a ser "{new}".',
    'write.check.otherVersion':
        'Los ajustes son de otra versión de hardware o de software, y pueden significar otra cosa aquí. He comprobado cada uno de ellos.',
    'write.check.otherVersionStays':
        'Los ajustes son de otra versión de hardware o de software ({other}), y pueden significar otra cosa aquí ({now}). He comprobado cada uno de ellos. Los números de versión no se escriben.',
    'write.check.sameController':
        'Estos ajustes son exactamente de este controlador, no solo de uno del mismo tipo. También se reemplaza la calibración. Una equivocada hace que el controlador mida mal el voltaje y la corriente.',
    'write.check.unknown':
        'Revvia no puede mostrar qué cambia, porque no sabe lo que tiene el controlador. He comprobado todos los ajustes de arriba. Los datos sin significado conocido también se envían, y no están en la lista.',
    'write.check.unknownBackup':
        'Revvia no puede mostrar qué cambia, porque no sabe lo que tiene el controlador. Quiero todos estos ajustes, con los cambios de arriba. También se envían los datos sin significado conocido.',
    'write.check.unknownModel':
        'El modelo y las versiones no se pueden leer por el bus CAN. Por eso Revvia no puede comprobar si este archivo es para este controlador. Tengo la seguridad de que lo es.',
    'write.check.unknownData':
        'También hay diferencias en datos sin significado conocido. Este controlador los tenía así antes, y quiero recuperarlos.',
    'write.saveNow': 'Guardar los ajustes actuales',
    'write.start': 'Escribir en el controlador',
    'write.blind': 'Escribir sin leer antes',
    'write.blindTitle': 'Escribir sin leer antes',
    'write.showForm': 'Mostrar otros cambios por escribir',
    'write.blindHelp':
        'Solo para un controlador que nunca responde. Se envían todos los ajustes, no solo los cambios, y no hay copia de seguridad. Si al final responde, no se escribe nada.',
    'write.blindOpen':
        'Abra un archivo de ajustes, o una copia de seguridad del final de esta página.',
    'write.blindList': 'Si no abre nada, se envían los ajustes de abajo.',
    'write.notBlind': 'No hacerlo',
    'write.silentTitle': 'El controlador no responde',
    'write.silent':
        'Si "Intentar de nuevo" no ayuda, puede escribir sin leer antes.',
    'write.silentRestart':
        'Es normal mientras el vehículo está apagado. Vuelva a encenderlo, y Revvia continúa por sí sola. Si no lo hace, pulse "Intentar de nuevo". Solo si eso tampoco ayuda, escriba sin leer antes.',
    'write.unreadable.title': 'Algo almacenado aquí no se puede leer',
    'write.unreadable.some':
        'Algunos datos almacenados sobre una escritura o una copia de seguridad no se pueden leer. Pueden estar dañados, y pueden tratar de un problema sin resolver. Se quedan como están.',
    'write.unreadable.all':
        'Los datos almacenados sobre escrituras y copias de seguridad no se pueden leer, así que ahora no se puede escribir nada. Pueden estar dañados o ser de una versión más nueva, y pueden tratar de un problema sin resolver. Se quedan como están. Vuelva a cargar esta página para buscar una versión más nueva.',
    'write.unreadable.action': 'Apartarlo',
    'write.unreadable.question':
        'Revvia empieza sin ello y no advierte de lo que contiene. No se elimina, solo se almacena con otro nombre.',
    'write.everything': 'Se reemplazan todos los ajustes',
    'write.factory.title': '¿Escribir, aunque puede que no se almacene?',
    'write.factory.question':
        'El número 15 como marca del vehículo es un modo de fábrica. En el firmware 94 y en algunos otros, también lo es un subvoltaje de exactamente 2.1 V. En la mayoría de las versiones, ese es el límite real, que apenas protege la batería.\n\nEn el modo de fábrica, una escritura no almacena ninguno de los ajustes, solo el modelo y unos límites superiores ocultos que nadie puede leer. Después de un reinicio, vuelven los ajustes antiguos. Si el controlador conserva el 15, parece ser de solo lectura.\n\nPara evitarlo, cancele y cambie ese valor.',
    'write.factory.action': 'Escribir de todos modos',
    'write.factory.sent':
        'El número 15 como marca del vehículo es un modo de fábrica que no almacena ninguno de los ajustes. En algunas versiones, un subvoltaje de exactamente 2.1 V es lo mismo. En otras, es el límite real, que apenas protege la batería. Solo un reinicio muestra cuál de los dos casos es.',
    'write.learningNote':
        '⚠ El autoaprendizaje está activado. El motor puede girar por sí solo en el próximo arranque.',
    'write.phase.reading': 'Leyendo y comprobando el controlador',
    'write.phase.comparing': 'Leyendo y comparando',
    'write.phase.restarting': 'Reiniciando el controlador',
    'write.phase.sending': 'Escribiendo',
    'write.phase.verifying': 'Volviendo a leer y comparando',
    'write.attempt':
        'Intento {count} de {total}. Esto puede tardar hasta medio minuto.',
    'write.keepOpen':
        'No apague el vehículo, no desconecte nada ni cierre esta página.',
    'write.phaseCompare': 'No se cambia nada en el controlador.',
    'write.pages': 'Partes que se enviaron: {count} de {total}.',
    'write.interrupted':
        'Se interrumpió después de {count} de {total} partes. Los cambios están ahí, pero solo un reinicio muestra si se mantienen.',
    'write.interrupted#total.one':
        'Se interrumpió después de {count} de {total} parte. Los cambios están ahí, pero solo un reinicio muestra si se mantienen.',
    'write.failed.interrupted': 'La escritura se interrumpió',
    'write.failed.refused': 'Esta vez no se envió nada',
    'write.failed.compare': 'La comparación no funcionó',
    'write.failed.restart': 'El reinicio no se confirmó',
    'write.failed.notRestarted': 'El controlador no se reinició',
    'write.after.title': 'Los ajustes se enviaron. ¿Y ahora?',
    'write.after.note':
        '"Reiniciar" corta la tracción, y después compara. Solo eso muestra si los ajustes se mantienen. "Comprobar" compara sin un reinicio.',
    'write.restart.title': '¿Reiniciar el controlador?',
    'write.restart.note':
        'Esto corta la tracción durante unos segundos, y después compara los ajustes. No toque el acelerador.',
    'write.after.restart': 'Reiniciar',
    'write.after.check': 'Comprobar',
    'write.after.done': 'Listo',
    'write.notCompared':
        'Sobre lo que tiene el controlador, todavía no se sabe más que antes. Compruebe la conexión, y vuelva a comparar.',
    'write.earlier': 'Última comparación: {time}',
    'write.earlier.details':
        'Esta comparación no dice lo que el controlador tiene ahora.',
    'write.earlier.different':
        'Desde esta comparación, Revvia ha leído otros ajustes de un controlador, así que puede que ya no sea cierta.',
    'write.otherOpenTitle': 'Hay otro problema sin resolver',
    'write.otherOpen':
        'Un controlador todavía tiene un problema de otra escritura.',
    'write.showOther': 'Mostrar ese',
    'write.which':
        'Revvia escribió en un controlador ({time}): {what}. ¿Es este el mismo? ¿Y se apagó y encendió desde entonces ({since})?',
    'write.whichSilent':
        'Revvia escribió en un controlador ({time}): {what}. ¿Es este el mismo?',
    'write.whichDifferent':
        'Los ajustes no son los que Revvia conocía en ese momento ({since}).',
    'write.whichTitle': '¿Qué controlador es este?',
    'write.whichHelp':
        'Revvia no puede distinguir dos del mismo tipo. Si elige "Es el mismo" por error, ofrece ajustes del otro. Si no lo sabe con seguridad, averígüelo primero.',
    'write.whichOff':
        '¿No sabe con seguridad si estuvo apagado? Diga que no lo estuvo. Puede apagarlo y encenderlo más tarde.',
    'write.isSame': 'Es el mismo',
    'write.isSameOff': 'Es el mismo, estuvo apagado',
    'write.isSameOn': 'Es el mismo, no estuvo apagado',
    'write.isAnother': 'Es otro',
    'write.notConnected':
        'Esto no trata del controlador que está conectado ahora.',
    'write.notStored':
        'Esto no se pudo almacenar en este dispositivo, y se pierde cuando esta página se cierra o se vuelve a cargar. Libere algo de espacio, o salga de la ventana privada.',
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
    'write.verdict.mixed':
        'Reinicie el controlador antes de hacer cualquier otra cosa',
    'write.verdict.failed':
        'Puede que el controlador no haya almacenado los ajustes',
    'write.verdict.old': 'El controlador todavía tiene los ajustes antiguos',
    'write.verdict.lost': 'El controlador vuelve a tener los ajustes antiguos',
    'write.verdict.partly': 'No todo está como debería',
    'write.verdict.unchecked':
        'Los ajustes se volvieron a leer, pero falta una comprobación',
    'write.verdict.unproven': 'Los ajustes están en el controlador',
    'write.verdict.unknown': 'No se sabe lo que el controlador tiene ahora',
    'write.stored.details':
        'Se volvieron a leer dos veces. Todo está como debería.',
    'write.stored.unproven':
        'Antes de un reinicio, el controlador puede mostrar lo que se envió sin haberlo almacenado. Solo un reinicio muestra si los ajustes se mantienen.',
    'write.stored.others':
        'Se volvieron a leer dos veces. Todo lo demás está como debería.',
    'write.otherData.details':
        'Se volvieron a leer dos veces. Cada ajuste de significado conocido está como debería, pero hay otra cosa diferente:',
    'write.otherData.meaning':
        'No se sabe qué hace esto. Otras personas lo vieron después de una escritura que funcionó, así que puede ser normal.',
    'write.accepted.details':
        'Usted eligió conservar lo que tiene el controlador, no lo que se envió: {fields}.',
    'write.left.details':
        'No se escribió. El controlador todavía tiene: {fields}.',
    'write.memory.details':
        'Se volvieron a leer, y están como deberían. El controlador también informa del fallo 9, "Escritura en memoria", que puede ser normal hasta que se reinicia. Solo el reinicio muestra si los ajustes se almacenaron.',
    'write.mixed.details':
        'El controlador no confirmó esta escritura. Hasta un reinicio, puede mostrar una mezcla de ajustes antiguos y nuevos, así que no se puede escribir nada antes de eso.',
    'write.waits':
        'No todo está como se envió. Antes de un reinicio, eso no dice nada sobre lo que se almacenó.',
    'write.fault9':
        'El fallo 9, "Escritura en memoria", es normal entre una escritura y un reinicio. No dice nada sobre si los ajustes se almacenaron.',
    'write.failed.details':
        'El fallo 9, "Escritura en memoria", sigue ahí después de un reinicio. Eso no es lo esperado. Quizás haya algo mal en los ajustes almacenados.',
    'write.kept.details':
        'Se comparó ({time}) después de un reinicio del controlador. Todo está como debería.',
    'write.learned.details': 'El autoaprendizaje encontró estos: {values}.',
    'write.old.details':
        'Se volvieron a leer dos veces. Son los últimos ajustes que eran correctos, de antes de esta escritura o de una anterior que salió mal.',
    'write.old.kept':
        'Se leyeron después de un reinicio del controlador. Son los últimos ajustes que eran correctos.',
    'write.old.waits':
        'Los cambios no están ahí. Solo un reinicio muestra lo que se almacenó.',
    'write.old.refused':
        'Se envió todo, pero los cambios no están ahí. Algunos controladores no permiten cambios.',
    'write.old.interrupted':
        'La escritura se interrumpió, y no hay nada de ella ahí.',
    'write.old.lost':
        'Los ajustes nuevos estaban ahí después de la escritura, pero el controlador no los conservó.',
    'write.count': 'Como se envió: {count} de {total}.',
    'write.stillOld': '{field}: todavía {now}. Debería ser {wanted}.',
    'write.isOther': '{field}: ahora {now}. Debería ser {wanted}.',
    'write.alsoOther': 'También diferente: {fields}.',
    'write.canOther':
        'Probablemente los ajustes del bus CAN: ahora {now}. Debería ser {wanted}.',
    'write.noMemoryState': 'El controlador no dijo si tiene un fallo.',
    'write.notConfirmed':
        'El controlador no confirmó que los recibió. Eso puede ser normal en esta versión. Vuelva a comprobarlos después de un reinicio.',
    'write.otherBytes':
        'Han cambiado datos sin significado conocido, en: {bytes}.',
    'write.unknown.details':
        'Los ajustes se enviaron, pero no se pudieron volver a leer. El controlador puede tener todos, algunos o ninguno de ellos.',
    'write.unknown.blind':
        'Se envió todo, pero el controlador no respondió. Eso es normal hasta que se reinicia.',
    'write.others': 'Si eso no funciona o no es lo que quiere:',
    'write.step.doNotDrive': 'No use el vehículo hasta que esto esté resuelto.',
    'write.step.doNotDriveThat':
        'No use ese vehículo hasta que esto esté resuelto.',
    'write.step.keepOn': 'Si puede, deje el vehículo encendido por el momento.',
    'write.step.connect': 'Compruebe los conectores y vuelva a conectar.',
    'write.step.compare': 'Lea y compare. Eso no cambia nada.',
    'write.step.compareAfter':
        'Cuando Revvia pregunte, elija "Es el mismo, estuvo apagado". Si no pregunta, use "Se apagó y encendió, comparar".',
    'write.step.restart':
        'Apague el vehículo, espere unos segundos y enciéndalo.',
    'write.step.anyway':
        'O use "Comprobar de todos modos", si le basta con que coincidan.',
    'write.step.restartButton':
        'Pulse "Reiniciar el controlador". Revvia hace el resto. Si eso no funciona, siga estos pasos:',
    'write.step.restartNow': 'Apague y vuelva a encender el vehículo.',
    'write.step.restartToUse':
        'Apague el vehículo, espere unos segundos y enciéndalo. Puede que algunos ajustes solo se usen después de eso.',
    'write.step.learning':
        '⚠ El autoaprendizaje está activado: el motor puede girar por sí solo en el próximo arranque. Primero móntelo firmemente, o ponga el vehículo sobre un soporte, con las ruedas motrices levantadas del suelo.',
    'write.step.learningRestart':
        'Apague el vehículo, espere 10 segundos y enciéndalo. Deje que el motor termine.',
    'write.step.learningPort':
        'Cuando el motor haya terminado, devuelva este puerto a su función anterior, y escriba eso: {ports}. No escriba la copia de seguridad completa. Desharía lo que se aprendió.',
    'write.step.checkAgain':
        'Cuando Revvia pregunte, elija "Es el mismo, estuvo apagado". Si no pregunta, use "Se apagó y encendió, comparar". Solo esto muestra que los ajustes se conservaron.',
    'write.step.checkMemory':
        'Cuando Revvia pregunte, elija "Es el mismo, estuvo apagado". Si no pregunta, use "Se apagó y encendió, comparar".',
    'write.step.checkOld':
        'Cuando Revvia pregunte, elija "Es el mismo, estuvo apagado". Si no pregunta, use "Se apagó y encendió, comparar". Solo esto muestra que los ajustes antiguos se mantienen.',
    'write.step.canId':
        '¿No responde después del arranque? Puede que ahora el ID CAN o los ajustes del bus CAN sean diferentes. Pulse "Intentar de nuevo"; entonces Revvia también busca otros ID CAN. Si eso no ayuda, use el conector serie, o escriba los ajustes antiguos sin leer antes.',
    'write.step.power':
        'Si no responde, apague el vehículo, espere 10 segundos, enciéndalo y vuelva a conectar.',
    'write.step.oldAgain':
        'El controlador tiene los ajustes de antes, y nada de lo que se envió desde entonces. Puede intentarlo una vez más.',
    'write.step.tryAgain':
        'Para intentarlo una vez más, use "Abrir lo que debería tener", y escriba eso.',
    'write.step.memoryStays':
        'Hasta entonces, nadie sabe si los ajustes se mantienen. Si el fallo sigue ahí después del reinicio, quizás haya algo mal en los ajustes almacenados.',
    'write.step.repair':
        'Puede que haya que reparar el controlador. Puede reiniciarlo y comparar una vez más.',
    'write.step.accept':
        'Si nunca acepta estos valores, o si usted los cambió con otro software, puede conservar lo que tiene el controlador.',
    'write.step.keep':
        'Revvia no puede escribir lo que todavía es diferente. Puede conservar lo que tiene el controlador.',
    'write.step.keepOther':
        'Si la diferencia se mantiene y todo funciona, use "Conservar lo que tiene el controlador". Entonces Revvia deja de advertir.',
    'write.step.report': 'Guarde el informe de problemas y pida ayuda con él.',
    'write.step.wrongOne':
        'Si al final este es otro controlador, no escriba en él. Vuelva a conectar y elija "Es otro".',
    'write.step.model':
        'Revvia nunca escribe el número de modelo después de leer. El software original cambia uno desconocido a 5, y se queda así.',
    'write.step.maybeLearned':
        'Si el motor hizo su autoaprendizaje desde la escritura, use "Conservar lo que tiene el controlador". Si no, el controlador no conservó lo que se envió: use "Abrir lo que debería tener", y escriba eso.',
    'write.step.writeAgain': 'Use "Abrir lo que debería tener", y escriba eso.',
    'write.step.stop':
        'No vuelva a escribir lo mismo, porque no funcionó. Guarde el informe de problemas y pida ayuda con él.',
    'write.step.factory':
        'No vuelva a escribir lo mismo. En un modo de fábrica, una escritura no almacena ninguno de los ajustes, solo límites superiores ocultos. El número 15 como marca del vehículo puede iniciarlo, y en algunas versiones un subvoltaje de exactamente 2.1 V. El enlace de abajo explica cómo salir de él.',
    'write.step.limited':
        'No vuelva a escribir lo mismo. Puede que el controlador haya bajado el valor a un límite oculto, que Revvia no puede leer ni cambiar. Guarde el informe de problemas, o siga con el valor más bajo.',
    'write.step.restore':
        'Para volver atrás, use "Abrir los ajustes anteriores", y escríbalos.',
    'write.step.noBackup':
        'Esta escritura no tiene copia de seguridad. Para volver atrás, abra un archivo de ajustes y escríbalo.',
    'write.step.connectThat':
        'Conecte el controlador en el que se escribió, y diga que es el mismo. Entonces se compara.',
    'write.step.blind':
        'Si el controlador nunca responde, abra unos ajustes con los botones de abajo, y escríbalos sin leer antes. Esto se ofrece mientras está conectado y no responde.',
    'write.step.blindHelp':
        'Use el conector serie del controlador, o guarde el informe de problemas de abajo y pida ayuda.',
    'write.button.compare': 'Leer y comparar',
    'write.button.connect': 'Conectar',
    'write.button.isSame': 'Sí que es el mismo',
    'write.button.report': 'Guardar informe de problemas',
    'write.button.restart': 'Reiniciar el controlador',
    'write.button.restarted': 'Se apagó y encendió, comparar',
    'write.button.accept': 'Conservar lo que tiene el controlador',
    'write.button.anyway': 'Comprobar de todos modos',
    'write.button.base': 'Abrir los ajustes anteriores',
    'write.button.wanted': 'Abrir lo que debería tener',
    'write.button.close': 'Cerrar este mensaje',
    'write.closeTitle': '¿Cerrar esta advertencia?',
    'write.closeQuestion':
        'No está resuelto, y Revvia no se lo volverá a recordar. Solo pregunta, antes de la próxima escritura, qué controlador es.',
    'write.closeAction': 'Cerrar la advertencia',
    'write.acceptTitle': '¿Conservar lo que tiene el controlador?',
    'write.acceptQuestion':
        'Revvia toma estos valores como correctos y deja de advertir.',
    'write.backups': 'Copias de seguridad en este dispositivo',
    'write.backupsHelp':
        'De antes de cada una de las últimas 20 escrituras. Borrar los datos de esta página las elimina.',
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
        'Demasiada corriente de batería, también al cargar frenando, puede quemar el controlador. La protección de la batería también puede cortar la energía durante la marcha.',
    'risk.brakeSwitch':
        'Si esto no coincide con el interruptor de freno, puede que el motor siga tirando mientras usted frena. En otras versiones, esto es la reducción del ruido del motor, y puede que el motor gire demasiado rápido a alta velocidad.',
    'risk.calibration':
        'Con un número equivocado, puede que los límites de voltaje y corriente no protejan la batería ni el controlador. Los manuales no ven necesidad de cambiarlo.',
    'risk.canId':
        'Esto probablemente cambia el ID CAN del controlador. Puede que otros programas y la pantalla ya no puedan comunicarse con él.',
    'risk.directionPort':
        'Por su nombre, esto cambia el sentido de giro del motor, quizás en un ángulo. Si no coincide, el motor puede vibrar, girar en sentido contrario o girar sin control, quizás también durante la marcha.',
    'risk.fluxWeakening':
        'Demasiado puede debilitar de forma permanente los imanes del motor y quemar el controlador.',
    'risk.interlockPort':
        'Por su nombre, esto detiene el motor en ciertos momentos, por ejemplo en estacionamiento o con el asiento vacío. Sin ello, o con una señal equivocada, el motor puede funcionar de forma inesperada.',
    'risk.limpHomePort':
        'Mientras esto está activado, el vehículo puede moverse sin el acelerador, hacia delante o marcha atrás. Normalmente hace falta antes un fallo del acelerador o del freno, pero no en todas las versiones. Puede que el vehículo siga moviéndose después de que esto se desactive. En ese caso, mantenga pulsado el freno y apague el vehículo. Pruebe el modo de emergencia solo con las ruedas motrices levantadas del suelo.',
    'risk.motorMatch':
        'Si esto no coincide con el motor, este puede vibrar, girar en sentido contrario o girar sin control.',
    'risk.outputPort':
        'El controlador entonces alimenta este pin en lugar de leerlo. Con un interruptor o un sensor en él, el controlador puede dañarse.',
    'risk.overvoltage':
        'Si es demasiado alto, la batería y el controlador pueden dañarse.',
    'risk.phaseCurrent':
        'Los manuales dicen que la corriente de fase solo se debe bajar. Demasiada, o durante demasiado tiempo, sobrecalienta y quema el controlador.',
    'risk.powerPort':
        'Para el relé principal o su precarga. Si es equivocado, puede que el vehículo no encienda, que se quede sin energía durante la marcha o que el relé se dañe.',
    'risk.regeneration':
        'Esto carga la batería. Si es demasiado, la protección de la batería puede desconectarla, y el controlador puede quemarse.',
    'risk.reversePort':
        'El vehículo puede ir marcha atrás por sí solo, sin el acelerador, mientras esto está activado. El freno lo retiene. En algunas versiones, puede que esto no termine al desactivarlo, sino solo al apagar el vehículo. Pruébelo solo con las ruedas motrices levantadas del suelo.',
    'risk.reverseSpeed':
        'Un manual dice que no se use más del 30 % en marcha atrás, por los accidentes.',
    'risk.safetyPort':
        'Para un freno, el caballete lateral o la parada de emergencia. Si es equivocado, puede que el motor siga funcionando cuando tiene que parar, o que el freno se active durante la marcha.',
    'risk.secureBoot':
        'Puede que el vehículo esté listo para circular en cuanto se enciende, sin el interruptor de seguridad. El motor puede girar de forma inesperada.',
    'risk.selfLearning':
        'El motor puede girar por sí solo en el próximo arranque, para aprender su ángulo y sus pares de polos. Móntelo firmemente, o ponga el vehículo sobre un soporte, con las ruedas motrices levantadas del suelo. Después, devuelva al puerto su función anterior. Solo algunas versiones hacen esto.',
    'risk.startPhaseCurrent':
        'Un manual dice que la corriente de fase de arranque no debe ser mayor que el límite de corriente de fase. El controlador puede sobrecalentarse y quemarse.',
    'risk.temperature':
        'El motor o el controlador se calienta más antes de quedar protegido, y puede dañarse.',
    'risk.temperaturePort':
        'Este puerto tiene el sensor de temperatura del motor. Sin la función correcta, puede que el controlador no detecte un motor demasiado caliente. Los manuales dicen que no se cambie.',
    'risk.throttleEnd':
        'Toda la potencia empieza a este voltaje. Si es más bajo, abrir un poco el acelerador puede dar ya toda la potencia.',
    'risk.throttlePort':
        'En algunas versiones, esto toma el acelerador del bus CAN. El motor puede girar sin que se use el acelerador, o no seguirlo.',
    'risk.throttleProtect':
        'Puede que el controlador no detecte un cable roto del acelerador. El motor podría funcionar sin que se use el acelerador.',
    'risk.throttleStart':
        'Si esto está por debajo del voltaje del acelerador cerrado, el motor puede arrancar por sí solo en cuanto se enciende el vehículo.',
    'risk.undervoltage':
        'La batería puede descargarse demasiado. Si su protección la desconecta bajo carga, el controlador puede quemarse.',
    'risk.weakFlux':
        'Con un número equivocado, el motor puede vibrar, perder potencia o calentarse demasiado a alta velocidad. Un manual dice que no se cambie. Use pasos pequeños, y mire los valores de los ejes del motor.',
    'risk.brand':
        'El 15 no es ninguna marca de vehículo. Una escritura entonces no almacena ninguno de los ajustes, solo el modelo y unos límites superiores ocultos, y el controlador parece ser de solo lectura.',
    'risk.currentTimeOff':
        'En una versión de firmware, el límite de corriente del modo sport se aplica entonces todo el tiempo, en todas las marchas, en lugar de bajar a "Límite de corriente de carga".',
    'risk.hillDescent':
        'Un manual dice que esto no es adecuado para motores de buje, porque el eje del motor puede aflojarse.',
    'risk.hillHold':
        'Deja de retener cuando el controlador se calienta demasiado, y el vehículo puede irse rodando.',
    'risk.phaseTime':
        'Demasiada corriente durante demasiado tiempo sobrecalienta y quema el controlador. 0 desactiva esta protección.',
    'risk.rateOfDecline':
        'Puede que el motor siga tirando más tiempo del que usted espera después de cerrar el acelerador.',
    'risk.speedLimitsOff':
        'Los límites de las marchas, del limitador de velocidad, de la marcha atrás y de la asistencia al empujar solo funcionan mientras esto está activado. El vehículo puede ir mucho más rápido de lo esperado, también marcha atrás.',
    'risk.startingTorque':
        'Con más de 0, el vehículo podría ponerse en marcha por sí solo al encenderlo.',

    // Electrical safety. The second is next to every advice about faults
    // that is about wires, plugs or the relay. The first is above those faults.
    'safety.highVoltage':
        'Peligro, alto voltaje: de 48 a 96 V, más con la batería llena. Una descarga eléctrica o un cortocircuito puede matar, también cuando el vehículo está apagado.',
    'safety.wiring': 'Alto voltaje, también cuando el vehículo está apagado.',
    'notice.bridge.busFailed':
        'Hubo demasiados errores en el bus CAN, así que el adaptador dejó de enviar. Compruebe los conectores y los cables, y después desconecte y vuelva a conectar.',
    'notice.bridge.otherAdapter':
        'Otro adaptador también habla con el controlador. Desconéctelo o desenchúfelo.',
    'notice.bridge.pair':
        'Si su dispositivo pide la vinculación, acéptela. ¿Este adaptador es nuevo para este dispositivo, o el adaptador olvidó este dispositivo? Entonces elimine "Revvia CAN Bridge" en los ajustes de Bluetooth de este dispositivo, si está ahí. Mantenga pulsado el botón grande del adaptador durante 3 segundos hasta que parpadee en cian (azul verdoso), suéltelo, y vuelva a conectar en un plazo de 60 segundos.',
    'notice.bridge.vehicle':
        'El adaptador no oye nada en el bus CAN. Encienda el vehículo, y compruebe los conectores.',

    // Messages above the tabs
    'notice.cancelled':
        'No se eligió ningún adaptador. Si no estaba en la lista, compruebe su conector y su alimentación.',
    'notice.closing': 'Cerrando primero la última conexión.',
    'notice.connecting':
        'Conectando. Si el navegador muestra una lista, elija su adaptador.',
    'notice.file': 'Está viendo el archivo {name}, no el controlador.',
    'notice.fileUnknown':
        'Está viendo el archivo {name}. El controlador puede tener otros ajustes.',
    'notice.fileSame':
        'Está viendo el archivo {name}. El controlador tiene los mismos ajustes.',
    'notice.last':
        'Se leyó antes ({time}), no es en vivo. El controlador puede ser diferente ahora.',
    'notice.locked':
        'Este controlador está bloqueado. Con el número 15 como marca del vehículo, no almacena ninguno de los ajustes que usted escribe.',
    'notice.channel':
        'Este controlador usa el canal CAN {channel}, así que puede que otros dispositivos no lo oigan. Deje el vehículo encendido hasta que vuelva a estar en el canal A.',
    'notice.noAnswer':
        'El controlador no responde. Encienda el vehículo, y compruebe el adaptador.',
    'notice.noAnswerBluetooth':
        'El adaptador Bluetooth habitual no tiene bus CAN. Solo funciona en el conector serie del controlador.',
    'notice.write.running':
        'Escribiendo ajustes en el controlador. Deje el vehículo encendido.',
    'notice.write.problem': 'Una escritura no terminó bien.',
    'notice.write.compare':
        'Los ajustes nuevos todavía no se han comparado después de un reinicio. Apague y encienda el vehículo, conecte y compare.',
    'notice.write.compareOld':
        'El controlador tiene los ajustes de antes de la última escritura. Apague y encienda el vehículo, conecte y compare.',
    'notice.write.memory':
        'Solo un reinicio muestra lo que almacenó la última escritura. Apague y encienda el vehículo, conecte y compare.',
    'notice.write.otherData':
        'Después de la última escritura, algunos datos sin significado conocido son diferentes. Eso puede ser normal.',
    'notice.write.unreadable':
        'Algunos datos almacenados sobre una escritura no se pueden leer. Pueden tratar de un problema sin resolver.',
    'notice.silent':
        'Si el controlador nunca responde, también puede escribir sin leer antes.',
    'notice.write.learning':
        'Un puerto sigue configurado para el autoaprendizaje. El motor puede girar por sí solo en el próximo arranque. Cuando haya terminado, vuelva a poner el puerto como estaba.',
    'notice.reconnecting': 'Se cortó la conexión. Reconectando ...',

    // Tabs without settings

    // What happened to changes that were not stored in the controller
    'edits.discarded':
        'Sus cambios se descartaron, porque el controlador tiene ahora otros ajustes. Puede ser otro controlador. Descartado: {fields}.',
    'edits.fileDiscarded':
        'El archivo se cerró o se reemplazó. Cambios descartados: {fields}.',
    'edits.kept':
        'Conexión nueva, los mismos ajustes, así que sus cambios siguen aquí: {fields}. Deshágalos si este es otro controlador.',
    'empty.noAnswer':
        'No hay nada que mostrar hasta que el controlador responda.',
    'empty.notConnected':
        'Conéctese a un controlador, o abra un archivo de ajustes.',
    'empty.unsupported':
        'Este navegador no puede conectarse a un controlador, pero puede abrir un archivo de ajustes.',
    'empty.waiting': 'Esperando al controlador.',

    // Times
    'time.minutes': '{count} min',
    'time.seconds': '{count} s',

    // File tab
    'file.settings': 'Ajustes',
    'file.open': 'Abrir archivo de ajustes',
    'file.saveSettings': 'Guardar archivo de ajustes',
    'file.changes': 'Un archivo guardado tiene {changes}.',
    'file.read': 'Leer de nuevo',
    'file.showFile': 'Mostrar el archivo abierto',
    'file.writing': 'Copias de seguridad y escritura',
    'file.backups': 'Copias de seguridad y escritura',
    'file.live': 'Datos en vivo',
    'file.liveHelp': 'Desde que se abrió la app. Se pierden cuando se cierra.',
    'file.saveLive': 'Guardar datos en vivo (CSV)',
    'file.clearLive': 'Borrar datos en vivo',
    'file.clearLiveQuestion':
        '¿Borrar gráficos, estadísticas y fallos? Esto no se puede deshacer.',
    'file.liveCleared': 'Datos en vivo borrados',
    'file.report': 'Informe de problemas',
    'file.reportHelp':
        'Para el autor, cuando algo no funciona. Contiene sus ajustes, adaptadores, navegador y modelo de teléfono, también de conexiones anteriores. Cualquiera que lo reciba puede leerlo.',
    'file.saveReport': 'Guardar informe de problemas',
    'file.eraseReport': 'Borrar informe de problemas',
    'file.eraseReportQuestion':
        '¿Borrar el informe de problemas? Un problema puede ser difícil de repetir. Esto no se puede deshacer.',
    'file.reportErased': 'Informe de problemas borrado',
    'file.saved': '{name} se guardó en sus descargas',
    'file.savedChanges':
        '{name} se guardó, con {changes}. El controlador no cambia.',
    'file.without': 'No está en el archivo, porque no se puede usar: {fields}.',
    'file.unfinished':
        'No está en el archivo, porque no está terminado: {fields}.',
    'source.none': 'Todavía no hay ajustes que guardar.',
    'source.controller': 'Se muestra ahora: el controlador, leído ({time}).',
    'source.expired':
        'Se muestra ahora: el controlador, leído ({time}). No siempre ha respondido desde entonces, y puede ser diferente ahora.',
    'source.file': 'Se muestra ahora: el archivo {name}, no el controlador.',
    'source.last':
        'Se muestra ahora: el controlador, leído ({time}) antes de que se desconectara. No es en vivo.',

    // Saved settings and comparing
    'saved.title': 'Ajustes guardados',
    'saved.link': 'Ajustes guardados y comparación',
    'saved.new': 'Guardar con un nombre',
    'saved.name': 'Nombre',
    'saved.note': 'Nota',
    'saved.save': 'Guardar',
    'saved.done': 'Guardado: {name}',
    'saved.withChanges': 'Incluye {changes} que usted hizo.',
    'saved.without':
        'No se incluye, porque todavía no se puede usar: {fields}.',
    'saved.noName': 'Escriba un nombre.',
    'saved.nameTaken': 'Este nombre ya se usa.',
    'saved.failed':
        'Esto no se pudo almacenar. El navegador no tiene espacio para ello o no lo permite.',
    'saved.unreadable':
        'Lo que está almacenado aquí está dañado o es de una versión más nueva de Revvia. No se modifica.',
    'saved.gone': 'Estos ajustes se eliminaron en otra pestaña.',
    'saved.list': 'Guardados en este navegador',
    'saved.none': 'Todavía no hay nada guardado.',
    'saved.help':
        'Borrar los datos de esta página los elimina. Guarde los importantes también como archivo.',
    'saved.rename': 'Cambiar nombre',
    'saved.renameLabel': 'Cambiar nombre: {name}',
    'saved.delete': 'Eliminar',
    'saved.deleteQuestion':
        '¿Eliminar estos ajustes guardados? Esto no se puede deshacer.',
    'saved.sameAsController': 'Igual que el controlador',
    'saved.different': 'Diferencias con el controlador: {count}',
    'saved.same': 'El controlador tiene los mismos ajustes que: {name}.',
    'saved.differentFrom':
        'Ajustes del controlador que difieren de "{name}": {count}.',
    'saved.compare': 'Comparar',
    'saved.compareLabel': 'Comparar: {name}',
    'saved.compareHelp':
        'Para esto, guarde ajustes, abra un archivo o lea el controlador.',
    'saved.controller': 'Controlador, leído: {time}',
    'saved.file': 'Archivo: {name}',
    'saved.backup': 'Copia de seguridad: {name}',
    'saved.count': 'Diferencias: {count}',
    'saved.noDifference': 'Sin diferencias',
    'saved.ignored':
        'No se comparan, porque el controlador los cambia por sí mismo: bytes {bytes}.',
    'saved.unknownData': 'Datos sin significado conocido',
    'saved.byte': 'Byte {number}',

    // Problems. The code of the problem is added to these.
    'problem.unknown': 'Algo salió mal. Detalles:',
    'problem.alreadyConnected':
        'Todavía hay otra conexión abierta. Desconéctela primero.',
    'problem.blocked':
        'El navegador bloqueó el adaptador. Compruebe los permisos de esta página, y vuelva a cargarla.',
    'problem.bluetoothUnavailable':
        'Bluetooth no está disponible. Actívelo, y permítalo para el navegador.',
    'problem.bluetoothUnreachable':
        'El adaptador no respondió. Compruebe su alimentación, acérquese, y desconéctelo de otros dispositivos.',
    'problem.bluetoothLost':
        'La conexión Bluetooth se perdió. Acérquese, y vuelva a conectar.',
    'problem.notAnAdapter':
        'Ese dispositivo no es un adaptador serie. Vuelva a conectar y elija otro.',
    'problem.adapterUnsupported':
        'Este adaptador Bluetooth todavía no es compatible. Guarde el informe de problemas en la pestaña "Archivo" y envíelo al autor.',
    'problem.bridgeBusFailed':
        'Hubo demasiados errores en el bus CAN, así que no se envió nada. Compruebe los conectores y los cables, y después desconecte y vuelva a conectar.',
    'problem.bridgeForSettings':
        'Este adaptador está conectado para los ajustes. Desconéctelo primero en la página "Conexión", y después empiece la grabación de nuevo.',
    'problem.bridgeInUse':
        'Otro teléfono, otra computadora u otro programa usa este adaptador, por Bluetooth o USB. Desconéctelo primero allí, y después inténtelo de nuevo.',
    'problem.bridgeIncomplete':
        'No todos los ajustes llegaron al controlador, así que no almacenó nada.',
    'problem.bridgeNoUsb':
        'Sin respuesta por USB. Para esto se necesita un Revvia CAN Bridge con la versión 2.2 del software o una posterior. Si tiene una anterior, instale la más nueva, o conéctelo por Bluetooth.',
    'problem.bridgeNotRestarted':
        'El adaptador no reinició el controlador. Apague y encienda el vehículo.',
    'problem.bridgeNotSent':
        'El adaptador no escribió nada. Compruebe los ajustes, e inténtelo de nuevo.',
    'problem.bridgeReadFirst':
        'Este adaptador solo escribe en un controlador después de leer sus ajustes.',
    'problem.bridgeRecords':
        'Este adaptador está grabando en este momento. Detenga primero la grabación en la página "Captura", y después vuelva a conectar.',
    'problem.bridgeRefused':
        'El controlador rechazó los ajustes y no almacenó nada.',
    'problem.bridgeSilent':
        'El adaptador no oye nada en el bus CAN. Encienda el vehículo, compruebe los conectores, y vuelva a conectar.',
    'problem.bridgeSmallPackets':
        'Aquí Bluetooth solo envía paquetes pequeños, y los ajustes necesitan otros más grandes. Desconecte y vuelva a conectar. Si eso no ayuda, use otro teléfono o computadora.',
    'problem.bridgeTooOld':
        'El software de este Revvia CAN Bridge es demasiado antiguo para esto. Instale el más nuevo.',
    'problem.bridgeUnreachable':
        'El adaptador no respondió. Compruebe su alimentación, acérquese, y desconéctelo de otros dispositivos. ¿El adaptador olvidó este dispositivo? Entonces elimine "Revvia CAN Bridge" en los ajustes de Bluetooth de este dispositivo, mantenga pulsado el botón grande del adaptador durante 3 segundos hasta que parpadee en cian, y vuelva a conectar en un plazo de 60 segundos.',
    'problem.bridgeUnsupported': 'Este adaptador no puede hacer esto.',
    'problem.cableLost':
        'Se perdió la conexión con el adaptador. Compruebe el conector USB, y vuelva a conectar.',
    'problem.cableOpen':
        'El adaptador no se abrió. Cierre otros programas y páginas que lo usen, o vuelva a enchufarlo.',
    'problem.cableUnsupported':
        'Este dispositivo USB no funciona de esta manera. Pruebe el otro método USB, u otro adaptador.',
    'problem.sendStuck':
        'El adaptador dejó de aceptar datos. Vuelva a conectar.',
    'problem.sendFailed': 'El envío al adaptador falló. Vuelva a conectar.',
    'problem.notPaired':
        'El adaptador no conoce este dispositivo. Si "Revvia CAN Bridge" está en los ajustes de Bluetooth de este dispositivo, elimínelo primero ahí. Después mantenga pulsado el botón grande del adaptador durante 3 segundos hasta que parpadee en cian, empiece de nuevo en un plazo de 60 segundos, y permita la vinculación. Si la luz se quedó verde fija, pero este dispositivo no se conectó, se vinculó otro dispositivo: mantenga pulsado el botón durante 10 segundos para que el adaptador los olvide todos, y vincule de nuevo.',
    'problem.notListening':
        'En este momento, el adaptador no solo escucha, así que no se graba nada. Si otra pestaña u otro programa lo usa, desconéctelo primero ahí, y después empiece de nuevo. Si no, desconéctelo del vehículo.',
    'problem.notRecordingAdapter':
        'Ese no es un adaptador CAN con el software Revvia CAN Bridge. Elija otro.',
    'problem.adapterFormat':
        'El software del adaptador no corresponde a esta versión de Revvia. Actualice ambos.',
    'problem.adapterSettings':
        'El adaptador no aceptó los ajustes. Con el vehículo estacionado, apague y encienda el adaptador, y empiece de nuevo.',
    'problem.adapterChanged':
        'Otra página u otro programa cambió los ajustes del adaptador, así que la grabación terminó. Todo hasta ese momento está almacenado. Cierre esa página o ese programa, y empiece de nuevo.',
    'problem.adapterInUse':
        'Otra pestaña de Revvia usa el adaptador. Detenga primero su grabación.',
    'problem.usbAccess':
        'El adaptador USB no se abrió. Cierre otros programas y páginas que lo usen, o vuelva a enchufarlo. Para Linux, vea "¿Cómo empiezo?".',
    'problem.usbBusy':
        'Otro programa o driver usa el adaptador USB, por ejemplo gs_usb en Linux. Vea "¿Cómo empiezo?".',
    'problem.usbUnknown':
        'Este no es un adaptador CAN con el software candleLight (gs_usb). Si es un puerto serie, elija el otro tipo de adaptador USB.',
    'problem.usbNotSilent':
        'Este adaptador USB no puede limitarse a escuchar, así que no se usa. Puede que su software sea demasiado antiguo.',
    'problem.usbBitRate':
        'Este adaptador USB no tiene esta velocidad. Elija otra.',
    'problem.serialAccess':
        'El adaptador USB no se abrió. Cierre otros programas y páginas que lo usen, o espere un minuto después de enchufarlo. Para Linux, vea "¿Cómo empiezo?".',
    'problem.serialNotSilent':
        'No se usa, porque puede que este adaptador USB no se limite a escuchar, y puede perturbar la comunicación del bus CAN. Vea "¿Cómo empiezo?" para otro software.',
    'problem.serialUnknown':
        'Este dispositivo USB no respondió como un adaptador CAN. Vuelva a enchufarlo, o elija el otro tipo.',
    'problem.usbSetup':
        'El adaptador USB no aceptó los ajustes. Vuelva a enchufarlo e inténtelo de nuevo.',
    'problem.usbLost':
        'Se perdió el adaptador USB, así que la grabación terminó. Todo hasta ese momento está almacenado. Desenchufe el adaptador de la computadora, porque todavía puede estar activo en el bus CAN. Después inicie otra grabación.',
    'problem.usbUnplugged':
        'El adaptador USB se perdió antes de que empezara la grabación. Vuelva a enchufarlo e inténtelo de nuevo.',
    'problem.storageFull':
        'Este dispositivo está lleno. Lo que se almacenó antes sigue ahí. Guarde sus grabaciones y recorridos como archivos, y después elimínelos aquí.',
    'problem.storageFailed':
        'El navegador no pudo almacenar o leer esto, quizás por una ventana privada o un dispositivo lleno. Lo que se almacenó antes sigue ahí.',
    'problem.recordingDeleted':
        'Esto ya no está en este dispositivo. Quizás lo eliminó otra pestaña.',
    'problem.rideFile':
        'Este no es un archivo de recorrido de Revvia, o se cambió o se dañó. No se almacenó nada.',
    'problem.rideFileSize':
        'Este archivo es demasiado grande para un recorrido.',
    'problem.rideOpening':
        'Otra pestaña eliminó este recorrido mientras se abría. No se almacenó nada. Vuelva a abrir el archivo.',
    'problem.rideVersion':
        'Este archivo de recorrido es de otra versión de Revvia. Actualice la app.',
    'problem.disconnected': 'La conexión con el controlador terminó.',
    'problem.writeOffline': 'No hay conexión con el controlador.',
    'problem.writeNoRead':
        'El controlador no envió sus ajustes. Compruebe la conexión e inténtelo de nuevo.',
    'problem.writeReadsDiffer':
        'Dos lecturas de los ajustes no fueron iguales. Compruebe los conectores e inténtelo de nuevo.',
    'problem.writeChanged':
        'El controlador tiene otros ajustes que los que están en pantalla, o es otro controlador. Vuelva a mirar la lista.',
    'problem.writeNoLive':
        'El controlador no dijo si el motor está parado. Inténtelo de nuevo.',
    'problem.writeMixed':
        'La última escritura no se confirmó, así que los ajustes pueden ser una mezcla de antiguos y nuevos. No se envió nada. Primero reinicie el controlador.',
    'problem.writeMotor':
        'El motor está girando. Espere hasta que esté parado, y no toque el acelerador.',
    'problem.writeFault':
        'El controlador informa de un fallo nuevo: en sí mismo, en su memoria o de un motor que giró sin control. Apague y encienda el vehículo. Si el fallo se mantiene, esta página pregunta si quiere escribir de todos modos.',
    'problem.writeFactory':
        'No se envió nada. Estos ajustes pueden iniciar un modo de fábrica que no almacena ninguno de ellos, y usted no confirmó eso para exactamente estos valores. Vuelva a iniciar la escritura, y lea la advertencia.',
    'problem.writeNoBackup':
        'La copia de seguridad no se pudo almacenar, quizás por una ventana privada o un dispositivo lleno.',
    'problem.writeSlept':
        'Este dispositivo estaba en reposo o era demasiado lento, así que se detuvo. Mantenga la pantalla encendida.',
    'problem.writeNotRead':
        'El controlador no envió sus ajustes, o no envió dos veces los mismos.',
    'problem.writeOnlyByHand':
        'Puede que el autoaprendizaje o el modo de fábrica esté activado. Por eso Revvia no reinicia este controlador por sí sola.',
    'problem.writeOtherTab':
        'Otra pestaña de Revvia está escribiendo. Vaya a esa.',
    'problem.writeTabBusy':
        'Otra pestaña de Revvia sigue usando la conexión. Cierre todas las demás pestañas, e inténtelo de nuevo.',
    'problem.writeAnswers':
        'Al final el controlador sí responde, así que no se escribió nada sin una copia de seguridad. Espere sus ajustes, y escriba de la manera normal. Si nunca aparecen, compruebe los conectores.',
    'problem.writeNoise':
        'No se escribió nada. Llegó algo, pero ninguna respuesta completa: una mala conexión, o un adaptador que repite lo que se envía. Compruebe los conectores, o use otro adaptador.',
    'problem.writeOther':
        'Usted dijo que este es otro controlador. Para comparar, conecte aquel en el que se escribió.',
    'problem.writeWhich':
        'Primero diga si este es el controlador en el que se escribió antes.',
    'problem.writeCompared':
        'Primero se comparó el controlador, y no tiene lo que se escribió antes. Mire eso en esta página antes de escribir.',
    'problem.writeUnreadable':
        'Algunos datos almacenados sobre escrituras no se pueden leer, y Revvia no los sobrescribe. Primero apártelos, con el botón de esta página.',
    'problem.fileSize':
        'Demasiado grande para un archivo de ajustes. Elija un archivo .ini de este software o del original.',
    'problem.fileRead': 'No se pudo leer el archivo. Vuelva a elegirlo.',
    'problem.fileLine':
        'Este no es un archivo de ajustes. La línea {line} no es un número de -128 a 255.',
    'problem.fileCount':
        'Este archivo de ajustes no está completo. Tiene {count} números en lugar de {expected}.',
    'problem.fileCount#count.one':
        'Este archivo de ajustes no está completo. Tiene {count} número en lugar de {expected}.',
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
    'dashboard.axes': 'Mostrar los valores de los ejes del motor (sin unidad)',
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
        'Línea: media de 5 segundos, con el valor más bajo al más alto alrededor. Rojo: más allá de un límite de los ajustes, pueden dañarse componentes o la batería. Amarillo: cerca de él, y puede que la potencia ya esté reducida. Sin colores, no se conoce ningún límite o no hay ninguno cerca.',
    'dashboard.historyNote':
        'Se conserva hasta que se cierra la app. Para conservar más, grabe un recorrido en la página "Recorrido", o guárdelo en la pestaña "Archivo".',
    'dashboard.batteryLevelNote':
        'El nivel de la batería lo envía la propia batería por el bus CAN. Puede ser incorrecto en algunos vehículos.',
    'chart.danger': 'zona roja',
    'chart.dangerReached': 'Llegó a la zona roja.',
    'chart.warning': 'zona amarilla',
    'chart.warningReached': 'Llegó a la zona amarilla.',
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
        '¿Borrar esta lista? Los fallos activos vuelven a aparecer. No cambia nada en el controlador.',
    'metric.rpm': 'Velocidad del motor',
    'metric.power': 'Potencia de la batería',
    'metric.current': 'Corriente de la batería',
    'metric.voltage': 'Voltaje de la batería',
    'metric.batteryLevel': 'Nivel de la batería',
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
    'fault.11': 'Motor demasiado rápido',
    'fault.12': 'Motor demasiado caliente',
    'fault.13': 'Sobrecorriente (software)',
    'fault.14': 'Avería del acelerador',
    'fault.15': 'Error del sensor de corriente 1',
    'fault.16': 'Error del sensor de corriente 2',
    'fault.17': 'Avería del freno',
    'fault.18': 'Relé principal cerrado demasiado pronto o atascado',
    'fault.19': 'Fallo de la etapa de potencia',
    'fault.20': 'Cortocircuito del MOSFET del lado alto',
    'fault.21': 'Cable de fase no conectado',
    'fault.22': 'Cortocircuito de un cable de fase',
    'fault.23': 'Avería del chip del controlador',
    'fault.24': 'Fallo de precarga',
    'fault.27': 'Controlador demasiado caliente',
    'fault.31': 'El estado de carga es 0',
    'fault.unknown': 'Fallo desconocido {bit}',

    // What to check
    'faultHelp.1':
        'La corriente fue excesivamente alta. Deténgase, apague el vehículo y busque cables del motor dañados o que se toquen.',
    'faultHelp.2':
        'Cargue la batería. Si está llena, apague el vehículo y mire sus conectores.',
    'faultHelp.3':
        'Apague el vehículo. Busque agua y daños en el conector y los cables finos de los sensores Hall del motor.',
    'faultHelp.4':
        'Esto puede ocurrir al frenar con la batería llena. Si no es eso, compruebe el cargador y el límite de sobrevoltaje.',
    'faultHelp.5':
        'Los sensores de corriente no estaban en cero al arrancar. Apague y encienda el vehículo. Si vuelve a aparecer, puede que haya que reparar el controlador.',
    'faultHelp.6':
        'Compruebe que nada bloquea el motor ni lo que este mueve, y que los frenos no están atascados.',
    'faultHelp.7':
        'Normal después del control remoto. Si no, el voltaje del acelerador está fuera de sus límites. Suelte el acelerador, y apague y encienda el vehículo. Si vuelve a aparecer, apáguelo y mire el conector del acelerador.',
    'faultHelp.8':
        'El motor giró cuando no debía. Compruebe el acelerador y los ajustes del motor.',
    'faultHelp.9':
        'Es normal después de una escritura o del autoaprendizaje, hasta que se reinicia. Si se mantiene, quizás haya algo mal en los ajustes almacenados. Apague y encienda el vehículo, y compare los ajustes.',
    'faultHelp.11':
        'El motor giró más rápido de lo que permite el controlador. Suelte el acelerador, frene y deje que el vehículo se detenga. Si el fallo continúa, apague y encienda el vehículo. Si vuelve a aparecer, conduzca más despacio. En algunas versiones, también puede significar que la corriente del motor es incorrecta. Si también aparece a baja velocidad, no conduzca el vehículo.',
    'faultHelp.12':
        'Deténgase y deje que el motor se enfríe. En el firmware 94 y 30, esto se refiere al motor. Otras versiones pueden referirse al controlador, así que mire ambas temperaturas.',
    'faultHelp.13':
        'Acelere con más suavidad. Si vuelve a aparecer, apague el vehículo y mire los cables del motor.',
    'faultHelp.14':
        'No hay una buena señal del acelerador. Apague el vehículo, y mire el conector y los cables del acelerador.',
    'faultHelp.15':
        'El controlador no puede medir la corriente. Apague y encienda el vehículo. Si vuelve a aparecer, puede que haya que reparar el controlador.',
    'faultHelp.16':
        'El controlador no puede medir la corriente. Apague y encienda el vehículo. Si vuelve a aparecer, puede que haya que reparar el controlador.',
    'faultHelp.17':
        'El freno estaba activado mientras arrancaba el controlador. Suéltelo, y apague y encienda el vehículo. Si vuelve a aparecer, compruebe que los interruptores de freno funcionan y que el freno no está activado todo el tiempo.',
    'faultHelp.18':
        'Había voltaje detrás del relé principal antes de que debiera cerrarse. Apague el vehículo, y mire los conectores del relé. Puede que haya que reemplazarlo.',
    'faultHelp.19':
        'Falló la parte del controlador que alimenta el motor, o el motor o sus cables. Apague el vehículo, y mire los cables gruesos del motor. Si tienen buen aspecto, haga revisar el motor y el controlador.',
    'faultHelp.20':
        'Un transistor de potencia del controlador falló, o los cables del motor se tocan. Apague el vehículo y no lo mueva lejos. Puede que haya que reparar el controlador.',
    'faultHelp.21':
        'Uno de los tres cables gruesos del motor no hace contacto. Apague el vehículo y mírelos.',
    'faultHelp.22':
        'Los cables gruesos del motor se tocan entre sí o tocan otro metal, o falló el controlador. Apague el vehículo y mire los cables.',
    'faultHelp.23':
        'Un defecto interno del controlador. Apague y encienda el vehículo. Si vuelve a aparecer, hay que reparar el controlador.',
    'faultHelp.24':
        'El controlador no pudo cargar sus condensadores al encenderse. Apague el vehículo, y mire los conectores de la batería y el relé principal.',
    'faultHelp.27':
        'Deténgase y deje que el controlador se enfríe. En el firmware 94 y 30, esto se refiere al controlador. Otras versiones pueden referirse al motor, así que mire ambas temperaturas. Compruebe que el aire puede llegar al controlador.',
    'faultHelp.31':
        'La batería informa de que está vacía. Cárguela. Si está llena, apague el vehículo y mire sus conectores.',
    'faultHelp.unknown':
        'Revvia no conoce este fallo. Guarde el informe de problemas en la pestaña "Archivo" y envíelo al autor.',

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
    'option.voltage.5': '108 V',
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
        'El voltaje nominal. Una batería llena tiene más. No supere aquello para lo que está hecho el controlador. Los límites de voltaje de abajo no siguen este valor.',
    'field.overvoltage': 'Límite de sobrevoltaje',
    'fieldHelp.overvoltage':
        'Por encima de esto, el motor no recibe potencia. Si es demasiado bajo, puede que el vehículo no circule con la batería llena. Ajústelo a su batería.',
    'field.softUndervoltage': 'Límite suave de subvoltaje',
    'fieldHelp.softUndervoltage':
        'Por debajo de esto, la potencia baja gradualmente, hasta ninguna en el límite de subvoltaje. Los manuales dicen 3 V por encima de ese límite.',
    'field.underVoltage': 'Límite de subvoltaje',
    'fieldHelp.underVoltage':
        'Por debajo de esto, el motor no recibe potencia. Un valor más alto deja más en la batería. Ajústelo a su batería.',
    'field.undervoltageVariation': 'Recuperación de subvoltaje',
    'fieldHelp.undervoltageVariation':
        'Cuánto debe subir el voltaje después de una parada por subvoltaje para que el vehículo vuelva a funcionar. Los manuales dicen 1 V.',
    'field.voltageCalibration': 'Calibración del voltaje',
    'fieldHelp.voltageCalibration':
        'Corrige el voltaje medido de la batería. Un valor equivocado puede causar falsos fallos de subvoltaje o sobrevoltaje. Sin unidad.',
    'field.doubleVoltageDetection': 'Detección de doble voltaje',
    'fieldHelp.doubleVoltageDetection':
        'Permite también una batería una categoría de voltaje por encima o por debajo. Un manual dice que un puerto también necesita la función para esto. En el firmware 94, 30 y 260S, el otro voltaje recibe entonces valores incorrectos, por ejemplo para la velocidad, así que déjelo desactivado.',
    'field.doubleVoltageDetectHigh': 'Doble voltaje predeterminado',
    'fieldHelp.doubleVoltageDetectHigh':
        'Si el voltaje nominal es el más bajo o el más alto de los dos.',
    'field.busCurrentLimit': 'Límite de corriente de carga',
    'fieldHelp.busCurrentLimit':
        'La corriente más alta para cargar la batería cuando el motor frena. Como máximo, lo que permite la batería. No todas las baterías se pueden cargar frenando, así que pregunte a su fabricante. En una versión de firmware, la corriente de batería durante la marcha baja a esto después de un tiempo, si "El modo sport tiene límite de tiempo" está activado.',
    'field.phaseCurrentMax': 'Límite de corriente de fase',
    'fieldHelp.phaseCurrentMax':
        'La corriente hacia el motor, que produce el par. Un valor más alto acelera más y genera más calor. El valor más alto depende del modelo. Sin unidad.',
    'field.currentCalibration': 'Calibración de la corriente',
    'fieldHelp.currentCalibration':
        'Corrige la corriente medida de la batería. Sin unidad.',
    'field.throttleLowProtect': 'Voltaje bajo de fallo',
    'fieldHelp.throttleLowProtect':
        'Un voltaje más bajo es un fallo del acelerador, por ejemplo un cable roto. Debe estar por debajo del voltaje del acelerador cerrado.',
    'field.throttleStart': 'Voltaje de inicio',
    'fieldHelp.throttleStart':
        'El motor arranca por encima de esto. Debe estar por encima del voltaje del acelerador cerrado. Si es mucho más alto, la primera parte del acelerador no hace nada.',
    'field.throttleEnd': 'Voltaje del acelerador a fondo',
    'fieldHelp.throttleEnd':
        'Toda la potencia a partir de este voltaje. Si su acelerador nunca lo alcanza, nunca obtiene toda la potencia.',
    'field.throttleHighProtect': 'Voltaje alto de fallo',
    'fieldHelp.throttleHighProtect':
        'Un voltaje más alto es un fallo del acelerador, por ejemplo un cortocircuito. Debe estar por encima del voltaje del acelerador a fondo, y por debajo de su alimentación de 5 V.',
    'field.startingTorque': 'Par de arranque',
    'fieldHelp.startingTorque':
        'Solo para motores con reductora: cierra la holgura entre los dientes al arrancar. Normalmente 0.',
    'field.torqueSmoothingFactor': 'Par de acoplamiento',
    'fieldHelp.torqueSmoothingFactor':
        'Solo para motores con reductora: acopla los engranajes sin tirones. Un valor más alto retrasa el par completo. 0 es desactivado.',
    'field.rateOfRise': 'Rapidez de aceleración',
    'fieldHelp.rateOfRise':
        'Con qué rapidez responde la potencia cuando abre el acelerador. Más alto es más rápido.',
    'field.rateOfDecline': 'Rapidez de deceleración',
    'fieldHelp.rateOfDecline':
        'Con qué rapidez baja la potencia cuando cierra el acelerador. Más alto es más rápido.',
    'field.softStart': 'Arranque suave',
    'fieldHelp.softStart': 'Acelera con suavidad desde parado.',
    'field.softStartGrade': 'Nivel de arranque suave',
    'fieldHelp.softStartGrade':
        'El manual dice que un valor más alto da más potencia al arrancar.',
    'field.secureBoot': 'Arranque seguro',
    'fieldHelp.secureBoot':
        'Hay que usar el interruptor de seguridad antes de que el vehículo funcione. Sin un interruptor así, puede que no funcione en absoluto. El original llama a esto "Secure boot".',
    'field.model': 'Modelo',
    'fieldHelp.model':
        'Según informa el controlador. Puede no coincidir con la etiqueta. El adaptador azul de USB a CAN muestra EM-100S (20) para cualquier controlador.',
    'field.brand': 'Marca del vehículo',
    'fieldHelp.brand':
        'El fabricante del vehículo. El efecto de la mayoría de los números es desconocido.',
    'field.softwareVersion': 'Versión de firmware',
    'fieldHelp.softwareVersion':
        'Versiones diferentes pueden informar del mismo número. El adaptador azul de USB a CAN muestra 2.32 para cualquier controlador.',
    'field.hardwareVersion': 'Versión de hardware',

    'fieldHelp.hardwareVersion':
        'Puede no ser exacta. El adaptador azul de USB a CAN muestra 1.13 para cualquier controlador.',
    'field.maxRpmGear1': 'Velocidad de la marcha baja',
    'fieldHelp.maxRpmGear1':
        'La velocidad más alta del motor en la marcha baja, en porcentaje de "Velocidad de descenso". Solo funciona mientras el control de descenso está activado.',
    'field.maxRpmGear2': 'Velocidad de la marcha media',
    'fieldHelp.maxRpmGear2':
        'La velocidad más alta del motor en la marcha media, en porcentaje de "Velocidad de descenso". Solo funciona mientras el control de descenso está activado.',
    'field.maxRpmGear3': 'Velocidad de la marcha alta',
    'fieldHelp.maxRpmGear3':
        'La velocidad más alta del motor en la marcha alta, en porcentaje de "Velocidad de descenso". Solo funciona mientras el control de descenso está activado.',
    'field.gear1AmpMax': 'Corriente de la marcha baja',
    'fieldHelp.gear1AmpMax':
        'En porcentaje de la corriente de batería más alta. Más bajo es menos potencia.',
    'field.gear2AmpMax': 'Corriente de la marcha media',
    'fieldHelp.gear2AmpMax':
        'En porcentaje de la corriente de batería más alta. Más bajo es menos potencia.',
    'field.gearChangingSwitch': 'Control de marchas',
    'fieldHelp.gearChangingSwitch':
        'Un botón para la marcha siguiente, o un interruptor con una posición para cada una. La función de un puerto debe coincidir.',
    'field.defaultGear': 'Marcha al encender',
    'fieldHelp.defaultGear':
        'Solo se usa cuando las marchas se cambian con un pulsador.',
    'field.sportCurrentLimit': 'Límite de corriente del modo sport',
    'fieldHelp.sportCurrentLimit':
        'La corriente de batería más alta en todas las marchas. Las marchas baja y media reciben un porcentaje de ella. Un valor más alto da más potencia y calor.',
    'field.fluxWeakening': 'Debilitamiento de campo del modo sport',
    'fieldHelp.fluxWeakening':
        'Hace girar el motor más rápido, con menos par. Las versiones más antiguas solo usan esto en el modo sport, las más nuevas en todas las marchas. Los manuales nombran 3000, 4000 y 5000 como el valor más alto. Lo que es seguro depende del motor.',
    'field.sportModeTimeLimit': 'El modo sport tiene límite de tiempo',
    'fieldHelp.sportModeTimeLimit':
        'Permite la corriente alta del modo sport solo durante el tiempo de abajo, contra el sobrecalentamiento. El original llama a esto "Automatic logout".',
    'field.sportModeDuration': 'Duración del modo sport',
    'fieldHelp.sportModeDuration':
        'El tiempo más largo en modo sport. En una versión de firmware, con una corriente alta en cualquier marcha.',
    'field.sportModeRecoveryTime': 'Tiempo de recuperación del modo sport',
    'fieldHelp.sportModeRecoveryTime':
        'La espera después de eso hasta que el modo sport vuelve a funcionar. En una versión de firmware, la corriente alta en cualquier marcha.',
    'field.speedLimiter': 'Limitador de velocidad',
    'fieldHelp.speedLimiter':
        'Limita la velocidad al porcentaje de abajo. También puede ser una función de un puerto. Votol dice que las marchas no se pueden cambiar mientras está activado.',
    'field.speedLimit': 'Velocidad limitada',
    'fieldHelp.speedLimit': 'En porcentaje de la velocidad más alta.',
    'field.reverseSpeedMax': 'Velocidad en marcha atrás',
    'fieldHelp.reverseSpeedMax': 'En porcentaje de la velocidad más alta.',
    'field.cruiseControl': 'Control de crucero',
    'fieldHelp.cruiseControl':
        'Mantiene la velocidad sin el acelerador. Frenar o cualquier otra cosa que haga lo termina. Necesita un puerto con una función de control de crucero.',
    'field.hillDescentControlHDC': 'Control de descenso (HDC)',
    'fieldHelp.hillDescentControlHDC':
        'Limita el motor a la velocidad de abajo, y frena por encima de ella. Los demás límites de velocidad solo funcionan mientras esto está activado. Los programas más nuevos de Votol lo llaman "Constant speed".',
    'field.hillDescentControlSpeed': 'Velocidad de descenso',
    'fieldHelp.hillDescentControlSpeed':
        'La velocidad más alta del motor. El control de descenso frena por encima de ella. Los límites de las marchas, del limitador de velocidad, de la marcha atrás y de la asistencia al empujar son porcentajes de ella.',
    'field.hillHoldControlHHC': 'Retención en pendiente (HHC)',
    'fieldHelp.hillHoldControlHHC':
        'Evita durante un rato que el vehículo ruede hacia atrás al arrancar en una cuesta. Calienta el controlador. Un manual dice que es para vehículos de tres ruedas.',
    'field.movingVehicleBooster': 'Asistencia al empujar',
    'fieldHelp.movingVehicleBooster':
        'El motor ayuda cuando usted empuja el vehículo. El original llama a esto "Moving vehicle booster".',
    'field.movingVehicleBoosterSpeed': 'Velocidad de la asistencia al empujar',
    'fieldHelp.movingVehicleBoosterSpeed':
        'En porcentaje de la velocidad más alta del motor. Los manuales dicen velocidad de paso, como máximo 3 km/h.',
    'field.movingVehicleBoosterTorque': 'Par de la asistencia al empujar',

    'fieldHelp.movingVehicleBoosterTorque':
        'Con qué fuerza ayuda el motor. Sin unidad.',
    'field.motorVType': 'Tipo de motor',
    'fieldHelp.motorVType':
        'Dónde están los imanes en el rotor: en su superficie (habitual en motores de buje), o dentro en forma de V (habitual en motores centrales).',
    'field.polePairs': 'Pares de polos',
    'fieldHelp.polePairs':
        'Pares de polos magnéticos del motor. Pregunte a su fabricante. Un número equivocado da una velocidad equivocada.',
    'field.hallShiftAngle': 'Ángulo del sensor Hall',
    'fieldHelp.hallShiftAngle':
        'Cómo están colocados los sensores de posición (sensores Hall) en el motor. Los manuales dicen que normalmente es -60 en motores de buje.',
    'field.exchangeHallYellowBlue':
        'Intercambiar los cables Hall amarillo y azul',
    'fieldHelp.exchangeHallYellowBlue':
        'Como intercambiar estos dos cables finos del sensor, para que coincidan con el motor.',
    'field.exchangePhaseBlueGreen':
        'Intercambiar los cables de fase azul y verde',
    'fieldHelp.exchangePhaseBlueGreen':
        'Como intercambiar estos dos cables gruesos del motor, para que coincidan con el motor.',
    'field.motorRotationReversed': 'Sentido de giro del motor',
    'fieldHelp.motorRotationReversed':
        'Hacia qué lado gira el motor al circular hacia delante. Depende de cómo está montado.',
    'field.motorKP': 'Control de corriente KP',
    'fieldHelp.motorKP':
        'Con qué fuerza corrige el controlador la corriente del motor. Bájelo si el motor es ruidoso. Un manual dice que no se cambie. En versiones más antiguas, es el debilitamiento de campo en la marcha alta.',
    'field.fluxWeakeningKI': 'Control de corriente KI',
    'fieldHelp.fluxWeakeningKI':
        'Corrige los errores de la corriente del motor que se mantienen. Si el motor vibra a alta velocidad, cámbielo solo en pasos de 50: dos manuales lo suben, uno lo baja. El original lo llama "Flux-Weakening Value".',
    'field.weakFluxCalibration': 'Coeficiente de debilitamiento de campo',
    'fieldHelp.weakFluxCalibration':
        'Ajuste fino de los ejes del motor cuando el debilitamiento de campo hace que el motor vaya más rápido. El manual lo hace mirando los valores de los ejes del motor, y no ve necesidad de cambiarlo.',
    'field.fluxCompensation': 'Compensación del debilitamiento de campo',
    'fieldHelp.fluxCompensation':
        'Reparte la corriente del motor para obtener el máximo par (MTPA). Para motores de buje, los manuales dicen 15, o de 10 a 20. Los motores centrales necesitan más.',
    'field.overModulation': 'Sobremodulación (KD)',
    'fieldHelp.overModulation':
        'Un poco más de velocidad con el mismo voltaje. Un manual dice de 0 a 14 para motores de buje y de 10 a 20 para motores centrales, otro que no se cambie.',
    'field.damping': 'Amortiguación',
    'fieldHelp.damping':
        'Evita que el motor gire por sí solo. Si es demasiado alta, se detiene demasiado rápido y hace ruido estando parado. El manual dice de 10 a 30. Otras versiones usan esto para el control de tracción, con números mucho más altos.',
    'field.startPhaseCurrent': 'Corriente de fase de arranque',
    'fieldHelp.startPhaseCurrent':
        'El límite de corriente de fase al empezar a acelerar. Un valor más alto arranca con más fuerza. En versiones más antiguas, es el debilitamiento de campo en la marcha media.',
    'field.phaseLimitCurrent': 'Corriente de fase reducida',
    'fieldHelp.phaseLimitCurrent':
        'La corriente de fase que se permite todo el tiempo. Más solo se permite durante el tiempo de protección de abajo.',
    'field.phaseLimitTime': 'Tiempo de protección',
    'fieldHelp.phaseLimitTime':
        'Cuánto tiempo se permite más que la corriente de fase reducida, para proteger los condensadores. Sin unidad.',
    'field.motorHighTemp': 'Motor: empezar a reducir la potencia',
    'fieldHelp.motorHighTemp':
        'La potencia baja a partir de esta temperatura. Necesita un puerto con el sensor de temperatura del motor correcto.',
    'field.motorOverTemp': 'Motor: parada',
    'fieldHelp.motorOverTemp':
        'El motor no recibe potencia a partir de esta temperatura. Póngala entre las otras dos. Necesita un puerto con el sensor de temperatura del motor correcto.',
    'field.motorMaxTemp': 'Motor: fin de la reducción de potencia',
    'fieldHelp.motorMaxTemp':
        'Donde la potencia llegaría a cero, pero el motor ya se detiene a la temperatura de arriba. Un valor más bajo hace que la potencia baje más rápido. Votol dice 10 °C (18 °F) más que la de arriba. Necesita un puerto con el sensor de temperatura del motor correcto.',
    'field.controllerTempLimit': 'Controlador: empezar a reducir la potencia',
    'fieldHelp.controllerTempLimit':
        'La potencia baja a partir de esta temperatura, y se corta a unos 20 °C (36 °F) más. Una versión de firmware usa 120 °C en lugar de valores por debajo de 51 °C o por encima de 199 °C. Algunas versiones no usan esto, o lo usan para otra cosa.',
    'field.regenerativeBrakingEBS': 'Frenado regenerativo (EBS)',
    'fieldHelp.regenerativeBrakingEBS':
        'Con qué fuerza frena el motor y carga la batería. Demasiado puede hacer que las ruedas patinen en una carretera mojada. Los manuales dicen de 8 a 20 % para dos ruedas, y de 20 a 30 % para tres o cuatro. 0 es desactivado, para baterías que no se pueden cargar de esta manera.',
    'field.lowBrake': 'Freno bajo',
    'fieldHelp.lowBrake':
        'Un interruptor de freno que conecta a masa. Otras versiones llaman a esto "Motor noise reduction", y dicen que con ello se suba "Coeficiente de debilitamiento de campo" en 25, o el motor gira demasiado rápido a alta velocidad.',
    'field.speedometerOutputOneLin': 'Señal del velocímetro',
    'fieldHelp.speedometerOutputOneLin':
        'Lo que necesita la pantalla. La función de un puerto debe coincidir.',
    'field.speedometerAdjustment': 'Corrección del velocímetro',
    'fieldHelp.speedometerAdjustment':
        'Corrige la pantalla, no la velocidad del vehículo. En una versión de firmware, 9428 significa sin corrección. En las demás: velocidad real dividida por velocidad mostrada, por 64, redondeado, por 256. Algunas versiones no usan esto, o lo usan para otra cosa. Entonces déjelo como está.',

    // Ports
    'portPart.Fud': 'Variante',
    'portPartHelp.Fud':
        'El software original solo las llama F, U y D. Con la salida Hall del velocímetro, F es para un número y U para la velocidad.',
    'portPart.Io': 'Dirección',
    'portPartHelp.Io':
        'Si el controlador lee este pin (un interruptor) o lo alimenta (una luz). Debe coincidir con la función.',
    'portPart.La': 'Otro nivel activo',
    'portPartHelp.La':
        'Invierte el voltaje que activa la función. LA en el software original.',
    'portPart.Program': 'Función',
    'portPartHelp.Program':
        'Debe coincidir con lo que está conectado, y con otros ajustes de la función. Un ID CAN aquí puede hacer que los programas no puedan comunicarse con el controlador.',
    'portPart.Sw': 'Momentáneo',
    'portPartHelp.Sw':
        'Para un pulsador que vuelve por sí solo a su posición, no un interruptor. SW en el software original.',
    'portPartOriginal.Fud': 'Page 5, F/U/D',
    'portPartOriginal.Io': 'Page 5, IO',
    'portPartOriginal.La': 'Page 5, LA',
    'portPartOriginal.Program': 'Page 5, {number}: {name}',
    'portPartOriginal.Sw': 'Page 5, SW',
    'ports.activeLevel': 'otro nivel activo (LA)',
    'ports.input': 'Entrada',
    'ports.momentary': 'momentáneo (SW)',
    'ports.nothing.94': 'No hace nada en el firmware 94.',
    'ports.nothing.30': 'No hace nada en el firmware 30.',
    'ports.nothing.both': 'No hace nada en el firmware 94 y 30.',
    'ports.output': 'Salida (IO)',
    'ports.unknown': 'Función desconocida',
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
    // Their names say little. These are what firmware 94 does.
    'portFunction.18': 'Opciones de frenado y acelerador',
    'portFunction.43': 'Interruptor de velocidad baja, junto con el de alta',
    'portFunction.62':
        'Freno magnético (luz o acelerador en algunas versiones)',
    'portFunction.70': 'Marcha atrás con pulsación larga',
    'portFunction.118': 'Deslizamiento limitado para dos controladores',
    'portFunction.119': 'Acelerador suave',
    // The CAN ID of the controller
    'portFunction.120': 'ID CAN H',
    'portFunction.121': 'ID CAN G',
    'portFunction.122': 'ID CAN F',
    'portFunction.123': 'ID CAN E',
    'portFunction.124': 'ID CAN D',
    'portFunction.125': 'ID CAN C',
    'portFunction.126': 'ID CAN B',
    'portFunction.127': 'ID CAN A',
    'portFunctionHelp.6':
        'En el firmware 94, 260S, EM100GT y FD, mantener pulsado este botón con el vehículo casi parado también activa la marcha atrás, si otro puerto tiene una función que permite la marcha atrás, como "Marcha atrás". Puede que este botón no la termine. Apagar el vehículo sí.',
    'portFunctionHelp.18':
        'En el firmware 94 y 30, las opciones de este puerto cambian la forma en que se mueve el vehículo, y su pin no se usa. "Momentáneo": el motor frena cuando se suelta el acelerador, con la fuerza que indica "Frenado regenerativo (EBS)". "Otro nivel activo": con el acelerador parcialmente abierto, la potencia baja a medida que el motor gira más rápido. Con ambas, el motor también puede frenar mientras el acelerador está abierto. Si varios puertos tienen esta función o un ID CAN, solo cuenta uno de ellos.',
    'portFunctionHelp.30':
        'En el firmware 30 y en muchas otras versiones, el vehículo va marcha atrás por sí solo, sin el acelerador, mientras esto está activado. En el firmware 94, 260S y algunas otras versiones, el acelerador no tiene efecto mientras esto está activado, y quizás tampoco después, hasta que se apague el vehículo. Allí, el vehículo también puede moverse por sí solo.',
    'portFunctionHelp.43':
        'En el firmware 94 y 30: velocidad baja cuando solo esto está activado, modo sport cuando solo "Interruptor de velocidad alta" en otro puerto está activado, y velocidad media en los demás casos.',
    'portFunctionHelp.52':
        'En el firmware 94 y 30, el controlador no mide la temperatura del motor con esto. Siempre muestra 25 °C, y no protege el motor del calor. Otras versiones pueden usar esta función.',
    'portFunctionHelp.62':
        'En el firmware 94, este freno retiene mientras el vehículo está parado y el acelerador está suelto. Siempre usa el mismo pin del controlador, no este puerto. Después de cualquier fallo, el freno se activa incluso durante la marcha, y sigue activado hasta que se apaga el vehículo.',
    'portFunctionHelp.70':
        'En el firmware 94 y 260S, mantener pulsado el botón con el vehículo casi parado activa la marcha atrás, y una pulsación corta la termina. Otro puerto necesita una función que permita la marcha atrás, como "Control de crucero y modo de emergencia (limp home)".',
    'portFunctionHelp.118':
        'En el firmware 94, esto es para dos controladores conectados entre sí por CAN. Con uno solo, puede mantener el motor muy lento.',
    'portFunctionHelp.119':
        'En el firmware 94, los movimientos pequeños del acelerador actúan con más suavidad, excepto en el modo sport.',

    // Dangerous
    'dangerous.intro':
        'Esto puede hacer que un vehículo se mueva, o que un controlador deje de funcionar.',
    'dangerous.canId': 'ID CAN',
    'dangerous.canIdHelp':
        'Se selecciona con el puerto PD15 en la pestaña "Puertos", con "ID CAN A" a "ID CAN H". La mayoría de los programas solo pueden comunicarse con un controlador en A. Revvia encuentra los demás con "Intentar de nuevo".',
    'dangerous.canIdNone':
        'Ningún puerto selecciona uno, así que probablemente es el predeterminado (A).',
    'dangerous.canIdPort': 'seleccionado por el puerto {name}',
    'dangerous.restart': 'Reinicio',
    'dangerous.restartHelp':
        'Esto corta la tracción durante unos segundos. También borra los fallos que ya han desaparecido.',
    'dangerous.restartLearning':
        '⚠ El autoaprendizaje puede estar activado. En ese caso, el motor puede girar por sí solo en el próximo arranque.',
    'dangerous.restartSilent':
        'El controlador no responde, así que Revvia no puede ver si el motor está girando. Un reinicio corta la tracción.',
    'dangerous.remote': 'Control remoto',
    'dangerous.firmware': 'Carga de firmware',

    // Firmware
    'firmware.title': 'Carga de firmware',
    'firmware.open': 'Abrir el firmware',
    'firmware.dangerTitle': 'Esto puede dejar el vehículo inutilizado',
    'firmware.dangerFile':
        'Use solo un archivo para exactamente este controlador. Uno equivocado puede dejarlo inservible.',
    'firmware.dangerFail':
        'Si la carga del firmware falla, el vehículo no funciona hasta que otra salga bien.',
    'firmware.dangerReady':
        'Cargue la batería, desenchufe el cargador y estacione el vehículo.',
    'firmware.needAdapter':
        'Conéctese primero con Revvia CAN Bridge, un adaptador USB CAN o el adaptador USB azul.',
    'firmware.silent':
        'El controlador no responde. Continúe solo si antes falló una carga de firmware.',
    'firmware.waiting': 'Esperando una respuesta del controlador.',
    'firmware.choose': 'Elegir archivo',
    'firmware.known': 'Versión {version} para "{controller}"',
    'firmware.unknown': 'Firmware desconocido. El archivo no está dañado.',
    'firmware.unknownQuestion':
        'Revvia no conoce este archivo. ¿Está seguro de que es para este controlador?',
    'firmware.silentQuestion':
        'Revvia no puede comprobar qué está conectado. ¿Es el adaptador azul con cinta negra, y es el archivo para este controlador?',
    'firmware.silentQuestionDirect':
        'Revvia no puede comprobar qué está conectado. ¿El archivo es para este controlador?',
    'firmware.start': 'Cargar',
    'firmware.phase.reading': 'Leyendo los ajustes',
    'firmware.phase.storing': 'Enviando el archivo al adaptador',
    'firmware.phase.installing':
        'El adaptador actualiza el controlador. Esto tarda unos 15 segundos. No desenchufe ni apague nada.',
    'firmware.phase.sending':
        'Enviando el archivo al controlador. No desenchufe ni apague nada.',
    'firmware.phase.checking':
        'Esperando al controlador, hasta un minuto. No desenchufe ni apague nada.',
    'firmware.result.cancelled': 'Cancelado. El controlador no se modificó.',
    'firmware.result.notStarted': 'No se cargó nada en el controlador.',
    'firmware.result.same':
        'El controlador responde, y sus ajustes son los mismos.',
    'firmware.result.different':
        'El controlador responde, pero algunos ajustes son distintos. Los de antes están en el archivo que se acaba de guardar.',
    'firmware.result.answers': 'El controlador vuelve a responder.',
    'firmware.result.silent': 'El controlador no responde.',
    'firmware.result.interrupted':
        'La carga del firmware no se completó. Es posible que el controlador ahora no tenga un firmware que funcione.',
    'firmware.confirmed': 'El controlador confirmó el nuevo firmware.',
    'firmware.signals':
        'Solo el adaptador sabe cómo terminó la actualización. Dos pitidos rápidos y una luz verde: funcionó. Tres pitidos y una luz roja que parpadea: falló, así que cargue el archivo otra vez.',
    'firmware.retry':
        'Primero déjelo todo como está hasta que el adaptador pite tres veces, o durante 2 minutos. Puede que siga trabajando. Después apague el vehículo, y vuelva a encenderlo pasados 30 segundos. Desenchufe el adaptador, vuelva a enchufarlo y conéctese. Si el controlador no responde, cargue otra vez el mismo archivo.',
    'firmware.retryDirect':
        'Vuelva a conectarse si la conexión terminó. Después cargue otra vez el mismo archivo. Si el controlador no lo pide, deje el adaptador enchufado, apague el vehículo y vuelva a encenderlo pasados 30 segundos. Después cargue el archivo otra vez. Si Revvia no puede conectarse, apague el vehículo, inicie la conexión y encienda el vehículo cuando Revvia se lo pida.',
    'firmware.again': 'Volver',
    'problem.firmwareFile':
        'Esto no es firmware para un controlador con bus CAN, o el archivo está dañado.',
    'problem.firmwareChannel':
        'El controlador usa otro canal CAN. Muévalo primero al canal A.',
    'problem.firmwareAdapter':
        'Este adaptador no puede cargar firmware. Use Revvia CAN Bridge, un adaptador USB CAN o el adaptador USB azul.',
    'problem.firmwareRefused':
        'El adaptador no aceptó el archivo. Vuelva a enchufarlo, conéctese e inténtelo de nuevo.',
    'problem.firmwareBusy':
        'El adaptador no responde. Puede que siga trabajando, así que espere 2 minutos. Después vuelva a enchufarlo, conéctese e inténtelo de nuevo.',
    'problem.firmwareNotSent':
        'No se envió nada al controlador. Desconecte los demás adaptadores, vuelva a conectarse e inténtelo de nuevo.',
    'problem.firmwareNoStart': 'El controlador no pide el archivo.',
    'problem.firmwareStopped': 'El controlador no aceptó el archivo completo.',
    'problem.firmwareUnsure':
        'El adaptador no confirmó el archivo completo. Cárguelo otra vez, a menos que el adaptador haya dado dos pitidos rápidos.',

    // Ending the factory mode
    'unlock.title': 'Desbloquear el controlador',
    'unlock.intro':
        'Este controlador está en el modo de fábrica, con el número 15 como marca del vehículo. Muchos llaman a esto un "busbar limit" bloqueado. No almacena ninguno de los ajustes que usted escribe, así que después de un reinicio vuelven los antiguos.',
    'unlock.what':
        'Desbloquearlo termina con eso. La marca del vehículo pasa a ser "Común", y los demás ajustes se vuelven a escribir tal como se leyeron. Revvia escribe unas cuantas veces, y reinicia el controlador después de cada una. Esto tarda aproximadamente un minuto.',
    'unlock.limitRisk':
        'El controlador también recibe un nuevo valor máximo que se puede ajustar para "Límite de corriente del modo sport" y "Límite de corriente de carga". Demasiada corriente puede dañar la batería, los cables y el controlador, o provocar un incendio.',
    'unlock.others':
        'Para "Límite de sobrevoltaje", "Límite de corriente de fase" y "Debilitamiento de campo del modo sport", el valor máximo que se puede ajustar pasa a ser el actual.',
    'unlock.limit': 'Nueva corriente máxima (A)',
    'unlock.range': '{min} a {max} A',
    'unlock.start': 'Desbloquear',
    'unlock.question':
        '¿Desbloquear este controlador y permitir hasta {limit} A?',
    'unlock.keep':
        'No apague el vehículo, no toque el acelerador ni cierre esta página.',
    'unlock.step.limits': 'Paso 1 de 3: límites nuevos',
    'unlock.step.brand': 'Paso 2 de 3: nueva marca del vehículo',
    'unlock.step.brandAgain':
        'Paso 2 de 3: nueva marca del vehículo, una vez más',
    'unlock.step.undervoltage': 'Paso 3 de 3: terminando el modo de fábrica',
    'unlock.step.restore': 'Restableciendo el límite de subvoltaje anterior',
    'unlock.result.unlocked':
        'El controlador está desbloqueado y vuelve a almacenar ajustes. Los límites de la corriente siguen como antes. Ahora puede cambiarlos.',
    'unlock.result.locked':
        'El controlador sigue bloqueado. Sus ajustes son los mismos que antes.',
    'unlock.result.notRestarted':
        'Nada muestra que el controlador se haya reiniciado, así que Revvia se detuvo. Apague y encienda el vehículo, y vuelva a conectar. Después compare en la página para escribir.',
    'unlock.result.different':
        'El controlador no tiene los ajustes que debería tener. No use el vehículo hasta que sean correctos. La página para escribir muestra qué es diferente.',
    'unlock.result.failed':
        'El desbloqueo se detuvo antes de terminar. Apague y encienda el vehículo, vuelva a conectar y compare en la página para escribir. Después puede intentarlo de nuevo.',
    'unlock.result.notStarted': 'No se envió nada al controlador.',
    'unlock.result.unstored':
        'El controlador sigue bloqueado. Después del reinicio, tiene ajustes diferentes a los de antes. Quizás nunca almacenó los de antes. No use el vehículo hasta que los ajustes sean correctos. Después puede intentarlo de nuevo.',
    'unlock.undervoltageRisk':
        'No use el vehículo antes de haber comparado. Puede que el límite de subvoltaje sea de 2.1 V, que apenas protege la batería.',
    'unlock.showWrite': 'Abrir la página para escribir',
    'unlock.cannot.notLocked':
        'Este controlador no está bloqueado. Su número de marca del vehículo no es 15.',
    'unlock.cannot.fault':
        'El controlador informa de un fallo en sí mismo o en su memoria, o de que el motor giró cuando no debía. Revvia no lo desbloquea con ese fallo.',
    'unlock.cannot.edits': 'Primero deshaga sus cambios.',
    'unlock.cannot.learning':
        'Un puerto está configurado para autoaprendizaje, así que el motor puede girar por sí solo en un reinicio. Revvia no desbloquea un controlador así.',
    'unlock.cannot.restart':
        'Puede que el controlador muestre ajustes que no almacenó. Apague y encienda el vehículo, y vuelva a conectar. Si se escribió algo con Revvia, compárelo primero en la página para escribir. Si este mensaje se mantiene, puede que el controlador tenga un fallo. Revvia no puede desbloquearlo con ese fallo.',
    'unlock.cannot.which':
        'Primero indique en la página para escribir si este es el controlador en el que se escribió antes.',
    'unlock.cannot.unusual':
        'Desbloquearlo podría cambiar un ajuste: una corriente o un voltaje es muy alto, o el límite de subvoltaje es de 2.1 V.',
    'problem.unlockLimit': 'Introduzca un número entero de {min} a {max}.',
    'problem.unlockRefused':
        'El controlador no está como estaba antes, así que Revvia se detuvo.',
    'problem.unlockFault':
        'El controlador informa de un fallo en sí mismo o en su memoria, o de que el motor giró cuando no debía. Por eso Revvia se detuvo.',

    'remote.title': 'Control remoto',
    'remote.open': 'Abrir el control remoto',
    'remote.dangerTitle': 'El motor girará',
    'remote.dangerWheel':
        'Ponga el vehículo sobre un soporte, con las ruedas motrices levantadas del suelo.',
    'remote.dangerSwitch':
        'Mantenga el interruptor del vehículo al alcance de la mano. Es la única parada que siempre funciona.',
    'remote.dangerIgnored':
        'Mientras tanto, estacionamiento, acelerador, frenos y caballete lateral no hacen nada.',
    'remote.confirm':
        'El vehículo está sobre un soporte, con las ruedas motrices levantadas del suelo, y puedo alcanzar el interruptor.',
    'remote.level': 'Acelerador máximo',
    'remote.percent': '{percent} %',
    'remote.offline': 'Primero conéctese al controlador.',
    'remote.start': 'Tomar el control',
    'remote.stop': 'PARAR',
    'remote.forward': 'Mantener para avanzar',
    'remote.reverse': 'Mantener para ir atrás',
    'remote.stillTurning':
        'El motor todavía gira. Espere hasta que esté parado, y vuelva a pulsar.',
    'remote.throttle': 'Acelerador',
    'remote.phase.reading': 'Leyendo los ajustes',
    'remote.phase.watching': 'Comprobando que el motor está parado',
    'remote.phase.taking': 'Tomando el control',
    'remote.phase.ready':
        'Listo. Mantenga pulsado un botón para girar el motor.',
    'remote.phase.running':
        'En marcha. Deje de pulsar para soltar el acelerador.',
    'remote.phase.stopping': 'Devolviendo el control',
    'remote.phase.coasting': 'Esperando hasta que el motor esté parado',
    'remote.mayTurn': 'Puede que el motor todavía gire. Apague el vehículo.',
    'remote.oldFault':
        '"Error del acelerador" es normal después del control remoto. Desaparece cuando circula o reinicia el vehículo.',
    'remote.gear':
        'La marcha es ahora Media. Vuelva a elegir la suya antes de circular.',
    'remote.again': 'Empezar de nuevo',
    'remote.ended': 'Usted lo detuvo. El vehículo vuelve a tener el control.',
    'remote.reason.answer': 'Detenido: el controlador no respondió.',
    'remote.reason.battery':
        'El voltaje de la batería de {voltage} V está fuera de los límites del controlador.',
    'remote.reason.calibration':
        'La calibración del voltaje o de la corriente en el controlador es inusual, así que el control remoto no es seguro.',
    'remote.reason.current':
        'Detenido: {current} A es demasiado para un motor sin carga. Compruebe que nada lo bloquea.',
    'remote.reason.fault': 'El controlador informa de: {faults}',
    'remote.reason.hidden': 'Detenido: la app ya no estaba en la pantalla.',
    'remote.reason.idle': 'Detenido: no se usó ningún botón durante un minuto.',
    'remote.reason.left': 'Detenido: usted salió de la página.',
    'remote.reason.lost':
        'La conexión falló, u otra pestaña la usa. El controlador se detiene por sí solo medio segundo después del último mensaje.',
    'remote.reason.moving':
        'El motor gira a {rpm} RPM. Espere hasta que esté parado.',
    'remote.reason.brake':
        'El freno está activado. Suéltelo, y empiece de nuevo.',
    'remote.reason.notTaken':
        'El controlador siguió en estacionamiento y no aceptó el control remoto.',
    'remote.reason.otherButton': 'Detenido: se pulsaron ambos sentidos.',
    'remote.reason.paused':
        'Detenido: el navegador pausó la app durante {ms} ms. Cierre otras apps e inténtelo de nuevo.',
    'remote.reason.speed':
        'Detenido: {rpm} RPM es más de lo esperado para este valor del acelerador.',
    'remote.reason.throttle':
        'Los voltajes del acelerador en el controlador no concuerdan entre sí. Compruébelos primero.',
    'remote.reason.unread':
        'Los ajustes se leyeron dos veces, y no fueron los mismos. Inténtelo de nuevo.',
    'throttle.title': 'Calibración del acelerador',
    'throttle.open': 'Comparar con el acelerador real',
    'throttle.how': 'Cómo medir',
    'throttle.measure': 'Medir',
    'throttle.safety':
        'Ponga el vehículo sobre un soporte, con las ruedas motrices levantadas del suelo. Sin estacionamiento, el motor gira a toda velocidad cuando abre el acelerador.',
    'throttle.wires':
        'Toque solo los cables finos del acelerador, y nunca conecte dos de ellos entre sí. Los gruesos llevan el voltaje peligroso de la batería.',
    'throttle.stepStand':
        'Encienda el vehículo, y déjelo en estacionamiento si lo tiene.',
    'throttle.stepProbe':
        'Multímetro: voltios CC, cable rojo en la toma para V, no para A. Punta negra en el cable de masa, por detrás del conector.',
    'throttle.stepSupply':
        'Punta roja en el cable de alimentación: a menudo cerca de 5 V.',
    'throttle.stepClosed':
        'Punta roja en el cable de señal, con el acelerador suelto. Tres lecturas: después de cerrarlo despacio, después de dejar que se cierre de golpe, y mientras mueve su cable.',
    'throttle.stepOpen':
        'Abra el acelerador despacio hasta el final, solo un momento. Tres lecturas.',
    'throttle.closed': 'Cerrado',
    'throttle.opened': 'A fondo',
    'throttle.reading': 'Lectura {number}, en V',
    'throttle.supply': 'Cable de alimentación, en V',
    'throttle.needed':
        'Introduzca la alimentación, al menos dos lecturas del acelerador cerrado y una del acelerador abierto.',
    'throttle.spread':
        'Las lecturas de la misma posición están muy alejadas entre sí. Puede que el acelerador se atasque, o que un contacto esté mal. Arréglelo antes de cambiar ajustes.',
    'throttle.result': 'Comparar',
    'throttle.noSettings':
        'Conéctese al controlador o abra un archivo para comparar.',
    'throttle.now': 'Ahora {value}.',
    'throttle.suggested': 'Sugerido: {value}',
    'throttle.allFit':
        'Los ajustes corresponden a su acelerador. No hace falta ningún cambio.',
    'throttle.someWrong':
        'Ajustes que no corresponden a su acelerador: {count}',
    'throttle.use': 'Usar los valores sugeridos',
    'throttle.verdict.close': 'Demasiado cerca del ajuste contiguo.',
    'throttle.verdict.creeps':
        'Demasiado bajo: el motor puede girar por sí solo.',
    'throttle.verdict.early': 'Bajo: el acelerador a fondo llega pronto.',
    'throttle.verdict.faults': 'El uso normal causa un fallo del acelerador.',
    'throttle.verdict.fits': 'Correcto.',
    'throttle.verdict.late':
        'Alto: la primera parte del acelerador no hace nada.',
    'throttle.verdict.never':
        'Demasiado alto: no siempre se alcanza el acelerador a fondo.',
    'throttle.verdict.tight': 'Funciona, pero muy justo.',
    'throttle.verdict.unnoticed':
        'Puede que no se detecte un cable roto o un cortocircuito.',
    'throttle.problem.highOpen':
        'Acelerador abierto: demasiado cerca del voltaje de alimentación para detectar un cortocircuito. Vuelva a medir, y compruebe el acelerador.',
    'throttle.problem.lowClosed':
        'Acelerador cerrado: demasiado cerca de 0 V para detectar un cable roto. Vuelva a medir, y compruebe el acelerador.',
    'throttle.problem.number': 'Introduzca números como 1.25.',
    'throttle.problem.range':
        'El acelerador cerrado y el abierto están demasiado cerca entre sí para unos ajustes seguros. Vuelva a medir, y compruebe el acelerador.',
    'throttle.problem.swapped':
        'El voltaje debe subir cuando se abre el acelerador. Vuelva a medir, y no se limite a intercambiar los números. Si de verdad baja, no use estos ajustes: el motor podría arrancar a toda potencia.',
    'throttle.problem.voltage':
        'Estos voltajes no son posibles para un acelerador. La alimentación es de 3 a 5.5 V, y la señal es más baja.',
};
