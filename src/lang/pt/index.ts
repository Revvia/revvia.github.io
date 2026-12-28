import type { LanguageData } from '../../i18n/languages';
import { ptCapture } from './capture';
import { ptController } from './controller';
import { ptRide } from './ride';

export { terms } from './terms';

// The Portuguese texts of en-us.ts, in the same order
export const strings: LanguageData = {
    ...ptCapture,
    ...ptController,
    ...ptRide,

    // About page
    'about.build': 'Compilado em {date} com Node.js {node} ({system})',
    'about.changes': 'Alterações nesta versão',
    'about.copied': 'Versão copiada',
    'about.copy': 'Copiar versão',
    'about.notCopied': 'O navegador não permite copiar',
    'about.title': 'Sobre',
    'about.version': 'Versão {version}',

    // Application-related and global strings
    'app.pageTitle': '{page} - Revvia',
    'app.subtitle': ' - Configurações e dados ao vivo do controlador Votol',
    'app.title': 'Revvia',

    // Connection page
    'connect.bluetooth': 'Adaptador Bluetooth',
    // Only on iPhones and iPads, when the browser has no Bluetooth
    'connect.otherCable': 'Tentar o outro método USB',
    'connect.show': 'Mostrar configurações e dados ao vivo',
    'connect.title': 'Conexão',

    // Install
    'installPwa.action': 'Instalar',
    'installPwa.message': 'Instalar na tela inicial',

    // Choosing a language. The languages have their own names.
    'language.auto': 'O mesmo do navegador ({name})',
    'language.failed':
        'Não foi possível carregar este idioma. Verifique a conexão com a internet e tente de novo.',
    'language.loading': 'Carregando o idioma ...',
    'language.title': 'Idioma',

    // Menu - Navigation between pages
    'menu.about': 'Sobre',
    'menu.capture': 'Captura',
    'menu.connect': 'Conexão',
    'menu.controller': 'Controlador',
    'menu.ride': 'Trajeto',
    'menu.settings': 'Configurações do app',
    'menu.title': 'Menu',

    // Settings
    'settings.colors': 'Cores',
    'settings.colors.dark': 'Escuro',
    'settings.colors.light': 'Claro',
    'settings.colors.system': 'Automático',
    'settings.speed': 'Velocidade e distância',
    'settings.temperature': 'Temperatura',
    'settings.title': 'Configurações do app',

    // Services
    'service.wakeLock.released': 'A tela pode se apagar',
    'service.wakeLock.obtained': 'Mantendo a tela ligada',

    // Update
    'updatePwa.message': 'Atualização disponível!',
    'updatePwa.reload': 'Recarregar agora',
    'updatePwa.skip': 'Na próxima abertura',
    'updatePwa.waiting.edits':
        'A atualização espera até não haver mais configurações alteradas.',
    'updatePwa.waiting.recording':
        'A atualização espera até o registro terminar.',

    // Welcome page
    'welcome.accept': 'Concordo com estes termos',
    'welcome.acceptUnsupported': 'Concordo, continuar sem conectar',
    'welcome.terms': 'Termos de uso',
    // Above the terms
    'welcome.termsEnglish':
        'Por enquanto, os termos estão disponíveis apenas em inglês.',
    'welcome.termsOriginal': 'Este é o texto em inglês, que é o que vale.',
    'welcome.termsShowEnglish': 'Mostrar os termos em inglês',
    'welcome.termsShowTranslation': 'Mostrar a tradução',
    'welcome.termsTranslated':
        'Esta é uma tradução feita com ajuda de máquina. Se ela for diferente do texto em inglês, vale o texto em inglês.',
    'welcome.title': 'Bem-vindo ao Revvia',
};
