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
    'connect.otherCable': '尝试另一种 USB 方式',
    'connect.show': '显示设置和实时数据',
    'connect.title': '连接',

    // Install
    'installPwa.action': '安装',
    'installPwa.message': '安装到主屏幕',

    // Choosing a language. The languages have their own names.
    'language.auto': '与浏览器相同 ({name})',
    'language.failed': '无法加载此语言。请检查互联网连接，然后重试。',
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
    'settings.speed': '速度和距离',
    'settings.temperature': '温度',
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

    // Welcome page
    'welcome.accept': '我同意这些条款',
    'welcome.acceptUnsupported': '我同意，不连接并继续',
    'welcome.terms': '使用条款',
    // Above the terms in other languages
    'welcome.termsEnglish': '这些条款目前只有英文版。',
    'welcome.termsOriginal': '这是英文文本，以此为准。',
    'welcome.termsShowEnglish': '显示英文条款',
    'welcome.termsShowTranslation': '显示译文',
    'welcome.termsTranslated':
        '这是借助机器完成的译文。如果与英文文本不一致，以英文文本为准。',
    'welcome.title': '欢迎使用 Revvia',
};
