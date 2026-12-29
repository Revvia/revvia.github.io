import { html } from 'fudgel';
import type { LanguageData } from '../../i18n/languages';

// The Russian texts of en-us-capture.ts, in the same order
export const ruCapture: LanguageData = {
    'capture.title': 'Запись CAN',
    'capture.contentsHtml': html` <p>
        В файле записи есть всё от адаптера CAN, от другого подключённого
        адаптера и от GPS, если вы включите его здесь или для поездки. Файл
        <b>не</b> отправляется автоматически в интернет.
    </p>`,

    // Choices
    'capture.adapter': 'Адаптер',
    'capture.source.bluetooth': 'Bluetooth-адаптер CAN',
    'capture.source.usb': 'USB-адаптер CAN с candleLight',
    'capture.source.usbSerial': 'USB-адаптер CAN как последовательный порт',
    'capture.unsupported.bluetooth': 'В этом браузере нет Bluetooth.',
    'capture.unsupported.usb':
        'Этот браузер не может использовать устройства USB.',
    'capture.unsupported.usbSerial':
        'Этот браузер не может использовать последовательные порты.',
    'capture.bitRate': 'Скорость шины CAN',
    'capture.kbit': '{count} kbit/s',
    'capture.safety': 'Не пользуйтесь телефоном во время езды.',

    // Recording
    'capture.start': 'Начать запись',
    'capture.stop': 'Остановить запись',
    'capture.connecting': 'Подключение к адаптеру',
    'capture.connectingHelp':
        'Выберите в списке свой адаптер. Если телефон спросит о сопряжении, разрешите его.',
    'capture.question':
        'Этот адаптер активно участвует в работе шины CAN. Если её скорость на самом деле не {count} kbit/s, части транспортного средства могут перестать работать, пока его не выключат и не включат.',
    'capture.continue': 'Продолжить',
    'capture.stopping':
        'Последние кадры сохраняются. Это может занять несколько секунд.',
    // In the bar below every page, so these are short
    'capture.bar.recording': 'Идёт запись CAN',
    'capture.bar.stopping': 'Получение последних кадров',
    'capture.bar.disconnected': 'Адаптер отключён',
    'capture.bar.errors': 'Только ошибки, не та скорость?',
    'capture.bar.quiet': 'Ничего не принято',
    'capture.bar.wrongSpeed':
        'Ничего не принято. Остановите запись, если транспорт включён',
    'capture.bar.space': 'Осталось мало места',
    'capture.bar.lost': 'Не хватает кадров',
    'capture.bar.maybe': 'Возможно, не хватает кадров',
    'capture.bar.ended': 'Запись CAN закончилась из-за проблемы.',
    'capture.bar.notStarted': 'Запись CAN не началась.',
    'capture.bar.cutOff': 'Запись CAN оборвалась.',
    'capture.bar.cutOffUsb':
        'Запись CAN оборвалась. Отсоедините USB-адаптер CAN',
    'capture.bar.show': 'Показать',
    // For screen readers
    'capture.announce.stored': 'Запись CAN сохранена',
    'capture.announce.empty': 'Ничего не принято. Запись CAN пустая.',
    'capture.announce.short': 'Запись CAN закончилась из-за проблемы.',
    'capture.time': 'Время',
    'capture.frames': 'Кадры',
    'capture.rate': 'В секунду',
    'capture.missing': 'Не хватает',
    'capture.live': 'Текущие данные',
    'capture.positions': 'Координаты',
    'capture.missingUnknown': '{count}, возможно, больше',
    'capture.neverReceived':
        'Ничего не принимается. Транспортное средство включено? CAN H и CAN L подключены и не перепутаны? Если всё это правильно, попробуйте другую скорость.',
    'capture.neverReceivedSpeed':
        'Ничего не принимается. Если транспортное средство включено, остановите запись и отсоедините адаптер от компьютера: скорость, вероятно, неправильная, и это создаёт помехи на шине CAN.',
    'capture.nothingNow':
        'Сейчас ничего не принимается. Если транспортное средство включено, остановите запись, подключите адаптер заново и начните новую запись.',
    'capture.busErrors':
        'Принимаются только ошибки. Скорость, вероятно, неправильная. Остановите запись и попробуйте другую.',
    'capture.interrupted':
        'Адаптер отключён. Идёт попытка подключиться снова. Подойдите ближе и проверьте его питание.',
    'capture.lowSpace':
        'Это устройство почти заполнено. Когда оно заполнится, запись закончится.',
    'capture.warning.lost':
        'Не хватает кадров, потому что адаптер или соединение работали слишком медленно.',
    'capture.warning.lostUnknown':
        'Не хватает кадров, и никто не знает, скольких.',
    'capture.warning.damaged':
        'Некоторые сообщения адаптера не удалось прочитать, поэтому кадров может не хватать.',
    'capture.warning.interrupted':
        'Связь с адаптером прерывалась, поэтому кадров может не хватать.',
    'capture.warning.background':
        'Эта страница была в фоне, поэтому кадров может не хватать.',

    // Marks
    'capture.mark': 'Метка',
    'capture.markKey': 'Alt+M',
    'capture.marks': 'Метки',
    'capture.marksHelp':
        'Нажимайте кнопку «Метка», когда что-то происходит, например когда вы нажимаете на тормоз.',
    'capture.markSet': 'Метка {mark} в {time}',
    'capture.markTitle': 'Метка {mark}',
    'capture.markTime': '{time} ({passed} после начала)',
    'capture.markNote': 'Заметка к метке {mark}',
    'capture.notePlaceholder': 'Что произошло?',
    'capture.undo': 'Отменить',
    'capture.undoMark': 'Отменить метку {mark}',
    'capture.undone': 'Отменено',
    'capture.restore': 'Восстановить',
    'capture.restoreMark': 'Восстановить метку {mark}',

    // Also recorded
    'capture.gps': 'Записывать координаты GPS',
    'capture.connect':
        'Подключите контроллер, чтобы записывать и его текущие данные',

    // Scripts: what to do for each mark
    'capture.script': 'Сценарий',
    'capture.script.none': 'Нет, только нумеровать метки',
    'capture.script.brakes': 'Тормоза',
    'capture.script.switches': 'Свет и переключатели',
    'capture.script.gears': 'Передачи',
    'capture.script.own': 'Свой сценарий',
    'capture.ownScript': 'Ваш сценарий, по одной строке на каждую метку',
    'capture.scriptHelp':
        'Сделайте то, что написано в строке, нажмите кнопку «Метка» и подождите 2 секунды.',
    'capture.scriptAgain': 'Начать сначала',
    'capture.scriptDone': 'Сценарий выполнен.',
    'capture.back': 'Назад',
    'capture.skip': 'Пропустить',
    'capture.line.frontOn': 'Нажмите на передний тормоз',
    'capture.line.frontOff': 'Отпустите передний тормоз',
    'capture.line.rearOn': 'Нажмите на задний тормоз',
    'capture.line.rearOff': 'Отпустите задний тормоз',
    'capture.line.lightOn': 'Включите свет',
    'capture.line.lightOff': 'Выключите свет',
    'capture.line.leftOn': 'Включите левый поворотник',
    'capture.line.leftOff': 'Выключите левый поворотник',
    'capture.line.rightOn': 'Включите правый поворотник',
    'capture.line.rightOff': 'Выключите правый поворотник',
    'capture.line.hornOn': 'Нажмите кнопку гудка',
    'capture.line.hornOff': 'Отпустите кнопку гудка',
    'capture.line.standDown': 'Опустите боковую подножку',
    'capture.line.standUp': 'Поднимите боковую подножку',
    'capture.line.gearLow': 'Включите низкую передачу',
    'capture.line.gearMid': 'Включите среднюю передачу',
    'capture.line.gearHigh': 'Включите высокую передачу',
    'capture.line.reverseOn': 'Включите задний ход',
    'capture.line.reverseOff': 'Выключите задний ход',

    // The recording that just ended
    'capture.result.stored': 'Запись сохранена: {duration}, {frames} кадров',
    'capture.result.stored#frames.few':
        'Запись сохранена: {duration}, {frames} кадра',
    'capture.result.stored#frames.one':
        'Запись сохранена: {duration}, {frames} кадр',
    'capture.result.short':
        'Запись закончилась слишком рано. Сохранено: {duration}, {frames} кадров',
    'capture.result.short#frames.few':
        'Запись закончилась слишком рано. Сохранено: {duration}, {frames} кадра',
    'capture.result.short#frames.one':
        'Запись закончилась слишком рано. Сохранено: {duration}, {frames} кадр',
    'capture.result.empty': 'Ничего не принято, поэтому эта запись пустая.',
    'capture.emptyHelp':
        'Проверьте, что транспортное средство включено и провода подключены, или попробуйте другую скорость.',
    'capture.emptyHelpSpeed':
        'Отсоедините адаптер от компьютера, затем проверьте провода и скорость. Если что-то в транспортном средстве сейчас не работает, выключите и снова включите само транспортное средство.',

    // Stored recordings
    'capture.recordings': 'Записи на этом устройстве',
    'capture.noRecordings': 'Записей пока нет.',
    'capture.recordingFrom': '{date}, {time}',
    'capture.recordingDetails': '{duration}, {frames} кадров, {size}',
    'capture.recordingDetails#frames.few': '{duration}, {frames} кадра, {size}',
    'capture.recordingDetails#frames.one': '{duration}, {frames} кадр, {size}',
    'capture.megabytes': '{count} MB',
    'capture.space':
        'Записи занимают {used}. Есть место ещё примерно для {left}.',
    'capture.spaceUnknown': 'Записи занимают {used}.',
    'capture.inOtherTab': 'Записывается в другой вкладке',
    'capture.cutOff': 'Конец отсутствует.',
    'capture.unfinished':
        'Запись от {date}, {time} оборвалась. Она сохранена до {end}.',
    'capture.unfinishedUsb':
        'Если USB-адаптер CAN всё ещё подключён, отсоедините его от компьютера сейчас. Возможно, он остался активным на шине CAN без Revvia.',
    'capture.save': 'Сохранить файл',
    'capture.saveWith': 'Сохранить вместе с координатами',
    'capture.saveWithout': 'Сохранить без координат',
    'capture.positionsHelp':
        'В этой записи есть координаты GPS, а они могут показать, где вы живёте.',
    'capture.saving': 'Подготовка файла: {percent} %',
    'capture.saveFailed': 'Не удалось подготовить файл.',
    'capture.saveIncomplete':
        'Файл сохранён, но браузер не смог прочитать все кадры. В файле указано, скольких не хватает.',
    'capture.showMarks': 'Метки и заметки',
    'capture.delete': 'Удалить',
    'capture.deleteQuestion':
        'Удалить эту запись с этого устройства? Отменить это нельзя. Файлы, которые вы сохранили, останутся.',
    'capture.deleteDetails': '{date}, {time}, {duration}, {frames} кадров',
    'capture.deleteDetails#frames.few':
        '{date}, {time}, {duration}, {frames} кадра',
    'capture.deleteDetails#frames.one':
        '{date}, {time}, {duration}, {frames} кадр',
    'capture.deleteAll': 'Удалить все записи',
    'capture.deleteAllQuestion':
        'Удалить все эти записи с этого устройства? Отменить это нельзя. Сохранённые файлы останутся, как и запись, которая ещё идёт.',
    'capture.deleteAllDetails':
        'Записей: {count}. Не сохранены в файл или изменены после этого: {unsaved}.',
    'capture.deletingAll': 'Записи удаляются',
    'capture.notExported': 'Вы не сохранили её в файл.',
    'capture.exportedPart': 'Вы сохранили её только без координат.',
    'capture.changedSinceExport':
        'Вы не сохранили её в файл после последнего изменения.',
    'capture.private':
        'В файле есть все сообщения транспортного средства, ваши заметки и, возможно, настройки и прошивка.',
};
