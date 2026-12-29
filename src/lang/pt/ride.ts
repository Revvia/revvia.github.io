import { html } from 'fudgel';
import type { LanguageData } from '../../i18n/languages';

// The Portuguese texts of en-us-ride.ts, in the same order
export const ptRide: LanguageData = {
    'ride.page': 'Trajeto',
    'tab.speedometer': 'Velocímetro',
    'tab.rides': 'Trajetos',

    // GPS
    'gps.title': 'Velocidade por GPS',
    'gps.explainHtml': html`
        <p>
            Velocidade, distância e altitude. Sua posição só é armazenada em
            trajetos que você registra, neste dispositivo, e nunca é enviada
            pela internet.
        </p>
    `,
    'gps.turnOn': 'Ativar GPS',
    'gps.turnOff': 'Desativar GPS',
    'gps.signal.checking': 'Verificando o GPS',
    'gps.signal.denied':
        'O navegador bloqueia a localização. Permita-a para este site nas configurações do navegador e verifique se a localização está ativada.',
    'gps.signal.good': 'Sinal de GPS bom',
    'gps.signal.lost': 'Sem sinal de GPS',
    'gps.signal.off': 'O GPS está desativado',
    'gps.signal.unsupported':
        'Este navegador não oferece localização para páginas da web.',
    'gps.signal.waiting': 'Aguardando o GPS. Funciona melhor ao ar livre.',
    'gps.signal.weak': 'Sinal de GPS fraco',
    'gps.accuracy': 'posição ± {accuracy}',
    'gps.derived':
        'Calculado a partir das posições: alguns segundos de atraso e menos exato.',
    'gps.retry': 'Tentar de novo',
    'gps.unknownSpeed': 'Velocidade desconhecida',
    'gps.notice':
        'Olhe para a estrada, não para isto. Não toque em nada enquanto conduz. Isto não substitui o velocímetro do veículo.',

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
    'ride.nothing.lost':
        'Nada é registrado ainda: sem sinal de GPS e sem controlador.',
    'ride.nothing.waiting':
        'Nada é registrado ainda: sem sinal de GPS e sem controlador.',
    'ride.lost':
        'Nada é registrado agora. O trajeto continua quando o controlador ou o GPS voltar.',
    'ride.lost.controller':
        'O controlador não está mais conectado. Apenas o GPS é registrado até você conectá-lo novamente.',
    'ride.noSignal':
        'Sem sinal de GPS, por isso apenas o controlador é registrado, sem velocidade, distância e altitude.',
    'ride.onlyGps':
        'Sem o controlador, apenas o GPS é registrado, com suas posições. Elas ficam neste dispositivo.',
    'ride.withGps':
        'Um trajeto também contém suas posições. Elas ficam neste dispositivo.',
    'ride.onlyController':
        'Para velocidade, distância e altitude, ative o GPS na aba Velocímetro.',
    'ride.keepOpen': 'Mantenha o Revvia aberto e em primeiro plano.',
    'ride.empty':
        'Não havia nada para registrar, por isso nenhum trajeto foi armazenado.',
    'ride.bar': 'Registrando um trajeto',
    'ride.bar.cutOff': 'O último trajeto foi cortado.',
    'ride.bar.problem': 'Houve um problema com um trajeto.',
    'ride.cutOffNews':
        'O último trajeto foi cortado, porque a página foi fechada ou carregada novamente. Tudo até esse momento está armazenado.',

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
    'ride.notePlaceholder': 'O que houve de especial?',
    'ride.warning.cutOff':
        'Falta o final, porque a página foi fechada ou nada mais pôde ser armazenado.',
    'ride.warning.hiddenOnce':
        'Há uma lacuna, porque o Revvia ficou em segundo plano uma vez.',
    'ride.warning.hidden':
        'Há lacunas, porque o Revvia ficou em segundo plano {count} vezes.',
    'ride.warning.hidden#count.one':
        'Há lacunas, porque o Revvia ficou em segundo plano {count} vez.',
    'ride.warning.clock':
        'O relógio deste dispositivo foi alterado, ou o dispositivo entrou em suspensão. Os horários e a duração podem estar errados.',
    'ride.warning.distance':
        'A distância só conta {known} de {all}. O resto não tinha um bom sinal de GPS.',
    'ride.warning.noDistance':
        'A distância não é conhecida. O GPS forneceu posições de menos, ou sem exatidão suficiente ou sem velocidade.',
    'ride.warning.calculated':
        'Este dispositivo não forneceu todas as velocidades, por isso elas foram calculadas a partir das posições. Isso é inexato demais para a velocidade mais alta.',
    'ride.warning.energy':
        'A energia só conta {known} de {all}. O resto não tinha dados do controlador.',
    'ride.warning.noEnergy':
        'A energia não é conhecida, porque o controlador forneceu valores raramente demais.',
    'ride.warning.settings':
        'As configurações ou o controlador mudaram durante este trajeto.',
    'ride.warning.noHills':
        'Este arquivo foi salvo sem ladeiras, por isso não há altitude. Quem o salvou pode incluí-las.',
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
    'ride.help.energy':
        'Tensão da bateria vezes corrente da bateria, somadas ao longo do tempo. A corrente negativa provavelmente carrega a bateria, mas ninguém confirmou isso ainda. Os valores a cada {distance} precisam de pelo menos 500 m (0,3 mi) com GPS e controlador.',
    'ride.help.heat':
        'Limites: onde o controlador começa a reduzir a potência. Se não há nenhum aqui, as configurações não foram lidas.',
    'ride.help.rpm':
        'De partes com velocidade constante de pelo menos 20 km/h (12 mph) e bom GPS. Para verificar o display, divida a rotação do motor (RPM) pela velocidade nele no mesmo momento. Se o resultado for menor que o número aqui, o display mostra demais. Nunca leia números enquanto conduz. Deixe um passageiro ou uma câmera fazer isso.',
    'ride.help.rpmMissing':
        'Dados insuficientes: precisa do controlador, de bom GPS e de pelo menos 5 partes de 5 segundos a uma velocidade constante de 20 km/h (12 mph) ou mais.',
    'ride.help.hills':
        'A altitude de um telefone muitas vezes está errada em 10 m (33 ft). O primeiro número só tem ladeiras de pelo menos {threshold}; o segundo, todas as pequenas mudanças, inclusive os erros. O valor real muito provavelmente está entre eles. Ladeiras muito curtas, e as dos primeiros 2 minutos ou depois de um sinal perdido, podem faltar. A energia é apenas peso vezes altura. A bateria fornece mais, por causa das perdas. A descida também move o veículo, então não subtraia isto da energia usada.',
    'ride.help.hillsMissing':
        'Dados insuficientes: precisa de bom GPS com altitudes durante quase todo o trajeto, e de pelo menos 500 m (0,3 mi).',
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
    'ride.placesHelp':
        'Só compartilhe este arquivo com pessoas em quem você confia. Velocidade, distância e principalmente ladeiras podem mostrar onde você mora, e posições mostram isso diretamente. Ele também contém sua nota, peso, potência e configurações. Para um backup, inclua as duas coisas.',
    'ride.save': 'Salvar arquivo de trajeto',

    // Comparing
    'ride.compare': 'Comparar',
    'ride.compareFair':
        'Só compare trajetos na mesma rota, com clima parecido e com um controlador igualmente aquecido no início.',
    'ride.compareMissing':
        '"-" significa não conhecido. A energia para ladeiras precisa do peso, que você pode digitar na página de cada trajeto.',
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
