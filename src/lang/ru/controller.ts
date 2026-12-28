import type { LanguageData } from '../../i18n/languages';

// The Russian texts of en-us-controller.ts, in the same order
export const ruController: LanguageData = {
    'controller.title': 'Контроллер',
    'controller.original': 'Оригинальная программа:',
    'controller.raw': 'Хранится как',
    'controller.unknownValue': 'Неизвестно',

    // What the connection is doing. These are in the header, so keep them short.
    'state.notConnected': 'Нет связи',
    'state.connecting': 'Подключение',
    'state.reconnecting': 'Повтор связи',
    'state.reading': 'Чтение',
    'state.noAnswer': 'Нет ответа',
    'state.live': 'На связи',
    'state.paused': 'Пауза',
    'state.writing': 'Отправка',
    'state.comparing': 'Сравнение',
    'header.connection': 'Связь:',
    'header.fault': 'Неисправность. Показать её на вкладке «Приборы».',

    // Buttons
    'action.cancel': 'Отмена',
    'action.close': 'Закрыть это сообщение',
    'action.closeFile': 'Закрыть файл',
    'action.connect': 'Подключить',
    'action.disconnect': 'Отключить',
    'confirm.wait':
        'Кнопкой продолжения можно будет воспользоваться через {count} секунд.',
    'confirm.wait#count.few':
        'Кнопкой продолжения можно будет воспользоваться через {count} секунды.',
    'confirm.wait#count.one':
        'Кнопкой продолжения можно будет воспользоваться через {count} секунду.',
    'confirm.left':
        'Кнопкой продолжения можно будет воспользоваться через {count} с.',
    'confirm.ready': 'Теперь можно воспользоваться кнопкой продолжения.',
    'action.keep': 'Отмена',
    'action.reconnect': 'Подключить снова',
    'action.showFaults': 'Показать',
    'action.showVehicle': 'Показать настройки контроллера',
    'action.showWrite': 'Показать',
    'action.tryAgain': 'Повторить',

    // Changing settings
    'edit.onlyFits':
        'Это лишь то, что можно сохранить. Ни в одном источнике не сказано, какие значения безопасны.',
    'edit.range': 'от {min} до {max}',
    'edit.riskAction': 'Изменить',
    'edit.riskNote':
        'Контроллер от этого пока не меняется. Все изменения вы запишете вместе позже.',
    'edit.rounded':
        'Контроллер не может сохранить {typed} точно. Будет {stored}.',
    'edit.still': 'Не применено, по-прежнему {value}',
    'edit.undo': 'Вернуть',
    'edit.undoField': 'Вернуть: {field}',
    'edit.was': 'Изменено, было {value}',

    // The list of all changes
    'changes.back': 'Назад к настройкам',
    'changes.dangerous': 'Опасно.',
    'changes.discard': 'Отбросить все',
    'changes.inFile': 'У вас есть и изменения открытого файла.',
    'changes.many': '{count} изменений',
    'changes.many#count.few': '{count} изменения',
    'changes.many#count.one': '{count} изменение',
    'changes.maybeInController': '{changes}, возможно, уже в контроллере',
    'changes.none': 'Изменений нет.',
    'changes.notInController': '{changes}, не в контроллере',
    'changes.one': '1 изменение',
    'changes.review': 'Проверить',
    'changes.show': 'Показать',
    'changes.some': '{count} из {total} изменений',
    'changes.some#total.one': '{count} из {total} изменения',
    'changes.title': 'Проверка изменений',
    'changes.to': 'меняется на',
    'changes.unused': 'Пока не применено.',
    'changes.write': 'Записать в контроллер ...',

    // Writing to the controller
    'write.title': 'Запись в контроллер',
    'write.summary':
        '{count}. Сколько флажков нужно отметить в этом списке: {needed}.',
    'write.allKnown':
        'Отправляются все настройки. По сравнению с тем, что было прочитано из этого контроллера, {time}: {changes}',
    'write.allUnknown': 'Отправляются все настройки. Что изменится, неизвестно',
    'write.allUnknownEdited':
        'Отправляются все настройки. Что изменится, неизвестно. Ваши собственные изменения: {changes}',
    'write.cannot.noChanges':
        'Нет изменений, которые можно записать в контроллер.',
    'write.cannot.noSettings':
        'Нет настроек, которые можно записать в контроллер.',
    'can.setting': 'канал {id}, {speed} (число {raw})',
    'can.automatic': 'канал {id}, автоматическая скорость (число {raw})',
    'write.tick': 'Я хочу это изменение',
    'write.tickField': 'Я хочу это изменение: {field}',
    'write.checks': 'Перед записью в контроллер',
    'write.missingOne': '1 флажок не отмечен.',
    'write.missingMany': 'Не отмечено {count} флажков.',
    'write.missingMany#count.few': 'Не отмечены {count} флажка.',
    'write.missingMany#count.one': 'Не отмечен {count} флажок.',
    'write.showMissing': 'Перейти к первому',
    'write.check.sameInFile':
        '{values} В файле то же, что и в контроллере. Я хочу это оставить.',
    'write.check.oldFunction': '{ports} Я хочу новые функции.',
    'write.oldFunction':
        'До самообучения у порта {port} была функция «{old}», теперь будет «{new}».',
    'write.check.unknownData':
        'Данные неизвестного назначения тоже отличаются. Раньше в этом контроллере они были такими, и я хочу их вернуть.',
    'write.saveNow': 'Сохранить нынешние настройки',
    'write.start': 'Записать в контроллер',
    'write.blind': 'Записать без предварительного чтения',
    'write.blindTitle': 'Запись в контроллер без предварительного чтения',
    'write.formTitle': 'Что записывается',
    'write.showForm': 'Показать другие изменения для записи в контроллер',
    'write.notBlind': 'Не делать этого',
    'write.silentTitle': 'Контроллер не отвечает',
    'write.unreadable.title': 'Что-то из сохранённого здесь нельзя прочитать',
    'write.unreadable.action': 'Отложить',
    'write.everything': 'Заменяются все настройки',
    'write.factory.title': 'Записать, хотя это может не сохраниться?',
    'write.factory.action': 'Всё равно записать',
    'write.questionTitle': 'Записать в контроллер сейчас?',
    'write.learningNote':
        '⚠ Самообучение включено. Мотор может начать вращаться сам при следующем запуске. Прочно закрепите его и никого не подпускайте к колесу.',
    'write.phase.reading': 'Чтение и проверка контроллера',
    'write.phase.comparing': 'Чтение и сравнение',
    'write.phase.sending': 'Запись в контроллер',
    'write.phase.verifying': 'Обратное чтение и сравнение',
    'write.attempt':
        'Попытка {count} из {total}. Это может занять до половины минуты.',
    'write.keepOpen':
        'Не выключайте транспортное средство, ничего не отсоединяйте и не закрывайте эту страницу.',
    'write.phaseCompare': 'В контроллере ничего не меняется.',
    'write.pages': 'Отправлено частей: {count} из {total}.',
    'write.failed.interrupted': 'Запись в контроллер была прервана',
    'write.failed.refused': 'На этот раз ничего не отправлено',
    'write.failed.compare': 'Сравнить не удалось',
    'write.earlier': 'Последнее сравнение: {time}',
    'write.otherOpenTitle': 'Ещё одна проблема не решена',
    'write.otherOpen':
        'У одного контроллера осталась проблема после другой записи в него. Не пользуйтесь тем транспортным средством.',
    'write.showOther': 'Показать ту проблему',
    'write.whichDifferent':
        'Настройки не те, которые были известны Revvia ({since}).',
    'write.whichTitle': 'Какой это контроллер?',
    'write.isSame': 'Тот же',
    'write.isSameOff': 'Тот же, его выключали',
    'write.isSameOn': 'Тот же, его не выключали',
    'write.isAnother': 'Другой',
    'write.notConnected': 'Это не о том контроллере, который подключён сейчас.',
    'write.written': 'Записано ({time}): {what}.',
    'write.sent': 'Отправлено ({time}): {what}.',
    'write.started': 'Начато ({time}): {what}.',
    'write.valueNow': '{field}: {value}',
    'write.canSettings': 'вероятно, настройки шины CAN',
    'write.withoutField':
        'настройки шины CAN или данные неизвестного назначения',
    'write.unknownData': 'данные неизвестного назначения',
    'write.verdict.stored': 'Пока что в контроллере новые настройки',
    'write.verdict.kept': 'Контроллер сохранил новые настройки',
    'write.verdict.storedBack':
        'Пока что в контроллере снова прежние настройки',
    'write.verdict.keptBack': 'Контроллер сохранил прежние настройки',
    'write.verdict.storedAccepted': 'В контроллере то, что вы решили оставить',
    'write.verdict.keptAccepted':
        'Контроллер сохранил то, что вы решили оставить',
    'write.verdict.left': 'Записано не всё из этих настроек',
    'write.verdict.otherData':
        'Настройки правильные, но другие данные отличаются',
    'write.verdict.learned': 'Самообучение изменило настройки',
    'write.verdict.memory':
        'Только перезапуск покажет, сохранились ли настройки',
    'write.verdict.failed': 'Возможно, контроллер не сохранил настройки',
    'write.verdict.old': 'В контроллере всё ещё старые настройки',
    'write.verdict.lost': 'В контроллере снова старые настройки',
    'write.verdict.partly': 'Не всё так, как должно быть',
    'write.verdict.unchecked':
        'Настройки прочитаны обратно, но одной проверки не хватает',
    'write.verdict.unknown': 'Неизвестно, что сейчас в контроллере',
    'write.learned.details': 'Самообучение нашло эти значения: {values}.',
    'write.old.interrupted':
        'Запись в контроллер была прервана, и ничего из неё в нём нет.',
    'write.count': 'Совпадает с отправленным: {count} из {total}.',
    'write.stillOld': '{field}: всё ещё {now}. Должно быть {wanted}.',
    'write.isOther': '{field}: сейчас {now}. Должно быть {wanted}.',
    'write.alsoOther': 'Также отличается: {fields}.',
    'write.canOther':
        'Вероятно, настройки шины CAN: сейчас {now}. Должно быть {wanted}.',
    'write.noMemoryState':
        'Контроллер не сообщил, есть ли у него неисправность.',
    'write.otherBytes':
        'Изменились данные неизвестного назначения, адреса: {bytes}.',
    'write.step.doNotDrive':
        'Не пользуйтесь транспортным средством и держите ведущее колесо поднятым над землёй.',
    'write.step.doNotDriveThat':
        'Не пользуйтесь тем транспортным средством и держите его ведущее колесо поднятым над землёй.',
    'write.step.keepOn':
        'Если можете, пока не выключайте транспортное средство.',
    'write.step.connect': 'Проверьте разъёмы и подключитесь снова.',
    'write.step.learningRestart':
        'Выключите транспортное средство, подождите 10 секунд и включите его. Дайте мотору закончить.',
    'write.step.test':
        'Проверьте тормоза и ручку газа, пока ведущее колесо поднято над землёй.',
    'write.step.power':
        'Если он не отвечает, выключите транспортное средство, подождите 10 секунд, включите его и подключитесь снова.',
    'write.step.memoryStays':
        'До этого никто не знает, останутся ли настройки. Если неисправность есть и после перезапуска, возможно, с сохранёнными настройками что-то не так.',
    'write.step.report': 'Сохраните отчёт о проблеме и попросите помощи с ней.',
    'write.step.writeAgain':
        'Нажмите «Открыть то, что должно быть» и запишите это.',
    'write.step.stop':
        'Не записывайте то же самое ещё раз, потому что это не сработало. Сохраните отчёт о проблеме и попросите помощи с ней.',
    'write.button.compare': 'Прочитать и сравнить',
    'write.button.connect': 'Подключить',
    'write.button.isSame': 'Это всё-таки тот же',
    'write.button.report': 'Сохранить отчёт о проблеме',
    'write.button.restarted': 'Выключали и включили, сравнить',
    'write.button.accept': 'Оставить то, что в контроллере',
    'write.showSteps': 'Показать, что делать дальше',
    'write.button.base': 'Открыть прежние настройки',
    'write.button.wanted': 'Открыть то, что должно быть',
    'write.button.close': 'Закрыть это сообщение',
    'write.closeTitle': 'Закрыть это предупреждение?',
    'write.closeAction': 'Закрыть предупреждение',
    'write.acceptTitle': 'Оставить то, что в контроллере?',
    'write.backups': 'Резервные копии на этом устройстве',
    'write.backupLabel': '{time}, перед изменением: {what}',
    'write.sentName': 'Нужные настройки ({time})',
    'write.beforeName': 'Настройки до записи в контроллер ({time})',
    'write.open': 'Открыть',
    'write.openLabel': 'Открыть: {name}',
    'write.showAll': 'Показать все',
    'write.showRows': 'Показать все настройки',
    'write.save': 'Сохранить в файл',
    'write.saveLabel': 'Сохранить в файл: {name}',

    // What a dangerous change can do. See controller/risks.ts for the sources.
    'risk.phaseCurrent':
        'В руководствах сказано, что фазный ток можно только уменьшать. Слишком большой или слишком долгий ток перегревает и сжигает контроллер.',
    'risk.reverseSpeed':
        'В одном руководстве сказано не использовать больше 30 % на заднем ходу из-за несчастных случаев.',
    'risk.startPhaseCurrent':
        'В одном руководстве сказано, что пусковой фазный ток не должен быть выше предела фазного тока. Контроллер может перегреться и сгореть.',
    'risk.temperature':
        'Мотор или контроллер нагревается сильнее, прежде чем сработает защита, и может быть повреждён.',
    'risk.throttleStart':
        'Если это меньше напряжения отпущенной ручки газа, мотор может запуститься сам, как только транспортное средство включено.',

    // Electrical safety. The second is next to every advice about faults
    // that is about wires, plugs or the relay. The first is above those faults.
    'safety.wiring':
        'Высокое напряжение, даже когда транспортное средство выключено. Только смотрите, не трогайте.',

    // Messages above the tabs
    'notice.fileSame': 'Показан файл {name}. В контроллере такие же настройки.',
    'notice.write.compare':
        'Новые настройки ещё не сравнивались после перезапуска. Выключите и включите транспортное средство, подключитесь и сравните.',
    'notice.write.compareOld':
        'В контроллере настройки, которые были до последней записи в него. Выключите и включите транспортное средство, подключитесь и сравните.',
    'notice.write.memory':
        'Только перезапуск покажет, что сохранила последняя запись в контроллер. Не пользуйтесь транспортным средством, пока не выключите и не включите его и не сравните настройки.',
    'notice.write.learning':
        'Порт всё ещё настроен на самообучение. Мотор может начать вращаться сам при следующем запуске. Когда самообучение закончится, верните порту прежнюю функцию.',
    'notice.reconnecting':
        'Соединение Bluetooth прервалось. Повторное подключение ...',

    // What happened to changes that were not stored in the controller

    // Tabs without settings
    'empty.unsupported':
        'Этот браузер не может подключиться к контроллеру, но вы можете открыть файл настроек.',

    // Times
    'time.minutes': '{count} мин',
    'time.seconds': '{count} с',

    // File tab
    'file.settings': 'Настройки',
    'file.open': 'Открыть файл настроек',
    'file.saveSettings': 'Сохранить файл настроек',
    'file.read': 'Прочитать снова',
    'file.showFile': 'Показать открытый файл',
    'file.writing': 'Резервные копии и запись в контроллер',
    'file.backups': 'Резервные копии и запись в контроллер',
    'file.live': 'Текущие данные',
    'file.saveLive': 'Сохранить текущие данные (CSV)',
    'file.clearLive': 'Очистить текущие данные',
    'file.liveCleared': 'Текущие данные очищены',
    'file.report': 'Отчёт о проблеме',
    'file.saveReport': 'Сохранить отчёт о проблеме',
    'file.eraseReport': 'Стереть отчёт о проблеме',
    'file.eraseReportQuestion':
        'Стереть отчёт о проблеме? Повторить проблему может быть трудно. Отменить это нельзя.',
    'file.reportErased': 'Отчёт о проблеме стёрт',
    'file.saved': 'Файл {name} сохранён в загрузки',
    'file.without': 'Нет в файле, потому что нельзя применить: {fields}.',
    'source.none': 'Пока нет настроек, которые можно сохранить.',
    'source.file': 'Сейчас показано: файл {name}, а не контроллер.',

    // Problems. The code of the problem is added to these.
    'problem.unknown': 'Что-то пошло не так. Подробности:',
    'problem.alreadyConnected':
        'Другое соединение ещё открыто. Сначала отключите его.',
    'problem.notPaired':
        'Адаптер ещё не знает это устройство. Удерживайте его большую кнопку 3 секунды, пока он не замигает голубым, начните снова в течение 60 секунд и разрешите сопряжение.',
    'problem.notListening':
        'Адаптер не подтверждает, что он только слушает, поэтому ничего не записывается. Отсоедините его от транспортного средства.',
    'problem.usbNotSilent':
        'Этот USB-адаптер не умеет только слушать, поэтому он не используется. Возможно, его прошивка слишком старая.',
    'problem.usbSetup':
        'USB-адаптер не принял настройки. Подключите его заново и повторите попытку.',
    'problem.rideFileSize': 'Этот файл слишком большой для поездки.',
    'problem.disconnected': 'Связь с контроллером закончилась.',
    'problem.writeOffline': 'Нет связи с контроллером.',
    'problem.writeNoRead':
        'Контроллер не отправил свои настройки. Проверьте связь и повторите попытку.',
    'problem.writeNoLive':
        'Контроллер не сообщил, стоит ли мотор. Повторите попытку.',
    'problem.writeMotor':
        'Мотор вращается. Подождите, пока он остановится, и не трогайте ручку газа.',
    'problem.writeSlept':
        'Это устройство спало или работало слишком медленно, поэтому Revvia остановилась. Не давайте экрану выключаться.',
    'problem.writeOtherTab':
        'Запись в контроллер выполняет другая вкладка Revvia. Перейдите в неё.',
    'problem.writeWhich':
        'Сначала укажите, тот ли это контроллер, в который выполнялась запись.',
    'problem.fileRead': 'Не удалось прочитать файл. Выберите его ещё раз.',
    'problem.fileLine':
        'Это не файл настроек. Строка {line} не является числом от -128 до 255.',
    'problem.fileUnchanged': 'Ничего не изменено.',
    'problem.readOnly': 'Это нельзя изменить.',
    'problem.notANumber': 'Введите число, дробную часть отделите точкой.',
    'problem.notAnOption': 'Выберите один из вариантов.',
    'problem.notWhole': 'Введите целое число.',
    'problem.tooManyDecimals': 'Цифр после точки: не больше {decimals}.',
    'problem.tooLow': 'Наименьшее значение: {limit}.',
    'problem.tooHigh': 'Наибольшее значение: {limit}.',

    // Tabs
    'tab.dashboard': 'Приборы',
    'tab.basic': 'Основное',
    'tab.gears': 'Передачи',
    'tab.motor': 'Мотор',
    'tab.ports': 'Порты',
    'tab.file': 'Файл',
    'tab.dangerous': 'Опасное',

    // Dashboard
    'dashboard.start': 'Запустить',
    'dashboard.pause': 'Пауза',
    'dashboard.axes': 'Показать значения осей мотора',
    'dashboard.range': 'Период графиков',
    'dashboard.all': 'Всё',
    'dashboard.period': 'Период',
    'dashboard.lastMinutes': 'Последние {minutes} мин',
    'dashboard.since': 'С {time}',
    'dashboard.highest': 'Макс.',
    'dashboard.lowest': 'Мин.',
    'dashboard.average': 'Среднее',
    'dashboard.floating': 'Среднее за 5 с',
    'dashboard.ago': '{time} назад',
    'dashboard.now': 'сейчас',
    'dashboard.lastData': 'Последние данные в {time}, не обновляются.',
    'dashboard.gear': 'Передача',
    'dashboard.status': 'Состояние',
    'chart.description':
        'График «{label}»: сейчас {last}, наименьшее {lowest}, наибольшее {highest}. Значения можно читать с помощью клавиш со стрелками.',

    // Faults that happened
    'faults.title': 'Замеченные неисправности',
    'faults.active': 'Есть сейчас, впервые замечена в {first}',
    'faults.past': 'Впервые замечена в {first}, последний раз в {last}',
    'faults.none': 'Неисправностей нет',
    'faults.noneThen': 'В то время неисправностей не было',
    'faults.clear': 'Очистить список неисправностей',

    'metric.rpm': 'Обороты мотора',
    'metric.power': 'Мощность аккумулятора',
    'metric.current': 'Ток аккумулятора',
    'metric.voltage': 'Напряжение аккумулятора',
    'metric.controllerTemp': 'Температура контроллера',
    'metric.motorTemp': 'Температура мотора',
    'metric.qCurrent': 'Ток оси Q',
    'metric.dCurrent': 'Ток оси D',
    'metric.qVoltage': 'Напряжение оси Q',
    'metric.dVoltage': 'Напряжение оси D',
    'gear.0': 'Низкая',
    'gear.1': 'Средняя',
    'gear.2': 'Высокая',
    'gear.3': 'Спорт',
    'status.0': 'Покой',
    'status.1': 'Подготовка',
    'status.2': 'Пуск',
    'status.3': 'Работа',
    'status.4': 'Остановка',
    'status.5': 'Тормоз',
    'status.6': 'Ожидание',
    'status.7': 'Неисправность',
    'flag.reverse': 'Задний ход',
    'flag.park': 'Парковка',
    'flag.brake': 'Тормоз',
    'flag.lock': 'Противоугонная блокировка',
    'flag.sideStand': 'Боковая подножка',
    'flag.regen': 'Рекуперация',

    // Faults, by bit
    'fault.0': 'Тормоз включён',
    'fault.1': 'Превышение тока (аппаратное)',
    'fault.2': 'Пониженное напряжение',
    'fault.3': 'Ошибка датчиков Холла мотора',
    'fault.4': 'Повышенное напряжение',
    'fault.5': 'Ошибка контроллера',
    'fault.6': 'Мотор заблокирован',
    'fault.7': 'Ошибка ручки газа',
    'fault.8': 'Неуправляемое вращение (разнос)',
    'fault.9':
        'Запись в память: нормально после записи в контроллер до перезапуска',
    'fault.11': 'Проверка при запуске не пройдена',
    'fault.13': 'Превышение тока (программное)',
    'fault.14': 'Отказ ручки газа',
    'fault.15': 'Ошибка датчика тока 1',
    'fault.16': 'Ошибка датчика тока 2',
    'fault.17': 'Отказ тормоза',
    'fault.19': 'Отказ драйвера',
    'fault.20': 'Короткое замыкание верхнего ключа MOSFET',
    'fault.21': 'Фазный провод не подключён',
    'fault.22': 'Короткое замыкание фазного провода',
    'fault.23': 'Отказ микросхемы контроллера',
    'fault.24': 'Сбой предзаряда',
    'fault.31': 'Уровень заряда 0',
    'fault.unknown': 'Неизвестная неисправность {bit}',

    // What to check
    'faultHelp.1':
        'Ток был намного выше допустимого. Остановитесь, выключите транспортное средство и посмотрите, нет ли повреждённых или касающихся друг друга проводов мотора.',
    'faultHelp.7':
        'Напряжение ручки газа вне допустимых пределов. Отпустите ручку газа, выключите и включите транспортное средство. Если неисправность появится снова, выключите его и осмотрите разъём ручки газа.',
    'faultHelp.8':
        'Мотор вращался, когда не должен был. Не пользуйтесь транспортным средством. Проверьте ручку газа и настройки мотора.',
    'faultHelp.15':
        'Контроллер не может измерить ток. Выключите и включите транспортное средство. Если неисправность появится снова, контроллер, возможно, нуждается в ремонте.',
    'faultHelp.16':
        'Контроллер не может измерить ток. Выключите и включите транспортное средство. Если неисправность появится снова, контроллер, возможно, нуждается в ремонте.',
    'faultHelp.17':
        'Проверьте, что концевики тормоза работают и что тормоз не включён всё время. Проверьте тормоза, прежде чем пользоваться транспортным средством.',
    'faultHelp.20':
        'Отказал силовой транзистор в контроллере, или провода мотора касаются друг друга. Выключите транспортное средство и не перемещайте его далеко. Контроллер, возможно, нуждается в ремонте.',
    'faultHelp.21':
        'У одного из трёх толстых проводов мотора нет контакта. Выключите транспортное средство и осмотрите их.',
    'faultHelp.24':
        'Контроллер не смог зарядить свои конденсаторы при включении. Выключите транспортное средство и осмотрите разъёмы аккумулятора и главного реле.',
    'faultHelp.31':
        'Аккумулятор сообщает, что он пуст. Зарядите его. Если он полный, выключите транспортное средство и осмотрите его разъёмы.',

    // Groups
    'group.battery': 'Напряжение аккумулятора',
    'group.current': 'Ток',
    'group.throttle': 'Напряжение ручки газа',
    'group.start': 'Разгон и трогание с места',
    'group.device': 'Контроллер',
    'group.gearSpeed': 'Скорость для каждой передачи',
    'group.gearCurrent': 'Ток для каждой передачи',
    'group.gearSelection': 'Переключение передач',
    'group.sportMode': 'Спортивный режим',
    'group.speedLimits': 'Ограничения скорости и круиз-контроль',
    'group.hills': 'Холмы',
    'group.walkAssist': 'Помощь при толкании',
    'group.motorProfile': 'Профиль мотора',
    'group.motorTuning': 'Подстройка мотора',
    'group.phaseProtection': 'Защита по фазному току',
    'group.temperature': 'Защита по температуре',
    'group.braking': 'Рекуперативное торможение',
    'group.speedometer': 'Спидометр',

    // Values
    'option.on': 'Вкл.',
    'option.off': 'Выкл.',
    'option.voltage.0': '48 V',
    'option.voltage.1': '60 V',
    'option.voltage.2': '72 V',
    'option.voltage.3': '84 V',
    'option.voltage.4': '96 V',
    'option.voltageLow': 'Меньшее напряжение',
    'option.voltageHigh': 'Большее напряжение',
    'option.model.5': 'EM-30S',
    'option.model.10': 'EM-50S',
    'option.model.20': 'EM-100S',
    'option.model.30': 'EM-150S',
    'option.model.40': 'EM-200S',
    'option.brand.0': 'Общая',
    'option.brand.1': 'Lvyuan',
    'option.brand.2': 'Lima',
    'option.brand.3': 'Lvjia',
    'option.brand.4': 'Lvjia-1',
    'option.brand.5': 'Guangyang',
    'option.gearButton': 'Кнопка',
    'option.gearSwitch': 'Переключатель на три положения',
    'option.gear.high': 'Высокая',
    'option.gear.mid': 'Средняя',
    'option.gear.low': 'Низкая',
    'option.motorSurface': 'Магниты на поверхности',
    'option.motorV': 'V-образный',
    'option.forward': 'Вперёд',
    'option.reverse': 'Назад',
    'option.portMode.F': 'F',
    'option.portMode.U': 'U',
    'option.portMode.D': 'D',
    'option.input': 'Вход',
    'option.output': 'Выход',
    'option.speedometerHall': 'Сигнал Холла',
    'option.speedometerOneLin': 'Однопроводной (One-Lin)',

    // Settings and what they do
    'field.voltage': 'Номинальное напряжение аккумулятора',
    'field.overvoltage': 'Предел повышенного напряжения',
    'field.softUndervoltage': 'Мягкий предел пониженного напряжения',
    'field.underVoltage': 'Предел пониженного напряжения',
    'field.undervoltageVariation':
        'Восстановление после пониженного напряжения',
    'field.voltageCalibration': 'Калибровка напряжения',
    'field.doubleVoltageDetection': 'Определение двух напряжений',
    'field.doubleVoltageDetectHigh': 'Основное из двух напряжений',
    'field.phaseCurrentMax': 'Предел фазного тока',
    'field.currentCalibration': 'Калибровка тока',
    'field.throttleLowProtect': 'Нижнее напряжение неисправности',
    'field.throttleStart': 'Начальное напряжение',
    'field.throttleEnd': 'Напряжение полного газа',
    'field.throttleHighProtect': 'Верхнее напряжение неисправности',
    'field.startingTorque': 'Начальный момент',
    'field.torqueSmoothingFactor': 'Момент зацепления',
    'field.rateOfRise': 'Скорость нарастания',
    'field.rateOfDecline': 'Скорость спада',
    'field.softStart': 'Плавный старт',
    'field.softStartGrade': 'Уровень плавного старта',
    'field.secureBoot': 'Безопасный старт',
    'field.model': 'Модель',
    'field.brand': 'Марка',
    'field.softwareVersion': 'Версия прошивки',
    'field.hardwareVersion': 'Версия оборудования',

    'field.maxRpmGear1': 'Скорость низкой передачи',
    'field.maxRpmGear2': 'Скорость средней передачи',
    'field.maxRpmGear3': 'Скорость высокой передачи',
    'field.gear1AmpMax': 'Ток низкой передачи',
    'field.gear2AmpMax': 'Ток средней передачи',
    'field.gearChangingSwitch': 'Управление передачами',
    'field.defaultGear': 'Передача при включении',
    'field.sportCurrentLimit': 'Предел тока в спортивном режиме',
    'field.fluxWeakening': 'Ослабление поля в спортивном режиме',
    'field.sportModeTimeLimit': 'Время спортивного режима ограничено',
    'field.sportModeDuration': 'Длительность спортивного режима',
    'field.sportModeRecoveryTime': 'Время восстановления спортивного режима',
    'field.speedLimiter': 'Ограничитель скорости',
    'field.speedLimit': 'Ограниченная скорость',
    'field.reverseSpeedMax': 'Скорость заднего хода',
    'field.cruiseControl': 'Круиз-контроль',
    'field.hillDescentControlHDC': 'Контроль скорости на спуске (HDC)',
    'field.hillDescentControlSpeed': 'Скорость на спуске',
    'field.hillHoldControlHHC': 'Удержание на подъёме (HHC)',
    'field.movingVehicleBooster': 'Помощь при толкании',
    'field.movingVehicleBoosterSpeed': 'Скорость помощи при толкании',
    'field.movingVehicleBoosterTorque': 'Момент помощи при толкании',

    'field.motorVType': 'Тип мотора',
    'field.polePairs': 'Пары полюсов',
    'field.hallShiftAngle': 'Угол датчиков Холла',
    'field.exchangeHallYellowBlue':
        'Поменять местами жёлтый и синий провода Холла',
    'field.exchangePhaseBlueGreen':
        'Поменять местами синий и зелёный фазные провода',
    'field.motorRotationReversed': 'Направление мотора',
    'field.fluxCompensation': 'Компенсация ослабления поля',
    'field.overModulation': 'Перемодуляция (KD)',
    'field.damping': 'Демпфирование',
    'field.startPhaseCurrent': 'Пусковой фазный ток',
    'field.phaseLimitCurrent': 'Сниженный фазный ток',
    'field.phaseLimitTime': 'Время защиты',
    'field.motorHighTemp': 'Мотор: начать снижать мощность',
    'field.controllerTempLimit': 'Контроллер: начать снижать мощность',
    'field.regenerativeBrakingEBS': 'Рекуперативное торможение (EBS)',
    'field.lowBrake': 'Тормоз по низкому уровню',
    'field.speedometerOutputOneLin': 'Сигнал спидометра',
    'field.speedometerAdjustment': 'Поправка спидометра',

    // Ports
    'portPart.Fud': 'Вариант',
    'portPart.Io': 'Направление',
    'portPart.La': 'Другой активный уровень',
    'portPart.Program': 'Функция',
    'portPart.Sw': 'Без фиксации',
    'portPartOriginal.Fud': 'Page 5, F/U/D',
    'portPartOriginal.Io': 'Page 5, IO',
    'portPartOriginal.La': 'Page 5, LA',
    'portPartOriginal.Program': 'Page 5, {number}: {name}',
    'portPartOriginal.Sw': 'Page 5, SW',
    'ports.activeLevel': 'другой активный уровень (LA)',
    'ports.input': 'Вход',
    'ports.momentary': 'без фиксации (SW)',
    'ports.output': 'Выход (IO)',
    'ports.unknown': 'Неизвестная функция ({number})',
    'ports.unknownGroup': 'Неизвестные функции',
    'ports.variant': 'вариант {mode}',
    'portFunction.0': 'Не используется',
    'portFunction.1': 'Переключатель низкой скорости',
    'portFunction.2': 'Лампа низкой передачи',
    'portFunction.3': 'Лампа средней передачи',
    'portFunction.4': 'Лампа высокой передачи',
    'portFunction.5': 'Переключатель высокой скорости',
    'portFunction.6': 'Кнопка передач',
    'portFunction.7': 'Противоугонная система',
    'portFunction.8': 'Аварийный ход',
    'portFunction.9': 'Задний ход',
    'portFunction.10': 'Однопроводной дисплей',
    'portFunction.11': 'Боковая подножка',
    'portFunction.12': 'Выход спидометра Холла',
    'portFunction.13': 'Плавный старт',
    'portFunction.14': 'Кнопка круиз-контроля',
    'portFunction.15': 'Тормоз, активный высокий уровень',
    'portFunction.16': 'Парковка',
    'portFunction.17': 'Спортивный режим',
    'portFunction.19':
        'Аварийная остановка (в некоторых версиях безопасный старт)',
    'portFunction.23': 'Ограничитель скорости',
    'portFunction.24': 'Электронное торможение вкл. или выкл.',
    'portFunction.25': 'Круиз-контроль и аварийный ход',
    'portFunction.26': 'Передачи и аварийный ход',
    'portFunction.27': 'Тормоз, активный низкий уровень',
    'portFunction.29': 'Парковка и аварийный ход',
    'portFunction.30': 'Задний ход, пока кнопка нажата',
    'portFunction.31': 'Контроль скорости на спуске выключен',
    'portFunction.32': 'Выбор напряжения',
    'portFunction.33': 'Автоматический круиз-контроль',
    'portFunction.34': 'Кнопка движения вперёд',
    'portFunction.35': 'Кнопка заднего хода',
    'portFunction.36': 'Управление электронным тормозом',
    'portFunction.37': 'Датчик температуры мотора KTY83-122',
    'portFunction.38': 'Предзаряд',
    'portFunction.39': 'Главное реле',
    'portFunction.46': 'Две передачи',
    'portFunction.47': 'Четыре передачи',
    'portFunction.49': 'Разрешение ручки газа',
    'portFunction.50': 'Разрешение движения накатом',
    'portFunction.51': 'Датчик температуры мотора KTY84-150',
    'portFunction.52': 'Датчик температуры мотора MF52-103 (B3380)',
    'portFunction.53': 'Передача выше',
    'portFunction.54': 'Передача ниже',
    'portFunction.55': 'Парковка, может включаться или выключаться сама',
    'portFunction.56': 'Свинцовый или литиевый аккумулятор',
    'portFunction.58': 'Круиз-контроль и задний ход',
    'portFunction.60': 'Датчик сиденья',
    'portFunction.61': 'Вентилятор',
    'portFunction.65': 'Противобуксовочная система выключена',
    // Only names in the original software say what these do, except for
    // self-learning, which has a manual. Some versions have them in Chinese,
    // and those don't always agree with the others.
    'portFunction.21': 'Самообучение, мотор может вращаться',
    'portFunction.40': 'Тормоз, активный высокий уровень (плюс)',
    'portFunction.41': 'Тормоз, активный низкий уровень (плюс)',
    'portFunction.42': 'Направление мотора (+180° в некоторых версиях)',
    'portFunction.44': 'Направление мотора (120, или 120N в некоторых версиях)',
    'portFunction.45': 'Направление мотора (60, или 120P в некоторых версиях)',
    'portFunction.57': 'Определение удержания на парковке (park hold)',
    'portFunction.63': 'Ручка газа через CAN',
    'portFunction.64': 'Парковка, задний ход, круиз-контроль и аварийный ход',
    'portFunction.66': 'Парковка, задний ход, передачи и аварийный ход',
    'portFunction.67': 'Блокировка ключом',
    // It isn't known what these do. The number is the one in the original
    // software, which counts from 1. Its name is shown below this.
    'portFunction.18': 'Неизвестная функция (19)',
    'portFunction.20': 'Неизвестная функция (21)',
    'portFunction.22': 'Неизвестная функция (23)',
    'portFunction.28': 'Неизвестная функция (29)',
    'portFunction.43': 'Неизвестная функция (44)',
    'portFunction.48': 'Неизвестная функция (49)',
    'portFunction.59': 'Неизвестная функция (60)',
    'portFunction.62': 'Неизвестная функция (63)',
    'portFunction.70': 'Неизвестная функция (71)',
    'portFunction.71': 'Неизвестная функция (72)',
    'portFunction.72': 'Неизвестная функция (73)',
    'portFunction.73': 'Неизвестная функция (74)',
    'portFunction.74': 'Неизвестная функция (75)',
    'portFunction.118': 'Неизвестная функция (119)',
    'portFunction.119': 'Неизвестная функция (120)',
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
    'dangerous.canId': 'CAN ID',
    'dangerous.canIdNone':
        'Ни один порт его не выбирает, поэтому, скорее всего, используется стандартный (A).',
    'dangerous.canIdPort': 'выбран портом {name}',
    'dangerous.remote': 'Дистанционное управление',
    'dangerous.firmware': 'Загрузка прошивки',
    'dangerous.unavailable': 'Пока нельзя использовать',
};
