import { html } from 'fudgel';
import type { LanguageData } from '../../i18n/languages';

// The Arabic texts of en-us-capture.ts, in the same order
export const arCapture: LanguageData = {
    'capture.title': 'الالتقاط',

    // Choices
    'capture.adapter': 'المحوّل',
    'capture.source.bluetooth': 'محوّل CAN بلوتوث',
    'capture.source.usb': 'محوّل USB CAN مع candleLight',
    'capture.source.usbSerial': 'محوّل USB CAN كمنفذ تسلسلي',
    'capture.unsupported.bluetooth': 'لا يدعم هذا المتصفح بلوتوث.',
    'capture.unsupported.usb': 'لا يستطيع هذا المتصفح استخدام أجهزة USB.',
    'capture.unsupported.usbSerial':
        'لا يستطيع هذا المتصفح استخدام المنافذ التسلسلية.',
    'capture.bitRate': 'سرعة ناقل CAN',
    'capture.kbit': '{count} kbit/s',
    'capture.bitRateHelp': 'ابدأ بالسرعة 250.',
    'capture.safetyHtml': html`
        <p>
            ⚠ لا توصّل المحوّل ولا تُعد ضبطه أبدًا أثناء القيادة. أوقف مقاومة
            الإنهاء فيه (120 أوم).
        </p>
    `,

    // Recording
    'capture.start': 'بدء التسجيل',
    'capture.stop': 'إيقاف التسجيل',
    'capture.connecting': 'جارٍ الاتصال بالمحوّل',
    'capture.connectingHelp':
        'اختر محوّلك من القائمة. إذا سألك الهاتف هل تريد الاقتران، فاسمح بذلك.',
    'capture.question': 'يمكن أن يشوّش هذا المحوّل على المركبة',
    'capture.questionHtml': html`
        <p>
            يؤكد هذا المحوّل استلام رسائل الآخرين. عند سرعة خاطئة، يشوّش على ناقل
            CAN: يمكن أن تُبلغ أجزاء من المركبة عن أخطاء، أو أن تتوقف عن العمل
            إلى أن تُطفأ المركبة وتُشغّل. ويمكن أن يفعل محوّل سيئ ذلك عند السرعة
            الصحيحة أيضًا.
        </p>
        <p>
            إذا أظهرت المركبة خطأً، فأوقف التسجيل، وافصل المحوّل عن الحاسوب، وأطفئ
            المركبة وشغّلها. وافصله أيضًا إذا تعطلت هذه الصفحة أو أُعيد تحميلها، أو
            إذا لم يعد المحوّل يستجيب. فيمكن أن يبقى نشطًا بدون Revvia.
        </p>
        <p>ليس نشطًا بعد. إذا لم تكن متأكدًا، فألغِ العملية.</p>
    `,
    'capture.questionParked': 'المركبة مركونة، وستبقى مركونة أثناء التسجيل.',
    'capture.questionSpeed':
        'لقد تحققت من ذلك: سرعة ناقل CAN في هذه المركبة هي {count} kbit/s.',
    'capture.questionAgree': 'التسجيل بهذا المحوّل',
    'capture.stopping': 'يجري تخزين آخر الإطارات. قد يستغرق ذلك بضع ثوانٍ.',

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
        'لا يُستلم شيء. هل المركبة مشغّلة؟ هل CAN H وCAN L موصولان وغير معكوسين؟ إذا كان كل ذلك صحيحًا، فجرّب سرعة أخرى.',
    'capture.neverReceivedSpeed':
        'لا يُستلم شيء. هذا طبيعي ما دامت المركبة مطفأة. إذا كانت مشغّلة، فأوقف التسجيل الآن وافصل المحوّل عن الحاسوب: السرعة خاطئة على الأرجح، والمحوّل يشوّش على ناقل CAN. لا تجرّب سرعات أخرى. افحص أولًا CAN H وCAN L.',
    'capture.nothingNow':
        'لا يُستلم شيء الآن. إذا كانت المركبة مشغّلة، فأوقف التسجيل، وأعد توصيل المحوّل والمركبة مركونة، ثم ابدأ تسجيلًا آخر.',
    'capture.busErrors':
        'لا تُستلم إلا أخطاء. السرعة خاطئة على الأرجح. أوقف التسجيل، وجرّب سرعة أخرى.',
    'capture.interrupted':
        'انقطع الاتصال بالمحوّل. تجري محاولة الاتصال مرة أخرى. اقترب، وتأكد من وصول الطاقة إليه.',
    'capture.lowSpace': 'هذا الجهاز ممتلئ تقريبًا. ينتهي التسجيل عندما يمتلئ.',
    'capture.warning.lost':
        'توجد إطارات مفقودة، لأن المحوّل أو الاتصال كان بطيئًا جدًا.',
    'capture.warning.lostUnknown': 'توجد إطارات مفقودة، ولا أحد يعرف عددها.',
    'capture.warning.damaged':
        'لم يمكن قراءة بعض رسائل المحوّل، لذلك يمكن أن تكون هناك إطارات مفقودة.',
    'capture.warning.interrupted':
        'انقطع الاتصال بالمحوّل، لذلك يمكن أن تكون هناك إطارات مفقودة.',
    'capture.warning.background':
        'كانت هذه الصفحة في الخلفية، لذلك يمكن أن تكون هناك إطارات مفقودة.',

    // Marks
    'capture.mark': 'وضع علامة',
    'capture.markKey': 'Alt+M',
    'capture.marks': 'العلامات',
    'capture.marksHelp':
        'اضغط على "وضع علامة" عندما يحدث شيء ما، مثلًا عندما تضغط على الفرامل.',
    'capture.markSet': 'العلامة {mark} في {time}',
    'capture.markTitle': 'العلامة {mark}',
    'capture.markTime': '{time} (بعد {passed} من البداية)',
    'capture.markNote': 'ملاحظة للعلامة {mark}',
    'capture.notePlaceholder': 'ماذا حدث؟',
    'capture.undo': 'تراجع',
    'capture.undoMark': 'تراجع عن العلامة {mark}',
    'capture.undone': 'تم التراجع',
    'capture.restore': 'استعادة',
    'capture.restoreMark': 'استعادة العلامة {mark}',

    // Guided steps
    'capture.steps': 'خطوات موجّهة',
    'capture.step.quiet': 'دقيقة هدوء',
    'capture.stepHelp.quiet':
        'افصل Revvia عن وحدة التحكم. اترك المركبة مشغّلة ومركونة، ولا تلمس شيئًا لمدة دقيقة.',
    'capture.step.actions': 'الفرامل والوضع والبطارية',
    'capture.stepHelp.actions':
        'واحدًا تلو الآخر: اضغط على زره في تلك اللحظة، ثم انتظر بضع ثوانٍ. اضغط على الفرامل لبعض الوقت. اكتب مستوى البطارية في الملاحظة.',
    'capture.quickMark.brake': 'الفرامل',
    'capture.quickMark.mode': 'تغيّر الوضع',
    'capture.quickMark.battery': 'مستوى البطارية',
    'capture.step.settings': 'قراءة الإعدادات',
    'capture.stepHelp.settings':
        'تقرأ الإعدادات مرة أخرى. تحتاج إلى وحدة التحكم متصلة بمحوّلها الخاص.',
    'capture.step.live': 'البيانات المباشرة',
    'capture.stepHelp.live':
        'تقرأ البيانات المباشرة لمدة دقيقة، لمقارنة القيم المعروفة. تحتاج إلى وحدة التحكم متصلة بمحوّلها الخاص.',
    'capture.step.program': 'برنامج آخر',
    'capture.stepHelp.program':
        'مثل تحميل البرنامج الثابت إلى وحدة التحكم. ابدأ قبله مباشرة، وأنهِ الخطوة عندما ينتهي.',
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
        'افصل المحوّل عن الحاسوب، ثم افحص الأسلاك وتأكد من أن المركبة مشغّلة. لا تجرّب سرعات أخرى بهذا المحوّل: السرعة الخاطئة تشوّش على ناقل CAN. إذا كان شيء ما في المركبة لا يعمل الآن، فأطفئها وشغّلها.',
    'capture.notesFirst': 'اكتب أدناه ما حدث عند كل علامة، ثم احفظ الملف.',
    'capture.share':
        'للمساعدة، احفظ الملف وأرسله إلى المطوّر (انظر "حول التطبيق").',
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
        'انقطع التسجيل الذي بدأ في {date}، {time}. ما سُجّل حتى {end} مخزّن.',
    'capture.unfinishedUsb':
        'إذا كان محوّل USB CAN ما زال موصولًا، فافصله عن الحاسوب الآن. فقد يكون بقي نشطًا على ناقل CAN بدون Revvia.',
    'capture.keep': 'الاحتفاظ به',
    'capture.save': 'حفظ الملف',
    'capture.saving': 'يجري تجهيز الملف: {percent} %',
    'capture.saveFailed': 'لم يمكن تجهيز الملف.',
    'capture.saveIncomplete':
        'تم حفظ الملف، لكن المتصفح لم يستطع قراءة كل الإطارات. يذكر الملف عدد الإطارات المفقودة.',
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
    'capture.deleteAll': 'حذف كل التسجيلات',
    'capture.deleteAllQuestion':
        'هل تريد حذف كل هذه التسجيلات من هذا الجهاز؟ لا يمكن التراجع عن ذلك. تبقى الملفات المحفوظة، ويبقى أيضًا أي تسجيل ما زال جاريًا.',
    'capture.deleteAllDetails':
        'التسجيلات: {count}. غير محفوظة كملف، أو تغيّرت منذ حفظها: {unsaved}.',
    'capture.deletingAll': 'يجري حذف التسجيلات',
    'capture.notExported': 'لم تحفظه كملف.',
    'capture.changedSinceExport': 'لم تحفظه كملف منذ آخر تغيير.',

    // Help
    'capture.private':
        'قبل أن تشارك ملفًا: فيه كل رسائل المركبة، وملاحظاتك، وربما الإعدادات، والبرنامج الثابت أيضًا إذا سُجّل تحميله.',
};
