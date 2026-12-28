import type { LanguageData } from '../../i18n/languages';
import { arCapture } from './capture';
import { arController } from './controller';
import { arRide } from './ride';

export { terms } from './terms';

// The Arabic texts of en-us.ts, in the same order
export const strings: LanguageData = {
    ...arCapture,
    ...arController,
    ...arRide,

    // About page
    'about.build': 'بُني في {date} باستخدام Node.js {node} ({system})',
    'about.changes': 'التغييرات في هذا الإصدار',
    'about.copied': 'تم نسخ الإصدار',
    'about.copy': 'نسخ الإصدار',
    'about.notCopied': 'لا يسمح المتصفح بالنسخ',
    'about.title': 'حول التطبيق',
    'about.version': 'الإصدار {version}',

    // Application-related and global strings
    'app.pageTitle': '{page} - Revvia',
    'app.subtitle': ' - إعدادات وحدة تحكم Votol وبياناتها المباشرة',
    'app.title': 'Revvia',

    // Connection page
    'connect.bluetooth': 'محوّل بلوتوث',
    // Only on iPhones and iPads, when the browser has no Bluetooth
    'connect.otherCable': 'تجربة طريقة USB الأخرى',
    'connect.show': 'عرض الإعدادات والبيانات المباشرة',
    'connect.title': 'الاتصال',

    // Install
    'installPwa.action': 'تثبيت',
    'installPwa.message': 'التثبيت على الشاشة الرئيسية',

    // Choosing a language. The languages have their own names.
    'language.auto': 'مثل المتصفح ({name})',
    'language.failed':
        'تعذّر تحميل هذه اللغة. تحقق من الاتصال بالإنترنت وحاول مرة أخرى.',
    'language.loading': 'يجري تحميل اللغة ...',
    'language.title': 'اللغة',

    // Menu - Navigation between pages
    'menu.about': 'حول التطبيق',
    'menu.capture': 'الالتقاط',
    'menu.connect': 'الاتصال',
    'menu.controller': 'وحدة التحكم',
    'menu.ride': 'الرحلة',
    'menu.settings': 'إعدادات التطبيق',
    'menu.title': 'القائمة',

    // Settings
    'settings.colors': 'الألوان',
    'settings.colors.dark': 'داكن',
    'settings.colors.light': 'فاتح',
    'settings.colors.system': 'تلقائي',
    'settings.speed': 'السرعة والمسافة',
    'settings.temperature': 'درجة الحرارة',
    'settings.title': 'إعدادات التطبيق',

    // Services
    'service.wakeLock.released': 'يُسمح بانطفاء الشاشة',
    'service.wakeLock.obtained': 'إبقاء الشاشة مضاءة',

    // Update
    'updatePwa.message': 'يتوفر تحديث!',
    'updatePwa.reload': 'إعادة التحميل الآن',
    'updatePwa.skip': 'عند التشغيل التالي',
    'updatePwa.waiting.edits':
        'ينتظر التحديث إلى ألا تبقى أي إعدادات تم تغييرها.',
    'updatePwa.waiting.recording': 'ينتظر التحديث حتى ينتهي التسجيل.',

    // Welcome page
    'welcome.accept': 'أوافق على هذه الشروط',
    'welcome.acceptUnsupported': 'أوافق، والمتابعة بدون اتصال',
    'welcome.terms': 'شروط الاستخدام',
    // Above the terms in other languages
    'welcome.termsEnglish': 'الشروط متاحة بالإنجليزية فقط في الوقت الحالي.',
    'welcome.termsOriginal': 'هذا هو النص الإنجليزي، وهو الذي يسري.',
    'welcome.termsShowEnglish': 'عرض الشروط بالإنجليزية',
    'welcome.termsShowTranslation': 'عرض الترجمة',
    'welcome.termsTranslated':
        'هذه ترجمة أُعدت بمساعدة آلية. إذا اختلفت عن النص الإنجليزي، فالنص الإنجليزي هو الذي يسري.',
    'welcome.title': 'مرحبًا بك في Revvia',
};
