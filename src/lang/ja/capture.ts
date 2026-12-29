import { html } from 'fudgel';
import type { LanguageData } from '../../i18n/languages';

// The Japanese texts of en-us-capture.ts, in the same order
export const jaCapture: LanguageData = {
    'capture.title': 'キャプチャ',
    'capture.contentsHtml': html` <p>
        キャプチャファイルには、CANアダプターと、接続されているもう一つのアダプターからのすべてのデータが入ります。ここで、または走行の記録のためにGPSをオンにした場合は、GPSのデータも入ります。どこかに自動的にアップロードされることは<b>ありません</b>。
    </p>`,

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
    'capture.safety': '走行中はスマートフォンを使わないでください。',

    // Recording
    'capture.start': '記録を開始',
    'capture.stop': '記録を停止',
    'capture.connecting': 'アダプターに接続しています',
    'capture.connectingHelp':
        'リストから自分のアダプターを選んでください。電話にペアリングの確認が表示されたら、許可してください。',
    'capture.question':
        'このアダプターはCANバスの通信に加わります。CANバスの速度が実際には{count} kbit/sでない場合、車両の電源を入れ直すまで、車両の一部が動作しなくなることがあります。',
    'capture.continue': '続ける',
    'capture.stopping':
        '最後のフレームを保存しています。数秒かかることがあります。',
    // In the bar below every page, so these are short
    'capture.bar.recording': 'CANを記録中',
    'capture.bar.stopping': '最後のフレームを取得中',
    'capture.bar.disconnected': 'アダプター切断',
    'capture.bar.errors': 'エラーのみ、速度の誤り?',
    'capture.bar.quiet': '受信なし',
    'capture.bar.wrongSpeed':
        '受信なし。車両の電源が入っていれば記録を停止してください',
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
    'capture.live': 'ライブデータ',
    'capture.positions': '位置情報',
    'capture.missingUnknown': '{count}、さらに多い可能性あり',
    'capture.neverReceived':
        '何も受信していません。車両の電源は入っていますか?CAN HとCAN Lは接続されていて、逆になっていませんか?すべて問題なければ、別の速度を試してください。',
    'capture.neverReceivedSpeed':
        '何も受信していません。車両の電源が入っている場合は、記録を停止して、アダプターをコンピューターから抜いてください。おそらく速度が誤っていて、CANバスの通信を妨げています。',
    'capture.nothingNow':
        '現在、何も受信していません。車両の電源が入っている場合は、記録を停止し、アダプターを差し直して、新しい記録を開始してください。',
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

    // Also recorded
    'capture.gps': 'GPSの位置情報を記録する',
    'capture.connect': 'コントローラーを接続して、ライブデータも記録する',

    // Scripts: what to do for each mark
    'capture.script': '手順',
    'capture.script.none': 'なし(マークに番号だけを付ける)',
    'capture.script.brakes': 'ブレーキ',
    'capture.script.switches': 'ライトとスイッチ',
    'capture.script.gears': 'ギア',
    'capture.script.own': '自分で作成',
    'capture.ownScript': '自分の手順(マークごとに一行)',
    'capture.scriptHelp':
        '表示された行のとおりに操作し、「マーク」を押して、2秒待ってください。',
    'capture.scriptAgain': '最初から',
    'capture.scriptDone': '手順はすべて終わりました。',
    'capture.back': '前の行へ',
    'capture.skip': 'スキップ',
    'capture.line.frontOn': '前ブレーキをかける',
    'capture.line.frontOff': '前ブレーキを離す',
    'capture.line.rearOn': '後ろブレーキをかける',
    'capture.line.rearOff': '後ろブレーキを離す',
    'capture.line.lightOn': 'ライトをつける',
    'capture.line.lightOff': 'ライトを消す',
    'capture.line.leftOn': '左ウインカーをつける',
    'capture.line.leftOff': '左ウインカーを消す',
    'capture.line.rightOn': '右ウインカーをつける',
    'capture.line.rightOff': '右ウインカーを消す',
    'capture.line.hornOn': 'ホーンのボタンを押す',
    'capture.line.hornOff': 'ホーンのボタンを離す',
    'capture.line.standDown': 'サイドスタンドを下ろす',
    'capture.line.standUp': 'サイドスタンドを上げる',
    'capture.line.gearLow': 'ローギアに切り替える',
    'capture.line.gearMid': 'ミドルギアに切り替える',
    'capture.line.gearHigh': 'ハイギアに切り替える',
    'capture.line.reverseOn': '後進をオンにする',
    'capture.line.reverseOff': '後進をオフにする',

    // The recording that just ended
    'capture.result.stored': '記録を保存しました:{duration}、{frames}フレーム',
    'capture.result.short':
        '記録が予定より早く終了しました。保存済み:{duration}、{frames}フレーム',
    'capture.result.empty': '何も受信しなかったため、この記録は空です。',
    'capture.emptyHelp':
        '車両の電源が入っていて、電線が接続されていることを確認するか、別の速度を試してください。',
    'capture.emptyHelpSpeed':
        'アダプターをコンピューターから抜いてから、電線と速度を確認してください。車両に今、動作しないものがある場合は、車両の電源を入れ直してください。',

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
    'capture.save': 'ファイルを保存',
    'capture.saveWith': '位置情報ありで保存',
    'capture.saveWithout': '位置情報なしで保存',
    'capture.positionsHelp':
        'この記録にはGPSの位置情報が入っていて、住んでいる場所がわかることがあります。',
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
    'capture.exportedPart': 'まだ位置情報なしでしか保存していません。',
    'capture.changedSinceExport':
        '最後に変更した後、まだファイルとして保存していません。',
    'capture.private':
        'ファイルには、車両のすべてのメッセージとあなたのメモが入っています。設定やファームウェアが入っていることもあります。',
};
