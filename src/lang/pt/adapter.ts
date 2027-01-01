import type { LanguageData } from '../../i18n/languages';

// The Portuguese texts of en-us-adapter.ts, in the same order
export const ptAdapter: LanguageData = {
    'install.title': 'Instalar firmware do adaptador',
    'install.about': 'Sobre o adaptador CAN Bluetooth',
    'install.board':
        'Só para um M5Stack AtomS3-Lite. O Revvia recusa a maioria das outras placas, mas não consegue reconhecer todas elas.',
    'install.warning':
        'Conecte apenas o USB-C, e nada mais. Nunca conecte o adaptador ao veículo ao mesmo tempo.',
    'install.replaces':
        'Isto substitui o programa no adaptador. Se ele tem um firmware que funciona e que o Revvia instalou, os telefones e computadores continuam pareados. Caso contrário, o adaptador os esquece, e as etapas depois da instalação dizem como pareá-los novamente.',
    'install.unsupported':
        'Este navegador não consegue instalar firmware. Use o Chrome ou o Edge em um computador.',
    'install.before': 'Antes de instalar',
    'install.picture':
        'O adaptador na base CAN dele. O círculo marca o botão pequeno na lateral.',
    'install.step.unplug':
        'Desconecte o adaptador de tudo, também do veículo. Desconecte deste computador outras placas parecidas, porque a placa errada poderia ser sobrescrita.',
    'install.step.plug':
        'Conecte o adaptador a este computador com um cabo USB-C sem modificações. Nunca use o que você fez para o veículo. Alguns cabos só servem para carregar, e não funcionam.',
    'install.step.hold':
        'Segure o botão pequeno na lateral por cerca de 2 segundos, até uma luz verde acender. Depois solte-o. A luz se apaga novamente.',
    'install.step.choose':
        'Pressione "Instalar" e escolha o adaptador na lista. Ele geralmente se chama "USB JTAG/serial debug unit".',
    'install.start': 'Instalar',
    'install.again': 'Instalar novamente',
    'install.cancelled':
        'Nada foi escolhido. Se a lista estava vazia, use outro cabo USB-C, que possa transmitir dados, ou outra porta USB. Depois segure novamente o botão na lateral até a luz verde acender.',
    'install.keepConnected':
        'Não desconecte o adaptador e deixe esta página aberta.',
    'install.state.loading': 'Carregando e verificando o arquivo do firmware',
    'install.state.connecting': 'Conectando ao adaptador',
    'install.state.checking': 'Verificando se é a placa certa',
    'install.state.writing': 'Instalando',
    'install.state.verifying': 'Comparando o que foi instalado',
    'install.state.restarting': 'Reiniciando o adaptador',
    'install.state.done':
        'O firmware está no adaptador e foi relido para verificação.',
    'install.done': 'Instalado',
    'install.after.press':
        'Pressione o botão pequeno na lateral uma vez, brevemente. Isto inicia o novo firmware. A luz pode ficar apagada até esse momento.',
    'install.after.base':
        'Desconecte o USB-C. Se o adaptador não estiver na base CAN dele, encaixe-o nela. Depois conecte o USB-C novamente.',
    'install.after.light':
        'O adaptador funciona quando a luz pulsa lentamente em azul. Se ela continuar apagada, instale novamente. Uma luz vermelha longa com intervalos curtos significa que o hardware CAN não iniciou. Nesse caso, não conecte o adaptador ao veículo.',
    'install.after.pair':
        'Para usar o Bluetooth, pareie cada telefone ou computador, um de cada vez. Se ele já foi pareado antes, primeiro remova "Revvia CAN Bridge" nas configurações de Bluetooth dele. Nesse dispositivo, abra a página "Captura" e escolha "Adaptador CAN Bluetooth". Depois segure o botão grande em cima do adaptador por 3 segundos até piscar em ciano, e solte-o. Em até 60 segundos, pressione "Iniciar registro" e permita o pareamento.',
    'install.after.paired':
        'Os telefones e computadores que já estavam pareados continuam pareados. Agora eles também podem ler e gravar as configurações de um controlador Votol. Para parear um dispositivo novo, segure o botão grande em cima por 3 segundos até piscar em ciano, solte-o e conecte em até 60 segundos. Para que o adaptador esqueça todos, segure o botão grande em cima por 10 segundos, até ficar branco.',
    'install.after.use':
        'Use-o na página "Captura" para registrar. Para as configurações de um controlador Votol, pressione "Adaptador Bluetooth" ou "Adaptador USB" na página "Conexão". Ele não pode registrar e lidar com as configurações ao mesmo tempo.',

    'problem.firmwareDamaged':
        'O arquivo do firmware não é compatível com esta versão do Revvia, por isso nada foi instalado. Se o Revvia oferecer uma atualização, instale-a. Depois tente novamente.',
    'problem.firmwareMissing':
        'O firmware não pôde ser carregado, por isso nada foi instalado. Verifique a conexão com a internet. Se o Revvia oferecer uma atualização, instale-a. Depois tente novamente.',
    'problem.installConnect':
        'O adaptador não responde. Esta tentativa não alterou nada nele. Desconecte-o, conecte-o novamente, segure o botão na lateral até a luz verde acender e tente novamente.',
    'problem.installIncomplete':
        'A instalação não terminou, por isso o adaptador não funciona agora. Isto pode ser reparado: desconecte-o, conecte-o novamente, segure o botão na lateral até a luz verde acender e instale novamente.',
    'problem.installForSettings':
        'O adaptador está conectado para as configurações. Desconecte-o na página "Conexão" antes de instalar.',
    'problem.installInUse':
        'O adaptador não pôde ser aberto, por isso nada foi alterado nele. Feche outros programas e abas que o usam. Depois desconecte-o, conecte-o novamente e espere um minuto. Para Linux, veja "Como começar?".',
    'problem.installOtherBoard':
        'Isto não parece ser um M5Stack AtomS3-Lite, ou ele está bloqueado. Nada foi alterado nele. Se for um, desconecte-o e tente novamente. Se não for, desconecte-o e conecte-o novamente para iniciar o próprio programa dele.',
    'problem.installOtherDevice':
        'Este é outro dispositivo, por isso nada foi alterado nele. Escolha o adaptador na lista.',
    'problem.installRecording':
        'Um registro está em andamento. Pare-o antes de instalar.',
};
