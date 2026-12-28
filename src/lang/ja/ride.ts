import type { LanguageData } from '../../i18n/languages';

// The Japanese texts of en-us-ride.ts, in the same order
export const jaRide: LanguageData = {
    'ride.page': '走行',
    'tab.speedometer': 'スピードメーター',
    'tab.rides': '走行一覧',

    // GPS
    'gps.title': 'GPSによる速度',
    'gps.turnOn': 'GPSをオンにする',
    'gps.turnOff': 'GPSをオフにする',
    'gps.signal.checking': 'GPSを確認しています',
    'gps.signal.good': 'GPS信号は良好',
    'gps.signal.lost': 'GPS信号なし',
    'gps.signal.off': 'GPSはオフ',
    'gps.signal.unsupported':
        'このブラウザーでは、ウェブページで位置情報を使えません。',
    'gps.signal.waiting': 'GPSを待っています。屋外が最も適しています。',
    'gps.signal.weak': 'GPS信号が弱い',
    'gps.accuracy': '位置 ± {accuracy}',
    'gps.retry': '再試行',
    'gps.unknownSpeed': '速度不明',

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
    'ride.lost.controller':
        'コントローラーの接続が切れています。もう一度接続するまで、GPSだけが記録されます。',
    'ride.empty': '記録するものがなかったため、走行は保存されませんでした。',
    'ride.bar': '走行を記録中',
    'ride.bar.cutOff': '前回の走行が途中で切れました。',
    'ride.bar.problem': '走行に問題がありました。',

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
    'ride.warning.cutOff':
        'ページが閉じられたか、それ以上保存できなかったため、終わりの部分が欠けています。',
    'ride.warning.clock':
        'この端末の時計が変更されたか、端末がスリープしました。時刻と所要時間が正しくないことがあります。',
    'ride.warning.settings':
        'この走行中に、設定またはコントローラーが変わりました。',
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
    'ride.includeHills': '坂を含める',
    'ride.includePositions': '位置情報を含める',
    'ride.save': '走行ファイルを保存',

    // Comparing
    'ride.compare': '比較',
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
