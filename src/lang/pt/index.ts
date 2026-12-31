import { html } from 'fudgel';
import type { LanguageData } from '../../i18n/languages';
import { ptAdapter } from './adapter';
import { ptCapture } from './capture';
import { ptController } from './controller';
import { ptRide } from './ride';

export { terms } from './terms';

// The Portuguese texts of en-us.ts, in the same order
export const strings: LanguageData = {
    ...ptAdapter,
    ...ptCapture,
    ...ptController,
    ...ptRide,

    // About page
    'about.build': 'Compilado em {date} com Node.js {node} ({system})',
    'about.changes': 'Alterações nesta versão',
    'about.copied': 'Versão copiada',
    'about.copy': 'Copiar versão',
    'about.html': html`
        <p>
            App gratuito e de código aberto para controladores de motor Votol.
            Funciona offline depois de carregado. Configurações erradas podem
            tornar um veículo perigoso ou danificá-lo.
        </p>
        <p>
            Sugestões e relatos de erros:
            <a href="https://github.com/Revvia/revvia.github.io/">GitHub</a> ou
            <a href="mailto:fidian@rumkin.com">e-mail ao autor</a>.
        </p>
    `,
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
    'connect.bluetoothUnsupported': 'Este navegador não tem Bluetooth.',
    'connect.cable': 'Adaptador USB',
    'connect.cableUnsupported':
        'Este navegador não consegue usar adaptadores USB.',
    'connect.choose': 'Escolha o seu adaptador na lista.',
    'connect.iphone':
        'Um app extra pode adicionar Bluetooth a um iPhone ou iPad. Ele poderia ler e alterar o que o Revvia envia.',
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
    'language.helpHtml': html`
        <p>
            Todos os idiomas, exceto o inglês, são traduzidos por uma máquina e
            não verificados por um falante nativo. Em caso de dúvida, compare
            com o texto em inglês. Por favor, informe erros no
            <a href="https://github.com/Revvia/revvia.github.io/issues"
                >GitHub</a
            >
            ou <a href="mailto:fidian@rumkin.com">ao autor</a>.
        </p>
    `,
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
    'settings.afterWriting': 'Depois de gravar configurações',
    'settings.afterWriting.ask': 'Deixar que eu decida',
    'settings.afterWriting.restart': 'Reiniciar e verificar',
    'settings.afterWritingHelp':
        'Um reinício mostra se o controlador manteve as configurações. Após algumas gravações, você mesmo sempre precisa desligar e ligar o veículo.',

    // Settings
    'settings.colors': 'Cores',
    'settings.colors.dark': 'Escuro',
    'settings.colors.light': 'Claro',
    'settings.colors.system': 'Automático',
    'settings.restartProof': 'Exigir prova de um reinício',
    'settings.restartProofHelp':
        'Alguns controladores nunca mostram que reiniciaram. Quando isto está desativado, basta que as configurações coincidam, mesmo que o controlador talvez não as tenha armazenado.',
    'settings.speed': 'Velocidade e distância',
    'settings.temperature': 'Temperatura',
    'settings.temperatureHelp': 'Os arquivos de configurações sempre usam °C.',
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
    'updatePwa.waiting.firmware':
        'A atualização espera até o firmware estar carregado.',
    'updatePwa.waiting.installing':
        'A atualização espera até o firmware estar instalado.',
    'updatePwa.waiting.recording':
        'A atualização espera até o registro terminar.',
    'updatePwa.waiting.writing':
        'A atualização espera até as configurações estarem gravadas.',

    // Welcome page
    'welcome.accept': 'Concordo com estes termos',
    'welcome.acceptUnsupported': 'Concordo, continuar sem conectar',
    'welcome.moreHtml': html`
        <p>O Revvia não é patrocinado nem endossado pela Votol.</p>
    `,
    'welcome.summary':
        'Dados ao vivo e configurações de controladores de motor Votol. Nada é gravado no controlador sem que você confirme. Configurações erradas podem tornar um veículo perigoso ou danificá-lo.',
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
    'welcome.unsupported':
        'Este navegador não consegue se conectar a um controlador. Use o Chrome ou o Edge em um computador, ou o Chrome no Android. Você ainda pode abrir um arquivo de configurações aqui.',
};
