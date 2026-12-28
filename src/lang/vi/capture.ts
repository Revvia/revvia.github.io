import type { LanguageData } from '../../i18n/languages';

// The Vietnamese texts of en-us-capture.ts, in the same order
export const viCapture: LanguageData = {
    'capture.title': 'Thu dữ liệu CAN',

    // Choices
    'capture.adapter': 'Bộ chuyển đổi',
    'capture.source.bluetooth': 'Bộ chuyển đổi Bluetooth CAN',
    'capture.source.usb': 'Bộ chuyển đổi USB CAN có candleLight',
    'capture.source.usbSerial': 'Bộ chuyển đổi USB CAN dạng cổng nối tiếp',
    'capture.bitRate': 'Tốc độ của bus CAN',
    'capture.kbit': '{count} kbit/s',

    // Recording
    'capture.start': 'Bắt đầu thu',
    'capture.stop': 'Dừng thu',
    'capture.connecting': 'Đang kết nối với bộ chuyển đổi',
    'capture.questionParked': 'Xe đang đỗ, và vẫn đỗ trong khi thu.',
    'capture.questionAgree': 'Thu bằng bộ chuyển đổi này',
    // In the bar below every page, so these are short
    'capture.bar.recording': 'Đang thu CAN',
    'capture.bar.stopping': 'Đang lấy các khung cuối',
    'capture.bar.disconnected': 'Mất kết nối bộ chuyển đổi',
    'capture.bar.errors': 'Chỉ có lỗi, sai tốc độ?',
    'capture.bar.quiet': 'Không nhận được gì',
    'capture.bar.wrongSpeed': 'Không nhận được gì. Hãy dừng nếu xe đang bật',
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
    'capture.missingUnknown': '{count}, có thể nhiều hơn',
    'capture.busErrors':
        'Chỉ nhận được lỗi. Nhiều khả năng là sai tốc độ. Hãy dừng lại, và thử tốc độ khác.',
    'capture.warning.damaged':
        'Không đọc được một số thông điệp của bộ chuyển đổi, nên có thể thiếu khung.',

    // Marks
    'capture.mark': 'Đánh dấu',
    'capture.markKey': 'Alt+M',
    'capture.marks': 'Các dấu',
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

    // Guided steps
    'capture.steps': 'Các bước hướng dẫn',
    'capture.step.quiet': 'Một phút yên lặng',
    'capture.step.actions': 'Phanh, chế độ và pin',
    'capture.quickMark.brake': 'Phanh',
    'capture.quickMark.mode': 'Đã đổi chế độ',
    'capture.quickMark.battery': 'Mức pin',
    'capture.step.settings': 'Đọc cài đặt',
    'capture.step.live': 'Dữ liệu trực tiếp',
    'capture.step.program': 'Chương trình khác',
    'capture.stepStartButton': 'Bắt đầu',
    'capture.stepEndButton': 'Kết thúc',
    'capture.stepRunning': 'Đang chạy',
    'capture.stepLeft': 'Số giây còn lại: {count}',
    'capture.stepConnect': 'Kết nối bộ điều khiển',
    'capture.stepDisconnect': 'Ngắt kết nối bộ điều khiển',
    'capture.notQuiet':
        'Bộ điều khiển đang được kết nối, nên không yên lặng. Hãy ngắt kết nối nó trước.',

    // The recording that just ended
    'capture.result.stored': 'Đã lưu bản thu: {duration}, {frames} khung',
    'capture.result.short':
        'Việc thu kết thúc quá sớm. Đã lưu: {duration}, {frames} khung',
    'capture.result.empty': 'Không nhận được gì, nên bản thu này trống.',
    'capture.emptyHelp':
        'Hãy kiểm tra xem xe đã bật và các dây đã được nối chưa, hoặc thử tốc độ khác.',
    'capture.notesFirst':
        'Hãy viết điều đã xảy ra ở từng dấu bên dưới, rồi lưu tệp.',
    'capture.another': 'Thu bản khác',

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
    'capture.unfinishedUsb':
        'Nếu bộ chuyển đổi USB CAN vẫn còn cắm, hãy rút nó khỏi máy tính ngay. Nó có thể vẫn hoạt động trên bus CAN ngay cả khi không có Revvia.',
    'capture.keep': 'Giữ lại',
    'capture.save': 'Lưu tệp',
    'capture.saving': 'Đang chuẩn bị tệp: {percent} %',
    'capture.saveFailed': 'Không thể chuẩn bị tệp.',
    'capture.showMarks': 'Dấu và ghi chú',
    'capture.delete': 'Xóa',
    'capture.deleteQuestion':
        'Xóa bản thu này khỏi thiết bị này? Không thể hoàn tác việc này. Các tệp bạn đã lưu vẫn còn.',
    'capture.deleteDetails': '{date}, {time}, {duration}, {frames} khung',
    'capture.notExported': 'Bạn chưa lưu nó thành tệp.',
    'capture.changedSinceExport':
        'Bạn chưa lưu nó thành tệp kể từ lần thay đổi cuối.',

    // Help
};
