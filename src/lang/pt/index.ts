import { html } from 'fudgel';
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
    'about.html': html`
        <p>
            O Revvia é um app gratuito e de código aberto que mostra e altera as
            configurações de controladores de motor Votol e mostra os dados ao
            vivo deles. Eles estão em motocicletas, scooters, karts e outros
            veículos elétricos, como a Sondors Metacycle. As alterações ficam na
            tela até você salvá-las em um arquivo ou gravá-las no controlador.
            Configurações erradas podem tornar um veículo perigoso ou
            danificá-lo. O app pode ser usado com ou sem instalação. Depois de
            carregado, ele também funciona offline.
        </p>
        <p>
            Tem uma sugestão, um relato de erro ou outra ideia para melhorar
            este software? Vá à página do projeto no
            <a href="https://github.com/Revvia/revvia.github.io/">GitHub</a> e
            crie uma issue. Você também pode falar diretamente com o autor
            <a href="mailto:fidian@rumkin.com">por e-mail</a>.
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
    'connect.bluetoothUnsupported':
        'Este navegador não tem Bluetooth. Use o Chrome no Android, ou o Chrome ou o Edge em um computador.',
    'connect.cable': 'Cabo USB',
    'connect.cableUnsupported':
        'Este navegador não consegue usar cabos USB. Use o Chrome no Android, ou o Chrome ou o Edge em um computador.',
    'connect.choose':
        'Se o navegador mostrar uma lista, escolha nela o seu adaptador.',
    'connect.general':
        'Conecte um adaptador ao controlador, ligue o veículo e escolha. Um cabo USB é para o barramento CAN ou para o conector serial, dependendo do cabo. Um telefone com USB-C precisa de um adaptador de USB-C para USB-A (OTG) para o cabo. O adaptador Bluetooth é apenas para veículos em que você consegue acessar o conector serial do controlador.',
    // Only on iPhones and iPads, when the browser has no Bluetooth
    'connect.iphoneHtml': html`
        <p>
            Em um iPhone ou iPad, um destes apps pode adicionar Bluetooth. Lá só
            funcionam adaptadores Bluetooth, não o cabo USB. Ninguém testou o
            Revvia com estes apps ainda. Por favor, conte no
            <a href="https://github.com/Revvia/revvia.github.io/issues"
                >GitHub</a
            >
            como foi.
        </p>
        <ul>
            <li>
                <a href="https://apps.apple.com/us/app/id1492822055">Bluefy</a>,
                um navegador separado, gratuito na App Store: a política de
                privacidade dele permite que ele colete IDs de dispositivo,
                dados de uso e os nomes de domínio de sites. Como navegador
                separado, ele só vê o que você abre nele.
            </li>
            <li>
                <a href="https://apps.apple.com/us/app/id6761301368">beacio</a>,
                uma extensão para o Safari, gratuita na App Store: ela informa
                ao fabricante quais sites usam Bluetooth, com o seu endereço IP
                e um ID, e você não pode desativar isso. Permita-a somente para
                o Revvia, não para todos os sites.
            </li>
        </ul>
        <p>
            Ambos são de outras empresas. Eles poderiam ler o que o Revvia
            armazena e alterar o que ele envia. Configurações e trajetos
            armazenados em um navegador não estão no outro. Tente ler as
            configurações antes de gravar alguma.
        </p>
    `,
    'connect.metacycle':
        'Sondors Metacycle: use o cabo USB azul com uma faixa de fita preta (CAN). O plugue azul dele vai no seu telefone ou computador. Os fios dele precisam de um segundo plugue USB para a porta no compartimento de armazenamento, veja abaixo. O adaptador Bluetooth comum não funciona nessa porta.',
    'connect.otherCable': 'Tentar o outro método USB',
    'connect.otherCableHelp':
        'O navegador tem duas formas de usar cabos USB. Qual delas funciona depende do cabo e do dispositivo.',
    'connect.show': 'Mostrar configurações e dados ao vivo',
    'connect.title': 'Conexão',
    'connect.wiring': 'Como conecto o adaptador?',
    'connect.wiringBluetooth':
        'Por que o adaptador Bluetooth comum não funciona',
    'connect.wiringGuides':
        'As duas páginas estão no site Metacyclopedia. A porta USB tem barramento CAN, e o adaptador Bluetooth comum só tem uma conexão serial.',
    'connect.wiringCable': 'Como ligar os fios do cabo USB azul',
    'connect.wiringHelp':
        'Um cabo ou adaptador serve para o barramento CAN ou para o conector serial do controlador, não para os dois. Onde eles ficam depende do veículo, então consulte o diagrama elétrico dele. Às vezes o conector encaixa, e às vezes você precisa fazer um cabo.',
    'connect.wiringMetacycle':
        'A porta USB fica no compartimento de armazenamento, onde você pode carregar um telefone. O plugue azul do cabo com uma faixa de fita preta não entra ali. Ele vai no seu telefone ou computador. A porta precisa de um segundo plugue, de um cabo de dados USB com plugue USB-A: corte a outra ponta dele e conecte apenas os dois fios de dados ao cabo azul, como no guia abaixo. Mantenha os fios vermelho e preto separados e isolados. Este segundo plugue só entra na porta USB da Metacycle, nunca em um computador, telefone ou carregador.',
    'connect.wiringPort':
        'Não pode funcionar quando apenas dois fios vão até a porta USB da sua Metacycle, porque eles são para energia. São necessários quatro fios.',
    'connect.wiringSafety':
        'Desligue o veículo primeiro e faça os cabos enquanto eles não estão conectados a nada. Outros fios e conectores do veículo têm uma tensão perigosa: 48 a 96 V, mais com a bateria cheia, e também com o veículo desligado. Não toque neles nem os desconecte.',
    'connect.wiringTitle': 'Sondors Metacycle',
    'connect.which': 'Qual adaptador eu tenho?',
    'adapter.bluetooth': 'Adaptador Bluetooth',
    'adapter.bluetoothAlt': 'Caixa pequena com um conector',
    'adapter.bluetoothHtml': html`
        <p>A caixa é preta ou branca. Use "Adaptador Bluetooth".</p>
        <p>
            Ele se conecta ao conector serial do controlador e não tem
            barramento CAN. Por isso, não funciona na porta USB de uma Sondors
            Metacycle.
        </p>
    `,
    'adapter.can': 'Cabo USB para CAN',
    'adapter.canAlt': 'Plugue USB azul com fita preta e um cabo',
    'adapter.canHtml': html`
        <p>
            Azul translúcido com uma faixa de fita isolante preta. Use "Cabo
            USB".
        </p>
        <p>
            Confirmado com EM200-2SP. Deve funcionar com EM50-4, EM80GTSP (com
            CAN), EM100SP, EM150-2SP, EM260SP, SV120 (com CAN).
        </p>
    `,
    'adapter.blue': 'Cabo azul USB para serial, sem fita',
    'adapter.blueAlt': 'Plugue USB azul com um cabo',
    'adapter.blueHtml': html`
        <p>
            Ainda não é compatível, mas você pode tentar "Cabo USB". Ele não tem
            barramento CAN.
        </p>
        <p>
            Para EM25P, EM30SP, EM50SP LIN, EM50-4 (sem CAN), EM50-6, EM80GTSP
            (sem CAN), SV120 (sem CAN).
        </p>
    `,
    'adapter.black': 'Cabo mais antigo, coberto com fita preta',
    'adapter.blackAlt': 'Plugue USB coberto com fita preta e um cabo',
    'adapter.blackHtml': html`
        <p>
            Ainda não é compatível, mas você pode tentar "Cabo USB". Ele deve
            ter barramento CAN.
        </p>
        <p>
            Para EM50 (EM50S), EM100 (EM100S), EM100-4P, EM150 (EM150SP), EM200
            (EM200SP).
        </p>
    `,

    // Install
    'installPwa.action': 'Instalar',
    'installPwa.message': 'Instalar na tela inicial',

    // Choosing a language. The languages have their own names.
    'language.auto': 'O mesmo do navegador ({name})',
    'language.failed':
        'Não foi possível carregar este idioma. Verifique a conexão com a internet e tente de novo.',
    'language.helpHtml': html`
        <p>
            Todos os idiomas, exceto o inglês, foram traduzidos com ajuda de
            máquina, e nenhum falante nativo os verificou ainda. Em caso de
            dúvida, compare com o texto em inglês. Por favor, informe erros no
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

    // Settings
    'settings.colors': 'Cores',
    'settings.colors.dark': 'Escuro',
    'settings.colors.light': 'Claro',
    'settings.colors.system': 'Automático',
    'settings.colorsHelp':
        'Automático segue o telefone ou computador. Claro é mais fácil de ler ao sol.',
    'settings.speed': 'Velocidade e distância',
    'settings.speedHelp':
        'Para a velocidade por GPS e os trajetos, com km, m e kg, ou milhas, pés e libras.',
    'settings.temperature': 'Temperatura',
    'settings.temperatureHelp':
        'Para dados ao vivo, gráficos, limites e dados ao vivo salvos. Os arquivos de configurações sempre ficam em °C, como no software original.',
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
    'updatePwa.waiting.writing':
        'A atualização espera até as configurações estarem gravadas no controlador.',

    // Welcome page
    'welcome.accept': 'Concordo com estes termos',
    'welcome.acceptUnsupported': 'Concordo, continuar sem conectar',
    'welcome.moreHtml': html`
        <p>
            O Revvia não é patrocinado nem endossado pela Votol. Por favor,
            envie relatos de erros e sugestões para a
            <a href="https://github.com/Revvia/revvia.github.io/"
                >página no GitHub</a
            >
            ou para <a href="mailto:fidian@rumkin.com">o autor</a>.
        </p>
    `,
    'welcome.summary':
        'Mostra e altera as configurações do controlador de motor Votol no seu veículo elétrico, como uma motocicleta, scooter ou kart. Também mostra dados ao vivo. Você pode salvar as configurações em um arquivo ou gravá-las no controlador. Ele nunca grava nada sem que você peça e confirme. Configurações erradas podem tornar um veículo perigoso ou danificá-lo.',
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
        'Este navegador não tem USB nem Bluetooth para páginas da web, por isso não consegue se conectar a um controlador. Você ainda pode abrir um arquivo de configurações e ler o que as configurações fazem. Para conectar, use o Chrome no Android, ou o Chrome ou o Edge em um computador.',
};
