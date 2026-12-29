import { html } from 'fudgel';
import type { LanguageData } from '../../i18n/languages';

// The Vietnamese texts of en-us-ride.ts, in the same order
export const viRide: LanguageData = {
    'ride.page': 'Chuyến đi',
    'tab.speedometer': 'Đồng hồ tốc độ',
    'tab.rides': 'Các chuyến đi',

    // GPS
    'gps.title': 'Tốc độ từ GPS',
    'gps.explainHtml': html`
        <p>
            Tốc độ, quãng đường và độ cao. Vị trí của bạn chỉ được lưu trong các
            chuyến đi mà bạn thu, trên thiết bị này, và không bao giờ được tải
            lên.
        </p>
    `,
    'gps.turnOn': 'Bật GPS',
    'gps.turnOff': 'Tắt GPS',
    'gps.signal.checking': 'Đang kiểm tra GPS',
    'gps.signal.denied':
        'Trình duyệt chặn vị trí. Hãy cho phép cho trang này trong phần cài đặt của trình duyệt, và kiểm tra xem dịch vụ vị trí đã được bật chưa.',
    'gps.signal.good': 'Tín hiệu GPS tốt',
    'gps.signal.lost': 'Không có tín hiệu GPS',
    'gps.signal.off': 'GPS đang tắt',
    'gps.signal.unsupported':
        'Trình duyệt này không cung cấp vị trí cho trang web.',
    'gps.signal.waiting': 'Đang chờ GPS. Ở ngoài trời là tốt nhất.',
    'gps.signal.weak': 'Tín hiệu GPS yếu',
    'gps.accuracy': 'vị trí ± {accuracy}',
    'gps.derived': 'Tính từ các vị trí: trễ vài giây và kém chính xác hơn.',
    'gps.retry': 'Thử lại',
    'gps.unknownSpeed': 'Không rõ tốc độ',
    'gps.notice':
        'Hãy nhìn đường, đừng nhìn vào đây. Không chạm vào gì khi đang lái. Chức năng này không thay thế đồng hồ tốc độ của xe.',

    // Recording
    'ride.start': 'Bắt đầu chuyến đi',
    'ride.stop': 'Dừng chuyến đi',
    'ride.stopQuestion': 'Kết thúc chuyến đi này? Dữ liệu vẫn đang được thu.',
    'ride.keep': 'Tiếp tục thu',
    'ride.stopStore': 'Dừng và lưu',
    'ride.stopping': 'Đang lưu chuyến đi',
    'ride.stored': 'Chuyến đi đã được lưu trên thiết bị này.',
    'ride.showStored': 'Xem chuyến đi này',
    'ride.time': 'Thời gian',
    'ride.distance': 'Quãng đường',
    'ride.energy': 'Năng lượng đã dùng',
    'ride.nothing':
        'Chưa có gì để thu. Hãy kết nối bộ điều khiển, hoặc bật GPS trong tab Đồng hồ tốc độ.',
    'ride.nothing.denied':
        'Chưa có gì để thu. Hãy kết nối bộ điều khiển, hoặc cho phép trang này dùng vị trí.',
    'ride.nothing.unsupported': 'Chưa có gì để thu. Hãy kết nối bộ điều khiển.',
    'ride.nothing.lost':
        'Chưa có gì được thu: không có tín hiệu GPS, và không có bộ điều khiển.',
    'ride.nothing.waiting':
        'Chưa có gì được thu: không có tín hiệu GPS, và không có bộ điều khiển.',
    'ride.lost':
        'Hiện không có gì được thu. Chuyến đi sẽ tiếp tục khi bộ điều khiển hoặc GPS trở lại.',
    'ride.lost.controller':
        'Bộ điều khiển không còn được kết nối. Chỉ dữ liệu GPS được thu cho đến khi bạn kết nối lại.',
    'ride.noSignal':
        'Không có tín hiệu GPS, nên chỉ dữ liệu của bộ điều khiển được thu, không có tốc độ, quãng đường và độ cao.',
    'ride.onlyGps':
        'Khi không có bộ điều khiển, chỉ dữ liệu GPS được thu, cùng với các vị trí của bạn. Chúng ở lại trên thiết bị này.',
    'ride.withGps':
        'Chuyến đi cũng có các vị trí của bạn. Chúng ở lại trên thiết bị này.',
    'ride.onlyController':
        'Để có tốc độ, quãng đường và độ cao, hãy bật GPS trong tab Đồng hồ tốc độ.',
    'ride.keepOpen': 'Hãy giữ Revvia mở và ở phía trước.',
    'ride.empty': 'Không có gì để thu, nên không có chuyến đi nào được lưu.',
    'ride.bar': 'Đang thu chuyến đi',
    'ride.bar.cutOff': 'Chuyến đi trước bị ngắt giữa chừng.',
    'ride.bar.problem': 'Đã có sự cố với một chuyến đi.',
    'ride.cutOffNews':
        'Chuyến đi trước bị ngắt giữa chừng, vì trang đã bị đóng hoặc tải lại. Mọi thứ cho đến lúc đó đã được lưu.',

    // List
    'ride.list': 'Các chuyến đi trên thiết bị này',
    'ride.none': 'Chưa có chuyến đi nào.',
    'ride.title': '{date}, {time}',
    'ride.noGps': 'không có GPS',
    'ride.distanceUnknown': 'không rõ quãng đường',
    'ride.noController': 'không có bộ điều khiển',
    'ride.energyUnknown': 'không rõ năng lượng',
    'ride.imported': 'từ một tệp',
    'ride.cutOff': 'thiếu phần cuối',
    'ride.inOtherTab': 'Đang được thu hoặc mở trong một tab khác',
    'ride.open': 'Xem',
    'ride.openNamed': 'Xem chuyến đi {title}',
    'ride.openFile': 'Mở tệp chuyến đi',
    'ride.opening': 'Đang mở tệp. Chuyến đi dài có thể mất một lúc.',
    'ride.space':
        'Các chuyến đi dùng khoảng {used}. Còn chỗ cho khoảng {left} nữa.',
    'ride.spaceUnknown': 'Các chuyến đi dùng khoảng {used}.',
    'ride.delete': 'Xóa chuyến đi',
    'ride.deleteQuestion':
        'Xóa chuyến đi này khỏi thiết bị này? Không thể hoàn tác việc này. Các tệp bạn đã lưu vẫn còn.',
    'ride.notExported':
        'Nó chưa có trong tệp nào, hoặc đã bị thay đổi từ lúc đó',

    // One ride
    'ride.back': 'Tất cả chuyến đi',
    'ride.loading': 'Đang tải chuyến đi',
    'ride.note': 'Ghi chú',
    'ride.notePlaceholder': 'Có gì đặc biệt?',
    'ride.warning.cutOff':
        'Thiếu phần cuối, vì trang đã bị đóng hoặc không thể lưu thêm gì.',
    'ride.warning.hiddenOnce':
        'Có một khoảng trống, vì Revvia đã chạy nền một lần.',
    'ride.warning.hidden':
        'Có các khoảng trống, vì Revvia đã chạy nền {count} lần.',
    'ride.warning.clock':
        'Đồng hồ của thiết bị này đã bị thay đổi, hoặc thiết bị đã ngủ. Các mốc giờ và thời lượng có thể sai.',
    'ride.warning.distance':
        'Quãng đường chỉ tính {known} trên {all}. Phần còn lại không có tín hiệu GPS tốt.',
    'ride.warning.noDistance':
        'Không biết quãng đường. GPS cung cấp quá ít vị trí, hoặc không đủ chính xác hoặc không có tốc độ.',
    'ride.warning.calculated':
        'Thiết bị này không cung cấp đủ tất cả tốc độ, nên chúng được tính từ các vị trí. Cách đó quá kém chính xác cho tốc độ cao nhất.',
    'ride.warning.energy':
        'Năng lượng chỉ tính {known} trên {all}. Phần còn lại không có dữ liệu từ bộ điều khiển.',
    'ride.warning.noEnergy':
        'Không biết năng lượng, vì bộ điều khiển cung cấp giá trị quá thưa.',
    'ride.warning.settings':
        'Cài đặt hoặc bộ điều khiển đã thay đổi trong chuyến đi này.',
    'ride.warning.noHills':
        'Tệp này được lưu mà không có dốc, nên không có độ cao. Người đã lưu tệp có thể đưa chúng vào.',
    'ride.group.ride': 'Chuyến đi',
    'ride.group.energy': 'Năng lượng pin',
    'ride.group.heat': 'Nhiệt',
    'ride.group.rpm': 'Tốc độ động cơ và tốc độ GPS',
    'ride.group.hills': 'Dốc (ước tính)',
    'ride.number.duration': 'Thời lượng',
    'ride.number.distance': 'Quãng đường',
    'ride.number.averageSpeed': 'Tốc độ trung bình',
    'ride.number.highestSpeed': 'Tốc độ cao nhất',
    'ride.number.positive': 'Đã dùng (dòng dương)',
    'ride.number.positivePer': 'Đã dùng trên mỗi {distance}',
    'ride.number.negative': 'Đã thu hồi (dòng âm)',
    'ride.number.negativePer': 'Đã thu hồi trên mỗi {distance}',
    'ride.number.controllerTempHighest': 'Bộ điều khiển, cao nhất',
    'ride.number.controllerTempLimit': 'Bộ điều khiển, giới hạn',
    'ride.number.controllerTempNear':
        'Bộ điều khiển, thời gian cách giới hạn trong khoảng {margin}',
    'ride.number.controllerTempOver':
        'Bộ điều khiển, thời gian ở mức giới hạn trở lên',
    'ride.number.motorTempHighest': 'Động cơ, cao nhất',
    'ride.number.motorTempLimit': 'Động cơ, giới hạn đầu tiên',
    'ride.number.motorTempNear':
        'Động cơ, thời gian cách giới hạn trong khoảng {margin}',
    'ride.number.motorTempOver': 'Động cơ, thời gian ở mức giới hạn trở lên',
    'ride.number.rpmPerKmh': 'RPM trên mỗi km/h',
    'ride.number.rpmPerMph': 'RPM trên mỗi mph',
    'ride.number.rpmSpread': 'Khoảng thường gặp, trên mỗi {speed}',
    'ride.number.speedAt': 'Tốc độ ở 1000 RPM',
    'ride.number.climb': 'Lên',
    'ride.number.descent': 'Xuống',
    'ride.number.lift': 'Năng lượng để đi lên',
    'ride.number.drop': 'Năng lượng giải phóng khi đi xuống',
    'ride.range': '{low} đến {high} {unit}',
    'ride.tooRough': 'Quá thô để xác định',
    'ride.help.energy':
        'Điện áp pin nhân với dòng pin, cộng dồn lại. Dòng âm nhiều khả năng là đang sạc pin, nhưng chưa ai xác nhận điều đó. Các giá trị cho mỗi {distance} cần ít nhất 500 m (0,3 mi) có GPS và bộ điều khiển.',
    'ride.help.heat':
        'Giới hạn: nơi bộ điều khiển bắt đầu giảm công suất. Nếu ở đây không có giới hạn thì cài đặt chưa được đọc.',
    'ride.help.rpm':
        'Từ những đoạn có tốc độ ổn định ít nhất 20 km/h (12 mph) và GPS tốt. Để kiểm tra màn hình của xe, hãy chia tốc độ động cơ (RPM) cho tốc độ trên màn hình đó tại cùng thời điểm. Nếu kết quả thấp hơn con số ở đây, màn hình của xe hiển thị quá cao. Không bao giờ đọc số khi đang lái. Hãy để người ngồi sau hoặc camera làm việc đó.',
    'ride.help.rpmMissing':
        'Không đủ dữ liệu: cần bộ điều khiển, GPS tốt, và ít nhất 5 đoạn dài 5 giây ở tốc độ ổn định 20 km/h (12 mph) trở lên.',
    'ride.help.hills':
        'Độ cao từ điện thoại thường sai 10 m (33 ft). Con số đầu chỉ gồm các dốc ít nhất {threshold}, con số thứ hai gồm mọi thay đổi nhỏ, kể cả sai số. Giá trị thật rất có thể nằm giữa hai số đó. Các dốc rất ngắn, và các dốc trong 2 phút đầu hoặc sau khi mất tín hiệu, có thể bị thiếu. Năng lượng chỉ là trọng lượng nhân với chiều cao. Pin cung cấp nhiều hơn, vì có tổn hao. Việc xuống dốc cũng làm xe di chuyển, nên đừng trừ số này khỏi năng lượng đã dùng.',
    'ride.help.hillsMissing':
        'Không đủ dữ liệu: cần GPS tốt có độ cao trong gần như cả chuyến đi, và ít nhất 500 m (0,3 mi).',
    'ride.weight': 'Tổng trọng lượng tính bằng {unit}: xe, người lái và hàng',
    'ride.weightInvalid': 'Hãy nhập trọng lượng từ {min} đến {max} {unit}.',
    'ride.charts': 'Biểu đồ',
    'ride.axis': 'Biểu đồ theo',
    'ride.axis.time': 'Thời gian',
    'ride.axis.distance': 'Quãng đường',
    'ride.chartHelp':
        'Chỉ vào một biểu đồ để xem cùng thời điểm đó trong tất cả biểu đồ. Độ cao được tính từ điểm bắt đầu.',
    'metric.gpsSpeed': 'Tốc độ GPS',
    'metric.elevation': 'Thay đổi độ cao',

    // File
    'ride.file': 'Lưu thành tệp',
    'ride.includeHills': 'Đưa dốc vào',
    'ride.includePositions': 'Đưa vị trí vào',
    'ride.placesHelp':
        'Chỉ chia sẻ tệp này với người bạn tin tưởng. Tốc độ, quãng đường và nhất là dốc có thể cho thấy nơi bạn sống, và vị trí cho thấy điều đó trực tiếp. Tệp cũng có ghi chú, trọng lượng, công suất và cài đặt của bạn. Để sao lưu, hãy đưa cả hai vào.',
    'ride.save': 'Lưu tệp chuyến đi',

    // Comparing
    'ride.compare': 'So sánh',
    'ride.compareFair':
        'Chỉ so sánh các chuyến đi trên cùng lộ trình, trong thời tiết tương tự, và với bộ điều khiển ấm như nhau lúc bắt đầu.',
    'ride.compareMissing':
        '"-" nghĩa là không biết. Năng lượng cho dốc cần trọng lượng, bạn có thể nhập trên trang của từng chuyến đi.',
    'ride.compareWith': 'Chuyến đi khác',
    'ride.compareNone': 'Cần có chuyến đi thứ hai.',
    'ride.compareTitle': 'Hai chuyến đi',
    'ride.compareBack': 'Quay lại chuyến đi',
    'ride.first': 'Thứ nhất',
    'ride.second': 'Thứ hai',
    'ride.value': 'Giá trị',
    'ride.settings': 'Các cài đặt khác nhau',
    'ride.settingsSame': 'Các cài đặt giống nhau.',
    'ride.settingsUnknown':
        'Cài đặt của một trong hai chuyến đi này chưa được đọc, nên không thể so sánh chúng.',
};
