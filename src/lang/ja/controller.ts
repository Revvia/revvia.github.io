import type { LanguageData } from '../../i18n/languages';

// The Japanese texts of en-us-controller.ts, in the same order
export const jaController: LanguageData = {
    'controller.title': 'コントローラー',
    'controller.original': '純正ソフトウェア:',
    'controller.raw': '内部の値',
    'controller.unknownValue': '不明',

    // What the connection is doing. These are in the header, so keep them short.
    'state.notConnected': 'オフライン',
    'state.connecting': '接続処理中…',
    'state.reconnecting': '再接続中…',
    'state.reading': '読み取り中…',
    'state.searching': '検索中…',
    'state.noAnswer': '応答なし？',
    'state.live': 'ライブ',
    'state.paused': '一時停止',
    'state.writing': '書き込み中…',
    'state.comparing': '比較中…',
    'state.remote': '遠隔操作…',
    'state.updating': '更新中…',
    'state.restarting': '再起動中…',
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
    'action.moveChannel': 'チャンネルAに移す',
    'action.restartAdapter': 'アダプターを再起動',
    'action.showFaults': '表示',
    'action.showUnlock': 'ロック解除',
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
    'edit.unlimited': '限界値はわかっていません。',
    'edit.was': '変更済み、以前の値:{value}',
    'ports.outputRisk':
        'スイッチやセンサーが接続されたピンを「出力」にすると、コントローラーが損傷するおそれがあります。',
    'info.start': '使い始めるには?',
    'info.more': 'これはどういう意味ですか?',
    'info.plain': '働き',
    'info.careful': '働きとリスク',
    'careful.any': 'リスク',
    'careful.higher': '値を高くするときのリスク',
    'careful.lower': '値を低くするときのリスク',
    'careful.on': 'オンにするときのリスク',
    'careful.off': 'オフにするときのリスク',

    // The list of all changes
    'changes.back': '設定に戻る',
    'changes.dangerous': '危険。',
    'changes.discard': 'すべて破棄',
    'changes.discardQuestion':
        'すべての変更を破棄して、読み取ったとき、または開いたときの設定に戻しますか?',
    'changes.inController':
        'コントローラーの設定にも変更があります。コントローラーには入っていません。',
    'changes.inControllerMaybe':
        'コントローラーの設定にも変更があります。コントローラーに入っている可能性があります。',
    'changes.inFile': '開いたファイルにも変更があります。',
    'changes.many': '変更{count}件',
    'changes.maybeInController':
        '{changes}、コントローラーに入っている可能性あり',
    'changes.none': '変更はありません。',
    'changes.notWritten':
        '今のところアプリ内にしかありません。書き込む前に、次のページで確認を求めます。',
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
    'write.paused':
        'ライブデータが止まっているため、設定を読み取っていません。続けるには開始してください。',
    'write.source': '次のコントローラーの設定:{source}',
    'write.summary': '{count}。このリストでチェックが必要な欄の数:{needed}。',
    'write.allKnown':
        'すべての設定を送信します。このコントローラーから読み取った内容({time})との違い:{changes}',
    'write.allUnknown': 'すべての設定を送信します。何が変わるかは不明です',
    'write.allUnknownEdited':
        'すべての設定を送信します。何が変わるかは不明です。自分で行った変更:{changes}',
    'write.offline': '先にコントローラーに接続してください。',
    'write.repairLink': 'コントローラーが設定を保持しない理由',
    'write.cannot.fromCan':
        'これらの設定、またはこのコントローラーについてわかっていることは、CANバス経由で読み取ったものです。CANバスではすべての数値を読み取れるわけではないため、これらの設定は、応答するコントローラーにしか書き込めません。',
    'write.cannot.mixed':
        '前回の書き込みは確認されていません。まず上の説明のとおりに、コントローラーを再起動して比較してください。',
    'write.cannot.noChanges': '書き込む変更はありません。',
    'write.onlyLeftOut':
        'ほかに違いはありません。それを書き込むには、上の欄にチェックを入れてください。',
    'write.cannot.noController':
        'コントローラーの設定はまだわかっていません。応答があり次第、読み取ります。',
    'write.cannot.noSettings': '書き込む設定はありません。',
    'write.cannot.otherModel':
        'これらの設定は別のモデルのコントローラーのものなので、このコントローラーには書き込めません。',
    'write.cannot.unused':
        '入力した内容の中に、使用できないものがあります。先に入力を完了するか、元に戻してください。',
    'write.cannot.which':
        '先に、これがどのコントローラーかを上で答えてください。',
    'write.calibration':
        '校正値も書き込む:{fields}。校正値は一台のコントローラーに固有のもので、これらの設定は別のコントローラーのものである可能性があります。',
    'write.calibrationBack':
        '校正値も元に戻して書き込む:{fields}。以前このコントローラーから読み取ったものです。',
    'write.can':
        'CANバスの設定も書き込む:おそらく{can}。誤っていると、どのCANアダプターからもコントローラーに接続できなくなるおそれがあります。',
    'write.origin.backup':
        '以前このコントローラーから読み取ったものです。校正値も含めて、違いはすべて元に戻して書き込まれます。',
    'write.origin.wanted':
        'このコントローラーが本来持つべき設定です。送信はされましたが、コントローラーに一度も入らなかったかもしれません。',
    'write.origin.otherBackup':
        '別のコントローラーのものかもしれません。ほかの選択をしない限り、校正値とCANバスの設定は今のまま変わりません。',
    'write.origin.file':
        'どのコントローラーのものかは不明です。ほかの選択をしない限り、校正値とCANバスの設定は今のまま変わりません。',
    'write.blindOrigin.backup':
        '別のコントローラーのものかもしれません。一台のコントローラーに固有の校正値とCANバスの設定も含めて、すべて送信されます。',
    'write.blindOrigin.file':
        'どのコントローラーのものかは不明です。一台のコントローラーに固有の校正値とCANバスの設定も含めて、すべて送信されます。',
    'write.edited': '自分で行った変更です。変更前:{value}',
    'write.unknownStays':
        '意味が不明なデータにも違いがあります。それは書き込まれません。',
    'write.unknownBlind':
        '例外が一つあります。意味が不明なデータは、これらの設定にある内容ではなく、このコントローラーが以前持っていた内容で送信されます。',
    'can.unknown': 'このアダプターでは読み取れないため不明',
    'can.setting': 'チャンネル{id}、{speed}(番号{raw})',
    'can.automatic': 'チャンネル{id}、速度は自動(番号{raw})',
    'write.unusual':
        'Revviaではこの値を許可しないか、この値の働きがわかりません。ファイルが破損している可能性があります。',
    'write.riskAbove': 'リスク:上のほうで説明しています。',
    'write.tick': 'この変更を行う',
    'write.tickField': 'この変更を行う:{field}',
    'write.checks': '書き込む前に',
    'write.tickedAgain':
        '設定をもう一度読み取りましたが、同じでした。次の項目だけ、もう一度確認してください。',
    'write.tabs':
        'Revviaのほかのタブとウィンドウをすべて閉じてください。書き込みを妨げることがあります。',
    'write.noLocks':
        'このブラウザーでは、書き込みの間、Revviaのほかのタブからの送信を止めることができません。',
    'write.prepare':
        '車両を駐車してください。スロットルに触れないでください。書き込むと、すぐに駆動が切れます。完了するまで、最長で一分、車両とアダプターの電源を入れたままにしてください。',
    'write.missingOne': 'チェックが入っていない欄が1つあります。',
    'write.missingMany': 'チェックが入っていない欄が{count}個あります。',
    'write.showMissing': '最初の欄へ移動',
    'write.check.canSetting':
        'これはおそらくCANバスの設定で、{from}から{to}に変わります。その後は、CANアダプターでコントローラーに接続できなくなるおそれがあります。',
    'write.check.fault':
        'コントローラーの報告:{faults}。設定が誤って保存される、まったく保存されない、または予期しないときにモーターが回転するおそれがあります。(「メモリーへの書き込み中」は、書き込んだ後なら正常です。先に再起動してください。)それでも書き込みます。',
    'write.check.backup':
        '新しいバックアップがありません。コントローラーの現在の内容が永久に失われることがあります。',
    'write.check.canId':
        'ポートで別のCAN IDが選択されています。その後は、ほかのプログラムやディスプレイからコントローラーに接続できなくなるおそれがあります。',
    'write.check.learning':
        '自己学習がオンなので、次の起動時にモーターがひとりでに回転するおそれがあります。モーターはしっかり固定されており、自由に回転できます。',
    'write.check.sameInFile':
        '{values} ファイルの内容はコントローラーと同じです。このまま維持します。',
    'write.check.oldFunction': '{ports} 新しい機能にします。',
    'write.check.otherModel':
        'モデル番号は、コントローラーが{now}、これらの設定が{other}です。ソフトウェアによっては、不明な番号を変えるものがあります。これらの設定がこのコントローラー用であることは確かです。',
    'write.check.otherModelStays':
        'モデル番号は、コントローラーが{now}、これらの設定が{other}です。モデル番号は書き込まれません。これらの設定がこのコントローラー用であることは確かです。',
    'write.oldFunction':
        '{port}は自己学習の前は「{old}」でしたが、「{new}」になります。',
    'write.check.otherVersion':
        'これらの設定は、ハードウェアまたはソフトウェアの別のバージョンのもので、ここでは別の意味を持つ可能性があります。すべて一つずつ確認しました。',
    'write.check.otherVersionStays':
        'これらの設定は、ハードウェアまたはソフトウェアの別のバージョン({other})のもので、ここ({now})では別の意味を持つ可能性があります。すべて一つずつ確認しました。バージョン番号は書き込まれません。',
    'write.check.sameController':
        'これらの設定は、同じ種類というだけでなく、まさにこのコントローラーのものです。校正値も置き換えられます。校正値が誤っていると、コントローラーは電圧と電流を誤って測定します。',
    'write.check.unknown':
        'コントローラーの内容が不明なため、Revviaは何が変わるかを表示できません。上の設定をすべて確認しました。意味が不明なデータも送信されますが、リストにはありません。',
    'write.check.unknownBackup':
        'コントローラーの内容が不明なため、Revviaは何が変わるかを表示できません。上の変更を加えた、これらの設定すべてを書き込みます。意味が不明なデータも送信されます。',
    'write.check.unknownModel':
        'モデルとバージョンは、CANバス経由では読み取れません。そのためRevviaは、このファイルがこのコントローラー用かどうかを確認できません。このファイルがこのコントローラー用であることは確かです。',
    'write.check.unknownData':
        '意味が不明なデータにも違いがあります。このコントローラーは以前その内容を持っていたので、元に戻します。',
    'write.saveNow': '現在の設定をファイルに保存',
    'write.start': 'コントローラーに書き込む',
    'write.blind': '先に読み取らずに書き込む',
    'write.blindTitle': '先に読み取らずに書き込む',
    'write.showForm': '書き込むほかの変更を表示',
    'write.blindHelp':
        'まったく応答しないコントローラー専用です。変更だけでなく、すべての設定が送信され、バックアップはありません。もし応答があれば、何も書き込まれません。',
    'write.blindOpen':
        '設定ファイル、またはこのページの最後にあるバックアップを開いてください。',
    'write.blindList': '何も開かなければ、下の設定が送信されます。',
    'write.notBlind': 'この方法は使わない',
    'write.silentTitle': 'コントローラーが応答しません',
    'write.silent':
        '「再試行」で解決しない場合は、先に読み取らずに書き込めます。',
    'write.silentRestart':
        '車両の電源が切れている間は、これが正常です。もう一度電源を入れると、Revviaは自動的に続行します。続行しない場合は、「再試行」を押してください。それでも解決しない場合にだけ、先に読み取らずに書き込んでください。',
    'write.unreadable.title': '保存されている内容の一部を読み取れません',
    'write.unreadable.some':
        '書き込みまたはバックアップについて保存されているデータの一部を読み取れません。破損している可能性があり、未解決の問題に関するものである可能性もあります。データはそのまま残ります。',
    'write.unreadable.all':
        '書き込みとバックアップについて保存されているデータを読み取れないため、今は何も書き込めません。破損しているか、新しいバージョンのものである可能性があり、未解決の問題に関するものである可能性もあります。データはそのまま残ります。新しいバージョンを探すには、このページを読み込み直してください。',
    'write.unreadable.action': '別に保管する',
    'write.unreadable.question':
        'Revviaはこのデータなしで動作を始め、その内容については警告しません。データは削除されません。別の名前で保存されるだけです。',
    'write.everything': 'すべての設定が置き換えられます',
    'write.factory.title': '保存されない可能性がありますが、書き込みますか?',
    'write.factory.question':
        'ブランドの番号15は工場モードです。ファームウェア94と一部のほかのバージョンでは、ちょうど2.1 Vの低電圧も同じです。ほとんどのバージョンでは、それが実際の下限となり、バッテリーをほとんど保護しません。\n\n工場モードでは、書き込んでも設定は一つも保存されず、保存されるのはモデルと、誰にも読み取れない隠れた上限だけです。再起動すると、古い設定に戻っています。コントローラーに15が残ると、読み取り専用のように見えます。\n\nこれを避けるには、キャンセルして、その値を変更してください。',
    'write.factory.action': 'それでも書き込む',
    'write.factory.sent':
        'ブランドの番号15は、設定を一つも保存しない工場モードです。一部のバージョンでは、ちょうど2.1 Vの低電圧も同じです。ほかのバージョンでは、それが実際の下限となり、バッテリーをほとんど保護しません。どちらなのかは、再起動しないとわかりません。',
    'write.learningNote':
        '⚠ 自己学習がオンです。次の起動時に、モーターがひとりでに回転するおそれがあります。',
    'write.phase.reading': 'コントローラーを読み取って確認しています',
    'write.phase.comparing': '読み取って比較しています',
    'write.phase.restarting': 'コントローラーを再起動しています',
    'write.phase.sending': '書き込んでいます',
    'write.phase.verifying': '読み戻して比較しています',
    'write.attempt':
        '{total}回中{count}回目の試行です。最長で三十秒かかることがあります。',
    'write.keepOpen':
        '車両の電源を切ったり、何かを抜いたり、このページを閉じたりしないでください。',
    'write.phaseCompare': 'コントローラーの内容は何も変更されません。',
    'write.pages': '送信した部分:{total}個中{count}個。',
    'write.interrupted':
        '{total}個中{count}個の部分の後に中断されました。変更は入っていますが、それが残るかどうかは再起動しないとわかりません。',
    'write.failed.interrupted': '書き込みが中断されました',
    'write.failed.refused': '今回は何も送信されませんでした',
    'write.failed.compare': '比較できませんでした',
    'write.failed.restart': '再起動を確認できませんでした',
    'write.failed.notRestarted': 'コントローラーは再起動されませんでした',
    'write.after.title': '設定を送信しました。次はどうしますか?',
    'write.after.note':
        '「再起動」は、駆動を切ってから比較します。設定が残るかどうかは、これでしかわかりません。「確認」は、再起動せずに比較します。',
    'write.restart.title': 'コントローラーを再起動しますか?',
    'write.restart.note':
        'これによって駆動が数秒間切れ、その後、設定が比較されます。スロットルに触れないでください。',
    'write.after.restart': '再起動',
    'write.after.check': '確認',
    'write.after.done': '完了',
    'write.notCompared':
        'コントローラーの内容について、新しくわかったことはありません。接続を確認して、もう一度比較してください。',
    'write.earlier': '前回の比較:{time}',
    'write.earlier.details':
        'この比較は、コントローラーの現在の内容を示すものではありません。',
    'write.earlier.different':
        'この比較の後に、Revviaはコントローラーから別の設定を読み取ったため、この結果はもう正しくない可能性があります。',
    'write.otherOpenTitle': '別の問題が解決していません',
    'write.otherOpen':
        '別の書き込みによる問題が残っているコントローラーがあります。',
    'write.showOther': 'その問題を表示',
    'write.which':
        'Revviaは{time}にコントローラーに書き込みました:{what}。これは同じコントローラーですか?また、{since}より後に電源を入れ直しましたか?',
    'write.whichSilent':
        'Revviaは{time}にコントローラーに書き込みました:{what}。これは同じコントローラーですか?',
    'write.whichDifferent':
        '設定が、{since}の時点でRevviaが把握していたものではありません。',
    'write.whichTitle': 'これはどのコントローラーですか?',
    'write.whichHelp':
        'Revviaは、同じ種類の二台を見分けられません。誤って「同じもの」を選ぶと、もう一方のコントローラーの設定を提示します。確信がなければ、先に確かめてください。',
    'write.whichOff':
        '電源が切れていたかどうかわからない場合は、切っていないと答えてください。後で電源を入れ直せます。',
    'write.isSame': '同じもの',
    'write.isSameOff': '同じもの、電源を切った',
    'write.isSameOn': '同じもの、電源は切っていない',
    'write.isAnother': '別のコントローラー',
    'write.notConnected':
        'これは、今接続しているコントローラーに関するものではありません。',
    'write.notStored':
        'この情報を端末に保存できませんでした。このページを閉じるか読み込み直すと失われます。空き容量を増やすか、プライベートウィンドウの使用をやめてください。',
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
    'write.verdict.mixed':
        'ほかのことをする前に、コントローラーを再起動してください',
    'write.verdict.failed':
        'コントローラーが設定を保存していない可能性があります',
    'write.verdict.old': 'コントローラーには古い設定が入ったままです',
    'write.verdict.lost': 'コントローラーの設定が古いものに戻っています',
    'write.verdict.partly': '一部があるべき状態になっていません',
    'write.verdict.unchecked':
        '設定は読み戻しましたが、確認が一つ済んでいません',
    'write.verdict.unproven': '設定はコントローラーに入っています',
    'write.verdict.unknown': 'コントローラーの現在の内容は不明です',
    'write.stored.details':
        '二回読み戻しました。すべてがあるべき状態になっています。',
    'write.stored.unproven':
        '再起動するまで、コントローラーは、保存していなくても送信された内容を示すことがあります。設定が残るかどうかは、再起動しないとわかりません。',
    'write.stored.others':
        '二回読み戻しました。ほかはすべてあるべき状態になっています。',
    'write.otherData.details':
        '二回読み戻しました。意味がわかっている設定はすべてあるべき状態になっていますが、ほかに違いがあります:',
    'write.otherData.meaning':
        'これが何をするものかは不明です。書き込みが成功した後にこれが見られた例がほかにもあるため、正常かもしれません。',
    'write.accepted.details':
        '送信した内容ではなく、コントローラーの内容を維持すると選びました:{fields}。',
    'write.left.details':
        '書き込まれませんでした。コントローラーに残っている内容:{fields}。',
    'write.memory.details':
        '読み戻した結果、あるべき状態になっています。コントローラーは異常9「メモリーへの書き込み中」も報告していますが、再起動するまでは正常なことがあります。設定が保存されたかどうかは、再起動しないとわかりません。',
    'write.mixed.details':
        'この書き込みについて、コントローラーからの確認がありませんでした。再起動するまでは、古い設定と新しい設定が混ざって表示されることがあるため、再起動するまで何も書き込めません。',
    'write.waits':
        '送信したとおりになっていないものがあります。再起動するまでは、そのことから何が保存されたかはまったくわかりません。',
    'write.fault9':
        '異常9「メモリーへの書き込み中」は、書き込みから再起動までの間は正常です。設定が保存されたかどうかについては何もわかりません。',
    'write.failed.details':
        '再起動した後も、異常9「メモリーへの書き込み中」がまだ出ています。これは想定外です。保存された設定に問題があるのかもしれません。',
    'write.kept.details':
        'コントローラーの再起動後、{time}に比較しました。すべてがあるべき状態になっています。',
    'write.learned.details': '自己学習で得られた値:{values}。',
    'write.old.details':
        '二回読み戻しました。これらは最後に正しかった設定で、今回の書き込みの前、または失敗した以前の書き込みの前のものです。',
    'write.old.kept':
        'コントローラーの再起動後に読み取りました。これらは最後に正しかった設定です。',
    'write.old.waits':
        '変更は入っていません。何が保存されたかは、再起動しないとわかりません。',
    'write.old.refused':
        'すべて送信しましたが、変更が入っていません。変更を許可しないコントローラーもあります。',
    'write.old.interrupted':
        '書き込みが中断され、その内容は何も入っていません。',
    'write.old.lost':
        '書き込みの後、新しい設定は入っていましたが、コントローラーはそれを保持しませんでした。',
    'write.count': '送信したとおりの項目:{total}個中{count}個。',
    'write.stillOld': '{field}:まだ{now}です。本来は{wanted}です。',
    'write.isOther': '{field}:現在は{now}です。本来は{wanted}です。',
    'write.alsoOther': 'ほかの違い:{fields}。',
    'write.canOther':
        'おそらくCANバスの設定:現在は{now}です。本来は{wanted}です。',
    'write.noMemoryState':
        'コントローラーから、異常の有無についての情報がありませんでした。',
    'write.notConfirmed':
        'コントローラーから、設定を受信したという確認がありませんでした。このバージョンでは正常かもしれません。再起動した後にもう一度確認してください。',
    'write.otherBytes': '意味が不明なデータが変わりました。位置:{bytes}。',
    'write.unknown.details':
        '設定を送信しましたが、読み戻せませんでした。コントローラーには、設定がすべて入っている、一部だけ入っている、またはまったく入っていない可能性があります。',
    'write.unknown.blind':
        'すべて送信しましたが、コントローラーは応答しませんでした。再起動するまでは、これが正常です。',
    'write.others': 'それがうまくいかない場合や、望む方法ではない場合:',
    'write.step.doNotDrive': '解決するまで、車両を使用しないでください。',
    'write.step.doNotDriveThat':
        '解決するまで、その車両を使用しないでください。',
    'write.step.keepOn':
        '可能であれば、今は車両の電源を入れたままにしてください。',
    'write.step.connect': 'プラグを確認して、もう一度接続してください。',
    'write.step.compare':
        '読み取って比較してください。これによって何かが変わることはありません。',
    'write.step.compareAfter':
        'Revviaから質問されたら、「同じもの、電源を切った」を選んでください。質問がなければ、「電源を入れ直したので比較」を使ってください。',
    'write.step.restart':
        '車両の電源を切り、数秒待ってから、電源を入れてください。',
    'write.step.anyway':
        '一致するだけで十分なら、「それでも確認」を使うこともできます。',
    'write.step.restartButton':
        '「コントローラーを再起動」を押してください。あとはRevviaが行います。うまくいかない場合は、次の手順を行ってください。',
    'write.step.restartNow': '車両の電源を入れ直してください。',
    'write.step.restartToUse':
        '車両の電源を切り、数秒待ってから、電源を入れてください。一部の設定は、その後に初めて使用されることがあります。',
    'write.step.learning':
        '⚠ 自己学習がオンです。次の起動時に、モーターがひとりでに回転するおそれがあります。先にモーターをしっかり固定するか、車両をスタンドに載せてすべての駆動輪を地面から浮かせてください。',
    'write.step.learningRestart':
        '車両の電源を切り、10秒待ってから、電源を入れてください。モーターの動作が終わるまで待ってください。',
    'write.step.learningPort':
        'モーターの動作が終わったら、このポートを元の機能に戻し、それを書き込んでください:{ports}。バックアップ全体は書き込まないでください。学習した内容が元に戻ってしまいます。',
    'write.step.checkAgain':
        'Revviaから質問されたら、「同じもの、電源を切った」を選んでください。質問がなければ、「電源を入れ直したので比較」を使ってください。設定が保持されたことは、これでしかわかりません。',
    'write.step.checkMemory':
        'Revviaから質問されたら、「同じもの、電源を切った」を選んでください。質問がなければ、「電源を入れ直したので比較」を使ってください。',
    'write.step.checkOld':
        'Revviaから質問されたら、「同じもの、電源を切った」を選んでください。質問がなければ、「電源を入れ直したので比較」を使ってください。古い設定が残ることは、これでしかわかりません。',
    'write.step.canId':
        '起動した後に応答がありませんか?CAN IDまたはCANバスの設定が変わっている可能性があります。「再試行」を押すと、RevviaはほかのCAN IDも探します。それでも解決しない場合は、シリアルコネクターを使うか、先に読み取らずに古い設定を書き込んでください。',
    'write.step.power':
        '応答しない場合は、車両の電源を切り、10秒待ってから電源を入れ、もう一度接続してください。',
    'write.step.oldAgain':
        'コントローラーには以前の設定が入っており、その後に送信した内容は何も入っていません。もう一度だけ試すことができます。',
    'write.step.tryAgain':
        'もう一度試すには、「あるべき設定を開く」を使い、それを書き込んでください。',
    'write.step.memoryStays':
        'それまでは、設定が残るかどうか誰にもわかりません。再起動した後も異常が出ている場合は、保存された設定に問題があるのかもしれません。',
    'write.step.repair':
        'コントローラーの修理が必要かもしれません。再起動して、もう一度比較することができます。',
    'write.step.accept':
        'コントローラーがこれらの値をどうしても受け付けない場合や、ほかのソフトウェアで変更した場合は、コントローラーの値を維持できます。',
    'write.step.keep':
        'まだ残っている違いは、Revviaでは書き込めません。コントローラーの値を維持できます。',
    'write.step.keepOther':
        '違いが残っていて、すべてが動作する場合は、「コントローラーの値を維持」を使ってください。その後、Revviaは警告しなくなります。',
    'write.step.report':
        '問題レポートを保存し、それを使って助けを求めてください。',
    'write.step.wrongOne':
        '実は別のコントローラーだった場合は、書き込まないでください。接続し直し、「別のコントローラー」を選んでください。',
    'write.step.model':
        'Revviaは、読み取った後にモデル番号を書き込むことは決してありません。純正ソフトウェアは、知らないモデル番号を5に変え、その後はそのままになります。',
    'write.step.maybeLearned':
        '書き込みの後にモーターが自己学習を行った場合は、「コントローラーの値を維持」を使ってください。行っていない場合は、コントローラーが送信した内容を保持しませんでした。「あるべき設定を開く」を使い、それを書き込んでください。',
    'write.step.writeAgain':
        '「あるべき設定を開く」を使い、それを書き込んでください。',
    'write.step.stop':
        'うまくいかなかったので、同じ内容をもう一度書き込まないでください。問題レポートを保存し、それを使って助けを求めてください。',
    'write.step.factory':
        '同じ内容をもう一度書き込まないでください。工場モードでは、書き込んでも設定は一つも保存されず、隠れた上限だけが保存されます。ブランドの番号15で工場モードが始まることがあり、一部のバージョンでは、ちょうど2.1 Vの低電圧でも始まることがあります。抜け出す方法は、下のリンクで説明しています。',
    'write.step.limited':
        '同じ内容をもう一度書き込まないでください。コントローラーが、Revviaでは読み取ることも変更することもできない隠れた上限まで値を下げた可能性があります。問題レポートを保存するか、低いほうの値のまま続けてください。',
    'write.step.restore':
        '元に戻すには、「以前の設定を開く」を使い、それを書き込んでください。',
    'write.step.noBackup':
        'この書き込みのバックアップはありません。元に戻すには、設定ファイルを開いて書き込んでください。',
    'write.step.connectThat':
        '書き込みを行ったコントローラーを接続し、同じものだと答えてください。その後、比較が行われます。',
    'write.step.blind':
        'コントローラーがまったく応答しない場合は、下のボタンで設定を開き、先に読み取らずに書き込んでください。この方法は、接続されていて応答がない間に提示されます。',
    'write.step.blindHelp':
        'コントローラーのシリアルコネクターを使うか、下の問題レポートを保存して助けを求めてください。',
    'write.button.compare': '読み取って比較',
    'write.button.connect': '接続',
    'write.button.isSame': 'やはり同じものだった',
    'write.button.report': '問題レポートを保存',
    'write.button.restart': 'コントローラーを再起動',
    'write.button.restarted': '電源を入れ直したので比較',
    'write.button.accept': 'コントローラーの値を維持',
    'write.button.anyway': 'それでも確認',
    'write.button.base': '以前の設定を開く',
    'write.button.wanted': 'あるべき設定を開く',
    'write.button.close': 'このメッセージを閉じる',
    'write.closeTitle': 'この警告を閉じますか?',
    'write.closeQuestion':
        '問題は解決していません。Revviaがもう一度知らせることはありません。次に書き込む前に、どのコントローラーかを尋ねるだけです。',
    'write.closeAction': '警告を閉じる',
    'write.acceptTitle': 'コントローラーの値を維持しますか?',
    'write.acceptQuestion':
        'Revviaはこれらの値を正しいものとして扱い、警告しなくなります。',
    'write.backups': 'この端末のバックアップ',
    'write.backupsHelp':
        '最近20回の、各書き込みの前のものです。このページのデータを消去すると削除されます。',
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
    'risk.batteryCurrent':
        'バッテリー電流が大きすぎると、ブレーキによる充電中も含めて、コントローラーが焼損することがあります。走行中にバッテリーの保護機能が電源を切ることもあります。',
    'risk.brakeSwitch':
        'ブレーキスイッチに合っていないと、ブレーキをかけている間もモーターが駆動し続けるおそれがあります。ほかのバージョンでは、これはモーターの騒音低減で、高速でモーターが速く回りすぎるおそれがあります。',
    'risk.calibration':
        '数値を誤ると、電圧と電流の制限がバッテリーとコントローラーを保護しないおそれがあります。各マニュアルでは、変更する必要はないとされています。',
    'risk.canId':
        'おそらく、コントローラーのCAN IDが変わります。ほかのプログラムやディスプレイからコントローラーに接続できなくなるおそれがあります。',
    'risk.directionPort':
        '名前からすると、モーターの回転方向を変えます。角度で変えるのかもしれません。合っていないと、モーターが振動する、逆に回転する、または暴走するおそれがあり、走行中に起こる可能性もあります。',
    'risk.fluxWeakening':
        '強すぎると、モーターの磁石が永久に弱くなり、コントローラーが焼損することがあります。',
    'risk.interlockPort':
        '名前からすると、パーキング中や座席に人がいないときなど、特定の場合にモーターを停止させます。この機能がない場合や信号が誤っている場合は、予期しないときにモーターが動くおそれがあります。',
    'risk.limpHomePort':
        'これがオンの間、スロットルを使わなくても車両が前進または後進することがあります。通常は先にスロットルかブレーキの故障が必要ですが、すべてのバージョンでそうとは限りません。オフに戻した後も車両が走り続けるおそれがあります。その場合は、ブレーキをかけたまま車両の電源を切ってください。リンプホームを試すのは、すべての駆動輪を地面から浮かせた状態だけにしてください。',
    'risk.motorMatch':
        'モーターに合っていないと、モーターが振動する、逆に回転する、または暴走することがあります。',
    'risk.outputPort':
        'コントローラーはこのピンを読み取るのではなく、このピンに出力するようになります。スイッチやセンサーが接続されていると、コントローラーが損傷するおそれがあります。',
    'risk.overvoltage':
        '高すぎると、バッテリーとコントローラーが損傷することがあります。',
    'risk.phaseCurrent':
        '各マニュアルには、相電流は下げるだけにするように書かれています。大きすぎる場合や長く続きすぎる場合は、コントローラーが過熱して焼損します。',
    'risk.powerPort':
        'メインリレーまたはそのプリチャージ用です。誤っていると、車両の電源が入らない、走行中に動力が失われる、またはリレーが損傷するおそれがあります。',
    'risk.regeneration':
        'これはバッテリーを充電します。強すぎると、バッテリーの保護機能がバッテリーを切り離し、コントローラーが焼損することがあります。',
    'risk.reversePort':
        'これがオンの間、スロットルを使わなくても車両がひとりでに後進するおそれがあります。ブレーキをかけると抑えられます。一部のバージョンでは、オフに戻しても終わらない可能性があり、その場合は車両の電源を切るまで続きます。試すのは、すべての駆動輪を地面から浮かせた状態だけにしてください。',
    'risk.reverseSpeed':
        'あるマニュアルには、事故を防ぐため、後進では30%を超えて使用しないように書かれています。',
    'risk.safetyPort':
        'ブレーキ、サイドスタンド、または緊急停止用です。誤っていると、停止すべきときにモーターが動き続ける、または走行中にブレーキがかかるおそれがあります。',
    'risk.secureBoot':
        '安全スイッチを操作しなくても、電源を入れた直後から車両が走行可能な状態になるおそれがあります。予期しないときにモーターが回転するおそれがあります。',
    'risk.selfLearning':
        '次の起動時に、角度と極対数を学習するため、モーターがひとりでに回転するおそれがあります。モーターをしっかり固定するか、車両をスタンドに載せてすべての駆動輪を地面から浮かせてください。その後、ポートを元の機能に戻してください。これを行うのは一部のバージョンだけです。',
    'risk.startPhaseCurrent':
        'あるマニュアルには、始動時の相電流は相電流の上限より大きくしてはならないと書かれています。コントローラーが過熱して焼損するおそれがあります。',
    'risk.temperature':
        'モーターまたはコントローラーは、保護される前により高温になり、損傷することがあります。',
    'risk.temperaturePort':
        'このポートにはモーターの温度センサーがあります。正しい機能が設定されていないと、モーターが熱すぎることをコントローラーが認識しないおそれがあります。各マニュアルには、変更しないようにと書かれています。',
    'risk.throttleEnd':
        'この電圧から全出力になります。低くすると、スロットルを少し開けただけで全出力になるおそれがあります。',
    'risk.throttlePort':
        '一部のバージョンでは、スロットルの値をCANバスから受け取ります。スロットルを操作しなくてもモーターが回転する、またはモーターがスロットルに従わないおそれがあります。',
    'risk.throttleProtect':
        'コントローラーがスロットルの断線を認識しないおそれがあります。スロットルを操作しなくてもモーターが動く可能性があります。',
    'risk.throttleStart':
        'これがスロットル全閉時の電圧より低いと、車両の電源を入れた直後に、モーターがひとりでに動き出すことがあります。',
    'risk.undervoltage':
        'バッテリーが過放電になることがあります。負荷がかかっているときに保護機能がバッテリーを切ると、コントローラーが焼損することがあります。',
    'risk.weakFlux':
        '数値を誤ると、高速でモーターが振動する、出力が落ちる、または熱くなりすぎるおそれがあります。あるマニュアルには、変更しないようにと書かれています。少しずつ変更し、モーターの軸の値を見てください。',
    'risk.brand':
        '15はブランドではありません。この値では、書き込んでも設定は一つも保存されず、保存されるのはモデルと隠れた上限だけになり、コントローラーは読み取り専用のように見えます。',
    'risk.currentTimeOff':
        'あるファームウェアのバージョンでは、「充電電流の上限」まで下がらず、スポーツモードの電流の上限がすべてのギアで常に適用されます。',
    'risk.hillDescent':
        'あるマニュアルには、モーターの軸が緩むことがあるため、これはハブモーターには適さないと書かれています。',
    'risk.hillHold':
        'コントローラーが熱くなりすぎると保持が止まり、車両が転がり出すことがあります。',
    'risk.phaseTime':
        '大きすぎる電流が長く続きすぎると、コントローラーが過熱して焼損します。0にするとこの保護がオフになります。',
    'risk.rateOfDecline':
        'スロットルを閉じた後、予想より長くモーターが駆動し続けるおそれがあります。',
    'risk.speedLimitsOff':
        'ギア、速度リミッター、後進、押し歩きアシストの制限は、これがオンの間だけ働きます。後進も含めて、車両が予想よりはるかに速く走るおそれがあります。',
    'risk.startingTorque':
        '0より大きいと、電源を入れたときに車両がひとりでに走り出すかもしれません。',

    // Electrical safety. The second is next to every advice about faults
    // that is about wires, plugs or the relay. The first is above those faults.
    'safety.highVoltage':
        '危険、高電圧:48~96 V、満充電のバッテリーではさらに高くなります。感電や短絡によって死亡することがあり、車両の電源が切れていても同じです。',
    'safety.wiring': '車両の電源が切れていても高電圧です。',
    'notice.bridge.busFailed':
        'CANバスのエラーが多すぎたため、アダプターは送信をやめました。プラグと配線を確認し、接続を切ってから、もう一度接続してください。',
    'notice.bridge.otherAdapter':
        '別のアダプターもコントローラーと通信しています。その接続を切るか、アダプターを抜いてください。',
    'notice.bridge.pair':
        '端末がペアリングを求めたら、許可してください。このアダプターをこの端末で使うのは初めてですか、またはこの端末のペアリング情報がアダプターから消えましたか?その場合は、この端末のBluetooth設定に「Revvia CAN Bridge」があれば削除してください。シアン色(青緑)に点滅するまでアダプターの大きいボタンを3秒間押し続け、離してから、60秒以内にもう一度接続してください。',
    'notice.bridge.vehicle':
        'アダプターはCANバスで何も受信していません。車両の電源を入れ、プラグを確認してください。',

    // Messages above the tabs
    'notice.cancelled':
        'アダプターが選択されませんでした。リストになかった場合は、プラグと電源を確認してください。',
    'notice.closing': '先に前の接続を閉じています。',
    'notice.connecting':
        '接続しています。ブラウザーにリストが表示されたら、自分のアダプターを選んでください。',
    'notice.file': 'コントローラーではなく、ファイル{name}を表示しています。',
    'notice.fileUnknown':
        'ファイル{name}を表示しています。コントローラーの設定は違っている可能性があります。',
    'notice.fileSame':
        'ファイル{name}を表示しています。コントローラーの設定も同じです。',
    'notice.last':
        '{time}に読み取ったもので、ライブではありません。コントローラーの内容は、現在は違っている可能性があります。',
    'notice.locked':
        'このコントローラーはロックされています。ブランドの番号が15の場合、書き込んだ設定は一つも保存されません。',
    'notice.channel':
        'このコントローラーはCANチャンネル{channel}を使っているため、ほかの機器が受信できない可能性があります。チャンネルAに戻るまで、車両の電源を入れたままにしてください。',
    'notice.noAnswer':
        'コントローラーが応答しません。車両の電源を入れ、アダプターを確認してください。',
    'notice.noAnswerBluetooth':
        '一般的なBluetoothアダプターにはCANバスがありません。コントローラーのシリアルコネクターでしか動作しません。',
    'notice.write.running':
        'コントローラーに設定を書き込んでいます。車両の電源を入れたままにしてください。',
    'notice.write.problem': '書き込みが正常に終わりませんでした。',
    'notice.write.compare':
        '新しい設定は、再起動した後にまだ比較されていません。車両の電源を入れ直し、接続して、比較してください。',
    'notice.write.compareOld':
        'コントローラーには、前回の書き込みより前の設定が入っています。車両の電源を入れ直し、接続して、比較してください。',
    'notice.write.memory':
        '前回の書き込みで何が保存されたかは、再起動しないとわかりません。車両の電源を入れ直し、接続して、比較してください。',
    'notice.write.otherData':
        '前回の書き込みの後、意味が不明なデータの一部が変わっています。正常かもしれません。',
    'notice.write.unreadable':
        '書き込みについて保存されているデータの一部を読み取れません。未解決の問題に関するものである可能性があります。',
    'notice.silent':
        'コントローラーがまったく応答しない場合は、先に読み取らずに書き込むこともできます。',
    'notice.write.learning':
        'ポートがまだ自己学習に設定されています。次の起動時に、モーターがひとりでに回転するおそれがあります。終わったら、ポートを元に戻してください。',
    'notice.reconnecting': '接続が切れました。再接続しています...',

    // Tabs without settings

    // What happened to changes that were not stored in the controller
    'edits.discarded':
        'コントローラーの設定が変わっているため、変更は破棄されました。別のコントローラーかもしれません。破棄された変更:{fields}。',
    'edits.fileDiscarded':
        'ファイルが閉じられたか置き換えられました。破棄された変更:{fields}。',
    'edits.kept':
        '新しい接続ですが、設定が同じなので、変更はそのまま残っています:{fields}。これが別のコントローラーなら、変更を元に戻してください。',
    'empty.noAnswer':
        'コントローラーが応答するまで、表示するものはありません。',
    'empty.notConnected':
        'コントローラーに接続するか、設定ファイルを開いてください。',
    'empty.unsupported':
        'このブラウザーではコントローラーに接続できませんが、設定ファイルを開くことはできます。',
    'empty.waiting': 'コントローラーを待っています。',

    // Times
    'time.minutes': '{count}分',
    'time.seconds': '{count}秒',

    // File tab
    'file.settings': '設定',
    'file.open': '設定ファイルを開く',
    'file.saveSettings': '設定ファイルを保存',
    'file.changes': '保存するファイルには{changes}が含まれます。',
    'file.read': 'もう一度読み取る',
    'file.showFile': '開いたファイルを表示',
    'file.writing': 'バックアップと書き込み',
    'file.backups': 'バックアップと書き込み',
    'file.live': 'ライブデータ',
    'file.liveHelp':
        'アプリを開いてからのデータです。アプリを閉じると失われます。',
    'file.saveLive': 'ライブデータを保存(CSV)',
    'file.clearLive': 'ライブデータを消去',
    'file.clearLiveQuestion':
        'グラフ、統計、異常を消去しますか?この操作は元に戻せません。',
    'file.liveCleared': 'ライブデータを消去しました',
    'file.report': '問題レポート',
    'file.reportHelp':
        'うまく動かないときに、作者に送るためのものです。以前の接続のものも含めて、設定、アダプター、ブラウザー、電話の機種が入っています。受け取った人は誰でも、それを読むことができます。',
    'file.saveReport': '問題レポートを保存',
    'file.eraseReport': '問題レポートを消去',
    'file.eraseReportQuestion':
        '問題レポートを消去しますか?問題を再現するのは難しいかもしれません。この操作は元に戻せません。',
    'file.reportErased': '問題レポートを消去しました',
    'file.saved': '{name}をダウンロードに保存しました',
    'file.savedChanges':
        '{name}を保存しました({changes}を含む)。コントローラーは変わりません。',
    'file.without': '使用できないため、ファイルに含まれないもの:{fields}。',
    'file.unfinished':
        '入力が完了していないため、ファイルに含まれないもの:{fields}。',
    'source.none': '保存する設定はまだありません。',
    'source.controller': '表示中:{time}に読み取ったコントローラーの設定。',
    'source.expired':
        '表示中:{time}に読み取ったコントローラーの設定。その後、応答が途切れたことがあり、現在は違っている可能性があります。',
    'source.file':
        '表示中:ファイル{name}。コントローラーの内容ではありません。',
    'source.last':
        '表示中:切断される前の{time}に読み取ったコントローラーの設定。ライブではありません。',

    // Saved settings and comparing
    'saved.title': '保存した設定',
    'saved.link': '保存した設定と比較',
    'saved.new': '名前を付けて保存',
    'saved.name': '名前',
    'saved.note': 'メモ',
    'saved.save': '保存',
    'saved.done': '保存しました:{name}',
    'saved.withChanges': 'あなたの{changes}を含みます。',
    'saved.without': 'まだ使用できないため、含まれないもの:{fields}。',
    'saved.noName': '名前を入力してください。',
    'saved.nameTaken': 'この名前はすでに使われています。',
    'saved.failed':
        '保存できませんでした。ブラウザーに空き容量がないか、許可されていません。',
    'saved.unreadable':
        'ここに保存されているものは、破損しているか、Revviaの新しいバージョンのものです。変更はしません。',
    'saved.gone': 'この設定は別のタブで削除されました。',
    'saved.list': 'このブラウザーに保存済み',
    'saved.none': 'まだ何も保存されていません。',
    'saved.help':
        'このページのデータを消去すると削除されます。大切なものはファイルとしても保存してください。',
    'saved.rename': '名前を変更',
    'saved.renameLabel': '名前を変更:{name}',
    'saved.delete': '削除',
    'saved.deleteQuestion':
        'この保存した設定を削除しますか?この操作は元に戻せません。',
    'saved.sameAsController': 'コントローラーと同じ',
    'saved.different': 'コントローラーとの違い:{count}',
    'saved.same': 'コントローラーの設定は次と同じです:{name}。',
    'saved.differentFrom':
        'コントローラーの設定のうち「{name}」と違うもの:{count}。',
    'saved.compare': '比較',
    'saved.compareLabel': '比較:{name}',
    'saved.compareHelp':
        '比較するには、設定を保存するか、ファイルを開くか、コントローラーを読み取ってください。',
    'saved.controller': 'コントローラー、読み取り:{time}',
    'saved.file': 'ファイル:{name}',
    'saved.backup': 'バックアップ:{name}',
    'saved.count': '違い:{count}',
    'saved.noDifference': '違いはありません',
    'saved.ignored':
        'コントローラーが自分で変更するため、比較していないもの:バイト{bytes}。',
    'saved.unknownData': '意味が不明なデータ',
    'saved.byte': 'バイト{number}',

    // Problems. The code of the problem is added to these.
    'problem.unknown': '問題が発生しました。詳細:',
    'problem.alreadyConnected':
        '別の接続がまだ開いています。先に切断してください。',
    'problem.blocked':
        'ブラウザーがアダプターをブロックしました。このページの権限を確認し、ページを読み込み直してください。',
    'problem.bluetoothUnavailable':
        'Bluetoothを使用できません。オンにして、ブラウザーによる使用を許可してください。',
    'problem.bluetoothUnreachable':
        'アダプターが応答しませんでした。電源を確認し、近づいて、ほかの端末との接続を切ってください。',
    'problem.bluetoothLost':
        'Bluetooth接続が切れました。近づいて、もう一度接続してください。',
    'problem.notAnAdapter':
        'その機器はシリアルアダプターではありません。もう一度接続し、別のものを選んでください。',
    'problem.adapterUnsupported':
        'このBluetoothアダプターには、まだ対応していません。「ファイル」タブで問題レポートを保存し、作者に送ってください。',
    'problem.bridgeBusFailed':
        'CANバスのエラーが多すぎたため、何も送信されませんでした。プラグと配線を確認し、接続を切ってから、もう一度接続してください。',
    'problem.bridgeForSettings':
        'このアダプターは設定用に接続されています。まず「接続」ページで接続を切ってから、もう一度記録を開始してください。',
    'problem.bridgeInUse':
        'ほかのスマートフォン、コンピューター、またはプログラムが、BluetoothかUSBでこのアダプターを使用しています。まずそちらで接続を切ってから、もう一度試してください。',
    'problem.bridgeIncomplete':
        '設定の一部がコントローラーに届かなかったため、コントローラーは何も保存していません。',
    'problem.bridgeNoUsb':
        'USBで応答がありません。これには、ソフトウェアのバージョンが2.2以降のRevvia CAN Bridgeが必要です。それより古い場合は、最新のものを入れるか、Bluetoothで接続してください。',
    'problem.bridgeNotRestarted':
        'アダプターはコントローラーを再起動しませんでした。車両の電源を切り、もう一度入れてください。',
    'problem.bridgeNotSent':
        'アダプターは何も書き込みませんでした。設定を確認して、もう一度試してください。',
    'problem.bridgeReadFirst':
        'このアダプターは、コントローラーの設定を読み取った後でなければ、そのコントローラーに書き込みません。',
    'problem.bridgeRecords':
        'このアダプターは現在、記録中です。まず「キャプチャ」ページで記録を停止してから、もう一度接続してください。',
    'problem.bridgeRefused':
        'コントローラーは設定を拒否し、何も保存しませんでした。',
    'problem.bridgeSilent':
        'アダプターはCANバスで何も受信していません。車両の電源を入れ、プラグを確認して、もう一度接続してください。',
    'problem.bridgeSmallPackets':
        'ここではBluetoothが小さいパケットしか送れませんが、設定にはもっと大きいパケットが必要です。接続を切ってから、もう一度接続してください。それでも解決しない場合は、別のスマートフォンかコンピューターを使ってください。',
    'problem.bridgeTooOld':
        'このRevvia CAN Bridgeのソフトウェアは、これには古すぎます。最新のものを入れてください。',
    'problem.bridgeUnreachable':
        'アダプターが応答しませんでした。電源を確認し、近づいて、ほかの端末との接続を切ってください。この端末のペアリング情報がアダプターから消えましたか?その場合は、この端末のBluetooth設定で「Revvia CAN Bridge」を削除し、シアン色に点滅するまでアダプターの大きいボタンを3秒間押し続け、60秒以内にもう一度接続してください。',
    'problem.bridgeUnsupported': 'このアダプターでは、これはできません。',
    'problem.cableLost':
        'アダプターとの接続が切れました。USBプラグを確認して、もう一度接続してください。',
    'problem.cableOpen':
        'アダプターを開けませんでした。アダプターを使用しているほかのプログラムとページを閉じるか、アダプターを差し直してください。',
    'problem.cableUnsupported':
        'このUSB機器は、この方法では動作しません。もう一つのUSB接続方法か、別のアダプターを試してください。',
    'problem.sendStuck':
        'アダプターがデータを受け付けなくなりました。もう一度接続してください。',
    'problem.sendFailed':
        'アダプターへの送信に失敗しました。もう一度接続してください。',
    'problem.notPaired':
        'アダプターは、この端末を認識していません。この端末のBluetooth設定に「Revvia CAN Bridge」がある場合は、まずそこから削除してください。次に、シアン色に点滅するまでアダプターの大きいボタンを3秒間押し続け、60秒以内にもう一度開始して、ペアリングを許可してください。ランプが緑の点灯に変わったのにこの端末が接続されなかった場合は、別の端末がペアリングされています。ボタンを10秒間押し続けてすべての端末の登録を消し、もう一度ペアリングしてください。',
    'problem.notListening':
        'アダプターは現在、受信だけを行う状態ではないため、何も記録されません。別のタブやプログラムが使用している場合は、まずそこで接続を切ってから、もう一度開始してください。そうでない場合は、アダプターを車両から外してください。',
    'problem.notRecordingAdapter':
        'それは、Revvia CAN Bridgeソフトウェアを搭載したCANアダプターではありません。別のものを選んでください。',
    'problem.adapterFormat':
        'アダプターのソフトウェアが、このバージョンのRevviaに合っていません。両方を更新してください。',
    'problem.adapterSettings':
        'アダプターが設定を受け付けませんでした。車両が駐車中のときにアダプターの電源を入れ直し、もう一度開始してください。',
    'problem.adapterChanged':
        '別のページまたはプログラムがアダプターの設定を変更したため、記録が終了しました。それまでの内容はすべて保存されています。そのページまたはプログラムを閉じ、もう一度開始してください。',
    'problem.adapterInUse':
        'Revviaの別のタブがアダプターを使用しています。先にそちらの記録を停止してください。',
    'problem.usbAccess':
        'USBアダプターを開けませんでした。アダプターを使用しているほかのプログラムとページを閉じるか、アダプターを差し直してください。Linuxについては、「使い始めるには?」を参照してください。',
    'problem.usbBusy':
        '別のプログラムまたはドライバーがUSBアダプターを使用しています。Linuxのgs_usbなどです。「使い始めるには?」を参照してください。',
    'problem.usbUnknown':
        'これは、candleLightソフトウェア(gs_usb)を搭載したCANアダプターではありません。シリアルポートの場合は、もう一方の種類のUSBアダプターを選んでください。',
    'problem.usbNotSilent':
        'このUSBアダプターは受信だけを行うことができないため、使用されません。ソフトウェアが古すぎるのかもしれません。',
    'problem.usbBitRate':
        'このUSBアダプターでは、この速度を使用できません。別の速度を選んでください。',
    'problem.serialAccess':
        'USBアダプターを開けませんでした。アダプターを使用しているほかのプログラムとページを閉じるか、差し込んでから一分待ってください。Linuxについては、「使い始めるには?」を参照してください。',
    'problem.serialNotSilent':
        'このUSBアダプターは、受信だけを行うのではない可能性があり、CANバスの通信を妨げるおそれがあるため、使用されません。ほかのソフトウェアについては、「使い始めるには?」を参照してください。',
    'problem.serialUnknown':
        'このUSB機器の応答は、CANアダプターのものではありませんでした。差し直すか、もう一方の種類を選んでください。',
    'problem.usbSetup':
        'USBアダプターが設定を受け付けませんでした。差し直して、もう一度試してください。',
    'problem.usbLost':
        'USBアダプターとの接続が切れたため、記録が終了しました。それまでの内容はすべて保存されています。アダプターはまだCANバス上で動作している可能性があるため、コンピューターから抜いてください。その後、新しい記録を開始してください。',
    'problem.usbUnplugged':
        '記録が始まる前に、USBアダプターとの接続が切れました。差し直して、もう一度試してください。',
    'problem.storageFull':
        'この端末に空き容量がありません。以前に保存したものは残っています。記録と走行をファイルとして保存してから、ここで削除してください。',
    'problem.storageFailed':
        'ブラウザーがこれを保存できないか、読み取れませんでした。プライベートウィンドウや、端末の空き容量不足が原因かもしれません。以前に保存したものは残っています。',
    'problem.recordingDeleted':
        'これはもうこの端末にありません。別のタブで削除されたのかもしれません。',
    'problem.rideFile':
        'これはRevviaの走行ファイルではないか、変更または破損しています。何も保存されませんでした。',
    'problem.rideFileSize':
        'このファイルは、走行ファイルとしては大きすぎます。',
    'problem.rideOpening':
        '開いている間に、別のタブがこの走行を削除しました。何も保存されませんでした。ファイルをもう一度開いてください。',
    'problem.rideVersion':
        'この走行ファイルは、別のバージョンのRevviaのものです。アプリを更新してください。',
    'problem.disconnected': 'コントローラーとの接続が終了しました。',
    'problem.writeOffline': 'コントローラーに接続していません。',
    'problem.writeNoRead':
        'コントローラーから設定が送られてきませんでした。接続を確認して、もう一度試してください。',
    'problem.writeReadsDiffer':
        '設定を二回読み取りましたが、同じではありませんでした。プラグを確認して、もう一度試してください。',
    'problem.writeChanged':
        'コントローラーの設定が画面の設定と違うか、別のコントローラーです。リストをもう一度確認してください。',
    'problem.writeNoLive':
        'モーターが停止しているかどうか、コントローラーから情報がありませんでした。もう一度試してください。',
    'problem.writeMixed':
        '前回の書き込みが確認されていないため、古い設定と新しい設定が混ざっている可能性があります。何も送信されませんでした。まずコントローラーを再起動してください。',
    'problem.writeMotor':
        'モーターが回転しています。停止するまで待ち、スロットルに触れないでください。',
    'problem.writeFault':
        'コントローラーが、コントローラー自体、メモリー、またはモーターの暴走に関する新しい異常を報告しています。車両の電源を入れ直してください。異常が続く場合は、それでも書き込むかどうかをこのページで確認します。',
    'problem.writeFactory':
        '何も送信されませんでした。これらの設定によって、設定を一つも保存しない工場モードが始まることがありますが、まさにこれらの値についての確認が済んでいませんでした。書き込みをもう一度開始し、警告を読んでください。',
    'problem.writeNoBackup':
        'バックアップを保存できませんでした。プライベートウィンドウや、端末の空き容量不足が原因かもしれません。',
    'problem.writeSlept':
        'この端末がスリープしていたか、遅すぎたため、停止しました。画面をオンのままにしてください。',
    'problem.writeNotRead':
        'コントローラーから設定が送られてこなかったか、二回の内容が同じではありませんでした。',
    'problem.writeOnlyByHand':
        '自己学習または工場モードがオンになっている可能性があります。そのため、Revviaはこのコントローラーを自動的に再起動しません。',
    'problem.writeOtherTab':
        'Revviaの別のタブが書き込みを行っています。そちらのタブに移動してください。',
    'problem.writeTabBusy':
        'Revviaの別のタブが接続を使用し続けています。ほかのタブをすべて閉じて、もう一度試してください。',
    'problem.writeAnswers':
        'コントローラーから応答があったため、バックアップなしでは何も書き込みませんでした。設定が表示されるまで待ち、通常の方法で書き込んでください。いつまでも表示されない場合は、プラグを確認してください。',
    'problem.writeNoise':
        '何も書き込まれませんでした。何かを受信しましたが、完全な応答ではありませんでした。接続が悪いか、アダプターが送信内容をそのまま返しています。プラグを確認するか、別のアダプターを使ってください。',
    'problem.writeOther':
        '別のコントローラーだと回答されました。比較するには、書き込みを行ったコントローラーを接続してください。',
    'problem.writeWhich':
        '先に、これが以前に書き込みを行ったコントローラーかどうかを答えてください。',
    'problem.writeCompared':
        '先にコントローラーを比較したところ、以前に書き込んだ内容が入っていませんでした。書き込む前に、このページでそれを確認してください。',
    'problem.writeUnreadable':
        '書き込みについて保存されているデータの一部を読み取れません。Revviaはそれを上書きしません。先に、このページのボタンで別に保管してください。',
    'problem.fileSize':
        '設定ファイルとしては大きすぎます。このアプリまたは純正ソフトウェアの.iniファイルを選んでください。',
    'problem.fileRead':
        'ファイルを読み取れませんでした。もう一度選んでください。',
    'problem.fileLine':
        'これは設定ファイルではありません。{line}行目が-128~255の数値ではありません。',
    'problem.fileCount':
        'この設定ファイルは完全ではありません。数値の数が{expected}個ではなく{count}個です。',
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
    'dashboard.axes': 'モーターの軸の値を表示（単位なし）',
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
    'dashboard.legend':
        '線:5秒間の平均と、その周りの最小値から最大値までの範囲。赤:設定の上限または下限を超えていて、部品やバッテリーが損傷することがあります。黄:それに近く、出力がすでに下げられている可能性があります。色がない場合は、制限値が不明か、近くにありません。',
    'dashboard.historyNote':
        'アプリを閉じるまで保持されます。長く残すには、「走行」ページで走行を記録するか、「ファイル」タブで保存してください。',
    'dashboard.batteryLevelNote':
        'バッテリー残量は、バッテリー自体がCANバスで送っている値です。車両によっては正しくないことがあります。',
    'chart.danger': '赤の領域',
    'chart.dangerReached': '赤の領域に達しました。',
    'chart.warning': '黄の領域',
    'chart.warningReached': '黄の領域に達しました。',
    'chart.description':
        '{label}のグラフ:現在{last}、最小{lowest}、最大{highest}。矢印キーで値を読み取れます。',

    // Faults that happened
    'faults.title': '発生した異常',
    'faults.active': '現在発生中、最初の発生:{first}',
    'faults.past': '最初の発生:{first}、最後の発生:{last}',
    'faults.none': '異常なし',
    'faults.noneThen': 'その時点では異常なし',
    'faults.clear': '発生した異常を消去',

    'faults.clearQuestion':
        'このリストを消去しますか?発生中の異常は再び表示されます。コントローラーの内容は何も変わりません。',
    'metric.rpm': 'モーター回転数',
    'metric.power': 'バッテリー電力',
    'metric.current': 'バッテリー電流',
    'metric.voltage': 'バッテリー電圧',
    'metric.batteryLevel': 'バッテリー残量',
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
    'fault.11': 'モーターが速すぎる',
    'fault.12': 'モーターが熱すぎる',
    'fault.13': '過電流(ソフトウェア)',
    'fault.14': 'スロットルの故障',
    'fault.15': '電流センサーのエラー1',
    'fault.16': '電流センサーのエラー2',
    'fault.17': 'ブレーキの故障',
    'fault.18': 'メインリレーが閉じるのが早すぎたか、固着している',
    'fault.19': '駆動回路の故障',
    'fault.20': 'MOSFETハイサイドの短絡',
    'fault.21': '相線の未接続',
    'fault.22': '相線の短絡',
    'fault.23': 'コントローラーのチップの故障',
    'fault.24': 'プリチャージの失敗',
    'fault.27': 'コントローラーが熱すぎる',
    'fault.31': 'バッテリー残量が0',
    'fault.unknown': '不明な異常{bit}',

    // What to check
    'faultHelp.1':
        '電流が大幅に大きすぎました。停車して車両の電源を切り、モーターの電線に損傷や接触がないか目で確認してください。',
    'faultHelp.2':
        'バッテリーを充電してください。満充電の場合は、車両の電源を切り、バッテリーのプラグを目で確認してください。',
    'faultHelp.3':
        '車両の電源を切ってください。モーターのホールセンサーのプラグと細い電線に、水や損傷がないか目で確認してください。',
    'faultHelp.4':
        '満充電のバッテリーでブレーキをかけたときに起こることがあります。そうでなければ、充電器と過電圧の上限を確認してください。',
    'faultHelp.5':
        '起動時に電流センサーがゼロになっていませんでした。車両の電源を入れ直してください。再び発生する場合は、コントローラーの修理が必要かもしれません。',
    'faultHelp.6':
        'モーターやモーターが動かす部分を妨げているものがないか、ブレーキが固着していないかを確認してください。',
    'faultHelp.7':
        '遠隔操作の後は正常です。それ以外の場合は、スロットル電圧が制限範囲を外れています。スロットルを戻し、車両の電源を入れ直してください。再び発生する場合は、電源を切り、スロットルのプラグを目で確認してください。',
    'faultHelp.8':
        '回転してはならないときにモーターが回転しました。スロットルとモーターの設定を確認してください。',
    'faultHelp.9':
        '書き込みや自己学習の後は、再起動するまでこれが正常です。その後も出ている場合は、保存された設定に問題があるのかもしれません。電源を入れ直し、設定を比較してください。',
    'faultHelp.11':
        'モーターが、コントローラーの許容する速さを超えて回転しました。スロットルを戻し、ブレーキをかけて、車両を停止させてください。異常が残る場合は、車両の電源を入れ直してください。再び発生する場合は、速度を落として走行してください。一部のバージョンでは、モーターの電流が正しくないことを意味する可能性もあります。低い速度でも発生する場合は、走行しないでください。',
    'faultHelp.12':
        '停止して、モーターを冷ましてください。ファームウェア94と30では、これはモーターのことです。ほかのバージョンではコントローラーを指す可能性があるため、両方の温度を見てください。',
    'faultHelp.13':
        'もっと緩やかに加速してください。再び発生する場合は、車両の電源を切り、モーターの電線を目で確認してください。',
    'faultHelp.14':
        'スロットルから正常な信号が届いていません。車両の電源を切り、スロットルのプラグと電線を目で確認してください。',
    'faultHelp.15':
        'コントローラーが電流を測定できません。車両の電源を入れ直してください。再び発生する場合は、コントローラーの修理が必要かもしれません。',
    'faultHelp.16':
        'コントローラーが電流を測定できません。車両の電源を入れ直してください。再び発生する場合は、コントローラーの修理が必要かもしれません。',
    'faultHelp.17':
        'コントローラーの起動中に、ブレーキが作動していました。ブレーキを放し、車両の電源を入れ直してください。再び発生する場合は、ブレーキスイッチが機能すること、ブレーキが常に作動したままになっていないことを確認してください。',
    'faultHelp.18':
        'メインリレーが閉じるべき時より前に、その先に電圧がありました。車両の電源を切り、リレーのプラグを目で確認してください。リレーの交換が必要かもしれません。',
    'faultHelp.19':
        'コントローラーの、モーターを駆動する部分が故障したか、モーターまたはその電線が故障しています。車両の電源を切り、モーターの太い電線を目で確認してください。問題がなさそうなら、モーターとコントローラーの点検を依頼してください。',
    'faultHelp.20':
        'コントローラー内のパワートランジスターが故障したか、モーターの電線同士が接触しています。車両の電源を切り、車両を遠くまで動かさないでください。コントローラーの修理が必要かもしれません。',
    'faultHelp.21':
        'モーターの太い電線三本のうち一本がつながっていません。車両の電源を切り、電線を目で確認してください。',
    'faultHelp.22':
        'モーターの太い電線が互いに、またはほかの金属に触れているか、コントローラーが故障しています。車両の電源を切り、電線を目で確認してください。',
    'faultHelp.23':
        'コントローラーの内部に欠陥があります。車両の電源を入れ直してください。再び発生する場合は、コントローラーの修理が必要です。',
    'faultHelp.24':
        '電源を入れたときに、コントローラーがコンデンサーを充電できませんでした。車両の電源を切り、バッテリーとメインリレーのプラグを目で確認してください。',
    'faultHelp.27':
        '停止して、コントローラーを冷ましてください。ファームウェア94と30では、これはコントローラーのことです。ほかのバージョンではモーターを指す可能性があるため、両方の温度を見てください。コントローラーに空気が当たることを確認してください。',
    'faultHelp.31':
        'バッテリーが、残量がないと報告しています。充電してください。満充電の場合は、車両の電源を切り、バッテリーのプラグを目で確認してください。',
    'faultHelp.unknown':
        'Revviaはこの異常を知りません。「ファイル」タブで問題レポートを保存し、作者に送ってください。',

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
    'option.voltage.5': '108 V',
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
    'fieldHelp.voltage':
        '公称電圧です。満充電のバッテリーではこれより高くなります。コントローラーが対応する電圧を超えないでください。下の電圧の制限は、これに連動しません。',
    'field.overvoltage': '過電圧の上限',
    'fieldHelp.overvoltage':
        'これより高いと、モーターに電力が供給されません。低すぎると、満充電のバッテリーで車両が走らないことがあります。バッテリーに合わせて設定してください。',
    'field.softUndervoltage': '低電圧の出力制限',
    'fieldHelp.softUndervoltage':
        'これより低いと、出力が徐々に下がり、低電圧の下限でゼロになります。各マニュアルでは、その下限より3 V上とされています。',
    'field.underVoltage': '低電圧の下限',
    'fieldHelp.underVoltage':
        'これより低いと、モーターに電力が供給されません。高くすると、バッテリーに残る量が増えます。バッテリーに合わせて設定してください。',
    'field.undervoltageVariation': '低電圧からの復帰',
    'fieldHelp.undervoltageVariation':
        '低電圧で停止した後、車両が再び動くまでに電圧がどれだけ上がる必要があるかを示します。各マニュアルでは1 Vとされています。',
    'field.voltageCalibration': '電圧の校正',
    'fieldHelp.voltageCalibration':
        '測定されたバッテリー電圧を補正します。値を誤ると、誤った低電圧や過電圧の異常が出ることがあります。単位はありません。',
    'field.doubleVoltageDetection': '二電圧検出',
    'fieldHelp.doubleVoltageDetection':
        '一つ上または下の電圧区分のバッテリーも使えるようにします。あるマニュアルには、そのためにはポートにもこの機能が必要だと書かれています。ファームウェア94、30、260Sでは、もう一方の電圧で速度などに誤った値が使われるため、オフのままにしてください。',
    'field.doubleVoltageDetectHigh': '二電圧の既定値',
    'fieldHelp.doubleVoltageDetectHigh':
        '定格電圧が、二つのうち低いほうか高いほうかを示します。',
    'field.busCurrentLimit': '充電電流の上限',
    'fieldHelp.busCurrentLimit':
        'モーターがブレーキをかけるときにバッテリーを充電する電流の上限です。バッテリーの許容値以下にしてください。すべてのバッテリーがブレーキで充電できるわけではないため、バッテリーのメーカーに問い合わせてください。あるファームウェアのバージョンでは、「スポーツモードの時間制限」がオンの場合、走行中のバッテリー電流がしばらくするとこの値まで下がります。',
    'field.phaseCurrentMax': '相電流の上限',
    'fieldHelp.phaseCurrentMax':
        'モーターに流れ、トルクを生む電流です。高くすると加速が強くなり、発熱が増えます。最大値はモデルによって異なります。単位はありません。',
    'field.currentCalibration': '電流の校正',
    'fieldHelp.currentCalibration':
        '測定されたバッテリー電流を補正します。単位はありません。',
    'field.throttleLowProtect': '異常と判定する下限電圧',
    'fieldHelp.throttleLowProtect':
        'これより低いと、断線などのスロットルの異常とみなされます。全閉時の電圧より低くする必要があります。',
    'field.throttleStart': '始動電圧',
    'fieldHelp.throttleStart':
        'これより高いとモーターが動き始めます。全閉時の電圧より高くする必要があります。高すぎると、スロットルの最初の部分が何も働きません。',
    'field.throttleEnd': 'スロットル全開電圧',
    'fieldHelp.throttleEnd':
        'この電圧から全出力になります。スロットルがこの電圧に達しなければ、全出力は得られません。',
    'field.throttleHighProtect': '異常と判定する上限電圧',
    'fieldHelp.throttleHighProtect':
        'これより高いと、短絡などのスロットルの異常とみなされます。全開時の電圧より高く、5 Vの電源より低くする必要があります。',
    'field.startingTorque': '始動トルク',
    'fieldHelp.startingTorque':
        'ギアボックス付きモーター専用です。始動時に歯のすき間を詰めます。通常は0です。',
    'field.torqueSmoothingFactor': 'かみ合いトルク',
    'fieldHelp.torqueSmoothingFactor':
        'ギアボックス付きモーター専用です。歯車を衝撃なくかみ合わせます。高くすると、最大トルクになるのが遅れます。0でオフになります。',
    'field.rateOfRise': '加速の速さ',
    'fieldHelp.rateOfRise':
        'スロットルを開けたときに、出力が追従する速さです。高いほど速くなります。',
    'field.rateOfDecline': '減速の速さ',
    'fieldHelp.rateOfDecline':
        'スロットルを閉じたときに、出力が下がる速さです。高いほど速くなります。',
    'field.softStart': 'ソフトスタート',
    'fieldHelp.softStart': '停止状態から緩やかに加速します。',
    'field.softStartGrade': 'ソフトスタートのレベル',
    'fieldHelp.softStartGrade':
        'マニュアルには、高いほど始動時の出力が大きくなると書かれています。',
    'field.secureBoot': 'セーフスタート',
    'fieldHelp.secureBoot':
        '車両が動く前に、安全スイッチの操作が必要になります。そのようなスイッチがないと、まったく動かないことがあります。純正ソフトウェアでは「Secure boot」と呼ばれています。',
    'field.model': 'モデル',
    'fieldHelp.model':
        'コントローラーが報告したものです。ラベルの表示と異なる場合があります。青いUSB-CANアダプターは、どのコントローラーでもEM-100S (20)と表示します。',
    'field.brand': 'ブランド',
    'fieldHelp.brand': '車両のメーカーです。ほとんどの番号の働きは不明です。',
    'field.softwareVersion': 'ファームウェアのバージョン',
    'fieldHelp.softwareVersion':
        '異なるバージョンが同じ番号を報告することがあります。青いUSB-CANアダプターは、どのコントローラーでも2.32と表示します。',
    'field.hardwareVersion': 'ハードウェアのバージョン',

    'fieldHelp.hardwareVersion':
        '正確ではないことがあります。青いUSB-CANアダプターは、どのコントローラーでも1.13と表示します。',
    'field.maxRpmGear1': 'ローギアの速度',
    'fieldHelp.maxRpmGear1':
        'ローギアでのモーターの最高速度で、「ヒルディセントの速度」に対する割合(パーセント)です。ヒルディセントコントロールがオンの間だけ働きます。',
    'field.maxRpmGear2': 'ミドルギアの速度',
    'fieldHelp.maxRpmGear2':
        'ミドルギアでのモーターの最高速度で、「ヒルディセントの速度」に対する割合(パーセント)です。ヒルディセントコントロールがオンの間だけ働きます。',
    'field.maxRpmGear3': 'ハイギアの速度',
    'fieldHelp.maxRpmGear3':
        'ハイギアでのモーターの最高速度で、「ヒルディセントの速度」に対する割合(パーセント)です。ヒルディセントコントロールがオンの間だけ働きます。',
    'field.gear1AmpMax': 'ローギアの電流',
    'fieldHelp.gear1AmpMax':
        'バッテリー電流の上限に対する割合(パーセント)です。低いほど出力が小さくなります。',
    'field.gear2AmpMax': 'ミドルギアの電流',
    'fieldHelp.gear2AmpMax':
        'バッテリー電流の上限に対する割合(パーセント)です。低いほど出力が小さくなります。',
    'field.gearChangingSwitch': 'ギアの操作方法',
    'fieldHelp.gearChangingSwitch':
        '次のギアにするボタン、またはギアごとに位置があるスイッチです。ポートの機能と合っている必要があります。',
    'field.defaultGear': '電源を入れたときのギア',
    'fieldHelp.defaultGear':
        '押しボタンでギアを切り替える場合にだけ使われます。',
    'field.sportCurrentLimit': 'スポーツモードの電流の上限',
    'fieldHelp.sportCurrentLimit':
        'すべてのギアでのバッテリー電流の上限です。ローギアとミドルギアでは、その何パーセントかになります。高くすると、出力と発熱が増えます。',
    'field.fluxWeakening': 'スポーツモードの弱め界磁',
    'fieldHelp.fluxWeakening':
        'トルクを減らして、モーターをより速く回します。古いバージョンはスポーツモードでだけ、新しいバージョンはすべてのギアでこれを使います。各マニュアルでは、最大値は3000、4000、5000とされています。どの値が安全かは、モーターによって異なります。',
    'field.sportModeTimeLimit': 'スポーツモードの時間制限',
    'fieldHelp.sportModeTimeLimit':
        '過熱を防ぐため、スポーツモードの大きな電流を下の時間だけ許可します。純正ソフトウェアでは「Automatic logout」と呼ばれています。',
    'field.sportModeDuration': 'スポーツモードの継続時間',
    'fieldHelp.sportModeDuration':
        'スポーツモードの最長時間です。あるファームウェアのバージョンでは、どのギアでも、大きな電流が流れる最長時間です。',
    'field.sportModeRecoveryTime': 'スポーツモードの回復時間',
    'fieldHelp.sportModeRecoveryTime':
        'その後、スポーツモードが再び使えるまでの待ち時間です。あるファームウェアのバージョンでは、どのギアでも、大きな電流が再び使えるまでの時間です。',
    'field.speedLimiter': '速度リミッター',
    'fieldHelp.speedLimiter':
        '速度を下の割合に制限します。ポートの機能にすることもできます。Votolによると、オンの間はギアを切り替えられません。',
    'field.speedLimit': '制限時の速度',
    'fieldHelp.speedLimit': '最高速度に対する割合(パーセント)です。',
    'field.reverseSpeedMax': '後進速度',
    'fieldHelp.reverseSpeedMax': '最高速度に対する割合(パーセント)です。',
    'field.cruiseControl': 'クルーズコントロール',
    'fieldHelp.cruiseControl':
        'スロットルなしで速度を保ちます。ブレーキや、そのほかの操作をすると終了します。クルーズコントロールの機能を設定したポートが必要です。',
    'field.hillDescentControlHDC': 'ヒルディセントコントロール(HDC)',
    'fieldHelp.hillDescentControlHDC':
        'モーターを下の速度に制限し、それを超えるとブレーキをかけます。ほかの速度制限は、これがオンの間だけ働きます。Votolの新しいプログラムでは「Constant speed」と呼ばれています。',
    'field.hillDescentControlSpeed': 'ヒルディセントの速度',
    'fieldHelp.hillDescentControlSpeed':
        'モーターの最高速度です。ヒルディセントコントロールは、これを超えるとブレーキをかけます。ギア、速度リミッター、後進、押し歩きアシストの制限は、これに対する割合です。',
    'field.hillHoldControlHHC': 'ヒルホールドコントロール(HHC)',
    'fieldHelp.hillHoldControlHHC':
        '坂道発進のときに、しばらくの間、車両が後ろに下がらないようにします。コントローラーが熱くなります。あるマニュアルには、三輪車用だと書かれています。',
    'field.movingVehicleBooster': '押し歩きアシスト',
    'fieldHelp.movingVehicleBooster':
        '車両を押すときに、モーターが補助します。純正ソフトウェアでは「Moving vehicle booster」と呼ばれています。',
    'field.movingVehicleBoosterSpeed': '押し歩きアシストの速度',
    'fieldHelp.movingVehicleBoosterSpeed':
        'モーターの最高速度に対する割合(パーセント)です。各マニュアルでは、歩く速さ、最大で3 km/hとされています。',
    'field.movingVehicleBoosterTorque': '押し歩きアシストのトルク',

    'fieldHelp.movingVehicleBoosterTorque':
        'モーターが補助する強さです。単位はありません。',
    'field.motorVType': 'モーターの種類',
    'fieldHelp.motorVType':
        'ローター内の磁石の位置です。表面(ハブモーターで一般的)か、内部のV字形(ミッドドライブモーターで一般的)です。',
    'field.polePairs': '極対数',
    'fieldHelp.polePairs':
        'モーターの磁極の対の数です。メーカーに問い合わせてください。数値を誤ると、速度が正しくなくなります。',
    'field.hallShiftAngle': 'ホールセンサーの角度',
    'fieldHelp.hallShiftAngle':
        'モーター内の位置センサー(ホールセンサー)の配置です。各マニュアルでは、ハブモーターは通常-60とされています。',
    'field.exchangeHallYellowBlue': 'ホール線の黄と青を入れ替え',
    'fieldHelp.exchangeHallYellowBlue':
        'モーターに合わせるため、この二本の細いセンサーの電線を入れ替えるのと同じ働きをします。',
    'field.exchangePhaseBlueGreen': '相線の青と緑を入れ替え',
    'fieldHelp.exchangePhaseBlueGreen':
        'モーターに合わせるため、この二本の太いモーターの電線を入れ替えるのと同じ働きをします。',
    'field.motorRotationReversed': 'モーターの回転方向',
    'fieldHelp.motorRotationReversed':
        '前進するときのモーターの回転方向です。モーターの取り付け方によって決まります。',
    'field.motorKP': '電流制御KP',
    'fieldHelp.motorKP':
        'コントローラーがモーターの電流を補正する強さです。モーターの音が大きい場合は下げてください。あるマニュアルには、変更しないようにと書かれています。古いバージョンでは、これはハイギアでの弱め界磁です。',
    'field.fluxWeakeningKI': '電流制御KI',
    'fieldHelp.fluxWeakeningKI':
        'モーターの電流に残り続ける誤差を補正します。高速でモーターが振動する場合は、一度に50だけ変更してください。二つのマニュアルでは上げ、一つのマニュアルでは下げます。純正ソフトウェアでは「Flux-Weakening Value」と呼ばれています。',
    'field.weakFluxCalibration': '弱め界磁係数',
    'fieldHelp.weakFluxCalibration':
        '弱め界磁でモーターが速くなるときの、モーターの軸を微調整します。マニュアルでは、モーターの軸の値を見ながら行い、変更する必要はないとされています。',
    'field.fluxCompensation': '弱め界磁の補償',
    'fieldHelp.fluxCompensation':
        '最大のトルクが得られるようにモーターの電流を配分します(MTPA)。ハブモーターでは、各マニュアルで15、または10~20とされています。ミッドドライブモーターでは、より大きな値が必要です。',
    'field.overModulation': '過変調(KD)',
    'fieldHelp.overModulation':
        '同じ電圧で、速度が少し上がります。あるマニュアルには、ハブモーターでは0~14、ミッドドライブモーターでは10~20と書かれ、別のマニュアルには、変更しないようにと書かれています。',
    'field.damping': 'ダンピング',
    'fieldHelp.damping':
        'モーターがひとりでに回転するのを防ぎます。高すぎると、急に止まりすぎ、停止中の音が大きくなります。マニュアルでは10~30とされています。ほかのバージョンでは、これをトラクションコントロールに使い、数値ははるかに大きくなります。',
    'field.startPhaseCurrent': '始動時の相電流',
    'fieldHelp.startPhaseCurrent':
        '加速し始めるときの相電流の上限です。高いほど強く発進します。古いバージョンでは、これはミドルギアでの弱め界磁です。',
    'field.phaseLimitCurrent': '低減後の相電流',
    'fieldHelp.phaseLimitCurrent':
        '常に許容される相電流です。これを超える電流は、下の保護時間の間だけ許容されます。',
    'field.phaseLimitTime': '保護時間',
    'fieldHelp.phaseLimitTime':
        'コンデンサーを保護するため、低減後の相電流を超える電流が許容される時間です。単位はありません。',
    'field.motorHighTemp': 'モーター:出力低減の開始',
    'fieldHelp.motorHighTemp':
        'この温度から出力が下がります。正しいモーター温度センサーを設定したポートが必要です。',
    'field.motorOverTemp': 'モーター:停止',
    'fieldHelp.motorOverTemp':
        'この温度から、モーターに電力が供給されません。ほかの二つの間に設定してください。正しいモーター温度センサーを設定したポートが必要です。',
    'field.motorMaxTemp': 'モーター:出力低減の終了',
    'fieldHelp.motorMaxTemp':
        '出力がゼロになるはずの温度ですが、モーターは上の温度ですでに停止します。低くすると、出力がより急に下がります。Votolによると、上の温度より10 °C(18 °F)高くします。正しいモーター温度センサーを設定したポートが必要です。',
    'field.controllerTempLimit': 'コントローラー:出力低減の開始',
    'fieldHelp.controllerTempLimit':
        'この温度から出力が下がり、約20 °C(36 °F)高い温度で停止します。あるファームウェアのバージョンでは、51 °C未満または199 °Cを超える値の代わりに120 °Cが使われます。これを使わないバージョンや、別のことに使うバージョンもあります。',
    'field.regenerativeBrakingEBS': '回生ブレーキ(EBS)',
    'fieldHelp.regenerativeBrakingEBS':
        'モーターがブレーキをかけ、バッテリーを充電する強さです。強すぎると、ぬれた路面で車輪が滑ることがあります。各マニュアルでは、二輪車は8~20 %、三輪車と四輪車は20~30 %とされています。0でオフになり、この方法で充電できないバッテリー用です。',
    'field.lowBrake': 'ローブレーキ',
    'fieldHelp.lowBrake':
        'グランドに接続するブレーキスイッチです。ほかのバージョンでは「Motor noise reduction」と呼ばれ、それと一緒に「弱め界磁係数」を25上げるよう書かれています。そうしないと、高速でモーターが速く回りすぎます。',
    'field.speedometerOutputOneLin': 'スピードメーターの信号',
    'fieldHelp.speedometerOutputOneLin':
        'ディスプレイに必要な信号です。ポートの機能と合っている必要があります。',
    'field.speedometerAdjustment': 'スピードメーターの補正',
    'fieldHelp.speedometerAdjustment':
        '車両の速度ではなく、ディスプレイを補正します。あるファームウェアのバージョンでは、9428で補正なしになります。それ以外では:実際の速度を表示速度で割り、64を掛けて四捨五入し、256を掛けます。これを使わないバージョンや、別のことに使うバージョンもあります。その場合は変更しないでください。',

    // Ports
    'portPart.Fud': 'バリエーション',
    'portPartHelp.Fud':
        '純正ソフトウェアでは、F、U、Dとしか呼ばれていません。ホール式スピードメーター出力では、Fは数値用、Uは速度用です。',
    'portPart.Io': '方向',
    'portPartHelp.Io':
        'コントローラーがこのピンを読み取る(スイッチ)か、このピンに出力する(ランプ)かを示します。機能と合っている必要があります。',
    'portPart.La': '逆のアクティブレベル',
    'portPartHelp.La':
        'どちらの電圧で機能がオンになるかを逆にします。純正ソフトウェアではLAです。',
    'portPart.Program': '機能',
    'portPartHelp.Program':
        '接続されているものや、その機能のほかの設定と合っている必要があります。ここでCAN IDを設定すると、プログラムからコントローラーに接続できなくなることがあります。',
    'portPart.Sw': 'モーメンタリ',
    'portPartHelp.Sw':
        '切り替えスイッチではなく、離すと戻るボタン用です。純正ソフトウェアではSWです。',
    'portPartOriginal.Fud': 'Page 5、F/U/D',
    'portPartOriginal.Io': 'Page 5、IO',
    'portPartOriginal.La': 'Page 5、LA',
    'portPartOriginal.Program': 'Page 5、{number}:{name}',
    'portPartOriginal.Sw': 'Page 5、SW',
    'ports.activeLevel': '逆のアクティブレベル(LA)',
    'ports.input': '入力',
    'ports.momentary': 'モーメンタリ(SW)',
    'ports.nothing.94': 'ファームウェア94では何もしません。',
    'ports.nothing.30': 'ファームウェア30では何もしません。',
    'ports.nothing.both': 'ファームウェア94と30では何もしません。',
    'ports.output': '出力(IO)',
    'ports.unknown': '不明な機能',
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
    // Their names say little. These are what firmware 94 does.
    'portFunction.18': 'ブレーキとスロットルのオプション',
    'portFunction.43': '低速スイッチ、高速スイッチと併用',
    'portFunction.62':
        '電磁ブレーキ(一部のバージョンではランプまたはスロットル)',
    'portFunction.70': '長押しで後進',
    'portFunction.118': 'コントローラー二台用のリミテッドスリップ',
    'portFunction.119': '穏やかなスロットル',
    // The CAN ID of the controller
    'portFunction.120': 'CAN ID H',
    'portFunction.121': 'CAN ID G',
    'portFunction.122': 'CAN ID F',
    'portFunction.123': 'CAN ID E',
    'portFunction.124': 'CAN ID D',
    'portFunction.125': 'CAN ID C',
    'portFunction.126': 'CAN ID B',
    'portFunction.127': 'CAN ID A',
    'portFunctionHelp.6':
        'ファームウェア94、260S、EM100GT、FDでは、車両がほぼ停止しているときにこのボタンを長押しすると、「後進」のように後進できる機能がほかのポートにある場合、後進もオンになります。このボタンでは後進が終わらないことがあります。車両の電源を切ると終わります。',
    'portFunctionHelp.18':
        'ファームウェア94と30では、このポートのオプションが車両の走り方を変え、ピンは使われません。「モーメンタリ」:スロットルを離すと、「回生ブレーキ(EBS)」で設定した強さでモーターがブレーキをかけます。「逆のアクティブレベル」:スロットルを途中まで開けているとき、モーターが速く回るほど出力が下がります。両方をオンにすると、スロットルを開けている間もモーターがブレーキをかける可能性があります。複数のポートにこの機能またはCAN IDがある場合、有効なのはそのうちの一つだけです。',
    'portFunctionHelp.30':
        'ファームウェア30とほかの多くのバージョンでは、これがオンの間、スロットルを使わなくても車両がひとりでに後進します。ファームウェア94、260Sとほかのいくつかのバージョンでは、これがオンの間スロットルは効かず、その後も車両の電源を切るまで効かない可能性があります。これらのバージョンでも、車両がひとりでに走る可能性があります。',
    'portFunctionHelp.43':
        'ファームウェア94と30では、これだけがオンのときは低速、ほかのポートの「高速スイッチ」だけがオンのときはスポーツモード、それ以外は中速です。',
    'portFunctionHelp.52':
        'ファームウェア94と30では、コントローラーはこれでモーターの温度を測定しません。常に25 °Cと表示し、モーターを熱から保護しません。ほかのバージョンでは使われている可能性があります。',
    'portFunctionHelp.62':
        'ファームウェア94では、車両が停止していてスロットルを離している間、このブレーキがかかります。使われるのは常にコントローラーの同じピンで、このポートではありません。何らかの異常が起きると、走行中でもブレーキがかかり、車両の電源を切るまでかかったままになります。',
    'portFunctionHelp.70':
        'ファームウェア94と260Sでは、車両がほぼ停止しているときにボタンを長押しすると後進がオンになり、短く押すと終わります。「クルーズコントロールとリンプホーム」のように後進できる機能がほかのポートに必要です。',
    'portFunctionHelp.118':
        'ファームウェア94では、CANで互いに接続された二台のコントローラー用です。一台だけの場合、モーターが非常に遅いままになることがあります。',
    'portFunctionHelp.119':
        'ファームウェア94では、スポーツモードを除き、スロットルの小さな動きがより穏やかに作用します。',

    // Dangerous
    'dangerous.intro':
        'これらは、車両を動かしたり、コントローラーを動作しなくしたりすることがあります。',
    'dangerous.canId': 'CAN ID',
    'dangerous.canIdHelp':
        '「ポート」タブのポートPD15で、「CAN ID A」から「CAN ID H」までの中から選択されます。ほとんどのプログラムは、Aのコントローラーにしか接続できません。Revviaは「再試行」でほかのチャンネルのコントローラーも見つけます。',
    'dangerous.canIdNone':
        'どのポートも選択していないため、既定値(A)の可能性が高いです。',
    'dangerous.canIdPort': 'ポート{name}で選択',
    'dangerous.restart': '再起動',
    'dangerous.restartHelp':
        'これによって駆動が数秒間切れます。すでに解消した異常も消去されます。',
    'dangerous.restartLearning':
        '⚠ 自己学習がオンになっている可能性があります。その場合、次の起動時に、モーターがひとりでに回転するおそれがあります。',
    'dangerous.restartSilent':
        'コントローラーが応答しないため、Revviaはモーターが回転しているかどうかを確認できません。再起動すると駆動が切れます。',
    'dangerous.remote': '遠隔操作',
    'dangerous.firmware': 'ファームウェアの書き込み',

    // Firmware
    'firmware.title': 'ファームウェアの書き込み',
    'firmware.open': 'ファームウェアの書き込みを開く',
    'firmware.dangerTitle': '車両が動かなくなることがあります',
    'firmware.dangerFile':
        '必ず、このコントローラー専用のファイルだけを使用してください。間違ったファイルを使うと、コントローラーが使えなくなることがあります。',
    'firmware.dangerFail':
        '書き込みに失敗すると、次の書き込みが成功するまで車両は動きません。',
    'firmware.dangerReady':
        'バッテリーを充電し、充電器を外して、車両を駐車してください。',
    'firmware.needAdapter':
        '先にRevvia CAN Bridge、USB CANアダプター、または青いUSBアダプターで接続してください。',
    'firmware.silent':
        'コントローラーが応答しません。以前にファームウェアの書き込みが失敗した場合にだけ続けてください。',
    'firmware.waiting': 'コントローラーの応答を待っています。',
    'firmware.choose': 'ファイルを選択',
    'firmware.known': '「{controller}」用のバージョン{version}',
    'firmware.unknown':
        '不明なファームウェアです。ファイルは破損していません。',
    'firmware.unknownQuestion':
        'Revviaはこのファイルを知りません。このコントローラー用のファイルで間違いありませんか?',
    'firmware.silentQuestion':
        'Revviaは何が接続されているかを確認できません。接続されているのは黒いテープが付いた青いアダプターですか? また、ファイルはこのコントローラー用ですか?',
    'firmware.silentQuestionDirect':
        'Revviaは何が接続されているかを確認できません。ファイルはこのコントローラー用ですか?',
    'firmware.start': '書き込む',
    'firmware.phase.reading': '設定を読み取っています',
    'firmware.phase.storing': 'ファイルをアダプターに送信しています',
    'firmware.phase.installing':
        'アダプターがコントローラーを更新しています。約15秒かかります。何も抜かず、何も電源を切らないでください。',
    'firmware.phase.sending':
        'ファイルをコントローラーに送信しています。何も抜かず、何も電源を切らないでください。',
    'firmware.phase.checking':
        'コントローラーを待っています。最長で一分かかります。何も抜かず、何も電源を切らないでください。',
    'firmware.result.cancelled':
        'キャンセルしました。コントローラーは変更されていません。',
    'firmware.result.notStarted':
        'コントローラーには何も書き込まれていません。',
    'firmware.result.same': 'コントローラーは応答していて、設定は同じです。',
    'firmware.result.different':
        'コントローラーは応答していますが、一部の設定が異なります。以前の設定は、先ほど保存されたファイルにあります。',
    'firmware.result.answers': 'コントローラーが再び応答しています。',
    'firmware.result.silent': 'コントローラーが応答しません。',
    'firmware.result.interrupted':
        '書き込みが完了しませんでした。コントローラーには現在、動作するファームウェアがない可能性があります。',
    'firmware.confirmed':
        'コントローラーから、新しいファームウェアの確認応答がありました。',
    'firmware.signals':
        '更新の結果がわかるのはアダプターだけです。短いビープ音が二回鳴って緑のランプが点灯: 成功。ビープ音が三回鳴って赤いランプが点滅: 失敗。その場合は、ファイルをもう一度書き込んでください。',
    'firmware.retry':
        'まず、アダプターのビープ音が三回鳴るまで、または2分間、すべてをそのままにしてください。アダプターがまだ動作している可能性があります。次に車両の電源を切り、30秒後に再び入れてください。アダプターを抜いて差し直し、接続してください。コントローラーが応答しない場合は、同じファイルをもう一度書き込んでください。',
    'firmware.retryDirect':
        '接続が終了した場合は、もう一度接続してください。次に、同じファイルをもう一度書き込んでください。コントローラーがファイルを要求しない場合は、アダプターを差し込んだまま車両の電源を切り、30秒後に再び入れてください。その後、ファイルをもう一度書き込んでください。Revviaが接続できない場合は、車両の電源を切ってから接続を開始し、Revviaの指示が出たら車両の電源を入れてください。',
    'firmware.again': '戻る',
    'problem.firmwareFile':
        'これはCANバス付きコントローラー用のファームウェアではないか、ファイルが破損しています。',
    'problem.firmwareChannel':
        'コントローラーは別のCANチャンネルを使っています。先にチャンネルAに移してください。',
    'problem.firmwareAdapter':
        'このアダプターではファームウェアを書き込めません。Revvia CAN Bridge、USB CANアダプター、または青いUSBアダプターを使用してください。',
    'problem.firmwareRefused':
        'アダプターがファイルを受け付けませんでした。差し直して接続し、もう一度試してください。',
    'problem.firmwareBusy':
        'アダプターが応答しません。まだ動作している可能性があるので、2分待ってください。その後、差し直して接続し、もう一度試してください。',
    'problem.firmwareNotSent':
        'コントローラーには何も送信されていません。ほかのアダプターの接続を切り、もう一度接続してから、再度試してください。',
    'problem.firmwareNoStart': 'コントローラーがファイルを要求しません。',
    'problem.firmwareStopped':
        'コントローラーはファイル全体を受け取りませんでした。',
    'problem.firmwareUnsure':
        'ファイル全体を受け取ったという確認が、アダプターからありませんでした。アダプターの短いビープ音が二回鳴った場合を除き、もう一度書き込んでください。',

    'remote.title': '遠隔操作',
    'remote.open': '遠隔操作を開く',
    'remote.dangerTitle': 'モーターが回転します',
    'remote.dangerWheel':
        '車両をスタンドに載せ、すべての駆動輪を地面から浮かせてください。',
    'remote.dangerSwitch':
        '車両のスイッチを手の届くところに置いてください。いつでも確実に働く停止手段は、これだけです。',
    'remote.dangerIgnored':
        'その間、パーキング、スロットル、ブレーキ、サイドスタンドは働きません。',
    'remote.confirm':
        '車両はスタンドに載っていて、すべての駆動輪が地面から浮いています。スイッチに手が届きます。',
    'remote.level': 'スロットルの上限',
    'remote.percent': '{percent}%',
    'remote.offline': '先にコントローラーに接続してください。',
    'remote.start': '操作を開始',
    'remote.stop': '停止',
    'remote.forward': '押し続けて前進',
    'remote.reverse': '押し続けて後進',
    'remote.stillTurning':
        'モーターがまだ回転しています。止まるまで待ち、もう一度押してください。',
    'remote.throttle': 'スロットル',
    'remote.phase.reading': '設定を読み取っています',
    'remote.phase.watching': 'モーターが止まっていることを確認しています',
    'remote.phase.taking': '操作を引き継いでいます',
    'remote.phase.ready':
        '準備完了。ボタンを押し続けるとモーターが回転します。',
    'remote.phase.running': '動作中。ボタンを離すとスロットルが戻ります。',
    'remote.phase.stopping': '操作を車両に戻しています',
    'remote.phase.coasting': 'モーターが止まるのを待っています',
    'remote.mayTurn':
        'モーターがまだ回転している可能性があります。車両の電源を切ってください。',
    'remote.oldFault':
        '遠隔操作の後は、「スロットルのエラー」が出るのは正常です。走行するか、車両を再起動すると消えます。',
    'remote.gear':
        'ギアは今、ミドルになっています。走行する前に、使うギアを選び直してください。',
    'remote.again': 'もう一度開始',
    'remote.ended': 'あなたが停止しました。操作は車両に戻りました。',
    'remote.reason.answer': '停止しました:コントローラーが応答しませんでした。',
    'remote.reason.battery':
        'バッテリー電圧{voltage} Vが、コントローラーの上限と下限の範囲外です。',
    'remote.reason.calibration':
        'コントローラーの電圧または電流の校正値が通常と異なるため、遠隔操作は安全ではありません。',
    'remote.reason.current':
        '停止しました:{current} Aは、負荷のないモーターには大きすぎます。モーターを妨げているものがないか確認してください。',
    'remote.reason.fault': 'コントローラーの報告:{faults}',
    'remote.reason.hidden':
        '停止しました:アプリが画面に表示されなくなりました。',
    'remote.reason.idle':
        '停止しました:一分間、どのボタンも使われませんでした。',
    'remote.reason.left': '停止しました:あなたがページを離れました。',
    'remote.reason.lost':
        '接続に失敗したか、別のタブが接続を使用しています。コントローラーは、最後のメッセージから半秒後に自動的に停止します。',
    'remote.reason.moving':
        'モーターが{rpm} RPMで回転しています。止まるまで待ってください。',
    'remote.reason.brake':
        'ブレーキがかかっています。解除して、もう一度開始してください。',
    'remote.reason.notTaken':
        'コントローラーはパーキングのままで、遠隔操作を受け付けませんでした。',
    'remote.reason.otherButton': '停止しました:両方の方向が押されました。',
    'remote.reason.paused':
        '停止しました:ブラウザーがアプリを{ms} msの間、一時停止させました。ほかのアプリを閉じて、もう一度試してください。',
    'remote.reason.speed':
        '停止しました:{rpm} RPMは、このスロットルで予想される速度を超えています。',
    'remote.reason.throttle':
        'コントローラーのスロットル電圧の設定が互いに合っていません。先にそれを確認してください。',
    'remote.reason.unread':
        '設定を二回読み取りましたが、同じではありませんでした。もう一度試してください。',
    'throttle.title': 'スロットルの校正',
    'throttle.open': '実際のスロットルと比較',
    'throttle.how': '測定方法',
    'throttle.measure': '測定',
    'throttle.safety':
        '車両をスタンドに載せ、すべての駆動輪を地面から浮かせてください。パーキングでないと、スロットルを開けたときにモーターが全速で回転します。',
    'throttle.wires':
        'スロットルの細い電線にだけ触れ、決して二本をつながないでください。太い電線には、バッテリーの危険な電圧がかかっています。',
    'throttle.stepStand':
        '車両の電源を入れ、パーキングがある場合は、パーキングのままにしてください。',
    'throttle.stepProbe':
        'マルチメーター:直流電圧(DC V)にし、赤いリード線をAではなくVの端子に差します。黒いプローブを、プラグの背面からグランド線に当てます。',
    'throttle.stepSupply':
        '赤いプローブを電源線に当てます。多くの場合、5 Vに近い値です。',
    'throttle.stepClosed':
        '赤いプローブを信号線に当て、スロットルを離します。三回測定します:ゆっくり閉じた後、手を離して一気に戻した後、スロットルのケーブルを動かしている間。',
    'throttle.stepOpen':
        'スロットルを端までゆっくり開けます。開けておくのは一瞬だけにしてください。三回測定します。',
    'throttle.closed': '全閉',
    'throttle.opened': '全開',
    'throttle.reading': '測定値{number}(V)',
    'throttle.supply': '電源線(V)',
    'throttle.needed':
        '電源の電圧、全閉の測定値を二つ以上、全開の測定値を一つ入力してください。',
    'throttle.spread':
        '同じ位置の測定値が大きく離れています。スロットルが引っかかっているか、接触が悪いのかもしれません。設定を変更する前に直してください。',
    'throttle.result': '比較',
    'throttle.noSettings':
        '比較するには、コントローラーに接続するか、ファイルを開いてください。',
    'throttle.now': '現在{value}。',
    'throttle.suggested': '推奨:{value}',
    'throttle.allFit': '設定はスロットルに合っています。変更は必要ありません。',
    'throttle.someWrong': 'スロットルに合っていない設定:{count}',
    'throttle.use': '推奨値を使う',
    'throttle.verdict.close': '隣の設定に近すぎます。',
    'throttle.verdict.creeps':
        '低すぎます:モーターがひとりでに回転することがあります。',
    'throttle.verdict.early': '低め:早い段階で全開になります。',
    'throttle.verdict.faults': '通常の使用でスロットルの異常が発生します。',
    'throttle.verdict.fits': '合っています。',
    'throttle.verdict.late': '高め:スロットルの最初の部分が何も働きません。',
    'throttle.verdict.never': '高すぎます:全開に達しないことがあります。',
    'throttle.verdict.tight': '動作しますが、余裕がほとんどありません。',
    'throttle.verdict.unnoticed': '断線や短絡が認識されないおそれがあります。',
    'throttle.problem.highOpen':
        '全開:電源電圧に近すぎるため、短絡を認識できません。もう一度測定し、スロットルを確認してください。',
    'throttle.problem.lowClosed':
        '全閉:0 Vに近すぎるため、断線を認識できません。もう一度測定し、スロットルを確認してください。',
    'throttle.problem.number': '1.25のような数値を入力してください。',
    'throttle.problem.range':
        '全閉と全開が近すぎるため、安全な設定ができません。もう一度測定し、スロットルを確認してください。',
    'throttle.problem.swapped':
        'スロットルを開けると、電圧が上がる必要があります。もう一度測定してください。数値を入れ替えるだけにはしないでください。本当に下がる場合は、これらの設定を使わないでください。モーターが全出力で動き始めるおそれがあります。',
    'throttle.problem.voltage':
        'スロットルでは、このような電圧はありえません。電源は3~5.5 Vで、信号はそれより低くなります。',

    // Ending the factory mode
    'unlock.title': 'コントローラーのロック解除',
    'unlock.intro':
        'このコントローラーは、ブランドの番号が15で、工場モードになっています。多くの人はこれを「バスバー上限(busbar limit)のロック」と呼んでいます。書き込んだ設定は一つも保存されないため、再起動すると古い設定に戻っています。',
    'unlock.what':
        'ロックを解除すると、この状態が終わります。ブランドは「共通」になり、ほかの設定は読み取ったときのまま書き戻されます。Revviaは数回書き込み、そのたびにコントローラーを再起動します。これには約一分かかります。',
    'unlock.limitRisk':
        'コントローラーでは、「スポーツモードの電流の上限」と「充電電流の上限」に設定できる最大値も新しくなります。電流が大きすぎると、バッテリー、電線、コントローラーが損傷したり、火災が起きたりすることがあります。',
    'unlock.others':
        '「過電圧の上限」、「相電流の上限」、「スポーツモードの弱め界磁」では、現在設定されている値が、設定できる最大値になります。',
    'unlock.limit': '電流の新しい最大値(A)',
    'unlock.range': '{min}~{max} A',
    'unlock.start': 'ロックを解除',
    'unlock.question':
        'このコントローラーのロックを解除し、最大{limit} Aまで許可しますか?',
    'unlock.keep':
        '車両の電源を切らないでください。スロットルに触れないでください。このページを閉じないでください。',
    'unlock.step.limits': 'ステップ1/3:新しい最大値',
    'unlock.step.brand': 'ステップ2/3:新しいブランド',
    'unlock.step.brandAgain': 'ステップ2/3:新しいブランド、もう一度',
    'unlock.step.undervoltage': 'ステップ3/3:工場モードの終了',
    'unlock.step.restore': '低電圧の下限を元に戻しています',
    'unlock.result.unlocked':
        'コントローラーのロックが解除され、設定が再び保存されるようになりました。電流の上限は、まだ以前のままです。今から変更できます。',
    'unlock.result.locked':
        'コントローラーはまだロックされています。設定は以前と同じです。',
    'unlock.result.notRestarted':
        'コントローラーが再起動したことを示すものが何もないため、Revviaは中止しました。車両の電源を入れ直し、もう一度接続してください。その後、「コントローラーへの書き込み」のページで比較してください。',
    'unlock.result.different':
        'コントローラーの設定が、あるべき設定になっていません。正しい設定になるまで、車両を使用しないでください。何が違うかは、「コントローラーへの書き込み」のページに表示されます。',
    'unlock.result.failed':
        'ロック解除が途中で止まりました。車両の電源を入れ直し、もう一度接続して、「コントローラーへの書き込み」のページで比較してください。その後、もう一度試すことができます。',
    'unlock.result.notStarted': 'コントローラーには何も送信されませんでした。',
    'unlock.result.unstored':
        'コントローラーはまだロックされています。再起動した後の設定が、以前とは違っています。以前の設定は、一度も保存されていなかったのかもしれません。正しい設定になるまで、車両を使用しないでください。その後、もう一度試すことができます。',
    'unlock.undervoltageRisk':
        '比較するまで、車両を使用しないでください。低電圧の下限が2.1 Vになっている可能性があります。この値では、バッテリーはほとんど保護されません。',
    'unlock.showWrite': '「コントローラーへの書き込み」を開く',
    'unlock.cannot.notLocked':
        'このコントローラーはロックされていません。ブランドの番号は15ではありません。',
    'unlock.cannot.fault':
        'コントローラーが、コントローラー自体かメモリーの異常、または回転してはならないときにモーターが回転したことを報告しています。この異常がある状態では、Revviaはロックを解除しません。',
    'unlock.cannot.edits': '先に、変更を元に戻してください。',
    'unlock.cannot.learning':
        'ポートが自己学習に設定されているため、再起動時にモーターがひとりでに回転するおそれがあります。このような状態では、Revviaはコントローラーのロックを解除しません。',
    'unlock.cannot.restart':
        'コントローラーが、保存していない設定を示している可能性があります。車両の電源を入れ直し、もう一度接続してください。Revviaで何かを書き込んだ場合は、先に「コントローラーへの書き込み」のページで比較してください。このメッセージが消えない場合は、コントローラーに異常がある可能性があります。その異常がある状態では、Revviaはロックを解除できません。',
    'unlock.cannot.which':
        '先に、これが以前書き込みを行ったコントローラーかどうかを、「コントローラーへの書き込み」のページで答えてください。',
    'unlock.cannot.unusual':
        'ロックを解除すると、設定が変わってしまう可能性があります。電流か電圧の値が非常に高いか、低電圧の下限が2.1 Vになっています。',

    'problem.unlockLimit': '{min}から{max}までの整数を入力してください。',
    'problem.unlockRefused':
        'コントローラーが以前と同じ状態ではないため、Revviaは中止しました。',
    'problem.unlockFault':
        'コントローラーが、コントローラー自体かメモリーの異常、または回転してはならないときにモーターが回転したことを報告しています。そのため、Revviaは中止しました。',
};
