import { html } from 'fudgel';
import type { LanguageData } from '../../i18n/languages';

// The Arabic texts of en-us-capture.ts, in the same order
export const arCapture: LanguageData = {
    'capture.title': 'الالتقاط',
    'capture.contentsHtml': html` <p>
        يحتوي ملف التسجيل على كل ما يأتي من محوّل CAN، ومن المحوّل الآخر المتصل،
        ومن GPS إذا شغّلته هنا أو من أجل رحلة. <b>لا</b> يُرفع الملف تلقائيًا إلى
        أي مكان.
    </p>`,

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
    'capture.safety': 'لا تستخدم الهاتف أثناء القيادة.',

    // Recording
    'capture.start': 'بدء التسجيل',
    'capture.stop': 'إيقاف التسجيل',
    'capture.connecting': 'جارٍ الاتصال بالمحوّل',
    'capture.connectingHelp':
        'اختر محوّلك من القائمة. إذا سألك الهاتف هل تريد الاقتران، فاسمح بذلك.',
    'capture.question':
        'يشارك هذا المحوّل في ناقل CAN. إذا لم تكن سرعة الناقل {count} kbit/s فعلًا، فيمكن أن تتوقف أجزاء من المركبة عن العمل إلى أن تُطفأ المركبة وتُشغّل.',
    'capture.continue': 'متابعة',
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
    'capture.live': 'البيانات المباشرة',
    'capture.positions': 'المواقع',
    'capture.missingUnknown': '{count}، وربما أكثر',
    'capture.neverReceived':
        'لا يُستلم شيء. هل المركبة مشغّلة؟ هل CAN H وCAN L موصولان وغير معكوسين؟ إذا كان كل ذلك صحيحًا، فجرّب سرعة أخرى.',
    'capture.neverReceivedSpeed':
        'لا يُستلم شيء. إذا كانت المركبة مشغّلة، فأوقف التسجيل وافصل المحوّل عن الحاسوب: السرعة خاطئة على الأرجح، وهذا يشوّش على ناقل CAN.',
    'capture.nothingNow':
        'لا يُستلم شيء الآن. إذا كانت المركبة مشغّلة، فأوقف التسجيل، وأعد توصيل المحوّل، ثم ابدأ تسجيلًا آخر.',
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

    // Also recorded
    'capture.gps': 'تسجيل مواقع GPS',
    'capture.connect': 'وصّل وحدة التحكم لتسجيل بياناتها المباشرة أيضًا',

    // Scripts: what to do for each mark
    'capture.script': 'قائمة الخطوات',
    'capture.script.none': 'بدون قائمة، ترقيم العلامات فقط',
    'capture.script.brakes': 'الفرامل',
    'capture.script.switches': 'الأضواء والمفاتيح',
    'capture.script.gears': 'الغيارات',
    'capture.script.own': 'قائمتي الخاصة',
    'capture.ownScript': 'قائمة خطواتك، سطر واحد لكل علامة',
    'capture.scriptHelp':
        'نفّذ ما يقوله السطر، ثم اضغط على "وضع علامة"، وانتظر ثانيتين (2).',
    'capture.scriptAgain': 'من البداية',
    'capture.scriptDone': 'انتهت قائمة الخطوات.',
    'capture.back': 'السابق',
    'capture.skip': 'تخطي',
    'capture.line.frontOn': 'اضغط على الفرامل الأمامية',
    'capture.line.frontOff': 'حرّر الفرامل الأمامية',
    'capture.line.rearOn': 'اضغط على الفرامل الخلفية',
    'capture.line.rearOff': 'حرّر الفرامل الخلفية',
    'capture.line.lightOn': 'شغّل الضوء',
    'capture.line.lightOff': 'أطفئ الضوء',
    'capture.line.leftOn': 'شغّل إشارة الانعطاف اليسرى',
    'capture.line.leftOff': 'أطفئ إشارة الانعطاف اليسرى',
    'capture.line.rightOn': 'شغّل إشارة الانعطاف اليمنى',
    'capture.line.rightOff': 'أطفئ إشارة الانعطاف اليمنى',
    'capture.line.hornOn': 'اضغط على زر البوق',
    'capture.line.hornOff': 'اترك زر البوق',
    'capture.line.standDown': 'أنزل المسند الجانبي',
    'capture.line.standUp': 'ارفع المسند الجانبي',
    'capture.line.gearLow': 'انتقل إلى الغيار المنخفض',
    'capture.line.gearMid': 'انتقل إلى الغيار المتوسط',
    'capture.line.gearHigh': 'انتقل إلى الغيار العالي',
    'capture.line.reverseOn': 'شغّل الرجوع للخلف',
    'capture.line.reverseOff': 'أوقف الرجوع للخلف',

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
        'افصل المحوّل عن الحاسوب، ثم افحص الأسلاك والسرعة. إذا كان شيء ما في المركبة لا يعمل الآن، فأطفئ المركبة وشغّلها.',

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
    'capture.save': 'حفظ الملف',
    'capture.saveWith': 'حفظ مع المواقع',
    'capture.saveWithout': 'حفظ بدون المواقع',
    'capture.positionsHelp':
        'يتضمن هذا التسجيل مواقع GPS، ويمكن أن تُظهر أين تسكن.',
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
    'capture.exportedPart': 'لم تحفظه إلا بدون المواقع.',
    'capture.changedSinceExport': 'لم تحفظه كملف منذ آخر تغيير.',
    'capture.private':
        'يحتوي الملف على كل رسائل المركبة، وملاحظاتك، وربما الإعدادات والبرنامج الثابت.',
};
