import { html } from 'fudgel';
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
    'about.html': html`
        <p>
            Revvia تطبيق مجاني ومفتوح المصدر يعرض ويغيّر إعدادات وحدات التحكم في
            المحركات من Votol، ويعرض بياناتها المباشرة. توجد هذه الوحدات في
            الدراجات النارية والسكوترات وسيارات الكارتينغ وغيرها من المركبات
            الكهربائية، مثل Sondors Metacycle. تبقى التغييرات على الشاشة إلى أن
            تحفظها كملف أو تكتبها إلى وحدة التحكم. يمكن أن تجعل الإعدادات
            الخاطئة المركبة خطِرة أو أن تتلفها. يمكن استخدامه مع تثبيته أو بدونه.
            وبعد تحميله، يعمل أيضًا بدون إنترنت.
        </p>
        <p>
            هل لديك اقتراح أو بلاغ عن خطأ أو طريقة أخرى لتحسين هذا البرنامج؟
            انتقل إلى صفحة المشروع على
            <a href="https://github.com/Revvia/revvia.github.io/">GitHub</a>
            وأنشئ بلاغًا (issue). يمكنك أيضًا التواصل مع المطوّر مباشرة
            <a href="mailto:fidian@rumkin.com">عبر البريد الإلكتروني</a>.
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
    'connect.bluetoothUnsupported':
        'لا يدعم هذا المتصفح بلوتوث. استخدم Chrome على Android، أو Chrome أو Edge على حاسوب.',
    'connect.cable': 'كابل USB',
    'connect.cableUnsupported':
        'لا يستطيع هذا المتصفح استخدام كابلات USB. استخدم Chrome على Android، أو Chrome أو Edge على حاسوب.',
    'connect.choose': 'إذا عرض المتصفح قائمة، فاختر محوّلك منها.',
    'connect.general':
        'وصّل محوّلًا بوحدة التحكم، وشغّل المركبة، ثم اختر. كابل USB مخصص لناقل CAN أو للموصّل التسلسلي، بحسب الكابل. يحتاج الهاتف المزوّد بمنفذ USB-C إلى محوّل من USB-C إلى USB-A ‏(OTG) من أجل الكابل. محوّل بلوتوث مخصص فقط للمركبات التي يمكنك فيها الوصول إلى الموصّل التسلسلي لوحدة التحكم.',
    // Only on iPhones and iPads, when the browser has no Bluetooth
    'connect.iphoneHtml': html`
        <p>
            على iPhone أو iPad، يمكن لأحد هذين التطبيقين أن يضيف بلوتوث. لا تعمل
            هناك إلا محوّلات بلوتوث، وليس كابل USB. لم يجرّب أحد Revvia مع هذين
            التطبيقين بعد. يُرجى الإبلاغ على
            <a href="https://github.com/Revvia/revvia.github.io/issues"
                >GitHub</a
            >
            كيف سارت التجربة.
        </p>
        <ul>
            <li>
                <a href="https://apps.apple.com/us/app/id1492822055">Bluefy</a>،
                متصفح مستقل، مجاني في App Store: تسمح له سياسة الخصوصية الخاصة
                به بجمع معرّفات الأجهزة وبيانات الاستخدام وأسماء نطاقات المواقع
                الإلكترونية. وبما أنه متصفح مستقل، فهو لا يرى إلا ما تفتحه فيه.
            </li>
            <li>
                <a href="https://apps.apple.com/us/app/id6761301368">beacio</a>،
                إضافة لمتصفح Safari، مجانية في App Store: تُخبر الشركة المصنّعة
                لها بالمواقع الإلكترونية التي تستخدم بلوتوث، مع عنوان IP الخاص
                بك ومعرّف، ولا يمكنك إيقاف ذلك. اسمح بها لـ Revvia فقط، وليس لكل
                موقع إلكتروني.
            </li>
        </ul>
        <p>
            كلاهما من شركتين أخريين. ويمكنهما قراءة ما يخزّنه Revvia وتغيير ما
            يرسله. الإعدادات والرحلات المخزّنة في متصفح ليست موجودة في الآخر. جرّب
            قراءة الإعدادات قبل أن تكتب أي إعدادات.
        </p>
    `,
    'connect.metacycle':
        'Sondors Metacycle: استخدم كابل USB الأزرق الذي عليه حلقة من شريط أسود (CAN). يوصَّل قابسه الأزرق بهاتفك أو حاسوبك. وتحتاج أسلاكه إلى قابس USB ثانٍ للمنفذ الموجود في حجرة التخزين، انظر أدناه. لا يعمل محوّل بلوتوث المعتاد على ذلك المنفذ.',
    'connect.otherCable': 'تجربة طريقة USB الأخرى',
    'connect.otherCableHelp':
        'لدى المتصفح طريقتان لاستخدام كابلات USB. الطريقة التي تعمل تعتمد على الكابل والجهاز.',
    'connect.show': 'عرض الإعدادات والبيانات المباشرة',
    'connect.title': 'الاتصال',
    'connect.wiring': 'كيف أوصّل المحوّل؟',
    'connect.wiringBluetooth': 'لماذا لا يعمل محوّل بلوتوث المعتاد',
    'connect.wiringGuides':
        'الصفحتان موجودتان على موقع Metacyclopedia. في منفذ USB ناقل CAN، أما محوّل بلوتوث المعتاد ففيه اتصال تسلسلي فقط.',
    'connect.wiringCable': 'كيف توصّل أسلاك كابل USB الأزرق',
    'connect.wiringHelp':
        'يناسب الكابل أو المحوّل إما ناقل CAN أو الموصّل التسلسلي لوحدة التحكم، وليس كليهما. مكانهما يختلف حسب المركبة، لذلك انظر إلى مخطط أسلاكها. أحيانًا يناسب القابس، وأحيانًا تحتاج إلى صنع كابل.',
    'connect.wiringMetacycle':
        'يوجد منفذ USB في حجرة التخزين، حيث يمكنك شحن هاتف. القابس الأزرق للكابل الذي عليه حلقة من شريط أسود لا يُدخَل هناك، بل يوصَّل بهاتفك أو حاسوبك. يحتاج المنفذ إلى قابس ثانٍ، من كابل بيانات USB له قابس USB-A: اقطع طرفه الآخر، ووصّل فقط سلكي البيانات فيه بالكابل الأزرق كما في الدليل أدناه. أبقِ السلكين الأحمر والأسود متباعدين ومعزولين. لا تُدخل هذا القابس الثاني إلا في منفذ USB في Metacycle، ولا تُدخله أبدًا في حاسوب أو هاتف أو شاحن.',
    'connect.wiringPort':
        'لا يمكن أن يعمل ذلك عندما يصل سلكان فقط إلى منفذ USB في Metacycle، لأنهما مخصصان للطاقة. يلزم وجود أربعة أسلاك.',
    'connect.wiringSafety':
        'أطفئ المركبة أولًا، واصنع الكابلات وهي غير موصولة بأي شيء. الأسلاك والقوابس الأخرى في المركبة فيها جهد خطير: من 48 إلى 96 V، وأكثر مع بطارية ممتلئة، وأيضًا عندما تكون المركبة مطفأة. لا تلمسها ولا تفصلها.',
    'connect.wiringTitle': 'Sondors Metacycle',
    'connect.which': 'أي محوّل لدي؟',
    'adapter.bluetooth': 'محوّل بلوتوث',
    'adapter.bluetoothAlt': 'علبة صغيرة لها قابس',
    'adapter.bluetoothHtml': html`
        <p>العلبة سوداء أو بيضاء. استخدم "محوّل بلوتوث".</p>
        <p>
            يوصَّل بالموصّل التسلسلي لوحدة التحكم وليس فيه ناقل CAN. لذلك لا يعمل
            على منفذ USB في Sondors Metacycle.
        </p>
    `,
    'adapter.can': 'كابل من USB إلى CAN',
    'adapter.canAlt': 'قابس USB أزرق عليه شريط أسود وله كابل',
    'adapter.canHtml': html`
        <p>أزرق شبه شفاف عليه حلقة من شريط كهربائي أسود. استخدم "كابل USB".</p>
        <p>
            تم التأكد من عمله مع EM200-2SP. ويُفترض أن يعمل مع EM50-4 وEM80GTSP
            (مع CAN) وEM100SP وEM150-2SP وEM260SP وSV120 (مع CAN).
        </p>
    `,
    'adapter.blue': 'كابل أزرق من USB إلى تسلسلي، بدون شريط',
    'adapter.blueAlt': 'قابس USB أزرق له كابل',
    'adapter.blueHtml': html`
        <p>غير مدعوم بعد، لكن يمكنك تجربة "كابل USB". ليس فيه ناقل CAN.</p>
        <p>
            مخصص لـ EM25P وEM30SP وEM50SP LIN وEM50-4 (بدون CAN) وEM50-6
            وEM80GTSP (بدون CAN) وSV120 (بدون CAN).
        </p>
    `,
    'adapter.black': 'كابل أقدم، مغطى بشريط أسود',
    'adapter.blackAlt': 'قابس USB مغطى بشريط أسود وله كابل',
    'adapter.blackHtml': html`
        <p>
            غير مدعوم بعد، لكن يمكنك تجربة "كابل USB". يُفترض أن يكون فيه ناقل
            CAN.
        </p>
        <p>
            مخصص لـ EM50 (EM50S) وEM100 (EM100S) وEM100-4P وEM150 (EM150SP)
            وEM200 (EM200SP).
        </p>
    `,

    // Install
    'installPwa.action': 'تثبيت',
    'installPwa.message': 'التثبيت على الشاشة الرئيسية',

    // Choosing a language. The languages have their own names.
    'language.auto': 'مثل المتصفح ({name})',
    'language.failed':
        'تعذّر تحميل هذه اللغة. تحقق من الاتصال بالإنترنت وحاول مرة أخرى.',
    'language.helpHtml': html`
        <p>
            تُرجمت كل اللغات ما عدا الإنجليزية بمساعدة آلية، ولم يراجعها بعد أي
            متحدث أصلي. إذا ساورك شك، فقارن بالنص الإنجليزي. يُرجى الإبلاغ عن
            الأخطاء على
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

    // Settings
    'settings.colors': 'الألوان',
    'settings.colors.dark': 'داكن',
    'settings.colors.light': 'فاتح',
    'settings.colors.system': 'تلقائي',
    'settings.colorsHelp':
        'الخيار "تلقائي" يتبع الهاتف أو الحاسوب. والخيار "فاتح" أسهل للقراءة في ضوء الشمس.',
    'settings.speed': 'السرعة والمسافة',
    'settings.speedHelp':
        'لسرعة GPS والرحلات، إما km وm وkg، أو الأميال والأقدام والأرطال.',
    'settings.temperature': 'درجة الحرارة',
    'settings.temperatureHelp':
        'للبيانات المباشرة والرسوم البيانية والحدود والبيانات المباشرة المحفوظة. تبقى ملفات الإعدادات دائمًا بوحدة ‎°C، كما في البرنامج الأصلي.',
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
    'updatePwa.waiting.writing':
        'ينتظر التحديث حتى تُكتب الإعدادات إلى وحدة التحكم.',

    // Welcome page
    'welcome.accept': 'أوافق على هذه الشروط',
    'welcome.acceptUnsupported': 'أوافق، والمتابعة بدون اتصال',
    'welcome.moreHtml': html`
        <p>
            Revvia ليس برعاية Votol ولا معتمدًا منها. يُرجى إرسال البلاغات عن
            الأخطاء والاقتراحات إلى
            <a href="https://github.com/Revvia/revvia.github.io/"
                >صفحة GitHub</a
            >
            أو إلى <a href="mailto:fidian@rumkin.com">المطوّر</a>.
        </p>
    `,
    'welcome.summary':
        'يعرض ويغيّر إعدادات وحدة التحكم في المحرك من Votol في مركبتك الكهربائية، مثل دراجة نارية أو سكوتر أو سيارة كارتينغ. ويعرض أيضًا البيانات المباشرة. يمكنك حفظ الإعدادات كملف، أو كتابتها إلى وحدة التحكم. لا يكتب التطبيق أي شيء أبدًا إلا إذا طلبت ذلك وأكدته. يمكن أن تجعل الإعدادات الخاطئة المركبة خطِرة أو أن تتلفها.',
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
        'لا يدعم هذا المتصفح USB ولا بلوتوث لصفحات الويب، لذلك لا يستطيع الاتصال بوحدة تحكم. لا يزال بإمكانك فتح ملف إعدادات وقراءة ما تفعله الإعدادات. للاتصال، استخدم Chrome على Android، أو Chrome أو Edge على حاسوب.',
};
