import { html } from 'fudgel';
import type { LanguageData } from '../../i18n/languages';

// The Simplified Chinese texts of en-us-capture.ts, in the same order
export const zhCapture: LanguageData = {
    'capture.title': 'CAN 录制',
    'capture.intro':
        '把车辆 CAN 总线上的消息录制到文件中，以便弄清它们的含义。这需要第二个用于监听的适配器。控制器可以同时用它自己的连接线连接，但不是必须的。',
    'capture.notReport':
        '如果 Revvia 有问题，请改用控制器页面“文件”标签页上的问题报告。',

    // Choices
    'capture.adapter': '适配器',
    'capture.source.bluetooth': '蓝牙 CAN 适配器',
    'capture.source.usb': '装有 candleLight 的 USB CAN 适配器',
    'capture.source.usbSerial': '作为串口的 USB CAN 适配器',
    'capture.sourceHelp.bluetooth':
        '装有 Revvia Adapter 软件的自制适配器，名称为“BLE Adapter”。首次使用时，请按住它的大按钮 3 秒，直到它闪烁青色。然后在 60 秒内开始，并允许配对。用于串口接头的常见蓝牙适配器在这里不起作用。',
    'capture.sourceHelp.usb':
        '装有 candleLight 软件 (gs_usb) 的适配器，在电脑上使用。如果浏览器显示的列表中没有您的适配器，请关闭列表，并选择作为串口的那一种。用于控制器的蓝色 USB 连接线在这里不起作用。',
    'capture.sourceHelp.usbSerial':
        '显示为串口的 CANable 2，在电脑上使用。它出售时常带的软件并不只是监听，还会应答其他设备的消息。如果您的适配器装有这种软件，Revvia 会在开始之前询问您。装有 CANable 2.5 软件时，它只监听。请参阅下面的“用于 CANable 2 的软件”。如果浏览器显示的列表中没有您的适配器，请关闭列表，并选择装有 candleLight 的那一种。用于控制器的蓝色 USB 连接线在这里不起作用。',
    'capture.unsupported.bluetooth':
        '此浏览器不支持蓝牙。请使用 Android 上的 Chrome，或电脑上的 Chrome 或 Edge。',
    'capture.unsupported.usb':
        '此浏览器无法使用 USB 设备。请使用电脑上的 Chrome 或 Edge。',
    'capture.unsupported.usbSerial':
        '此浏览器无法使用串口。请使用电脑上的 Chrome 或 Edge。',
    'capture.bitRate': 'CAN 总线的速率',
    'capture.kbit': '{count} kbit/s',
    'capture.bitRateHelp':
        '请从 250 开始。例如，Sondors Metacycle 的车主报告为 250。',
    'capture.safety': '连接之前',
    'capture.safetyHtml': html`
        <ul>
            <li>只在车辆停好时连接适配器。绝对不要在行驶中插入或重置它。</li>
            <li>
                请关闭适配器的终端电阻（120
                欧姆，通常是一个小开关或跳线）。车辆有自己的终端电阻。
            </li>
            <li>
                Revvia 从不用此适配器在 CAN
                总线上发送任何消息。适配器只监听，但有一个例外：CANable 2
                如果装有它出售时常带的软件，还会应答其他设备的消息。Revvia
                会发现这一点，并先询问您。蓝牙适配器会确认它只监听，否则 Revvia
                不会开始。任何其他作为串口的 USB 适配器也必须说明这一点，但
                Revvia 无法检查它的硬件。对于装有 candleLight
                的适配器，总是会命令它只监听，但它无法确认自己确实如此。
            </li>
        </ul>
    `,

    // Recording
    'capture.start': '开始录制',
    'capture.stop': '停止录制',
    'capture.connecting': '正在连接适配器',
    'capture.connectingHelp':
        '如果浏览器显示列表，请在其中选择您的适配器。如果手机询问是否配对，请允许。',
    'capture.question': '此适配器并不只是监听',
    'capture.questionHtml': html`
        <p>
            此适配器的软件会忽略只监听的命令。它会像 CAN
            总线上的其他所有设备一样，应答总线上的消息。它自己不发送消息，Revvia
            也不用它发送消息。
        </p>
        <p>
            速率错误时，它会干扰车辆的 CAN
            总线。这时车辆的某些部件可能会报告错误或停止工作，直到车辆电源关闭并重新打开为止。它的时钟不太精确，因此即使速率正确，它也可能干扰消息。如果适配器质量差，这种情况可能会反复发生。
        </p>
        <p>
            如果车辆显示错误，请停止录制，将适配器从电脑上拔下，并将车辆电源关闭再打开。如果此页面崩溃或重新加载，或者适配器不再应答，也请拔下适配器。即使没有
            Revvia，它也可能在 CAN 总线上保持活动。
        </p>
        <p>
            适配器目前尚未在 CAN
            总线上活动。如果您不确定，请取消。装上其他软件后，它只监听。这是可选的，请参阅此页面上的“用于
            CANable 2 的软件”。
        </p>
    `,
    'capture.questionParked': '车辆已停好，并且在录制期间一直停着。',
    'capture.questionSpeed': '{count} kbit/s 是这辆车 CAN 总线的正确速率。',
    'capture.questionAgree': '使用此适配器录制',
    'capture.stopping': '正在从适配器获取最后的帧并存储。这可能需要几秒钟。',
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
        '没有收到任何内容。车辆电源是否已打开？CAN H 和 CAN L 是否已连接，并且没有接反？如果都正确，请尝试另一个速率。',
    'capture.neverReceivedSpeed':
        '没有收到任何内容。车辆电源仍关闭时，这是正常的。如果车辆电源已打开但仍然没有收到任何内容，请立即停止，并将适配器从电脑上拔下。速率很可能是错误的，这时此适配器会干扰 CAN 总线。它无法报告这一点。不要用它尝试其他速率。再次录制之前，请检查 CAN H 和 CAN L 是否已连接，并且没有接反。',
    'capture.nothingNow':
        '目前没有收到任何内容。车辆电源是否仍然打开？如果是，请停止，在车辆停好时重新插入适配器，然后开始新的录制。',
    'capture.busErrors':
        '只收到错误。速率很可能是错误的。请停止，然后尝试另一个速率。',
    'capture.interrupted':
        '适配器已断开。正在尝试重新连接。请靠近一些，并检查适配器是否已通电。',
    'capture.lowSpace': '本设备上的剩余空间很少。空间用完时，录制就会结束。',
    'capture.warning.lost': '此录制中缺少一些帧，因为适配器或连接太慢。',
    'capture.warning.lostUnknown': '此录制中缺少一些帧，没有人知道缺少多少。',
    'capture.warning.damaged': '适配器的一些消息无法读取，因此可能缺少一些帧。',
    'capture.warning.interrupted':
        '与适配器的连接曾中断一段时间，因此可能缺少一些帧。',
    'capture.warning.background':
        '此页面曾在后台停留一段时间，因此可能缺少一些帧。录制时请保持页面打开。',

    // Marks
    'capture.mark': '标记',
    'capture.markKey': 'Alt+M',
    'capture.marks': '标记',
    'capture.marksHelp':
        '在事情发生的那一刻按“标记”，例如在您按下刹车时。您可以稍后再写下那是什么。',
    'capture.markSet': '标记 {mark}，时间 {time}',
    'capture.markTitle': '标记 {mark}',
    'capture.markTime': '{time}（开始后 {passed}）',
    'capture.markNote': '标记 {mark} 的备注',
    'capture.noMarks': '还没有标记。',
    'capture.notePlaceholder': '发生了什么？',
    'capture.undo': '撤销',
    'capture.undoMark': '撤销标记 {mark}',
    'capture.undone': '已撤销',
    'capture.restore': '恢复',
    'capture.restoreMark': '恢复标记 {mark}',

    // Guided steps
    'capture.steps': '引导步骤',
    'capture.stepsHelp':
        '这些步骤是可选的。每个步骤都会在开始和结束时设置一个标记。',
    'capture.step.quiet': '安静一分钟',
    'capture.stepHelp.quiet':
        '只连接适配器，不连接控制器的连接线。车辆已停好，电源已打开。一分钟内不要触碰任何东西。这会显示在没有请求时发送的内容。',
    'capture.step.actions': '刹车、模式和电池',
    'capture.stepHelp.actions':
        '一次只做一件事，在那一刻按下对应的按钮，两件事之间等待几秒钟。请握住刹车手柄一会儿。对于电池，请把车辆仪表上的电量写入备注。',
    'capture.quickMark.brake': '刹车',
    'capture.quickMark.mode': '模式已切换',
    'capture.quickMark.battery': '电池电量',
    'capture.step.settings': '读取设置',
    'capture.stepHelp.settings':
        '需要用控制器自己的连接线连接控制器。会重新读取设置，完成后结束。',
    'capture.step.live': '实时数据',
    'capture.stepHelp.live':
        '需要用控制器自己的连接线连接控制器。会在一分钟内请求实时数据，以便把已知的值与 CAN 消息进行比较。',
    'capture.step.program': '另一个程序',
    'capture.stepHelp.program':
        '用于电脑上的程序所做的事情，例如固件刷写。请在它即将开始之前启动此步骤，并在它完成后结束此步骤。',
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
        '请将适配器从电脑上拔下。然后检查车辆电源是否已打开、电线是否已连接。不要用此适配器尝试其他速率，因为速率错误时它会干扰 CAN 总线。如果车辆现在有什么不工作，请将车辆电源关闭再打开。',
    'capture.notesFirst': '请在下面写下每个标记处发生了什么，然后保存文件。',
    'capture.share':
        '录制内容保留在本设备上。Revvia 不会上传它们。如果您想提供帮助，请保存文件并发送给作者（参见“关于”）。',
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
        '{date}，{time} 的录制被中断，例如因为页面被关闭。到 {end} 为止的所有内容都已存储。',
    'capture.unfinishedUsb':
        '如果 USB CAN 适配器仍然插着，请立即将它从电脑上拔下。即使没有 Revvia，它也可能一直在 CAN 总线上保持活动。',
    'capture.keep': '保留',
    'capture.save': '保存文件',
    'capture.saving': '正在准备文件：{percent} %',
    'capture.saveFailed': '无法准备文件。',
    'capture.saveIncomplete':
        '文件已保存，但浏览器无法读取此录制的所有帧。文件中说明了缺少多少帧。',
    'capture.showMarks': '标记和备注',
    'capture.delete': '删除',
    'capture.deleteQuestion':
        '从本设备上删除此录制？此操作无法撤销。您已保存的文件会保留。',
    'capture.deleteDetails': '{date}，{time}，{duration}，{frames} 帧',
    'capture.notExported': '您还没有将它保存为文件。',
    'capture.changedSinceExport': '自上次更改以来，您还没有将它保存为文件。',
    'capture.private':
        '分享文件之前请注意：它包含车辆在 CAN 总线上发送的所有内容，以及您的备注。如果连接了控制器，它还包含控制器的设置。如果录制了固件刷写，文件中可能包含固件。',

    // Help
    'capture.how': '如何连接适配器？',
    'capture.howHtml': html`
        <p>
            用于监听的适配器接到车辆的 CAN H 和 CAN L。要录制 Revvia
            或其他程序所做的事情，请同时把用于控制器的蓝色 USB
            连接线接到相同的两根线上。
        </p>
        <p>
            例如，Sondors Metacycle 储物格中的 USB
            接口就有这两根线。在那里，两个适配器需要一个连通全部四个触点的分线器，而不是
            USB 集线器。
        </p>
        <p>
            录制时，请保持此页面打开并处于前台。在此期间，您可以使用 Revvia
            的其他页面。
        </p>
    `,
    'capture.canable': '用于 CANable 2 的软件',
    'capture.canableHtml': html`
        <p>
            许多 CANable 2 适配器出售时所带的软件会忽略只监听的命令。它会应答
            CAN 总线上的每条消息。速率错误时，它还会干扰总线。这种软件在
            <code>lsusb</code> 中的名称以
            <code>normaldotcom/canable2.git</code> 结尾。Revvia
            会发现它，并在每次开始之前询问您。
        </p>
        <p>
            当此页面崩溃或重新加载时，或者当适配器不再应答时，任何 CANable 2
            都可能在 CAN 总线上保持活动。这时请将它从电脑上拔下。
        </p>
        <p>
            装上其他软件后，适配器只监听。这是可选的，但对车辆更安全。例如，Revvia
            可以与
            <a
                href="https://github.com/Elmue/CANable-2.5-firmware-Slcan-and-Candlelight"
                >CANable 2.5</a
            >
            配合使用，它自己会说明它只监听。它不是由 Revvia
            的作者制作的。它的手册说明了哪个文件适合您的适配器，以及如何安装。要把适配器用作串口，请选用以“Slcan2.5”开头的文件。以“Candlelight2.5”开头的文件用于另一种选择。
        </p>
        <p>
            请在适配器没有连接到车辆时进行此操作。如果您改动了开关或跳线，请重新关闭终端电阻。
        </p>
    `,
    'capture.linux': 'Linux 上的 USB CAN 适配器',
    'capture.linuxHtml': html`
        <h3>作为串口</h3>
        <p>
            您需要使用串口的权限。在大多数系统上，用户组
            <code>dialout</code>
            具有此权限。只需执行一次以下命令，然后注销并重新登录：
        </p>
        <p><code>sudo usermod -aG dialout $USER</code></p>
        <p>
            不需要其他操作。请不要同时使用
            <code>slcand</code
            >。如果刚插入适配器后无法打开它，请等待一分钟再重试。ModemManager
            服务会寻找调制解调器，可能正在使用它。
        </p>
        <h3>使用 candleLight</h3>
        <p>
            Linux 有自己的用于这些适配器的驱动程序，名为
            gs_usb。当它使用适配器时，浏览器就无法使用。浏览器还需要打开适配器的权限。
        </p>
        <ol>
            <li>
                只需一次：把这一行写入文件
                <code>/etc/udev/rules.d/70-candle-usb.rules</code
                >。如果您的适配器有其他编号（参见
                <code>lsusb</code>），请更改它们。
                <p>
                    <code
                        >SUBSYSTEMS=="usb", ATTRS{idVendor}=="1d50",
                        ATTRS{idProduct}=="606f", MODE="660",
                        TAG+="uaccess"</code
                    >
                </p>
                然后运行 <code>sudo udevadm control --reload</code>。
            </li>
            <li>插入适配器。</li>
            <li>
                之后每次都要让驱动程序释放它：
                <p><code>sudo modprobe -r gs_usb</code></p>
            </li>
        </ol>
        <p>
            不使用 Revvia 时，驱动程序和 can-utils 中的
            <code>candump</code> 也可以录制，但没有标记：
        </p>
        <p>
            <code
                >sudo modprobe gs_usb<br />sudo ip link set can0 up type can
                bitrate 250000 listen-only on<br />candump -L can0 &gt;
                recording.log</code
            >
        </p>
    `,
};
