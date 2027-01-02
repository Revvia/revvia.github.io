import type { LanguageData } from '../../i18n/languages';

// The Simplified Chinese texts of en-us-controller.ts, in the same order
export const zhController: LanguageData = {
    'controller.title': '控制器',
    'controller.original': '原版软件：',
    'controller.raw': '存储值',
    'controller.unknownValue': '未知',

    // What the connection is doing. These are in the header, so keep them short.
    'state.notConnected': '离线',
    'state.connecting': '连接中…',
    'state.reconnecting': '重新连接中…',
    'state.reading': '读取中…',
    'state.searching': '搜索中…',
    'state.noAnswer': '无应答？',
    'state.live': '实时',
    'state.paused': '已暂停',
    'state.writing': '写入中…',
    'state.comparing': '比较中…',
    'state.remote': '远程控制…',
    'state.updating': '更新中…',
    'state.restarting': '重启中…',
    'header.connection': '连接：',
    'header.fault': '有故障。在数据面板上查看。',

    // Buttons
    'action.cancel': '取消',
    'action.close': '关闭此消息',
    'action.closeFile': '关闭文件',
    'action.connect': '连接',
    'action.disconnect': '断开连接',
    'confirm.wait': '{count} 秒后才能使用继续按钮。',
    'confirm.left': '再过 {count} 秒才能使用继续按钮。',
    'confirm.ready': '继续按钮现在可用。',
    'action.keep': '取消',
    'action.reconnect': '重新连接',
    'action.moveChannel': '移到通道 A',
    'action.restartAdapter': '重启适配器',
    'action.showFaults': '查看',
    'action.showUnlock': '解锁',
    'action.showVehicle': '显示控制器的设置',
    'action.showWrite': '查看',
    'action.tryAgain': '重试',

    // Changing settings
    'edit.onlyFits': '这只是能够存储的范围。没有任何资料说明哪些值是安全的。',
    'edit.range': '{min} 到 {max}',
    'edit.riskAction': '更改',
    'edit.riskNote': '这还不会更改控制器。稍后您再把所有更改一起写入。',
    'edit.rounded': '控制器无法精确存储 {typed}。将存储为 {stored}。',
    'edit.still': '未采用，仍为 {value}',
    'edit.undo': '撤销',
    'edit.undoField': '撤销：{field}',
    'edit.unlimited': '限值未知。',
    'edit.was': '已更改，原为 {value}',
    'ports.outputRisk':
        '在接有开关或传感器的引脚上设为“输出”，可能会损坏控制器。',
    'info.start': '如何开始使用？',
    'info.more': '这是什么意思？',
    'info.plain': '它的作用',
    'info.careful': '它的作用及风险',
    'careful.any': '风险',
    'careful.higher': '设为较高的值时的风险',
    'careful.lower': '设为较低的值时的风险',
    'careful.on': '开启此项时的风险',
    'careful.off': '关闭此项时的风险',

    // The list of all changes
    'changes.back': '返回设置',
    'changes.dangerous': '危险。',
    'changes.discard': '全部放弃',
    'changes.discardQuestion': '放弃所有更改，并恢复到读取或打开时的设置？',
    'changes.inController': '您还有对控制器设置的更改。这些更改不在控制器中。',
    'changes.inControllerMaybe':
        '您还有对控制器设置的更改。这些更改可能已在控制器中。',
    'changes.inFile': '您还有对已打开文件的更改。',
    'changes.many': '{count} 项更改',
    'changes.maybeInController': '{changes}，可能已在控制器中',
    'changes.none': '没有更改。',
    'changes.notWritten': '目前只在应用中。下一页会在写入之前请您确认。',
    'changes.notInController': '{changes}，不在控制器中',
    'changes.one': '1 项更改',
    'changes.review': '检查',
    'changes.show': '查看',
    'changes.some': '{total} 项更改中的 {count} 项',
    'changes.title': '检查更改',
    'changes.to': '更改为',
    'changes.unused': '尚未采用。',
    'changes.write': '写入控制器 ...',

    // Writing to the controller
    'write.title': '写入控制器',
    'write.paused': '实时数据已停止，所以不读取设置。要继续，请启动实时数据。',
    'write.source': '来自具有以下信息的控制器：{source}',
    'write.summary': '{count}。此列表中需要勾选的框：{needed}。',
    'write.allKnown':
        '将发送所有设置。与从此控制器读取的内容（{time}）相比：{changes}',
    'write.allUnknown': '将发送所有设置。不知道哪些会改变',
    'write.allUnknownEdited':
        '将发送所有设置。不知道哪些会改变。您自己的更改：{changes}',
    'write.offline': '请先连接控制器。',
    'write.repairLink': '控制器为什么不保留设置',
    'write.cannot.fromCan':
        '这些设置，或关于此控制器的已知信息，是通过 CAN 总线读取的。通过它不能读取所有数字，因此这些设置只能写入有响应的控制器。',
    'write.cannot.mixed':
        '上次写入没有得到确认。请先按上面的说明重启控制器并进行比较。',
    'write.cannot.noChanges': '没有可写入的更改。',
    'write.onlyLeftOut': '其他内容没有不同。要写入上面那一项，请勾选它的框。',
    'write.cannot.noController':
        '还不知道控制器的设置。只要控制器有应答，就会读取。',
    'write.cannot.noSettings': '没有可写入的设置。',
    'write.cannot.otherModel':
        '这些设置来自另一种型号的控制器，不能写入这个控制器。',
    'write.cannot.unused': '有一项输入无法使用。请先完成输入或撤销。',
    'write.cannot.which': '请先在上方说明这是哪个控制器。',
    'write.calibration':
        '同时写入标定值：{fields}。标定值只属于某一个控制器，而这些设置可能来自另一个控制器。',
    'write.calibrationBack':
        '同时写回标定值：{fields}。它是以前从此控制器读取的。',
    'write.can':
        '同时写入 CAN 总线设置：很可能是 {can}。如果设置错误，可能任何 CAN 适配器都无法再连接到控制器。',
    'write.origin.backup':
        '以前从此控制器读取。所有不同之处都会写回，包括标定值。',
    'write.origin.wanted':
        '此控制器应有的内容。它已经发送过，但控制器中也许从未有过这些设置。',
    'write.origin.otherBackup':
        '也许来自另一个控制器。除非您另行选择，标定值和 CAN 总线设置保持原样。',
    'write.origin.file':
        '不知道这些设置来自哪个控制器。除非您另行选择，标定值和 CAN 总线设置保持原样。',
    'write.blindOrigin.backup':
        '也许来自另一个控制器。所有内容都会发送，包括只属于某一个控制器的标定值和 CAN 总线设置。',
    'write.blindOrigin.file':
        '不知道这些设置来自哪个控制器。所有内容都会发送，包括只属于某一个控制器的标定值和 CAN 总线设置。',
    'write.edited': '您的更改。之前：{value}',
    'write.unknownStays': '含义未知的数据也有不同。这些数据不会写入。',
    'write.unknownBlind':
        '有一个例外：含义未知的数据按此控制器以前的内容发送，而不是按这些设置中的内容。',
    'can.unknown': '未知，因为此适配器无法读取',
    'can.setting': '通道 {id}，{speed}（编号 {raw}）',
    'can.automatic': '通道 {id}，自动速率（编号 {raw}）',
    'write.unusual':
        'Revvia 不会允许输入这个值，或者不知道它的作用。文件可能已损坏。',
    'write.riskAbove': '风险：在上方有说明。',
    'write.tick': '我要进行此更改',
    'write.tickField': '我要进行此更改：{field}',
    'write.checks': '写入之前',
    'write.tickedAgain': '已重新读取设置，内容相同。只需重新确认这些项目。',
    'write.tabs': '请关闭 Revvia 的所有其他标签页和窗口。它们可能会干扰写入。',
    'write.noLocks': '此浏览器无法阻止 Revvia 的其他标签页在写入期间发送数据。',
    'write.prepare':
        '请停好车辆。不要触碰油门。写入会立即切断驱动。完成之前，请让车辆和适配器的电源保持打开，最多需要一分钟。',
    'write.missingOne': '有 1 个框未勾选。',
    'write.missingMany': '有 {count} 个框未勾选。',
    'write.showMissing': '转到第一个',
    'write.check.canSetting':
        '这很可能是 CAN 总线设置。它将从 {from} 变为 {to}。之后 CAN 适配器可能无法连接到控制器。',
    'write.check.fault':
        '控制器报告：{faults}。它可能会错误地存储设置或根本不存储，或者电机可能会意外转动。（写入之后，“写入存储器”属于正常现象。请先重启。）我仍然要写入。',
    'write.check.backup': '没有新的备份。控制器中现有的内容可能会永久丢失。',
    'write.check.canId':
        '有一个端口选择了另一个 CAN ID。之后其他程序和仪表可能无法连接到控制器。',
    'write.check.learning':
        '自学习已开启，因此下次启动时电机可能会自行转动。电机已牢固安装，并且可以自由转动。',
    'write.check.sameInFile': '{values} 文件中的内容与控制器相同。我要保留它。',
    'write.check.oldFunction': '{ports} 我要使用新的功能。',
    'write.check.otherModel':
        '型号编号在控制器中为 {now}，在这些设置中为 {other}。有些软件会更改未知的编号。我确定这些设置适用于此控制器。',
    'write.check.otherModelStays':
        '型号编号在控制器中为 {now}，在这些设置中为 {other}。它不会写入。我确定这些设置适用于此控制器。',
    'write.oldFunction': '{port} 在自学习之前是“{old}”，将变为“{new}”。',
    'write.check.otherVersion':
        '这些设置来自另一个硬件或软件版本，在这里的含义可能不同。我已逐项检查。',
    'write.check.otherVersionStays':
        '这些设置来自另一个硬件或软件版本（{other}），在这里（{now}）的含义可能不同。我已逐项检查。版本号不会写入。',
    'write.check.sameController':
        '这些设置正是来自这一个控制器，而不只是来自同一种控制器。标定值也会被替换。如果标定值错误，控制器测量的电压和电流就会出错。',
    'write.check.unknown':
        'Revvia 无法显示哪些会改变，因为它不知道控制器中有什么。我已检查上面的所有设置。含义未知的数据也会发送，并且不在列表中。',
    'write.check.unknownBackup':
        'Revvia 无法显示哪些会改变，因为它不知道控制器中有什么。我要写入所有这些设置，包括上面的更改。含义未知的数据也会发送。',
    'write.check.unknownModel':
        '无法通过 CAN 总线读取型号和版本。因此 Revvia 无法检查此文件是否适用于此控制器。我确定它适用。',
    'write.check.unknownData':
        '含义未知的数据也有不同。此控制器以前就是那样的，我要恢复它。',
    'write.saveNow': '保存当前设置',
    'write.start': '写入控制器',
    'write.blind': '不先读取直接写入',
    'write.blindTitle': '不先读取直接写入',
    'write.showForm': '显示其他要写入的更改',
    'write.blindHelp':
        '仅用于始终没有应答的控制器。将发送所有设置，而不只是更改，并且没有备份。如果控制器其实有应答，就不会写入任何内容。',
    'write.blindOpen': '打开一个设置文件，或本页末尾的备份。',
    'write.blindList': '如果您不打开任何内容，将发送下面的设置。',
    'write.notBlind': '不要这样做',
    'write.silentTitle': '控制器没有应答',
    'write.silent': '如果“重试”没有帮助，您可以不先读取就写入。',
    'write.silentRestart':
        '车辆电源关闭时，这是正常的。重新打开后，Revvia 会自动继续。如果没有继续，请按“重试”。只有当这样也没有帮助时，才不先读取就写入。',
    'write.unreadable.title': '此处存储的某些内容无法读取',
    'write.unreadable.some':
        '存储的有关某次写入或备份的部分数据无法读取。它可能已损坏，也可能涉及尚未解决的问题。它会保持原样。',
    'write.unreadable.all':
        '存储的有关写入和备份的数据无法读取，所以现在无法写入任何内容。它可能已损坏，或来自更新的版本，也可能涉及尚未解决的问题。它会保持原样。请重新加载此页面，以查找更新的版本。',
    'write.unreadable.action': '搁置',
    'write.unreadable.question':
        'Revvia 会在没有这些数据的情况下启动，也不会就其中的内容发出警告。它不会被删除，只是以另一个名称存储。',
    'write.everything': '所有设置都会被替换',
    'write.factory.title': '设置可能不会被存储，仍要写入吗？',
    'write.factory.question':
        '品牌编号 15 是工厂模式。在固件 94 和某些其他版本中，欠压值恰好为 2.1 V 时也是一样。在大多数版本中，它是真实的限值，几乎无法保护电池。\n\n在工厂模式下，写入不会存储任何设置，只存储型号和没有人能读取的隐藏上限。重启之后，旧的设置又会恢复。如果控制器保留了编号 15，它看起来就像是只读的。\n\n要避免这种情况，请取消，并更改该值。',
    'write.factory.action': '仍然写入',
    'write.factory.sent':
        '品牌编号 15 是不存储任何设置的工厂模式。在某些版本中，欠压值恰好为 2.1 V 时也是一样。在其他版本中，它是真实的限值，几乎无法保护电池。只有重启才能知道是哪一种。',
    'write.learningNote': '⚠ 自学习已开启。下次启动时，电机可能会自行转动。',
    'write.phase.reading': '正在读取并检查控制器',
    'write.phase.comparing': '正在读取并比较',
    'write.phase.restarting': '正在重启控制器',
    'write.phase.sending': '正在写入',
    'write.phase.verifying': '正在回读并比较',
    'write.attempt': '第 {count} 次尝试，共 {total} 次。最多可能需要半分钟。',
    'write.keepOpen': '请不要关闭车辆电源、拔下任何插头或关闭此页面。',
    'write.phaseCompare': '控制器中的内容不会改变。',
    'write.pages': '已发送的部分：{count}/{total}。',
    'write.interrupted':
        '在完成 {count} 个部分（共 {total} 个）后中断。更改已在控制器中，但只有重启才能知道它们是否会保留。',
    'write.failed.interrupted': '写入已中断',
    'write.failed.refused': '这次没有发送任何内容',
    'write.failed.compare': '比较未成功',
    'write.failed.restart': '重启未得到确认',
    'write.failed.notRestarted': '控制器没有重启',
    'write.after.title': '设置已发送。接下来做什么？',
    'write.after.note':
        '“重启”会切断驱动，然后进行比较。只有这样才能知道设置是否会保留。“检查”会在不重启的情况下进行比较。',
    'write.restart.title': '重启控制器？',
    'write.restart.note': '这会切断驱动几秒钟，然后比较设置。不要触碰油门。',
    'write.after.restart': '重启',
    'write.after.check': '检查',
    'write.after.done': '完成',
    'write.notCompared':
        '对控制器中现有内容的了解仍然不比之前多。请检查连接，然后重新比较。',
    'write.earlier': '上次比较时间：{time}',
    'write.earlier.details': '这次比较不能说明控制器中现有的内容。',
    'write.earlier.different':
        '在这次比较之后，Revvia 从某个控制器读取了其他设置，因此这可能已不再属实。',
    'write.otherOpenTitle': '另一个问题尚未解决',
    'write.otherOpen': '有一个控制器仍存在另一次写入造成的问题。',
    'write.showOther': '查看那个问题',
    'write.which':
        'Revvia 曾在 {time} 写入一个控制器：{what}。这是同一个吗？自 {since} 以来，它是否关闭并重新打开过？',
    'write.whichSilent':
        'Revvia 曾在 {time} 写入一个控制器：{what}。这是同一个吗？',
    'write.whichDifferent': '这些设置与 Revvia 在 {since} 所知的设置不同。',
    'write.whichTitle': '这是哪个控制器？',
    'write.whichHelp':
        'Revvia 无法区分两个同类的控制器。如果您误选了“是同一个”，它会提供另一个控制器的设置。如果您不确定，请先弄清楚。',
    'write.whichOff':
        '不确定它是否关闭过？请选择未曾关闭。您可以稍后再将它关闭并重新打开。',
    'write.isSame': '是同一个',
    'write.isSameOff': '是同一个，曾关闭过',
    'write.isSameOn': '是同一个，未曾关闭',
    'write.isAnother': '是另一个',
    'write.notConnected': '这与现在连接的控制器无关。',
    'write.notStored':
        '无法将此信息存储在本设备上，此页面关闭或重新加载后，它就会丢失。请释放一些空间，或离开隐私窗口。',
    'write.written': '写入时间 {time}：{what}。',
    'write.sent': '发送时间 {time}：{what}。',
    'write.started': '开始时间 {time}：{what}。',
    'write.valueNow': '{field}：{value}',
    'write.canSettings': '很可能是 CAN 总线设置',
    'write.withoutField': 'CAN 总线设置或含义未知的数据',
    'write.unknownData': '含义未知的数据',
    'write.verdict.stored': '控制器目前具有新的设置',
    'write.verdict.kept': '控制器保留了新的设置',
    'write.verdict.storedBack': '控制器目前又具有之前的设置',
    'write.verdict.keptBack': '控制器保留了之前的设置',
    'write.verdict.storedAccepted': '控制器具有您选择保留的内容',
    'write.verdict.keptAccepted': '控制器保留了您选择保留的内容',
    'write.verdict.left': '这些设置没有全部写入',
    'write.verdict.otherData': '设置正确，但其他数据有不同',
    'write.verdict.learned': '自学习更改了设置',
    'write.verdict.memory': '只有重启才能知道设置是否已存储',
    'write.verdict.mixed': '在做其他任何事之前，请先重启控制器',
    'write.verdict.failed': '控制器可能没有存储设置',
    'write.verdict.old': '控制器仍具有旧的设置',
    'write.verdict.lost': '控制器又恢复为旧的设置',
    'write.verdict.partly': '不是所有内容都符合预期',
    'write.verdict.unchecked': '已回读设置，但还缺少一项检查',
    'write.verdict.unproven': '设置已在控制器中',
    'write.verdict.unknown': '不知道控制器中现有的内容',
    'write.stored.details': '已回读两次。所有内容都符合预期。',
    'write.stored.unproven':
        '在重启之前，控制器可能会显示已发送的内容，而并没有存储。只有重启才能知道设置是否会保留。',
    'write.stored.others': '已回读两次。其他所有内容都符合预期。',
    'write.otherData.details':
        '已回读两次。所有含义已知的设置都符合预期，但其他内容有不同：',
    'write.otherData.meaning':
        '不知道它的作用。其他人在成功写入后也见过这种情况，所以这可能是正常的。',
    'write.accepted.details':
        '您选择了保留控制器现有的内容，而不是发送的内容：{fields}。',
    'write.left.details': '未写入。控制器中仍为：{fields}。',
    'write.memory.details':
        '已回读，内容符合预期。控制器还报告了故障 9“写入存储器”，在重启之前，这可能是正常的。只有重启才能知道设置是否已存储。',
    'write.mixed.details':
        '控制器没有确认这次写入。在重启之前，它可能显示新旧混合的设置，因此在那之前不能写入任何内容。',
    'write.waits':
        '不是所有内容都与发送的一致。在重启之前，这不能说明存储了什么。',
    'write.fault9':
        '写入后到重启前，故障 9“写入存储器”是正常的。它不能说明设置是否已存储。',
    'write.failed.details':
        '重启后，故障 9“写入存储器”仍然存在。这不符合预期。也许存储的设置有问题。',
    'write.kept.details':
        '控制器重启后，于 {time} 进行了比较。所有内容都符合预期。',
    'write.learned.details': '自学习得出了以下值：{values}。',
    'write.old.details':
        '已回读两次。这些是最后一次正确的设置，来自这次写入之前，或来自更早一次出错的写入之前。',
    'write.old.kept': '在控制器重启后读取。这些是最后一次正确的设置。',
    'write.old.waits': '更改不在控制器中。只有重启才能知道存储了什么。',
    'write.old.refused':
        '已发送全部内容，但更改不在控制器中。有些控制器不允许更改。',
    'write.old.interrupted': '写入已中断，其中没有任何内容进入控制器。',
    'write.old.lost': '写入后，新的设置曾在控制器中，但控制器没有保留它们。',
    'write.count': '与发送的一致：{count}/{total}。',
    'write.stillOld': '{field}：仍为 {now}。应为 {wanted}。',
    'write.isOther': '{field}：现为 {now}。应为 {wanted}。',
    'write.alsoOther': '还有以下不同：{fields}。',
    'write.canOther': '很可能是 CAN 总线设置：现为 {now}。应为 {wanted}。',
    'write.noMemoryState': '控制器没有说明它是否有故障。',
    'write.notConfirmed':
        '控制器没有确认已收到设置。对于此版本，这可能是正常的。请在重启后重新检查。',
    'write.otherBytes': '含义未知的数据已改变，位置：{bytes}。',
    'write.unknown.details':
        '设置已发送，但无法回读。控制器中可能有全部设置、部分设置，或者一个也没有。',
    'write.unknown.blind':
        '已发送全部内容，但控制器没有应答。在重启之前，这是正常的。',
    'write.others': '如果这不起作用，或不是您想要的：',
    'write.step.doNotDrive': '在问题解决之前，不要使用车辆。',
    'write.step.doNotDriveThat': '在问题解决之前，不要使用那辆车。',
    'write.step.keepOn': '如果可以，请让车辆电源暂时保持打开。',
    'write.step.connect': '检查插头，然后重新连接。',
    'write.step.compare': '读取并比较。这不会改变任何内容。',
    'write.step.compareAfter':
        '当 Revvia 询问时，请选择“是同一个，曾关闭过”。如果没有询问，请使用“已关闭并重新打开，比较”。',
    'write.step.restart': '关闭车辆电源，等待几秒钟，然后打开。',
    'write.step.anyway':
        '或者，如果设置一致对您来说已经足够，请使用“仍然检查”。',
    'write.step.restartButton':
        '按“重启控制器”。其余的由 Revvia 完成。如果不起作用，请执行以下步骤：',
    'write.step.restartNow': '将车辆电源关闭再打开。',
    'write.step.restartToUse':
        '关闭车辆电源，等待几秒钟，然后打开。有些设置可能在此之后才会生效。',
    'write.step.learning':
        '⚠ 自学习已开启：下次启动时，电机可能会自行转动。请先牢固安装电机，或将车辆置于支架上，使所有驱动轮离地。',
    'write.step.learningRestart':
        '关闭车辆电源，等待 10 秒，再打开。让电机完成自学习。',
    'write.step.learningPort':
        '电机完成后，请把此端口改回原来的功能，并写入：{ports}。不要写入整个备份。那样会撤销学习到的内容。',
    'write.step.checkAgain':
        '当 Revvia 询问时，请选择“是同一个，曾关闭过”。如果没有询问，请使用“已关闭并重新打开，比较”。只有这样才能知道设置是否已保留。',
    'write.step.checkMemory':
        '当 Revvia 询问时，请选择“是同一个，曾关闭过”。如果没有询问，请使用“已关闭并重新打开，比较”。',
    'write.step.checkOld':
        '当 Revvia 询问时，请选择“是同一个，曾关闭过”。如果没有询问，请使用“已关闭并重新打开，比较”。只有这样才能知道旧的设置是否会保留。',
    'write.step.canId':
        '启动后没有应答？CAN ID 或 CAN 总线设置现在可能已经不同。请按“重试”，Revvia 就会同时查找其他 CAN ID。如果没有帮助，请使用串口接头，或者不先读取，直接写入旧的设置。',
    'write.step.power':
        '如果控制器没有应答，请关闭车辆电源，等待 10 秒，再打开，然后重新连接。',
    'write.step.oldAgain':
        '控制器具有之前的设置，此后发送的内容都不在其中。您可以再尝试一次。',
    'write.step.tryAgain': '要再尝试一次，请使用“打开应有的设置”，然后写入。',
    'write.step.memoryStays':
        '在那之前，没有人知道设置是否会保留。如果重启后故障仍然存在，也许存储的设置有问题。',
    'write.step.repair': '控制器可能需要维修。您可以重启它，并再比较一次。',
    'write.step.accept':
        '如果控制器始终不接受这些值，或者您用其他软件更改过它们，可以保留控制器现有的内容。',
    'write.step.keep':
        'Revvia 无法写入仍然不同的内容。您可以保留控制器现有的内容。',
    'write.step.keepOther':
        '如果差异仍然存在，而一切工作正常，请使用“保留控制器现有的内容”。之后 Revvia 不再发出警告。',
    'write.step.report': '保存问题报告，并凭它寻求帮助。',
    'write.step.wrongOne':
        '如果这其实是另一个控制器，请不要写入。重新连接，并选择“是另一个”。',
    'write.step.model':
        '读取之后，Revvia 从不写入型号编号。原版软件会把未知的编号改成 5，之后就一直是那样。',
    'write.step.maybeLearned':
        '如果电机在写入之后进行过自学习，请使用“保留控制器现有的内容”。如果没有，说明控制器没有保留发送的内容：请使用“打开应有的设置”，然后写入。',
    'write.step.writeAgain': '使用“打开应有的设置”，然后写入。',
    'write.step.stop':
        '不要再次写入相同的内容，因为它没有成功。保存问题报告，并凭它寻求帮助。',
    'write.step.factory':
        '不要再次写入相同的内容。在工厂模式下，写入不会存储任何设置，只存储隐藏的上限。品牌编号 15 可能会启动它，在某些版本中，欠压值恰好为 2.1 V 时也可能如此。下面的链接说明了如何摆脱这种情况。',
    'write.step.limited':
        '不要再次写入相同的内容。控制器可能已把该值降低到隐藏的上限，Revvia 无法读取或更改这个上限。请保存问题报告，或继续使用较低的值。',
    'write.step.restore': '要恢复原状，请使用“打开之前的设置”，然后写入。',
    'write.step.noBackup':
        '这次写入没有备份。要恢复原状，请打开一个设置文件并写入。',
    'write.step.connectThat':
        '连接写入过的那个控制器，并说明它是同一个。然后会进行比较。',
    'write.step.blind':
        '如果控制器始终没有应答，请用下面的按钮打开设置，并且不先读取就写入。当控制器已连接但没有应答时，会提供这个选项。',
    'write.step.blindHelp':
        '使用控制器的串口接头，或保存下面的问题报告并寻求帮助。',
    'write.button.compare': '读取并比较',
    'write.button.connect': '连接',
    'write.button.isSame': '其实是同一个',
    'write.button.report': '保存问题报告',
    'write.button.restart': '重启控制器',
    'write.button.restarted': '已关闭并重新打开，比较',
    'write.button.accept': '保留控制器现有的内容',
    'write.button.anyway': '仍然检查',
    'write.button.base': '打开之前的设置',
    'write.button.wanted': '打开应有的设置',
    'write.button.close': '关闭此消息',
    'write.closeTitle': '关闭此警告？',
    'write.closeQuestion':
        '问题尚未解决，Revvia 不会再提醒您。它只会在下次写入之前询问这是哪个控制器。',
    'write.closeAction': '关闭警告',
    'write.acceptTitle': '保留控制器现有的内容？',
    'write.acceptQuestion': 'Revvia 会把这些值视为正确，并不再发出警告。',
    'write.backups': '本设备上的备份',
    'write.backupsHelp':
        '最近 20 次写入，每次写入之前的内容。清除此页面的数据会删除它们。',
    'write.backupLabel': '{time}，更改之前：{what}',
    'write.sentName': '{time} 想要的内容',
    'write.beforeName': '{time} 之前',
    'write.open': '打开',
    'write.openLabel': '打开：{name}',
    'write.showAll': '全部显示',
    'write.showRows': '显示所有设置',
    'write.save': '保存为文件',
    'write.saveLabel': '保存为文件：{name}',

    // What a dangerous change can do. See controller/risks.ts for the sources.
    'risk.batteryCurrent':
        '电池电流过大可能会烧毁控制器，通过刹车充电时也是如此。电池的保护功能也可能在行驶中切断电源。',
    'risk.brakeSwitch':
        '如果此项与刹车开关不匹配，刹车时电机可能会继续驱动。在其他版本中，此项是电机降噪，电机在高速时可能会转得过快。',
    'risk.calibration':
        '如果数值错误，电压和电流的限值可能无法保护电池和控制器。各手册认为没有必要更改此项。',
    'risk.canId':
        '这很可能会更改控制器的 CAN ID。其他程序和仪表可能都无法再连接到它。',
    'risk.directionPort':
        '从名称来看，此功能会改变电机的方向，也许是改变一个角度。如果不匹配，电机可能会抖动、反转或飞车，也许在行驶中也会发生。',
    'risk.fluxWeakening': '过大可能会使电机磁铁的磁性永久减弱，并烧毁控制器。',
    'risk.interlockPort':
        '从名称来看，此功能会在某些时候阻止电机运转，例如在驻车时或座位上没有人时。如果没有此功能，或信号错误，电机可能会意外运转。',
    'risk.limpHomePort':
        '此功能开启时，车辆可能会在不使用油门的情况下前进或倒车。通常需要先出现油门或刹车故障，但有些版本不需要。此功能关闭后，车辆可能会继续行驶。这时请按住刹车并关闭车辆电源。只能在驱动轮离地时尝试跛行模式。',
    'risk.motorMatch': '如果此项与电机不匹配，电机可能会抖动、反转或飞车。',
    'risk.outputPort':
        '这样控制器会驱动此引脚，而不是读取它。如果它接有开关或传感器，控制器可能会损坏。',
    'risk.overvoltage': '如果过高，电池和控制器可能会损坏。',
    'risk.phaseCurrent':
        '各手册都说只能调低相线电流。电流过大或持续时间过长，会使控制器过热并烧毁。',
    'risk.powerPort':
        '用于主继电器或其预充电。如果设置错误，车辆可能无法通电、在行驶中失去动力，或损坏继电器。',
    'risk.regeneration':
        '这会给电池充电。如果过大，电池的保护功能可能会将电池断开，控制器可能会烧毁。',
    'risk.reversePort':
        '此功能开启时，车辆可能会在不使用油门的情况下自行倒车。刹车可以拉住车辆。在某些版本中，此功能关闭后这种情况可能不会结束，只有关闭车辆电源才会结束。只能在驱动轮离地时尝试。',
    'risk.reverseSpeed':
        '有一份手册说，为避免事故，倒车时不要使用超过 30 % 的值。',
    'risk.safetyPort':
        '用于刹车、边撑或紧急停止。如果设置错误，电机可能会在必须停止时继续运转，或者刹车可能会在行驶中启动。',
    'risk.secureBoot':
        '车辆可能一通电就处于可行驶状态，而不必操作安全开关。电机可能会意外转动。',
    'risk.selfLearning':
        '下次启动时，电机可能会自行转动，以学习其角度和极对数。请牢固安装电机，或将车辆置于支架上，使所有驱动轮离地。之后请把端口改回原来的功能。只有某些版本会这样做。',
    'risk.startPhaseCurrent':
        '有一份手册说，起步相线电流不得高于相线电流限值。控制器可能会过热并烧毁。',
    'risk.temperature': '电机或控制器会在更热时才受到保护，可能会损坏。',
    'risk.temperaturePort':
        '此端口接有电机温度传感器。如果没有正确的功能，控制器可能检测不到电机过热。各手册都说不要更改它。',
    'risk.throttleEnd':
        '从这个电压起输出全部功率。如果它较低，稍微打开油门可能就已经输出全部功率。',
    'risk.throttlePort':
        '在某些版本中，此功能从 CAN 总线获取油门信号。电机可能会在未操作油门时转动，或不跟随油门。',
    'risk.throttleProtect':
        '控制器可能检测不到油门断线。电机可能会在未操作油门时运转。',
    'risk.throttleStart':
        '如果此值低于油门松开时的电压，车辆电源一打开，电机就可能会自行启动。',
    'risk.undervoltage':
        '电池可能会过度放电。如果电池的保护功能在负载下将其断开，控制器可能会烧毁。',
    'risk.weakFlux':
        '如果数值错误，电机在高速时可能会抖动、失去动力或过热。有一份手册说不要更改它。请小步调整，并查看电机轴的值。',
    'risk.brand':
        '15 不是品牌。设为此值后，写入不会存储任何设置，只存储型号和隐藏的上限，并且控制器看起来就像是只读的。',
    'risk.currentTimeOff':
        '在某个固件版本中，运动模式的电流限值此时会在每个档位中始终有效，而不会降到“充电电流限值”。',
    'risk.hillDescent':
        '有一份手册说，这不适用于轮毂电机，因为电机的转轴可能会松动。',
    'risk.hillHold': '控制器过热时，它会停止保持车辆，车辆可能会溜车。',
    'risk.phaseTime':
        '过大的电流持续过久，会使控制器过热并烧毁。0 会关闭此保护。',
    'risk.rateOfDecline':
        '松开油门后，电机继续驱动的时间可能会比您预期的更长。',
    'risk.speedLimitsOff':
        '档位、限速、倒车和移车助力的限值只有在此项开启时才有效。车辆可能会比预期快得多，倒车时也是如此。',
    'risk.startingTorque': '如果大于 0，车辆在打开电源时可能会自行开走。',

    // Electrical safety. The second is next to every advice about faults
    // that is about wires, plugs or the relay. The first is above those faults.
    'safety.highVoltage':
        '危险，高压：48 到 96 V，电池充满时更高。触电或短路可能致命，即使车辆电源已关闭也是如此。',
    'safety.wiring': '高压，即使车辆电源已关闭也是如此。',
    'notice.bridge.busFailed':
        'CAN 总线上的错误太多，因此适配器停止了发送。请检查插头和电线，然后断开并重新连接。',
    'notice.bridge.otherAdapter':
        '另一个适配器也在与控制器通信。请断开它的连接，或将它拔下。',
    'notice.bridge.pair':
        '如果您的设备要求配对，请接受。此适配器是第一次与本设备一起使用，或者它忘记了本设备吗？如果是，请在本设备的蓝牙设置中移除“Revvia CAN Bridge”（如果有）。按住适配器的大按钮 3 秒，直到它闪烁青色（蓝绿色），松开，然后在 60 秒内重新连接。',
    'notice.bridge.vehicle':
        '适配器在 CAN 总线上没有听到任何内容。请打开车辆电源，并检查插头。',

    // Messages above the tabs
    'notice.cancelled':
        '没有选择适配器。如果列表中没有它，请检查它的插头和供电。',
    'notice.closing': '正在先关闭上一个连接。',
    'notice.connecting': '正在连接。如果浏览器显示列表，请选择您的适配器。',
    'notice.file': '正在查看文件 {name}，而不是控制器。',
    'notice.fileUnknown': '正在查看文件 {name}。控制器中的设置可能不同。',
    'notice.fileSame': '正在查看文件 {name}。控制器中的设置与它相同。',
    'notice.last': '读取时间 {time}，不是实时的。控制器现在可能已不同。',
    'notice.locked':
        '此控制器已被锁定。品牌编号为 15 时，它不会存储您写入的任何设置。',
    'notice.channel':
        '此控制器使用 CAN 通道 {channel}，因此其他设备可能收不到它的消息。在它回到通道 A 之前，请让车辆电源保持打开。',
    'notice.noAnswer': '控制器没有应答。请打开车辆电源，并检查适配器。',
    'notice.noAnswerBluetooth':
        '常见的蓝牙适配器没有 CAN 总线。它只能在控制器的串口接头上工作。',
    'notice.write.running': '正在把设置写入控制器。请让车辆电源保持打开。',
    'notice.write.problem': '有一次写入没有正常结束。',
    'notice.write.compare':
        '新的设置尚未在重启后进行比较。请将车辆电源关闭再打开，连接并比较。',
    'notice.write.compareOld':
        '控制器具有上次写入之前的设置。请将车辆电源关闭再打开，连接并比较。',
    'notice.write.memory':
        '只有重启才能知道上次写入存储了什么。请将车辆电源关闭再打开，连接并比较。',
    'notice.write.otherData':
        '上次写入之后，一些含义未知的数据有不同。这可能是正常的。',
    'notice.write.unreadable':
        '存储的有关某次写入的部分数据无法读取。它可能涉及尚未解决的问题。',
    'notice.silent': '如果控制器始终没有应答，您也可以不先读取就写入。',
    'notice.write.learning':
        '有一个端口仍设为自学习。下次启动时，电机可能会自行转动。完成后请把端口改回来。',
    'notice.reconnecting': '连接已断开。正在重新连接 ...',

    // Tabs without settings

    // What happened to changes that were not stored in the controller
    'edits.discarded':
        '您的更改已被放弃，因为控制器现在有其他设置。这可能是另一个控制器。已放弃：{fields}。',
    'edits.fileDiscarded': '文件已关闭或被替换。已放弃的更改：{fields}。',
    'edits.kept':
        '新的连接，设置相同，所以您的更改仍然保留：{fields}。如果这是另一个控制器，请撤销这些更改。',
    'empty.noAnswer': '在控制器应答之前，没有可显示的内容。',
    'empty.notConnected': '请连接控制器，或打开设置文件。',
    'empty.unsupported': '此浏览器无法连接控制器，但您可以打开设置文件。',
    'empty.waiting': '正在等待控制器。',

    // Times
    'time.minutes': '{count} 分钟',
    'time.seconds': '{count} 秒',

    // File tab
    'file.settings': '设置',
    'file.open': '打开设置文件',
    'file.saveSettings': '保存设置文件',
    'file.changes': '保存的文件将包含 {changes}。',
    'file.read': '重新读取',
    'file.showFile': '显示已打开的文件',
    'file.writing': '备份与写入',
    'file.backups': '备份与写入',
    'file.live': '实时数据',
    'file.liveHelp': '打开应用以来的数据。关闭应用后就会丢失。',
    'file.saveLive': '保存实时数据 (CSV)',
    'file.clearLive': '清除实时数据',
    'file.clearLiveQuestion': '清除曲线图、统计数据和故障？此操作无法撤销。',
    'file.liveCleared': '实时数据已清除',
    'file.report': '问题报告',
    'file.reportHelp':
        '有什么不能正常工作时，供作者使用。它包含您的设置、适配器、浏览器和手机型号，也包括以前连接时的内容。得到它的每个人都能读取这些内容。',
    'file.saveReport': '保存问题报告',
    'file.eraseReport': '清除问题报告',
    'file.eraseReportQuestion':
        '清除问题报告？问题可能很难重现。此操作无法撤销。',
    'file.reportErased': '问题报告已清除',
    'file.saved': '已将 {name} 保存到您的下载文件夹',
    'file.savedChanges': '已保存 {name}，包含 {changes}。控制器没有改变。',
    'file.without': '以下内容无法使用，因此不在文件中：{fields}。',
    'file.unfinished': '尚未输入完成，因此不在文件中：{fields}。',
    'source.none': '还没有可保存的设置。',
    'source.controller': '当前显示：控制器，读取时间 {time}。',
    'source.expired':
        '当前显示：控制器，读取时间 {time}。此后它并非一直有应答，现在可能已不同。',
    'source.file': '当前显示：文件 {name}，而不是控制器。',
    'source.last':
        '当前显示：控制器，在断开连接之前于 {time} 读取。不是实时的。',

    // Saved settings and comparing
    'saved.title': '已保存的设置',
    'saved.link': '已保存的设置与比较',
    'saved.new': '以名称保存',
    'saved.name': '名称',
    'saved.note': '备注',
    'saved.save': '保存',
    'saved.done': '已保存：{name}',
    'saved.withChanges': '包含您的 {changes}。',
    'saved.without': '以下内容还无法使用，因此未包含：{fields}。',
    'saved.noName': '请输入名称。',
    'saved.nameTaken': '此名称已被使用。',
    'saved.failed': '无法存储。浏览器没有足够空间或不允许存储。',
    'saved.unreadable':
        '此处存储的内容已损坏或来自更新版本的 Revvia。不会更改这些内容。',
    'saved.gone': '这些设置已在另一个标签页中删除。',
    'saved.list': '保存在此浏览器中',
    'saved.none': '尚未保存任何内容。',
    'saved.help': '清除此页面的数据会删除它们。重要的设置请同时保存为文件。',
    'saved.rename': '重命名',
    'saved.renameLabel': '重命名：{name}',
    'saved.delete': '删除',
    'saved.deleteQuestion': '要删除这些已保存的设置吗？此操作无法撤销。',
    'saved.sameAsController': '与控制器相同',
    'saved.different': '与控制器的不同项：{count}',
    'saved.same': '控制器的设置与以下相同：{name}。',
    'saved.differentFrom': '控制器中与“{name}”不同的设置：{count}。',
    'saved.compare': '比较',
    'saved.compareLabel': '比较：{name}',
    'saved.compareHelp': '要比较，请保存设置、打开文件或读取控制器。',
    'saved.controller': '控制器，读取时间 {time}',
    'saved.file': '文件：{name}',
    'saved.backup': '备份：{name}',
    'saved.count': '不同项：{count}',
    'saved.noDifference': '没有不同',
    'saved.ignored': '未比较，因为控制器会自行更改它们：字节 {bytes}。',
    'saved.unknownData': '含义未知的数据',
    'saved.byte': '字节 {number}',

    // Problems. The code of the problem is added to these.
    'problem.unknown': '出了问题。详细信息：',
    'problem.alreadyConnected': '另一个连接仍处于打开状态。请先断开它。',
    'problem.blocked':
        '浏览器阻止了适配器。请检查此页面的权限，然后重新加载页面。',
    'problem.bluetoothUnavailable':
        '无法使用蓝牙。请打开蓝牙，并允许浏览器使用它。',
    'problem.bluetoothUnreachable':
        '适配器没有响应。请检查它的供电，靠近一些，并将它与其他设备断开。',
    'problem.bluetoothLost': '蓝牙连接已丢失。请靠近一些，然后重新连接。',
    'problem.notAnAdapter': '该设备不是串口适配器。请重新连接，并选择另一个。',
    'problem.adapterUnsupported':
        '此蓝牙适配器尚不受支持。请在“文件”标签页上保存问题报告，并发送给作者。',
    'problem.bridgeBusFailed':
        'CAN 总线上的错误太多，因此没有发送任何内容。请检查插头和电线，然后断开并重新连接。',
    'problem.bridgeForSettings':
        '此适配器已为设置而连接。请先在“连接”页面上断开它，然后重新开始录制。',
    'problem.bridgeInUse':
        '另一部手机、另一台电脑或另一个程序正在通过蓝牙或 USB 使用此适配器。请先在那里断开它，然后重试。',
    'problem.bridgeIncomplete':
        '并非所有设置都到达了控制器，因此它没有存储任何内容。',
    'problem.bridgeNoUsb':
        '通过 USB 没有收到应答。这需要软件版本为 2.2 或更高的 Revvia CAN Bridge。如果它的版本较旧，请安装最新的软件，或通过蓝牙连接它。',
    'problem.bridgeNotRestarted':
        '适配器没有重启控制器。请关闭车辆电源，然后重新打开。',
    'problem.bridgeNotSent': '适配器没有写入任何内容。请检查设置，然后重试。',
    'problem.bridgeReadFirst':
        '此适配器只有在读取控制器的设置之后，才会写入该控制器。',
    'problem.bridgeRecords':
        '此适配器目前正在录制。请先在“CAN 录制”页面上停止录制，然后重新连接。',
    'problem.bridgeRefused': '控制器拒绝了这些设置，没有存储任何内容。',
    'problem.bridgeSilent':
        '适配器在 CAN 总线上没有听到任何内容。请打开车辆电源，检查插头，然后重新连接。',
    'problem.bridgeSmallPackets':
        '蓝牙在这里只发送小数据包，而设置需要更大的数据包。请断开并重新连接。如果没有帮助，请使用另一部手机或另一台电脑。',
    'problem.bridgeTooOld':
        '此 Revvia CAN Bridge 上的软件太旧，无法用于此功能。请安装最新的软件。',
    'problem.bridgeUnreachable':
        '适配器没有响应。请检查它的供电，靠近一些，并将它与其他设备断开。它忘记了本设备吗？如果是，请在本设备的蓝牙设置中移除“Revvia CAN Bridge”，按住适配器的大按钮 3 秒，直到它闪烁青色，然后在 60 秒内重新连接。',
    'problem.bridgeUnsupported': '此适配器不能执行此操作。',
    'problem.cableLost':
        '与适配器的连接已丢失。请检查 USB 插头，然后重新连接。',
    'problem.cableOpen':
        '适配器没有打开。请关闭使用它的其他程序和页面，或重新插入它。',
    'problem.cableUnsupported':
        '此 USB 设备无法以这种方式工作。请尝试另一种 USB 方式，或另一个适配器。',
    'problem.sendStuck': '适配器停止接收数据。请重新连接。',
    'problem.sendFailed': '向适配器发送数据失败。请重新连接。',
    'problem.notPaired':
        '适配器不认识本设备。如果本设备的蓝牙设置中有“Revvia CAN Bridge”，请先在那里移除它。然后按住适配器的大按钮 3 秒，直到它闪烁青色，在 60 秒内重新开始，并允许配对。如果指示灯变为绿色常亮，但本设备没有连接，则说明配对的是另一台设备：请按住按钮 10 秒，让适配器忘记所有设备，然后重新配对。',
    'problem.notListening':
        '适配器目前不是只在监听，因此不会录制任何内容。如果另一个标签页或程序正在使用它，请先在那里断开它，然后重新开始。否则，请将它与车辆断开。',
    'problem.notRecordingAdapter':
        '该设备不是装有 Revvia CAN Bridge 软件的 CAN 适配器。请选择另一个。',
    'problem.adapterFormat':
        '适配器的软件与此版本的 Revvia 不匹配。请更新两者。',
    'problem.adapterSettings':
        '适配器没有接受设置。请在车辆停好时将适配器关闭再打开，然后重新开始。',
    'problem.adapterChanged':
        '另一个页面或程序更改了适配器的设置，因此录制已结束。到那时为止的所有内容都已存储。请关闭那个页面或程序，然后重新开始。',
    'problem.adapterInUse':
        'Revvia 的另一个标签页正在使用适配器。请先停止它的录制。',
    'problem.usbAccess':
        'USB 适配器没有打开。请关闭使用它的其他程序和页面，或重新插入它。对于 Linux，请参阅“如何开始使用？”。',
    'problem.usbBusy':
        '另一个程序或驱动程序正在使用 USB 适配器，例如 Linux 上的 gs_usb。请参阅“如何开始使用？”。',
    'problem.usbUnknown':
        '这不是装有 candleLight 软件 (gs_usb) 的 CAN 适配器。如果它是串口，请选择另一种 USB 适配器。',
    'problem.usbNotSilent':
        '此 USB 适配器无法只监听，因此不使用它。它的软件可能太旧。',
    'problem.usbBitRate': '此 USB 适配器没有这个速率。请选择另一个速率。',
    'problem.serialAccess':
        'USB 适配器没有打开。请关闭使用它的其他程序和页面，或在插入后等待一分钟。对于 Linux，请参阅“如何开始使用？”。',
    'problem.serialNotSilent':
        '未使用，因为此 USB 适配器可能不只是监听，并且可能会干扰 CAN 总线。有关其他软件，请参阅“如何开始使用？”。',
    'problem.serialUnknown':
        '此 USB 设备的应答不像 CAN 适配器。请重新插入，或选择另一种。',
    'problem.usbSetup': 'USB 适配器没有接受设置。请重新插入并重试。',
    'problem.usbLost':
        '与 USB 适配器的连接已丢失，因此录制已结束。到那时为止的所有内容都已存储。请将适配器从电脑上拔下，因为它可能仍在 CAN 总线上活动。然后开始新的录制。',
    'problem.usbUnplugged':
        '在录制开始之前，与 USB 适配器的连接已丢失。请重新插入并重试。',
    'problem.storageFull':
        '本设备已满。之前存储的内容仍然存在。请把您的录制和行程保存为文件，然后在这里删除它们。',
    'problem.storageFailed':
        '浏览器无法存储或读取此内容，也许是因为隐私窗口或设备已满。之前存储的内容仍然存在。',
    'problem.recordingDeleted':
        '此内容已不在本设备上。也许另一个标签页删除了它。',
    'problem.rideFile':
        '这不是 Revvia 的行程文件，或者它已被更改或损坏。没有存储任何内容。',
    'problem.rideFileSize': '此文件太大，不可能是行程文件。',
    'problem.rideOpening':
        '在打开此行程的过程中，另一个标签页删除了它。没有存储任何内容。请重新打开文件。',
    'problem.rideVersion': '此行程文件来自另一个版本的 Revvia。请更新应用。',
    'problem.disconnected': '与控制器的连接已结束。',
    'problem.writeOffline': '没有与控制器的连接。',
    'problem.writeNoRead': '控制器没有发送其设置。请检查连接，然后重试。',
    'problem.writeReadsDiffer': '两次读取的设置不相同。请检查插头，然后重试。',
    'problem.writeChanged':
        '控制器的设置与屏幕上的设置不同，或者它是另一个控制器。请重新查看列表。',
    'problem.writeNoLive': '控制器没有说明电机是否静止。请重试。',
    'problem.writeMixed':
        '上次写入没有得到确认，因此设置可能新旧混合。没有发送任何内容。请先重启控制器。',
    'problem.writeMotor': '电机正在转动。请等待它静止，不要触碰油门。',
    'problem.writeFault':
        '控制器报告了新的故障：涉及控制器本身、其存储器或电机飞车。请将车辆电源关闭再打开。如果故障仍然存在，此页面会询问您是否仍要写入。',
    'problem.writeFactory':
        '没有发送任何内容。这些设置可能会启动不存储任何设置的工厂模式，而您没有针对这些确切的值进行确认。请重新开始写入，并阅读警告。',
    'problem.writeNoBackup': '无法存储备份，也许是因为隐私窗口或设备已满。',
    'problem.writeSlept':
        '本设备进入了睡眠或速度太慢，因此已停止。请保持屏幕打开。',
    'problem.writeNotRead': '控制器没有发送其设置，或两次发送的内容不相同。',
    'problem.writeOnlyByHand':
        '自学习或工厂模式可能已开启。因此 Revvia 不会自行重启此控制器。',
    'problem.writeOtherTab':
        'Revvia 的另一个标签页正在写入。请转到那个标签页。',
    'problem.writeTabBusy':
        'Revvia 的另一个标签页一直在使用连接。请关闭所有其他标签页，然后重试。',
    'problem.writeAnswers':
        '控制器其实有应答，因此在没有备份的情况下，没有写入任何内容。请等待其设置，然后以正常方式写入。如果设置始终没有出现，请检查插头。',
    'problem.writeNoise':
        '没有写入任何内容。收到了一些内容，但没有完整的应答：连接不良，或适配器会重复发送的内容。请检查插头，或使用另一个适配器。',
    'problem.writeOther':
        '您说过这是另一个控制器。要进行比较，请连接写入过的那个控制器。',
    'problem.writeWhich': '请先说明这是不是之前写入过的控制器。',
    'problem.writeCompared':
        '已先对控制器进行比较，其中没有之前写入的内容。请在写入之前，在此页面上查看。',
    'problem.writeUnreadable':
        '存储的有关写入的部分数据无法读取，Revvia 不会覆盖它。请先用此页面上的按钮将它搁置。',
    'problem.fileSize':
        '对设置文件来说太大。请选择来自本软件或原版软件的 .ini 文件。',
    'problem.fileRead': '无法读取文件。请重新选择。',
    'problem.fileLine':
        '这不是设置文件。第 {line} 行不是 -128 到 255 之间的数字。',
    'problem.fileCount':
        '此设置文件不完整。它有 {count} 个数字，而应有 {expected} 个。',
    'problem.fileUnchanged': '没有更改任何内容。',
    'problem.readOnly': '此项不能更改。',
    'problem.notANumber': '请输入数字，小数使用小数点“.”。',
    'problem.notAnOption': '请从选项中选择一个。',
    'problem.notWhole': '请输入整数。',
    'problem.tooManyDecimals': '小数点后最多 {decimals} 位数字。',
    'problem.tooLow': '最小值为 {limit}。',
    'problem.tooHigh': '最大值为 {limit}。',

    // Tabs
    'tab.dashboard': '数据面板',
    'tab.basic': '基本',
    'tab.gears': '档位',
    'tab.motor': '电机',
    'tab.ports': '端口',
    'tab.file': '文件',
    'tab.dangerous': '危险',

    // Dashboard
    'dashboard.start': '开始',
    'dashboard.pause': '暂停',
    'dashboard.axes': '显示电机轴的值（无单位）',
    'dashboard.range': '曲线图的时间范围',
    'dashboard.all': '全部',
    'dashboard.period': '时间范围',
    'dashboard.lastMinutes': '最近 {minutes} 分钟',
    'dashboard.since': '自 {time} 起',
    'dashboard.highest': '最高',
    'dashboard.lowest': '最低',
    'dashboard.average': '平均',
    'dashboard.floating': '5 秒平均',
    'dashboard.ago': '{time}前',
    'dashboard.now': '现在',
    'dashboard.lastData': '最后的数据来自 {time}，不是实时的。',
    'dashboard.gear': '档位',
    'dashboard.status': '状态',
    'dashboard.legend':
        '曲线：5 秒平均值，周围是从最低值到最高值的范围。红色：超过设置中的限值，部件或电池可能会损坏。黄色：接近限值，功率可能已经降低。没有颜色时，表示限值未知或不接近限值。',
    'dashboard.historyNote':
        '保留到应用关闭为止。要保留更多，请在“行程”页面上录制行程，或在“文件”标签页上保存。',
    'dashboard.batteryLevelNote':
        '电池电量是电池自己在 CAN 总线上发送的值。在某些车辆上可能不正确。',
    'chart.danger': '红色区域',
    'chart.dangerReached': '它达到了红色区域。',
    'chart.warning': '黄色区域',
    'chart.warningReached': '它达到了黄色区域。',
    'chart.description':
        '{label}的曲线图：现在 {last}，最低 {lowest}，最高 {highest}。使用方向键读取数值。',

    // Faults that happened
    'faults.title': '出现过的故障',
    'faults.active': '目前存在，首次出现于 {first}',
    'faults.past': '首次出现于 {first}，最后出现于 {last}',
    'faults.none': '没有故障',
    'faults.noneThen': '当时没有故障',
    'faults.clear': '清除出现过的故障',

    'faults.clearQuestion':
        '清除此列表？仍然存在的故障会重新出现。控制器中的任何内容都不会改变。',
    'metric.rpm': '电机转速',
    'metric.power': '电池功率',
    'metric.current': '电池电流',
    'metric.voltage': '电池电压',
    'metric.batteryLevel': '电池电量',
    'metric.controllerTemp': '控制器温度',
    'metric.motorTemp': '电机温度',
    'metric.qCurrent': 'Q 轴电流',
    'metric.dCurrent': 'D 轴电流',
    'metric.qVoltage': 'Q 轴电压',
    'metric.dVoltage': 'D 轴电压',
    'gear.0': '低速',
    'gear.1': '中速',
    'gear.2': '高速',
    'gear.3': '运动',
    'status.0': '空闲',
    'status.1': '初始化',
    'status.2': '启动',
    'status.3': '运行',
    'status.4': '停止',
    'status.5': '刹车',
    'status.6': '等待',
    'status.7': '故障',
    'flag.reverse': '倒车',
    'flag.park': '驻车',
    'flag.brake': '刹车',
    'flag.lock': '防盗锁定',
    'flag.sideStand': '边撑',
    'flag.regen': '再生制动',

    // Faults, by bit
    'fault.0': '刹车已启动',
    'fault.1': '过流（硬件）',
    'fault.2': '欠压',
    'fault.3': '电机霍尔传感器错误',
    'fault.4': '过压',
    'fault.5': '控制器错误',
    'fault.6': '电机堵转',
    'fault.7': '油门错误',
    'fault.8': '飞车',
    'fault.9': '写入存储器：写入后到重启前属于正常现象',
    'fault.11': '电机转速过高',
    'fault.12': '电机过热',
    'fault.13': '过流（软件）',
    'fault.14': '油门失效',
    'fault.15': '电流传感器错误 1',
    'fault.16': '电流传感器错误 2',
    'fault.17': '刹车失效',
    'fault.18': '主继电器过早闭合或卡住',
    'fault.19': '驱动故障',
    'fault.20': 'MOSFET 上桥短路',
    'fault.21': '相线未连接',
    'fault.22': '相线短路',
    'fault.23': '控制器芯片失效',
    'fault.24': '预充电失败',
    'fault.27': '控制器过热',
    'fault.31': '电池电量为 0',
    'fault.unknown': '未知故障 {bit}',

    // What to check
    'faultHelp.1':
        '电流严重过高。请停车，关闭车辆电源，查看电机线是否损坏或相碰。',
    'faultHelp.2':
        '请给电池充电。如果电池已充满，请关闭车辆电源并查看电池的插头。',
    'faultHelp.3':
        '请关闭车辆电源。查看电机霍尔传感器的插头和细线是否进水或损坏。',
    'faultHelp.4':
        '电池充满时刹车可能会出现这种情况。否则请检查充电器和过压限值。',
    'faultHelp.5':
        '启动时电流传感器不在零位。请将车辆电源关闭再打开。如果故障再次出现，控制器可能需要维修。',
    'faultHelp.6': '请确认没有东西卡住电机或它所驱动的部件，并且刹车没有卡滞。',
    'faultHelp.7':
        '远程控制之后这是正常的。否则，是油门电压超出了限值。请松开油门，将车辆电源关闭再打开。如果故障再次出现，请关闭车辆电源并查看油门的插头。',
    'faultHelp.8': '电机在不该转动时转动了。请检查油门和电机设置。',
    'faultHelp.9':
        '写入或自学习后，在重启之前这是正常的。如果它仍然存在，也许存储的设置有问题。请将车辆电源关闭再打开，并比较设置。',
    'faultHelp.11':
        '电机的转速超过了控制器允许的范围。请松开油门，然后按下刹车，让车辆停下。如果故障仍然存在，请将车辆电源关闭再打开。如果故障再次出现，请降低车速行驶。在某些版本中，这也可能表示电机的电流不正确。如果低速时也出现此故障，请不要驾驶车辆。',
    'faultHelp.12':
        '请停车，让电机冷却。在固件 94 和 30 中，这是指电机。其他版本可能是指控制器，所以请查看两者的温度。',
    'faultHelp.13':
        '请更平缓地加速。如果故障再次出现，请关闭车辆电源并查看电机线。',
    'faultHelp.14':
        '油门没有正常的信号。请关闭车辆电源，查看油门的插头和电线。',
    'faultHelp.15':
        '控制器无法测量电流。请将车辆电源关闭再打开。如果故障再次出现，控制器可能需要维修。',
    'faultHelp.16':
        '控制器无法测量电流。请将车辆电源关闭再打开。如果故障再次出现，控制器可能需要维修。',
    'faultHelp.17':
        '控制器启动时，刹车处于制动状态。请松开刹车，并将车辆电源关闭再打开。如果故障再次出现，请检查刹车开关是否正常工作，并确认刹车没有一直处于制动状态。',
    'faultHelp.18':
        '主继电器应闭合之前，其后方已有电压。请关闭车辆电源，查看继电器的插头。继电器可能需要更换。',
    'faultHelp.19':
        '控制器中驱动电机的部分失效，或者电机或电机线失效。请关闭车辆电源，查看粗的电机线。如果它们看起来正常，请让人检查电机和控制器。',
    'faultHelp.20':
        '控制器中的功率管已失效，或电机线相碰。请关闭车辆电源，不要把它移动很远。控制器可能需要维修。',
    'faultHelp.21':
        '三根粗的电机线中有一根没有接通。请关闭车辆电源并查看它们。',
    'faultHelp.22':
        '粗的电机线互相接触或碰到其他金属，或者控制器失效。请关闭车辆电源并查看电线。',
    'faultHelp.23':
        '控制器内部有缺陷。请将车辆电源关闭再打开。如果故障再次出现，控制器需要维修。',
    'faultHelp.24':
        '通电时，控制器无法给其电容充电。请关闭车辆电源，查看电池和主继电器的插头。',
    'faultHelp.27':
        '请停车，让控制器冷却。在固件 94 和 30 中，这是指控制器。其他版本可能是指电机，所以请查看两者的温度。请确认空气能到达控制器。',
    'faultHelp.31':
        '电池报告电量已耗尽。请充电。如果电池已充满，请关闭车辆电源并查看它的插头。',
    'faultHelp.unknown':
        'Revvia 不认识此故障。请在“文件”标签页上保存问题报告，并发送给作者。',

    // Groups
    'group.battery': '电池电压',
    'group.current': '电流',
    'group.throttle': '油门电压',
    'group.start': '加速与起步',
    'group.device': '控制器',
    'group.gearSpeed': '各档位的速度',
    'group.gearCurrent': '各档位的电流',
    'group.gearSelection': '换档',
    'group.sportMode': '运动模式',
    'group.speedLimits': '限速与巡航',
    'group.hills': '坡道',
    'group.walkAssist': '移车助力',
    'group.motorProfile': '电机参数',
    'group.motorTuning': '电机调校',
    'group.phaseProtection': '相线电流保护',
    'group.temperature': '温度保护',
    'group.braking': '再生制动',
    'group.speedometer': '车速表',

    // Values
    'option.on': '开',
    'option.off': '关',
    'option.voltage.0': '48 V',
    'option.voltage.1': '60 V',
    'option.voltage.2': '72 V',
    'option.voltage.3': '84 V',
    'option.voltage.4': '96 V',
    'option.voltage.5': '108 V',
    'option.voltageLow': '低压',
    'option.voltageHigh': '高压',
    'option.model.5': 'EM-30S',
    'option.model.10': 'EM-50S',
    'option.model.20': 'EM-100S',
    'option.model.30': 'EM-150S',
    'option.model.40': 'EM-200S',
    'option.brand.0': '通用',
    'option.brand.1': '绿源 (Lvyuan)',
    'option.brand.2': '立马 (Lima)',
    'option.brand.3': '绿佳 (Lvjia)',
    'option.brand.4': '绿佳 (Lvjia-1)',
    'option.brand.5': 'Guangyang',
    'option.gearButton': '点动按钮',
    'option.gearSwitch': '三档拨动开关',
    'option.gear.high': '高速',
    'option.gear.mid': '中速',
    'option.gear.low': '低速',
    'option.motorSurface': '表贴式',
    'option.motorV': 'V 型',
    'option.forward': '正转',
    'option.reverse': '反转',
    'option.portMode.F': 'F',
    'option.portMode.U': 'U',
    'option.portMode.D': 'D',
    'option.input': '输入',
    'option.output': '输出',
    'option.speedometerHall': '霍尔信号',
    'option.speedometerOneLin': '一线通 (One-Lin)',

    // Settings and what they do
    'field.voltage': '电池额定电压',
    'fieldHelp.voltage':
        '标称电压。电池充满时更高。不要超过控制器的设计电压。下面的电压限值不会随之改变。',
    'field.overvoltage': '过压限值',
    'fieldHelp.overvoltage':
        '高于此值时，电机得不到动力。如果过低，电池充满时车辆可能无法行驶。请按您的电池设置。',
    'field.softUndervoltage': '软欠压限值',
    'fieldHelp.softUndervoltage':
        '低于此值时，功率逐渐下降，到欠压限值时降为零。各手册说应比该限值高 3 V。',
    'field.underVoltage': '欠压限值',
    'fieldHelp.underVoltage':
        '低于此值时，电机得不到动力。较高的值会让电池留有更多电量。请按您的电池设置。',
    'field.undervoltageVariation': '欠压回差',
    'fieldHelp.undervoltageVariation':
        '因欠压停止后，电压必须回升多少，车辆才能再次运转。各手册说是 1 V。',
    'field.voltageCalibration': '电压标定值',
    'fieldHelp.voltageCalibration':
        '校正测得的电池电压。错误的值可能会导致误报欠压或过压故障。没有单位。',
    'field.doubleVoltageDetection': '双电压检测',
    'fieldHelp.doubleVoltageDetection':
        '也允许使用高一个或低一个电压等级的电池。有一份手册说，还需要一个端口具有相应的功能。在固件 94、30 和 260S 中，另一种电压此时会得到错误的值，例如速度的值，因此请保持关闭。',
    'field.doubleVoltageDetectHigh': '双电压默认值',
    'fieldHelp.doubleVoltageDetectHigh': '额定电压是两者中较低的还是较高的。',
    'field.busCurrentLimit': '充电电流限值',
    'fieldHelp.busCurrentLimit':
        '电机制动时给电池充电的最大电流。最多为电池允许的值。并非每种电池都能通过刹车充电，因此请询问其制造商。在某个固件版本中，如果“运动模式有时间限制”已开启，行驶时的电池电流会在一段时间后降到此值。',
    'field.phaseCurrentMax': '相线电流限值',
    'fieldHelp.phaseCurrentMax':
        '流向电机的电流，它产生扭矩。较高的值加速更强，发热更多。最高值取决于型号。没有单位。',
    'field.currentCalibration': '电流标定值',
    'fieldHelp.currentCalibration': '校正测得的电池电流。没有单位。',
    'field.throttleLowProtect': '低保护值',
    'fieldHelp.throttleLowProtect':
        '低于此值即为油门故障，例如断线。必须低于油门松开时的电压。',
    'field.throttleStart': '起始电压',
    'fieldHelp.throttleStart':
        '高于此值时，电机启动。必须高于油门松开时的电压。如果高出很多，油门的开始一段不起作用。',
    'field.throttleEnd': '油门到底电压',
    'fieldHelp.throttleEnd':
        '从这个电压起输出全部功率。如果您的油门始终达不到它，您就永远得不到全部功率。',
    'field.throttleHighProtect': '高保护值',
    'fieldHelp.throttleHighProtect':
        '高于此值即为油门故障，例如短路。必须高于油门开到底时的电压，并低于它的 5 V 供电电压。',
    'field.startingTorque': '起始扭矩',
    'fieldHelp.startingTorque':
        '仅用于带变速箱的电机：起步时消除齿轮之间的间隙。通常为 0。',
    'field.torqueSmoothingFactor': '结合扭矩',
    'fieldHelp.torqueSmoothingFactor':
        '仅用于带变速箱的电机：让齿轮平顺结合，没有冲击。较高的值会延迟全部扭矩。0 为关闭。',
    'field.rateOfRise': '上升斜率',
    'fieldHelp.rateOfRise': '打开油门时，功率跟随的快慢。值越高越快。',
    'field.rateOfDecline': '下降斜率',
    'fieldHelp.rateOfDecline': '松开油门时，功率下降的快慢。值越高越快。',
    'field.softStart': '软启动',
    'fieldHelp.softStart': '从静止状态平缓加速。',
    'field.softStartGrade': '软启动级别',
    'fieldHelp.softStartGrade': '手册说，较高的值在起步时功率更大。',
    'field.secureBoot': '安全启动',
    'fieldHelp.secureBoot':
        '必须先操作安全开关，车辆才能运转。如果没有这样的开关，车辆可能完全无法运转。原版软件称之为“Secure boot”（安全启动）。',
    'field.model': '产品型号',
    'fieldHelp.model':
        '由控制器报告，可能与标签不一致。蓝色 USB 转 CAN 适配器对每个控制器都显示 EM-100S (20)。',
    'field.brand': '厂家品牌',
    'fieldHelp.brand': '车辆制造商。大多数编号的作用未知。',
    'field.softwareVersion': '固件版本',
    'fieldHelp.softwareVersion':
        '不同的版本可能报告相同的编号。蓝色 USB 转 CAN 适配器对每个控制器都显示 2.32。',
    'field.hardwareVersion': '硬件版本',

    'fieldHelp.hardwareVersion':
        '可能不准确。蓝色 USB 转 CAN 适配器对每个控制器都显示 1.13。',
    'field.maxRpmGear1': '低速档速度',
    'fieldHelp.maxRpmGear1':
        '低速档的最高电机转速，为“下坡电刹车速度”的百分比。只有在下坡电刹车辅助开启时才有效。',
    'field.maxRpmGear2': '中速档速度',
    'fieldHelp.maxRpmGear2':
        '中速档的最高电机转速，为“下坡电刹车速度”的百分比。只有在下坡电刹车辅助开启时才有效。',
    'field.maxRpmGear3': '高速档速度',
    'fieldHelp.maxRpmGear3':
        '高速档的最高电机转速，为“下坡电刹车速度”的百分比。只有在下坡电刹车辅助开启时才有效。',
    'field.gear1AmpMax': '低速档电流',
    'fieldHelp.gear1AmpMax': '最大电池电流的百分比。值越低，功率越小。',
    'field.gear2AmpMax': '中速档电流',
    'fieldHelp.gear2AmpMax': '最大电池电流的百分比。值越低，功率越小。',
    'field.gearChangingSwitch': '换档方式',
    'fieldHelp.gearChangingSwitch':
        '用于切换到下一档的按钮，或每个档位各有一个位置的开关。端口的功能必须与此匹配。',
    'field.defaultGear': '默认档位',
    'fieldHelp.defaultGear': '仅在用按钮换档时使用。',
    'field.sportCurrentLimit': '运动模式限流',
    'fieldHelp.sportCurrentLimit':
        '所有档位的最大电池电流。低速档和中速档得到它的一个百分比。较高的值功率更大，发热更多。',
    'field.fluxWeakening': '运动模式弱磁值',
    'fieldHelp.fluxWeakening':
        '让电机转得更快，但扭矩更小。较旧的版本只在运动模式下使用此项，较新的版本在每个档位都使用。各手册给出的最高值为 3000、4000 和 5000。安全的值取决于电机。',
    'field.sportModeTimeLimit': '运动模式有时间限制',
    'fieldHelp.sportModeTimeLimit':
        '只在下面的时间内允许运动模式的大电流，以防过热。原版软件称之为“Automatic logout”（自动退出）。',
    'field.sportModeDuration': '运动模式持续时间',
    'fieldHelp.sportModeDuration':
        '运动模式的最长时间。在某个固件版本中，是任何档位中大电流的最长时间。',
    'field.sportModeRecoveryTime': '运动模式恢复时间',
    'fieldHelp.sportModeRecoveryTime':
        '此后到运动模式再次可用的等待时间。在某个固件版本中，是到任何档位中的大电流再次可用的等待时间。',
    'field.speedLimiter': '限速',
    'fieldHelp.speedLimiter':
        '把速度限制在下面的百分比。也可以是某个端口的功能。Votol 说，此项开启时无法换档。',
    'field.speedLimit': '限速比例',
    'fieldHelp.speedLimit': '最高速度的百分比。',
    'field.reverseSpeedMax': '倒车限速',
    'fieldHelp.reverseSpeedMax': '最高速度的百分比。',
    'field.cruiseControl': '巡航',
    'fieldHelp.cruiseControl':
        '不用油门即可保持速度。刹车或您做的任何其他操作都会结束巡航。需要一个具有巡航功能的端口。',
    'field.hillDescentControlHDC': '下坡电刹车辅助 (HDC)',
    'fieldHelp.hillDescentControlHDC':
        '把电机限制在下面的速度，超过时会制动。其他速度限值只有在此项开启时才有效。较新的 Votol 程序称之为“Constant speed”（定速）。',
    'field.hillDescentControlSpeed': '下坡电刹车速度',
    'fieldHelp.hillDescentControlSpeed':
        '最高电机转速。超过时，下坡电刹车辅助会制动。档位、限速、倒车和移车助力的限值都是它的百分比。',
    'field.hillHoldControlHHC': '坡道驻车辅助 (HHC)',
    'fieldHelp.hillHoldControlHHC':
        '在坡上起步时，防止车辆后溜一段时间。它会使控制器发热。有一份手册说它用于三轮车。',
    'field.movingVehicleBooster': '移车助力',
    'fieldHelp.movingVehicleBooster':
        '您推车时，电机提供助力。原版软件称之为“Moving vehicle booster”（移车助力）。',
    'field.movingVehicleBoosterSpeed': '移车助力限速',
    'fieldHelp.movingVehicleBoosterSpeed':
        '最高电机转速的百分比。各手册说应为步行速度，最高 3 km/h。',
    'field.movingVehicleBoosterTorque': '移车助力扭矩',

    'fieldHelp.movingVehicleBoosterTorque': '电机助力的强度。没有单位。',
    'field.motorVType': '电机类型',
    'fieldHelp.motorVType':
        '磁铁在转子中的位置：在表面（轮毂电机通常如此），或在内部呈 V 形（中置电机通常如此）。',
    'field.polePairs': '电机极对数',
    'fieldHelp.polePairs':
        '电机中磁极的对数。请询问电机制造商。错误的数值会导致速度错误。',
    'field.hallShiftAngle': '霍尔相移角',
    'fieldHelp.hallShiftAngle':
        '位置传感器（霍尔传感器）在电机中的布置方式。各手册说，轮毂电机通常为 -60。',
    'field.exchangeHallYellowBlue': '霍尔黄蓝对调',
    'fieldHelp.exchangeHallYellowBlue':
        '相当于对调这两根细的传感器线，以便与电机匹配。',
    'field.exchangePhaseBlueGreen': '相线蓝绿对调',
    'fieldHelp.exchangePhaseBlueGreen':
        '相当于对调这两根粗的电机线，以便与电机匹配。',
    'field.motorRotationReversed': '电机方向',
    'fieldHelp.motorRotationReversed':
        '向前行驶时电机的转动方向。取决于电机的安装方式。',
    'field.motorKP': '电流控制 KP',
    'fieldHelp.motorKP':
        '控制器校正电机电流的强度。电机噪音大时请降低此值。有一份手册说不要更改它。在较旧的版本中，这是高速档的弱磁值。',
    'field.fluxWeakeningKI': '电流控制 KI',
    'fieldHelp.fluxWeakeningKI':
        '校正电机电流中持续存在的误差。如果电机在高速时抖动，每次只更改 50：有两份手册是调高，有一份是调低。原版软件称之为“Flux-Weakening Value”（弱磁值）。',
    'field.weakFluxCalibration': '弱磁系数',
    'fieldHelp.weakFluxCalibration':
        '在弱磁使电机转得更快时，微调电机轴。手册是在查看电机轴的值的同时进行调整，并认为没有必要更改它。',
    'field.fluxCompensation': '弱磁补偿系数',
    'fieldHelp.fluxCompensation':
        '分配电机电流，以获得最大扭矩 (MTPA)。对于轮毂电机，各手册说是 15，或 10 到 20。中置电机需要更高的值。',
    'field.overModulation': '过调制 (KD)',
    'fieldHelp.overModulation':
        '用同样的电压获得稍高的速度。有一份手册说轮毂电机为 0 到 14，中置电机为 10 到 20，另一份说不要更改它。',
    'field.damping': '阻尼',
    'fieldHelp.damping':
        '防止电机自行转动。如果过高，电机会停得太快，并且静止时噪音大。手册说是 10 到 30。其他版本把此项用于牵引力控制，数值要高得多。',
    'field.startPhaseCurrent': '起步相线电流',
    'fieldHelp.startPhaseCurrent':
        '开始加速时的相线电流限值。值越高，起步越强。在较旧的版本中，这是中速档的弱磁值。',
    'field.phaseLimitCurrent': '降低后的相线电流',
    'fieldHelp.phaseLimitCurrent':
        '始终允许的相线电流。只有在下面的保护时间内才允许更大的电流。',
    'field.phaseLimitTime': '保护时间',
    'fieldHelp.phaseLimitTime':
        '允许超过降低后的相线电流多长时间，以保护电容。没有单位。',
    'field.motorHighTemp': '电机：开始降低功率',
    'fieldHelp.motorHighTemp':
        '从这个温度起，功率下降。需要一个端口具有正确的电机温度传感器功能。',
    'field.motorOverTemp': '电机：停止',
    'fieldHelp.motorOverTemp':
        '从这个温度起，电机得不到动力。请设在另外两个温度之间。需要一个端口具有正确的电机温度传感器功能。',
    'field.motorMaxTemp': '电机：功率降低的终点',
    'fieldHelp.motorMaxTemp':
        '功率本应在此温度降为零，但电机在上面的温度就已停止。较低的值会使功率下降得更快。Votol 说应比上面的温度高 10 °C (18 °F)。需要一个端口具有正确的电机温度传感器功能。',
    'field.controllerTempLimit': '控制器：开始降低功率',
    'fieldHelp.controllerTempLimit':
        '从这个温度起，功率下降，再高约 20 °C (36 °F) 时停止。某个固件版本会用 120 °C 代替低于 51 °C 或高于 199 °C 的值。有些版本不使用此项，或把它用于其他用途。',
    'field.regenerativeBrakingEBS': '再生制动 (EBS)',
    'fieldHelp.regenerativeBrakingEBS':
        '电机制动并给电池充电的强度。过高时，车轮在湿滑路面上可能会打滑。各手册说两轮车为 8 到 20 %，三轮或四轮车为 20 到 30 %。0 为关闭，用于不能以这种方式充电的电池。',
    'field.lowBrake': '低刹',
    'fieldHelp.lowBrake':
        '接地的刹车开关。其他版本称之为“Motor noise reduction”（电机降噪），并说开启时要把“弱磁系数”调高 25，否则电机在高速时会转得过快。',
    'field.speedometerOutputOneLin': '车速表信号',
    'fieldHelp.speedometerOutputOneLin':
        '仪表所需的信号。端口的功能必须与此匹配。',
    'field.speedometerAdjustment': '车速表校正',
    'fieldHelp.speedometerAdjustment':
        '校正仪表，而不是车辆的速度。在某个固件版本中，9428 表示不校正。否则：实际速度除以显示速度，乘以 64，四舍五入取整，再乘以 256。有些版本不使用此项，或把它用于其他用途。这时请不要更改它。',

    // Ports
    'portPart.Fud': '变体',
    'portPartHelp.Fud':
        '原版软件只称它们为 F、U 和 D。对于霍尔车速表输出，F 用于数字，U 用于速度。',
    'portPart.Io': '方向',
    'portPartHelp.Io':
        '控制器是读取此引脚（开关），还是驱动它（灯）。必须与功能匹配。',
    'portPart.La': '另一种有效电平',
    'portPartHelp.La': '反转使功能开启的电压。在原版软件中为 LA。',
    'portPart.Program': '功能',
    'portPartHelp.Program':
        '必须与所连接的部件以及该功能的其他设置匹配。在这里选择 CAN ID 可能会使程序无法连接到控制器。',
    'portPart.Sw': '点动',
    'portPartHelp.Sw': '用于会自动弹回的按钮，而不是开关。在原版软件中为 SW。',
    'portPartOriginal.Fud': 'Page 5, F/U/D',
    'portPartOriginal.Io': 'Page 5, IO',
    'portPartOriginal.La': 'Page 5, LA',
    'portPartOriginal.Program': 'Page 5, {number}: {name}',
    'portPartOriginal.Sw': 'Page 5, SW',
    'ports.activeLevel': '另一种有效电平 (LA)',
    'ports.input': '输入',
    'ports.momentary': '点动 (SW)',
    'ports.nothing.94': '在固件 94 中不起任何作用。',
    'ports.nothing.30': '在固件 30 中不起任何作用。',
    'ports.nothing.both': '在固件 94 和 30 中不起任何作用。',
    'ports.output': '输出 (IO)',
    'ports.unknown': '未知功能',
    'ports.unknownGroup': '未知功能',
    'ports.variant': '变体 {mode}',
    'portFunction.0': '未使用',
    'portFunction.1': '低速开关',
    'portFunction.2': '低速档指示灯',
    'portFunction.3': '中速档指示灯',
    'portFunction.4': '高速档指示灯',
    'portFunction.5': '高速开关',
    'portFunction.6': '换档按钮',
    'portFunction.7': '防盗',
    'portFunction.8': '跛行模式',
    'portFunction.9': '倒车',
    'portFunction.10': '一线通仪表',
    'portFunction.11': '边撑',
    'portFunction.12': '霍尔车速表输出',
    'portFunction.13': '软启动',
    'portFunction.14': '巡航按钮',
    'portFunction.15': '刹车，高电平有效',
    'portFunction.16': '驻车',
    'portFunction.17': '运动模式',
    'portFunction.19': '紧急停止（某些版本中为安全启动）',
    'portFunction.23': '限速',
    'portFunction.24': '电子刹车开或关',
    'portFunction.25': '巡航和跛行模式',
    'portFunction.26': '换档和跛行模式',
    'portFunction.27': '刹车，低电平有效',
    'portFunction.29': '驻车和跛行模式',
    'portFunction.30': '按住时倒车',
    'portFunction.31': '关闭下坡电刹车辅助',
    'portFunction.32': '电压选择',
    'portFunction.33': '自动巡航',
    'portFunction.34': '前进按钮',
    'portFunction.35': '倒车按钮',
    'portFunction.36': '电子刹车控制',
    'portFunction.37': 'KTY83-122 电机温度传感器',
    'portFunction.38': '预充电',
    'portFunction.39': '主继电器',
    'portFunction.46': '两档',
    'portFunction.47': '四档',
    'portFunction.49': '油门使能',
    'portFunction.50': '滑行使能',
    'portFunction.51': 'KTY84-150 电机温度传感器',
    'portFunction.52': 'MF52-103 (B3380) 电机温度传感器',
    'portFunction.53': '升档',
    'portFunction.54': '降档',
    'portFunction.55': '驻车，可能会自行进入或退出',
    'portFunction.56': '铅酸或锂电池',
    'portFunction.58': '巡航和倒车',
    'portFunction.60': '座垫开关',
    'portFunction.61': '风扇',
    'portFunction.65': '关闭牵引力控制',
    // Only names in the original software say what these do, except for
    // self-learning, which has a manual. Some versions have them in Chinese,
    // and those don't always agree with the others.
    'portFunction.21': '自学习，电机可能会转动',
    'portFunction.40': '刹车，高电平有效 (plus)',
    'portFunction.41': '刹车，低电平有效 (plus)',
    'portFunction.42': '电机方向（某些版本中为 +180°）',
    'portFunction.44': '电机方向（120，某些版本中为 120N）',
    'portFunction.45': '电机方向（60，某些版本中为 120P）',
    'portFunction.57': '驻车保持检测',
    'portFunction.63': '通过 CAN 的油门信号',
    'portFunction.64': '驻车、倒车、巡航和跛行模式',
    'portFunction.66': '驻车、倒车、换档和跛行模式',
    'portFunction.67': '钥匙联锁',
    // Their names say little. These are what firmware 94 does.
    'portFunction.18': '制动和油门选项',
    'portFunction.43': '低速开关，与高速开关配合',
    'portFunction.62': '电磁刹车（某些版本中为指示灯或油门）',
    'portFunction.70': '长按进入倒车',
    'portFunction.118': '两个控制器的限滑',
    'portFunction.119': '柔和油门',
    // The CAN ID of the controller
    'portFunction.120': 'CAN ID H',
    'portFunction.121': 'CAN ID G',
    'portFunction.122': 'CAN ID F',
    'portFunction.123': 'CAN ID E',
    'portFunction.124': 'CAN ID D',
    'portFunction.125': 'CAN ID C',
    'portFunction.126': 'CAN ID B',
    'portFunction.127': 'CAN ID A',
    'portFunctionHelp.6':
        '在固件 94、260S、EM100GT 和 FD 中，如果另一个端口有可以倒车的功能，例如“倒车”，在车辆几乎静止时按住此按钮也会开启倒车。此按钮可能无法结束倒车。关闭车辆电源可以结束倒车。',
    'portFunctionHelp.18':
        '在固件 94 和 30 中，此端口的选项会改变车辆的行驶方式，其引脚不被使用。“点动”：松开油门时电机制动，强度由“再生制动 (EBS)”决定。“另一种有效电平”：油门部分打开时，电机转得越快，动力越小。两者都开启时，电机在油门打开时也可能制动。如果多个端口有此功能或 CAN ID，则只有其中一个有效。',
    'portFunctionHelp.30':
        '在固件 30 和许多其他版本中，此功能开启时，车辆会在不使用油门的情况下自行倒车。在固件 94、260S 和其他一些版本中，此功能开启时油门没有作用，之后可能也没有作用，直到车辆电源关闭。在这些版本中，车辆也可能自行行驶。',
    'portFunctionHelp.43':
        '在固件 94 和 30 中：仅此项开启时为低速，仅另一个端口的“高速开关”开启时为运动模式，其他情况为中速。',
    'portFunctionHelp.52':
        '在固件 94 和 30 中，控制器不会用此功能测量电机温度。它始终显示 25 °C，并且不会保护电机免于过热。其他版本可能会使用此功能。',
    'portFunctionHelp.62':
        '在固件 94 中，车辆静止且油门松开时，此刹车保持制动。它始终使用控制器的同一个引脚，而不是此端口。发生任何故障后，即使在行驶中刹车也会启动，并一直保持到车辆电源关闭。',
    'portFunctionHelp.70':
        '在固件 94 和 260S 中，在车辆几乎静止时按住按钮会开启倒车，短按会结束倒车。另一个端口需要有可以倒车的功能，例如“巡航和跛行模式”。',
    'portFunctionHelp.118':
        '在固件 94 中，此功能用于通过 CAN 相互连接的两个控制器。只有一个时，它可能会使电机保持很低的转速。',
    'portFunctionHelp.119':
        '在固件 94 中，除运动模式外，油门小幅动作的响应会更柔和。',

    // Dangerous
    'dangerous.intro': '这些功能可能会使车辆移动，或使控制器停止工作。',
    'dangerous.canId': 'CAN ID',
    'dangerous.canIdHelp':
        '由“端口”标签页上的端口 PD15 选择，用“CAN ID A”到“CAN ID H”。大多数程序只能连接到使用 A 的控制器。Revvia 用“重试”可以找到其他的。',
    'dangerous.canIdNone': '没有端口选择 CAN ID，因此很可能是默认值 (A)。',
    'dangerous.canIdPort': '由端口 {name} 选择',
    'dangerous.restart': '重启',
    'dangerous.restartHelp': '这会切断驱动几秒钟。它也会清除已经消失的故障。',
    'dangerous.restartLearning':
        '⚠ 自学习可能已开启。这样的话，下次启动时，电机可能会自行转动。',
    'dangerous.restartSilent':
        '控制器没有应答，所以 Revvia 看不到电机是否在转动。重启会切断驱动。',
    'dangerous.remote': '远程控制',
    'dangerous.firmware': '固件刷写',

    // Firmware
    'firmware.title': '固件刷写',
    'firmware.open': '打开固件刷写',
    'firmware.dangerTitle': '这可能会使车辆无法使用',
    'firmware.dangerFile':
        '只能使用专门用于此控制器的文件。错误的文件可能会使控制器无法再使用。',
    'firmware.dangerFail': '如果刷写失败，在另一次刷写成功之前，车辆无法行驶。',
    'firmware.dangerReady': '请给电池充好电，拔下充电器，并停好车辆。',
    'firmware.needAdapter':
        '请先用 Revvia CAN Bridge、USB CAN 适配器或蓝色 USB 适配器连接。',
    'firmware.silent': '控制器没有应答。只有在之前刷写失败过的情况下才继续。',
    'firmware.waiting': '正在等待控制器应答。',
    'firmware.choose': '选择文件',
    'firmware.known': '用于“{controller}”的版本 {version}',
    'firmware.unknown': '未知固件。文件没有损坏。',
    'firmware.unknownQuestion': 'Revvia 不认识此文件。您确定它用于此控制器吗？',
    'firmware.silentQuestion':
        'Revvia 无法检查连接的是什么。它是带黑色胶带的蓝色适配器吗？文件是用于此控制器的吗？',
    'firmware.silentQuestionDirect':
        'Revvia 无法检查连接的是什么。文件是用于此控制器的吗？',
    'firmware.start': '刷写到控制器',
    'firmware.phase.reading': '正在读取设置',
    'firmware.phase.storing': '正在将文件发送到适配器',
    'firmware.phase.installing':
        '适配器正在更新控制器。大约需要 15 秒。不要拔下或关闭任何东西。',
    'firmware.phase.sending':
        '正在将文件发送到控制器。不要拔下或关闭任何东西。',
    'firmware.phase.checking':
        '正在等待控制器，最多一分钟。不要拔下或关闭任何东西。',
    'firmware.result.cancelled': '已取消。控制器没有被更改。',
    'firmware.result.notStarted': '没有向控制器刷写任何内容。',
    'firmware.result.same': '控制器有应答，其设置与之前相同。',
    'firmware.result.different':
        '控制器有应答，但某些设置不同。之前的设置在刚刚保存的文件中。',
    'firmware.result.answers': '控制器又有应答了。',
    'firmware.result.silent': '控制器没有应答。',
    'firmware.result.interrupted':
        '刷写没有完成。控制器现在可能没有可用的固件。',
    'firmware.confirmed': '控制器已确认新固件。',
    'firmware.signals':
        '只有适配器知道更新的结果。两声短促的蜂鸣和绿灯：成功。三声蜂鸣和闪烁的红灯：失败，请再次刷写该文件。',
    'firmware.retry':
        '首先让一切保持原样，直到适配器蜂鸣三声，或等待 2 分钟。它可能还在工作。然后关闭车辆电源，30 秒后再打开。拔下适配器，重新插入，然后连接。如果控制器没有应答，请再次刷写同一个文件。',
    'firmware.retryDirect':
        '如果连接已断开，请重新连接。然后再次刷写同一个文件。如果控制器没有请求该文件，请让适配器保持插入状态，关闭车辆电源，30 秒后再打开。然后再次刷写该文件。如果 Revvia 无法连接，请关闭车辆电源，开始连接，并在 Revvia 提示时打开车辆电源。',
    'firmware.again': '返回',
    'problem.firmwareFile':
        '这不是用于带 CAN 总线的控制器的固件，或者文件已损坏。',
    'problem.firmwareChannel':
        '控制器使用了另一个 CAN 通道。请先把它移到通道 A。',
    'problem.firmwareAdapter':
        '此适配器不能刷写固件。请使用 Revvia CAN Bridge、USB CAN 适配器或蓝色 USB 适配器。',
    'problem.firmwareRefused':
        '适配器没有接受文件。请重新插入它，连接，然后重试。',
    'problem.firmwareBusy':
        '适配器没有应答。它可能还在工作，所以请等待 2 分钟。然后重新插入它，连接，再重试。',
    'problem.firmwareNotSent':
        '没有向控制器发送任何内容。请断开其他适配器，重新连接，然后重试。',
    'problem.firmwareNoStart': '控制器没有请求文件。',
    'problem.firmwareStopped': '控制器没有完整接收文件。',
    'problem.firmwareUnsure':
        '适配器没有确认整个文件。除非适配器发出了两声短促的蜂鸣，否则请再次刷写。',

    'remote.title': '远程控制',
    'remote.open': '打开远程控制',
    'remote.dangerTitle': '电机将会转动',
    'remote.dangerWheel': '请将车辆置于支架上，使所有驱动轮离地。',
    'remote.dangerSwitch':
        '请让车辆的电源开关保持在伸手可及的范围内。它是唯一始终有效的停止方式。',
    'remote.dangerIgnored': '在此期间，驻车、油门、刹车和边撑都不起作用。',
    'remote.confirm': '车辆已置于支架上，所有驱动轮离地，并且我能够到开关。',
    'remote.level': '最大油门开度',
    'remote.percent': '{percent}%',
    'remote.offline': '请先连接控制器。',
    'remote.start': '接管控制',
    'remote.stop': '停止',
    'remote.forward': '按住前进',
    'remote.reverse': '按住倒车',
    'remote.stillTurning': '电机仍在转动。请等到它静止，然后重新按下。',
    'remote.throttle': '油门',
    'remote.phase.reading': '正在读取设置',
    'remote.phase.watching': '正在检查电机是否静止',
    'remote.phase.taking': '正在接管控制',
    'remote.phase.ready': '已就绪。按住按钮即可转动电机。',
    'remote.phase.running': '正在运转。松手即可松开油门。',
    'remote.phase.stopping': '正在交还控制',
    'remote.phase.coasting': '正在等待电机静止',
    'remote.mayTurn': '电机可能仍在转动。请关闭车辆电源。',
    'remote.oldFault':
        '远程控制之后，“油门错误”是正常的。行驶或重启车辆后，它就会消失。',
    'remote.gear': '现在的档位是中速。行驶之前，请重新选择您的档位。',
    'remote.again': '重新开始',
    'remote.ended': '您已将其停止。车辆已重新获得控制。',
    'remote.reason.answer': '已停止：控制器没有应答。',
    'remote.reason.battery': '电池电压 {voltage} V 超出了控制器的限值范围。',
    'remote.reason.calibration':
        '控制器中的电压或电流标定值异常，因此远程控制不安全。',
    'remote.reason.current':
        '已停止：对没有负载的电机来说，{current} A 过大。请确认没有东西卡住它。',
    'remote.reason.fault': '控制器报告：{faults}',
    'remote.reason.hidden': '已停止：应用已不在屏幕上。',
    'remote.reason.idle': '已停止：一分钟内没有使用任何按钮。',
    'remote.reason.left': '已停止：您离开了页面。',
    'remote.reason.lost':
        '连接失败，或另一个标签页正在使用它。控制器会在收到最后一条消息半秒后自行停止。',
    'remote.reason.moving': '电机正以 {rpm} RPM 转动。请等到它静止。',
    'remote.reason.brake': '刹车已启动。请松开刹车，然后重新开始。',
    'remote.reason.notTaken': '控制器停留在驻车状态，没有接受远程控制。',
    'remote.reason.otherButton': '已停止：两个方向同时被按下。',
    'remote.reason.paused':
        '已停止：浏览器将应用暂停了 {ms} ms。请关闭其他应用，然后重试。',
    'remote.reason.speed': '已停止：{rpm} RPM 高于此油门开度的预期值。',
    'remote.reason.throttle': '控制器中的油门电压彼此不匹配。请先检查它们。',
    'remote.reason.unread': '已读取设置两次，但两次不相同。请重试。',
    'throttle.title': '油门标定',
    'throttle.open': '与实际油门比较',
    'throttle.how': '如何测量',
    'throttle.measure': '测量',
    'throttle.safety':
        '请将车辆置于支架上，使所有驱动轮离地。如果未处于驻车状态，打开油门时，电机会全速转动。',
    'throttle.wires':
        '只触碰油门的细线，绝对不要将其中两根连接在一起。粗线带有电池的危险电压。',
    'throttle.stepStand': '打开车辆电源，如果车辆有驻车功能，请保持驻车。',
    'throttle.stepProbe':
        '万用表：直流电压档，红表笔线插入 V 插孔，而不是 A。黑表笔从插头背面接触地线。',
    'throttle.stepSupply': '红表笔接触供电线：通常接近 5 V。',
    'throttle.stepClosed':
        '红表笔接触信号线，松开油门。读数三次：缓慢回位后、松手让它弹回后，以及晃动它的线缆时。',
    'throttle.stepOpen': '缓慢打开油门到底，只停留片刻。读数三次。',
    'throttle.closed': '松开',
    'throttle.opened': '开到底',
    'throttle.reading': '读数 {number}，单位 V',
    'throttle.supply': '供电线，单位 V',
    'throttle.needed':
        '请输入供电电压、至少两个油门松开时的读数，以及一个油门开到底时的读数。',
    'throttle.spread':
        '同一位置的读数相差很大。油门可能卡滞，或接触不良。请先解决此问题，再更改设置。',
    'throttle.result': '比较',
    'throttle.noSettings': '要进行比较，请连接控制器或打开文件。',
    'throttle.now': '现在为 {value}。',
    'throttle.suggested': '建议值：{value}',
    'throttle.allFit': '设置适合您的油门。不需要更改。',
    'throttle.someWrong': '不适合您油门的设置：{count}',
    'throttle.use': '使用建议值',
    'throttle.verdict.close': '与相邻的设置太接近。',
    'throttle.verdict.creeps': '太低：电机可能会自行转动。',
    'throttle.verdict.early': '偏低：油门提前达到全开。',
    'throttle.verdict.faults': '正常使用会导致油门故障。',
    'throttle.verdict.fits': '适合。',
    'throttle.verdict.late': '偏高：油门的开始一段不起作用。',
    'throttle.verdict.never': '太高：油门不一定能达到全开。',
    'throttle.verdict.tight': '可用，但只是勉强。',
    'throttle.verdict.unnoticed': '断线或短路可能不会被检测到。',
    'throttle.problem.highOpen':
        '油门开到底：与供电电压太接近，无法检测到短路。请重新测量，并检查油门。',
    'throttle.problem.lowClosed':
        '油门松开：与 0 V 太接近，无法检测到断线。请重新测量，并检查油门。',
    'throttle.problem.number': '请输入数字，例如 1.25。',
    'throttle.problem.range':
        '油门松开和开到底时的电压彼此太接近，无法得出安全的设置。请重新测量，并检查油门。',
    'throttle.problem.swapped':
        '打开油门时，电压必须上升。请重新测量，不要只是对调数值。如果电压确实下降，不要使用这些设置：电机可能会以全部功率启动。',
    'throttle.problem.voltage':
        '油门不可能有这些电压。供电电压为 3 到 5.5 V，信号电压更低。',

    // Ending the factory mode
    'unlock.title': '解锁控制器',
    'unlock.intro':
        '此控制器处于工厂模式，品牌编号为 15。很多人把这称为“母线限流（busbar limit）被锁定”。它不会存储您写入的任何设置，因此重启之后，旧的设置又会恢复。',
    'unlock.what':
        '解锁会结束这种状态。品牌将变为“通用”，其他设置会按读取时的内容写回。Revvia 会写入几次，并在每次写入后重启控制器。这大约需要一分钟。',
    'unlock.limitRisk':
        '控制器还会为“运动模式限流”和“充电电流限值”获得新的可设置最大值。电流过大可能会损坏电池、电线和控制器，或引起火灾。',
    'unlock.others':
        '对于“过压限值”、“相线电流限值”和“运动模式弱磁值”，可设置的最大值将变为当前的值。',
    'unlock.limit': '新的最大电流 (A)',
    'unlock.range': '{min} 到 {max} A',
    'unlock.start': '解锁',
    'unlock.question': '要解锁此控制器，并允许最高 {limit} A 的电流吗？',
    'unlock.keep': '不要关闭车辆电源，不要触碰油门，也不要关闭此页面。',
    'unlock.step.limits': '第 1 步，共 3 步：新的最大值',
    'unlock.step.brand': '第 2 步，共 3 步：新的品牌',
    'unlock.step.brandAgain': '第 2 步，共 3 步：新的品牌，再来一次',
    'unlock.step.undervoltage': '第 3 步，共 3 步：结束工厂模式',
    'unlock.step.restore': '正在恢复欠压限值',
    'unlock.result.unlocked':
        '控制器已解锁，并且又能存储设置了。电流限值仍与之前相同。您现在可以更改它们。',
    'unlock.result.locked': '控制器仍处于锁定状态。它的设置与之前相同。',
    'unlock.result.notRestarted':
        '没有任何迹象表明控制器已重启，因此 Revvia 已停止。请将车辆电源关闭再打开，然后重新连接。之后请在“写入控制器”页面上进行比较。',
    'unlock.result.different':
        '控制器中的设置不是它应有的设置。在设置正确之前，不要使用车辆。“写入控制器”页面会显示哪些内容不同。',
    'unlock.result.failed':
        '解锁提前停止了。请将车辆电源关闭再打开，重新连接，并在“写入控制器”页面上进行比较。然后您可以再试一次。',
    'unlock.result.notStarted': '没有向控制器发送任何内容。',
    'unlock.result.unstored':
        '控制器仍处于锁定状态。重启之后，它的设置与之前不同。也许它从未存储过之前的那些设置。在设置正确之前，不要使用车辆。然后您可以再试一次。',
    'unlock.undervoltageRisk':
        '在进行比较之前，不要使用车辆。欠压限值可能是 2.1 V，这几乎无法保护电池。',
    'unlock.showWrite': '打开“写入控制器”页面',
    'unlock.cannot.notLocked': '此控制器没有被锁定。它的品牌编号不是 15。',
    'unlock.cannot.fault':
        '控制器报告了自身或其存储器的故障，或报告电机在不该转动时转动了。有这种故障时，Revvia 不会将其解锁。',
    'unlock.cannot.edits': '请先撤销您的更改。',
    'unlock.cannot.learning':
        '有一个端口设为自学习，因此重启时电机可能会自行转动。Revvia 不会解锁这种状态下的控制器。',
    'unlock.cannot.restart':
        '控制器显示的设置可能并没有被它存储。请将车辆电源关闭再打开，然后重新连接。如果用 Revvia 写入过内容，请先在“写入控制器”页面上进行比较。如果此消息仍然存在，则控制器可能有故障。有这种故障时，Revvia 无法将其解锁。',
    'unlock.cannot.which':
        '请先在“写入控制器”页面上说明这是否是之前写入过的那个控制器。',
    'unlock.cannot.unusual':
        '解锁可能会改变某项设置：某个电流或电压非常高，或者欠压限值为 2.1 V。',

    'problem.unlockLimit': '请输入 {min} 到 {max} 之间的整数。',
    'problem.unlockRefused': '控制器的状态与之前不同，因此 Revvia 已停止。',
    'problem.unlockFault':
        '控制器报告了自身或其存储器的故障，或报告电机在不该转动时转动了。因此 Revvia 已停止。',
};
