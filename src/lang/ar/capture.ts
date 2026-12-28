import type { LanguageData } from '../../i18n/languages';

// The Arabic texts of en-us-capture.ts, in the same order
export const arCapture: LanguageData = {
    'capture.title': 'الالتقاط',

    // Choices
    'capture.adapter': 'المحوّل',
    'capture.source.bluetooth': 'محوّل CAN بلوتوث',
    'capture.source.usb': 'محوّل USB CAN مع candleLight',
    'capture.source.usbSerial': 'محوّل USB CAN كمنفذ تسلسلي',
    'capture.bitRate': 'سرعة ناقل CAN',
    'capture.kbit': '{count} kbit/s',

    // Recording
    'capture.start': 'بدء التسجيل',
    'capture.stop': 'إيقاف التسجيل',
    'capture.connecting': 'جارٍ الاتصال بالمحوّل',
    'capture.questionParked': 'المركبة مركونة، وستبقى مركونة أثناء التسجيل.',
    'capture.questionAgree': 'التسجيل بهذا المحوّل',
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
    'capture.busErrors':
        'لا تُستلم إلا أخطاء. السرعة خاطئة على الأرجح. أوقف التسجيل، وجرّب سرعة أخرى.',
    'capture.warning.damaged':
        'لم يمكن قراءة بعض رسائل المحوّل، لذلك يمكن أن تكون هناك إطارات مفقودة.',

    // Marks
    'capture.mark': 'وضع علامة',
    'capture.markKey': 'Alt+M',
    'capture.marks': 'العلامات',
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
    'capture.step.actions': 'الفرامل والوضع والبطارية',
    'capture.quickMark.brake': 'الفرامل',
    'capture.quickMark.mode': 'تغيّر الوضع',
    'capture.quickMark.battery': 'مستوى البطارية',
    'capture.step.settings': 'قراءة الإعدادات',
    'capture.step.live': 'البيانات المباشرة',
    'capture.step.program': 'برنامج آخر',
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
    'capture.notesFirst': 'اكتب أدناه ما حدث عند كل علامة، ثم احفظ الملف.',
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
    'capture.unfinishedUsb':
        'إذا كان محوّل USB CAN ما زال موصولًا، فافصله عن الحاسوب الآن. فقد يكون بقي نشطًا على ناقل CAN بدون Revvia.',
    'capture.keep': 'الاحتفاظ به',
    'capture.save': 'حفظ الملف',
    'capture.saving': 'يجري تجهيز الملف: {percent} %',
    'capture.saveFailed': 'لم يمكن تجهيز الملف.',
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

    // Help
};
