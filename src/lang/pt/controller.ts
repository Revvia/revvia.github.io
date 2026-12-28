import type { LanguageData } from '../../i18n/languages';

// The Portuguese texts of en-us-controller.ts, in the same order
export const ptController: LanguageData = {
    'controller.title': 'Controlador',
    'controller.editing':
        'Toque no nome de uma configuração para ver o que ela faz. Suas alterações ficam no app até você gravá-las no controlador ou salvá-las em um arquivo.',
    'controller.original': 'Software original:',
    'controller.raw': 'Armazenado como',
    'controller.unknownValue': 'Desconhecido',

    // What the connection is doing. These are in the header, so keep them short.
    'state.notConnected': 'Offline',
    'state.connecting': 'Conectando',
    'state.reconnecting': 'Reconectando',
    'state.reading': 'Lendo',
    'state.noAnswer': 'Sem resposta',
    'state.live': 'Ao vivo',
    'state.paused': 'Pausado',
    'state.writing': 'Gravando',
    'state.comparing': 'Comparando',
    'header.connection': 'Conexão:',
    'header.fault': 'Falha. Mostrar no painel.',

    // Buttons
    'action.cancel': 'Cancelar',
    'action.close': 'Fechar esta mensagem',
    'action.closeFile': 'Fechar arquivo',
    'action.connect': 'Conectar',
    'action.disconnect': 'Desconectar',
    'confirm.wait':
        'O botão para continuar poderá ser usado após {count} segundos.',
    'confirm.wait#count.one':
        'O botão para continuar poderá ser usado após {count} segundo.',
    'confirm.left': 'O botão para continuar poderá ser usado em {count} s.',
    'confirm.ready': 'O botão para continuar já pode ser usado.',
    'action.keep': 'Cancelar',
    'action.reconnect': 'Reconectar',
    'action.showFaults': 'Mostrar',
    'action.showVehicle': 'Mostrar as configurações do controlador',
    'action.showWrite': 'Mostrar',
    'action.tryAgain': 'Tentar de novo',

    // Changing settings
    'edit.onlyFits':
        'Isso é apenas o que pode ser armazenado. Nenhuma fonte diz quais valores são seguros.',
    'edit.range': '{min} a {max}',
    'edit.riskAction': 'Alterar',
    'edit.riskNote':
        'Isto ainda não altera o controlador. Você grava todas as alterações juntas mais tarde.',
    'edit.rounded':
        'O controlador não consegue armazenar {typed} com exatidão. O valor será {stored}.',
    'edit.still': 'Não usado, continua {value}',
    'edit.undo': 'Desfazer',
    'edit.undoField': 'Desfazer: {field}',
    'edit.unlimited':
        'Os limites não são conhecidos. Tenha cuidado com valores muito distantes do original.',
    'edit.was': 'Alterado, era {value}',

    // The list of all changes
    'changes.back': 'Voltar às configurações',
    'changes.dangerous': 'Perigoso.',
    'changes.discard': 'Descartar tudo',
    'changes.discardQuestion':
        'Voltar às configurações que foram lidas ou abertas? Depois disso, suas alterações serão perdidas.',
    'changes.inController':
        'Você também tem alterações nas configurações do controlador. Elas não estão no controlador.',
    'changes.inControllerMaybe':
        'Você também tem alterações nas configurações do controlador. Elas podem estar no controlador.',
    'changes.inFile': 'Você também tem alterações no arquivo aberto.',
    'changes.many': '{count} alterações',
    'changes.many#count.one': '{count} alteração',
    'changes.maybeInController': '{changes}, talvez já no controlador',
    'changes.none': 'Não há alterações.',
    'changes.notWritten':
        'Estas alterações estão apenas no app. A próxima página as grava no controlador, depois que você as confirmar. Você também pode salvá-las em um arquivo.',
    'changes.notInController': '{changes}, não no controlador',
    'changes.one': '1 alteração',
    'changes.review': 'Revisar',
    'changes.show': 'Mostrar',
    'changes.some': '{count} de {total} alterações',
    'changes.some#total.one': '{count} de {total} alteração',
    'changes.title': 'Revisar alterações',
    'changes.to': 'muda para',
    'changes.unused': 'Ainda não usado.',
    'changes.write': 'Gravar no controlador ...',

    // Writing to the controller
    'write.title': 'Gravar no controlador',
    'write.untested':
        'A gravação ainda não foi testada em um controlador real, apenas em um simulado. Ela foi feita com base no que se sabe sobre o software original. Não confie nela.',
    'write.help':
        'Estas configurações mudam no controlador. Todas as outras ficam como estão. O Revvia primeiro lê as configurações novamente e armazena um backup; depois grava e relê as configurações para comparar.',
    'write.paused':
        'Os dados ao vivo estão parados, por isso as configurações não estão sendo lidas agora. Inicie-os para continuar.',
    'write.source': 'Estas configurações são de um controlador com: {source}',
    'write.summary': '{count}. Caixas a marcar nesta lista: {needed}.',
    'write.allKnown':
        'Todas as configurações são enviadas. Em comparação com o que foi lido deste controlador, {time}: {changes}',
    'write.allUnknown':
        'Todas as configurações são enviadas. Não se sabe o que muda',
    'write.allUnknownEdited':
        'Todas as configurações são enviadas. Não se sabe o que muda. Suas próprias alterações: {changes}',
    'write.offline': 'Conecte-se ao controlador para gravar nele.',
    'write.repairLink':
        'Como outras pessoas consertaram um controlador que não mantém nenhuma configuração',
    'write.cannot.noChanges': 'Não há alterações para gravar.',
    'write.onlyLeftOut':
        'Nada mais é diferente. Marque a caixa acima se quiser gravar isso.',
    'write.cannot.noController':
        'As configurações do controlador não são conhecidas no momento. Elas precisam ser lidas antes de gravar. Isso acontece sozinho enquanto o controlador responde.',
    'write.cannot.noSettings': 'Não há configurações para gravar.',
    'write.cannot.otherModel':
        'Estas configurações são de outro modelo de controlador, por isso não podem ser gravadas neste.',
    'write.cannot.unused':
        'Algo que você digitou não pode ser usado. Termine ou desfaça isso primeiro.',
    'write.cannot.which':
        'Primeiro diga qual é este controlador. A pergunta está acima.',
    'write.calibration':
        'Gravar também a calibração: {fields}. Ela pertence a um único controlador, e estas configurações podem ser de outro.',
    'write.calibrationBack':
        'Gravar de volta também a calibração: {fields}. Ela foi lida deste controlador antes.',
    'write.can':
        'Gravar também as configurações do barramento CAN: provavelmente {can}. Com uma configuração errada, talvez nenhum adaptador CAN consiga mais acessar o controlador.',
    'write.origin.backup':
        'Estas configurações foram lidas deste controlador antes. Tudo o que é diferente é gravado de volta, inclusive a calibração.',
    'write.origin.wanted':
        'Isto é o que este controlador deveria ter. Foi enviado, mas talvez nunca tenha estado no controlador.',
    'write.origin.otherBackup':
        'Estas configurações foram lidas de um controlador com este dispositivo, mas o Revvia não sabe se era este. Por isso, a calibração e as configurações do barramento CAN ficam como estão, a menos que você escolha outra coisa.',
    'write.origin.file':
        'O Revvia não sabe de onde são estas configurações. Por isso, a calibração e as configurações do barramento CAN ficam como estão, a menos que você escolha outra coisa.',
    'write.blindOrigin.backup':
        'Estas configurações foram lidas de um controlador com este dispositivo, mas o Revvia não sabe se era este. Tudo o que há nelas é enviado, inclusive a calibração e as configurações do barramento CAN, que pertencem a um único controlador.',
    'write.blindOrigin.file':
        'O Revvia não sabe de onde são estas configurações. Tudo o que há nelas é enviado, inclusive a calibração e as configurações do barramento CAN, que pertencem a um único controlador.',
    'write.edited': 'Esta é uma alteração sua. Antes, era: {value}',
    'write.unknownStays':
        'Dados sem significado conhecido também são diferentes. Eles não são gravados, porque ninguém sabe o que fazem.',
    'write.unknownBlind':
        'Há uma exceção: dados sem significado conhecido também são diferentes, e são enviados como este controlador os tinha antes, não como estão nestas configurações.',
    'can.setting': 'canal {id}, {speed} (número {raw})',
    'can.automatic': 'canal {id}, velocidade automática (número {raw})',
    'write.unusual':
        'O Revvia não permitiria este valor ou não sabe o que ele faz. Ele pode ser de um arquivo danificado.',
    'write.riskAbove': 'O que pode acontecer está explicado mais acima.',
    'write.tick': 'Quero esta alteração',
    'write.tickField': 'Quero esta alteração: {field}',
    'write.checks': 'Antes de gravar',
    'write.tickedAgain':
        'As configurações foram lidas novamente e são as mesmas. Confirme novamente apenas estas.',
    'write.tabs':
        'Feche todas as outras abas e janelas do Revvia. Uma com uma versão mais antiga não sabe que precisa esperar enquanto esta grava.',
    'write.noLocks':
        'Este navegador não consegue impedir que outras abas do Revvia enviem dados enquanto esta grava. Por isso, é importante que elas estejam fechadas.',
    'write.missingOne': '1 caixa não está marcada.',
    'write.missingMany': '{count} caixas não estão marcadas.',
    'write.missingMany#count.one': '{count} caixa não está marcada.',
    'write.showMissing': 'Ir para a primeira',
    'write.check.canSetting':
        'Esta é provavelmente a configuração do barramento CAN, e ela muda de {from} para {to}. Depois disso, talvez não seja possível acessar o controlador com um adaptador CAN.',
    'write.check.fault':
        'O controlador informa: {faults}. Com esta falha, ele pode armazenar as configurações de forma errada ou nem armazená-las, ou o motor pode girar quando não deveria. Após uma gravação anterior, "Gravando na memória" é normal até um reinício; portanto, primeiro desligue e ligue o veículo. Quero gravar mesmo assim.',
    'write.check.backup':
        'Não há um novo backup, então o que o controlador tem agora pode ser perdido para sempre.',
    'write.check.canId':
        'Uma porta seleciona um ID CAN. Depois disso, talvez não seja possível acessar o controlador com este adaptador.',
    'write.check.learning':
        'Uma porta está configurada para autoaprendizado. O motor pode girar sozinho na próxima vez que o controlador iniciar. O motor está montado com firmeza, e não há ninguém perto da roda.',
    'write.check.sameInFile':
        '{values} O arquivo tem o mesmo que o controlador. Quero manter isso.',
    'write.check.oldFunction': '{ports} Quero as novas funções.',
    'write.check.otherModel':
        'O número do modelo é diferente: {now} no controlador, {other} nestas configurações. Tenho certeza de que as configurações são para este controlador. Alguns softwares trocam um número desconhecido por outro.',
    'write.check.otherModelStays':
        'O número do modelo é diferente: {now} no controlador, {other} nestas configurações. Tenho certeza de que as configurações são para este controlador. O próprio número do modelo não é gravado e fica como está.',
    'write.oldFunction':
        '{port}: antes do autoaprendizado era "{old}" e passa a ser "{new}".',
    'write.check.otherVersion':
        'As configurações são de outra versão de hardware ou software e podem significar outra coisa neste controlador. Verifiquei cada uma delas.',
    'write.check.otherVersionStays':
        'As configurações são de outra versão de hardware ou software ({other}) e podem significar outra coisa neste controlador. Verifiquei cada uma delas. Os próprios números de versão não são gravados e ficam como estão ({now}).',
    'write.check.sameController':
        'Estas configurações são deste controlador, não apenas de um do mesmo tipo. A calibração também é substituída e, com a de outro controlador, a tensão e a corrente são medidas de forma errada.',
    'write.check.standing':
        'O veículo está estacionado e não pode cair nem sair rolando. A roda motriz está fora do chão ou pode girar livremente. Ninguém toca no acelerador. Uma gravação é usada imediatamente e corta a tração, mesmo com o motor girando.',
    'write.check.unknown':
        'Não se sabe o que o controlador tem agora, por isso o Revvia não consegue mostrar o que muda. Verifiquei todas as configurações da lista acima. Dados sem significado conhecido não estão na lista e também são enviados.',
    'write.check.unknownBackup':
        'Não se sabe o que o controlador tem agora, por isso o Revvia não consegue mostrar o que muda. Estas configurações foram guardadas neste dispositivo antes, com as alterações da lista acima, e quero todas elas. Dados sem significado conhecido também são enviados.',
    'write.check.unknownData':
        'Dados sem significado conhecido também são diferentes. Este controlador os tinha assim antes, e quero isso de volta.',
    'write.backupHelp':
        'As configurações que estão no controlador agora são armazenadas neste dispositivo antes da gravação. Salve-as também em um arquivo, para o caso de este dispositivo quebrar.',
    'write.saveNow': 'Salvar configurações atuais',
    'write.start': 'Gravar no controlador',
    'write.blind': 'Gravar sem ler antes',
    'write.blindTitle': 'Gravar sem ler antes',
    'write.formTitle': 'O que é gravado',
    'write.showForm': 'Mostrar outras alterações para gravar',
    'write.blindHelp':
        'Apenas para um controlador que não responde de forma alguma. Todas as configurações são enviadas, não apenas as alterações, e não há backup. Se ele acabar respondendo, nada é gravado.',
    'write.blindOpen':
        'Escolha o que enviar: um arquivo de configurações ou um backup do final desta página.',
    'write.blindList':
        'Se você não escolher outra coisa, as configurações da lista abaixo são enviadas.',
    'write.notBlind': 'Não fazer isso',
    'write.silentTitle': 'O controlador não responde',
    'write.silent':
        'Ligue o veículo e verifique os conectores. Se ele nunca responder, por exemplo depois que um ID CAN errado foi gravado, você pode enviar configurações a ele sem lê-lo antes.',
    'write.silentRestart':
        'Isso é normal enquanto o veículo está desligado. Ligue-o após 10 segundos, e o Revvia continua sozinho. Somente se ele nunca responder, você pode enviar configurações a ele sem lê-lo antes.',
    'write.unreadable.title': 'Algo armazenado aqui não pode ser lido',
    'write.unreadable.some':
        'Este dispositivo armazenou algo sobre uma gravação ou um backup que esta versão do Revvia não consegue ler. Pode estar danificado e pode ser sobre um problema que não está resolvido. O Revvia o mantém como está.',
    'write.unreadable.all':
        'O que este dispositivo armazenou sobre gravações e backups não pode ser lido. Pode estar danificado ou ser de uma versão mais nova do Revvia, e pode ser sobre um problema que não está resolvido. O Revvia não o altera, por isso nada pode ser gravado agora. Se houver uma versão mais nova, carregue esta página novamente.',
    'write.unreadable.action': 'Deixar de lado',
    'write.unreadable.question':
        'O Revvia então começa sem isso e não avisa sobre o que há ali. Nada é excluído: continua no armazenamento desta página com outro nome.',
    'write.everything': 'Todas as configurações são substituídas',
    'write.question':
        'Deixe o veículo e o adaptador ligados até terminar. Leva alguns segundos, ou até um minuto com uma conexão ruim. Não se sabe o que uma gravação interrompida deixa no controlador.',
    'write.factory.title': 'Gravar, embora talvez não seja armazenado?',
    'write.factory.question':
        'O número 15 como marca pode ser um modo de fábrica. É assim no firmware de duas versões, 30 e 94. Uma subtensão de exatamente 2,1 V tem o mesmo efeito na versão 94. A versão 30 a armazena como o limite real, de modo que a bateria quase não fica protegida contra descarga excessiva. Outros controladores podem ser diferentes.\n\nNo modo de fábrica, uma gravação não armazena nenhuma das configurações. Ela só altera o modelo e limites superiores ocultos, como os de sobretensão e de corrente, e ninguém consegue lê-los. Os novos valores parecem certos até um reinício. Depois dele, os antigos estão de volta. O controlador pode manter o número 15 e, nesse caso, parece ser somente leitura.\n\nPara evitar isso, cancele e altere esse valor.',
    'write.factory.action': 'Gravar mesmo assim',
    'write.factory.sent':
        'O número 15 como marca pode ser um modo de fábrica que não armazena nenhuma das configurações. Em algumas versões, uma subtensão de exatamente 2,1 V tem o mesmo efeito e, em outras, é o limite real, que quase não protege a bateria. Até um reinício, ninguém consegue ver qual é o caso.',
    'write.questionTitle': 'Gravar no controlador agora?',
    'write.learningNote':
        '⚠ O autoaprendizado está ativado. O motor pode girar sozinho na próxima partida. Monte-o com firmeza e mantenha todos longe da roda.',
    'write.phase.reading': 'Lendo e verificando o controlador',
    'write.phase.comparing': 'Lendo e comparando',
    'write.phase.sending': 'Gravando',
    'write.phase.verifying': 'Relendo e comparando',
    'write.attempt':
        'Tentativa {count} de {total}. Isto pode levar até meio minuto.',
    'write.keepOpen':
        'Não desligue o veículo, não desconecte nada e não feche esta página.',
    'write.phaseCompare': 'Nada é alterado no controlador.',
    'write.pages': 'Partes enviadas: {count} de {total}.',
    'write.interrupted':
        'Essa gravação foi interrompida após {count} de {total} partes. O que deveria mudar está lá, mas só um reinício mostra se permanece.',
    'write.interrupted#total.one':
        'Essa gravação foi interrompida após {count} de {total} parte. O que deveria mudar está lá, mas só um reinício mostra se permanece.',
    'write.failed.interrupted': 'A gravação foi interrompida',
    'write.failed.refused': 'Nada foi enviado desta vez',
    'write.failed.compare': 'A comparação não funcionou',
    'write.notCompared':
        'Portanto, isto não diz nada de novo sobre o que o controlador tem. Verifique a conexão e compare novamente.',
    'write.earlier': 'Última comparação: {time}',
    'write.earlier.details':
        'Última comparação: {time}. Ela não diz o que o controlador tem agora.',
    'write.earlier.different':
        'Última comparação: {time}. As configurações que o Revvia leu de um controlador não são as mesmas, então isto pode não ser mais verdade.',
    'write.otherOpenTitle': 'Outro problema não está resolvido',
    'write.otherOpen':
        'Um controlador ainda tem um problema de outra gravação. Não use esse veículo.',
    'write.showOther': 'Mostrar esse',
    'write.which':
        'O Revvia gravou em um controlador ({time}): {what}. O que está conectado agora é o mesmo? E ele foi desligado e ligado desde {since}?',
    'write.whichSilent':
        'O Revvia gravou em um controlador ({time}): {what}. O que está conectado agora é o mesmo?',
    'write.whichDifferent':
        'As configurações não são as que o Revvia conhecia naquele momento ({since}).',
    'write.whichTitle': 'Qual é este controlador?',
    'write.whichHelp':
        'Dois do mesmo tipo parecem iguais para o Revvia. Se você disser que é o mesmo e isso estiver errado, o Revvia oferecerá para ele configurações que pertencem ao outro. Se você não tiver certeza, deixe o veículo como está e descubra primeiro.',
    'write.whichOff':
        'Se você não sabe se ele foi desligado, diga que não foi. Você pode desligá-lo e ligá-lo depois.',
    'write.isSame': 'É o mesmo',
    'write.isSameOff': 'É o mesmo, foi desligado',
    'write.isSameOn': 'É o mesmo, não foi desligado',
    'write.isAnother': 'É outro',
    'write.notConnected':
        'Isto não é sobre o controlador que está conectado agora.',
    'write.notStored':
        'Isto não pôde ser armazenado neste dispositivo. O Revvia só se lembra disso até esta página ser fechada ou carregada novamente. Libere espaço ou saia da janela privada.',
    'write.written': 'Gravado ({time}): {what}.',
    'write.sent': 'Enviado ({time}): {what}.',
    'write.started': 'Iniciado ({time}): {what}.',
    'write.valueNow': '{field}: {value}',
    'write.canSettings': 'provavelmente as configurações do barramento CAN',
    'write.withoutField':
        'configurações do barramento CAN ou dados sem significado conhecido',
    'write.unknownData': 'dados sem significado conhecido',
    'write.verdict.stored':
        'O controlador tem as novas configurações por enquanto',
    'write.verdict.kept': 'O controlador manteve as novas configurações',
    'write.verdict.storedBack':
        'O controlador tem novamente as configurações de antes, por enquanto',
    'write.verdict.keptBack': 'O controlador manteve as configurações de antes',
    'write.verdict.storedAccepted':
        'O controlador tem o que você escolheu manter',
    'write.verdict.keptAccepted':
        'O controlador manteve o que você escolheu manter',
    'write.verdict.left': 'Nem tudo destas configurações foi gravado',
    'write.verdict.otherData':
        'As configurações estão certas, mas outros dados são diferentes',
    'write.verdict.learned': 'O autoaprendizado alterou as configurações',
    'write.verdict.memory':
        'Só um reinício mostra se as configurações foram armazenadas',
    'write.verdict.failed':
        'O controlador pode não ter armazenado as configurações',
    'write.verdict.old': 'O controlador ainda tem as configurações antigas',
    'write.verdict.lost':
        'O controlador tem as configurações antigas novamente',
    'write.verdict.partly': 'Nem tudo está como deveria',
    'write.verdict.unchecked':
        'As configurações foram relidas, mas falta uma verificação',
    'write.verdict.unknown': 'Não se sabe o que o controlador tem agora',
    'write.stored.details':
        'Elas foram relidas duas vezes, e tudo está como deveria.',
    'write.stored.unproven':
        'Até um reinício, o controlador pode mostrar o que foi enviado, mesmo que não o tenha armazenado. Só um reinício mostra se as configurações permanecem.',
    'write.stored.others':
        'As configurações foram relidas duas vezes, e todo o resto está como deveria.',
    'write.otherData.details':
        'Elas foram relidas duas vezes, e todas as configurações com significado conhecido estão como deveriam. Outra coisa está diferente:',
    'write.otherData.meaning':
        'O Revvia não sabe o que isto faz. Outras pessoas já viram diferenças assim após uma gravação que funcionou, então pode ser normal. Mas ninguém pode garantir isso.',
    'write.accepted.details':
        'Você escolheu manter o que o controlador tem: {fields}. Não é o que foi enviado.',
    'write.left.details':
        'Esta parte das configurações abertas não foi gravada. O controlador ainda tem: {fields}.',
    'write.memory.details':
        'Elas foram relidas e estão como deveriam. O controlador também informa a falha 9, "Gravando na memória". No firmware de duas versões, toda gravação a ativa até um reinício. Portanto, ela não diz nada sobre se as configurações foram armazenadas, e só o reinício mostra isso.',
    'write.waits':
        'Nem tudo está como foi enviado. Até um reinício, isso não diz nada sobre o que foi armazenado.',
    'write.fault9':
        'O controlador também informa a falha 9, "Gravando na memória". Isso é normal após uma gravação até um reinício, e não diz nada sobre se as configurações foram armazenadas.',
    'write.failed.details':
        'O controlador ainda informa a falha 9, "Gravando na memória", após um reinício. Isso não é esperado, e o motivo não é conhecido. Talvez haja algo errado com as configurações armazenadas.',
    'write.kept.details':
        'Elas foram comparadas ({time}) depois que o controlador foi desligado e ligado, e estão como deveriam.',
    'write.learned.details': 'O autoaprendizado encontrou estes: {values}.',
    'write.old.details':
        'Elas foram relidas duas vezes. São as últimas que estavam certas, de antes desta gravação ou de uma anterior que deu errado.',
    'write.old.kept':
        'Elas foram lidas depois que o controlador foi desligado e ligado. São as últimas que estavam certas, de antes.',
    'write.old.waits':
        'O que deveria mudar não está lá agora. Só um reinício mostra o que foi armazenado.',
    'write.old.refused':
        'O que deveria mudar não está lá, embora tudo tenha sido enviado. Alguns controladores não permitem que suas configurações sejam alteradas.',
    'write.old.interrupted':
        'A gravação foi interrompida, e nada dela está lá.',
    'write.old.lost':
        'As novas configurações estavam no controlador após a gravação, mas ele não as manteve.',
    'write.count': 'Como foi enviado: {count} de {total}.',
    'write.stillOld': '{field}: ainda {now}. Deveria ser {wanted}.',
    'write.isOther': '{field}: agora {now}. Deveria ser {wanted}.',
    'write.alsoOther': 'Também diferente: {fields}.',
    'write.canOther':
        'Provavelmente as configurações do barramento CAN: agora {now}. Deveria ser {wanted}.',
    'write.noMemoryState': 'O controlador não disse se tem uma falha.',
    'write.notConfirmed':
        'O controlador não confirmou que as recebeu. Isso pode ser normal para esta versão, mas verifique-as novamente após um reinício.',
    'write.otherBytes': 'Dados sem significado conhecido mudaram, em: {bytes}.',
    'write.unknown.details':
        'As configurações foram enviadas, mas não puderam ser relidas. O controlador pode ter todas, algumas ou nenhuma delas.',
    'write.unknown.blind':
        'Tudo foi enviado, mas o controlador não respondeu. Isso é normal até ele ser reiniciado.',
    'write.others':
        'Se isso não funcionar ou não for o que você quer, faça em vez disso uma destas coisas:',
    'write.step.doNotDrive':
        'Não use o veículo e mantenha a roda motriz fora do chão.',
    'write.step.doNotDriveThat':
        'Não use esse veículo e mantenha a roda motriz dele fora do chão.',
    'write.step.keepOn': 'Se puder, deixe o veículo ligado por enquanto.',
    'write.step.connect': 'Verifique os conectores e conecte novamente.',
    'write.step.compare': 'Leia o controlador e compare. Isso não altera nada.',
    'write.step.compareAfter':
        'Quando ele responder, diga que é o mesmo controlador e que ele foi desligado. Então ele é comparado. Se o Revvia não perguntar, use "Foi desligado e ligado, comparar".',
    'write.step.restart': 'Desligue o veículo, espere 10 segundos e ligue-o.',
    'write.step.restartToUse':
        'Desligue o veículo, espere 10 segundos e ligue-o. Algumas configurações talvez só sejam usadas depois disso.',
    'write.step.learning':
        '⚠ Antes da próxima partida: o autoaprendizado está ativado, então o motor pode girar sozinho. Monte-o com firmeza, levante a roda motriz e mantenha todos afastados.',
    'write.step.learningRestart':
        'Desligue o veículo, espere 10 segundos e ligue-o. Deixe o motor terminar.',
    'write.step.learningPort':
        'Quando o motor terminar, coloque esta porta de volta na função antiga e grave isso: {ports}. Não grave o backup inteiro, porque isso desfaria o que foi aprendido.',
    'write.step.checkAgain':
        'Quando o Revvia perguntar, diga que é o mesmo controlador e que ele foi desligado. Então ele é comparado novamente, e só isso mostra que as configurações foram mantidas. Se o Revvia não perguntar, use "Foi desligado e ligado, comparar".',
    'write.step.checkMemory':
        'Quando o Revvia perguntar, diga que é o mesmo controlador e que ele foi desligado. Então ele é comparado novamente. Se o Revvia não perguntar, use "Foi desligado e ligado, comparar".',
    'write.step.checkOld':
        'Quando o Revvia perguntar, diga que é o mesmo controlador e que ele foi desligado. Então ele é comparado novamente, e só isso mostra que as configurações antigas permanecem. Se o Revvia não perguntar, use "Foi desligado e ligado, comparar".',
    'write.step.test':
        'Teste os freios e o acelerador com a roda motriz fora do chão.',
    'write.step.testAndUse':
        'Teste os freios e o acelerador com a roda motriz fora do chão antes de andar com o veículo. Depois disso, está concluído.',
    'write.step.canId':
        'Se o controlador não responder após a partida, o ID CAN ou as configurações do barramento CAN dele podem estar diferentes agora. Nesse caso, conecte-se pelo conector serial ou grave as configurações antigas sem ler antes.',
    'write.step.power':
        'Se ele não responder, desligue o veículo, espere 10 segundos, ligue-o e conecte novamente.',
    'write.step.oldAgain':
        'O controlador tem as configurações de antes, e nada do que foi enviado desde então. Você pode tentar gravar mais uma vez.',
    'write.step.tryAgain':
        'Para tentar as novas configurações mais uma vez, use "Abrir o que ele deveria ter" e grave isso.',
    'write.step.memoryStays':
        'Até lá, ninguém sabe se as configurações permanecem. Se a falha ainda estiver lá após o reinício, talvez haja algo errado com as configurações armazenadas.',
    'write.step.repair':
        'O controlador pode precisar de conserto. Você pode reiniciá-lo e comparar mais uma vez.',
    'write.step.accept':
        'Mantenha o que o controlador tem, se ele nunca aceitar estes valores ou se você os alterou com outro software. Só faça isso se souber que eles são seguros.',
    'write.step.keep':
        'O que ainda está diferente não pode ser gravado pelo Revvia. Se você sabe que isso é seguro para este veículo, mantenha o que o controlador tem.',
    'write.step.keepOther':
        'Se a diferença permanecer e tudo funcionar, use "Manter o que o controlador tem". Então o Revvia não avisa mais sobre ela.',
    'write.step.report': 'Salve o relatório de problema e peça ajuda com ele.',
    'write.step.wrongOne':
        'Se este for outro controlador, afinal, não grave nele. Conecte novamente e escolha "É outro" quando o Revvia perguntar.',
    'write.step.model':
        'O Revvia nunca grava o número do modelo após a leitura. O software original troca um número que não conhece por 5, e depois ele fica assim.',
    'write.step.maybeLearned':
        'O autoaprendizado pode ter encontrado os valores que são diferentes, ou o controlador não manteve o que foi enviado. O Revvia não tem como saber qual dos casos é. Se o motor fez o autoaprendizado desde a gravação, use "Manter o que o controlador tem". Se não fez, use "Abrir o que ele deveria ter" e grave isso.',
    'write.step.writeAgain': 'Use "Abrir o que ele deveria ter" e grave isso.',
    'write.step.stop':
        'Não grave o mesmo novamente, porque não funcionou. Salve o relatório de problema e peça ajuda com ele.',
    'write.step.factory':
        'Não grave o mesmo novamente. O número 15 como marca pode ser um modo de fábrica, como no firmware de duas versões. Uma subtensão de exatamente 2,1 V tem o mesmo efeito em uma delas. Nesse caso, uma gravação não armazena nenhuma das configurações e só altera limites superiores ocultos. Um controlador pode manter o número 15 e, nesse caso, parece ser somente leitura. O link abaixo mostra como outras pessoas consertaram isso.',
    'write.step.limited':
        'Não grave o mesmo novamente. O controlador pode ter um limite superior oculto para isto e pode ter reduzido o valor até ele. O Revvia não consegue ler nem alterar esse limite. Salve o relatório de problema ou continue com o valor mais baixo.',
    'write.step.restore':
        'Volte atrás: use "Abrir as configurações de antes" e grave-as.',
    'write.step.noBackup':
        'Não há backup desta gravação. Para voltar atrás, abra um arquivo de configurações e grave-o.',
    'write.step.connectThat':
        'Conecte o controlador no qual foi gravado. Depois diga que é o mesmo, e ele é comparado.',
    'write.step.blind':
        'Se o controlador nunca responder, abra uma das configurações com os botões abaixo e grave-a sem ler antes. Isso é oferecido aqui enquanto o controlador está conectado e sem responder.',
    'write.step.blindHelp':
        'Use o conector serial do controlador ou peça ajuda. O relatório de problema ajuda nisso, e há um botão para ele abaixo.',
    'write.button.compare': 'Ler e comparar',
    'write.button.connect': 'Conectar',
    'write.button.isSame': 'É o mesmo, afinal',
    'write.button.report': 'Salvar relatório de problema',
    'write.button.restarted': 'Foi desligado e ligado, comparar',
    'write.button.accept': 'Manter o que o controlador tem',
    'write.showSteps': 'Mostrar o que fazer agora',
    'write.button.base': 'Abrir as configurações de antes',
    'write.button.wanted': 'Abrir o que ele deveria ter',
    'write.button.close': 'Fechar esta mensagem',
    'write.closeTitle': 'Fechar este aviso?',
    'write.closeQuestion':
        'Isto não está resolvido. O Revvia não vai lembrar você de novo. Ele só pergunta qual é o controlador antes da próxima gravação.',
    'write.closeAction': 'Fechar o aviso',
    'write.acceptTitle': 'Manter o que o controlador tem?',
    'write.acceptQuestion':
        'O Revvia então considera estes valores certos e não avisa mais sobre eles. Só faça isso se souber que eles são seguros para este veículo.',
    'write.backups': 'Backups neste dispositivo',
    'write.backupsHelp':
        'O que um controlador tinha antes de cada gravação. Abra um para gravá-lo de volta. Os mais antigos são excluídos após 20 gravações, e todos quando os dados desta página são apagados.',
    'write.backupLabel': '{time}, antes de alterar: {what}',
    'write.sentName': 'Desejado ({time})',
    'write.beforeName': 'Antes de {time}',
    'write.open': 'Abrir',
    'write.openLabel': 'Abrir: {name}',
    'write.showAll': 'Mostrar tudo',
    'write.showRows': 'Mostrar todas as configurações',
    'write.save': 'Salvar em arquivo',
    'write.saveLabel': 'Salvar em arquivo: {name}',

    // What a dangerous change can do. See controller/risks.ts for the sources.
    'risk.batteryCurrent':
        'Corrente demais da bateria pode queimar o controlador. Também pode fazer a proteção da bateria cortar a energia durante a condução.',
    'risk.brakeSwitch':
        'Um manual diz que este é o tipo do interruptor do freio. Quando não corresponde, o controlador pode não perceber o freio, e o motor pode continuar puxando. Teste o freio com a roda motriz fora do chão. Em outras versões, isto é a redução de ruído do motor. Veja a ajuda desta configuração.',
    'risk.calibration':
        'Os manuais dizem que não há necessidade de alterar isto. Os limites de tensão e corrente provavelmente usam os valores corrigidos; portanto, com um número errado, eles podem não proteger a bateria e o controlador.',
    'risk.canId':
        'Isto provavelmente altera o ID CAN que o controlador escuta. Nesse caso, o Revvia, outros programas e o display podem não conseguir mais acessar o controlador, e ele parece estar com defeito.',
    'risk.directionPort':
        'Pelo nome, esta função altera o sentido de giro do motor, talvez por um ângulo. Quando isso não corresponde ao motor, ele pode trepidar, girar no sentido errado ou disparar (girar sem controle), talvez também durante a condução. Teste com a roda motriz fora do chão.',
    'risk.fluxWeakening':
        'Enfraquecimento de campo demais pode enfraquecer permanentemente os ímãs do motor e queimar o controlador.',
    'risk.interlockPort':
        'Pelo nome, esta função impede o motor de funcionar em certos momentos, como em estacionamento (P) ou com o assento vazio. Sem ela, ou com um sinal errado, o motor pode funcionar quando você não espera.',
    'risk.motorMatch':
        'Quando isto não corresponde ao motor, ele pode trepidar, girar no sentido errado ou disparar (girar sem controle). Teste com a roda motriz fora do chão.',
    'risk.outputPort':
        'O controlador então aciona este pino em vez de lê-lo. Se um interruptor ou um sensor estiver conectado a ele, o controlador pode ser danificado.',
    'risk.overvoltage':
        'Acima da tensão para a qual a bateria e o controlador são feitos, ambos podem ser danificados.',
    'risk.phaseCurrent':
        'Os manuais dizem para apenas reduzir a corrente de fase. Corrente demais, ou por tempo demais, superaquece e queima o controlador.',
    'risk.powerPort':
        'Esta porta tem a ver com o relé principal ou a sua pré-carga. Com uma configuração errada, o veículo pode não ligar, ficar sem energia durante a condução ou danificar o relé.',
    'risk.regeneration':
        'Isto carrega a bateria. Quando é mais do que a bateria suporta, a proteção da bateria pode desligá-la, e o controlador pode queimar.',
    'risk.reverseSpeed':
        'Um manual diz para não usar mais de 30 % em ré, por causa de acidentes.',
    'risk.safetyPort':
        'Esta porta tem a ver com um freio, o descanso lateral ou a parada de emergência. Com uma configuração errada, o motor pode continuar funcionando quando precisa parar, ou o freio pode ser acionado durante a condução.',
    'risk.secureBoot':
        'Sem isto, o veículo pode ficar pronto para andar assim que é ligado, sem usar antes o interruptor de segurança. O motor pode então girar quando você não espera.',
    'risk.selfLearning':
        'O motor pode girar sozinho na próxima vez que o controlador iniciar, para aprender o seu ângulo e os seus pares de polos. O manual diz para prender o motor antes, para evitar trepidação. Ele precisa estar montado com firmeza, então nunca o segure com a mão. Mantenha a roda motriz fora do chão e mantenha mãos e roupas longe dela. Depois, devolva à porta a função antiga.',
    'risk.startPhaseCurrent':
        'Um manual diz que a corrente de fase de partida não deve ser maior que o limite da corrente de fase. O controlador pode superaquecer e queimar.',
    'risk.temperature':
        'O motor ou o controlador fica mais quente antes de ser protegido e pode ser danificado.',
    'risk.temperaturePort':
        'Esta porta tem o sensor de temperatura do motor. Sem a função certa, o controlador pode não perceber que o motor está quente demais. Os manuais dizem que esta porta não pode ser alterada.',
    'risk.throttleEnd':
        'O controlador dá potência total a partir desta tensão. Quando ela é mais baixa, girar um pouco o acelerador já pode dar potência total.',
    'risk.throttlePort':
        'Pelo nome, esta função obtém o acelerador de mensagens no barramento CAN. O motor pode girar sem que o acelerador seja usado, ou não obedecer a ele.',
    'risk.throttleProtect':
        'O controlador pode não perceber mais um fio rompido do acelerador. O motor poderia funcionar sem que o acelerador seja usado.',
    'risk.throttleStart':
        'Se isto estiver abaixo da tensão do acelerador solto, o motor pode arrancar sozinho assim que o veículo é ligado.',
    'risk.undervoltage':
        'A bateria pode ser descarregada demais. Quando a proteção dela a desliga sob carga, o controlador pode queimar.',

    // Electrical safety. The second is next to every advice about faults
    // that is about wires, plugs or the relay. The first is above those faults.
    'safety.highVoltage':
        'Perigo, alta tensão: 48 a 96 V, e mais com a bateria cheia. Um choque ou um curto-circuito pode matar, mesmo com o veículo desligado. Desligue-o e apenas olhe. Não toque, não desconecte e não abra nada. Deixe o resto para uma oficina de veículos elétricos.',
    'safety.wiring':
        'Alta tensão, mesmo com o veículo desligado. Apenas olhe, não toque.',

    // Messages above the tabs
    'notice.cancelled':
        'Nenhum adaptador foi escolhido. Se ele não estava na lista, verifique se está conectado e com energia.',
    'notice.closing':
        'Encerrando a última conexão. A nova conexão começa depois disso.',
    'notice.connecting':
        'Conectando. Se o navegador mostrar uma lista, escolha nela o seu adaptador.',
    'notice.file':
        'Você está vendo o arquivo {name}. Isto não é o que está no controlador.',
    'notice.fileUnknown':
        'Você está vendo o arquivo {name}. Não se sabe se o controlador tem o mesmo.',
    'notice.fileSame':
        'Você está vendo o arquivo {name}. O controlador tem as mesmas configurações.',
    'notice.last':
        'Estas configurações foram lidas antes ({time}). Elas não são ao vivo e podem estar diferentes agora.',
    'notice.noAnswer':
        'O controlador não responde. Ligue o veículo e verifique se o adaptador está conectado. As tentativas continuam.',
    'notice.noAnswerBluetooth':
        'O adaptador Bluetooth comum precisa do conector serial do controlador. Ele não recebe resposta do barramento CAN, como na porta USB de uma Sondors Metacycle.',
    'notice.write.running':
        'As configurações estão sendo gravadas no controlador. Deixe o veículo ligado.',
    'notice.write.problem':
        'A gravação em um controlador não terminou bem. Não use esse veículo até que isso esteja resolvido.',
    'notice.write.compare':
        'As novas configurações ainda não foram comparadas após um reinício. Desligue e ligue o veículo, conecte e compare.',
    'notice.write.compareOld':
        'O controlador tem as configurações de antes da última gravação. Desligue e ligue o veículo, conecte e compare.',
    'notice.write.memory':
        'Só um reinício mostra o que a última gravação armazenou. Não use o veículo antes de desligá-lo, ligá-lo e comparar.',
    'notice.write.otherData':
        'Após a última gravação, alguns dados sem significado conhecido estão diferentes no controlador. Isso pode ser normal. Veja o que fazer.',
    'notice.write.unreadable':
        'Este dispositivo armazenou algo sobre uma gravação que não pode ser lido. Pode ser sobre um problema que não está resolvido.',
    'notice.silent':
        'Se o controlador nunca responder, você também pode gravar configurações nele sem lê-las antes.',
    'notice.write.learning':
        'Uma porta ainda está configurada para autoaprendizado. O motor pode girar sozinho na próxima partida. Coloque a porta de volta na função antiga quando ele terminar.',
    'notice.reconnecting': 'A conexão Bluetooth caiu. Reconectando ...',

    // What happened to changes that were not stored in the controller
    'edits.discarded':
        'Suas alterações foram descartadas, porque as configurações no controlador não são as mesmas de quando você as fez. Pode ser outro controlador. Descartado: {fields}.',
    'edits.fileDiscarded':
        'O arquivo foi fechado ou substituído, por isso suas alterações nele foram descartadas: {fields}.',
    'edits.kept':
        'Esta é uma nova conexão. O controlador tem as mesmas configurações de antes, por isso suas alterações ainda estão aqui: {fields}. Desfaça-as se este for outro controlador.',

    // Tabs without settings
    'empty.noAnswer':
        'Não há nada para mostrar até o controlador responder. Você também pode abrir um arquivo de configurações.',
    'empty.notConnected':
        'Conecte-se a um controlador para ver as configurações e os dados ao vivo dele, ou abra um arquivo de configurações.',
    'empty.unsupported':
        'Este navegador não consegue se conectar a um controlador, mas você pode abrir um arquivo de configurações.',
    'empty.waiting':
        'Aguardando os dados do controlador. Isto leva alguns segundos.',

    // Times
    'time.minutes': '{count} min',
    'time.seconds': '{count} s',

    // File tab
    'file.settings': 'Configurações',
    'file.open': 'Abrir arquivo de configurações',
    'file.saveSettings': 'Salvar arquivo de configurações',
    'file.changes':
        'Um arquivo salvo contém {changes}. Salvar não altera o controlador.',
    'file.read': 'Ler novamente',
    'file.showFile': 'Mostrar o arquivo aberto',
    'file.writing': 'Backups e gravação',
    'file.writingHelp':
        'Aqui você pode gravar configurações e encontrar os backups. Toda gravação armazena primeiro um backup neste dispositivo, exceto quando se grava em um controlador que não responde, sem lê-lo.',
    'file.backups': 'Backups e gravação',
    'file.live': 'Dados ao vivo',
    'file.liveHelp':
        'Tudo desde que o app foi aberto, para uma planilha. É perdido quando o app é fechado.',
    'file.saveLive': 'Salvar dados ao vivo (CSV)',
    'file.clearLive': 'Limpar dados ao vivo',
    'file.clearLiveQuestion':
        'Limpar os gráficos, as estatísticas e as falhas? Isto não pode ser desfeito.',
    'file.liveCleared': 'Dados ao vivo limpos',
    'file.report': 'Relatório de problema',
    'file.reportHelp':
        'O que o app e o controlador disseram um ao outro, também durante conexões anteriores, até você apagá-lo. Ele inclui todas as configurações desses controladores, nomes de adaptadores, seu navegador, modelo do telefone e versão do sistema. Envie-o ao autor quando algo não funcionar. Todos que o recebem podem ler tudo isso.',
    'file.saveReport': 'Salvar relatório de problema',
    'file.eraseReport': 'Apagar relatório de problema',
    'file.eraseReportQuestion':
        'Apagar o relatório de problema? Um problema pode ser difícil de repetir. Isto não pode ser desfeito.',
    'file.reportErased': 'Relatório de problema apagado',
    'file.saved': '{name} foi salvo nos seus downloads',
    'file.savedChanges':
        '{name} foi salvo, com {changes}. Salvar não altera o controlador.',
    'file.without': 'Fora do arquivo, porque não pode ser usado: {fields}.',
    'file.unfinished':
        'Fora do arquivo, porque você não terminou de digitar: {fields}.',
    'source.none': 'Ainda não há configurações para salvar.',
    'source.controller': 'Mostrado agora: lido do controlador ({time}).',
    'source.expired':
        'Mostrado agora: lido do controlador ({time}). Ele não respondeu o tempo todo desde então, por isso isto pode estar diferente agora.',
    'source.file': 'Mostrado agora: o arquivo {name}, não o controlador.',
    'source.last':
        'Mostrado agora: lido do controlador ({time}), antes de ele ser desconectado. Não é ao vivo.',

    // Problems. The code of the problem is added to these.
    'problem.unknown': 'Algo deu errado. Detalhes:',
    'problem.alreadyConnected':
        'Outra conexão ainda está aberta. Desconecte-a primeiro.',
    'problem.blocked':
        'O navegador bloqueou o acesso ao adaptador. Verifique as permissões desta página, recarregue-a e tente de novo.',
    'problem.bluetoothUnavailable':
        'O Bluetooth não pode ser usado. Ative-o e permita que o navegador o use nas configurações do telefone ou computador.',
    'problem.bluetoothUnreachable':
        'O adaptador não respondeu. Confira se ele tem energia, chegue mais perto e tente de novo. Um adaptador só pode estar conectado a um dispositivo por vez.',
    'problem.bluetoothLost':
        'A conexão Bluetooth foi perdida e não voltou. Chegue mais perto e conecte novamente.',
    'problem.notAnAdapter':
        'Esse dispositivo não é um adaptador serial. Conecte novamente e escolha outro na lista.',
    'problem.adapterUnsupported':
        'Este adaptador Bluetooth funciona de um modo que ainda não é compatível. Salve o relatório de problema na aba Arquivo e envie-o ao autor.',
    'problem.cableLost':
        'A conexão com o cabo foi perdida. Verifique o plugue USB e conecte novamente.',
    'problem.cableOpen':
        'O cabo não pôde ser aberto. Feche outros programas e páginas que o usam, desconecte-o, conecte-o novamente e tente de novo.',
    'problem.cableIsCanAdapter':
        'Esse é o adaptador CAN para a página Captura. Escolha o cabo azul para o controlador.',
    'problem.cableUnsupported':
        'Este dispositivo USB não funciona desta forma. Tente a outra forma de conectar ou outro cabo.',
    'problem.sendStuck':
        'O adaptador parou de aceitar dados, por isso foi desconectado. Conecte novamente.',
    'problem.sendFailed':
        'O envio para o adaptador falhou, por isso ele foi desconectado. Conecte novamente.',
    'problem.notPaired':
        'O adaptador ainda não conhece este dispositivo. Segure o botão grande dele por 3 segundos até piscar em ciano, inicie novamente em até 60 segundos e permita o pareamento.',
    'problem.notListening':
        'O adaptador não confirma que apenas escuta, por isso nada é registrado. Desconecte-o do veículo.',
    'problem.notRecordingAdapter':
        'Esse dispositivo não é um adaptador CAN com o software Revvia Adapter. Inicie novamente e escolha outro.',
    'problem.adapterFormat':
        'O software do adaptador não combina com esta versão do Revvia. Atualize os dois.',
    'problem.adapterSettings':
        'O adaptador não aceitou as configurações. Desligue-o e ligue-o com o veículo estacionado e inicie novamente.',
    'problem.adapterChanged':
        'Outra página ou programa alterou as configurações do adaptador, por isso o registro terminou. Tudo até esse momento está armazenado. Feche essa página ou programa e inicie outro registro.',
    'problem.adapterInUse':
        'Outra aba do Revvia usa o adaptador. Primeiro pare o registro lá.',
    'problem.usbAccess':
        'O navegador não conseguiu abrir o adaptador USB. Feche outros programas e páginas que o usam ou conecte-o novamente. No Linux, o navegador precisa de permissão; veja "Adaptador USB CAN no Linux" nesta página.',
    'problem.usbBusy':
        'Outro programa ou driver usa o adaptador USB. Feche-o. No Linux, geralmente é o driver gs_usb; veja "Adaptador USB CAN no Linux" nesta página.',
    'problem.usbUnknown':
        'Este dispositivo USB não funciona como adaptador CAN aqui. Ele precisa do software candleLight (gs_usb). Se o seu aparece como uma porta serial, escolha o outro tipo de adaptador USB.',
    'problem.usbNotSilent':
        'Este adaptador USB não consegue apenas escutar, por isso não é usado. O software dele pode ser antigo demais.',
    'problem.usbBitRate':
        'Este adaptador USB não consegue usar esta velocidade. Escolha outra.',
    'problem.serialAccess':
        'O navegador não conseguiu abrir o adaptador USB. Feche outros programas e páginas que o usam. Se você acabou de conectá-lo, espere um minuto. No Linux, você precisa de permissão; veja "Adaptador USB CAN no Linux" nesta página.',
    'problem.serialNotSilent':
        'Não é certo que o software deste adaptador USB apenas escute. Ele pode interferir no barramento CAN do veículo, por isso o Revvia não o usa. Veja "Software para um CANable 2" nesta página.',
    'problem.serialUnknown':
        'Este dispositivo USB não respondeu como um adaptador CAN que o Revvia conhece. Conecte-o novamente e tente de novo, ou escolha o outro tipo de adaptador USB. Veja também "Software para um CANable 2" nesta página.',
    'problem.usbSetup':
        'O adaptador USB não aceitou as configurações. Conecte-o novamente e tente de novo.',
    'problem.usbLost':
        'A conexão com o adaptador USB foi perdida, por isso o registro terminou. Tudo até esse momento está armazenado. Desconecte o adaptador do computador, porque ele ainda pode estar ativo no barramento CAN. Depois conecte-o novamente e inicie outro registro.',
    'problem.usbUnplugged':
        'O adaptador USB foi desconectado antes do início do registro, ou a conexão com ele foi perdida. Conecte-o novamente e tente de novo.',
    'problem.storageFull':
        'Não há mais espaço neste dispositivo, por isso nada mais pode ser armazenado. O que foi armazenado antes ainda está lá. Salve seus registros e trajetos em arquivos e depois exclua-os aqui.',
    'problem.storageFailed':
        'O navegador não conseguiu armazenar ou ler isto. Janelas privadas e dispositivos cheios podem ser o motivo. O que foi armazenado antes ainda está lá.',
    'problem.recordingDeleted':
        'Isto não está mais neste dispositivo. Talvez tenha sido excluído em outra aba.',
    'problem.rideFile':
        'Este não é um arquivo de trajeto do Revvia, ou foi alterado ou danificado. Nada foi armazenado.',
    'problem.rideFileSize': 'Este arquivo é grande demais para um trajeto.',
    'problem.rideOpening':
        'Outra aba removeu este trajeto enquanto o arquivo estava sendo aberto. Nada dele foi armazenado. Abra o arquivo novamente.',
    'problem.rideVersion':
        'Este arquivo de trajeto é de outra versão do Revvia. Atualize o app e tente de novo.',
    'problem.disconnected': 'A conexão com o controlador terminou.',
    'problem.writeOffline': 'Não há conexão com o controlador.',
    'problem.writeNoRead':
        'O controlador não enviou suas configurações. Verifique a conexão e tente de novo.',
    'problem.writeReadsDiffer':
        'As configurações foram lidas duas vezes e não eram as mesmas. A conexão pode estar ruim. Verifique os conectores e tente de novo.',
    'problem.writeChanged':
        'O controlador tem configurações diferentes das que estão na tela. Pode ser outro controlador. Olhe a lista novamente.',
    'problem.writeNoLive':
        'O controlador não disse se o motor está parado. Tente de novo.',
    'problem.writeMotor':
        'O motor está girando. Espere até ele parar e não toque no acelerador.',
    'problem.writeFault':
        'O controlador informa uma falha nele mesmo, na sua memória ou de um motor que disparou (girou sem controle), que não existia quando você confirmou. Desligue e ligue o veículo. Se a falha permanecer, a página pergunta se você quer gravar mesmo assim.',
    'problem.writeFactory':
        'Nada foi enviado. Estas configurações podem iniciar um modo de fábrica que não armazena nenhuma delas, e isso não foi confirmado para exatamente estes valores. Inicie a gravação novamente e leia o aviso.',
    'problem.writeNoBackup':
        'O backup não pôde ser armazenado neste dispositivo. Janelas privadas e dispositivos cheios podem ser o motivo.',
    'problem.writeSlept':
        'Este dispositivo estava em suspensão ou lento demais, por isso a operação parou. Mantenha a tela ligada.',
    'problem.writeNotRead':
        'O controlador não enviou suas configurações, ou não enviou as mesmas duas vezes.',
    'problem.writeOtherTab':
        'Outra aba do Revvia está gravando. Vá para essa aba.',
    'problem.writeTabBusy':
        'Outra aba do Revvia usa a conexão e não para. Feche todas as outras abas e tente de novo.',
    'problem.writeAnswers':
        'O controlador responde, afinal, por isso nada foi gravado sem um backup. Espere até as configurações dele aparecerem e grave do modo normal. Se elas nunca aparecerem, verifique os conectores.',
    'problem.writeNoise':
        'Algo chegou, mas nenhuma resposta completa. Ou a conexão está ruim, ou o adaptador repete tudo o que é enviado. Portanto, ninguém sabe se o controlador está sem responder, e nada foi gravado. Verifique os conectores ou use outro adaptador.',
    'problem.writeOther':
        'Você disse que este é outro controlador. Conecte aquele no qual foi gravado para compará-lo.',
    'problem.writeWhich':
        'Primeiro diga se este é o controlador no qual foi gravado antes.',
    'problem.writeCompared':
        'O controlador foi comparado primeiro e não tem o que foi gravado antes. Veja isso nesta página e depois decida o que gravar.',
    'problem.writeUnreadable':
        'Este dispositivo armazenou algo sobre gravações que não pode ser lido, e o Revvia não o sobrescreve. Primeiro deixe isso de lado. O botão para isso está nesta página.',
    'problem.fileSize':
        'Este arquivo é grande demais para um arquivo de configurações. Escolha um arquivo .ini deste software ou do original.',
    'problem.fileRead': 'O arquivo não pôde ser lido. Escolha-o novamente.',
    'problem.fileLine':
        'Este não é um arquivo de configurações. A linha {line} não é um número de -128 a 255.',
    'problem.fileCount':
        'Este não é um arquivo de configurações completo. Ele tem {count} números em vez de {expected}.',
    'problem.fileCount#count.one':
        'Este não é um arquivo de configurações completo. Ele tem {count} número em vez de {expected}.',
    'problem.fileUnchanged': 'Nada foi alterado.',
    'problem.readOnly': 'Isto não pode ser alterado.',
    'problem.notANumber': 'Digite um número, com ponto para os decimais.',
    'problem.notAnOption': 'Escolha uma das opções.',
    'problem.notWhole': 'Digite um número inteiro.',
    'problem.tooManyDecimals': 'Dígitos depois do ponto: no máximo {decimals}.',
    'problem.tooLow': 'O valor mais baixo é {limit}.',
    'problem.tooHigh': 'O valor mais alto é {limit}.',

    // Tabs
    'tab.dashboard': 'Painel',
    'tab.basic': 'Básico',
    'tab.gears': 'Marchas',
    'tab.motor': 'Motor',
    'tab.ports': 'Portas',
    'tab.file': 'Arquivo',
    'tab.dangerous': 'Perigoso',

    // Dashboard
    'dashboard.start': 'Iniciar',
    'dashboard.pause': 'Pausar',
    'dashboard.axes': 'Mostrar valores dos eixos do motor',
    'dashboard.range': 'Período dos gráficos',
    'dashboard.all': 'Tudo',
    'dashboard.period': 'Período',
    'dashboard.lastMinutes': 'Últimos {minutes} min',
    'dashboard.since': 'Desde {time}',
    'dashboard.highest': 'Máx.',
    'dashboard.lowest': 'Mín.',
    'dashboard.average': 'Média',
    'dashboard.floating': 'Média de 5 s',
    'dashboard.ago': 'há {time}',
    'dashboard.now': 'agora',
    'dashboard.lastData': 'Últimos dados: {time}, não ao vivo.',
    'dashboard.gear': 'Marcha',
    'dashboard.status': 'Estado',
    'dashboard.legend':
        'A linha é a média de 5 segundos. A área sombreada vai do valor mais baixo ao mais alto.',
    'dashboard.historyNote':
        'Isto é mantido até o app ser fechado. Para guardar por mais tempo, registre um trajeto na página Trajeto ou salve na aba Arquivo.',
    'chart.description':
        'Gráfico de {label}: agora {last}, mínimo {lowest}, máximo {highest}. Use as teclas de seta para ler os valores.',

    // Faults that happened
    'faults.title': 'Falhas vistas',
    'faults.active': 'Ativa agora, vista pela primeira vez: {first}',
    'faults.past': 'Vista pela primeira vez: {first}, pela última: {last}',
    'faults.none': 'Nenhuma falha',
    'faults.noneThen': 'Nenhuma falha naquele momento',
    'faults.clear': 'Limpar falhas vistas',
    'faults.clearQuestion':
        'Limpar esta lista? Falhas que ainda estão ativas voltam. Isto não altera nada no controlador.',

    'metric.rpm': 'Rotação do motor',
    'metric.power': 'Potência da bateria',
    'metric.current': 'Corrente da bateria',
    'metric.voltage': 'Tensão da bateria',
    'metric.controllerTemp': 'Temperatura do controlador',
    'metric.motorTemp': 'Temperatura do motor',
    'metric.qCurrent': 'Corrente do eixo Q',
    'metric.dCurrent': 'Corrente do eixo D',
    'metric.qVoltage': 'Tensão do eixo Q',
    'metric.dVoltage': 'Tensão do eixo D',
    'gear.0': 'Baixa',
    'gear.1': 'Média',
    'gear.2': 'Alta',
    'gear.3': 'Sport',
    'status.0': 'Em repouso',
    'status.1': 'Inicialização',
    'status.2': 'Partida',
    'status.3': 'Funcionando',
    'status.4': 'Parada',
    'status.5': 'Freio',
    'status.6': 'Espera',
    'status.7': 'Falha',
    'flag.reverse': 'Ré',
    'flag.park': 'Estacionamento (P)',
    'flag.brake': 'Freio',
    'flag.lock': 'Trava antifurto',
    'flag.sideStand': 'Descanso lateral',
    'flag.regen': 'Regeneração',

    // Faults, by bit
    'fault.0': 'O freio está acionado',
    'fault.1': 'Sobrecorrente (hardware)',
    'fault.2': 'Subtensão',
    'fault.3': 'Erro do sensor Hall do motor',
    'fault.4': 'Sobretensão',
    'fault.5': 'Erro do controlador',
    'fault.6': 'Motor bloqueado',
    'fault.7': 'Erro do acelerador',
    'fault.8': 'Motor disparado (girou sem controle)',
    'fault.9': 'Gravando na memória: normal após uma gravação até um reinício',
    'fault.11': 'A verificação de partida falhou',
    'fault.12': 'Superaquecimento do controlador',
    'fault.13': 'Sobrecorrente (software)',
    'fault.14': 'Defeito do acelerador',
    'fault.15': 'Erro do sensor de corrente 1',
    'fault.16': 'Erro do sensor de corrente 2',
    'fault.17': 'Defeito do freio',
    'fault.18': 'Erro de seleção do sensor Hall',
    'fault.19': 'Defeito do driver do motor',
    'fault.20': 'Curto-circuito no MOSFET do lado alto (high side)',
    'fault.21': 'Fio de fase não conectado',
    'fault.22': 'Curto-circuito nos fios de fase',
    'fault.23': 'Defeito do chip do controlador',
    'fault.24': 'Defeito da pré-carga',
    'fault.27': 'Superaquecimento do motor',
    'fault.31': 'O estado de carga é 0',
    'fault.unknown': 'Falha desconhecida {bit}',

    // What to check
    'faultHelp.1':
        'A corrente foi alta demais. Pare, desligue o veículo e procure fios do motor danificados ou encostando uns nos outros.',
    'faultHelp.2':
        'A tensão da bateria está baixa demais. Carregue a bateria. Se ela estiver cheia, desligue o veículo e olhe os conectores da bateria.',
    'faultHelp.3':
        'Desligue o veículo e olhe se há água ou danos no conector e nos fios finos dos sensores Hall do motor.',
    'faultHelp.4':
        'A tensão da bateria está alta demais. Isso pode acontecer ao frear com a bateria cheia. Caso contrário, verifique o carregador e o limite de sobretensão.',
    'faultHelp.5':
        'O controlador encontrou um problema nele mesmo. Desligue e ligue o veículo. Se voltar, o controlador pode precisar de conserto.',
    'faultHelp.6':
        'O motor não conseguiu girar. Verifique se nada bloqueia o motor ou o que ele move, e se os freios não estão travados.',
    'faultHelp.7':
        'A tensão do acelerador está fora dos limites. Solte o acelerador e desligue e ligue o veículo. Se voltar, desligue-o e olhe o conector do acelerador.',
    'faultHelp.8':
        'O motor girou quando não deveria. Não use o veículo. Verifique o acelerador e as configurações do motor.',
    'faultHelp.9':
        'Depois que configurações foram gravadas, ou após o autoaprendizado, isto é normal até um reinício. Quando ainda está lá depois disso, o motivo não é conhecido, e talvez haja algo errado com as configurações armazenadas. Não use o veículo antes de desligá-lo e ligá-lo e de comparar as configurações.',
    'faultHelp.11':
        'A lista de falhas não explica esta. Isto pode ajudar: desligue o veículo e ligue-o novamente sem tocar no acelerador nem nos freios. Se voltar, desligue-o e olhe os conectores deles.',
    'faultHelp.12':
        'Pare e deixe o controlador esfriar. Verifique se o ar chega até ele.',
    'faultHelp.13':
        'A corrente ficou acima do limite. Acelere com mais suavidade. Se voltar, desligue o veículo e olhe os fios do motor.',
    'faultHelp.14':
        'O controlador não recebe um sinal bom do acelerador. Não use o veículo. Desligue-o e olhe o conector e os fios do acelerador.',
    'faultHelp.15':
        'O controlador não consegue medir a corrente. Desligue e ligue o veículo. Se voltar, o controlador pode precisar de conserto.',
    'faultHelp.16':
        'O controlador não consegue medir a corrente. Desligue e ligue o veículo. Se voltar, o controlador pode precisar de conserto.',
    'faultHelp.17':
        'Verifique se os interruptores do freio funcionam e se o freio não está acionado o tempo todo. Teste os freios antes de usar o veículo.',
    'faultHelp.18':
        'Os sensores Hall não correspondem às configurações. Verifique as configurações do motor. Desligue o veículo e olhe o conector dos sensores.',
    'faultHelp.19':
        'A parte do controlador que aciona o motor informa um defeito. A causa também pode ser o motor ou os fios dele. Desligue o veículo e olhe primeiro os fios grossos do motor. Se eles parecerem bons, mande verificar o motor e o controlador.',
    'faultHelp.20':
        'Um transistor de potência no controlador falhou, ou fios do motor estão se encostando. Desligue o veículo e não o mova para longe. O controlador pode precisar de conserto.',
    'faultHelp.21':
        'Um dos três fios grossos do motor não tem contato. Desligue o veículo e olhe-os.',
    'faultHelp.22':
        'Os fios grossos do motor encostam uns nos outros ou em outro metal, ou o controlador falhou. Desligue o veículo e olhe os fios.',
    'faultHelp.23':
        'O controlador tem um defeito interno. Desligue e ligue o veículo. Se voltar, o controlador precisa de conserto.',
    'faultHelp.24':
        'O controlador não conseguiu carregar seus capacitores ao ligar. Desligue o veículo e olhe os conectores da bateria e o relé principal.',
    'faultHelp.27': 'Pare e deixe o motor esfriar.',
    'faultHelp.31':
        'A bateria informa que está vazia. Carregue-a. Se ela estiver cheia, desligue o veículo e olhe os conectores dela.',
    'faultHelp.unknown':
        'Este programa não conhece esta. Salve o relatório de problema na aba Arquivo e envie-o ao autor.',

    // Groups
    'group.battery': 'Tensão da bateria',
    'group.current': 'Corrente',
    'group.throttle': 'Tensão do acelerador',
    'group.start': 'Aceleração e partida',
    'group.device': 'Controlador',
    'group.gearSpeed': 'Velocidade de cada marcha',
    'group.gearCurrent': 'Corrente de cada marcha',
    'group.gearSelection': 'Troca de marchas',
    'group.sportMode': 'Modo sport',
    'group.speedLimits': 'Limites de velocidade e piloto automático',
    'group.hills': 'Ladeiras',
    'group.walkAssist': 'Auxílio para empurrar',
    'group.motorProfile': 'Perfil do motor',
    'group.motorTuning': 'Ajuste do motor',
    'group.phaseProtection': 'Proteção da corrente de fase',
    'group.temperature': 'Proteção de temperatura',
    'group.braking': 'Frenagem regenerativa',
    'group.speedometer': 'Velocímetro',

    // Values
    'option.on': 'Ativado',
    'option.off': 'Desativado',
    'option.voltage.0': '48 V',
    'option.voltage.1': '60 V',
    'option.voltage.2': '72 V',
    'option.voltage.3': '84 V',
    'option.voltage.4': '96 V',
    'option.voltageLow': 'Tensão mais baixa',
    'option.voltageHigh': 'Tensão mais alta',
    'option.model.5': 'EM-30S',
    'option.model.10': 'EM-50S',
    'option.model.20': 'EM-100S',
    'option.model.30': 'EM-150S',
    'option.model.40': 'EM-200S',
    'option.brand.0': 'Comum',
    'option.brand.1': 'Lvyuan',
    'option.brand.2': 'Lima',
    'option.brand.3': 'Lvjia',
    'option.brand.4': 'Lvjia-1',
    'option.brand.5': 'Guangyang',
    'option.gearButton': 'Botão de pressão',
    'option.gearSwitch': 'Chave de três posições',
    'option.gear.high': 'Alta',
    'option.gear.mid': 'Média',
    'option.gear.low': 'Baixa',
    'option.motorSurface': 'Ímãs na superfície',
    'option.motorV': 'Tipo V',
    'option.forward': 'Para a frente',
    'option.reverse': 'Invertido',
    'option.portMode.F': 'F',
    'option.portMode.U': 'U',
    'option.portMode.D': 'D',
    'option.input': 'Entrada',
    'option.output': 'Saída',
    'option.speedometerHall': 'Sinal Hall',
    'option.speedometerOneLin': 'Um fio (One-Lin)',

    // Settings and what they do
    'field.voltage': 'Tensão nominal da bateria',
    'fieldHelp.voltage':
        'A categoria de tensão da bateria. Um manual diz que ela não deve ser maior do que aquela para a qual o controlador é feito.',
    'field.overvoltage': 'Limite de sobretensão',
    'fieldHelp.overvoltage':
        'Acima desta tensão, o controlador não alimenta o motor. Alto demais pode danificar o controlador. Baixo demais causa problemas com a bateria cheia.',
    'field.softUndervoltage': 'Limite suave de subtensão',
    'fieldHelp.softUndervoltage':
        'Abaixo desta tensão, o controlador reduz a potência para proteger a bateria.',
    'field.underVoltage': 'Limite de subtensão',
    'fieldHelp.underVoltage':
        'Abaixo desta tensão, o controlador para de alimentar o motor.',
    'field.undervoltageVariation': 'Recuperação da subtensão',
    'fieldHelp.undervoltageVariation':
        'Depois de parar por subtensão, a tensão precisa subir este tanto antes que o veículo volte a funcionar.',
    'field.voltageCalibration': 'Calibração da tensão',
    'fieldHelp.voltageCalibration':
        'Corrige a tensão medida da bateria. É um número sem unidade. Os manuais dizem que não há necessidade de alterá-lo. Um valor errado pode causar falsas falhas de subtensão ou sobretensão.',
    'field.doubleVoltageDetection': 'Detecção de tensão dupla',
    'fieldHelp.doubleVoltageDetection':
        'Permite uma bateria que está uma categoria de tensão acima ou abaixo da tensão nominal.',
    'field.doubleVoltageDetectHigh': 'Padrão da tensão dupla',
    'fieldHelp.doubleVoltageDetectHigh':
        'Se a tensão nominal é a mais baixa ou a mais alta das duas.',
    'field.busCurrentLimit': 'Limite da corrente da bateria',
    'fieldHelp.busCurrentLimit':
        'O limite da corrente entre a bateria e o controlador. O rótulo em chinês é "limite da corrente do barramento", mas outras versões do software e um manual chamam isto de corrente regenerativa: a corrente mais alta para carregar a bateria.',
    'field.phaseCurrentMax': 'Limite da corrente de fase',
    'fieldHelp.phaseCurrentMax':
        'O limite da corrente para o motor. É um número sem unidade, porque nenhum manual diz qual é a relação dele com amperes. Os manuais dizem para apenas reduzi-lo a partir do valor que pertence ao controlador. Alto demais superaquece e destrói o controlador.',
    'field.currentCalibration': 'Calibração da corrente',
    'fieldHelp.currentCalibration':
        'Corrige a corrente medida da bateria. É um número sem unidade. Os manuais dizem que não há necessidade de alterá-lo.',
    'field.throttleLowProtect': 'Tensão de falha baixa',
    'fieldHelp.throttleLowProtect':
        'Uma tensão do acelerador mais baixa é uma falha do acelerador, como um fio rompido.',
    'field.throttleStart': 'Tensão de início',
    'fieldHelp.throttleStart':
        'O motor arranca acima desta tensão. Ela deve ser maior que a tensão do acelerador solto.',
    'field.throttleEnd': 'Tensão do acelerador no máximo',
    'fieldHelp.throttleEnd':
        'Esta tensão e as mais altas são 100% do acelerador.',
    'field.throttleHighProtect': 'Tensão de falha alta',
    'fieldHelp.throttleHighProtect':
        'Uma tensão do acelerador mais alta é uma falha do acelerador, como um curto-circuito.',
    'field.startingTorque': 'Torque de partida',
    'fieldHelp.startingTorque':
        'Torque ao começar a andar. É para motores com câmbio e normalmente deve ser 0.',
    'field.torqueSmoothingFactor': 'Torque de engate',
    'fieldHelp.torqueSmoothingFactor':
        'Suaviza o momento em que as engrenagens de um motor com câmbio se engatam. 0 é sem suavização.',
    'field.rateOfRise': 'Taxa de aceleração',
    'fieldHelp.rateOfRise':
        'Com que rapidez a potência acompanha ao abrir o acelerador. Mais alto é mais rápido.',
    'field.rateOfDecline': 'Taxa de desaceleração',
    'fieldHelp.rateOfDecline':
        'Com que rapidez a potência cai ao soltar o acelerador. Mais alto é mais rápido.',
    'field.softStart': 'Partida suave',
    'fieldHelp.softStart': 'Acelera suavemente a partir do repouso.',
    'field.softStartGrade': 'Nível da partida suave',
    'fieldHelp.softStartGrade':
        'O manual diz que um nível mais alto dá mais potência na partida.',
    'field.secureBoot': 'Partida segura',
    'fieldHelp.secureBoot':
        'O interruptor de segurança precisa ser usado antes que o veículo funcione. O original chama isto de "Secure boot", mas não tem nada a ver com segurança de software.',
    'field.model': 'Modelo',
    'fieldHelp.model':
        'O modelo que o controlador informa. Um EM-200/2SP informa EM-100S.',
    'field.brand': 'Marca',
    'fieldHelp.brand':
        'O fabricante do veículo. O efeito da maioria dos números é desconhecido. O número 15 não é uma marca: no firmware de duas versões, ele significa que uma gravação não armazena nenhuma das configurações, apenas o modelo e limites superiores ocultos. O controlador então parece ser somente leitura. Isto foi encontrado no código e não foi testado. O Revvia avisa antes de gravar 15.',
    'field.softwareVersion': 'Versão do firmware',
    'fieldHelp.softwareVersion': 'A versão do software no controlador.',
    'field.hardwareVersion': 'Versão do hardware',
    'fieldHelp.hardwareVersion': 'A versão do próprio controlador.',

    'field.maxRpmGear1': 'Velocidade da marcha baixa',
    'fieldHelp.maxRpmGear1': 'Porcentagem da rotação mais alta do motor.',
    'field.maxRpmGear2': 'Velocidade da marcha média',
    'fieldHelp.maxRpmGear2': 'Porcentagem da rotação mais alta do motor.',
    'field.maxRpmGear3': 'Velocidade da marcha alta',
    'fieldHelp.maxRpmGear3': 'Porcentagem da rotação mais alta do motor.',
    'field.gear1AmpMax': 'Corrente da marcha baixa',
    'fieldHelp.gear1AmpMax': 'Porcentagem da corrente mais alta da bateria.',
    'field.gear2AmpMax': 'Corrente da marcha média',
    'fieldHelp.gear2AmpMax': 'Porcentagem da corrente mais alta da bateria.',
    'field.gearChangingSwitch': 'Controle das marchas',
    'fieldHelp.gearChangingSwitch':
        'Como as marchas são trocadas. A função de uma porta precisa corresponder a isto.',
    'field.defaultGear': 'Marcha ao ligar',
    'fieldHelp.defaultGear':
        'Só é usada quando as marchas são trocadas com um botão de pressão.',
    'field.sportCurrentLimit': 'Limite de corrente do modo sport',
    'fieldHelp.sportCurrentLimit':
        'A corrente mais alta da bateria no modo sport. No original, está no grupo "Sport mode".',
    'field.fluxWeakening': 'Enfraquecimento de campo do modo sport',
    'fieldHelp.fluxWeakening':
        'Faz o motor girar mais rápido em troca de torque. Mais alto é mais rápido, até 5000.',
    'field.sportModeTimeLimit': 'O modo sport tem limite de tempo',
    'fieldHelp.sportModeTimeLimit':
        'Sai do modo sport após o tempo abaixo. O original chama isto de "Automatic logout".',
    'field.sportModeDuration': 'Duração do modo sport',
    'fieldHelp.sportModeDuration':
        'O tempo mais longo no modo sport, se houver limite de tempo.',
    'field.sportModeRecoveryTime': 'Tempo de recuperação do modo sport',
    'fieldHelp.sportModeRecoveryTime':
        'Após o limite de tempo, quanto demora até o modo sport funcionar novamente.',
    'field.speedLimiter': 'Limitador de velocidade',
    'fieldHelp.speedLimiter':
        'Limita a velocidade do veículo. O limitador também pode ser uma função de uma porta.',
    'field.speedLimit': 'Velocidade limitada',
    'fieldHelp.speedLimit':
        'Porcentagem da velocidade mais alta quando limitada.',
    'field.reverseSpeedMax': 'Velocidade em ré',
    'fieldHelp.reverseSpeedMax':
        'Porcentagem da velocidade mais alta em ré. Um manual diz para não usar mais de 30 %, por causa de acidentes.',
    'field.cruiseControl': 'Piloto automático',
    'fieldHelp.cruiseControl':
        'Precisa de uma porta com uma função de piloto automático.',
    'field.hillDescentControlHDC': 'Controle de descida (HDC)',
    'fieldHelp.hillDescentControlHDC':
        'Freia com o motor acima da velocidade abaixo. A Sondors usou isto para limitar a velocidade máxima. Um manual diz que não é adequado para motores no cubo da roda, porque o eixo do motor pode se soltar.',
    'field.hillDescentControlSpeed': 'Velocidade do controle de descida',
    'fieldHelp.hillDescentControlSpeed':
        'A rotação mais baixa do motor em que o controle de descida começa a frear.',
    'field.hillHoldControlHHC': 'Assistente de partida em rampa (HHC)',
    'fieldHelp.hillHoldControlHHC':
        'Mantém o veículo parado ao arrancar em uma ladeira. Isto aquece o controlador. Um manual diz que é para triciclos.',
    'field.movingVehicleBooster': 'Auxílio para empurrar',
    'fieldHelp.movingVehicleBooster':
        'O motor ajuda ao empurrar o veículo. O original chama isto de "Moving vehicle booster".',
    'field.movingVehicleBoosterSpeed': 'Velocidade do auxílio para empurrar',
    'fieldHelp.movingVehicleBoosterSpeed':
        'Porcentagem da rotação mais alta do motor.',
    'field.movingVehicleBoosterTorque': 'Torque do auxílio para empurrar',
    'fieldHelp.movingVehicleBoosterTorque':
        'O torque mais alto ao ajudar. É um número sem unidade.',

    'field.motorVType': 'Tipo do motor',
    'fieldHelp.motorVType':
        'Como os ímãs são fixados. Motores no cubo da roda geralmente têm ímãs na superfície, e motores centrais (mid-drive) são do tipo V.',
    'field.polePairs': 'Pares de polos',
    'fieldHelp.polePairs':
        'Número de pares de polos no motor. Um valor errado resulta em uma velocidade errada.',
    'field.hallShiftAngle': 'Ângulo do sensor Hall',
    'fieldHelp.hallShiftAngle':
        'Precisa corresponder ao motor. Um valor errado pode fazer o motor disparar (girar sem controle).',
    'field.exchangeHallYellowBlue': 'Trocar os fios Hall amarelo e azul',
    'fieldHelp.exchangeHallYellowBlue':
        'Adapta o controlador ao motor sem mudar os fios.',
    'field.exchangePhaseBlueGreen': 'Trocar os fios de fase azul e verde',
    'fieldHelp.exchangePhaseBlueGreen':
        'Adapta o controlador ao motor sem mudar os fios.',
    'field.motorRotationReversed': 'Sentido do motor',
    'fieldHelp.motorRotationReversed': 'Para que lado o motor gira.',
    'field.motorKP': 'KP do motor',
    'fieldHelp.motorKP':
        'Ajusta o som e a ressonância do motor na partida. Reduza-o para um motor barulhento. O original chama isto, erradamente, de "High Flux-Weakening Value".',
    'field.fluxWeakeningKI': 'KI do enfraquecimento de campo',
    'fieldHelp.fluxWeakeningKI':
        'Ajusta as vibrações em alta velocidade. De 100 a 1200 em passos de 50.',
    'field.weakFluxCalibration': 'Coeficiente de fluxo fraco',
    'fieldHelp.weakFluxCalibration':
        'Ajusta a tensão e a corrente dos eixos D e Q quando o enfraquecimento de campo faz o motor girar mais rápido. O manual ajusta isto observando os valores dos eixos do motor.',
    'field.fluxCompensation': 'Compensação do enfraquecimento de campo',
    'fieldHelp.fluxCompensation':
        'Outras versões chamam isto de MTPA, torque máximo por ampere: o maior torque com a menor corrente de fase.',
    'field.overModulation': 'Sobremodulação (KD)',
    'fieldHelp.overModulation':
        'Aumenta a rotação nominal do motor e reduz a corrente dele sem carga. O manual diz 0 a 14 para motores no cubo da roda e 10 a 20 para motores centrais (mid-drive).',
    'field.damping': 'Amortecimento',
    'fieldHelp.damping':
        'Impede que o motor gire sozinho. O manual diz 10 a 30, mas outras versões usam isto para o controle de tração, com números muito maiores.',
    'field.startPhaseCurrent': 'Corrente de fase de partida',
    'fieldHelp.startPhaseCurrent':
        'Limite da corrente de fase para a primeira parte da aceleração. Não deve ser maior que o limite da corrente de fase. O original chama isto, erradamente, de "Mid Flux-Weakening Value".',
    'field.phaseLimitCurrent': 'Corrente de fase reduzida',
    'fieldHelp.phaseLimitCurrent':
        'Provavelmente o limite da corrente de fase após o tempo de proteção. O original chama isto, erradamente, de "High Flux-Weakening Value".',
    'field.phaseLimitTime': 'Tempo de proteção',
    'fieldHelp.phaseLimitTime':
        'Por quanto tempo a corrente de fase mais alta é permitida, para proteger os capacitores. O original chama isto, erradamente, de "Mid Flux-Weakening Value".',
    'field.motorHighTemp': 'Motor: começar a reduzir a potência',
    'fieldHelp.motorHighTemp':
        'O primeiro estágio de proteção. Precisa de uma porta com o sensor de temperatura do motor certo.',
    'field.motorOverTemp': 'Motor: reduzir mais a potência',
    'fieldHelp.motorOverTemp': 'O segundo estágio de proteção.',
    'field.motorMaxTemp': 'Motor: parar',
    'fieldHelp.motorMaxTemp': 'O motor não recebe potência nesta temperatura.',
    'field.controllerTempLimit': 'Controlador: começar a reduzir a potência',
    'fieldHelp.controllerTempLimit':
        'O controlador para completamente a 20 °C (36 °F) acima disto.',
    'field.regenerativeBrakingEBS': 'Frenagem regenerativa (EBS)',
    'fieldHelp.regenerativeBrakingEBS':
        'Com que força o motor freia e carrega a bateria. 0 é desativado, para baterias que não podem ser carregadas desta forma.',
    'field.lowBrake': 'Freio em nível baixo',
    'fieldHelp.lowBrake':
        'O rótulo em chinês é "ativar freio em nível baixo", que é um interruptor do freio que conecta ao terra. Outras versões chamam isto de "Redução de ruído do motor" e dizem que o motor gira rápido demais em alta velocidade, a menos que a compensação do enfraquecimento de campo seja aumentada em 25.',
    'field.speedometerOutputOneLin': 'Sinal do velocímetro',
    'fieldHelp.speedometerOutputOneLin':
        'O que o display precisa. A função de uma porta precisa corresponder a isto. A Sondors Metacycle usa o sinal de um fio.',
    'field.speedometerAdjustment': 'Correção do velocímetro',
    'fieldHelp.speedometerAdjustment':
        'Corrige a velocidade no display. É a velocidade real dividida pela velocidade mostrada, vezes 16384.',

    // Ports
    'ports.intro':
        'O que cada pino do controlador faz. Os usados vêm primeiro. Toque no nome de um pino ou de uma configuração para ver o que faz. Suas alterações ficam no app até você gravá-las no controlador ou salvá-las em um arquivo.',
    'portPart.Fud': 'Variante',
    'portPartHelp.Fud':
        'Algumas funções têm variantes. O software original as chama apenas de F, U e D. Com a saída Hall para velocímetro, F é para um número e U para a velocidade.',
    'portPart.Io': 'Direção',
    'portPartHelp.Io':
        'Se o controlador lê este pino ou o aciona. Precisa corresponder à função.',
    'portPart.La': 'Outro nível ativo',
    'portPartHelp.La':
        'Inverte qual tensão ativa a função. O software original chama isto de LA.',
    'portPart.Program': 'Função',
    'portPartHelp.Program':
        'Para que serve este pino. Precisa corresponder ao que está conectado a ele e a outras configurações que pertencem à função.',
    'portPart.Sw': 'Pulsante',
    'portPartHelp.Sw':
        'Para um botão que volta sozinho, em vez de uma chave. O software original chama isto de SW.',
    'portPartOriginal.Fud': 'Page 5, F/U/D',
    'portPartOriginal.Io': 'Page 5, IO',
    'portPartOriginal.La': 'Page 5, LA',
    'portPartOriginal.Program': 'Page 5, {number}: {name}',
    'portPartOriginal.Sw': 'Page 5, SW',
    'ports.activeLevel': 'outro nível ativo (LA)',
    'ports.input': 'Entrada',
    'ports.momentary': 'pulsante (SW)',
    'ports.output': 'Saída (IO)',
    'ports.unknown': 'Função desconhecida ({number})',
    'ports.unknownGroup': 'Funções desconhecidas',
    'ports.variant': 'variante {mode}',
    'portFunction.0': 'Não usada',
    'portFunction.1': 'Chave de velocidade baixa',
    'portFunction.2': 'Luz da marcha baixa',
    'portFunction.3': 'Luz da marcha média',
    'portFunction.4': 'Luz da marcha alta',
    'portFunction.5': 'Chave de velocidade alta',
    'portFunction.6': 'Botão de marchas',
    'portFunction.7': 'Antifurto',
    'portFunction.8': 'Modo de emergência (limp home)',
    'portFunction.9': 'Ré',
    'portFunction.10': 'Display de um fio',
    'portFunction.11': 'Descanso lateral',
    'portFunction.12': 'Saída Hall para velocímetro',
    'portFunction.13': 'Partida suave',
    'portFunction.14': 'Botão do piloto automático',
    'portFunction.15': 'Freio, ativo em nível alto',
    'portFunction.16': 'Estacionamento (P)',
    'portFunction.17': 'Modo sport',
    'portFunction.19':
        'Parada de emergência (partida segura em algumas versões)',
    'portFunction.23': 'Limitador de velocidade',
    'portFunction.24': 'Frenagem eletrônica ativada ou desativada',
    'portFunction.25': 'Piloto automático e modo de emergência (limp home)',
    'portFunction.26': 'Marchas e modo de emergência (limp home)',
    'portFunction.27': 'Freio, ativo em nível baixo',
    'portFunction.29': 'Estacionamento (P) e modo de emergência (limp home)',
    'portFunction.30': 'Ré enquanto pressionado',
    'portFunction.31': 'Controle de descida desativado',
    'portFunction.32': 'Seleção de tensão',
    'portFunction.33': 'Piloto automático ativado automaticamente',
    'portFunction.34': 'Botão de avanço (Drive)',
    'portFunction.35': 'Botão de ré',
    'portFunction.36': 'Controle eletrônico do freio',
    'portFunction.37': 'Sensor de temperatura do motor KTY83-122',
    'portFunction.38': 'Pré-carga',
    'portFunction.39': 'Relé principal',
    'portFunction.46': 'Duas marchas',
    'portFunction.47': 'Quatro marchas',
    'portFunction.49': 'Habilitar acelerador',
    'portFunction.50': 'Habilitar rodagem livre (coasting)',
    'portFunction.51': 'Sensor de temperatura do motor KTY84-150',
    'portFunction.52': 'Sensor de temperatura do motor MF52-103 (B3380)',
    'portFunction.53': 'Aumentar marcha',
    'portFunction.54': 'Reduzir marcha',
    'portFunction.55': 'Estacionamento (P), pode entrar ou sair sozinho',
    'portFunction.56': 'Bateria de chumbo-ácido ou de lítio',
    'portFunction.58': 'Piloto automático e ré',
    'portFunction.60': 'Interruptor do assento',
    'portFunction.61': 'Ventilador',
    'portFunction.65': 'Controle de tração desativado',
    // Only names in the original software say what these do, except for
    // self-learning, which has a manual. Some versions have them in Chinese,
    // and those don't always agree with the others.
    'portFunction.21': 'Autoaprendizado, o motor pode girar',
    'portFunction.40': 'Freio, ativo em nível alto (plus)',
    'portFunction.41': 'Freio, ativo em nível baixo (plus)',
    'portFunction.42': 'Sentido do motor (+180° em algumas versões)',
    'portFunction.44': 'Sentido do motor (120, ou 120N em algumas versões)',
    'portFunction.45': 'Sentido do motor (60, ou 120P em algumas versões)',
    'portFunction.57': 'Detecção de retenção do estacionamento (park hold)',
    'portFunction.63': 'Acelerador via CAN',
    'portFunction.64':
        'Estacionamento (P), ré, piloto automático e modo de emergência (limp home)',
    'portFunction.66':
        'Estacionamento (P), ré, marchas e modo de emergência (limp home)',
    'portFunction.67': 'Intertravamento por chave (key interlock)',
    // It isn't known what these do. The number is the one in the original
    // software, which counts from 1. Its name is shown below this.
    'portFunction.18': 'Função desconhecida (19)',
    'portFunction.20': 'Função desconhecida (21)',
    'portFunction.22': 'Função desconhecida (23)',
    'portFunction.28': 'Função desconhecida (29)',
    'portFunction.43': 'Função desconhecida (44)',
    'portFunction.48': 'Função desconhecida (49)',
    'portFunction.59': 'Função desconhecida (60)',
    'portFunction.62': 'Função desconhecida (63)',
    'portFunction.70': 'Função desconhecida (71)',
    'portFunction.71': 'Função desconhecida (72)',
    'portFunction.72': 'Função desconhecida (73)',
    'portFunction.73': 'Função desconhecida (74)',
    'portFunction.74': 'Função desconhecida (75)',
    'portFunction.118': 'Função desconhecida (119)',
    'portFunction.119': 'Função desconhecida (120)',
    // The CAN ID of the controller
    'portFunction.120': 'ID CAN H',
    'portFunction.121': 'ID CAN G',
    'portFunction.122': 'ID CAN F',
    'portFunction.123': 'ID CAN E',
    'portFunction.124': 'ID CAN D',
    'portFunction.125': 'ID CAN C',
    'portFunction.126': 'ID CAN B',
    'portFunction.127': 'ID CAN A',

    // Dangerous
    'dangerous.intro':
        'Estes itens podem fazer um veículo se mover ou fazer um controlador parar de funcionar. Eles precisam de uma confirmação, e de outra antes de serem gravados no controlador.',
    'dangerous.canId': 'ID CAN',
    'dangerous.canIdHelp':
        'Para alterar isto, escolha a função de uma porta na aba Portas. O controlador provavelmente escuta um de oito IDs CAN. Uma porta com uma função de "ID CAN A" a "ID CAN H" provavelmente o seleciona. Quando isso muda, um programa que usa o ID antigo pode não conseguir mais acessar o controlador, o que faz parecer que ele está com defeito.',
    'dangerous.canIdNone':
        'Nenhuma porta seleciona um, então o padrão (A) é provável.',
    'dangerous.canIdPort': 'selecionado pela porta {name}',
    'dangerous.remote': 'Controle remoto',
    'dangerous.remoteHelp':
        'O software controla o acelerador e as marchas em vez do condutor. O motor pode girar.',
    'dangerous.firmware': 'Carregamento de firmware',
    'dangerous.firmwareHelp':
        'Substitui o software no controlador. Isto continua indisponível até que se saiba como recuperar o controlador de um carregamento que falhou.',
    'dangerous.unavailable': 'Ainda não disponível',
};
