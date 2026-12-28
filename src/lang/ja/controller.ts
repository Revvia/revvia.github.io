import type { LanguageData } from '../../i18n/languages';

// The Japanese texts of en-us-controller.ts, in the same order
export const jaController: LanguageData = {
    'controller.title': 'コントローラー',
    'controller.original': '純正ソフトウェア:',
    'controller.raw': '内部の値',
    'controller.unknownValue': '不明',

    // What the connection is doing. These are in the header, so keep them short.
    'state.notConnected': 'オフライン',
    'state.connecting': '接続処理中',
    'state.reconnecting': '再接続中',
    'state.reading': '読み取り中',
    'state.noAnswer': '応答なし',
    'state.live': 'ライブ',
    'state.paused': '一時停止',
    'state.writing': '書き込み中',
    'state.comparing': '比較中',
    'header.connection': '接続:',
    'header.fault': '異常があります。ダッシュボードに表示します。',

    // Buttons
    'action.cancel': 'キャンセル',
    'action.close': 'このメッセージを閉じる',
    'action.closeFile': 'ファイルを閉じる',
    'action.connect': '接続',
    'action.disconnect': '切断',
    'confirm.wait': '続行ボタンは{count}秒後に使えるようになります。',
    'confirm.left': '続行ボタンが使えるまであと{count}秒です。',
    'confirm.ready': '続行ボタンが使えるようになりました。',
    'action.keep': 'キャンセル',
    'action.reconnect': '再接続',
    'action.showFaults': '表示',
    'action.showVehicle': 'コントローラーの設定を表示',
    'action.showWrite': '表示',
    'action.tryAgain': '再試行',

    // Changing settings
    'edit.onlyFits':
        'これは保存できる値の範囲にすぎません。どの値が安全かを示す資料はありません。',
    'edit.range': '{min}~{max}',
    'edit.riskAction': '変更する',
    'edit.riskNote':
        'この操作では、コントローラーはまだ変更されません。すべての変更は、後でまとめて書き込みます。',
    'edit.rounded':
        'コントローラーは{typed}を正確には保存できません。{stored}になります。',
    'edit.still': '使用されません。{value}のままです',
    'edit.undo': '元に戻す',
    'edit.undoField': '元に戻す:{field}',
    'edit.was': '変更済み、以前の値:{value}',

    // The list of all changes
    'changes.back': '設定に戻る',
    'changes.dangerous': '危険。',
    'changes.discard': 'すべて破棄',
    'changes.inFile': '開いたファイルにも変更があります。',
    'changes.many': '変更{count}件',
    'changes.maybeInController':
        '{changes}、コントローラーに入っている可能性あり',
    'changes.none': '変更はありません。',
    'changes.notInController': '{changes}、コントローラーには未反映',
    'changes.one': '変更1件',
    'changes.review': '確認',
    'changes.show': '表示',
    'changes.some': '変更{total}件中{count}件',
    'changes.title': '変更の確認',
    'changes.to': '変更後:',
    'changes.unused': 'まだ使用されていません。',
    'changes.write': 'コントローラーに書き込む...',

    // Writing to the controller
    'write.title': 'コントローラーへの書き込み',
    'write.summary': '{count}。このリストでチェックが必要な欄の数:{needed}。',
    'write.allKnown':
        'すべての設定を送信します。このコントローラーから読み取った内容({time})との違い:{changes}',
    'write.allUnknown': 'すべての設定を送信します。何が変わるかは不明です',
    'write.allUnknownEdited':
        'すべての設定を送信します。何が変わるかは不明です。自分で行った変更:{changes}',
    'write.cannot.noChanges': '書き込む変更はありません。',
    'write.cannot.noSettings': '書き込む設定はありません。',
    'can.setting': 'チャンネル{id}、{speed}(番号{raw})',
    'can.automatic': 'チャンネル{id}、速度は自動(番号{raw})',
    'write.tick': 'この変更を行う',
    'write.tickField': 'この変更を行う:{field}',
    'write.checks': '書き込む前に',
    'write.missingOne': 'チェックが入っていない欄が1つあります。',
    'write.missingMany': 'チェックが入っていない欄が{count}個あります。',
    'write.showMissing': '最初の欄へ移動',
    'write.check.sameInFile':
        '{values} ファイルの内容はコントローラーと同じです。このまま維持します。',
    'write.check.oldFunction': '{ports} 新しい機能にします。',
    'write.oldFunction':
        '{port}は自己学習の前は「{old}」でしたが、「{new}」になります。',
    'write.check.unknownData':
        '意味が不明なデータにも違いがあります。このコントローラーは以前その内容を持っていたので、元に戻します。',
    'write.saveNow': '現在の設定をファイルに保存',
    'write.start': 'コントローラーに書き込む',
    'write.blind': '先に読み取らずに書き込む',
    'write.blindTitle': '先に読み取らずに書き込む',
    'write.formTitle': '書き込む内容',
    'write.showForm': '書き込むほかの変更を表示',
    'write.notBlind': 'この方法は使わない',
    'write.silentTitle': 'コントローラーが応答しません',
    'write.unreadable.title': '保存されている内容の一部を読み取れません',
    'write.unreadable.action': '別に保管する',
    'write.everything': 'すべての設定が置き換えられます',
    'write.factory.title': '保存されない可能性がありますが、書き込みますか?',
    'write.factory.action': 'それでも書き込む',
    'write.questionTitle': '今すぐコントローラーに書き込みますか?',
    'write.learningNote':
        '⚠ 自己学習がオンです。次の起動時に、モーターがひとりでに回転するおそれがあります。モーターをしっかり固定し、誰も車輪に近づけないでください。',
    'write.phase.reading': 'コントローラーを読み取って確認しています',
    'write.phase.comparing': '読み取って比較しています',
    'write.phase.sending': '書き込んでいます',
    'write.phase.verifying': '読み戻して比較しています',
    'write.attempt':
        '{total}回中{count}回目の試行です。最長で三十秒かかることがあります。',
    'write.keepOpen':
        '車両の電源を切ったり、何かを抜いたり、このページを閉じたりしないでください。',
    'write.phaseCompare': 'コントローラーの内容は何も変更されません。',
    'write.pages': '送信した部分:{total}個中{count}個。',
    'write.failed.interrupted': '書き込みが中断されました',
    'write.failed.refused': '今回は何も送信されませんでした',
    'write.failed.compare': '比較できませんでした',
    'write.earlier': '前回の比較:{time}',
    'write.otherOpenTitle': '別の問題が解決していません',
    'write.otherOpen':
        '別の書き込みによる問題が残っているコントローラーがあります。その車両を使用しないでください。',
    'write.showOther': 'その問題を表示',
    'write.whichDifferent':
        '設定が、{since}の時点でRevviaが把握していたものではありません。',
    'write.whichTitle': 'これはどのコントローラーですか?',
    'write.isSame': '同じもの',
    'write.isSameOff': '同じもの、電源を切った',
    'write.isSameOn': '同じもの、電源は切っていない',
    'write.isAnother': '別のコントローラー',
    'write.notConnected':
        'これは、今接続しているコントローラーに関するものではありません。',
    'write.written': '{time}に書き込み:{what}。',
    'write.sent': '{time}に送信:{what}。',
    'write.started': '{time}に開始:{what}。',
    'write.valueNow': '{field}:{value}',
    'write.canSettings': 'おそらくCANバスの設定',
    'write.withoutField': 'CANバスの設定、または意味が不明なデータ',
    'write.unknownData': '意味が不明なデータ',
    'write.verdict.stored':
        '今のところ、コントローラーには新しい設定が入っています',
    'write.verdict.kept': 'コントローラーは新しい設定を保持しました',
    'write.verdict.storedBack':
        '今のところ、コントローラーには以前の設定が再び入っています',
    'write.verdict.keptBack': 'コントローラーは以前の設定を保持しました',
    'write.verdict.storedAccepted':
        'コントローラーには、維持すると選んだ内容が入っています',
    'write.verdict.keptAccepted':
        'コントローラーは、維持すると選んだ内容を保持しました',
    'write.verdict.left': 'これらの設定の一部は書き込まれませんでした',
    'write.verdict.otherData':
        '設定は正しいですが、ほかのデータに違いがあります',
    'write.verdict.learned': '自己学習によって設定が変わりました',
    'write.verdict.memory':
        '設定が保存されたかどうかは、再起動しないとわかりません',
    'write.verdict.failed':
        'コントローラーが設定を保存していない可能性があります',
    'write.verdict.old': 'コントローラーには古い設定が入ったままです',
    'write.verdict.lost': 'コントローラーの設定が古いものに戻っています',
    'write.verdict.partly': '一部があるべき状態になっていません',
    'write.verdict.unchecked':
        '設定は読み戻しましたが、確認が一つ済んでいません',
    'write.verdict.unknown': 'コントローラーの現在の内容は不明です',
    'write.learned.details': '自己学習で得られた値:{values}。',
    'write.old.interrupted':
        '書き込みが中断され、その内容は何も入っていません。',
    'write.count': '送信したとおりの項目:{total}個中{count}個。',
    'write.stillOld': '{field}:まだ{now}です。本来は{wanted}です。',
    'write.isOther': '{field}:現在は{now}です。本来は{wanted}です。',
    'write.alsoOther': 'ほかの違い:{fields}。',
    'write.canOther':
        'おそらくCANバスの設定:現在は{now}です。本来は{wanted}です。',
    'write.noMemoryState':
        'コントローラーから、異常の有無についての情報がありませんでした。',
    'write.otherBytes': '意味が不明なデータが変わりました。位置:{bytes}。',
    'write.step.doNotDrive':
        '車両を使用しないでください。駆動輪は地面から浮かせておいてください。',
    'write.step.doNotDriveThat':
        'その車両を使用しないでください。その駆動輪は地面から浮かせておいてください。',
    'write.step.keepOn':
        '可能であれば、今は車両の電源を入れたままにしてください。',
    'write.step.connect': 'プラグを確認して、もう一度接続してください。',
    'write.step.learningRestart':
        '車両の電源を切り、10秒待ってから、電源を入れてください。モーターの動作が終わるまで待ってください。',
    'write.step.test':
        '駆動輪を地面から浮かせた状態で、ブレーキとスロットルをテストしてください。',
    'write.step.power':
        '応答しない場合は、車両の電源を切り、10秒待ってから電源を入れ、もう一度接続してください。',
    'write.step.memoryStays':
        'それまでは、設定が残るかどうか誰にもわかりません。再起動した後も異常が出ている場合は、保存された設定に問題があるのかもしれません。',
    'write.step.report':
        '問題レポートを保存し、それを使って助けを求めてください。',
    'write.step.writeAgain':
        '「あるべき設定を開く」を使い、それを書き込んでください。',
    'write.step.stop':
        'うまくいかなかったので、同じ内容をもう一度書き込まないでください。問題レポートを保存し、それを使って助けを求めてください。',
    'write.button.compare': '読み取って比較',
    'write.button.connect': '接続',
    'write.button.isSame': 'やはり同じものだった',
    'write.button.report': '問題レポートを保存',
    'write.button.restarted': '電源を入れ直したので比較',
    'write.button.accept': 'コントローラーの値を維持',
    'write.showSteps': '次にすることを表示',
    'write.button.base': '以前の設定を開く',
    'write.button.wanted': 'あるべき設定を開く',
    'write.button.close': 'このメッセージを閉じる',
    'write.closeTitle': 'この警告を閉じますか?',
    'write.closeAction': '警告を閉じる',
    'write.acceptTitle': 'コントローラーの値を維持しますか?',
    'write.backups': 'この端末のバックアップ',
    'write.backupLabel': '{time}、次の変更の前:{what}',
    'write.sentName': '{time}に書き込もうとした設定',
    'write.beforeName': '{time}より前の設定',
    'write.open': '開く',
    'write.openLabel': '開く:{name}',
    'write.showAll': 'すべて表示',
    'write.showRows': 'すべての設定を表示',
    'write.save': 'ファイルとして保存',
    'write.saveLabel': 'ファイルとして保存:{name}',

    // What a dangerous change can do. See controller/risks.ts for the sources.
    'risk.phaseCurrent':
        '各マニュアルには、相電流は下げるだけにするように書かれています。大きすぎる場合や長く続きすぎる場合は、コントローラーが過熱して焼損します。',
    'risk.reverseSpeed':
        'あるマニュアルには、事故を防ぐため、後進では30%を超えて使用しないように書かれています。',
    'risk.startPhaseCurrent':
        'あるマニュアルには、始動時の相電流は相電流の上限より大きくしてはならないと書かれています。コントローラーが過熱して焼損するおそれがあります。',
    'risk.temperature':
        'モーターまたはコントローラーは、保護される前により高温になり、損傷することがあります。',
    'risk.throttleStart':
        'これがスロットル全閉時の電圧より低いと、車両の電源を入れた直後に、モーターがひとりでに動き出すことがあります。',

    // Electrical safety. The second is next to every advice about faults
    // that is about wires, plugs or the relay. The first is above those faults.
    'safety.wiring':
        '車両の電源が切れていても高電圧です。目で確認するだけにして、触れないでください。',

    // Messages above the tabs
    'notice.fileSame':
        'ファイル{name}を表示しています。コントローラーの設定も同じです。',
    'notice.write.compare':
        '新しい設定は、再起動した後にまだ比較されていません。車両の電源を入れ直し、接続して、比較してください。',
    'notice.write.compareOld':
        'コントローラーには、前回の書き込みより前の設定が入っています。車両の電源を入れ直し、接続して、比較してください。',
    'notice.write.memory':
        '前回の書き込みで何が保存されたかは、再起動しないとわかりません。電源を入れ直して比較するまで、車両を使用しないでください。',
    'notice.write.learning':
        'ポートがまだ自己学習に設定されています。次の起動時に、モーターがひとりでに回転するおそれがあります。終わったら、ポートを元に戻してください。',
    'notice.reconnecting': 'Bluetooth接続が切れました。再接続しています...',

    // What happened to changes that were not stored in the controller

    // Tabs without settings
    'empty.unsupported':
        'このブラウザーではコントローラーに接続できませんが、設定ファイルを開くことはできます。',

    // Times
    'time.minutes': '{count}分',
    'time.seconds': '{count}秒',

    // File tab
    'file.settings': '設定',
    'file.open': '設定ファイルを開く',
    'file.saveSettings': '設定ファイルを保存',
    'file.read': 'もう一度読み取る',
    'file.showFile': '開いたファイルを表示',
    'file.writing': 'バックアップと書き込み',
    'file.backups': 'バックアップと書き込み',
    'file.live': 'ライブデータ',
    'file.saveLive': 'ライブデータを保存(CSV)',
    'file.clearLive': 'ライブデータを消去',
    'file.liveCleared': 'ライブデータを消去しました',
    'file.report': '問題レポート',
    'file.saveReport': '問題レポートを保存',
    'file.eraseReport': '問題レポートを消去',
    'file.eraseReportQuestion':
        '問題レポートを消去しますか?問題を再現するのは難しいかもしれません。この操作は元に戻せません。',
    'file.reportErased': '問題レポートを消去しました',
    'file.saved': '{name}をダウンロードに保存しました',
    'file.without': '使用できないため、ファイルに含まれないもの:{fields}。',
    'source.none': '保存する設定はまだありません。',
    'source.file':
        '表示中:ファイル{name}。コントローラーの内容ではありません。',

    // Problems. The code of the problem is added to these.
    'problem.unknown': '問題が発生しました。詳細:',
    'problem.alreadyConnected':
        '別の接続がまだ開いています。先に切断してください。',
    'problem.notPaired':
        'アダプターは、まだこの端末を認識していません。シアン色に点滅するまでアダプターの大きいボタンを3秒間押し続け、60秒以内にもう一度開始して、ペアリングを許可してください。',
    'problem.notListening':
        'アダプターから、受信だけを行うという確認がないため、何も記録されません。アダプターを車両から外してください。',
    'problem.usbNotSilent':
        'このUSBアダプターは受信だけを行うことができないため、使用されません。ソフトウェアが古すぎるのかもしれません。',
    'problem.usbSetup':
        'USBアダプターが設定を受け付けませんでした。差し直して、もう一度試してください。',
    'problem.rideFileSize':
        'このファイルは、走行ファイルとしては大きすぎます。',
    'problem.disconnected': 'コントローラーとの接続が終了しました。',
    'problem.writeOffline': 'コントローラーに接続していません。',
    'problem.writeNoRead':
        'コントローラーから設定が送られてきませんでした。接続を確認して、もう一度試してください。',
    'problem.writeNoLive':
        'モーターが停止しているかどうか、コントローラーから情報がありませんでした。もう一度試してください。',
    'problem.writeMotor':
        'モーターが回転しています。停止するまで待ち、スロットルに触れないでください。',
    'problem.writeSlept':
        'この端末がスリープしていたか、遅すぎたため、停止しました。画面をオンのままにしてください。',
    'problem.writeOtherTab':
        'Revviaの別のタブが書き込みを行っています。そちらのタブに移動してください。',
    'problem.writeWhich':
        '先に、これが以前に書き込みを行ったコントローラーかどうかを答えてください。',
    'problem.fileRead':
        'ファイルを読み取れませんでした。もう一度選んでください。',
    'problem.fileLine':
        'これは設定ファイルではありません。{line}行目が-128~255の数値ではありません。',
    'problem.fileUnchanged': '何も変更されませんでした。',
    'problem.readOnly': 'これは変更できません。',
    'problem.notANumber':
        '数値を入力してください。小数にはピリオド(.)を使ってください。',
    'problem.notAnOption': '選択肢の中から一つ選んでください。',
    'problem.notWhole': '整数を入力してください。',
    'problem.tooManyDecimals': '小数点以下の桁数:最大{decimals}桁。',
    'problem.tooLow': '最小値は{limit}です。',
    'problem.tooHigh': '最大値は{limit}です。',

    // Tabs
    'tab.dashboard': 'ダッシュボード',
    'tab.basic': '基本',
    'tab.gears': 'ギア',
    'tab.motor': 'モーター',
    'tab.ports': 'ポート',
    'tab.file': 'ファイル',
    'tab.dangerous': '危険',

    // Dashboard
    'dashboard.start': '開始',
    'dashboard.pause': '一時停止',
    'dashboard.axes': 'モーターの軸の値を表示',
    'dashboard.range': 'グラフの期間',
    'dashboard.all': 'すべて',
    'dashboard.period': '期間',
    'dashboard.lastMinutes': '過去{minutes}分',
    'dashboard.since': '{time}以降',
    'dashboard.highest': '最大',
    'dashboard.lowest': '最小',
    'dashboard.average': '平均',
    'dashboard.floating': '5秒平均',
    'dashboard.ago': '{time}前',
    'dashboard.now': '現在',
    'dashboard.lastData':
        '最後のデータは{time}のもので、ライブではありません。',
    'dashboard.gear': 'ギア',
    'dashboard.status': '状態',
    'chart.description':
        '{label}のグラフ:現在{last}、最小{lowest}、最大{highest}。矢印キーで値を読み取れます。',

    // Faults that happened
    'faults.title': '発生した異常',
    'faults.active': '現在発生中、最初の発生:{first}',
    'faults.past': '最初の発生:{first}、最後の発生:{last}',
    'faults.none': '異常なし',
    'faults.noneThen': 'その時点では異常なし',
    'faults.clear': '発生した異常を消去',

    'metric.rpm': 'モーター回転数',
    'metric.power': 'バッテリー電力',
    'metric.current': 'バッテリー電流',
    'metric.voltage': 'バッテリー電圧',
    'metric.controllerTemp': 'コントローラー温度',
    'metric.motorTemp': 'モーター温度',
    'metric.qCurrent': 'Q軸電流',
    'metric.dCurrent': 'D軸電流',
    'metric.qVoltage': 'Q軸電圧',
    'metric.dVoltage': 'D軸電圧',
    'gear.0': 'ロー',
    'gear.1': 'ミドル',
    'gear.2': 'ハイ',
    'gear.3': 'スポーツ',
    'status.0': '待機',
    'status.1': '初期化',
    'status.2': '始動',
    'status.3': '運転',
    'status.4': '停止',
    'status.5': 'ブレーキ',
    'status.6': '待ち',
    'status.7': '異常',
    'flag.reverse': '後進',
    'flag.park': 'パーキング',
    'flag.brake': 'ブレーキ',
    'flag.lock': '盗難防止ロック',
    'flag.sideStand': 'サイドスタンド',
    'flag.regen': '回生',

    // Faults, by bit
    'fault.0': 'ブレーキ作動中',
    'fault.1': '過電流(ハードウェア)',
    'fault.2': '低電圧',
    'fault.3': 'モーターのホールセンサーのエラー',
    'fault.4': '過電圧',
    'fault.5': 'コントローラーのエラー',
    'fault.6': 'モーターのロック',
    'fault.7': 'スロットルのエラー',
    'fault.8': '暴走',
    'fault.9': 'メモリーへの書き込み中:書き込み後、再起動するまでは正常',
    'fault.11': '起動時の点検に失敗',
    'fault.13': '過電流(ソフトウェア)',
    'fault.14': 'スロットルの故障',
    'fault.15': '電流センサーのエラー1',
    'fault.16': '電流センサーのエラー2',
    'fault.17': 'ブレーキの故障',
    'fault.19': '駆動回路の故障',
    'fault.20': 'MOSFETハイサイドの短絡',
    'fault.21': '相線の未接続',
    'fault.22': '相線の短絡',
    'fault.23': 'コントローラーのチップの故障',
    'fault.24': 'プリチャージの失敗',
    'fault.31': 'バッテリー残量が0',
    'fault.unknown': '不明な異常{bit}',

    // What to check
    'faultHelp.1':
        '電流が大幅に大きすぎました。停車して車両の電源を切り、モーターの電線に損傷や接触がないか目で確認してください。',
    'faultHelp.7':
        'スロットル電圧が制限範囲を外れています。スロットルを戻し、車両の電源を入れ直してください。再び発生する場合は、電源を切り、スロットルのプラグを目で確認してください。',
    'faultHelp.8':
        '回転してはならないときにモーターが回転しました。車両を使用しないでください。スロットルとモーターの設定を確認してください。',
    'faultHelp.15':
        'コントローラーが電流を測定できません。車両の電源を入れ直してください。再び発生する場合は、コントローラーの修理が必要かもしれません。',
    'faultHelp.16':
        'コントローラーが電流を測定できません。車両の電源を入れ直してください。再び発生する場合は、コントローラーの修理が必要かもしれません。',
    'faultHelp.17':
        'ブレーキスイッチが機能すること、ブレーキが常に作動したままになっていないことを確認してください。車両を使用する前に、ブレーキをテストしてください。',
    'faultHelp.20':
        'コントローラー内のパワートランジスターが故障したか、モーターの電線同士が接触しています。車両の電源を切り、車両を遠くまで動かさないでください。コントローラーの修理が必要かもしれません。',
    'faultHelp.21':
        'モーターの太い電線三本のうち一本がつながっていません。車両の電源を切り、電線を目で確認してください。',
    'faultHelp.24':
        '電源を入れたときに、コントローラーがコンデンサーを充電できませんでした。車両の電源を切り、バッテリーとメインリレーのプラグを目で確認してください。',
    'faultHelp.31':
        'バッテリーが、残量がないと報告しています。充電してください。満充電の場合は、車両の電源を切り、バッテリーのプラグを目で確認してください。',

    // Groups
    'group.battery': 'バッテリー電圧',
    'group.current': '電流',
    'group.throttle': 'スロットル電圧',
    'group.start': '加速と始動',
    'group.device': 'コントローラー',
    'group.gearSpeed': 'ギアごとの速度',
    'group.gearCurrent': 'ギアごとの電流',
    'group.gearSelection': 'ギアの切り替え',
    'group.sportMode': 'スポーツモード',
    'group.speedLimits': '速度制限とクルーズコントロール',
    'group.hills': '坂道',
    'group.walkAssist': '押し歩きアシスト',
    'group.motorProfile': 'モーターの特性',
    'group.motorTuning': 'モーターの調整',
    'group.phaseProtection': '相電流保護',
    'group.temperature': '温度保護',
    'group.braking': '回生ブレーキ',
    'group.speedometer': 'スピードメーター',

    // Values
    'option.on': 'オン',
    'option.off': 'オフ',
    'option.voltage.0': '48 V',
    'option.voltage.1': '60 V',
    'option.voltage.2': '72 V',
    'option.voltage.3': '84 V',
    'option.voltage.4': '96 V',
    'option.voltageLow': '低いほうの電圧',
    'option.voltageHigh': '高いほうの電圧',
    'option.model.5': 'EM-30S',
    'option.model.10': 'EM-50S',
    'option.model.20': 'EM-100S',
    'option.model.30': 'EM-150S',
    'option.model.40': 'EM-200S',
    'option.brand.0': '共通',
    'option.brand.1': 'Lvyuan',
    'option.brand.2': 'Lima',
    'option.brand.3': 'Lvjia',
    'option.brand.4': 'Lvjia-1',
    'option.brand.5': 'Guangyang',
    'option.gearButton': '押しボタン',
    'option.gearSwitch': '三段切り替えスイッチ',
    'option.gear.high': 'ハイ',
    'option.gear.mid': 'ミドル',
    'option.gear.low': 'ロー',
    'option.motorSurface': '表面磁石型',
    'option.motorV': 'V型',
    'option.forward': '正転',
    'option.reverse': '逆転',
    'option.portMode.F': 'F',
    'option.portMode.U': 'U',
    'option.portMode.D': 'D',
    'option.input': '入力',
    'option.output': '出力',
    'option.speedometerHall': 'ホール信号',
    'option.speedometerOneLin': '一線式(One-Lin)',

    // Settings and what they do
    'field.voltage': 'バッテリー定格電圧',
    'field.overvoltage': '過電圧の上限',
    'field.softUndervoltage': '低電圧の出力制限',
    'field.underVoltage': '低電圧の下限',
    'field.undervoltageVariation': '低電圧からの復帰',
    'field.voltageCalibration': '電圧の校正',
    'field.doubleVoltageDetection': '二電圧検出',
    'field.doubleVoltageDetectHigh': '二電圧の既定値',
    'field.phaseCurrentMax': '相電流の上限',
    'field.currentCalibration': '電流の校正',
    'field.throttleLowProtect': '異常と判定する下限電圧',
    'field.throttleStart': '始動電圧',
    'field.throttleEnd': 'スロットル全開電圧',
    'field.throttleHighProtect': '異常と判定する上限電圧',
    'field.startingTorque': '始動トルク',
    'field.torqueSmoothingFactor': 'かみ合いトルク',
    'field.rateOfRise': '加速の速さ',
    'field.rateOfDecline': '減速の速さ',
    'field.softStart': 'ソフトスタート',
    'field.softStartGrade': 'ソフトスタートのレベル',
    'field.secureBoot': 'セーフスタート',
    'field.model': 'モデル',
    'field.brand': 'ブランド',
    'field.softwareVersion': 'ファームウェアのバージョン',
    'field.hardwareVersion': 'ハードウェアのバージョン',

    'field.maxRpmGear1': 'ローギアの速度',
    'field.maxRpmGear2': 'ミドルギアの速度',
    'field.maxRpmGear3': 'ハイギアの速度',
    'field.gear1AmpMax': 'ローギアの電流',
    'field.gear2AmpMax': 'ミドルギアの電流',
    'field.gearChangingSwitch': 'ギアの操作方法',
    'field.defaultGear': '電源を入れたときのギア',
    'field.sportCurrentLimit': 'スポーツモードの電流の上限',
    'field.fluxWeakening': 'スポーツモードの弱め界磁',
    'field.sportModeTimeLimit': 'スポーツモードの時間制限',
    'field.sportModeDuration': 'スポーツモードの継続時間',
    'field.sportModeRecoveryTime': 'スポーツモードの回復時間',
    'field.speedLimiter': '速度リミッター',
    'field.speedLimit': '制限時の速度',
    'field.reverseSpeedMax': '後進速度',
    'field.cruiseControl': 'クルーズコントロール',
    'field.hillDescentControlHDC': 'ヒルディセントコントロール(HDC)',
    'field.hillDescentControlSpeed': 'ヒルディセントの速度',
    'field.hillHoldControlHHC': 'ヒルホールドコントロール(HHC)',
    'field.movingVehicleBooster': '押し歩きアシスト',
    'field.movingVehicleBoosterSpeed': '押し歩きアシストの速度',
    'field.movingVehicleBoosterTorque': '押し歩きアシストのトルク',

    'field.motorVType': 'モーターの種類',
    'field.polePairs': '極対数',
    'field.hallShiftAngle': 'ホールセンサーの角度',
    'field.exchangeHallYellowBlue': 'ホール線の黄と青を入れ替え',
    'field.exchangePhaseBlueGreen': '相線の青と緑を入れ替え',
    'field.motorRotationReversed': 'モーターの回転方向',
    'field.fluxCompensation': '弱め界磁の補償',
    'field.overModulation': '過変調(KD)',
    'field.damping': 'ダンピング',
    'field.startPhaseCurrent': '始動時の相電流',
    'field.phaseLimitCurrent': '低減後の相電流',
    'field.phaseLimitTime': '保護時間',
    'field.motorHighTemp': 'モーター:出力低減の開始',
    'field.controllerTempLimit': 'コントローラー:出力低減の開始',
    'field.regenerativeBrakingEBS': '回生ブレーキ(EBS)',
    'field.lowBrake': 'ローブレーキ',
    'field.speedometerOutputOneLin': 'スピードメーターの信号',
    'field.speedometerAdjustment': 'スピードメーターの補正',

    // Ports
    'portPart.Fud': 'バリエーション',
    'portPart.Io': '方向',
    'portPart.La': '逆のアクティブレベル',
    'portPart.Program': '機能',
    'portPart.Sw': 'モーメンタリ',
    'portPartOriginal.Fud': 'Page 5、F/U/D',
    'portPartOriginal.Io': 'Page 5、IO',
    'portPartOriginal.La': 'Page 5、LA',
    'portPartOriginal.Program': 'Page 5、{number}:{name}',
    'portPartOriginal.Sw': 'Page 5、SW',
    'ports.activeLevel': '逆のアクティブレベル(LA)',
    'ports.input': '入力',
    'ports.momentary': 'モーメンタリ(SW)',
    'ports.output': '出力(IO)',
    'ports.unknown': '不明な機能({number})',
    'ports.unknownGroup': '不明な機能',
    'ports.variant': 'バリエーション{mode}',
    'portFunction.0': '未使用',
    'portFunction.1': '低速スイッチ',
    'portFunction.2': 'ローギアのランプ',
    'portFunction.3': 'ミドルギアのランプ',
    'portFunction.4': 'ハイギアのランプ',
    'portFunction.5': '高速スイッチ',
    'portFunction.6': 'ギアボタン',
    'portFunction.7': '盗難防止',
    'portFunction.8': 'リンプホーム',
    'portFunction.9': '後進',
    'portFunction.10': '一線式ディスプレイ',
    'portFunction.11': 'サイドスタンド',
    'portFunction.12': 'ホール式スピードメーター出力',
    'portFunction.13': 'ソフトスタート',
    'portFunction.14': 'クルーズコントロールボタン',
    'portFunction.15': 'ブレーキ、アクティブハイ',
    'portFunction.16': 'パーキング',
    'portFunction.17': 'スポーツモード',
    'portFunction.19': '緊急停止(一部のバージョンではセーフスタート)',
    'portFunction.23': '速度リミッター',
    'portFunction.24': '電子ブレーキのオン/オフ',
    'portFunction.25': 'クルーズコントロールとリンプホーム',
    'portFunction.26': 'ギアとリンプホーム',
    'portFunction.27': 'ブレーキ、アクティブロー',
    'portFunction.29': 'パーキングとリンプホーム',
    'portFunction.30': '押している間だけ後進',
    'portFunction.31': 'ヒルディセントをオフ',
    'portFunction.32': '電圧の選択',
    'portFunction.33': '自動クルーズコントロール',
    'portFunction.34': 'ドライブボタン',
    'portFunction.35': '後進ボタン',
    'portFunction.36': '電子ブレーキ制御',
    'portFunction.37': 'KTY83-122モーター温度センサー',
    'portFunction.38': 'プリチャージ',
    'portFunction.39': 'メインリレー',
    'portFunction.46': '二段ギア',
    'portFunction.47': '四段ギア',
    'portFunction.49': 'スロットル有効化',
    'portFunction.50': '惰性走行の有効化',
    'portFunction.51': 'KTY84-150モーター温度センサー',
    'portFunction.52': 'MF52-103(B3380)モーター温度センサー',
    'portFunction.53': 'ギアを上げる',
    'portFunction.54': 'ギアを下げる',
    'portFunction.55': 'パーキング、自動で入るか解除される可能性あり',
    'portFunction.56': '鉛バッテリーまたはリチウムバッテリー',
    'portFunction.58': 'クルーズコントロールと後進',
    'portFunction.60': 'シートスイッチ',
    'portFunction.61': 'ファン',
    'portFunction.65': 'トラクションコントロールをオフ',
    // Only names in the original software say what these do, except for
    // self-learning, which has a manual. Some versions have them in Chinese,
    // and those don't always agree with the others.
    'portFunction.21': '自己学習、モーターが回転するおそれあり',
    'portFunction.40': 'ブレーキ、アクティブハイ(プラス)',
    'portFunction.41': 'ブレーキ、アクティブロー(プラス)',
    'portFunction.42': 'モーターの回転方向(一部のバージョンでは+180°)',
    'portFunction.44': 'モーターの回転方向(120、一部のバージョンでは120N)',
    'portFunction.45': 'モーターの回転方向(60、一部のバージョンでは120P)',
    'portFunction.57': 'パーキング保持の検出',
    'portFunction.63': 'CAN経由のスロットル',
    'portFunction.64': 'パーキング、後進、クルーズコントロール、リンプホーム',
    'portFunction.66': 'パーキング、後進、ギア、リンプホーム',
    'portFunction.67': 'キーインターロック',
    // It isn't known what these do. The number is the one in the original
    // software, which counts from 1. Its name is shown below this.
    'portFunction.18': '不明な機能(19)',
    'portFunction.20': '不明な機能(21)',
    'portFunction.22': '不明な機能(23)',
    'portFunction.28': '不明な機能(29)',
    'portFunction.43': '不明な機能(44)',
    'portFunction.48': '不明な機能(49)',
    'portFunction.59': '不明な機能(60)',
    'portFunction.62': '不明な機能(63)',
    'portFunction.70': '不明な機能(71)',
    'portFunction.71': '不明な機能(72)',
    'portFunction.72': '不明な機能(73)',
    'portFunction.73': '不明な機能(74)',
    'portFunction.74': '不明な機能(75)',
    'portFunction.118': '不明な機能(119)',
    'portFunction.119': '不明な機能(120)',
    // The CAN ID of the controller
    'portFunction.120': 'CAN ID H',
    'portFunction.121': 'CAN ID G',
    'portFunction.122': 'CAN ID F',
    'portFunction.123': 'CAN ID E',
    'portFunction.124': 'CAN ID D',
    'portFunction.125': 'CAN ID C',
    'portFunction.126': 'CAN ID B',
    'portFunction.127': 'CAN ID A',

    // Dangerous
    'dangerous.canId': 'CAN ID',
    'dangerous.canIdNone':
        'どのポートも選択していないため、既定値(A)の可能性が高いです。',
    'dangerous.canIdPort': 'ポート{name}で選択',
    'dangerous.remote': '遠隔操作',
    'dangerous.firmware': 'ファームウェアの書き込み',
    'dangerous.unavailable': 'まだ使用できません',
};
