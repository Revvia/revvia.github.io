import { html } from 'fudgel';
import type { LanguageData } from '../../i18n/languages';

// The Simplified Chinese texts of en-us-capture.ts, in the same order
export const zhCapture: LanguageData = {
    'capture.title': 'CAN 录制',

    // Choices
    'capture.adapter': '适配器',
    'capture.source.bluetooth': '蓝牙 CAN 适配器',
    'capture.source.usb': '装有 candleLight 的 USB CAN 适配器',
    'capture.source.usbSerial': '作为串口的 USB CAN 适配器',
    'capture.unsupported.bluetooth': '此浏览器不支持蓝牙。',
    'capture.unsupported.usb': '此浏览器无法使用 USB 设备。',
    'capture.unsupported.usbSerial': '此浏览器无法使用串口。',
    'capture.bitRate': 'CAN 总线的速率',
    'capture.kbit': '{count} kbit/s',
    'capture.bitRateHelp': '请从 250 开始。',
    'capture.safetyHtml': html`
        <p>
            ⚠ 绝对不要在行驶中插入或重置适配器。请关闭它的终端电阻（120 欧姆）。
        </p>
    `,

    // Recording
    'capture.start': '开始录制',
    'capture.stop': '停止录制',
    'capture.connecting': '正在连接适配器',
    'capture.connectingHelp':
        '请在列表中选择您的适配器。如果手机询问是否配对，请允许。',
    'capture.question': '此适配器可能会干扰车辆',
    'capture.questionHtml': html`
        <p>
            它会应答其他设备的消息。速率错误时，它会干扰 CAN
            总线：车辆的某些部件可能会报告错误，或停止工作，直到车辆电源关闭再打开。有问题的适配器即使在速率正确时也可能如此。
        </p>
        <p>
            如果车辆显示错误，请停止录制，将适配器从电脑上拔下，并将车辆电源关闭再打开。如果此页面崩溃或被重新加载，或适配器不再应答，也请将它拔下。即使没有
            Revvia，它也可能仍在活动。
        </p>
        <p>它目前还没有活动。如果您不确定，请取消。</p>
    `,
    'capture.questionParked': '车辆已停好，并且在录制期间一直停着。',
    'capture.questionSpeed':
        '我查过了：这辆车的 CAN 总线速率是 {count} kbit/s。',
    'capture.questionAgree': '使用此适配器录制',
    'capture.stopping': '正在存储最后的帧。这可能需要几秒钟。',

    // In the bar below every page, so these are short
    'capture.bar.recording': '正在录制 CAN',
    'capture.bar.stopping': '正在获取最后的帧',
    'capture.bar.disconnected': '适配器已断开',
    'capture.bar.errors': '只有错误，速率不对？',
    'capture.bar.quiet': '没有收到任何内容',
    'capture.bar.wrongSpeed': '没有收到任何内容。如果车辆电源已打开，请停止',
    'capture.bar.space': '剩余空间很少',
    'capture.bar.lost': '缺少帧',
    'capture.bar.maybe': '可能缺少帧',
    'capture.bar.ended': '录制因出现问题而结束。',
    'capture.bar.notStarted': '录制没有开始。',
    'capture.bar.cutOff': '有一次录制被中断。',
    'capture.bar.cutOffUsb': '有一次录制被中断。请拔下 USB CAN 适配器',
    'capture.bar.show': '查看',
    // For screen readers
    'capture.announce.stored': '录制内容已存储',
    'capture.announce.empty': '没有收到任何内容。录制内容为空。',
    'capture.announce.short': '录制因出现问题而结束。',
    'capture.time': '时间',
    'capture.frames': '帧',
    'capture.rate': '每秒',
    'capture.missing': '缺少',
    'capture.missingUnknown': '{count}，也许更多',
    'capture.neverReceived':
        '没有收到任何内容。车辆电源是否已打开？CAN H 和 CAN L 是否已连接，并且没有接反？如果这些都正确，请尝试另一个速率。',
    'capture.neverReceivedSpeed':
        '没有收到任何内容。车辆电源关闭时，这是正常的。如果车辆电源已打开，请立即停止，并将适配器从电脑上拔下：速率很可能是错误的，它会干扰 CAN 总线。不要尝试其他速率。请先检查 CAN H 和 CAN L。',
    'capture.nothingNow':
        '现在没有收到任何内容。如果车辆电源已打开，请停止，在车辆停好时重新插入适配器，然后开始新的录制。',
    'capture.busErrors':
        '只收到错误。速率很可能是错误的。请停止，然后尝试另一个速率。',
    'capture.interrupted':
        '适配器已断开。正在尝试重新连接。请靠近一些，并检查它的供电。',
    'capture.lowSpace': '本设备的空间快满了。空间用完时，录制就会结束。',
    'capture.warning.lost': '缺少一些帧，因为适配器或连接太慢。',
    'capture.warning.lostUnknown': '缺少一些帧，没有人知道缺少多少。',
    'capture.warning.damaged': '适配器的一些消息无法读取，因此可能缺少一些帧。',
    'capture.warning.interrupted': '与适配器的连接曾中断，因此可能缺少一些帧。',
    'capture.warning.background': '此页面曾在后台，因此可能缺少一些帧。',

    // Marks
    'capture.mark': '标记',
    'capture.markKey': 'Alt+M',
    'capture.marks': '标记',
    'capture.marksHelp': '有事情发生时，请按“标记”，例如在您按下刹车时。',
    'capture.markSet': '标记 {mark}，时间 {time}',
    'capture.markTitle': '标记 {mark}',
    'capture.markTime': '{time}（开始后 {passed}）',
    'capture.markNote': '标记 {mark} 的备注',
    'capture.notePlaceholder': '发生了什么？',
    'capture.undo': '撤销',
    'capture.undoMark': '撤销标记 {mark}',
    'capture.undone': '已撤销',
    'capture.restore': '恢复',
    'capture.restoreMark': '恢复标记 {mark}',

    // Guided steps
    'capture.steps': '引导步骤',
    'capture.step.quiet': '安静一分钟',
    'capture.stepHelp.quiet':
        '请断开 Revvia 与控制器的连接。让车辆电源保持打开并停好，一分钟内不要触碰任何东西。',
    'capture.step.actions': '刹车、模式和电池',
    'capture.stepHelp.actions':
        '一次只做一件事：在那一刻按下对应的按钮，然后等待几秒钟。请握住刹车一会儿。把电池电量写入备注。',
    'capture.quickMark.brake': '刹车',
    'capture.quickMark.mode': '模式已切换',
    'capture.quickMark.battery': '电池电量',
    'capture.step.settings': '读取设置',
    'capture.stepHelp.settings':
        '重新读取设置。需要用控制器自己的适配器连接控制器。',
    'capture.step.live': '实时数据',
    'capture.stepHelp.live':
        '读取一分钟的实时数据，以便比较已知的值。需要用控制器自己的适配器连接控制器。',
    'capture.step.program': '另一个程序',
    'capture.stepHelp.program':
        '例如固件刷写。请在它即将开始之前启动，并在它完成后结束。',
    'capture.stepStartButton': '开始',
    'capture.stepEndButton': '结束',
    'capture.stepRunning': '进行中',
    'capture.stepLeft': '剩余秒数：{count}',
    'capture.stepConnect': '连接控制器',
    'capture.stepDisconnect': '断开控制器',
    'capture.notQuiet': '控制器已连接，所以这并不安静。请先断开它。',

    // The recording that just ended
    'capture.result.stored': '录制内容已存储：{duration}，{frames} 帧',
    'capture.result.short': '录制过早结束。已存储：{duration}，{frames} 帧',
    'capture.result.empty': '没有收到任何内容，因此此录制为空。',
    'capture.emptyHelp':
        '请检查车辆电源是否已打开、电线是否已连接，或尝试另一个速率。',
    'capture.emptyHelpSpeed':
        '请将适配器从电脑上拔下，然后检查电线，以及车辆电源是否已打开。不要用此适配器尝试其他速率：错误的速率会干扰 CAN 总线。如果车辆现在有什么不工作，请将车辆电源关闭再打开。',
    'capture.notesFirst': '请在下面写下每个标记处发生了什么，然后保存文件。',
    'capture.share': '如果您想提供帮助，请保存文件并发送给作者（参见“关于”）。',
    'capture.another': '再次录制',

    // Stored recordings
    'capture.recordings': '本设备上的录制',
    'capture.noRecordings': '还没有录制。',
    'capture.recordingFrom': '{date}，{time}',
    'capture.recordingDetails': '{duration}，{frames} 帧，{size}',
    'capture.megabytes': '{count} MB',
    'capture.space': '录制占用 {used}。大约还可以存储 {left}。',
    'capture.spaceUnknown': '录制占用 {used}。',
    'capture.inOtherTab': '正在另一个标签页中录制',
    'capture.cutOff': '缺少结尾部分。',
    'capture.unfinished':
        '{date}，{time} 的录制被中断。到 {end} 为止的内容已存储。',
    'capture.unfinishedUsb':
        '如果 USB CAN 适配器仍然插着，请立即将它从电脑上拔下。即使没有 Revvia，它也可能一直在 CAN 总线上保持活动。',
    'capture.keep': '保留',
    'capture.save': '保存文件',
    'capture.saving': '正在准备文件：{percent} %',
    'capture.saveFailed': '无法准备文件。',
    'capture.saveIncomplete':
        '文件已保存，但浏览器无法读取所有帧。文件中说明了缺少多少帧。',
    'capture.showMarks': '标记和备注',
    'capture.delete': '删除',
    'capture.deleteQuestion':
        '从本设备上删除此录制？此操作无法撤销。您已保存的文件会保留。',
    'capture.deleteDetails': '{date}，{time}，{duration}，{frames} 帧',
    'capture.deleteAll': '删除所有录制',
    'capture.deleteAllQuestion':
        '从本设备上删除所有这些录制？此操作无法撤销。已保存的文件会保留，仍在进行的录制也会保留。',
    'capture.deleteAllDetails':
        '录制数量：{count}。未保存为文件，或在那之后已更改：{unsaved}。',
    'capture.deletingAll': '正在删除录制',
    'capture.notExported': '您还没有将它保存为文件。',
    'capture.changedSinceExport': '自上次更改以来，您还没有将它保存为文件。',

    // Help
    'capture.private':
        '分享文件之前请注意：它包含车辆的所有消息、您的备注，也许还有设置；如果录制了刷写过程，还包含固件。',
};
