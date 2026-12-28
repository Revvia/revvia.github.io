import { html } from 'fudgel';
import type { LanguageData } from '../../i18n/languages';

// The Japanese texts of en-us-capture.ts, in the same order
export const jaCapture: LanguageData = {
    'capture.title': 'キャプチャ',
    'capture.intro':
        '車両のCANバス上のメッセージをファイルに記録し、その意味を調べるためのものです。受信用のアダプターがもう一つ必要です。コントローラーを専用のケーブルで同時に接続できますが、接続しなくてもかまいません。',
    'capture.notReport':
        'Revviaの問題については、代わりにコントローラーのページの「ファイル」タブにある問題レポートを使ってください。',

    // Choices
    'capture.adapter': 'アダプター',
    'capture.source.bluetooth': 'Bluetooth CANアダプター',
    'capture.source.usb': 'candleLight搭載のUSB CANアダプター',
    'capture.source.usbSerial': 'シリアルポート型のUSB CANアダプター',
    'capture.sourceHelp.bluetooth':
        'Revvia Adapterソフトウェアを搭載した自作のアダプターで、名前は「BLE Adapter」です。初回は、シアン色に点滅するまで大きいボタンを3秒間押し続けてください。その後、60秒以内に開始し、ペアリングを許可してください。シリアルコネクター用の一般的なBluetoothアダプターは、ここでは動作しません。',
    'capture.sourceHelp.usb':
        'candleLightソフトウェア(gs_usb)を搭載したアダプターを、コンピューターで使います。ブラウザーに表示されるリストにお使いのものがない場合は、リストを閉じて、シリアルポート型のほうを選んでください。コントローラー用の青いUSBケーブルは、ここでは動作しません。',
    'capture.sourceHelp.usbSerial':
        'シリアルポートとして表示されるCANable 2を、コンピューターで使います。販売時によく搭載されているソフトウェアは、受信だけを行うものではありません。ほかの機器のメッセージに受信確認(ACK)を返します。お使いのものがこれに当たる場合、Revviaは開始する前に確認を求めます。CANable 2.5のソフトウェアなら、受信だけを行います。下の「CANable 2のソフトウェア」を参照してください。ブラウザーに表示されるリストにお使いのものがない場合は、リストを閉じて、candleLight搭載のほうを選んでください。コントローラー用の青いUSBケーブルは、ここでは動作しません。',
    'capture.unsupported.bluetooth':
        'このブラウザーではBluetoothを使えません。AndroidのChrome、またはコンピューターのChromeかEdgeを使ってください。',
    'capture.unsupported.usb':
        'このブラウザーではUSB機器を使えません。コンピューターのChromeかEdgeを使ってください。',
    'capture.unsupported.usbSerial':
        'このブラウザーではシリアルポートを使えません。コンピューターのChromeかEdgeを使ってください。',
    'capture.bitRate': 'CANバスの速度',
    'capture.kbit': '{count} kbit/s',
    'capture.bitRateHelp':
        'まず250で試してください。たとえば、Sondors Metacycleの所有者からは250と報告されています。',
    'capture.safety': '接続する前に',
    'capture.safetyHtml': html`
        <ul>
            <li>
                アダプターは、車両が駐車中のときにだけ接続してください。走行中は、決して差し込んだりリセットしたりしないでください。
            </li>
            <li>
                アダプターの終端抵抗(120オーム、多くは小さなスイッチまたはジャンパー)をオフにしてください。車両には専用の終端抵抗があります。
            </li>
            <li>
                Revviaは、このアダプターを使ってCANバスにメッセージを送信することは決してありません。アダプターは受信だけを行いますが、例外が一つあります。販売時によく搭載されているソフトウェアのCANable
                2は、ほかの機器のメッセージに受信確認(ACK)も返します。Revviaはそれを検出し、先に確認を求めます。Bluetoothアダプターは、受信だけを行うという確認を返します。それがなければ、Revviaは開始しません。シリアルポート型のほかのUSBアダプターも、受信だけを行うことを示す必要がありますが、Revviaはそのハードウェアを確認できません。candleLight搭載のアダプターには、常に受信だけを行うように指示しますが、実際にそうしているという確認をアダプターが返すことはできません。
            </li>
        </ul>
    `,

    // Recording
    'capture.start': '記録を開始',
    'capture.stop': '記録を停止',
    'capture.connecting': 'アダプターに接続しています',
    'capture.connectingHelp':
        'ブラウザーにリストが表示されたら、その中から自分のアダプターを選んでください。電話にペアリングの確認が表示されたら、許可してください。',
    'capture.question': 'このアダプターは受信だけを行うものではありません',
    'capture.questionHtml': html`
        <p>
            このアダプターのソフトウェアは、受信だけを行うようにという指示を無視します。CANバス上のほかのすべての機器と同じように、メッセージに受信確認(ACK)を返します。アダプターが独自のメッセージを送信することはなく、Revviaがこのアダプターで送信することもありません。
        </p>
        <p>
            速度が誤っていると、車両のCANバスの通信を妨げます。その場合、車両の各部がエラーを報告したり、車両の電源を入れ直すまで動作しなくなったりすることがあります。アダプターのクロックはあまり正確ではないため、速度が正しくてもメッセージを妨げることがあります。アダプターの品質が悪いと、それが何度も繰り返されることがあります。
        </p>
        <p>
            車両にエラーが表示されたら、記録を停止し、アダプターをコンピューターから抜き、車両の電源を入れ直してください。このページがクラッシュした場合や読み込み直された場合、またはアダプターが応答しなくなった場合も、アダプターを抜いてください。Revviaがなくても、アダプターがCANバス上で動作し続けることがあります。
        </p>
        <p>
            アダプターは、まだCANバス上で動作していません。確信がなければ、キャンセルしてください。別のソフトウェアを使えば、受信だけを行います。これは任意です。このページの「CANable
            2のソフトウェア」を参照してください。
        </p>
    `,
    'capture.questionParked':
        '車両は駐車中で、記録している間も駐車したままにします。',
    'capture.questionSpeed':
        '{count} kbit/sは、この車両のCANバスの正しい速度です。',
    'capture.questionAgree': 'このアダプターで記録する',
    'capture.stopping':
        'アダプターから最後のフレームを取得して保存しています。数秒かかることがあります。',
    // In the bar below every page, so these are short
    'capture.bar.recording': 'CANを記録中',
    'capture.bar.stopping': '最後のフレームを取得中',
    'capture.bar.disconnected': 'アダプター切断',
    'capture.bar.errors': 'エラーのみ、速度の誤り?',
    'capture.bar.quiet': '受信なし',
    'capture.bar.wrongSpeed': '受信なし。車両の電源が入っていれば停止を',
    'capture.bar.space': '空き容量わずか',
    'capture.bar.lost': 'フレームの欠落あり',
    'capture.bar.maybe': 'フレーム欠落の可能性',
    'capture.bar.ended': '問題のため記録が終了しました。',
    'capture.bar.notStarted': '記録は開始されませんでした。',
    'capture.bar.cutOff': '記録が途中で切れました。',
    'capture.bar.cutOffUsb':
        '記録が途中で切れました。USB CANアダプターを抜いてください',
    'capture.bar.show': '表示',
    // For screen readers
    'capture.announce.stored': '記録を保存しました',
    'capture.announce.empty': '何も受信しませんでした。記録は空です。',
    'capture.announce.short': '問題のため記録が終了しました。',
    'capture.time': '時間',
    'capture.frames': 'フレーム',
    'capture.rate': '毎秒',
    'capture.missing': '欠落',
    'capture.missingUnknown': '{count}、さらに多い可能性あり',
    'capture.neverReceived':
        '何も受信していません。車両の電源は入っていますか?CAN HとCAN Lは接続されていて、逆になっていませんか?問題がなければ、別の速度を試してください。',
    'capture.neverReceivedSpeed':
        '何も受信していません。車両の電源がまだ切れている間は、これが正常です。電源が入っているのに何も届かない場合は、今すぐ停止し、アダプターをコンピューターから抜いてください。おそらく速度が誤っており、その場合、このアダプターはCANバスの通信を妨げます。アダプターはそれを報告できません。このアダプターでほかの速度を試さないでください。次に記録する前に、CAN HとCAN Lが接続されていて、逆になっていないことを確認してください。',
    'capture.nothingNow':
        '現在、何も受信していません。車両の電源はまだ入っていますか?入っている場合は、停止し、車両が駐車中のときにアダプターを差し直して、新しい記録を開始してください。',
    'capture.busErrors':
        'エラーだけを受信しています。おそらく速度が誤っています。停止して、別の速度を試してください。',
    'capture.interrupted':
        'アダプターが切断されました。再接続を試みています。近づいて、アダプターの電源が入っていることを確認してください。',
    'capture.lowSpace':
        'この端末の空き容量が残りわずかです。いっぱいになると記録は終了します。',
    'capture.warning.lost':
        'アダプターまたは接続が遅すぎたため、この記録にはフレームの欠落があります。',
    'capture.warning.lostUnknown':
        'この記録にはフレームの欠落がありますが、その数は誰にもわかりません。',
    'capture.warning.damaged':
        'アダプターからのメッセージの一部を読み取れなかったため、フレームが欠落している可能性があります。',
    'capture.warning.interrupted':
        'アダプターとの接続がしばらく中断されたため、フレームが欠落している可能性があります。',
    'capture.warning.background':
        'このページがしばらくバックグラウンドにあったため、フレームが欠落している可能性があります。記録中はページを開いたままにしてください。',

    // Marks
    'capture.mark': 'マーク',
    'capture.markKey': 'Alt+M',
    'capture.marks': 'マーク一覧',
    'capture.marksHelp':
        'ブレーキをかけたときなど、何かが起こった瞬間に「マーク」を押してください。それが何だったかは、後で書き込めます。',
    'capture.markSet': '{time}にマーク{mark}を付けました',
    'capture.markTitle': 'マーク{mark}',
    'capture.markTime': '{time}(開始から{passed}後)',
    'capture.markNote': 'マーク{mark}のメモ',
    'capture.noMarks': 'マークはまだありません。',
    'capture.notePlaceholder': '何が起こりましたか?',
    'capture.undo': '元に戻す',
    'capture.undoMark': 'マーク{mark}を元に戻す',
    'capture.undone': '取り消し済み',
    'capture.restore': '復元',
    'capture.restoreMark': 'マーク{mark}を復元',

    // Guided steps
    'capture.steps': 'ガイド付きの手順',
    'capture.stepsHelp':
        'これらは任意です。それぞれの開始時と終了時にマークが付きます。',
    'capture.step.quiet': '静かな一分間',
    'capture.stepHelp.quiet':
        'アダプターだけを接続し、コントローラーのケーブルは接続しません。車両は電源を入れて駐車しておきます。一分間、何にも触れないでください。要求がなくても送信されるものがわかります。',
    'capture.step.actions': 'ブレーキ、モード、バッテリー',
    'capture.stepHelp.actions':
        '一度に一つの操作だけを行い、その瞬間に対応するボタンを押し、次の操作まで数秒待ってください。ブレーキレバーはしばらく握ったままにしてください。バッテリーについては、車両のディスプレイに表示された残量をメモに書いてください。',
    'capture.quickMark.brake': 'ブレーキ',
    'capture.quickMark.mode': 'モード変更',
    'capture.quickMark.battery': 'バッテリー残量',
    'capture.step.settings': '設定の読み取り',
    'capture.stepHelp.settings':
        '専用のケーブルで接続したコントローラーが必要です。設定をもう一度読み取り、完了すると終了します。',
    'capture.step.live': 'ライブデータ',
    'capture.stepHelp.live':
        '専用のケーブルで接続したコントローラーが必要です。一分間ライブデータを要求するので、わかっている値をCANメッセージと比較できます。',
    'capture.step.program': '別のプログラム',
    'capture.stepHelp.program':
        'ファームウェアのアップロードなど、コンピューターのプログラムが行う操作用です。その操作が始まる直前にこの手順を開始し、完了したら終了してください。',
    'capture.stepStartButton': '開始',
    'capture.stepEndButton': '終了',
    'capture.stepRunning': '実行中',
    'capture.stepLeft': '残り秒数:{count}',
    'capture.stepConnect': 'コントローラーを接続',
    'capture.stepDisconnect': 'コントローラーを切断',
    'capture.notQuiet':
        'コントローラーが接続されているため、静かな状態ではありません。先に切断してください。',

    // The recording that just ended
    'capture.result.stored': '記録を保存しました:{duration}、{frames}フレーム',
    'capture.result.short':
        '記録が予定より早く終了しました。保存済み:{duration}、{frames}フレーム',
    'capture.result.empty': '何も受信しなかったため、この記録は空です。',
    'capture.emptyHelp':
        '車両の電源が入っていて、電線が接続されていることを確認するか、別の速度を試してください。',
    'capture.emptyHelpSpeed':
        'アダプターをコンピューターから抜いてください。その後、車両の電源が入っていて、電線が接続されていることを確認してください。このアダプターは、速度が誤っているとCANバスの通信を妨げるため、ほかの速度を試さないでください。車両に今、動作しないものがある場合は、車両の電源を入れ直してください。',
    'capture.notesFirst':
        '下の各マークに何が起こったかを書いてから、ファイルを保存してください。',
    'capture.share':
        '記録はこの端末にとどまります。Revviaが記録をアップロードすることはありません。協力していただける場合は、ファイルを保存して作者に送ってください(「アプリについて」を参照)。',
    'capture.another': '新しい記録',

    // Stored recordings
    'capture.recordings': 'この端末の記録',
    'capture.noRecordings': '記録はまだありません。',
    'capture.recordingFrom': '{date} {time}',
    'capture.recordingDetails': '{duration}、{frames}フレーム、{size}',
    'capture.megabytes': '{count} MB',
    'capture.space': '記録の使用量は{used}です。あと約{left}保存できます。',
    'capture.spaceUnknown': '記録の使用量は{used}です。',
    'capture.inOtherTab': '別のタブで記録中',
    'capture.cutOff': '終わりの部分が欠けています。',
    'capture.unfinished':
        '{date} {time}からの記録は、ページが閉じられたなどの理由で途中で切れました。{end}までの内容はすべて保存されています。',
    'capture.unfinishedUsb':
        'USB CANアダプターがまだ差し込まれている場合は、今すぐコンピューターから抜いてください。Revviaがなくても、CANバス上で動作し続けていた可能性があります。',
    'capture.keep': '残す',
    'capture.save': 'ファイルを保存',
    'capture.saving': 'ファイルを準備しています:{percent}%',
    'capture.saveFailed': 'ファイルを準備できませんでした。',
    'capture.saveIncomplete':
        'ファイルを保存しましたが、ブラウザーはこの記録のフレームの一部を読み取れませんでした。欠落している数はファイルに書かれています。',
    'capture.showMarks': 'マークとメモ',
    'capture.delete': '削除',
    'capture.deleteQuestion':
        'この記録をこの端末から削除しますか?この操作は元に戻せません。保存したファイルは残ります。',
    'capture.deleteDetails': '{date} {time}、{duration}、{frames}フレーム',
    'capture.notExported': 'まだファイルとして保存していません。',
    'capture.changedSinceExport':
        '最後に変更した後、まだファイルとして保存していません。',
    'capture.private':
        'ファイルを共有する前に:ファイルには、車両がCANバスに送信したすべての内容と、あなたのメモが入っています。コントローラーが接続されていた場合は、その設定も入っています。ファームウェアのアップロードを記録した場合は、ファイルにファームウェアが含まれることがあります。',

    // Help
    'capture.how': 'アダプターの接続方法は?',
    'capture.howHtml': html`
        <p>
            受信用のアダプターは、車両のCAN HとCAN
            Lに接続します。Revviaや別のプログラムの動作を記録するには、コントローラー用の青いUSBケーブルも、同時に同じ二本の電線に接続します。
        </p>
        <p>
            たとえば、Sondors
            Metacycleの収納スペースにあるUSBポートには、これらの電線があります。そこで両方のアダプターを使うには、USBハブではなく、四つの接点をすべて接続する分岐ケーブルが必要です。
        </p>
        <p>
            記録中は、このページを開いたまま前面に表示しておいてください。その間も、Revviaのほかのページを使えます。
        </p>
    `,
    'capture.canable': 'CANable 2のソフトウェア',
    'capture.canableHtml': html`
        <p>
            多くのCANable
            2アダプターは、受信だけを行うようにという指示を無視するソフトウェアを搭載して販売されています。このソフトウェアは、CANバス上のすべてのメッセージに受信確認(ACK)を返します。速度が誤っていると、バスの通信も妨げます。<code>lsusb</code>での名前が<code>normaldotcom/canable2.git</code>で終わるソフトウェアがこれに当たります。Revviaはこれを検出し、開始する前に毎回確認を求めます。
        </p>
        <p>
            このページがクラッシュした場合や読み込み直された場合、またはアダプターが応答しなくなった場合、どのCANable
            2もCANバス上で動作し続けることがあります。そのときは、コンピューターから抜いてください。
        </p>
        <p>
            別のソフトウェアを使えば、アダプターは受信だけを行います。これは任意ですが、車両にとってはより安全です。たとえば、Revviaは<a
                href="https://github.com/Elmue/CANable-2.5-firmware-Slcan-and-Candlelight"
                >CANable 2.5</a
            >に対応しており、これは受信だけを行うことを自ら示します。Revviaの作者が作ったものではありません。どのファイルがお使いのアダプターに合うか、どのようにインストールするかは、そのマニュアルに書かれています。アダプターをシリアルポートとして使うには、「Slcan2.5」で始まるファイルを選んでください。「Candlelight2.5」で始まるファイルは、もう一方の選択肢用です。
        </p>
        <p>
            この作業は、アダプターが車両に接続されていないときに行ってください。スイッチやジャンパーを変更した場合は、終端抵抗をもう一度オフにしてください。
        </p>
    `,
    'capture.linux': 'LinuxでのUSB CANアダプター',
    'capture.linuxHtml': html`
        <h3>シリアルポートとして使う場合</h3>
        <p>
            シリアルポートを使うには権限が必要です。ほとんどのシステムでは、グループ<code>dialout</code>にその権限があります。一度だけ次を実行し、ログアウトしてからログインし直してください:
        </p>
        <p><code>sudo usermod -aG dialout $USER</code></p>
        <p>
            ほかには何も必要ありません。<code>slcand</code>を同時に使わないでください。アダプターを差し込んだ直後に開けない場合は、一分ほど待ってからもう一度試してください。サービスModemManagerがモデムを探していて、アダプターを使用している可能性があります。
        </p>
        <h3>candleLightの場合</h3>
        <p>
            Linuxには、これらのアダプター用のgs_usbという専用ドライバーがあります。ドライバーがアダプターを使用している間、ブラウザーは使用できません。ブラウザーには、アダプターを開く権限も必要です。
        </p>
        <ol>
            <li>
                一度だけ:次の行をファイル<code>/etc/udev/rules.d/70-candle-usb.rules</code>に書き込んでください。アダプターの番号が違う場合は(<code>lsusb</code>を参照)、番号を変更してください。
                <p>
                    <code
                        >SUBSYSTEMS=="usb", ATTRS{idVendor}=="1d50",
                        ATTRS{idProduct}=="606f", MODE="660",
                        TAG+="uaccess"</code
                    >
                </p>
                その後、<code>sudo udevadm control --reload</code
                >を実行してください。
            </li>
            <li>アダプターを差し込んでください。</li>
            <li>
                その後は毎回、アダプターをドライバーから切り離してください:
                <p><code>sudo modprobe -r gs_usb</code></p>
            </li>
        </ol>
        <p>
            Revviaを使わなくても、ドライバーとcan-utilsの<code>candump</code>で記録できますが、マークは付きません:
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
