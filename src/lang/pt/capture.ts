import type { LanguageData } from '../../i18n/languages';

// The Portuguese texts of en-us-capture.ts, in the same order
export const ptCapture: LanguageData = {
    'capture.title': 'Captura',

    // Choices
    'capture.adapter': 'Adaptador',
    'capture.source.bluetooth': 'Adaptador CAN Bluetooth',
    'capture.source.usb': 'Adaptador USB CAN com candleLight',
    'capture.source.usbSerial': 'Adaptador USB CAN como porta serial',
    'capture.bitRate': 'Velocidade do barramento CAN',
    'capture.kbit': '{count} kbit/s',

    // Recording
    'capture.start': 'Iniciar registro',
    'capture.stop': 'Parar registro',
    'capture.connecting': 'Conectando ao adaptador',
    'capture.questionParked':
        'O veículo está estacionado e continua estacionado durante o registro.',
    'capture.questionAgree': 'Registrar com este adaptador',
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
    'capture.busErrors':
        'Só erros são recebidos. A velocidade provavelmente está errada. Pare e tente outra.',
    'capture.warning.damaged':
        'Algumas mensagens do adaptador não puderam ser lidas, por isso podem faltar quadros.',

    // Marks
    'capture.mark': 'Marcar',
    'capture.markKey': 'Alt+M',
    'capture.marks': 'Marcações',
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
    'capture.step.actions': 'Freio, modo e bateria',
    'capture.quickMark.brake': 'Freio',
    'capture.quickMark.mode': 'Modo alterado',
    'capture.quickMark.battery': 'Nível da bateria',
    'capture.step.settings': 'Ler configurações',
    'capture.step.live': 'Dados ao vivo',
    'capture.step.program': 'Outro programa',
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
    'capture.notesFirst':
        'Escreva abaixo o que aconteceu em cada marcação e depois salve o arquivo.',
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
    'capture.unfinishedUsb':
        'Se o adaptador USB CAN ainda estiver conectado, desconecte-o do computador agora. Ele pode ter continuado ativo no barramento CAN sem o Revvia.',
    'capture.keep': 'Manter',
    'capture.save': 'Salvar arquivo',
    'capture.saving': 'Preparando o arquivo: {percent} %',
    'capture.saveFailed': 'O arquivo não pôde ser preparado.',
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

    // Help
};
