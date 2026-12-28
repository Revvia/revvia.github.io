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
    'settings.speed': 'Velocidad y distancia',
    'settings.temperature': 'Temperatura',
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

    // Welcome page
    'welcome.accept': 'Acepto estas condiciones',
    'welcome.acceptUnsupported': 'Acepto, continuar sin conectar',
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
};
