import { html } from 'fudgel';
import type { LanguageData } from '../../i18n/languages';

// The Vietnamese texts of en-us-capture.ts, in the same order
export const viCapture: LanguageData = {
    'capture.title': 'Thu dữ liệu CAN',
    'capture.contentsHtml': html` <p>
        Tệp thu có mọi thứ từ bộ chuyển đổi CAN, từ bộ chuyển đổi kia nếu đang
        kết nối, và từ GPS nếu bạn bật nó ở đây hoặc cho một chuyến đi. Tệp
        <b>không</b> tự động được tải lên bất cứ đâu.
    </p>`,

    // Choices
    'capture.adapter': 'Bộ chuyển đổi',
    'capture.source.bluetooth': 'Bộ chuyển đổi Bluetooth CAN',
    'capture.source.usb': 'Bộ chuyển đổi USB CAN có candleLight',
    'capture.source.usbSerial': 'Bộ chuyển đổi USB CAN dạng cổng nối tiếp',
    'capture.unsupported.bluetooth': 'Trình duyệt này không có Bluetooth.',
    'capture.unsupported.usb': 'Trình duyệt này không dùng được thiết bị USB.',
    'capture.unsupported.usbSerial':
        'Trình duyệt này không dùng được cổng nối tiếp.',
    'capture.bitRate': 'Tốc độ của bus CAN',
    'capture.kbit': '{count} kbit/s',
    'capture.safety': 'Không dùng điện thoại khi đang lái xe.',

    // Recording
    'capture.start': 'Bắt đầu thu',
    'capture.stop': 'Dừng thu',
    'capture.connecting': 'Đang kết nối với bộ chuyển đổi',
    'capture.connectingHelp':
        'Hãy chọn bộ chuyển đổi của bạn trong danh sách. Nếu điện thoại hỏi có ghép đôi không, hãy cho phép.',
    'capture.question':
        'Bộ chuyển đổi này tham gia vào bus CAN. Nếu tốc độ của bus không thực sự là {count} kbit/s, một số bộ phận của xe có thể ngừng hoạt động cho đến khi tắt xe rồi bật lại.',
    'capture.continue': 'Tiếp tục',
    'capture.stopping':
        'Đang lưu các khung cuối. Việc này có thể mất vài giây.',
    // In the bar below every page, so these are short
    'capture.bar.recording': 'Đang thu CAN',
    'capture.bar.stopping': 'Đang lấy các khung cuối',
    'capture.bar.disconnected': 'Mất kết nối bộ chuyển đổi',
    'capture.bar.errors': 'Chỉ có lỗi, sai tốc độ?',
    'capture.bar.quiet': 'Không nhận được gì',
    'capture.bar.wrongSpeed':
        'Không nhận được gì. Hãy dừng thu nếu xe đang bật',
    'capture.bar.space': 'Còn ít chỗ trống',
    'capture.bar.lost': 'Thiếu khung',
    'capture.bar.maybe': 'Có thể thiếu khung',
    'capture.bar.ended': 'Việc thu đã kết thúc vì có sự cố.',
    'capture.bar.notStarted': 'Không bắt đầu thu được.',
    'capture.bar.cutOff': 'Một bản thu bị ngắt giữa chừng.',
    'capture.bar.cutOffUsb':
        'Một bản thu bị ngắt giữa chừng. Hãy rút bộ chuyển đổi USB CAN',
    'capture.bar.show': 'Xem',
    // For screen readers
    'capture.announce.stored': 'Đã lưu bản thu',
    'capture.announce.empty': 'Không nhận được gì. Bản thu trống.',
    'capture.announce.short': 'Việc thu đã kết thúc vì có sự cố.',
    'capture.time': 'Thời gian',
    'capture.frames': 'Khung',
    'capture.rate': 'Mỗi giây',
    'capture.missing': 'Bị thiếu',
    'capture.live': 'Dữ liệu trực tiếp',
    'capture.positions': 'Vị trí',
    'capture.missingUnknown': '{count}, có thể nhiều hơn',
    'capture.neverReceived':
        'Không nhận được gì. Xe đã bật chưa? CAN H và CAN L đã được nối, và không bị đảo chứ? Nếu tất cả đều đúng, hãy thử tốc độ khác.',
    'capture.neverReceivedSpeed':
        'Không nhận được gì. Nếu xe đang bật, hãy dừng thu và rút bộ chuyển đổi khỏi máy tính: nhiều khả năng là sai tốc độ, và điều đó gây nhiễu bus CAN.',
    'capture.nothingNow':
        'Hiện không nhận được gì. Nếu xe đang bật, hãy dừng thu, cắm lại bộ chuyển đổi, và bắt đầu một bản thu khác.',
    'capture.busErrors':
        'Chỉ nhận được lỗi. Nhiều khả năng là sai tốc độ. Hãy dừng lại, và thử tốc độ khác.',
    'capture.interrupted':
        'Bộ chuyển đổi bị mất kết nối. Đang thử kết nối lại. Hãy lại gần hơn, và kiểm tra nguồn điện của nó.',
    'capture.lowSpace': 'Thiết bị này gần đầy. Việc thu sẽ kết thúc khi đầy.',
    'capture.warning.lost':
        'Bị thiếu khung, vì bộ chuyển đổi hoặc kết nối quá chậm.',
    'capture.warning.lostUnknown':
        'Bị thiếu khung, và không ai biết là bao nhiêu.',
    'capture.warning.damaged':
        'Không đọc được một số thông điệp của bộ chuyển đổi, nên có thể thiếu khung.',
    'capture.warning.interrupted':
        'Kết nối với bộ chuyển đổi bị gián đoạn, nên có thể thiếu khung.',
    'capture.warning.background':
        'Trang này đã chạy nền, nên có thể thiếu khung.',

    // Marks
    'capture.mark': 'Đánh dấu',
    'capture.markKey': 'Alt+M',
    'capture.marks': 'Các dấu',
    'capture.marksHelp':
        'Nhấn "Đánh dấu" khi có gì đó xảy ra, chẳng hạn khi bạn nhấn phanh.',
    'capture.markSet': 'Dấu {mark} lúc {time}',
    'capture.markTitle': 'Dấu {mark}',
    'capture.markTime': '{time} ({passed} sau khi bắt đầu)',
    'capture.markNote': 'Ghi chú cho dấu {mark}',
    'capture.notePlaceholder': 'Điều gì đã xảy ra?',
    'capture.undo': 'Hoàn tác',
    'capture.undoMark': 'Hoàn tác dấu {mark}',
    'capture.undone': 'Đã hoàn tác',
    'capture.restore': 'Khôi phục',
    'capture.restoreMark': 'Khôi phục dấu {mark}',

    // Also recorded
    'capture.gps': 'Thu vị trí GPS',
    'capture.connect':
        'Kết nối bộ điều khiển để thu cả dữ liệu trực tiếp của nó',

    // Scripts: what to do for each mark
    'capture.script': 'Kịch bản',
    'capture.script.none': 'Không có, chỉ đánh số các dấu',
    'capture.script.brakes': 'Phanh',
    'capture.script.switches': 'Đèn và công tắc',
    'capture.script.gears': 'Cấp tốc độ',
    'capture.script.own': 'Tự viết',
    'capture.ownScript': 'Kịch bản của bạn, mỗi dòng cho một dấu',
    'capture.scriptHelp':
        'Làm theo dòng đang hiện, nhấn "Đánh dấu", rồi chờ 2 giây.',
    'capture.scriptAgain': 'Làm lại từ đầu',
    'capture.scriptDone': 'Đã xong kịch bản.',
    'capture.back': 'Dòng trước',
    'capture.skip': 'Bỏ qua',
    'capture.line.frontOn': 'Nhấn phanh trước',
    'capture.line.frontOff': 'Nhả phanh trước',
    'capture.line.rearOn': 'Nhấn phanh sau',
    'capture.line.rearOff': 'Nhả phanh sau',
    'capture.line.lightOn': 'Bật đèn',
    'capture.line.lightOff': 'Tắt đèn',
    'capture.line.leftOn': 'Bật xi nhan trái',
    'capture.line.leftOff': 'Tắt xi nhan trái',
    'capture.line.rightOn': 'Bật xi nhan phải',
    'capture.line.rightOff': 'Tắt xi nhan phải',
    'capture.line.hornOn': 'Nhấn còi',
    'capture.line.hornOff': 'Nhả còi',
    'capture.line.standDown': 'Gạt chân chống nghiêng xuống',
    'capture.line.standUp': 'Gạt chân chống nghiêng lên',
    'capture.line.gearLow': 'Chuyển sang cấp tốc độ thấp',
    'capture.line.gearMid': 'Chuyển sang cấp tốc độ trung bình',
    'capture.line.gearHigh': 'Chuyển sang cấp tốc độ cao',
    'capture.line.reverseOn': 'Bật chế độ lùi',
    'capture.line.reverseOff': 'Tắt chế độ lùi',

    // The recording that just ended
    'capture.result.stored': 'Đã lưu bản thu: {duration}, {frames} khung',
    'capture.result.short':
        'Việc thu kết thúc quá sớm. Đã lưu: {duration}, {frames} khung',
    'capture.result.empty': 'Không nhận được gì, nên bản thu này trống.',
    'capture.emptyHelp':
        'Hãy kiểm tra xem xe đã bật và các dây đã được nối chưa, hoặc thử tốc độ khác.',
    'capture.emptyHelpSpeed':
        'Hãy rút bộ chuyển đổi khỏi máy tính, sau đó kiểm tra các dây và tốc độ. Nếu bây giờ có gì đó trên xe không hoạt động, hãy tắt xe rồi bật lại.',

    // Stored recordings
    'capture.recordings': 'Các bản thu trên thiết bị này',
    'capture.noRecordings': 'Chưa có bản thu nào.',
    'capture.recordingFrom': '{date}, {time}',
    'capture.recordingDetails': '{duration}, {frames} khung, {size}',
    'capture.megabytes': '{count} MB',
    'capture.space': 'Các bản thu dùng {used}. Còn chỗ cho khoảng {left} nữa.',
    'capture.spaceUnknown': 'Các bản thu dùng {used}.',
    'capture.inOtherTab': 'Đang được thu trong một tab khác',
    'capture.cutOff': 'Thiếu phần cuối.',
    'capture.unfinished':
        'Bản thu từ {date}, {time} bị ngắt giữa chừng. Nó được lưu cho đến {end}.',
    'capture.unfinishedUsb':
        'Nếu bộ chuyển đổi USB CAN vẫn còn cắm, hãy rút nó khỏi máy tính ngay. Nó có thể vẫn hoạt động trên bus CAN ngay cả khi không có Revvia.',
    'capture.save': 'Lưu tệp',
    'capture.saveWith': 'Lưu kèm vị trí',
    'capture.saveWithout': 'Lưu không có vị trí',
    'capture.positionsHelp':
        'Bản thu này có vị trí GPS, có thể cho thấy nơi bạn sống.',
    'capture.saving': 'Đang chuẩn bị tệp: {percent} %',
    'capture.saveFailed': 'Không thể chuẩn bị tệp.',
    'capture.saveIncomplete':
        'Tệp đã được lưu, nhưng trình duyệt không đọc được tất cả các khung. Tệp cho biết thiếu bao nhiêu.',
    'capture.showMarks': 'Dấu và ghi chú',
    'capture.delete': 'Xóa',
    'capture.deleteQuestion':
        'Xóa bản thu này khỏi thiết bị này? Không thể hoàn tác việc này. Các tệp bạn đã lưu vẫn còn.',
    'capture.deleteDetails': '{date}, {time}, {duration}, {frames} khung',
    'capture.deleteAll': 'Xóa tất cả bản thu',
    'capture.deleteAllQuestion':
        'Xóa tất cả các bản thu này khỏi thiết bị này? Không thể hoàn tác việc này. Các tệp đã lưu vẫn còn, và bản thu đang được thu cũng vậy.',
    'capture.deleteAllDetails':
        'Số bản thu: {count}. Chưa lưu thành tệp, hoặc đã thay đổi từ lúc đó: {unsaved}.',
    'capture.deletingAll': 'Đang xóa các bản thu',
    'capture.notExported': 'Bạn chưa lưu nó thành tệp.',
    'capture.exportedPart': 'Bạn mới chỉ lưu tệp không có vị trí.',
    'capture.changedSinceExport':
        'Bạn chưa lưu nó thành tệp kể từ lần thay đổi cuối.',
    'capture.private':
        'Tệp có tất cả thông điệp của xe, các ghi chú của bạn, và có thể có cài đặt và firmware.',
};
