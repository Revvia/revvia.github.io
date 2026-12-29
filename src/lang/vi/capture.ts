import { html } from 'fudgel';
import type { LanguageData } from '../../i18n/languages';

// The Vietnamese texts of en-us-capture.ts, in the same order
export const viCapture: LanguageData = {
    'capture.title': 'Thu dữ liệu CAN',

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
    'capture.bitRateHelp': 'Hãy bắt đầu với 250.',
    'capture.safetyHtml': html`
        <p>
            ⚠ Không bao giờ cắm hoặc khởi động lại bộ chuyển đổi khi đang lái
            xe. Hãy tắt điện trở đầu cuối của nó (120 ohm).
        </p>
    `,

    // Recording
    'capture.start': 'Bắt đầu thu',
    'capture.stop': 'Dừng thu',
    'capture.connecting': 'Đang kết nối với bộ chuyển đổi',
    'capture.connectingHelp':
        'Hãy chọn bộ chuyển đổi của bạn trong danh sách. Nếu điện thoại hỏi có ghép đôi không, hãy cho phép.',
    'capture.question': 'Bộ chuyển đổi này có thể gây nhiễu cho xe',
    'capture.questionHtml': html`
        <p>
            Nó xác nhận các thông điệp của thiết bị khác. Khi sai tốc độ, nó gây
            nhiễu bus CAN: các bộ phận của xe có thể báo lỗi, hoặc ngừng hoạt
            động cho đến khi tắt xe rồi bật lại. Một bộ chuyển đổi kém cũng có
            thể gây ra điều đó khi đúng tốc độ.
        </p>
        <p>
            Nếu xe hiện lỗi, hãy dừng thu, rút bộ chuyển đổi khỏi máy tính, và
            tắt xe rồi bật lại. Cũng hãy rút nó nếu trang này bị treo hoặc bị
            tải lại, hoặc bộ chuyển đổi không còn trả lời. Nó có thể vẫn hoạt
            động khi không có Revvia.
        </p>
        <p>Nó chưa hoạt động. Nếu bạn không chắc, hãy hủy.</p>
    `,
    'capture.questionParked': 'Xe đang đỗ, và vẫn đỗ trong khi thu.',
    'capture.questionSpeed':
        'Tôi đã tra cứu: bus CAN của xe này có tốc độ {count} kbit/s.',
    'capture.questionAgree': 'Thu bằng bộ chuyển đổi này',
    'capture.stopping':
        'Đang lưu các khung cuối. Việc này có thể mất vài giây.',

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
    'capture.neverReceived':
        'Không nhận được gì. Xe đã bật chưa? CAN H và CAN L đã được nối, và không bị đảo chứ? Nếu tất cả đều đúng, hãy thử tốc độ khác.',
    'capture.neverReceivedSpeed':
        'Không nhận được gì. Điều đó là bình thường khi xe đang tắt. Nếu xe đang bật, hãy dừng ngay và rút bộ chuyển đổi khỏi máy tính: nhiều khả năng là sai tốc độ, và nó gây nhiễu bus CAN. Đừng thử các tốc độ khác. Trước tiên hãy kiểm tra CAN H và CAN L.',
    'capture.nothingNow':
        'Hiện không nhận được gì. Nếu xe đang bật, hãy dừng lại, cắm lại bộ chuyển đổi khi xe đang đỗ, và bắt đầu một bản thu khác.',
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
        'Nhấn "Đánh dấu" khi có gì đó xảy ra, chẳng hạn khi bạn bóp phanh.',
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
    'capture.stepHelp.quiet':
        'Ngắt kết nối Revvia khỏi bộ điều khiển. Để xe bật và đỗ, và không chạm vào gì trong một phút.',
    'capture.step.actions': 'Phanh, chế độ và pin',
    'capture.stepHelp.actions':
        'Mỗi lần một việc: nhấn nút của việc đó đúng lúc ấy, rồi chờ vài giây. Bóp giữ phanh một lúc. Viết mức pin vào ghi chú.',
    'capture.quickMark.brake': 'Phanh',
    'capture.quickMark.mode': 'Đã đổi chế độ',
    'capture.quickMark.battery': 'Mức pin',
    'capture.step.settings': 'Đọc cài đặt',
    'capture.stepHelp.settings':
        'Đọc lại cài đặt. Cần bộ điều khiển được nối bằng bộ chuyển đổi riêng của nó.',
    'capture.step.live': 'Dữ liệu trực tiếp',
    'capture.stepHelp.live':
        'Đọc dữ liệu trực tiếp trong một phút, để so sánh các giá trị đã biết. Cần bộ điều khiển được nối bằng bộ chuyển đổi riêng của nó.',
    'capture.step.program': 'Chương trình khác',
    'capture.stepHelp.program':
        'Chẳng hạn nạp firmware. Bắt đầu ngay trước việc đó, và kết thúc khi việc đó xong.',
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
    'capture.emptyHelpSpeed':
        'Hãy rút bộ chuyển đổi khỏi máy tính, sau đó kiểm tra các dây và xem xe đã bật chưa. Đừng thử các tốc độ khác với bộ chuyển đổi này: sai tốc độ sẽ gây nhiễu bus CAN. Nếu bây giờ có gì đó trên xe không hoạt động, hãy tắt xe rồi bật lại.',
    'capture.notesFirst':
        'Hãy viết điều đã xảy ra ở từng dấu bên dưới, rồi lưu tệp.',
    'capture.share':
        'Để giúp đỡ, hãy lưu tệp và gửi cho tác giả (xem Giới thiệu).',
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
    'capture.unfinished':
        'Bản thu từ {date}, {time} bị ngắt giữa chừng. Nó được lưu cho đến {end}.',
    'capture.unfinishedUsb':
        'Nếu bộ chuyển đổi USB CAN vẫn còn cắm, hãy rút nó khỏi máy tính ngay. Nó có thể vẫn hoạt động trên bus CAN ngay cả khi không có Revvia.',
    'capture.keep': 'Giữ lại',
    'capture.save': 'Lưu tệp',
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
    'capture.changedSinceExport':
        'Bạn chưa lưu nó thành tệp kể từ lần thay đổi cuối.',

    // Help
    'capture.private':
        'Trước khi bạn chia sẻ tệp: tệp có tất cả thông điệp của xe, các ghi chú của bạn, có thể có cài đặt, và nếu đã thu một lần nạp firmware thì có cả firmware.',
};
