import type { LanguageData } from '../../i18n/languages';

// The Japanese texts of en-us-capture.ts, in the same order
export const jaCapture: LanguageData = {
    'capture.title': 'キャプチャ',

    // Choices
    'capture.adapter': 'アダプター',
    'capture.source.bluetooth': 'Bluetooth CANアダプター',
    'capture.source.usb': 'candleLight搭載のUSB CANアダプター',
    'capture.source.usbSerial': 'シリアルポート型のUSB CANアダプター',
    'capture.bitRate': 'CANバスの速度',
    'capture.kbit': '{count} kbit/s',

    // Recording
    'capture.start': '記録を開始',
    'capture.stop': '記録を停止',
    'capture.connecting': 'アダプターに接続しています',
    'capture.questionParked':
        '車両は駐車中で、記録している間も駐車したままにします。',
    'capture.questionAgree': 'このアダプターで記録する',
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
    'capture.busErrors':
        'エラーだけを受信しています。おそらく速度が誤っています。停止して、別の速度を試してください。',
    'capture.warning.damaged':
        'アダプターからのメッセージの一部を読み取れなかったため、フレームが欠落している可能性があります。',

    // Marks
    'capture.mark': 'マーク',
    'capture.markKey': 'Alt+M',
    'capture.marks': 'マーク一覧',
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
    'capture.step.actions': 'ブレーキ、モード、バッテリー',
    'capture.quickMark.brake': 'ブレーキ',
    'capture.quickMark.mode': 'モード変更',
    'capture.quickMark.battery': 'バッテリー残量',
    'capture.step.settings': '設定の読み取り',
    'capture.step.live': 'ライブデータ',
    'capture.step.program': '別のプログラム',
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
    'capture.notesFirst':
        '下の各マークに何が起こったかを書いてから、ファイルを保存してください。',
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
    'capture.unfinishedUsb':
        'USB CANアダプターがまだ差し込まれている場合は、今すぐコンピューターから抜いてください。Revviaがなくても、CANバス上で動作し続けていた可能性があります。',
    'capture.keep': '残す',
    'capture.save': 'ファイルを保存',
    'capture.saving': 'ファイルを準備しています:{percent}%',
    'capture.saveFailed': 'ファイルを準備できませんでした。',
    'capture.showMarks': 'マークとメモ',
    'capture.delete': '削除',
    'capture.deleteQuestion':
        'この記録をこの端末から削除しますか?この操作は元に戻せません。保存したファイルは残ります。',
    'capture.deleteDetails': '{date} {time}、{duration}、{frames}フレーム',
    'capture.notExported': 'まだファイルとして保存していません。',
    'capture.changedSinceExport':
        '最後に変更した後、まだファイルとして保存していません。',

    // Help
};
