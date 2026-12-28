import type { LanguageData } from '../../i18n/languages';

// The Russian texts of en-us-ride.ts, in the same order
export const ruRide: LanguageData = {
    'ride.page': 'Поездка',
    'tab.speedometer': 'Спидометр',
    'tab.rides': 'Поездки',

    // GPS
    'gps.title': 'Скорость по GPS',
    'gps.turnOn': 'Включить GPS',
    'gps.turnOff': 'Выключить GPS',
    'gps.signal.checking': 'Проверка GPS',
    'gps.signal.good': 'Сигнал GPS хороший',
    'gps.signal.lost': 'Нет сигнала GPS',
    'gps.signal.off': 'GPS выключен',
    'gps.signal.unsupported':
        'В этом браузере веб-страницам недоступно местоположение.',
    'gps.signal.waiting': 'Ожидание GPS. Лучше всего это работает на улице.',
    'gps.signal.weak': 'Сигнал GPS слабый',
    'gps.accuracy': 'координаты ± {accuracy}',
    'gps.retry': 'Повторить',
    'gps.unknownSpeed': 'Скорость неизвестна',

    // Recording
    'ride.start': 'Начать поездку',
    'ride.stop': 'Закончить поездку',
    'ride.stopQuestion': 'Закончить эту поездку? Она ещё записывается.',
    'ride.keep': 'Продолжить запись',
    'ride.stopStore': 'Закончить и сохранить',
    'ride.stopping': 'Поездка сохраняется',
    'ride.stored': 'Поездка сохранена на этом устройстве.',
    'ride.showStored': 'Показать эту поездку',
    'ride.time': 'Время',
    'ride.distance': 'Расстояние',
    'ride.energy': 'Расход энергии',
    'ride.nothing':
        'Пока нечего записывать. Подключите контроллер или включите GPS на вкладке «Спидометр».',
    'ride.nothing.denied':
        'Пока нечего записывать. Подключите контроллер или разрешите этому сайту местоположение.',
    'ride.nothing.unsupported':
        'Пока нечего записывать. Подключите контроллер.',
    'ride.lost.controller':
        'Контроллер больше не подключён. Пока вы не подключите его снова, записывается только GPS.',
    'ride.empty': 'Записывать было нечего, поэтому поездка не сохранена.',
    'ride.bar': 'Поездка записывается',
    'ride.bar.cutOff': 'Последняя поездка оборвалась.',
    'ride.bar.problem': 'С поездкой возникла проблема.',

    // List
    'ride.list': 'Поездки на этом устройстве',
    'ride.none': 'Поездок пока нет.',
    'ride.title': '{date}, {time}',
    'ride.noGps': 'без GPS',
    'ride.distanceUnknown': 'расстояние неизвестно',
    'ride.noController': 'без контроллера',
    'ride.energyUnknown': 'энергия неизвестна',
    'ride.imported': 'из файла',
    'ride.cutOff': 'конец отсутствует',
    'ride.inOtherTab': 'Записывается или открывается в другой вкладке',
    'ride.open': 'Показать',
    'ride.openNamed': 'Показать поездку: {title}',
    'ride.openFile': 'Открыть файл поездки',
    'ride.opening':
        'Файл открывается. Для долгой поездки это может занять некоторое время.',
    'ride.space':
        'Поездки занимают примерно {used}. Есть место ещё примерно для {left}.',
    'ride.spaceUnknown': 'Поездки занимают примерно {used}.',
    'ride.delete': 'Удалить поездку',
    'ride.deleteQuestion':
        'Удалить эту поездку с этого устройства? Отменить это нельзя. Файлы, которые вы сохранили, останутся.',
    'ride.notExported': 'Её нет в файле, или с тех пор она была изменена',

    // One ride
    'ride.back': 'Все поездки',
    'ride.loading': 'Поездка загружается',
    'ride.note': 'Заметка',
    'ride.warning.cutOff':
        'Конец отсутствует, потому что страница была закрыта или больше ничего нельзя было сохранить.',
    'ride.warning.clock':
        'Часы этого устройства были переведены, или оно спало. Время и длительность могут быть неправильными.',
    'ride.warning.settings':
        'Во время этой поездки изменились настройки или контроллер.',
    'ride.group.ride': 'Поездка',
    'ride.group.energy': 'Энергия аккумулятора',
    'ride.group.heat': 'Нагрев',
    'ride.group.rpm': 'Обороты мотора и скорость по GPS',
    'ride.group.hills': 'Холмы (оценка)',
    'ride.number.duration': 'Длительность',
    'ride.number.distance': 'Расстояние',
    'ride.number.averageSpeed': 'Средняя скорость',
    'ride.number.highestSpeed': 'Наибольшая скорость',
    'ride.number.positive': 'Израсходовано (положительный ток)',
    'ride.number.positivePer': 'Израсходовано на каждые {distance}',
    'ride.number.negative': 'Возвращено (отрицательный ток)',
    'ride.number.negativePer': 'Возвращено на каждые {distance}',
    'ride.number.controllerTempHighest': 'Контроллер, наибольшая',
    'ride.number.controllerTempLimit': 'Контроллер, предел',
    'ride.number.controllerTempNear':
        'Контроллер, время не дальше {margin} от предела',
    'ride.number.controllerTempOver': 'Контроллер, время на пределе или выше',
    'ride.number.motorTempHighest': 'Мотор, наибольшая',
    'ride.number.motorTempLimit': 'Мотор, первый предел',
    'ride.number.motorTempNear': 'Мотор, время не дальше {margin} от предела',
    'ride.number.motorTempOver': 'Мотор, время на пределе или выше',
    'ride.number.rpmPerKmh': 'RPM на каждый km/h',
    'ride.number.rpmPerMph': 'RPM на каждый mph',
    'ride.number.rpmSpread': 'Обычный диапазон, на каждый {speed}',
    'ride.number.speedAt': 'Скорость при 1000 RPM',
    'ride.number.climb': 'Вверх',
    'ride.number.descent': 'Вниз',
    'ride.number.lift': 'Энергия на подъём',
    'ride.number.drop': 'Энергия, высвобожденная на спуске',
    'ride.range': 'от {low} до {high} {unit}',
    'ride.tooRough': 'Слишком неточно, чтобы сказать',
    'ride.weight': 'Общий вес в {unit}: транспортное средство, водитель и груз',
    'ride.weightInvalid': 'Введите вес от {min} до {max} {unit}.',
    'ride.charts': 'Графики',
    'ride.axis': 'Графики по',
    'ride.axis.time': 'Времени',
    'ride.axis.distance': 'Расстоянию',
    'ride.chartHelp':
        'Наведите указатель на график, чтобы увидеть тот же момент на всех графиках. Высота считается от начала.',
    'metric.gpsSpeed': 'Скорость по GPS',
    'metric.elevation': 'Изменение высоты',

    // File
    'ride.file': 'Сохранение в файл',
    'ride.includeHills': 'Включить холмы',
    'ride.includePositions': 'Включить координаты',
    'ride.save': 'Сохранить файл поездки',

    // Comparing
    'ride.compare': 'Сравнить',
    'ride.compareWith': 'Другая поездка',
    'ride.compareNone': 'Для этого нужна вторая поездка.',
    'ride.compareTitle': 'Две поездки',
    'ride.compareBack': 'Назад к поездке',
    'ride.first': 'Первая',
    'ride.second': 'Вторая',
    'ride.value': 'Значение',
    'ride.settings': 'Отличия в настройках',
    'ride.settingsSame': 'Настройки одинаковые.',
    'ride.settingsUnknown':
        'Настройки одной из этих поездок не были прочитаны, поэтому сравнить их нельзя.',
};
