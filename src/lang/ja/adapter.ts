import type { LanguageData } from '../../i18n/languages';

// The Japanese texts of en-us-adapter.ts, in the same order

// The page that installs the firmware of the homemade Bluetooth CAN adapter
export const jaAdapter: LanguageData = {
    'install.title': 'アダプターのファームウェアをインストール',
    'install.board':
        'M5Stack AtomS3-Lite専用です。青いアダプターには使えません。Revviaはほかのほとんどの基板を拒否しますが、すべてを見分けられるわけではありません。',
    'install.warning':
        'USB-Cだけを接続し、ほかには何も接続しないでください。アダプターを同時に車両に接続することは絶対にしないでください。',
    'install.replaces':
        'アダプターのプログラムが置き換えられます。アダプターに登録された、ペアリング済みのすべての電話の情報も、アダプターから消えます。以前に電話をペアリングした場合は、その電話のBluetooth設定で「Revvia CAN Bridge」を削除してください。',
    'install.unsupported':
        'このブラウザーではファームウェアをインストールできません。コンピューターでChromeまたはEdgeを使ってください。',
    'install.before': 'インストールの前に',
    'install.step.unplug':
        'アダプターをすべてのものから外してください。車両からも外してください。誤った基板が上書きされるおそれがあるため、同じような基板がほかにあれば、このコンピューターから外してください。',
    'install.step.plug':
        '改造していないUSB-Cケーブルで、アダプターをこのコンピューターに接続してください。車両用に自作したケーブルは絶対に使わないでください。充電しかできないケーブルもあり、それでは動作しません。',
    'install.step.hold':
        '側面の小さいボタンを、緑色のランプがつくまで約2秒間押し続けてください。その後、ボタンを離してください。ランプは再び消えます。',
    'install.step.choose':
        '「インストール」を押し、リストからアダプターを選んでください。通常は「USB JTAG/serial debug unit」という名前です。',
    'install.start': 'インストール',
    'install.again': 'もう一度インストール',
    'install.cancelled':
        '何も選択されませんでした。リストが空だった場合は、データ通信ができる別のUSB-Cケーブルか、別のUSBポートを使ってください。その後、緑色のランプがつくまで、側面のボタンをもう一度押し続けてください。',
    'install.keepConnected':
        'アダプターを抜かないでください。このページは開いたままにしてください。',
    'install.state.loading':
        'ファームウェアのファイルを読み込んで確認しています',
    'install.state.connecting': 'アダプターに接続しています',
    'install.state.checking': '正しい基板かどうかを確認しています',
    'install.state.writing': 'インストールしています',
    'install.state.verifying': 'インストールした内容を照合しています',
    'install.state.restarting': 'アダプターを再起動しています',
    'install.state.done':
        'ファームウェアはアダプターに入っています。確認のための読み戻しも済んでいます。',
    'install.done': 'インストール完了',
    'install.after.press':
        '側面の小さいボタンを一回、短く押してください。これで新しいファームウェアが起動します。それまではランプが消えたままのことがあります。',
    'install.after.base':
        'USB-Cを抜いてください。アダプターがCANベースに付いていない場合は、取り付けてください。その後、USB-Cをもう一度接続してください。',
    'install.after.light':
        'ランプが青色でゆっくり明るくなったり暗くなったりすれば、動作しています。消えたままの場合は、もう一度インストールしてください。赤色で長く点灯し、短く消えることを繰り返す場合は、CANのハードウェアが起動しなかったことを意味します。その場合は、アダプターを車両に接続しないでください。',

    'problem.firmwareDamaged':
        'ファームウェアのファイルがこのバージョンのRevviaに合わないため、何もインストールされませんでした。Revviaに更新が表示されている場合は、更新してください。その後、もう一度試してください。',
    'problem.firmwareMissing':
        'ファームウェアを読み込めなかったため、何もインストールされませんでした。インターネット接続を確認してください。Revviaに更新が表示されている場合は、更新してください。その後、もう一度試してください。',
    'problem.installConnect':
        'アダプターが応答しません。今回の試みでは、アダプターは何も変更されていません。アダプターを抜いて、もう一度接続し、緑色のランプがつくまで側面のボタンを押し続けてから、もう一度試してください。',
    'problem.installIncomplete':
        'インストールが完了しなかったため、アダプターは現在動作しません。これは修復できます。アダプターを抜いて、もう一度接続し、緑色のランプがつくまで側面のボタンを押し続けてから、もう一度インストールしてください。',
    'problem.installInUse':
        'アダプターを開けなかったため、アダプターは何も変更されていません。アダプターを使用しているほかのプログラムとタブを閉じてください。その後、アダプターを抜いて、もう一度接続し、一分待ってください。Linuxについては、「使い始めるには?」を参照してください。',
    'problem.installOtherBoard':
        'これはM5Stack AtomS3-Liteではないか、ロックされているようです。この基板は何も変更されていません。対象の基板である場合は、抜いてからもう一度試してください。そうでない場合は、抜いてからもう一度接続すると、元のプログラムが起動します。',
    'problem.installOtherDevice':
        'これは別の機器のため、何も変更されていません。リストからアダプターを選んでください。',
    'problem.installRecording':
        '記録中です。インストールする前に、記録を停止してください。',
};
