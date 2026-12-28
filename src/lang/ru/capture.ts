import type { LanguageData } from '../../i18n/languages';

// The Russian texts of en-us-capture.ts, in the same order
export const ruCapture: LanguageData = {
    'capture.title': 'Запись CAN',

    // Choices
    'capture.adapter': 'Адаптер',
    'capture.source.bluetooth': 'Bluetooth-адаптер CAN',
    'capture.source.usb': 'USB-адаптер CAN с candleLight',
    'capture.source.usbSerial': 'USB-адаптер CAN как последовательный порт',
    'capture.bitRate': 'Скорость шины CAN',
    'capture.kbit': '{count} kbit/s',

    // Recording
    'capture.start': 'Начать запись',
    'capture.stop': 'Остановить запись',
    'capture.connecting': 'Подключение к адаптеру',
    'capture.questionParked':
        'Транспортное средство припарковано и останется припаркованным во время записи.',
    'capture.questionAgree': 'Записывать с этим адаптером',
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
    'capture.busErrors':
        'Принимаются только ошибки. Скорость, вероятно, неправильная. Остановите запись и попробуйте другую.',
    'capture.warning.damaged':
        'Некоторые сообщения адаптера не удалось прочитать, поэтому кадров может не хватать.',

    // Marks
    'capture.mark': 'Метка',
    'capture.markKey': 'Alt+M',
    'capture.marks': 'Метки',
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
    'capture.step.actions': 'Тормоз, режим и аккумулятор',
    'capture.quickMark.brake': 'Тормоз',
    'capture.quickMark.mode': 'Режим изменён',
    'capture.quickMark.battery': 'Уровень заряда',
    'capture.step.settings': 'Чтение настроек',
    'capture.step.live': 'Текущие данные',
    'capture.step.program': 'Другая программа',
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
    'capture.notesFirst':
        'Запишите ниже, что произошло у каждой метки, а затем сохраните файл.',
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
    'capture.unfinishedUsb':
        'Если USB-адаптер CAN всё ещё подключён, отсоедините его от компьютера сейчас. Возможно, он остался активным на шине CAN без Revvia.',
    'capture.keep': 'Оставить',
    'capture.save': 'Сохранить файл',
    'capture.saving': 'Подготовка файла: {percent} %',
    'capture.saveFailed': 'Не удалось подготовить файл.',
    'capture.showMarks': 'Метки и заметки',
    'capture.delete': 'Удалить',
    'capture.deleteQuestion':
        'Удалить эту запись с этого устройства? Отменить это нельзя. Файлы, которые вы сохранили, останутся.',
    'capture.deleteDetails': '{date}, {time}, {duration}, {frames} кадров',
    'capture.deleteDetails#frames.few':
        '{date}, {time}, {duration}, {frames} кадра',
    'capture.deleteDetails#frames.one':
        '{date}, {time}, {duration}, {frames} кадр',
    'capture.notExported': 'Вы не сохранили её в файл.',
    'capture.changedSinceExport':
        'Вы не сохранили её в файл после последнего изменения.',

    // Help
};
