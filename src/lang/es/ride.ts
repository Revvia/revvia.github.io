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
            Esto usa el GPS de su teléfono o computadora para medir la
            velocidad, la distancia y la altitud. Funciona con o sin
            controlador. A continuación, su navegador le pide permiso.
        </p>
        <ul>
            <li>
                Su posición solo se almacena en los recorridos que usted graba,
                en este dispositivo. Revvia nunca la sube, y no hay ningún mapa.
            </li>
            <li>
                Cuando guarda un recorrido como archivo para compartirlo, las
                posiciones y las cuestas se omiten, a menos que elija
                incluirlas.
            </li>
            <li>
                El GPS solo se usa mientras el velocímetro está abierto o se
                graba un recorrido. Puede volver a desactivarlo aquí.
            </li>
        </ul>
    `,
    'gps.turnOn': 'Activar GPS',
    'gps.turnOff': 'Desactivar GPS',
    'gps.signal.checking': 'Comprobando el GPS',
    'gps.signal.denied':
        'El navegador no permite que Revvia use la ubicación. Permítala para este sitio en los ajustes del navegador, y compruebe que la ubicación está activada.',
    'gps.signal.good': 'Señal GPS buena',
    'gps.signal.lost': 'Sin señal GPS',
    'gps.signal.off': 'El GPS está desactivado',
    'gps.signal.unsupported':
        'Este navegador no tiene ubicación para páginas web.',
    'gps.signal.waiting': 'Esperando al GPS. Funciona mejor al aire libre.',
    'gps.signal.weak': 'Señal GPS débil',
    'gps.accuracy': 'posición ± {accuracy}',
    'gps.derived':
        'Este dispositivo no da la velocidad, así que se calcula a partir de las posiciones. Llega con algunos segundos de retraso y es menos exacta.',
    'gps.retry': 'Intentar de nuevo',
    'gps.unknownSpeed': 'Velocidad desconocida',
    'gps.notice':
        'Mire la carretera, no esto. Inicie antes de circular y no toque nada durante la marcha. Esto no reemplaza el velocímetro del vehículo.',
    'gps.units': 'Las unidades se pueden cambiar en "Ajustes de la app".',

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
        'Todavía no se graba nada. El GPS no tiene señal, y el controlador no está conectado.',
    'ride.nothing.waiting':
        'Todavía no se graba nada. El GPS no tiene señal, y el controlador no está conectado.',
    'ride.lost':
        'En este momento no se graba nada. El recorrido continuará cuando vuelva el controlador o el GPS.',
    'ride.lost.controller':
        'El controlador ya no está conectado. Solo se graba el GPS hasta que vuelva a conectarlo.',
    'ride.noSignal':
        'El GPS no tiene señal, así que no hay velocidad, distancia ni altitud hasta que vuelva. El controlador se graba.',
    'ride.onlyGps':
        'El controlador no está conectado, así que solo se graba el GPS, con sus posiciones. Se quedan en este dispositivo. El controlador se añade cuando usted se conecta.',
    'ride.withGps':
        'El GPS está activado, así que un recorrido también tiene sus posiciones. Se quedan en este dispositivo.',
    'ride.onlyController':
        'Sin GPS, no hay velocidad, distancia ni altitud. Puede activarlo en la pestaña "Velocímetro".',
    'ride.keepOpen':
        'Mantenga Revvia abierta y en primer plano. Los navegadores no dan datos a páginas ocultas.',
    'ride.empty':
        'No había nada que grabar, así que no se almacenó ningún recorrido.',
    'ride.bar': 'Grabando un recorrido',
    'ride.bar.cutOff': 'El último recorrido quedó cortado.',
    'ride.bar.problem': 'Hubo un problema con un recorrido.',
    'ride.cutOffNews':
        'El último recorrido quedó cortado, porque la página se cerró o se volvió a cargar. Todo hasta ese momento está almacenado. Ahora no se graba nada. Inicie un recorrido nuevo para continuar.',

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
    'ride.notePlaceholder':
        '¿Qué tuvo de especial? Por ejemplo, un ajuste cambiado',
    'ride.warning.cutOff':
        'Falta el final, porque la página se cerró o no se pudo almacenar nada más.',
    'ride.warning.hiddenOnce':
        'Revvia estuvo una vez en segundo plano. Hay un hueco, porque los navegadores detienen entonces los datos.',
    'ride.warning.hidden':
        'Revvia estuvo {count} veces en segundo plano. Hay huecos, porque los navegadores detienen entonces los datos.',
    'ride.warning.clock':
        'Se cambió el reloj de este dispositivo, o el dispositivo entró en reposo. Las horas y la duración pueden ser incorrectas.',
    'ride.warning.distance':
        'La distancia solo se conoce para {known} de {all}. El resto no tenía una buena señal GPS y no se cuenta.',
    'ride.warning.noDistance':
        'No se conoce la distancia. El GPS dio posiciones, pero con muy poca frecuencia, sin suficiente exactitud o sin velocidad.',
    'ride.warning.calculated':
        'Se calcularon velocidades a partir de las posiciones, porque este dispositivo no las dio todas. La velocidad más alta sería demasiado inexacta, así que falta.',
    'ride.warning.energy':
        'La energía solo se conoce para {known} de {all}. El resto no tenía datos del controlador y no se cuenta.',
    'ride.warning.noEnergy':
        'No se conoce la energía. El controlador dio valores, pero con muy poca frecuencia.',
    'ride.warning.settings':
        'Los ajustes o el controlador cambiaron durante este recorrido.',
    'ride.warning.noHills':
        'Las cuestas se omitieron al guardar este archivo, así que no hay altitud. Quien lo guardó puede incluirlas.',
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
        'Voltaje de la batería por corriente de la batería, sumado. La corriente negativa probablemente carga la batería, porque el ejemplo de la documentación del protocolo la tiene junto con "Regen". Nadie lo ha confirmado todavía en un vehículo. Los valores por cada {distance} necesitan al menos 500 m (0,3 mi) con GPS y controlador a la vez.',
    'ride.help.heat':
        'Los límites son los de los ajustes del controlador, donde empieza a reducir la potencia. Si aquí no hay límites, es que los ajustes no se leyeron.',
    'ride.help.rpm':
        'De partes del recorrido con una velocidad constante de al menos 20 km/h (12 mph) y una buena señal GPS. Para comprobar la pantalla: divida la velocidad del motor (RPM) por la velocidad de la pantalla en el mismo momento. Si el resultado es menor que el número de aquí, la pantalla muestra demasiado. Nunca lea números mientras conduce. Deje que lo haga un pasajero, o que una cámara filme ambos.',
    'ride.help.rpmMissing':
        'Esto necesita al menos 5 partes de 5 segundos con una velocidad constante de al menos 20 km/h (12 mph), una buena señal GPS y el controlador.',
    'ride.help.hills':
        'La altitud de un teléfono a menudo tiene un error de 10 m (33 ft), y el error cambia lentamente, lo que parece cuestas. Por eso un teléfono no puede mostrar cuestas pequeñas. El primer número solo tiene cuestas de al menos {threshold}. El segundo tiene cada cambio pequeño, también los errores. El valor real está muy probablemente entre ambos, pero las cuestas muy cortas pueden faltar en los dos. Las primeras altitudes de un recorrido a menudo son incorrectas, y también las primeras después de perderse la señal. Por eso una cuesta que solo está en los 2 minutos siguientes no cuenta. Cuando los dos números están demasiado alejados, o no hay ninguna cuesta grande, no hay número. La energía es solo peso por altura. La batería da más que eso, porque una parte se pierde como calor. Bajar también mueve el vehículo, así que no reste esto de la energía usada para comparar recorridos.',
    'ride.help.hillsMissing':
        'Esto necesita altitudes y una buena señal GPS durante casi todo el recorrido, y al menos 500 m (0,3 mi). Cuando el teléfono repite la misma altitud durante más de un minuto de marcha, no se usa.',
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
    'ride.fileHelp':
        'Para una copia de seguridad, otro dispositivo o alguien que le ayude, incluida una IA. El archivo siempre tiene todos los demás valores, su nota, el peso, la fecha y la hora, y los ajustes del controlador. Las posiciones, las altitudes y cuánto subió y bajó solo están en él cuando las elige abajo. La hora del nombre del archivo es UTC, así que no muestra su zona horaria. No se sube nada.',
    'ride.includeHills': 'Incluir cuestas',
    'ride.includePositions': 'Incluir posiciones',
    'ride.placesHelp':
        'Comparta este archivo solo con personas de confianza. Siempre tiene su nota, el peso, la velocidad, la distancia y, con el controlador, la potencia. La potencia también muestra de forma aproximada dónde había subidas. Con un mapa, a veces un programa puede deducir su ruta a partir de estos datos, y por tanto dónde vive. Con las cuestas, eso es mucho más fácil. Las posiciones lo muestran directamente. Para una copia de seguridad, incluya ambas.',
    'ride.save': 'Guardar archivo de recorrido',

    // Comparing
    'ride.compare': 'Comparar',
    'ride.compareHelp':
        'Muestra otro recorrido junto a este, y qué es diferente en los ajustes.',
    'ride.compareFair':
        'Compare recorridos de la misma ruta, con un tiempo meteorológico similar y con un controlador igual de caliente al inicio. De lo contrario, el calor y la energía varían sin ningún cambio de los ajustes.',
    'ride.compareMissing':
        '"-" significa que esto no se conoce para el recorrido. La energía de las cuestas necesita el peso, que puede introducir en la página de cada recorrido.',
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
