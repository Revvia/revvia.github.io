import type { LanguageData } from '../../i18n/languages';
import { viCapture } from './capture';
import { viController } from './controller';
import { viRide } from './ride';

export { terms } from './terms';

// The Vietnamese texts of en-us.ts, in the same order
export const strings: LanguageData = {
    ...viCapture,
    ...viController,
    ...viRide,

    // About page
    'about.build': 'Dựng {date} với Node.js {node} ({system})',
    'about.changes': 'Thay đổi trong phiên bản này',
    'about.copied': 'Đã sao chép phiên bản',
    'about.copy': 'Sao chép phiên bản',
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

    // Settings
    'settings.colors': 'Màu sắc',
    'settings.colors.dark': 'Tối',
    'settings.colors.light': 'Sáng',
    'settings.colors.system': 'Tự động',
    'settings.speed': 'Tốc độ và quãng đường',
    'settings.temperature': 'Nhiệt độ',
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
    'updatePwa.waiting.recording':
        'Bản cập nhật chờ cho đến khi việc thu kết thúc.',

    // Welcome page
    'welcome.accept': 'Tôi đồng ý với các điều khoản này',
    'welcome.acceptUnsupported': 'Tôi đồng ý, tiếp tục mà không kết nối',
    'welcome.terms': 'Điều khoản sử dụng',
    // Above the terms in other languages
    'welcome.termsEnglish': 'Hiện các điều khoản chỉ có bằng tiếng Anh.',
    'welcome.termsOriginal': 'Đây là bản tiếng Anh, là bản có hiệu lực.',
    'welcome.termsShowEnglish': 'Xem điều khoản tiếng Anh',
    'welcome.termsShowTranslation': 'Xem bản dịch',
    'welcome.termsTranslated':
        'Đây là bản dịch được thực hiện với sự trợ giúp của máy. Nếu khác với bản tiếng Anh, bản tiếng Anh có hiệu lực.',
    'welcome.title': 'Chào mừng bạn đến với Revvia',
};
