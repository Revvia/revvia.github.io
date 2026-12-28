import { html } from 'fudgel';
import type { LanguageData } from '../../i18n/languages';

// The Arabic texts of en-us-capture.ts, in the same order
export const arCapture: LanguageData = {
    'capture.title': 'الالتقاط',
    'capture.intro':
        'يسجّل الرسائل على ناقل CAN في المركبة في ملف، لمعرفة معناها. يحتاج ذلك إلى محوّل ثانٍ يستمع. يمكن أن تكون وحدة التحكم متصلة بكابلها الخاص في الوقت نفسه، لكن ذلك غير ضروري.',
    'capture.notReport':
        'لمشكلات Revvia نفسه، استخدم بدلًا من ذلك تقرير المشكلة في علامة التبويب "الملف" في صفحة وحدة التحكم.',

    // Choices
    'capture.adapter': 'المحوّل',
    'capture.source.bluetooth': 'محوّل CAN بلوتوث',
    'capture.source.usb': 'محوّل USB CAN مع candleLight',
    'capture.source.usbSerial': 'محوّل USB CAN كمنفذ تسلسلي',
    'capture.sourceHelp.bluetooth':
        'المحوّل المصنوع منزليًا المزوّد ببرنامج Revvia Adapter، واسمه "BLE Adapter". في المرة الأولى، اضغط على زره الكبير لمدة 3 ثوانٍ حتى يومض باللون السماوي. ثم ابدأ خلال 60 ثانية واسمح بالاقتران. لا يعمل هنا محوّل بلوتوث المعتاد المخصص للموصّل التسلسلي.',
    'capture.sourceHelp.usb':
        'محوّل مزوّد ببرنامج candleLight ‏(gs_usb)، على حاسوب. إذا لم يكن محوّلك في القائمة التي يعرضها المتصفح، فأغلق القائمة واختر النوع الذي يعمل كمنفذ تسلسلي. لا يعمل هنا كابل USB الأزرق المخصص لوحدة التحكم.',
    'capture.sourceHelp.usbSerial':
        'محوّل CANable 2 يظهر كمنفذ تسلسلي، على حاسوب. البرنامج الذي يُباع به غالبًا لا يستمع فقط، بل يؤكد استلام رسائل الآخرين. إذا كان محوّلك مزوّدًا به، فسيسألك Revvia قبل أن يبدأ. أما مع برنامج CANable 2.5 فهو يستمع فقط. انظر "برنامج لمحوّل CANable 2" أدناه. إذا لم يكن محوّلك في القائمة التي يعرضها المتصفح، فأغلق القائمة واختر النوع المزوّد ببرنامج candleLight. لا يعمل هنا كابل USB الأزرق المخصص لوحدة التحكم.',
    'capture.unsupported.bluetooth':
        'لا يدعم هذا المتصفح بلوتوث. استخدم Chrome على Android، أو Chrome أو Edge على حاسوب.',
    'capture.unsupported.usb':
        'لا يستطيع هذا المتصفح استخدام أجهزة USB. استخدم Chrome أو Edge على حاسوب.',
    'capture.unsupported.usbSerial':
        'لا يستطيع هذا المتصفح استخدام المنافذ التسلسلية. استخدم Chrome أو Edge على حاسوب.',
    'capture.bitRate': 'سرعة ناقل CAN',
    'capture.kbit': '{count} kbit/s',
    'capture.bitRateHelp':
        'ابدأ بالسرعة 250. فمثلًا، يذكر مالكو Sondors Metacycle السرعة 250.',
    'capture.safety': 'قبل أن توصّله',
    'capture.safetyHtml': html`
        <ul>
            <li>
                لا توصّل المحوّل إلا والمركبة مركونة. لا توصّله ولا تُعد ضبطه أبدًا
                أثناء القيادة.
            </li>
            <li>
                أوقف مقاومة الإنهاء في المحوّل (120 أوم، وغالبًا ما تكون مفتاحًا
                صغيرًا أو وصلة قصر jumper). فللمركبة مقاومتها الخاصة.
            </li>
            <li>
                لا يرسل Revvia أبدًا أي رسائل على ناقل CAN بواسطة المحوّل. المحوّل
                يستمع فقط، مع استثناء واحد: محوّل CANable 2 المزوّد بالبرنامج الذي
                يُباع به غالبًا يؤكد أيضًا استلام رسائل الآخرين. يلاحظ Revvia ذلك
                ويسألك أولًا. يؤكد محوّل بلوتوث أنه يستمع فقط، وإلا فلا يبدأ
                Revvia. ويجب أن يذكر ذلك أيضًا أي محوّل USB آخر يعمل كمنفذ تسلسلي،
                لكن Revvia لا يستطيع فحص عتاده. أما المحوّل المزوّد ببرنامج
                candleLight فيُطلب منه دائمًا أن يستمع فقط، لكنه لا يستطيع أن يؤكد
                أنه يفعل ذلك.
            </li>
        </ul>
    `,

    // Recording
    'capture.start': 'بدء التسجيل',
    'capture.stop': 'إيقاف التسجيل',
    'capture.connecting': 'جارٍ الاتصال بالمحوّل',
    'capture.connectingHelp':
        'إذا عرض المتصفح قائمة، فاختر محوّلك منها. إذا سألك الهاتف هل تريد الاقتران، فاسمح بذلك.',
    'capture.question': 'هذا المحوّل لا يستمع فقط',
    'capture.questionHtml': html`
        <p>
            يتجاهل برنامج هذا المحوّل أمر الاستماع فقط. وهو يؤكد استلام الرسائل
            على ناقل CAN، مثل كل جهاز آخر هناك. لا يرسل أي رسائل من تلقاء نفسه،
            ولا يرسل Revvia أي رسائل بواسطته.
        </p>
        <p>
            عند سرعة خاطئة، يشوّش على ناقل CAN في المركبة. عندئذٍ يمكن أن تُبلغ
            أجزاء من المركبة عن أخطاء، أو أن تتوقف عن العمل حتى تُطفأ المركبة
            وتُشغَّل. ساعته ليست دقيقة جدًا، لذلك يمكن أن يشوّش على الرسائل أيضًا عند
            السرعة الصحيحة. ومع محوّل رديء، يمكن أن يتكرر ذلك مرة بعد مرة.
        </p>
        <p>
            إذا أظهرت المركبة خطأً، فأوقف التسجيل، وافصل المحوّل عن الحاسوب، وأطفئ
            المركبة ثم شغّلها. افصل المحوّل أيضًا إذا تعطّلت هذه الصفحة أو أُعيد
            تحميلها، أو إذا لم يعد المحوّل يستجيب. يمكن أن يبقى نشطًا على ناقل CAN
            بدون Revvia.
        </p>
        <p>
            المحوّل ليس نشطًا على ناقل CAN بعد. إذا لم تكن متأكدًا، فألغِ العملية.
            مع برنامج آخر، يستمع فقط. هذا اختياري، انظر "برنامج لمحوّل CANable 2"
            في هذه الصفحة.
        </p>
    `,
    'capture.questionParked': 'المركبة مركونة، وستبقى مركونة أثناء التسجيل.',
    'capture.questionSpeed':
        '{count} kbit/s هي السرعة الصحيحة لناقل CAN في هذه المركبة.',
    'capture.questionAgree': 'التسجيل بهذا المحوّل',
    'capture.stopping':
        'يجري جلب آخر الإطارات من المحوّل وتخزينها. قد يستغرق ذلك بضع ثوانٍ.',
    // In the bar below every page, so these are short
    'capture.bar.recording': 'تسجيل CAN جارٍ',
    'capture.bar.stopping': 'جلب آخر الإطارات',
    'capture.bar.disconnected': 'انقطع اتصال المحوّل',
    'capture.bar.errors': 'أخطاء فقط، سرعة خاطئة؟',
    'capture.bar.quiet': 'لم يُستلم شيء',
    'capture.bar.wrongSpeed':
        'لم يُستلم شيء. أوقف التسجيل إذا كانت المركبة مشغّلة',
    'capture.bar.space': 'المساحة المتبقية قليلة',
    'capture.bar.lost': 'إطارات مفقودة',
    'capture.bar.maybe': 'قد تكون إطارات مفقودة',
    'capture.bar.ended': 'انتهى التسجيل بسبب مشكلة.',
    'capture.bar.notStarted': 'لم يبدأ التسجيل.',
    'capture.bar.cutOff': 'انقطع أحد التسجيلات.',
    'capture.bar.cutOffUsb': 'انقطع أحد التسجيلات. افصل محوّل USB CAN',
    'capture.bar.show': 'عرض',
    // For screen readers
    'capture.announce.stored': 'تم تخزين التسجيل',
    'capture.announce.empty': 'لم يُستلم شيء. التسجيل فارغ.',
    'capture.announce.short': 'انتهى التسجيل بسبب مشكلة.',
    'capture.time': 'الوقت',
    'capture.frames': 'الإطارات',
    'capture.rate': 'في الثانية',
    'capture.missing': 'المفقودة',
    'capture.missingUnknown': '{count}، وربما أكثر',
    'capture.neverReceived':
        'لا يُستلم شيء. هل المركبة مشغّلة؟ هل CAN H وCAN L موصولان وغير معكوسين؟ إذا كان ذلك صحيحًا، فجرّب سرعة أخرى.',
    'capture.neverReceivedSpeed':
        'لا يُستلم شيء. هذا طبيعي ما دامت المركبة مطفأة. إذا كانت مشغّلة ولم يصل شيء بعد، فأوقف التسجيل الآن وافصل المحوّل عن الحاسوب. السرعة خاطئة على الأرجح، وعندئذٍ يشوّش هذا المحوّل على ناقل CAN. وهو لا يستطيع الإبلاغ عن ذلك. لا تجرّب به سرعات أخرى. قبل أي تسجيل آخر، تأكد من أن CAN H وCAN L موصولان وغير معكوسين.',
    'capture.nothingNow':
        'لا يُستلم شيء في هذه اللحظة. هل ما زالت المركبة مشغّلة؟ إذا كانت كذلك، فأوقف التسجيل، وأعد توصيل المحوّل والمركبة مركونة، ثم ابدأ تسجيلًا آخر.',
    'capture.busErrors':
        'لا تُستلم إلا أخطاء. السرعة خاطئة على الأرجح. أوقف التسجيل، وجرّب سرعة أخرى.',
    'capture.interrupted':
        'انقطع الاتصال بالمحوّل. تجري محاولة الاتصال مرة أخرى. اقترب، وتأكد من وصول الطاقة إلى المحوّل.',
    'capture.lowSpace':
        'المساحة المتبقية على هذا الجهاز قليلة. ينتهي التسجيل عندما يمتلئ.',
    'capture.warning.lost':
        'توجد إطارات مفقودة في هذا التسجيل، لأن المحوّل أو الاتصال كان بطيئًا جدًا.',
    'capture.warning.lostUnknown':
        'توجد إطارات مفقودة في هذا التسجيل، ولا أحد يعرف عددها.',
    'capture.warning.damaged':
        'لم يمكن قراءة بعض رسائل المحوّل، لذلك يمكن أن تكون هناك إطارات مفقودة.',
    'capture.warning.interrupted':
        'انقطع الاتصال بالمحوّل لبعض الوقت، لذلك يمكن أن تكون هناك إطارات مفقودة.',
    'capture.warning.background':
        'كانت هذه الصفحة في الخلفية لبعض الوقت، لذلك يمكن أن تكون هناك إطارات مفقودة. أبقها مفتوحة أثناء التسجيل.',

    // Marks
    'capture.mark': 'وضع علامة',
    'capture.markKey': 'Alt+M',
    'capture.marks': 'العلامات',
    'capture.marksHelp':
        'اضغط على "وضع علامة" في اللحظة التي يحدث فيها شيء ما، مثلًا عندما تضغط على الفرامل. يمكنك كتابة ما حدث لاحقًا.',
    'capture.markSet': 'العلامة {mark} في {time}',
    'capture.markTitle': 'العلامة {mark}',
    'capture.markTime': '{time} (بعد {passed} من البداية)',
    'capture.markNote': 'ملاحظة للعلامة {mark}',
    'capture.noMarks': 'لا توجد علامات بعد.',
    'capture.notePlaceholder': 'ماذا حدث؟',
    'capture.undo': 'تراجع',
    'capture.undoMark': 'تراجع عن العلامة {mark}',
    'capture.undone': 'تم التراجع',
    'capture.restore': 'استعادة',
    'capture.restoreMark': 'استعادة العلامة {mark}',

    // Guided steps
    'capture.steps': 'خطوات موجّهة',
    'capture.stepsHelp':
        'هذه الخطوات اختيارية. تضع كل خطوة علامة عند بدايتها ونهايتها.',
    'capture.step.quiet': 'دقيقة هدوء',
    'capture.stepHelp.quiet':
        'المحوّل وحده متصل، وليس كابل وحدة التحكم. المركبة مشغّلة ومركونة. لا تلمس شيئًا لمدة دقيقة. يبيّن هذا ما يُرسَل دون طلب.',
    'capture.step.actions': 'الفرامل والوضع والبطارية',
    'capture.stepHelp.actions':
        'افعل شيئًا واحدًا في كل مرة، واضغط على زره في تلك اللحظة، وانتظر بضع ثوانٍ بين كل شيء وآخر. اضغط على ذراع الفرامل لبعض الوقت. بالنسبة إلى البطارية، اكتب في الملاحظة المستوى الظاهر على شاشة المركبة.',
    'capture.quickMark.brake': 'الفرامل',
    'capture.quickMark.mode': 'تغيّر الوضع',
    'capture.quickMark.battery': 'مستوى البطارية',
    'capture.step.settings': 'قراءة الإعدادات',
    'capture.stepHelp.settings':
        'تحتاج إلى وحدة التحكم متصلة بكابلها الخاص. تقرأ الإعدادات مرة أخرى وتنتهي عند اكتمال ذلك.',
    'capture.step.live': 'البيانات المباشرة',
    'capture.stepHelp.live':
        'تحتاج إلى وحدة التحكم متصلة بكابلها الخاص. تطلب البيانات المباشرة لمدة دقيقة، حتى يمكن مقارنة القيم المعروفة برسائل CAN.',
    'capture.step.program': 'برنامج آخر',
    'capture.stepHelp.program':
        'لشيء يفعله برنامج على حاسوب، مثل تحميل البرنامج الثابت إلى وحدة التحكم. ابدأ هذه الخطوة قبل أن يبدأ ذلك مباشرة، وأنهها عندما ينتهي.',
    'capture.stepStartButton': 'بدء',
    'capture.stepEndButton': 'إنهاء',
    'capture.stepRunning': 'قيد التنفيذ',
    'capture.stepLeft': 'الثواني المتبقية: {count}',
    'capture.stepConnect': 'توصيل وحدة التحكم',
    'capture.stepDisconnect': 'فصل وحدة التحكم',
    'capture.notQuiet': 'وحدة التحكم متصلة، لذلك ليس هذا هدوءًا. افصلها أولًا.',

    // The recording that just ended
    'capture.result.stored': 'تم تخزين التسجيل: {duration}، {frames} إطار',
    'capture.result.stored#frames.one':
        'تم تخزين التسجيل: {duration}، إطار واحد ({frames})',
    'capture.result.stored#frames.two':
        'تم تخزين التسجيل: {duration}، إطاران ({frames})',
    'capture.result.stored#frames.few':
        'تم تخزين التسجيل: {duration}، {frames} إطارات',
    'capture.result.stored#frames.many':
        'تم تخزين التسجيل: {duration}، {frames} إطارًا',
    'capture.result.short':
        'انتهى التسجيل قبل الأوان. المخزّن: {duration}، {frames} إطار',
    'capture.result.short#frames.one':
        'انتهى التسجيل قبل الأوان. المخزّن: {duration}، إطار واحد ({frames})',
    'capture.result.short#frames.two':
        'انتهى التسجيل قبل الأوان. المخزّن: {duration}، إطاران ({frames})',
    'capture.result.short#frames.few':
        'انتهى التسجيل قبل الأوان. المخزّن: {duration}، {frames} إطارات',
    'capture.result.short#frames.many':
        'انتهى التسجيل قبل الأوان. المخزّن: {duration}، {frames} إطارًا',
    'capture.result.empty': 'لم يُستلم شيء، لذلك هذا التسجيل فارغ.',
    'capture.emptyHelp':
        'تأكد من أن المركبة مشغّلة وأن الأسلاك موصولة، أو جرّب سرعة أخرى.',
    'capture.emptyHelpSpeed':
        'افصل المحوّل عن الحاسوب. ثم تأكد من أن المركبة مشغّلة وأن الأسلاك موصولة. لا تجرّب سرعات أخرى بهذا المحوّل، لأنه يشوّش على ناقل CAN عند سرعة خاطئة. إذا كان شيء ما في المركبة لا يعمل الآن، فأطفئ المركبة وشغّلها.',
    'capture.notesFirst': 'اكتب أدناه ما حدث عند كل علامة، ثم احفظ الملف.',
    'capture.share':
        'تبقى التسجيلات على هذا الجهاز. لا يرفعها Revvia إلى الإنترنت. للمساعدة، احفظ الملف وأرسله إلى المطوّر (انظر "حول التطبيق").',
    'capture.another': 'تسجيل آخر',

    // Stored recordings
    'capture.recordings': 'التسجيلات على هذا الجهاز',
    'capture.noRecordings': 'لا توجد تسجيلات بعد.',
    'capture.recordingFrom': '{date}، {time}',
    'capture.recordingDetails': '{duration}، {frames} إطار، {size}',
    'capture.recordingDetails#frames.one':
        '{duration}، إطار واحد ({frames})، {size}',
    'capture.recordingDetails#frames.two':
        '{duration}، إطاران ({frames})، {size}',
    'capture.recordingDetails#frames.few':
        '{duration}، {frames} إطارات، {size}',
    'capture.recordingDetails#frames.many':
        '{duration}، {frames} إطارًا، {size}',
    'capture.megabytes': '{count} MB',
    'capture.space': 'تستخدم التسجيلات {used}. وتوجد مساحة لنحو {left} إضافية.',
    'capture.spaceUnknown': 'تستخدم التسجيلات {used}.',
    'capture.inOtherTab': 'يجري التسجيل في علامة تبويب أخرى',
    'capture.cutOff': 'النهاية مفقودة.',
    'capture.unfinished':
        'انقطع التسجيل الذي بدأ في {date}، {time}، مثلًا لأن الصفحة أُغلقت. كل ما سُجّل حتى {end} مخزّن.',
    'capture.unfinishedUsb':
        'إذا كان محوّل USB CAN ما زال موصولًا، فافصله عن الحاسوب الآن. فقد يكون بقي نشطًا على ناقل CAN بدون Revvia.',
    'capture.keep': 'الاحتفاظ به',
    'capture.save': 'حفظ الملف',
    'capture.saving': 'يجري تجهيز الملف: {percent} %',
    'capture.saveFailed': 'لم يمكن تجهيز الملف.',
    'capture.saveIncomplete':
        'تم حفظ الملف، لكن المتصفح لم يستطع قراءة كل إطارات هذا التسجيل. يذكر الملف عدد الإطارات المفقودة.',
    'capture.showMarks': 'العلامات والملاحظات',
    'capture.delete': 'حذف',
    'capture.deleteQuestion':
        'هل تريد حذف هذا التسجيل من هذا الجهاز؟ لا يمكن التراجع عن ذلك. تبقى الملفات التي حفظتها.',
    'capture.deleteDetails': '{date}، {time}، {duration}، {frames} إطار',
    'capture.deleteDetails#frames.one':
        '{date}، {time}، {duration}، إطار واحد ({frames})',
    'capture.deleteDetails#frames.two':
        '{date}، {time}، {duration}، إطاران ({frames})',
    'capture.deleteDetails#frames.few':
        '{date}، {time}، {duration}، {frames} إطارات',
    'capture.deleteDetails#frames.many':
        '{date}، {time}، {duration}، {frames} إطارًا',
    'capture.notExported': 'لم تحفظه كملف.',
    'capture.changedSinceExport': 'لم تحفظه كملف منذ آخر تغيير.',
    'capture.private':
        'قبل أن تشارك ملفًا: فيه كل ما أرسلته المركبة على ناقل CAN، وملاحظاتك. وإذا كانت وحدة التحكم متصلة، ففيه إعداداتها أيضًا. وإذا سُجّل تحميل البرنامج الثابت إلى وحدة التحكم، فيمكن أن يحتوي الملف على البرنامج الثابت.',

    // Help
    'capture.how': 'كيف أوصّل المحوّلات؟',
    'capture.howHtml': html`
        <p>
            يوصَّل محوّل الاستماع بالسلكين CAN H وCAN L في المركبة. ولتسجيل ما
            يفعله Revvia أو برنامج آخر، يوصَّل كابل USB الأزرق المخصص لوحدة التحكم
            بالسلكين نفسيهما في الوقت نفسه.
        </p>
        <p>
            فمثلًا، توجد هذه الأسلاك في منفذ USB في حجرة التخزين في Sondors
            Metacycle. يحتاج المحوّلان هناك إلى موزّع (splitter) يوصل نقاط التلامس
            الأربع كلها، وليس إلى موزّع USB hub.
        </p>
        <p>
            أبقِ هذه الصفحة مفتوحة وفي الواجهة أثناء التسجيل. يمكنك استخدام صفحات
            Revvia الأخرى في هذه الأثناء.
        </p>
    `,
    'capture.canable': 'برنامج لمحوّل CANable 2',
    'capture.canableHtml': html`
        <p>
            يُباع كثير من محوّلات CANable 2 ببرنامج يتجاهل أمر الاستماع فقط. وهو
            يؤكد استلام كل رسالة على ناقل CAN. وعندما تكون السرعة خاطئة، يشوّش
            أيضًا على الناقل. هذا هو البرنامج الذي ينتهي اسمه في
            <code>lsusb</code> بـ <code>normaldotcom/canable2.git</code>. يلاحظه
            Revvia، ويسألك في كل مرة قبل أن يبدأ.
        </p>
        <p>
            يمكن أن يبقى أي محوّل CANable 2 نشطًا على ناقل CAN عندما تتعطّل هذه
            الصفحة أو يُعاد تحميلها، أو عندما لا يعود المحوّل يستجيب. عندئذٍ افصله
            عن الحاسوب.
        </p>
        <p>
            مع برنامج آخر، يستمع المحوّل فقط. هذا اختياري، لكنه أكثر أمانًا
            للمركبة. فمثلًا، يعمل Revvia مع
            <a
                href="https://github.com/Elmue/CANable-2.5-firmware-Slcan-and-Candlelight"
                >CANable 2.5</a
            >، الذي يذكر بنفسه أنه يستمع فقط. وهو ليس من مطوّر Revvia. يبيّن دليله
            أي ملف يناسب محوّلك وكيف تثبّته. خذ ملفًا يبدأ اسمه بـ "Slcan2.5"
            لاستخدام المحوّل كمنفذ تسلسلي. أما الملفات التي تبدأ بـ
            "Candlelight2.5" فهي للخيار الآخر.
        </p>
        <p>
            افعل ذلك والمحوّل غير موصول بالمركبة. أوقف مقاومة الإنهاء مرة أخرى
            إذا غيّرت مفتاحًا أو وصلة قصر (jumper).
        </p>
    `,
    'capture.linux': 'محوّل USB CAN على Linux',
    'capture.linuxHtml': html`
        <h3>كمنفذ تسلسلي</h3>
        <p>
            تحتاج إلى إذن لاستخدام المنافذ التسلسلية. في معظم الأنظمة، تملك
            المجموعة <code>dialout</code> هذا الإذن. افعل هذا مرة واحدة فقط، ثم
            سجّل الخروج وادخل مرة أخرى:
        </p>
        <p><code>sudo usermod -aG dialout $USER</code></p>
        <p>
            لا حاجة إلى أي شيء آخر. لا تستخدم <code>slcand</code> في الوقت نفسه.
            إذا لم يمكن فتح المحوّل بعد توصيله مباشرة، فانتظر دقيقة وحاول مرة
            أخرى. تبحث الخدمة ModemManager عن أجهزة المودم وقد تكون تستخدمه.
        </p>
        <h3>مع candleLight</h3>
        <p>
            لدى Linux برنامج تشغيل خاص لهذه المحوّلات، اسمه gs_usb. وما دام
            يستخدم المحوّل، لا يستطيع المتصفح استخدامه. ويحتاج المتصفح أيضًا إلى
            إذن لفتحه.
        </p>
        <ol>
            <li>
                مرة واحدة فقط: ضع هذا السطر في الملف
                <code>/etc/udev/rules.d/70-candle-usb.rules</code>. إذا كانت
                لمحوّلك أرقام أخرى (انظر <code>lsusb</code>)، فغيّرها.
                <p>
                    <code
                        >SUBSYSTEMS=="usb", ATTRS{idVendor}=="1d50",
                        ATTRS{idProduct}=="606f", MODE="660",
                        TAG+="uaccess"</code
                    >
                </p>
                ثم نفّذ <code>sudo udevadm control --reload</code>.
            </li>
            <li>وصّل المحوّل.</li>
            <li>
                في كل مرة بعد ذلك، حرّره من برنامج التشغيل:
                <p><code>sudo modprobe -r gs_usb</code></p>
            </li>
        </ol>
        <p>
            بدون Revvia، يستطيع برنامج التشغيل و<code>candump</code> من
            can-utils التسجيل أيضًا، لكن بدون علامات:
        </p>
        <p>
            <code
                >sudo modprobe gs_usb<br />sudo ip link set can0 up type can
                bitrate 250000 listen-only on<br />candump -L can0 &gt;
                recording.log</code
            >
        </p>
    `,
};
