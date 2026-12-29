import { html } from 'fudgel';
import type { LanguageData } from '../../i18n/languages';

// The Portuguese texts of en-us-capture.ts, in the same order
export const ptCapture: LanguageData = {
    'capture.title': 'Captura',

    // Choices
    'capture.adapter': 'Adaptador',
    'capture.source.bluetooth': 'Adaptador CAN Bluetooth',
    'capture.source.usb': 'Adaptador USB CAN com candleLight',
    'capture.source.usbSerial': 'Adaptador USB CAN como porta serial',
    'capture.unsupported.bluetooth': 'Este navegador não tem Bluetooth.',
    'capture.unsupported.usb':
        'Este navegador não consegue usar dispositivos USB.',
    'capture.unsupported.usbSerial':
        'Este navegador não consegue usar portas seriais.',
    'capture.bitRate': 'Velocidade do barramento CAN',
    'capture.kbit': '{count} kbit/s',
    'capture.bitRateHelp': 'Comece com 250.',
    'capture.safetyHtml': html`
        <p>
            ⚠ Nunca conecte nem reinicie o adaptador enquanto conduz. Desative o
            resistor de terminação dele (120 ohms).
        </p>
    `,

    // Recording
    'capture.start': 'Iniciar registro',
    'capture.stop': 'Parar registro',
    'capture.connecting': 'Conectando ao adaptador',
    'capture.connectingHelp':
        'Escolha o seu adaptador na lista. Se o telefone perguntar se deve parear, permita.',
    'capture.question': 'Este adaptador pode interferir no veículo',
    'capture.questionHtml': html`
        <p>
            Ele confirma as mensagens dos outros. Em uma velocidade errada, ele
            interfere no barramento CAN: partes do veículo podem informar erros
            ou parar de funcionar até o veículo ser desligado e ligado. Um
            adaptador ruim também pode fazer isso na velocidade certa.
        </p>
        <p>
            Se o veículo mostrar um erro, pare o registro, desconecte o
            adaptador do computador e desligue e ligue o veículo. Desconecte-o
            também se esta página travar ou for recarregada, ou se o adaptador
            não responder mais. Ele pode continuar ativo sem o Revvia.
        </p>
        <p>Ele ainda não está ativo. Se não tiver certeza, cancele.</p>
    `,
    'capture.questionParked':
        'O veículo está estacionado e continua estacionado durante o registro.',
    'capture.questionSpeed':
        'Eu verifiquei: o barramento CAN deste veículo tem uma velocidade de {count} kbit/s.',
    'capture.questionAgree': 'Registrar com este adaptador',
    'capture.stopping':
        'Armazenando os últimos quadros. Isto pode levar alguns segundos.',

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
        'Nada é recebido. O veículo está ligado? CAN H e CAN L estão conectados, e não trocados? Se tudo isso estiver certo, tente outra velocidade.',
    'capture.neverReceivedSpeed':
        'Nada é recebido. Isso é normal enquanto o veículo está desligado. Se ele estiver ligado, pare agora e desconecte o adaptador do computador: a velocidade provavelmente está errada, e ele interfere no barramento CAN. Não tente outras velocidades. Primeiro verifique CAN H e CAN L.',
    'capture.nothingNow':
        'Nada é recebido agora. Se o veículo estiver ligado, pare, conecte o adaptador novamente com o veículo estacionado e inicie outro registro.',
    'capture.busErrors':
        'Só erros são recebidos. A velocidade provavelmente está errada. Pare e tente outra.',
    'capture.interrupted':
        'O adaptador está desconectado. Tentando conectar novamente. Chegue mais perto e verifique a energia dele.',
    'capture.lowSpace':
        'Este dispositivo está quase cheio. O registro termina quando ele estiver cheio.',
    'capture.warning.lost':
        'Faltam quadros, porque o adaptador ou a conexão era lento demais.',
    'capture.warning.lostUnknown': 'Faltam quadros, e ninguém sabe quantos.',
    'capture.warning.damaged':
        'Algumas mensagens do adaptador não puderam ser lidas, por isso podem faltar quadros.',
    'capture.warning.interrupted':
        'A conexão com o adaptador foi interrompida, por isso podem faltar quadros.',
    'capture.warning.background':
        'Esta página ficou em segundo plano, por isso podem faltar quadros.',

    // Marks
    'capture.mark': 'Marcar',
    'capture.markKey': 'Alt+M',
    'capture.marks': 'Marcações',
    'capture.marksHelp':
        'Pressione Marcar quando algo acontecer, por exemplo quando você acionar o freio.',
    'capture.markSet': 'Marcação {mark} em {time}',
    'capture.markTitle': 'Marcação {mark}',
    'capture.markTime': '{time} ({passed} após o início)',
    'capture.markNote': 'Nota da marcação {mark}',
    'capture.notePlaceholder': 'O que aconteceu?',
    'capture.undo': 'Desfazer',
    'capture.undoMark': 'Desfazer marcação {mark}',
    'capture.undone': 'Desfeita',
    'capture.restore': 'Restaurar',
    'capture.restoreMark': 'Restaurar marcação {mark}',

    // Guided steps
    'capture.steps': 'Etapas guiadas',
    'capture.step.quiet': 'Minuto de silêncio',
    'capture.stepHelp.quiet':
        'Desconecte o Revvia do controlador. Deixe o veículo ligado e estacionado e não toque em nada por um minuto.',
    'capture.step.actions': 'Freio, modo e bateria',
    'capture.stepHelp.actions':
        'Uma coisa de cada vez: pressione o botão dela nesse momento e depois espere alguns segundos. Segure o freio por um tempo. Escreva o nível da bateria na nota.',
    'capture.quickMark.brake': 'Freio',
    'capture.quickMark.mode': 'Modo alterado',
    'capture.quickMark.battery': 'Nível da bateria',
    'capture.step.settings': 'Ler configurações',
    'capture.stepHelp.settings':
        'Lê as configurações novamente. Precisa do controlador com o próprio adaptador.',
    'capture.step.live': 'Dados ao vivo',
    'capture.stepHelp.live':
        'Lê dados ao vivo por um minuto, para comparar valores conhecidos. Precisa do controlador com o próprio adaptador.',
    'capture.step.program': 'Outro programa',
    'capture.stepHelp.program':
        'Como carregar um firmware. Inicie logo antes e termine quando estiver concluído.',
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
        'Desconecte o adaptador do computador e depois verifique os fios e se o veículo está ligado. Não tente outras velocidades com este adaptador: uma errada interfere no barramento CAN. Se algo no veículo não funcionar agora, desligue-o e ligue-o.',
    'capture.notesFirst':
        'Escreva abaixo o que aconteceu em cada marcação e depois salve o arquivo.',
    'capture.share':
        'Para ajudar, salve o arquivo e envie-o ao autor (veja Sobre).',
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
        'O registro de {date}, {time} foi cortado. Ele está armazenado até {end}.',
    'capture.unfinishedUsb':
        'Se o adaptador USB CAN ainda estiver conectado, desconecte-o do computador agora. Ele pode ter continuado ativo no barramento CAN sem o Revvia.',
    'capture.keep': 'Manter',
    'capture.save': 'Salvar arquivo',
    'capture.saving': 'Preparando o arquivo: {percent} %',
    'capture.saveFailed': 'O arquivo não pôde ser preparado.',
    'capture.saveIncomplete':
        'O arquivo foi salvo, mas o navegador não conseguiu ler todos os quadros. O arquivo diz quantos faltam.',
    'capture.showMarks': 'Marcações e notas',
    'capture.delete': 'Excluir',
    'capture.deleteQuestion':
        'Excluir este registro deste dispositivo? Isto não pode ser desfeito. Os arquivos que você salvou permanecem.',
    'capture.deleteDetails': '{date}, {time}, {duration}, {frames} quadros',
    'capture.deleteDetails#frames.one':
        '{date}, {time}, {duration}, {frames} quadro',
    'capture.deleteAll': 'Excluir todos os registros',
    'capture.deleteAllQuestion':
        'Excluir todos estes registros deste dispositivo? Isto não pode ser desfeito. Os arquivos salvos ficam, e também um registro que ainda está sendo feito.',
    'capture.deleteAllDetails':
        'Registros: {count}. Não salvos em arquivo, ou alterados desde então: {unsaved}.',
    'capture.deletingAll': 'Excluindo os registros',
    'capture.notExported': 'Você não o salvou em um arquivo.',
    'capture.changedSinceExport':
        'Você não o salvou em um arquivo desde a última alteração.',

    // Help
    'capture.private':
        'Antes de compartilhar um arquivo: ele contém todas as mensagens do veículo, suas notas, talvez configurações e, se o envio de um firmware ao controlador foi registrado, esse firmware.',
};
