import { html } from 'fudgel';
import type { LanguageData } from '../../i18n/languages';
import { viAdapter } from './adapter';
import { viCapture } from './capture';
import { viController } from './controller';
import { viRide } from './ride';

export { terms } from './terms';

// The Vietnamese texts of en-us.ts, in the same order
export const strings: LanguageData = {
    ...viAdapter,
    ...viCapture,
    ...viController,
    ...viRide,

    // About page
    'about.build': 'Dựng {date} với Node.js {node} ({system})',
    'about.changes': 'Thay đổi trong phiên bản này',
    'about.copied': 'Đã sao chép phiên bản',
    'about.copy': 'Sao chép phiên bản',
    'about.html': html`
        <p>
            Ứng dụng miễn phí, mã nguồn mở dành cho bộ điều khiển động cơ Votol.
            Hoạt động ngoại tuyến sau khi đã tải. Cài đặt sai có thể làm xe trở
            nên nguy hiểm hoặc làm hỏng xe.
        </p>
        <p>
            Đề xuất và báo lỗi:
            <a href="https://github.com/Revvia/revvia.github.io/">GitHub</a>
            hoặc <a href="mailto:fidian@rumkin.com">email cho tác giả</a>.
        </p>
    `,
    'about.notCopied': 'Trình duyệt không cho phép sao chép',
    'about.title': 'Giới thiệu',
    'about.version': 'Phiên bản {version}',

    // Application-related and global strings
    'app.pageTitle': '{page} - Revvia',
    'app.subtitle': ' - Cài đặt và dữ liệu trực tiếp của bộ điều khiển Votol',
    'app.title': 'Revvia',

    // Connection page
    'connect.bluetooth': 'Bộ chuyển đổi Bluetooth',
    // Only on iPhones and iPads, when the browser has no Bluetooth
    'connect.bluetoothUnsupported': 'Trình duyệt này không có Bluetooth.',
    'connect.cable': 'Bộ chuyển đổi USB',
    'connect.cableUnsupported':
        'Trình duyệt này không dùng được bộ chuyển đổi USB.',
    'connect.choose': 'Hãy chọn bộ chuyển đổi của bạn trong danh sách.',
    'connect.iphone':
        'Một ứng dụng bổ sung có thể thêm Bluetooth cho iPhone hoặc iPad. Ứng dụng đó có thể đọc và thay đổi những gì Revvia gửi.',
    'connect.otherCable': 'Thử cách USB khác',
    'connect.show': 'Xem cài đặt và dữ liệu trực tiếp',
    'connect.title': 'Kết nối',

    // Install
    'installPwa.action': 'Cài ứng dụng',
    'installPwa.message': 'Thêm vào màn hình chính',

    // Choosing a language. The languages have their own names.
    'language.auto': 'Giống trình duyệt ({name})',
    'language.failed':
        'Không thể tải ngôn ngữ này. Hãy kiểm tra kết nối internet và thử lại.',
    'language.helpHtml': html`
        <p>
            Tất cả các ngôn ngữ trừ tiếng Anh đều do máy dịch, và chưa được
            người bản ngữ kiểm tra. Nếu nghi ngờ, hãy so sánh với bản tiếng Anh.
            Vui lòng báo lỗi dịch trên
            <a href="https://github.com/Revvia/revvia.github.io/issues"
                >GitHub</a
            >
            hoặc <a href="mailto:fidian@rumkin.com">cho tác giả</a>.
        </p>
    `,
    'language.loading': 'Đang tải ngôn ngữ ...',
    'language.title': 'Ngôn ngữ',

    // Menu - Navigation between pages
    'menu.about': 'Giới thiệu',
    'menu.capture': 'Thu CAN',
    'menu.connect': 'Kết nối',
    'menu.controller': 'Bộ điều khiển',
    'menu.ride': 'Chuyến đi',
    'menu.settings': 'Tùy chọn ứng dụng',
    'menu.title': 'Menu',
    'settings.afterWriting': 'Sau khi ghi cài đặt',
    'settings.afterWriting.ask': 'Để tôi quyết định',
    'settings.afterWriting.restart': 'Khởi động lại và kiểm tra',
    'settings.afterWritingHelp':
        'Việc khởi động lại cho biết bộ điều khiển có giữ cài đặt hay không. Sau một số lần ghi, bạn luôn phải tự tắt xe rồi bật lại.',

    // Settings
    'settings.colors': 'Màu sắc',
    'settings.colors.dark': 'Tối',
    'settings.colors.light': 'Sáng',
    'settings.colors.system': 'Tự động',
    'settings.restartProof': 'Yêu cầu bằng chứng khởi động lại',
    'settings.restartProofHelp':
        'Một số bộ điều khiển không bao giờ cho thấy rằng chúng đã khởi động lại. Khi mục này tắt, chỉ cần cài đặt khớp là đủ, kể cả khi bộ điều khiển có thể đã không lưu chúng.',
    'settings.speed': 'Tốc độ và quãng đường',
    'settings.temperature': 'Nhiệt độ',
    'settings.temperatureHelp': 'Tệp cài đặt luôn dùng °C.',
    'settings.title': 'Tùy chọn ứng dụng',

    // Services
    'service.wakeLock.released': 'Cho phép màn hình tắt',
    'service.wakeLock.obtained': 'Giữ màn hình bật',

    // Update
    'updatePwa.message': 'Có bản cập nhật!',
    'updatePwa.reload': 'Tải lại ngay',
    'updatePwa.skip': 'Lần mở sau',
    'updatePwa.waiting.edits':
        'Bản cập nhật chờ cho đến khi không còn cài đặt nào đã thay đổi.',
    'updatePwa.waiting.firmware':
        'Bản cập nhật chờ cho đến khi firmware được nạp xong.',
    'updatePwa.waiting.installing':
        'Bản cập nhật chờ cho đến khi firmware được nạp xong.',
    'updatePwa.waiting.recording':
        'Bản cập nhật chờ cho đến khi việc thu kết thúc.',
    'updatePwa.waiting.writing':
        'Bản cập nhật chờ cho đến khi cài đặt được ghi xong.',

    // Welcome page
    'welcome.accept': 'Tôi đồng ý với các điều khoản này',
    'welcome.acceptUnsupported': 'Tôi đồng ý, tiếp tục mà không kết nối',
    'welcome.moreHtml': html`
        <p>Revvia không được Votol tài trợ hay chứng thực.</p>
    `,
    'welcome.summary':
        'Dữ liệu trực tiếp và cài đặt của bộ điều khiển động cơ Votol. Không có gì được ghi vào bộ điều khiển trừ khi bạn xác nhận. Cài đặt sai có thể làm xe trở nên nguy hiểm hoặc làm hỏng xe.',
    'welcome.terms': 'Điều khoản sử dụng',
    // Above the terms in other languages
    'welcome.termsEnglish': 'Hiện các điều khoản chỉ có bằng tiếng Anh.',
    'welcome.termsOriginal': 'Đây là bản tiếng Anh, là bản có hiệu lực.',
    'welcome.termsShowEnglish': 'Xem điều khoản tiếng Anh',
    'welcome.termsShowTranslation': 'Xem bản dịch',
    'welcome.termsTranslated':
        'Đây là bản dịch được thực hiện với sự trợ giúp của máy. Nếu khác với bản tiếng Anh, bản tiếng Anh có hiệu lực.',
    'welcome.title': 'Chào mừng bạn đến với Revvia',
    'welcome.unsupported':
        'Trình duyệt này không thể kết nối với bộ điều khiển. Hãy dùng Chrome hoặc Edge trên máy tính, hoặc Chrome trên Android. Bạn vẫn có thể mở một tệp cài đặt ở đây.',
};
