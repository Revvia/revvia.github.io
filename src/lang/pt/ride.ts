import type { LanguageData } from '../../i18n/languages';

// The Portuguese texts of en-us-ride.ts, in the same order
export const ptRide: LanguageData = {
    'ride.page': 'Trajeto',
    'tab.speedometer': 'Velocímetro',
    'tab.rides': 'Trajetos',

    // GPS
    'gps.title': 'Velocidade por GPS',
    'gps.turnOn': 'Ativar GPS',
    'gps.turnOff': 'Desativar GPS',
    'gps.signal.checking': 'Verificando o GPS',
    'gps.signal.good': 'Sinal de GPS bom',
    'gps.signal.lost': 'Sem sinal de GPS',
    'gps.signal.off': 'O GPS está desativado',
    'gps.signal.unsupported':
        'Este navegador não oferece localização para páginas da web.',
    'gps.signal.waiting': 'Aguardando o GPS. Funciona melhor ao ar livre.',
    'gps.signal.weak': 'Sinal de GPS fraco',
    'gps.accuracy': 'posição ± {accuracy}',
    'gps.retry': 'Tentar de novo',
    'gps.unknownSpeed': 'Velocidade desconhecida',

    // Recording
    'ride.start': 'Iniciar trajeto',
    'ride.stop': 'Parar trajeto',
    'ride.stopQuestion':
        'Encerrar este trajeto? Ele ainda está sendo registrado.',
    'ride.keep': 'Continuar registrando',
    'ride.stopStore': 'Parar e armazenar',
    'ride.stopping': 'Armazenando o trajeto',
    'ride.stored': 'O trajeto está armazenado neste dispositivo.',
    'ride.showStored': 'Mostrar este trajeto',
    'ride.time': 'Tempo',
    'ride.distance': 'Distância',
    'ride.energy': 'Energia usada',
    'ride.nothing':
        'Ainda não há nada para registrar. Conecte o controlador ou ative o GPS na aba Velocímetro.',
    'ride.nothing.denied':
        'Ainda não há nada para registrar. Conecte o controlador ou permita a localização para este site.',
    'ride.nothing.unsupported':
        'Ainda não há nada para registrar. Conecte o controlador.',
    'ride.lost.controller':
        'O controlador não está mais conectado. Apenas o GPS é registrado até você conectá-lo novamente.',
    'ride.empty':
        'Não havia nada para registrar, por isso nenhum trajeto foi armazenado.',
    'ride.bar': 'Registrando um trajeto',
    'ride.bar.cutOff': 'O último trajeto foi cortado.',
    'ride.bar.problem': 'Houve um problema com um trajeto.',

    // List
    'ride.list': 'Trajetos neste dispositivo',
    'ride.none': 'Ainda não há trajetos.',
    'ride.title': '{date}, {time}',
    'ride.noGps': 'sem GPS',
    'ride.distanceUnknown': 'distância desconhecida',
    'ride.noController': 'sem controlador',
    'ride.energyUnknown': 'energia desconhecida',
    'ride.imported': 'de um arquivo',
    'ride.cutOff': 'falta o final',
    'ride.inOtherTab': 'Sendo registrado ou aberto em outra aba',
    'ride.open': 'Mostrar',
    'ride.openNamed': 'Mostrar o trajeto de {title}',
    'ride.openFile': 'Abrir arquivo de trajeto',
    'ride.opening':
        'Abrindo o arquivo. Um trajeto longo pode demorar um pouco.',
    'ride.space':
        'Os trajetos usam cerca de {used}. Há espaço para mais cerca de {left}.',
    'ride.spaceUnknown': 'Os trajetos usam cerca de {used}.',
    'ride.delete': 'Excluir trajeto',
    'ride.deleteQuestion':
        'Excluir este trajeto deste dispositivo? Isto não pode ser desfeito. Os arquivos que você salvou permanecem.',
    'ride.notExported':
        'Ele não está em um arquivo ou foi alterado desde então',

    // One ride
    'ride.back': 'Todos os trajetos',
    'ride.loading': 'Carregando o trajeto',
    'ride.note': 'Nota',
    'ride.warning.cutOff':
        'Falta o final, porque a página foi fechada ou nada mais pôde ser armazenado.',
    'ride.warning.clock':
        'O relógio deste dispositivo foi alterado, ou o dispositivo entrou em suspensão. Os horários e a duração podem estar errados.',
    'ride.warning.settings':
        'As configurações ou o controlador mudaram durante este trajeto.',
    'ride.group.ride': 'Trajeto',
    'ride.group.energy': 'Energia da bateria',
    'ride.group.heat': 'Calor',
    'ride.group.rpm': 'Rotação do motor e velocidade por GPS',
    'ride.group.hills': 'Ladeiras (estimativa)',
    'ride.number.duration': 'Duração',
    'ride.number.distance': 'Distância',
    'ride.number.averageSpeed': 'Velocidade média',
    'ride.number.highestSpeed': 'Velocidade mais alta',
    'ride.number.positive': 'Usada (corrente positiva)',
    'ride.number.positivePer': 'Usada a cada {distance}',
    'ride.number.negative': 'Recuperada (corrente negativa)',
    'ride.number.negativePer': 'Recuperada a cada {distance}',
    'ride.number.controllerTempHighest': 'Controlador, mais alta',
    'ride.number.controllerTempLimit': 'Controlador, limite',
    'ride.number.controllerTempNear':
        'Controlador, tempo a menos de {margin} do limite',
    'ride.number.controllerTempOver': 'Controlador, tempo no limite ou acima',
    'ride.number.motorTempHighest': 'Motor, mais alta',
    'ride.number.motorTempLimit': 'Motor, primeiro limite',
    'ride.number.motorTempNear': 'Motor, tempo a menos de {margin} do limite',
    'ride.number.motorTempOver': 'Motor, tempo no limite ou acima',
    'ride.number.rpmPerKmh': 'RPM para cada km/h',
    'ride.number.rpmPerMph': 'RPM para cada mph',
    'ride.number.rpmSpread': 'Faixa usual, para cada {speed}',
    'ride.number.speedAt': 'Velocidade a 1000 RPM',
    'ride.number.climb': 'Subida',
    'ride.number.descent': 'Descida',
    'ride.number.lift': 'Energia para subir',
    'ride.number.drop': 'Energia liberada ao descer',
    'ride.range': '{low} a {high} {unit}',
    'ride.tooRough': 'Impreciso demais para dizer',
    'ride.weight': 'Peso total em {unit}: veículo, condutor e carga',
    'ride.weightInvalid': 'Digite um peso de {min} a {max} {unit}.',
    'ride.charts': 'Gráficos',
    'ride.axis': 'Gráficos por',
    'ride.axis.time': 'Tempo',
    'ride.axis.distance': 'Distância',
    'ride.chartHelp':
        'Aponte para um gráfico para ver o mesmo momento em todos eles. A altitude é contada a partir do início.',
    'metric.gpsSpeed': 'Velocidade por GPS',
    'metric.elevation': 'Variação de altitude',

    // File
    'ride.file': 'Salvar em arquivo',
    'ride.includeHills': 'Incluir ladeiras',
    'ride.includePositions': 'Incluir posições',
    'ride.save': 'Salvar arquivo de trajeto',

    // Comparing
    'ride.compare': 'Comparar',
    'ride.compareWith': 'Outro trajeto',
    'ride.compareNone': 'Isto precisa de um segundo trajeto.',
    'ride.compareTitle': 'Dois trajetos',
    'ride.compareBack': 'Voltar ao trajeto',
    'ride.first': 'Primeiro',
    'ride.second': 'Segundo',
    'ride.value': 'Valor',
    'ride.settings': 'Configurações diferentes',
    'ride.settingsSame': 'As configurações são as mesmas.',
    'ride.settingsUnknown':
        'As configurações de um destes trajetos não foram lidas, por isso não podem ser comparadas.',
};
