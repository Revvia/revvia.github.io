import type { LanguageData } from '../../i18n/languages';

// The Vietnamese texts of en-us-controller.ts, in the same order
export const viController: LanguageData = {
    'controller.title': 'Bộ điều khiển',
    'controller.original': 'Phần mềm gốc:',
    'controller.raw': 'Được lưu dưới dạng',
    'controller.unknownValue': 'Không rõ',

    // What the connection is doing. These are in the header, so keep them short.
    'state.notConnected': 'Chưa kết nối',
    'state.connecting': 'Đang kết nối…',
    'state.reconnecting': 'Đang nối lại…',
    'state.reading': 'Đang đọc…',
    'state.searching': 'Đang tìm…',
    'state.noAnswer': 'Không trả lời?',
    'state.live': 'Trực tiếp',
    'state.paused': 'Tạm dừng',
    'state.writing': 'Đang ghi…',
    'state.comparing': 'Đang so sánh…',
    'state.remote': 'Điều khiển từ xa…',
    'state.updating': 'Đang cập nhật…',
    'state.restarting': 'Đang khởi động lại…',
    'header.connection': 'Kết nối:',
    'header.fault': 'Có lỗi. Xem trong tab Tổng quan.',

    // Buttons
    'action.cancel': 'Hủy',
    'action.close': 'Đóng thông báo này',
    'action.closeFile': 'Đóng tệp',
    'action.connect': 'Kết nối',
    'action.disconnect': 'Ngắt kết nối',
    'confirm.wait': 'Có thể dùng nút tiếp tục sau {count} giây.',
    'confirm.left': 'Có thể dùng nút tiếp tục sau {count} s nữa.',
    'confirm.ready': 'Bây giờ có thể dùng nút tiếp tục.',
    'action.keep': 'Hủy',
    'action.reconnect': 'Kết nối lại',
    'action.moveChannel': 'Chuyển sang kênh A',
    'action.restartAdapter': 'Khởi động lại bộ chuyển đổi',
    'action.showFaults': 'Xem',
    'action.showUnlock': 'Mở khóa',
    'action.showVehicle': 'Xem cài đặt của bộ điều khiển',
    'action.showWrite': 'Xem',
    'action.tryAgain': 'Thử lại',

    // Changing settings
    'edit.onlyFits':
        'Đó chỉ là những giá trị có thể lưu được. Không có nguồn nào cho biết giá trị nào là an toàn.',
    'edit.range': '{min} đến {max}',
    'edit.riskAction': 'Thay đổi',
    'edit.riskNote':
        'Việc này chưa thay đổi bộ điều khiển. Sau này bạn sẽ ghi tất cả các thay đổi cùng một lúc.',
    'edit.rounded':
        'Bộ điều khiển không thể lưu chính xác {typed}. Giá trị sẽ là {stored}.',
    'edit.still': 'Không được dùng, vẫn là {value}',
    'edit.undo': 'Hoàn tác',
    'edit.undoField': 'Hoàn tác: {field}',
    'edit.unlimited': 'Chưa biết các giới hạn.',
    'edit.was': 'Đã thay đổi, trước đó là {value}',
    'ports.outputRisk':
        '"Đầu ra" trên một chân có công tắc hoặc cảm biến có thể làm hỏng bộ điều khiển.',
    'info.start': 'Làm thế nào để bắt đầu?',
    'info.more': 'Điều này nghĩa là gì?',
    'info.plain': 'Tác dụng',
    'info.careful': 'Tác dụng và rủi ro',
    'careful.any': 'Rủi ro',
    'careful.higher': 'Rủi ro với giá trị cao hơn',
    'careful.lower': 'Rủi ro với giá trị thấp hơn',
    'careful.on': 'Rủi ro khi bật mục này',
    'careful.off': 'Rủi ro khi tắt mục này',

    // The list of all changes
    'changes.back': 'Quay lại phần cài đặt',
    'changes.dangerous': 'Nguy hiểm.',
    'changes.discard': 'Bỏ tất cả',
    'changes.discardQuestion':
        'Bỏ tất cả thay đổi và quay lại các cài đặt đã đọc hoặc đã mở?',
    'changes.inController':
        'Bạn cũng có các thay đổi đối với cài đặt của bộ điều khiển. Chúng không có trong bộ điều khiển.',
    'changes.inControllerMaybe':
        'Bạn cũng có các thay đổi đối với cài đặt của bộ điều khiển. Chúng có thể đã có trong bộ điều khiển.',
    'changes.inFile': 'Bạn cũng có các thay đổi đối với tệp đã mở.',
    'changes.many': '{count} thay đổi',
    'changes.maybeInController': '{changes}, có thể đã có trong bộ điều khiển',
    'changes.none': 'Không có thay đổi nào.',
    'changes.notWritten':
        'Hiện chỉ nằm trong ứng dụng. Trang tiếp theo sẽ yêu cầu bạn xác nhận trước khi ghi.',
    'changes.notInController': '{changes}, không có trong bộ điều khiển',
    'changes.one': '1 thay đổi',
    'changes.review': 'Xem lại',
    'changes.show': 'Xem',
    'changes.some': '{count} trên {total} thay đổi',
    'changes.title': 'Xem lại các thay đổi',
    'changes.to': 'đổi thành',
    'changes.unused': 'Chưa được dùng.',
    'changes.write': 'Ghi vào bộ điều khiển ...',

    // Writing to the controller
    'write.title': 'Ghi vào bộ điều khiển',
    'write.paused':
        'Dữ liệu trực tiếp đang dừng, nên cài đặt không được đọc. Hãy bật dữ liệu trực tiếp để tiếp tục.',
    'write.source': 'Từ một bộ điều khiển có: {source}',
    'write.summary': '{count}. Số ô cần tích trong danh sách này: {needed}.',
    'write.allKnown':
        'Tất cả cài đặt được gửi. So với những gì đã đọc từ bộ điều khiển này, {time}: {changes}',
    'write.allUnknown':
        'Tất cả cài đặt được gửi. Không biết những gì sẽ thay đổi',
    'write.allUnknownEdited':
        'Tất cả cài đặt được gửi. Không biết những gì sẽ thay đổi. Thay đổi của chính bạn: {changes}',
    'write.offline': 'Trước tiên hãy kết nối với bộ điều khiển.',
    'write.repairLink': 'Vì sao một bộ điều khiển không giữ cài đặt nào',
    'write.cannot.fromCan':
        'Những cài đặt này, hoặc những gì đã biết về bộ điều khiển này, được đọc qua bus CAN. Ở đó không thể đọc tất cả các số, nên chúng chỉ có thể được ghi vào một bộ điều khiển có trả lời.',
    'write.cannot.mixed':
        'Lần ghi cuối chưa được xác nhận. Trước tiên hãy khởi động lại bộ điều khiển và so sánh, như mô tả ở trên.',
    'write.cannot.noChanges': 'Không có thay đổi nào để ghi.',
    'write.onlyLeftOut':
        'Không có gì khác biệt nữa. Hãy tích ô ở trên để ghi phần đó.',
    'write.cannot.noController':
        'Chưa biết cài đặt của bộ điều khiển. Chúng được đọc ngay khi nó trả lời.',
    'write.cannot.noSettings': 'Không có cài đặt nào để ghi.',
    'write.cannot.otherModel':
        'Những cài đặt này là từ một mẫu bộ điều khiển khác và không thể ghi vào bộ này.',
    'write.cannot.unused':
        'Có một giá trị đã nhập không thể dùng được. Trước tiên hãy nhập cho xong hoặc hoàn tác.',
    'write.cannot.which':
        'Trước tiên hãy cho biết ở trên đây là bộ điều khiển nào.',
    'write.calibration':
        'Ghi cả phần hiệu chuẩn: {fields}. Nó thuộc về một bộ điều khiển riêng, và những cài đặt này có thể là từ một bộ khác.',
    'write.calibrationBack':
        'Ghi lại cả phần hiệu chuẩn: {fields}. Nó đã được đọc từ bộ điều khiển này trước đây.',
    'write.can':
        'Ghi cả cài đặt bus CAN: nhiều khả năng là {can}. Nếu sai, có thể không bộ chuyển đổi CAN nào còn liên lạc được với bộ điều khiển nữa.',
    'write.origin.backup':
        'Đã được đọc từ bộ điều khiển này trước đây. Mọi khác biệt sẽ được ghi lại như cũ, kể cả phần hiệu chuẩn.',
    'write.origin.wanted':
        'Những gì bộ điều khiển này đáng lẽ phải có. Chúng đã được gửi, nhưng có thể chưa bao giờ nằm trong bộ điều khiển.',
    'write.origin.otherBackup':
        'Có thể là từ một bộ điều khiển khác. Phần hiệu chuẩn và cài đặt bus CAN giữ nguyên, trừ khi bạn chọn khác.',
    'write.origin.file':
        'Không biết những cài đặt này là từ bộ điều khiển nào. Phần hiệu chuẩn và cài đặt bus CAN giữ nguyên, trừ khi bạn chọn khác.',
    'write.blindOrigin.backup':
        'Có thể là từ một bộ điều khiển khác. Mọi thứ đều được gửi, kể cả phần hiệu chuẩn và cài đặt bus CAN, vốn thuộc về một bộ điều khiển riêng.',
    'write.blindOrigin.file':
        'Không biết những cài đặt này là từ bộ điều khiển nào. Mọi thứ đều được gửi, kể cả phần hiệu chuẩn và cài đặt bus CAN, vốn thuộc về một bộ điều khiển riêng.',
    'write.edited': 'Thay đổi của bạn. Trước đó: {value}',
    'write.unknownStays':
        'Dữ liệu chưa rõ ý nghĩa cũng khác. Phần đó không được ghi.',
    'write.unknownBlind':
        'Một ngoại lệ: dữ liệu chưa rõ ý nghĩa được gửi đúng như bộ điều khiển này từng có trước đây, không phải như trong những cài đặt này.',
    'can.unknown': 'không biết, vì bộ chuyển đổi này không thể đọc được',
    'can.setting': 'kênh {id}, {speed} (số {raw})',
    'can.automatic': 'kênh {id}, tốc độ tự động (số {raw})',
    'write.unusual':
        'Revvia không cho phép nhập giá trị này, hoặc không biết nó có tác dụng gì. Tệp có thể bị hỏng.',
    'write.riskAbove': 'Rủi ro: được giải thích ở phía trên.',
    'write.tick': 'Tôi muốn thay đổi này',
    'write.tickField': 'Tôi muốn thay đổi này: {field}',
    'write.checks': 'Trước khi ghi',
    'write.tickedAgain':
        'Cài đặt đã được đọc lại và vẫn giống như trước. Chỉ cần xác nhận lại những mục này.',
    'write.tabs':
        'Hãy đóng tất cả các tab và cửa sổ Revvia khác. Chúng có thể gây nhiễu cho việc ghi.',
    'write.noLocks':
        'Trình duyệt này không thể ngăn các tab Revvia khác gửi dữ liệu trong khi ghi.',
    'write.prepare':
        'Hãy đỗ xe. Đừng chạm vào cần ga. Việc ghi làm ngắt truyền động ngay lập tức. Hãy để xe và bộ chuyển đổi bật cho đến khi xong, có thể đến một phút.',
    'write.missingOne': '1 ô chưa được tích.',
    'write.missingMany': '{count} ô chưa được tích.',
    'write.showMissing': 'Đến ô đầu tiên',
    'write.check.canSetting':
        'Đây nhiều khả năng là cài đặt bus CAN. Nó đổi từ {from} thành {to}. Sau đó, bộ chuyển đổi CAN có thể không liên lạc được với bộ điều khiển.',
    'write.check.fault':
        'Bộ điều khiển báo: {faults}. Nó có thể lưu cài đặt sai hoặc hoàn toàn không lưu, hoặc động cơ có thể quay bất ngờ. ("Đang ghi vào bộ nhớ" là bình thường sau một lần ghi. Hãy khởi động lại trước.) Tôi vẫn muốn ghi.',
    'write.check.backup':
        'Không có bản sao lưu mới. Những gì hiện có trong bộ điều khiển có thể mất vĩnh viễn.',
    'write.check.canId':
        'Có một cổng chọn CAN ID khác. Sau đó, các chương trình khác và màn hình của xe có thể không liên lạc được với bộ điều khiển.',
    'write.check.learning':
        'Chế độ tự học đang bật, nên động cơ có thể tự quay vào lần khởi động tiếp theo. Động cơ đã được gắn chắc chắn và có thể quay tự do.',
    'write.check.sameInFile':
        '{values} Tệp có giá trị giống như bộ điều khiển. Tôi muốn giữ nguyên như vậy.',
    'write.check.oldFunction': '{ports} Tôi muốn các chức năng mới.',
    'write.check.otherModel':
        'Số mẫu là {now} trong bộ điều khiển, {other} trong những cài đặt này. Một số phần mềm thay đổi các số mà nó không biết. Tôi chắc chắn rằng những cài đặt này dành cho bộ điều khiển này.',
    'write.check.otherModelStays':
        'Số mẫu là {now} trong bộ điều khiển, {other} trong những cài đặt này. Nó không được ghi. Tôi chắc chắn rằng những cài đặt này dành cho bộ điều khiển này.',
    'write.oldFunction':
        '{port} là "{old}" trước khi tự học, và sẽ thành "{new}".',
    'write.check.otherVersion':
        'Những cài đặt này là từ một phiên bản phần cứng hoặc phần mềm khác, và có thể mang ý nghĩa khác ở đây. Tôi đã kiểm tra từng cài đặt.',
    'write.check.otherVersionStays':
        'Những cài đặt này là từ một phiên bản phần cứng hoặc phần mềm khác ({other}), và có thể mang ý nghĩa khác ở đây ({now}). Tôi đã kiểm tra từng cài đặt. Các số phiên bản không được ghi.',
    'write.check.sameController':
        'Những cài đặt này là từ chính bộ điều khiển này, không chỉ từ một bộ cùng loại. Phần hiệu chuẩn cũng bị thay thế. Hiệu chuẩn sai làm bộ điều khiển đo sai điện áp và dòng điện.',
    'write.check.unknown':
        'Revvia không thể hiển thị những gì sẽ thay đổi, vì không biết bộ điều khiển đang có gì. Tôi đã kiểm tra tất cả cài đặt ở trên. Dữ liệu chưa rõ ý nghĩa cũng được gửi, và không có trong danh sách.',
    'write.check.unknownBackup':
        'Revvia không thể hiển thị những gì sẽ thay đổi, vì không biết bộ điều khiển đang có gì. Tôi muốn tất cả những cài đặt này, cùng với các thay đổi ở trên. Dữ liệu chưa rõ ý nghĩa cũng được gửi.',
    'write.check.unknownModel':
        'Không thể đọc mẫu và các phiên bản qua bus CAN. Vì vậy Revvia không thể kiểm tra xem tệp này có dành cho bộ điều khiển này không. Tôi chắc chắn là có.',
    'write.check.unknownData':
        'Dữ liệu chưa rõ ý nghĩa cũng khác. Trước đây bộ điều khiển này có dữ liệu như vậy, và tôi muốn khôi phục lại.',
    'write.saveNow': 'Lưu cài đặt hiện tại',
    'write.start': 'Ghi vào bộ điều khiển',
    'write.blind': 'Ghi mà không đọc trước',
    'write.blindTitle': 'Ghi mà không đọc trước',
    'write.showForm': 'Xem các thay đổi khác cần ghi',
    'write.blindHelp':
        'Chỉ dành cho bộ điều khiển không bao giờ trả lời. Tất cả cài đặt được gửi, không chỉ các thay đổi, và không có bản sao lưu. Nếu rốt cuộc nó vẫn trả lời, sẽ không có gì được ghi.',
    'write.blindOpen':
        'Hãy mở một tệp cài đặt, hoặc một bản sao lưu ở cuối trang này.',
    'write.blindList': 'Nếu bạn không mở gì, các cài đặt dưới đây sẽ được gửi.',
    'write.notBlind': 'Không làm vậy',
    'write.silentTitle': 'Bộ điều khiển không trả lời',
    'write.silent':
        'Nếu "Thử lại" không giúp được, bạn có thể ghi mà không đọc trước.',
    'write.silentRestart':
        'Bình thường khi xe đang tắt. Hãy bật xe lại, và Revvia sẽ tự tiếp tục. Nếu không, hãy nhấn "Thử lại". Chỉ khi cách đó cũng không giúp được thì mới ghi mà không đọc trước.',
    'write.unreadable.title': 'Có dữ liệu lưu ở đây không đọc được',
    'write.unreadable.some':
        'Không đọc được một số dữ liệu đã lưu về một lần ghi hoặc một bản sao lưu. Dữ liệu đó có thể bị hỏng, và có thể nói về một sự cố chưa được giải quyết. Nó được giữ nguyên.',
    'write.unreadable.all':
        'Không đọc được dữ liệu đã lưu về các lần ghi và bản sao lưu, nên bây giờ không thể ghi gì. Dữ liệu đó có thể bị hỏng hoặc là từ một phiên bản mới hơn, và có thể nói về một sự cố chưa được giải quyết. Nó được giữ nguyên. Hãy tải lại trang này để tìm phiên bản mới hơn.',
    'write.unreadable.action': 'Để riêng ra',
    'write.unreadable.question':
        'Revvia sẽ khởi động mà không có dữ liệu này, và không cảnh báo về những gì có trong đó. Dữ liệu không bị xóa, chỉ được lưu dưới một tên khác.',
    'write.everything': 'Tất cả cài đặt bị thay thế',
    'write.factory.title': 'Vẫn ghi, dù có thể không được lưu?',
    'write.factory.question':
        'Số 15 ở mục hãng là chế độ nhà máy. Ở firmware 94 và một số phiên bản khác, giới hạn thấp áp đúng bằng 2,1 V cũng vậy. Ở hầu hết các phiên bản, đó là giới hạn thật, hầu như không bảo vệ pin.\n\nTrong chế độ nhà máy, một lần ghi không lưu cài đặt nào, chỉ lưu mẫu và các giới hạn trên bị ẩn mà không ai có thể đọc. Sau khi khởi động lại, các cài đặt cũ trở lại. Nếu bộ điều khiển giữ số 15, nó có vẻ như chỉ cho đọc.\n\nĐể tránh điều này, hãy hủy và thay đổi giá trị đó.',
    'write.factory.action': 'Vẫn ghi',
    'write.factory.sent':
        'Số 15 ở mục hãng là chế độ nhà máy không lưu cài đặt nào. Ở một số phiên bản, giới hạn thấp áp đúng bằng 2,1 V cũng vậy. Ở các phiên bản khác, đó là giới hạn thật, hầu như không bảo vệ pin. Chỉ khi khởi động lại mới biết là trường hợp nào.',
    'write.learningNote':
        '⚠ Chế độ tự học đang bật. Động cơ có thể tự quay vào lần khởi động tiếp theo.',
    'write.phase.reading': 'Đang đọc và kiểm tra bộ điều khiển',
    'write.phase.comparing': 'Đang đọc và so sánh',
    'write.phase.restarting': 'Đang khởi động lại bộ điều khiển',
    'write.phase.sending': 'Đang ghi',
    'write.phase.verifying': 'Đang đọc ngược lại và so sánh',
    'write.attempt':
        'Lần thử {count} trên {total}. Việc này có thể mất đến nửa phút.',
    'write.keepOpen':
        'Đừng tắt xe, đừng rút bất cứ thứ gì, và đừng đóng trang này.',
    'write.phaseCompare': 'Không có gì bị thay đổi trong bộ điều khiển.',
    'write.pages': 'Số phần đã gửi: {count} trên {total}.',
    'write.interrupted':
        'Bị gián đoạn sau {count} trên {total} phần. Các thay đổi đã có ở đó, nhưng chỉ khi khởi động lại mới biết chúng có được giữ hay không.',
    'write.failed.interrupted': 'Lần ghi bị gián đoạn',
    'write.failed.refused': 'Lần này không có gì được gửi',
    'write.failed.compare': 'So sánh không thành công',
    'write.failed.restart': 'Việc khởi động lại chưa được xác nhận',
    'write.failed.notRestarted': 'Bộ điều khiển chưa được khởi động lại',
    'write.after.title': 'Cài đặt đã được gửi. Tiếp theo làm gì?',
    'write.after.note':
        '"Khởi động lại" làm ngắt truyền động, rồi so sánh. Chỉ cách đó mới cho biết cài đặt có được giữ hay không. "Kiểm tra" so sánh mà không khởi động lại.',
    'write.restart.title': 'Khởi động lại bộ điều khiển?',
    'write.restart.note':
        'Việc này làm ngắt truyền động trong vài giây, rồi so sánh cài đặt. Đừng chạm vào cần ga.',
    'write.after.restart': 'Khởi động lại',
    'write.after.check': 'Kiểm tra',
    'write.after.done': 'Xong',
    'write.notCompared':
        'Vẫn chưa biết rõ hơn trước về những gì bộ điều khiển đang có. Hãy kiểm tra kết nối, và so sánh lại.',
    'write.earlier': 'So sánh lần cuối lúc {time}',
    'write.earlier.details':
        'Lần so sánh này không cho biết bộ điều khiển hiện đang có gì.',
    'write.earlier.different':
        'Từ lần so sánh này đến nay, Revvia đã đọc các cài đặt khác từ một bộ điều khiển, nên điều này có thể không còn đúng nữa.',
    'write.otherOpenTitle': 'Một sự cố khác chưa được giải quyết',
    'write.otherOpen': 'Một bộ điều khiển vẫn còn sự cố từ một lần ghi khác.',
    'write.showOther': 'Xem sự cố đó',
    'write.which':
        'Revvia đã ghi vào một bộ điều khiển lúc {time}: {what}. Đây có phải là bộ đó không? Và nó đã được tắt rồi bật lại kể từ {since} chưa?',
    'write.whichSilent':
        'Revvia đã ghi vào một bộ điều khiển lúc {time}: {what}. Đây có phải là bộ đó không?',
    'write.whichDifferent':
        'Các cài đặt không phải là những cài đặt mà Revvia biết lúc {since}.',
    'write.whichTitle': 'Đây là bộ điều khiển nào?',
    'write.whichHelp':
        'Revvia không thể phân biệt hai bộ cùng loại. Nếu bạn chọn nhầm "Cùng một bộ", Revvia sẽ đề nghị các cài đặt của bộ kia. Nếu bạn không chắc, hãy tìm hiểu trước.',
    'write.whichOff':
        'Không chắc nó đã được tắt hay chưa? Hãy nói là chưa. Bạn có thể tắt rồi bật lại sau.',
    'write.isSame': 'Cùng một bộ',
    'write.isSameOff': 'Cùng một bộ, đã được tắt',
    'write.isSameOn': 'Cùng một bộ, chưa được tắt',
    'write.isAnother': 'Một bộ khác',
    'write.notConnected':
        'Điều này không nói về bộ điều khiển đang được kết nối.',
    'write.notStored':
        'Không thể lưu điều này trên thiết bị này, và nó sẽ mất khi trang này bị đóng hoặc tải lại. Hãy giải phóng dung lượng, hoặc thoát khỏi cửa sổ riêng tư.',
    'write.written': 'Đã ghi lúc {time}: {what}.',
    'write.sent': 'Đã gửi lúc {time}: {what}.',
    'write.started': 'Đã bắt đầu lúc {time}: {what}.',
    'write.valueNow': '{field}: {value}',
    'write.canSettings': 'nhiều khả năng là cài đặt bus CAN',
    'write.withoutField': 'cài đặt bus CAN hoặc dữ liệu chưa rõ ý nghĩa',
    'write.unknownData': 'dữ liệu chưa rõ ý nghĩa',
    'write.verdict.stored': 'Tạm thời bộ điều khiển có cài đặt mới',
    'write.verdict.kept': 'Bộ điều khiển đã giữ cài đặt mới',
    'write.verdict.storedBack':
        'Tạm thời bộ điều khiển có lại cài đặt trước đó',
    'write.verdict.keptBack': 'Bộ điều khiển đã giữ cài đặt trước đó',
    'write.verdict.storedAccepted': 'Bộ điều khiển có những gì bạn đã chọn giữ',
    'write.verdict.keptAccepted':
        'Bộ điều khiển đã giữ những gì bạn đã chọn giữ',
    'write.verdict.left':
        'Không phải mọi thứ trong những cài đặt này đã được ghi',
    'write.verdict.otherData':
        'Các cài đặt đều đúng, nhưng một số dữ liệu khác không giống',
    'write.verdict.learned': 'Chế độ tự học đã thay đổi cài đặt',
    'write.verdict.memory':
        'Chỉ khi khởi động lại mới biết cài đặt có được lưu hay không',
    'write.verdict.mixed':
        'Hãy khởi động lại bộ điều khiển trước khi làm bất cứ việc gì khác',
    'write.verdict.failed': 'Bộ điều khiển có thể đã không lưu cài đặt',
    'write.verdict.old': 'Bộ điều khiển vẫn có cài đặt cũ',
    'write.verdict.lost': 'Bộ điều khiển lại có cài đặt cũ',
    'write.verdict.partly': 'Không phải mọi thứ đều như đáng lẽ phải có',
    'write.verdict.unchecked':
        'Cài đặt đã được đọc ngược lại, nhưng còn thiếu một lần kiểm tra',
    'write.verdict.unproven': 'Cài đặt đã có trong bộ điều khiển',
    'write.verdict.unknown': 'Không biết bộ điều khiển hiện đang có gì',
    'write.stored.details':
        'Đã đọc ngược lại hai lần. Mọi thứ đều đúng như phải có.',
    'write.stored.unproven':
        'Trước khi khởi động lại, bộ điều khiển có thể hiển thị những gì đã được gửi mà không lưu chúng. Chỉ khi khởi động lại mới biết cài đặt có được giữ hay không.',
    'write.stored.others':
        'Đã đọc ngược lại hai lần. Mọi thứ khác đều đúng như phải có.',
    'write.otherData.details':
        'Đã đọc ngược lại hai lần. Mọi cài đặt đã rõ ý nghĩa đều đúng như phải có, nhưng có phần khác không giống:',
    'write.otherData.meaning':
        'Không biết phần này có tác dụng gì. Người khác đã thấy điều này sau một lần ghi thành công, nên có thể là bình thường.',
    'write.accepted.details':
        'Bạn đã chọn giữ những gì bộ điều khiển có, không phải những gì đã được gửi: {fields}.',
    'write.left.details': 'Không được ghi. Bộ điều khiển vẫn có: {fields}.',
    'write.memory.details':
        'Đã đọc ngược lại, và đúng như phải có. Bộ điều khiển cũng báo lỗi 9, "Đang ghi vào bộ nhớ", điều này có thể là bình thường cho đến khi khởi động lại. Chỉ khi khởi động lại mới biết cài đặt có được lưu hay không.',
    'write.mixed.details':
        'Bộ điều khiển không xác nhận lần ghi này. Cho đến khi khởi động lại, nó có thể hiển thị lẫn lộn cài đặt cũ và mới, nên không thể ghi gì trước lúc đó.',
    'write.waits':
        'Không phải mọi thứ đều giống như đã gửi. Trước khi khởi động lại, điều đó không cho biết gì về những gì đã được lưu.',
    'write.fault9':
        'Lỗi 9, "Đang ghi vào bộ nhớ", là bình thường giữa một lần ghi và một lần khởi động lại. Nó không cho biết gì về việc cài đặt có được lưu hay không.',
    'write.failed.details':
        'Lỗi 9, "Đang ghi vào bộ nhớ", vẫn còn sau khi khởi động lại. Điều đó không như dự kiến. Có thể có gì đó không ổn với các cài đặt đã lưu.',
    'write.kept.details':
        'Đã so sánh lúc {time}, sau khi khởi động lại bộ điều khiển. Mọi thứ đều đúng như phải có.',
    'write.learned.details':
        'Chế độ tự học đã tìm ra các giá trị này: {values}.',
    'write.old.details':
        'Đã đọc ngược lại hai lần. Đây là những cài đặt đúng gần nhất, từ trước lần ghi này hoặc trước một lần ghi bị trục trặc sớm hơn.',
    'write.old.kept':
        'Đã đọc sau khi khởi động lại bộ điều khiển. Đây là những cài đặt đúng gần nhất.',
    'write.old.waits':
        'Các thay đổi không có ở đó. Chỉ khi khởi động lại mới biết những gì đã được lưu.',
    'write.old.refused':
        'Mọi thứ đã được gửi, nhưng các thay đổi không có ở đó. Một số bộ điều khiển không cho phép thay đổi.',
    'write.old.interrupted':
        'Lần ghi bị gián đoạn, và không có phần nào của nó ở đó.',
    'write.old.lost':
        'Cài đặt mới đã có ở đó sau lần ghi, nhưng bộ điều khiển không giữ chúng.',
    'write.count': 'Đúng như đã gửi: {count} trên {total}.',
    'write.stillOld': '{field}: vẫn là {now}. Đáng lẽ phải là {wanted}.',
    'write.isOther': '{field}: hiện là {now}. Đáng lẽ phải là {wanted}.',
    'write.alsoOther': 'Cũng khác: {fields}.',
    'write.canOther':
        'Nhiều khả năng là cài đặt bus CAN: hiện là {now}. Đáng lẽ phải là {wanted}.',
    'write.noMemoryState': 'Bộ điều khiển không cho biết nó có lỗi hay không.',
    'write.notConfirmed':
        'Bộ điều khiển không xác nhận rằng nó đã nhận được cài đặt. Điều đó có thể là bình thường đối với phiên bản này. Hãy kiểm tra lại sau khi khởi động lại.',
    'write.otherBytes': 'Dữ liệu chưa rõ ý nghĩa đã thay đổi, tại: {bytes}.',
    'write.unknown.details':
        'Cài đặt đã được gửi, nhưng không thể đọc ngược lại. Bộ điều khiển có thể có tất cả, một phần hoặc không có cài đặt nào trong số đó.',
    'write.unknown.blind':
        'Mọi thứ đã được gửi, nhưng bộ điều khiển không trả lời. Điều đó là bình thường cho đến khi khởi động lại.',
    'write.others': 'Nếu cách đó không hiệu quả hoặc không phải điều bạn muốn:',
    'write.step.doNotDrive':
        'Đừng sử dụng xe cho đến khi sự cố này được giải quyết.',
    'write.step.doNotDriveThat':
        'Đừng sử dụng chiếc xe đó cho đến khi sự cố này được giải quyết.',
    'write.step.keepOn': 'Nếu có thể, tạm thời hãy để xe bật.',
    'write.step.connect': 'Hãy kiểm tra các đầu cắm và kết nối lại.',
    'write.step.compare': 'Hãy đọc và so sánh. Việc đó không thay đổi gì.',
    'write.step.compareAfter':
        'Khi Revvia hỏi, hãy chọn "Cùng một bộ, đã được tắt". Nếu Revvia không hỏi, hãy dùng "Đã tắt và bật lại, so sánh".',
    'write.step.restart': 'Tắt xe, chờ vài giây, rồi bật lại.',
    'write.step.anyway':
        'Hoặc dùng "Vẫn kiểm tra", nếu đối với bạn chỉ cần khớp là đủ.',
    'write.step.restartButton':
        'Nhấn "Khởi động lại bộ điều khiển". Revvia sẽ làm phần còn lại. Nếu cách đó không được, hãy làm các bước sau:',
    'write.step.restartNow': 'Hãy tắt xe rồi bật lại.',
    'write.step.restartToUse':
        'Tắt xe, chờ vài giây, rồi bật lại. Một số cài đặt có thể chỉ được dùng sau đó.',
    'write.step.learning':
        '⚠ Chế độ tự học đang bật: động cơ có thể tự quay vào lần khởi động tiếp theo. Trước tiên hãy gắn động cơ chắc chắn, hoặc đặt xe lên giá đỡ, các bánh chủ động được nhấc khỏi mặt đất.',
    'write.step.learningRestart':
        'Tắt xe, chờ 10 giây, rồi bật lại. Hãy để động cơ hoàn tất.',
    'write.step.learningPort':
        'Khi động cơ đã xong, hãy đặt cổng này về chức năng cũ, và ghi thay đổi đó: {ports}. Đừng ghi toàn bộ bản sao lưu. Như vậy sẽ xóa mất những gì đã học được.',
    'write.step.checkAgain':
        'Khi Revvia hỏi, hãy chọn "Cùng một bộ, đã được tắt". Nếu Revvia không hỏi, hãy dùng "Đã tắt và bật lại, so sánh". Chỉ việc này mới cho thấy cài đặt đã được giữ.',
    'write.step.checkMemory':
        'Khi Revvia hỏi, hãy chọn "Cùng một bộ, đã được tắt". Nếu Revvia không hỏi, hãy dùng "Đã tắt và bật lại, so sánh".',
    'write.step.checkOld':
        'Khi Revvia hỏi, hãy chọn "Cùng một bộ, đã được tắt". Nếu Revvia không hỏi, hãy dùng "Đã tắt và bật lại, so sánh". Chỉ việc này mới cho thấy cài đặt cũ được giữ.',
    'write.step.canId':
        'Không trả lời sau khi khởi động? CAN ID hoặc cài đặt bus CAN có thể đã khác. Hãy nhấn "Thử lại", khi đó Revvia cũng tìm các CAN ID khác. Nếu không được, hãy dùng giắc nối tiếp, hoặc ghi cài đặt cũ mà không đọc trước.',
    'write.step.power':
        'Nếu nó không trả lời, hãy tắt xe, chờ 10 giây, bật lại, rồi kết nối lại.',
    'write.step.oldAgain':
        'Bộ điều khiển có cài đặt trước đó, và không có gì trong những thứ đã gửi từ đó đến nay. Bạn có thể thử thêm một lần nữa.',
    'write.step.tryAgain':
        'Để thử thêm một lần nữa, hãy dùng "Mở cài đặt đáng lẽ phải có", và ghi chúng.',
    'write.step.memoryStays':
        'Cho đến lúc đó, không ai biết cài đặt có được giữ hay không. Nếu lỗi vẫn còn sau khi khởi động lại, có thể có gì đó không ổn với các cài đặt đã lưu.',
    'write.step.repair':
        'Bộ điều khiển có thể cần được sửa chữa. Bạn có thể khởi động lại nó và so sánh thêm một lần nữa.',
    'write.step.accept':
        'Nếu nó không bao giờ nhận những giá trị này, hoặc bạn đã thay đổi chúng bằng phần mềm khác, bạn có thể giữ những gì bộ điều khiển có.',
    'write.step.keep':
        'Revvia không thể ghi những gì vẫn còn khác. Bạn có thể giữ những gì bộ điều khiển có.',
    'write.step.keepOther':
        'Nếu khác biệt vẫn còn và mọi thứ hoạt động, hãy dùng "Giữ những gì bộ điều khiển có". Khi đó Revvia ngừng cảnh báo.',
    'write.step.report': 'Hãy lưu báo cáo sự cố, và dùng nó để nhờ trợ giúp.',
    'write.step.wrongOne':
        'Nếu thực ra đây là một bộ điều khiển khác, đừng ghi vào nó. Hãy kết nối lại, và chọn "Một bộ khác".',
    'write.step.model':
        'Revvia không bao giờ ghi số mẫu sau khi đọc. Phần mềm gốc đổi số mẫu mà nó không biết thành 5, và số mẫu giữ nguyên như vậy.',
    'write.step.maybeLearned':
        'Nếu động cơ đã tự học kể từ lần ghi, hãy dùng "Giữ những gì bộ điều khiển có". Nếu chưa, bộ điều khiển đã không giữ những gì được gửi: hãy dùng "Mở cài đặt đáng lẽ phải có", và ghi chúng.',
    'write.step.writeAgain':
        'Hãy dùng "Mở cài đặt đáng lẽ phải có", và ghi chúng.',
    'write.step.stop':
        'Đừng ghi lại cùng nội dung đó, vì nó đã không thành công. Hãy lưu báo cáo sự cố, và dùng nó để nhờ trợ giúp.',
    'write.step.factory':
        'Đừng ghi lại cùng nội dung đó. Trong chế độ nhà máy, một lần ghi không lưu cài đặt nào, chỉ lưu các giới hạn trên bị ẩn. Số 15 ở mục hãng có thể khởi động chế độ đó, và ở một số phiên bản là giới hạn thấp áp đúng bằng 2,1 V. Liên kết dưới đây giải thích cách thoát ra.',
    'write.step.limited':
        'Đừng ghi lại cùng nội dung đó. Bộ điều khiển có thể đã hạ giá trị xuống một giới hạn bị ẩn, mà Revvia không thể đọc hoặc thay đổi. Hãy lưu báo cáo sự cố, hoặc tiếp tục với giá trị thấp hơn.',
    'write.step.restore':
        'Để quay lại như cũ, hãy dùng "Mở cài đặt trước đó", và ghi chúng.',
    'write.step.noBackup':
        'Lần ghi này không có bản sao lưu. Để quay lại như cũ, hãy mở một tệp cài đặt và ghi nó.',
    'write.step.connectThat':
        'Hãy kết nối bộ điều khiển đã được ghi, và cho biết đó là cùng một bộ. Sau đó nó sẽ được so sánh.',
    'write.step.blind':
        'Nếu bộ điều khiển không bao giờ trả lời, hãy mở cài đặt bằng các nút bên dưới, và ghi chúng mà không đọc trước. Tùy chọn này xuất hiện khi bộ điều khiển được kết nối và im lặng.',
    'write.step.blindHelp':
        'Hãy dùng giắc nối tiếp của bộ điều khiển, hoặc lưu báo cáo sự cố bên dưới và nhờ trợ giúp.',
    'write.button.compare': 'Đọc và so sánh',
    'write.button.connect': 'Kết nối',
    'write.button.isSame': 'Thực ra là cùng một bộ',
    'write.button.report': 'Lưu báo cáo sự cố',
    'write.button.restart': 'Khởi động lại bộ điều khiển',
    'write.button.restarted': 'Đã tắt và bật lại, so sánh',
    'write.button.accept': 'Giữ những gì bộ điều khiển có',
    'write.button.anyway': 'Vẫn kiểm tra',
    'write.button.base': 'Mở cài đặt trước đó',
    'write.button.wanted': 'Mở cài đặt đáng lẽ phải có',
    'write.button.close': 'Đóng thông báo này',
    'write.closeTitle': 'Đóng cảnh báo này?',
    'write.closeQuestion':
        'Sự cố chưa được giải quyết, và Revvia sẽ không nhắc bạn lần nữa. Nó chỉ hỏi đây là bộ điều khiển nào trước lần ghi tiếp theo.',
    'write.closeAction': 'Đóng cảnh báo',
    'write.acceptTitle': 'Giữ những gì bộ điều khiển có?',
    'write.acceptQuestion':
        'Revvia coi những giá trị này là đúng và ngừng cảnh báo.',
    'write.backups': 'Các bản sao lưu trên thiết bị này',
    'write.backupsHelp':
        'Từ trước mỗi lần ghi trong 20 lần ghi gần nhất. Xóa dữ liệu của trang này sẽ xóa chúng.',
    'write.backupLabel': '{time}, trước khi thay đổi: {what}',
    'write.sentName': 'Mong muốn lúc {time}',
    'write.beforeName': 'Trước {time}',
    'write.open': 'Mở',
    'write.openLabel': 'Mở: {name}',
    'write.showAll': 'Xem tất cả',
    'write.showRows': 'Xem tất cả cài đặt',
    'write.save': 'Lưu thành tệp',
    'write.saveLabel': 'Lưu thành tệp: {name}',

    // What a dangerous change can do. See controller/risks.ts for the sources.
    'risk.batteryCurrent':
        'Dòng pin quá lớn, kể cả khi sạc bằng phanh, có thể làm cháy bộ điều khiển. Mạch bảo vệ của pin cũng có thể ngắt điện khi đang chạy.',
    'risk.brakeSwitch':
        'Nếu giá trị này không khớp với công tắc phanh, động cơ có thể tiếp tục kéo trong khi bạn phanh. Ở các phiên bản khác, đây là chức năng giảm tiếng ồn động cơ, và động cơ có thể quay quá nhanh ở tốc độ cao.',
    'risk.calibration':
        'Nếu số này sai, các giới hạn điện áp và dòng điện có thể không bảo vệ được pin và bộ điều khiển. Các tài liệu hướng dẫn cho rằng không cần thay đổi giá trị này.',
    'risk.canId':
        'Việc này nhiều khả năng thay đổi CAN ID của bộ điều khiển. Các chương trình khác và màn hình của xe có thể không còn liên lạc được với nó nữa.',
    'risk.directionPort':
        'Theo tên gọi, chức năng này thay đổi chiều quay của động cơ, có thể theo một góc. Nếu không khớp, động cơ có thể rung giật, quay sai chiều hoặc quay mất kiểm soát, có thể cả khi đang chạy.',
    'risk.fluxWeakening':
        'Quá mức có thể làm yếu vĩnh viễn nam châm của động cơ và làm cháy bộ điều khiển.',
    'risk.interlockPort':
        'Theo tên gọi, chức năng này dừng động cơ vào những lúc nhất định, chẳng hạn khi đang đỗ (P) hoặc khi không có người ngồi trên ghế. Nếu không có nó, hoặc nếu tín hiệu sai, động cơ có thể chạy bất ngờ.',
    'risk.limpHomePort':
        'Khi chức năng này đang bật, xe có thể chạy tiến hoặc chạy lùi mà không cần đến cần ga. Thường thì trước đó phải có lỗi cần ga hoặc lỗi phanh, nhưng không phải ở mọi phiên bản. Xe có thể tiếp tục chạy sau khi chức năng này tắt. Khi đó, hãy giữ phanh và tắt xe. Chỉ thử chế độ chạy chậm về nhà khi các bánh chủ động được nhấc khỏi mặt đất.',
    'risk.motorMatch':
        'Nếu giá trị này không khớp với động cơ, động cơ có thể rung giật, quay sai chiều hoặc quay mất kiểm soát.',
    'risk.outputPort':
        'Khi đó bộ điều khiển xuất tín hiệu ra chân này thay vì đọc nó. Nếu có công tắc hoặc cảm biến trên chân đó, bộ điều khiển có thể bị hỏng.',
    'risk.overvoltage': 'Nếu quá cao, pin và bộ điều khiển có thể bị hỏng.',
    'risk.phaseCurrent':
        'Các tài liệu hướng dẫn nói rằng chỉ được giảm dòng pha. Dòng quá lớn, hoặc kéo dài quá lâu, sẽ làm bộ điều khiển quá nhiệt và cháy.',
    'risk.powerPort':
        'Dành cho rơ-le chính hoặc mạch sạc trước (pre-charge) của nó. Nếu sai, xe có thể không bật được, mất điện khi đang chạy, hoặc làm hỏng rơ-le.',
    'risk.regeneration':
        'Việc này sạc pin. Nếu quá mức, mạch bảo vệ của pin có thể ngắt pin, và bộ điều khiển có thể bị cháy.',
    'risk.reversePort':
        'Xe có thể tự chạy lùi khi chức năng này đang bật, không cần đến cần ga. Phanh giữ xe lại. Trong một số phiên bản, việc này có thể không kết thúc khi chức năng này tắt, mà chỉ kết thúc khi tắt xe. Chỉ thử khi các bánh chủ động được nhấc khỏi mặt đất.',
    'risk.reverseSpeed':
        'Một tài liệu hướng dẫn nói rằng đừng dùng quá 30 % khi lùi, vì có thể xảy ra tai nạn.',
    'risk.safetyPort':
        'Dành cho phanh, chân chống nghiêng hoặc nút dừng khẩn cấp. Nếu sai, động cơ có thể tiếp tục chạy khi nó phải dừng, hoặc phanh có thể tác động khi đang chạy.',
    'risk.secureBoot':
        'Xe có thể sẵn sàng chạy ngay khi bật, mà không cần công tắc an toàn. Động cơ có thể quay bất ngờ.',
    'risk.selfLearning':
        'Động cơ có thể tự quay vào lần khởi động tiếp theo, để học góc và số cặp cực của nó. Hãy gắn động cơ chắc chắn, hoặc đặt xe lên giá đỡ, các bánh chủ động được nhấc khỏi mặt đất. Sau đó trả lại chức năng cũ cho cổng. Chỉ một số phiên bản làm điều này.',
    'risk.startPhaseCurrent':
        'Một tài liệu hướng dẫn nói rằng dòng pha khởi động không được cao hơn giới hạn dòng pha. Bộ điều khiển có thể quá nhiệt và cháy.',
    'risk.temperature':
        'Động cơ hoặc bộ điều khiển nóng hơn trước khi được bảo vệ, và có thể bị hỏng.',
    'risk.temperaturePort':
        'Cổng này có cảm biến nhiệt độ động cơ. Nếu không có đúng chức năng, bộ điều khiển có thể không nhận biết động cơ quá nóng. Các tài liệu hướng dẫn nói rằng đừng thay đổi cổng này.',
    'risk.throttleEnd':
        'Toàn bộ công suất bắt đầu từ điện áp này. Nếu nó thấp hơn, chỉ mở nhẹ cần ga cũng có thể đã cho toàn bộ công suất.',
    'risk.throttlePort':
        'Ở một số phiên bản, chức năng này lấy tín hiệu cần ga từ bus CAN. Động cơ có thể quay dù không dùng cần ga, hoặc không theo cần ga.',
    'risk.throttleProtect':
        'Bộ điều khiển có thể không nhận biết dây cần ga bị đứt. Động cơ có thể chạy dù không dùng cần ga.',
    'risk.throttleStart':
        'Nếu giá trị này thấp hơn điện áp khi cần ga nhả hết, động cơ có thể tự khởi động ngay khi xe được bật.',
    'risk.undervoltage':
        'Pin có thể bị xả quá mức. Nếu mạch bảo vệ của pin ngắt pin lúc đang có tải, bộ điều khiển có thể bị cháy.',
    'risk.weakFlux':
        'Nếu số này sai, động cơ có thể rung giật, mất công suất hoặc quá nóng ở tốc độ cao. Một tài liệu hướng dẫn nói rằng đừng thay đổi giá trị này. Hãy thay đổi từng bước nhỏ, và quan sát các giá trị trục động cơ.',
    'risk.brand':
        '15 không phải là một hãng. Khi đó một lần ghi không lưu cài đặt nào, chỉ lưu mẫu và các giới hạn trên bị ẩn, và bộ điều khiển có vẻ như chỉ cho đọc.',
    'risk.currentTimeOff':
        'Ở một phiên bản firmware, khi đó giới hạn dòng ở chế độ thể thao áp dụng suốt thời gian, ở mọi cấp, thay vì giảm xuống "Giới hạn dòng sạc".',
    'risk.hillDescent':
        'Một tài liệu hướng dẫn nói rằng chức năng này không phù hợp với động cơ trong bánh xe (hub), vì trục động cơ có thể bị lỏng.',
    'risk.hillHold':
        'Chức năng này ngừng giữ khi bộ điều khiển quá nóng, và xe có thể trôi đi.',
    'risk.phaseTime':
        'Dòng điện quá lớn trong thời gian quá dài làm bộ điều khiển quá nhiệt và cháy. 0 tắt chức năng bảo vệ này.',
    'risk.rateOfDecline':
        'Động cơ có thể tiếp tục kéo lâu hơn bạn nghĩ sau khi bạn nhả cần ga.',
    'risk.speedLimitsOff':
        'Các giới hạn cho cấp tốc độ, chức năng giới hạn tốc độ, lùi và hỗ trợ dắt xe chỉ hoạt động khi mục này đang bật. Xe có thể chạy nhanh hơn dự kiến rất nhiều, kể cả khi lùi.',
    'risk.startingTorque':
        'Với giá trị lớn hơn 0, xe có thể tự chạy đi khi được bật.',

    // Electrical safety. The second is next to every advice about faults
    // that is about wires, plugs or the relay. The first is above those faults.
    'safety.highVoltage':
        'Nguy hiểm, điện áp cao: 48 đến 96 V, cao hơn khi pin đầy. Điện giật hoặc chập mạch có thể gây chết người, kể cả khi xe đã tắt.',
    'safety.wiring': 'Điện áp cao, kể cả khi xe đã tắt.',
    'notice.bridge.busFailed':
        'Có quá nhiều lỗi trên bus CAN, nên bộ chuyển đổi đã ngừng gửi. Hãy kiểm tra đầu cắm và dây, rồi ngắt kết nối và kết nối lại.',
    'notice.bridge.otherAdapter':
        'Một bộ chuyển đổi khác cũng đang trao đổi với bộ điều khiển. Hãy ngắt kết nối hoặc rút nó ra.',
    'notice.bridge.pair':
        'Nếu thiết bị của bạn hỏi về ghép đôi, hãy chấp nhận. Đây có phải là lần đầu dùng bộ chuyển đổi này với thiết bị này, hoặc bộ chuyển đổi đã quên thiết bị này không? Nếu có, hãy xóa "Revvia CAN Bridge" trong cài đặt Bluetooth của thiết bị này nếu nó có ở đó. Giữ nút lớn của bộ chuyển đổi trong 3 giây cho đến khi nó nháy màu xanh lơ (xanh dương pha xanh lá), thả ra, và kết nối lại trong vòng 60 giây.',
    'notice.bridge.vehicle':
        'Bộ chuyển đổi không nghe thấy gì trên bus CAN. Hãy bật xe, và kiểm tra đầu cắm.',

    // Messages above the tabs
    'notice.cancelled':
        'Chưa chọn bộ chuyển đổi nào. Nếu nó không có trong danh sách, hãy kiểm tra đầu cắm và nguồn điện của nó.',
    'notice.closing': 'Đang đóng kết nối trước đó đã.',
    'notice.connecting':
        'Đang kết nối. Nếu trình duyệt hiện một danh sách, hãy chọn bộ chuyển đổi của bạn.',
    'notice.file': 'Đang xem tệp {name}, không phải bộ điều khiển.',
    'notice.fileUnknown':
        'Đang xem tệp {name}. Bộ điều khiển có thể có cài đặt khác.',
    'notice.fileSame':
        'Đang xem tệp {name}. Bộ điều khiển có cùng các cài đặt đó.',
    'notice.last':
        'Đọc lúc {time}, không phải trực tiếp. Bộ điều khiển bây giờ có thể đã khác.',
    'notice.locked':
        'Bộ điều khiển này đang bị khóa. Với số 15 ở mục hãng, nó không lưu cài đặt nào mà bạn ghi.',
    'notice.channel':
        'Bộ điều khiển này dùng kênh CAN {channel}, nên các thiết bị khác có thể không nghe thấy nó. Hãy để xe bật cho đến khi bộ điều khiển trở lại kênh A.',
    'notice.noAnswer':
        'Bộ điều khiển không trả lời. Hãy bật xe, và kiểm tra bộ chuyển đổi.',
    'notice.noAnswerBluetooth':
        'Bộ chuyển đổi Bluetooth thông dụng không có bus CAN. Nó chỉ hoạt động trên giắc nối tiếp của bộ điều khiển.',
    'notice.write.running':
        'Đang ghi cài đặt vào bộ điều khiển. Hãy để xe bật.',
    'notice.write.problem': 'Một lần ghi đã không kết thúc tốt đẹp.',
    'notice.write.compare':
        'Cài đặt mới vẫn chưa được so sánh sau khi khởi động lại. Hãy tắt xe rồi bật lại, kết nối, và so sánh.',
    'notice.write.compareOld':
        'Bộ điều khiển có cài đặt từ trước lần ghi cuối. Hãy tắt xe rồi bật lại, kết nối, và so sánh.',
    'notice.write.memory':
        'Chỉ khi khởi động lại mới biết lần ghi cuối đã lưu những gì. Hãy tắt xe rồi bật lại, kết nối, và so sánh.',
    'notice.write.otherData':
        'Sau lần ghi cuối, một số dữ liệu chưa rõ ý nghĩa bị khác. Điều đó có thể là bình thường.',
    'notice.write.unreadable':
        'Không đọc được một số dữ liệu đã lưu về một lần ghi. Dữ liệu đó có thể nói về một sự cố chưa được giải quyết.',
    'notice.silent':
        'Nếu bộ điều khiển không bao giờ trả lời, bạn cũng có thể ghi mà không đọc trước.',
    'notice.write.learning':
        'Một cổng vẫn đang được đặt ở chế độ tự học. Động cơ có thể tự quay vào lần khởi động tiếp theo. Hãy đặt cổng về như cũ khi tự học xong.',
    'notice.reconnecting': 'Kết nối bị ngắt. Đang kết nối lại ...',

    // Tabs without settings

    // What happened to changes that were not stored in the controller
    'edits.discarded':
        'Các thay đổi của bạn đã bị bỏ, vì bây giờ bộ điều khiển có cài đặt khác. Đây có thể là một bộ điều khiển khác. Đã bỏ: {fields}.',
    'edits.fileDiscarded':
        'Tệp đã bị đóng hoặc thay thế. Các thay đổi đã bỏ: {fields}.',
    'edits.kept':
        'Kết nối mới, cùng cài đặt, nên các thay đổi của bạn vẫn còn ở đây: {fields}. Hãy hoàn tác chúng nếu đây là một bộ điều khiển khác.',
    'empty.noAnswer':
        'Không có gì để hiển thị cho đến khi bộ điều khiển trả lời.',
    'empty.notConnected':
        'Hãy kết nối với bộ điều khiển, hoặc mở một tệp cài đặt.',
    'empty.unsupported':
        'Trình duyệt này không thể kết nối với bộ điều khiển, nhưng bạn có thể mở một tệp cài đặt.',
    'empty.waiting': 'Đang chờ bộ điều khiển.',

    // Times
    'time.minutes': '{count} phút',
    'time.seconds': '{count} s',

    // File tab
    'file.settings': 'Cài đặt',
    'file.open': 'Mở tệp cài đặt',
    'file.saveSettings': 'Lưu tệp cài đặt',
    'file.changes': 'Tệp được lưu sẽ có {changes}.',
    'file.read': 'Đọc lại',
    'file.showFile': 'Xem tệp đã mở',
    'file.writing': 'Sao lưu và ghi',
    'file.backups': 'Sao lưu và ghi',
    'file.live': 'Dữ liệu trực tiếp',
    'file.liveHelp': 'Kể từ khi mở ứng dụng. Mất khi đóng ứng dụng.',
    'file.saveLive': 'Lưu dữ liệu trực tiếp (CSV)',
    'file.clearLive': 'Xóa dữ liệu trực tiếp',
    'file.clearLiveQuestion':
        'Xóa biểu đồ, thống kê và lỗi? Không thể hoàn tác việc này.',
    'file.liveCleared': 'Đã xóa dữ liệu trực tiếp',
    'file.report': 'Báo cáo sự cố',
    'file.reportHelp':
        'Dành cho tác giả, khi có gì đó không hoạt động. Báo cáo có cài đặt, các bộ chuyển đổi, trình duyệt và mẫu điện thoại của bạn, kể cả từ các kết nối trước. Bất cứ ai nhận được báo cáo đều có thể đọc những điều đó.',
    'file.saveReport': 'Lưu báo cáo sự cố',
    'file.eraseReport': 'Xóa báo cáo sự cố',
    'file.eraseReportQuestion':
        'Xóa báo cáo sự cố? Một sự cố có thể khó lặp lại. Không thể hoàn tác việc này.',
    'file.reportErased': 'Đã xóa báo cáo sự cố',
    'file.saved': 'Đã lưu {name} vào thư mục tải xuống của bạn',
    'file.savedChanges':
        'Đã lưu {name}, với {changes}. Bộ điều khiển không bị thay đổi.',
    'file.without': 'Không có trong tệp, vì không thể dùng được: {fields}.',
    'file.unfinished': 'Không có trong tệp, vì chưa nhập xong: {fields}.',
    'source.none': 'Chưa có cài đặt nào để lưu.',
    'source.controller': 'Đang hiển thị: bộ điều khiển, đọc lúc {time}.',
    'source.expired':
        'Đang hiển thị: bộ điều khiển, đọc lúc {time}. Từ đó đến nay nó không phải lúc nào cũng trả lời, và bây giờ có thể đã khác.',
    'source.file': 'Đang hiển thị: tệp {name}, không phải bộ điều khiển.',
    'source.last':
        'Đang hiển thị: bộ điều khiển, đọc lúc {time} trước khi ngắt kết nối. Không phải trực tiếp.',

    // Saved settings and comparing
    'saved.title': 'Cài đặt đã lưu',
    'saved.link': 'Cài đặt đã lưu và so sánh',
    'saved.new': 'Lưu với một tên',
    'saved.name': 'Tên',
    'saved.note': 'Ghi chú',
    'saved.save': 'Lưu',
    'saved.done': 'Đã lưu: {name}',
    'saved.withChanges': 'Bao gồm {changes} của bạn.',
    'saved.without': 'Không bao gồm, vì chưa thể dùng được: {fields}.',
    'saved.noName': 'Hãy nhập tên.',
    'saved.nameTaken': 'Tên này đã được dùng.',
    'saved.failed':
        'Không thể lưu. Trình duyệt không còn chỗ hoặc không cho phép.',
    'saved.unreadable':
        'Dữ liệu lưu ở đây bị hỏng hoặc thuộc phiên bản Revvia mới hơn. Dữ liệu này không bị thay đổi.',
    'saved.gone': 'Các cài đặt này đã bị xóa trong một tab khác.',
    'saved.list': 'Đã lưu trong trình duyệt này',
    'saved.none': 'Chưa lưu gì cả.',
    'saved.help':
        'Xóa dữ liệu của trang này sẽ xóa chúng. Hãy lưu những cài đặt quan trọng thành tệp nữa.',
    'saved.rename': 'Đổi tên',
    'saved.renameLabel': 'Đổi tên: {name}',
    'saved.delete': 'Xóa',
    'saved.deleteQuestion':
        'Xóa các cài đặt đã lưu này? Không thể hoàn tác việc này.',
    'saved.sameAsController': 'Giống bộ điều khiển',
    'saved.different': 'Khác với bộ điều khiển: {count}',
    'saved.same': 'Bộ điều khiển có cài đặt giống với: {name}.',
    'saved.differentFrom':
        'Số cài đặt của bộ điều khiển khác với "{name}": {count}.',
    'saved.compare': 'So sánh',
    'saved.compareLabel': 'So sánh: {name}',
    'saved.compareHelp':
        'Để so sánh, hãy lưu cài đặt, mở tệp hoặc đọc bộ điều khiển.',
    'saved.controller': 'Bộ điều khiển, đọc lúc {time}',
    'saved.file': 'Tệp: {name}',
    'saved.backup': 'Bản sao lưu: {name}',
    'saved.count': 'Số điểm khác: {count}',
    'saved.noDifference': 'Không có điểm khác',
    'saved.ignored':
        'Không so sánh, vì bộ điều khiển tự thay đổi chúng: byte {bytes}.',
    'saved.unknownData': 'Dữ liệu chưa rõ ý nghĩa',
    'saved.byte': 'Byte {number}',

    // Problems. The code of the problem is added to these.
    'problem.unknown': 'Đã xảy ra sự cố. Chi tiết:',
    'problem.alreadyConnected':
        'Một kết nối khác vẫn đang mở. Hãy ngắt nó trước.',
    'problem.blocked':
        'Trình duyệt đã chặn bộ chuyển đổi. Hãy kiểm tra các quyền của trang này, và tải lại trang.',
    'problem.bluetoothUnavailable':
        'Bluetooth không khả dụng. Hãy bật nó, và cho phép trình duyệt dùng nó.',
    'problem.bluetoothUnreachable':
        'Bộ chuyển đổi không phản hồi. Hãy kiểm tra nguồn điện của nó, lại gần hơn, và ngắt nó khỏi các thiết bị khác.',
    'problem.bluetoothLost':
        'Đã mất kết nối Bluetooth. Hãy lại gần hơn, và kết nối lại.',
    'problem.notAnAdapter':
        'Thiết bị đó không phải là bộ chuyển đổi nối tiếp. Hãy kết nối lại và chọn một thiết bị khác.',
    'problem.adapterUnsupported':
        'Bộ chuyển đổi Bluetooth này chưa được hỗ trợ. Vui lòng lưu báo cáo sự cố trong tab Tệp và gửi cho tác giả.',
    'problem.bridgeBusFailed':
        'Có quá nhiều lỗi trên bus CAN, nên không có gì được gửi. Hãy kiểm tra đầu cắm và dây, rồi ngắt kết nối và kết nối lại.',
    'problem.bridgeForSettings':
        'Bộ chuyển đổi này đang được kết nối cho cài đặt. Trước tiên hãy ngắt kết nối nó trên trang "Kết nối", rồi bắt đầu thu lại.',
    'problem.bridgeInUse':
        'Một điện thoại, máy tính hoặc chương trình khác đang dùng bộ chuyển đổi này, qua Bluetooth hoặc USB. Trước tiên hãy ngắt kết nối nó ở đó, rồi thử lại.',
    'problem.bridgeIncomplete':
        'Không phải tất cả cài đặt đều đến được bộ điều khiển, nên nó không lưu gì.',
    'problem.bridgeNoUsb':
        'Không có phản hồi qua USB. Việc này cần một Revvia CAN Bridge có phần mềm phiên bản 2.2 trở lên. Nếu phiên bản của nó cũ hơn, hãy cài phiên bản mới nhất, hoặc kết nối nó qua Bluetooth.',
    'problem.bridgeNotRestarted':
        'Bộ chuyển đổi không khởi động lại bộ điều khiển. Hãy tắt xe rồi bật lại.',
    'problem.bridgeNotSent':
        'Bộ chuyển đổi không ghi gì. Hãy kiểm tra cài đặt, và thử lại.',
    'problem.bridgeReadFirst':
        'Bộ chuyển đổi này chỉ ghi vào bộ điều khiển sau khi đọc cài đặt của nó.',
    'problem.bridgeRecords':
        'Bộ chuyển đổi này hiện đang thu. Trước tiên hãy dừng thu trên trang "Thu CAN", rồi kết nối lại.',
    'problem.bridgeRefused':
        'Bộ điều khiển đã từ chối cài đặt và không lưu gì.',
    'problem.bridgeSilent':
        'Bộ chuyển đổi không nghe thấy gì trên bus CAN. Hãy bật xe, kiểm tra đầu cắm, và kết nối lại.',
    'problem.bridgeSmallPackets':
        'Ở đây Bluetooth chỉ gửi các gói nhỏ, còn cài đặt cần các gói lớn hơn. Hãy ngắt kết nối và kết nối lại. Nếu cách đó không giúp được, hãy dùng điện thoại hoặc máy tính khác.',
    'problem.bridgeTooOld':
        'Phần mềm trên Revvia CAN Bridge này quá cũ cho việc này. Hãy cài phần mềm mới nhất.',
    'problem.bridgeUnreachable':
        'Bộ chuyển đổi không phản hồi. Hãy kiểm tra nguồn điện của nó, lại gần hơn, và ngắt nó khỏi các thiết bị khác. Bộ chuyển đổi đã quên thiết bị này phải không? Nếu vậy, hãy xóa "Revvia CAN Bridge" trong cài đặt Bluetooth của thiết bị này, giữ nút lớn của bộ chuyển đổi trong 3 giây cho đến khi nó nháy màu xanh lơ, và kết nối lại trong vòng 60 giây.',
    'problem.bridgeUnsupported': 'Bộ chuyển đổi này không thể làm việc này.',
    'problem.cableLost':
        'Đã mất kết nối với bộ chuyển đổi. Hãy kiểm tra đầu cắm USB, và kết nối lại.',
    'problem.cableOpen':
        'Bộ chuyển đổi không mở được. Hãy đóng các chương trình và trang khác đang dùng nó, hoặc cắm lại.',
    'problem.cableUnsupported':
        'Thiết bị USB này không hoạt động theo cách này. Hãy thử cách USB kia, hoặc một bộ chuyển đổi khác.',
    'problem.sendStuck': 'Bộ chuyển đổi ngừng nhận dữ liệu. Hãy kết nối lại.',
    'problem.sendFailed':
        'Gửi đến bộ chuyển đổi không thành công. Hãy kết nối lại.',
    'problem.notPaired':
        'Bộ chuyển đổi không biết thiết bị này. Nếu "Revvia CAN Bridge" có trong cài đặt Bluetooth của thiết bị này, trước tiên hãy xóa nó ở đó. Sau đó giữ nút lớn của bộ chuyển đổi trong 3 giây cho đến khi nó nháy màu xanh lơ, bắt đầu lại trong vòng 60 giây, và cho phép ghép đôi. Nếu đèn chuyển sang màu xanh lá sáng liên tục nhưng thiết bị này không kết nối, thì một thiết bị khác đã được ghép đôi: hãy giữ nút trong 10 giây để bộ chuyển đổi quên tất cả, rồi ghép đôi lại.',
    'problem.notListening':
        'Hiện tại bộ chuyển đổi không chỉ nghe, nên không có gì được thu. Nếu một tab hoặc chương trình khác đang dùng nó, trước tiên hãy ngắt kết nối nó ở đó, rồi bắt đầu lại. Nếu không, hãy ngắt nó khỏi xe.',
    'problem.notRecordingAdapter':
        'Đó không phải là bộ chuyển đổi CAN có phần mềm Revvia CAN Bridge. Hãy chọn một thiết bị khác.',
    'problem.adapterFormat':
        'Phần mềm của bộ chuyển đổi không phù hợp với phiên bản Revvia này. Hãy cập nhật cả hai.',
    'problem.adapterSettings':
        'Bộ chuyển đổi không nhận các cài đặt. Khi xe đang đỗ, hãy tắt rồi bật lại bộ chuyển đổi, và bắt đầu lại.',
    'problem.adapterChanged':
        'Một trang hoặc chương trình khác đã thay đổi cài đặt của bộ chuyển đổi, nên việc thu đã kết thúc. Mọi thứ cho đến lúc đó đã được lưu. Hãy đóng trang hoặc chương trình kia, và bắt đầu lại.',
    'problem.adapterInUse':
        'Một tab Revvia khác đang dùng bộ chuyển đổi. Hãy dừng việc thu của tab đó trước.',
    'problem.usbAccess':
        'Bộ chuyển đổi USB không mở được. Hãy đóng các chương trình và trang khác đang dùng nó, hoặc cắm lại. Đối với Linux, xem "Làm thế nào để bắt đầu?".',
    'problem.usbBusy':
        'Một chương trình hoặc driver khác đang dùng bộ chuyển đổi USB, chẳng hạn gs_usb trên Linux. Xem "Làm thế nào để bắt đầu?".',
    'problem.usbUnknown':
        'Đây không phải là bộ chuyển đổi CAN có phần mềm candleLight (gs_usb). Nếu nó là một cổng nối tiếp, hãy chọn loại bộ chuyển đổi USB kia.',
    'problem.usbNotSilent':
        'Bộ chuyển đổi USB này không thể hoạt động ở chế độ chỉ nghe, nên nó không được dùng. Phần mềm của nó có thể quá cũ.',
    'problem.usbBitRate':
        'Bộ chuyển đổi USB này không có tốc độ này. Hãy chọn tốc độ khác.',
    'problem.serialAccess':
        'Bộ chuyển đổi USB không mở được. Hãy đóng các chương trình và trang khác đang dùng nó, hoặc chờ một phút sau khi cắm. Đối với Linux, xem "Làm thế nào để bắt đầu?".',
    'problem.serialNotSilent':
        'Không được dùng, vì bộ chuyển đổi USB này có thể không chỉ nghe, và có thể gây nhiễu bus CAN. Xem "Làm thế nào để bắt đầu?" để biết phần mềm khác.',
    'problem.serialUnknown':
        'Thiết bị USB này không trả lời như một bộ chuyển đổi CAN. Hãy cắm lại, hoặc chọn loại kia.',
    'problem.usbSetup':
        'Bộ chuyển đổi USB không nhận các cài đặt. Hãy cắm lại và thử lại.',
    'problem.usbLost':
        'Đã mất bộ chuyển đổi USB, nên việc thu đã kết thúc. Mọi thứ cho đến lúc đó đã được lưu. Hãy rút bộ chuyển đổi khỏi máy tính, vì nó vẫn có thể hoạt động trên bus CAN. Sau đó bắt đầu một bản thu khác.',
    'problem.usbUnplugged':
        'Đã mất bộ chuyển đổi USB trước khi bắt đầu thu. Hãy cắm lại và thử lại.',
    'problem.storageFull':
        'Thiết bị này đã đầy. Những gì đã lưu trước đó vẫn còn. Hãy lưu các bản thu và chuyến đi của bạn thành tệp, rồi xóa chúng ở đây.',
    'problem.storageFailed':
        'Trình duyệt không thể lưu hoặc đọc dữ liệu này, có thể vì cửa sổ riêng tư hoặc thiết bị đã đầy. Những gì đã lưu trước đó vẫn còn.',
    'problem.recordingDeleted':
        'Mục này không còn trên thiết bị này nữa. Có thể một tab khác đã xóa nó.',
    'problem.rideFile':
        'Đây không phải là tệp chuyến đi của Revvia, hoặc nó đã bị thay đổi hoặc bị hỏng. Không có gì được lưu.',
    'problem.rideFileSize': 'Tệp này quá lớn đối với một chuyến đi.',
    'problem.rideOpening':
        'Một tab khác đã xóa chuyến đi này trong khi nó đang được mở. Không có gì được lưu. Hãy mở lại tệp.',
    'problem.rideVersion':
        'Tệp chuyến đi này là từ một phiên bản Revvia khác. Hãy cập nhật ứng dụng.',
    'problem.disconnected': 'Kết nối với bộ điều khiển đã kết thúc.',
    'problem.writeOffline': 'Không có kết nối với bộ điều khiển.',
    'problem.writeNoRead':
        'Bộ điều khiển không gửi cài đặt của nó. Hãy kiểm tra kết nối và thử lại.',
    'problem.writeReadsDiffer':
        'Hai lần đọc cài đặt không giống nhau. Hãy kiểm tra các đầu cắm và thử lại.',
    'problem.writeChanged':
        'Bộ điều khiển có cài đặt khác với cài đặt trên màn hình, hoặc đây là một bộ điều khiển khác. Hãy xem lại danh sách.',
    'problem.writeNoLive':
        'Bộ điều khiển không cho biết động cơ có đứng yên hay không. Hãy thử lại.',
    'problem.writeMixed':
        'Lần ghi cuối chưa được xác nhận, nên cài đặt có thể lẫn lộn cũ và mới. Không có gì được gửi. Trước tiên hãy khởi động lại bộ điều khiển.',
    'problem.writeMotor':
        'Động cơ đang quay. Hãy chờ cho đến khi nó đứng yên, và đừng chạm vào cần ga.',
    'problem.writeFault':
        'Bộ điều khiển báo một lỗi mới: của chính nó, của bộ nhớ, hoặc lỗi động cơ đã quay mất kiểm soát. Hãy tắt xe rồi bật lại. Nếu lỗi vẫn còn, trang này sẽ hỏi bạn có vẫn muốn ghi hay không.',
    'problem.writeFactory':
        'Không có gì được gửi. Những cài đặt này có thể khởi động một chế độ nhà máy không lưu cài đặt nào trong số đó, và bạn chưa xác nhận điều đó cho đúng những giá trị này. Hãy bắt đầu ghi lại, và đọc cảnh báo.',
    'problem.writeNoBackup':
        'Không thể lưu bản sao lưu, có thể vì cửa sổ riêng tư hoặc thiết bị đã đầy.',
    'problem.writeSlept':
        'Thiết bị này đã ngủ hoặc quá chậm, nên quá trình đã dừng. Hãy giữ màn hình bật.',
    'problem.writeNotRead':
        'Bộ điều khiển không gửi cài đặt của nó, hoặc không gửi giống nhau trong hai lần.',
    'problem.writeOnlyByHand':
        'Chế độ tự học hoặc chế độ nhà máy có thể đang bật. Vì vậy Revvia không tự khởi động lại bộ điều khiển này.',
    'problem.writeOtherTab':
        'Một tab Revvia khác đang ghi. Hãy chuyển sang tab đó.',
    'problem.writeTabBusy':
        'Một tab Revvia khác vẫn đang dùng kết nối. Hãy đóng tất cả các tab khác, và thử lại.',
    'problem.writeAnswers':
        'Rốt cuộc bộ điều khiển vẫn trả lời, nên không có gì được ghi khi chưa có bản sao lưu. Hãy chờ cài đặt của nó, và ghi theo cách thông thường. Nếu chúng không bao giờ hiện ra, hãy kiểm tra các đầu cắm.',
    'problem.writeNoise':
        'Không có gì được ghi. Có gì đó đã đến, nhưng không có câu trả lời hoàn chỉnh nào: kết nối kém, hoặc bộ chuyển đổi lặp lại những gì được gửi. Hãy kiểm tra các đầu cắm, hoặc dùng một bộ chuyển đổi khác.',
    'problem.writeOther':
        'Bạn đã nói rằng đây là một bộ điều khiển khác. Để so sánh, hãy kết nối bộ đã được ghi.',
    'problem.writeWhich':
        'Trước tiên hãy cho biết đây có phải là bộ điều khiển đã được ghi trước đó hay không.',
    'problem.writeCompared':
        'Bộ điều khiển đã được so sánh trước, và không có những gì đã được ghi trước đó. Hãy xem điều đó trên trang này trước khi bạn ghi.',
    'problem.writeUnreadable':
        'Không đọc được một số dữ liệu đã lưu về các lần ghi, và Revvia không ghi đè lên nó. Trước tiên hãy để nó riêng ra, bằng nút trên trang này.',
    'problem.fileSize':
        'Quá lớn đối với một tệp cài đặt. Hãy chọn một tệp .ini từ phần mềm này hoặc phần mềm gốc.',
    'problem.fileRead': 'Không thể đọc tệp. Hãy chọn lại.',
    'problem.fileLine':
        'Đây không phải là tệp cài đặt. Dòng {line} không phải là một số từ -128 đến 255.',
    'problem.fileCount':
        'Tệp cài đặt này không đầy đủ. Nó có {count} số thay vì {expected}.',
    'problem.fileUnchanged': 'Không có gì bị thay đổi.',
    'problem.readOnly': 'Không thể thay đổi mục này.',
    'problem.notANumber': 'Hãy nhập một số, dùng dấu chấm cho phần thập phân.',
    'problem.notAnOption': 'Hãy chọn một trong các tùy chọn.',
    'problem.notWhole': 'Hãy nhập một số nguyên.',
    'problem.tooManyDecimals': 'Số chữ số sau dấu chấm: tối đa {decimals}.',
    'problem.tooLow': 'Giá trị thấp nhất là {limit}.',
    'problem.tooHigh': 'Giá trị cao nhất là {limit}.',

    // Tabs
    'tab.dashboard': 'Tổng quan',
    'tab.basic': 'Cơ bản',
    'tab.gears': 'Cấp tốc độ',
    'tab.motor': 'Động cơ',
    'tab.ports': 'Cổng',
    'tab.file': 'Tệp',
    'tab.dangerous': 'Nguy hiểm',

    // Dashboard
    'dashboard.start': 'Bắt đầu',
    'dashboard.pause': 'Tạm dừng',
    'dashboard.axes': 'Hiện các giá trị trục động cơ (không có đơn vị)',
    'dashboard.range': 'Khoảng thời gian của biểu đồ',
    'dashboard.all': 'Tất cả',
    'dashboard.period': 'Khoảng thời gian',
    'dashboard.lastMinutes': '{minutes} phút gần nhất',
    'dashboard.since': 'Từ {time}',
    'dashboard.highest': 'Cao nhất',
    'dashboard.lowest': 'Thấp nhất',
    'dashboard.average': 'Trung bình',
    'dashboard.floating': 'Trung bình 5 s',
    'dashboard.ago': '{time} trước',
    'dashboard.now': 'bây giờ',
    'dashboard.lastData': 'Dữ liệu cuối lúc {time}, không phải trực tiếp.',
    'dashboard.gear': 'Cấp tốc độ',
    'dashboard.status': 'Trạng thái',
    'dashboard.legend':
        'Đường kẻ: trung bình trong 5 giây, xung quanh là từ giá trị thấp nhất đến cao nhất. Đỏ: vượt quá một giới hạn trong cài đặt, các bộ phận hoặc pin có thể bị hỏng. Vàng: gần giới hạn đó, và công suất có thể đã bị giảm. Nếu không có màu, không có giới hạn nào được biết hoặc ở gần.',
    'dashboard.historyNote':
        'Được giữ cho đến khi đóng ứng dụng. Để giữ nhiều hơn, hãy thu một chuyến đi trên trang Chuyến đi, hoặc lưu dữ liệu trong tab Tệp.',
    'dashboard.batteryLevelNote':
        'Mức pin do chính pin gửi trên bus CAN. Trên một số xe, giá trị này có thể sai.',
    'chart.danger': 'vùng đỏ',
    'chart.dangerReached': 'Đã chạm đến vùng đỏ.',
    'chart.warning': 'vùng vàng',
    'chart.warningReached': 'Đã chạm đến vùng vàng.',
    'chart.description':
        'Biểu đồ {label}: hiện tại {last}, thấp nhất {lowest}, cao nhất {highest}. Dùng các phím mũi tên để đọc giá trị.',

    // Faults that happened
    'faults.title': 'Các lỗi đã thấy',
    'faults.active': 'Đang có lỗi, thấy lần đầu lúc {first}',
    'faults.past': 'Thấy lần đầu lúc {first}, lần cuối lúc {last}',
    'faults.none': 'Không có lỗi',
    'faults.noneThen': 'Không có lỗi vào lúc đó',
    'faults.clear': 'Xóa các lỗi đã thấy',

    'faults.clearQuestion':
        'Xóa danh sách này? Các lỗi đang có sẽ hiện lại. Không có gì thay đổi trong bộ điều khiển.',
    'metric.rpm': 'Tốc độ động cơ',
    'metric.power': 'Công suất pin',
    'metric.current': 'Dòng pin',
    'metric.voltage': 'Điện áp pin',
    'metric.batteryLevel': 'Mức pin',
    'metric.controllerTemp': 'Nhiệt độ bộ điều khiển',
    'metric.motorTemp': 'Nhiệt độ động cơ',
    'metric.qCurrent': 'Dòng trục Q',
    'metric.dCurrent': 'Dòng trục D',
    'metric.qVoltage': 'Điện áp trục Q',
    'metric.dVoltage': 'Điện áp trục D',
    'gear.0': 'Thấp',
    'gear.1': 'Trung bình',
    'gear.2': 'Cao',
    'gear.3': 'Thể thao',
    'status.0': 'Nghỉ',
    'status.1': 'Khởi tạo',
    'status.2': 'Khởi động',
    'status.3': 'Chạy',
    'status.4': 'Dừng',
    'status.5': 'Phanh',
    'status.6': 'Chờ',
    'status.7': 'Lỗi',
    'flag.reverse': 'Lùi',
    'flag.park': 'Đỗ (P)',
    'flag.brake': 'Phanh',
    'flag.lock': 'Khóa chống trộm',
    'flag.sideStand': 'Chân chống nghiêng',
    'flag.regen': 'Phanh tái sinh',

    // Faults, by bit
    'fault.0': 'Phanh đang tác động',
    'fault.1': 'Quá dòng (phần cứng)',
    'fault.2': 'Thấp áp',
    'fault.3': 'Lỗi cảm biến Hall của động cơ',
    'fault.4': 'Quá áp',
    'fault.5': 'Lỗi bộ điều khiển',
    'fault.6': 'Động cơ bị kẹt',
    'fault.7': 'Lỗi cần ga',
    'fault.8': 'Động cơ quay mất kiểm soát',
    'fault.9':
        'Đang ghi vào bộ nhớ: bình thường sau một lần ghi cho đến khi khởi động lại',
    'fault.11': 'Động cơ quay quá nhanh',
    'fault.12': 'Động cơ quá nóng',
    'fault.13': 'Quá dòng (phần mềm)',
    'fault.14': 'Cần ga hỏng',
    'fault.15': 'Lỗi cảm biến dòng điện 1',
    'fault.16': 'Lỗi cảm biến dòng điện 2',
    'fault.17': 'Phanh hỏng',
    'fault.18': 'Rơ-le chính đóng quá sớm hoặc bị kẹt',
    'fault.19': 'Hỏng mạch lái động cơ (driver)',
    'fault.20': 'Chập MOSFET phía cao (high side)',
    'fault.21': 'Dây pha chưa được nối',
    'fault.22': 'Chập dây pha',
    'fault.23': 'Hỏng chip bộ điều khiển',
    'fault.24': 'Sạc trước (pre-charge) không thành công',
    'fault.27': 'Bộ điều khiển quá nóng',
    'fault.31': 'Mức pin là 0',
    'fault.unknown': 'Lỗi không rõ {bit}',

    // What to check
    'faultHelp.1':
        'Dòng điện đã cao quá mức rất nhiều. Hãy dừng lại, tắt xe, và tìm xem có dây động cơ nào bị hỏng hoặc chạm nhau không.',
    'faultHelp.2':
        'Hãy sạc pin. Nếu pin đầy, hãy tắt xe và quan sát các đầu cắm của pin.',
    'faultHelp.3':
        'Hãy tắt xe. Tìm xem đầu cắm và các dây nhỏ của cảm biến Hall trong động cơ có nước hoặc hư hỏng không.',
    'faultHelp.4':
        'Điều này có thể xảy ra khi phanh lúc pin đầy. Nếu không phải vậy, hãy kiểm tra bộ sạc và giới hạn quá áp.',
    'faultHelp.5':
        'Các cảm biến dòng điện không ở điểm không khi khởi động. Hãy tắt xe rồi bật lại. Nếu lỗi trở lại, bộ điều khiển có thể cần được sửa chữa.',
    'faultHelp.6':
        'Hãy kiểm tra để chắc chắn rằng không có gì cản động cơ hoặc bộ phận mà nó dẫn động, và phanh không bị kẹt.',
    'faultHelp.7':
        'Bình thường sau khi điều khiển từ xa. Nếu không phải vậy, điện áp cần ga nằm ngoài giới hạn. Hãy nhả cần ga, và tắt xe rồi bật lại. Nếu lỗi trở lại, hãy tắt xe và quan sát đầu cắm của cần ga.',
    'faultHelp.8':
        'Động cơ đã quay khi không được phép quay. Hãy kiểm tra cần ga và các cài đặt động cơ.',
    'faultHelp.9':
        'Bình thường sau một lần ghi hoặc sau khi tự học, cho đến khi khởi động lại. Nếu lỗi vẫn còn, có thể có gì đó không ổn với các cài đặt đã lưu. Hãy tắt xe rồi bật lại, và so sánh các cài đặt.',
    'faultHelp.11':
        'Động cơ đã quay nhanh hơn mức bộ điều khiển cho phép. Hãy nhả cần ga, nhấn phanh và để xe dừng lại. Nếu lỗi vẫn còn, hãy tắt xe rồi bật lại. Nếu lỗi trở lại, hãy chạy chậm hơn. Trong một số phiên bản, lỗi này cũng có thể có nghĩa là dòng điện của động cơ bị sai. Nếu lỗi cũng xuất hiện ở tốc độ thấp, đừng chạy xe.',
    'faultHelp.12':
        'Hãy dừng lại và để động cơ nguội đi. Trong firmware 94 và 30, lỗi này là về động cơ. Các phiên bản khác có thể muốn nói bộ điều khiển, nên hãy xem cả hai nhiệt độ.',
    'faultHelp.13':
        'Hãy tăng tốc nhẹ nhàng hơn. Nếu lỗi trở lại, hãy tắt xe và quan sát các dây động cơ.',
    'faultHelp.14':
        'Không có tín hiệu tốt từ cần ga. Hãy tắt xe, và quan sát đầu cắm và các dây của cần ga.',
    'faultHelp.15':
        'Bộ điều khiển không thể đo dòng điện. Hãy tắt xe rồi bật lại. Nếu lỗi trở lại, bộ điều khiển có thể cần được sửa chữa.',
    'faultHelp.16':
        'Bộ điều khiển không thể đo dòng điện. Hãy tắt xe rồi bật lại. Nếu lỗi trở lại, bộ điều khiển có thể cần được sửa chữa.',
    'faultHelp.17':
        'Phanh đã tác động trong khi bộ điều khiển khởi động. Hãy nhả phanh, rồi tắt xe và bật lại. Nếu lỗi trở lại, hãy kiểm tra để chắc chắn rằng các công tắc phanh hoạt động và phanh không tác động liên tục.',
    'faultHelp.18':
        'Đã có điện áp phía sau rơ-le chính trước khi nó phải đóng. Hãy tắt xe, và quan sát các đầu cắm của rơ-le. Có thể cần thay rơ-le.',
    'faultHelp.19':
        'Phần của bộ điều khiển dùng để lái động cơ đã hỏng, hoặc động cơ hay dây của nó đã hỏng. Hãy tắt xe, và quan sát các dây động cơ to. Nếu chúng trông tốt, hãy nhờ kiểm tra động cơ và bộ điều khiển.',
    'faultHelp.20':
        'Một transistor công suất trong bộ điều khiển đã hỏng, hoặc các dây động cơ chạm nhau. Hãy tắt xe và đừng di chuyển xe đi xa. Bộ điều khiển có thể cần được sửa chữa.',
    'faultHelp.21':
        'Một trong ba dây động cơ to không tiếp xúc. Hãy tắt xe và quan sát các dây đó.',
    'faultHelp.22':
        'Các dây động cơ to chạm nhau hoặc chạm kim loại khác, hoặc bộ điều khiển đã hỏng. Hãy tắt xe và quan sát các dây.',
    'faultHelp.23':
        'Hư hỏng bên trong bộ điều khiển. Hãy tắt xe rồi bật lại. Nếu lỗi trở lại, bộ điều khiển cần được sửa chữa.',
    'faultHelp.24':
        'Bộ điều khiển không thể sạc các tụ điện của nó khi bật. Hãy tắt xe, và quan sát các đầu cắm của pin và rơ-le chính.',
    'faultHelp.27':
        'Hãy dừng lại và để bộ điều khiển nguội đi. Trong firmware 94 và 30, lỗi này là về bộ điều khiển. Các phiên bản khác có thể muốn nói động cơ, nên hãy xem cả hai nhiệt độ. Hãy kiểm tra xem không khí có đến được bộ điều khiển không.',
    'faultHelp.31':
        'Pin báo rằng nó đã cạn. Hãy sạc pin. Nếu pin đầy, hãy tắt xe và quan sát các đầu cắm của nó.',
    'faultHelp.unknown':
        'Revvia không biết lỗi này. Hãy lưu báo cáo sự cố trong tab Tệp và gửi cho tác giả.',

    // Groups
    'group.battery': 'Điện áp pin',
    'group.current': 'Dòng điện',
    'group.throttle': 'Điện áp cần ga',
    'group.start': 'Tăng tốc và khởi hành',
    'group.device': 'Bộ điều khiển',
    'group.gearSpeed': 'Tốc độ của từng cấp',
    'group.gearCurrent': 'Dòng điện của từng cấp',
    'group.gearSelection': 'Chuyển cấp tốc độ',
    'group.sportMode': 'Chế độ thể thao',
    'group.speedLimits': 'Giới hạn tốc độ và giữ tốc độ (cruise)',
    'group.hills': 'Dốc',
    'group.walkAssist': 'Hỗ trợ dắt xe',
    'group.motorProfile': 'Đặc tính động cơ',
    'group.motorTuning': 'Tinh chỉnh động cơ',
    'group.phaseProtection': 'Bảo vệ dòng pha',
    'group.temperature': 'Bảo vệ nhiệt độ',
    'group.braking': 'Phanh tái sinh',
    'group.speedometer': 'Đồng hồ tốc độ',

    // Values
    'option.on': 'Bật',
    'option.off': 'Tắt',
    'option.voltage.0': '48 V',
    'option.voltage.1': '60 V',
    'option.voltage.2': '72 V',
    'option.voltage.3': '84 V',
    'option.voltage.4': '96 V',
    'option.voltage.5': '108 V',
    'option.voltageLow': 'Điện áp thấp hơn',
    'option.voltageHigh': 'Điện áp cao hơn',
    'option.model.5': 'EM-30S',
    'option.model.10': 'EM-50S',
    'option.model.20': 'EM-100S',
    'option.model.30': 'EM-150S',
    'option.model.40': 'EM-200S',
    'option.brand.0': 'Chung',
    'option.brand.1': 'Lvyuan',
    'option.brand.2': 'Lima',
    'option.brand.3': 'Lvjia',
    'option.brand.4': 'Lvjia-1',
    'option.brand.5': 'Guangyang',
    'option.gearButton': 'Nút nhấn',
    'option.gearSwitch': 'Công tắc ba vị trí',
    'option.gear.high': 'Cao',
    'option.gear.mid': 'Trung bình',
    'option.gear.low': 'Thấp',
    'option.motorSurface': 'Nam châm bề mặt',
    'option.motorV': 'Loại chữ V',
    'option.forward': 'Thuận',
    'option.reverse': 'Ngược',
    'option.portMode.F': 'F',
    'option.portMode.U': 'U',
    'option.portMode.D': 'D',
    'option.input': 'Đầu vào',
    'option.output': 'Đầu ra',
    'option.speedometerHall': 'Tín hiệu Hall',
    'option.speedometerOneLin': 'Một dây (One-Lin)',

    // Settings and what they do
    'field.voltage': 'Điện áp định mức của pin',
    'fieldHelp.voltage':
        'Điện áp danh định. Pin đầy có điện áp cao hơn. Đừng vượt quá mức mà bộ điều khiển được thiết kế để chịu. Các giới hạn điện áp bên dưới không thay đổi theo giá trị này.',
    'field.overvoltage': 'Giới hạn quá áp',
    'fieldHelp.overvoltage':
        'Trên mức này, động cơ không được cấp điện. Nếu quá thấp, xe có thể không chạy khi pin đầy. Hãy đặt theo pin của bạn.',
    'field.softUndervoltage': 'Giới hạn thấp áp mềm',
    'fieldHelp.softUndervoltage':
        'Dưới mức này, công suất giảm dần, xuống đến không còn gì ở giới hạn thấp áp. Các tài liệu hướng dẫn nói là 3 V trên giới hạn đó.',
    'field.underVoltage': 'Giới hạn thấp áp',
    'fieldHelp.underVoltage':
        'Dưới mức này, động cơ không được cấp điện. Giá trị cao hơn để lại nhiều điện hơn trong pin. Hãy đặt theo pin của bạn.',
    'field.undervoltageVariation': 'Phục hồi sau thấp áp',
    'fieldHelp.undervoltageVariation':
        'Điện áp phải tăng bao nhiêu sau khi dừng vì thấp áp thì xe mới chạy lại. Các tài liệu hướng dẫn nói là 1 V.',
    'field.voltageCalibration': 'Hiệu chuẩn điện áp',
    'fieldHelp.voltageCalibration':
        'Hiệu chỉnh điện áp pin đo được. Giá trị sai có thể gây ra lỗi thấp áp hoặc quá áp giả. Không có đơn vị.',
    'field.doubleVoltageDetection': 'Nhận biết điện áp kép',
    'fieldHelp.doubleVoltageDetection':
        'Cũng cho phép dùng pin cao hơn hoặc thấp hơn một bậc điện áp. Một tài liệu hướng dẫn nói rằng một cổng cũng cần có chức năng cho việc này. Trong firmware 94, 30 và 260S, điện áp còn lại khi đó nhận các giá trị sai, chẳng hạn cho tốc độ, vì vậy hãy để mục này tắt.',
    'field.doubleVoltageDetectHigh': 'Mặc định của điện áp kép',
    'fieldHelp.doubleVoltageDetectHigh':
        'Điện áp định mức là điện áp thấp hơn hay cao hơn trong hai điện áp.',
    'field.busCurrentLimit': 'Giới hạn dòng sạc',
    'fieldHelp.busCurrentLimit':
        'Dòng cao nhất để sạc pin khi động cơ phanh. Tối đa là mức pin cho phép. Không phải pin nào cũng sạc được bằng phanh, nên hãy hỏi nhà sản xuất pin. Ở một phiên bản firmware, dòng pin khi đang chạy giảm xuống mức này sau một thời gian, nếu "Chế độ thể thao có giới hạn thời gian" đang bật.',
    'field.phaseCurrentMax': 'Giới hạn dòng pha',
    'fieldHelp.phaseCurrentMax':
        'Dòng điện đến động cơ, tạo ra mô-men xoắn. Giá trị cao hơn tăng tốc mạnh hơn và sinh nhiều nhiệt hơn. Giá trị cao nhất tùy thuộc vào mẫu. Không có đơn vị.',
    'field.currentCalibration': 'Hiệu chuẩn dòng điện',
    'fieldHelp.currentCalibration':
        'Hiệu chỉnh dòng pin đo được. Không có đơn vị.',
    'field.throttleLowProtect': 'Điện áp báo lỗi thấp',
    'fieldHelp.throttleLowProtect':
        'Thấp hơn mức này là lỗi cần ga, chẳng hạn dây bị đứt. Phải thấp hơn điện áp khi cần ga nhả hết.',
    'field.throttleStart': 'Điện áp bắt đầu',
    'fieldHelp.throttleStart':
        'Động cơ khởi động khi vượt mức này. Phải cao hơn điện áp khi cần ga nhả hết. Nếu cao hơn nhiều, đoạn đầu của cần ga không có tác dụng.',
    'field.throttleEnd': 'Điện áp hết ga',
    'fieldHelp.throttleEnd':
        'Toàn bộ công suất từ điện áp này trở lên. Nếu cần ga của bạn không bao giờ đạt đến mức này, bạn không bao giờ có toàn bộ công suất.',
    'field.throttleHighProtect': 'Điện áp báo lỗi cao',
    'fieldHelp.throttleHighProtect':
        'Cao hơn mức này là lỗi cần ga, chẳng hạn chập mạch. Phải cao hơn điện áp khi mở hết ga, và thấp hơn nguồn cấp 5 V của cần ga.',
    'field.startingTorque': 'Mô-men xoắn khởi hành',
    'fieldHelp.startingTorque':
        'Chỉ dành cho động cơ có hộp số: khép khe hở giữa các răng khi khởi hành. Thường là 0.',
    'field.torqueSmoothingFactor': 'Mô-men xoắn khi ăn khớp',
    'fieldHelp.torqueSmoothingFactor':
        'Chỉ dành cho động cơ có hộp số: cho các bánh răng ăn khớp mà không bị giật. Giá trị cao hơn làm mô-men xoắn tối đa đến chậm hơn. 0 là tắt.',
    'field.rateOfRise': 'Tốc độ tăng công suất',
    'fieldHelp.rateOfRise':
        'Công suất tăng theo nhanh như thế nào khi bạn mở ga. Giá trị cao hơn là nhanh hơn.',
    'field.rateOfDecline': 'Tốc độ giảm công suất',
    'fieldHelp.rateOfDecline':
        'Công suất giảm nhanh như thế nào khi bạn nhả ga. Giá trị cao hơn là nhanh hơn.',
    'field.softStart': 'Khởi động êm',
    'fieldHelp.softStart': 'Tăng tốc nhẹ nhàng từ khi đứng yên.',
    'field.softStartGrade': 'Mức khởi động êm',
    'fieldHelp.softStartGrade':
        'Tài liệu hướng dẫn nói rằng giá trị cao hơn cho nhiều công suất hơn khi khởi hành.',
    'field.secureBoot': 'Khởi động an toàn',
    'fieldHelp.secureBoot':
        'Phải dùng công tắc an toàn trước thì xe mới chạy. Nếu không có công tắc như vậy, xe có thể hoàn toàn không chạy. Phần mềm gốc gọi đây là "Secure boot".',
    'field.model': 'Mẫu',
    'fieldHelp.model':
        'Theo báo cáo của bộ điều khiển. Có thể không khớp với nhãn. Bộ chuyển đổi USB sang CAN màu xanh dương hiện EM-100S (20) cho mọi bộ điều khiển.',
    'field.brand': 'Hãng',
    'fieldHelp.brand': 'Nhà sản xuất xe. Chưa rõ tác dụng của phần lớn các số.',
    'field.softwareVersion': 'Phiên bản firmware',
    'fieldHelp.softwareVersion':
        'Các phiên bản khác nhau có thể báo cùng một số. Bộ chuyển đổi USB sang CAN màu xanh dương hiện 2.32 cho mọi bộ điều khiển.',
    'field.hardwareVersion': 'Phiên bản phần cứng',

    'fieldHelp.hardwareVersion':
        'Có thể không chính xác. Bộ chuyển đổi USB sang CAN màu xanh dương hiện 1.13 cho mọi bộ điều khiển.',
    'field.maxRpmGear1': 'Tốc độ ở cấp thấp',
    'fieldHelp.maxRpmGear1':
        'Tốc độ động cơ cao nhất ở cấp thấp, tính bằng phần trăm của "Tốc độ kiểm soát xuống dốc". Chỉ hoạt động khi kiểm soát xuống dốc đang bật.',
    'field.maxRpmGear2': 'Tốc độ ở cấp trung bình',
    'fieldHelp.maxRpmGear2':
        'Tốc độ động cơ cao nhất ở cấp trung bình, tính bằng phần trăm của "Tốc độ kiểm soát xuống dốc". Chỉ hoạt động khi kiểm soát xuống dốc đang bật.',
    'field.maxRpmGear3': 'Tốc độ ở cấp cao',
    'fieldHelp.maxRpmGear3':
        'Tốc độ động cơ cao nhất ở cấp cao, tính bằng phần trăm của "Tốc độ kiểm soát xuống dốc". Chỉ hoạt động khi kiểm soát xuống dốc đang bật.',
    'field.gear1AmpMax': 'Dòng điện ở cấp thấp',
    'fieldHelp.gear1AmpMax':
        'Tính bằng phần trăm của dòng pin cao nhất. Giá trị thấp hơn là ít công suất hơn.',
    'field.gear2AmpMax': 'Dòng điện ở cấp trung bình',
    'fieldHelp.gear2AmpMax':
        'Tính bằng phần trăm của dòng pin cao nhất. Giá trị thấp hơn là ít công suất hơn.',
    'field.gearChangingSwitch': 'Cách chuyển cấp',
    'fieldHelp.gearChangingSwitch':
        'Một nút để chuyển sang cấp tiếp theo, hoặc một công tắc có vị trí riêng cho từng cấp. Chức năng của một cổng phải khớp.',
    'field.defaultGear': 'Cấp tốc độ khi bật xe',
    'fieldHelp.defaultGear': 'Chỉ được dùng khi chuyển cấp bằng nút nhấn.',
    'field.sportCurrentLimit': 'Giới hạn dòng ở chế độ thể thao',
    'fieldHelp.sportCurrentLimit':
        'Dòng pin cao nhất ở mọi cấp. Cấp thấp và trung bình chỉ được dùng một tỷ lệ phần trăm của giá trị này. Giá trị cao hơn cho nhiều công suất và nhiệt hơn.',
    'field.fluxWeakening': 'Giảm từ thông ở chế độ thể thao',
    'fieldHelp.fluxWeakening':
        'Làm động cơ quay nhanh hơn, với ít mô-men xoắn hơn. Các phiên bản cũ chỉ dùng giá trị này ở chế độ thể thao, các phiên bản mới dùng ở mọi cấp tốc độ. Các tài liệu hướng dẫn nêu 3000, 4000 và 5000 là giá trị cao nhất. Mức nào an toàn tùy thuộc vào động cơ.',
    'field.sportModeTimeLimit': 'Chế độ thể thao có giới hạn thời gian',
    'fieldHelp.sportModeTimeLimit':
        'Chỉ cho phép dòng cao của chế độ thể thao trong khoảng thời gian bên dưới, để chống quá nhiệt. Phần mềm gốc gọi đây là "Automatic logout".',
    'field.sportModeDuration': 'Thời lượng chế độ thể thao',
    'fieldHelp.sportModeDuration':
        'Thời gian dài nhất ở chế độ thể thao. Ở một phiên bản firmware, là thời gian dài nhất với dòng cao ở bất kỳ cấp nào.',
    'field.sportModeRecoveryTime': 'Thời gian phục hồi chế độ thể thao',
    'fieldHelp.sportModeRecoveryTime':
        'Thời gian chờ sau đó cho đến khi chế độ thể thao hoạt động lại. Ở một phiên bản firmware, là cho đến khi dòng cao ở bất kỳ cấp nào hoạt động lại.',
    'field.speedLimiter': 'Giới hạn tốc độ',
    'fieldHelp.speedLimiter':
        'Giới hạn tốc độ ở phần trăm bên dưới. Cũng có thể là chức năng của một cổng. Votol nói rằng không thể chuyển cấp khi chức năng này đang bật.',
    'field.speedLimit': 'Tốc độ khi bị giới hạn',
    'fieldHelp.speedLimit': 'Tính bằng phần trăm của tốc độ cao nhất.',
    'field.reverseSpeedMax': 'Tốc độ lùi',
    'fieldHelp.reverseSpeedMax': 'Tính bằng phần trăm của tốc độ cao nhất.',
    'field.cruiseControl': 'Giữ tốc độ (cruise)',
    'fieldHelp.cruiseControl':
        'Giữ tốc độ mà không dùng cần ga. Phanh hoặc bất cứ thao tác nào khác của bạn sẽ kết thúc nó. Cần một cổng có chức năng giữ tốc độ (cruise).',
    'field.hillDescentControlHDC': 'Kiểm soát xuống dốc (HDC)',
    'fieldHelp.hillDescentControlHDC':
        'Giới hạn động cơ ở tốc độ bên dưới, và phanh khi vượt quá. Các giới hạn tốc độ khác chỉ hoạt động khi mục này đang bật. Các chương trình Votol mới hơn gọi đây là "Constant speed".',
    'field.hillDescentControlSpeed': 'Tốc độ kiểm soát xuống dốc',
    'fieldHelp.hillDescentControlSpeed':
        'Tốc độ động cơ cao nhất. Kiểm soát xuống dốc phanh khi vượt quá mức này. Các giới hạn cho cấp tốc độ, chức năng giới hạn tốc độ, lùi và hỗ trợ dắt xe là phần trăm của giá trị này.',
    'field.hillHoldControlHHC': 'Giữ xe trên dốc (HHC)',
    'fieldHelp.hillHoldControlHHC':
        'Giữ cho xe không trôi ngược khi khởi hành trên dốc, trong một lúc. Làm nóng bộ điều khiển. Một tài liệu hướng dẫn nói rằng nó dành cho xe ba bánh.',
    'field.movingVehicleBooster': 'Hỗ trợ dắt xe',
    'fieldHelp.movingVehicleBooster':
        'Động cơ hỗ trợ khi bạn đẩy xe. Phần mềm gốc gọi đây là "Moving vehicle booster".',
    'field.movingVehicleBoosterSpeed': 'Tốc độ hỗ trợ dắt xe',
    'fieldHelp.movingVehicleBoosterSpeed':
        'Tính bằng phần trăm của tốc độ động cơ cao nhất. Các tài liệu hướng dẫn nói là tốc độ đi bộ, tối đa 3 km/h.',
    'field.movingVehicleBoosterTorque': 'Mô-men xoắn hỗ trợ dắt xe',

    'fieldHelp.movingVehicleBoosterTorque':
        'Động cơ hỗ trợ mạnh như thế nào. Không có đơn vị.',
    'field.motorVType': 'Loại động cơ',
    'fieldHelp.motorVType':
        'Vị trí của nam châm trong rô-to: trên bề mặt (thường gặp ở động cơ trong bánh xe (hub)), hoặc bên trong theo hình chữ V (thường gặp ở động cơ đặt giữa (mid-drive)).',
    'field.polePairs': 'Số cặp cực',
    'fieldHelp.polePairs':
        'Số cặp cực từ trong động cơ. Hãy hỏi nhà sản xuất động cơ. Số sai cho tốc độ sai.',
    'field.hallShiftAngle': 'Góc cảm biến Hall',
    'fieldHelp.hallShiftAngle':
        'Cách các cảm biến vị trí (cảm biến Hall) được đặt trong động cơ. Các tài liệu hướng dẫn nói rằng thường là -60 đối với động cơ trong bánh xe (hub).',
    'field.exchangeHallYellowBlue': 'Đổi dây Hall vàng và xanh dương',
    'fieldHelp.exchangeHallYellowBlue':
        'Giống như đổi chỗ hai dây cảm biến nhỏ này, để khớp với động cơ.',
    'field.exchangePhaseBlueGreen': 'Đổi dây pha xanh dương và xanh lá',
    'fieldHelp.exchangePhaseBlueGreen':
        'Giống như đổi chỗ hai dây động cơ to này, để khớp với động cơ.',
    'field.motorRotationReversed': 'Chiều quay động cơ',
    'fieldHelp.motorRotationReversed':
        'Động cơ quay chiều nào khi chạy tiến. Tùy thuộc vào cách lắp động cơ.',
    'field.motorKP': 'KP điều khiển dòng điện',
    'fieldHelp.motorKP':
        'Bộ điều khiển hiệu chỉnh dòng động cơ mạnh như thế nào. Hãy giảm nếu động cơ kêu to. Một tài liệu hướng dẫn nói rằng đừng thay đổi giá trị này. Ở các phiên bản cũ, đây là mức giảm từ thông ở cấp cao.',
    'field.fluxWeakeningKI': 'KI điều khiển dòng điện',
    'fieldHelp.fluxWeakeningKI':
        'Hiệu chỉnh các sai lệch kéo dài của dòng động cơ. Nếu động cơ rung giật ở tốc độ cao, mỗi lần chỉ thay đổi 50: hai tài liệu hướng dẫn tăng giá trị này, một tài liệu giảm nó. Phần mềm gốc gọi đây là "Flux-Weakening Value".',
    'field.weakFluxCalibration': 'Hệ số giảm từ thông',
    'fieldHelp.weakFluxCalibration':
        'Tinh chỉnh các trục động cơ khi giảm từ thông làm động cơ quay nhanh hơn. Tài liệu hướng dẫn làm việc đó trong khi quan sát các giá trị trục động cơ, và cho rằng không cần thay đổi giá trị này.',
    'field.fluxCompensation': 'Bù giảm từ thông',
    'fieldHelp.fluxCompensation':
        'Phân chia dòng động cơ để có mô-men xoắn lớn nhất (MTPA). Đối với động cơ trong bánh xe (hub), các tài liệu hướng dẫn nói là 15, hoặc 10 đến 20. Động cơ đặt giữa (mid-drive) cần nhiều hơn.',
    'field.overModulation': 'Quá điều chế (KD)',
    'fieldHelp.overModulation':
        'Thêm một chút tốc độ từ cùng điện áp. Một tài liệu hướng dẫn nói là 0 đến 14 cho động cơ trong bánh xe (hub) và 10 đến 20 cho động cơ đặt giữa (mid-drive), một tài liệu khác nói rằng đừng thay đổi giá trị này.',
    'field.damping': 'Giảm chấn',
    'fieldHelp.damping':
        'Ngăn động cơ tự quay. Nếu quá cao, động cơ dừng quá nhanh và kêu to khi đứng yên. Tài liệu hướng dẫn nói là 10 đến 30. Các phiên bản khác dùng giá trị này để kiểm soát lực kéo, với các số cao hơn nhiều.',
    'field.startPhaseCurrent': 'Dòng pha khởi động',
    'fieldHelp.startPhaseCurrent':
        'Giới hạn dòng pha khi bắt đầu tăng tốc. Giá trị cao hơn khởi hành mạnh hơn. Ở các phiên bản cũ, đây là mức giảm từ thông ở cấp trung bình.',
    'field.phaseLimitCurrent': 'Dòng pha sau khi giảm',
    'fieldHelp.phaseLimitCurrent':
        'Dòng pha được phép suốt thời gian. Dòng lớn hơn chỉ được phép trong thời gian bảo vệ bên dưới.',
    'field.phaseLimitTime': 'Thời gian bảo vệ',
    'fieldHelp.phaseLimitTime':
        'Cho phép dòng lớn hơn "Dòng pha sau khi giảm" trong bao lâu, để bảo vệ các tụ điện. Không có đơn vị.',
    'field.motorHighTemp': 'Động cơ: bắt đầu giảm công suất',
    'fieldHelp.motorHighTemp':
        'Công suất giảm từ nhiệt độ này trở lên. Cần một cổng có đúng cảm biến nhiệt độ động cơ.',
    'field.motorOverTemp': 'Động cơ: dừng',
    'fieldHelp.motorOverTemp':
        'Động cơ không được cấp điện từ nhiệt độ này trở lên. Hãy đặt giữa hai giá trị kia. Cần một cổng có đúng cảm biến nhiệt độ động cơ.',
    'field.motorMaxTemp': 'Động cơ: kết thúc giảm công suất',
    'fieldHelp.motorMaxTemp':
        'Nhiệt độ mà tại đó công suất sẽ về không, nhưng động cơ đã dừng ở nhiệt độ bên trên. Giá trị thấp hơn làm công suất giảm nhanh hơn. Votol nói là cao hơn 10 °C (18 °F) so với giá trị bên trên. Cần một cổng có đúng cảm biến nhiệt độ động cơ.',
    'field.controllerTempLimit': 'Bộ điều khiển: bắt đầu giảm công suất',
    'fieldHelp.controllerTempLimit':
        'Công suất giảm từ nhiệt độ này trở lên, và dừng khi cao hơn khoảng 20 °C (36 °F). Một phiên bản firmware dùng 120 °C thay cho các giá trị dưới 51 °C hoặc trên 199 °C. Một số phiên bản không dùng giá trị này, hoặc dùng nó cho việc khác.',
    'field.regenerativeBrakingEBS': 'Phanh tái sinh (EBS)',
    'fieldHelp.regenerativeBrakingEBS':
        'Động cơ phanh và sạc pin mạnh như thế nào. Giá trị quá cao có thể làm các bánh xe trượt trên đường ướt. Các tài liệu hướng dẫn nói là 8 đến 20 % cho hai bánh, và 20 đến 30 % cho ba hoặc bốn bánh. 0 là tắt, dành cho pin không thể sạc theo cách này.',
    'field.lowBrake': 'Phanh mức thấp',
    'fieldHelp.lowBrake':
        'Công tắc phanh nối với mát. Các phiên bản khác gọi đây là "Motor noise reduction", và nói rằng phải tăng "Hệ số giảm từ thông" thêm 25 cùng với nó, nếu không động cơ quay quá nhanh ở tốc độ cao.',
    'field.speedometerOutputOneLin': 'Tín hiệu đồng hồ tốc độ',
    'fieldHelp.speedometerOutputOneLin':
        'Loại tín hiệu mà màn hình của xe cần. Chức năng của một cổng phải khớp.',
    'field.speedometerAdjustment': 'Hiệu chỉnh đồng hồ tốc độ',
    'fieldHelp.speedometerAdjustment':
        'Hiệu chỉnh màn hình của xe, không phải tốc độ của xe. Ở một phiên bản firmware, 9428 là không hiệu chỉnh. Nếu không: tốc độ thật chia cho tốc độ hiển thị, nhân 64, làm tròn, nhân 256. Một số phiên bản không dùng giá trị này, hoặc dùng nó cho việc khác. Khi đó hãy để nguyên.',

    // Ports
    'portPart.Fud': 'Biến thể',
    'portPartHelp.Fud':
        'Phần mềm gốc chỉ gọi chúng là F, U và D. Với đầu ra đồng hồ tốc độ Hall, F dành cho một con số và U dành cho tốc độ.',
    'portPart.Io': 'Hướng tín hiệu',
    'portPartHelp.Io':
        'Bộ điều khiển đọc chân này (công tắc) hay xuất tín hiệu ra nó (đèn). Phải khớp với chức năng.',
    'portPart.La': 'Mức tích cực ngược lại',
    'portPartHelp.La':
        'Đảo ngược mức điện áp dùng để bật chức năng. LA trong phần mềm gốc.',
    'portPart.Program': 'Chức năng',
    'portPartHelp.Program':
        'Phải khớp với những gì được nối vào, và với các cài đặt khác của chức năng. CAN ID ở đây có thể làm các chương trình không liên lạc được với bộ điều khiển.',
    'portPart.Sw': 'Nhấn nhả',
    'portPartHelp.Sw':
        'Dành cho nút tự bật trở lại khi nhả, không phải công tắc. SW trong phần mềm gốc.',
    'portPartOriginal.Fud': 'Page 5, F/U/D',
    'portPartOriginal.Io': 'Page 5, IO',
    'portPartOriginal.La': 'Page 5, LA',
    'portPartOriginal.Program': 'Page 5, {number}: {name}',
    'portPartOriginal.Sw': 'Page 5, SW',
    'ports.activeLevel': 'mức tích cực ngược lại (LA)',
    'ports.input': 'Đầu vào',
    'ports.momentary': 'nhấn nhả (SW)',
    'ports.nothing.94': 'Không làm gì trong firmware 94.',
    'ports.nothing.30': 'Không làm gì trong firmware 30.',
    'ports.nothing.both': 'Không làm gì trong firmware 94 và 30.',
    'ports.output': 'Đầu ra (IO)',
    'ports.unknown': 'Chức năng không rõ',
    'ports.unknownGroup': 'Các chức năng không rõ',
    'ports.variant': 'biến thể {mode}',
    'portFunction.0': 'Không dùng',
    'portFunction.1': 'Công tắc tốc độ thấp',
    'portFunction.2': 'Đèn cấp thấp',
    'portFunction.3': 'Đèn cấp trung bình',
    'portFunction.4': 'Đèn cấp cao',
    'portFunction.5': 'Công tắc tốc độ cao',
    'portFunction.6': 'Nút chuyển cấp tốc độ',
    'portFunction.7': 'Chống trộm',
    'portFunction.8': 'Chạy chậm về nhà (limp home)',
    'portFunction.9': 'Lùi',
    'portFunction.10': 'Màn hình một dây',
    'portFunction.11': 'Chân chống nghiêng',
    'portFunction.12': 'Đầu ra đồng hồ tốc độ Hall',
    'portFunction.13': 'Khởi động êm',
    'portFunction.14': 'Nút giữ tốc độ (cruise)',
    'portFunction.15': 'Phanh, tích cực mức cao',
    'portFunction.16': 'Đỗ (P)',
    'portFunction.17': 'Chế độ thể thao',
    'portFunction.19': 'Dừng khẩn cấp (khởi động an toàn ở một số phiên bản)',
    'portFunction.23': 'Giới hạn tốc độ',
    'portFunction.24': 'Bật hoặc tắt phanh điện tử',
    'portFunction.25': 'Giữ tốc độ (cruise) và chạy chậm về nhà',
    'portFunction.26': 'Cấp tốc độ và chạy chậm về nhà',
    'portFunction.27': 'Phanh, tích cực mức thấp',
    'portFunction.29': 'Đỗ (P) và chạy chậm về nhà',
    'portFunction.30': 'Lùi khi đang nhấn giữ',
    'portFunction.31': 'Tắt kiểm soát xuống dốc',
    'portFunction.32': 'Chọn điện áp',
    'portFunction.33': 'Giữ tốc độ (cruise) tự động',
    'portFunction.34': 'Nút tiến (D)',
    'portFunction.35': 'Nút lùi',
    'portFunction.36': 'Điều khiển phanh điện tử',
    'portFunction.37': 'Cảm biến nhiệt độ động cơ KTY83-122',
    'portFunction.38': 'Sạc trước (pre-charge)',
    'portFunction.39': 'Rơ-le chính',
    'portFunction.46': 'Hai cấp tốc độ',
    'portFunction.47': 'Bốn cấp tốc độ',
    'portFunction.49': 'Cho phép cần ga',
    'portFunction.50': 'Cho phép chạy trớn',
    'portFunction.51': 'Cảm biến nhiệt độ động cơ KTY84-150',
    'portFunction.52': 'Cảm biến nhiệt độ động cơ MF52-103 (B3380)',
    'portFunction.53': 'Tăng cấp tốc độ',
    'portFunction.54': 'Giảm cấp tốc độ',
    'portFunction.55': 'Đỗ (P), có thể tự vào hoặc tự thoát',
    'portFunction.56': 'Ắc quy axit-chì hoặc pin lithium',
    'portFunction.58': 'Giữ tốc độ (cruise) và lùi',
    'portFunction.60': 'Công tắc ghế',
    'portFunction.61': 'Quạt',
    'portFunction.65': 'Tắt kiểm soát lực kéo',
    // Only names in the original software say what these do, except for
    // self-learning, which has a manual. Some versions have them in Chinese,
    // and those don't always agree with the others.
    'portFunction.21': 'Tự học, động cơ có thể quay',
    'portFunction.40': 'Phanh, tích cực mức cao (cộng)',
    'portFunction.41': 'Phanh, tích cực mức thấp (cộng)',
    'portFunction.42': 'Chiều quay động cơ (+180° ở một số phiên bản)',
    'portFunction.44': 'Chiều quay động cơ (120, hoặc 120N ở một số phiên bản)',
    'portFunction.45': 'Chiều quay động cơ (60, hoặc 120P ở một số phiên bản)',
    'portFunction.57': 'Phát hiện giữ khi đỗ (park hold)',
    'portFunction.63': 'Cần ga qua CAN',
    'portFunction.64': 'Đỗ (P), lùi, giữ tốc độ (cruise) và chạy chậm về nhà',
    'portFunction.66': 'Đỗ (P), lùi, cấp tốc độ và chạy chậm về nhà',
    'portFunction.67': 'Khóa liên động (key interlock)',
    // Their names say little. These are what firmware 94 does.
    'portFunction.18': 'Tùy chọn phanh và cần ga',
    'portFunction.43': 'Công tắc tốc độ thấp, dùng cùng công tắc tốc độ cao',
    'portFunction.62': 'Phanh từ (đèn hoặc cần ga ở một số phiên bản)',
    'portFunction.70': 'Lùi bằng cách nhấn giữ lâu',
    'portFunction.118': 'Chống trượt giới hạn cho hai bộ điều khiển',
    'portFunction.119': 'Cần ga êm',
    // The CAN ID of the controller
    'portFunction.120': 'CAN ID H',
    'portFunction.121': 'CAN ID G',
    'portFunction.122': 'CAN ID F',
    'portFunction.123': 'CAN ID E',
    'portFunction.124': 'CAN ID D',
    'portFunction.125': 'CAN ID C',
    'portFunction.126': 'CAN ID B',
    'portFunction.127': 'CAN ID A',
    'portFunctionHelp.6':
        'Trong firmware 94, 260S, EM100GT và FD, nhấn giữ nút này khi xe gần như đứng yên cũng bật chế độ lùi, nếu một cổng khác có chức năng có thể lùi, chẳng hạn như "Lùi". Nút này có thể không tắt được chế độ lùi. Tắt xe thì tắt được.',
    'portFunctionHelp.18':
        'Trong firmware 94 và 30, các tùy chọn của cổng này thay đổi cách xe chạy, và chân của cổng không được dùng. "Nhấn nhả": động cơ phanh khi nhả cần ga, mạnh như "Phanh tái sinh (EBS)" quy định. "Mức tích cực ngược lại": khi cần ga mở một phần, công suất giảm khi động cơ quay nhanh hơn. Với cả hai, động cơ cũng có thể phanh trong khi cần ga đang mở. Nếu nhiều cổng có chức năng này hoặc một CAN ID, chỉ một trong số đó có hiệu lực.',
    'portFunctionHelp.30':
        'Trong firmware 30 và nhiều phiên bản khác, xe tự chạy lùi khi chức năng này đang bật, không cần đến cần ga. Trong firmware 94, 260S và một số phiên bản khác, cần ga không có tác dụng khi chức năng này đang bật, có thể cả sau đó cho đến khi tắt xe. Ở đó, xe cũng có thể tự chạy.',
    'portFunctionHelp.43':
        'Trong firmware 94 và 30: tốc độ thấp khi chỉ chức năng này bật, chế độ thể thao khi chỉ "Công tắc tốc độ cao" ở một cổng khác bật, và tốc độ trung bình trong các trường hợp còn lại.',
    'portFunctionHelp.52':
        'Trong firmware 94 và 30, bộ điều khiển không đo nhiệt độ động cơ bằng chức năng này. Nó luôn hiển thị 25 °C, và không bảo vệ động cơ khỏi quá nhiệt. Các phiên bản khác có thể sử dụng chức năng này.',
    'portFunctionHelp.62':
        'Trong firmware 94, phanh này giữ xe khi xe đứng yên và cần ga được nhả. Nó luôn dùng cùng một chân của bộ điều khiển, không phải cổng này. Sau bất kỳ lỗi nào, phanh sẽ tác động ngay cả khi đang chạy, và giữ nguyên cho đến khi tắt xe.',
    'portFunctionHelp.70':
        'Trong firmware 94 và 260S, nhấn giữ nút khi xe gần như đứng yên sẽ bật chế độ lùi, và nhấn nhanh sẽ tắt nó. Một cổng khác cần có chức năng có thể lùi, chẳng hạn như "Giữ tốc độ (cruise) và chạy chậm về nhà".',
    'portFunctionHelp.118':
        'Trong firmware 94, chức năng này dành cho hai bộ điều khiển được nối với nhau qua CAN. Khi chỉ có một, nó có thể giữ động cơ chạy rất chậm.',
    'portFunctionHelp.119':
        'Trong firmware 94, các chuyển động nhỏ của cần ga tác động êm hơn, trừ chế độ thể thao.',

    // Dangerous
    'dangerous.intro':
        'Những mục này có thể làm xe di chuyển, hoặc làm bộ điều khiển ngừng hoạt động.',
    'dangerous.canId': 'CAN ID',
    'dangerous.canIdHelp':
        'Được chọn bằng cổng PD15 trong tab Cổng, với "CAN ID A" đến "CAN ID H". Hầu hết các chương trình chỉ liên lạc được với bộ điều khiển ở A. Revvia tìm các bộ điều khiển khác bằng "Thử lại".',
    'dangerous.canIdNone':
        'Không có cổng nào chọn CAN ID, nên có khả năng là mặc định (A).',
    'dangerous.canIdPort': 'được chọn bởi cổng {name}',
    'dangerous.restart': 'Khởi động lại',
    'dangerous.restartHelp':
        'Việc này làm ngắt truyền động trong vài giây. Nó cũng xóa các lỗi đã hết.',
    'dangerous.restartLearning':
        '⚠ Chế độ tự học có thể đang bật. Khi đó, động cơ có thể tự quay vào lần khởi động tiếp theo.',
    'dangerous.restartSilent':
        'Bộ điều khiển không trả lời, nên Revvia không thể biết động cơ có đang quay hay không. Việc khởi động lại làm ngắt truyền động.',
    'dangerous.remote': 'Điều khiển từ xa',
    'dangerous.firmware': 'Nạp firmware',

    // Firmware
    'firmware.title': 'Nạp firmware',
    'firmware.open': 'Mở phần nạp firmware',
    'firmware.dangerTitle': 'Việc này có thể làm xe không hoạt động được',
    'firmware.dangerFile':
        'Chỉ dùng tệp dành cho đúng bộ điều khiển này. Tệp sai có thể làm nó không dùng được nữa.',
    'firmware.dangerFail':
        'Nếu nạp thất bại, xe không chạy cho đến khi một lần nạp khác thành công.',
    'firmware.dangerReady': 'Hãy sạc pin, rút bộ sạc ra và đỗ xe.',
    'firmware.needAdapter':
        'Trước tiên hãy kết nối bằng Revvia CAN Bridge, bộ chuyển đổi USB CAN hoặc bộ chuyển đổi USB màu xanh dương.',
    'firmware.silent':
        'Bộ điều khiển không trả lời. Chỉ tiếp tục nếu trước đó đã có một lần nạp thất bại.',
    'firmware.waiting': 'Đang chờ bộ điều khiển trả lời.',
    'firmware.choose': 'Chọn tệp',
    'firmware.known': 'Phiên bản {version} cho "{controller}"',
    'firmware.unknown': 'Firmware không xác định. Tệp không bị hỏng.',
    'firmware.unknownQuestion':
        'Revvia không biết tệp này. Bạn có chắc nó dành cho bộ điều khiển này không?',
    'firmware.silentQuestion':
        'Revvia không thể kiểm tra thứ gì đang được kết nối. Đó có phải là bộ chuyển đổi màu xanh dương có băng dính đen không, và tệp có dành cho bộ điều khiển này không?',
    'firmware.silentQuestionDirect':
        'Revvia không thể kiểm tra thứ gì đang được kết nối. Tệp có dành cho bộ điều khiển này không?',
    'firmware.start': 'Nạp',
    'firmware.phase.reading': 'Đang đọc cài đặt',
    'firmware.phase.storing': 'Đang gửi tệp đến bộ chuyển đổi',
    'firmware.phase.installing':
        'Bộ chuyển đổi đang cập nhật bộ điều khiển. Việc này mất khoảng 15 giây. Đừng rút hoặc tắt bất cứ thứ gì.',
    'firmware.phase.sending':
        'Đang gửi tệp đến bộ điều khiển. Đừng rút hoặc tắt bất cứ thứ gì.',
    'firmware.phase.checking':
        'Đang chờ bộ điều khiển, tối đa một phút. Đừng rút hoặc tắt bất cứ thứ gì.',
    'firmware.result.cancelled': 'Đã hủy. Bộ điều khiển không bị thay đổi.',
    'firmware.result.notStarted': 'Chưa có gì được nạp vào bộ điều khiển.',
    'firmware.result.same':
        'Bộ điều khiển trả lời, và cài đặt của nó vẫn như cũ.',
    'firmware.result.different':
        'Bộ điều khiển trả lời, nhưng một số cài đặt đã khác. Cài đặt trước đó nằm trong tệp vừa được lưu.',
    'firmware.result.answers': 'Bộ điều khiển đã trả lời lại.',
    'firmware.result.silent': 'Bộ điều khiển không trả lời.',
    'firmware.result.interrupted':
        'Việc nạp đã không hoàn tất. Bộ điều khiển hiện có thể không có firmware hoạt động được.',
    'firmware.confirmed': 'Bộ điều khiển đã xác nhận firmware mới.',
    'firmware.signals':
        'Chỉ bộ chuyển đổi biết việc cập nhật kết thúc thế nào. Hai tiếng bíp nhanh và đèn xanh lá: đã thành công. Ba tiếng bíp và đèn đỏ nhấp nháy: đã thất bại, vì vậy hãy nạp lại tệp.',
    'firmware.retry':
        'Trước tiên hãy để nguyên mọi thứ cho đến khi bộ chuyển đổi kêu bíp ba lần, hoặc trong 2 phút. Có thể nó vẫn đang làm việc. Sau đó tắt xe, và bật lại sau 30 giây. Rút bộ chuyển đổi, cắm lại, và kết nối. Nếu bộ điều khiển không trả lời, hãy nạp lại đúng tệp đó.',
    'firmware.retryDirect':
        'Hãy kết nối lại nếu kết nối đã kết thúc. Sau đó nạp lại đúng tệp đó. Nếu bộ điều khiển không yêu cầu tệp, hãy để bộ chuyển đổi vẫn cắm, tắt xe, và bật lại sau 30 giây. Sau đó nạp lại tệp. Nếu Revvia không kết nối được, hãy tắt xe, bắt đầu kết nối, và bật xe khi Revvia yêu cầu.',
    'firmware.again': 'Quay lại',
    'problem.firmwareFile':
        'Đây không phải là firmware cho bộ điều khiển có bus CAN, hoặc tệp bị hỏng.',
    'problem.firmwareChannel':
        'Bộ điều khiển dùng kênh CAN khác. Trước tiên hãy chuyển nó sang kênh A.',
    'problem.firmwareAdapter':
        'Bộ chuyển đổi này không thể nạp firmware. Hãy dùng Revvia CAN Bridge, bộ chuyển đổi USB CAN hoặc bộ chuyển đổi USB màu xanh dương.',
    'problem.firmwareRefused':
        'Bộ chuyển đổi không nhận tệp. Hãy cắm lại, kết nối, và thử lại.',
    'problem.firmwareBusy':
        'Bộ chuyển đổi không trả lời. Có thể nó vẫn đang làm việc, nên hãy chờ 2 phút. Sau đó cắm lại, kết nối, và thử lại.',
    'problem.firmwareNotSent':
        'Không có gì được gửi đến bộ điều khiển. Hãy ngắt kết nối các bộ chuyển đổi khác, kết nối lại, và thử lại.',
    'problem.firmwareNoStart': 'Bộ điều khiển không yêu cầu tệp.',
    'problem.firmwareStopped': 'Bộ điều khiển không nhận hết tệp.',
    'problem.firmwareUnsure':
        'Bộ chuyển đổi không xác nhận toàn bộ tệp. Hãy nạp lại, trừ khi bộ chuyển đổi đã kêu hai tiếng bíp nhanh.',

    'remote.title': 'Điều khiển từ xa',
    'remote.open': 'Mở điều khiển từ xa',
    'remote.dangerTitle': 'Động cơ sẽ quay',
    'remote.dangerWheel':
        'Hãy đặt xe lên giá đỡ, các bánh chủ động được nhấc khỏi mặt đất.',
    'remote.dangerSwitch':
        'Hãy để công tắc của xe trong tầm tay. Đó là cách dừng duy nhất luôn hoạt động.',
    'remote.dangerIgnored':
        'Trong lúc đó, chế độ đỗ (P), cần ga, phanh và chân chống nghiêng không có tác dụng.',
    'remote.confirm':
        'Xe ở trên giá đỡ, các bánh chủ động được nhấc khỏi mặt đất, và tôi với tới được công tắc.',
    'remote.level': 'Mức ga cao nhất',
    'remote.percent': '{percent} %',
    'remote.offline': 'Trước tiên hãy kết nối với bộ điều khiển.',
    'remote.start': 'Nhận quyền điều khiển',
    'remote.stop': 'DỪNG',
    'remote.forward': 'Giữ để tiến',
    'remote.reverse': 'Giữ để lùi',
    'remote.stillTurning':
        'Động cơ vẫn đang quay. Hãy chờ cho đến khi nó đứng yên, rồi nhấn lại.',
    'remote.throttle': 'Mức ga',
    'remote.phase.reading': 'Đang đọc cài đặt',
    'remote.phase.watching': 'Đang kiểm tra xem động cơ có đứng yên không',
    'remote.phase.taking': 'Đang nhận quyền điều khiển',
    'remote.phase.ready': 'Sẵn sàng. Nhấn giữ một nút để quay động cơ.',
    'remote.phase.running': 'Đang chạy. Thả nút để nhả ga.',
    'remote.phase.stopping': 'Đang trả lại quyền điều khiển',
    'remote.phase.coasting': 'Đang chờ cho đến khi động cơ đứng yên',
    'remote.mayTurn': 'Động cơ có thể vẫn đang quay. Hãy tắt xe.',
    'remote.oldFault':
        '"Lỗi cần ga" là bình thường sau khi điều khiển từ xa. Lỗi này hết khi bạn chạy xe hoặc khởi động lại xe.',
    'remote.gear':
        'Cấp tốc độ hiện là Trung bình. Hãy chọn lại cấp của bạn trước khi chạy xe.',
    'remote.again': 'Bắt đầu lại',
    'remote.ended': 'Bạn đã dừng. Xe đã có lại quyền điều khiển.',
    'remote.reason.answer': 'Đã dừng: bộ điều khiển không trả lời.',
    'remote.reason.battery':
        'Điện áp pin {voltage} V nằm ngoài các giới hạn của bộ điều khiển.',
    'remote.reason.calibration':
        'Hiệu chuẩn điện áp hoặc dòng điện trong bộ điều khiển là bất thường, nên điều khiển từ xa không an toàn.',
    'remote.reason.current':
        'Đã dừng: {current} A là quá nhiều đối với một động cơ không tải. Hãy kiểm tra để chắc chắn rằng không có gì cản nó.',
    'remote.reason.fault': 'Bộ điều khiển báo: {faults}',
    'remote.reason.hidden': 'Đã dừng: ứng dụng không còn trên màn hình nữa.',
    'remote.reason.idle': 'Đã dừng: không có nút nào được dùng trong một phút.',
    'remote.reason.left': 'Đã dừng: bạn đã rời khỏi trang.',
    'remote.reason.lost':
        'Kết nối bị lỗi, hoặc một tab khác đang dùng nó. Bộ điều khiển tự dừng nửa giây sau thông điệp cuối cùng.',
    'remote.reason.moving':
        'Động cơ đang quay ở {rpm} RPM. Hãy chờ cho đến khi nó đứng yên.',
    'remote.reason.brake':
        'Phanh đang tác động. Hãy nhả phanh, và bắt đầu lại.',
    'remote.reason.notTaken':
        'Bộ điều khiển vẫn ở chế độ đỗ (P) và không chấp nhận điều khiển từ xa.',
    'remote.reason.otherButton': 'Đã dừng: cả hai chiều cùng được nhấn.',
    'remote.reason.paused':
        'Đã dừng: trình duyệt đã tạm dừng ứng dụng trong {ms} ms. Hãy đóng các ứng dụng khác và thử lại.',
    'remote.reason.speed':
        'Đã dừng: {rpm} RPM là nhiều hơn dự kiến đối với mức ga này.',
    'remote.reason.throttle':
        'Các điện áp cần ga trong bộ điều khiển không khớp với nhau. Hãy kiểm tra chúng trước.',
    'remote.reason.unread':
        'Cài đặt đã được đọc hai lần, và không giống nhau. Hãy thử lại.',
    'throttle.title': 'Hiệu chuẩn cần ga',
    'throttle.open': 'So sánh với cần ga thật',
    'throttle.how': 'Cách đo',
    'throttle.measure': 'Đo',
    'throttle.safety':
        'Hãy đặt xe lên giá đỡ, các bánh chủ động được nhấc khỏi mặt đất. Nếu không ở chế độ đỗ (P), động cơ quay ở tốc độ tối đa khi bạn mở ga.',
    'throttle.wires':
        'Chỉ chạm vào các dây nhỏ của cần ga, và không bao giờ nối hai dây với nhau. Các dây to mang điện áp nguy hiểm của pin.',
    'throttle.stepStand': 'Hãy bật xe, và để xe ở chế độ đỗ (P) nếu có.',
    'throttle.stepProbe':
        'Đồng hồ vạn năng: điện áp một chiều (DC), dây đỏ cắm vào lỗ V, không phải lỗ A. Que đen chạm vào dây mát, từ phía sau đầu cắm.',
    'throttle.stepSupply': 'Que đỏ trên dây nguồn: thường gần 5 V.',
    'throttle.stepClosed':
        'Que đỏ trên dây tín hiệu, cần ga nhả hết. Ba lần đo: sau khi nhả từ từ, sau khi để cần ga tự bật về, và trong khi lắc dây cáp của nó.',
    'throttle.stepOpen':
        'Mở ga từ từ cho đến hết, chỉ trong chốc lát. Ba lần đo.',
    'throttle.closed': 'Nhả hết',
    'throttle.opened': 'Mở hết ga',
    'throttle.reading': 'Lần đo {number}, tính bằng V',
    'throttle.supply': 'Dây nguồn, tính bằng V',
    'throttle.needed':
        'Hãy nhập điện áp nguồn, ít nhất hai lần đo khi cần ga nhả hết, và một lần đo khi mở hết ga.',
    'throttle.spread':
        'Các lần đo ở cùng một vị trí cách xa nhau. Cần ga có thể bị kẹt, hoặc một chỗ tiếp xúc có thể kém. Hãy sửa điều đó trước khi bạn thay đổi cài đặt.',
    'throttle.result': 'So sánh',
    'throttle.noSettings':
        'Hãy kết nối với bộ điều khiển hoặc mở một tệp để so sánh.',
    'throttle.now': 'Hiện là {value}.',
    'throttle.suggested': 'Đề xuất: {value}',
    'throttle.allFit':
        'Các cài đặt phù hợp với cần ga của bạn. Không cần thay đổi.',
    'throttle.someWrong':
        'Số cài đặt không phù hợp với cần ga của bạn: {count}',
    'throttle.use': 'Dùng các giá trị đề xuất',
    'throttle.verdict.close': 'Quá gần với cài đặt bên cạnh.',
    'throttle.verdict.creeps': 'Quá thấp: động cơ có thể tự quay.',
    'throttle.verdict.early': 'Thấp: đạt hết ga sớm.',
    'throttle.verdict.faults': 'Sử dụng bình thường gây ra lỗi cần ga.',
    'throttle.verdict.fits': 'Phù hợp.',
    'throttle.verdict.late': 'Cao: đoạn đầu của cần ga không có tác dụng.',
    'throttle.verdict.never':
        'Quá cao: không phải lúc nào cũng đạt được hết ga.',
    'throttle.verdict.tight': 'Dùng được, nhưng chỉ vừa đủ.',
    'throttle.verdict.unnoticed':
        'Dây bị đứt hoặc chập mạch có thể không được nhận biết.',
    'throttle.problem.highOpen':
        'Mở hết ga: quá gần với điện áp nguồn để nhận biết chập mạch. Hãy đo lại, và kiểm tra cần ga.',
    'throttle.problem.lowClosed':
        'Cần ga nhả hết: quá gần với 0 V để nhận biết dây bị đứt. Hãy đo lại, và kiểm tra cần ga.',
    'throttle.problem.number': 'Hãy nhập các số như 1.25.',
    'throttle.problem.range':
        'Điện áp khi nhả hết và khi mở hết ga quá gần nhau để có cài đặt an toàn. Hãy đo lại, và kiểm tra cần ga.',
    'throttle.problem.swapped':
        'Điện áp phải tăng khi mở ga. Hãy đo lại, và đừng chỉ đổi chỗ các số. Nếu nó thật sự giảm, đừng dùng những cài đặt này: động cơ có thể khởi động ở toàn bộ công suất.',
    'throttle.problem.voltage':
        'Những điện áp này không thể có ở một cần ga. Nguồn là 3 đến 5,5 V, và tín hiệu thấp hơn.',

    // Ending the factory mode
    'unlock.title': 'Mở khóa bộ điều khiển',
    'unlock.intro':
        'Bộ điều khiển này đang ở chế độ nhà máy, với số 15 ở mục hãng. Nhiều người gọi đây là giới hạn busbar (busbar limit) bị khóa. Nó không lưu cài đặt nào mà bạn ghi, nên sau khi khởi động lại, các cài đặt cũ trở lại.',
    'unlock.what':
        'Việc mở khóa sẽ chấm dứt tình trạng đó. Hãng sẽ thành "Chung", và các cài đặt khác được ghi lại đúng như khi đã đọc. Revvia ghi vài lần, và khởi động lại bộ điều khiển sau mỗi lần. Việc này mất khoảng một phút.',
    'unlock.limitRisk':
        'Bộ điều khiển cũng nhận giá trị tối đa mới có thể đặt cho "Giới hạn dòng ở chế độ thể thao" và "Giới hạn dòng sạc". Dòng điện quá lớn có thể làm hỏng pin, dây điện và bộ điều khiển, hoặc gây cháy.',
    'unlock.others':
        'Với "Giới hạn quá áp", "Giới hạn dòng pha" và "Giảm từ thông ở chế độ thể thao", giá trị tối đa có thể đặt sẽ là giá trị hiện tại.',
    'unlock.limit': 'Dòng điện tối đa mới (A)',
    'unlock.range': '{min} đến {max} A',
    'unlock.start': 'Mở khóa',
    'unlock.question': 'Mở khóa bộ điều khiển này, và cho phép đến {limit} A?',
    'unlock.keep': 'Đừng tắt xe, đừng chạm vào cần ga, và đừng đóng trang này.',
    'unlock.step.limits': 'Bước 1/3: các giới hạn mới',
    'unlock.step.brand': 'Bước 2/3: hãng mới',
    'unlock.step.brandAgain': 'Bước 2/3: hãng mới, thêm một lần nữa',
    'unlock.step.undervoltage': 'Bước 3/3: kết thúc chế độ nhà máy',
    'unlock.step.restore': 'Đang đặt giới hạn thấp áp về như cũ',
    'unlock.result.unlocked':
        'Bộ điều khiển đã được mở khóa và lại lưu cài đặt. Các giới hạn dòng điện vẫn như trước. Bây giờ bạn có thể thay đổi chúng.',
    'unlock.result.locked':
        'Bộ điều khiển vẫn bị khóa. Cài đặt của nó vẫn giống như trước.',
    'unlock.result.notRestarted':
        'Không có gì cho thấy bộ điều khiển đã khởi động lại, nên Revvia đã dừng. Hãy tắt xe rồi bật lại, và kết nối lại. Sau đó so sánh ở trang "Ghi vào bộ điều khiển".',
    'unlock.result.different':
        'Bộ điều khiển không có những cài đặt mà nó đáng lẽ phải có. Đừng dùng xe cho đến khi các cài đặt đúng. Trang "Ghi vào bộ điều khiển" cho thấy những gì khác biệt.',
    'unlock.result.failed':
        'Việc mở khóa đã dừng sớm. Hãy tắt xe rồi bật lại, kết nối lại, và so sánh ở trang "Ghi vào bộ điều khiển". Sau đó bạn có thể thử lại.',
    'unlock.result.notStarted': 'Không có gì được gửi đến bộ điều khiển.',
    'unlock.result.unstored':
        'Bộ điều khiển vẫn bị khóa. Sau khi khởi động lại, nó có cài đặt khác với trước đó. Có thể nó chưa bao giờ lưu các cài đặt trước đó. Đừng dùng xe cho đến khi các cài đặt đúng. Sau đó bạn có thể thử lại.',
    'unlock.undervoltageRisk':
        'Đừng dùng xe trước khi bạn so sánh. Giới hạn thấp áp có thể đang là 2,1 V, hầu như không bảo vệ pin.',
    'unlock.showWrite': 'Mở trang "Ghi vào bộ điều khiển"',
    'unlock.cannot.notLocked':
        'Bộ điều khiển này không bị khóa. Số ở mục hãng của nó không phải là 15.',
    'unlock.cannot.fault':
        'Bộ điều khiển báo một lỗi của chính nó hoặc của bộ nhớ, hoặc báo rằng động cơ đã quay khi không được phép quay. Revvia không mở khóa nó khi có lỗi đó.',
    'unlock.cannot.edits': 'Trước tiên hãy hoàn tác các thay đổi của bạn.',
    'unlock.cannot.learning':
        'Một cổng đang được đặt ở chế độ tự học, nên động cơ có thể tự quay khi khởi động lại. Revvia không mở khóa bộ điều khiển trong tình trạng như vậy.',
    'unlock.cannot.restart':
        'Bộ điều khiển có thể đang hiển thị những cài đặt mà nó đã không lưu. Hãy tắt xe rồi bật lại, và kết nối lại. Nếu đã ghi gì đó bằng Revvia, trước tiên hãy so sánh ở trang "Ghi vào bộ điều khiển". Nếu thông báo này vẫn còn, bộ điều khiển có thể có lỗi. Revvia không thể mở khóa nó khi có lỗi đó.',
    'unlock.cannot.which':
        'Trước tiên hãy cho biết ở trang "Ghi vào bộ điều khiển" đây có phải là bộ điều khiển đã được ghi vào trước đó không.',
    'unlock.cannot.unusual':
        'Việc mở khóa có thể làm thay đổi một cài đặt: một giá trị dòng điện hoặc điện áp rất cao, hoặc giới hạn thấp áp là 2,1 V.',

    'problem.unlockLimit': 'Hãy nhập một số nguyên từ {min} đến {max}.',
    'problem.unlockRefused':
        'Bộ điều khiển không còn như trước đó, nên Revvia đã dừng.',
    'problem.unlockFault':
        'Bộ điều khiển báo một lỗi của chính nó hoặc của bộ nhớ, hoặc báo rằng động cơ đã quay khi không được phép quay. Vì vậy Revvia đã dừng.',
};
