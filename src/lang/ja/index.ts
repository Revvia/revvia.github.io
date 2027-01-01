import { html } from 'fudgel';
import type { LanguageData } from '../../i18n/languages';
import { jaAdapter } from './adapter';
import { jaCapture } from './capture';
import { jaController } from './controller';
import { jaRide } from './ride';

export { terms } from './terms';

// The Japanese texts of en-us.ts, in the same order
export const strings: LanguageData = {
    ...jaAdapter,
    ...jaCapture,
    ...jaController,
    ...jaRide,

    // About page
    'about.build': 'ビルド:{date}、Node.js {node}({system})',
    'about.changes': 'このバージョンの変更点',
    'about.copied': 'バージョンをコピーしました',
    'about.copy': 'バージョンをコピー',
    'about.html': html`
        <p>
            Votolモーターコントローラー用の、無料でオープンソースのアプリです。一度読み込めば、オフラインでも動作します。設定を誤ると、車両が危険な状態になったり、損傷したりすることがあります。
        </p>
        <p>
            提案と不具合の報告:<a
                href="https://github.com/Revvia/revvia.github.io/"
                >GitHub</a
            >または<a href="mailto:fidian@rumkin.com">作者へのメール</a>。
        </p>
    `,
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
    'connect.bluetoothUnsupported': 'このブラウザーではBluetoothを使えません。',
    'connect.cable': 'USBアダプター',
    'connect.cableUnsupported': 'このブラウザーではUSBアダプターを使えません。',
    'connect.choose': 'リストから自分のアダプターを選んでください。',
    'connect.iphone':
        '追加のアプリで、iPhoneやiPadでもBluetoothを使えるようにできます。そのアプリは、Revviaが送信する内容を読み取ったり変更したりできる可能性があります。',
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
    'language.helpHtml': html`
        <p>
            英語以外のすべての言語は機械で翻訳されており、母語話者による確認は行われていません。疑問があれば、英語の文章と比べてください。誤りは<a
                href="https://github.com/Revvia/revvia.github.io/issues"
                >GitHub</a
            >で、または<a href="mailto:fidian@rumkin.com">作者</a
            >に報告してください。
        </p>
    `,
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
    'settings.afterWriting': '設定を書き込んだ後',
    'settings.afterWriting.ask': '自分で決める',
    'settings.afterWriting.restart': '再起動して確認',
    'settings.afterWritingHelp':
        '再起動すると、コントローラーが設定を保持したかどうかがわかります。書き込みによっては、必ず自分で車両の電源を入れ直す必要があります。',

    // Settings
    'settings.colors': '配色',
    'settings.colors.dark': 'ダーク',
    'settings.colors.light': 'ライト',
    'settings.colors.system': '自動',
    'settings.restartProof': '再起動の証拠を必要とする',
    'settings.restartProofHelp':
        '再起動したことをまったく示さないコントローラーもあります。これがオフの場合は、コントローラーが設定を保存していない可能性があっても、設定が一致するだけで十分とします。',
    'settings.speed': '速度と距離',
    'settings.temperature': '温度',
    'settings.temperatureHelp': '設定ファイルでは常に°Cが使われます。',
    'settings.title': 'アプリ設定',

    // Services
    'service.wakeLock.released': '画面の自動オフを許可します',
    'service.wakeLock.obtained': '画面をオンのままにします',

    // Update
    'updatePwa.message': '更新があります!',
    'updatePwa.reload': '今すぐ再読み込み',
    'updatePwa.skip': '次回起動時',
    'updatePwa.waiting.edits': '変更した設定がなくなるまで、更新は待機します。',
    'updatePwa.waiting.firmware':
        'ファームウェアの書き込みが終わるまで、更新は待機します。',
    'updatePwa.waiting.installing':
        'ファームウェアのインストールが終わるまで、更新は待機します。',
    'updatePwa.waiting.recording': '記録が終わるまで、更新は待機します。',
    'updatePwa.waiting.writing':
        '設定の書き込みが終わるまで、更新は待機します。',

    // Welcome page
    'welcome.accept': '利用規約に同意する',
    'welcome.acceptUnsupported': '同意して、接続せずに続ける',
    'welcome.moreHtml': html`
        <p>Revviaは、Votolの後援も推奨も受けていません。</p>
    `,
    'welcome.summary':
        'Votolモーターコントローラーのライブデータと設定を扱います。あなたが確認しない限り、コントローラーには何も書き込まれません。設定を誤ると、車両が危険な状態になったり、損傷したりすることがあります。',
    'welcome.terms': '利用規約',
    // Above the terms in other languages
    'welcome.termsEnglish': '利用規約は、現在のところ英語版しかありません。',
    'welcome.termsOriginal': 'これは英語の原文で、こちらが適用されます。',
    'welcome.termsShowEnglish': '英語の利用規約を表示',
    'welcome.termsShowTranslation': '翻訳を表示',
    'welcome.termsTranslated':
        'これは機械の助けを借りて作成された翻訳です。英語の原文と異なる場合は、英語の原文が適用されます。',
    'welcome.title': 'Revviaへようこそ',
    'welcome.unsupported':
        'このブラウザーではコントローラーに接続できません。コンピューターのChromeかEdge、またはAndroidのChromeを使ってください。それでも、ここで設定ファイルを開くことはできます。',
};
