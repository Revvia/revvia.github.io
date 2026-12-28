import type { LanguageData } from '../../i18n/languages';

// The Simplified Chinese texts of en-us-capture.ts, in the same order
export const zhCapture: LanguageData = {
    'capture.title': 'CAN 录制',

    // Choices
    'capture.adapter': '适配器',
    'capture.source.bluetooth': '蓝牙 CAN 适配器',
    'capture.source.usb': '装有 candleLight 的 USB CAN 适配器',
    'capture.source.usbSerial': '作为串口的 USB CAN 适配器',
    'capture.bitRate': 'CAN 总线的速率',
    'capture.kbit': '{count} kbit/s',

    // Recording
    'capture.start': '开始录制',
    'capture.stop': '停止录制',
    'capture.connecting': '正在连接适配器',
    'capture.questionParked': '车辆已停好，并且在录制期间一直停着。',
    'capture.questionAgree': '使用此适配器录制',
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
    'capture.busErrors':
        '只收到错误。速率很可能是错误的。请停止，然后尝试另一个速率。',
    'capture.warning.damaged': '适配器的一些消息无法读取，因此可能缺少一些帧。',

    // Marks
    'capture.mark': '标记',
    'capture.markKey': 'Alt+M',
    'capture.marks': '标记',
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
    'capture.step.actions': '刹车、模式和电池',
    'capture.quickMark.brake': '刹车',
    'capture.quickMark.mode': '模式已切换',
    'capture.quickMark.battery': '电池电量',
    'capture.step.settings': '读取设置',
    'capture.step.live': '实时数据',
    'capture.step.program': '另一个程序',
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
    'capture.notesFirst': '请在下面写下每个标记处发生了什么，然后保存文件。',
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
    'capture.unfinishedUsb':
        '如果 USB CAN 适配器仍然插着，请立即将它从电脑上拔下。即使没有 Revvia，它也可能一直在 CAN 总线上保持活动。',
    'capture.keep': '保留',
    'capture.save': '保存文件',
    'capture.saving': '正在准备文件：{percent} %',
    'capture.saveFailed': '无法准备文件。',
    'capture.showMarks': '标记和备注',
    'capture.delete': '删除',
    'capture.deleteQuestion':
        '从本设备上删除此录制？此操作无法撤销。您已保存的文件会保留。',
    'capture.deleteDetails': '{date}，{time}，{duration}，{frames} 帧',
    'capture.notExported': '您还没有将它保存为文件。',
    'capture.changedSinceExport': '自上次更改以来，您还没有将它保存为文件。',

    // Help
};
