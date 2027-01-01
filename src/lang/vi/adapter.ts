import type { LanguageData } from '../../i18n/languages';

// The Vietnamese texts of en-us-adapter.ts, in the same order
export const viAdapter: LanguageData = {
    'install.title': 'Nạp firmware cho bộ chuyển đổi',
    'install.about': 'Giới thiệu về bộ chuyển đổi Bluetooth CAN',
    'install.board':
        'Chỉ dành cho M5Stack AtomS3-Lite. Revvia từ chối hầu hết các bo mạch khác, nhưng không thể nhận ra tất cả.',
    'install.warning':
        'Chỉ kết nối USB-C, và không kết nối gì khác. Đừng bao giờ kết nối bộ chuyển đổi với xe cùng lúc đó.',
    'install.replaces':
        'Việc này thay thế chương trình trên bộ chuyển đổi. Nếu bộ chuyển đổi có firmware hoạt động được do Revvia nạp, điện thoại và máy tính vẫn được ghép đôi. Nếu không, bộ chuyển đổi sẽ quên chúng, và các bước sau khi nạp cho biết cách ghép đôi lại.',
    'install.unsupported':
        'Trình duyệt này không thể nạp firmware. Hãy dùng Chrome hoặc Edge trên máy tính.',
    'install.before': 'Trước khi nạp',
    'install.picture':
        'Bộ chuyển đổi trên đế CAN của nó. Vòng tròn đánh dấu nút nhỏ ở bên cạnh.',
    'install.step.unplug':
        'Hãy ngắt bộ chuyển đổi khỏi mọi thứ, kể cả khỏi xe. Hãy rút các bo mạch khác giống nó khỏi máy tính này, vì có thể ghi đè nhầm bo mạch.',
    'install.step.plug':
        'Hãy kết nối bộ chuyển đổi với máy tính này bằng cáp USB-C chưa bị sửa đổi. Đừng bao giờ dùng cáp mà bạn đã làm cho xe. Một số cáp chỉ sạc được, và không dùng được ở đây.',
    'install.step.hold':
        'Hãy giữ nút nhỏ ở bên cạnh trong khoảng 2 giây, cho đến khi đèn xanh lá sáng lên. Sau đó nhả nút. Đèn lại tắt.',
    'install.step.choose':
        'Nhấn "Nạp", và chọn bộ chuyển đổi trong danh sách. Nó thường có tên là "USB JTAG/serial debug unit".',
    'install.start': 'Nạp',
    'install.again': 'Nạp lại',
    'install.cancelled':
        'Chưa chọn gì. Nếu danh sách trống, hãy dùng một cáp USB-C khác truyền được dữ liệu, hoặc một cổng USB khác. Sau đó giữ nút ở bên cạnh một lần nữa cho đến khi đèn xanh lá sáng lên.',
    'install.keepConnected': 'Đừng rút bộ chuyển đổi, và hãy để trang này mở.',
    'install.state.loading': 'Đang tải và kiểm tra tệp firmware',
    'install.state.connecting': 'Đang kết nối với bộ chuyển đổi',
    'install.state.checking': 'Đang kiểm tra xem có đúng bo mạch không',
    'install.state.writing': 'Đang nạp',
    'install.state.verifying': 'Đang so sánh những gì đã nạp',
    'install.state.restarting': 'Đang khởi động lại bộ chuyển đổi',
    'install.state.done':
        'Firmware đã có trên bộ chuyển đổi, và đã được đọc ngược lại để kiểm tra.',
    'install.done': 'Đã nạp',
    'install.after.press':
        'Hãy nhấn nhanh nút nhỏ ở bên cạnh một lần. Việc này khởi động firmware mới. Cho đến lúc đó, đèn có thể vẫn tắt.',
    'install.after.base':
        'Hãy rút USB-C. Nếu bộ chuyển đổi chưa được gắn trên đế CAN của nó, hãy gắn vào. Sau đó kết nối lại USB-C.',
    'install.after.light':
        'Bộ chuyển đổi hoạt động khi đèn xanh dương sáng dần rồi mờ dần một cách chậm rãi. Nếu đèn vẫn tắt, hãy nạp lại. Đèn đỏ sáng lâu với những quãng tắt ngắn nghĩa là phần cứng CAN không khởi động được. Khi đó đừng kết nối bộ chuyển đổi với xe.',
    'install.after.pair':
        'Để dùng Bluetooth, hãy ghép đôi từng điện thoại hoặc máy tính, lần lượt từng thiết bị một. Nếu thiết bị đã được ghép đôi trước đây, trước tiên hãy xóa "Revvia CAN Bridge" trong cài đặt Bluetooth của thiết bị đó. Trên thiết bị đó, hãy mở trang "Thu dữ liệu CAN" và chọn "Bộ chuyển đổi Bluetooth CAN". Sau đó giữ nút lớn ở mặt trên của bộ chuyển đổi trong 3 giây cho đến khi nó nháy màu xanh lơ, rồi nhả nút. Trong vòng 60 giây, nhấn "Bắt đầu thu" và cho phép ghép đôi.',
    'install.after.paired':
        'Điện thoại và máy tính đã ghép đôi trước đây vẫn được ghép đôi. Giờ đây chúng cũng có thể đọc và ghi cài đặt của bộ điều khiển Votol. Để ghép đôi một thiết bị mới, hãy giữ nút lớn ở mặt trên trong 3 giây cho đến khi nó nháy màu xanh lơ, nhả nút, và kết nối trong vòng 60 giây. Để bộ chuyển đổi quên tất cả, hãy giữ nút lớn ở mặt trên trong 10 giây, cho đến khi nó chuyển sang màu trắng.',
    'install.after.use':
        'Dùng nó trên trang "Thu dữ liệu CAN" để thu. Với cài đặt của bộ điều khiển Votol, hãy nhấn "Bộ chuyển đổi Bluetooth" hoặc "Bộ chuyển đổi USB" trên trang "Kết nối". Nó không thể vừa thu vừa xử lý cài đặt cùng một lúc.',

    'problem.firmwareDamaged':
        'Tệp firmware không phù hợp với phiên bản Revvia này, nên chưa nạp gì cả. Nếu Revvia đề nghị cập nhật, hãy cài bản cập nhật đó. Sau đó thử lại.',
    'problem.firmwareMissing':
        'Không thể tải firmware, nên chưa nạp gì cả. Hãy kiểm tra kết nối internet. Nếu Revvia đề nghị cập nhật, hãy cài bản cập nhật đó. Sau đó thử lại.',
    'problem.installConnect':
        'Bộ chuyển đổi không phản hồi. Lần thử này không thay đổi gì trên nó. Hãy rút nó ra, kết nối lại, giữ nút ở bên cạnh cho đến khi đèn xanh lá sáng lên, và thử lại.',
    'problem.installIncomplete':
        'Việc nạp không hoàn tất, nên bây giờ bộ chuyển đổi không hoạt động. Có thể khắc phục được: hãy rút nó ra, kết nối lại, giữ nút ở bên cạnh cho đến khi đèn xanh lá sáng lên, và nạp lại.',
    'problem.installForSettings':
        'Bộ chuyển đổi đang được kết nối cho cài đặt. Hãy ngắt kết nối nó trên trang "Kết nối" trước khi nạp.',
    'problem.installInUse':
        'Bộ chuyển đổi không mở được, nên không có gì bị thay đổi trên nó. Hãy đóng các chương trình và tab khác đang dùng nó. Sau đó rút nó ra, kết nối lại, và chờ một phút. Đối với Linux, xem "Làm thế nào để bắt đầu?".',
    'problem.installOtherBoard':
        'Đây có vẻ không phải là M5Stack AtomS3-Lite, hoặc nó đã bị khóa. Không có gì bị thay đổi trên nó. Nếu nó đúng là loại đó, hãy rút nó ra và thử lại. Nếu không phải, hãy rút nó ra và kết nối lại để khởi động chương trình riêng của nó.',
    'problem.installOtherDevice':
        'Đây là một thiết bị khác, nên không có gì bị thay đổi trên nó. Hãy chọn bộ chuyển đổi trong danh sách.',
    'problem.installRecording': 'Đang thu dữ liệu. Hãy dừng thu trước khi nạp.',
};
