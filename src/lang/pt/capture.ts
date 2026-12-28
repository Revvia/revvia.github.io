import { html } from 'fudgel';
import type { LanguageData } from '../../i18n/languages';

// The Portuguese texts of en-us-capture.ts, in the same order
export const ptCapture: LanguageData = {
    'capture.title': 'Captura',
    'capture.intro':
        'Registra em um arquivo as mensagens no barramento CAN do veículo, para descobrir o que significam. Isto precisa de um segundo adaptador que escuta. O controlador pode estar conectado com o próprio cabo ao mesmo tempo, mas não precisa estar.',
    'capture.notReport':
        'Para problemas com o Revvia, use em vez disso o relatório de problema na aba Arquivo da página do controlador.',

    // Choices
    'capture.adapter': 'Adaptador',
    'capture.source.bluetooth': 'Adaptador CAN Bluetooth',
    'capture.source.usb': 'Adaptador USB CAN com candleLight',
    'capture.source.usbSerial': 'Adaptador USB CAN como porta serial',
    'capture.sourceHelp.bluetooth':
        'O adaptador caseiro com o software Revvia Adapter, chamado "BLE Adapter". Na primeira vez, segure o botão grande dele por 3 segundos até piscar em ciano. Depois inicie em até 60 segundos e permita o pareamento. O adaptador Bluetooth comum para o conector serial não funciona aqui.',
    'capture.sourceHelp.usb':
        'Um adaptador com o software candleLight (gs_usb), em um computador. Se o seu não estiver na lista que o navegador mostra, feche a lista e escolha o que é uma porta serial. O cabo USB azul para o controlador não funciona aqui.',
    'capture.sourceHelp.usbSerial':
        'Um CANable 2 que aparece como porta serial, em um computador. O software com o qual ele costuma ser vendido não fica apenas escutando. Ele confirma as mensagens dos outros. Se o seu o tiver, o Revvia pergunta a você antes de iniciar. Com o software CANable 2.5, ele apenas escuta. Veja "Software para um CANable 2" abaixo. Se o seu não estiver na lista que o navegador mostra, feche a lista e escolha o que tem candleLight. O cabo USB azul para o controlador não funciona aqui.',
    'capture.unsupported.bluetooth':
        'Este navegador não tem Bluetooth. Use o Chrome no Android, ou o Chrome ou o Edge em um computador.',
    'capture.unsupported.usb':
        'Este navegador não consegue usar dispositivos USB. Use o Chrome ou o Edge em um computador.',
    'capture.unsupported.usbSerial':
        'Este navegador não consegue usar portas seriais. Use o Chrome ou o Edge em um computador.',
    'capture.bitRate': 'Velocidade do barramento CAN',
    'capture.kbit': '{count} kbit/s',
    'capture.bitRateHelp':
        'Comece com 250. Por exemplo, donos da Sondors Metacycle relatam 250.',
    'capture.safety': 'Antes de conectá-lo',
    'capture.safetyHtml': html`
        <ul>
            <li>
                Conecte o adaptador somente com o veículo estacionado. Nunca o
                conecte nem o reinicie enquanto conduz.
            </li>
            <li>
                Desative o resistor de terminação do adaptador (120 ohms, muitas
                vezes uma pequena chave ou um jumper). O veículo tem o seu
                próprio.
            </li>
            <li>
                O Revvia nunca envia nenhuma mensagem no barramento CAN com o
                adaptador. O adaptador apenas escuta, com uma exceção: um
                CANable 2 com o software com o qual ele costuma ser vendido
                também confirma as mensagens dos outros. O Revvia percebe isso e
                pergunta a você antes. O adaptador Bluetooth confirma que apenas
                escuta; caso contrário, o Revvia não inicia. Qualquer outro
                adaptador USB que é uma porta serial também precisa dizer isso,
                mas o Revvia não consegue verificar o hardware dele. Um
                adaptador com candleLight sempre recebe a ordem de apenas
                escutar, mas não consegue confirmar que faz isso.
            </li>
        </ul>
    `,

    // Recording
    'capture.start': 'Iniciar registro',
    'capture.stop': 'Parar registro',
    'capture.connecting': 'Conectando ao adaptador',
    'capture.connectingHelp':
        'Se o navegador mostrar uma lista, escolha nela o seu adaptador. Se o telefone perguntar se deve parear, permita.',
    'capture.question': 'Este adaptador não fica apenas escutando',
    'capture.questionHtml': html`
        <p>
            O software deste adaptador ignora a ordem de apenas escutar. Ele
            confirma as mensagens no barramento CAN, como qualquer outro
            dispositivo ali. Ele não envia nenhuma mensagem própria, e o Revvia
            não envia nenhuma com ele.
        </p>
        <p>
            Em uma velocidade errada, ele interfere no barramento CAN do
            veículo. Então partes do veículo podem informar erros ou parar de
            funcionar até o veículo ser desligado e ligado. O relógio dele não é
            muito exato, por isso ele também pode interferir em mensagens na
            velocidade certa. Com um adaptador ruim, isso pode acontecer
            repetidamente.
        </p>
        <p>
            Se o veículo mostrar um erro, pare o registro, desconecte o
            adaptador do computador e desligue e ligue o veículo. Desconecte o
            adaptador também se esta página travar ou for recarregada, ou se o
            adaptador não responder mais. Ele pode continuar ativo no barramento
            CAN sem o Revvia.
        </p>
        <p>
            O adaptador ainda não está ativo no barramento CAN. Se você não
            tiver certeza, cancele. Com outro software, ele apenas escuta. Isso
            é opcional; veja "Software para um CANable 2" nesta página.
        </p>
    `,
    'capture.questionParked':
        'O veículo está estacionado e continua estacionado durante o registro.',
    'capture.questionSpeed':
        '{count} kbit/s é a velocidade certa para o barramento CAN deste veículo.',
    'capture.questionAgree': 'Registrar com este adaptador',
    'capture.stopping':
        'Obtendo os últimos quadros do adaptador e armazenando-os. Isto pode levar alguns segundos.',
    // In the bar below every page, so these are short
    'capture.bar.recording': 'Registrando CAN',
    'capture.bar.stopping': 'Obtendo os últimos quadros',
    'capture.bar.disconnected': 'Adaptador desconectado',
    'capture.bar.errors': 'Só erros, velocidade errada?',
    'capture.bar.quiet': 'Nada recebido',
    'capture.bar.wrongSpeed': 'Nada recebido. Pare se o veículo estiver ligado',
    'capture.bar.space': 'Pouco espaço livre',
    'capture.bar.lost': 'Faltam quadros',
    'capture.bar.maybe': 'Podem faltar quadros',
    'capture.bar.ended': 'O registro terminou por causa de um problema.',
    'capture.bar.notStarted': 'O registro não começou.',
    'capture.bar.cutOff': 'Um registro foi cortado.',
    'capture.bar.cutOffUsb':
        'Um registro foi cortado. Desconecte o adaptador USB CAN',
    'capture.bar.show': 'Mostrar',
    // For screen readers
    'capture.announce.stored': 'Registro armazenado',
    'capture.announce.empty': 'Nada foi recebido. O registro está vazio.',
    'capture.announce.short': 'O registro terminou por causa de um problema.',
    'capture.time': 'Tempo',
    'capture.frames': 'Quadros',
    'capture.rate': 'Por segundo',
    'capture.missing': 'Faltando',
    'capture.missingUnknown': '{count}, talvez mais',
    'capture.neverReceived':
        'Nada é recebido. O veículo está ligado? CAN H e CAN L estão conectados, e não trocados? Se isso estiver certo, tente outra velocidade.',
    'capture.neverReceivedSpeed':
        'Nada é recebido. Isso é normal enquanto o veículo ainda está desligado. Se ele estiver ligado e mesmo assim nada chegar, pare agora e desconecte o adaptador do computador. A velocidade provavelmente está errada e, nesse caso, este adaptador interfere no barramento CAN. Ele não consegue informar isso. Não tente outras velocidades com ele. Antes de outro registro, verifique se CAN H e CAN L estão conectados e não trocados.',
    'capture.nothingNow':
        'Nada é recebido no momento. O veículo ainda está ligado? Se estiver, pare, conecte o adaptador novamente com o veículo estacionado e inicie outro registro.',
    'capture.busErrors':
        'Só erros são recebidos. A velocidade provavelmente está errada. Pare e tente outra.',
    'capture.interrupted':
        'O adaptador está desconectado. Tentando conectar novamente. Chegue mais perto e verifique se o adaptador tem energia.',
    'capture.lowSpace':
        'Há pouco espaço livre neste dispositivo. O registro termina quando ele estiver cheio.',
    'capture.warning.lost':
        'Faltam quadros neste registro, porque o adaptador ou a conexão era lento demais.',
    'capture.warning.lostUnknown':
        'Faltam quadros neste registro, e ninguém sabe quantos.',
    'capture.warning.damaged':
        'Algumas mensagens do adaptador não puderam ser lidas, por isso podem faltar quadros.',
    'capture.warning.interrupted':
        'A conexão com o adaptador foi interrompida por um tempo, por isso podem faltar quadros.',
    'capture.warning.background':
        'Esta página ficou em segundo plano por um tempo, por isso podem faltar quadros. Mantenha-a aberta durante o registro.',

    // Marks
    'capture.mark': 'Marcar',
    'capture.markKey': 'Alt+M',
    'capture.marks': 'Marcações',
    'capture.marksHelp':
        'Pressione Marcar no momento em que algo acontece, por exemplo quando você aciona o freio. Você pode anotar depois o que foi.',
    'capture.markSet': 'Marcação {mark} em {time}',
    'capture.markTitle': 'Marcação {mark}',
    'capture.markTime': '{time} ({passed} após o início)',
    'capture.markNote': 'Nota da marcação {mark}',
    'capture.noMarks': 'Ainda não há marcações.',
    'capture.notePlaceholder': 'O que aconteceu?',
    'capture.undo': 'Desfazer',
    'capture.undoMark': 'Desfazer marcação {mark}',
    'capture.undone': 'Desfeita',
    'capture.restore': 'Restaurar',
    'capture.restoreMark': 'Restaurar marcação {mark}',

    // Guided steps
    'capture.steps': 'Etapas guiadas',
    'capture.stepsHelp':
        'Elas são opcionais. Cada uma cria uma marcação no início e no fim.',
    'capture.step.quiet': 'Minuto de silêncio',
    'capture.stepHelp.quiet':
        'Apenas o adaptador está conectado, e não o cabo do controlador. O veículo está ligado e estacionado. Não toque em nada por um minuto. Isto mostra o que é enviado sem ser solicitado.',
    'capture.step.actions': 'Freio, modo e bateria',
    'capture.stepHelp.actions':
        'Faça uma coisa de cada vez, pressione o botão dela nesse momento e espere alguns segundos entre uma e outra. Segure a manete de freio por um tempo. Para a bateria, escreva na nota o nível no display do veículo.',
    'capture.quickMark.brake': 'Freio',
    'capture.quickMark.mode': 'Modo alterado',
    'capture.quickMark.battery': 'Nível da bateria',
    'capture.step.settings': 'Ler configurações',
    'capture.stepHelp.settings':
        'Precisa do controlador com o próprio cabo. Lê as configurações novamente e termina quando isso está concluído.',
    'capture.step.live': 'Dados ao vivo',
    'capture.stepHelp.live':
        'Precisa do controlador com o próprio cabo. Solicita dados ao vivo por um minuto, para que os valores conhecidos possam ser comparados com as mensagens CAN.',
    'capture.step.program': 'Outro programa',
    'capture.stepHelp.program':
        'Para algo que um programa em um computador faz, como carregar um firmware. Inicie esta etapa logo antes de isso começar e termine-a quando estiver concluído.',
    'capture.stepStartButton': 'Iniciar',
    'capture.stepEndButton': 'Terminar',
    'capture.stepRunning': 'Em andamento',
    'capture.stepLeft': 'Segundos restantes: {count}',
    'capture.stepConnect': 'Conectar o controlador',
    'capture.stepDisconnect': 'Desconectar o controlador',
    'capture.notQuiet':
        'O controlador está conectado, por isso não há silêncio. Desconecte-o primeiro.',

    // The recording that just ended
    'capture.result.stored':
        'Registro armazenado: {duration}, {frames} quadros',
    'capture.result.stored#frames.one':
        'Registro armazenado: {duration}, {frames} quadro',
    'capture.result.short':
        'O registro terminou cedo demais. Armazenado: {duration}, {frames} quadros',
    'capture.result.short#frames.one':
        'O registro terminou cedo demais. Armazenado: {duration}, {frames} quadro',
    'capture.result.empty':
        'Nada foi recebido, por isso este registro está vazio.',
    'capture.emptyHelp':
        'Verifique se o veículo está ligado e os fios estão conectados, ou tente outra velocidade.',
    'capture.emptyHelpSpeed':
        'Desconecte o adaptador do computador. Depois verifique se o veículo está ligado e os fios estão conectados. Não tente outras velocidades com este adaptador, porque ele interfere no barramento CAN em uma velocidade errada. Se algo no veículo não funcionar agora, desligue e ligue o veículo.',
    'capture.notesFirst':
        'Escreva abaixo o que aconteceu em cada marcação e depois salve o arquivo.',
    'capture.share':
        'Os registros ficam neste dispositivo. O Revvia não os envia pela internet. Para ajudar, salve o arquivo e envie-o ao autor (veja Sobre).',
    'capture.another': 'Outro registro',

    // Stored recordings
    'capture.recordings': 'Registros neste dispositivo',
    'capture.noRecordings': 'Ainda não há registros.',
    'capture.recordingFrom': '{date}, {time}',
    'capture.recordingDetails': '{duration}, {frames} quadros, {size}',
    'capture.recordingDetails#frames.one':
        '{duration}, {frames} quadro, {size}',
    'capture.megabytes': '{count} MB',
    'capture.space':
        'Os registros usam {used}. Há espaço para mais cerca de {left}.',
    'capture.spaceUnknown': 'Os registros usam {used}.',
    'capture.inOtherTab': 'Sendo registrado em outra aba',
    'capture.cutOff': 'Falta o final.',
    'capture.unfinished':
        'O registro de {date}, {time} foi cortado, por exemplo porque a página foi fechada. Tudo até {end} está armazenado.',
    'capture.unfinishedUsb':
        'Se o adaptador USB CAN ainda estiver conectado, desconecte-o do computador agora. Ele pode ter continuado ativo no barramento CAN sem o Revvia.',
    'capture.keep': 'Manter',
    'capture.save': 'Salvar arquivo',
    'capture.saving': 'Preparando o arquivo: {percent} %',
    'capture.saveFailed': 'O arquivo não pôde ser preparado.',
    'capture.saveIncomplete':
        'O arquivo foi salvo, mas o navegador não conseguiu ler todos os quadros deste registro. O arquivo diz quantos faltam.',
    'capture.showMarks': 'Marcações e notas',
    'capture.delete': 'Excluir',
    'capture.deleteQuestion':
        'Excluir este registro deste dispositivo? Isto não pode ser desfeito. Os arquivos que você salvou permanecem.',
    'capture.deleteDetails': '{date}, {time}, {duration}, {frames} quadros',
    'capture.deleteDetails#frames.one':
        '{date}, {time}, {duration}, {frames} quadro',
    'capture.notExported': 'Você não o salvou em um arquivo.',
    'capture.changedSinceExport':
        'Você não o salvou em um arquivo desde a última alteração.',
    'capture.private':
        'Antes de compartilhar um arquivo: ele contém tudo o que o veículo enviou no barramento CAN e suas notas. Com o controlador conectado, também contém as configurações dele. Se um carregamento de firmware foi registrado, o arquivo pode conter o firmware.',

    // Help
    'capture.how': 'Como conecto os adaptadores?',
    'capture.howHtml': html`
        <p>
            O adaptador para escutar vai em CAN H e CAN L do veículo. Para
            registrar o que o Revvia ou outro programa faz, o cabo USB azul para
            o controlador é conectado aos mesmos dois fios ao mesmo tempo.
        </p>
        <p>
            Por exemplo, a porta USB no compartimento de armazenamento de uma
            Sondors Metacycle tem esses fios. Os dois adaptadores precisam ali
            de um divisor que conecte todos os quatro contatos, e não de um hub
            USB.
        </p>
        <p>
            Mantenha esta página aberta e em primeiro plano durante o registro.
            Enquanto isso, você pode usar as outras páginas do Revvia.
        </p>
    `,
    'capture.canable': 'Software para um CANable 2',
    'capture.canableHtml': html`
        <p>
            Muitos adaptadores CANable 2 são vendidos com um software que ignora
            a ordem de apenas escutar. Ele confirma todas as mensagens no
            barramento CAN. Quando a velocidade está errada, ele também
            interfere no barramento. Este é o software cujo nome em
            <code>lsusb</code> termina com
            <code>normaldotcom/canable2.git</code>. O Revvia o percebe e
            pergunta a você toda vez antes de iniciar.
        </p>
        <p>
            Qualquer CANable 2 pode continuar ativo no barramento CAN quando
            esta página trava ou é recarregada, ou quando o adaptador não
            responde mais. Nesse caso, desconecte-o do computador.
        </p>
        <p>
            Com outro software, o adaptador apenas escuta. Isso é opcional,
            porém mais seguro para o veículo. Por exemplo, o Revvia funciona com
            o
            <a
                href="https://github.com/Elmue/CANable-2.5-firmware-Slcan-and-Candlelight"
                >CANable 2.5</a
            >, que diz ele mesmo que apenas escuta. Ele não é do autor do
            Revvia. O manual dele diz qual arquivo serve para o seu adaptador e
            como instalá-lo. Escolha um arquivo que começa com "Slcan2.5" para
            usar o adaptador como porta serial. Os que começam com
            "Candlelight2.5" são para a outra opção.
        </p>
        <p>
            Faça isso enquanto o adaptador não está conectado ao veículo.
            Desative novamente o resistor de terminação se você mudou uma chave
            ou um jumper.
        </p>
    `,
    'capture.linux': 'Adaptador USB CAN no Linux',
    'capture.linuxHtml': html`
        <h3>Como porta serial</h3>
        <p>
            Você precisa de permissão para usar portas seriais. Na maioria dos
            sistemas, o grupo <code>dialout</code> a tem. Apenas uma vez, faça
            isto e depois saia da sessão e entre novamente:
        </p>
        <p><code>sudo usermod -aG dialout $USER</code></p>
        <p>
            Nada mais é necessário. Não use <code>slcand</code> ao mesmo tempo.
            Se o adaptador não puder ser aberto logo depois que você o conectou,
            espere um minuto e tente de novo. O serviço ModemManager procura
            modems e pode estar usando o adaptador.
        </p>
        <h3>Com candleLight</h3>
        <p>
            O Linux tem um driver próprio para estes adaptadores, chamado
            gs_usb. Enquanto ele usa o adaptador, o navegador não pode usá-lo. O
            navegador também precisa de permissão para abri-lo.
        </p>
        <ol>
            <li>
                Apenas uma vez: coloque esta linha no arquivo
                <code>/etc/udev/rules.d/70-candle-usb.rules</code>. Se o seu
                adaptador tiver outros números (veja <code>lsusb</code>),
                altere-os.
                <p>
                    <code
                        >SUBSYSTEMS=="usb", ATTRS{idVendor}=="1d50",
                        ATTRS{idProduct}=="606f", MODE="660",
                        TAG+="uaccess"</code
                    >
                </p>
                Depois execute <code>sudo udevadm control --reload</code>.
            </li>
            <li>Conecte o adaptador.</li>
            <li>
                Depois disso, todas as vezes, tire-o do driver:
                <p><code>sudo modprobe -r gs_usb</code></p>
            </li>
        </ol>
        <p>
            Sem o Revvia, o driver e o <code>candump</code> do can-utils também
            podem registrar, mas sem marcações:
        </p>
        <p>
            <code
                >sudo modprobe gs_usb<br />sudo ip link set can0 up type can
                bitrate 250000 listen-only on<br />candump -L can0 &gt;
                recording.log</code
            >
        </p>
    `,
};
