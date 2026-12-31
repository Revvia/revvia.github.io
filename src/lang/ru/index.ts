import { html } from 'fudgel';
import type { LanguageData } from '../../i18n/languages';
import { ruAdapter } from './adapter';
import { ruCapture } from './capture';
import { ruController } from './controller';
import { ruRide } from './ride';

export { terms } from './terms';

// The Russian texts of en-us.ts, in the same order
export const strings: LanguageData = {
    ...ruAdapter,
    ...ruCapture,
    ...ruController,
    ...ruRide,

    // About page
    'about.build': 'Сборка {date}, Node.js {node} ({system})',
    'about.changes': 'Изменения в этой версии',
    'about.copied': 'Версия скопирована',
    'about.copy': 'Скопировать версию',
    'about.html': html`
        <p>
            Бесплатное приложение с открытым исходным кодом для контроллеров
            моторов Votol. После загрузки работает без интернета. Неправильные
            настройки могут сделать транспортное средство опасным или повредить
            его.
        </p>
        <p>
            Предложения и сообщения об ошибках:
            <a href="https://github.com/Revvia/revvia.github.io/">GitHub</a> или
            <a href="mailto:fidian@rumkin.com">письмо автору</a>.
        </p>
    `,
    'about.notCopied': 'Браузер не разрешает копирование',
    'about.title': 'О программе',
    'about.version': 'Версия {version}',

    // Application-related and global strings
    'app.pageTitle': '{page} - Revvia',
    'app.subtitle': ' - настройки и текущие данные контроллеров Votol',
    'app.title': 'Revvia',

    // Connection page
    'connect.bluetooth': 'Bluetooth-адаптер',
    // Only on iPhones and iPads, when the browser has no Bluetooth
    'connect.bluetoothUnsupported': 'В этом браузере нет Bluetooth.',
    'connect.cable': 'USB-адаптер',
    'connect.cableUnsupported':
        'Этот браузер не может использовать USB-адаптеры.',
    'connect.choose': 'Выберите в списке свой адаптер.',
    'connect.iphone':
        'Дополнительное приложение может добавить Bluetooth на iPhone или iPad. Оно могло бы читать и изменять то, что отправляет Revvia.',
    'connect.otherCable': 'Попробовать другой способ USB',
    'connect.show': 'Показать настройки и текущие данные',
    'connect.title': 'Подключение',

    // Install
    'installPwa.action': 'Установить',
    'installPwa.message': 'Установить на главный экран',

    // Choosing a language. The languages have their own names.
    'language.auto': 'Как в браузере ({name})',
    'language.failed':
        'Не удалось загрузить этот язык. Проверьте подключение к интернету и повторите попытку.',
    'language.helpHtml': html`
        <p>
            Все языки, кроме английского, переведены машиной и не проверены
            носителем языка. Если сомневаетесь, сравните с английским текстом.
            Пожалуйста, сообщайте об ошибках на
            <a href="https://github.com/Revvia/revvia.github.io/issues"
                >GitHub</a
            >
            или <a href="mailto:fidian@rumkin.com">автору</a>.
        </p>
    `,
    'language.loading': 'Язык загружается ...',
    'language.title': 'Язык',

    // Menu - Navigation between pages
    'menu.about': 'О программе',
    'menu.capture': 'Запись CAN',
    'menu.connect': 'Подключение',
    'menu.controller': 'Контроллер',
    'menu.ride': 'Поездка',
    'menu.settings': 'Настройки приложения',
    'menu.title': 'Меню',
    'settings.afterWriting': 'После записи настроек в контроллер',
    'settings.afterWriting.ask': 'Решать мне',
    'settings.afterWriting.restart': 'Перезапустить и проверить',
    'settings.afterWritingHelp':
        'Перезапуск показывает, сохранил ли контроллер настройки. После некоторых записей в контроллер всегда нужно самостоятельно выключить и включить транспортное средство.',

    // Settings
    'settings.colors': 'Цвета',
    'settings.colors.dark': 'Тёмные',
    'settings.colors.light': 'Светлые',
    'settings.colors.system': 'Автоматически',
    'settings.restartProof': 'Требовать подтверждение перезапуска',
    'settings.restartProofHelp':
        'Некоторые контроллеры никогда не показывают, что они перезапустились. Когда это выключено, достаточно совпадения настроек, даже если контроллер, возможно, их не сохранил.',
    'settings.speed': 'Скорость и расстояние',
    'settings.temperature': 'Температура',
    'settings.temperatureHelp': 'В файлах настроек всегда °C.',
    'settings.title': 'Настройки приложения',

    // Services
    'service.wakeLock.released': 'Экран может выключаться',
    'service.wakeLock.obtained': 'Экран остаётся включённым',

    // Update
    'updatePwa.message': 'Есть обновление!',
    'updatePwa.reload': 'Загрузить сейчас',
    'updatePwa.skip': 'При следующем запуске',
    'updatePwa.waiting.edits':
        'Обновление ждёт, пока не останется изменённых настроек.',
    'updatePwa.waiting.firmware':
        'Обновление ждёт, пока прошивка не будет загружена.',
    'updatePwa.waiting.installing':
        'Обновление ждёт, пока прошивка не будет установлена.',
    'updatePwa.waiting.recording':
        'Обновление ждёт, пока не закончится запись CAN или поездки.',
    'updatePwa.waiting.writing':
        'Обновление ждёт, пока настройки не будут записаны.',

    // Welcome page
    'welcome.accept': 'Я принимаю эти условия',
    'welcome.acceptUnsupported': 'Я принимаю, продолжить без подключения',
    'welcome.moreHtml': html`
        <p>Votol не спонсирует и не одобряет Revvia.</p>
    `,
    'welcome.summary':
        'Текущие данные и настройки контроллеров моторов Votol. Без вашего подтверждения в контроллер ничего не записывается. Неправильные настройки могут сделать транспортное средство опасным или повредить его.',
    'welcome.terms': 'Условия использования',
    // Above the terms in other languages
    'welcome.termsEnglish': 'Пока условия доступны только на английском языке.',
    'welcome.termsOriginal': 'Это английский текст, действует именно он.',
    'welcome.termsShowEnglish': 'Показать условия на английском',
    'welcome.termsShowTranslation': 'Показать перевод',
    'welcome.termsTranslated':
        'Это перевод, сделанный с помощью машины. Если он отличается от английского текста, действует английский текст.',
    'welcome.title': 'Добро пожаловать в Revvia',
    'welcome.unsupported':
        'Этот браузер не может подключиться к контроллеру. Используйте Chrome или Edge на компьютере или Chrome на Android. Файл настроек здесь всё равно можно открыть.',
};
