import type { LanguageData } from '../../i18n/languages';

// The Spanish texts of en-us-ride.ts, in the same order
export const esRide: LanguageData = {
    'ride.page': 'Recorrido',
    'tab.speedometer': 'Velocímetro',
    'tab.rides': 'Recorridos',

    // GPS
    'gps.title': 'Velocidad por GPS',
    'gps.turnOn': 'Activar GPS',
    'gps.turnOff': 'Desactivar GPS',
    'gps.signal.checking': 'Comprobando el GPS',
    'gps.signal.good': 'Señal GPS buena',
    'gps.signal.lost': 'Sin señal GPS',
    'gps.signal.off': 'El GPS está desactivado',
    'gps.signal.unsupported':
        'Este navegador no tiene ubicación para páginas web.',
    'gps.signal.waiting': 'Esperando al GPS. Funciona mejor al aire libre.',
    'gps.signal.weak': 'Señal GPS débil',
    'gps.accuracy': 'posición ± {accuracy}',
    'gps.retry': 'Intentar de nuevo',
    'gps.unknownSpeed': 'Velocidad desconocida',

    // Recording
    'ride.start': 'Iniciar recorrido',
    'ride.stop': 'Detener recorrido',
    'ride.stopQuestion': '¿Terminar este recorrido? Todavía se está grabando.',
    'ride.keep': 'Seguir grabando',
    'ride.stopStore': 'Detener y almacenar',
    'ride.stopping': 'Almacenando el recorrido',
    'ride.stored': 'El recorrido está almacenado en este dispositivo.',
    'ride.showStored': 'Mostrar este recorrido',
    'ride.time': 'Tiempo',
    'ride.distance': 'Distancia',
    'ride.energy': 'Energía usada',
    'ride.nothing':
        'Todavía no hay nada que grabar. Conecte el controlador, o active el GPS en la pestaña "Velocímetro".',
    'ride.nothing.denied':
        'Todavía no hay nada que grabar. Conecte el controlador, o permita la ubicación para este sitio.',
    'ride.nothing.unsupported':
        'Todavía no hay nada que grabar. Conecte el controlador.',
    'ride.lost.controller':
        'El controlador ya no está conectado. Solo se graba el GPS hasta que vuelva a conectarlo.',
    'ride.empty':
        'No había nada que grabar, así que no se almacenó ningún recorrido.',
    'ride.bar': 'Grabando un recorrido',
    'ride.bar.cutOff': 'El último recorrido quedó cortado.',
    'ride.bar.problem': 'Hubo un problema con un recorrido.',

    // List
    'ride.list': 'Recorridos en este dispositivo',
    'ride.none': 'Todavía no hay recorridos.',
    'ride.title': '{date}, {time}',
    'ride.noGps': 'sin GPS',
    'ride.distanceUnknown': 'distancia desconocida',
    'ride.noController': 'sin controlador',
    'ride.energyUnknown': 'energía desconocida',
    'ride.imported': 'de un archivo',
    'ride.cutOff': 'falta el final',
    'ride.inOtherTab': 'Se está grabando o abriendo en otra pestaña',
    'ride.open': 'Mostrar',
    'ride.openNamed': 'Mostrar el recorrido: {title}',
    'ride.openFile': 'Abrir archivo de recorrido',
    'ride.opening':
        'Abriendo el archivo. Un recorrido largo puede tardar un momento.',
    'ride.space':
        'Los recorridos usan unos {used}. Hay espacio para unos {left} más.',
    'ride.spaceUnknown': 'Los recorridos usan unos {used}.',
    'ride.delete': 'Eliminar recorrido',
    'ride.deleteQuestion':
        '¿Eliminar este recorrido de este dispositivo? Esto no se puede deshacer. Los archivos que guardó se conservan.',
    'ride.notExported': 'No está en un archivo, o se cambió desde entonces',

    // One ride
    'ride.back': 'Todos los recorridos',
    'ride.loading': 'Cargando el recorrido',
    'ride.note': 'Nota',
    'ride.warning.cutOff':
        'Falta el final, porque la página se cerró o no se pudo almacenar nada más.',
    'ride.warning.clock':
        'Se cambió el reloj de este dispositivo, o el dispositivo entró en reposo. Las horas y la duración pueden ser incorrectas.',
    'ride.warning.settings':
        'Los ajustes o el controlador cambiaron durante este recorrido.',
    'ride.group.ride': 'Recorrido',
    'ride.group.energy': 'Energía de la batería',
    'ride.group.heat': 'Calor',
    'ride.group.rpm': 'Velocidad del motor y velocidad GPS',
    'ride.group.hills': 'Cuestas (estimación)',
    'ride.number.duration': 'Duración',
    'ride.number.distance': 'Distancia',
    'ride.number.averageSpeed': 'Velocidad media',
    'ride.number.highestSpeed': 'Velocidad más alta',
    'ride.number.positive': 'Usada (corriente positiva)',
    'ride.number.positivePer': 'Usada por cada {distance}',
    'ride.number.negative': 'Recuperada (corriente negativa)',
    'ride.number.negativePer': 'Recuperada por cada {distance}',
    'ride.number.controllerTempHighest': 'Controlador, máxima',
    'ride.number.controllerTempLimit': 'Controlador, límite',
    'ride.number.controllerTempNear':
        'Controlador, tiempo a menos de {margin} del límite',
    'ride.number.controllerTempOver':
        'Controlador, tiempo en el límite o por encima',
    'ride.number.motorTempHighest': 'Motor, máxima',
    'ride.number.motorTempLimit': 'Motor, primer límite',
    'ride.number.motorTempNear': 'Motor, tiempo a menos de {margin} del límite',
    'ride.number.motorTempOver': 'Motor, tiempo en el límite o por encima',
    'ride.number.rpmPerKmh': 'RPM por cada km/h',
    'ride.number.rpmPerMph': 'RPM por cada mph',
    'ride.number.rpmSpread': 'Rango habitual, por cada {speed}',
    'ride.number.speedAt': 'Velocidad a 1000 RPM',
    'ride.number.climb': 'Subida',
    'ride.number.descent': 'Bajada',
    'ride.number.lift': 'Energía para subir',
    'ride.number.drop': 'Energía liberada al bajar',
    'ride.range': '{low} a {high} {unit}',
    'ride.tooRough': 'Demasiado impreciso para saberlo',
    'ride.weight': 'Peso total en {unit}: vehículo, conductor y carga',
    'ride.weightInvalid': 'Introduzca un peso de {min} a {max} {unit}.',
    'ride.charts': 'Gráficos',
    'ride.axis': 'Gráficos por',
    'ride.axis.time': 'Tiempo',
    'ride.axis.distance': 'Distancia',
    'ride.chartHelp':
        'Señale un gráfico para ver el mismo momento en todos. La altitud se cuenta desde el inicio.',
    'metric.gpsSpeed': 'Velocidad GPS',
    'metric.elevation': 'Cambio de altitud',

    // File
    'ride.file': 'Guardar como archivo',
    'ride.includeHills': 'Incluir cuestas',
    'ride.includePositions': 'Incluir posiciones',
    'ride.save': 'Guardar archivo de recorrido',

    // Comparing
    'ride.compare': 'Comparar',
    'ride.compareWith': 'Otro recorrido',
    'ride.compareNone': 'Para esto se necesita un segundo recorrido.',
    'ride.compareTitle': 'Dos recorridos',
    'ride.compareBack': 'Volver al recorrido',
    'ride.first': 'Primero',
    'ride.second': 'Segundo',
    'ride.value': 'Valor',
    'ride.settings': 'Ajustes diferentes',
    'ride.settingsSame': 'Los ajustes son los mismos.',
    'ride.settingsUnknown':
        'Los ajustes de uno de estos recorridos no se leyeron, así que no se pueden comparar.',
};
