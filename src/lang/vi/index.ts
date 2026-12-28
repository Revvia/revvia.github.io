import { html } from 'fudgel';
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
    'about.html': html`
        <p>
            Revvia là ứng dụng miễn phí, mã nguồn mở, dùng để xem và thay đổi
            cài đặt của các bộ điều khiển động cơ Votol, và xem dữ liệu trực
            tiếp của chúng. Chúng có trong xe máy, xe tay ga, xe go-kart và các
            xe điện khác, chẳng hạn Sondors Metacycle. Các thay đổi chỉ nằm trên
            màn hình cho đến khi bạn lưu chúng thành tệp hoặc ghi chúng vào bộ
            điều khiển. Cài đặt sai có thể làm xe trở nên nguy hiểm hoặc làm
            hỏng xe. Có thể dùng ứng dụng dù cài vào máy hay không. Sau khi đã
            tải, nó cũng hoạt động khi ngoại tuyến.
        </p>
        <p>
            Bạn có đề xuất, báo lỗi, hoặc cách nào khác để phần mềm này tốt hơn?
            Hãy vào trang dự án trên
            <a href="https://github.com/Revvia/revvia.github.io/">GitHub</a> và
            tạo một issue. Bạn cũng có thể liên hệ trực tiếp với tác giả
            <a href="mailto:fidian@rumkin.com">qua email</a>.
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
    'connect.bluetoothUnsupported':
        'Trình duyệt này không có Bluetooth. Hãy dùng Chrome trên Android, hoặc Chrome hay Edge trên máy tính.',
    'connect.cable': 'Cáp USB',
    'connect.cableUnsupported':
        'Trình duyệt này không dùng được cáp USB. Hãy dùng Chrome trên Android, hoặc Chrome hay Edge trên máy tính.',
    'connect.choose':
        'Nếu trình duyệt hiện một danh sách, hãy chọn bộ chuyển đổi của bạn trong đó.',
    'connect.general':
        'Hãy nối bộ chuyển đổi với bộ điều khiển, bật xe, rồi chọn. Cáp USB dành cho bus CAN hoặc giắc nối tiếp, tùy loại cáp. Điện thoại có USB-C cần đầu chuyển USB-C sang USB-A (OTG) cho cáp. Bộ chuyển đổi Bluetooth chỉ dành cho những xe mà bạn có thể tiếp cận giắc nối tiếp của bộ điều khiển.',
    // Only on iPhones and iPads, when the browser has no Bluetooth
    'connect.iphoneHtml': html`
        <p>
            Trên iPhone hoặc iPad, một trong các ứng dụng sau có thể bổ sung
            Bluetooth. Ở đó chỉ bộ chuyển đổi Bluetooth hoạt động, cáp USB thì
            không. Chưa ai thử Revvia với các ứng dụng này. Vui lòng cho biết
            kết quả trên
            <a href="https://github.com/Revvia/revvia.github.io/issues"
                >GitHub</a
            >.
        </p>
        <ul>
            <li>
                <a href="https://apps.apple.com/us/app/id1492822055">Bluefy</a>,
                một trình duyệt riêng, miễn phí trên App Store: Chính sách quyền
                riêng tư của nó cho phép nó thu thập ID thiết bị, dữ liệu sử
                dụng và tên miền của các trang web. Vì là trình duyệt riêng, nó
                chỉ thấy những gì bạn mở trong đó.
            </li>
            <li>
                <a href="https://apps.apple.com/us/app/id6761301368">beacio</a>,
                một tiện ích mở rộng cho Safari, miễn phí trên App Store: Nó cho
                nhà sản xuất của nó biết những trang web nào dùng Bluetooth, kèm
                địa chỉ IP của bạn và một ID, và bạn không thể tắt điều đó. Hãy
                chỉ cho phép nó với Revvia, không phải với mọi trang web.
            </li>
        </ul>
        <p>
            Cả hai đều của các công ty khác. Chúng có thể đọc những gì Revvia
            lưu và thay đổi những gì nó gửi. Cài đặt và chuyến đi được lưu trong
            trình duyệt này không có trong trình duyệt kia. Hãy thử đọc cài đặt
            trước khi bạn ghi bất kỳ cài đặt nào.
        </p>
    `,
    'connect.metacycle':
        'Sondors Metacycle: hãy dùng cáp USB màu xanh dương có một vòng băng keo đen (CAN). Đầu cắm màu xanh dương của nó cắm vào điện thoại hoặc máy tính của bạn. Các dây của nó cần một đầu cắm USB thứ hai cho cổng trong ngăn chứa đồ, xem bên dưới. Bộ chuyển đổi Bluetooth thông dụng không hoạt động trên cổng đó.',
    'connect.otherCable': 'Thử cách USB khác',
    'connect.otherCableHelp':
        'Trình duyệt có hai cách để dùng cáp USB. Cách nào hoạt động tùy thuộc vào cáp và thiết bị.',
    'connect.show': 'Xem cài đặt và dữ liệu trực tiếp',
    'connect.title': 'Kết nối',
    'connect.wiring': 'Nối bộ chuyển đổi như thế nào?',
    'connect.wiringBluetooth':
        'Vì sao bộ chuyển đổi Bluetooth thông dụng không hoạt động',
    'connect.wiringGuides':
        'Cả hai trang đều nằm trên trang web Metacyclopedia. Cổng USB có bus CAN, còn bộ chuyển đổi Bluetooth thông dụng chỉ có kết nối nối tiếp.',
    'connect.wiringCable': 'Cách đấu dây cáp USB màu xanh dương',
    'connect.wiringHelp':
        'Một cáp hoặc bộ chuyển đổi chỉ phù hợp với bus CAN hoặc với giắc nối tiếp của bộ điều khiển, không phải cả hai. Chúng nằm ở đâu tùy thuộc vào xe, vì vậy hãy xem sơ đồ đấu dây của xe. Đôi khi đầu cắm vừa, và đôi khi bạn cần tự làm cáp.',
    'connect.wiringMetacycle':
        'Cổng USB nằm trong ngăn chứa đồ, nơi bạn có thể sạc điện thoại. Đầu cắm màu xanh dương của cáp có vòng băng keo đen không cắm vào đó. Nó cắm vào điện thoại hoặc máy tính của bạn. Cổng đó cần một đầu cắm thứ hai, từ một cáp dữ liệu USB có đầu cắm USB-A: cắt bỏ đầu kia của cáp, và chỉ nối hai dây dữ liệu của nó với cáp màu xanh dương như trong hướng dẫn bên dưới. Hãy giữ dây đỏ và dây đen tách rời nhau và được cách điện. Đầu cắm thứ hai này chỉ cắm vào cổng USB của Metacycle, không bao giờ cắm vào máy tính, điện thoại hoặc bộ sạc.',
    'connect.wiringPort':
        'Nó không thể hoạt động khi chỉ có hai dây đi đến cổng USB của chiếc Metacycle của bạn, vì đó là các dây nguồn. Cần có bốn dây.',
    'connect.wiringSafety':
        'Hãy tắt xe trước, và chỉ làm cáp khi chúng không được cắm vào bất cứ thứ gì. Các dây và đầu cắm khác của xe có điện áp nguy hiểm: 48 đến 96 V, cao hơn khi pin đầy, và cả khi xe đã tắt. Đừng chạm vào hoặc rút chúng.',
    'connect.wiringTitle': 'Sondors Metacycle',
    'connect.which': 'Tôi có bộ chuyển đổi nào?',
    'adapter.bluetooth': 'Bộ chuyển đổi Bluetooth',
    'adapter.bluetoothAlt': 'Hộp nhỏ có đầu cắm',
    'adapter.bluetoothHtml': html`
        <p>Vỏ màu đen hoặc trắng. Hãy dùng "Bộ chuyển đổi Bluetooth".</p>
        <p>
            Nó nối với giắc nối tiếp của bộ điều khiển và không có bus CAN. Vì
            vậy nó không hoạt động trên cổng USB của Sondors Metacycle.
        </p>
    `,
    'adapter.can': 'Cáp USB sang CAN',
    'adapter.canAlt':
        'Đầu cắm USB màu xanh dương có băng keo đen và một sợi cáp',
    'adapter.canHtml': html`
        <p>
            Màu xanh dương trong mờ, có một vòng băng keo điện màu đen. Hãy dùng
            "Cáp USB".
        </p>
        <p>
            Đã xác nhận với EM200-2SP. Có lẽ cũng hoạt động với EM50-4, EM80GTSP
            (có CAN), EM100SP, EM150-2SP, EM260SP, SV120 (có CAN).
        </p>
    `,
    'adapter.blue': 'Cáp USB sang nối tiếp màu xanh dương, không có băng keo',
    'adapter.blueAlt': 'Đầu cắm USB màu xanh dương có một sợi cáp',
    'adapter.blueHtml': html`
        <p>
            Chưa được hỗ trợ, nhưng bạn có thể thử "Cáp USB". Nó không có bus
            CAN.
        </p>
        <p>
            Dành cho EM25P, EM30SP, EM50SP LIN, EM50-4 (không có CAN), EM50-6,
            EM80GTSP (không có CAN), SV120 (không có CAN).
        </p>
    `,
    'adapter.black': 'Cáp cũ hơn, bọc băng keo đen',
    'adapter.blackAlt': 'Đầu cắm USB bọc băng keo đen có một sợi cáp',
    'adapter.blackHtml': html`
        <p>
            Chưa được hỗ trợ, nhưng bạn có thể thử "Cáp USB". Có lẽ nó có bus
            CAN.
        </p>
        <p>
            Dành cho EM50 (EM50S), EM100 (EM100S), EM100-4P, EM150 (EM150SP),
            EM200 (EM200SP).
        </p>
    `,

    // Install
    'installPwa.action': 'Cài ứng dụng',
    'installPwa.message': 'Thêm vào màn hình chính',

    // Choosing a language. The languages have their own names.
    'language.auto': 'Giống trình duyệt ({name})',
    'language.failed':
        'Không thể tải ngôn ngữ này. Hãy kiểm tra kết nối internet và thử lại.',
    'language.helpHtml': html`
        <p>
            Tất cả các ngôn ngữ trừ tiếng Anh đều được dịch với sự trợ giúp của
            máy, và chưa có người bản ngữ nào kiểm tra. Nếu nghi ngờ, hãy so
            sánh với bản tiếng Anh. Vui lòng báo lỗi dịch trên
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

    // Settings
    'settings.colors': 'Màu sắc',
    'settings.colors.dark': 'Tối',
    'settings.colors.light': 'Sáng',
    'settings.colors.system': 'Tự động',
    'settings.colorsHelp':
        '"Tự động" theo điện thoại hoặc máy tính. "Sáng" dễ đọc hơn dưới nắng.',
    'settings.speed': 'Tốc độ và quãng đường',
    'settings.speedHelp':
        'Dành cho tốc độ GPS và các chuyến đi, với km, m và kg, hoặc dặm, feet và pound.',
    'settings.temperature': 'Nhiệt độ',
    'settings.temperatureHelp':
        'Dành cho dữ liệu trực tiếp, biểu đồ, giới hạn và dữ liệu trực tiếp đã lưu. Tệp cài đặt luôn dùng °C, giống như trong phần mềm gốc.',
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
        'Bản cập nhật chờ cho đến khi việc thu hoặc ghi lại kết thúc.',
    'updatePwa.waiting.writing':
        'Bản cập nhật chờ cho đến khi cài đặt được ghi vào bộ điều khiển.',

    // Welcome page
    'welcome.accept': 'Tôi đồng ý với các điều khoản này',
    'welcome.acceptUnsupported': 'Tôi đồng ý, tiếp tục mà không kết nối',
    'welcome.moreHtml': html`
        <p>
            Revvia không được Votol tài trợ hay chứng thực. Vui lòng gửi báo lỗi
            và đề xuất đến
            <a href="https://github.com/Revvia/revvia.github.io/"
                >trang GitHub</a
            >
            hoặc cho <a href="mailto:fidian@rumkin.com">tác giả</a>.
        </p>
    `,
    'welcome.summary':
        'Xem và thay đổi cài đặt của bộ điều khiển động cơ Votol trong xe điện của bạn, chẳng hạn xe máy, xe tay ga hoặc xe go-kart. Ứng dụng cũng hiển thị dữ liệu trực tiếp. Bạn có thể lưu cài đặt thành tệp, hoặc ghi chúng vào bộ điều khiển. Ứng dụng không bao giờ ghi gì trừ khi bạn yêu cầu và xác nhận. Cài đặt sai có thể làm xe trở nên nguy hiểm hoặc làm hỏng xe.',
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
        'Trình duyệt này không có USB và không có Bluetooth cho trang web, nên không thể kết nối với bộ điều khiển. Bạn vẫn có thể mở một tệp cài đặt và đọc xem các cài đặt có tác dụng gì. Để kết nối, hãy dùng Chrome trên Android, hoặc Chrome hay Edge trên máy tính.',
};
