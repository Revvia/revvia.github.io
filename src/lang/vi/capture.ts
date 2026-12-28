import { html } from 'fudgel';
import type { LanguageData } from '../../i18n/languages';

// The Vietnamese texts of en-us-capture.ts, in the same order
export const viCapture: LanguageData = {
    'capture.title': 'Thu dữ liệu CAN',
    'capture.intro':
        'Thu các thông điệp trên bus CAN của xe vào một tệp, để tìm hiểu ý nghĩa của chúng. Việc này cần một bộ chuyển đổi thứ hai để nghe. Bộ điều khiển có thể được kết nối bằng cáp riêng của nó cùng lúc, nhưng không bắt buộc.',
    'capture.notReport':
        'Nếu gặp sự cố với Revvia, thay vào đó hãy dùng báo cáo sự cố trong tab Tệp của trang bộ điều khiển.',

    // Choices
    'capture.adapter': 'Bộ chuyển đổi',
    'capture.source.bluetooth': 'Bộ chuyển đổi Bluetooth CAN',
    'capture.source.usb': 'Bộ chuyển đổi USB CAN có candleLight',
    'capture.source.usbSerial': 'Bộ chuyển đổi USB CAN dạng cổng nối tiếp',
    'capture.sourceHelp.bluetooth':
        'Bộ chuyển đổi tự làm có phần mềm Revvia Adapter, tên là "BLE Adapter". Lần đầu, hãy giữ nút lớn của nó trong 3 giây cho đến khi nó nháy màu xanh lơ. Sau đó bắt đầu trong vòng 60 giây và cho phép ghép đôi. Bộ chuyển đổi Bluetooth thông dụng cho giắc nối tiếp không hoạt động ở đây.',
    'capture.sourceHelp.usb':
        'Bộ chuyển đổi có phần mềm candleLight (gs_usb), trên máy tính. Nếu bộ của bạn không có trong danh sách mà trình duyệt hiện ra, hãy đóng danh sách và chọn loại dạng cổng nối tiếp. Cáp USB màu xanh dương dành cho bộ điều khiển không hoạt động ở đây.',
    'capture.sourceHelp.usbSerial':
        'Một CANable 2 hiện ra như một cổng nối tiếp, trên máy tính. Phần mềm thường được bán kèm theo nó không chỉ nghe. Nó xác nhận các thông điệp của thiết bị khác. Nếu bộ của bạn có phần mềm này, Revvia hỏi bạn trước khi bắt đầu. Với phần mềm CANable 2.5, nó chỉ nghe. Xem "Phần mềm cho CANable 2" bên dưới. Nếu bộ của bạn không có trong danh sách mà trình duyệt hiện ra, hãy đóng danh sách và chọn loại có candleLight. Cáp USB màu xanh dương dành cho bộ điều khiển không hoạt động ở đây.',
    'capture.unsupported.bluetooth':
        'Trình duyệt này không có Bluetooth. Hãy dùng Chrome trên Android hoặc Chrome hay Edge trên máy tính.',
    'capture.unsupported.usb':
        'Trình duyệt này không dùng được thiết bị USB. Hãy dùng Chrome hoặc Edge trên máy tính.',
    'capture.unsupported.usbSerial':
        'Trình duyệt này không dùng được cổng nối tiếp. Hãy dùng Chrome hoặc Edge trên máy tính.',
    'capture.bitRate': 'Tốc độ của bus CAN',
    'capture.kbit': '{count} kbit/s',
    'capture.bitRateHelp':
        'Hãy bắt đầu với 250. Ví dụ, các chủ xe Sondors Metacycle cho biết là 250.',
    'capture.safety': 'Trước khi kết nối',
    'capture.safetyHtml': html`
        <ul>
            <li>
                Chỉ kết nối bộ chuyển đổi khi xe đang đỗ. Không bao giờ cắm hoặc
                khởi động lại nó khi đang đi.
            </li>
            <li>
                Hãy tắt điện trở đầu cuối của bộ chuyển đổi (120 ohm, thường là
                một công tắc nhỏ hoặc jumper). Xe đã có điện trở riêng.
            </li>
            <li>
                Revvia không bao giờ gửi thông điệp nào lên bus CAN bằng bộ
                chuyển đổi. Bộ chuyển đổi chỉ nghe, với một ngoại lệ: CANable 2
                có phần mềm thường được bán kèm cũng xác nhận các thông điệp của
                thiết bị khác. Revvia nhận ra điều đó và hỏi bạn trước. Bộ
                chuyển đổi Bluetooth phải xác nhận rằng nó chỉ nghe, nếu không
                Revvia không bắt đầu. Bất kỳ bộ chuyển đổi USB nào khác dạng
                cổng nối tiếp cũng phải cho biết như vậy, nhưng Revvia không thể
                kiểm tra phần cứng của nó. Bộ có candleLight luôn được ra lệnh
                chỉ nghe, nhưng nó không thể xác nhận rằng nó làm vậy.
            </li>
        </ul>
    `,

    // Recording
    'capture.start': 'Bắt đầu thu',
    'capture.stop': 'Dừng thu',
    'capture.connecting': 'Đang kết nối với bộ chuyển đổi',
    'capture.connectingHelp':
        'Nếu trình duyệt hiện một danh sách, hãy chọn bộ chuyển đổi của bạn trong đó. Nếu điện thoại hỏi có ghép đôi không, hãy cho phép.',
    'capture.question': 'Bộ chuyển đổi này không chỉ nghe',
    'capture.questionHtml': html`
        <p>
            Phần mềm của bộ chuyển đổi này bỏ qua lệnh chỉ nghe. Nó xác nhận các
            thông điệp trên bus CAN, giống như mọi thiết bị khác ở đó. Nó không
            gửi thông điệp nào của riêng mình, và Revvia không gửi thông điệp
            nào bằng nó.
        </p>
        <p>
            Khi sai tốc độ, nó gây nhiễu bus CAN của xe. Khi đó các bộ phận của
            xe có thể báo lỗi, hoặc ngừng hoạt động cho đến khi tắt xe rồi bật
            lại. Xung nhịp của nó không thật chính xác, nên nó cũng có thể gây
            nhiễu các thông điệp ở tốc độ đúng. Với một bộ chuyển đổi kém, điều
            đó có thể xảy ra lặp đi lặp lại.
        </p>
        <p>
            Nếu xe báo lỗi, hãy dừng thu, rút bộ chuyển đổi khỏi máy tính, và
            tắt xe rồi bật lại. Cũng hãy rút bộ chuyển đổi nếu trang này bị sập
            hoặc được tải lại, hoặc nếu bộ chuyển đổi không còn trả lời. Nó có
            thể tiếp tục hoạt động trên bus CAN ngay cả khi không có Revvia.
        </p>
        <p>
            Bộ chuyển đổi chưa hoạt động trên bus CAN. Nếu bạn không chắc, hãy
            hủy. Với phần mềm khác, nó chỉ nghe. Việc đó là tùy chọn, xem "Phần
            mềm cho CANable 2" trên trang này.
        </p>
    `,
    'capture.questionParked': 'Xe đang đỗ, và vẫn đỗ trong khi thu.',
    'capture.questionSpeed':
        '{count} kbit/s là tốc độ đúng cho bus CAN của chiếc xe này.',
    'capture.questionAgree': 'Thu bằng bộ chuyển đổi này',
    'capture.stopping':
        'Đang lấy các khung cuối từ bộ chuyển đổi và lưu chúng. Việc này có thể mất vài giây.',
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
        'Không nhận được gì. Xe đã bật chưa? CAN H và CAN L đã được nối, và không bị đảo chứ? Nếu những điều đó đều đúng, hãy thử tốc độ khác.',
    'capture.neverReceivedSpeed':
        'Không nhận được gì. Điều này là bình thường khi xe vẫn đang tắt. Nếu xe đang bật mà vẫn không có gì đến, hãy dừng ngay và rút bộ chuyển đổi khỏi máy tính. Nhiều khả năng là sai tốc độ, và khi đó bộ chuyển đổi này gây nhiễu bus CAN. Nó không thể báo điều đó. Đừng thử các tốc độ khác với nó. Trước khi thu lần khác, hãy kiểm tra để chắc chắn rằng CAN H và CAN L đã được nối và không bị đảo.',
    'capture.nothingNow':
        'Hiện không nhận được gì. Xe còn bật không? Nếu còn, hãy dừng lại, cắm lại bộ chuyển đổi khi xe đang đỗ, và bắt đầu một bản thu khác.',
    'capture.busErrors':
        'Chỉ nhận được lỗi. Nhiều khả năng là sai tốc độ. Hãy dừng lại, và thử tốc độ khác.',
    'capture.interrupted':
        'Bộ chuyển đổi bị mất kết nối. Đang thử kết nối lại. Hãy lại gần hơn, và kiểm tra xem bộ chuyển đổi có điện không.',
    'capture.lowSpace':
        'Thiết bị này còn ít chỗ trống. Việc thu sẽ kết thúc khi đầy.',
    'capture.warning.lost':
        'Bản thu này bị thiếu khung, vì bộ chuyển đổi hoặc kết nối quá chậm.',
    'capture.warning.lostUnknown':
        'Bản thu này bị thiếu khung, và không ai biết là bao nhiêu.',
    'capture.warning.damaged':
        'Không đọc được một số thông điệp của bộ chuyển đổi, nên có thể thiếu khung.',
    'capture.warning.interrupted':
        'Kết nối với bộ chuyển đổi bị gián đoạn một lúc, nên có thể thiếu khung.',
    'capture.warning.background':
        'Trang này đã chạy nền một lúc, nên có thể thiếu khung. Hãy giữ trang mở trong khi thu.',

    // Marks
    'capture.mark': 'Đánh dấu',
    'capture.markKey': 'Alt+M',
    'capture.marks': 'Các dấu',
    'capture.marksHelp':
        'Nhấn "Đánh dấu" đúng lúc có gì đó xảy ra, chẳng hạn khi bạn bóp phanh. Đó là việc gì thì bạn có thể viết sau.',
    'capture.markSet': 'Dấu {mark} lúc {time}',
    'capture.markTitle': 'Dấu {mark}',
    'capture.markTime': '{time} ({passed} sau khi bắt đầu)',
    'capture.markNote': 'Ghi chú cho dấu {mark}',
    'capture.noMarks': 'Chưa có dấu nào.',
    'capture.notePlaceholder': 'Điều gì đã xảy ra?',
    'capture.undo': 'Hoàn tác',
    'capture.undoMark': 'Hoàn tác dấu {mark}',
    'capture.undone': 'Đã hoàn tác',
    'capture.restore': 'Khôi phục',
    'capture.restoreMark': 'Khôi phục dấu {mark}',

    // Guided steps
    'capture.steps': 'Các bước hướng dẫn',
    'capture.stepsHelp':
        'Các bước này là tùy chọn. Mỗi bước đặt một dấu ở lúc bắt đầu và lúc kết thúc.',
    'capture.step.quiet': 'Một phút yên lặng',
    'capture.stepHelp.quiet':
        'Chỉ nối bộ chuyển đổi, không nối cáp của bộ điều khiển. Xe đang bật và đang đỗ. Đừng chạm vào gì trong một phút. Bước này cho thấy những gì được gửi mà không cần hỏi.',
    'capture.step.actions': 'Phanh, chế độ và pin',
    'capture.stepHelp.actions':
        'Mỗi lần chỉ làm một việc, nhấn nút của việc đó đúng lúc ấy, và chờ vài giây giữa các việc. Hãy bóp giữ tay phanh một lúc. Với pin, hãy viết mức pin trên màn hình của xe vào ghi chú.',
    'capture.quickMark.brake': 'Phanh',
    'capture.quickMark.mode': 'Đã đổi chế độ',
    'capture.quickMark.battery': 'Mức pin',
    'capture.step.settings': 'Đọc cài đặt',
    'capture.stepHelp.settings':
        'Cần bộ điều khiển được nối bằng cáp riêng của nó. Đọc lại cài đặt và kết thúc khi xong.',
    'capture.step.live': 'Dữ liệu trực tiếp',
    'capture.stepHelp.live':
        'Cần bộ điều khiển được nối bằng cáp riêng của nó. Yêu cầu dữ liệu trực tiếp trong một phút, để có thể so sánh các giá trị đã biết với các thông điệp CAN.',
    'capture.step.program': 'Chương trình khác',
    'capture.stepHelp.program':
        'Dành cho việc mà một chương trình trên máy tính thực hiện, chẳng hạn nạp firmware. Hãy bắt đầu bước này ngay trước khi việc đó bắt đầu, và kết thúc khi việc đó xong.',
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
        'Hãy rút bộ chuyển đổi khỏi máy tính. Sau đó kiểm tra xem xe đã bật và các dây đã được nối chưa. Đừng thử các tốc độ khác với bộ chuyển đổi này, vì nó gây nhiễu bus CAN khi sai tốc độ. Nếu bây giờ có gì đó trên xe không hoạt động, hãy tắt xe rồi bật lại.',
    'capture.notesFirst':
        'Hãy viết điều đã xảy ra ở từng dấu bên dưới, rồi lưu tệp.',
    'capture.share':
        'Các bản thu ở lại trên thiết bị này. Revvia không tải chúng lên. Để giúp đỡ, hãy lưu tệp và gửi cho tác giả (xem Giới thiệu).',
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
        'Bản thu từ {date}, {time} bị ngắt giữa chừng, ví dụ vì trang đã bị đóng. Mọi thứ cho đến {end} đã được lưu.',
    'capture.unfinishedUsb':
        'Nếu bộ chuyển đổi USB CAN vẫn còn cắm, hãy rút nó khỏi máy tính ngay. Nó có thể vẫn hoạt động trên bus CAN ngay cả khi không có Revvia.',
    'capture.keep': 'Giữ lại',
    'capture.save': 'Lưu tệp',
    'capture.saving': 'Đang chuẩn bị tệp: {percent} %',
    'capture.saveFailed': 'Không thể chuẩn bị tệp.',
    'capture.saveIncomplete':
        'Tệp đã được lưu, nhưng trình duyệt không đọc được tất cả các khung của bản thu này. Tệp cho biết thiếu bao nhiêu.',
    'capture.showMarks': 'Dấu và ghi chú',
    'capture.delete': 'Xóa',
    'capture.deleteQuestion':
        'Xóa bản thu này khỏi thiết bị này? Không thể hoàn tác việc này. Các tệp bạn đã lưu vẫn còn.',
    'capture.deleteDetails': '{date}, {time}, {duration}, {frames} khung',
    'capture.notExported': 'Bạn chưa lưu nó thành tệp.',
    'capture.changedSinceExport':
        'Bạn chưa lưu nó thành tệp kể từ lần thay đổi cuối.',
    'capture.private':
        'Trước khi bạn chia sẻ tệp: tệp có mọi thứ mà xe đã gửi trên bus CAN, và các ghi chú của bạn. Nếu bộ điều khiển được kết nối, tệp cũng có cài đặt của nó. Nếu đã thu một lần nạp firmware, tệp có thể chứa firmware đó.',

    // Help
    'capture.how': 'Kết nối các bộ chuyển đổi như thế nào?',
    'capture.howHtml': html`
        <p>
            Bộ chuyển đổi để nghe được nối với CAN H và CAN L của xe. Để thu
            những gì Revvia hoặc một chương trình khác làm, cáp USB màu xanh
            dương dành cho bộ điều khiển được nối cùng lúc với chính hai dây đó.
        </p>
        <p>
            Ví dụ, cổng USB trong ngăn chứa đồ của Sondors Metacycle có các dây
            này. Cả hai bộ chuyển đổi cần một bộ chia ở đó nối cả bốn tiếp điểm,
            chứ không phải bộ chia USB (hub).
        </p>
        <p>
            Hãy giữ trang này mở và ở phía trước trong khi thu. Trong lúc đó bạn
            có thể dùng các trang khác của Revvia.
        </p>
    `,
    'capture.canable': 'Phần mềm cho CANable 2',
    'capture.canableHtml': html`
        <p>
            Nhiều bộ chuyển đổi CANable 2 được bán với phần mềm bỏ qua lệnh chỉ
            nghe. Nó xác nhận mọi thông điệp trên bus CAN. Khi sai tốc độ, nó
            còn gây nhiễu bus. Đó là phần mềm có tên trong
            <code>lsusb</code> kết thúc bằng
            <code>normaldotcom/canable2.git</code>. Revvia nhận ra nó, và hỏi
            bạn mỗi lần trước khi bắt đầu.
        </p>
        <p>
            Bất kỳ CANable 2 nào cũng có thể tiếp tục hoạt động trên bus CAN khi
            trang này bị sập hoặc được tải lại, hoặc khi bộ chuyển đổi không còn
            trả lời. Khi đó hãy rút nó khỏi máy tính.
        </p>
        <p>
            Với phần mềm khác, bộ chuyển đổi chỉ nghe. Việc này là tùy chọn,
            nhưng an toàn hơn cho xe. Ví dụ, Revvia hoạt động với
            <a
                href="https://github.com/Elmue/CANable-2.5-firmware-Slcan-and-Candlelight"
                >CANable 2.5</a
            >, phần mềm tự cho biết rằng nó chỉ nghe. Nó không phải của tác giả
            Revvia. Hướng dẫn của nó cho biết tệp nào phù hợp với bộ chuyển đổi
            của bạn và cách cài. Hãy lấy tệp bắt đầu bằng "Slcan2.5" để dùng bộ
            chuyển đổi như một cổng nối tiếp. Những tệp bắt đầu bằng
            "Candlelight2.5" dành cho lựa chọn kia.
        </p>
        <p>
            Hãy làm việc này khi bộ chuyển đổi không được nối với xe. Hãy tắt
            lại điện trở đầu cuối nếu bạn đã thay đổi một công tắc hoặc jumper.
        </p>
    `,
    'capture.linux': 'Bộ chuyển đổi USB CAN trên Linux',
    'capture.linuxHtml': html`
        <h3>Dạng cổng nối tiếp</h3>
        <p>
            Bạn cần được cấp quyền để dùng cổng nối tiếp. Trên hầu hết các hệ
            thống, nhóm <code>dialout</code> có quyền này. Chỉ làm một lần, sau
            đó đăng xuất rồi đăng nhập lại:
        </p>
        <p><code>sudo usermod -aG dialout $USER</code></p>
        <p>
            Không cần gì thêm. Đừng dùng <code>slcand</code> cùng lúc. Nếu không
            thể mở bộ chuyển đổi ngay sau khi bạn cắm nó, hãy chờ một phút và
            thử lại. Dịch vụ ModemManager tìm kiếm modem và có thể đang dùng nó.
        </p>
        <h3>Có candleLight</h3>
        <p>
            Linux có driver riêng cho các bộ chuyển đổi này, tên là gs_usb. Khi
            driver đang dùng bộ chuyển đổi, trình duyệt không thể dùng. Trình
            duyệt cũng cần được cấp quyền để mở nó.
        </p>
        <ol>
            <li>
                Chỉ làm một lần: thêm dòng này vào tệp
                <code>/etc/udev/rules.d/70-candle-usb.rules</code>. Nếu bộ
                chuyển đổi của bạn có các số khác (xem <code>lsusb</code>), hãy
                thay đổi chúng.
                <p>
                    <code
                        >SUBSYSTEMS=="usb", ATTRS{idVendor}=="1d50",
                        ATTRS{idProduct}=="606f", MODE="660",
                        TAG+="uaccess"</code
                    >
                </p>
                Sau đó chạy <code>sudo udevadm control --reload</code>.
            </li>
            <li>Cắm bộ chuyển đổi vào.</li>
            <li>
                Mỗi lần sau đó, hãy lấy nó khỏi driver:
                <p><code>sudo modprobe -r gs_usb</code></p>
            </li>
        </ol>
        <p>
            Không cần Revvia, driver và <code>candump</code> từ can-utils cũng
            có thể thu, nhưng không có dấu:
        </p>
        <p>
            <code
                >sudo modprobe gs_usb<br />sudo ip link set can0 up type can
                bitrate 250000 listen-only on<br />candump -L can0 &gt;
                recording.log</code
            >
        </p>
    `,
};
