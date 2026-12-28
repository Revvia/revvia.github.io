import type { LanguageData } from '../../i18n/languages';
import { jaCapture } from './capture';
import { jaController } from './controller';
import { jaRide } from './ride';

export { terms } from './terms';

// The Japanese texts of en-us.ts, in the same order
export const strings: LanguageData = {
    ...jaCapture,
    ...jaController,
    ...jaRide,

    // About page
    'about.build': 'ビルド:{date}、Node.js {node}({system})',
    'about.changes': 'このバージョンの変更点',
    'about.copied': 'バージョンをコピーしました',
    'about.copy': 'バージョンをコピー',
    'about.notCopied': 'ブラウザーがコピーを許可していません',
    'about.title': 'アプリについて',
    'about.version': 'バージョン{version}',

    // Application-related and global strings
    'app.pageTitle': '{page} - Revvia',
    'app.subtitle': ' - Votolコントローラーの設定とライブデータ',
    'app.title': 'Revvia',

    // Connection page
    'connect.bluetooth': 'Bluetoothアダプター',
    // Only on iPhones and iPads, when the browser has no Bluetooth
    'connect.otherCable': 'もう一つのUSB接続方法を試す',
    'connect.show': '設定とライブデータを表示',
    'connect.title': '接続',

    // Install
    'installPwa.action': 'インストール',
    'installPwa.message': 'ホーム画面にインストール',

    // Choosing a language. The languages have their own names.
    'language.auto': 'ブラウザーと同じ({name})',
    'language.failed':
        'この言語を読み込めませんでした。インターネット接続を確認して、もう一度試してください。',
    'language.loading': '言語を読み込んでいます...',
    'language.title': '言語',

    // Menu - Navigation between pages
    'menu.about': 'アプリについて',
    'menu.capture': 'キャプチャ',
    'menu.connect': '接続',
    'menu.controller': 'コントローラー',
    'menu.ride': '走行',
    'menu.settings': 'アプリ設定',
    'menu.title': 'メニュー',

    // Settings
    'settings.colors': '配色',
    'settings.colors.dark': 'ダーク',
    'settings.colors.light': 'ライト',
    'settings.colors.system': '自動',
    'settings.speed': '速度と距離',
    'settings.temperature': '温度',
    'settings.title': 'アプリ設定',

    // Services
    'service.wakeLock.released': '画面の自動オフを許可します',
    'service.wakeLock.obtained': '画面をオンのままにします',

    // Update
    'updatePwa.message': '更新があります!',
    'updatePwa.reload': '今すぐ再読み込み',
    'updatePwa.skip': '次回起動時',
    'updatePwa.waiting.edits': '変更した設定がなくなるまで、更新は待機します。',
    'updatePwa.waiting.recording': '記録が終わるまで、更新は待機します。',

    // Welcome page
    'welcome.accept': '利用規約に同意する',
    'welcome.acceptUnsupported': '同意して、接続せずに続ける',
    'welcome.terms': '利用規約',
    // Above the terms in other languages
    'welcome.termsEnglish': '利用規約は、現在のところ英語版しかありません。',
    'welcome.termsOriginal': 'これは英語の原文で、こちらが適用されます。',
    'welcome.termsShowEnglish': '英語の利用規約を表示',
    'welcome.termsShowTranslation': '翻訳を表示',
    'welcome.termsTranslated':
        'これは機械の助けを借りて作成された翻訳です。英語の原文と異なる場合は、英語の原文が適用されます。',
    'welcome.title': 'Revviaへようこそ',
};
