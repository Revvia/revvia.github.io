import type { LanguageData } from '../../i18n/languages';

// The Portuguese texts of en-us-controller.ts, in the same order
export const ptController: LanguageData = {
    'controller.title': 'Controlador',
    'controller.original': 'Software original:',
    'controller.raw': 'Armazenado como',
    'controller.unknownValue': 'Desconhecido',

    // What the connection is doing. These are in the header, so keep them short.
    'state.notConnected': 'Offline',
    'state.connecting': 'Conectando…',
    'state.reconnecting': 'Reconectando…',
    'state.reading': 'Lendo…',
    'state.searching': 'Procurando…',
    'state.noAnswer': 'Sem resposta?',
    'state.live': 'Ao vivo',
    'state.paused': 'Pausado',
    'state.writing': 'Gravando…',
    'state.comparing': 'Comparando…',
    'state.remote': 'Controle remoto…',
    'state.updating': 'Atualizando…',
    'state.restarting': 'Reiniciando…',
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
    'action.moveChannel': 'Mover para o canal A',
    'action.restartAdapter': 'Reiniciar o adaptador',
    'action.showFaults': 'Mostrar',
    'action.showUnlock': 'Desbloquear',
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
    'edit.unlimited': 'Os limites não são conhecidos.',
    'edit.was': 'Alterado, era {value}',
    'ports.outputRisk':
        '"Saída" em um pino com um interruptor ou um sensor pode danificar o controlador.',
    'info.start': 'Como começar?',
    'info.more': 'O que isto significa?',
    'info.plain': 'O que faz',
    'info.careful': 'O que faz e os riscos',
    'careful.any': 'Risco',
    'careful.higher': 'Risco com valores mais altos',
    'careful.lower': 'Risco com valores mais baixos',
    'careful.on': 'Risco ao ativar isto',
    'careful.off': 'Risco ao desativar isto',

    // The list of all changes
    'changes.back': 'Voltar às configurações',
    'changes.dangerous': 'Perigoso.',
    'changes.discard': 'Descartar tudo',
    'changes.discardQuestion':
        'Descartar todas as alterações e voltar às configurações que foram lidas ou abertas?',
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
        'Por enquanto, apenas no app. A próxima página pede que você confirme antes de gravar.',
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
    'write.paused':
        'Os dados ao vivo estão parados, por isso as configurações não são lidas. Inicie-os para continuar.',
    'write.source': 'De um controlador com: {source}',
    'write.summary': '{count}. Caixas a marcar nesta lista: {needed}.',
    'write.allKnown':
        'Todas as configurações são enviadas. Em comparação com o que foi lido deste controlador, {time}: {changes}',
    'write.allUnknown':
        'Todas as configurações são enviadas. Não se sabe o que muda',
    'write.allUnknownEdited':
        'Todas as configurações são enviadas. Não se sabe o que muda. Suas próprias alterações: {changes}',
    'write.offline': 'Primeiro conecte-se ao controlador.',
    'write.repairLink':
        'Por que um controlador não mantém nenhuma configuração',
    'write.cannot.fromCan':
        'Estas configurações, ou o que se sabe sobre este controlador, foram lidas pelo barramento CAN. Nele não é possível ler todos os números, por isso elas só podem ser gravadas em um controlador que responda.',
    'write.cannot.mixed':
        'A última gravação não foi confirmada. Primeiro reinicie o controlador e compare, como descrito acima.',
    'write.cannot.noChanges': 'Não há alterações para gravar.',
    'write.onlyLeftOut':
        'Nada mais é diferente. Marque a caixa acima para gravar isso.',
    'write.cannot.noController':
        'As configurações do controlador ainda não são conhecidas. Elas são lidas assim que ele responder.',
    'write.cannot.noSettings': 'Não há configurações para gravar.',
    'write.cannot.otherModel':
        'Estas configurações são de outro modelo de controlador e não podem ser gravadas neste.',
    'write.cannot.unused':
        'Algo digitado não pode ser usado. Termine ou desfaça isso primeiro.',
    'write.cannot.which': 'Primeiro diga acima qual é este controlador.',
    'write.calibration':
        'Gravar também a calibração: {fields}. Ela pertence a um único controlador, e estas configurações podem ser de outro.',
    'write.calibrationBack':
        'Gravar de volta também a calibração: {fields}. Ela foi lida deste controlador antes.',
    'write.can':
        'Gravar também as configurações do barramento CAN: provavelmente {can}. Se estiverem erradas, talvez nenhum adaptador CAN consiga mais acessar o controlador.',
    'write.origin.backup':
        'Lidas deste controlador antes. Todas as diferenças são gravadas de volta, inclusive a calibração.',
    'write.origin.wanted':
        'O que este controlador deveria ter. Foi enviado, mas talvez nunca tenha estado no controlador.',
    'write.origin.otherBackup':
        'Talvez de outro controlador. A calibração e as configurações do barramento CAN ficam como estão, a menos que você escolha outra coisa.',
    'write.origin.file':
        'Não se sabe de qual controlador são estas configurações. A calibração e as configurações do barramento CAN ficam como estão, a menos que você escolha outra coisa.',
    'write.blindOrigin.backup':
        'Talvez de outro controlador. Tudo é enviado, inclusive a calibração e as configurações do barramento CAN, que pertencem a um único controlador.',
    'write.blindOrigin.file':
        'Não se sabe de qual controlador são estas configurações. Tudo é enviado, inclusive a calibração e as configurações do barramento CAN, que pertencem a um único controlador.',
    'write.edited': 'Alteração sua. Antes: {value}',
    'write.unknownStays':
        'Dados sem significado conhecido também são diferentes. Eles não são gravados.',
    'write.unknownBlind':
        'Uma exceção: dados sem significado conhecido são enviados como este controlador os tinha antes, não como estão nestas configurações.',
    'can.unknown': 'não se sabe, porque este adaptador não consegue ler isso',
    'can.setting': 'canal {id}, {speed} (número {raw})',
    'can.automatic': 'canal {id}, velocidade automática (número {raw})',
    'write.unusual':
        'O Revvia não permitiria este valor ou não sabe o que ele faz. O arquivo pode estar danificado.',
    'write.riskAbove': 'Risco: explicado mais acima.',
    'write.tick': 'Quero esta alteração',
    'write.tickField': 'Quero esta alteração: {field}',
    'write.checks': 'Antes de gravar',
    'write.tickedAgain':
        'As configurações foram lidas novamente e são as mesmas. Confirme novamente apenas estas.',
    'write.tabs':
        'Feche todas as outras abas e janelas do Revvia. Elas podem interferir na gravação.',
    'write.noLocks':
        'Este navegador não consegue impedir que outras abas do Revvia enviem dados durante a gravação.',
    'write.prepare':
        'Estacione o veículo. Não toque no acelerador. A gravação corta a tração imediatamente. Deixe o veículo e o adaptador ligados até terminar, no máximo um minuto.',
    'write.missingOne': '1 caixa não está marcada.',
    'write.missingMany': '{count} caixas não estão marcadas.',
    'write.missingMany#count.one': '{count} caixa não está marcada.',
    'write.showMissing': 'Ir para a primeira',
    'write.check.canSetting':
        'Esta é provavelmente a configuração do barramento CAN. Ela muda de {from} para {to}. Depois disso, um adaptador CAN pode não conseguir acessar o controlador.',
    'write.check.fault':
        'O controlador informa: {faults}. Ele pode armazenar as configurações de forma errada ou nem armazená-las, ou o motor pode girar inesperadamente. ("Gravando na memória" é normal após uma gravação. Reinicie primeiro.) Quero gravar mesmo assim.',
    'write.check.backup':
        'Não há um novo backup. O que o controlador tem agora pode ser perdido para sempre.',
    'write.check.canId':
        'Uma porta seleciona outro ID CAN. Depois disso, outros programas e o display podem não conseguir acessar o controlador.',
    'write.check.learning':
        'O autoaprendizado está ativado, então o motor pode girar sozinho na próxima partida. O motor está montado com firmeza e pode girar livremente.',
    'write.check.sameInFile':
        '{values} O arquivo tem o mesmo que o controlador. Quero manter isso.',
    'write.check.oldFunction': '{ports} Quero as novas funções.',
    'write.check.otherModel':
        'Número do modelo: {now} no controlador, {other} nestas configurações. Alguns softwares alteram números desconhecidos. Tenho certeza de que as configurações são para este controlador.',
    'write.check.otherModelStays':
        'Número do modelo: {now} no controlador, {other} nestas configurações. Ele não é gravado. Tenho certeza de que as configurações são para este controlador.',
    'write.oldFunction':
        '{port}: antes do autoaprendizado era "{old}" e passa a ser "{new}".',
    'write.check.otherVersion':
        'As configurações são de outra versão de hardware ou software e podem significar outra coisa aqui. Verifiquei cada uma delas.',
    'write.check.otherVersionStays':
        'As configurações são de outra versão de hardware ou software ({other}) e podem significar outra coisa aqui ({now}). Verifiquei cada uma delas. Os números de versão não são gravados.',
    'write.check.sameController':
        'Estas configurações são exatamente deste controlador, não apenas de um do mesmo tipo. A calibração também é substituída. Uma errada faz o controlador medir a tensão e a corrente de forma errada.',
    'write.check.unknown':
        'O Revvia não consegue mostrar o que muda, porque não sabe o que o controlador tem. Verifiquei todas as configurações acima. Dados sem significado conhecido também são enviados e não estão na lista.',
    'write.check.unknownBackup':
        'O Revvia não consegue mostrar o que muda, porque não sabe o que o controlador tem. Quero todas estas configurações, com as alterações acima. Dados sem significado conhecido também são enviados.',
    'write.check.unknownModel':
        'Não é possível ler o modelo e as versões pelo barramento CAN. Por isso, o Revvia não consegue verificar se este arquivo é para este controlador. Tenho certeza de que é.',
    'write.check.unknownData':
        'Dados sem significado conhecido também são diferentes. Este controlador os tinha assim antes, e quero isso de volta.',
    'write.saveNow': 'Salvar configurações atuais',
    'write.start': 'Gravar no controlador',
    'write.blind': 'Gravar sem ler antes',
    'write.blindTitle': 'Gravar sem ler antes',
    'write.showForm': 'Mostrar outras alterações para gravar',
    'write.blindHelp':
        'Apenas para um controlador que nunca responde. Todas as configurações são enviadas, não apenas as alterações, e não há backup. Se ele acabar respondendo, nada é gravado.',
    'write.blindOpen':
        'Abra um arquivo de configurações ou um backup do final desta página.',
    'write.blindList':
        'Se você não abrir nada, as configurações abaixo são enviadas.',
    'write.notBlind': 'Não fazer isso',
    'write.silentTitle': 'O controlador não responde',
    'write.silent':
        'Se "Tentar de novo" não ajudar, você pode gravar sem ler antes.',
    'write.silentRestart':
        'Normal enquanto o veículo está desligado. Ligue-o novamente, e o Revvia continua sozinho. Se não continuar, pressione "Tentar de novo". Só se isso também não ajudar, grave sem ler antes.',
    'write.unreadable.title': 'Algo armazenado aqui não pode ser lido',
    'write.unreadable.some':
        'Alguns dados armazenados sobre uma gravação ou um backup não podem ser lidos. Eles podem estar danificados e podem ser sobre um problema não resolvido. Eles ficam como estão.',
    'write.unreadable.all':
        'Os dados armazenados sobre gravações e backups não podem ser lidos, por isso nada pode ser gravado agora. Eles podem estar danificados ou ser de uma versão mais nova, e podem ser sobre um problema não resolvido. Eles ficam como estão. Recarregue esta página para procurar uma versão mais nova.',
    'write.unreadable.action': 'Deixar de lado',
    'write.unreadable.question':
        'O Revvia começa sem isso e não avisa sobre o que há ali. Nada é excluído, apenas armazenado com outro nome.',
    'write.everything': 'Todas as configurações são substituídas',
    'write.factory.title': 'Gravar, embora talvez não seja armazenado?',
    'write.factory.question':
        'O número 15 como marca é um modo de fábrica. No firmware 94 e em alguns outros, uma subtensão de exatamente 2,1 V também. Na maioria das versões, esse é o limite real, que quase não protege a bateria.\n\nNo modo de fábrica, uma gravação não armazena nenhuma das configurações, só o modelo e limites superiores ocultos que ninguém consegue ler. Após um reinício, as configurações antigas estão de volta. Se o controlador mantiver o 15, ele parece ser somente leitura.\n\nPara evitar isso, cancele e altere esse valor.',
    'write.factory.action': 'Gravar mesmo assim',
    'write.factory.sent':
        'O número 15 como marca é um modo de fábrica que não armazena nenhuma das configurações. Em algumas versões, uma subtensão de exatamente 2,1 V tem o mesmo efeito. Em outras, é o limite real, que quase não protege a bateria. Só um reinício mostra qual é o caso.',
    'write.learningNote':
        '⚠ O autoaprendizado está ativado. O motor pode girar sozinho na próxima partida.',
    'write.phase.reading': 'Lendo e verificando o controlador',
    'write.phase.comparing': 'Lendo e comparando',
    'write.phase.restarting': 'Reiniciando o controlador',
    'write.phase.sending': 'Gravando',
    'write.phase.verifying': 'Relendo e comparando',
    'write.attempt':
        'Tentativa {count} de {total}. Isto pode levar até meio minuto.',
    'write.keepOpen':
        'Não desligue o veículo, não desconecte nada e não feche esta página.',
    'write.phaseCompare': 'Nada é alterado no controlador.',
    'write.pages': 'Partes enviadas: {count} de {total}.',
    'write.interrupted':
        'Interrompida após {count} de {total} partes. As alterações estão lá, mas só um reinício mostra se permanecem.',
    'write.interrupted#total.one':
        'Interrompida após {count} de {total} parte. As alterações estão lá, mas só um reinício mostra se permanecem.',
    'write.failed.interrupted': 'A gravação foi interrompida',
    'write.failed.refused': 'Nada foi enviado desta vez',
    'write.failed.compare': 'A comparação não funcionou',
    'write.failed.restart': 'O reinício não foi confirmado',
    'write.failed.notRestarted': 'O controlador não foi reiniciado',
    'write.after.title': 'As configurações foram enviadas. E agora?',
    'write.after.note':
        '"Reiniciar" corta a tração e depois compara. Só isso mostra se as configurações permanecem. "Verificar" compara sem um reinício.',
    'write.restart.title': 'Reiniciar o controlador?',
    'write.restart.note':
        'Isso corta a tração por alguns segundos e depois compara as configurações. Não toque no acelerador.',
    'write.after.restart': 'Reiniciar',
    'write.after.check': 'Verificar',
    'write.after.done': 'Concluir',
    'write.notCompared':
        'Ainda não se sabe melhor do que antes o que o controlador tem. Verifique a conexão e compare novamente.',
    'write.earlier': 'Última comparação: {time}',
    'write.earlier.details':
        'Esta comparação não diz o que o controlador tem agora.',
    'write.earlier.different':
        'Desde esta comparação, o Revvia leu outras configurações de um controlador, então ela pode não ser mais verdadeira.',
    'write.otherOpenTitle': 'Outro problema não está resolvido',
    'write.otherOpen':
        'Um controlador ainda tem um problema de outra gravação.',
    'write.showOther': 'Mostrar esse',
    'write.which':
        'O Revvia gravou em um controlador ({time}): {what}. Este é o mesmo? E ele foi desligado e ligado desde {since}?',
    'write.whichSilent':
        'O Revvia gravou em um controlador ({time}): {what}. Este é o mesmo?',
    'write.whichDifferent':
        'As configurações não são as que o Revvia conhecia naquele momento ({since}).',
    'write.whichTitle': 'Qual é este controlador?',
    'write.whichHelp':
        'O Revvia não consegue distinguir dois do mesmo tipo. Se você escolher "É o mesmo" por engano, ele oferece configurações do outro. Se você não tiver certeza, descubra primeiro.',
    'write.whichOff':
        'Não tem certeza se ele foi desligado? Diga que não foi. Você pode desligá-lo e ligá-lo depois.',
    'write.isSame': 'É o mesmo',
    'write.isSameOff': 'É o mesmo, foi desligado',
    'write.isSameOn': 'É o mesmo, não foi desligado',
    'write.isAnother': 'É outro',
    'write.notConnected':
        'Isto não é sobre o controlador que está conectado agora.',
    'write.notStored':
        'Isto não pôde ser armazenado neste dispositivo e será perdido quando esta página for fechada ou carregada novamente. Libere espaço ou saia da janela privada.',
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
    'write.verdict.mixed':
        'Reinicie o controlador antes de qualquer outra coisa',
    'write.verdict.failed':
        'O controlador pode não ter armazenado as configurações',
    'write.verdict.old': 'O controlador ainda tem as configurações antigas',
    'write.verdict.lost':
        'O controlador tem as configurações antigas novamente',
    'write.verdict.partly': 'Nem tudo está como deveria',
    'write.verdict.unchecked':
        'As configurações foram relidas, mas falta uma verificação',
    'write.verdict.unproven': 'As configurações estão no controlador',
    'write.verdict.unknown': 'Não se sabe o que o controlador tem agora',
    'write.stored.details': 'Relidas duas vezes. Tudo está como deveria.',
    'write.stored.unproven':
        'Antes de um reinício, o controlador pode mostrar o que foi enviado sem tê-lo armazenado. Só um reinício mostra se as configurações permanecem.',
    'write.stored.others':
        'Relidas duas vezes. Todo o resto está como deveria.',
    'write.otherData.details':
        'Relidas duas vezes. Todas as configurações com significado conhecido estão como deveriam, mas outra coisa está diferente:',
    'write.otherData.meaning':
        'Não se sabe o que isto faz. Outras pessoas viram isto após uma gravação que funcionou, então pode ser normal.',
    'write.accepted.details':
        'Você escolheu manter o que o controlador tem, não o que foi enviado: {fields}.',
    'write.left.details': 'Não gravado. O controlador ainda tem: {fields}.',
    'write.memory.details':
        'Relidas, e estão como deveriam. O controlador também informa a falha 9, "Gravando na memória", que pode ser normal até um reinício. Só o reinício mostra se as configurações foram armazenadas.',
    'write.mixed.details':
        'O controlador não confirmou esta gravação. Até um reinício, ele pode mostrar uma mistura de configurações antigas e novas, por isso nada pode ser gravado antes disso.',
    'write.waits':
        'Nem tudo está como foi enviado. Antes de um reinício, isso não diz nada sobre o que foi armazenado.',
    'write.fault9':
        'A falha 9, "Gravando na memória", é normal entre uma gravação e um reinício. Ela não diz nada sobre se as configurações foram armazenadas.',
    'write.failed.details':
        'A falha 9, "Gravando na memória", ainda está lá após um reinício. Isso não é esperado. Talvez haja algo errado com as configurações armazenadas.',
    'write.kept.details':
        'Comparação ({time}) após um reinício do controlador. Tudo está como deveria.',
    'write.learned.details': 'O autoaprendizado encontrou estes: {values}.',
    'write.old.details':
        'Relidas duas vezes. Estas são as últimas configurações que estavam certas, de antes desta gravação ou de uma anterior que deu errado.',
    'write.old.kept':
        'Lidas após um reinício do controlador. Estas são as últimas configurações que estavam certas.',
    'write.old.waits':
        'As alterações não estão lá. Só um reinício mostra o que foi armazenado.',
    'write.old.refused':
        'Tudo foi enviado, mas as alterações não estão lá. Alguns controladores não permitem alterações.',
    'write.old.interrupted':
        'A gravação foi interrompida, e nada dela está lá.',
    'write.old.lost':
        'As novas configurações estavam lá após a gravação, mas o controlador não as manteve.',
    'write.count': 'Como foi enviado: {count} de {total}.',
    'write.stillOld': '{field}: ainda {now}. Deveria ser {wanted}.',
    'write.isOther': '{field}: agora {now}. Deveria ser {wanted}.',
    'write.alsoOther': 'Também diferente: {fields}.',
    'write.canOther':
        'Provavelmente as configurações do barramento CAN: agora {now}. Deveria ser {wanted}.',
    'write.noMemoryState': 'O controlador não disse se tem uma falha.',
    'write.notConfirmed':
        'O controlador não confirmou que as recebeu. Isso pode ser normal para esta versão. Verifique novamente após um reinício.',
    'write.otherBytes': 'Dados sem significado conhecido mudaram, em: {bytes}.',
    'write.unknown.details':
        'As configurações foram enviadas, mas não puderam ser relidas. O controlador pode ter todas, algumas ou nenhuma delas.',
    'write.unknown.blind':
        'Tudo foi enviado, mas o controlador não respondeu. Isso é normal até um reinício.',
    'write.others': 'Se isso não funcionar ou não for o que você quer:',
    'write.step.doNotDrive': 'Não use o veículo até que isso esteja resolvido.',
    'write.step.doNotDriveThat':
        'Não use esse veículo até que isso esteja resolvido.',
    'write.step.keepOn': 'Se puder, deixe o veículo ligado por enquanto.',
    'write.step.connect': 'Verifique os conectores e conecte novamente.',
    'write.step.compare': 'Leia e compare. Isso não altera nada.',
    'write.step.compareAfter':
        'Quando o Revvia perguntar, escolha "É o mesmo, foi desligado". Se ele não perguntar, use "Foi desligado e ligado, comparar".',
    'write.step.restart':
        'Desligue o veículo, espere alguns segundos e ligue-o.',
    'write.step.anyway':
        'Ou use "Verificar mesmo assim", se a coincidência for suficiente para você.',
    'write.step.restartButton':
        'Pressione "Reiniciar o controlador". O Revvia faz o resto. Se isso não funcionar, siga estes passos:',
    'write.step.restartNow': 'Desligue e ligue o veículo novamente.',
    'write.step.restartToUse':
        'Desligue o veículo, espere alguns segundos e ligue-o. Algumas configurações talvez só sejam usadas depois disso.',
    'write.step.learning':
        '⚠ O autoaprendizado está ativado: o motor pode girar sozinho na próxima partida. Primeiro monte-o com firmeza, ou coloque o veículo em um cavalete, com as rodas motrizes fora do chão.',
    'write.step.learningRestart':
        'Desligue o veículo, espere 10 segundos e ligue-o. Deixe o motor terminar.',
    'write.step.learningPort':
        'Quando o motor terminar, coloque esta porta de volta na função antiga e grave isso: {ports}. Não grave o backup inteiro. Isso desfaria o que foi aprendido.',
    'write.step.checkAgain':
        'Quando o Revvia perguntar, escolha "É o mesmo, foi desligado". Se ele não perguntar, use "Foi desligado e ligado, comparar". Só isso mostra que as configurações foram mantidas.',
    'write.step.checkMemory':
        'Quando o Revvia perguntar, escolha "É o mesmo, foi desligado". Se ele não perguntar, use "Foi desligado e ligado, comparar".',
    'write.step.checkOld':
        'Quando o Revvia perguntar, escolha "É o mesmo, foi desligado". Se ele não perguntar, use "Foi desligado e ligado, comparar". Só isso mostra que as configurações antigas permanecem.',
    'write.step.canId':
        'Sem resposta após a partida? O ID CAN ou as configurações do barramento CAN podem estar diferentes agora. Pressione "Tentar de novo"; então o Revvia também procura outros IDs CAN. Se isso não ajudar, use o conector serial ou grave as configurações antigas sem ler antes.',
    'write.step.power':
        'Se ele não responder, desligue o veículo, espere 10 segundos, ligue-o e conecte novamente.',
    'write.step.oldAgain':
        'O controlador tem as configurações de antes, e nada do que foi enviado desde então. Você pode tentar mais uma vez.',
    'write.step.tryAgain':
        'Para tentar mais uma vez, use "Abrir o que ele deveria ter" e grave isso.',
    'write.step.memoryStays':
        'Até lá, ninguém sabe se as configurações permanecem. Se a falha ainda estiver lá após o reinício, talvez haja algo errado com as configurações armazenadas.',
    'write.step.repair':
        'O controlador pode precisar de conserto. Você pode reiniciá-lo e comparar mais uma vez.',
    'write.step.accept':
        'Se ele nunca aceitar estes valores, ou se você os alterou com outro software, você pode manter o que o controlador tem.',
    'write.step.keep':
        'O Revvia não consegue gravar o que ainda está diferente. Você pode manter o que o controlador tem.',
    'write.step.keepOther':
        'Se a diferença permanecer e tudo funcionar, use "Manter o que o controlador tem". Então o Revvia para de avisar.',
    'write.step.report': 'Salve o relatório de problema e peça ajuda com ele.',
    'write.step.wrongOne':
        'Se este for outro controlador, afinal, não grave nele. Conecte novamente e escolha "É outro".',
    'write.step.model':
        'O Revvia nunca grava o número do modelo após a leitura. O software original troca um número desconhecido por 5, e ele fica assim.',
    'write.step.maybeLearned':
        'Se o motor fez o autoaprendizado desde a gravação, use "Manter o que o controlador tem". Se não fez, o controlador não manteve o que foi enviado: use "Abrir o que ele deveria ter" e grave isso.',
    'write.step.writeAgain': 'Use "Abrir o que ele deveria ter" e grave isso.',
    'write.step.stop':
        'Não grave o mesmo novamente, porque não funcionou. Salve o relatório de problema e peça ajuda com ele.',
    'write.step.factory':
        'Não grave o mesmo novamente. Em um modo de fábrica, uma gravação não armazena nenhuma das configurações, só limites superiores ocultos. O número 15 como marca pode iniciá-lo e, em algumas versões, uma subtensão de exatamente 2,1 V. O link abaixo explica como sair disso.',
    'write.step.limited':
        'Não grave o mesmo novamente. O controlador pode ter reduzido o valor até um limite oculto, que o Revvia não consegue ler nem alterar. Salve o relatório de problema ou continue com o valor mais baixo.',
    'write.step.restore':
        'Para voltar atrás, use "Abrir as configurações de antes" e grave-as.',
    'write.step.noBackup':
        'Esta gravação não tem backup. Para voltar atrás, abra um arquivo de configurações e grave-o.',
    'write.step.connectThat':
        'Conecte o controlador no qual foi gravado e diga que é o mesmo. Então ele é comparado.',
    'write.step.blind':
        'Se o controlador nunca responder, abra configurações com os botões abaixo e grave-as sem ler antes. Isso é oferecido enquanto ele está conectado e sem responder.',
    'write.step.blindHelp':
        'Use o conector serial do controlador, ou salve o relatório de problema abaixo e peça ajuda.',
    'write.button.compare': 'Ler e comparar',
    'write.button.connect': 'Conectar',
    'write.button.isSame': 'É o mesmo, afinal',
    'write.button.report': 'Salvar relatório de problema',
    'write.button.restart': 'Reiniciar o controlador',
    'write.button.restarted': 'Foi desligado e ligado, comparar',
    'write.button.accept': 'Manter o que o controlador tem',
    'write.button.anyway': 'Verificar mesmo assim',
    'write.button.base': 'Abrir as configurações de antes',
    'write.button.wanted': 'Abrir o que ele deveria ter',
    'write.button.close': 'Fechar esta mensagem',
    'write.closeTitle': 'Fechar este aviso?',
    'write.closeQuestion':
        'Isto não está resolvido, e o Revvia não vai lembrar você de novo. Ele só pergunta qual é o controlador antes da próxima gravação.',
    'write.closeAction': 'Fechar o aviso',
    'write.acceptTitle': 'Manter o que o controlador tem?',
    'write.acceptQuestion':
        'O Revvia considera estes valores certos e para de avisar.',
    'write.backups': 'Backups neste dispositivo',
    'write.backupsHelp':
        'De antes de cada uma das últimas 20 gravações. Apagar os dados desta página os exclui.',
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
        'Corrente da bateria demais, também ao carregar na frenagem, pode queimar o controlador. A proteção da bateria também pode cortar a energia durante a condução.',
    'risk.brakeSwitch':
        'Se isto não corresponder ao interruptor do freio, o motor pode continuar puxando enquanto você freia. Em outras versões, isto é a redução de ruído do motor, e o motor pode girar rápido demais em alta velocidade.',
    'risk.calibration':
        'Com um número errado, os limites de tensão e corrente podem não proteger a bateria e o controlador. Os manuais não veem necessidade de alterar isto.',
    'risk.canId':
        'Isto provavelmente altera o ID CAN do controlador. Outros programas e o display podem não conseguir mais acessá-lo.',
    'risk.directionPort':
        'Pelo nome, isto altera o sentido de giro do motor, talvez por um ângulo. Se não corresponder, o motor pode trepidar, girar no sentido errado ou disparar (girar sem controle), talvez também durante a condução.',
    'risk.fluxWeakening':
        'Em excesso, pode enfraquecer permanentemente os ímãs do motor e queimar o controlador.',
    'risk.interlockPort':
        'Pelo nome, isto para o motor em certos momentos, como em estacionamento (P) ou com o assento vazio. Sem isto, ou com um sinal errado, o motor pode funcionar inesperadamente.',
    'risk.limpHomePort':
        'Enquanto isto está ativado, o veículo pode andar sem o acelerador, para a frente ou de ré. Normalmente é preciso haver antes uma falha do acelerador ou do freio, mas não em todas as versões. O veículo pode continuar andando depois que isto é desativado. Nesse caso, segure o freio e desligue o veículo. Só experimente o modo de emergência com as rodas motrizes fora do chão.',
    'risk.motorMatch':
        'Se isto não corresponder ao motor, ele pode trepidar, girar no sentido errado ou disparar (girar sem controle).',
    'risk.outputPort':
        'O controlador então aciona este pino em vez de lê-lo. Com um interruptor ou um sensor nele, o controlador pode ser danificado.',
    'risk.overvoltage':
        'Se for alto demais, a bateria e o controlador podem ser danificados.',
    'risk.phaseCurrent':
        'Os manuais dizem para apenas reduzir a corrente de fase. Corrente demais, ou por tempo demais, superaquece e queima o controlador.',
    'risk.powerPort':
        'Para o relé principal ou a sua pré-carga. Se estiver errado, o veículo pode não ligar, ficar sem energia durante a condução ou danificar o relé.',
    'risk.regeneration':
        'Isto carrega a bateria. Se for demais, a proteção da bateria pode desligá-la, e o controlador pode queimar.',
    'risk.reversePort':
        'O veículo pode andar de ré sozinho, sem o acelerador, enquanto isto está ativado. O freio o segura. Em algumas versões, isso pode não terminar quando isto é desativado, só quando o veículo é desligado. Só experimente com as rodas motrizes fora do chão.',
    'risk.reverseSpeed':
        'Um manual diz para não usar mais de 30 % em ré, por causa de acidentes.',
    'risk.safetyPort':
        'Para um freio, o descanso lateral ou a parada de emergência. Se estiver errado, o motor pode continuar funcionando quando precisa parar, ou o freio pode ser acionado durante a condução.',
    'risk.secureBoot':
        'O veículo pode ficar pronto para andar assim que é ligado, sem o interruptor de segurança. O motor pode girar inesperadamente.',
    'risk.selfLearning':
        'O motor pode girar sozinho na próxima partida, para aprender seu ângulo e os pares de polos. Monte-o com firmeza, ou coloque o veículo em um cavalete, com as rodas motrizes fora do chão. Depois devolva à porta a função antiga. Só algumas versões fazem isto.',
    'risk.startPhaseCurrent':
        'Um manual diz que a corrente de fase de partida não deve ser maior que o limite da corrente de fase. O controlador pode superaquecer e queimar.',
    'risk.temperature':
        'O motor ou o controlador fica mais quente antes de ser protegido e pode ser danificado.',
    'risk.temperaturePort':
        'Esta porta tem o sensor de temperatura do motor. Sem a função certa, o controlador pode não perceber um motor quente demais. Os manuais dizem para não alterá-la.',
    'risk.throttleEnd':
        'A potência total começa nesta tensão. Se ela for mais baixa, abrir um pouco o acelerador já pode dar potência total.',
    'risk.throttlePort':
        'Em algumas versões, isto recebe o sinal do acelerador pelo barramento CAN. O motor pode girar sem que o acelerador seja usado, ou não segui-lo.',
    'risk.throttleProtect':
        'O controlador pode não perceber um fio rompido do acelerador. O motor poderia funcionar sem que o acelerador seja usado.',
    'risk.throttleStart':
        'Se isto estiver abaixo da tensão do acelerador solto, o motor pode arrancar sozinho assim que o veículo é ligado.',
    'risk.undervoltage':
        'A bateria pode ser descarregada demais. Se a proteção dela a desligar sob carga, o controlador pode queimar.',
    'risk.weakFlux':
        'Com um número errado, o motor pode trepidar, perder potência ou ficar quente demais em alta velocidade. Um manual diz para não alterar isto. Use passos pequenos e olhe os valores dos eixos do motor.',
    'risk.brand':
        '15 não é uma marca. Uma gravação então não armazena nenhuma das configurações, só o modelo e limites superiores ocultos, e o controlador parece ser somente leitura.',
    'risk.currentTimeOff':
        'Em uma versão do firmware, o limite de corrente do modo sport então vale o tempo todo, em todas as marchas, em vez de cair para "Limite da corrente de recarga".',
    'risk.hillDescent':
        'Um manual diz que isto não é adequado para motores no cubo da roda, porque o eixo do motor pode se soltar.',
    'risk.hillHold':
        'Ele para de segurar quando o controlador fica quente demais, e o veículo pode sair rolando.',
    'risk.phaseTime':
        'Corrente demais por tempo demais superaquece e queima o controlador. 0 desativa esta proteção.',
    'risk.rateOfDecline':
        'O motor pode continuar puxando por mais tempo do que você espera depois que você solta o acelerador.',
    'risk.speedLimitsOff':
        'Os limites das marchas, do limitador de velocidade, da ré e do auxílio para empurrar só funcionam enquanto isto está ativado. O veículo pode andar muito mais rápido do que o esperado, também em ré.',
    'risk.startingTorque':
        'Com mais de 0, o veículo pode sair andando sozinho quando é ligado.',

    // Electrical safety. The second is next to every advice about faults
    // that is about wires, plugs or the relay. The first is above those faults.
    'safety.highVoltage':
        'Perigo, alta tensão: 48 a 96 V, mais com a bateria cheia. Um choque ou um curto-circuito pode matar, mesmo com o veículo desligado.',
    'safety.wiring': 'Alta tensão, mesmo com o veículo desligado.',
    'notice.bridge.busFailed':
        'Houve erros demais no barramento CAN, por isso o adaptador parou de enviar. Verifique os conectores e os fios, depois desconecte e conecte novamente.',
    'notice.bridge.otherAdapter':
        'Outro adaptador também fala com o controlador. Desconecte-o ou desplugue-o.',
    'notice.bridge.pair':
        'Se o seu dispositivo pedir o pareamento, aceite. Este adaptador é novo para este dispositivo, ou ele esqueceu este dispositivo? Então remova "Revvia CAN Bridge" nas configurações de Bluetooth deste dispositivo, se estiver lá. Segure o botão grande do adaptador por 3 segundos até ele piscar em ciano (azul-esverdeado), solte-o e conecte novamente em até 60 segundos.',
    'notice.bridge.vehicle':
        'O adaptador não ouve nada no barramento CAN. Ligue o veículo e verifique os conectores.',

    // Messages above the tabs
    'notice.cancelled':
        'Nenhum adaptador foi escolhido. Se ele não estava na lista, verifique o conector e a energia dele.',
    'notice.closing': 'Encerrando primeiro a última conexão.',
    'notice.connecting':
        'Conectando. Se o navegador mostrar uma lista, escolha o seu adaptador.',
    'notice.file': 'Você está vendo o arquivo {name}, não o controlador.',
    'notice.fileUnknown':
        'Você está vendo o arquivo {name}. O controlador pode ter outras configurações.',
    'notice.fileSame':
        'Você está vendo o arquivo {name}. O controlador tem as mesmas configurações.',
    'notice.last':
        'Lido antes ({time}), não ao vivo. O controlador pode estar diferente agora.',
    'notice.locked':
        'Este controlador está bloqueado. Com o número 15 como marca, ele não armazena nenhuma das configurações que você grava.',
    'notice.channel':
        'Este controlador usa o canal CAN {channel}, então outros dispositivos podem não ouvi-lo. Deixe o veículo ligado até que ele esteja de volta no canal A.',
    'notice.noAnswer':
        'Sem resposta do controlador. Ligue o veículo e verifique o adaptador.',
    'notice.noAnswerBluetooth':
        'O adaptador Bluetooth comum não tem barramento CAN. Ele só funciona no conector serial do controlador.',
    'notice.write.running':
        'Gravando configurações no controlador. Deixe o veículo ligado.',
    'notice.write.problem': 'Uma gravação não terminou bem.',
    'notice.write.compare':
        'As novas configurações ainda não foram comparadas após um reinício. Desligue e ligue o veículo, conecte e compare.',
    'notice.write.compareOld':
        'O controlador tem as configurações de antes da última gravação. Desligue e ligue o veículo, conecte e compare.',
    'notice.write.memory':
        'Só um reinício mostra o que a última gravação armazenou. Desligue e ligue o veículo, conecte e compare.',
    'notice.write.otherData':
        'Após a última gravação, alguns dados sem significado conhecido estão diferentes. Isso pode ser normal.',
    'notice.write.unreadable':
        'Alguns dados armazenados sobre uma gravação não podem ser lidos. Eles podem ser sobre um problema não resolvido.',
    'notice.silent':
        'Se o controlador nunca responder, você também pode gravar sem ler antes.',
    'notice.write.learning':
        'Uma porta ainda está configurada para autoaprendizado. O motor pode girar sozinho na próxima partida. Coloque a porta de volta na função antiga quando ele terminar.',
    'notice.reconnecting': 'A conexão caiu. Reconectando ...',

    // Tabs without settings

    // What happened to changes that were not stored in the controller
    'edits.discarded':
        'Suas alterações foram descartadas, porque o controlador tem outras configurações agora. Pode ser outro controlador. Descartado: {fields}.',
    'edits.fileDiscarded':
        'O arquivo foi fechado ou substituído. Alterações descartadas: {fields}.',
    'edits.kept':
        'Nova conexão, mesmas configurações, por isso suas alterações ainda estão aqui: {fields}. Desfaça-as se este for outro controlador.',
    'empty.noAnswer': 'Nada para mostrar até o controlador responder.',
    'empty.notConnected':
        'Conecte-se a um controlador ou abra um arquivo de configurações.',
    'empty.unsupported':
        'Este navegador não consegue se conectar a um controlador, mas você pode abrir um arquivo de configurações.',
    'empty.waiting': 'Aguardando o controlador.',

    // Times
    'time.minutes': '{count} min',
    'time.seconds': '{count} s',

    // File tab
    'file.settings': 'Configurações',
    'file.open': 'Abrir arquivo de configurações',
    'file.saveSettings': 'Salvar arquivo de configurações',
    'file.changes': 'Um arquivo salvo contém {changes}.',
    'file.read': 'Ler novamente',
    'file.showFile': 'Mostrar o arquivo aberto',
    'file.writing': 'Backups e gravação',
    'file.backups': 'Backups e gravação',
    'file.live': 'Dados ao vivo',
    'file.liveHelp':
        'Desde que o app foi aberto. É perdido quando ele é fechado.',
    'file.saveLive': 'Salvar dados ao vivo (CSV)',
    'file.clearLive': 'Limpar dados ao vivo',
    'file.clearLiveQuestion':
        'Limpar gráficos, estatísticas e falhas? Isto não pode ser desfeito.',
    'file.liveCleared': 'Dados ao vivo limpos',
    'file.report': 'Relatório de problema',
    'file.reportHelp':
        'Para o autor, quando algo não funcionar. Contém suas configurações, adaptadores, navegador e modelo do telefone, também de conexões anteriores. Todos que o recebem podem ler isso.',
    'file.saveReport': 'Salvar relatório de problema',
    'file.eraseReport': 'Apagar relatório de problema',
    'file.eraseReportQuestion':
        'Apagar o relatório de problema? Um problema pode ser difícil de repetir. Isto não pode ser desfeito.',
    'file.reportErased': 'Relatório de problema apagado',
    'file.saved': '{name} foi salvo nos seus downloads',
    'file.savedChanges':
        '{name} foi salvo, com {changes}. O controlador não foi alterado.',
    'file.without': 'Fora do arquivo, porque não pode ser usado: {fields}.',
    'file.unfinished': 'Fora do arquivo, porque não está terminado: {fields}.',
    'source.none': 'Ainda não há configurações para salvar.',
    'source.controller': 'Mostrado agora: o controlador, lido ({time}).',
    'source.expired':
        'Mostrado agora: o controlador, lido ({time}). Ele nem sempre respondeu desde então e pode estar diferente agora.',
    'source.file': 'Mostrado agora: o arquivo {name}, não o controlador.',
    'source.last':
        'Mostrado agora: o controlador, lido ({time}) antes de ser desconectado. Não é ao vivo.',

    // Saved settings and comparing
    'saved.title': 'Configurações salvas',
    'saved.link': 'Configurações salvas e comparação',
    'saved.new': 'Salvar com um nome',
    'saved.name': 'Nome',
    'saved.note': 'Nota',
    'saved.save': 'Salvar',
    'saved.done': 'Salvo: {name}',
    'saved.withChanges': 'Inclui {changes} que você fez.',
    'saved.without': 'Não incluído, porque ainda não pode ser usado: {fields}.',
    'saved.noName': 'Digite um nome.',
    'saved.nameTaken': 'Este nome já está em uso.',
    'saved.failed':
        'Isto não pôde ser armazenado. O navegador não tem espaço para isso ou não permite.',
    'saved.unreadable':
        'O que está armazenado aqui está danificado ou é de uma versão mais nova do Revvia. Não será alterado.',
    'saved.gone': 'Estas configurações foram excluídas em outra aba.',
    'saved.list': 'Salvas neste navegador',
    'saved.none': 'Ainda não há nada salvo.',
    'saved.help':
        'Apagar os dados desta página as exclui. Salve as importantes também em arquivo.',
    'saved.rename': 'Renomear',
    'saved.renameLabel': 'Renomear: {name}',
    'saved.delete': 'Excluir',
    'saved.deleteQuestion':
        'Excluir estas configurações salvas? Isto não pode ser desfeito.',
    'saved.sameAsController': 'Igual ao controlador',
    'saved.different': 'Diferenças em relação ao controlador: {count}',
    'saved.same': 'O controlador tem as mesmas configurações que: {name}.',
    'saved.differentFrom':
        'Configurações do controlador que diferem de "{name}": {count}.',
    'saved.compare': 'Comparar',
    'saved.compareLabel': 'Comparar: {name}',
    'saved.compareHelp':
        'Para isso, salve configurações, abra um arquivo ou leia o controlador.',
    'saved.controller': 'Controlador, lido: {time}',
    'saved.file': 'Arquivo: {name}',
    'saved.backup': 'Backup: {name}',
    'saved.count': 'Diferenças: {count}',
    'saved.noDifference': 'Nenhuma diferença',
    'saved.ignored':
        'Não comparados, porque o próprio controlador os altera: bytes {bytes}.',
    'saved.unknownData': 'Dados sem significado conhecido',
    'saved.byte': 'Byte {number}',

    // Problems. The code of the problem is added to these.
    'problem.unknown': 'Algo deu errado. Detalhes:',
    'problem.alreadyConnected':
        'Outra conexão ainda está aberta. Desconecte-a primeiro.',
    'problem.blocked':
        'O navegador bloqueou o adaptador. Verifique as permissões desta página e recarregue-a.',
    'problem.bluetoothUnavailable':
        'O Bluetooth não está disponível. Ative-o e permita-o para o navegador.',
    'problem.bluetoothUnreachable':
        'O adaptador não respondeu. Verifique a energia dele, chegue mais perto e desconecte-o de outros dispositivos.',
    'problem.bluetoothLost':
        'A conexão Bluetooth foi perdida. Chegue mais perto e conecte novamente.',
    'problem.notAnAdapter':
        'Esse dispositivo não é um adaptador serial. Conecte novamente e escolha outro.',
    'problem.adapterUnsupported':
        'Este adaptador Bluetooth ainda não é compatível. Salve o relatório de problema na aba Arquivo e envie-o ao autor.',
    'problem.bridgeBusFailed':
        'Houve erros demais no barramento CAN, por isso nada foi enviado. Verifique os conectores e os fios, depois desconecte e conecte novamente.',
    'problem.bridgeForSettings':
        'Este adaptador está conectado para as configurações. Primeiro desconecte-o na página "Conexão", depois inicie o registro novamente.',
    'problem.bridgeInUse':
        'Outro telefone, computador ou programa usa este adaptador, por Bluetooth ou USB. Primeiro desconecte-o lá, depois tente novamente.',
    'problem.bridgeIncomplete':
        'Nem todas as configurações chegaram ao controlador, por isso ele não armazenou nada.',
    'problem.bridgeNoUsb':
        'Sem resposta por USB. Isso precisa de um Revvia CAN Bridge com a versão 3.1 do software ou uma mais nova. Se ele tiver uma mais antiga, instale a mais nova ou conecte-o por Bluetooth.',
    'problem.bridgeNotRestarted':
        'O adaptador não reiniciou o controlador. Desligue e ligue o veículo.',
    'problem.bridgeNotSent':
        'O adaptador não gravou nada. Verifique as configurações e tente novamente.',
    'problem.bridgeReadFirst':
        'Este adaptador só grava em um controlador depois de ler as configurações dele.',
    'problem.bridgeRecords':
        'Este adaptador está registrando no momento. Primeiro pare o registro na página "Captura", depois conecte novamente.',
    'problem.bridgeRefused':
        'O controlador recusou as configurações e não armazenou nada.',
    'problem.bridgeSilent':
        'O adaptador não ouve nada no barramento CAN. Ligue o veículo, verifique os conectores e conecte novamente.',
    'problem.bridgeSmallPackets':
        'O Bluetooth só envia pacotes pequenos aqui, e as configurações precisam de pacotes maiores. Desconecte e conecte novamente. Se isso não ajudar, use outro telefone ou computador.',
    'problem.bridgeTooOld':
        'O software deste Revvia CAN Bridge é antigo demais para isso. Instale o mais novo.',
    'problem.bridgeUnreachable':
        'O adaptador não respondeu. Verifique a energia dele, chegue mais perto e desconecte-o de outros dispositivos. Ele esqueceu este dispositivo? Então remova "Revvia CAN Bridge" nas configurações de Bluetooth deste dispositivo, segure o botão grande do adaptador por 3 segundos até ele piscar em ciano e conecte novamente em até 60 segundos.',
    'problem.bridgeUnsupported': 'Este adaptador não consegue fazer isso.',
    'problem.cableLost':
        'A conexão com o adaptador foi perdida. Verifique o plugue USB e conecte novamente.',
    'problem.cableOpen':
        'O adaptador não abriu. Feche outros programas e páginas que o usam ou conecte-o novamente.',
    'problem.cableUnsupported':
        'Este dispositivo USB não funciona desta forma. Tente o outro método USB ou outro adaptador.',
    'problem.sendStuck':
        'O adaptador parou de aceitar dados. Conecte novamente.',
    'problem.sendFailed': 'O envio para o adaptador falhou. Conecte novamente.',
    'problem.notPaired':
        'O adaptador não conhece este dispositivo. Se "Revvia CAN Bridge" estiver nas configurações de Bluetooth deste dispositivo, remova-o de lá primeiro. Depois segure o botão grande do adaptador por 3 segundos até ele piscar em ciano, inicie novamente em até 60 segundos e permita o pareamento. Se a luz ficou verde fixa, mas este dispositivo não se conectou, outro dispositivo foi pareado: segure o botão por 10 segundos para esquecer todos e faça o pareamento novamente.',
    'problem.notListening':
        'No momento, o adaptador não está apenas escutando, por isso nada é registrado. Se outra aba ou outro programa o usa, primeiro desconecte-o lá, depois inicie novamente. Caso contrário, desconecte-o do veículo.',
    'problem.notRecordingAdapter':
        'Esse não é um adaptador CAN com o software Revvia CAN Bridge. Escolha outro.',
    'problem.adapterFormat':
        'O software do adaptador não combina com esta versão do Revvia. Atualize os dois.',
    'problem.adapterSettings':
        'O adaptador não aceitou as configurações. Com o veículo estacionado, desligue e ligue o adaptador e inicie novamente.',
    'problem.adapterChanged':
        'Outra página ou programa alterou as configurações do adaptador, por isso o registro terminou. Tudo até esse momento está armazenado. Feche essa página ou programa e inicie novamente.',
    'problem.adapterInUse':
        'Outra aba do Revvia usa o adaptador. Primeiro pare o registro dela.',
    'problem.usbAccess':
        'O adaptador USB não abriu. Feche outros programas e páginas que o usam ou conecte-o novamente. Para Linux, veja "Como começar?".',
    'problem.usbBusy':
        'Outro programa ou driver usa o adaptador USB, como o gs_usb no Linux. Veja "Como começar?".',
    'problem.usbUnknown':
        'Este não é um adaptador CAN com software candleLight (gs_usb). Se for uma porta serial, escolha o outro tipo de adaptador USB.',
    'problem.usbNotSilent':
        'Este adaptador USB não consegue apenas escutar, por isso não é usado. O software dele pode ser antigo demais.',
    'problem.usbBitRate':
        'Este adaptador USB não tem esta velocidade. Escolha outra.',
    'problem.serialAccess':
        'O adaptador USB não abriu. Feche outros programas e páginas que o usam ou espere um minuto depois de conectá-lo. Para Linux, veja "Como começar?".',
    'problem.serialNotSilent':
        'Não usado, porque este adaptador USB pode não apenas escutar e pode interferir no barramento CAN. Veja "Como começar?" para outro software.',
    'problem.serialUnknown':
        'Este dispositivo USB não respondeu como um adaptador CAN. Conecte-o novamente ou escolha o outro tipo.',
    'problem.usbSetup':
        'O adaptador USB não aceitou as configurações. Conecte-o novamente e tente de novo.',
    'problem.usbLost':
        'O adaptador USB foi perdido, por isso o registro terminou. Tudo até esse momento está armazenado. Desconecte o adaptador do computador, porque ele ainda pode estar ativo no barramento CAN. Depois inicie outro registro.',
    'problem.usbUnplugged':
        'O adaptador USB foi perdido antes do início do registro. Conecte-o novamente e tente de novo.',
    'problem.storageFull':
        'Este dispositivo está cheio. O que foi armazenado antes ainda está lá. Salve seus registros e trajetos em arquivos e depois exclua-os aqui.',
    'problem.storageFailed':
        'O navegador não conseguiu armazenar ou ler isto, talvez por causa de uma janela privada ou de um dispositivo cheio. O que foi armazenado antes ainda está lá.',
    'problem.recordingDeleted':
        'Isto não está mais neste dispositivo. Talvez outra aba o tenha excluído.',
    'problem.rideFile':
        'Este não é um arquivo de trajeto do Revvia, ou foi alterado ou danificado. Nada foi armazenado.',
    'problem.rideFileSize': 'Este arquivo é grande demais para um trajeto.',
    'problem.rideOpening':
        'Outra aba removeu este trajeto enquanto ele estava sendo aberto. Nada foi armazenado. Abra o arquivo novamente.',
    'problem.rideVersion':
        'Este arquivo de trajeto é de outra versão do Revvia. Atualize o app.',
    'problem.disconnected': 'A conexão com o controlador terminou.',
    'problem.writeOffline': 'Não há conexão com o controlador.',
    'problem.writeNoRead':
        'O controlador não enviou suas configurações. Verifique a conexão e tente de novo.',
    'problem.writeReadsDiffer':
        'Duas leituras das configurações não foram iguais. Verifique os conectores e tente de novo.',
    'problem.writeChanged':
        'O controlador tem configurações diferentes das que estão na tela, ou é outro controlador. Olhe a lista novamente.',
    'problem.writeNoLive':
        'O controlador não disse se o motor está parado. Tente de novo.',
    'problem.writeMixed':
        'A última gravação não foi confirmada, por isso as configurações podem ser uma mistura de antigas e novas. Nada foi enviado. Primeiro reinicie o controlador.',
    'problem.writeMotor':
        'O motor está girando. Espere até ele parar e não toque no acelerador.',
    'problem.writeFault':
        'O controlador informa uma nova falha: nele mesmo, na sua memória ou de um motor que disparou (girou sem controle). Desligue e ligue o veículo. Se a falha permanecer, esta página pergunta se você quer gravar mesmo assim.',
    'problem.writeFactory':
        'Nada foi enviado. Estas configurações podem iniciar um modo de fábrica que não armazena nenhuma delas, e você não confirmou isso para exatamente estes valores. Inicie a gravação novamente e leia o aviso.',
    'problem.writeNoBackup':
        'O backup não pôde ser armazenado, talvez por causa de uma janela privada ou de um dispositivo cheio.',
    'problem.writeSlept':
        'Este dispositivo estava em suspensão ou lento demais, por isso a operação parou. Mantenha a tela ligada.',
    'problem.writeNotRead':
        'O controlador não enviou suas configurações, ou não enviou as mesmas duas vezes.',
    'problem.writeOnlyByHand':
        'O autoaprendizado ou o modo de fábrica pode estar ativado. Por isso, o Revvia não reinicia este controlador por conta própria.',
    'problem.writeOtherTab':
        'Outra aba do Revvia está gravando. Vá para essa aba.',
    'problem.writeTabBusy':
        'Outra aba do Revvia continua usando a conexão. Feche todas as outras abas e tente de novo.',
    'problem.writeAnswers':
        'O controlador responde, afinal, por isso nada foi gravado sem um backup. Espere pelas configurações dele e grave do modo normal. Se elas nunca aparecerem, verifique os conectores.',
    'problem.writeNoise':
        'Nada foi gravado. Algo chegou, mas nenhuma resposta completa: uma conexão ruim ou um adaptador que repete o que é enviado. Verifique os conectores ou use outro adaptador.',
    'problem.writeOther':
        'Você disse que este é outro controlador. Para comparar, conecte aquele no qual foi gravado.',
    'problem.writeWhich':
        'Primeiro diga se este é o controlador no qual foi gravado antes.',
    'problem.writeCompared':
        'O controlador foi comparado primeiro e não tem o que foi gravado antes. Veja isso nesta página antes de gravar.',
    'problem.writeUnreadable':
        'Alguns dados armazenados sobre gravações não podem ser lidos, e o Revvia não os sobrescreve. Primeiro deixe-os de lado, com o botão nesta página.',
    'problem.fileSize':
        'Grande demais para um arquivo de configurações. Escolha um arquivo .ini deste software ou do original.',
    'problem.fileRead': 'O arquivo não pôde ser lido. Escolha-o novamente.',
    'problem.fileLine':
        'Este não é um arquivo de configurações. A linha {line} não é um número de -128 a 255.',
    'problem.fileCount':
        'Este arquivo de configurações não está completo. Ele tem {count} números em vez de {expected}.',
    'problem.fileCount#count.one':
        'Este arquivo de configurações não está completo. Ele tem {count} número em vez de {expected}.',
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
    'dashboard.axes': 'Mostrar valores dos eixos do motor (sem unidade)',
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
        'Linha: média de 5 segundos, com o valor mais baixo ao mais alto em volta dela. Vermelho: além de um limite das configurações, peças ou a bateria podem ser danificadas. Amarelo: perto dele, e a potência já pode estar reduzida. Sem cores, nenhum limite é conhecido ou está perto.',
    'dashboard.historyNote':
        'Mantido até o app ser fechado. Para guardar mais, registre um trajeto na página Trajeto ou salve na aba Arquivo.',
    'dashboard.batteryLevelNote':
        'O nível da bateria é enviado pela própria bateria no barramento CAN. Pode estar errado em alguns veículos.',
    'chart.danger': 'área vermelha',
    'chart.dangerReached': 'Chegou à área vermelha.',
    'chart.warning': 'área amarela',
    'chart.warningReached': 'Chegou à área amarela.',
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
        'Limpar esta lista? Falhas ativas voltam. Nada muda no controlador.',
    'metric.rpm': 'Rotação do motor',
    'metric.power': 'Potência da bateria',
    'metric.current': 'Corrente da bateria',
    'metric.voltage': 'Tensão da bateria',
    'metric.batteryLevel': 'Nível da bateria',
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
    'fault.11': 'Motor rápido demais',
    'fault.12': 'Motor quente demais',
    'fault.13': 'Sobrecorrente (software)',
    'fault.14': 'Defeito do acelerador',
    'fault.15': 'Erro do sensor de corrente 1',
    'fault.16': 'Erro do sensor de corrente 2',
    'fault.17': 'Defeito do freio',
    'fault.18': 'Relé principal fechado cedo demais ou travado',
    'fault.19': 'Defeito do driver do motor',
    'fault.20': 'Curto-circuito no MOSFET do lado alto (high side)',
    'fault.21': 'Fio de fase não conectado',
    'fault.22': 'Curto-circuito nos fios de fase',
    'fault.23': 'Defeito do chip do controlador',
    'fault.24': 'Defeito da pré-carga',
    'fault.27': 'Controlador quente demais',
    'fault.31': 'O estado de carga é 0',
    'fault.unknown': 'Falha desconhecida {bit}',

    // What to check
    'faultHelp.1':
        'A corrente foi alta demais. Pare, desligue o veículo e procure fios do motor danificados ou encostando uns nos outros.',
    'faultHelp.2':
        'Carregue a bateria. Se ela estiver cheia, desligue o veículo e olhe os conectores dela.',
    'faultHelp.3':
        'Desligue o veículo. Procure água e danos no conector e nos fios finos dos sensores Hall do motor.',
    'faultHelp.4':
        'Isto pode acontecer ao frear com a bateria cheia. Caso contrário, verifique o carregador e o limite de sobretensão.',
    'faultHelp.5':
        'Os sensores de corrente não estavam em zero na partida. Desligue e ligue o veículo. Se voltar, o controlador pode precisar de conserto.',
    'faultHelp.6':
        'Verifique se nada bloqueia o motor ou o que ele move, e se os freios não estão travados.',
    'faultHelp.7':
        'Normal após o controle remoto. Caso contrário, a tensão do acelerador está fora dos limites. Solte o acelerador e desligue e ligue o veículo. Se voltar, desligue-o e olhe o conector do acelerador.',
    'faultHelp.8':
        'O motor girou quando não deveria. Verifique o acelerador e as configurações do motor.',
    'faultHelp.9':
        'Normal após uma gravação ou o autoaprendizado, até um reinício. Se permanecer, talvez haja algo errado com as configurações armazenadas. Desligue e ligue o veículo e compare as configurações.',
    'faultHelp.11':
        'O motor girou mais rápido do que o controlador permite. Solte o acelerador, freie e deixe o veículo parar. Se a falha continuar, desligue e ligue o veículo. Se voltar, ande mais devagar. Em algumas versões, também pode significar que a corrente do motor está errada. Se a falha também aparecer em baixa velocidade, não ande com o veículo.',
    'faultHelp.12':
        'Pare e deixe o motor esfriar. No firmware 94 e 30, isto é sobre o motor. Outras versões podem se referir ao controlador, então olhe as duas temperaturas.',
    'faultHelp.13':
        'Acelere com mais suavidade. Se voltar, desligue o veículo e olhe os fios do motor.',
    'faultHelp.14':
        'Nenhum sinal bom do acelerador. Desligue o veículo e olhe o conector e os fios do acelerador.',
    'faultHelp.15':
        'O controlador não consegue medir a corrente. Desligue e ligue o veículo. Se voltar, o controlador pode precisar de conserto.',
    'faultHelp.16':
        'O controlador não consegue medir a corrente. Desligue e ligue o veículo. Se voltar, o controlador pode precisar de conserto.',
    'faultHelp.17':
        'O freio estava acionado enquanto o controlador iniciava. Solte-o, e desligue e ligue o veículo. Se voltar, verifique se os interruptores do freio funcionam e se o freio não está acionado o tempo todo.',
    'faultHelp.18':
        'Havia tensão depois do relé principal antes do momento em que ele deveria fechar. Desligue o veículo e olhe os conectores do relé. Ele pode precisar ser substituído.',
    'faultHelp.19':
        'A parte do controlador que aciona o motor falhou, ou o motor ou os fios dele. Desligue o veículo e olhe os fios grossos do motor. Se eles parecerem bons, mande verificar o motor e o controlador.',
    'faultHelp.20':
        'Um transistor de potência no controlador falhou, ou fios do motor estão se encostando. Desligue o veículo e não o mova para longe. O controlador pode precisar de conserto.',
    'faultHelp.21':
        'Um dos três fios grossos do motor não tem contato. Desligue o veículo e olhe-os.',
    'faultHelp.22':
        'Os fios grossos do motor encostam uns nos outros ou em outro metal, ou o controlador falhou. Desligue o veículo e olhe os fios.',
    'faultHelp.23':
        'Um defeito dentro do controlador. Desligue e ligue o veículo. Se voltar, o controlador precisa de conserto.',
    'faultHelp.24':
        'O controlador não conseguiu carregar seus capacitores ao ligar. Desligue o veículo e olhe os conectores da bateria e o relé principal.',
    'faultHelp.27':
        'Pare e deixe o controlador esfriar. No firmware 94 e 30, isto é sobre o controlador. Outras versões podem se referir ao motor, então olhe as duas temperaturas. Verifique se o ar consegue chegar ao controlador.',
    'faultHelp.31':
        'A bateria informa que está vazia. Carregue-a. Se ela estiver cheia, desligue o veículo e olhe os conectores dela.',
    'faultHelp.unknown':
        'O Revvia não conhece esta. Salve o relatório de problema na aba Arquivo e envie-o ao autor.',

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
    'option.voltage.5': '108 V',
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
        'A tensão nominal. Uma bateria cheia tem mais. Não passe do valor para o qual o controlador é feito. Os limites de tensão abaixo não acompanham isto.',
    'field.overvoltage': 'Limite de sobretensão',
    'fieldHelp.overvoltage':
        'Acima disto, o motor não recebe potência. Se for baixo demais, o veículo pode não andar com a bateria cheia. Ajuste para a sua bateria.',
    'field.softUndervoltage': 'Limite suave de subtensão',
    'fieldHelp.softUndervoltage':
        'Abaixo disto, a potência cai gradualmente, até nenhuma no limite de subtensão. Os manuais dizem 3 V acima desse limite.',
    'field.underVoltage': 'Limite de subtensão',
    'fieldHelp.underVoltage':
        'Abaixo disto, o motor não recebe potência. Um valor mais alto deixa mais na bateria. Ajuste para a sua bateria.',
    'field.undervoltageVariation': 'Recuperação da subtensão',
    'fieldHelp.undervoltageVariation':
        'Quanto a tensão precisa subir após uma parada por subtensão até o veículo funcionar de novo. Os manuais dizem 1 V.',
    'field.voltageCalibration': 'Calibração da tensão',
    'fieldHelp.voltageCalibration':
        'Corrige a tensão medida da bateria. Um valor errado pode causar falsas falhas de subtensão ou sobretensão. Sem unidade.',
    'field.doubleVoltageDetection': 'Detecção de tensão dupla',
    'fieldHelp.doubleVoltageDetection':
        'Também permite uma bateria de uma categoria de tensão acima ou abaixo. Um manual diz que uma porta também precisa da função para isto. No firmware 94, 30 e 260S, a outra tensão recebe então valores errados, por exemplo para a velocidade, então deixe isto desativado.',
    'field.doubleVoltageDetectHigh': 'Padrão da tensão dupla',
    'fieldHelp.doubleVoltageDetectHigh':
        'Se a tensão nominal é a mais baixa ou a mais alta das duas.',
    'field.busCurrentLimit': 'Limite da corrente de recarga',
    'fieldHelp.busCurrentLimit':
        'A corrente mais alta para carregar a bateria quando o motor freia. No máximo o que a bateria permite. Nem toda bateria pode ser carregada pela frenagem, por isso pergunte ao fabricante dela. Em uma versão do firmware, a corrente da bateria durante a condução cai para isto depois de algum tempo, se "O modo sport tem limite de tempo" estiver ativado.',
    'field.phaseCurrentMax': 'Limite da corrente de fase',
    'fieldHelp.phaseCurrentMax':
        'A corrente para o motor, que produz o torque. Um valor mais alto acelera mais e gera mais calor. O valor mais alto depende do modelo. Sem unidade.',
    'field.currentCalibration': 'Calibração da corrente',
    'fieldHelp.currentCalibration':
        'Corrige a corrente medida da bateria. Sem unidade.',
    'field.throttleLowProtect': 'Tensão de falha baixa',
    'fieldHelp.throttleLowProtect':
        'Uma tensão mais baixa é uma falha do acelerador, como um fio rompido. Precisa estar abaixo da tensão do acelerador solto.',
    'field.throttleStart': 'Tensão de início',
    'fieldHelp.throttleStart':
        'O motor começa acima disto. Precisa estar acima da tensão do acelerador solto. Se for muito mais alto, a primeira parte do acelerador não faz nada.',
    'field.throttleEnd': 'Tensão do acelerador no máximo',
    'fieldHelp.throttleEnd':
        'Potência total a partir desta tensão. Se o seu acelerador nunca chegar a ela, você nunca terá potência total.',
    'field.throttleHighProtect': 'Tensão de falha alta',
    'fieldHelp.throttleHighProtect':
        'Uma tensão mais alta é uma falha do acelerador, como um curto-circuito. Precisa estar acima da tensão do acelerador no máximo e abaixo da alimentação de 5 V dele.',
    'field.startingTorque': 'Torque de partida',
    'fieldHelp.startingTorque':
        'Só para motores com câmbio: fecha a folga entre os dentes na partida. Geralmente 0.',
    'field.torqueSmoothingFactor': 'Torque de engate',
    'fieldHelp.torqueSmoothingFactor':
        'Só para motores com câmbio: engata as engrenagens sem tranco. Um valor mais alto atrasa o torque total. 0 é desativado.',
    'field.rateOfRise': 'Taxa de aceleração',
    'fieldHelp.rateOfRise':
        'A rapidez com que a potência acompanha quando você acelera. Mais alto é mais rápido.',
    'field.rateOfDecline': 'Taxa de desaceleração',
    'fieldHelp.rateOfDecline':
        'A rapidez com que a potência cai quando você solta o acelerador. Mais alto é mais rápido.',
    'field.softStart': 'Partida suave',
    'fieldHelp.softStart': 'Acelera suavemente a partir da parada.',
    'field.softStartGrade': 'Nível da partida suave',
    'fieldHelp.softStartGrade':
        'O manual diz que um valor mais alto dá mais potência na partida.',
    'field.secureBoot': 'Partida segura',
    'fieldHelp.secureBoot':
        'O interruptor de segurança precisa ser usado antes de o veículo funcionar. Sem esse interruptor, ele pode nem funcionar. O original chama isto de "Secure boot".',
    'field.model': 'Modelo',
    'fieldHelp.model':
        'Como informado pelo controlador. Pode não coincidir com a etiqueta. O adaptador azul de USB para CAN mostra EM-100S (20) para qualquer controlador.',
    'field.brand': 'Marca',
    'fieldHelp.brand':
        'O fabricante do veículo. O efeito da maioria dos números é desconhecido.',
    'field.softwareVersion': 'Versão do firmware',
    'fieldHelp.softwareVersion':
        'Versões diferentes podem informar o mesmo número. O adaptador azul de USB para CAN mostra 2.32 para qualquer controlador.',
    'field.hardwareVersion': 'Versão do hardware',

    'fieldHelp.hardwareVersion':
        'Pode não ser exata. O adaptador azul de USB para CAN mostra 1.13 para qualquer controlador.',
    'field.maxRpmGear1': 'Velocidade da marcha baixa',
    'fieldHelp.maxRpmGear1':
        'A rotação mais alta do motor na marcha baixa, em porcentagem de "Velocidade do controle de descida". Só funciona enquanto o controle de descida está ativado.',
    'field.maxRpmGear2': 'Velocidade da marcha média',
    'fieldHelp.maxRpmGear2':
        'A rotação mais alta do motor na marcha média, em porcentagem de "Velocidade do controle de descida". Só funciona enquanto o controle de descida está ativado.',
    'field.maxRpmGear3': 'Velocidade da marcha alta',
    'fieldHelp.maxRpmGear3':
        'A rotação mais alta do motor na marcha alta, em porcentagem de "Velocidade do controle de descida". Só funciona enquanto o controle de descida está ativado.',
    'field.gear1AmpMax': 'Corrente da marcha baixa',
    'fieldHelp.gear1AmpMax':
        'Em porcentagem da corrente mais alta da bateria. Mais baixo é menos potência.',
    'field.gear2AmpMax': 'Corrente da marcha média',
    'fieldHelp.gear2AmpMax':
        'Em porcentagem da corrente mais alta da bateria. Mais baixo é menos potência.',
    'field.gearChangingSwitch': 'Controle das marchas',
    'fieldHelp.gearChangingSwitch':
        'Um botão para a próxima marcha, ou uma chave com uma posição para cada uma. A função de uma porta precisa corresponder.',
    'field.defaultGear': 'Marcha ao ligar',
    'fieldHelp.defaultGear':
        'Só é usada quando as marchas mudam com um botão de pressão.',
    'field.sportCurrentLimit': 'Limite de corrente do modo sport',
    'fieldHelp.sportCurrentLimit':
        'A corrente mais alta da bateria em todas as marchas. As marchas baixa e média recebem uma porcentagem dela. Um valor mais alto dá mais potência e calor.',
    'field.fluxWeakening': 'Enfraquecimento de campo do modo sport',
    'fieldHelp.fluxWeakening':
        'Faz o motor girar mais rápido, com menos torque. Versões mais antigas só usam isto no modo sport, as mais novas em todas as marchas. Os manuais citam 3000, 4000 e 5000 como valor mais alto. O que é seguro depende do motor.',
    'field.sportModeTimeLimit': 'O modo sport tem limite de tempo',
    'fieldHelp.sportModeTimeLimit':
        'Permite a corrente alta do modo sport só durante o tempo abaixo, contra superaquecimento. O original chama isto de "Automatic logout".',
    'field.sportModeDuration': 'Duração do modo sport',
    'fieldHelp.sportModeDuration':
        'O tempo mais longo no modo sport. Em uma versão do firmware, com corrente alta em qualquer marcha.',
    'field.sportModeRecoveryTime': 'Tempo de recuperação do modo sport',
    'fieldHelp.sportModeRecoveryTime':
        'A espera depois disso até o modo sport funcionar de novo. Em uma versão do firmware, a corrente alta em qualquer marcha.',
    'field.speedLimiter': 'Limitador de velocidade',
    'fieldHelp.speedLimiter':
        'Limita a velocidade à porcentagem abaixo. Também pode ser uma função de uma porta. A Votol diz que não é possível trocar de marcha enquanto ele está ativado.',
    'field.speedLimit': 'Velocidade limitada',
    'fieldHelp.speedLimit': 'Em porcentagem da velocidade mais alta.',
    'field.reverseSpeedMax': 'Velocidade em ré',
    'fieldHelp.reverseSpeedMax': 'Em porcentagem da velocidade mais alta.',
    'field.cruiseControl': 'Piloto automático',
    'fieldHelp.cruiseControl':
        'Mantém a velocidade sem o acelerador. Frear ou qualquer outra ação sua o encerra. Precisa de uma porta com uma função de piloto automático.',
    'field.hillDescentControlHDC': 'Controle de descida (HDC)',
    'fieldHelp.hillDescentControlHDC':
        'Limita o motor à velocidade abaixo e freia acima dela. Os outros limites de velocidade só funcionam enquanto isto está ativado. Programas mais novos da Votol chamam isto de "Constant speed".',
    'field.hillDescentControlSpeed': 'Velocidade do controle de descida',
    'fieldHelp.hillDescentControlSpeed':
        'A rotação mais alta do motor. O controle de descida freia acima dela. Os limites das marchas, do limitador de velocidade, da ré e do auxílio para empurrar são porcentagens dela.',
    'field.hillHoldControlHHC': 'Assistente de partida em rampa (HHC)',
    'fieldHelp.hillHoldControlHHC':
        'Impede o veículo de rolar para trás ao arrancar em uma ladeira, por um tempo. Aquece o controlador. Um manual diz que é para triciclos.',
    'field.movingVehicleBooster': 'Auxílio para empurrar',
    'fieldHelp.movingVehicleBooster':
        'O motor ajuda quando você empurra o veículo. O original chama isto de "Moving vehicle booster".',
    'field.movingVehicleBoosterSpeed': 'Velocidade do auxílio para empurrar',
    'fieldHelp.movingVehicleBoosterSpeed':
        'Em porcentagem da rotação mais alta do motor. Os manuais dizem velocidade de caminhada, no máximo 3 km/h.',
    'field.movingVehicleBoosterTorque': 'Torque do auxílio para empurrar',

    'fieldHelp.movingVehicleBoosterTorque':
        'A força com que o motor ajuda. Sem unidade.',
    'field.motorVType': 'Tipo do motor',
    'fieldHelp.motorVType':
        'Onde ficam os ímãs no rotor: na superfície (comum em motores no cubo da roda) ou dentro, em V (comum em motores centrais).',
    'field.polePairs': 'Pares de polos',
    'fieldHelp.polePairs':
        'Pares de polos magnéticos no motor. Pergunte ao fabricante dele. Um número errado dá uma velocidade errada.',
    'field.hallShiftAngle': 'Ângulo do sensor Hall',
    'fieldHelp.hallShiftAngle':
        'Como os sensores de posição (sensores Hall) estão colocados no motor. Os manuais dizem que geralmente é -60 para motores no cubo da roda.',
    'field.exchangeHallYellowBlue': 'Trocar os fios Hall amarelo e azul',
    'fieldHelp.exchangeHallYellowBlue':
        'Equivale a trocar entre si estes dois fios finos do sensor, para corresponder ao motor.',
    'field.exchangePhaseBlueGreen': 'Trocar os fios de fase azul e verde',
    'fieldHelp.exchangePhaseBlueGreen':
        'Equivale a trocar entre si estes dois fios grossos do motor, para corresponder ao motor.',
    'field.motorRotationReversed': 'Sentido do motor',
    'fieldHelp.motorRotationReversed':
        'Para que lado o motor gira ao andar para a frente. Depende de como ele está montado.',
    'field.motorKP': 'Controle de corrente KP',
    'fieldHelp.motorKP':
        'A força com que o controlador corrige a corrente do motor. Reduza para um motor barulhento. Um manual diz para não alterar isto. Em versões mais antigas, este é o enfraquecimento de campo na marcha alta.',
    'field.fluxWeakeningKI': 'Controle de corrente KI',
    'fieldHelp.fluxWeakeningKI':
        'Corrige erros da corrente do motor que permanecem. Se o motor trepidar em alta velocidade, altere só 50 por vez: dois manuais aumentam, um reduz. O original chama isto de "Flux-Weakening Value".',
    'field.weakFluxCalibration': 'Coeficiente do enfraquecimento de campo',
    'fieldHelp.weakFluxCalibration':
        'Faz o ajuste fino dos eixos do motor quando o enfraquecimento de campo torna o motor mais rápido. O manual faz isso olhando os valores dos eixos do motor e não vê necessidade de alterar isto.',
    'field.fluxCompensation': 'Compensação do enfraquecimento de campo',
    'fieldHelp.fluxCompensation':
        'Divide a corrente do motor para o maior torque (MTPA). Para motores no cubo da roda, os manuais dizem 15, ou 10 a 20. Motores centrais precisam de mais.',
    'field.overModulation': 'Sobremodulação (KD)',
    'fieldHelp.overModulation':
        'Um pouco mais de velocidade com a mesma tensão. Um manual diz 0 a 14 para motores no cubo da roda e 10 a 20 para motores centrais; outro diz para não alterar isto.',
    'field.damping': 'Amortecimento',
    'fieldHelp.damping':
        'Impede o motor de girar sozinho. Se for alto demais, ele para rápido demais e faz barulho quando parado. O manual diz 10 a 30. Outras versões usam isto para o controle de tração, com números muito mais altos.',
    'field.startPhaseCurrent': 'Corrente de fase de partida',
    'fieldHelp.startPhaseCurrent':
        'O limite da corrente de fase no início da aceleração. Um valor mais alto arranca com mais força. Em versões mais antigas, este é o enfraquecimento de campo na marcha média.',
    'field.phaseLimitCurrent': 'Corrente de fase reduzida',
    'fieldHelp.phaseLimitCurrent':
        'A corrente de fase que é permitida o tempo todo. Mais só é permitido durante o tempo de proteção abaixo.',
    'field.phaseLimitTime': 'Tempo de proteção',
    'fieldHelp.phaseLimitTime':
        'Por quanto tempo é permitido mais do que a corrente de fase reduzida, para proteger os capacitores. Sem unidade.',
    'field.motorHighTemp': 'Motor: começar a reduzir a potência',
    'fieldHelp.motorHighTemp':
        'A potência cai a partir desta temperatura. Precisa de uma porta com o sensor certo de temperatura do motor.',
    'field.motorOverTemp': 'Motor: parar',
    'fieldHelp.motorOverTemp':
        'O motor não recebe potência a partir desta temperatura. Coloque-a entre as outras duas. Precisa de uma porta com o sensor certo de temperatura do motor.',
    'field.motorMaxTemp': 'Motor: fim da redução da potência',
    'fieldHelp.motorMaxTemp':
        'Onde a potência chegaria a zero, mas o motor já para na temperatura acima. Um valor mais baixo faz a potência cair mais rápido. A Votol diz 10 °C (18 °F) a mais do que a de cima. Precisa de uma porta com o sensor certo de temperatura do motor.',
    'field.controllerTempLimit': 'Controlador: começar a reduzir a potência',
    'fieldHelp.controllerTempLimit':
        'A potência cai a partir desta temperatura e para com cerca de 20 °C (36 °F) a mais. Uma versão do firmware usa 120 °C em vez de valores abaixo de 51 °C ou acima de 199 °C. Algumas versões não usam isto, ou usam para outra coisa.',
    'field.regenerativeBrakingEBS': 'Frenagem regenerativa (EBS)',
    'fieldHelp.regenerativeBrakingEBS':
        'Com que força o motor freia e carrega a bateria. Um valor alto demais pode fazer as rodas derraparem em uma pista molhada. Os manuais dizem 8 a 20 % para duas rodas e 20 a 30 % para três ou quatro. 0 é desativado, para baterias que não podem ser carregadas desta forma.',
    'field.lowBrake': 'Freio em nível baixo',
    'fieldHelp.lowBrake':
        'Um interruptor do freio que conecta ao terra. Outras versões chamam isto de "Motor noise reduction" e dizem para aumentar "Coeficiente do enfraquecimento de campo" em 25 com isto, senão o motor gira rápido demais em alta velocidade.',
    'field.speedometerOutputOneLin': 'Sinal do velocímetro',
    'fieldHelp.speedometerOutputOneLin':
        'O que o display precisa. A função de uma porta precisa corresponder.',
    'field.speedometerAdjustment': 'Correção do velocímetro',
    'fieldHelp.speedometerAdjustment':
        'Corrige o display, não a velocidade do veículo. Em uma versão do firmware, 9428 significa sem correção. Caso contrário: velocidade real dividida pela velocidade mostrada, vezes 64, arredondado, vezes 256. Algumas versões não usam isto, ou usam para outra coisa. Nesse caso, deixe como está.',

    // Ports
    'portPart.Fud': 'Variante',
    'portPartHelp.Fud':
        'O software original as chama apenas de F, U e D. Com a saída Hall para velocímetro, F é para um número e U para a velocidade.',
    'portPart.Io': 'Direção',
    'portPartHelp.Io':
        'Se o controlador lê este pino (um interruptor) ou o aciona (uma luz). Precisa corresponder à função.',
    'portPart.La': 'Outro nível ativo',
    'portPartHelp.La':
        'Inverte qual tensão ativa a função. LA no software original.',
    'portPart.Program': 'Função',
    'portPartHelp.Program':
        'Precisa corresponder ao que está conectado e a outras configurações da função. Um ID CAN aqui pode tornar o controlador inacessível para programas.',
    'portPart.Sw': 'Pulsante',
    'portPartHelp.Sw':
        'Para um botão que volta sozinho, não uma chave. SW no software original.',
    'portPartOriginal.Fud': 'Page 5, F/U/D',
    'portPartOriginal.Io': 'Page 5, IO',
    'portPartOriginal.La': 'Page 5, LA',
    'portPartOriginal.Program': 'Page 5, {number}: {name}',
    'portPartOriginal.Sw': 'Page 5, SW',
    'ports.activeLevel': 'outro nível ativo (LA)',
    'ports.input': 'Entrada',
    'ports.momentary': 'pulsante (SW)',
    'ports.nothing.94': 'Não faz nada no firmware 94.',
    'ports.nothing.30': 'Não faz nada no firmware 30.',
    'ports.nothing.both': 'Não faz nada no firmware 94 e 30.',
    'ports.output': 'Saída (IO)',
    'ports.unknown': 'Função desconhecida',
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
    // Their names say little. These are what firmware 94 does.
    'portFunction.18': 'Opções de frenagem e acelerador',
    'portFunction.43': 'Chave de velocidade baixa, junto com a de alta',
    'portFunction.62': 'Freio magnético (luz ou acelerador em algumas versões)',
    'portFunction.70': 'Ré com toque longo',
    'portFunction.118': 'Deslizamento limitado para dois controladores',
    'portFunction.119': 'Acelerador suave',
    // The CAN ID of the controller
    'portFunction.120': 'ID CAN H',
    'portFunction.121': 'ID CAN G',
    'portFunction.122': 'ID CAN F',
    'portFunction.123': 'ID CAN E',
    'portFunction.124': 'ID CAN D',
    'portFunction.125': 'ID CAN C',
    'portFunction.126': 'ID CAN B',
    'portFunction.127': 'ID CAN A',
    'portFunctionHelp.6':
        'No firmware 94, 260S, EM100GT e FD, manter este botão pressionado com o veículo quase parado também ativa a ré, se outra porta tiver uma função que permite a ré, como "Ré". Este botão pode não a encerrar. Desligar o veículo a encerra.',
    'portFunctionHelp.18':
        'No firmware 94 e 30, as opções desta porta mudam como o veículo anda, e o pino dela não é usado. "Pulsante": o motor freia quando o acelerador é solto, com a força que "Frenagem regenerativa (EBS)" indica. "Outro nível ativo": com o acelerador parcialmente aberto, a potência diminui conforme o motor gira mais rápido. Com as duas, o motor também pode frear enquanto o acelerador está aberto. Se várias portas tiverem esta função ou um ID CAN, só uma delas vale.',
    'portFunctionHelp.30':
        'No firmware 30 e em muitas outras versões, o veículo anda de ré sozinho, sem o acelerador, enquanto isto está ativado. No firmware 94, 260S e algumas outras versões, o acelerador não tem efeito enquanto isto está ativado, e talvez também depois, até o veículo ser desligado. Ali, o veículo também pode andar sozinho.',
    'portFunctionHelp.43':
        'No firmware 94 e 30: velocidade baixa quando só isto está ativado, modo sport quando só "Chave de velocidade alta" em outra porta está ativado, e velocidade média nos outros casos.',
    'portFunctionHelp.52':
        'No firmware 94 e 30, o controlador não mede a temperatura do motor com isto. Ele sempre mostra 25 °C, e não protege o motor do calor. Outras versões podem usar esta função.',
    'portFunctionHelp.62':
        'No firmware 94, este freio segura enquanto o veículo está parado e o acelerador está solto. Ele sempre usa o mesmo pino do controlador, não esta porta. Depois de qualquer falha, o freio é acionado até durante a condução, e continua acionado até o veículo ser desligado.',
    'portFunctionHelp.70':
        'No firmware 94 e 260S, manter o botão pressionado com o veículo quase parado ativa a ré, e um toque curto a encerra. Outra porta precisa de uma função que permita a ré, como "Piloto automático e modo de emergência (limp home)".',
    'portFunctionHelp.118':
        'No firmware 94, isto é para dois controladores conectados entre si via CAN. Com apenas um, pode manter o motor muito lento.',
    'portFunctionHelp.119':
        'No firmware 94, movimentos pequenos do acelerador agem com mais suavidade, exceto no modo sport.',

    // Dangerous
    'dangerous.intro':
        'Estes itens podem fazer um veículo se mover ou fazer um controlador parar de funcionar.',
    'dangerous.canId': 'ID CAN',
    'dangerous.canIdHelp':
        'Selecionado pela porta PD15 na aba Portas, com "ID CAN A" a "ID CAN H". A maioria dos programas só consegue acessar um controlador em A. O Revvia encontra os outros com "Tentar de novo".',
    'dangerous.canIdNone':
        'Nenhuma porta seleciona um, então o padrão (A) é provável.',
    'dangerous.canIdPort': 'selecionado pela porta {name}',
    'dangerous.restart': 'Reinício',
    'dangerous.restartHelp':
        'Isso corta a tração por alguns segundos. Também apaga as falhas que já passaram.',
    'dangerous.restartLearning':
        '⚠ O autoaprendizado pode estar ativado. Nesse caso, o motor pode girar sozinho na próxima partida.',
    'dangerous.restartSilent':
        'O controlador não responde, então o Revvia não consegue ver se o motor está girando. Um reinício corta a tração.',
    'dangerous.remote': 'Controle remoto',
    'dangerous.firmware': 'Carregamento de firmware',

    // Firmware
    'firmware.title': 'Carregamento de firmware',
    'firmware.open': 'Abrir o firmware',
    'firmware.dangerTitle': 'Isto pode deixar o veículo sem funcionar',
    'firmware.dangerFile':
        'Use somente um arquivo para exatamente este controlador. Um arquivo errado pode torná-lo inutilizável.',
    'firmware.dangerFail':
        'Se o carregamento do firmware falhar, o veículo não funciona até que outro dê certo.',
    'firmware.dangerReady':
        'Carregue a bateria, desconecte o carregador e estacione o veículo.',
    'firmware.needAdapter':
        'Conecte-se primeiro com o Revvia CAN Bridge, um adaptador USB CAN ou o adaptador USB azul.',
    'firmware.silent':
        'O controlador não responde. Continue somente se um carregamento de firmware falhou antes.',
    'firmware.waiting': 'Aguardando uma resposta do controlador.',
    'firmware.choose': 'Escolher arquivo',
    'firmware.known': 'Versão {version} para "{controller}"',
    'firmware.unknown': 'Firmware desconhecido. O arquivo não está danificado.',
    'firmware.unknownQuestion':
        'O Revvia não conhece este arquivo. Tem certeza de que ele é para este controlador?',
    'firmware.silentQuestion':
        'O Revvia não consegue verificar o que está conectado. É o adaptador azul com fita preta, e o arquivo é para este controlador?',
    'firmware.silentQuestionDirect':
        'O Revvia não consegue verificar o que está conectado. O arquivo é para este controlador?',
    'firmware.start': 'Carregar',
    'firmware.phase.reading': 'Lendo as configurações',
    'firmware.phase.storing': 'Enviando o arquivo ao adaptador',
    'firmware.phase.installing':
        'O adaptador atualiza o controlador. Isto leva cerca de 15 segundos. Não desconecte nem desligue nada.',
    'firmware.phase.sending':
        'Enviando o arquivo ao controlador. Não desconecte nem desligue nada.',
    'firmware.phase.checking':
        'Aguardando o controlador, por até um minuto. Não desconecte nem desligue nada.',
    'firmware.result.cancelled': 'Cancelado. O controlador não foi alterado.',
    'firmware.result.notStarted': 'Nada foi carregado no controlador.',
    'firmware.result.same':
        'O controlador responde, e as configurações dele são as mesmas.',
    'firmware.result.different':
        'O controlador responde, mas algumas configurações estão diferentes. As de antes estão no arquivo que acabou de ser salvo.',
    'firmware.result.answers': 'O controlador voltou a responder.',
    'firmware.result.silent': 'O controlador não responde.',
    'firmware.result.interrupted':
        'O carregamento do firmware não foi concluído. O controlador pode estar agora sem um firmware que funcione.',
    'firmware.confirmed': 'O controlador confirmou o novo firmware.',
    'firmware.signals':
        'Só o adaptador sabe como a atualização terminou. Dois bipes rápidos e uma luz verde: deu certo. Três bipes e uma luz vermelha piscando: falhou, então carregue o arquivo novamente.',
    'firmware.retry':
        'Primeiro, deixe tudo como está até o adaptador bipar três vezes, ou por 2 minutos. Ele ainda pode estar trabalhando. Depois, desligue o veículo e ligue-o novamente após 30 segundos. Desconecte o adaptador da USB, conecte-o novamente e faça a conexão. Se o controlador não responder, carregue o mesmo arquivo novamente.',
    'firmware.retryDirect':
        'Conecte-se novamente se a conexão terminou. Depois, carregue o mesmo arquivo novamente. Se o controlador não pedir o arquivo, deixe o adaptador conectado, desligue o veículo e ligue-o novamente após 30 segundos. Depois, carregue o arquivo novamente. Se o Revvia não conseguir se conectar, desligue o veículo, inicie a conexão e ligue o veículo quando o Revvia pedir.',
    'firmware.again': 'Voltar',
    'problem.firmwareFile':
        'Isto não é um firmware para um controlador com barramento CAN, ou o arquivo está danificado.',
    'problem.firmwareChannel':
        'O controlador usa outro canal CAN. Mova-o primeiro para o canal A.',
    'problem.firmwareAdapter':
        'Este adaptador não consegue carregar firmware. Use o Revvia CAN Bridge, um adaptador USB CAN ou o adaptador USB azul.',
    'problem.firmwareRefused':
        'O adaptador não aceitou o arquivo. Conecte-o novamente à USB, faça a conexão e tente de novo.',
    'problem.firmwareBusy':
        'O adaptador não responde. Ele ainda pode estar trabalhando, então espere 2 minutos. Depois, conecte-o novamente à USB, faça a conexão e tente de novo.',
    'problem.firmwareNotSent':
        'Nada foi enviado ao controlador. Desconecte os outros adaptadores, conecte-se novamente e tente de novo.',
    'problem.firmwareNoStart': 'O controlador não pede o arquivo.',
    'problem.firmwareStopped': 'O controlador não aceitou o arquivo inteiro.',
    'problem.firmwareUnsure':
        'O adaptador não confirmou o arquivo inteiro. Carregue-o novamente, a menos que o adaptador tenha dado dois bipes rápidos.',

    // Ending the factory mode
    'unlock.title': 'Desbloquear o controlador',
    'unlock.intro':
        'Este controlador está no modo de fábrica, com o número 15 como marca. Muitos chamam isso de "busbar limit" bloqueado. Ele não armazena nenhuma das configurações que você grava, então, após um reinício, as antigas estão de volta.',
    'unlock.what':
        'O desbloqueio acaba com isso. A marca passa a ser "Comum", e as outras configurações são gravadas de volta como foram lidas. O Revvia grava algumas vezes e reinicia o controlador depois de cada uma. Isso leva cerca de um minuto.',
    'unlock.limitRisk':
        'O controlador também recebe um novo valor máximo que pode ser configurado para "Limite de corrente do modo sport" e "Limite da corrente de recarga". Corrente demais pode danificar a bateria, os fios e o controlador, ou causar um incêndio.',
    'unlock.others':
        'Para "Limite de sobretensão", "Limite da corrente de fase" e "Enfraquecimento de campo do modo sport", o valor máximo que pode ser configurado passa a ser o atual.',
    'unlock.limit': 'Nova corrente máxima (A)',
    'unlock.range': '{min} a {max} A',
    'unlock.start': 'Desbloquear',
    'unlock.question': 'Desbloquear este controlador e permitir até {limit} A?',
    'unlock.keep':
        'Não desligue o veículo, não toque no acelerador e não feche esta página.',
    'unlock.step.limits': 'Etapa 1 de 3: novos limites',
    'unlock.step.brand': 'Etapa 2 de 3: nova marca',
    'unlock.step.brandAgain': 'Etapa 2 de 3: nova marca, mais uma vez',
    'unlock.step.undervoltage': 'Etapa 3 de 3: encerrando o modo de fábrica',
    'unlock.step.restore': 'Restaurando o limite de subtensão anterior',
    'unlock.result.unlocked':
        'O controlador está desbloqueado e armazena configurações novamente. Os limites da corrente ainda estão como antes. Agora você pode alterá-los.',
    'unlock.result.locked':
        'O controlador ainda está bloqueado. As configurações dele são as mesmas de antes.',
    'unlock.result.notRestarted':
        'Nada mostra que o controlador reiniciou, então o Revvia parou. Desligue e ligue o veículo e conecte novamente. Depois, compare na página de gravação.',
    'unlock.result.different':
        'O controlador não tem as configurações que deveria ter. Não use o veículo até que elas estejam corretas. A página de gravação mostra o que está diferente.',
    'unlock.result.failed':
        'O desbloqueio parou antes do fim. Desligue e ligue o veículo, conecte novamente e compare na página de gravação. Depois, você pode tentar de novo.',
    'unlock.result.notStarted': 'Nada foi enviado ao controlador.',
    'unlock.result.unstored':
        'O controlador ainda está bloqueado. Após o reinício, ele tem configurações diferentes das de antes. Talvez ele nunca tenha armazenado as de antes. Não use o veículo até que as configurações estejam corretas. Depois, você pode tentar de novo.',
    'unlock.undervoltageRisk':
        'Não use o veículo antes de comparar. O limite de subtensão pode ser de 2,1 V, o que quase não protege a bateria.',
    'unlock.showWrite': 'Abrir a página de gravação',
    'unlock.cannot.notLocked':
        'Este controlador não está bloqueado. O número da marca dele não é 15.',
    'unlock.cannot.fault':
        'O controlador informa uma falha nele mesmo ou na sua memória, ou que o motor girou quando não deveria. O Revvia não o desbloqueia com essa falha.',
    'unlock.cannot.edits': 'Primeiro, desfaça suas alterações.',
    'unlock.cannot.learning':
        'Uma porta está configurada para autoaprendizado, então o motor pode girar sozinho em um reinício. O Revvia não desbloqueia um controlador assim.',
    'unlock.cannot.restart':
        'O controlador pode estar mostrando configurações que não armazenou. Desligue e ligue o veículo e conecte novamente. Se algo foi gravado com o Revvia, compare primeiro na página de gravação. Se esta mensagem permanecer, o controlador pode ter uma falha. O Revvia não pode desbloqueá-lo com essa falha.',
    'unlock.cannot.which':
        'Primeiro, diga na página de gravação se este é o controlador em que se gravou antes.',
    'unlock.cannot.unusual':
        'O desbloqueio poderia alterar uma configuração: uma corrente ou tensão está muito alta, ou o limite de subtensão é de 2,1 V.',
    'problem.unlockLimit': 'Digite um número inteiro de {min} a {max}.',
    'problem.unlockRefused':
        'O controlador não está como estava antes, então o Revvia parou.',
    'problem.unlockFault':
        'O controlador informa uma falha nele mesmo ou na sua memória, ou que o motor girou quando não deveria. Por isso, o Revvia parou.',

    'remote.title': 'Controle remoto',
    'remote.open': 'Abrir controle remoto',
    'remote.dangerTitle': 'O motor vai girar',
    'remote.dangerWheel':
        'Coloque o veículo em um cavalete, com as rodas motrizes fora do chão.',
    'remote.dangerSwitch':
        'Mantenha ao seu alcance o interruptor que desliga o veículo. Ele é a única parada que sempre funciona.',
    'remote.dangerIgnored':
        'Enquanto isso, estacionamento (P), acelerador, freios e descanso lateral não fazem nada.',
    'remote.confirm':
        'O veículo está em um cavalete, com as rodas motrizes fora do chão, e consigo alcançar o interruptor que desliga o veículo.',
    'remote.level': 'Acelerador máximo',
    'remote.percent': '{percent}%',
    'remote.offline': 'Primeiro conecte-se ao controlador.',
    'remote.start': 'Assumir o controle',
    'remote.stop': 'PARAR',
    'remote.forward': 'Segure para a frente',
    'remote.reverse': 'Segure para ré',
    'remote.stillTurning':
        'O motor ainda gira. Espere até ele parar e pressione novamente.',
    'remote.throttle': 'Acelerador',
    'remote.phase.reading': 'Lendo as configurações',
    'remote.phase.watching': 'Verificando se o motor está parado',
    'remote.phase.taking': 'Assumindo o controle',
    'remote.phase.ready': 'Pronto. Segure um botão para girar o motor.',
    'remote.phase.running': 'Girando. Solte o botão para soltar o acelerador.',
    'remote.phase.stopping': 'Devolvendo o controle',
    'remote.phase.coasting': 'Esperando até o motor parar',
    'remote.mayTurn': 'O motor ainda pode girar. Desligue o veículo.',
    'remote.oldFault':
        '"Erro do acelerador" é normal após o controle remoto. Some quando você anda com o veículo ou o reinicia.',
    'remote.gear':
        'A marcha agora é Média. Escolha a sua novamente antes de andar com o veículo.',
    'remote.again': 'Iniciar novamente',
    'remote.ended': 'Você parou. O veículo tem o controle de volta.',
    'remote.reason.answer': 'Parado: o controlador não respondeu.',
    'remote.reason.battery':
        'A tensão da bateria de {voltage} V está fora dos limites do controlador.',
    'remote.reason.calibration':
        'A calibração da tensão ou da corrente no controlador é incomum, por isso o controle remoto não é seguro.',
    'remote.reason.current':
        'Parado: {current} A é demais para um motor sem carga. Verifique se nada o bloqueia.',
    'remote.reason.fault': 'O controlador informa: {faults}',
    'remote.reason.hidden': 'Parado: o app não estava mais na tela.',
    'remote.reason.idle': 'Parado: nenhum botão foi usado por um minuto.',
    'remote.reason.left': 'Parado: você saiu da página.',
    'remote.reason.lost':
        'A conexão falhou, ou outra aba a usa. O controlador para sozinho meio segundo após a última mensagem.',
    'remote.reason.moving': 'O motor gira a {rpm} RPM. Espere até ele parar.',
    'remote.reason.brake': 'O freio está acionado. Solte-o e inicie novamente.',
    'remote.reason.notTaken':
        'O controlador ficou em estacionamento (P) e não aceitou o controle remoto.',
    'remote.reason.otherButton': 'Parado: os dois sentidos foram pressionados.',
    'remote.reason.paused':
        'Parado: o navegador pausou o app por {ms} ms. Feche outros apps e tente de novo.',
    'remote.reason.speed':
        'Parado: {rpm} RPM é mais do que o esperado para este acelerador.',
    'remote.reason.throttle':
        'As tensões do acelerador no controlador não combinam entre si. Verifique-as primeiro.',
    'remote.reason.unread':
        'As configurações foram lidas duas vezes e não eram as mesmas. Tente de novo.',
    'throttle.title': 'Calibração do acelerador',
    'throttle.open': 'Comparar com o acelerador real',
    'throttle.how': 'Como medir',
    'throttle.measure': 'Medir',
    'throttle.safety':
        'Coloque o veículo em um cavalete, com as rodas motrizes fora do chão. Sem estacionamento (P), o motor gira em velocidade máxima quando você acelera.',
    'throttle.wires':
        'Toque apenas nos fios finos do acelerador e nunca conecte dois deles entre si. Os grossos têm a tensão perigosa da bateria.',
    'throttle.stepStand':
        'Ligue o veículo e deixe-o em estacionamento (P), se ele tiver isso.',
    'throttle.stepProbe':
        'Multímetro: volts DC, cabo vermelho na entrada para V, não A. Ponta preta no fio terra, pela parte de trás do conector.',
    'throttle.stepSupply':
        'Ponta vermelha no fio de alimentação: muitas vezes perto de 5 V.',
    'throttle.stepClosed':
        'Ponta vermelha no fio de sinal, acelerador solto. Três leituras: depois de soltá-lo devagar, depois de deixá-lo voltar de uma vez e enquanto move o cabo dele.',
    'throttle.stepOpen':
        'Abra o acelerador devagar até o fim, só por um momento. Três leituras.',
    'throttle.closed': 'Solto',
    'throttle.opened': 'No máximo',
    'throttle.reading': 'Leitura {number}, em V',
    'throttle.supply': 'Fio de alimentação, em V',
    'throttle.needed':
        'Digite a alimentação, pelo menos duas leituras do acelerador solto e uma do acelerador no máximo.',
    'throttle.spread':
        'As leituras da mesma posição estão muito distantes entre si. O acelerador pode estar prendendo, ou um contato pode estar ruim. Conserte isso antes de alterar configurações.',
    'throttle.result': 'Comparar',
    'throttle.noSettings':
        'Conecte-se ao controlador ou abra um arquivo para comparar.',
    'throttle.now': 'Agora {value}.',
    'throttle.suggested': 'Sugerido: {value}',
    'throttle.allFit':
        'As configurações combinam com o seu acelerador. Nenhuma alteração é necessária.',
    'throttle.someWrong':
        'Configurações que não combinam com o seu acelerador: {count}',
    'throttle.use': 'Usar os valores sugeridos',
    'throttle.verdict.close': 'Perto demais da configuração vizinha.',
    'throttle.verdict.creeps': 'Baixo demais: o motor pode girar sozinho.',
    'throttle.verdict.early': 'Baixo: a aceleração máxima chega cedo.',
    'throttle.verdict.faults': 'O uso normal causa uma falha do acelerador.',
    'throttle.verdict.fits': 'Combina.',
    'throttle.verdict.late':
        'Alto: a primeira parte do acelerador não faz nada.',
    'throttle.verdict.never':
        'Alto demais: a aceleração máxima nem sempre é alcançada.',
    'throttle.verdict.tight': 'Funciona, mas por pouco.',
    'throttle.verdict.unnoticed':
        'Um fio rompido ou um curto-circuito pode não ser percebido.',
    'throttle.problem.highOpen':
        'Acelerador no máximo: perto demais da tensão de alimentação para perceber um curto-circuito. Meça novamente e verifique o acelerador.',
    'throttle.problem.lowClosed':
        'Acelerador solto: perto demais de 0 V para perceber um fio rompido. Meça novamente e verifique o acelerador.',
    'throttle.problem.number': 'Digite números como 1.25.',
    'throttle.problem.range':
        'O acelerador solto e o acelerador no máximo estão próximos demais um do outro para configurações seguras. Meça novamente e verifique o acelerador.',
    'throttle.problem.swapped':
        'A tensão precisa subir quando você abre o acelerador. Meça novamente e não troque simplesmente os números. Se ela realmente cair, não use estas configurações: o motor poderia arrancar com potência total.',
    'throttle.problem.voltage':
        'Estas tensões não são possíveis para um acelerador. A alimentação é de 3 a 5,5 V, e o sinal é mais baixo.',
};
