import { html } from 'fudgel';
import type { LanguageData } from '../../i18n/languages';

// The Arabic texts of en-us-ride.ts, in the same order
export const arRide: LanguageData = {
    'ride.page': 'الرحلة',
    'tab.speedometer': 'عدّاد السرعة',
    'tab.rides': 'الرحلات',

    // GPS
    'gps.title': 'السرعة من GPS',
    'gps.explainHtml': html`
        <p>
            السرعة والمسافة والارتفاع. لا يُخزَّن موقعك إلا في الرحلات التي تسجّلها،
            على هذا الجهاز، ولا يُرفع إلى الإنترنت أبدًا.
        </p>
    `,
    'gps.turnOn': 'تشغيل GPS',
    'gps.turnOff': 'إيقاف GPS',
    'gps.signal.checking': 'يجري فحص GPS',
    'gps.signal.denied':
        'يمنع المتصفح الوصول إلى الموقع. اسمح به لهذا الموقع الإلكتروني في إعدادات المتصفح، وتأكد من أن خدمة الموقع مفعّلة.',
    'gps.signal.good': 'إشارة GPS جيدة',
    'gps.signal.lost': 'لا توجد إشارة GPS',
    'gps.signal.off': 'GPS متوقف',
    'gps.signal.unsupported': 'لا يوفّر هذا المتصفح الموقع لصفحات الويب.',
    'gps.signal.waiting': 'في انتظار GPS. يعمل هذا بأفضل شكل في الخارج.',
    'gps.signal.weak': 'إشارة GPS ضعيفة',
    'gps.accuracy': 'الموقع ± {accuracy}',
    'gps.derived': 'محسوبة من المواقع: متأخرة بضع ثوانٍ وأقل دقة.',
    'gps.retry': 'المحاولة مرة أخرى',
    'gps.unknownSpeed': 'السرعة غير معروفة',
    'gps.notice':
        'انظر إلى الطريق، لا إلى هذا. لا تلمس شيئًا أثناء القيادة. هذا لا يحل محل عدّاد السرعة في المركبة.',

    // Recording
    'ride.start': 'بدء رحلة',
    'ride.stop': 'إيقاف الرحلة',
    'ride.stopQuestion': 'هل تريد إنهاء هذه الرحلة؟ ما زالت قيد التسجيل.',
    'ride.keep': 'متابعة التسجيل',
    'ride.stopStore': 'إيقاف وتخزين',
    'ride.stopping': 'يجري تخزين الرحلة',
    'ride.stored': 'تم تخزين الرحلة على هذا الجهاز.',
    'ride.showStored': 'عرض هذه الرحلة',
    'ride.time': 'الوقت',
    'ride.distance': 'المسافة',
    'ride.energy': 'الطاقة المستهلكة',
    'ride.nothing':
        'لا يوجد ما يمكن تسجيله بعد. وصّل وحدة التحكم، أو شغّل GPS في علامة التبويب "عدّاد السرعة".',
    'ride.nothing.denied':
        'لا يوجد ما يمكن تسجيله بعد. وصّل وحدة التحكم، أو اسمح باستخدام الموقع لهذا الموقع الإلكتروني.',
    'ride.nothing.unsupported': 'لا يوجد ما يمكن تسجيله بعد. وصّل وحدة التحكم.',
    'ride.nothing.lost': 'لا يُسجَّل شيء بعد: لا إشارة GPS، ولا وحدة تحكم.',
    'ride.nothing.waiting': 'لا يُسجَّل شيء بعد: لا إشارة GPS، ولا وحدة تحكم.',
    'ride.lost':
        'لا يُسجَّل شيء الآن. تستمر الرحلة عندما تعود وحدة التحكم أو GPS.',
    'ride.lost.controller':
        'لم تعد وحدة التحكم متصلة. يُسجَّل GPS فقط إلى أن توصّلها مرة أخرى.',
    'ride.noSignal':
        'لا توجد إشارة GPS، لذلك تُسجَّل وحدة التحكم فقط، بدون السرعة والمسافة والارتفاع.',
    'ride.onlyGps':
        'بدون وحدة التحكم، يُسجَّل GPS فقط، مع مواقعك. وتبقى على هذا الجهاز.',
    'ride.withGps': 'تتضمن الرحلة مواقعك أيضًا. وتبقى على هذا الجهاز.',
    'ride.onlyController':
        'للحصول على السرعة والمسافة والارتفاع، شغّل GPS في علامة التبويب "عدّاد السرعة".',
    'ride.keepOpen': 'أبقِ Revvia مفتوحًا وفي الواجهة.',
    'ride.empty': 'لم يوجد ما يمكن تسجيله، لذلك لم تُخزَّن أي رحلة.',
    'ride.bar': 'يجري تسجيل رحلة',
    'ride.bar.cutOff': 'انقطعت الرحلة الأخيرة.',
    'ride.bar.problem': 'حدثت مشكلة في إحدى الرحلات.',
    'ride.cutOffNews':
        'انقطعت الرحلة الأخيرة، لأن الصفحة أُغلقت أو أُعيد تحميلها. كل ما سُجّل حتى ذلك الحين مخزّن.',

    // List
    'ride.list': 'الرحلات على هذا الجهاز',
    'ride.none': 'لا توجد رحلات بعد.',
    'ride.title': '{date}، {time}',
    'ride.noGps': 'بدون GPS',
    'ride.distanceUnknown': 'المسافة غير معروفة',
    'ride.noController': 'بدون وحدة تحكم',
    'ride.energyUnknown': 'الطاقة غير معروفة',
    'ride.imported': 'من ملف',
    'ride.cutOff': 'النهاية مفقودة',
    'ride.inOtherTab': 'قيد التسجيل أو مفتوحة في علامة تبويب أخرى',
    'ride.open': 'عرض',
    'ride.openNamed': 'عرض رحلة {title}',
    'ride.openFile': 'فتح ملف رحلة',
    'ride.opening': 'يجري فتح الملف. قد تستغرق الرحلة الطويلة بعض الوقت.',
    'ride.space': 'تستخدم الرحلات نحو {used}. وتوجد مساحة لنحو {left} إضافية.',
    'ride.spaceUnknown': 'تستخدم الرحلات نحو {used}.',
    'ride.delete': 'حذف الرحلة',
    'ride.deleteQuestion':
        'هل تريد حذف هذه الرحلة من هذا الجهاز؟ لا يمكن التراجع عن ذلك. تبقى الملفات التي حفظتها.',
    'ride.notExported': 'ليست في ملف، أو تغيّرت منذ حفظها',

    // One ride
    'ride.back': 'كل الرحلات',
    'ride.loading': 'يجري تحميل الرحلة',
    'ride.note': 'ملاحظة',
    'ride.notePlaceholder': 'ما الذي كان مميزًا؟',
    'ride.warning.cutOff':
        'النهاية مفقودة، لأن الصفحة أُغلقت أو لأنه لم يعد يمكن تخزين المزيد.',
    'ride.warning.hiddenOnce':
        'توجد فجوة، لأن Revvia كان في الخلفية مرة واحدة.',
    'ride.warning.hidden': 'توجد فجوات، لأن Revvia كان في الخلفية {count} مرة.',
    'ride.warning.hidden#count.few':
        'توجد فجوات، لأن Revvia كان في الخلفية {count} مرات.',
    'ride.warning.hidden#count.two':
        'توجد فجوات، لأن Revvia كان في الخلفية مرتين ({count}).',
    'ride.warning.clock':
        'تغيّرت ساعة هذا الجهاز، أو كان في وضع السكون. يمكن أن تكون الأوقات والمدة خاطئة.',
    'ride.warning.distance':
        'تشمل المسافة فقط {known} من {all}. لم تكن للباقي إشارة GPS جيدة.',
    'ride.warning.noDistance':
        'المسافة غير معروفة. أعطى GPS مواقع قليلة جدًا، أو غير دقيقة بما يكفي، أو بدون سرعة.',
    'ride.warning.calculated':
        'لم يعطِ هذا الجهاز كل السرعات، لذلك حُسبت من المواقع. وهذا غير دقيق بما يكفي لأعلى سرعة.',
    'ride.warning.energy':
        'تشمل الطاقة فقط {known} من {all}. لم تكن للباقي بيانات من وحدة التحكم.',
    'ride.warning.noEnergy':
        'الطاقة غير معروفة، لأن وحدة التحكم أعطت قيمًا متباعدة جدًا.',
    'ride.warning.settings': 'تغيّرت الإعدادات أو وحدة التحكم أثناء هذه الرحلة.',
    'ride.warning.noHills':
        'حُفظ هذا الملف بدون المنحدرات، لذلك لا يوجد ارتفاع. يستطيع من حفظه أن يضمّنها.',
    'ride.group.ride': 'الرحلة',
    'ride.group.energy': 'طاقة البطارية',
    'ride.group.heat': 'الحرارة',
    'ride.group.rpm': 'سرعة دوران المحرك وسرعة GPS',
    'ride.group.hills': 'المنحدرات (تقدير)',
    'ride.number.duration': 'المدة',
    'ride.number.distance': 'المسافة',
    'ride.number.averageSpeed': 'متوسط السرعة',
    'ride.number.highestSpeed': 'أعلى سرعة',
    'ride.number.positive': 'المستهلك (تيار موجب)',
    'ride.number.positivePer': 'المستهلك لكل {distance}',
    'ride.number.negative': 'المسترجع (تيار سالب)',
    'ride.number.negativePer': 'المسترجع لكل {distance}',
    'ride.number.controllerTempHighest': 'وحدة التحكم، الأعلى',
    'ride.number.controllerTempLimit': 'وحدة التحكم، الحد',
    'ride.number.controllerTempNear': 'وحدة التحكم، الوقت ضمن {margin} من الحد',
    'ride.number.controllerTempOver': 'وحدة التحكم، الوقت عند الحد أو فوقه',
    'ride.number.motorTempHighest': 'المحرك، الأعلى',
    'ride.number.motorTempLimit': 'المحرك، الحد الأول',
    'ride.number.motorTempNear': 'المحرك، الوقت ضمن {margin} من الحد',
    'ride.number.motorTempOver': 'المحرك، الوقت عند الحد أو فوقه',
    'ride.number.rpmPerKmh': 'RPM لكل km/h',
    'ride.number.rpmPerMph': 'RPM لكل mph',
    'ride.number.rpmSpread': 'النطاق المعتاد، لكل {speed}',
    'ride.number.speedAt': 'السرعة عند 1000 RPM',
    'ride.number.climb': 'صعودًا',
    'ride.number.descent': 'نزولًا',
    'ride.number.lift': 'الطاقة اللازمة للصعود',
    'ride.number.drop': 'الطاقة المتحررة عند النزول',
    'ride.range': 'من {low} إلى {high} {unit}',
    'ride.tooRough': 'غير دقيق بما يكفي للتحديد',
    'ride.help.energy':
        'جهد البطارية مضروبًا في تيار البطارية، مجموعًا. التيار السالب يشحن البطارية على الأرجح، لكن لم يؤكد أحد ذلك بعد. تحتاج القيم لكل {distance} إلى ‎500 m (0.3 mi) على الأقل مع GPS ووحدة التحكم.',
    'ride.help.heat':
        'الحدود: حيث تبدأ وحدة التحكم بخفض القدرة. إذا لم تظهر حدود هنا، فلم تُقرأ الإعدادات.',
    'ride.help.rpm':
        'من أجزاء بسرعة ثابتة لا تقل عن ‎20 km/h (12 mph) وإشارة GPS جيدة. للتحقق من شاشة المركبة، اقسم سرعة دوران المحرك (RPM) على السرعة الظاهرة عليها في اللحظة نفسها. إذا كانت النتيجة أقل من الرقم هنا، فالشاشة تعرض أكثر من الحقيقي. لا تقرأ الأرقام أبدًا أثناء القيادة. دع راكبًا أو كاميرا يفعل ذلك.',
    'ride.help.rpmMissing':
        'بيانات غير كافية: يحتاج هذا إلى وحدة التحكم، وإشارة GPS جيدة، و5 أجزاء على الأقل مدة كل منها 5 ثوانٍ بسرعة ثابتة ‎20 km/h (12 mph) أو أكثر.',
    'ride.help.hills':
        'غالبًا ما يكون الارتفاع من الهاتف خاطئًا بمقدار ‎10 m (33 ft). الرقم الأول يشمل فقط المنحدرات التي لا تقل عن {threshold}، والثاني كل تغيّر صغير، والأخطاء أيضًا. القيمة الحقيقية تقع على الأرجح بينهما. يمكن أن تكون المنحدرات القصيرة جدًا مفقودة، وكذلك تلك التي في أول دقيقتين (2) أو بعد فقدان الإشارة. الطاقة هي الوزن مضروبًا في الارتفاع فقط. تعطي البطارية أكثر، بسبب الفقد. والنزول يحرّك المركبة أيضًا، لذلك لا تطرح هذا من الطاقة المستهلكة.',
    'ride.help.hillsMissing':
        'بيانات غير كافية: يحتاج هذا إلى إشارة GPS جيدة مع الارتفاعات طوال الرحلة تقريبًا، وإلى ‎500 m (0.3 mi) على الأقل.',
    'ride.weight': 'الوزن الإجمالي بوحدة {unit}: المركبة والسائق والحمولة',
    'ride.weightInvalid': 'أدخل وزنًا من {min} إلى {max} {unit}.',
    'ride.charts': 'الرسوم البيانية',
    'ride.axis': 'الرسوم البيانية حسب',
    'ride.axis.time': 'الوقت',
    'ride.axis.distance': 'المسافة',
    'ride.chartHelp':
        'أشر إلى رسم بياني لترى اللحظة نفسها في كل الرسوم. يُحسب الارتفاع من نقطة البداية.',
    'metric.gpsSpeed': 'سرعة GPS',
    'metric.elevation': 'تغيّر الارتفاع',

    // File
    'ride.file': 'الحفظ كملف',
    'ride.includeHills': 'تضمين المنحدرات',
    'ride.includePositions': 'تضمين المواقع',
    'ride.placesHelp':
        'لا تشارك هذا الملف إلا مع أشخاص تثق بهم. يمكن أن تُظهر السرعة والمسافة، وقبل كل شيء المنحدرات، مكان سكنك، والمواقع تُظهره مباشرة. وفيه أيضًا ملاحظتك والوزن والقدرة والإعدادات. لنسخة احتياطية، ضمّن الاثنين.',
    'ride.save': 'حفظ ملف الرحلة',

    // Comparing
    'ride.compare': 'مقارنة',
    'ride.compareFair':
        'لا تقارن إلا رحلات على المسار نفسه، وفي طقس مشابه، وبوحدة تحكم كانت بالحرارة نفسها عند البداية.',
    'ride.compareMissing':
        'تعني "-" غير معروف. تحتاج طاقة المنحدرات إلى الوزن، ويمكنك إدخاله في صفحة كل رحلة.',
    'ride.compareWith': 'الرحلة الأخرى',
    'ride.compareNone': 'يحتاج هذا إلى رحلة ثانية.',
    'ride.compareTitle': 'رحلتان',
    'ride.compareBack': 'العودة إلى الرحلة',
    'ride.first': 'الأولى',
    'ride.second': 'الثانية',
    'ride.value': 'القيمة',
    'ride.settings': 'الإعدادات المختلفة',
    'ride.settingsSame': 'الإعدادات متطابقة.',
    'ride.settingsUnknown':
        'لم تُقرأ إعدادات إحدى هاتين الرحلتين، لذلك لا يمكن مقارنتها.',
};
