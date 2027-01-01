import { html } from 'fudgel';
import type { LanguageData } from '../../i18n/languages';
import { arAdapter } from './adapter';
import { arCapture } from './capture';
import { arController } from './controller';
import { arRide } from './ride';

export { terms } from './terms';

// The Arabic texts of en-us.ts, in the same order
export const strings: LanguageData = {
    ...arAdapter,
    ...arCapture,
    ...arController,
    ...arRide,

    // About page
    'about.build': 'بُني في {date} باستخدام Node.js {node} ({system})',
    'about.changes': 'التغييرات في هذا الإصدار',
    'about.copied': 'تم نسخ الإصدار',
    'about.copy': 'نسخ الإصدار',
    'about.html': html`
        <p>
            تطبيق مجاني ومفتوح المصدر لوحدات التحكم في المحركات من Votol. يعمل
            بدون إنترنت بعد تحميله. يمكن أن تجعل الإعدادات الخاطئة المركبة خطِرة
            أو أن تتلفها.
        </p>
        <p>
            الاقتراحات والبلاغات عن الأخطاء:
            <a href="https://github.com/Revvia/revvia.github.io/">GitHub</a> أو
            <a href="mailto:fidian@rumkin.com">رسالة إلى المطوّر</a>.
        </p>
    `,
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
    'connect.bluetoothUnsupported': 'لا يدعم هذا المتصفح بلوتوث.',
    'connect.cable': 'محوّل USB',
    'connect.cableUnsupported': 'لا يستطيع هذا المتصفح استخدام محوّلات USB.',
    'connect.choose': 'اختر محوّلك من القائمة.',
    'connect.iphone':
        'يمكن لتطبيق إضافي أن يضيف بلوتوث إلى iPhone أو iPad. وقد يستطيع قراءة ما يرسله Revvia وتغييره.',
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
    'language.helpHtml': html`
        <p>
            كل اللغات ما عدا الإنجليزية مترجمة آليًا، ولم يراجعها متحدث أصلي. إذا
            ساورك شك، فقارن بالنص الإنجليزي. يُرجى الإبلاغ عن الأخطاء على
            <a href="https://github.com/Revvia/revvia.github.io/issues"
                >GitHub</a
            >
            أو <a href="mailto:fidian@rumkin.com">إلى المطوّر</a>.
        </p>
    `,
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
    'settings.afterWriting': 'بعد كتابة الإعدادات',
    'settings.afterWriting.ask': 'دعني أقرر',
    'settings.afterWriting.restart': 'إعادة التشغيل والفحص',
    'settings.afterWritingHelp':
        'تبيّن إعادة التشغيل هل احتفظت وحدة التحكم بالإعدادات. بعد بعض عمليات الكتابة، يجب عليك دائمًا إطفاء المركبة وتشغيلها بنفسك.',

    // Settings
    'settings.colors': 'الألوان',
    'settings.colors.dark': 'داكن',
    'settings.colors.light': 'فاتح',
    'settings.colors.system': 'تلقائي',
    'settings.restartProof': 'طلب إثبات إعادة التشغيل',
    'settings.restartProofHelp':
        'بعض وحدات التحكم لا تُظهر أبدًا أنه أُعيد تشغيلها. عندما يكون هذا معطّلًا، تكفي الإعدادات المتطابقة، حتى لو كان من المحتمل أن وحدة التحكم لم تخزّنها.',
    'settings.speed': 'السرعة والمسافة',
    'settings.temperature': 'درجة الحرارة',
    'settings.temperatureHelp': 'تستخدم ملفات الإعدادات دائمًا ‎°C.',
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
    'updatePwa.waiting.firmware': 'ينتظر التحديث حتى يُحمَّل البرنامج الثابت.',
    'updatePwa.waiting.installing': 'ينتظر التحديث حتى يُثبَّت البرنامج الثابت.',
    'updatePwa.waiting.recording': 'ينتظر التحديث حتى ينتهي التسجيل.',
    'updatePwa.waiting.writing': 'ينتظر التحديث حتى تُكتب الإعدادات.',

    // Welcome page
    'welcome.accept': 'أوافق على هذه الشروط',
    'welcome.acceptUnsupported': 'أوافق، والمتابعة بدون اتصال',
    'welcome.moreHtml': html` <p>Revvia ليس برعاية Votol ولا معتمدًا منها.</p> `,
    'welcome.summary':
        'البيانات المباشرة وإعدادات وحدات التحكم في المحركات من Votol. لا يُكتب شيء إلى وحدة التحكم إلا إذا أكدته. يمكن أن تجعل الإعدادات الخاطئة المركبة خطِرة أو أن تتلفها.',
    'welcome.terms': 'شروط الاستخدام',
    // Above the terms in other languages
    'welcome.termsEnglish': 'الشروط متاحة بالإنجليزية فقط في الوقت الحالي.',
    'welcome.termsOriginal': 'هذا هو النص الإنجليزي، وهو الذي يسري.',
    'welcome.termsShowEnglish': 'عرض الشروط بالإنجليزية',
    'welcome.termsShowTranslation': 'عرض الترجمة',
    'welcome.termsTranslated':
        'هذه ترجمة أُعدت بمساعدة آلية. إذا اختلفت عن النص الإنجليزي، فالنص الإنجليزي هو الذي يسري.',
    'welcome.title': 'مرحبًا بك في Revvia',
    'welcome.unsupported':
        'لا يستطيع هذا المتصفح الاتصال بوحدة تحكم. استخدم Chrome أو Edge على حاسوب، أو Chrome على Android. لا يزال بإمكانك فتح ملف إعدادات هنا.',
};
