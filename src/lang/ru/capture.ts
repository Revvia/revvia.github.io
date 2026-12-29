import { html } from 'fudgel';
import type { LanguageData } from '../../i18n/languages';

// The Russian texts of en-us-capture.ts, in the same order
export const ruCapture: LanguageData = {
    'capture.title': 'Запись CAN',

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
    'capture.bitRateHelp': 'Начните с 250.',
    'capture.safetyHtml': html`
        <p>
            ⚠ Никогда не подключайте и не сбрасывайте адаптер во время езды.
            Отключите его согласующий резистор (120 ом).
        </p>
    `,

    // Recording
    'capture.start': 'Начать запись',
    'capture.stop': 'Остановить запись',
    'capture.connecting': 'Подключение к адаптеру',
    'capture.connectingHelp':
        'Выберите в списке свой адаптер. Если телефон спросит о сопряжении, разрешите его.',
    'capture.question':
        'Этот адаптер может создавать помехи транспортному средству',
    'capture.questionHtml': html`
        <p>
            Он подтверждает чужие сообщения. При неправильной скорости он
            создаёт помехи на шине CAN: части транспортного средства могут
            сообщать об ошибках или перестать работать, пока его не выключат и
            не включат. Плохой адаптер может сделать это и при правильной
            скорости.
        </p>
        <p>
            Если транспортное средство показывает ошибку, остановите запись,
            отсоедините адаптер от компьютера, выключите и включите транспортное
            средство. Отсоедините адаптер и в том случае, если эта страница
            аварийно закрылась или загружена заново либо адаптер больше не
            отвечает. Он может оставаться активным без Revvia.
        </p>
        <p>Сейчас он ещё не активен. Если вы не уверены, нажмите «Отмена».</p>
    `,
    'capture.questionParked':
        'Транспортное средство припарковано и останется припаркованным во время записи.',
    'capture.questionSpeed':
        'Мной проверено: скорость шины CAN этого транспортного средства {count} kbit/s.',
    'capture.questionAgree': 'Записывать с этим адаптером',
    'capture.stopping':
        'Последние кадры сохраняются. Это может занять несколько секунд.',

    // In the bar below every page, so these are short
    'capture.bar.recording': 'Идёт запись CAN',
    'capture.bar.stopping': 'Получение последних кадров',
    'capture.bar.disconnected': 'Адаптер отключён',
    'capture.bar.errors': 'Только ошибки, не та скорость?',
    'capture.bar.quiet': 'Ничего не принято',
    'capture.bar.wrongSpeed':
        'Ничего не принято. Остановите, если транспорт включён',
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
    'capture.missingUnknown': '{count}, возможно, больше',
    'capture.neverReceived':
        'Ничего не принимается. Транспортное средство включено? CAN H и CAN L подключены и не перепутаны? Если всё это правильно, попробуйте другую скорость.',
    'capture.neverReceivedSpeed':
        'Ничего не принимается. Это нормально, пока транспортное средство выключено. Если оно включено, остановите запись сейчас и отсоедините адаптер от компьютера: скорость, вероятно, неправильная, и он создаёт помехи на шине CAN. Не пробуйте другие скорости. Сначала проверьте CAN H и CAN L.',
    'capture.nothingNow':
        'Сейчас ничего не принимается. Если транспортное средство включено, остановите запись, подключите адаптер заново, пока оно припарковано, и начните новую запись.',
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

    // Guided steps
    'capture.steps': 'Шаги с подсказками',
    'capture.step.quiet': 'Тихая минута',
    'capture.stepHelp.quiet':
        'Отключите Revvia от контроллера. Оставьте транспортное средство включённым и припаркованным и минуту ничего не трогайте.',
    'capture.step.actions': 'Тормоз, режим и аккумулятор',
    'capture.stepHelp.actions':
        'По одному действию: в этот момент нажмите его кнопку, затем подождите несколько секунд. Тормоз подержите некоторое время. Уровень заряда аккумулятора впишите в заметку.',
    'capture.quickMark.brake': 'Тормоз',
    'capture.quickMark.mode': 'Режим изменён',
    'capture.quickMark.battery': 'Уровень заряда',
    'capture.step.settings': 'Чтение настроек',
    'capture.stepHelp.settings':
        'Читает настройки ещё раз. Нужен контроллер со своим адаптером.',
    'capture.step.live': 'Текущие данные',
    'capture.stepHelp.live':
        'Минуту читает текущие данные, чтобы сравнить известные значения. Нужен контроллер со своим адаптером.',
    'capture.step.program': 'Другая программа',
    'capture.stepHelp.program':
        'Например, загрузка прошивки. Начните прямо перед ней и закончите, когда всё сделано.',
    'capture.stepStartButton': 'Начать',
    'capture.stepEndButton': 'Закончить',
    'capture.stepRunning': 'Выполняется',
    'capture.stepLeft': 'Осталось секунд: {count}',
    'capture.stepConnect': 'Подключить контроллер',
    'capture.stepDisconnect': 'Отключить контроллер',
    'capture.notQuiet':
        'Контроллер подключён, поэтому это не тишина. Сначала отключите его.',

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
        'Отсоедините адаптер от компьютера, затем проверьте провода и что транспортное средство включено. Не пробуйте с этим адаптером другие скорости: неправильная создаёт помехи на шине CAN. Если что-то в транспортном средстве сейчас не работает, выключите и включите его.',
    'capture.notesFirst':
        'Запишите ниже, что произошло у каждой метки, а затем сохраните файл.',
    'capture.share':
        'Чтобы помочь, сохраните файл и отправьте его автору (смотрите «О программе»).',
    'capture.another': 'Ещё одна запись',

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
    'capture.keep': 'Оставить',
    'capture.save': 'Сохранить файл',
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
    'capture.changedSinceExport':
        'Вы не сохранили её в файл после последнего изменения.',

    // Help
    'capture.private':
        'Прежде чем поделиться файлом: в нём есть все сообщения транспортного средства, ваши заметки, возможно, настройки, а если записана загрузка, то и прошивка.',
};
