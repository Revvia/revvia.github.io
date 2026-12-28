import { html } from 'fudgel';
import type { LanguageData } from '../../i18n/languages';
import { zhCapture } from './capture';
import { zhController } from './controller';
import { zhRide } from './ride';

export { terms } from './terms';

// The Simplified Chinese texts of en-us.ts, in the same order
export const strings: LanguageData = {
    ...zhCapture,
    ...zhController,
    ...zhRide,

    // About page
    'about.build': '构建于 {date}，使用 Node.js {node} ({system})',
    'about.changes': '此版本中的更改',
    'about.copied': '版本信息已复制',
    'about.copy': '复制版本信息',
    'about.html': html`
        <p>
            Revvia 是一款免费的开源应用，用于显示和更改 Votol
            电机控制器的设置，并显示其实时数据。这些控制器用于摩托车、踏板车、卡丁车和其他电动车辆，例如
            Sondors
            Metacycle。在您把更改保存为文件或写入控制器之前，更改只留在屏幕上。错误的设置可能会使车辆变得危险或损坏车辆。无论是否安装，都可以使用本应用。加载一次之后，它也可以离线使用。
        </p>
        <p>
            您有建议、错误报告，或能让本软件变得更好的其他想法吗？请前往
            <a href="https://github.com/Revvia/revvia.github.io/">GitHub</a>
            上的项目页面创建 issue。您也可以
            <a href="mailto:fidian@rumkin.com">通过电子邮件</a> 直接联系作者。
        </p>
    `,
    'about.notCopied': '浏览器不允许复制',
    'about.title': '关于',
    'about.version': '版本 {version}',

    // Application-related and global strings
    'app.pageTitle': '{page} - Revvia',
    'app.subtitle': ' - Votol 控制器设置与实时数据',
    'app.title': 'Revvia',

    // Connection page
    'connect.bluetooth': '蓝牙适配器',
    'connect.bluetoothUnsupported':
        '此浏览器不支持蓝牙。请使用 Android 上的 Chrome，或电脑上的 Chrome 或 Edge。',
    'connect.cable': 'USB 连接线',
    'connect.cableUnsupported':
        '此浏览器无法使用 USB 连接线。请使用 Android 上的 Chrome，或电脑上的 Chrome 或 Edge。',
    'connect.choose': '如果浏览器显示列表，请在其中选择您的适配器。',
    'connect.general':
        '把适配器连接到控制器，打开车辆电源，然后选择。USB 连接线用于 CAN 总线或串口接头，具体取决于连接线。带 USB-C 的手机需要一个 USB-C 转 USB-A (OTG) 转接头来连接该线。蓝牙适配器只适用于能够接触到控制器串口接头的车辆。',
    // Only on iPhones and iPads, when the browser has no Bluetooth
    'connect.iphoneHtml': html`
        <p>
            在 iPhone 或 iPad
            上，以下应用之一可以添加蓝牙功能。在那里只能使用蓝牙适配器，不能使用
            USB 连接线。还没有人用这些应用试过 Revvia。请在
            <a href="https://github.com/Revvia/revvia.github.io/issues"
                >GitHub</a
            >
            上报告使用情况。
        </p>
        <ul>
            <li>
                <a href="https://apps.apple.com/us/app/id1492822055">Bluefy</a
                >，一个独立的浏览器，在 App Store
                中免费：其隐私政策允许它收集设备
                ID、使用数据和网站的域名。作为独立的浏览器，它只能看到您在其中打开的内容。
            </li>
            <li>
                <a href="https://apps.apple.com/us/app/id6761301368">beacio</a
                >，一个 Safari 扩展，在 App Store
                中免费：它会告诉其制造商哪些网站使用蓝牙，并附上您的 IP
                地址和一个 ID，而且您无法关闭这一点。请只允许它用于
                Revvia，不要允许它用于所有网站。
            </li>
        </ul>
        <p>
            两者都来自其他公司。它们可能会读取 Revvia
            存储的内容，并更改它发送的内容。存储在一个浏览器中的设置和行程不会出现在另一个浏览器中。在写入任何设置之前，请先尝试读取设置。
        </p>
    `,
    'connect.metacycle':
        'Sondors Metacycle：请使用带有一圈黑色胶带的蓝色 USB 连接线 (CAN)。它的蓝色插头插入您的手机或电脑。它的电线需要第二个 USB 插头，用于储物格中的接口，见下文。常见的蓝牙适配器在该接口上不起作用。',
    'connect.otherCable': '尝试另一种 USB 方式',
    'connect.otherCableHelp':
        '浏览器有两种使用 USB 连接线的方式。哪一种有效取决于连接线和设备。',
    'connect.show': '显示设置和实时数据',
    'connect.title': '连接',
    'connect.wiring': '如何连接适配器？',
    'connect.wiringBluetooth': '为什么常见的蓝牙适配器不起作用',
    'connect.wiringGuides':
        '这两个页面都在 Metacyclopedia 网站上。USB 接口上是 CAN 总线，而常见的蓝牙适配器只有串口连接。',
    'connect.wiringCable': '如何给蓝色 USB 连接线接线',
    'connect.wiringHelp':
        '连接线或适配器只适合控制器的 CAN 总线或串口接头中的一个，不能两者都用。它们的位置取决于车辆，请查看车辆的接线图。有时插头正好匹配，有时您需要自己制作连接线。',
    'connect.wiringMetacycle':
        'USB 接口在储物格中，您可以在那里给手机充电。带有一圈黑色胶带的连接线的蓝色插头不能插入那里。它要插入您的手机或电脑。该接口需要第二个插头，取自带有 USB-A 插头的 USB 数据线：剪掉数据线的另一端，按照下面的指南，只把它的两根数据线接到蓝色连接线上。请让红线和黑线彼此分开并做好绝缘。这第二个插头只能插入 Metacycle 的 USB 接口，绝对不要插入电脑、手机或充电器。',
    'connect.wiringPort':
        '如果您的 Metacycle 的 USB 接口只接有两根线，就不可能起作用，因为那两根线用于供电。需要四根线。',
    'connect.wiringSafety':
        '请先关闭车辆电源，并在连接线没有插入任何设备时制作连接线。车辆的其他电线和插头带有危险电压：48 到 96 V，电池充满时更高，车辆电源关闭时也是如此。不要触碰或拔下它们。',
    'connect.wiringTitle': 'Sondors Metacycle',
    'connect.which': '我的适配器是哪一种？',
    'adapter.bluetooth': '蓝牙适配器',
    'adapter.bluetoothAlt': '带插头的小盒子',
    'adapter.bluetoothHtml': html`
        <p>外壳是黑色或白色。请使用“蓝牙适配器”。</p>
        <p>
            它连接到控制器的串口接头，没有 CAN 总线。因此它在 Sondors Metacycle
            的 USB 接口上不起作用。
        </p>
    `,
    'adapter.can': 'USB 转 CAN 连接线',
    'adapter.canAlt': '带有黑色胶带和线缆的蓝色 USB 插头',
    'adapter.canHtml': html`
        <p>半透明蓝色，带有一圈黑色电工胶带。请使用“USB 连接线”。</p>
        <p>
            已确认适用于 EM200-2SP。应该也适用于 EM50-4、EM80GTSP（带
            CAN）、EM100SP、EM150-2SP、EM260SP、SV120（带 CAN）。
        </p>
    `,
    'adapter.blue': '蓝色 USB 转串口连接线，没有胶带',
    'adapter.blueAlt': '带线缆的蓝色 USB 插头',
    'adapter.blueHtml': html`
        <p>尚不支持，但您可以试试“USB 连接线”。它没有 CAN 总线。</p>
        <p>
            用于 EM25P、EM30SP、EM50SP LIN、EM50-4（不带
            CAN）、EM50-6、EM80GTSP（不带 CAN）、SV120（不带 CAN）。
        </p>
    `,
    'adapter.black': '较旧的连接线，包着黑色胶带',
    'adapter.blackAlt': '包着黑色胶带、带线缆的 USB 插头',
    'adapter.blackHtml': html`
        <p>尚不支持，但您可以试试“USB 连接线”。它应该有 CAN 总线。</p>
        <p>
            用于 EM50 (EM50S)、EM100 (EM100S)、EM100-4P、EM150 (EM150SP)、EM200
            (EM200SP)。
        </p>
    `,

    // Install
    'installPwa.action': '安装',
    'installPwa.message': '安装到主屏幕',

    // Choosing a language. The languages have their own names.
    'language.auto': '与浏览器相同 ({name})',
    'language.failed': '无法加载此语言。请检查互联网连接，然后重试。',
    'language.helpHtml': html`
        <p>
            除英语外，所有语言都是借助机器翻译的，还没有母语者检查过。如有疑问，请与英文文本进行比较。如发现错误，请在
            <a href="https://github.com/Revvia/revvia.github.io/issues"
                >GitHub</a
            >
            上报告，或 <a href="mailto:fidian@rumkin.com">告诉作者</a>。
        </p>
    `,
    'language.loading': '正在加载语言 ...',
    'language.title': '语言',

    // Menu - Navigation between pages
    'menu.about': '关于',
    'menu.capture': 'CAN 录制',
    'menu.connect': '连接',
    'menu.controller': '控制器',
    'menu.ride': '行程',
    'menu.settings': '应用设置',
    'menu.title': '菜单',

    // Settings
    'settings.colors': '颜色',
    'settings.colors.dark': '深色',
    'settings.colors.light': '浅色',
    'settings.colors.system': '自动',
    'settings.colorsHelp':
        '“自动”跟随手机或电脑的设置。“浅色”在阳光下更容易看清。',
    'settings.speed': '速度和距离',
    'settings.speedHelp':
        '用于 GPS 速度和行程，使用 km、m 和 kg，或英里、英尺和磅。',
    'settings.temperature': '温度',
    'settings.temperatureHelp':
        '用于实时数据、曲线图、限值和保存的实时数据。设置文件始终使用 °C，与原版软件相同。',
    'settings.title': '应用设置',

    // Services
    'service.wakeLock.released': '允许屏幕关闭',
    'service.wakeLock.obtained': '保持屏幕打开',

    // Update
    'updatePwa.message': '有可用更新！',
    'updatePwa.reload': '立即重新加载',
    'updatePwa.skip': '下次启动时',
    'updatePwa.waiting.edits': '更新会等到没有已更改的设置为止。',
    'updatePwa.waiting.recording': '更新会等到录制结束为止。',
    'updatePwa.waiting.writing': '更新会等到设置写入控制器为止。',

    // Welcome page
    'welcome.accept': '我同意这些条款',
    'welcome.acceptUnsupported': '我同意，不连接并继续',
    'welcome.moreHtml': html`
        <p>
            Revvia 未得到 Votol 的赞助或认可。请把错误报告和建议发送到
            <a href="https://github.com/Revvia/revvia.github.io/">GitHub 页面</a
            >，或发送给 <a href="mailto:fidian@rumkin.com">作者</a>。
        </p>
    `,
    'welcome.summary':
        '显示和更改您的电动车辆（例如摩托车、踏板车或卡丁车）中 Votol 电机控制器的设置。它还显示实时数据。您可以把设置保存为文件，或写入控制器。除非您提出要求并确认，否则它从不写入任何内容。错误的设置可能会使车辆变得危险或损坏车辆。',
    'welcome.terms': '使用条款',
    // Above the terms in other languages
    'welcome.termsEnglish': '这些条款目前只有英文版。',
    'welcome.termsOriginal': '这是英文文本，以此为准。',
    'welcome.termsShowEnglish': '显示英文条款',
    'welcome.termsShowTranslation': '显示译文',
    'welcome.termsTranslated':
        '这是借助机器完成的译文。如果与英文文本不一致，以英文文本为准。',
    'welcome.title': '欢迎使用 Revvia',
    'welcome.unsupported':
        '此浏览器不向网页提供 USB 和蓝牙，因此无法连接控制器。您仍然可以打开设置文件，并阅读各项设置的作用。要进行连接，请使用 Android 上的 Chrome，或电脑上的 Chrome 或 Edge。',
};
