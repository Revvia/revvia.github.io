import { html } from 'fudgel';
import type { LanguageData } from '../../i18n/languages';

// The Simplified Chinese texts of en-us-capture.ts, in the same order
export const zhCapture: LanguageData = {
    'capture.title': 'CAN 录制',
    'capture.contentsHtml': html` <p>
        录制文件包含来自 CAN
        适配器和另一个已连接适配器的所有内容；如果您在这里或为行程打开
        GPS，还包含 GPS 的内容。它<b>不会</b>自动上传到任何地方。
    </p>`,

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
    'capture.safety': '行驶中不要使用手机。',

    // Recording
    'capture.start': '开始录制',
    'capture.stop': '停止录制',
    'capture.connecting': '正在连接适配器',
    'capture.connectingHelp':
        '请在列表中选择您的适配器。如果手机询问是否配对，请允许。',
    'capture.question':
        '此适配器会参与 CAN 总线的通信。如果总线的速率实际上不是 {count} kbit/s，车辆的某些部件可能会停止工作，直到车辆电源关闭再打开。',
    'capture.continue': '继续',
    'capture.stopping': '正在存储最后的帧。这可能需要几秒钟。',
    // In the bar below every page, so these are short
    'capture.bar.recording': '正在录制 CAN',
    'capture.bar.stopping': '正在获取最后的帧',
    'capture.bar.disconnected': '适配器已断开',
    'capture.bar.errors': '只有错误，速率不对？',
    'capture.bar.quiet': '没有收到任何内容',
    'capture.bar.wrongSpeed':
        '没有收到任何内容。如果车辆电源已打开，请停止录制',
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
    'capture.live': '实时数据',
    'capture.positions': '位置',
    'capture.missingUnknown': '{count}，也许更多',
    'capture.neverReceived':
        '没有收到任何内容。车辆电源是否已打开？CAN H 和 CAN L 是否已连接，并且没有接反？如果这些都正确，请尝试另一个速率。',
    'capture.neverReceivedSpeed':
        '没有收到任何内容。如果车辆电源已打开，请停止录制，并将适配器从电脑上拔下：速率很可能是错误的，这会干扰 CAN 总线。',
    'capture.nothingNow':
        '现在没有收到任何内容。如果车辆电源已打开，请停止录制，重新插入适配器，然后开始新的录制。',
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

    // Also recorded
    'capture.gps': '录制 GPS 位置',
    'capture.connect': '连接控制器，同时录制它的实时数据',

    // Scripts: what to do for each mark
    'capture.script': '步骤清单',
    'capture.script.none': '无，只给标记编号',
    'capture.script.brakes': '刹车',
    'capture.script.switches': '车灯和开关',
    'capture.script.gears': '档位',
    'capture.script.own': '自定义',
    'capture.ownScript': '您的步骤清单，每个标记一行',
    'capture.scriptHelp': '按照显示的那一行操作，按“标记”，然后等待 2 秒。',
    'capture.scriptAgain': '从头开始',
    'capture.scriptDone': '步骤清单已完成。',
    'capture.back': '上一行',
    'capture.skip': '跳过',
    'capture.line.frontOn': '按下前刹车',
    'capture.line.frontOff': '松开前刹车',
    'capture.line.rearOn': '按下后刹车',
    'capture.line.rearOff': '松开后刹车',
    'capture.line.lightOn': '打开车灯',
    'capture.line.lightOff': '关闭车灯',
    'capture.line.leftOn': '打开左转向灯',
    'capture.line.leftOff': '关闭左转向灯',
    'capture.line.rightOn': '打开右转向灯',
    'capture.line.rightOff': '关闭右转向灯',
    'capture.line.hornOn': '按住喇叭',
    'capture.line.hornOff': '松开喇叭',
    'capture.line.standDown': '放下边撑',
    'capture.line.standUp': '收起边撑',
    'capture.line.gearLow': '切换到低速档',
    'capture.line.gearMid': '切换到中速档',
    'capture.line.gearHigh': '切换到高速档',
    'capture.line.reverseOn': '打开倒车',
    'capture.line.reverseOff': '关闭倒车',

    // The recording that just ended
    'capture.result.stored': '录制内容已存储：{duration}，{frames} 帧',
    'capture.result.short': '录制过早结束。已存储：{duration}，{frames} 帧',
    'capture.result.empty': '没有收到任何内容，因此此录制为空。',
    'capture.emptyHelp':
        '请检查车辆电源是否已打开、电线是否已连接，或尝试另一个速率。',
    'capture.emptyHelpSpeed':
        '请将适配器从电脑上拔下，然后检查电线和速率。如果车辆的某些部件现在不工作，请将车辆电源关闭再打开。',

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
    'capture.save': '保存文件',
    'capture.saveWith': '连同位置保存',
    'capture.saveWithout': '不带位置保存',
    'capture.positionsHelp': '此录制包含 GPS 位置，可能会显示您住在哪里。',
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
    'capture.exportedPart': '您只保存了不带位置的文件。',
    'capture.changedSinceExport': '自上次更改以来，您还没有将它保存为文件。',
    'capture.private': '文件包含车辆的所有消息、您的备注，也许还有设置和固件。',
};
