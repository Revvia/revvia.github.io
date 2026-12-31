import { html } from 'fudgel';
import type { LanguageData } from '../../i18n/languages';
import { esAdapter } from './adapter';
import { esCapture } from './capture';
import { esController } from './controller';
import { esRide } from './ride';

export { terms } from './terms';

// The Spanish texts of en-us.ts, in the same order
export const strings: LanguageData = {
    ...esAdapter,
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
            App gratuita y de código abierto para controladores de motor Votol.
            Una vez cargada, funciona sin conexión. Unos ajustes equivocados
            pueden hacer que un vehículo sea peligroso o dañarlo.
        </p>
        <p>
            Sugerencias e informes de errores:
            <a href="https://github.com/Revvia/revvia.github.io/">GitHub</a> o
            <a href="mailto:fidian@rumkin.com">correo electrónico al autor</a>.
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
    // Only on iPhones and iPads, when the browser has no Bluetooth
    'connect.bluetoothUnsupported': 'Este navegador no tiene Bluetooth.',
    'connect.cable': 'Adaptador USB',
    'connect.cableUnsupported': 'Este navegador no puede usar adaptadores USB.',
    'connect.choose': 'Elija su adaptador en la lista.',
    'connect.iphone':
        'Una app adicional puede añadir Bluetooth a un iPhone o iPad. Podría leer y cambiar lo que envía Revvia.',
    'connect.otherCable': 'Probar el otro método USB',
    'connect.show': 'Mostrar ajustes y datos en vivo',
    'connect.title': 'Conexión',

    // Install
    'installPwa.action': 'Instalar',
    'installPwa.message': 'Instalar en la pantalla de inicio',

    // Choosing a language. The languages have their own names.
    'language.auto': 'Igual que el navegador ({name})',
    'language.failed':
        'No se pudo cargar este idioma. Compruebe la conexión a internet e inténtelo de nuevo.',
    'language.helpHtml': html`
        <p>
            Todos los idiomas excepto el inglés están traducidos por una
            máquina, y no los ha comprobado ningún hablante nativo. En caso de
            duda, compare con el texto en inglés. Informe de los errores en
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
    'settings.afterWriting': 'Después de escribir ajustes',
    'settings.afterWriting.ask': 'Dejarme decidir',
    'settings.afterWriting.restart': 'Reiniciar y comprobar',
    'settings.afterWritingHelp':
        'Un reinicio muestra si el controlador conservó los ajustes. Después de algunas escrituras, siempre tiene que apagar y encender usted el vehículo.',

    // Settings
    'settings.colors': 'Colores',
    'settings.colors.dark': 'Oscuro',
    'settings.colors.light': 'Claro',
    'settings.colors.system': 'Automático',
    'settings.restartProof': 'Exigir prueba de un reinicio',
    'settings.restartProofHelp':
        'Algunos controladores nunca muestran que se han reiniciado. Cuando esto está desactivado, basta con que los ajustes coincidan, aunque puede que el controlador no los haya almacenado.',
    'settings.speed': 'Velocidad y distancia',
    'settings.temperature': 'Temperatura',
    'settings.temperatureHelp': 'Los archivos de ajustes siempre usan °C.',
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
    'updatePwa.waiting.firmware':
        'La actualización espera hasta que el firmware esté cargado.',
    'updatePwa.waiting.installing':
        'La actualización espera hasta que el firmware esté instalado.',
    'updatePwa.waiting.recording':
        'La actualización espera hasta que la grabación haya terminado.',
    'updatePwa.waiting.writing':
        'La actualización espera hasta que los ajustes estén escritos.',

    // Welcome page
    'welcome.accept': 'Acepto estas condiciones',
    'welcome.acceptUnsupported': 'Acepto, continuar sin conectar',
    'welcome.moreHtml': html`
        <p>Revvia no está patrocinada ni respaldada por Votol.</p>
    `,
    'welcome.summary':
        'Datos en vivo y ajustes de controladores de motor Votol. No se escribe nada en el controlador a menos que usted lo confirme. Unos ajustes equivocados pueden hacer que un vehículo sea peligroso o dañarlo.',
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
        'Este navegador no puede conectarse a un controlador. Use Chrome o Edge en una computadora, o Chrome en Android. Aun así, puede abrir aquí un archivo de ajustes.',
};
