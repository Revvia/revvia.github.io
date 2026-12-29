import { html } from 'fudgel';
import type { LanguageData } from '../../i18n/languages';

// The Portuguese texts of en-us-capture.ts, in the same order
export const ptCapture: LanguageData = {
    'capture.title': 'Captura',
    'capture.contentsHtml': html` <p>
        O arquivo de captura contém tudo do adaptador CAN, do outro adaptador
        conectado e também do GPS se você o ativar aqui ou para um trajeto. Ele
        <b>não</b> é enviado automaticamente para lugar algum.
    </p>`,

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
    'capture.safety': 'Não use o telefone enquanto conduz.',

    // Recording
    'capture.start': 'Iniciar registro',
    'capture.stop': 'Parar registro',
    'capture.connecting': 'Conectando ao adaptador',
    'capture.connectingHelp':
        'Escolha o seu adaptador na lista. Se o telefone perguntar se deve parear, permita.',
    'capture.question':
        'Este adaptador participa do barramento CAN. Se a velocidade do barramento não for realmente de {count} kbit/s, partes do veículo podem parar de funcionar até o veículo ser desligado e ligado.',
    'capture.continue': 'Continuar',
    'capture.stopping':
        'Armazenando os últimos quadros. Isto pode levar alguns segundos.',
    // In the bar below every page, so these are short
    'capture.bar.recording': 'Registrando CAN',
    'capture.bar.stopping': 'Obtendo os últimos quadros',
    'capture.bar.disconnected': 'Adaptador desconectado',
    'capture.bar.errors': 'Só erros, velocidade errada?',
    'capture.bar.quiet': 'Nada recebido',
    'capture.bar.wrongSpeed':
        'Nada recebido. Pare o registro se o veículo estiver ligado',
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
    'capture.live': 'Dados ao vivo',
    'capture.positions': 'Posições',
    'capture.missingUnknown': '{count}, talvez mais',
    'capture.neverReceived':
        'Nada é recebido. O veículo está ligado? CAN H e CAN L estão conectados, e não trocados? Se tudo isso estiver certo, tente outra velocidade.',
    'capture.neverReceivedSpeed':
        'Nada é recebido. Se o veículo estiver ligado, pare o registro e desconecte o adaptador do computador: a velocidade provavelmente está errada, e isso interfere no barramento CAN.',
    'capture.nothingNow':
        'Nada é recebido agora. Se o veículo estiver ligado, pare o registro, conecte o adaptador novamente e inicie outro registro.',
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

    // Also recorded
    'capture.gps': 'Registrar posições GPS',
    'capture.connect':
        'Conectar o controlador para registrar também os dados ao vivo dele',

    // Scripts: what to do for each mark
    'capture.script': 'Roteiro',
    'capture.script.none': 'Nenhum, só numerar as marcações',
    'capture.script.brakes': 'Freios',
    'capture.script.switches': 'Luzes e interruptores',
    'capture.script.gears': 'Marchas',
    'capture.script.own': 'Meu próprio',
    'capture.ownScript': 'Seu roteiro, uma linha para cada marcação',
    'capture.scriptHelp':
        'Faça o que a linha diz, pressione Marcar e espere 2 segundos.',
    'capture.scriptAgain': 'Recomeçar',
    'capture.scriptDone': 'O roteiro terminou.',
    'capture.back': 'Anterior',
    'capture.skip': 'Pular',
    'capture.line.frontOn': 'Acione o freio dianteiro',
    'capture.line.frontOff': 'Solte o freio dianteiro',
    'capture.line.rearOn': 'Acione o freio traseiro',
    'capture.line.rearOff': 'Solte o freio traseiro',
    'capture.line.lightOn': 'Acenda a luz',
    'capture.line.lightOff': 'Apague a luz',
    'capture.line.leftOn': 'Ligue a seta esquerda',
    'capture.line.leftOff': 'Desligue a seta esquerda',
    'capture.line.rightOn': 'Ligue a seta direita',
    'capture.line.rightOff': 'Desligue a seta direita',
    'capture.line.hornOn': 'Aperte a buzina',
    'capture.line.hornOff': 'Solte a buzina',
    'capture.line.standDown': 'Abaixe o descanso lateral',
    'capture.line.standUp': 'Levante o descanso lateral',
    'capture.line.gearLow': 'Mude para a marcha baixa',
    'capture.line.gearMid': 'Mude para a marcha média',
    'capture.line.gearHigh': 'Mude para a marcha alta',
    'capture.line.reverseOn': 'Ative a ré',
    'capture.line.reverseOff': 'Desative a ré',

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
        'Desconecte o adaptador do computador e depois verifique os fios e a velocidade. Se algo no veículo não funcionar agora, desligue e ligue o veículo.',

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
    'capture.save': 'Salvar arquivo',
    'capture.saveWith': 'Salvar com posições GPS',
    'capture.saveWithout': 'Salvar sem posições',
    'capture.positionsHelp':
        'Este registro tem posições GPS, que podem mostrar onde você mora.',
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
    'capture.exportedPart': 'Você só o salvou sem posições.',
    'capture.changedSinceExport':
        'Você não o salvou em um arquivo desde a última alteração.',
    'capture.private':
        'Um arquivo contém todas as mensagens do veículo, suas notas e talvez configurações e firmware.',
};
