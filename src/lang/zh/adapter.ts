import type { LanguageData } from '../../i18n/languages';

// The Simplified Chinese texts of en-us-adapter.ts, in the same order
export const zhAdapter: LanguageData = {
    'install.title': '安装适配器固件',
    'install.about': '关于蓝牙 CAN 适配器',
    'install.board':
        '仅适用于 M5Stack AtomS3-Lite。Revvia 会拒绝大多数其他开发板，但并不能把其他开发板全部识别出来。',
    'install.warning':
        '只连接 USB-C，不要连接任何其他东西。绝对不要同时将适配器连接到车辆。',
    'install.replaces':
        '这会替换适配器上的程序。如果适配器上有由 Revvia 安装且能正常工作的固件，手机和电脑会保持配对。否则适配器会忘记它们，安装后的步骤会说明如何重新配对。',
    'install.unsupported':
        '此浏览器无法安装固件。请在电脑上使用 Chrome 或 Edge。',
    'install.before': '安装之前',
    'install.picture': '装在 CAN 底座上的适配器。圆圈标出的是侧面的小按钮。',
    'install.step.unplug':
        '请断开适配器与所有东西的连接，包括与车辆的连接。请将其他类似的开发板从这台电脑上断开，因为可能会选错，误将其他开发板上的程序覆盖。',
    'install.step.plug':
        '请用未经改装的 USB-C 线缆将适配器连接到这台电脑。绝对不要使用您为车辆自制的那根线缆。有些线缆只能充电，无法使用。',
    'install.step.hold':
        '请按住侧面的小按钮约 2 秒，直到绿灯亮起。然后松开。灯会再次熄灭。',
    'install.step.choose':
        '请按“安装”，然后在列表中选择适配器。它的名称通常是“USB JTAG/serial debug unit”。',
    'install.start': '安装',
    'install.again': '再次安装',
    'install.cancelled':
        '没有选择任何设备。如果列表是空的，请换一根可以传输数据的 USB-C 线缆，或换一个 USB 接口。然后再次按住侧面的按钮，直到绿灯亮起。',
    'install.keepConnected': '不要拔下适配器，并让此页面保持打开。',
    'install.state.loading': '正在加载并检查固件文件',
    'install.state.connecting': '正在连接适配器',
    'install.state.checking': '正在检查是否为正确的开发板',
    'install.state.writing': '正在安装',
    'install.state.verifying': '正在比对已安装的内容',
    'install.state.restarting': '正在重启适配器',
    'install.state.done': '固件已在适配器上，并且已回读检查。',
    'install.done': '已安装',
    'install.after.press':
        '请短按一次侧面的小按钮。这会启动新固件。在此之前，灯可能一直不亮。',
    'install.after.base':
        '请拔下 USB-C。如果适配器没有装在它的 CAN 底座上，请装上。然后重新连接 USB-C。',
    'install.after.light':
        '如果灯以蓝色缓慢地渐亮渐暗，就表示它工作正常。如果灯一直不亮，请再次安装。如果红灯每次亮较长时间，中间短暂熄灭，则表示 CAN 硬件没有启动。这时不要将适配器连接到车辆。',
    'install.after.pair':
        '要使用蓝牙，请逐一配对每部手机或每台电脑。如果该设备以前配对过，请先在它的蓝牙设置中删除“Revvia CAN Bridge”。在该设备上打开“CAN 录制”页面，选择“蓝牙 CAN 适配器”。然后按住适配器顶部的大按钮 3 秒，直到它闪烁青色，再松开。在 60 秒内按“开始录制”，并允许配对。',
    'install.after.paired':
        '以前配对过的手机和电脑仍然保持配对。现在它们还可以读取和写入 Votol 控制器的设置。要配对新设备，请按住顶部的大按钮 3 秒，直到它闪烁青色，松开，然后在 60 秒内连接。要让适配器忘记全部设备，请按住顶部的大按钮 10 秒，直到它变成白色。',
    'install.after.use':
        '要录制，请在“CAN 录制”页面上使用它。要查看或更改 Votol 控制器的设置，请在“连接”页面上按“蓝牙适配器”或“USB 适配器”。它不能同时录制和处理设置。',

    'problem.firmwareDamaged':
        '固件文件与此版本的 Revvia 不匹配，因此没有安装任何内容。如果 Revvia 提示有更新，请安装更新。然后重试。',
    'problem.firmwareMissing':
        '无法加载固件，因此没有安装任何内容。请检查互联网连接。如果 Revvia 提示有更新，请安装更新。然后重试。',
    'problem.installConnect':
        '适配器没有响应。这次尝试没有更改它上面的任何内容。请拔下它，重新连接，按住侧面的按钮直到绿灯亮起，然后重试。',
    'problem.installIncomplete':
        '安装没有完成，因此适配器现在无法工作。这可以修复：请拔下它，重新连接，按住侧面的按钮直到绿灯亮起，然后再次安装。',
    'problem.installForSettings':
        '适配器已为设置而连接。请先在“连接”页面上断开它，再安装。',
    'problem.installInUse':
        '无法打开适配器，因此没有更改它上面的任何内容。请关闭使用它的其他程序和标签页。然后拔下它，重新连接，并等待一分钟。对于 Linux，请参阅“如何开始使用？”。',
    'problem.installOtherBoard':
        '这似乎不是 M5Stack AtomS3-Lite，或者它已被锁定。没有更改它上面的任何内容。如果它确实是这种开发板，请拔下它，然后重试。如果不是，请拔下它并重新连接，以启动它自己的程序。',
    'problem.installOtherDevice':
        '这是另一个设备，因此没有更改它上面的任何内容。请在列表中选择适配器。',
    'problem.installRecording': '正在录制。请先停止录制，再安装。',
};
