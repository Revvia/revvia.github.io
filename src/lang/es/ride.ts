import { html } from 'fudgel';
import type { LanguageData } from '../../i18n/languages';

// The Spanish texts of en-us-ride.ts, in the same order
export const esRide: LanguageData = {
    'ride.page': 'Recorrido',
    'tab.speedometer': 'Velocímetro',
    'tab.rides': 'Recorridos',

    // GPS
    'gps.title': 'Velocidad por GPS',
    'gps.explainHtml': html`
        <p>
            Velocidad, distancia y altitud. Su posición solo se almacena en los
            recorridos que usted graba, en este dispositivo, y nunca se sube.
        </p>
    `,
    'gps.turnOn': 'Activar GPS',
    'gps.turnOff': 'Desactivar GPS',
    'gps.signal.checking': 'Comprobando el GPS',
    'gps.signal.denied':
        'El navegador bloquea la ubicación. Permítala para este sitio en los ajustes del navegador, y compruebe que la ubicación está activada.',
    'gps.signal.good': 'Señal GPS buena',
    'gps.signal.lost': 'Sin señal GPS',
    'gps.signal.off': 'El GPS está desactivado',
    'gps.signal.unsupported':
        'Este navegador no tiene ubicación para páginas web.',
    'gps.signal.waiting': 'Esperando al GPS. Funciona mejor al aire libre.',
    'gps.signal.weak': 'Señal GPS débil',
    'gps.accuracy': 'posición ± {accuracy}',
    'gps.derived':
        'Calculada a partir de las posiciones: algunos segundos de retraso y menos exacta.',
    'gps.retry': 'Intentar de nuevo',
    'gps.unknownSpeed': 'Velocidad desconocida',
    'gps.notice':
        'Mire la carretera, no esto. No toque nada durante la marcha. Esto no reemplaza el velocímetro del vehículo.',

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
    'ride.nothing.lost':
        'Todavía no se graba nada: sin señal GPS y sin controlador.',
    'ride.nothing.waiting':
        'Todavía no se graba nada: sin señal GPS y sin controlador.',
    'ride.lost':
        'Ahora no se graba nada. El recorrido continuará cuando vuelva el controlador o el GPS.',
    'ride.lost.controller':
        'El controlador ya no está conectado. Solo se graba el GPS hasta que vuelva a conectarlo.',
    'ride.noSignal':
        'Sin señal GPS, así que solo se graba el controlador, sin velocidad, distancia ni altitud.',
    'ride.onlyGps':
        'Sin el controlador, solo se graba el GPS, con sus posiciones. Se quedan en este dispositivo.',
    'ride.withGps':
        'Un recorrido también tiene sus posiciones. Se quedan en este dispositivo.',
    'ride.onlyController':
        'Para velocidad, distancia y altitud, active el GPS en la pestaña "Velocímetro".',
    'ride.keepOpen': 'Mantenga Revvia abierta y en primer plano.',
    'ride.empty':
        'No había nada que grabar, así que no se almacenó ningún recorrido.',
    'ride.bar': 'Grabando un recorrido',
    'ride.bar.cutOff': 'El último recorrido quedó cortado.',
    'ride.bar.problem': 'Hubo un problema con un recorrido.',
    'ride.cutOffNews':
        'El último recorrido quedó cortado, porque la página se cerró o se volvió a cargar. Todo hasta ese momento está almacenado.',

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
    'ride.notePlaceholder': '¿Qué tuvo de especial?',
    'ride.warning.cutOff':
        'Falta el final, porque la página se cerró o no se pudo almacenar nada más.',
    'ride.warning.hiddenOnce':
        'Hay un hueco, porque Revvia estuvo una vez en segundo plano.',
    'ride.warning.hidden':
        'Hay huecos, porque Revvia estuvo {count} veces en segundo plano.',
    'ride.warning.clock':
        'Se cambió el reloj de este dispositivo, o el dispositivo entró en reposo. Las horas y la duración pueden ser incorrectas.',
    'ride.warning.distance':
        'La distancia solo cuenta {known} de {all}. El resto no tenía una buena señal GPS.',
    'ride.warning.noDistance':
        'No se conoce la distancia. El GPS dio muy pocas posiciones, o sin suficiente exactitud o sin velocidad.',
    'ride.warning.calculated':
        'Este dispositivo no dio todas las velocidades, así que se calcularon a partir de las posiciones. Eso es demasiado inexacto para la velocidad más alta.',
    'ride.warning.energy':
        'La energía solo cuenta {known} de {all}. El resto no tenía datos del controlador.',
    'ride.warning.noEnergy':
        'No se conoce la energía, porque el controlador dio valores con muy poca frecuencia.',
    'ride.warning.settings':
        'Los ajustes o el controlador cambiaron durante este recorrido.',
    'ride.warning.noHills':
        'Este archivo se guardó sin cuestas, así que no hay altitud. Quien lo guardó puede incluirlas.',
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
    'ride.help.energy':
        'Voltaje de la batería por corriente de la batería, sumado. La corriente negativa probablemente carga la batería, pero nadie lo ha confirmado todavía. Los valores por cada {distance} necesitan al menos 500 m (0,3 mi) con GPS y controlador.',
    'ride.help.heat':
        'Límites: donde el controlador empieza a reducir la potencia. Si aquí no hay ninguno, es que los ajustes no se leyeron.',
    'ride.help.rpm':
        'De partes con una velocidad constante de al menos 20 km/h (12 mph) y buen GPS. Para comprobar la pantalla, divida la velocidad del motor (RPM) por la velocidad que muestra en el mismo momento. Si el resultado es menor que el número de aquí, la pantalla muestra demasiado. Nunca lea números mientras conduce. Deje que lo haga un pasajero o una cámara.',
    'ride.help.rpmMissing':
        'No hay suficientes datos: necesita el controlador, buen GPS y al menos 5 partes de 5 segundos a una velocidad constante de 20 km/h (12 mph) o más.',
    'ride.help.hills':
        'La altitud de un teléfono a menudo tiene un error de 10 m (33 ft). El primer número solo tiene cuestas de al menos {threshold}, el segundo cada cambio pequeño, también los errores. El valor real está muy probablemente entre ambos. Pueden faltar cuestas muy cortas, y las de los primeros 2 minutos o de después de perderse la señal. La energía es solo peso por altura. La batería da más, por las pérdidas. Bajar también mueve el vehículo, así que no reste esto de la energía usada.',
    'ride.help.hillsMissing':
        'No hay suficientes datos: necesita buen GPS con altitudes durante casi todo el recorrido, y al menos 500 m (0,3 mi).',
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
    'ride.placesHelp':
        'Comparta este archivo solo con personas de confianza. La velocidad, la distancia y sobre todo las cuestas pueden mostrar dónde vive, y las posiciones lo muestran directamente. También tiene su nota, el peso, la potencia y los ajustes. Para una copia de seguridad, incluya ambas.',
    'ride.save': 'Guardar archivo de recorrido',

    // Comparing
    'ride.compare': 'Comparar',
    'ride.compareFair':
        'Compare solo recorridos de la misma ruta, con un tiempo meteorológico similar y con un controlador igual de caliente al inicio.',
    'ride.compareMissing':
        '"-" significa desconocido. La energía de las cuestas necesita el peso, que puede introducir en la página de cada recorrido.',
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
