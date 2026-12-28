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
            Isto usa o GPS do seu telefone ou computador para medir velocidade,
            distância e altitude. Funciona com ou sem um controlador. Em
            seguida, seu navegador pede permissão.
        </p>
        <ul>
            <li>
                Sua posição só é armazenada em trajetos que você registra, neste
                dispositivo. O Revvia nunca a envia pela internet, e não há
                mapa.
            </li>
            <li>
                Quando você salva um trajeto em um arquivo para compartilhar, as
                posições e as ladeiras ficam de fora, a menos que você escolha
                incluí-las.
            </li>
            <li>
                O GPS só é usado enquanto o velocímetro está aberto ou um
                trajeto é registrado. Você pode desativá-lo novamente aqui.
            </li>
        </ul>
    `,
    'gps.turnOn': 'Ativar GPS',
    'gps.turnOff': 'Desativar GPS',
    'gps.signal.checking': 'Verificando o GPS',
    'gps.signal.denied':
        'O navegador não permite que o Revvia use a localização. Permita-a nas configurações do navegador para este site e verifique se a localização está ativada.',
    'gps.signal.good': 'Sinal de GPS bom',
    'gps.signal.lost': 'Sem sinal de GPS',
    'gps.signal.off': 'O GPS está desativado',
    'gps.signal.unsupported':
        'Este navegador não oferece localização para páginas da web.',
    'gps.signal.waiting': 'Aguardando o GPS. Funciona melhor ao ar livre.',
    'gps.signal.weak': 'Sinal de GPS fraco',
    'gps.accuracy': 'posição ± {accuracy}',
    'gps.derived':
        'Este dispositivo não informa a velocidade, por isso ela é calculada a partir das posições. Ela atrasa alguns segundos e é menos exata.',
    'gps.retry': 'Tentar de novo',
    'gps.unknownSpeed': 'Velocidade desconhecida',
    'gps.notice':
        'Olhe para a estrada, não para isto. Inicie antes de sair e não toque em nada enquanto conduz. Isto não substitui o velocímetro do veículo.',
    'gps.units': 'As unidades podem ser alteradas em Configurações do app.',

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
        'Nada é registrado ainda. O GPS não tem sinal, e o controlador não está conectado.',
    'ride.nothing.waiting':
        'Nada é registrado ainda. O GPS não tem sinal, e o controlador não está conectado.',
    'ride.lost':
        'Nada é registrado no momento. O trajeto continua quando o controlador ou o GPS voltar.',
    'ride.lost.controller':
        'O controlador não está mais conectado. Apenas o GPS é registrado até você conectá-lo novamente.',
    'ride.noSignal':
        'O GPS não tem sinal, por isso não há velocidade, distância e altitude até ele voltar. O controlador é registrado.',
    'ride.onlyGps':
        'O controlador não está conectado, por isso apenas o GPS é registrado, com suas posições. Elas ficam neste dispositivo. O controlador é incluído quando você o conectar.',
    'ride.withGps':
        'O GPS está ativado, por isso um trajeto também contém suas posições. Elas ficam neste dispositivo.',
    'ride.onlyController':
        'Sem GPS, não há velocidade, distância nem altitude. Você pode ativá-lo na aba Velocímetro.',
    'ride.keepOpen':
        'Mantenha o Revvia aberto e em primeiro plano. Os navegadores não fornecem dados a páginas ocultas.',
    'ride.empty':
        'Não havia nada para registrar, por isso nenhum trajeto foi armazenado.',
    'ride.bar': 'Registrando um trajeto',
    'ride.bar.cutOff': 'O último trajeto foi cortado.',
    'ride.bar.problem': 'Houve um problema com um trajeto.',
    'ride.cutOffNews':
        'O último trajeto foi cortado, porque a página foi fechada ou carregada novamente. Tudo até esse momento está armazenado. Nada é registrado agora. Inicie um novo trajeto para continuar.',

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
    'ride.notePlaceholder':
        'O que houve de especial? Por exemplo, uma configuração alterada',
    'ride.warning.cutOff':
        'Falta o final, porque a página foi fechada ou nada mais pôde ser armazenado.',
    'ride.warning.hiddenOnce':
        'O Revvia ficou em segundo plano uma vez. Há uma lacuna, porque os navegadores interrompem os dados nesse caso.',
    'ride.warning.hidden':
        'O Revvia ficou em segundo plano {count} vezes. Há lacunas, porque os navegadores interrompem os dados nesse caso.',
    'ride.warning.hidden#count.one':
        'O Revvia ficou em segundo plano {count} vez. Há lacunas, porque os navegadores interrompem os dados nesse caso.',
    'ride.warning.clock':
        'O relógio deste dispositivo foi alterado, ou o dispositivo entrou em suspensão. Os horários e a duração podem estar errados.',
    'ride.warning.distance':
        'A distância só é conhecida para {known} de {all}. O resto não tinha um bom sinal de GPS e não é contado.',
    'ride.warning.noDistance':
        'A distância não é conhecida. O GPS forneceu posições, mas raramente demais, sem exatidão suficiente ou sem velocidade.',
    'ride.warning.calculated':
        'As velocidades foram calculadas a partir das posições, porque este dispositivo não forneceu todas. A velocidade mais alta seria inexata demais, por isso ela falta.',
    'ride.warning.energy':
        'A energia só é conhecida para {known} de {all}. O resto não tinha dados do controlador e não é contado.',
    'ride.warning.noEnergy':
        'A energia não é conhecida. O controlador forneceu valores, mas raramente demais.',
    'ride.warning.settings':
        'As configurações ou o controlador mudaram durante este trajeto.',
    'ride.warning.noHills':
        'As ladeiras ficaram de fora quando este arquivo foi salvo, por isso não há altitude. Quem o salvou pode incluí-las.',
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
        'Tensão da bateria vezes corrente da bateria, somadas ao longo do tempo. A corrente negativa provavelmente carrega a bateria, porque o exemplo na documentação do protocolo a mostra junto com "Regen". Ninguém confirmou isto em um veículo ainda. Os valores a cada {distance} precisam de pelo menos 500 m (0,3 mi) com GPS e controlador ao mesmo tempo.',
    'ride.help.heat':
        'Os limites são os das configurações do controlador, onde ele começa a reduzir a potência. Se não há limites aqui, as configurações não foram lidas.',
    'ride.help.rpm':
        'De partes do trajeto com velocidade constante de pelo menos 20 km/h (12 mph) e um bom sinal de GPS. Para verificar o display: divida a rotação do motor (RPM) pela velocidade no display no mesmo momento. Se o resultado for menor que o número aqui, o display mostra demais. Nunca leia números enquanto conduz. Deixe um passageiro fazer isso ou use uma câmera para filmar os dois.',
    'ride.help.rpmMissing':
        'Isto precisa de pelo menos 5 partes de 5 segundos com velocidade constante de pelo menos 20 km/h (12 mph), um bom sinal de GPS e o controlador.',
    'ride.help.hills':
        'A altitude de um telefone muitas vezes está errada em 10 m (33 ft), e o erro muda devagar, o que parece ladeiras. Por isso, um telefone não consegue mostrar ladeiras pequenas. O primeiro número só tem ladeiras de pelo menos {threshold}. O segundo tem todas as pequenas mudanças, inclusive os erros. O valor real muito provavelmente está entre eles, mas ladeiras muito curtas podem faltar nos dois. As primeiras altitudes de um trajeto muitas vezes estão erradas, e também as primeiras depois que o sinal foi perdido. Por isso, uma ladeira que está apenas nos 2 minutos seguintes não conta. Quando os dois números estão distantes demais, ou não há nenhuma ladeira grande, não há número. A energia é apenas peso vezes altura. A bateria fornece mais do que isso, porque uma parte se perde como calor. A descida também move o veículo, então não subtraia isto da energia usada para comparar trajetos.',
    'ride.help.hillsMissing':
        'Isto precisa de altitudes e de um bom sinal de GPS durante quase todo o trajeto, e de pelo menos 500 m (0,3 mi). Quando o telefone repete a mesma altitude por mais de um minuto de condução, ela não é usada.',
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
    'ride.fileHelp':
        'Para um backup, outro dispositivo ou alguém que ajuda você, inclusive uma IA. O arquivo sempre contém todos os outros valores, sua nota, o peso, a data e a hora e as configurações do controlador. Posições, altitudes e quanto o trajeto subiu e desceu só estão nele quando você as escolhe abaixo. A hora no nome do arquivo é UTC, por isso não mostra seu fuso horário. Nada é enviado pela internet.',
    'ride.includeHills': 'Incluir ladeiras',
    'ride.includePositions': 'Incluir posições',
    'ride.placesHelp':
        'Só compartilhe este arquivo com pessoas em quem você confia. Ele sempre contém sua nota, o peso, a velocidade, a distância e, com o controlador, a potência. A potência também mostra aproximadamente onde havia subidas. Com um mapa, um programa às vezes consegue descobrir a partir disso a sua rota e, portanto, onde você mora. Com as ladeiras, isso é muito mais fácil. As posições mostram isso diretamente. Para um backup, inclua as duas coisas.',
    'ride.save': 'Salvar arquivo de trajeto',

    // Comparing
    'ride.compare': 'Comparar',
    'ride.compareHelp':
        'Mostra outro trajeto ao lado deste e o que é diferente nas configurações.',
    'ride.compareFair':
        'Compare trajetos na mesma rota, com clima parecido e com um controlador igualmente aquecido no início. Caso contrário, o calor e a energia diferem sem nenhuma alteração das configurações.',
    'ride.compareMissing':
        '"-" significa que isto não é conhecido para o trajeto. A energia para ladeiras precisa do peso, que você pode digitar na página de cada trajeto.',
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
