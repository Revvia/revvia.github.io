import { html } from 'fudgel';
import type { LanguageData } from '../../i18n/languages';
import { zhAdapter } from './adapter';
import { zhCapture } from './capture';
import { zhController } from './controller';
import { zhRide } from './ride';

export { terms } from './terms';

// The Simplified Chinese texts of en-us.ts, in the same order
export const strings: LanguageData = {
    ...zhAdapter,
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
            用于 Votol
            电机控制器的免费开源应用。加载一次之后，可以离线使用。错误的设置可能会使车辆变得危险或损坏车辆。
        </p>
        <p>
            建议和错误报告：<a
                href="https://github.com/Revvia/revvia.github.io/"
                >GitHub</a
            >
            或 <a href="mailto:fidian@rumkin.com">给作者发送电子邮件</a>。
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
    // Only on iPhones and iPads, when the browser has no Bluetooth
    'connect.bluetoothUnsupported': '此浏览器不支持蓝牙。',
    'connect.cable': 'USB 适配器',
    'connect.cableUnsupported': '此浏览器无法使用 USB 适配器。',
    'connect.choose': '请在列表中选择您的适配器。',
    'connect.iphone':
        '额外的应用可以为 iPhone 或 iPad 添加蓝牙功能。它可能会读取并更改 Revvia 发送的内容。',
    'connect.otherCable': '尝试另一种 USB 方式',
    'connect.show': '显示设置和实时数据',
    'connect.title': '连接',

    // Install
    'installPwa.action': '安装',
    'installPwa.message': '安装到主屏幕',

    // Choosing a language. The languages have their own names.
    'language.auto': '与浏览器相同 ({name})',
    'language.failed': '无法加载此语言。请检查互联网连接，然后重试。',
    'language.helpHtml': html`
        <p>
            除英语外，所有语言都由机器翻译，没有母语者检查过。如有疑问，请与英文文本进行比较。如发现错误，请在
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
    'settings.afterWriting': '写入设置之后',
    'settings.afterWriting.ask': '让我决定',
    'settings.afterWriting.restart': '重启并检查',
    'settings.afterWritingHelp':
        '重启可以显示控制器是否保留了设置。在某些写入之后，您始终必须自己将车辆电源关闭再打开。',

    // Settings
    'settings.colors': '颜色',
    'settings.colors.dark': '深色',
    'settings.colors.light': '浅色',
    'settings.colors.system': '自动',
    'settings.restartProof': '要求有重启的证据',
    'settings.restartProofHelp':
        '有些控制器从不表明自己已重启。关闭此项时，设置一致就足够了，即使控制器可能并没有存储它们。',
    'settings.speed': '速度和距离',
    'settings.temperature': '温度',
    'settings.temperatureHelp': '设置文件始终使用 °C。',
    'settings.title': '应用设置',

    // Services
    'service.wakeLock.released': '允许屏幕关闭',
    'service.wakeLock.obtained': '保持屏幕打开',

    // Update
    'updatePwa.message': '有可用更新！',
    'updatePwa.reload': '立即重新加载',
    'updatePwa.skip': '下次启动时',
    'updatePwa.waiting.edits': '更新会等到没有已更改的设置为止。',
    'updatePwa.waiting.firmware': '更新会等到固件刷写完成。',
    'updatePwa.waiting.installing': '更新会等到固件安装完成。',
    'updatePwa.waiting.recording': '更新会等到录制结束为止。',
    'updatePwa.waiting.writing': '更新会等到设置写入完成。',

    // Welcome page
    'welcome.accept': '我同意这些条款',
    'welcome.acceptUnsupported': '我同意，不连接并继续',
    'welcome.moreHtml': html` <p>Revvia 未得到 Votol 的赞助或认可。</p> `,
    'welcome.summary':
        'Votol 电机控制器的实时数据和设置。除非您确认，否则不会向控制器写入任何内容。错误的设置可能会使车辆变得危险或损坏车辆。',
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
        '此浏览器无法连接控制器。请使用电脑上的 Chrome 或 Edge，或 Android 上的 Chrome。您仍然可以在这里打开设置文件。',
};
