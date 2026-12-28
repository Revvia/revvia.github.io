import { html } from 'fudgel';
import type { LanguageData } from '../../i18n/languages';

// The Japanese texts of en-us-ride.ts, in the same order
export const jaRide: LanguageData = {
    'ride.page': '走行',
    'tab.speedometer': 'スピードメーター',
    'tab.rides': '走行一覧',

    // GPS
    'gps.title': 'GPSによる速度',
    'gps.explainHtml': html`
        <p>
            電話またはコンピューターのGPSを使って、速度、距離、標高を測定します。コントローラーがあってもなくても使えます。次に、ブラウザーが許可を求めます。
        </p>
        <ul>
            <li>
                位置情報は、あなたが記録する走行の中にだけ、この端末に保存されます。Revviaが位置情報をアップロードすることは決してなく、地図もありません。
            </li>
            <li>
                共有するために走行をファイルとして保存するとき、含めることを選ばない限り、位置情報と坂は除かれます。
            </li>
            <li>
                GPSは、スピードメーターを開いている間、または走行を記録している間だけ使用されます。ここでいつでもオフに戻せます。
            </li>
        </ul>
    `,
    'gps.turnOn': 'GPSをオンにする',
    'gps.turnOff': 'GPSをオフにする',
    'gps.signal.checking': 'GPSを確認しています',
    'gps.signal.denied':
        'ブラウザーが、Revviaによる位置情報の使用を許可していません。ブラウザーの設定でこのサイトに許可し、位置情報がオンになっていることを確認してください。',
    'gps.signal.good': 'GPS信号は良好',
    'gps.signal.lost': 'GPS信号なし',
    'gps.signal.off': 'GPSはオフ',
    'gps.signal.unsupported':
        'このブラウザーでは、ウェブページで位置情報を使えません。',
    'gps.signal.waiting': 'GPSを待っています。屋外が最も適しています。',
    'gps.signal.weak': 'GPS信号が弱い',
    'gps.accuracy': '位置 ± {accuracy}',
    'gps.derived':
        'この端末は速度を出力しないため、位置から計算しています。数秒遅れ、正確さも劣ります。',
    'gps.retry': '再試行',
    'gps.unknownSpeed': '速度不明',
    'gps.notice':
        'これではなく、道路を見てください。走り出す前に開始し、走行中は何も触らないでください。これは車両のスピードメーターの代わりにはなりません。',
    'gps.units': '単位は「アプリ設定」で変更できます。',

    // Recording
    'ride.start': '走行の記録を開始',
    'ride.stop': '走行の記録を終了',
    'ride.stopQuestion': 'この走行を終了しますか?まだ記録中です。',
    'ride.keep': '記録を続ける',
    'ride.stopStore': '終了して保存',
    'ride.stopping': '走行を保存しています',
    'ride.stored': '走行をこの端末に保存しました。',
    'ride.showStored': 'この走行を表示',
    'ride.time': '時間',
    'ride.distance': '距離',
    'ride.energy': '使用電力量',
    'ride.nothing':
        '記録するものがまだありません。コントローラーを接続するか、「スピードメーター」タブでGPSをオンにしてください。',
    'ride.nothing.denied':
        '記録するものがまだありません。コントローラーを接続するか、このサイトに位置情報を許可してください。',
    'ride.nothing.unsupported':
        '記録するものがまだありません。コントローラーを接続してください。',
    'ride.nothing.lost':
        'まだ何も記録されていません。GPSの信号がなく、コントローラーも接続されていません。',
    'ride.nothing.waiting':
        'まだ何も記録されていません。GPSの信号がなく、コントローラーも接続されていません。',
    'ride.lost':
        '現在、何も記録されていません。コントローラーまたはGPSが回復すると、走行の記録が続きます。',
    'ride.lost.controller':
        'コントローラーの接続が切れています。もう一度接続するまで、GPSだけが記録されます。',
    'ride.noSignal':
        'GPSの信号がないため、回復するまで速度、距離、標高はありません。コントローラーは記録されています。',
    'ride.onlyGps':
        'コントローラーが接続されていないため、位置情報を含むGPSだけが記録されます。位置情報はこの端末にとどまります。接続すると、コントローラーも追加されます。',
    'ride.withGps':
        'GPSがオンなので、走行には位置情報も入ります。位置情報はこの端末にとどまります。',
    'ride.onlyController':
        'GPSがないと、速度、距離、標高はありません。「スピードメーター」タブでオンにできます。',
    'ride.keepOpen':
        'Revviaを開いたまま前面に表示しておいてください。ブラウザーは、隠れているページにはデータを渡しません。',
    'ride.empty': '記録するものがなかったため、走行は保存されませんでした。',
    'ride.bar': '走行を記録中',
    'ride.bar.cutOff': '前回の走行が途中で切れました。',
    'ride.bar.problem': '走行に問題がありました。',
    'ride.cutOffNews':
        'ページが閉じられたか読み込み直されたため、前回の走行は途中で切れました。それまでの内容はすべて保存されています。現在は何も記録されていません。続けるには、新しい走行を開始してください。',

    // List
    'ride.list': 'この端末の走行',
    'ride.none': '走行はまだありません。',
    'ride.title': '{date} {time}',
    'ride.noGps': 'GPSなし',
    'ride.distanceUnknown': '距離不明',
    'ride.noController': 'コントローラーなし',
    'ride.energyUnknown': '電力量不明',
    'ride.imported': 'ファイルから',
    'ride.cutOff': '終わりの部分が欠落',
    'ride.inOtherTab': '別のタブで記録中または表示中',
    'ride.open': '表示',
    'ride.openNamed': '{title}の走行を表示',
    'ride.openFile': '走行ファイルを開く',
    'ride.opening':
        'ファイルを開いています。長い走行では少し時間がかかることがあります。',
    'ride.space': '走行の使用量は約{used}です。あと約{left}保存できます。',
    'ride.spaceUnknown': '走行の使用量は約{used}です。',
    'ride.delete': '走行を削除',
    'ride.deleteQuestion':
        'この走行をこの端末から削除しますか?この操作は元に戻せません。保存したファイルは残ります。',
    'ride.notExported':
        'ファイルに保存されていないか、保存した後に変更されています',

    // One ride
    'ride.back': 'すべての走行',
    'ride.loading': '走行を読み込んでいます',
    'ride.note': 'メモ',
    'ride.notePlaceholder': '特別なことは?例:変更した設定',
    'ride.warning.cutOff':
        'ページが閉じられたか、それ以上保存できなかったため、終わりの部分が欠けています。',
    'ride.warning.hiddenOnce':
        'Revviaが一度バックグラウンドになりました。その間はブラウザーがデータを止めるため、途切れている部分があります。',
    'ride.warning.hidden':
        'Revviaが{count}回バックグラウンドになりました。その間はブラウザーがデータを止めるため、途切れている部分があります。',
    'ride.warning.clock':
        'この端末の時計が変更されたか、端末がスリープしました。時刻と所要時間が正しくないことがあります。',
    'ride.warning.distance':
        '距離がわかっているのは、{all}のうち{known}だけです。残りはGPS信号が良好でなかったため、計算に入っていません。',
    'ride.warning.noDistance':
        '距離は不明です。GPSから位置は得られましたが、頻度が低すぎたか、正確さが足りなかったか、速度がありませんでした。',
    'ride.warning.calculated':
        'この端末から速度の一部が得られなかったため、位置から計算しました。最高速度は不正確になりすぎるため、表示していません。',
    'ride.warning.energy':
        '電力量がわかっているのは、{all}のうち{known}だけです。残りはコントローラーのデータがなかったため、計算に入っていません。',
    'ride.warning.noEnergy':
        '電力量は不明です。コントローラーから値は得られましたが、頻度が低すぎました。',
    'ride.warning.settings':
        'この走行中に、設定またはコントローラーが変わりました。',
    'ride.warning.noHills':
        'このファイルを保存したときに坂が除かれたため、標高はありません。保存した人は、坂を含めることができます。',
    'ride.group.ride': '走行',
    'ride.group.energy': 'バッテリーの電力量',
    'ride.group.heat': '熱',
    'ride.group.rpm': 'モーター回転数とGPS速度',
    'ride.group.hills': '坂(推定)',
    'ride.number.duration': '所要時間',
    'ride.number.distance': '距離',
    'ride.number.averageSpeed': '平均速度',
    'ride.number.highestSpeed': '最高速度',
    'ride.number.positive': '使用(正の電流)',
    'ride.number.positivePer': '{distance}あたりの使用',
    'ride.number.negative': '回収(負の電流)',
    'ride.number.negativePer': '{distance}あたりの回収',
    'ride.number.controllerTempHighest': 'コントローラー、最高',
    'ride.number.controllerTempLimit': 'コントローラー、上限',
    'ride.number.controllerTempNear':
        'コントローラー、上限まで{margin}以内の時間',
    'ride.number.controllerTempOver': 'コントローラー、上限以上の時間',
    'ride.number.motorTempHighest': 'モーター、最高',
    'ride.number.motorTempLimit': 'モーター、第一の上限',
    'ride.number.motorTempNear': 'モーター、上限まで{margin}以内の時間',
    'ride.number.motorTempOver': 'モーター、上限以上の時間',
    'ride.number.rpmPerKmh': 'km/hあたりのRPM',
    'ride.number.rpmPerMph': 'mphあたりのRPM',
    'ride.number.rpmSpread': '通常の範囲、{speed}あたり',
    'ride.number.speedAt': '1000 RPMでの速度',
    'ride.number.climb': '上り',
    'ride.number.descent': '下り',
    'ride.number.lift': '上りに必要なエネルギー',
    'ride.number.drop': '下りで放出されるエネルギー',
    'ride.range': '{low}~{high} {unit}',
    'ride.tooRough': '大まかすぎて判断できません',
    'ride.help.energy':
        'バッテリー電圧とバッテリー電流を掛けて合計したものです。負の電流は、おそらくバッテリーを充電しています。プロトコルの資料の例で、「Regen」と一緒に示されているためです。実際の車両でこれを確認した人はまだいません。{distance}あたりの値には、GPSとコントローラーの両方がある状態で、500 m(0.3 mi)以上の走行が必要です。',
    'ride.help.heat':
        '上限は、コントローラーの設定にある、出力を下げ始める温度です。ここに上限がない場合は、設定が読み取られていません。',
    'ride.help.rpm':
        '20 km/h(12 mph)以上の一定速度で走り、GPS信号が良好だった部分から求めています。ディスプレイを確認するには、モーター回転数(RPM)を、同じ瞬間のディスプレイの速度で割ってください。結果がここの数値より小さければ、ディスプレイの速度は実際より高く表示されています。走行中は決して数値を読まないでください。同乗者に任せるか、カメラで両方を撮影してください。',
    'ride.help.rpmMissing':
        '20 km/h(12 mph)以上の一定速度で走った5秒間の部分が5つ以上と、良好なGPS信号、コントローラーが必要です。',
    'ride.help.hills':
        '電話で得られる標高は、10 m(33 ft)ずれていることがよくあります。その誤差はゆっくり変化するため、坂のように見えます。そのため、電話では小さな坂を示せません。最初の数値には、{threshold}以上の坂だけが入っています。もう一方の数値には、誤差も含めて、小さな変化がすべて入っています。実際の値はその間にある可能性が最も高いですが、ごく短い坂はどちらにも入っていないことがあります。走行の最初の標高は誤っていることが多く、信号が途切れた後の最初の標高も同じです。そのため、その後の2分間にしかない坂は計算に入りません。二つの数値が離れすぎている場合や、大きな坂がない場合は、数値を表示しません。エネルギーは、重量に高さを掛けただけのものです。一部が熱として失われるため、バッテリーはそれより多く供給します。下りは車両を進める働きもするため、走行を比較するときに、使用電力量からこの値を引かないでください。',
    'ride.help.hillsMissing':
        '走行のほぼ全体にわたる標高と良好なGPS信号、および500 m(0.3 mi)以上の走行が必要です。走行中に電話が一分を超えて同じ標高を繰り返した場合、その標高は使用されません。',
    'ride.weight': '総重量({unit}):車両、運転者、荷物',
    'ride.weightInvalid': '{min}~{max} {unit}の重量を入力してください。',
    'ride.charts': 'グラフ',
    'ride.axis': 'グラフの横軸',
    'ride.axis.time': '時間',
    'ride.axis.distance': '距離',
    'ride.chartHelp':
        'グラフを指すと、すべてのグラフで同じ瞬間が表示されます。標高は開始地点からの差です。',
    'metric.gpsSpeed': 'GPS速度',
    'metric.elevation': '標高の変化',

    // File
    'ride.file': 'ファイルとして保存',
    'ride.fileHelp':
        'バックアップ、別の端末、またはAIを含む、手助けしてくれる相手のためのものです。ファイルには、ほかのすべての値、メモ、重量、日付と時刻、コントローラーの設定が常に入ります。位置情報、標高、上りと下りの量は、下で選んだ場合にだけ入ります。ファイル名の時刻はUTCなので、あなたのタイムゾーンはわかりません。何もアップロードされません。',
    'ride.includeHills': '坂を含める',
    'ride.includePositions': '位置情報を含める',
    'ride.placesHelp':
        'このファイルは、信頼できる人とだけ共有してください。メモ、重量、速度、距離、そしてコントローラーがある場合は電力が常に入ります。電力からは、上り坂の場所もおおよそわかります。地図があれば、プログラムがこれらからあなたの経路を割り出し、住んでいる場所まで割り出せることがあります。坂を含めると、それがはるかに簡単になります。位置情報は、それを直接示します。バックアップには、両方を含めてください。',
    'ride.save': '走行ファイルを保存',

    // Comparing
    'ride.compare': '比較',
    'ride.compareHelp':
        '別の走行をこの走行と並べて表示し、設定の違いも表示します。',
    'ride.compareFair':
        '同じ経路、似た天候で、開始時のコントローラーの温度が同程度の走行を比較してください。そうでなければ、設定を変えていなくても、熱と電力量に差が出ます。',
    'ride.compareMissing':
        '「-」は、その走行では値が不明であることを意味します。坂のエネルギーには重量が必要です。重量は各走行のページで入力できます。',
    'ride.compareWith': '別の走行',
    'ride.compareNone': 'もう一つの走行が必要です。',
    'ride.compareTitle': '二つの走行',
    'ride.compareBack': '走行に戻る',
    'ride.first': '一つ目',
    'ride.second': '二つ目',
    'ride.value': '値',
    'ride.settings': '異なる設定',
    'ride.settingsSame': '設定は同じです。',
    'ride.settingsUnknown':
        'これらの走行のうち一つで設定が読み取られていないため、比較できません。',
};
