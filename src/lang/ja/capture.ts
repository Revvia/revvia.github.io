import { html } from 'fudgel';
import type { LanguageData } from '../../i18n/languages';

// The Japanese texts of en-us-capture.ts, in the same order
export const jaCapture: LanguageData = {
    'capture.title': 'キャプチャ',

    // Choices
    'capture.adapter': 'アダプター',
    'capture.source.bluetooth': 'Bluetooth CANアダプター',
    'capture.source.usb': 'candleLight搭載のUSB CANアダプター',
    'capture.source.usbSerial': 'シリアルポート型のUSB CANアダプター',
    'capture.unsupported.bluetooth':
        'このブラウザーではBluetoothを使えません。',
    'capture.unsupported.usb': 'このブラウザーではUSB機器を使えません。',
    'capture.unsupported.usbSerial':
        'このブラウザーではシリアルポートを使えません。',
    'capture.bitRate': 'CANバスの速度',
    'capture.kbit': '{count} kbit/s',
    'capture.bitRateHelp': 'まず250で試してください。',
    'capture.safetyHtml': html`
        <p>
            ⚠
            走行中は、決してアダプターを差し込んだりリセットしたりしないでください。アダプターの終端抵抗(120オーム)をオフにしてください。
        </p>
    `,

    // Recording
    'capture.start': '記録を開始',
    'capture.stop': '記録を停止',
    'capture.connecting': 'アダプターに接続しています',
    'capture.connectingHelp':
        'リストから自分のアダプターを選んでください。電話にペアリングの確認が表示されたら、許可してください。',
    'capture.question': 'このアダプターは車両の動作を妨げることがあります',
    'capture.questionHtml': html`
        <p>
            このアダプターは、ほかの機器のメッセージに受信確認(ACK)を返します。速度が誤っていると、CANバスの通信を妨げます。車両の部品がエラーを報告したり、車両の電源を入れ直すまで動作しなくなったりすることがあります。不良のアダプターでは、速度が正しくても起こることがあります。
        </p>
        <p>
            車両にエラーが表示されたら、記録を停止し、アダプターをコンピューターから抜き、車両の電源を入れ直してください。このページがクラッシュしたか読み込み直された場合や、アダプターが応答しなくなった場合も、抜いてください。アダプターは、Revviaがなくても動作し続けることがあります。
        </p>
        <p>
            アダプターはまだ動作していません。確信がなければ、キャンセルしてください。
        </p>
    `,
    'capture.questionParked':
        '車両は駐車中で、記録している間も駐車したままにします。',
    'capture.questionSpeed':
        '調べて確認しました:この車両のCANバスの速度は{count} kbit/sです。',
    'capture.questionAgree': 'このアダプターで記録する',
    'capture.stopping':
        '最後のフレームを保存しています。数秒かかることがあります。',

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
        '何も受信していません。車両の電源は入っていますか?CAN HとCAN Lは接続されていて、逆になっていませんか?すべて問題なければ、別の速度を試してください。',
    'capture.neverReceivedSpeed':
        '何も受信していません。車両の電源が切れている間は、これが正常です。電源が入っている場合は、今すぐ停止し、アダプターをコンピューターから抜いてください。おそらく速度が誤っていて、CANバスの通信を妨げています。ほかの速度を試さないでください。先にCAN HとCAN Lを確認してください。',
    'capture.nothingNow':
        '現在、何も受信していません。車両の電源が入っている場合は、停止し、駐車中にアダプターを差し直して、新しい記録を開始してください。',
    'capture.busErrors':
        'エラーだけを受信しています。おそらく速度が誤っています。停止して、別の速度を試してください。',
    'capture.interrupted':
        'アダプターが切断されました。再接続を試みています。近づいて、アダプターの電源を確認してください。',
    'capture.lowSpace':
        'この端末の空き容量が残りわずかです。いっぱいになると記録は終了します。',
    'capture.warning.lost':
        'アダプターまたは接続が遅すぎたため、フレームの欠落があります。',
    'capture.warning.lostUnknown':
        'フレームの欠落がありますが、その数は誰にもわかりません。',
    'capture.warning.damaged':
        'アダプターからのメッセージの一部を読み取れなかったため、フレームが欠落している可能性があります。',
    'capture.warning.interrupted':
        'アダプターとの接続が中断されたため、フレームが欠落している可能性があります。',
    'capture.warning.background':
        'このページがバックグラウンドにあったため、フレームが欠落している可能性があります。',

    // Marks
    'capture.mark': 'マーク',
    'capture.markKey': 'Alt+M',
    'capture.marks': 'マーク一覧',
    'capture.marksHelp':
        'ブレーキをかけたときなど、何かが起こったら「マーク」を押してください。',
    'capture.markSet': '{time}にマーク{mark}を付けました',
    'capture.markTitle': 'マーク{mark}',
    'capture.markTime': '{time}(開始から{passed}後)',
    'capture.markNote': 'マーク{mark}のメモ',
    'capture.notePlaceholder': '何が起こりましたか?',
    'capture.undo': '元に戻す',
    'capture.undoMark': 'マーク{mark}を元に戻す',
    'capture.undone': '取り消し済み',
    'capture.restore': '復元',
    'capture.restoreMark': 'マーク{mark}を復元',

    // Guided steps
    'capture.steps': 'ガイド付きの手順',
    'capture.step.quiet': '静かな一分間',
    'capture.stepHelp.quiet':
        'Revviaをコントローラーから切断してください。車両は電源を入れて駐車したままにし、一分間、何にも触れないでください。',
    'capture.step.actions': 'ブレーキ、モード、バッテリー',
    'capture.stepHelp.actions':
        '一つずつ行ってください:その瞬間に対応するボタンを押し、数秒待ちます。ブレーキはしばらくかけたままにしてください。バッテリー残量をメモに書いてください。',
    'capture.quickMark.brake': 'ブレーキ',
    'capture.quickMark.mode': 'モード変更',
    'capture.quickMark.battery': 'バッテリー残量',
    'capture.step.settings': '設定の読み取り',
    'capture.stepHelp.settings':
        '設定をもう一度読み取ります。専用のアダプターで接続したコントローラーが必要です。',
    'capture.step.live': 'ライブデータ',
    'capture.stepHelp.live':
        'わかっている値と比較するため、一分間ライブデータを読み取ります。専用のアダプターで接続したコントローラーが必要です。',
    'capture.step.program': '別のプログラム',
    'capture.stepHelp.program':
        'ファームウェアのアップロードなど。その直前に開始し、完了したら終了してください。',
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
        'アダプターをコンピューターから抜いてから、電線と、車両の電源が入っていることを確認してください。このアダプターでほかの速度を試さないでください。速度が誤っていると、CANバスの通信を妨げます。車両に今、動作しないものがある場合は、車両の電源を入れ直してください。',
    'capture.notesFirst':
        '下の各マークに何が起こったかを書いてから、ファイルを保存してください。',
    'capture.share':
        '協力していただける場合は、ファイルを保存して作者に送ってください(「アプリについて」を参照)。',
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
        '{date} {time}からの記録は途中で切れました。{end}までの内容が保存されています。',
    'capture.unfinishedUsb':
        'USB CANアダプターがまだ差し込まれている場合は、今すぐコンピューターから抜いてください。Revviaがなくても、CANバス上で動作し続けていた可能性があります。',
    'capture.keep': '残す',
    'capture.save': 'ファイルを保存',
    'capture.saving': 'ファイルを準備しています:{percent}%',
    'capture.saveFailed': 'ファイルを準備できませんでした。',
    'capture.saveIncomplete':
        'ファイルを保存しましたが、ブラウザーは一部のフレームを読み取れませんでした。欠落している数はファイルに書かれています。',
    'capture.showMarks': 'マークとメモ',
    'capture.delete': '削除',
    'capture.deleteQuestion':
        'この記録をこの端末から削除しますか?この操作は元に戻せません。保存したファイルは残ります。',
    'capture.deleteDetails': '{date} {time}、{duration}、{frames}フレーム',
    'capture.deleteAll': 'すべての記録を削除',
    'capture.deleteAllQuestion':
        'これらの記録をすべてこの端末から削除しますか?この操作は元に戻せません。保存したファイルと、まだ記録中のものは残ります。',
    'capture.deleteAllDetails':
        '記録:{count}件。ファイルに保存されていないか、保存した後に変更されたもの:{unsaved}件。',
    'capture.deletingAll': '記録を削除しています',
    'capture.notExported': 'まだファイルとして保存していません。',
    'capture.changedSinceExport':
        '最後に変更した後、まだファイルとして保存していません。',

    // Help
    'capture.private':
        'ファイルを共有する前に:ファイルには、車両のすべてのメッセージとあなたのメモが入っています。設定が入っていることもあります。アップロードを記録した場合は、ファームウェアも入っています。',
};
