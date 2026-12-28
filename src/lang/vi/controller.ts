import type { LanguageData } from '../../i18n/languages';

// The Vietnamese texts of en-us-controller.ts, in the same order
export const viController: LanguageData = {
    'controller.title': 'Bộ điều khiển',
    'controller.editing':
        'Chạm vào tên một cài đặt để xem nó có tác dụng gì. Các thay đổi của bạn chỉ nằm trong ứng dụng cho đến khi bạn ghi chúng vào bộ điều khiển hoặc lưu thành tệp.',
    'controller.original': 'Phần mềm gốc:',
    'controller.raw': 'Được lưu dưới dạng',
    'controller.unknownValue': 'Không rõ',

    // What the connection is doing. These are in the header, so keep them short.
    'state.notConnected': 'Chưa kết nối',
    'state.connecting': 'Đang kết nối',
    'state.reconnecting': 'Đang nối lại',
    'state.reading': 'Đang đọc',
    'state.noAnswer': 'Không trả lời',
    'state.live': 'Trực tiếp',
    'state.paused': 'Tạm dừng',
    'state.writing': 'Đang ghi',
    'state.comparing': 'Đang so sánh',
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
    'action.showFaults': 'Xem',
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
    'edit.unlimited':
        'Chưa biết các giới hạn. Hãy cẩn thận với những giá trị khác xa giá trị ban đầu.',
    'edit.was': 'Đã thay đổi, trước đó là {value}',

    // The list of all changes
    'changes.back': 'Quay lại phần cài đặt',
    'changes.dangerous': 'Nguy hiểm.',
    'changes.discard': 'Bỏ tất cả',
    'changes.discardQuestion':
        'Quay lại các cài đặt đã đọc hoặc đã mở? Sau đó các thay đổi của bạn sẽ mất.',
    'changes.inController':
        'Bạn cũng có các thay đổi đối với cài đặt của bộ điều khiển. Chúng không có trong bộ điều khiển.',
    'changes.inControllerMaybe':
        'Bạn cũng có các thay đổi đối với cài đặt của bộ điều khiển. Chúng có thể đã có trong bộ điều khiển.',
    'changes.inFile': 'Bạn cũng có các thay đổi đối với tệp đã mở.',
    'changes.many': '{count} thay đổi',
    'changes.maybeInController': '{changes}, có thể đã có trong bộ điều khiển',
    'changes.none': 'Không có thay đổi nào.',
    'changes.notWritten':
        'Những thay đổi này chỉ nằm trong ứng dụng. Trang tiếp theo sẽ ghi chúng vào bộ điều khiển, sau khi bạn xác nhận. Bạn cũng có thể lưu chúng thành tệp.',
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
    'write.untested':
        'Chức năng ghi chưa được thử trên bộ điều khiển thật, mới chỉ trên bộ điều khiển mô phỏng. Nó được làm dựa trên những gì đã biết về phần mềm gốc. Đừng phụ thuộc vào nó.',
    'write.help':
        'Những cài đặt này sẽ thay đổi trong bộ điều khiển. Tất cả các cài đặt khác giữ nguyên. Trước tiên Revvia đọc lại các cài đặt và lưu một bản sao lưu, rồi ghi, sau đó đọc ngược lại để so sánh.',
    'write.paused':
        'Dữ liệu trực tiếp đang dừng, nên hiện giờ cài đặt không được đọc. Hãy bật dữ liệu trực tiếp để tiếp tục.',
    'write.source': 'Những cài đặt này là từ một bộ điều khiển có: {source}',
    'write.summary': '{count}. Số ô cần tích trong danh sách này: {needed}.',
    'write.allKnown':
        'Tất cả cài đặt được gửi. So với những gì đã đọc từ bộ điều khiển này, {time}: {changes}',
    'write.allUnknown':
        'Tất cả cài đặt được gửi. Không biết những gì sẽ thay đổi',
    'write.allUnknownEdited':
        'Tất cả cài đặt được gửi. Không biết những gì sẽ thay đổi. Thay đổi của chính bạn: {changes}',
    'write.offline': 'Hãy kết nối với bộ điều khiển để ghi vào nó.',
    'write.repairLink':
        'Cách người khác đã sửa một bộ điều khiển không giữ được cài đặt nào',
    'write.cannot.noChanges': 'Không có thay đổi nào để ghi.',
    'write.onlyLeftOut':
        'Không có gì khác biệt nữa. Hãy tích ô ở trên nếu bạn muốn ghi phần đó.',
    'write.cannot.noController':
        'Hiện chưa biết cài đặt của bộ điều khiển. Phải đọc chúng trước khi ghi. Việc này tự diễn ra khi bộ điều khiển trả lời.',
    'write.cannot.noSettings': 'Không có cài đặt nào để ghi.',
    'write.cannot.otherModel':
        'Những cài đặt này là từ một mẫu bộ điều khiển khác, nên không thể ghi vào bộ này.',
    'write.cannot.unused':
        'Có giá trị bạn đã nhập không thể dùng được. Trước tiên hãy nhập cho xong hoặc hoàn tác.',
    'write.cannot.which':
        'Trước tiên hãy cho biết đây là bộ điều khiển nào. Câu hỏi nằm ở trên.',
    'write.calibration':
        'Ghi cả phần hiệu chuẩn: {fields}. Nó thuộc về một bộ điều khiển riêng, và những cài đặt này có thể là từ một bộ khác.',
    'write.calibrationBack':
        'Ghi lại cả phần hiệu chuẩn: {fields}. Nó đã được đọc từ bộ điều khiển này trước đây.',
    'write.can':
        'Ghi cả cài đặt bus CAN: nhiều khả năng là {can}. Nếu sai, có thể không bộ chuyển đổi CAN nào còn liên lạc được với bộ điều khiển nữa.',
    'write.origin.backup':
        'Những cài đặt này đã được đọc từ bộ điều khiển này trước đây. Mọi thứ khác biệt sẽ được ghi lại như cũ, kể cả phần hiệu chuẩn.',
    'write.origin.wanted':
        'Đây là những gì bộ điều khiển này đáng lẽ phải có. Chúng đã được gửi, nhưng có thể chưa bao giờ nằm trong bộ điều khiển.',
    'write.origin.otherBackup':
        'Những cài đặt này đã được đọc từ một bộ điều khiển bằng thiết bị này, nhưng Revvia không biết đó có phải là bộ này hay không. Vì vậy phần hiệu chuẩn và cài đặt bus CAN giữ nguyên, trừ khi bạn chọn khác.',
    'write.origin.file':
        'Revvia không biết những cài đặt này từ đâu. Vì vậy phần hiệu chuẩn và cài đặt bus CAN giữ nguyên, trừ khi bạn chọn khác.',
    'write.blindOrigin.backup':
        'Những cài đặt này đã được đọc từ một bộ điều khiển bằng thiết bị này, nhưng Revvia không biết đó có phải là bộ này hay không. Mọi thứ trong đó đều được gửi, kể cả phần hiệu chuẩn và cài đặt bus CAN, vốn thuộc về một bộ điều khiển riêng.',
    'write.blindOrigin.file':
        'Revvia không biết những cài đặt này từ đâu. Mọi thứ trong đó đều được gửi, kể cả phần hiệu chuẩn và cài đặt bus CAN, vốn thuộc về một bộ điều khiển riêng.',
    'write.edited': 'Đây là thay đổi của chính bạn. Trước đó là: {value}',
    'write.unknownStays':
        'Dữ liệu chưa rõ ý nghĩa cũng khác. Phần đó không được ghi, vì không ai biết nó có tác dụng gì.',
    'write.unknownBlind':
        'Có một ngoại lệ: dữ liệu chưa rõ ý nghĩa cũng khác, và nó được gửi đúng như bộ điều khiển này từng có trước đây, không phải như trong những cài đặt này.',
    'can.setting': 'kênh {id}, {speed} (số {raw})',
    'can.automatic': 'kênh {id}, tốc độ tự động (số {raw})',
    'write.unusual':
        'Revvia không cho phép nhập giá trị này, hoặc không biết nó có tác dụng gì. Nó có thể là từ một tệp bị hỏng.',
    'write.riskAbove': 'Những gì có thể xảy ra được giải thích ở phía trên.',
    'write.tick': 'Tôi muốn thay đổi này',
    'write.tickField': 'Tôi muốn thay đổi này: {field}',
    'write.checks': 'Trước khi ghi',
    'write.tickedAgain':
        'Cài đặt đã được đọc lại và vẫn giống như trước. Hãy chỉ xác nhận lại những mục này.',
    'write.tabs':
        'Hãy đóng tất cả các tab và cửa sổ Revvia khác. Tab chạy phiên bản cũ hơn không biết rằng nó phải chờ trong khi tab này đang ghi.',
    'write.noLocks':
        'Trình duyệt này không thể ngăn các tab Revvia khác gửi dữ liệu trong khi tab này đang ghi. Vì vậy, điều quan trọng là phải đóng chúng.',
    'write.missingOne': '1 ô chưa được tích.',
    'write.missingMany': '{count} ô chưa được tích.',
    'write.showMissing': 'Đến ô đầu tiên',
    'write.check.canSetting':
        'Đây nhiều khả năng là cài đặt bus CAN, và nó đổi từ {from} thành {to}. Sau đó có thể không liên lạc được với bộ điều khiển bằng bộ chuyển đổi CAN.',
    'write.check.fault':
        'Bộ điều khiển báo: {faults}. Với lỗi này, nó có thể lưu cài đặt sai hoặc hoàn toàn không lưu, hoặc động cơ có thể quay khi không được phép quay. Sau một lần ghi trước đó, "Đang ghi vào bộ nhớ" là bình thường cho đến khi khởi động lại, vì vậy trước tiên hãy tắt xe rồi bật lại. Tôi vẫn muốn ghi.',
    'write.check.backup':
        'Không có bản sao lưu mới, nên những gì hiện có trong bộ điều khiển có thể mất vĩnh viễn.',
    'write.check.canId':
        'Có một cổng chọn CAN ID. Sau đó có thể không liên lạc được với bộ điều khiển bằng bộ chuyển đổi này.',
    'write.check.learning':
        'Có một cổng được đặt ở chế độ tự học. Động cơ có thể tự quay vào lần khởi động tiếp theo của bộ điều khiển. Động cơ đã được gắn chắc chắn, và không có ai ở gần bánh xe.',
    'write.check.sameInFile':
        '{values} Tệp có giá trị giống như bộ điều khiển. Tôi muốn giữ nguyên như vậy.',
    'write.check.oldFunction': '{ports} Tôi muốn các chức năng mới.',
    'write.check.otherModel':
        'Số mẫu khác nhau: {now} trong bộ điều khiển, {other} trong những cài đặt này. Tôi chắc chắn rằng những cài đặt này dành cho bộ điều khiển này. Một số phần mềm đổi số mẫu mà nó không biết thành một số khác.',
    'write.check.otherModelStays':
        'Số mẫu khác nhau: {now} trong bộ điều khiển, {other} trong những cài đặt này. Tôi chắc chắn rằng những cài đặt này dành cho bộ điều khiển này. Bản thân số mẫu không được ghi và giữ nguyên.',
    'write.oldFunction':
        '{port} là "{old}" trước khi tự học, và sẽ thành "{new}".',
    'write.check.otherVersion':
        'Những cài đặt này là từ một phiên bản phần cứng hoặc phần mềm khác, và có thể mang ý nghĩa khác trong bộ điều khiển này. Tôi đã kiểm tra từng cài đặt.',
    'write.check.otherVersionStays':
        'Những cài đặt này là từ một phiên bản phần cứng hoặc phần mềm khác ({other}), và có thể mang ý nghĩa khác trong bộ điều khiển này. Tôi đã kiểm tra từng cài đặt. Bản thân các số phiên bản không được ghi và giữ nguyên ({now}).',
    'write.check.sameController':
        'Những cài đặt này là từ chính bộ điều khiển này, không chỉ từ một bộ cùng loại. Phần hiệu chuẩn cũng bị thay thế, và với hiệu chuẩn của một bộ điều khiển khác, điện áp và dòng điện sẽ bị đo sai.',
    'write.check.standing':
        'Xe đang đỗ và không thể đổ hoặc trôi đi. Bánh chủ động được nhấc khỏi mặt đất hoặc có thể quay tự do. Không ai chạm vào tay ga. Những gì được ghi có hiệu lực ngay và làm ngắt truyền động, kể cả khi động cơ đang quay.',
    'write.check.unknown':
        'Không biết bộ điều khiển hiện đang có gì, nên Revvia không thể hiển thị những gì sẽ thay đổi. Tôi đã kiểm tra tất cả cài đặt trong danh sách ở trên. Dữ liệu chưa rõ ý nghĩa không có trong danh sách, và cũng được gửi.',
    'write.check.unknownBackup':
        'Không biết bộ điều khiển hiện đang có gì, nên Revvia không thể hiển thị những gì sẽ thay đổi. Những cài đặt này đã được giữ trên thiết bị này trước đây, cùng với các thay đổi trong danh sách ở trên, và tôi muốn tất cả. Dữ liệu chưa rõ ý nghĩa cũng được gửi.',
    'write.check.unknownData':
        'Dữ liệu chưa rõ ý nghĩa cũng khác. Trước đây bộ điều khiển này có dữ liệu như vậy, và tôi muốn khôi phục lại.',
    'write.backupHelp':
        'Các cài đặt đang có trong bộ điều khiển được lưu trên thiết bị này trước khi ghi. Hãy lưu chúng cả thành tệp, phòng khi thiết bị này hỏng.',
    'write.saveNow': 'Lưu cài đặt hiện tại',
    'write.start': 'Ghi vào bộ điều khiển',
    'write.blind': 'Ghi mà không đọc trước',
    'write.blindTitle': 'Ghi mà không đọc trước',
    'write.formTitle': 'Những gì được ghi',
    'write.showForm': 'Xem các thay đổi khác cần ghi',
    'write.blindHelp':
        'Chỉ dành cho bộ điều khiển hoàn toàn không trả lời. Tất cả cài đặt được gửi, không chỉ các thay đổi, và không có bản sao lưu. Nếu rốt cuộc nó vẫn trả lời, sẽ không có gì được ghi.',
    'write.blindOpen':
        'Hãy chọn những gì cần gửi: một tệp cài đặt, hoặc một bản sao lưu ở cuối trang này.',
    'write.blindList':
        'Nếu bạn không chọn gì khác, các cài đặt trong danh sách dưới đây sẽ được gửi.',
    'write.notBlind': 'Không làm vậy',
    'write.silentTitle': 'Bộ điều khiển không trả lời',
    'write.silent':
        'Hãy bật xe và kiểm tra các đầu cắm. Nếu nó không bao giờ trả lời, chẳng hạn sau khi ghi sai CAN ID, bạn có thể gửi cài đặt đến nó mà không đọc trước.',
    'write.silentRestart':
        'Điều đó là bình thường khi xe đang tắt. Hãy bật xe sau 10 giây, và Revvia sẽ tự tiếp tục. Chỉ khi nó không bao giờ trả lời, bạn mới có thể gửi cài đặt đến nó mà không đọc trước.',
    'write.unreadable.title': 'Có dữ liệu lưu ở đây không đọc được',
    'write.unreadable.some':
        'Thiết bị này đã lưu dữ liệu về một lần ghi hoặc một bản sao lưu mà phiên bản Revvia này không đọc được. Dữ liệu đó có thể bị hỏng, và có thể nói về một sự cố chưa được giải quyết. Revvia giữ nguyên nó.',
    'write.unreadable.all':
        'Không đọc được những gì thiết bị này đã lưu về các lần ghi và bản sao lưu. Dữ liệu đó có thể bị hỏng, hoặc là từ một phiên bản Revvia mới hơn, và có thể nói về một sự cố chưa được giải quyết. Revvia không thay đổi nó, nên bây giờ không thể ghi gì. Nếu có phiên bản mới hơn, hãy tải lại trang này.',
    'write.unreadable.action': 'Để riêng ra',
    'write.unreadable.question':
        'Khi đó Revvia sẽ khởi động mà không có dữ liệu này, và không cảnh báo về những gì có trong đó. Dữ liệu không bị xóa: nó vẫn nằm trong bộ nhớ của trang này dưới một tên khác.',
    'write.everything': 'Tất cả cài đặt bị thay thế',
    'write.question':
        'Hãy để xe và bộ chuyển đổi bật cho đến khi xong. Việc này mất vài giây, hoặc đến một phút nếu kết nối kém. Không biết một lần ghi bị gián đoạn để lại gì trong bộ điều khiển.',
    'write.factory.title': 'Vẫn ghi, dù có thể không được lưu?',
    'write.factory.question':
        'Số 15 ở mục hãng có thể là chế độ nhà máy. Điều này đúng trong firmware của hai phiên bản, 30 và 94. Ở phiên bản 94, giới hạn thấp áp đúng bằng 2,1 V cũng có tác dụng như vậy. Phiên bản 30 lưu nó làm giới hạn thật, nên pin hầu như không được bảo vệ khỏi bị xả quá mức. Các bộ điều khiển khác có thể khác.\n\nTrong chế độ nhà máy, một lần ghi không lưu cài đặt nào. Nó chỉ thay đổi mẫu và các giới hạn trên bị ẩn, chẳng hạn cho quá áp và dòng điện, và không ai có thể đọc chúng. Các giá trị mới trông có vẻ đúng cho đến khi khởi động lại. Sau đó, các giá trị cũ trở lại. Bộ điều khiển có thể giữ số 15, và khi đó nó có vẻ như chỉ cho đọc.\n\nĐể tránh điều này, hãy hủy và thay đổi giá trị đó.',
    'write.factory.action': 'Vẫn ghi',
    'write.factory.sent':
        'Số 15 ở mục hãng có thể là chế độ nhà máy không lưu cài đặt nào. Ở một số phiên bản, giới hạn thấp áp đúng bằng 2,1 V cũng có tác dụng như vậy, còn ở các phiên bản khác nó là giới hạn thật, hầu như không bảo vệ pin. Cho đến khi khởi động lại, không ai có thể biết là trường hợp nào.',
    'write.questionTitle': 'Ghi vào bộ điều khiển ngay bây giờ?',
    'write.learningNote':
        '⚠ Chế độ tự học đang bật. Động cơ có thể tự quay vào lần khởi động tiếp theo. Hãy gắn động cơ chắc chắn và giữ mọi người tránh xa bánh xe.',
    'write.phase.reading': 'Đang đọc và kiểm tra bộ điều khiển',
    'write.phase.comparing': 'Đang đọc và so sánh',
    'write.phase.sending': 'Đang ghi',
    'write.phase.verifying': 'Đang đọc ngược lại và so sánh',
    'write.attempt':
        'Lần thử {count} trên {total}. Việc này có thể mất đến nửa phút.',
    'write.keepOpen':
        'Đừng tắt xe, đừng rút bất cứ thứ gì, và đừng đóng trang này.',
    'write.phaseCompare': 'Không có gì bị thay đổi trong bộ điều khiển.',
    'write.pages': 'Số phần đã gửi: {count} trên {total}.',
    'write.interrupted':
        'Lần ghi đó bị gián đoạn sau {count} trên {total} phần. Những gì cần thay đổi đã có ở đó, nhưng chỉ khi khởi động lại mới biết chúng có được giữ hay không.',
    'write.failed.interrupted': 'Lần ghi bị gián đoạn',
    'write.failed.refused': 'Lần này không có gì được gửi',
    'write.failed.compare': 'So sánh không thành công',
    'write.notCompared':
        'Vì vậy điều này không cho biết gì mới về những gì bộ điều khiển đang có. Hãy kiểm tra kết nối và so sánh lại.',
    'write.earlier': 'So sánh lần cuối lúc {time}',
    'write.earlier.details':
        'Lần so sánh cuối là lúc {time}. Nó không cho biết bộ điều khiển hiện đang có gì.',
    'write.earlier.different':
        'Lần so sánh cuối là lúc {time}. Các cài đặt mà Revvia đã đọc từ một bộ điều khiển không giống như vậy, nên điều này có thể không còn đúng nữa.',
    'write.otherOpenTitle': 'Một sự cố khác chưa được giải quyết',
    'write.otherOpen':
        'Một bộ điều khiển vẫn còn sự cố từ một lần ghi khác. Đừng sử dụng chiếc xe đó.',
    'write.showOther': 'Xem sự cố đó',
    'write.which':
        'Revvia đã ghi vào một bộ điều khiển lúc {time}: {what}. Bộ đang được kết nối bây giờ có phải là bộ đó không? Và nó đã được tắt rồi bật lại kể từ {since} chưa?',
    'write.whichSilent':
        'Revvia đã ghi vào một bộ điều khiển lúc {time}: {what}. Bộ đang được kết nối bây giờ có phải là bộ đó không?',
    'write.whichDifferent':
        'Các cài đặt không phải là những cài đặt mà Revvia biết lúc {since}.',
    'write.whichTitle': 'Đây là bộ điều khiển nào?',
    'write.whichHelp':
        'Hai bộ cùng loại trông giống nhau đối với Revvia. Nếu bạn nói đó là cùng một bộ mà điều đó sai, Revvia sẽ đề nghị cho nó những cài đặt thuộc về bộ kia. Nếu bạn không chắc, hãy để xe nguyên như vậy và tìm hiểu trước.',
    'write.whichOff':
        'Nếu bạn không biết nó đã được tắt hay chưa, hãy nói là chưa. Bạn có thể tắt rồi bật lại sau.',
    'write.isSame': 'Cùng một bộ',
    'write.isSameOff': 'Cùng một bộ, đã được tắt',
    'write.isSameOn': 'Cùng một bộ, chưa được tắt',
    'write.isAnother': 'Một bộ khác',
    'write.notConnected':
        'Điều này không nói về bộ điều khiển đang được kết nối.',
    'write.notStored':
        'Không thể lưu điều này trên thiết bị này. Revvia chỉ biết nó cho đến khi trang này bị đóng hoặc tải lại. Hãy giải phóng dung lượng, hoặc thoát khỏi cửa sổ riêng tư.',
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
    'write.verdict.failed': 'Bộ điều khiển có thể đã không lưu cài đặt',
    'write.verdict.old': 'Bộ điều khiển vẫn có cài đặt cũ',
    'write.verdict.lost': 'Bộ điều khiển lại có cài đặt cũ',
    'write.verdict.partly': 'Không phải mọi thứ đều như đáng lẽ phải có',
    'write.verdict.unchecked':
        'Cài đặt đã được đọc ngược lại, nhưng còn thiếu một lần kiểm tra',
    'write.verdict.unknown': 'Không biết bộ điều khiển hiện đang có gì',
    'write.stored.details':
        'Chúng đã được đọc ngược lại hai lần, và mọi thứ đều đúng như phải có.',
    'write.stored.unproven':
        'Cho đến khi khởi động lại, bộ điều khiển có thể hiển thị những gì đã được gửi, kể cả khi nó không lưu. Chỉ khi khởi động lại mới biết cài đặt có được giữ hay không.',
    'write.stored.others':
        'Cài đặt đã được đọc ngược lại hai lần, và mọi thứ khác đều đúng như phải có.',
    'write.otherData.details':
        'Chúng đã được đọc ngược lại hai lần, và mọi cài đặt đã rõ ý nghĩa đều đúng như phải có. Có phần khác không giống:',
    'write.otherData.meaning':
        'Revvia không biết phần này có tác dụng gì. Người khác đã thấy những khác biệt như vậy sau một lần ghi thành công, nên có thể là bình thường. Nhưng không ai có thể cam đoan điều đó.',
    'write.accepted.details':
        'Bạn đã chọn giữ những gì bộ điều khiển có: {fields}. Đó không phải là những gì đã được gửi.',
    'write.left.details':
        'Phần này của các cài đặt đã mở không được ghi. Bộ điều khiển vẫn có: {fields}.',
    'write.memory.details':
        'Chúng đã được đọc ngược lại và đúng như phải có. Bộ điều khiển cũng báo lỗi 9, "Đang ghi vào bộ nhớ". Trong firmware của hai phiên bản, mỗi lần ghi đều bật lỗi này cho đến khi khởi động lại. Vì vậy nó không cho biết gì về việc cài đặt có được lưu hay không, và chỉ khi khởi động lại mới biết điều đó.',
    'write.waits':
        'Không phải mọi thứ đều giống như đã gửi. Cho đến khi khởi động lại, điều đó không cho biết gì về những gì đã được lưu.',
    'write.fault9':
        'Bộ điều khiển cũng báo lỗi 9, "Đang ghi vào bộ nhớ". Điều đó là bình thường sau một lần ghi cho đến khi khởi động lại, và không cho biết gì về việc cài đặt có được lưu hay không.',
    'write.failed.details':
        'Bộ điều khiển vẫn báo lỗi 9, "Đang ghi vào bộ nhớ", sau khi khởi động lại. Điều đó không như dự kiến, và chưa biết nguyên nhân. Có thể có gì đó không ổn với các cài đặt đã lưu.',
    'write.kept.details':
        'Chúng đã được so sánh lúc {time}, sau khi bộ điều khiển được tắt rồi bật lại, và đúng như phải có.',
    'write.learned.details':
        'Chế độ tự học đã tìm ra các giá trị này: {values}.',
    'write.old.details':
        'Chúng đã được đọc ngược lại hai lần. Đó là những cài đặt đúng gần nhất, từ trước lần ghi này hoặc trước một lần ghi bị trục trặc sớm hơn.',
    'write.old.kept':
        'Chúng đã được đọc sau khi bộ điều khiển được tắt rồi bật lại. Đó là những cài đặt đúng gần nhất, từ trước đó.',
    'write.old.waits':
        'Những gì cần thay đổi hiện không có ở đó. Chỉ khi khởi động lại mới biết những gì đã được lưu.',
    'write.old.refused':
        'Những gì cần thay đổi không có ở đó, mặc dù mọi thứ đã được gửi. Một số bộ điều khiển không cho phép thay đổi cài đặt của chúng.',
    'write.old.interrupted':
        'Lần ghi bị gián đoạn, và không có phần nào của nó ở đó.',
    'write.old.lost':
        'Cài đặt mới đã có trong bộ điều khiển sau lần ghi, nhưng nó không giữ chúng.',
    'write.count': 'Đúng như đã gửi: {count} trên {total}.',
    'write.stillOld': '{field}: vẫn là {now}. Đáng lẽ phải là {wanted}.',
    'write.isOther': '{field}: hiện là {now}. Đáng lẽ phải là {wanted}.',
    'write.alsoOther': 'Cũng khác: {fields}.',
    'write.canOther':
        'Nhiều khả năng là cài đặt bus CAN: hiện là {now}. Đáng lẽ phải là {wanted}.',
    'write.noMemoryState': 'Bộ điều khiển không cho biết nó có lỗi hay không.',
    'write.notConfirmed':
        'Bộ điều khiển không xác nhận rằng nó đã nhận được cài đặt. Điều đó có thể là bình thường đối với phiên bản này, nhưng hãy kiểm tra lại chúng sau khi khởi động lại.',
    'write.otherBytes': 'Dữ liệu chưa rõ ý nghĩa đã thay đổi, tại: {bytes}.',
    'write.unknown.details':
        'Cài đặt đã được gửi, nhưng không thể đọc ngược lại. Bộ điều khiển có thể có tất cả, một phần hoặc không có cài đặt nào trong số đó.',
    'write.unknown.blind':
        'Mọi thứ đã được gửi, nhưng bộ điều khiển không trả lời. Điều đó là bình thường cho đến khi nó được khởi động lại.',
    'write.others':
        'Nếu cách đó không hiệu quả hoặc không phải điều bạn muốn, hãy làm một trong những cách sau:',
    'write.step.doNotDrive':
        'Đừng sử dụng xe, và giữ bánh chủ động không chạm đất.',
    'write.step.doNotDriveThat':
        'Đừng sử dụng chiếc xe đó, và giữ bánh chủ động của nó không chạm đất.',
    'write.step.keepOn': 'Nếu có thể, tạm thời hãy để xe bật.',
    'write.step.connect': 'Hãy kiểm tra các đầu cắm và kết nối lại.',
    'write.step.compare':
        'Hãy đọc bộ điều khiển và so sánh. Việc đó không thay đổi gì.',
    'write.step.compareAfter':
        'Khi nó trả lời, hãy cho biết đó là cùng một bộ điều khiển và nó đã được tắt. Sau đó nó được so sánh. Nếu Revvia không hỏi, hãy dùng "Đã tắt và bật lại, so sánh".',
    'write.step.restart': 'Tắt xe, chờ 10 giây, rồi bật lại.',
    'write.step.restartToUse':
        'Tắt xe, chờ 10 giây, rồi bật lại. Một số cài đặt có thể chỉ được dùng sau đó.',
    'write.step.learning':
        '⚠ Trước lần khởi động tiếp theo: chế độ tự học đang bật, nên động cơ có thể tự quay. Hãy gắn động cơ chắc chắn, nhấc bánh chủ động lên, và giữ mọi người tránh xa.',
    'write.step.learningRestart':
        'Tắt xe, chờ 10 giây, rồi bật lại. Hãy để động cơ hoàn tất.',
    'write.step.learningPort':
        'Khi động cơ đã xong, hãy đặt cổng này về chức năng cũ, và ghi thay đổi đó: {ports}. Đừng ghi toàn bộ bản sao lưu, vì như vậy sẽ xóa mất những gì đã học được.',
    'write.step.checkAgain':
        'Khi Revvia hỏi, hãy cho biết đó là cùng một bộ điều khiển và nó đã được tắt. Sau đó nó được so sánh lại, và chỉ việc đó mới cho thấy cài đặt đã được giữ. Nếu Revvia không hỏi, hãy dùng "Đã tắt và bật lại, so sánh".',
    'write.step.checkMemory':
        'Khi Revvia hỏi, hãy cho biết đó là cùng một bộ điều khiển và nó đã được tắt. Sau đó nó được so sánh lại. Nếu Revvia không hỏi, hãy dùng "Đã tắt và bật lại, so sánh".',
    'write.step.checkOld':
        'Khi Revvia hỏi, hãy cho biết đó là cùng một bộ điều khiển và nó đã được tắt. Sau đó nó được so sánh lại, và chỉ việc đó mới cho thấy cài đặt cũ được giữ. Nếu Revvia không hỏi, hãy dùng "Đã tắt và bật lại, so sánh".',
    'write.step.test':
        'Hãy thử phanh và tay ga khi bánh chủ động được nhấc khỏi mặt đất.',
    'write.step.testAndUse':
        'Hãy thử phanh và tay ga khi bánh chủ động được nhấc khỏi mặt đất trước khi bạn đi. Như vậy là xong.',
    'write.step.canId':
        'Nếu bộ điều khiển không trả lời sau khi khởi động, CAN ID hoặc cài đặt bus CAN của nó có thể đã khác. Hãy kết nối bằng giắc nối tiếp thay thế, hoặc ghi cài đặt cũ mà không đọc trước.',
    'write.step.power':
        'Nếu nó không trả lời, hãy tắt xe, chờ 10 giây, bật lại, rồi kết nối lại.',
    'write.step.oldAgain':
        'Bộ điều khiển có cài đặt trước đó, và không có gì trong những thứ đã gửi từ đó đến nay. Bạn có thể thử ghi thêm một lần nữa.',
    'write.step.tryAgain':
        'Để thử cài đặt mới thêm một lần nữa, hãy dùng "Mở cài đặt đáng lẽ phải có", và ghi chúng.',
    'write.step.memoryStays':
        'Cho đến lúc đó, không ai biết cài đặt có được giữ hay không. Nếu lỗi vẫn còn sau khi khởi động lại, có thể có gì đó không ổn với các cài đặt đã lưu.',
    'write.step.repair':
        'Bộ điều khiển có thể cần được sửa chữa. Bạn có thể khởi động lại nó và so sánh thêm một lần nữa.',
    'write.step.accept':
        'Hãy giữ những gì bộ điều khiển có, nếu nó không bao giờ nhận những giá trị này, hoặc nếu bạn đã thay đổi chúng bằng phần mềm khác. Chỉ làm vậy nếu bạn biết rằng chúng an toàn.',
    'write.step.keep':
        'Revvia không thể ghi những gì vẫn còn khác. Nếu bạn biết rằng điều đó an toàn cho chiếc xe này, hãy giữ những gì bộ điều khiển có.',
    'write.step.keepOther':
        'Nếu khác biệt vẫn còn và mọi thứ hoạt động, hãy dùng "Giữ những gì bộ điều khiển có". Khi đó Revvia không cảnh báo về nó nữa.',
    'write.step.report': 'Hãy lưu báo cáo sự cố, và dùng nó để nhờ trợ giúp.',
    'write.step.wrongOne':
        'Nếu thực ra đây là một bộ điều khiển khác, đừng ghi vào nó. Hãy kết nối lại, và chọn "Một bộ khác" khi Revvia hỏi.',
    'write.step.model':
        'Revvia không bao giờ ghi số mẫu sau khi đọc. Phần mềm gốc đổi số mẫu mà nó không biết thành 5, và sau đó số mẫu giữ nguyên như vậy.',
    'write.step.maybeLearned':
        'Có thể chế độ tự học đã tìm ra các giá trị bị khác, hoặc bộ điều khiển đã không giữ những gì được gửi. Revvia không thể biết là trường hợp nào. Nếu động cơ đã tự học kể từ lần ghi, hãy dùng "Giữ những gì bộ điều khiển có". Nếu chưa, hãy dùng "Mở cài đặt đáng lẽ phải có", và ghi chúng.',
    'write.step.writeAgain':
        'Hãy dùng "Mở cài đặt đáng lẽ phải có", và ghi chúng.',
    'write.step.stop':
        'Đừng ghi lại cùng nội dung đó, vì nó đã không thành công. Hãy lưu báo cáo sự cố, và dùng nó để nhờ trợ giúp.',
    'write.step.factory':
        'Đừng ghi lại cùng nội dung đó. Số 15 ở mục hãng có thể là chế độ nhà máy, như trong firmware của hai phiên bản. Ở một trong hai phiên bản đó, giới hạn thấp áp đúng bằng 2,1 V cũng có tác dụng như vậy. Khi đó một lần ghi không lưu cài đặt nào, và chỉ thay đổi các giới hạn trên bị ẩn. Bộ điều khiển có thể giữ số 15, và khi đó nó có vẻ như chỉ cho đọc. Liên kết dưới đây cho thấy người khác đã sửa điều đó như thế nào.',
    'write.step.limited':
        'Đừng ghi lại cùng nội dung đó. Bộ điều khiển có thể có một giới hạn trên bị ẩn cho giá trị này, và có thể đã hạ giá trị xuống bằng giới hạn đó. Revvia không thể đọc hoặc thay đổi giới hạn như vậy. Hãy lưu báo cáo sự cố, hoặc tiếp tục với giá trị thấp hơn.',
    'write.step.restore':
        'Quay lại như cũ: hãy dùng "Mở cài đặt trước đó", và ghi chúng.',
    'write.step.noBackup':
        'Không có bản sao lưu từ lần ghi này. Để quay lại như cũ, hãy mở một tệp cài đặt và ghi nó.',
    'write.step.connectThat':
        'Hãy kết nối bộ điều khiển đã được ghi. Sau đó cho biết đó là cùng một bộ, và nó sẽ được so sánh.',
    'write.step.blind':
        'Nếu bộ điều khiển không bao giờ trả lời, hãy mở một trong các cài đặt bằng các nút bên dưới, và ghi mà không đọc trước. Tùy chọn đó xuất hiện ở đây khi bộ điều khiển được kết nối và im lặng.',
    'write.step.blindHelp':
        'Hãy dùng giắc nối tiếp của bộ điều khiển, hoặc nhờ trợ giúp. Báo cáo sự cố giúp ích cho việc đó, và có một nút cho nó ở bên dưới.',
    'write.button.compare': 'Đọc và so sánh',
    'write.button.connect': 'Kết nối',
    'write.button.isSame': 'Thực ra là cùng một bộ',
    'write.button.report': 'Lưu báo cáo sự cố',
    'write.button.restarted': 'Đã tắt và bật lại, so sánh',
    'write.button.accept': 'Giữ những gì bộ điều khiển có',
    'write.showSteps': 'Xem việc cần làm tiếp theo',
    'write.button.base': 'Mở cài đặt trước đó',
    'write.button.wanted': 'Mở cài đặt đáng lẽ phải có',
    'write.button.close': 'Đóng thông báo này',
    'write.closeTitle': 'Đóng cảnh báo này?',
    'write.closeQuestion':
        'Sự cố chưa được giải quyết. Revvia sẽ không nhắc bạn lần nữa. Nó chỉ hỏi đây là bộ điều khiển nào trước lần ghi tiếp theo.',
    'write.closeAction': 'Đóng cảnh báo',
    'write.acceptTitle': 'Giữ những gì bộ điều khiển có?',
    'write.acceptQuestion':
        'Khi đó Revvia coi những giá trị này là đúng, và không cảnh báo về chúng nữa. Chỉ làm vậy nếu bạn biết rằng chúng an toàn cho chiếc xe này.',
    'write.backups': 'Các bản sao lưu trên thiết bị này',
    'write.backupsHelp':
        'Những gì bộ điều khiển có trước mỗi lần ghi. Mở một bản để ghi nó trở lại. Các bản cũ nhất bị xóa sau 20 lần ghi, và tất cả bị xóa khi dữ liệu của trang này bị xóa.',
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
        'Dòng pin quá lớn có thể làm cháy bộ điều khiển. Nó cũng có thể khiến mạch bảo vệ của pin ngắt điện khi đang chạy.',
    'risk.brakeSwitch':
        'Một tài liệu hướng dẫn nói rằng đây là loại công tắc phanh. Khi không khớp, bộ điều khiển có thể không nhận biết phanh, và động cơ có thể tiếp tục kéo. Hãy thử phanh khi bánh chủ động được nhấc khỏi mặt đất. Ở các phiên bản khác, đây là chức năng giảm tiếng ồn động cơ. Xem phần trợ giúp của cài đặt này.',
    'risk.calibration':
        'Các tài liệu hướng dẫn nói rằng không cần thay đổi giá trị này. Các giới hạn điện áp và dòng điện nhiều khả năng dùng các giá trị đã hiệu chỉnh, nên nếu số này sai, chúng có thể không bảo vệ được pin và bộ điều khiển.',
    'risk.canId':
        'Việc này nhiều khả năng thay đổi CAN ID mà bộ điều khiển lắng nghe. Khi đó Revvia, các chương trình khác và màn hình của xe có thể không còn liên lạc được với bộ điều khiển nữa, và nó trông như bị hỏng.',
    'risk.directionPort':
        'Theo tên gọi, chức năng này thay đổi chiều quay của động cơ, có thể theo một góc. Khi điều đó không khớp với động cơ, động cơ có thể rung giật, quay sai chiều hoặc quay mất kiểm soát, có thể cả khi đang chạy. Hãy thử khi bánh chủ động được nhấc khỏi mặt đất.',
    'risk.fluxWeakening':
        'Giảm từ thông quá mức có thể làm yếu vĩnh viễn nam châm của động cơ và làm cháy bộ điều khiển.',
    'risk.interlockPort':
        'Theo tên gọi, chức năng này ngăn động cơ chạy vào những lúc nhất định, chẳng hạn khi đang đỗ (P) hoặc khi không có người ngồi trên yên. Nếu không có nó, hoặc nếu tín hiệu sai, động cơ có thể chạy khi bạn không ngờ tới.',
    'risk.motorMatch':
        'Khi giá trị này không khớp với động cơ, động cơ có thể rung giật, quay sai chiều hoặc quay mất kiểm soát. Hãy thử khi bánh chủ động được nhấc khỏi mặt đất.',
    'risk.outputPort':
        'Khi đó bộ điều khiển xuất tín hiệu ra chân này thay vì đọc nó. Nếu có công tắc hoặc cảm biến nối vào chân đó, bộ điều khiển có thể bị hỏng.',
    'risk.overvoltage':
        'Khi vượt quá điện áp mà pin và bộ điều khiển được thiết kế để chịu, cả hai đều có thể bị hỏng.',
    'risk.phaseCurrent':
        'Các tài liệu hướng dẫn nói rằng chỉ được giảm dòng pha. Dòng quá lớn, hoặc kéo dài quá lâu, sẽ làm bộ điều khiển quá nhiệt và cháy.',
    'risk.powerPort':
        'Cổng này liên quan đến rơ-le chính hoặc mạch sạc trước (pre-charge) của nó. Nếu cài đặt sai, xe có thể không bật được, mất điện khi đang chạy, hoặc làm hỏng rơ-le.',
    'risk.regeneration':
        'Việc này sạc pin. Khi dòng sạc lớn hơn mức pin chịu được, mạch bảo vệ của pin có thể ngắt pin, và bộ điều khiển có thể bị cháy.',
    'risk.reverseSpeed':
        'Một tài liệu hướng dẫn nói rằng đừng dùng quá 30 % khi lùi, vì có thể xảy ra tai nạn.',
    'risk.safetyPort':
        'Cổng này liên quan đến phanh, chân chống nghiêng hoặc nút dừng khẩn cấp. Nếu cài đặt sai, động cơ có thể tiếp tục chạy khi nó phải dừng, hoặc phanh có thể tác động khi đang chạy.',
    'risk.secureBoot':
        'Nếu không có chức năng này, xe có thể sẵn sàng chạy ngay khi bật, mà không cần dùng công tắc an toàn trước. Khi đó động cơ có thể quay khi bạn không ngờ tới.',
    'risk.selfLearning':
        'Động cơ có thể tự quay vào lần khởi động tiếp theo của bộ điều khiển, để học góc và số cặp cực của nó. Tài liệu hướng dẫn nói rằng phải cố định động cơ trước, để tránh rung giật. Động cơ phải được gắn chắc chắn, vì vậy không bao giờ giữ nó bằng tay. Hãy giữ bánh chủ động không chạm đất, và giữ tay và quần áo tránh xa nó. Sau đó hãy trả cổng về chức năng cũ.',
    'risk.startPhaseCurrent':
        'Một tài liệu hướng dẫn nói rằng dòng pha khởi động không được cao hơn giới hạn dòng pha. Bộ điều khiển có thể quá nhiệt và cháy.',
    'risk.temperature':
        'Động cơ hoặc bộ điều khiển nóng hơn trước khi được bảo vệ, và có thể bị hỏng.',
    'risk.temperaturePort':
        'Cổng này có cảm biến nhiệt độ động cơ. Nếu không có đúng chức năng, bộ điều khiển có thể không nhận biết rằng động cơ quá nóng. Các tài liệu hướng dẫn nói rằng không thể thay đổi cổng này.',
    'risk.throttleEnd':
        'Bộ điều khiển cấp toàn bộ công suất từ điện áp này trở lên. Khi nó thấp hơn, chỉ vặn nhẹ tay ga cũng có thể đã cho toàn bộ công suất.',
    'risk.throttlePort':
        'Theo tên gọi, chức năng này lấy tín hiệu ga từ các thông điệp trên bus CAN. Động cơ có thể quay dù không dùng tay ga, hoặc không theo tay ga.',
    'risk.throttleProtect':
        'Bộ điều khiển có thể không còn nhận biết dây tay ga bị đứt. Động cơ có thể chạy dù không dùng tay ga.',
    'risk.throttleStart':
        'Nếu giá trị này thấp hơn điện áp khi tay ga nhả hết, động cơ có thể tự khởi động ngay khi xe được bật.',
    'risk.undervoltage':
        'Pin có thể bị xả quá mức. Khi mạch bảo vệ của pin ngắt pin lúc đang có tải, bộ điều khiển có thể bị cháy.',

    // Electrical safety. The second is next to every advice about faults
    // that is about wires, plugs or the relay. The first is above those faults.
    'safety.highVoltage':
        'Nguy hiểm, điện áp cao: 48 đến 96 V, và cao hơn khi pin đầy. Điện giật hoặc chập mạch có thể gây chết người, kể cả khi xe đã tắt. Hãy tắt xe và chỉ nhìn. Đừng chạm vào, đừng rút hoặc mở bất cứ thứ gì. Phần còn lại hãy để xưởng sửa chữa xe điện làm.',
    'safety.wiring':
        'Điện áp cao, kể cả khi xe đã tắt. Chỉ nhìn, đừng chạm vào.',

    // Messages above the tabs
    'notice.cancelled':
        'Chưa chọn bộ chuyển đổi nào. Nếu nó không có trong danh sách, hãy kiểm tra xem nó đã được cắm và có điện chưa.',
    'notice.closing': 'Đang đóng kết nối trước đó. Sau đó sẽ bắt đầu kết nối.',
    'notice.connecting':
        'Đang kết nối. Nếu trình duyệt hiện một danh sách, hãy chọn bộ chuyển đổi của bạn trong đó.',
    'notice.file':
        'Đang xem tệp {name}. Đây không phải là những gì có trong bộ điều khiển.',
    'notice.fileUnknown':
        'Đang xem tệp {name}. Không biết bộ điều khiển có giống như vậy hay không.',
    'notice.fileSame':
        'Đang xem tệp {name}. Bộ điều khiển có cùng các cài đặt đó.',
    'notice.last':
        'Những cài đặt này được đọc lúc {time}. Chúng không phải là trực tiếp, và bây giờ có thể đã khác.',
    'notice.noAnswer':
        'Bộ điều khiển không trả lời. Hãy bật xe và kiểm tra xem bộ chuyển đổi đã được cắm chưa. Ứng dụng vẫn tiếp tục thử.',
    'notice.noAnswerBluetooth':
        'Bộ chuyển đổi Bluetooth thông dụng cần giắc nối tiếp của bộ điều khiển. Nó không nhận được trả lời từ bus CAN, chẳng hạn trên cổng USB của Sondors Metacycle.',
    'notice.write.running':
        'Đang ghi cài đặt vào bộ điều khiển. Hãy để xe bật.',
    'notice.write.problem':
        'Việc ghi vào một bộ điều khiển đã không kết thúc tốt đẹp. Đừng sử dụng chiếc xe đó cho đến khi sự cố được giải quyết.',
    'notice.write.compare':
        'Cài đặt mới vẫn chưa được so sánh sau khi khởi động lại. Hãy tắt xe rồi bật lại, kết nối, và so sánh.',
    'notice.write.compareOld':
        'Bộ điều khiển có cài đặt từ trước lần ghi cuối. Hãy tắt xe rồi bật lại, kết nối, và so sánh.',
    'notice.write.memory':
        'Chỉ khi khởi động lại mới biết lần ghi cuối đã lưu những gì. Đừng sử dụng xe trước khi bạn đã tắt xe rồi bật lại và so sánh.',
    'notice.write.otherData':
        'Sau lần ghi cuối, một số dữ liệu chưa rõ ý nghĩa trong bộ điều khiển bị khác. Điều đó có thể là bình thường. Hãy xem cần làm gì.',
    'notice.write.unreadable':
        'Thiết bị này đã lưu dữ liệu về một lần ghi mà không đọc được. Dữ liệu đó có thể nói về một sự cố chưa được giải quyết.',
    'notice.silent':
        'Nếu bộ điều khiển không bao giờ trả lời, bạn cũng có thể ghi cài đặt vào nó mà không đọc trước.',
    'notice.write.learning':
        'Một cổng vẫn đang được đặt ở chế độ tự học. Động cơ có thể tự quay vào lần khởi động tiếp theo. Hãy đặt cổng về như cũ khi tự học xong.',
    'notice.reconnecting': 'Kết nối Bluetooth bị ngắt. Đang kết nối lại ...',

    // What happened to changes that were not stored in the controller
    'edits.discarded':
        'Các thay đổi của bạn đã bị bỏ, vì cài đặt trong bộ điều khiển không giống như khi bạn thực hiện chúng. Đây có thể là một bộ điều khiển khác. Đã bỏ: {fields}.',
    'edits.fileDiscarded':
        'Tệp đã bị đóng hoặc thay thế, nên các thay đổi của bạn đối với nó đã bị bỏ: {fields}.',
    'edits.kept':
        'Đây là một kết nối mới. Bộ điều khiển có cùng cài đặt như trước, nên các thay đổi của bạn vẫn còn ở đây: {fields}. Hãy hoàn tác chúng nếu đây là một bộ điều khiển khác.',

    // Tabs without settings
    'empty.noAnswer':
        'Không có gì để hiển thị cho đến khi bộ điều khiển trả lời. Bạn cũng có thể mở một tệp cài đặt.',
    'empty.notConnected':
        'Hãy kết nối với bộ điều khiển để xem cài đặt và dữ liệu trực tiếp của nó, hoặc mở một tệp cài đặt.',
    'empty.unsupported':
        'Trình duyệt này không thể kết nối với bộ điều khiển, nhưng bạn có thể mở một tệp cài đặt.',
    'empty.waiting':
        'Đang chờ dữ liệu của bộ điều khiển. Việc này mất vài giây.',

    // Times
    'time.minutes': '{count} phút',
    'time.seconds': '{count} s',

    // File tab
    'file.settings': 'Cài đặt',
    'file.open': 'Mở tệp cài đặt',
    'file.saveSettings': 'Lưu tệp cài đặt',
    'file.changes':
        'Tệp được lưu sẽ có {changes}. Việc lưu tệp không thay đổi bộ điều khiển.',
    'file.read': 'Đọc lại',
    'file.showFile': 'Xem tệp đã mở',
    'file.writing': 'Sao lưu và ghi',
    'file.writingHelp':
        'Tại đây bạn có thể ghi cài đặt và tìm các bản sao lưu. Mỗi lần ghi đều lưu trước một bản sao lưu trên thiết bị này, trừ khi ghi vào một bộ điều khiển im lặng mà không đọc nó.',
    'file.backups': 'Sao lưu và ghi',
    'file.live': 'Dữ liệu trực tiếp',
    'file.liveHelp':
        'Mọi thứ kể từ khi mở ứng dụng, dùng cho bảng tính. Dữ liệu này mất khi đóng ứng dụng.',
    'file.saveLive': 'Lưu dữ liệu trực tiếp (CSV)',
    'file.clearLive': 'Xóa dữ liệu trực tiếp',
    'file.clearLiveQuestion':
        'Xóa các biểu đồ, thống kê và lỗi? Không thể hoàn tác việc này.',
    'file.liveCleared': 'Đã xóa dữ liệu trực tiếp',
    'file.report': 'Báo cáo sự cố',
    'file.reportHelp':
        'Những gì ứng dụng và bộ điều khiển đã trao đổi với nhau, kể cả trong các kết nối trước, cho đến khi bạn xóa. Báo cáo gồm tất cả cài đặt của những bộ điều khiển này, tên các bộ chuyển đổi, trình duyệt, mẫu điện thoại và phiên bản hệ thống của bạn. Hãy gửi nó cho tác giả khi có gì đó không hoạt động. Bất cứ ai nhận được báo cáo đều có thể đọc tất cả những điều này.',
    'file.saveReport': 'Lưu báo cáo sự cố',
    'file.eraseReport': 'Xóa báo cáo sự cố',
    'file.eraseReportQuestion':
        'Xóa báo cáo sự cố? Một sự cố có thể khó lặp lại. Không thể hoàn tác việc này.',
    'file.reportErased': 'Đã xóa báo cáo sự cố',
    'file.saved': 'Đã lưu {name} vào thư mục tải xuống của bạn',
    'file.savedChanges':
        'Đã lưu {name}, với {changes}. Việc lưu tệp không thay đổi bộ điều khiển.',
    'file.without': 'Không có trong tệp, vì không thể dùng được: {fields}.',
    'file.unfinished': 'Không có trong tệp, vì bạn chưa nhập xong: {fields}.',
    'source.none': 'Chưa có cài đặt nào để lưu.',
    'source.controller': 'Đang hiển thị: đọc từ bộ điều khiển lúc {time}.',
    'source.expired':
        'Đang hiển thị: đọc từ bộ điều khiển lúc {time}. Từ đó đến nay nó không trả lời liên tục, nên bây giờ có thể đã khác.',
    'source.file': 'Đang hiển thị: tệp {name}, không phải bộ điều khiển.',
    'source.last':
        'Đang hiển thị: đọc từ bộ điều khiển lúc {time}, trước khi ngắt kết nối. Không phải trực tiếp.',

    // Problems. The code of the problem is added to these.
    'problem.unknown': 'Đã xảy ra sự cố. Chi tiết:',
    'problem.alreadyConnected':
        'Một kết nối khác vẫn đang mở. Hãy ngắt nó trước.',
    'problem.blocked':
        'Trình duyệt đã chặn quyền truy cập bộ chuyển đổi. Hãy kiểm tra các quyền của trang này, tải lại trang và thử lại.',
    'problem.bluetoothUnavailable':
        'Không thể dùng Bluetooth. Hãy bật nó, và cho phép trình duyệt dùng nó trong phần cài đặt của điện thoại hoặc máy tính.',
    'problem.bluetoothUnreachable':
        'Bộ chuyển đổi không phản hồi. Hãy chắc chắn rằng nó có điện, lại gần hơn và thử lại. Mỗi lúc một bộ chuyển đổi chỉ có thể kết nối với một thiết bị.',
    'problem.bluetoothLost':
        'Kết nối Bluetooth đã mất và không trở lại. Hãy lại gần hơn và kết nối lại.',
    'problem.notAnAdapter':
        'Thiết bị đó không phải là bộ chuyển đổi nối tiếp. Hãy kết nối lại và chọn một thiết bị khác trong danh sách.',
    'problem.adapterUnsupported':
        'Bộ chuyển đổi Bluetooth này hoạt động theo cách chưa được hỗ trợ. Vui lòng lưu báo cáo sự cố trong tab Tệp và gửi cho tác giả.',
    'problem.cableLost':
        'Đã mất kết nối với cáp. Hãy kiểm tra đầu cắm USB và kết nối lại.',
    'problem.cableOpen':
        'Không thể mở cáp. Hãy đóng các chương trình và trang khác đang dùng nó, rút ra, cắm lại và thử lại.',
    'problem.cableIsCanAdapter':
        'Đó là bộ chuyển đổi CAN dành cho trang Thu CAN. Hãy chọn cáp màu xanh dương dành cho bộ điều khiển.',
    'problem.cableUnsupported':
        'Thiết bị USB này không hoạt động theo cách này. Hãy thử cách kết nối kia, hoặc một cáp khác.',
    'problem.sendStuck':
        'Bộ chuyển đổi ngừng nhận dữ liệu, nên nó đã bị ngắt kết nối. Hãy kết nối lại.',
    'problem.sendFailed':
        'Gửi đến bộ chuyển đổi không thành công, nên nó đã bị ngắt kết nối. Hãy kết nối lại.',
    'problem.notPaired':
        'Bộ chuyển đổi chưa biết thiết bị này. Hãy giữ nút lớn của nó trong 3 giây cho đến khi nó nháy màu xanh lơ, bắt đầu lại trong vòng 60 giây, và cho phép ghép đôi.',
    'problem.notListening':
        'Bộ chuyển đổi không xác nhận rằng nó chỉ nghe, nên không có gì được thu. Hãy ngắt nó khỏi xe.',
    'problem.notRecordingAdapter':
        'Thiết bị đó không phải là bộ chuyển đổi CAN có phần mềm Revvia Adapter. Hãy bắt đầu lại và chọn một thiết bị khác.',
    'problem.adapterFormat':
        'Phần mềm của bộ chuyển đổi không phù hợp với phiên bản Revvia này. Hãy cập nhật cả hai.',
    'problem.adapterSettings':
        'Bộ chuyển đổi không nhận các cài đặt. Hãy tắt rồi bật lại nó khi xe đang đỗ, và bắt đầu lại.',
    'problem.adapterChanged':
        'Một trang hoặc chương trình khác đã thay đổi cài đặt của bộ chuyển đổi, nên việc thu đã kết thúc. Mọi thứ cho đến lúc đó đã được lưu. Hãy đóng trang hoặc chương trình đó, và bắt đầu một bản thu khác.',
    'problem.adapterInUse':
        'Một tab Revvia khác đang dùng bộ chuyển đổi. Hãy dừng việc thu ở đó trước.',
    'problem.usbAccess':
        'Trình duyệt không thể mở bộ chuyển đổi USB. Hãy đóng các chương trình và trang khác đang dùng nó, hoặc cắm lại. Trên Linux, trình duyệt cần được cấp quyền, xem "Bộ chuyển đổi USB CAN trên Linux" trên trang này.',
    'problem.usbBusy':
        'Một chương trình hoặc driver khác đang dùng bộ chuyển đổi USB. Hãy đóng nó. Trên Linux, đó thường là driver gs_usb, xem "Bộ chuyển đổi USB CAN trên Linux" trên trang này.',
    'problem.usbUnknown':
        'Thiết bị USB này không hoạt động như một bộ chuyển đổi CAN ở đây. Nó cần phần mềm candleLight (gs_usb). Nếu thiết bị của bạn hiện ra như một cổng nối tiếp, hãy chọn loại bộ chuyển đổi USB kia.',
    'problem.usbNotSilent':
        'Bộ chuyển đổi USB này không thể hoạt động ở chế độ chỉ nghe, nên nó không được dùng. Phần mềm của nó có thể quá cũ.',
    'problem.usbBitRate':
        'Bộ chuyển đổi USB này không dùng được tốc độ này. Hãy chọn tốc độ khác.',
    'problem.serialAccess':
        'Trình duyệt không thể mở bộ chuyển đổi USB. Hãy đóng các chương trình và trang khác đang dùng nó. Nếu bạn vừa mới cắm, hãy chờ một phút. Trên Linux, bạn cần được cấp quyền, xem "Bộ chuyển đổi USB CAN trên Linux" trên trang này.',
    'problem.serialNotSilent':
        'Không chắc chắn rằng phần mềm của bộ chuyển đổi USB này chỉ nghe. Nó có thể gây nhiễu bus CAN của xe, nên Revvia không dùng nó. Xem "Phần mềm cho CANable 2" trên trang này.',
    'problem.serialUnknown':
        'Thiết bị USB này không trả lời như một bộ chuyển đổi CAN mà Revvia biết. Hãy cắm lại và thử lại, hoặc chọn loại bộ chuyển đổi USB kia. Xem thêm "Phần mềm cho CANable 2" trên trang này.',
    'problem.usbSetup':
        'Bộ chuyển đổi USB không nhận các cài đặt. Hãy cắm lại và thử lại.',
    'problem.usbLost':
        'Đã mất kết nối với bộ chuyển đổi USB, nên việc thu đã kết thúc. Mọi thứ cho đến lúc đó đã được lưu. Hãy rút bộ chuyển đổi khỏi máy tính, vì nó vẫn có thể hoạt động trên bus CAN. Sau đó cắm lại và bắt đầu một bản thu khác.',
    'problem.usbUnplugged':
        'Bộ chuyển đổi USB đã bị rút trước khi bắt đầu thu, hoặc đã mất kết nối. Hãy cắm lại và thử lại.',
    'problem.storageFull':
        'Thiết bị này không còn chỗ trống, nên không thể lưu thêm gì. Những gì đã lưu trước đó vẫn còn. Hãy lưu các bản thu và chuyến đi của bạn thành tệp, rồi xóa chúng ở đây.',
    'problem.storageFailed':
        'Trình duyệt không thể lưu hoặc đọc dữ liệu này. Nguyên nhân có thể là cửa sổ riêng tư hoặc thiết bị đã đầy. Những gì đã lưu trước đó vẫn còn.',
    'problem.recordingDeleted':
        'Mục này không còn trên thiết bị này nữa. Có thể nó đã bị xóa trong một tab khác.',
    'problem.rideFile':
        'Đây không phải là tệp chuyến đi của Revvia, hoặc nó đã bị thay đổi hoặc bị hỏng. Không có gì được lưu.',
    'problem.rideFileSize': 'Tệp này quá lớn đối với một chuyến đi.',
    'problem.rideOpening':
        'Một tab khác đã xóa chuyến đi này trong khi tệp đang được mở. Không có phần nào của nó được lưu. Hãy mở lại tệp.',
    'problem.rideVersion':
        'Tệp chuyến đi này là từ một phiên bản Revvia khác. Hãy cập nhật ứng dụng và thử lại.',
    'problem.disconnected': 'Kết nối với bộ điều khiển đã kết thúc.',
    'problem.writeOffline': 'Không có kết nối với bộ điều khiển.',
    'problem.writeNoRead':
        'Bộ điều khiển không gửi cài đặt của nó. Hãy kiểm tra kết nối và thử lại.',
    'problem.writeReadsDiffer':
        'Cài đặt đã được đọc hai lần, và không giống nhau. Kết nối có thể kém. Hãy kiểm tra các đầu cắm và thử lại.',
    'problem.writeChanged':
        'Bộ điều khiển có cài đặt khác với cài đặt trên màn hình. Đây có thể là một bộ điều khiển khác. Hãy xem lại danh sách.',
    'problem.writeNoLive':
        'Bộ điều khiển không cho biết động cơ có đứng yên hay không. Hãy thử lại.',
    'problem.writeMotor':
        'Động cơ đang quay. Hãy chờ cho đến khi nó đứng yên, và đừng chạm vào tay ga.',
    'problem.writeFault':
        'Bộ điều khiển báo một lỗi của chính nó, của bộ nhớ, hoặc lỗi động cơ đã quay mất kiểm soát, mà lúc bạn xác nhận chưa có. Hãy tắt xe rồi bật lại. Nếu lỗi vẫn còn, trang sẽ hỏi bạn có vẫn muốn ghi hay không.',
    'problem.writeFactory':
        'Không có gì được gửi. Những cài đặt này có thể khởi động một chế độ nhà máy không lưu cài đặt nào trong số đó, và điều đó chưa được xác nhận cho đúng những giá trị này. Hãy bắt đầu ghi lại, và đọc cảnh báo.',
    'problem.writeNoBackup':
        'Không thể lưu bản sao lưu trên thiết bị này. Nguyên nhân có thể là cửa sổ riêng tư hoặc thiết bị đã đầy.',
    'problem.writeSlept':
        'Thiết bị này đã ngủ hoặc quá chậm, nên quá trình đã dừng. Hãy giữ màn hình bật.',
    'problem.writeNotRead':
        'Bộ điều khiển không gửi cài đặt của nó, hoặc không gửi giống nhau trong hai lần.',
    'problem.writeOtherTab':
        'Một tab Revvia khác đang ghi. Hãy chuyển sang tab đó.',
    'problem.writeTabBusy':
        'Một tab Revvia khác đang dùng kết nối và không dừng lại. Hãy đóng tất cả các tab khác, và thử lại.',
    'problem.writeAnswers':
        'Rốt cuộc bộ điều khiển vẫn trả lời, nên không có gì được ghi khi chưa có bản sao lưu. Hãy chờ cho đến khi cài đặt của nó hiện ra, và ghi theo cách thông thường. Nếu chúng không bao giờ hiện ra, hãy kiểm tra các đầu cắm.',
    'problem.writeNoise':
        'Có gì đó đã đến, nhưng không có câu trả lời hoàn chỉnh nào. Hoặc là kết nối kém, hoặc là bộ chuyển đổi lặp lại mọi thứ được gửi. Vì vậy không ai biết bộ điều khiển có im lặng hay không, và không có gì được ghi. Hãy kiểm tra các đầu cắm, hoặc dùng một bộ chuyển đổi khác.',
    'problem.writeOther':
        'Bạn đã nói rằng đây là một bộ điều khiển khác. Hãy kết nối bộ đã được ghi để so sánh nó.',
    'problem.writeWhich':
        'Trước tiên hãy cho biết đây có phải là bộ điều khiển đã được ghi trước đó hay không.',
    'problem.writeCompared':
        'Bộ điều khiển đã được so sánh trước, và không có những gì đã được ghi trước đó. Hãy xem điều đó trên trang này, rồi quyết định sẽ ghi gì.',
    'problem.writeUnreadable':
        'Thiết bị này đã lưu dữ liệu về các lần ghi mà không đọc được, và Revvia không ghi đè lên nó. Trước tiên hãy để nó riêng ra. Nút để làm việc đó nằm trên trang này.',
    'problem.fileSize':
        'Tệp này quá lớn đối với một tệp cài đặt. Hãy chọn một tệp .ini từ phần mềm này hoặc phần mềm gốc.',
    'problem.fileRead': 'Không thể đọc tệp. Hãy chọn lại.',
    'problem.fileLine':
        'Đây không phải là tệp cài đặt. Dòng {line} không phải là một số từ -128 đến 255.',
    'problem.fileCount':
        'Đây không phải là tệp cài đặt đầy đủ. Nó có {count} số thay vì {expected}.',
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
    'dashboard.axes': 'Hiện các giá trị trục động cơ',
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
        'Đường kẻ là giá trị trung bình trong 5 giây. Vùng tô màu kéo dài từ giá trị thấp nhất đến giá trị cao nhất.',
    'dashboard.historyNote':
        'Dữ liệu này được giữ cho đến khi đóng ứng dụng. Để giữ lâu hơn, hãy thu một chuyến đi trên trang Chuyến đi, hoặc lưu dữ liệu trong tab Tệp.',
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
        'Xóa danh sách này? Các lỗi vẫn đang có sẽ hiện lại. Việc này không thay đổi gì trong bộ điều khiển.',

    'metric.rpm': 'Tốc độ động cơ',
    'metric.power': 'Công suất pin',
    'metric.current': 'Dòng pin',
    'metric.voltage': 'Điện áp pin',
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
    'fault.7': 'Lỗi tay ga',
    'fault.8': 'Động cơ quay mất kiểm soát',
    'fault.9':
        'Đang ghi vào bộ nhớ: bình thường sau một lần ghi cho đến khi khởi động lại',
    'fault.11': 'Kiểm tra khi khởi động không đạt',
    'fault.12': 'Bộ điều khiển quá nhiệt',
    'fault.13': 'Quá dòng (phần mềm)',
    'fault.14': 'Tay ga hỏng',
    'fault.15': 'Lỗi cảm biến dòng điện 1',
    'fault.16': 'Lỗi cảm biến dòng điện 2',
    'fault.17': 'Phanh hỏng',
    'fault.18': 'Lỗi chọn cảm biến Hall',
    'fault.19': 'Hỏng mạch lái động cơ (driver)',
    'fault.20': 'Chập MOSFET phía cao (high side)',
    'fault.21': 'Dây pha chưa được nối',
    'fault.22': 'Chập dây pha',
    'fault.23': 'Hỏng chip bộ điều khiển',
    'fault.24': 'Sạc trước (pre-charge) không thành công',
    'fault.27': 'Động cơ quá nhiệt',
    'fault.31': 'Mức pin là 0',
    'fault.unknown': 'Lỗi không rõ {bit}',

    // What to check
    'faultHelp.1':
        'Dòng điện đã cao quá mức rất nhiều. Hãy dừng lại, tắt xe, và tìm xem có dây động cơ nào bị hỏng hoặc chạm nhau không.',
    'faultHelp.2':
        'Điện áp pin quá thấp. Hãy sạc pin. Nếu pin đầy, hãy tắt xe và quan sát các đầu cắm của pin.',
    'faultHelp.3':
        'Hãy tắt xe, và quan sát xem đầu cắm và các dây nhỏ của cảm biến Hall trong động cơ có nước hoặc hư hỏng không.',
    'faultHelp.4':
        'Điện áp pin quá cao. Điều này có thể xảy ra khi phanh lúc pin đầy. Nếu không phải vậy, hãy kiểm tra bộ sạc và giới hạn quá áp.',
    'faultHelp.5':
        'Bộ điều khiển phát hiện một vấn đề ở chính nó. Hãy tắt xe rồi bật lại. Nếu lỗi trở lại, bộ điều khiển có thể cần được sửa chữa.',
    'faultHelp.6':
        'Động cơ không quay được. Hãy kiểm tra để chắc chắn rằng không có gì cản động cơ hoặc bộ phận mà nó dẫn động, và phanh không bị kẹt.',
    'faultHelp.7':
        'Điện áp tay ga nằm ngoài giới hạn. Hãy nhả tay ga, và tắt xe rồi bật lại. Nếu lỗi trở lại, hãy tắt xe và quan sát đầu cắm của tay ga.',
    'faultHelp.8':
        'Động cơ đã quay khi không được phép quay. Đừng sử dụng xe. Hãy kiểm tra tay ga và các cài đặt động cơ.',
    'faultHelp.9':
        'Sau khi ghi cài đặt, hoặc sau khi tự học, điều này là bình thường cho đến khi khởi động lại. Nếu sau đó lỗi vẫn còn, chưa biết nguyên nhân, và có thể có gì đó không ổn với các cài đặt đã lưu. Đừng sử dụng xe trước khi bạn đã tắt xe rồi bật lại, và so sánh các cài đặt.',
    'faultHelp.11':
        'Danh sách lỗi không giải thích lỗi này. Cách sau có thể giúp ích: tắt xe, rồi bật lại mà không chạm vào tay ga và phanh. Nếu lỗi trở lại, hãy tắt xe và quan sát các đầu cắm của chúng.',
    'faultHelp.12':
        'Hãy dừng lại và để bộ điều khiển nguội. Kiểm tra xem không khí có đến được nó không.',
    'faultHelp.13':
        'Dòng điện đã vượt giới hạn. Hãy tăng tốc nhẹ nhàng hơn. Nếu lỗi trở lại, hãy tắt xe và quan sát các dây động cơ.',
    'faultHelp.14':
        'Bộ điều khiển không nhận được tín hiệu tốt từ tay ga. Đừng sử dụng xe. Hãy tắt xe, và quan sát đầu cắm và các dây của tay ga.',
    'faultHelp.15':
        'Bộ điều khiển không thể đo dòng điện. Hãy tắt xe rồi bật lại. Nếu lỗi trở lại, bộ điều khiển có thể cần được sửa chữa.',
    'faultHelp.16':
        'Bộ điều khiển không thể đo dòng điện. Hãy tắt xe rồi bật lại. Nếu lỗi trở lại, bộ điều khiển có thể cần được sửa chữa.',
    'faultHelp.17':
        'Hãy kiểm tra để chắc chắn rằng các công tắc phanh hoạt động và phanh không tác động liên tục. Hãy thử phanh trước khi sử dụng xe.',
    'faultHelp.18':
        'Các cảm biến Hall không khớp với cài đặt. Hãy kiểm tra các cài đặt động cơ. Tắt xe, và quan sát đầu cắm của các cảm biến.',
    'faultHelp.19':
        'Phần của bộ điều khiển dùng để lái động cơ báo hỏng. Nguyên nhân cũng có thể là động cơ hoặc dây của nó. Hãy tắt xe, và trước tiên quan sát các dây động cơ to. Nếu chúng trông tốt, hãy nhờ kiểm tra động cơ và bộ điều khiển.',
    'faultHelp.20':
        'Một transistor công suất trong bộ điều khiển đã hỏng, hoặc các dây động cơ chạm nhau. Hãy tắt xe và đừng di chuyển xe đi xa. Bộ điều khiển có thể cần được sửa chữa.',
    'faultHelp.21':
        'Một trong ba dây động cơ to không tiếp xúc. Hãy tắt xe và quan sát các dây đó.',
    'faultHelp.22':
        'Các dây động cơ to chạm vào nhau hoặc chạm vào kim loại khác, hoặc bộ điều khiển đã hỏng. Hãy tắt xe và quan sát các dây.',
    'faultHelp.23':
        'Bộ điều khiển có hư hỏng bên trong. Hãy tắt xe rồi bật lại. Nếu lỗi trở lại, bộ điều khiển cần được sửa chữa.',
    'faultHelp.24':
        'Bộ điều khiển không thể sạc các tụ điện của nó khi bật. Hãy tắt xe, và quan sát các đầu cắm của pin và rơ-le chính.',
    'faultHelp.27': 'Hãy dừng lại và để động cơ nguội.',
    'faultHelp.31':
        'Pin báo rằng nó đã cạn. Hãy sạc pin. Nếu pin đầy, hãy tắt xe và quan sát các đầu cắm của nó.',
    'faultHelp.unknown':
        'Chương trình này không biết lỗi này. Hãy lưu báo cáo sự cố trong tab Tệp và gửi cho tác giả.',

    // Groups
    'group.battery': 'Điện áp pin',
    'group.current': 'Dòng điện',
    'group.throttle': 'Điện áp tay ga',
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
        'Hạng điện áp của pin. Một tài liệu hướng dẫn nói rằng nó không được cao hơn mức mà bộ điều khiển được thiết kế để dùng.',
    'field.overvoltage': 'Giới hạn quá áp',
    'fieldHelp.overvoltage':
        'Trên điện áp này, bộ điều khiển không cấp điện cho động cơ. Quá cao có thể làm hỏng bộ điều khiển. Quá thấp gây trục trặc khi pin đầy.',
    'field.softUndervoltage': 'Giới hạn thấp áp mềm',
    'fieldHelp.softUndervoltage':
        'Dưới điện áp này, bộ điều khiển giảm công suất để bảo vệ pin.',
    'field.underVoltage': 'Giới hạn thấp áp',
    'fieldHelp.underVoltage':
        'Dưới điện áp này, bộ điều khiển ngừng cấp điện cho động cơ.',
    'field.undervoltageVariation': 'Phục hồi sau thấp áp',
    'fieldHelp.undervoltageVariation':
        'Sau khi dừng vì thấp áp, điện áp phải tăng thêm chừng này thì xe mới chạy lại.',
    'field.voltageCalibration': 'Hiệu chuẩn điện áp',
    'fieldHelp.voltageCalibration':
        'Hiệu chỉnh điện áp pin đo được. Đây là một số không có đơn vị. Các tài liệu hướng dẫn nói rằng không cần thay đổi nó. Giá trị sai có thể gây báo lỗi thấp áp hoặc quá áp giả.',
    'field.doubleVoltageDetection': 'Nhận biết điện áp kép',
    'fieldHelp.doubleVoltageDetection':
        'Cho phép dùng pin cao hơn hoặc thấp hơn điện áp định mức một hạng điện áp.',
    'field.doubleVoltageDetectHigh': 'Mặc định của điện áp kép',
    'fieldHelp.doubleVoltageDetectHigh':
        'Điện áp định mức là mức thấp hơn hay cao hơn trong hai mức.',
    'field.busCurrentLimit': 'Giới hạn dòng pin',
    'fieldHelp.busCurrentLimit':
        'Giới hạn dòng điện giữa pin và bộ điều khiển. Nhãn tiếng Trung là "giới hạn dòng bus", nhưng các phiên bản khác của phần mềm và một tài liệu hướng dẫn gọi đây là dòng tái sinh: dòng cao nhất để sạc pin.',
    'field.phaseCurrentMax': 'Giới hạn dòng pha',
    'fieldHelp.phaseCurrentMax':
        'Giới hạn dòng điện đến động cơ. Đây là một số không có đơn vị, vì không tài liệu hướng dẫn nào cho biết nó liên hệ với ampe như thế nào. Các tài liệu hướng dẫn nói rằng chỉ được giảm nó so với giá trị thuộc về bộ điều khiển. Quá cao sẽ làm bộ điều khiển quá nhiệt và phá hỏng nó.',
    'field.currentCalibration': 'Hiệu chuẩn dòng điện',
    'fieldHelp.currentCalibration':
        'Hiệu chỉnh dòng pin đo được. Đây là một số không có đơn vị. Các tài liệu hướng dẫn nói rằng không cần thay đổi nó.',
    'field.throttleLowProtect': 'Điện áp báo lỗi thấp',
    'fieldHelp.throttleLowProtect':
        'Điện áp tay ga thấp hơn mức này là lỗi tay ga, chẳng hạn đứt dây.',
    'field.throttleStart': 'Điện áp bắt đầu',
    'fieldHelp.throttleStart':
        'Động cơ bắt đầu chạy trên điện áp này. Nó phải cao hơn điện áp khi tay ga nhả hết.',
    'field.throttleEnd': 'Điện áp hết ga',
    'fieldHelp.throttleEnd': 'Từ điện áp này trở lên là 100% ga.',
    'field.throttleHighProtect': 'Điện áp báo lỗi cao',
    'fieldHelp.throttleHighProtect':
        'Điện áp tay ga cao hơn mức này là lỗi tay ga, chẳng hạn chập mạch.',
    'field.startingTorque': 'Mô-men xoắn khởi hành',
    'fieldHelp.startingTorque':
        'Mô-men xoắn khi bắt đầu di chuyển. Mục này dành cho động cơ có hộp số và thông thường nên là 0.',
    'field.torqueSmoothingFactor': 'Mô-men xoắn khi ăn khớp',
    'fieldHelp.torqueSmoothingFactor':
        'Làm êm thời điểm các bánh răng của động cơ có hộp số ăn khớp. 0 là không làm êm.',
    'field.rateOfRise': 'Tốc độ tăng công suất',
    'fieldHelp.rateOfRise':
        'Công suất tăng theo nhanh thế nào khi vặn ga. Càng cao càng nhanh.',
    'field.rateOfDecline': 'Tốc độ giảm công suất',
    'fieldHelp.rateOfDecline':
        'Công suất giảm nhanh thế nào khi nhả ga. Càng cao càng nhanh.',
    'field.softStart': 'Khởi động êm',
    'fieldHelp.softStart': 'Tăng tốc nhẹ nhàng từ trạng thái đứng yên.',
    'field.softStartGrade': 'Mức khởi động êm',
    'fieldHelp.softStartGrade':
        'Tài liệu hướng dẫn nói rằng mức cao hơn cho nhiều công suất hơn khi khởi hành.',
    'field.secureBoot': 'Khởi động an toàn',
    'fieldHelp.secureBoot':
        'Phải dùng công tắc an toàn trước thì xe mới chạy. Phần mềm gốc gọi đây là "Secure boot", nhưng nó không liên quan gì đến bảo mật phần mềm.',
    'field.model': 'Mẫu',
    'fieldHelp.model': 'Mẫu mà bộ điều khiển báo. EM-200/2SP báo là EM-100S.',
    'field.brand': 'Hãng',
    'fieldHelp.brand':
        'Hãng sản xuất xe. Tác dụng của hầu hết các số chưa được biết. Số 15 không phải là hãng: trong firmware của hai phiên bản, nó có nghĩa là một lần ghi không lưu cài đặt nào, chỉ lưu mẫu và các giới hạn trên bị ẩn. Khi đó bộ điều khiển có vẻ như chỉ cho đọc. Điều này được tìm thấy trong mã và chưa được thử. Revvia cảnh báo trước khi ghi 15.',
    'field.softwareVersion': 'Phiên bản firmware',
    'fieldHelp.softwareVersion': 'Phiên bản của phần mềm trong bộ điều khiển.',
    'field.hardwareVersion': 'Phiên bản phần cứng',
    'fieldHelp.hardwareVersion': 'Phiên bản của chính bộ điều khiển.',

    'field.maxRpmGear1': 'Tốc độ ở cấp thấp',
    'fieldHelp.maxRpmGear1': 'Phần trăm của tốc độ động cơ cao nhất.',
    'field.maxRpmGear2': 'Tốc độ ở cấp trung bình',
    'fieldHelp.maxRpmGear2': 'Phần trăm của tốc độ động cơ cao nhất.',
    'field.maxRpmGear3': 'Tốc độ ở cấp cao',
    'fieldHelp.maxRpmGear3': 'Phần trăm của tốc độ động cơ cao nhất.',
    'field.gear1AmpMax': 'Dòng điện ở cấp thấp',
    'fieldHelp.gear1AmpMax': 'Phần trăm của dòng pin cao nhất.',
    'field.gear2AmpMax': 'Dòng điện ở cấp trung bình',
    'fieldHelp.gear2AmpMax': 'Phần trăm của dòng pin cao nhất.',
    'field.gearChangingSwitch': 'Cách chuyển cấp',
    'fieldHelp.gearChangingSwitch':
        'Cách chuyển cấp tốc độ. Chức năng của một cổng phải khớp với mục này.',
    'field.defaultGear': 'Cấp tốc độ khi bật xe',
    'fieldHelp.defaultGear': 'Chỉ dùng khi chuyển cấp bằng nút nhấn.',
    'field.sportCurrentLimit': 'Giới hạn dòng ở chế độ thể thao',
    'fieldHelp.sportCurrentLimit':
        'Dòng pin cao nhất ở chế độ thể thao. Trong phần mềm gốc, mục này nằm ở nhóm "Sport mode".',
    'field.fluxWeakening': 'Giảm từ thông ở chế độ thể thao',
    'fieldHelp.fluxWeakening':
        'Làm động cơ quay nhanh hơn, đổi lại mô-men xoắn giảm. Càng cao càng nhanh, đến 5000.',
    'field.sportModeTimeLimit': 'Chế độ thể thao có giới hạn thời gian',
    'fieldHelp.sportModeTimeLimit':
        'Thoát chế độ thể thao sau khoảng thời gian bên dưới. Phần mềm gốc gọi đây là "Automatic logout".',
    'field.sportModeDuration': 'Thời lượng chế độ thể thao',
    'fieldHelp.sportModeDuration':
        'Thời gian dài nhất ở chế độ thể thao, nếu có giới hạn thời gian.',
    'field.sportModeRecoveryTime': 'Thời gian phục hồi chế độ thể thao',
    'fieldHelp.sportModeRecoveryTime':
        'Sau khi hết giới hạn thời gian, bao lâu thì chế độ thể thao hoạt động lại.',
    'field.speedLimiter': 'Giới hạn tốc độ',
    'fieldHelp.speedLimiter':
        'Giới hạn tốc độ của xe. Chức năng này cũng có thể là chức năng của một cổng.',
    'field.speedLimit': 'Tốc độ khi bị giới hạn',
    'fieldHelp.speedLimit': 'Phần trăm của tốc độ cao nhất khi bị giới hạn.',
    'field.reverseSpeedMax': 'Tốc độ lùi',
    'fieldHelp.reverseSpeedMax':
        'Phần trăm của tốc độ cao nhất khi lùi. Một tài liệu hướng dẫn nói rằng đừng dùng quá 30 %, vì có thể xảy ra tai nạn.',
    'field.cruiseControl': 'Giữ tốc độ (cruise)',
    'fieldHelp.cruiseControl': 'Cần một cổng có chức năng giữ tốc độ (cruise).',
    'field.hillDescentControlHDC': 'Kiểm soát xuống dốc (HDC)',
    'fieldHelp.hillDescentControlHDC':
        'Phanh bằng động cơ khi vượt tốc độ bên dưới. Sondors đã dùng chức năng này để giới hạn tốc độ tối đa. Một tài liệu hướng dẫn nói rằng nó không phù hợp với động cơ trong bánh xe (hub), vì trục động cơ có thể bị lỏng.',
    'field.hillDescentControlSpeed': 'Tốc độ kiểm soát xuống dốc',
    'fieldHelp.hillDescentControlSpeed':
        'Tốc độ động cơ thấp nhất mà tại đó chức năng kiểm soát xuống dốc bắt đầu phanh.',
    'field.hillHoldControlHHC': 'Giữ xe trên dốc (HHC)',
    'fieldHelp.hillHoldControlHHC':
        'Giữ xe đứng yên khi khởi hành trên dốc. Việc này làm nóng bộ điều khiển. Một tài liệu hướng dẫn nói rằng nó dành cho xe ba bánh.',
    'field.movingVehicleBooster': 'Hỗ trợ dắt xe',
    'fieldHelp.movingVehicleBooster':
        'Động cơ hỗ trợ khi đẩy xe. Phần mềm gốc gọi đây là "Moving vehicle booster".',
    'field.movingVehicleBoosterSpeed': 'Tốc độ hỗ trợ dắt xe',
    'fieldHelp.movingVehicleBoosterSpeed':
        'Phần trăm của tốc độ động cơ cao nhất.',
    'field.movingVehicleBoosterTorque': 'Mô-men xoắn hỗ trợ dắt xe',
    'fieldHelp.movingVehicleBoosterTorque':
        'Mô-men xoắn cao nhất khi hỗ trợ. Đây là một số không có đơn vị.',

    'field.motorVType': 'Loại động cơ',
    'fieldHelp.motorVType':
        'Cách gắn nam châm. Động cơ trong bánh xe (hub) thường là loại nam châm bề mặt, còn động cơ đặt giữa (mid-drive) thường là loại chữ V.',
    'field.polePairs': 'Số cặp cực',
    'fieldHelp.polePairs':
        'Số cặp cực trong động cơ. Giá trị sai cho tốc độ sai.',
    'field.hallShiftAngle': 'Góc cảm biến Hall',
    'fieldHelp.hallShiftAngle':
        'Phải khớp với động cơ. Giá trị sai có thể làm động cơ quay mất kiểm soát.',
    'field.exchangeHallYellowBlue': 'Đổi dây Hall vàng và xanh dương',
    'fieldHelp.exchangeHallYellowBlue':
        'Làm bộ điều khiển khớp với động cơ mà không cần đổi dây.',
    'field.exchangePhaseBlueGreen': 'Đổi dây pha xanh dương và xanh lá',
    'fieldHelp.exchangePhaseBlueGreen':
        'Làm bộ điều khiển khớp với động cơ mà không cần đổi dây.',
    'field.motorRotationReversed': 'Chiều quay động cơ',
    'fieldHelp.motorRotationReversed': 'Động cơ quay theo chiều nào.',
    'field.motorKP': 'KP động cơ',
    'fieldHelp.motorKP':
        'Điều chỉnh tiếng ồn và cộng hưởng của động cơ khi khởi hành. Hãy giảm nếu động cơ kêu to. Phần mềm gốc gọi nhầm mục này là "High Flux-Weakening Value".',
    'field.fluxWeakeningKI': 'KI giảm từ thông',
    'fieldHelp.fluxWeakeningKI':
        'Tinh chỉnh rung động ở tốc độ cao. Từ 100 đến 1200 theo bước 50.',
    'field.weakFluxCalibration': 'Hệ số từ thông yếu',
    'fieldHelp.weakFluxCalibration':
        'Điều chỉnh điện áp và dòng điện của trục D và Q khi giảm từ thông làm động cơ nhanh hơn. Tài liệu hướng dẫn tinh chỉnh mục này trong khi quan sát các giá trị trục động cơ.',
    'field.fluxCompensation': 'Bù giảm từ thông',
    'fieldHelp.fluxCompensation':
        'Các phiên bản khác gọi đây là MTPA, mô-men xoắn tối đa trên mỗi ampe: mô-men xoắn lớn nhất với dòng pha nhỏ nhất.',
    'field.overModulation': 'Quá điều chế (KD)',
    'fieldHelp.overModulation':
        'Tăng tốc độ định mức của động cơ và giảm dòng không tải của nó. Tài liệu hướng dẫn nói 0 đến 14 cho động cơ trong bánh xe (hub) và 10 đến 20 cho động cơ đặt giữa (mid-drive).',
    'field.damping': 'Giảm chấn',
    'fieldHelp.damping':
        'Ngăn động cơ tự quay. Tài liệu hướng dẫn nói 10 đến 30, nhưng các phiên bản khác dùng mục này cho kiểm soát lực kéo, với các số cao hơn nhiều.',
    'field.startPhaseCurrent': 'Dòng pha khởi động',
    'fieldHelp.startPhaseCurrent':
        'Giới hạn dòng pha cho giai đoạn đầu khi tăng tốc. Không được cao hơn giới hạn dòng pha. Phần mềm gốc gọi nhầm mục này là "Mid Flux-Weakening Value".',
    'field.phaseLimitCurrent': 'Dòng pha sau khi giảm',
    'fieldHelp.phaseLimitCurrent':
        'Nhiều khả năng là giới hạn dòng pha sau thời gian bảo vệ. Phần mềm gốc gọi nhầm mục này là "High Flux-Weakening Value".',
    'field.phaseLimitTime': 'Thời gian bảo vệ',
    'fieldHelp.phaseLimitTime':
        'Dòng pha cao nhất được phép kéo dài bao lâu, để bảo vệ các tụ điện. Phần mềm gốc gọi nhầm mục này là "Mid Flux-Weakening Value".',
    'field.motorHighTemp': 'Động cơ: bắt đầu giảm công suất',
    'fieldHelp.motorHighTemp':
        'Mức bảo vệ thứ nhất. Cần một cổng có đúng cảm biến nhiệt độ động cơ.',
    'field.motorOverTemp': 'Động cơ: giảm công suất thêm',
    'fieldHelp.motorOverTemp': 'Mức bảo vệ thứ hai.',
    'field.motorMaxTemp': 'Động cơ: dừng',
    'fieldHelp.motorMaxTemp': 'Ở nhiệt độ này, động cơ không được cấp điện.',
    'field.controllerTempLimit': 'Bộ điều khiển: bắt đầu giảm công suất',
    'fieldHelp.controllerTempLimit':
        'Bộ điều khiển dừng hoàn toàn khi cao hơn mức này 20 °C (36 °F).',
    'field.regenerativeBrakingEBS': 'Phanh tái sinh (EBS)',
    'fieldHelp.regenerativeBrakingEBS':
        'Động cơ phanh và sạc pin mạnh đến mức nào. 0 là tắt, dành cho pin không thể sạc theo cách này.',
    'field.lowBrake': 'Phanh mức thấp',
    'fieldHelp.lowBrake':
        'Nhãn tiếng Trung là "bật phanh mức thấp", tức là công tắc phanh nối xuống mass. Các phiên bản khác gọi đây là "Motor noise reduction", và nói rằng động cơ quay quá nhanh ở tốc độ cao trừ khi tăng bù giảm từ thông thêm 25.',
    'field.speedometerOutputOneLin': 'Tín hiệu đồng hồ tốc độ',
    'fieldHelp.speedometerOutputOneLin':
        'Loại tín hiệu mà màn hình của xe cần. Chức năng của một cổng phải khớp với mục này. Sondors Metacycle dùng tín hiệu một dây.',
    'field.speedometerAdjustment': 'Hiệu chỉnh đồng hồ tốc độ',
    'fieldHelp.speedometerAdjustment':
        'Hiệu chỉnh tốc độ trên màn hình của xe. Đây là tốc độ thật chia cho tốc độ hiển thị, nhân với 16384.',

    // Ports
    'ports.intro':
        'Mỗi chân của bộ điều khiển làm gì. Các chân đang dùng ở đầu. Chạm vào tên một chân hoặc một cài đặt để xem nó có tác dụng gì. Các thay đổi của bạn chỉ nằm trong ứng dụng cho đến khi bạn ghi chúng vào bộ điều khiển hoặc lưu thành tệp.',
    'portPart.Fud': 'Biến thể',
    'portPartHelp.Fud':
        'Một số chức năng có các biến thể. Phần mềm gốc chỉ gọi chúng là F, U và D. Với đầu ra đồng hồ tốc độ Hall, F dành cho một con số và U dành cho tốc độ.',
    'portPart.Io': 'Hướng tín hiệu',
    'portPartHelp.Io':
        'Bộ điều khiển đọc chân này hay xuất tín hiệu ra nó. Mục này phải khớp với chức năng.',
    'portPart.La': 'Mức tích cực ngược lại',
    'portPartHelp.La':
        'Đảo ngược mức điện áp dùng để bật chức năng. Phần mềm gốc gọi đây là LA.',
    'portPart.Program': 'Chức năng',
    'portPartHelp.Program':
        'Chân này dùng để làm gì. Mục này phải khớp với những gì được nối vào chân, và với các cài đặt khác thuộc về chức năng đó.',
    'portPart.Sw': 'Nhấn nhả',
    'portPartHelp.Sw':
        'Dành cho nút tự bật trở lại khi nhả, thay vì công tắc. Phần mềm gốc gọi đây là SW.',
    'portPartOriginal.Fud': 'Page 5, F/U/D',
    'portPartOriginal.Io': 'Page 5, IO',
    'portPartOriginal.La': 'Page 5, LA',
    'portPartOriginal.Program': 'Page 5, {number}: {name}',
    'portPartOriginal.Sw': 'Page 5, SW',
    'ports.activeLevel': 'mức tích cực ngược lại (LA)',
    'ports.input': 'Đầu vào',
    'ports.momentary': 'nhấn nhả (SW)',
    'ports.output': 'Đầu ra (IO)',
    'ports.unknown': 'Chức năng không rõ ({number})',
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
    'portFunction.49': 'Cho phép tay ga',
    'portFunction.50': 'Cho phép chạy trớn',
    'portFunction.51': 'Cảm biến nhiệt độ động cơ KTY84-150',
    'portFunction.52': 'Cảm biến nhiệt độ động cơ MF52-103 (B3380)',
    'portFunction.53': 'Tăng cấp tốc độ',
    'portFunction.54': 'Giảm cấp tốc độ',
    'portFunction.55': 'Đỗ (P), có thể tự vào hoặc tự thoát',
    'portFunction.56': 'Ắc quy axit-chì hoặc pin lithium',
    'portFunction.58': 'Giữ tốc độ (cruise) và lùi',
    'portFunction.60': 'Công tắc yên xe',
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
    'portFunction.63': 'Tay ga qua CAN',
    'portFunction.64': 'Đỗ (P), lùi, giữ tốc độ (cruise) và chạy chậm về nhà',
    'portFunction.66': 'Đỗ (P), lùi, cấp tốc độ và chạy chậm về nhà',
    'portFunction.67': 'Khóa liên động (key interlock)',
    // It isn't known what these do. The number is the one in the original
    // software, which counts from 1. Its name is shown below this.
    'portFunction.18': 'Chức năng không rõ (19)',
    'portFunction.20': 'Chức năng không rõ (21)',
    'portFunction.22': 'Chức năng không rõ (23)',
    'portFunction.28': 'Chức năng không rõ (29)',
    'portFunction.43': 'Chức năng không rõ (44)',
    'portFunction.48': 'Chức năng không rõ (49)',
    'portFunction.59': 'Chức năng không rõ (60)',
    'portFunction.62': 'Chức năng không rõ (63)',
    'portFunction.70': 'Chức năng không rõ (71)',
    'portFunction.71': 'Chức năng không rõ (72)',
    'portFunction.72': 'Chức năng không rõ (73)',
    'portFunction.73': 'Chức năng không rõ (74)',
    'portFunction.74': 'Chức năng không rõ (75)',
    'portFunction.118': 'Chức năng không rõ (119)',
    'portFunction.119': 'Chức năng không rõ (120)',
    // The CAN ID of the controller
    'portFunction.120': 'CAN ID H',
    'portFunction.121': 'CAN ID G',
    'portFunction.122': 'CAN ID F',
    'portFunction.123': 'CAN ID E',
    'portFunction.124': 'CAN ID D',
    'portFunction.125': 'CAN ID C',
    'portFunction.126': 'CAN ID B',
    'portFunction.127': 'CAN ID A',

    // Dangerous
    'dangerous.intro':
        'Những mục này có thể làm xe di chuyển, hoặc làm bộ điều khiển ngừng hoạt động. Chúng cần một lần xác nhận, và thêm một lần nữa trước khi được ghi vào bộ điều khiển.',
    'dangerous.canId': 'CAN ID',
    'dangerous.canIdHelp':
        'Để thay đổi, hãy chọn chức năng của một cổng trong tab Cổng. Bộ điều khiển nhiều khả năng lắng nghe một trong tám CAN ID. Một cổng có chức năng từ "CAN ID A" đến "CAN ID H" nhiều khả năng chọn CAN ID đó. Khi mục này thay đổi, chương trình dùng ID cũ có thể không còn liên lạc được với bộ điều khiển nữa, trông như thể nó bị hỏng.',
    'dangerous.canIdNone':
        'Không có cổng nào chọn CAN ID, nên có khả năng là mặc định (A).',
    'dangerous.canIdPort': 'được chọn bởi cổng {name}',
    'dangerous.remote': 'Điều khiển từ xa',
    'dangerous.remoteHelp':
        'Phần mềm điều khiển ga và cấp tốc độ thay cho người lái. Động cơ có thể quay.',
    'dangerous.firmware': 'Nạp firmware',
    'dangerous.firmwareHelp':
        'Thay thế phần mềm trong bộ điều khiển. Chức năng này chưa dùng được cho đến khi biết cách khôi phục sau một lần nạp không thành công.',
    'dangerous.unavailable': 'Chưa có',
};
