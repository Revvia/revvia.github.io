import { html } from 'fudgel';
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
    'about.html': html`
        <p>
            Revviaは、Votolモーターコントローラーの設定を表示、変更し、ライブデータを表示する、無料でオープンソースのアプリです。このコントローラーは、オートバイ、スクーター、ゴーカートや、Sondors
            Metacycleなどのその他の電動車両に使われています。変更は、ファイルとして保存するか、コントローラーに書き込むまで、画面上にとどまります。設定を誤ると、車両が危険な状態になったり、損傷したりすることがあります。インストールしてもしなくても使えます。一度読み込めば、オフラインでも動作します。
        </p>
        <p>
            提案、不具合の報告、このソフトウェアを改善するアイデアなどがありますか?<a
                href="https://github.com/Revvia/revvia.github.io/"
                >GitHub</a
            >のプロジェクトページでIssueを作成してください。<a
                href="mailto:fidian@rumkin.com"
                >メール</a
            >で作者に直接連絡することもできます。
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
    'connect.bluetoothUnsupported':
        'このブラウザーではBluetoothを使えません。AndroidのChrome、またはコンピューターのChromeかEdgeを使ってください。',
    'connect.cable': 'USBケーブル',
    'connect.cableUnsupported':
        'このブラウザーではUSBケーブルを使えません。AndroidのChrome、またはコンピューターのChromeかEdgeを使ってください。',
    'connect.choose':
        'ブラウザーにリストが表示されたら、その中から自分のアダプターを選んでください。',
    'connect.general':
        'アダプターをコントローラーに接続し、車両の電源を入れて、選んでください。USBケーブルは、種類によってCANバス用またはシリアルコネクター用です。USB-Cの電話でケーブルを使うには、USB-C - USB-A(OTG)変換アダプターが必要です。Bluetoothアダプターは、コントローラーのシリアルコネクターに手が届く車両専用です。',
    // Only on iPhones and iPads, when the browser has no Bluetooth
    'connect.iphoneHtml': html`
        <p>
            iPhoneまたはiPadでは、次のアプリのどちらかでBluetoothを使えるようになることがあります。そこで動作するのはBluetoothアダプターだけで、USBケーブルは動作しません。これらのアプリでRevviaを試した人はまだいません。結果を<a
                href="https://github.com/Revvia/revvia.github.io/issues"
                >GitHub</a
            >で報告してください。
        </p>
        <ul>
            <li>
                <a href="https://apps.apple.com/us/app/id1492822055">Bluefy</a
                >、独立したブラウザー、App
                Storeで無料:プライバシーポリシーでは、デバイスID、使用状況データ、ウェブサイトのドメイン名を収集できることになっています。独立したブラウザーなので、見えるのはその中で開いたものだけです。
            </li>
            <li>
                <a href="https://apps.apple.com/us/app/id6761301368">beacio</a
                >、Safariの拡張機能、App
                Storeで無料:どのウェブサイトがBluetoothを使うかを、あなたのIPアドレスとIDとともに開発元に伝えます。これをオフにすることはできません。すべてのウェブサイトではなく、Revviaにだけ許可してください。
            </li>
        </ul>
        <p>
            どちらもほかの会社のものです。Revviaが保存する内容を読み取ったり、送信する内容を変更したりできる可能性があります。一方のブラウザーに保存した設定と走行は、もう一方にはありません。設定を書き込む前に、まず読み取りを試してください。
        </p>
    `,
    'connect.metacycle':
        'Sondors Metacycle:黒いテープが巻かれた青いUSBケーブル(CAN)を使ってください。青いプラグは電話またはコンピューターに差し込みます。ケーブルの電線には、収納スペースにあるポート用に、もう一つのUSBプラグが必要です。下を参照してください。一般的なBluetoothアダプターは、そのポートでは動作しません。',
    'connect.otherCable': 'もう一つのUSB接続方法を試す',
    'connect.otherCableHelp':
        'ブラウザーでUSBケーブルを使う方法は二つあります。どちらが動作するかは、ケーブルと端末によって異なります。',
    'connect.show': '設定とライブデータを表示',
    'connect.title': '接続',
    'connect.wiring': 'アダプターの接続方法は?',
    'connect.wiringBluetooth': '一般的なBluetoothアダプターが動作しない理由',
    'connect.wiringGuides':
        'どちらのページも、ウェブサイトMetacyclopediaにあります。USBポートはCANバスで、一般的なBluetoothアダプターにはシリアル接続しかありません。',
    'connect.wiringCable': '青いUSBケーブルの配線方法',
    'connect.wiringHelp':
        'ケーブルやアダプターは、コントローラーのCANバスかシリアルコネクターのどちらか一方に対応し、両方には対応しません。それらの場所は車両によって異なるため、車両の配線図を確認してください。プラグがそのまま合うこともあれば、ケーブルを自作する必要があることもあります。',
    'connect.wiringMetacycle':
        'USBポートは、電話を充電できる収納スペースの中にあります。黒いテープが巻かれたケーブルの青いプラグは、そこには差し込みません。電話またはコンピューターに差し込みます。ポートにはもう一つのプラグが必要です。USB-Aプラグの付いたUSBデータケーブルを用意し、反対側の端を切り落とし、二本のデータ線だけを、下のガイドのとおりに青いケーブルに接続してください。赤と黒の線は互いに離し、絶縁しておいてください。このもう一つのプラグは、MetacycleのUSBポートにだけ差し込み、コンピューター、電話、充電器には決して差し込まないでください。',
    'connect.wiringPort':
        'MetacycleのUSBポートに来ている線が二本だけの場合、それらは電源用なので動作しません。四本の線が必要です。',
    'connect.wiringSafety':
        '先に車両の電源を切り、ケーブルの製作は、ケーブルが何にも差し込まれていない状態で行ってください。車両のほかの電線とプラグには危険な電圧がかかっています。48~96 Vで、満充電のバッテリーではさらに高く、電源が切れていてもかかっています。触れたり、抜いたりしないでください。',
    'connect.wiringTitle': 'Sondors Metacycle',
    'connect.which': '自分のアダプターはどれ?',
    'adapter.bluetooth': 'Bluetoothアダプター',
    'adapter.bluetoothAlt': 'プラグの付いた小さな箱',
    'adapter.bluetoothHtml': html`
        <p>ケースは黒または白です。「Bluetoothアダプター」を使ってください。</p>
        <p>
            コントローラーのシリアルコネクターに接続するもので、CANバスはありません。そのため、Sondors
            MetacycleのUSBポートでは動作しません。
        </p>
    `,
    'adapter.can': 'USB - CANケーブル',
    'adapter.canAlt': '黒いテープが巻かれた青いUSBプラグとケーブル',
    'adapter.canHtml': html`
        <p>
            半透明の青色で、黒い絶縁テープが巻かれています。「USBケーブル」を使ってください。
        </p>
        <p>
            EM200-2SPで確認済みです。EM50-4、EM80GTSP(CANあり)、EM100SP、EM150-2SP、EM260SP、SV120(CANあり)でも動作するはずです。
        </p>
    `,
    'adapter.blue': '青いUSB - シリアルケーブル、テープなし',
    'adapter.blueAlt': '青いUSBプラグとケーブル',
    'adapter.blueHtml': html`
        <p>
            まだ対応していませんが、「USBケーブル」を試すことはできます。CANバスはありません。
        </p>
        <p>
            EM25P、EM30SP、EM50SP
            LIN、EM50-4(CANなし)、EM50-6、EM80GTSP(CANなし)、SV120(CANなし)用です。
        </p>
    `,
    'adapter.black': '黒いテープで覆われた古いケーブル',
    'adapter.blackAlt': '黒いテープで覆われたUSBプラグとケーブル',
    'adapter.blackHtml': html`
        <p>
            まだ対応していませんが、「USBケーブル」を試すことはできます。CANバスがあるはずです。
        </p>
        <p>
            EM50(EM50S)、EM100(EM100S)、EM100-4P、EM150(EM150SP)、EM200(EM200SP)用です。
        </p>
    `,

    // Install
    'installPwa.action': 'インストール',
    'installPwa.message': 'ホーム画面にインストール',

    // Choosing a language. The languages have their own names.
    'language.auto': 'ブラウザーと同じ({name})',
    'language.failed':
        'この言語を読み込めませんでした。インターネット接続を確認して、もう一度試してください。',
    'language.helpHtml': html`
        <p>
            英語以外のすべての言語は機械の助けを借りて翻訳されており、母語話者による確認はまだ行われていません。疑問があれば、英語の文章と比べてください。誤りは<a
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

    // Settings
    'settings.colors': '配色',
    'settings.colors.dark': 'ダーク',
    'settings.colors.light': 'ライト',
    'settings.colors.system': '自動',
    'settings.colorsHelp':
        '「自動」は電話またはコンピューターの設定に従います。「ライト」は日光の下で読みやすくなります。',
    'settings.speed': '速度と距離',
    'settings.speedHelp':
        'GPS速度と走行に使います。km、m、kg、またはマイル、フィート、ポンドで表示します。',
    'settings.temperature': '温度',
    'settings.temperatureHelp':
        'ライブデータ、グラフ、上限、保存したライブデータに使います。設定ファイルは、純正ソフトウェアと同じく常に°Cのままです。',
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
    'updatePwa.waiting.writing':
        'コントローラーへの設定の書き込みが終わるまで、更新は待機します。',

    // Welcome page
    'welcome.accept': '利用規約に同意する',
    'welcome.acceptUnsupported': '同意して、接続せずに続ける',
    'welcome.moreHtml': html`
        <p>
            Revviaは、Votolの後援も推奨も受けていません。不具合の報告や提案は、<a
                href="https://github.com/Revvia/revvia.github.io/"
                >GitHubのページ</a
            >または<a href="mailto:fidian@rumkin.com">作者</a>に送ってください。
        </p>
    `,
    'welcome.summary':
        'オートバイ、スクーター、ゴーカートなどの電動車両にあるVotolモーターコントローラーの設定を表示、変更します。ライブデータも表示します。設定はファイルとして保存するか、コントローラーに書き込めます。あなたが指示して確認しない限り、何かを書き込むことは決してありません。設定を誤ると、車両が危険な状態になったり、損傷したりすることがあります。',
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
        'このブラウザーでは、ウェブページでUSBもBluetoothも使えないため、コントローラーに接続できません。それでも、設定ファイルを開いて、各設定の働きを読むことはできます。接続するには、AndroidのChrome、またはコンピューターのChromeかEdgeを使ってください。',
};
