import type { LanguageData } from '../../i18n/languages';

// The Simplified Chinese texts of en-us-controller.ts, in the same order
export const zhController: LanguageData = {
    'controller.title': '控制器',
    'controller.editing':
        '点按设置的名称，查看它的作用。在您把更改写入控制器或保存为文件之前，更改只留在应用中。',
    'controller.original': '原版软件：',
    'controller.raw': '存储值',
    'controller.unknownValue': '未知',

    // What the connection is doing. These are in the header, so keep them short.
    'state.notConnected': '离线',
    'state.connecting': '连接中',
    'state.reconnecting': '重新连接中',
    'state.reading': '读取中',
    'state.noAnswer': '无应答',
    'state.live': '实时',
    'state.paused': '已暂停',
    'state.writing': '写入中',
    'state.comparing': '比较中',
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
    'action.showFaults': '查看',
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
    'edit.unlimited': '限值未知。对于与原值相差很大的值，请务必小心。',
    'edit.was': '已更改，原为 {value}',

    // The list of all changes
    'changes.back': '返回设置',
    'changes.dangerous': '危险。',
    'changes.discard': '全部放弃',
    'changes.discardQuestion':
        '恢复到读取或打开时的设置？之后您的更改将会丢失。',
    'changes.inController': '您还有对控制器设置的更改。这些更改不在控制器中。',
    'changes.inControllerMaybe':
        '您还有对控制器设置的更改。这些更改可能已在控制器中。',
    'changes.inFile': '您还有对已打开文件的更改。',
    'changes.many': '{count} 项更改',
    'changes.maybeInController': '{changes}，可能已在控制器中',
    'changes.none': '没有更改。',
    'changes.notWritten':
        '这些更改只在应用中。在下一页，经您确认后才会把它们写入控制器。您也可以把它们保存为文件。',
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
    'write.untested':
        '写入功能尚未在真实的控制器上试过，只在模拟的控制器上试过。它是根据对原版软件的已知信息制作的。请不要依赖它。',
    'write.help':
        '控制器中的这些设置会改变，其他设置都保持原样。Revvia 会先重新读取设置并存储备份，然后写入，再回读进行比较。',
    'write.paused':
        '实时数据已停止，所以现在不读取设置。要继续，请启动实时数据。',
    'write.source': '这些设置来自具有以下信息的控制器：{source}',
    'write.summary': '{count}。此列表中需要勾选的框：{needed}。',
    'write.allKnown':
        '将发送所有设置。与从此控制器读取的内容（{time}）相比：{changes}',
    'write.allUnknown': '将发送所有设置。不知道哪些会改变',
    'write.allUnknownEdited':
        '将发送所有设置。不知道哪些会改变。您自己的更改：{changes}',
    'write.offline': '要写入，请先连接控制器。',
    'write.repairLink': '别人如何修复无法保留设置的控制器',
    'write.cannot.noChanges': '没有可写入的更改。',
    'write.onlyLeftOut':
        '其他内容没有不同。如果您想写入上面那一项，请勾选它的框。',
    'write.cannot.noController':
        '目前不知道控制器的设置。写入之前必须先读取设置。只要控制器有应答，就会自动读取。',
    'write.cannot.noSettings': '没有可写入的设置。',
    'write.cannot.otherModel':
        '这些设置来自另一种型号的控制器，因此不能写入这个控制器。',
    'write.cannot.unused': '您输入的某个内容无法使用。请先完成输入或撤销。',
    'write.cannot.which': '请先说明这是哪个控制器。问题在上方。',
    'write.calibration':
        '同时写入标定值：{fields}。标定值只属于某一个控制器，而这些设置可能来自另一个控制器。',
    'write.calibrationBack':
        '同时写回标定值：{fields}。它是以前从此控制器读取的。',
    'write.can':
        '同时写入 CAN 总线设置：很可能是 {can}。如果设置错误，可能任何 CAN 适配器都无法再连接到控制器。',
    'write.origin.backup':
        '这些设置是以前从此控制器读取的。所有不同的内容都会写回，包括标定值。',
    'write.origin.wanted':
        '这是此控制器应有的内容。它已经发送过，但也许从未存入控制器。',
    'write.origin.otherBackup':
        '这些设置是用本设备从某个控制器读取的，但 Revvia 不知道是不是这一个。因此，除非您另行选择，标定值和 CAN 总线设置保持原样。',
    'write.origin.file':
        'Revvia 不知道这些设置来自哪里。因此，除非您另行选择，标定值和 CAN 总线设置保持原样。',
    'write.blindOrigin.backup':
        '这些设置是用本设备从某个控制器读取的，但 Revvia 不知道是不是这一个。其中的所有内容都会发送，包括只属于某一个控制器的标定值和 CAN 总线设置。',
    'write.blindOrigin.file':
        'Revvia 不知道这些设置来自哪里。其中的所有内容都会发送，包括只属于某一个控制器的标定值和 CAN 总线设置。',
    'write.edited': '这是您自己的更改。之前的值是：{value}',
    'write.unknownStays':
        '含义未知的数据也有不同。这些数据不会写入，因为没有人知道它们的作用。',
    'write.unknownBlind':
        '有一个例外：含义未知的数据也有不同，发送的是此控制器以前的数据，而不是这些设置中的数据。',
    'can.setting': '通道 {id}，{speed}（编号 {raw}）',
    'can.automatic': '通道 {id}，自动速率（编号 {raw}）',
    'write.unusual':
        'Revvia 不会允许输入这个值，或者不知道它的作用。它可能来自损坏的文件。',
    'write.riskAbove': '可能发生的后果在上方有说明。',
    'write.tick': '我要进行此更改',
    'write.tickField': '我要进行此更改：{field}',
    'write.checks': '写入之前',
    'write.tickedAgain': '已重新读取设置，内容相同。请只重新确认这些项目。',
    'write.tabs':
        '请关闭 Revvia 的所有其他标签页和窗口。运行旧版本的标签页不知道在这个标签页写入时必须等待。',
    'write.noLocks':
        '此浏览器无法阻止 Revvia 的其他标签页在这个标签页写入时发送数据。因此，务必关闭其他标签页。',
    'write.missingOne': '有 1 个框未勾选。',
    'write.missingMany': '有 {count} 个框未勾选。',
    'write.showMissing': '转到第一个',
    'write.check.canSetting':
        '这很可能是 CAN 总线设置，它将从 {from} 变为 {to}。之后可能无法再用 CAN 适配器连接到控制器。',
    'write.check.fault':
        '控制器报告：{faults}。存在此故障时，控制器可能会错误地存储设置或根本不存储，或者电机可能在不该转动时转动。在较早的写入之后，“写入存储器”在重启前属于正常现象，所以请先将车辆电源关闭再打开。我仍然要写入。',
    'write.check.backup':
        '没有新的备份，因此控制器中现有的内容可能会永久丢失。',
    'write.check.canId':
        '有一个端口用于选择 CAN ID。之后可能无法再用此适配器连接到控制器。',
    'write.check.learning':
        '有一个端口设为自学习。控制器下次启动时，电机可能会自行转动。电机已牢固安装，并且没有人在车轮附近。',
    'write.check.sameInFile': '{values} 文件中的内容与控制器相同。我要保留它。',
    'write.check.oldFunction': '{ports} 我要使用新的功能。',
    'write.check.otherModel':
        '型号编号不同：控制器中为 {now}，这些设置中为 {other}。我确定这些设置适用于此控制器。有些软件会把未知的编号改成另一个编号。',
    'write.check.otherModelStays':
        '型号编号不同：控制器中为 {now}，这些设置中为 {other}。我确定这些设置适用于此控制器。型号编号本身不会写入，保持原样。',
    'write.oldFunction': '{port} 在自学习之前是“{old}”，将变为“{new}”。',
    'write.check.otherVersion':
        '这些设置来自另一个硬件或软件版本，在此控制器中的含义可能不同。我已逐项检查。',
    'write.check.otherVersionStays':
        '这些设置来自另一个硬件或软件版本（{other}），在此控制器中的含义可能不同。我已逐项检查。版本号本身不会写入，保持原样（{now}）。',
    'write.check.sameController':
        '这些设置来自这一个控制器，而不只是来自同一种控制器。标定值也会被替换，如果使用另一个控制器的标定值，电压和电流的测量就会出错。',
    'write.check.standing':
        '车辆已停好，不会倒下或溜车。驱动轮已离地，或可以自由转动。没有人触碰转把。写入会立即生效并切断驱动，即使电机正在转动也是如此。',
    'write.check.unknown':
        '不知道控制器中现有的内容，所以 Revvia 无法显示哪些会改变。我已检查上面列表中的所有设置。含义未知的数据不在列表中，但也会发送。',
    'write.check.unknownBackup':
        '不知道控制器中现有的内容，所以 Revvia 无法显示哪些会改变。这些设置以前保存在本设备上，并带有上面列表中的更改，我要写入全部内容。含义未知的数据也会发送。',
    'write.check.unknownData':
        '含义未知的数据也有不同。此控制器以前就是那样的，我要恢复它。',
    'write.backupHelp':
        '写入之前，会把控制器中现有的设置存储在本设备上。也请把它们保存为文件，以防本设备损坏。',
    'write.saveNow': '保存当前设置',
    'write.start': '写入控制器',
    'write.blind': '不先读取直接写入',
    'write.blindTitle': '不先读取直接写入',
    'write.formTitle': '写入的内容',
    'write.showForm': '显示其他要写入的更改',
    'write.blindHelp':
        '仅用于完全没有应答的控制器。将发送所有设置，而不只是更改，并且没有备份。如果控制器其实有应答，就不会写入任何内容。',
    'write.blindOpen': '选择要发送的内容：设置文件，或本页末尾的备份。',
    'write.blindList': '如果您不选择其他内容，将发送下面列表中的设置。',
    'write.notBlind': '不要这样做',
    'write.silentTitle': '控制器没有应答',
    'write.silent':
        '请打开车辆电源并检查插头。如果控制器始终没有应答，例如在写入了错误的 CAN ID 之后，您可以不先读取就向它发送设置。',
    'write.silentRestart':
        '车辆电源关闭时，这是正常的。请在 10 秒后打开车辆电源，Revvia 会自动继续。只有当控制器始终没有应答时，您才可以不先读取就向它发送设置。',
    'write.unreadable.title': '此处存储的某些内容无法读取',
    'write.unreadable.some':
        '本设备存储了有关某次写入或备份的内容，此版本的 Revvia 无法读取。它可能已损坏，也可能涉及尚未解决的问题。Revvia 会让它保持原样。',
    'write.unreadable.all':
        '本设备存储的有关写入和备份的内容无法读取。它可能已损坏，或来自更新版本的 Revvia，也可能涉及尚未解决的问题。Revvia 不会更改它，所以现在无法写入任何内容。如果有更新的版本，请重新加载此页面。',
    'write.unreadable.action': '搁置',
    'write.unreadable.question':
        '之后 Revvia 会在没有这些内容的情况下启动，也不会就其中的内容发出警告。它不会被删除：它会以另一个名称保留在此页面的存储空间中。',
    'write.everything': '所有设置都会被替换',
    'write.question':
        '完成之前，请让车辆和适配器的电源保持打开。这需要几秒钟，连接不良时最多需要一分钟。不知道中断的写入会在控制器中留下什么。',
    'write.factory.title': '设置可能不会被存储，仍要写入吗？',
    'write.factory.question':
        '品牌编号 15 可能是工厂模式。在 30 和 94 这两个版本的固件中就是如此。在版本 94 中，欠压值恰好为 2.1 V 时也是一样。版本 30 则把它作为真实的限值存储，这样电池几乎得不到过放保护。其他控制器可能有所不同。\n\n在工厂模式下，写入不会存储任何设置。它只更改型号和隐藏的上限，例如过压和电流的上限，而且没有人能读取这些上限。在重启之前，新的值看起来是正确的。重启之后，旧的值又会恢复。控制器可能会保留编号 15，之后它看起来就像是只读的。\n\n要避免这种情况，请取消，并更改该值。',
    'write.factory.action': '仍然写入',
    'write.factory.sent':
        '品牌编号 15 可能是不存储任何设置的工厂模式。在某些版本中，欠压值恰好为 2.1 V 时也是一样，而在其他版本中，它是真实的限值，几乎无法保护电池。在重启之前，没有人能看出是哪一种情况。',
    'write.questionTitle': '现在写入控制器吗？',
    'write.learningNote':
        '⚠ 自学习已开启。下次启动时，电机可能会自行转动。请牢固安装电机，并让所有人远离车轮。',
    'write.phase.reading': '正在读取并检查控制器',
    'write.phase.comparing': '正在读取并比较',
    'write.phase.sending': '正在写入',
    'write.phase.verifying': '正在回读并比较',
    'write.attempt': '第 {count} 次尝试，共 {total} 次。最多可能需要半分钟。',
    'write.keepOpen': '请不要关闭车辆电源、拔下任何插头或关闭此页面。',
    'write.phaseCompare': '控制器中的内容不会改变。',
    'write.pages': '已发送的部分：{count}/{total}。',
    'write.interrupted':
        '那次写入在完成 {count} 个部分（共 {total} 个）后中断。要更改的内容已在控制器中，但只有重启才能知道它是否会保留。',
    'write.failed.interrupted': '写入已中断',
    'write.failed.refused': '这次没有发送任何内容',
    'write.failed.compare': '比较未成功',
    'write.notCompared':
        '因此，这并没有提供有关控制器现有内容的新信息。请检查连接，然后重新比较。',
    'write.earlier': '上次比较时间：{time}',
    'write.earlier.details':
        '上次比较是在 {time}。它不能说明控制器中现有的内容。',
    'write.earlier.different':
        '上次比较是在 {time}。Revvia 从控制器读取的设置与当时不同，因此这可能已不再属实。',
    'write.otherOpenTitle': '另一个问题尚未解决',
    'write.otherOpen':
        '有一个控制器仍存在另一次写入造成的问题。请不要使用那辆车。',
    'write.showOther': '查看那个问题',
    'write.which':
        'Revvia 曾在 {time} 写入一个控制器：{what}。现在连接的是同一个控制器吗？自 {since} 以来，它是否关闭并重新打开过？',
    'write.whichSilent':
        'Revvia 曾在 {time} 写入一个控制器：{what}。现在连接的是同一个控制器吗？',
    'write.whichDifferent': '这些设置与 Revvia 在 {since} 所知的设置不同。',
    'write.whichTitle': '这是哪个控制器？',
    'write.whichHelp':
        '对 Revvia 来说，两个同类的控制器看起来是一样的。如果您说是同一个，而实际上不是，Revvia 就会为它提供属于另一个控制器的设置。如果您不确定，请让车辆保持现状，先弄清楚。',
    'write.whichOff':
        '如果您不知道它是否关闭过，请选择未曾关闭。您可以稍后再将它关闭并重新打开。',
    'write.isSame': '是同一个',
    'write.isSameOff': '是同一个，曾关闭过',
    'write.isSameOn': '是同一个，未曾关闭',
    'write.isAnother': '是另一个',
    'write.notConnected': '这与现在连接的控制器无关。',
    'write.notStored':
        '无法将此信息存储在本设备上。Revvia 只能记住它，直到此页面关闭或重新加载为止。请释放一些空间，或离开隐私窗口。',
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
    'write.verdict.failed': '控制器可能没有存储设置',
    'write.verdict.old': '控制器仍具有旧的设置',
    'write.verdict.lost': '控制器又恢复为旧的设置',
    'write.verdict.partly': '不是所有内容都符合预期',
    'write.verdict.unchecked': '已回读设置，但还缺少一项检查',
    'write.verdict.unknown': '不知道控制器中现有的内容',
    'write.stored.details': '已回读两次，所有内容都符合预期。',
    'write.stored.unproven':
        '在重启之前，控制器可能会显示已发送的内容，即使它并没有存储。只有重启才能知道设置是否会保留。',
    'write.stored.others': '已回读设置两次，其他所有内容都符合预期。',
    'write.otherData.details':
        '已回读两次，所有含义已知的设置都符合预期。其他内容有不同：',
    'write.otherData.meaning':
        'Revvia 不知道它的作用。其他人在成功写入后也见过这样的差异，所以这可能是正常的。但没有人能保证这一点。',
    'write.accepted.details':
        '您选择了保留控制器现有的内容：{fields}。这与发送的内容不同。',
    'write.left.details':
        '已打开设置中的这一部分没有写入。控制器中仍为：{fields}。',
    'write.memory.details':
        '已回读，内容符合预期。控制器还报告了故障 9“写入存储器”。在两个版本的固件中，每次写入都会设置此故障，直到重启为止。因此，它不能说明设置是否已存储，只有重启才能知道。',
    'write.waits':
        '不是所有内容都与发送的一致。在重启之前，这不能说明存储了什么。',
    'write.fault9':
        '控制器还报告了故障 9“写入存储器”。写入后到重启前，这是正常的，不能说明设置是否已存储。',
    'write.failed.details':
        '重启后，控制器仍报告故障 9“写入存储器”。这不符合预期，原因未知。也许存储的设置有问题。',
    'write.kept.details':
        '在控制器关闭并重新打开之后，已于 {time} 进行比较，内容符合预期。',
    'write.learned.details': '自学习得出了以下值：{values}。',
    'write.old.details':
        '已回读两次。它们是最后一次正确的设置，来自这次写入之前，或来自更早一次出错的写入之前。',
    'write.old.kept':
        '它们是在控制器关闭并重新打开之后读取的。它们是之前最后一次正确的设置。',
    'write.old.waits':
        '要更改的内容现在不在控制器中。只有重启才能知道存储了什么。',
    'write.old.refused':
        '虽然已发送全部内容，但要更改的内容不在控制器中。有些控制器不允许更改其设置。',
    'write.old.interrupted': '写入已中断，其中没有任何内容进入控制器。',
    'write.old.lost': '写入后，新的设置曾在控制器中，但控制器没有保留它们。',
    'write.count': '与发送的一致：{count}/{total}。',
    'write.stillOld': '{field}：仍为 {now}。应为 {wanted}。',
    'write.isOther': '{field}：现为 {now}。应为 {wanted}。',
    'write.alsoOther': '还有以下不同：{fields}。',
    'write.canOther': '很可能是 CAN 总线设置：现为 {now}。应为 {wanted}。',
    'write.noMemoryState': '控制器没有说明它是否有故障。',
    'write.notConfirmed':
        '控制器没有确认已收到设置。对于此版本，这可能是正常的，但请在重启后重新检查。',
    'write.otherBytes': '含义未知的数据已改变，位置：{bytes}。',
    'write.unknown.details':
        '设置已发送，但无法回读。控制器中可能有全部设置、部分设置，或者一个也没有。',
    'write.unknown.blind':
        '已发送全部内容，但控制器没有应答。在重启之前，这是正常的。',
    'write.others': '如果这不起作用，或不是您想要的，请改用以下方法之一：',
    'write.step.doNotDrive': '不要使用车辆，并让驱动轮保持离地。',
    'write.step.doNotDriveThat': '不要使用那辆车，并让它的驱动轮保持离地。',
    'write.step.keepOn': '如果可以，请让车辆电源暂时保持打开。',
    'write.step.connect': '检查插头，然后重新连接。',
    'write.step.compare': '读取控制器并比较。这不会改变任何内容。',
    'write.step.compareAfter':
        '当控制器应答时，请说明它是同一个控制器，并且曾关闭过。然后会进行比较。如果 Revvia 没有询问，请使用“已关闭并重新打开，比较”。',
    'write.step.restart': '关闭车辆电源，等待 10 秒，再打开。',
    'write.step.restartToUse':
        '关闭车辆电源，等待 10 秒，再打开。有些设置可能在此之后才会生效。',
    'write.step.learning':
        '⚠ 下次启动之前：自学习已开启，因此电机可能会自行转动。请牢固安装电机，抬起驱动轮，并让所有人远离。',
    'write.step.learningRestart':
        '关闭车辆电源，等待 10 秒，再打开。让电机完成自学习。',
    'write.step.learningPort':
        '电机完成后，请把此端口改回原来的功能，并写入：{ports}。不要写入整个备份，因为那样会撤销学习到的内容。',
    'write.step.checkAgain':
        '当 Revvia 询问时，请说明它是同一个控制器，并且曾关闭过。然后会重新比较，只有这样才能知道设置是否已保留。如果 Revvia 没有询问，请使用“已关闭并重新打开，比较”。',
    'write.step.checkMemory':
        '当 Revvia 询问时，请说明它是同一个控制器，并且曾关闭过。然后会重新比较。如果 Revvia 没有询问，请使用“已关闭并重新打开，比较”。',
    'write.step.checkOld':
        '当 Revvia 询问时，请说明它是同一个控制器，并且曾关闭过。然后会重新比较，只有这样才能知道旧的设置是否会保留。如果 Revvia 没有询问，请使用“已关闭并重新打开，比较”。',
    'write.step.test': '在驱动轮离地的情况下，测试刹车和转把。',
    'write.step.testAndUse':
        '行驶之前，请在驱动轮离地的情况下测试刹车和转把。之后就完成了。',
    'write.step.canId':
        '如果控制器在启动后没有应答，它的 CAN ID 或 CAN 总线设置现在可能已经不同。请改用串口接头连接，或者不先读取，直接写入旧的设置。',
    'write.step.power':
        '如果控制器没有应答，请关闭车辆电源，等待 10 秒，再打开，然后重新连接。',
    'write.step.oldAgain':
        '控制器具有之前的设置，此后发送的内容都不在其中。您可以再尝试写入一次。',
    'write.step.tryAgain':
        '要再次尝试新的设置，请使用“打开应有的设置”，然后写入。',
    'write.step.memoryStays':
        '在那之前，没有人知道设置是否会保留。如果重启后故障仍然存在，也许存储的设置有问题。',
    'write.step.repair': '控制器可能需要维修。您可以重启它，并再比较一次。',
    'write.step.accept':
        '如果控制器始终不接受这些值，或者您用其他软件更改过它们，可以保留控制器现有的内容。只有当您知道它们是安全的，才可以这样做。',
    'write.step.keep':
        'Revvia 无法写入仍然不同的内容。如果您知道它对这辆车是安全的，可以保留控制器现有的内容。',
    'write.step.keepOther':
        '如果差异仍然存在，而一切工作正常，请使用“保留控制器现有的内容”。之后 Revvia 不会再就此发出警告。',
    'write.step.report': '保存问题报告，并凭它寻求帮助。',
    'write.step.wrongOne':
        '如果这其实是另一个控制器，请不要写入。重新连接，并在 Revvia 询问时选择“是另一个”。',
    'write.step.model':
        '读取之后，Revvia 从不写入型号编号。原版软件会把它不认识的编号改成 5，之后就一直是那样。',
    'write.step.maybeLearned':
        '不同的值可能是自学习得出的，也可能是控制器没有保留发送的内容。Revvia 无法知道是哪一种。如果电机在写入之后进行过自学习，请使用“保留控制器现有的内容”。如果没有，请使用“打开应有的设置”，然后写入。',
    'write.step.writeAgain': '使用“打开应有的设置”，然后写入。',
    'write.step.stop':
        '不要再次写入相同的内容，因为它没有成功。保存问题报告，并凭它寻求帮助。',
    'write.step.factory':
        '不要再次写入相同的内容。品牌编号 15 可能是工厂模式，在两个版本的固件中就是如此。在其中一个版本中，欠压值恰好为 2.1 V 时也是一样。这时写入不会存储任何设置，只会更改隐藏的上限。控制器可能会保留编号 15，之后它看起来就像是只读的。下面的链接说明了别人如何修复这种情况。',
    'write.step.limited':
        '不要再次写入相同的内容。控制器可能对此有隐藏的上限，并可能已把该值降低到这个上限。Revvia 无法读取或更改这样的上限。请保存问题报告，或继续使用较低的值。',
    'write.step.restore': '恢复原状：使用“打开之前的设置”，然后写入。',
    'write.step.noBackup':
        '这次写入没有备份。要恢复原状，请打开一个设置文件并写入。',
    'write.step.connectThat':
        '连接写入过的那个控制器。然后说明它是同一个，就会进行比较。',
    'write.step.blind':
        '如果控制器始终没有应答，请用下面的按钮打开其中一份设置，并且不先读取就写入。当控制器已连接但没有应答时，此处会提供这个选项。',
    'write.step.blindHelp':
        '使用控制器的串口接头，或寻求帮助。问题报告会对此有帮助，下面有保存它的按钮。',
    'write.button.compare': '读取并比较',
    'write.button.connect': '连接',
    'write.button.isSame': '其实是同一个',
    'write.button.report': '保存问题报告',
    'write.button.restarted': '已关闭并重新打开，比较',
    'write.button.accept': '保留控制器现有的内容',
    'write.showSteps': '显示接下来怎么做',
    'write.button.base': '打开之前的设置',
    'write.button.wanted': '打开应有的设置',
    'write.button.close': '关闭此消息',
    'write.closeTitle': '关闭此警告？',
    'write.closeQuestion':
        '问题尚未解决。Revvia 不会再提醒您。它只会在下次写入之前询问这是哪个控制器。',
    'write.closeAction': '关闭警告',
    'write.acceptTitle': '保留控制器现有的内容？',
    'write.acceptQuestion':
        '之后 Revvia 会把这些值视为正确，不再就它们发出警告。只有当您知道它们对这辆车是安全的，才可以这样做。',
    'write.backups': '本设备上的备份',
    'write.backupsHelp':
        '每次写入之前控制器中的内容。打开一份备份即可将它写回。写入 20 次后，最旧的备份会被删除；清除此页面的数据时，所有备份都会被删除。',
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
        '电池电流过大可能会烧毁控制器。它还可能使电池的保护功能在行驶中切断电源。',
    'risk.brakeSwitch':
        '有一份手册说这是刹车开关的类型。如果不匹配，控制器可能检测不到刹车，电机可能会继续输出动力。请在驱动轮离地的情况下测试刹车。在其他版本中，这是电机降噪。请查看此设置的说明。',
    'risk.calibration':
        '各手册都说没有必要更改此项。电压和电流的限值很可能使用校正后的值，因此如果数值错误，这些限值可能无法保护电池和控制器。',
    'risk.canId':
        '这很可能会更改控制器监听的 CAN ID。之后 Revvia、其他程序和仪表可能都无法再连接到控制器，看起来就像它坏了一样。',
    'risk.directionPort':
        '从名称来看，此功能会改变电机的方向，也许是改变一个角度。如果与电机不匹配，电机可能会抖动、反转或飞车，也许在行驶中也会发生。请在驱动轮离地的情况下测试。',
    'risk.fluxWeakening': '弱磁过大可能会使电机的磁铁永久退磁，并烧毁控制器。',
    'risk.interlockPort':
        '从名称来看，此功能会在某些时候阻止电机运转，例如在驻车时或座位上没有人时。如果没有此功能，或信号错误，电机可能会在您意想不到时运转。',
    'risk.motorMatch':
        '如果此项与电机不匹配，电机可能会抖动、反转或飞车。请在驱动轮离地的情况下测试。',
    'risk.outputPort':
        '这样控制器会驱动此引脚，而不是读取它。如果它接有开关或传感器，控制器可能会损坏。',
    'risk.overvoltage': '超过电池和控制器的设计电压时，两者都可能损坏。',
    'risk.phaseCurrent':
        '各手册都说只能调低相线电流。电流过大或持续时间过长，会使控制器过热并烧毁。',
    'risk.powerPort':
        '此端口与主继电器或其预充电有关。如果设置错误，车辆可能无法通电、在行驶中失去动力，或损坏继电器。',
    'risk.regeneration':
        '这会给电池充电。如果超过电池的承受能力，电池的保护功能可能会将电池断开，控制器可能会烧毁。',
    'risk.reverseSpeed':
        '有一份手册说，为避免事故，倒车时不要使用超过 30 % 的值。',
    'risk.safetyPort':
        '此端口与刹车、边撑或紧急停止有关。如果设置错误，电机可能会在必须停止时继续运转，或者刹车可能会在行驶中启动。',
    'risk.secureBoot':
        '如果没有此功能，车辆可能一通电就处于可行驶状态，而不必先操作安全开关。这样电机可能会在您意想不到时转动。',
    'risk.selfLearning':
        '控制器下次启动时，电机可能会自行转动，以学习其角度和极对数。手册说要先固定电机，以防抖动。电机必须牢固安装，所以绝对不要用手按住它。请让驱动轮保持离地，并让手和衣物远离驱动轮。之后请把端口改回原来的功能。',
    'risk.startPhaseCurrent':
        '有一份手册说，起步相线电流不得高于相线电流限值。控制器可能会过热并烧毁。',
    'risk.temperature': '电机或控制器会在更热时才受到保护，可能会损坏。',
    'risk.temperaturePort':
        '此端口接有电机温度传感器。如果没有设为正确的功能，控制器可能检测不到电机过热。各手册都说此端口不能更改。',
    'risk.throttleEnd':
        '从这个电压起，控制器输出全部功率。如果它较低，稍微转动转把可能就已经输出全部功率。',
    'risk.throttlePort':
        '从名称来看，此功能从 CAN 总线上的消息获取转把信号。电机可能会在未操作转把时转动，或不跟随转把。',
    'risk.throttleProtect':
        '控制器可能再也检测不到转把断线。电机可能会在未操作转把时运转。',
    'risk.throttleStart':
        '如果此值低于转把松开时的电压，车辆电源一打开，电机就可能会自行启动。',
    'risk.undervoltage':
        '电池可能会过度放电。当电池的保护功能在负载下将其断开时，控制器可能会烧毁。',

    // Electrical safety. The second is next to every advice about faults
    // that is about wires, plugs or the relay. The first is above those faults.
    'safety.highVoltage':
        '危险，高压：48 到 96 V，电池充满时更高。触电或短路可能致命，即使车辆电源已关闭也是如此。请关闭车辆电源，只用眼睛查看。不要触碰、拔下或打开任何东西。其余的事情请交给电动车维修店。',
    'safety.wiring': '高压，即使车辆电源已关闭也是如此。只能查看，不要触碰。',

    // Messages above the tabs
    'notice.cancelled':
        '没有选择适配器。如果列表中没有它，请检查它是否已插好并已通电。',
    'notice.closing': '正在关闭上一个连接。之后开始连接。',
    'notice.connecting':
        '正在连接。如果浏览器显示列表，请在其中选择您的适配器。',
    'notice.file': '正在查看文件 {name}。这不是控制器中的内容。',
    'notice.fileUnknown': '正在查看文件 {name}。不知道控制器中的内容是否相同。',
    'notice.fileSame': '正在查看文件 {name}。控制器中的设置与它相同。',
    'notice.last':
        '这些设置是在 {time} 读取的。它们不是实时的，现在可能已不同。',
    'notice.noAnswer':
        '控制器没有应答。请打开车辆电源，并检查适配器是否已插好。应用会继续尝试。',
    'notice.noAnswerBluetooth':
        '常见的蓝牙适配器需要接到控制器的串口接头。它无法从 CAN 总线得到应答，例如在 Sondors Metacycle 的 USB 接口上。',
    'notice.write.running': '正在把设置写入控制器。请让车辆电源保持打开。',
    'notice.write.problem':
        '对某个控制器的写入没有正常结束。在问题解决之前，不要使用那辆车。',
    'notice.write.compare':
        '新的设置尚未在重启后进行比较。请将车辆电源关闭再打开，连接并比较。',
    'notice.write.compareOld':
        '控制器具有上次写入之前的设置。请将车辆电源关闭再打开，连接并比较。',
    'notice.write.memory':
        '只有重启才能知道上次写入存储了什么。在您将车辆电源关闭再打开并进行比较之前，不要使用车辆。',
    'notice.write.otherData':
        '上次写入之后，控制器中一些含义未知的数据有不同。这可能是正常的。请查看该怎么做。',
    'notice.write.unreadable':
        '本设备存储了有关某次写入的内容，但无法读取。它可能涉及尚未解决的问题。',
    'notice.silent': '如果控制器始终没有应答，您也可以不先读取就向它写入设置。',
    'notice.write.learning':
        '有一个端口仍设为自学习。下次启动时，电机可能会自行转动。完成后请把端口改回来。',
    'notice.reconnecting': '蓝牙连接已断开。正在重新连接 ...',

    // What happened to changes that were not stored in the controller
    'edits.discarded':
        '您的更改已被放弃，因为控制器中的设置与您进行更改时不同。这可能是另一个控制器。已放弃：{fields}。',
    'edits.fileDiscarded':
        '文件已关闭或被替换，因此您对它的更改已被放弃：{fields}。',
    'edits.kept':
        '这是新的连接。控制器的设置与之前相同，所以您的更改仍然保留：{fields}。如果这是另一个控制器，请撤销这些更改。',

    // Tabs without settings
    'empty.noAnswer':
        '在控制器应答之前，没有可显示的内容。您也可以打开设置文件。',
    'empty.notConnected':
        '请连接控制器以查看其设置和实时数据，或打开设置文件。',
    'empty.unsupported': '此浏览器无法连接控制器，但您可以打开设置文件。',
    'empty.waiting': '正在等待控制器的数据。这需要几秒钟。',

    // Times
    'time.minutes': '{count} 分钟',
    'time.seconds': '{count} 秒',

    // File tab
    'file.settings': '设置',
    'file.open': '打开设置文件',
    'file.saveSettings': '保存设置文件',
    'file.changes': '保存的文件将包含 {changes}。保存不会更改控制器。',
    'file.read': '重新读取',
    'file.showFile': '显示已打开的文件',
    'file.writing': '备份与写入',
    'file.writingHelp':
        '您可以在此写入设置，并找到备份。每次写入都会先在本设备上存储备份，但不先读取就写入没有应答的控制器时除外。',
    'file.backups': '备份与写入',
    'file.live': '实时数据',
    'file.liveHelp':
        '打开应用以来的全部数据，可用于电子表格。关闭应用后，这些数据就会消失。',
    'file.saveLive': '保存实时数据 (CSV)',
    'file.clearLive': '清除实时数据',
    'file.clearLiveQuestion': '清除曲线图、统计数据和故障？此操作无法撤销。',
    'file.liveCleared': '实时数据已清除',
    'file.report': '问题报告',
    'file.reportHelp':
        '应用与控制器之间的通信内容，也包括以前连接时的内容，直到您将其清除。它包含这些控制器的所有设置、适配器的名称、您的浏览器、手机型号和系统版本。如果有什么不能正常工作，请把它发送给作者。得到它的每个人都能读取所有这些内容。',
    'file.saveReport': '保存问题报告',
    'file.eraseReport': '清除问题报告',
    'file.eraseReportQuestion':
        '清除问题报告？问题可能很难重现。此操作无法撤销。',
    'file.reportErased': '问题报告已清除',
    'file.saved': '已将 {name} 保存到您的下载文件夹',
    'file.savedChanges': '已保存 {name}，包含 {changes}。保存不会更改控制器。',
    'file.without': '以下内容无法使用，因此不在文件中：{fields}。',
    'file.unfinished': '以下内容您尚未输入完成，因此不在文件中：{fields}。',
    'source.none': '还没有可保存的设置。',
    'source.controller': '当前显示：{time} 从控制器读取的内容。',
    'source.expired':
        '当前显示：{time} 从控制器读取的内容。此后控制器并非一直有应答，所以现在可能已不同。',
    'source.file': '当前显示：文件 {name}，而不是控制器。',
    'source.last':
        '当前显示：断开连接之前，{time} 从控制器读取的内容。不是实时的。',

    // Problems. The code of the problem is added to these.
    'problem.unknown': '出了问题。详细信息：',
    'problem.alreadyConnected': '另一个连接仍处于打开状态。请先断开它。',
    'problem.blocked':
        '浏览器阻止了对适配器的访问。请检查此页面的权限，重新加载页面，然后重试。',
    'problem.bluetoothUnavailable':
        '无法使用蓝牙。请打开蓝牙，并在手机或电脑的设置中允许浏览器使用它。',
    'problem.bluetoothUnreachable':
        '适配器没有响应。请确认它已通电，靠近一些再重试。一个适配器同一时间只能连接一台设备。',
    'problem.bluetoothLost':
        '蓝牙连接已丢失，并且没有恢复。请靠近一些，然后重新连接。',
    'problem.notAnAdapter':
        '该设备不是串口适配器。请重新连接，并从列表中选择另一个。',
    'problem.adapterUnsupported':
        '此蓝牙适配器的工作方式尚不受支持。请在“文件”标签页上保存问题报告，并发送给作者。',
    'problem.cableLost':
        '与连接线的连接已丢失。请检查 USB 插头，然后重新连接。',
    'problem.cableOpen':
        '无法打开连接线。请关闭使用它的其他程序和页面，拔下连接线，重新插入，然后重试。',
    'problem.cableIsCanAdapter':
        '那是用于“CAN 录制”页面的 CAN 适配器。请选择用于控制器的蓝色连接线。',
    'problem.cableUnsupported':
        '此 USB 设备无法以这种方式工作。请尝试另一种连接方式，或换一根连接线。',
    'problem.sendStuck': '适配器停止接收数据，因此已断开连接。请重新连接。',
    'problem.sendFailed': '向适配器发送数据失败，因此已断开连接。请重新连接。',
    'problem.notPaired':
        '适配器还不认识本设备。请按住它的大按钮 3 秒，直到它闪烁青色，在 60 秒内重新开始，并允许配对。',
    'problem.notListening':
        '适配器没有确认它只监听，因此不会录制任何内容。请将它与车辆断开。',
    'problem.notRecordingAdapter':
        '该设备不是装有 Revvia Adapter 软件的 CAN 适配器。请重新开始，并选择另一个。',
    'problem.adapterFormat':
        '适配器的软件与此版本的 Revvia 不匹配。请更新两者。',
    'problem.adapterSettings':
        '适配器没有接受设置。请在车辆停好时将它关闭再打开，然后重新开始。',
    'problem.adapterChanged':
        '另一个页面或程序更改了适配器的设置，因此录制已结束。到那时为止的所有内容都已存储。请关闭那个页面或程序，然后开始新的录制。',
    'problem.adapterInUse':
        'Revvia 的另一个标签页正在使用适配器。请先在那里停止录制。',
    'problem.usbAccess':
        '浏览器无法打开 USB 适配器。请关闭使用它的其他程序和页面，或重新插入它。在 Linux 上，浏览器需要权限，请参阅此页面上的“Linux 上的 USB CAN 适配器”。',
    'problem.usbBusy':
        '另一个程序或驱动程序正在使用 USB 适配器。请关闭它。在 Linux 上，这通常是驱动程序 gs_usb，请参阅此页面上的“Linux 上的 USB CAN 适配器”。',
    'problem.usbUnknown':
        '此 USB 设备在这里不能用作 CAN 适配器。它需要 candleLight 软件 (gs_usb)。如果您的适配器显示为串口，请选择另一种 USB 适配器。',
    'problem.usbNotSilent':
        '此 USB 适配器无法只监听，因此不使用它。它的软件可能太旧。',
    'problem.usbBitRate': '此 USB 适配器无法使用这个速率。请选择另一个速率。',
    'problem.serialAccess':
        '浏览器无法打开 USB 适配器。请关闭使用它的其他程序和页面。如果您刚刚插入它，请等待一分钟。在 Linux 上，您需要权限，请参阅此页面上的“Linux 上的 USB CAN 适配器”。',
    'problem.serialNotSilent':
        '不能确定此 USB 适配器的软件只监听。它可能会干扰车辆的 CAN 总线，因此 Revvia 不使用它。请参阅此页面上的“用于 CANable 2 的软件”。',
    'problem.serialUnknown':
        '此 USB 设备的应答不像 Revvia 所知的 CAN 适配器。请重新插入并重试，或选择另一种 USB 适配器。另请参阅此页面上的“用于 CANable 2 的软件”。',
    'problem.usbSetup': 'USB 适配器没有接受设置。请重新插入并重试。',
    'problem.usbLost':
        '与 USB 适配器的连接已丢失，因此录制已结束。到那时为止的所有内容都已存储。请将适配器从电脑上拔下，因为它可能仍在 CAN 总线上活动。然后重新插入，并开始新的录制。',
    'problem.usbUnplugged':
        'USB 适配器在录制开始之前被拔下，或其连接已丢失。请重新插入并重试。',
    'problem.storageFull':
        '本设备上没有剩余空间，因此无法再存储任何内容。之前存储的内容仍然存在。请把您的录制和行程保存为文件，然后在这里删除它们。',
    'problem.storageFailed':
        '浏览器无法存储或读取此内容。原因可能是隐私窗口或设备空间已满。之前存储的内容仍然存在。',
    'problem.recordingDeleted':
        '此内容已不在本设备上。也许它已在另一个标签页中被删除。',
    'problem.rideFile':
        '这不是 Revvia 的行程文件，或者它已被更改或损坏。没有存储任何内容。',
    'problem.rideFileSize': '此文件太大，不可能是行程文件。',
    'problem.rideOpening':
        '在打开文件的过程中，另一个标签页删除了此行程。没有存储其中的任何内容。请重新打开文件。',
    'problem.rideVersion':
        '此行程文件来自另一个版本的 Revvia。请更新应用，然后重试。',
    'problem.disconnected': '与控制器的连接已结束。',
    'problem.writeOffline': '没有与控制器的连接。',
    'problem.writeNoRead': '控制器没有发送其设置。请检查连接，然后重试。',
    'problem.writeReadsDiffer':
        '已读取设置两次，但两次不相同。连接可能不良。请检查插头，然后重试。',
    'problem.writeChanged':
        '控制器的设置与屏幕上的设置不同。它可能是另一个控制器。请重新查看列表。',
    'problem.writeNoLive': '控制器没有说明电机是否静止。请重试。',
    'problem.writeMotor': '电机正在转动。请等待它静止，不要触碰转把。',
    'problem.writeFault':
        '控制器报告了故障，涉及控制器本身、其存储器或电机飞车，而您确认时还没有此故障。请将车辆电源关闭再打开。如果故障仍然存在，页面会询问您是否仍要写入。',
    'problem.writeFactory':
        '没有发送任何内容。这些设置可能会启动不存储任何设置的工厂模式，而您没有针对这些确切的值进行确认。请重新开始写入，并阅读警告。',
    'problem.writeNoBackup':
        '无法在本设备上存储备份。原因可能是隐私窗口或设备空间已满。',
    'problem.writeSlept':
        '本设备进入了睡眠或速度太慢，因此已停止。请保持屏幕打开。',
    'problem.writeNotRead': '控制器没有发送其设置，或两次发送的内容不相同。',
    'problem.writeOtherTab':
        'Revvia 的另一个标签页正在写入。请转到那个标签页。',
    'problem.writeTabBusy':
        'Revvia 的另一个标签页正在使用连接，并且不停止。请关闭所有其他标签页，然后重试。',
    'problem.writeAnswers':
        '控制器其实有应答，因此在没有备份的情况下，没有写入任何内容。请等待其设置显示出来，然后以正常方式写入。如果设置始终没有出现，请检查插头。',
    'problem.writeNoise':
        '收到了一些内容，但没有完整的应答。要么是连接不良，要么是适配器会重复所有发送的内容。因此没有人知道控制器是否真的没有应答，也没有写入任何内容。请检查插头，或使用另一个适配器。',
    'problem.writeOther':
        '您说过这是另一个控制器。请连接写入过的那个控制器进行比较。',
    'problem.writeWhich': '请先说明这是不是之前写入过的控制器。',
    'problem.writeCompared':
        '已先对控制器进行比较，其中没有之前写入的内容。请在此页面上查看，然后再决定写入什么。',
    'problem.writeUnreadable':
        '本设备存储了有关写入的内容，但无法读取，Revvia 不会覆盖它。请先将它搁置。相应的按钮在此页面上。',
    'problem.fileSize':
        '此文件太大，不可能是设置文件。请选择来自本软件或原版软件的 .ini 文件。',
    'problem.fileRead': '无法读取文件。请重新选择。',
    'problem.fileLine':
        '这不是设置文件。第 {line} 行不是 -128 到 255 之间的数字。',
    'problem.fileCount':
        '这不是完整的设置文件。它有 {count} 个数字，而应有 {expected} 个。',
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
    'dashboard.axes': '显示电机轴的值',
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
    'dashboard.legend': '曲线是 5 秒平均值。阴影区域从最低值到最高值。',
    'dashboard.historyNote':
        '这些数据会保留到应用关闭为止。要保留更长时间，请在“行程”页面上录制行程，或在“文件”标签页上保存。',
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
        '清除此列表？仍然存在的故障会重新出现。这不会更改控制器中的任何内容。',

    'metric.rpm': '电机转速',
    'metric.power': '电池功率',
    'metric.current': '电池电流',
    'metric.voltage': '电池电压',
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
    'fault.7': '转把错误',
    'fault.8': '飞车',
    'fault.9': '写入存储器：写入后到重启前属于正常现象',
    'fault.11': '启动自检失败',
    'fault.12': '控制器过热',
    'fault.13': '过流（软件）',
    'fault.14': '转把失效',
    'fault.15': '电流传感器错误 1',
    'fault.16': '电流传感器错误 2',
    'fault.17': '刹车失效',
    'fault.18': '霍尔传感器选择错误',
    'fault.19': '驱动故障',
    'fault.20': 'MOSFET 上桥短路',
    'fault.21': '相线未连接',
    'fault.22': '相线短路',
    'fault.23': '控制器芯片失效',
    'fault.24': '预充电失败',
    'fault.27': '电机过热',
    'fault.31': '电池电量为 0',
    'fault.unknown': '未知故障 {bit}',

    // What to check
    'faultHelp.1':
        '电流远远过高。请停车，关闭车辆电源，查看电机线是否损坏或相碰。',
    'faultHelp.2':
        '电池电压过低。请给电池充电。如果电池已充满，请关闭车辆电源并查看电池的插头。',
    'faultHelp.3':
        '请关闭车辆电源，查看电机霍尔传感器的插头和细线是否进水或损坏。',
    'faultHelp.4':
        '电池电压过高。电池充满时刹车可能会出现这种情况。否则请检查充电器和过压限值。',
    'faultHelp.5':
        '控制器发现自身有问题。请将车辆电源关闭再打开。如果故障再次出现，控制器可能需要维修。',
    'faultHelp.6':
        '电机无法转动。请确认没有东西卡住电机或它所驱动的部件，并且刹车没有卡滞。',
    'faultHelp.7':
        '转把电压超出了限值。请松开转把，将车辆电源关闭再打开。如果故障再次出现，请关闭车辆电源并查看转把的插头。',
    'faultHelp.8':
        '电机在不该转动时转动了。不要使用车辆。请检查转把和电机设置。',
    'faultHelp.9':
        '写入设置后或自学习后，在重启之前这是正常的。如果重启后仍然存在，则原因未知，也许存储的设置有问题。在您将车辆电源关闭再打开并比较设置之前，不要使用车辆。',
    'faultHelp.11':
        '故障列表没有解释此故障。以下做法可能有帮助：关闭车辆电源，然后在不触碰转把和刹车的情况下重新打开。如果故障再次出现，请关闭车辆电源并查看它们的插头。',
    'faultHelp.12': '请停车，让控制器冷却。检查空气能否流通到控制器。',
    'faultHelp.13':
        '电流超过了限值。请更平缓地加速。如果故障再次出现，请关闭车辆电源并查看电机线。',
    'faultHelp.14':
        '控制器没有从转把得到正常的信号。不要使用车辆。请关闭车辆电源，查看转把的插头和电线。',
    'faultHelp.15':
        '控制器无法测量电流。请将车辆电源关闭再打开。如果故障再次出现，控制器可能需要维修。',
    'faultHelp.16':
        '控制器无法测量电流。请将车辆电源关闭再打开。如果故障再次出现，控制器可能需要维修。',
    'faultHelp.17':
        '请检查刹车开关是否正常工作，并确认刹车没有一直处于启动状态。使用车辆之前，请测试刹车。',
    'faultHelp.18':
        '霍尔传感器与设置不匹配。请检查电机设置。关闭车辆电源，查看传感器的插头。',
    'faultHelp.19':
        '控制器中驱动电机的部分报告了故障。原因也可能是电机或电机线。请关闭车辆电源，先查看粗的电机线。如果它们看起来正常，请让人检查电机和控制器。',
    'faultHelp.20':
        '控制器中的功率管已失效，或电机线相碰。请关闭车辆电源，不要把它移动很远。控制器可能需要维修。',
    'faultHelp.21':
        '三根粗的电机线中有一根没有接通。请关闭车辆电源并查看它们。',
    'faultHelp.22':
        '粗的电机线相互接触或碰到其他金属，或者控制器已失效。请关闭车辆电源并查看电线。',
    'faultHelp.23':
        '控制器内部有缺陷。请将车辆电源关闭再打开。如果故障再次出现，控制器需要维修。',
    'faultHelp.24':
        '通电时，控制器无法给其电容充电。请关闭车辆电源，查看电池和主继电器的插头。',
    'faultHelp.27': '请停车，让电机冷却。',
    'faultHelp.31':
        '电池报告电量已耗尽。请充电。如果电池已充满，请关闭车辆电源并查看它的插头。',
    'faultHelp.unknown':
        '本程序不认识此故障。请在“文件”标签页上保存问题报告，并发送给作者。',

    // Groups
    'group.battery': '电池电压',
    'group.current': '电流',
    'group.throttle': '转把电压',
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
    'option.brand.5': '光阳 (Guangyang)',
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
        '电池的电压等级。有一份手册说，它不得高于控制器的设计电压。',
    'field.overvoltage': '过压限值',
    'fieldHelp.overvoltage':
        '高于此电压时，控制器不给电机供电。设得过高可能会损坏控制器。设得过低会在电池充满时引起问题。',
    'field.softUndervoltage': '软欠压限值',
    'fieldHelp.softUndervoltage': '低于此电压时，控制器会降低功率以保护电池。',
    'field.underVoltage': '欠压限值',
    'fieldHelp.underVoltage': '低于此电压时，控制器停止给电机供电。',
    'field.undervoltageVariation': '欠压回差',
    'fieldHelp.undervoltageVariation':
        '因欠压停止后，电压必须回升这么多，车辆才会重新运行。',
    'field.voltageCalibration': '电压标定值',
    'fieldHelp.voltageCalibration':
        '校正测得的电池电压。这是没有单位的数值。各手册都说没有必要更改它。错误的值可能会引起误报的欠压或过压故障。',
    'field.doubleVoltageDetection': '双电压检测',
    'fieldHelp.doubleVoltageDetection':
        '允许使用比额定电压高一个或低一个电压等级的电池。',
    'field.doubleVoltageDetectHigh': '双电压默认值',
    'fieldHelp.doubleVoltageDetectHigh':
        '额定电压是两个电压中较低的还是较高的。',
    'field.busCurrentLimit': '电池电流限值',
    'fieldHelp.busCurrentLimit':
        '电池与控制器之间电流的限值。中文标签是“母线限流”，但该软件的其他版本和一份手册称之为再生电流：给电池充电的最大电流。',
    'field.phaseCurrentMax': '相线电流限值',
    'fieldHelp.phaseCurrentMax':
        '流向电机的电流的限值。这是没有单位的数值，因为没有任何手册说明它与安培的关系。各手册都说，只能从控制器原配的值往下调。设得过高会使控制器过热并毁坏。',
    'field.currentCalibration': '电流标定值',
    'fieldHelp.currentCalibration':
        '校正测得的电池电流。这是没有单位的数值。各手册都说没有必要更改它。',
    'field.throttleLowProtect': '低保护值',
    'fieldHelp.throttleLowProtect': '转把电压低于此值即为转把故障，例如断线。',
    'field.throttleStart': '起始电压',
    'fieldHelp.throttleStart':
        '高于此电压时，电机启动。它必须高于转把松开时的电压。',
    'field.throttleEnd': '转把到底电压',
    'fieldHelp.throttleEnd': '达到或高于此电压即为 100% 转把。',
    'field.throttleHighProtect': '高保护值',
    'fieldHelp.throttleHighProtect': '转把电压高于此值即为转把故障，例如短路。',
    'field.startingTorque': '起始扭矩',
    'fieldHelp.startingTorque':
        '起步时的扭矩。这适用于带变速箱的电机，通常应为 0。',
    'field.torqueSmoothingFactor': '结合扭矩',
    'fieldHelp.torqueSmoothingFactor':
        '使带变速箱的电机在齿轮啮合的瞬间更平顺。0 表示不进行平顺处理。',
    'field.rateOfRise': '上升斜率',
    'fieldHelp.rateOfRise': '拧动转把时，功率跟随的快慢。值越大越快。',
    'field.rateOfDecline': '下降斜率',
    'fieldHelp.rateOfDecline': '松开转把时，功率下降的快慢。值越大越快。',
    'field.softStart': '软启动',
    'fieldHelp.softStart': '从静止状态平缓地加速。',
    'field.softStartGrade': '软启动级别',
    'fieldHelp.softStartGrade': '手册说，级别越高，起步时的动力越大。',
    'field.secureBoot': '安全启动',
    'fieldHelp.secureBoot':
        '必须先操作安全开关，车辆才会运行。原版软件称之为“Secure boot”（安全启动使能），但它与软件安全无关。',
    'field.model': '产品型号',
    'fieldHelp.model': '控制器报告的型号。EM-200/2SP 会报告 EM-100S。',
    'field.brand': '厂家品牌',
    'fieldHelp.brand':
        '车辆制造商。大多数编号的作用未知。编号 15 不是品牌：在两个版本的固件中，它表示写入不会存储任何设置，只存储型号和隐藏的上限。之后控制器看起来就像是只读的。这是在代码中发现的，没有试过。Revvia 在写入 15 之前会发出警告。',
    'field.softwareVersion': '固件版本',
    'fieldHelp.softwareVersion': '控制器中软件的版本。',
    'field.hardwareVersion': '硬件版本',
    'fieldHelp.hardwareVersion': '控制器本身的版本。',

    'field.maxRpmGear1': '低速档速度',
    'fieldHelp.maxRpmGear1': '占电机最高转速的百分比。',
    'field.maxRpmGear2': '中速档速度',
    'fieldHelp.maxRpmGear2': '占电机最高转速的百分比。',
    'field.maxRpmGear3': '高速档速度',
    'fieldHelp.maxRpmGear3': '占电机最高转速的百分比。',
    'field.gear1AmpMax': '低速档电流',
    'fieldHelp.gear1AmpMax': '占最大电池电流的百分比。',
    'field.gear2AmpMax': '中速档电流',
    'fieldHelp.gear2AmpMax': '占最大电池电流的百分比。',
    'field.gearChangingSwitch': '换档方式',
    'fieldHelp.gearChangingSwitch': '如何换档。某个端口的功能必须与此匹配。',
    'field.defaultGear': '默认档位',
    'fieldHelp.defaultGear': '车辆电源打开时的档位。仅在用点动按钮换档时使用。',
    'field.sportCurrentLimit': '运动模式限流',
    'fieldHelp.sportCurrentLimit':
        '运动模式下的最大电池电流。在原版软件中，它位于“Sport mode”组。',
    'field.fluxWeakening': '运动模式弱磁值',
    'fieldHelp.fluxWeakening':
        '以扭矩为代价使电机转得更快。值越大越快，最大为 5000。',
    'field.sportModeTimeLimit': '运动模式有时间限制',
    'fieldHelp.sportModeTimeLimit':
        '在下面的时间之后退出运动模式。原版软件称之为“Automatic logout”（自动退出使能）。',
    'field.sportModeDuration': '运动模式持续时间',
    'fieldHelp.sportModeDuration': '有时间限制时，运动模式的最长时间。',
    'field.sportModeRecoveryTime': '运动模式恢复时间',
    'fieldHelp.sportModeRecoveryTime':
        '达到时间限制后，要经过多久才能重新使用运动模式。',
    'field.speedLimiter': '限速',
    'fieldHelp.speedLimiter': '限制车辆的速度。限速也可以是某个端口的功能。',
    'field.speedLimit': '限速比例',
    'fieldHelp.speedLimit': '限速时占最高速度的百分比。',
    'field.reverseSpeedMax': '倒车限速',
    'fieldHelp.reverseSpeedMax':
        '倒车时占最高速度的百分比。有一份手册说，为避免事故，不要使用超过 30 % 的值。',
    'field.cruiseControl': '巡航',
    'fieldHelp.cruiseControl': '需要一个具有巡航功能的端口。',
    'field.hillDescentControlHDC': '下坡电刹车辅助 (HDC)',
    'fieldHelp.hillDescentControlHDC':
        '高于下面的速度时，用电机制动。Sondors 曾用它来限制最高速度。有一份手册说，它不适用于轮毂电机，因为电机轴可能会松动。',
    'field.hillDescentControlSpeed': '下坡电刹车速度',
    'fieldHelp.hillDescentControlSpeed':
        '下坡电刹车辅助开始制动的最低电机转速。',
    'field.hillHoldControlHHC': '坡道驻车辅助 (HHC)',
    'fieldHelp.hillHoldControlHHC':
        '在坡上起步时使车辆保持不动。这会使控制器发热。有一份手册说它适用于三轮车。',
    'field.movingVehicleBooster': '移车助力',
    'fieldHelp.movingVehicleBooster':
        '推车时由电机提供助力。原版软件称之为“Moving vehicle booster”（移车助力使能）。',
    'field.movingVehicleBoosterSpeed': '移车助力限速',
    'fieldHelp.movingVehicleBoosterSpeed': '占电机最高转速的百分比。',
    'field.movingVehicleBoosterTorque': '移车助力扭矩',
    'fieldHelp.movingVehicleBoosterTorque':
        '助力时的最大扭矩。这是没有单位的数值。',

    'field.motorVType': '电机类型',
    'fieldHelp.motorVType':
        '磁铁的安装方式。轮毂电机通常是表贴式，中置电机通常是 V 型。',
    'field.polePairs': '电机极对数',
    'fieldHelp.polePairs': '电机的极对数。错误的值会得出错误的速度。',
    'field.hallShiftAngle': '霍尔相移角',
    'fieldHelp.hallShiftAngle': '必须与电机匹配。错误的值可能会使电机飞车。',
    'field.exchangeHallYellowBlue': '霍尔黄蓝对调',
    'fieldHelp.exchangeHallYellowBlue':
        '无需改动接线，即可使控制器与电机匹配。',
    'field.exchangePhaseBlueGreen': '相线蓝绿对调',
    'fieldHelp.exchangePhaseBlueGreen':
        '无需改动接线，即可使控制器与电机匹配。',
    'field.motorRotationReversed': '电机方向',
    'fieldHelp.motorRotationReversed': '电机朝哪个方向转动。',
    'field.motorKP': '电机 KP',
    'fieldHelp.motorKP':
        '调整电机启动时的声音和共振。如果电机噪声大，请调低它。原版软件误称之为“High Flux-Weakening Value”。',
    'field.fluxWeakeningKI': '弱磁 KI',
    'fieldHelp.fluxWeakeningKI':
        '调整高速时的振动。从 100 到 1200，步长为 50。',
    'field.weakFluxCalibration': '弱磁系数值',
    'fieldHelp.weakFluxCalibration':
        '弱磁使电机转得更快时，调整 D 轴和 Q 轴的电压和电流。手册中是一边观察电机轴的值，一边调整它。',
    'field.fluxCompensation': '弱磁补偿系数',
    'fieldHelp.fluxCompensation':
        '其他版本称之为 MTPA，即最大扭矩电流比：以最小的相线电流获得最大的扭矩。',
    'field.overModulation': '过调制 (KD)',
    'fieldHelp.overModulation':
        '提高电机的额定转速，并降低其空载电流。手册说，轮毂电机为 0 到 14，中置电机为 10 到 20。',
    'field.damping': '阻尼',
    'fieldHelp.damping':
        '防止电机自行转动。手册说使用 10 到 30，但其他版本将它用于牵引力控制，数值要大得多。',
    'field.startPhaseCurrent': '起步相线电流',
    'fieldHelp.startPhaseCurrent':
        '加速初段的相线电流限值。不得高于相线电流限值。原版软件误称之为“Mid Flux-Weakening Value”。',
    'field.phaseLimitCurrent': '降低后的相线电流',
    'fieldHelp.phaseLimitCurrent':
        '很可能是保护时间过后的相线电流限值。原版软件误称之为“High Flux-Weakening Value”。',
    'field.phaseLimitTime': '保护时间',
    'fieldHelp.phaseLimitTime':
        '允许最大相线电流持续多久，以保护电容。原版软件误称之为“Mid Flux-Weakening Value”。',
    'field.motorHighTemp': '电机：开始降低功率',
    'fieldHelp.motorHighTemp':
        '第一级保护。需要一个设为正确的电机温度传感器的端口。',
    'field.motorOverTemp': '电机：进一步降低功率',
    'fieldHelp.motorOverTemp': '第二级保护。',
    'field.motorMaxTemp': '电机：停止',
    'fieldHelp.motorMaxTemp': '达到此温度时，不给电机供电。',
    'field.controllerTempLimit': '控制器：开始降低功率',
    'fieldHelp.controllerTempLimit':
        '比此温度高 20 °C (36 °F) 时，控制器完全停止。',
    'field.regenerativeBrakingEBS': '再生制动 (EBS)',
    'fieldHelp.regenerativeBrakingEBS':
        '电机制动并给电池充电的强度。0 表示关闭，适用于不能以这种方式充电的电池。',
    'field.lowBrake': '低刹',
    'fieldHelp.lowBrake':
        '中文标签是“低刹使能”，即接地的刹车开关。其他版本称之为“电机降噪”，并说除非把弱磁补偿系数提高 25，否则电机在高速时会转得过快。',
    'field.speedometerOutputOneLin': '车速表信号',
    'fieldHelp.speedometerOutputOneLin':
        '仪表所需的信号。某个端口的功能必须与此匹配。Sondors Metacycle 使用一线通信号。',
    'field.speedometerAdjustment': '车速表校正',
    'fieldHelp.speedometerAdjustment':
        '校正仪表上的速度。它等于实际速度除以显示的速度，再乘以 16384。',

    // Ports
    'ports.intro':
        '控制器各引脚的作用。已使用的排在前面。点按引脚或设置的名称，查看它的作用。在您把更改写入控制器或保存为文件之前，更改只留在应用中。',
    'portPart.Fud': '变体',
    'portPartHelp.Fud':
        '有些功能有多个变体。原版软件只称它们为 F、U 和 D。对于霍尔车速表输出，F 用于数字，U 用于速度。',
    'portPart.Io': '方向',
    'portPartHelp.Io': '控制器是读取此引脚还是驱动它。它必须与功能匹配。',
    'portPart.La': '另一种有效电平',
    'portPartHelp.La': '反转使功能开启的电压。原版软件称之为 LA。',
    'portPart.Program': '功能',
    'portPartHelp.Program':
        '此引脚的用途。它必须与所接的部件匹配，也必须与属于该功能的其他设置匹配。',
    'portPart.Sw': '点动',
    'portPartHelp.Sw': '用于会自动弹回的按钮，而不是开关。原版软件称之为 SW。',
    'portPartOriginal.Fud': 'Page 5, F/U/D',
    'portPartOriginal.Io': 'Page 5, IO',
    'portPartOriginal.La': 'Page 5, LA',
    'portPartOriginal.Program': 'Page 5, {number}: {name}',
    'portPartOriginal.Sw': 'Page 5, SW',
    'ports.activeLevel': '另一种有效电平 (LA)',
    'ports.input': '输入',
    'ports.momentary': '点动 (SW)',
    'ports.output': '输出 (IO)',
    'ports.unknown': '未知功能 ({number})',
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
    'portFunction.49': '转把使能',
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
    'portFunction.63': '通过 CAN 的转把信号',
    'portFunction.64': '驻车、倒车、巡航和跛行模式',
    'portFunction.66': '驻车、倒车、换档和跛行模式',
    'portFunction.67': '钥匙联锁',
    // It isn't known what these do. The number is the one in the original
    // software, which counts from 1. Its name is shown below this.
    'portFunction.18': '未知功能 (19)',
    'portFunction.20': '未知功能 (21)',
    'portFunction.22': '未知功能 (23)',
    'portFunction.28': '未知功能 (29)',
    'portFunction.43': '未知功能 (44)',
    'portFunction.48': '未知功能 (49)',
    'portFunction.59': '未知功能 (60)',
    'portFunction.62': '未知功能 (63)',
    'portFunction.70': '未知功能 (71)',
    'portFunction.71': '未知功能 (72)',
    'portFunction.72': '未知功能 (73)',
    'portFunction.73': '未知功能 (74)',
    'portFunction.74': '未知功能 (75)',
    'portFunction.118': '未知功能 (119)',
    'portFunction.119': '未知功能 (120)',
    // The CAN ID of the controller
    'portFunction.120': 'CAN ID H',
    'portFunction.121': 'CAN ID G',
    'portFunction.122': 'CAN ID F',
    'portFunction.123': 'CAN ID E',
    'portFunction.124': 'CAN ID D',
    'portFunction.125': 'CAN ID C',
    'portFunction.126': 'CAN ID B',
    'portFunction.127': 'CAN ID A',

    // Dangerous
    'dangerous.intro':
        '这些功能可能会使车辆移动，或使控制器停止工作。它们需要确认，并且在写入控制器之前需要再次确认。',
    'dangerous.canId': 'CAN ID',
    'dangerous.canIdHelp':
        '要更改此项，请在“端口”标签页上选择某个端口的功能。控制器很可能只监听八个 CAN ID 中的一个。功能为“CAN ID A”到“CAN ID H”之一的端口很可能用于选择它。更改之后，使用旧 ID 的程序可能无法再连接到控制器，看起来就像它坏了一样。',
    'dangerous.canIdNone': '没有端口选择 CAN ID，因此很可能是默认值 (A)。',
    'dangerous.canIdPort': '由端口 {name} 选择',
    'dangerous.remote': '远程控制',
    'dangerous.remoteHelp': '由软件代替驾驶者控制转把和档位。电机可能会转动。',
    'dangerous.firmware': '固件下载',
    'dangerous.firmwareHelp':
        '替换控制器中的软件。在知道如何从失败的下载中恢复之前，此功能一直不可用。',
    'dangerous.unavailable': '尚不可用',
};
