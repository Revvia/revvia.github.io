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
            Chức năng này dùng GPS của điện thoại hoặc máy tính để đo tốc độ,
            quãng đường và độ cao. Nó hoạt động dù có hay không có bộ điều
            khiển. Tiếp theo trình duyệt sẽ xin phép bạn.
        </p>
        <ul>
            <li>
                Vị trí của bạn chỉ được lưu trong các chuyến đi mà bạn ghi lại,
                trên thiết bị này. Revvia không bao giờ tải nó lên, và không có
                bản đồ.
            </li>
            <li>
                Khi bạn lưu một chuyến đi thành tệp để chia sẻ, vị trí và dốc
                được bỏ ra, trừ khi bạn chọn đưa chúng vào.
            </li>
            <li>
                GPS chỉ được dùng khi đồng hồ tốc độ đang mở hoặc khi đang ghi
                lại một chuyến đi. Bạn có thể tắt lại GPS ở đây.
            </li>
        </ul>
    `,
    'gps.turnOn': 'Bật GPS',
    'gps.turnOff': 'Tắt GPS',
    'gps.signal.checking': 'Đang kiểm tra GPS',
    'gps.signal.denied':
        'Trình duyệt không cho phép Revvia dùng vị trí. Hãy cho phép trong phần cài đặt của trình duyệt cho trang này, và kiểm tra xem dịch vụ vị trí đã được bật chưa.',
    'gps.signal.good': 'Tín hiệu GPS tốt',
    'gps.signal.lost': 'Không có tín hiệu GPS',
    'gps.signal.off': 'GPS đang tắt',
    'gps.signal.unsupported':
        'Trình duyệt này không cung cấp vị trí cho trang web.',
    'gps.signal.waiting': 'Đang chờ GPS. Ở ngoài trời là tốt nhất.',
    'gps.signal.weak': 'Tín hiệu GPS yếu',
    'gps.accuracy': 'vị trí ± {accuracy}',
    'gps.derived':
        'Thiết bị này không cung cấp tốc độ, nên tốc độ được tính từ các vị trí. Nó trễ vài giây và kém chính xác hơn.',
    'gps.retry': 'Thử lại',
    'gps.unknownSpeed': 'Không rõ tốc độ',
    'gps.notice':
        'Hãy nhìn đường, đừng nhìn vào đây. Hãy bắt đầu trước khi đi và không chạm vào gì khi đang lái. Chức năng này không thay thế đồng hồ tốc độ của xe.',
    'gps.units': 'Có thể đổi đơn vị trong Tùy chọn ứng dụng.',

    // Recording
    'ride.start': 'Bắt đầu chuyến đi',
    'ride.stop': 'Dừng chuyến đi',
    'ride.stopQuestion': 'Kết thúc chuyến đi này? Nó vẫn đang được ghi lại.',
    'ride.keep': 'Tiếp tục ghi lại',
    'ride.stopStore': 'Dừng và lưu',
    'ride.stopping': 'Đang lưu chuyến đi',
    'ride.stored': 'Chuyến đi đã được lưu trên thiết bị này.',
    'ride.showStored': 'Xem chuyến đi này',
    'ride.time': 'Thời gian',
    'ride.distance': 'Quãng đường',
    'ride.energy': 'Năng lượng đã dùng',
    'ride.nothing':
        'Chưa có gì để ghi lại. Hãy kết nối bộ điều khiển, hoặc bật GPS trong tab Đồng hồ tốc độ.',
    'ride.nothing.denied':
        'Chưa có gì để ghi lại. Hãy kết nối bộ điều khiển, hoặc cho phép trang này dùng vị trí.',
    'ride.nothing.unsupported':
        'Chưa có gì để ghi lại. Hãy kết nối bộ điều khiển.',
    'ride.nothing.lost':
        'Chưa có gì được ghi lại. GPS không có tín hiệu, và bộ điều khiển chưa được kết nối.',
    'ride.nothing.waiting':
        'Chưa có gì được ghi lại. GPS không có tín hiệu, và bộ điều khiển chưa được kết nối.',
    'ride.lost':
        'Hiện không có gì được ghi lại. Chuyến đi sẽ tiếp tục khi bộ điều khiển hoặc GPS trở lại.',
    'ride.lost.controller':
        'Bộ điều khiển không còn được kết nối. Chỉ GPS được ghi lại cho đến khi bạn kết nối lại.',
    'ride.noSignal':
        'GPS không có tín hiệu, nên không có tốc độ, quãng đường và độ cao cho đến khi có lại. Bộ điều khiển vẫn được ghi lại.',
    'ride.onlyGps':
        'Bộ điều khiển chưa được kết nối, nên chỉ GPS được ghi lại, cùng với các vị trí của bạn. Chúng ở lại trên thiết bị này. Bộ điều khiển sẽ được thêm vào khi bạn kết nối.',
    'ride.withGps':
        'GPS đang bật, nên chuyến đi cũng có các vị trí của bạn. Chúng ở lại trên thiết bị này.',
    'ride.onlyController':
        'Nếu không có GPS, sẽ không có tốc độ, quãng đường hoặc độ cao. Bạn có thể bật GPS trong tab Đồng hồ tốc độ.',
    'ride.keepOpen':
        'Hãy giữ Revvia mở và ở phía trước. Trình duyệt không cung cấp dữ liệu cho các trang bị ẩn.',
    'ride.empty':
        'Không có gì để ghi lại, nên không có chuyến đi nào được lưu.',
    'ride.bar': 'Đang ghi lại chuyến đi',
    'ride.bar.cutOff': 'Chuyến đi trước bị ngắt giữa chừng.',
    'ride.bar.problem': 'Đã có sự cố với một chuyến đi.',
    'ride.cutOffNews':
        'Chuyến đi trước bị ngắt giữa chừng, vì trang đã bị đóng hoặc tải lại. Mọi thứ cho đến lúc đó đã được lưu. Hiện không có gì được ghi lại. Hãy bắt đầu một chuyến đi mới để tiếp tục.',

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
    'ride.inOtherTab': 'Đang được ghi lại hoặc mở trong một tab khác',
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
    'ride.notePlaceholder': 'Có gì đặc biệt? Ví dụ, một cài đặt đã thay đổi',
    'ride.warning.cutOff':
        'Thiếu phần cuối, vì trang đã bị đóng hoặc không thể lưu thêm gì.',
    'ride.warning.hiddenOnce':
        'Revvia đã chạy nền một lần. Có một khoảng trống, vì khi đó trình duyệt ngừng cung cấp dữ liệu.',
    'ride.warning.hidden':
        'Revvia đã chạy nền {count} lần. Có các khoảng trống, vì khi đó trình duyệt ngừng cung cấp dữ liệu.',
    'ride.warning.clock':
        'Đồng hồ của thiết bị này đã bị thay đổi, hoặc thiết bị đã ngủ. Các mốc giờ và thời lượng có thể sai.',
    'ride.warning.distance':
        'Chỉ biết quãng đường cho {known} trên {all}. Phần còn lại không có tín hiệu GPS tốt và không được tính.',
    'ride.warning.noDistance':
        'Không biết quãng đường. GPS có cung cấp vị trí, nhưng quá thưa, không đủ chính xác hoặc không có tốc độ.',
    'ride.warning.calculated':
        'Tốc độ được tính từ các vị trí, vì thiết bị này không cung cấp đủ tất cả. Tốc độ cao nhất sẽ quá kém chính xác, nên không được hiển thị.',
    'ride.warning.energy':
        'Chỉ biết năng lượng cho {known} trên {all}. Phần còn lại không có dữ liệu từ bộ điều khiển và không được tính.',
    'ride.warning.noEnergy':
        'Không biết năng lượng. Bộ điều khiển có cung cấp giá trị, nhưng quá thưa.',
    'ride.warning.settings':
        'Cài đặt hoặc bộ điều khiển đã thay đổi trong chuyến đi này.',
    'ride.warning.noHills':
        'Dốc đã được bỏ ra khi lưu tệp này, nên không có độ cao. Người đã lưu tệp có thể đưa chúng vào.',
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
        'Điện áp pin nhân với dòng pin, cộng dồn lại. Dòng âm nhiều khả năng là đang sạc pin, vì ví dụ trong tài liệu của giao thức có dòng âm cùng với "Regen". Chưa ai xác nhận điều này trên xe. Các giá trị cho mỗi {distance} cần ít nhất 500 m (0,3 mi) có cả GPS và bộ điều khiển.',
    'ride.help.heat':
        'Các giới hạn là những giới hạn trong cài đặt của bộ điều khiển, tại đó nó bắt đầu giảm công suất. Nếu ở đây không có giới hạn thì cài đặt chưa được đọc.',
    'ride.help.rpm':
        'Từ những đoạn của chuyến đi có tốc độ ổn định ít nhất 20 km/h (12 mph) và tín hiệu GPS tốt. Để kiểm tra màn hình của xe: chia tốc độ động cơ (RPM) cho tốc độ trên màn hình của xe tại cùng thời điểm. Nếu kết quả thấp hơn con số ở đây, màn hình của xe hiển thị quá cao. Không bao giờ đọc số khi đang lái. Hãy để người ngồi sau đọc, hoặc dùng camera quay cả hai.',
    'ride.help.rpmMissing':
        'Mục này cần ít nhất 5 đoạn dài 5 giây có tốc độ ổn định ít nhất 20 km/h (12 mph), tín hiệu GPS tốt, và bộ điều khiển.',
    'ride.help.hills':
        'Độ cao từ điện thoại thường sai 10 m (33 ft), và sai số thay đổi chậm, trông giống như dốc. Vì vậy điện thoại không thể cho thấy các dốc nhỏ. Con số đầu chỉ gồm các dốc ít nhất {threshold}. Con số thứ hai gồm mọi thay đổi nhỏ, kể cả sai số. Giá trị thật rất có thể nằm giữa hai số đó, nhưng các dốc rất ngắn có thể thiếu trong cả hai. Các độ cao đầu tiên của chuyến đi thường sai, và cả những độ cao đầu tiên sau khi mất tín hiệu. Vì vậy dốc chỉ nằm trong 2 phút sau đó thì không được tính. Khi hai số cách nhau quá xa, hoặc không có dốc lớn, sẽ không có con số nào. Năng lượng chỉ là trọng lượng nhân với chiều cao. Pin cung cấp nhiều hơn thế, vì một phần mất đi thành nhiệt. Việc xuống dốc cũng làm xe di chuyển, nên đừng trừ số này khỏi năng lượng đã dùng để so sánh các chuyến đi.',
    'ride.help.hillsMissing':
        'Mục này cần độ cao và tín hiệu GPS tốt trong gần như cả chuyến đi, và ít nhất 500 m (0,3 mi). Khi điện thoại lặp lại cùng một độ cao trong hơn một phút khi đang chạy, nó không được dùng.',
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
    'ride.fileHelp':
        'Dùng để sao lưu, cho thiết bị khác, hoặc cho người giúp bạn, kể cả một AI. Tệp luôn có tất cả các giá trị khác, ghi chú của bạn, trọng lượng, ngày giờ, và cài đặt của bộ điều khiển. Vị trí, độ cao và mức lên xuống dốc chỉ có trong tệp khi bạn chọn chúng bên dưới. Giờ trong tên tệp là UTC, nên nó không cho biết múi giờ của bạn. Không có gì được tải lên.',
    'ride.includeHills': 'Đưa dốc vào',
    'ride.includePositions': 'Đưa vị trí vào',
    'ride.placesHelp':
        'Chỉ chia sẻ tệp này với người bạn tin tưởng. Tệp luôn có ghi chú của bạn, trọng lượng, tốc độ, quãng đường và, nếu có bộ điều khiển, công suất. Công suất cũng cho biết đại khái chỗ nào lên dốc. Với một bản đồ, đôi khi một chương trình có thể tìm ra lộ trình của bạn từ những dữ liệu này, và do đó cả nơi bạn sống. Nếu có dốc, việc đó dễ hơn nhiều. Vị trí cho thấy điều đó trực tiếp. Để sao lưu, hãy đưa cả hai vào.',
    'ride.save': 'Lưu tệp chuyến đi',

    // Comparing
    'ride.compare': 'So sánh',
    'ride.compareHelp':
        'Hiển thị một chuyến đi khác bên cạnh chuyến đi này, và những gì khác nhau trong cài đặt.',
    'ride.compareFair':
        'Hãy so sánh các chuyến đi trên cùng lộ trình, với thời tiết tương tự, và với bộ điều khiển ấm như nhau lúc bắt đầu. Nếu không, nhiệt và năng lượng sẽ khác nhau dù cài đặt không thay đổi.',
    'ride.compareMissing':
        '"-" nghĩa là không biết giá trị này cho chuyến đi đó. Năng lượng cho dốc cần trọng lượng, bạn có thể nhập trên trang của từng chuyến đi.',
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
