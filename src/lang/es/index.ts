import { html } from 'fudgel';
import type { LanguageData } from '../../i18n/languages';
import { esCapture } from './capture';
import { esController } from './controller';
import { esRide } from './ride';

export { terms } from './terms';

// The Spanish texts of en-us.ts, in the same order
export const strings: LanguageData = {
    ...esCapture,
    ...esController,
    ...esRide,

    // About page
    'about.build': 'Compilado: {date}, con Node.js {node} ({system})',
    'about.changes': 'Cambios en esta versión',
    'about.copied': 'Versión copiada',
    'about.copy': 'Copiar versión',
    'about.html': html`
        <p>
            Revvia es una app gratuita y de código abierto que muestra y cambia
            los ajustes de los controladores de motor Votol, y muestra sus datos
            en vivo. Estos controladores están en motocicletas, scooters, karts
            y otros vehículos eléctricos, como la Sondors Metacycle. Los cambios
            se quedan en la pantalla hasta que los guarde como archivo o los
            escriba en el controlador. Unos ajustes equivocados pueden hacer que
            un vehículo sea peligroso o dañarlo. Se puede usar instalándola o
            sin instalarla. Una vez cargada, también funciona sin conexión.
        </p>
        <p>
            ¿Tiene una sugerencia, un informe de error u otra idea para mejorar
            este software? Vaya a la página del proyecto en
            <a href="https://github.com/Revvia/revvia.github.io/">GitHub</a> y
            cree una incidencia (issue). También puede contactar directamente
            con el autor
            <a href="mailto:fidian@rumkin.com">por correo electrónico</a>.
        </p>
    `,
    'about.notCopied': 'El navegador no permite copiar',
    'about.title': 'Acerca de',
    'about.version': 'Versión {version}',

    // Application-related and global strings
    'app.pageTitle': '{page} - Revvia',
    'app.subtitle': ' - Ajustes y datos en vivo de controladores Votol',
    'app.title': 'Revvia',

    // Connection page
    'connect.bluetooth': 'Adaptador Bluetooth',
    'connect.bluetoothUnsupported':
        'Este navegador no tiene Bluetooth. Use Chrome en Android, o Chrome o Edge en una computadora.',
    'connect.cable': 'Cable USB',
    'connect.cableUnsupported':
        'Este navegador no puede usar cables USB. Use Chrome en Android, o Chrome o Edge en una computadora.',
    'connect.choose':
        'Si el navegador muestra una lista, elija en ella su adaptador.',
    'connect.general':
        'Conecte un adaptador al controlador, encienda el vehículo y elija. Un cable USB es para el bus CAN o para el conector serie, según el cable. Un teléfono con USB-C necesita un adaptador de USB-C a USB-A (OTG) para el cable. El adaptador Bluetooth es solo para vehículos en los que se puede acceder al conector serie del controlador.',
    // Only on iPhones and iPads, when the browser has no Bluetooth
    'connect.iphoneHtml': html`
        <p>
            En un iPhone o iPad, una de estas apps puede añadir Bluetooth. Allí
            solo funcionan los adaptadores Bluetooth, no el cable USB. Nadie ha
            probado todavía Revvia con estas apps. Cuente en
            <a href="https://github.com/Revvia/revvia.github.io/issues"
                >GitHub</a
            >
            cómo le fue.
        </p>
        <ul>
            <li>
                <a href="https://apps.apple.com/us/app/id1492822055">Bluefy</a>,
                un navegador aparte, gratis en la App Store: su política de
                privacidad le permite recopilar ID de dispositivos, datos de uso
                y los nombres de dominio de los sitios web. Como es un navegador
                aparte, solo ve lo que usted abre en él.
            </li>
            <li>
                <a href="https://apps.apple.com/us/app/id6761301368">beacio</a>,
                una extensión para Safari, gratis en la App Store: comunica a su
                fabricante qué sitios web usan Bluetooth, con su dirección IP y
                un ID, y eso no se puede desactivar. Permítala solo para Revvia,
                no para todos los sitios web.
            </li>
        </ul>
        <p>
            Ambas son de otras empresas. Podrían leer lo que Revvia almacena y
            cambiar lo que envía. Los ajustes y recorridos almacenados en un
            navegador no están en el otro. Pruebe a leer los ajustes antes de
            escribir alguno.
        </p>
    `,
    'connect.metacycle':
        'Sondors Metacycle: use el cable USB azul con una banda de cinta negra (CAN). Su conector azul va en su teléfono o computadora. Sus cables necesitan un segundo conector USB para el puerto del compartimento de almacenamiento, vea más abajo. El adaptador Bluetooth habitual no funciona en ese puerto.',
    'connect.otherCable': 'Probar el otro método USB',
    'connect.otherCableHelp':
        'El navegador tiene dos maneras de usar cables USB. Cuál funciona depende del cable y del dispositivo.',
    'connect.show': 'Mostrar ajustes y datos en vivo',
    'connect.title': 'Conexión',
    'connect.wiring': '¿Cómo conecto el adaptador?',
    'connect.wiringBluetooth':
        'Por qué no funciona el adaptador Bluetooth habitual',
    'connect.wiringGuides':
        'Ambas páginas están en el sitio web Metacyclopedia. El puerto USB tiene bus CAN, y el adaptador Bluetooth habitual solo tiene una conexión serie.',
    'connect.wiringCable': 'Cómo cablear el cable USB azul',
    'connect.wiringHelp':
        'Un cable o adaptador sirve para el bus CAN o para el conector serie del controlador, no para ambos. Dónde están depende del vehículo, así que mire su esquema eléctrico. A veces el conector encaja, y a veces hay que fabricar un cable.',
    'connect.wiringMetacycle':
        'El puerto USB está en el compartimento de almacenamiento, donde se puede cargar un teléfono. El conector azul del cable con una banda de cinta negra no va ahí. Va en su teléfono o computadora. El puerto necesita un segundo conector, de un cable de datos USB con conector USB-A: corte su otro extremo, y conecte solo sus dos cables de datos al cable azul como en la guía de abajo. Mantenga los cables rojo y negro separados y aislados. Este segundo conector solo va en el puerto USB de la Metacycle, nunca en una computadora, un teléfono o un cargador.',
    'connect.wiringPort':
        'No puede funcionar cuando solo dos cables van al puerto USB de su Metacycle, porque esos son para la alimentación. Se necesitan cuatro cables.',
    'connect.wiringSafety':
        'Primero apague el vehículo, y fabrique los cables mientras no estén enchufados a nada. Otros cables y conectores del vehículo tienen un voltaje peligroso: de 48 a 96 V, más con la batería llena, y también cuando el vehículo está apagado. No los toque ni los desconecte.',
    'connect.wiringTitle': 'Sondors Metacycle',
    'connect.which': '¿Qué adaptador tengo?',
    'adapter.bluetooth': 'Adaptador Bluetooth',
    'adapter.bluetoothAlt': 'Caja pequeña con un conector',
    'adapter.bluetoothHtml': html`
        <p>La carcasa es negra o blanca. Use "Adaptador Bluetooth".</p>
        <p>
            Se conecta al conector serie del controlador y no tiene bus CAN. Por
            eso no funciona en el puerto USB de una Sondors Metacycle.
        </p>
    `,
    'adapter.can': 'Cable USB a CAN',
    'adapter.canAlt': 'Conector USB azul con cinta negra y un cable',
    'adapter.canHtml': html`
        <p>
            Azul translúcido con una banda de cinta aislante negra. Use "Cable
            USB".
        </p>
        <p>
            Confirmado con EM200-2SP. Debería funcionar con EM50-4, EM80GTSP
            (con CAN), EM100SP, EM150-2SP, EM260SP, SV120 (con CAN).
        </p>
    `,
    'adapter.blue': 'Cable USB a serie azul, sin cinta',
    'adapter.blueAlt': 'Conector USB azul con un cable',
    'adapter.blueHtml': html`
        <p>
            Todavía no es compatible, pero puede probar "Cable USB". No tiene
            bus CAN.
        </p>
        <p>
            Para EM25P, EM30SP, EM50SP LIN, EM50-4 (sin CAN), EM50-6, EM80GTSP
            (sin CAN), SV120 (sin CAN).
        </p>
    `,
    'adapter.black': 'Cable más antiguo, cubierto de cinta negra',
    'adapter.blackAlt': 'Conector USB cubierto de cinta negra con un cable',
    'adapter.blackHtml': html`
        <p>
            Todavía no es compatible, pero puede probar "Cable USB". Debería
            tener bus CAN.
        </p>
        <p>
            Para EM50 (EM50S), EM100 (EM100S), EM100-4P, EM150 (EM150SP), EM200
            (EM200SP).
        </p>
    `,

    // Install
    'installPwa.action': 'Instalar',
    'installPwa.message': 'Instalar en la pantalla de inicio',

    // Choosing a language. The languages have their own names.
    'language.auto': 'Igual que el navegador ({name})',
    'language.failed':
        'No se pudo cargar este idioma. Compruebe la conexión a internet e inténtelo de nuevo.',
    'language.helpHtml': html`
        <p>
            Todos los idiomas excepto el inglés se tradujeron con ayuda de una
            máquina, y ningún hablante nativo los ha comprobado todavía. En caso
            de duda, compare con el texto en inglés. Informe de los errores en
            <a href="https://github.com/Revvia/revvia.github.io/issues"
                >GitHub</a
            >
            o <a href="mailto:fidian@rumkin.com">al autor</a>.
        </p>
    `,
    'language.loading': 'Cargando el idioma ...',
    'language.title': 'Idioma',

    // Menu - Navigation between pages
    'menu.about': 'Acerca de',
    'menu.capture': 'Captura',
    'menu.connect': 'Conexión',
    'menu.controller': 'Controlador',
    'menu.ride': 'Recorrido',
    'menu.settings': 'Ajustes de la app',
    'menu.title': 'Menú',

    // Settings
    'settings.colors': 'Colores',
    'settings.colors.dark': 'Oscuro',
    'settings.colors.light': 'Claro',
    'settings.colors.system': 'Automático',
    'settings.colorsHelp':
        '"Automático" sigue al teléfono o a la computadora. "Claro" se lee mejor al sol.',
    'settings.speed': 'Velocidad y distancia',
    'settings.speedHelp':
        'Para la velocidad GPS y los recorridos, con km, m y kg, o millas, pies y libras.',
    'settings.temperature': 'Temperatura',
    'settings.temperatureHelp':
        'Para los datos en vivo, los gráficos, los límites y los datos en vivo guardados. Los archivos de ajustes siempre quedan en °C, como en el software original.',
    'settings.title': 'Ajustes de la app',

    // Services
    'service.wakeLock.released': 'La pantalla puede apagarse',
    'service.wakeLock.obtained': 'La pantalla se mantiene encendida',

    // Update
    'updatePwa.message': '¡Actualización disponible!',
    'updatePwa.reload': 'Recargar ahora',
    'updatePwa.skip': 'Próximo inicio',
    'updatePwa.waiting.edits':
        'La actualización espera hasta que no queden ajustes cambiados.',
    'updatePwa.waiting.recording':
        'La actualización espera hasta que la grabación haya terminado.',
    'updatePwa.waiting.writing':
        'La actualización espera hasta que los ajustes estén escritos en el controlador.',

    // Welcome page
    'welcome.accept': 'Acepto estas condiciones',
    'welcome.acceptUnsupported': 'Acepto, continuar sin conectar',
    'welcome.moreHtml': html`
        <p>
            Revvia no está patrocinada ni respaldada por Votol. Envíe los
            informes de errores y las sugerencias a la
            <a href="https://github.com/Revvia/revvia.github.io/"
                >página de GitHub</a
            >
            o <a href="mailto:fidian@rumkin.com">al autor</a>.
        </p>
    `,
    'welcome.summary':
        'Muestra y cambia los ajustes del controlador de motor Votol de su vehículo eléctrico, como una motocicleta, un scooter o un kart. También muestra datos en vivo. Puede guardar los ajustes como archivo, o escribirlos en el controlador. Nunca escribe nada a menos que usted lo pida y lo confirme. Unos ajustes equivocados pueden hacer que un vehículo sea peligroso o dañarlo.',
    'welcome.terms': 'Condiciones de uso',
    // Above the terms in other languages
    'welcome.termsEnglish':
        'Por ahora, las condiciones solo están disponibles en inglés.',
    'welcome.termsOriginal': 'Este es el texto en inglés, que es el aplicable.',
    'welcome.termsShowEnglish': 'Mostrar las condiciones en inglés',
    'welcome.termsShowTranslation': 'Mostrar la traducción',
    'welcome.termsTranslated':
        'Esta es una traducción hecha con ayuda de una máquina. Si difiere del texto en inglés, se aplica el texto en inglés.',
    'welcome.title': 'Le damos la bienvenida a Revvia',
    'welcome.unsupported':
        'Este navegador no tiene USB ni Bluetooth para páginas web, así que no puede conectarse a un controlador. Aun así, puede abrir un archivo de ajustes y leer qué hacen los ajustes. Para conectar, use Chrome en Android, o Chrome o Edge en una computadora.',
};
