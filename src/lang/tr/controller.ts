import type { LanguageData } from '../../i18n/languages';

// The Turkish texts of en-us-controller.ts, in the same order
export const trController: LanguageData = {
    'controller.title': 'Motor Sürücüsü',
    'controller.original': 'Orijinal yazılım:',
    'controller.raw': 'Kayıtlı değer:',
    'controller.unknownValue': 'Bilinmiyor',

    // In the header, so short
    'state.notConnected': 'Bağlı değil',
    'state.connecting': 'Bağlanıyor…',
    'state.reconnecting': 'Yeniden bağlanıyor…',
    'state.reading': 'Okunuyor…',
    'state.searching': 'Aranıyor…',
    'state.noAnswer': 'Yanıt yok?',
    'state.live': 'Canlı',
    'state.paused': 'Duraklatıldı',
    'state.writing': 'Yazılıyor…',
    'state.comparing': 'Karşılaştırılıyor…',
    'state.remote': 'Uzaktan kumanda…',
    'state.updating': 'Güncelleniyor…',
    'state.restarting': 'Yeniden başlatılıyor…',
    'header.connection': 'Bağlantı:',
    'header.fault': 'Arıza var. Gösterge panelinde göster.',

    // Buttons
    'action.cancel': 'İptal',
    'action.close': 'Bu mesajı kapat',
    'action.closeFile': 'Dosyayı Kapat',
    'action.connect': 'Bağlan',
    'action.disconnect': 'Bağlantıyı Kes',
    'confirm.wait': 'Devam etme düğmesi {count} saniye sonra kullanılabilir.',
    'confirm.left':
        'Devam etme düğmesinin kullanılabilmesine kalan süre: {count} sn.',
    'confirm.ready': 'Devam etme düğmesi artık kullanılabilir.',
    'action.keep': 'İptal',
    'action.reconnect': 'Yeniden Bağlan',
    'action.moveChannel': 'A Kanalına Taşı',
    'action.restartAdapter': 'Adaptörü Yeniden Başlat',
    'action.showFaults': 'Göster',
    'action.showUnlock': 'Kilidi Aç',
    'action.showVehicle': 'Motor Sürücüsünün Ayarlarını Göster',
    'action.showWrite': 'Göster',
    'action.tryAgain': 'Tekrar Dene',

    // Changing settings
    'edit.onlyFits':
        'Bu yalnızca saklanabilen değerin sınırıdır. Hangi değerlerin güvenli olduğunu hiçbir kaynak söylemiyor.',
    'edit.range': '{min} – {max}',
    'edit.riskAction': 'Değiştir',
    'edit.riskNote':
        'Bu, motor sürücüsünü henüz değiştirmez. Tüm değişiklikleri daha sonra birlikte yazarsınız.',
    'edit.rounded':
        'Motor sürücüsü {typed} değerini tam olarak saklayamaz. Saklanacak değer: {stored}.',
    'edit.still': 'Kullanılmadı, geçerli değer hâlâ {value}',
    'edit.undo': 'Geri Al',
    'edit.undoField': 'Geri al: {field}',
    'edit.unlimited': 'Sınırları bilinmiyor.',
    'edit.was': 'Değiştirildi, önceki değer: {value}',
    'ports.outputRisk':
        'Anahtar veya sensör bağlı bir pinde "Çıkış" motor sürücüsüne zarar verebilir.',
    'info.start': 'Nasıl başlarım?',
    'info.more': 'Bu ne anlama geliyor?',
    'info.plain': 'Ne yapar',
    'info.careful': 'Ne yapar ve riskleri nelerdir',
    'careful.any': 'Risk',
    'careful.higher': 'Daha yüksek değerlerde risk',
    'careful.lower': 'Daha düşük değerlerde risk',
    'careful.on': 'Bunu açarken risk',
    'careful.off': 'Bunu kapatırken risk',

    // The list of all changes
    'changes.back': 'Ayarlara Dön',
    'changes.dangerous': 'Tehlikeli.',
    'changes.discard': 'Tümünden Vazgeç',
    'changes.discardQuestion':
        'Tüm değişikliklerden vazgeçilip okunan veya açılan ayarlara geri dönülsün mü?',
    'changes.inController':
        'Motor sürücüsünün ayarlarında da değişiklikleriniz var. Bunlar motor sürücüsünde değil.',
    'changes.inControllerMaybe':
        'Motor sürücüsünün ayarlarında da değişiklikleriniz var. Bunlar motor sürücüsünde olabilir.',
    'changes.inFile': 'Açılan dosyada da değişiklikleriniz var.',
    'changes.many': '{count} değişiklik',
    'changes.maybeInController': '{changes}, motor sürücüsünde olabilir',
    'changes.none': 'Değişiklik yok.',
    'changes.notWritten':
        'Şimdilik yalnızca uygulamada. Sonraki sayfa, yazmadan önce onayınızı ister.',
    'changes.notInController': '{changes}, motor sürücüsünde değil',
    'changes.one': '1 değişiklik',
    'changes.review': 'Gözden Geçir',
    'changes.show': 'Göster',
    'changes.some': '{total} değişiklikten {count} tanesi',
    'changes.title': 'Değişiklikleri Gözden Geçir',
    'changes.to': 'yeni değer:',
    'changes.unused': 'Henüz kullanılmadı.',
    'changes.write': 'Motor Sürücüsüne Yaz ...',
    'write.title': 'Motor Sürücüsüne Yaz',
    'write.paused':
        'Canlı veriler durduruldu, bu yüzden ayarlar okunmuyor. Devam etmek için onları başlatın.',
    'write.source': 'Geldiği motor sürücüsünün özellikleri: {source}',
    'write.summary': '{count}. Bu listede işaretlenecek kutu sayısı: {needed}.',
    'write.allKnown':
        'Tüm ayarlar gönderilir. Bu motor sürücüsünden okunanlara göre fark ({time}): {changes}',
    'write.allUnknown': 'Tüm ayarlar gönderilir. Neyin değişeceği bilinmiyor',
    'write.allUnknownEdited':
        'Tüm ayarlar gönderilir. Neyin değişeceği bilinmiyor. Sizin değişiklikleriniz: {changes}',
    'write.offline': 'Önce motor sürücüsüne bağlanın.',
    'write.repairLink': 'Bir motor sürücüsü neden hiçbir ayarı saklamaz',
    'write.cannot.fromCan':
        'Bu ayarlar veya bu motor sürücüsü hakkında bilinenler, CAN veri yolu üzerinden okundu. Oradan bazı sayılar okunamaz; bu yüzden bu ayarlar yalnızca yanıt veren bir motor sürücüsüne yazılabilir.',
    'write.cannot.mixed':
        'Son yazma onaylanmadı. Önce, yukarıda anlatıldığı gibi motor sürücüsünü yeniden başlatın ve karşılaştırın.',
    'write.cannot.noChanges': 'Yazılacak değişiklik yok.',
    'write.onlyLeftOut':
        'Başka hiçbir şey farklı değil. Onu yazmak için yukarıdaki kutuyu işaretleyin.',
    'write.cannot.noController':
        'Motor sürücüsünün ayarları henüz bilinmiyor. Yanıt verir vermez okunurlar.',
    'write.cannot.noSettings': 'Yazılacak ayar yok.',
    'write.cannot.otherModel':
        'Bu ayarlar başka bir model motor sürücüsünden ve buna yazılamaz.',
    'write.cannot.unused':
        'Bir giriş kullanılamıyor. Önce onu tamamlayın veya geri alın.',
    'write.cannot.which':
        'Önce yukarıda bunun hangi motor sürücüsü olduğunu belirtin.',
    'write.calibration':
        'Kalibrasyonu da yaz: {fields}. Kalibrasyon tek bir motor sürücüsüne aittir ve bu ayarlar başka bir motor sürücüsünden olabilir.',
    'write.calibrationBack':
        'Kalibrasyonu da geri yaz: {fields}. Daha önce bu motor sürücüsünden okundu.',
    'write.can':
        'CAN hattı ayarlarını da yaz: muhtemelen {can}. Yanlışsa hiçbir CAN adaptörü motor sürücüsüne artık ulaşamayabilir.',
    'write.origin.backup':
        'Daha önce bu motor sürücüsünden okundu. Kalibrasyon da dahil, tüm farklar geri yazılır.',
    'write.origin.wanted':
        'Bu motor sürücüsünde olması gerekenler. Gönderildi, ama belki hiç motor sürücüsünde olmadı.',
    'write.origin.otherBackup':
        'Belki başka bir motor sürücüsünden. Siz başka bir seçim yapmadıkça kalibrasyon ve CAN hattı ayarları olduğu gibi kalır.',
    'write.origin.file':
        'Bunların hangi motor sürücüsünden olduğu bilinmiyor. Siz başka bir seçim yapmadıkça kalibrasyon ve CAN hattı ayarları olduğu gibi kalır.',
    'write.blindOrigin.backup':
        'Belki başka bir motor sürücüsünden. Her şey gönderilir; tek bir motor sürücüsüne ait olan kalibrasyon ve CAN hattı ayarları da.',
    'write.blindOrigin.file':
        'Bunların hangi motor sürücüsünden olduğu bilinmiyor. Her şey gönderilir; tek bir motor sürücüsüne ait olan kalibrasyon ve CAN hattı ayarları da.',
    'write.edited': 'Sizin değişikliğiniz. Önceki değer: {value}',
    'write.unknownStays':
        'Anlamı bilinmeyen veriler de farklı. Bunlar yazılmaz.',
    'write.unknownBlind':
        'Bir istisna: Anlamı bilinmeyen veriler bu ayarlarda olduğu gibi değil, bu motor sürücüsünde daha önce olduğu gibi gönderilir.',
    'can.unknown': 'bilinmiyor, çünkü bu adaptör bunu okuyamıyor',
    'can.setting': 'kanal {id}, {speed} (sayı {raw})',
    'can.automatic': 'kanal {id}, otomatik hız (sayı {raw})',
    'write.unusual':
        'Revvia bu değere izin vermezdi veya ne yaptığını bilmiyor. Dosya bozulmuş olabilir.',
    'write.riskAbove': 'Risk: Daha yukarıda açıklanıyor.',
    'write.tick': 'Bu değişikliği istiyorum',
    'write.tickField': 'Bu değişikliği istiyorum: {field}',
    'write.checks': 'Yazmadan önce',
    'write.tickedAgain':
        'Ayarlar tekrar okundu ve aynı. Yalnızca bunları tekrar onaylayın.',
    'write.tabs':
        'Revvia’nın diğer tüm sekmelerini ve pencerelerini kapatın. Yazmayı bozabilirler.',
    'write.noLocks':
        'Bu tarayıcı, yazma sırasında Revvia’nın diğer sekmelerinin veri göndermesini engelleyemez.',
    'write.prepare':
        'Aracı park edin. Gaz kumandasına dokunmayın. Yazma tahriki hemen keser. Bu bitene kadar aracı ve adaptörü açık bırakın; bir dakikayı bulabilir.',
    'write.missingOne': '1 kutu işaretli değil.',
    'write.missingMany': '{count} kutu işaretli değil.',
    'write.showMissing': 'İlkine Git',
    'write.check.canSetting':
        'Bu muhtemelen CAN hattı ayarı. Şu anki: {from}. Yeni: {to}. Bundan sonra bir CAN adaptörü motor sürücüsüne ulaşamayabilir.',
    'write.check.fault':
        'Motor sürücüsünün bildirdiği: {faults}. Ayarları yanlış saklayabilir veya hiç saklamayabilir ya da motor beklenmedik şekilde dönebilir. ("Belleğe yazma" bir yazmadan sonra normaldir. Önce yeniden başlatın.) Yine de yazmak istiyorum.',
    'write.check.backup':
        'Yeni bir yedek yok. Motor sürücüsünde şu anda olanlar kalıcı olarak kaybolabilir.',
    'write.check.canId':
        'Bir port başka bir CAN kimliği seçiyor. Bundan sonra diğer programlar ve gösterge motor sürücüsüne ulaşamayabilir.',
    'write.check.learning':
        'Kendi kendine öğrenme açık, bu yüzden motor bir sonraki açılışta kendiliğinden dönebilir. Motor sağlam biçimde monte edilmiş ve serbestçe dönebiliyor.',
    'write.check.sameInFile':
        '{values} Dosyada, motor sürücüsündekinin aynısı var. Bunun böyle kalmasını istiyorum.',
    'write.check.oldFunction': '{ports} Yeni işlevleri istiyorum.',
    'write.check.otherModel':
        'Model numarası motor sürücüsünde {now}, bu ayarlarda {other}. Bazı yazılımlar bilmedikleri numaraları değiştirir. Ayarların bu motor sürücüsü için olduğundan eminim.',
    'write.check.otherModelStays':
        'Model numarası motor sürücüsünde {now}, bu ayarlarda {other}. Bu numara yazılmaz. Ayarların bu motor sürücüsü için olduğundan eminim.',
    'write.oldFunction':
        '{port}: kendi kendine öğrenmeden önce "{old}" idi, şimdi "{new}" olur.',
    'write.check.otherVersion':
        'Ayarlar başka bir donanım veya yazılım sürümünden ve burada başka bir anlama gelebilir. Her birini kontrol ettim.',
    'write.check.otherVersionStays':
        'Ayarlar başka bir donanım veya yazılım sürümünden ({other}) ve burada ({now}) başka bir anlama gelebilir. Her birini kontrol ettim. Sürüm numaraları yazılmaz.',
    'write.check.sameController':
        'Bu ayarlar yalnızca aynı türden bir motor sürücüsünden değil, tam olarak bu motor sürücüsünden. Kalibrasyon da değiştirilir. Yanlış bir kalibrasyon, motor sürücüsünün voltajı ve akımı yanlış ölçmesine neden olur.',
    'write.check.unknown':
        'Revvia motor sürücüsünde ne olduğunu bilmediği için neyin değişeceğini gösteremiyor. Yukarıdaki tüm ayarları kontrol ettim. Anlamı bilinmeyen veriler de gönderilir ve listede yok.',
    'write.check.unknownBackup':
        'Revvia motor sürücüsünde ne olduğunu bilmediği için neyin değişeceğini gösteremiyor. Bu ayarların hepsini, yukarıdaki değişikliklerle birlikte istiyorum. Anlamı bilinmeyen veriler de gönderilir.',
    'write.check.unknownModel':
        'Model ve sürümler CAN veri yolu üzerinden okunamaz. Bu yüzden Revvia, bu dosyanın bu motor sürücüsü için olup olmadığını kontrol edemez. Öyle olduğundan eminim.',
    'write.check.unknownData':
        'Anlamı bilinmeyen veriler de farklı. Bu motor sürücüsünde daha önce böyleydi ve onu geri istiyorum.',
    'write.saveNow': 'Şu Anki Ayarları Kaydet',
    'write.start': 'Motor Sürücüsüne Yaz',
    'write.blind': 'Önce Okumadan Yaz',
    'write.blindTitle': 'Önce okumadan yaz',
    'write.showForm': 'Yazılacak Diğer Değişiklikleri Göster',
    'write.blindHelp':
        'Yalnızca hiç yanıt vermeyen bir motor sürücüsü için. Yalnızca değişiklikler değil, tüm ayarlar gönderilir ve yedek yoktur. Yine de yanıt verirse hiçbir şey yazılmaz.',
    'write.blindOpen':
        'Bir ayar dosyası veya bu sayfanın sonundaki yedeklerden birini açın.',
    'write.blindList': 'Hiçbir şey açmazsanız aşağıdaki ayarlar gönderilir.',
    'write.notBlind': 'Bunu Yapma',
    'write.silentTitle': 'Motor sürücüsü yanıt vermiyor',
    'write.silent':
        '"Tekrar Dene" yardımcı olmazsa önce okumadan yazabilirsiniz.',
    'write.silentRestart':
        'Araç kapalıyken bu normaldir. Aracı tekrar açın, Revvia kendiliğinden devam eder. Devam etmezse "Tekrar Dene" düğmesine basın. Yalnızca bu da yardımcı olmazsa önce okumadan yazın.',
    'write.unreadable.title': 'Burada saklanan bir şey okunamıyor',
    'write.unreadable.some':
        'Bir yazma veya yedekle ilgili saklanan bazı veriler okunamıyor. Bozulmuş olabilir ve çözülmemiş bir sorunla ilgili olabilir. Olduğu gibi kalır.',
    'write.unreadable.all':
        'Yazmalar ve yedeklerle ilgili saklanan veriler okunamıyor, bu yüzden şu anda hiçbir şey yazılamaz. Bozulmuş veya daha yeni bir sürümden olabilir ve çözülmemiş bir sorunla ilgili olabilir. Olduğu gibi kalır. Daha yeni bir sürüm aramak için bu sayfayı yeniden yükleyin.',
    'write.unreadable.action': 'Bir Kenara Koy',
    'write.unreadable.question':
        'Revvia onsuz başlar ve içindekiler hakkında uyarmaz. Silinmez, yalnızca başka bir adla saklanır.',
    'write.everything': 'Tüm ayarlar değiştirilir',
    'write.factory.title': 'Saklanmayabileceği hâlde yazılsın mı?',
    'write.factory.question':
        'Marka olarak 15 sayısı bir fabrika modudur. 94 numaralı yazılımda ve bazı başka sürümlerde tam 2,1 V olan bir düşük voltaj sınırı da öyledir. Çoğu sürümde bu gerçek sınırdır ve bataryayı neredeyse hiç korumaz.\n\nFabrika modunda bir yazma, ayarların hiçbirini saklamaz; yalnızca modeli ve kimsenin okuyamadığı gizli üst sınırları saklar. Yeniden başlatmadan sonra eski ayarlar geri gelir. Motor sürücüsü 15 sayısını korursa salt okunur gibi görünür.\n\nBunu önlemek için iptal edin ve o değeri değiştirin.',
    'write.factory.action': 'Yine de Yaz',
    'write.factory.sent':
        'Marka olarak 15 sayısı, ayarların hiçbirini saklamayan bir fabrika modudur. Bazı sürümlerde tam 2,1 V olan bir düşük voltaj sınırı da aynıdır. Diğerlerinde bu, bataryayı neredeyse hiç korumayan gerçek sınırdır. Hangisi olduğunu yalnızca yeniden başlatma gösterir.',
    'write.learningNote':
        '⚠ Kendi kendine öğrenme açık. Motor bir sonraki açılışta kendiliğinden dönebilir.',
    'write.phase.reading': 'Motor sürücüsü okunuyor ve kontrol ediliyor',
    'write.phase.comparing': 'Okunuyor ve karşılaştırılıyor',
    'write.phase.restarting': 'Motor sürücüsü yeniden başlatılıyor',
    'write.phase.sending': 'Yazılıyor',
    'write.phase.verifying': 'Geri okunuyor ve karşılaştırılıyor',
    'write.attempt': 'Deneme: {count} / {total}. Bu yarım dakikayı bulabilir.',
    'write.keepOpen':
        'Aracı kapatmayın, hiçbir fişi çıkarmayın ve bu sayfayı kapatmayın.',
    'write.phaseCompare': 'Motor sürücüsünde hiçbir şey değiştirilmiyor.',
    'write.pages': 'Gönderilen parçalar: {count} / {total}.',
    'write.interrupted':
        'Yarıda kesildi, gönderilen parçalar: {count} / {total}. Değişiklikler yerinde, ama kalıp kalmadıklarını yalnızca yeniden başlatma gösterir.',
    'write.failed.interrupted': 'Yazma yarıda kesildi',
    'write.failed.refused': 'Bu sefer hiçbir şey gönderilmedi',
    'write.failed.compare': 'Karşılaştırma başarısız oldu',
    'write.failed.restart': 'Yeniden başlatma onaylanmadı',
    'write.failed.notRestarted': 'Motor sürücüsü yeniden başlatılmadı',
    'write.after.title': 'Ayarlar gönderildi. Sırada ne var?',
    'write.after.note':
        '"Yeniden Başlat" tahriki keser ve sonra karşılaştırır. Ayarların kalıp kalmadığını yalnızca bu gösterir. "Kontrol Et", yeniden başlatmadan karşılaştırır.',
    'write.restart.title': 'Motor sürücüsü yeniden başlatılsın mı?',
    'write.restart.note':
        'Bu, tahriki birkaç saniyeliğine keser ve sonra ayarları karşılaştırır. Gaz kumandasına dokunmayın.',
    'write.after.restart': 'Yeniden Başlat',
    'write.after.check': 'Kontrol Et',
    'write.after.done': 'Bitti',
    'write.notCompared':
        'Motor sürücüsünde ne olduğu hâlâ öncekinden daha iyi bilinmiyor. Bağlantıyı kontrol edin ve tekrar karşılaştırın.',
    'write.earlier': 'Son karşılaştırma: {time}',
    'write.earlier.details':
        'Bu karşılaştırma, motor sürücüsünde şu anda ne olduğunu söylemez.',
    'write.earlier.different':
        'Bu karşılaştırmadan sonra Revvia bir motor sürücüsünden başka ayarlar okudu, bu yüzden bu artık doğru olmayabilir.',
    'write.otherOpenTitle': 'Başka bir sorun çözülmedi',
    'write.otherOpen':
        'Bir motor sürücüsünde başka bir yazmadan kalan bir sorun hâlâ var.',
    'write.showOther': 'Onu Göster',
    'write.which':
        'Revvia bir motor sürücüsüne yazdı ({time}): {what}. Bu aynısı mı? Peki şu zamandan beri kapatılıp açıldı mı: {since}?',
    'write.whichSilent':
        'Revvia bir motor sürücüsüne yazdı ({time}): {what}. Bu aynısı mı?',
    'write.whichDifferent':
        'Ayarlar, Revvia’nın o zaman ({since}) bildiği ayarlar değil.',
    'write.whichTitle': 'Bu hangi motor sürücüsü?',
    'write.whichHelp':
        'Revvia aynı türden iki motor sürücüsünü birbirinden ayıramaz. Yanlışlıkla "Aynısı" seçeneğini seçerseniz diğerinin ayarlarını önerir. Emin değilseniz önce bunu öğrenin.',
    'write.whichOff':
        'Kapatıldığından emin değil misiniz? Kapatılmadığını söyleyin. Daha sonra kapatıp açabilirsiniz.',
    'write.isSame': 'Aynısı',
    'write.isSameOff': 'Aynısı, Kapatıldı',
    'write.isSameOn': 'Aynısı, Kapatılmadı',
    'write.isAnother': 'Başka Bir Motor Sürücüsü',
    'write.notConnected':
        'Bu, şu anda bağlı olan motor sürücüsüyle ilgili değil.',
    'write.notStored':
        'Bu, bu cihazda saklanamadı ve bu sayfa kapatıldığında veya yeniden yüklendiğinde kaybolur. Biraz yer açın veya gizli pencereden çıkın.',
    'write.written': 'Yazıldı ({time}): {what}.',
    'write.sent': 'Gönderildi ({time}): {what}.',
    'write.started': 'Başlatıldı ({time}): {what}.',
    'write.valueNow': '{field}: {value}',
    'write.canSettings': 'muhtemelen CAN hattı ayarları',
    'write.withoutField': 'CAN hattı ayarları veya anlamı bilinmeyen veriler',
    'write.unknownData': 'anlamı bilinmeyen veriler',
    'write.verdict.stored': 'Motor sürücüsünde şimdilik yeni ayarlar var',
    'write.verdict.kept': 'Motor sürücüsü yeni ayarları korudu',
    'write.verdict.storedBack':
        'Motor sürücüsünde şimdilik yine önceki ayarlar var',
    'write.verdict.keptBack': 'Motor sürücüsü önceki ayarları korudu',
    'write.verdict.storedAccepted':
        'Motor sürücüsünde, korumayı seçtikleriniz var',
    'write.verdict.keptAccepted':
        'Motor sürücüsü, korumayı seçtiklerinizi korudu',
    'write.verdict.left': 'Bu ayarların bir kısmı yazılmadı',
    'write.verdict.otherData': 'Ayarlar doğru, ama başka veriler farklı',
    'write.verdict.learned': 'Kendi kendine öğrenme ayarları değiştirdi',
    'write.verdict.memory':
        'Ayarların saklanıp saklanmadığını yalnızca yeniden başlatma gösterir',
    'write.verdict.mixed':
        'Başka bir şey yapmadan önce motor sürücüsünü yeniden başlatın',
    'write.verdict.failed': 'Motor sürücüsü ayarları saklamamış olabilir',
    'write.verdict.old': 'Motor sürücüsünde hâlâ eski ayarlar var',
    'write.verdict.lost': 'Motor sürücüsünde yine eski ayarlar var',
    'write.verdict.partly': 'Bazı şeyler olması gerektiği gibi değil',
    'write.verdict.unchecked': 'Ayarlar geri okundu, ama bir kontrol eksik',
    'write.verdict.unproven': 'Ayarlar motor sürücüsünde',
    'write.verdict.unknown': 'Motor sürücüsünde şu anda ne olduğu bilinmiyor',
    'write.stored.details':
        'İki kez geri okundu. Her şey olması gerektiği gibi.',
    'write.stored.unproven':
        'Motor sürücüsü, yeniden başlatmadan önce, gönderilenleri saklamamış olsa bile gösterebilir. Ayarların kalıp kalmadığını yalnızca yeniden başlatma gösterir.',
    'write.stored.others':
        'İki kez geri okundu. Diğer her şey olması gerektiği gibi.',
    'write.otherData.details':
        'İki kez geri okundu. Anlamı bilinen her ayar olması gerektiği gibi, ama başka bir şey farklı:',
    'write.otherData.meaning':
        'Bunun ne yaptığı bilinmiyor. Başkaları bunu başarılı olan bir yazmadan sonra gördü, bu yüzden normal olabilir.',
    'write.accepted.details':
        'Gönderileni değil, motor sürücüsünde olanı korumayı seçtiniz: {fields}.',
    'write.left.details': 'Yazılmadı. Motor sürücüsünde hâlâ olan: {fields}.',
    'write.memory.details':
        'Geri okundu ve olması gerektiği gibi. Motor sürücüsü ayrıca arıza 9’u, "Belleğe yazma", bildiriyor; bu, yeniden başlatmaya kadar normal olabilir. Ayarların saklanıp saklanmadığını yalnızca yeniden başlatma gösterir.',
    'write.mixed.details':
        'Motor sürücüsü bu yazmayı onaylamadı. Yeniden başlatılana kadar eski ve yeni ayarların bir karışımını gösterebilir; bu yüzden ondan önce hiçbir şey yazılamaz.',
    'write.waits':
        'Her şey gönderildiği gibi değil. Yeniden başlatmadan önce bu, neyin saklandığı hakkında hiçbir şey söylemez.',
    'write.fault9':
        'Arıza 9, "Belleğe yazma", bir yazma ile yeniden başlatma arasında normaldir. Ayarların saklanıp saklanmadığı hakkında hiçbir şey söylemez.',
    'write.failed.details':
        'Arıza 9, "Belleğe yazma", yeniden başlatmadan sonra hâlâ var. Bu beklenen bir durum değil. Belki saklanan ayarlarda bir sorun vardır.',
    'write.kept.details':
        'Karşılaştırma zamanı: {time}, motor sürücüsünün yeniden başlatılmasından sonra. Her şey olması gerektiği gibi.',
    'write.learned.details': 'Kendi kendine öğrenmenin buldukları: {values}.',
    'write.old.details':
        'İki kez geri okundu. Bunlar, bu yazmadan veya yanlış giden daha önceki bir yazmadan önceki, doğru olan son ayarlar.',
    'write.old.kept':
        'Motor sürücüsünün yeniden başlatılmasından sonra okundu. Bunlar doğru olan son ayarlar.',
    'write.old.waits':
        'Değişiklikler yerinde değil. Neyin saklandığını yalnızca yeniden başlatma gösterir.',
    'write.old.refused':
        'Her şey gönderildi, ama değişiklikler yerinde değil. Bazı motor sürücüleri değişikliklere izin vermez.',
    'write.old.interrupted':
        'Yazma yarıda kesildi ve ondan hiçbir şey yerinde değil.',
    'write.old.lost':
        'Yeni ayarlar yazmadan sonra yerindeydi, ama motor sürücüsü onları korumadı.',
    'write.count': 'Gönderildiği gibi olanlar: {count} / {total}.',
    'write.stillOld': '{field}: hâlâ {now}. Olması gereken: {wanted}.',
    'write.isOther': '{field}: şu anda {now}. Olması gereken: {wanted}.',
    'write.alsoOther': 'Ayrıca farklı olanlar: {fields}.',
    'write.canOther':
        'Muhtemelen CAN hattı ayarları: şu anda {now}. Olması gereken: {wanted}.',
    'write.noMemoryState':
        'Motor sürücüsü bir arızası olup olmadığını söylemedi.',
    'write.notConfirmed':
        'Motor sürücüsü ayarları aldığını onaylamadı. Bu, bu sürüm için normal olabilir. Yeniden başlatmadan sonra tekrar kontrol edin.',
    'write.otherBytes': 'Anlamı bilinmeyen veriler değişti, yerleri: {bytes}.',
    'write.unknown.details':
        'Ayarlar gönderildi, ama geri okunamadı. Motor sürücüsünde hepsi, bir kısmı veya hiçbiri olabilir.',
    'write.unknown.blind':
        'Her şey gönderildi, ama motor sürücüsü yanıt vermedi. Yeniden başlatmaya kadar bu normaldir.',
    'write.others': 'Bu işe yaramazsa veya istediğiniz bu değilse:',
    'write.step.doNotDrive': 'Bu çözülene kadar aracı kullanmayın.',
    'write.step.doNotDriveThat': 'Bu çözülene kadar o aracı kullanmayın.',
    'write.step.keepOn': 'Mümkünse aracı şimdilik açık bırakın.',
    'write.step.connect': 'Fişleri kontrol edin ve tekrar bağlanın.',
    'write.step.compare':
        'Okuyun ve karşılaştırın. Bu hiçbir şeyi değiştirmez.',
    'write.step.compareAfter':
        'Revvia sorduğunda "Aynısı, Kapatıldı" seçeneğini seçin. Sormazsa "Kapatılıp Açıldı, Karşılaştır" düğmesini kullanın.',
    'write.step.restart': 'Aracı kapatın, birkaç saniye bekleyin ve açın.',
    'write.step.anyway':
        'Veya ayarların uyuşması sizin için yeterliyse "Yine de Kontrol Et" düğmesini kullanın.',
    'write.step.restartButton':
        '"Motor Sürücüsünü Yeniden Başlat" düğmesine basın. Gerisini Revvia yapar. Bu işe yaramazsa şu adımları izleyin:',
    'write.step.restartNow': 'Aracı kapatıp tekrar açın.',
    'write.step.restartToUse':
        'Aracı kapatın, birkaç saniye bekleyin ve açın. Bazı ayarlar belki ancak bundan sonra kullanılır.',
    'write.step.learning':
        '⚠ Kendi kendine öğrenme açık: Motor bir sonraki açılışta kendiliğinden dönebilir. Önce motoru sağlam biçimde monte edin veya aracı, tahrik tekerlekleri yerden kaldırılmış durumda sehpaya alın.',
    'write.step.learningRestart':
        'Aracı kapatın, 10 saniye bekleyin ve açın. Motorun bitirmesini bekleyin.',
    'write.step.learningPort':
        'Motor bitirdiğinde bu porta eski işlevini geri verin ve bunu yazın: {ports}. Yedeğin tamamını yazmayın. Bu, öğrenilenleri geri alır.',
    'write.step.checkAgain':
        'Revvia sorduğunda "Aynısı, Kapatıldı" seçeneğini seçin. Sormazsa "Kapatılıp Açıldı, Karşılaştır" düğmesini kullanın. Ayarların korunduğunu yalnızca bu gösterir.',
    'write.step.checkMemory':
        'Revvia sorduğunda "Aynısı, Kapatıldı" seçeneğini seçin. Sormazsa "Kapatılıp Açıldı, Karşılaştır" düğmesini kullanın.',
    'write.step.checkOld':
        'Revvia sorduğunda "Aynısı, Kapatıldı" seçeneğini seçin. Sormazsa "Kapatılıp Açıldı, Karşılaştır" düğmesini kullanın. Eski ayarların kaldığını yalnızca bu gösterir.',
    'write.step.canId':
        'Açılıştan sonra yanıt yok mu? CAN kimliği veya CAN hattı ayarları artık farklı olabilir. "Tekrar Dene" düğmesine basın; Revvia o zaman diğer CAN kimliklerini de arar. Bu yardımcı olmazsa seri bağlantı soketini kullanın veya eski ayarları önce okumadan yazın.',
    'write.step.power':
        'Yanıt vermezse aracı kapatın, 10 saniye bekleyin, açın ve tekrar bağlanın.',
    'write.step.oldAgain':
        'Motor sürücüsünde önceki ayarlar var, o zamandan beri gönderilenlerden ise hiçbiri yok. Bir kez daha deneyebilirsiniz.',
    'write.step.tryAgain':
        'Bir kez daha denemek için "Olması Gerekenleri Aç" düğmesini kullanın ve bunları yazın.',
    'write.step.memoryStays':
        'O zamana kadar ayarların kalıp kalmayacağını kimse bilmez. Arıza yeniden başlatmadan sonra hâlâ varsa belki saklanan ayarlarda bir sorun vardır.',
    'write.step.repair':
        'Motor sürücüsünün onarılması gerekebilir. Onu yeniden başlatıp bir kez daha karşılaştırabilirsiniz.',
    'write.step.accept':
        'Motor sürücüsü bu değerleri hiç kabul etmiyorsa veya onları başka bir yazılımla değiştirdiyseniz motor sürücüsünde olanı koruyabilirsiniz.',
    'write.step.keep':
        'Revvia hâlâ farklı olan şeyi yazamaz. Motor sürücüsünde olanı koruyabilirsiniz.',
    'write.step.keepOther':
        'Fark kalırsa ve her şey çalışıyorsa "Motor Sürücüsündekini Koru" düğmesini kullanın. O zaman Revvia uyarmayı bırakır.',
    'write.step.report': 'Sorun raporunu kaydedin ve onunla yardım isteyin.',
    'write.step.wrongOne':
        'Bu aslında başka bir motor sürücüsüyse ona yazmayın. Tekrar bağlanın ve "Başka Bir Motor Sürücüsü" seçeneğini seçin.',
    'write.step.model':
        'Revvia, okuduktan sonra model numarasını asla yazmaz. Orijinal yazılım bilmediği bir numarayı 5 yapar ve öyle kalır.',
    'write.step.maybeLearned':
        'Motor, yazmadan sonra kendi kendine öğrenmeyi yaptıysa "Motor Sürücüsündekini Koru" düğmesini kullanın. Yapmadıysa motor sürücüsü gönderilenleri korumamıştır: "Olması Gerekenleri Aç" düğmesini kullanın ve bunları yazın.',
    'write.step.writeAgain':
        '"Olması Gerekenleri Aç" düğmesini kullanın ve bunları yazın.',
    'write.step.stop':
        'Aynısını tekrar yazmayın, çünkü işe yaramadı. Sorun raporunu kaydedin ve onunla yardım isteyin.',
    'write.step.factory':
        'Aynısını tekrar yazmayın. Bir fabrika modunda bir yazma, ayarların hiçbirini saklamaz, yalnızca gizli üst sınırları saklar. Marka olarak 15 sayısı bunu başlatabilir, bazı sürümlerde tam 2,1 V olan bir düşük voltaj sınırı da. Aşağıdaki bağlantı çıkış yolunu açıklar.',
    'write.step.limited':
        'Aynısını tekrar yazmayın. Motor sürücüsü değeri, Revvia’nın okuyamadığı ve değiştiremediği gizli bir sınıra düşürmüş olabilir. Sorun raporunu kaydedin veya düşük değerle devam edin.',
    'write.step.restore':
        'Geri dönmek için "Önceki Ayarları Aç" düğmesini kullanın ve onları yazın.',
    'write.step.noBackup':
        'Bu yazmanın yedeği yok. Geri dönmek için bir ayar dosyası açın ve onu yazın.',
    'write.step.connectThat':
        'Ayarların yazıldığı motor sürücüsünü bağlayın ve aynısı olduğunu söyleyin. Sonra karşılaştırılır.',
    'write.step.blind':
        'Motor sürücüsü hiç yanıt vermiyorsa aşağıdaki düğmelerle ayarları açın ve önce okumadan yazın. Bu, motor sürücüsü bağlıyken ve yanıt vermezken sunulur.',
    'write.step.blindHelp':
        'Motor sürücüsünün seri bağlantı soketini kullanın veya aşağıdan sorun raporunu kaydedip yardım isteyin.',
    'write.button.compare': 'Oku ve Karşılaştır',
    'write.button.connect': 'Bağlan',
    'write.button.isSame': 'Aslında Aynısı',
    'write.button.report': 'Sorun Raporunu Kaydet',
    'write.button.restart': 'Motor Sürücüsünü Yeniden Başlat',
    'write.button.restarted': 'Kapatılıp Açıldı, Karşılaştır',
    'write.button.accept': 'Motor Sürücüsündekini Koru',
    'write.button.anyway': 'Yine de Kontrol Et',
    'write.button.base': 'Önceki Ayarları Aç',
    'write.button.wanted': 'Olması Gerekenleri Aç',
    'write.button.close': 'Bu Mesajı Kapat',
    'write.closeTitle': 'Bu uyarı kapatılsın mı?',
    'write.closeQuestion':
        'Sorun çözülmedi ve Revvia size bunu bir daha hatırlatmaz. Yalnızca bir sonraki yazmadan önce bunun hangi motor sürücüsü olduğunu sorar.',
    'write.closeAction': 'Uyarıyı Kapat',
    'write.acceptTitle': 'Motor sürücüsündeki korunsun mu?',
    'write.acceptQuestion':
        'Revvia bu değerleri doğru kabul eder ve uyarmayı bırakır.',
    'write.backups': 'Bu cihazdaki yedekler',
    'write.backupsHelp':
        'Son 20 yazmanın her birinden öncesi. Bu sayfanın verileri temizlenirse silinirler.',
    'write.backupLabel': '{time}, şu değişiklikten önce: {what}',
    'write.sentName': 'İstenen ({time})',
    'write.beforeName': 'Öncesi ({time})',
    'write.open': 'Aç',
    'write.openLabel': 'Aç: {name}',
    'write.showAll': 'Tümünü Göster',
    'write.showRows': 'Tüm Ayarları Göster',
    'write.save': 'Dosya Olarak Kaydet',
    'write.saveLabel': 'Dosya olarak kaydet: {name}',

    // What a dangerous change can do
    'risk.batteryCurrent':
        'Frenlemeyle şarj ederken de, aşırı batarya akımı motor sürücüsünü yakabilir. Bataryanın koruması da sürüş sırasında gücü kesebilir.',
    'risk.brakeSwitch':
        'Bu, fren anahtarıyla uyuşmazsa siz fren yaparken motor çekmeye devam edebilir. Diğer sürümlerde bu, motor gürültüsünü azaltmadır ve motor yüksek hızda fazla hızlı dönebilir.',
    'risk.calibration':
        'Yanlış bir sayı ile voltaj ve akım sınırları bataryayı ve motor sürücüsünü korumayabilir. Kılavuzlar bunu değiştirmeye gerek görmüyor.',
    'risk.canId':
        'Bu, muhtemelen motor sürücüsünün CAN kimliğini değiştirir. Diğer programlar ve gösterge ona artık ulaşamayabilir.',
    'risk.directionPort':
        'Adına göre bu, motorun yönünü, belki de bir açı kadar, değiştirir. Uyuşmazsa motor sarsılabilir, yanlış yöne dönebilir veya kontrolden çıkabilir; belki sürüş sırasında da.',
    'risk.fluxWeakening':
        'Fazlası, motorun mıknatıslarını kalıcı olarak zayıflatabilir ve motor sürücüsünü yakabilir.',
    'risk.interlockPort':
        'Adına göre bu, park durumunda veya sele boşken olduğu gibi belirli durumlarda motoru durdurur. O olmadan veya yanlış bir sinyalle motor beklenmedik şekilde çalışabilir.',
    'risk.limpHomePort':
        'Bu açıkken araç, gaz kumandası olmadan ileri veya geri gidebilir. Bunun için genellikle önce gaz kumandasında veya frende bir arıza olması gerekir, ancak her sürümde değil. Bu tekrar kapatıldıktan sonra da araç gitmeye devam edebilir. O zaman freni basılı tutun ve aracı kapatın. Eve dönüş modunu yalnızca tahrik tekerlekleri yerden kesilmişken deneyin.',
    'risk.motorMatch':
        'Bu, motorla uyuşmazsa motor sarsılabilir, yanlış yöne dönebilir veya kontrolden çıkabilir.',
    'risk.outputPort':
        'Motor sürücüsü bu durumda pini okumak yerine ona çıkış verir. Pinde bir anahtar veya sensör varsa motor sürücüsü zarar görebilir.',
    'risk.overvoltage':
        'Çok yüksekse batarya ve motor sürücüsü zarar görebilir.',
    'risk.phaseCurrent':
        'Kılavuzlar faz akımının yalnızca düşürülmesini söylüyor. Fazlası veya çok uzun sürmesi motor sürücüsünü aşırı ısıtır ve yakar.',
    'risk.powerPort':
        'Ana röle veya onun ön şarjı için. Yanlışsa araç açılmayabilir, sürüş sırasında gücü kesilebilir veya röle zarar görebilir.',
    'risk.regeneration':
        'Bu, bataryayı şarj eder. Fazla olursa bataryanın koruması bataryayı kapatabilir ve motor sürücüsü yanabilir.',
    'risk.reversePort':
        'Bu açıkken araç, gaz kumandası olmadan kendiliğinden geri gidebilir. Fren aracı tutar. Bazı sürümlerde bu, tekrar kapalı olduğunda bitmeyebilir, yalnızca araç kapatıldığında biter. Yalnızca tahrik tekerlekleri yerden kesilmişken deneyin.',
    'risk.reverseSpeed':
        'Bir kılavuz, kaza tehlikesi nedeniyle geri viteste %30’dan fazlasının kullanılmamasını söylüyor.',
    'risk.safetyPort':
        'Fren, yan ayak veya acil durdurma için. Yanlışsa motor, durması gerektiğinde çalışmaya devam edebilir veya fren sürüş sırasında devreye girebilir.',
    'risk.secureBoot':
        'Araç, emniyet anahtarı kullanılmadan, açılır açılmaz sürüşe hazır olabilir. Motor beklenmedik şekilde dönebilir.',
    'risk.selfLearning':
        'Motor, açısını ve kutup çiftlerini öğrenmek için bir sonraki açılışta kendiliğinden dönebilir. Onu sağlam biçimde monte edin veya aracı, tahrik tekerlekleri yerden kaldırılmış durumda sehpaya alın. Sonra porta eski işlevini geri verin. Bunu yalnızca bazı sürümler yapar.',
    'risk.startPhaseCurrent':
        'Bir kılavuz, kalkış faz akımının faz akımı sınırından yüksek olmaması gerektiğini söylüyor. Motor sürücüsü aşırı ısınabilir ve yanabilir.',
    'risk.temperature':
        'Motor veya motor sürücüsü, koruma devreye girmeden önce daha fazla ısınır ve zarar görebilir.',
    'risk.temperaturePort':
        'Bu portta motor sıcaklık sensörü var. Doğru işlev olmadan motor sürücüsü motorun çok ısındığını fark etmeyebilir. Kılavuzlar bunun değiştirilmemesini söylüyor.',
    'risk.throttleEnd':
        'Tam güç bu voltajda başlar. Daha düşükse gaz kumandasını biraz açmak bile tam güç verebilir.',
    'risk.throttlePort':
        'Bazı sürümlerde bu, gaz bilgisini CAN hattından alır. Motor, gaz kumandası kullanılmadan dönebilir veya gaz kumandasına uymayabilir.',
    'risk.throttleProtect':
        'Motor sürücüsü, gaz kumandasının kopuk bir kablosunu fark etmeyebilir. Motor, gaz kumandası kullanılmadan çalışabilir.',
    'risk.throttleStart':
        'Bu değer, kapalı gaz kumandasının voltajından düşükse motor, araç açılır açılmaz kendiliğinden çalışabilir.',

    // Electrical safety
    'risk.undervoltage':
        'Batarya aşırı boşalabilir. Koruması onu yük altındayken kapatırsa motor sürücüsü yanabilir.',
    'risk.weakFlux':
        'Yanlış bir sayı ile motor yüksek hızda sarsılabilir, güç kaybedebilir veya çok ısınabilir. Bir kılavuz bunun değiştirilmemesini söylüyor. Küçük adımlarla ilerleyin ve motor ekseni değerlerine bakın.',
    'risk.brand':
        '15 bir marka değildir. O zaman bir yazma, ayarların hiçbirini saklamaz, yalnızca modeli ve gizli üst sınırları saklar ve motor sürücüsü salt okunur gibi görünür.',
    'risk.currentTimeOff':
        'Bir yazılım sürümünde spor modu akım sınırı o zaman, "Şarj akımı sınırı" değerine düşmek yerine, her viteste sürekli geçerli olur.',
    'risk.hillDescent':
        'Bir kılavuz, motor mili gevşeyebileceği için bunun hub motorlara uygun olmadığını söylüyor.',
    'risk.hillHold':
        'Motor sürücüsü çok ısındığında tutmayı bırakır ve araç kayıp gidebilir.',
    'risk.phaseTime':
        'Çok uzun süren aşırı akım motor sürücüsünü aşırı ısıtır ve yakar. 0 bu korumayı kapatır.',
    'risk.rateOfDecline':
        'Gaz kumandasını kapattıktan sonra motor beklediğinizden daha uzun süre çekmeye devam edebilir.',
    'risk.speedLimitsOff':
        'Vitesler, hız sınırlayıcı, geri vites ve itme desteği için olan sınırlar yalnızca bu açıkken çalışır. Araç, geri viteste de, beklenenden çok daha hızlı gidebilir.',
    'risk.startingTorque':
        '0’dan büyük bir değerle araç, açıldığında kendiliğinden hareket edebilir.',
    'safety.highVoltage':
        'Tehlike, yüksek voltaj: 48 ile 96 V arası, dolu bataryada daha fazlası. Elektrik çarpması veya kısa devre, araç kapalıyken de öldürebilir.',
    'safety.wiring': 'Yüksek voltaj, araç kapalıyken de.',
    'notice.bridge.busFailed':
        'CAN hattında çok fazla hata oldu, bu yüzden adaptör göndermeyi durdurdu. Fişleri ve kabloları kontrol edin, sonra bağlantıyı kesip yeniden bağlanın.',
    'notice.bridge.otherAdapter':
        'Başka bir adaptör de motor sürücüsüyle konuşuyor. Bağlantısını kesin veya fişini çıkarın.',
    'notice.bridge.pair':
        'Cihazınız eşleştirme isterse kabul edin. Bu adaptör bu cihaz için yeni mi, ya da adaptör bu cihazı unuttu mu? O zaman bu cihazın Bluetooth ayarlarında varsa "Revvia CAN Bridge" kaydını kaldırın. Adaptörün büyük düğmesini, camgöbeği renkte (mavi-yeşil) yanıp sönene kadar 3 saniye basılı tutun, bırakın ve 60 saniye içinde yeniden bağlanın.',
    'notice.bridge.vehicle':
        'Adaptör CAN hattında hiçbir şey duymuyor. Aracı açın ve fişleri kontrol edin.',

    // Messages above the tabs
    'notice.cancelled':
        'Adaptör seçilmedi. Listede yoksa fişini ve elektrik aldığını kontrol edin.',
    'notice.closing': 'Önce son bağlantı kapatılıyor.',
    'notice.connecting':
        'Bağlanıyor. Tarayıcı bir liste gösterirse adaptörünüzü seçin.',
    'notice.file': 'Gösterilen dosya: {name}, motor sürücüsü değil.',
    'notice.fileUnknown':
        'Gösterilen dosya: {name}. Motor sürücüsünde başka ayarlar olabilir.',
    'notice.fileSame':
        'Gösterilen dosya: {name}. Motor sürücüsünde aynı ayarlar var.',
    'notice.last':
        'Okunma zamanı: {time}, canlı değil. Motor sürücüsündekiler şu anda farklı olabilir.',
    'notice.locked':
        'Bu motor sürücüsü kilitli. Marka olarak 15 sayısıyla, yazdığınız ayarların hiçbirini saklamaz.',
    'notice.channel':
        'Bu motor sürücüsü şu CAN kanalını kullanıyor: {channel}. Bu yüzden diğer cihazlar onu duymayabilir. Motor sürücüsü A kanalına dönene kadar aracı açık bırakın.',
    'notice.noAnswer':
        'Motor sürücüsünden yanıt yok. Aracı açın ve adaptörü kontrol edin.',
    'notice.noAnswerBluetooth':
        'Yaygın Bluetooth adaptöründe CAN hattı yoktur. Yalnızca motor sürücüsünün seri bağlantı soketinde çalışır.',
    'notice.write.running':
        'Ayarlar motor sürücüsüne yazılıyor. Aracı açık bırakın.',
    'notice.write.problem': 'Bir yazma iyi bitmedi.',
    'notice.write.compare':
        'Yeni ayarlar bir yeniden başlatmadan sonra henüz karşılaştırılmadı. Aracı kapatıp açın, bağlanın ve karşılaştırın.',
    'notice.write.compareOld':
        'Motor sürücüsünde son yazmadan önceki ayarlar var. Aracı kapatıp açın, bağlanın ve karşılaştırın.',
    'notice.write.memory':
        'Son yazmanın neyi sakladığını yalnızca yeniden başlatma gösterir. Aracı kapatıp açın, bağlanın ve karşılaştırın.',
    'notice.write.otherData':
        'Son yazmadan sonra anlamı bilinmeyen bazı veriler farklı. Bu normal olabilir.',
    'notice.write.unreadable':
        'Bir yazmayla ilgili saklanan bazı veriler okunamıyor. Çözülmemiş bir sorunla ilgili olabilir.',
    'notice.silent':
        'Motor sürücüsü hiç yanıt vermiyorsa önce okumadan da yazabilirsiniz.',
    'notice.write.learning':
        'Bir port hâlâ kendi kendine öğrenmeye ayarlı. Motor bir sonraki açılışta kendiliğinden dönebilir. Bittiğinde porta eski işlevini geri verin.',
    'notice.reconnecting': 'Bağlantı koptu. Yeniden bağlanıyor ...',

    // Tabs without settings

    // What happened to changes that were not stored in the controller
    'edits.discarded':
        'Değişiklikleriniz silindi, çünkü motor sürücüsünde şimdi başka ayarlar var. Başka bir motor sürücüsü olabilir. Silinenler: {fields}.',
    'edits.fileDiscarded':
        'Dosya kapatıldı veya yerine başkası açıldı. Silinen değişiklikler: {fields}.',
    'edits.kept':
        'Yeni bağlantı, aynı ayarlar, bu yüzden değişiklikleriniz duruyor: {fields}. Bu başka bir motor sürücüsüyse onları geri alın.',
    'empty.noAnswer':
        'Motor sürücüsü yanıt verene kadar gösterilecek bir şey yok.',
    'empty.notConnected':
        'Bir motor sürücüsüne bağlanın veya bir ayar dosyası açın.',
    'empty.unsupported':
        'Bu tarayıcı bir motor sürücüsüne bağlanamaz, ama bir ayar dosyası açabilirsiniz.',
    'empty.waiting': 'Motor sürücüsü bekleniyor.',

    // Times
    'time.minutes': '{count} dk',
    'time.seconds': '{count} sn',

    // File tab
    'file.settings': 'Ayarlar',
    'file.open': 'Ayar Dosyası Aç',
    'file.saveSettings': 'Ayar Dosyasını Kaydet',
    'file.changes': 'Kaydedilen dosyanın içeriği: {changes}.',
    'file.read': 'Tekrar Oku',
    'file.showFile': 'Açılan Dosyayı Göster',
    'file.writing': 'Yedekler ve yazma',
    'file.backups': 'Yedekler ve Yazma',
    'file.live': 'Canlı veriler',
    'file.liveHelp':
        'Uygulama açıldığından beri. Uygulama kapatılınca silinir.',
    'file.saveLive': 'Canlı Verileri Kaydet (CSV)',
    'file.clearLive': 'Canlı Verileri Sil',
    'file.clearLiveQuestion':
        'Grafikler, istatistikler ve arızalar silinsin mi? Bu geri alınamaz.',
    'file.liveCleared': 'Canlı veriler silindi',
    'file.report': 'Sorun raporu',
    'file.reportHelp':
        'Bir şey çalışmadığında geliştirici için. Önceki bağlantılardakiler de dahil, ayarlarınızı, adaptörleri, tarayıcınızı ve telefon modelinizi içerir. Raporu alan herkes bunları okuyabilir.',
    'file.saveReport': 'Sorun Raporunu Kaydet',
    'file.eraseReport': 'Sorun Raporunu Sil',
    'file.eraseReportQuestion':
        'Sorun raporu silinsin mi? Bir sorunu tekrar oluşturmak zor olabilir. Bu geri alınamaz.',
    'file.reportErased': 'Sorun raporu silindi',
    'file.saved': 'İndirilenlere kaydedildi: {name}',
    'file.savedChanges':
        'Kaydedildi: {name}, içeriği: {changes}. Motor sürücüsü değişmedi.',
    'file.without': 'Kullanılamadığı için dosyada olmayanlar: {fields}.',
    'file.unfinished': 'Tamamlanmadığı için dosyada olmayanlar: {fields}.',
    'source.none': 'Henüz kaydedilecek ayar yok.',
    'source.controller':
        'Şu an gösterilen: motor sürücüsü, okunma zamanı {time}.',
    'source.expired':
        'Şu an gösterilen: motor sürücüsü, okunma zamanı {time}. O zamandan beri her zaman yanıt vermedi ve şu anda farklı olabilir.',
    'source.file': 'Şu an gösterilen: {name} dosyası, motor sürücüsü değil.',
    'source.last':
        'Şu an gösterilen: motor sürücüsü, bağlantı kesilmeden önce okundu, saat {time}. Canlı değil.',

    // Saved settings and comparing
    'saved.title': 'Kaydedilen Ayarlar',
    'saved.link': 'Kaydedilen Ayarlar ve Karşılaştırma',
    'saved.new': 'Bir adla kaydet',
    'saved.name': 'Ad',
    'saved.note': 'Not',
    'saved.save': 'Kaydet',
    'saved.done': 'Kaydedildi: {name}',
    'saved.withChanges': 'Yaptığınız {changes} dahildir.',
    'saved.without': 'Henüz kullanılamadığı için dahil olmayanlar: {fields}.',
    'saved.noName': 'Bir ad girin.',
    'saved.nameTaken': 'Bu ad zaten kullanılıyor.',
    'saved.failed':
        'Bu saklanamadı. Tarayıcıda bunun için yer yok veya tarayıcı buna izin vermiyor.',
    'saved.unreadable':
        'Burada saklananlar bozuk veya Revvia’nın daha yeni bir sürümünden. Değiştirilmez.',
    'saved.gone': 'Bu ayarlar başka bir sekmede silindi.',
    'saved.list': 'Bu tarayıcıda kayıtlı',
    'saved.none': 'Henüz hiçbir şey kaydedilmedi.',
    'saved.help':
        'Bu sayfanın verileri temizlenirse silinirler. Önemli olanları dosya olarak da kaydedin.',
    'saved.rename': 'Yeniden Adlandır',
    'saved.renameLabel': 'Yeniden adlandır: {name}',
    'saved.delete': 'Sil',
    'saved.deleteQuestion':
        'Bu kaydedilen ayarlar silinsin mi? Bu geri alınamaz.',
    'saved.sameAsController': 'Motor sürücüsüyle aynı',
    'saved.different': 'Motor sürücüsünden farklar: {count}',
    'saved.same': 'Motor sürücüsündeki ayarlar şununla aynı: {name}.',
    'saved.differentFrom':
        'Motor sürücüsünün "{name}" ayarlarından farklı olan ayarları: {count}.',
    'saved.compare': 'Karşılaştır',
    'saved.compareLabel': 'Karşılaştır: {name}',
    'saved.compareHelp':
        'Bunun için ayarları kaydedin, bir dosya açın veya motor sürücüsünü okuyun.',
    'saved.controller': 'Motor sürücüsü, okunma zamanı {time}',
    'saved.file': 'Dosya: {name}',
    'saved.backup': 'Yedek: {name}',
    'saved.count': 'Farklar: {count}',
    'saved.noDifference': 'Fark yok',
    'saved.ignored':
        'Motor sürücüsü bunları kendisi değiştirdiği için karşılaştırılmayanlar: bayt {bytes}.',
    'saved.unknownData': 'Anlamı bilinmeyen veriler',
    'saved.byte': 'Bayt {number}',

    // Problems. The code of the problem is added to these.
    'problem.unknown': 'Bir şeyler ters gitti. Ayrıntılar:',
    'problem.alreadyConnected': 'Başka bir bağlantı hâlâ açık. Önce onu kesin.',
    'problem.blocked':
        'Tarayıcı adaptörü engelledi. Bu sayfanın izinlerini kontrol edin ve sayfayı yeniden yükleyin.',
    'problem.bluetoothUnavailable':
        'Bluetooth kullanılamıyor. Bluetooth’u açın ve tarayıcı için izin verin.',
    'problem.bluetoothUnreachable':
        'Adaptör yanıt vermedi. Elektrik aldığını kontrol edin, yaklaşın ve diğer cihazlarla bağlantısını kesin.',
    'problem.bluetoothLost':
        'Bluetooth bağlantısı koptu. Yaklaşın ve yeniden bağlanın.',
    'problem.notAnAdapter':
        'Bu cihaz bir seri adaptör değil. Yeniden bağlanın ve başka birini seçin.',
    'problem.adapterUnsupported':
        'Bu Bluetooth adaptörü henüz desteklenmiyor. Lütfen Dosya sekmesinde sorun raporunu kaydedin ve geliştiriciye gönderin.',
    'problem.bridgeBusFailed':
        'CAN hattında çok fazla hata oldu, bu yüzden hiçbir şey gönderilmedi. Fişleri ve kabloları kontrol edin, sonra bağlantıyı kesip yeniden bağlanın.',
    'problem.bridgeForSettings':
        'Bu adaptör ayarlar için bağlı. Önce "Bağlantı" sayfasında bağlantısını kesin, sonra kaydı tekrar başlatın.',
    'problem.bridgeInUse':
        'Başka bir telefon, bilgisayar veya program bu adaptörü Bluetooth veya USB ile kullanıyor. Önce oradaki bağlantısını kesin, sonra tekrar deneyin.',
    'problem.bridgeIncomplete':
        'Bazı ayarlar motor sürücüsüne ulaşmadı, bu yüzden motor sürücüsü hiçbir şey saklamadı.',
    'problem.bridgeNoUsb':
        'USB üzerinden yanıt yok. Bunun için yazılımı 2.2 veya daha yeni sürüm olan bir Revvia CAN Bridge gerekir. Sürümü daha eskiyse en yenisini yükleyin veya Bluetooth ile bağlanın.',
    'problem.bridgeNotRestarted':
        'Adaptör motor sürücüsünü yeniden başlatmadı. Aracı kapatıp açın.',
    'problem.bridgeNotSent':
        'Adaptör hiçbir şey yazmadı. Ayarları kontrol edin ve tekrar deneyin.',
    'problem.bridgeReadFirst':
        'Bu adaptör, bir motor sürücüsüne ancak ayarlarını okuduktan sonra yazar.',
    'problem.bridgeRecords':
        'Bu adaptör şu anda kayıt yapıyor. Önce "CAN Kaydı" sayfasında kaydı durdurun, sonra yeniden bağlanın.',
    'problem.bridgeRefused':
        'Motor sürücüsü ayarları reddetti ve hiçbir şey saklamadı.',
    'problem.bridgeSilent':
        'Adaptör CAN hattında hiçbir şey duymuyor. Aracı açın, fişleri kontrol edin ve yeniden bağlanın.',
    'problem.bridgeSmallPackets':
        'Bluetooth burada yalnızca küçük paketler gönderiyor ve ayarlar için daha büyükleri gerekiyor. Bağlantıyı kesip yeniden bağlanın. Bu yardımcı olmazsa başka bir telefon veya bilgisayar kullanın.',
    'problem.bridgeTooOld':
        'Bu Revvia CAN Bridge üzerindeki yazılım bunun için çok eski. En yenisini yükleyin.',
    'problem.bridgeUnreachable':
        'Adaptör yanıt vermedi. Elektrik aldığını kontrol edin, yaklaşın ve diğer cihazlarla bağlantısını kesin. Adaptör bu cihazı unuttu mu? O zaman bu cihazın Bluetooth ayarlarında "Revvia CAN Bridge" kaydını kaldırın, adaptörün büyük düğmesini camgöbeği renkte yanıp sönene kadar 3 saniye basılı tutun ve 60 saniye içinde yeniden bağlanın.',
    'problem.bridgeUnsupported': 'Bu adaptör bunu yapamaz.',
    'problem.cableLost':
        'Adaptörle bağlantı koptu. USB fişini kontrol edin ve yeniden bağlanın.',
    'problem.cableOpen':
        'Adaptör açılamadı. Onu kullanan diğer programları ve sayfaları kapatın veya adaptörü tekrar takın.',
    'problem.cableUnsupported':
        'Bu USB cihazı bu şekilde çalışmıyor. Diğer USB yöntemini veya başka bir adaptörü deneyin.',
    'problem.sendStuck': 'Adaptör veri almayı bıraktı. Yeniden bağlanın.',
    'problem.sendFailed': 'Adaptöre gönderme başarısız oldu. Yeniden bağlanın.',
    'problem.notPaired':
        'Adaptör bu cihazı tanımıyor. "Revvia CAN Bridge" bu cihazın Bluetooth ayarlarında varsa önce onu oradan kaldırın. Sonra adaptörün büyük düğmesini camgöbeği renkte yanıp sönene kadar 3 saniye basılı tutun, 60 saniye içinde tekrar başlatın ve eşleştirmeye izin verin. Işık sabit yeşil yanmaya başladıysa ama bu cihaz bağlanmadıysa başka bir cihaz eşleştirilmiştir: hepsini unutturmak için düğmeyi 10 saniye basılı tutun ve yeniden eşleştirin.',
    'problem.notListening':
        'Adaptör şu anda yalnızca dinlemiyor, bu yüzden hiçbir şey kaydedilmiyor. Başka bir sekme veya program onu kullanıyorsa önce orada bağlantısını kesin, sonra kaydı tekrar başlatın. Aksi halde adaptörü araçtan ayırın.',
    'problem.notRecordingAdapter':
        'Bu, Revvia CAN Bridge yazılımlı bir CAN adaptörü değil. Başka birini seçin.',
    'problem.adapterFormat':
        'Adaptörün yazılımı Revvia’nın bu sürümüne uymuyor. İkisini de güncelleyin.',
    'problem.adapterSettings':
        'Adaptör ayarları kabul etmedi. Araç park hâlindeyken adaptörü kapatıp açın ve tekrar başlatın.',
    'problem.adapterChanged':
        'Başka bir sayfa veya program adaptörün ayarlarını değiştirdi, bu yüzden kayıt sona erdi. O ana kadarki her şey saklandı. Diğerini kapatın ve tekrar başlatın.',
    'problem.adapterInUse':
        'Revvia’nın başka bir sekmesi adaptörü kullanıyor. Önce oradaki kaydı durdurun.',
    'problem.usbAccess':
        'USB adaptörü açılamadı. Onu kullanan diğer programları ve sayfaları kapatın veya adaptörü tekrar takın. Linux için "Nasıl başlarım?" bölümüne bakın.',
    'problem.usbBusy':
        'USB adaptörünü başka bir program veya aygıt sürücüsü kullanıyor, örneğin Linux’ta gs_usb. "Nasıl başlarım?" bölümüne bakın.',
    'problem.usbUnknown':
        'Bu, candleLight yazılımlı (gs_usb) bir CAN adaptörü değil. Seri port ise diğer USB adaptörü türünü seçin.',
    'problem.usbNotSilent':
        'Bu USB adaptörü yalnızca dinleme moduna geçemiyor, bu yüzden kullanılmaz. Yazılımı çok eski olabilir.',
    'problem.usbBitRate': 'Bu USB adaptöründe bu hız yok. Başka birini seçin.',
    'problem.serialAccess':
        'USB adaptörü açılamadı. Onu kullanan diğer programları ve sayfaları kapatın veya taktıktan sonra bir dakika bekleyin. Linux için "Nasıl başlarım?" bölümüne bakın.',
    'problem.serialNotSilent':
        'Kullanılmadı, çünkü bu USB adaptörü yalnızca dinlemekle kalmayabilir ve CAN hattındaki iletişimi bozabilir. Başka yazılım için "Nasıl başlarım?" bölümüne bakın.',
    'problem.serialUnknown':
        'Bu USB cihazı bir CAN adaptörü gibi yanıt vermedi. Tekrar takın veya diğer türü seçin.',
    'problem.usbSetup':
        'USB adaptörü ayarları kabul etmedi. Çıkarıp tekrar takın ve yeniden deneyin.',
    'problem.usbLost':
        'USB adaptörüyle bağlantı koptu, bu yüzden kayıt sona erdi. O ana kadarki her şey saklandı. Adaptörü bilgisayardan çıkarın, çünkü CAN hattında hâlâ etkin olabilir. Sonra yeni bir kayıt başlatın.',
    'problem.usbUnplugged':
        'USB adaptörüyle bağlantı kayıt başlamadan önce koptu. Tekrar takın ve yeniden deneyin.',
    'problem.storageFull':
        'Bu cihaz dolu. Daha önce saklananlar duruyor. Kayıtlarınızı ve sürüşlerinizi dosya olarak kaydedin, sonra buradan silin.',
    'problem.storageFailed':
        'Tarayıcı bunu saklayamadı veya okuyamadı; belki gizli pencere veya dolu bir cihaz yüzünden. Daha önce saklananlar duruyor.',
    'problem.recordingDeleted':
        'Bu artık bu cihazda yok. Belki başka bir sekme sildi.',
    'problem.rideFile':
        'Bu, Revvia’ya ait bir sürüş dosyası değil veya değiştirilmiş ya da bozulmuş. Hiçbir şey saklanmadı.',
    'problem.rideFileSize': 'Bu dosya bir sürüş için çok büyük.',
    'problem.rideOpening':
        'Bu sürüş açılırken başka bir sekme onu sildi. Hiçbir şey saklanmadı. Dosyayı tekrar açın.',
    'problem.rideVersion':
        'Bu sürüş dosyası Revvia’nın başka bir sürümünden. Uygulamayı güncelleyin.',
    'problem.disconnected': 'Motor sürücüsüyle bağlantı sona erdi.',
    'problem.writeOffline': 'Motor sürücüsüyle bağlantı yok.',
    'problem.writeNoRead':
        'Motor sürücüsü ayarlarını göndermedi. Bağlantıyı kontrol edin ve tekrar deneyin.',
    'problem.writeReadsDiffer':
        'Ayarların iki okuması aynı değildi. Fişleri kontrol edin ve tekrar deneyin.',
    'problem.writeChanged':
        'Motor sürücüsünde ekrandakilerden başka ayarlar var veya bu başka bir motor sürücüsü. Listeye tekrar bakın.',
    'problem.writeNoLive':
        'Motor sürücüsü motorun durup durmadığını söylemedi. Tekrar deneyin.',
    'problem.writeMixed':
        'Son yazma onaylanmadı, bu yüzden ayarlar eski ve yeni ayarların bir karışımı olabilir. Hiçbir şey gönderilmedi. Önce motor sürücüsünü yeniden başlatın.',
    'problem.writeMotor':
        'Motor dönüyor. Durana kadar bekleyin ve gaz kumandasına dokunmayın.',
    'problem.writeFault':
        'Motor sürücüsü yeni bir arıza bildiriyor: kendisiyle, belleğiyle veya kontrolden çıkan bir motorla ilgili. Aracı kapatıp açın. Arıza kalırsa bu sayfa yine de yazmak isteyip istemediğinizi sorar.',
    'problem.writeFactory':
        'Hiçbir şey gönderilmedi. Bu ayarlar, hiçbirini saklamayan bir fabrika modunu başlatabilir ve bunu tam olarak bu değerler için onaylamadınız. Yazmayı tekrar başlatın ve uyarıyı okuyun.',
    'problem.writeNoBackup':
        'Yedek saklanamadı; belki gizli pencere veya dolu bir cihaz yüzünden.',
    'problem.writeSlept':
        'Bu cihaz uykudaydı veya çok yavaştı, bu yüzden işlem durdu. Ekranı açık tutun.',
    'problem.writeNotRead':
        'Motor sürücüsü ayarlarını göndermedi veya iki kez aynısını göndermedi.',
    'problem.writeOnlyByHand':
        'Kendi kendine öğrenme veya fabrika modu açık olabilir. Bu yüzden Revvia bu motor sürücüsünü kendiliğinden yeniden başlatmaz.',
    'problem.writeOtherTab':
        'Revvia’nın başka bir sekmesi yazıyor. O sekmeye gidin.',
    'problem.writeTabBusy':
        'Revvia’nın başka bir sekmesi bağlantıyı kullanmaya devam ediyor. Diğer tüm sekmeleri kapatın ve tekrar deneyin.',
    'problem.writeAnswers':
        'Motor sürücüsü yine de yanıt veriyor, bu yüzden yedek olmadan hiçbir şey yazılmadı. Ayarlarını bekleyin ve normal şekilde yazın. Hiç görünmezlerse fişleri kontrol edin.',
    'problem.writeNoise':
        'Hiçbir şey yazılmadı. Bir şey geldi, ama tam bir yanıt değil: kötü bir bağlantı veya gönderileni tekrarlayan bir adaptör. Fişleri kontrol edin veya başka bir adaptör kullanın.',
    'problem.writeOther':
        'Bunun başka bir motor sürücüsü olduğunu söylediniz. Karşılaştırmak için ayarların yazıldığı motor sürücüsünü bağlayın.',
    'problem.writeWhich':
        'Önce bunun daha önce yazılan motor sürücüsü olup olmadığını söyleyin.',
    'problem.writeCompared':
        'Önce motor sürücüsü karşılaştırıldı ve içinde daha önce yazılanlar yok. Yazmadan önce bu sayfada buna bakın.',
    'problem.writeUnreadable':
        'Yazmalarla ilgili saklanan bazı veriler okunamıyor ve Revvia bunların üzerine yazmaz. Önce bu sayfadaki düğmeyle bunları bir kenara koyun.',
    'problem.fileSize':
        'Bir ayar dosyası için çok büyük. Bu yazılımdan veya orijinal yazılımdan bir .ini dosyası seçin.',
    'problem.fileRead': 'Dosya okunamadı. Tekrar seçin.',
    'problem.fileLine':
        'Bu bir ayar dosyası değil. {line}. satır, -128 ile 255 arasında bir sayı değil.',
    'problem.fileCount':
        'Bu ayar dosyası eksik. İçindeki sayı adedi {count}, olması gereken {expected}.',
    'problem.fileUnchanged': 'Hiçbir şey değiştirilmedi.',
    'problem.readOnly': 'Bu değiştirilemez.',
    'problem.notANumber':
        'Bir sayı girin; ondalık ayırıcı olarak nokta kullanın.',
    'problem.notAnOption': 'Seçeneklerden birini seçin.',
    'problem.notWhole': 'Bir tam sayı girin.',
    'problem.tooManyDecimals':
        'Noktadan sonra en fazla basamak sayısı: {decimals}.',
    'problem.tooLow': 'En düşük değer: {limit}.',
    'problem.tooHigh': 'En yüksek değer: {limit}.',

    // Tabs
    'tab.dashboard': 'Gösterge Paneli',
    'tab.basic': 'Temel',
    'tab.gears': 'Vitesler',
    'tab.motor': 'Motor',
    'tab.ports': 'Portlar',
    'tab.file': 'Dosya',
    'tab.dangerous': 'Tehlikeli',

    // Dashboard
    'dashboard.start': 'Başlat',
    'dashboard.pause': 'Duraklat',
    'dashboard.axes': 'Motor ekseni değerlerini göster (birimsiz)',
    'dashboard.range': 'Grafiklerin zaman aralığı',
    'dashboard.all': 'Tümü',
    'dashboard.period': 'Zaman aralığı',
    'dashboard.lastMinutes': 'Son {minutes} dk',
    'dashboard.since': 'Başlangıç: {time}',
    'dashboard.highest': 'Maks.',
    'dashboard.lowest': 'Min.',
    'dashboard.average': 'Ortalama',
    'dashboard.floating': '5 sn ortalaması',
    'dashboard.ago': '{time} önce',
    'dashboard.now': 'şimdi',
    'dashboard.lastData': 'Son veri: saat {time}, canlı değil.',
    'dashboard.gear': 'Vites',
    'dashboard.status': 'Durum',
    'dashboard.legend':
        'Çizgi: 5 saniyelik ortalama; çevresinde en düşükten en yükseğe kadar değerler. Kırmızı: ayarlardaki bir sınırın ötesi, parçalar veya batarya zarar görebilir. Sarı: sınıra yakın, güç şimdiden azaltılmış olabilir. Renk yoksa bilinen veya yakında olan bir sınır yoktur.',
    'dashboard.historyNote':
        'Uygulama kapatılana kadar tutulur. Daha uzun süre saklamak için Sürüş sayfasında bir sürüş kaydedin veya Dosya sekmesinde kaydedin.',
    'dashboard.batteryLevelNote':
        'Batarya seviyesini bataryanın kendisi CAN hattında gönderir. Bazı araçlarda yanlış olabilir.',
    'chart.danger': 'kırmızı alan',
    'chart.dangerReached': 'Kırmızı alana ulaştı.',
    'chart.warning': 'sarı alan',
    'chart.warningReached': 'Sarı alana ulaştı.',
    'chart.description':
        '{label} grafiği: şimdi {last}, en düşük {lowest}, en yüksek {highest}. Değerleri okumak için ok tuşlarını kullanın.',

    // Faults that happened
    'faults.title': 'Görülen arızalar',
    'faults.active': 'Şu anda etkin, ilk görülme: {first}',
    'faults.past': 'İlk görülme: {first}, son görülme: {last}',
    'faults.none': 'Arıza yok',
    'faults.noneThen': 'O sırada arıza yoktu',
    'faults.clear': 'Görülen Arızaları Sil',

    'faults.clearQuestion':
        'Bu liste silinsin mi? Etkin arızalar geri gelir. Motor sürücüsünde hiçbir şey değişmez.',
    'metric.rpm': 'Motor devri',
    'metric.power': 'Batarya gücü',
    'metric.current': 'Batarya akımı',
    'metric.voltage': 'Batarya voltajı',
    'metric.batteryLevel': 'Batarya seviyesi',
    'metric.controllerTemp': 'Motor sürücüsü sıcaklığı',
    'metric.motorTemp': 'Motor sıcaklığı',
    'metric.qCurrent': 'Q ekseni akımı',
    'metric.dCurrent': 'D ekseni akımı',
    'metric.qVoltage': 'Q ekseni voltajı',
    'metric.dVoltage': 'D ekseni voltajı',
    'gear.0': 'Düşük',
    'gear.1': 'Orta',
    'gear.2': 'Yüksek',
    'gear.3': 'Spor',
    'status.0': 'Boşta',
    'status.1': 'Hazırlık',
    'status.2': 'Kalkış',
    'status.3': 'Çalışıyor',
    'status.4': 'Durma',
    'status.5': 'Fren',
    'status.6': 'Bekleme',
    'status.7': 'Arıza',
    'flag.reverse': 'Geri',
    'flag.park': 'Park',
    'flag.brake': 'Fren',
    'flag.lock': 'Hırsızlık önleme kilidi',
    'flag.sideStand': 'Yan ayak',
    'flag.regen': 'Rejeneratif',

    // Faults, by bit
    'fault.0': 'Fren basılı',
    'fault.1': 'Aşırı akım (donanım)',
    'fault.2': 'Düşük voltaj',
    'fault.3': 'Motor Hall sensörü hatası',
    'fault.4': 'Aşırı voltaj',
    'fault.5': 'Motor sürücüsü hatası',
    'fault.6': 'Motor sıkışmış',
    'fault.7': 'Gaz kumandası hatası',
    'fault.8': 'Motor kontrolden çıktı',
    'fault.9':
        'Belleğe yazma: bir yazmadan sonra yeniden başlatmaya kadar normal',
    'fault.11': 'Motor çok hızlı',
    'fault.12': 'Motor çok sıcak',
    'fault.13': 'Aşırı akım (yazılım)',
    'fault.14': 'Gaz kumandası arızası',
    'fault.15': 'Akım sensörü hatası 1',
    'fault.16': 'Akım sensörü hatası 2',
    'fault.17': 'Fren arızası',
    'fault.18': 'Ana röle kontağı çok erken kapandı veya yapıştı',
    'fault.19': 'Sürme devresi arızası',
    'fault.20': 'MOSFET üst taraf kısa devresi',
    'fault.21': 'Faz kablosu bağlı değil',
    'fault.22': 'Faz kablosu kısa devresi',
    'fault.23': 'Motor sürücüsü işlemci arızası',
    'fault.24': 'Ön şarj arızası',
    'fault.27': 'Motor sürücüsü çok sıcak',
    'fault.31': 'Şarj durumu 0',
    'fault.unknown': 'Bilinmeyen arıza {bit}',

    // What to check
    'faultHelp.1':
        'Akım fazlasıyla yüksekti. Durun, aracı kapatın ve hasarlı veya birbirine değen motor kabloları olup olmadığına bakın.',
    'faultHelp.2':
        'Bataryayı şarj edin. Doluysa aracı kapatın ve bataryanın fişlerine bakın.',
    'faultHelp.3':
        'Aracı kapatın. Motorun Hall sensörlerinin fişinde ve ince kablolarında su ve hasar olup olmadığına bakın.',
    'faultHelp.4':
        'Dolu bataryayla frenlerken olabilir. Değilse şarj cihazını ve aşırı voltaj sınırını kontrol edin.',
    'faultHelp.5':
        'Akım sensörleri açılışta sıfırda değildi. Aracı kapatıp açın. Arıza geri gelirse motor sürücüsünün onarılması gerekebilir.',
    'faultHelp.6':
        'Motoru veya döndürdüğü parçaları hiçbir şeyin engellemediğini ve frenlerin takılı kalmadığını kontrol edin.',
    'faultHelp.7':
        'Uzaktan kumandadan sonra normaldir. Aksi halde gaz kumandası voltajı sınırlarının dışında. Gaz kumandasını bırakın, aracı kapatıp açın. Arıza geri gelirse aracı kapatın ve gaz kumandasının fişine bakın.',
    'faultHelp.8':
        'Motor dönmemesi gerekirken döndü. Gaz kumandasını ve motor ayarlarını kontrol edin.',
    'faultHelp.9':
        'Bir yazmadan veya kendi kendine öğrenmeden sonra, yeniden başlatmaya kadar normaldir. Kalırsa belki saklanan ayarlarda bir sorun vardır. Aracı kapatıp açın ve ayarları karşılaştırın.',
    'faultHelp.11':
        'Motor, motor sürücüsünün izin verdiğinden daha hızlı döndü. Gaz kumandasını bırakın, fren yapın ve aracın durmasını bekleyin. Arıza kalırsa aracı kapatıp açın. Arıza geri gelirse daha yavaş sürün. Bazı sürümlerde, motor akımının yanlış olduğu anlamına da gelebilir. Düşük hızda da ortaya çıkarsa sürmeyin.',
    'faultHelp.12':
        'Durun ve motorun soğumasını bekleyin. 94 ve 30 numaralı yazılımlarda bu, motorla ilgilidir. Diğer sürümler motor sürücüsünü kastedebilir, bu yüzden iki sıcaklığa da bakın.',
    'faultHelp.13':
        'Daha yumuşak hızlanın. Arıza geri gelirse aracı kapatın ve motor kablolarına bakın.',
    'faultHelp.14':
        'Gaz kumandasından düzgün bir sinyal yok. Aracı kapatın ve gaz kumandasının fişine ve kablolarına bakın.',
    'faultHelp.15':
        'Motor sürücüsü akımı ölçemiyor. Aracı kapatıp açın. Arıza geri gelirse motor sürücüsünün onarılması gerekebilir.',
    'faultHelp.16':
        'Motor sürücüsü akımı ölçemiyor. Aracı kapatıp açın. Arıza geri gelirse motor sürücüsünün onarılması gerekebilir.',
    'faultHelp.17':
        'Motor sürücüsü açılırken fren basılıydı. Freni bırakın ve aracı kapatıp açın. Arıza geri gelirse fren anahtarlarının çalıştığını ve frenin sürekli basılı olmadığını kontrol edin.',
    'faultHelp.18':
        'Ana rölenin arkasında, röle kontağının kapanması gerekenden önce voltaj vardı. Aracı kapatın ve rölenin fişlerine bakın. Rölenin değiştirilmesi gerekebilir.',
    'faultHelp.19':
        'Motor sürücüsünün motoru besleyen bölümü ya da motor veya kabloları arızalandı. Aracı kapatın ve kalın motor kablolarına bakın. İyi görünüyorlarsa motoru ve motor sürücüsünü kontrol ettirin.',
    'faultHelp.20':
        'Motor sürücüsündeki bir güç transistörü bozuldu veya motor kabloları birbirine değiyor. Aracı kapatın ve uzağa götürmeyin. Motor sürücüsünün onarılması gerekebilir.',
    'faultHelp.21':
        'Üç kalın motor kablosundan biri temas etmiyor. Aracı kapatın ve kablolara bakın.',
    'faultHelp.22':
        'Kalın motor kabloları birbirine veya başka bir metale değiyor ya da motor sürücüsü arızalandı. Aracı kapatın ve kablolara bakın.',
    'faultHelp.23':
        'Motor sürücüsünün içinde bir arıza. Aracı kapatıp açın. Arıza geri gelirse motor sürücüsünün onarılması gerekir.',
    'faultHelp.24':
        'Motor sürücüsü açılırken kondansatörlerini şarj edemedi. Aracı kapatın ve bataryanın ve ana rölenin fişlerine bakın.',
    'faultHelp.27':
        'Durun ve motor sürücüsünün soğumasını bekleyin. 94 ve 30 numaralı yazılımlarda bu, motor sürücüsüyle ilgilidir. Diğer sürümler motoru kastedebilir, bu yüzden iki sıcaklığa da bakın. Motor sürücüsüne hava ulaşabildiğini kontrol edin.',
    'faultHelp.31':
        'Batarya boş olduğunu bildiriyor. Şarj edin. Doluysa aracı kapatın ve bataryanın fişlerine bakın.',
    'faultHelp.unknown':
        'Revvia bunu tanımıyor. Dosya sekmesinde sorun raporunu kaydedin ve geliştiriciye gönderin.',

    // Groups
    'group.battery': 'Batarya voltajı',
    'group.current': 'Akım',
    'group.throttle': 'Gaz kumandası voltajı',
    'group.start': 'Hızlanma ve kalkış',
    'group.device': 'Motor sürücüsü',
    'group.gearSpeed': 'Her vitesin hızı',
    'group.gearCurrent': 'Her vitesin akımı',
    'group.gearSelection': 'Vites değiştirme',
    'group.sportMode': 'Spor modu',
    'group.speedLimits': 'Hız sınırları ve hız sabitleyici',
    'group.hills': 'Yokuşlar',
    'group.walkAssist': 'İtme desteği',
    'group.motorProfile': 'Motor profili',
    'group.motorTuning': 'Motor ince ayarı',
    'group.phaseProtection': 'Faz akımı koruması',
    'group.temperature': 'Sıcaklık koruması',
    'group.braking': 'Rejeneratif frenleme',
    'group.speedometer': 'Hız göstergesi',

    // Values
    'option.on': 'Açık',
    'option.off': 'Kapalı',
    'option.voltage.0': '48 V',
    'option.voltage.1': '60 V',
    'option.voltage.2': '72 V',
    'option.voltage.3': '84 V',
    'option.voltage.4': '96 V',
    'option.voltage.5': '108 V',
    'option.voltageLow': 'Düşük olan voltaj',
    'option.voltageHigh': 'Yüksek olan voltaj',
    'option.model.5': 'EM-30S',
    'option.model.10': 'EM-50S',
    'option.model.20': 'EM-100S',
    'option.model.30': 'EM-150S',
    'option.model.40': 'EM-200S',
    'option.brand.0': 'Genel',
    'option.brand.1': 'Lvyuan',
    'option.brand.2': 'Lima',
    'option.brand.3': 'Lvjia',
    'option.brand.4': 'Lvjia-1',
    'option.brand.5': 'Guangyang',
    'option.gearButton': 'Buton',
    'option.gearSwitch': 'Üç konumlu anahtar',
    'option.gear.high': 'Yüksek',
    'option.gear.mid': 'Orta',
    'option.gear.low': 'Düşük',
    'option.motorSurface': 'Yüzey mıknatıslı',
    'option.motorV': 'V tipi',
    'option.forward': 'İleri',
    'option.reverse': 'Geri',
    'option.portMode.F': 'F',
    'option.portMode.U': 'U',
    'option.portMode.D': 'D',
    'option.input': 'Giriş',
    'option.output': 'Çıkış',
    'option.speedometerHall': 'Hall sinyali',
    'option.speedometerOneLin': 'Tek hat (One-Lin)',

    // Settings and what they do
    'field.voltage': 'Bataryanın nominal voltajı',
    'fieldHelp.voltage':
        'Nominal voltaj. Dolu bir bataryada daha fazlası vardır. Motor sürücüsünün tasarlandığı değeri aşmayın. Aşağıdaki voltaj sınırları buna göre değişmez.',
    'field.overvoltage': 'Aşırı voltaj sınırı',
    'fieldHelp.overvoltage':
        'Bunun üstünde motora güç verilmez. Çok düşükse araç dolu bataryayla çalışmayabilir. Bataryanıza göre ayarlayın.',
    'field.softUndervoltage': 'Yumuşak düşük voltaj sınırı',
    'fieldHelp.softUndervoltage':
        'Bunun altında güç yavaş yavaş düşer ve düşük voltaj sınırında sıfır olur. Kılavuzlar o sınırın 3 V üstünü söylüyor.',
    'field.underVoltage': 'Düşük voltaj sınırı',
    'fieldHelp.underVoltage':
        'Bunun altında motora güç verilmez. Daha yükseği bataryada daha fazla enerji bırakır. Bataryanıza göre ayarlayın.',
    'field.undervoltageVariation': 'Düşük voltajdan çıkış farkı',
    'fieldHelp.undervoltageVariation':
        'Düşük voltaj nedeniyle durduktan sonra aracın tekrar çalışması için voltajın ne kadar yükselmesi gerektiği. Kılavuzlar 1 V diyor.',
    'field.voltageCalibration': 'Voltaj kalibrasyonu',
    'fieldHelp.voltageCalibration':
        'Ölçülen batarya voltajını düzeltir. Yanlış bir değer, gerçek olmayan düşük voltaj veya aşırı voltaj arızalarına neden olabilir. Birimi yok.',
    'field.doubleVoltageDetection': 'Çift voltaj algılama',
    'fieldHelp.doubleVoltageDetection':
        'Bir üst veya bir alt voltaj sınıfından bataryaya da izin verir. Bir kılavuz, bunun için bir portun da bu işleve ayarlanması gerektiğini söylüyor. 94, 30 ve 260S numaralı yazılımlarda diğer voltaj o zaman yanlış değerler alır, örneğin hız için. Bu yüzden bunu kapalı bırakın.',
    'field.doubleVoltageDetectHigh': 'Çift voltaj varsayılanı',
    'fieldHelp.doubleVoltageDetectHigh':
        'Nominal voltajın ikisinden düşük olanı mı yüksek olanı mı olduğu.',
    'field.busCurrentLimit': 'Şarj akımı sınırı',
    'fieldHelp.busCurrentLimit':
        'Motor fren yaparken bataryayı şarj eden en yüksek akım. En fazla bataryanın izin verdiği kadar. Bazı bataryalar frenlemeyle şarj edilemez, bu yüzden üreticisine sorun. Bir yazılım sürümünde, "Spor modunun süre sınırı var" açıksa sürüş sırasındaki batarya akımı bir süre sonra bu değere düşer.',
    'field.phaseCurrentMax': 'Faz akımı sınırı',
    'fieldHelp.phaseCurrentMax':
        'Motora giden ve torku oluşturan akım. Daha yükseği daha güçlü hızlandırır ve daha çok ısı üretir. En yüksek değer modele bağlıdır. Birimi yok.',
    'field.currentCalibration': 'Akım kalibrasyonu',
    'fieldHelp.currentCalibration':
        'Ölçülen batarya akımını düzeltir. Birimi yok.',
    'field.throttleLowProtect': 'Alt arıza voltajı',
    'fieldHelp.throttleLowProtect':
        'Daha düşüğü, kopuk kablo gibi bir gaz kumandası arızasıdır. Kapalı gaz kumandasının voltajından düşük olmalıdır.',
    'field.throttleStart': 'Başlangıç voltajı',
    'fieldHelp.throttleStart':
        'Motor bunun üstünde çalışmaya başlar. Kapalı gaz kumandasının voltajından yüksek olmalıdır. Çok daha yüksekse gaz kumandasının ilk bölümü hiçbir şey yapmaz.',
    'field.throttleEnd': 'Tam gaz voltajı',
    'fieldHelp.throttleEnd':
        'Bu voltajdan itibaren tam güç. Gaz kumandanız buna hiç ulaşmazsa hiçbir zaman tam güç alamazsınız.',
    'field.throttleHighProtect': 'Üst arıza voltajı',
    'fieldHelp.throttleHighProtect':
        'Daha yükseği, kısa devre gibi bir gaz kumandası arızasıdır. Tamamen açık gaz kumandasının voltajından yüksek ve 5 V’luk beslemesinden düşük olmalıdır.',
    'field.startingTorque': 'Kalkış torku',
    'fieldHelp.startingTorque':
        'Yalnızca dişli kutulu motorlar için: Kalkışta dişler arasındaki boşluğu kapatır. Genellikle 0.',
    'field.torqueSmoothingFactor': 'Dişli kavrama torku',
    'fieldHelp.torqueSmoothingFactor':
        'Yalnızca dişli kutulu motorlar için: Dişlileri sarsıntısız kavratır. Daha yükseği tam torku geciktirir. 0 kapalıdır.',
    'field.rateOfRise': 'Hızlanma oranı',
    'fieldHelp.rateOfRise':
        'Gaz kumandasını açtığınızda gücün ne kadar çabuk arttığı. Yüksek değer daha hızlıdır.',
    'field.rateOfDecline': 'Yavaşlama oranı',
    'fieldHelp.rateOfDecline':
        'Gaz kumandasını kapattığınızda gücün ne kadar çabuk düştüğü. Yüksek değer daha hızlıdır.',
    'field.softStart': 'Yumuşak kalkış',
    'fieldHelp.softStart': 'Duruştan yumuşak şekilde hızlanır.',
    'field.softStartGrade': 'Yumuşak kalkış kademesi',
    'fieldHelp.softStartGrade':
        'Kılavuz, yüksek değerin kalkışta daha fazla güç verdiğini söylüyor.',
    'field.secureBoot': 'Güvenli başlatma',
    'fieldHelp.secureBoot':
        'Araç çalışmadan önce emniyet anahtarı kullanılmalıdır. Böyle bir anahtar yoksa araç hiç çalışmayabilir. Orijinal yazılım buna "Secure boot" diyor.',
    'field.model': 'Model',
    'fieldHelp.model':
        'Motor sürücüsünün bildirdiği. Etiketteki modelle aynı olmayabilir. Mavi USB-CAN adaptörü her motor sürücüsü için EM-100S (20) gösterir.',
    'field.brand': 'Marka',
    'fieldHelp.brand': 'Araç üreticisi. Çoğu sayının etkisi bilinmiyor.',
    'field.softwareVersion': 'Yazılım sürümü',
    'fieldHelp.softwareVersion':
        'Farklı sürümler aynı sayıyı bildirebilir. Mavi USB-CAN adaptörü her motor sürücüsü için 2.32 gösterir.',
    'field.hardwareVersion': 'Donanım sürümü',

    'fieldHelp.hardwareVersion':
        'Kesin olmayabilir. Mavi USB-CAN adaptörü her motor sürücüsü için 1.13 gösterir.',
    'field.maxRpmGear1': 'Düşük vites hızı',
    'fieldHelp.maxRpmGear1':
        'Düşük viteste en yüksek motor devri, "Yokuş iniş hızı" değerinin yüzdesi olarak. Yalnızca yokuş iniş kontrolü açıkken çalışır.',
    'field.maxRpmGear2': 'Orta vites hızı',
    'fieldHelp.maxRpmGear2':
        'Orta viteste en yüksek motor devri, "Yokuş iniş hızı" değerinin yüzdesi olarak. Yalnızca yokuş iniş kontrolü açıkken çalışır.',
    'field.maxRpmGear3': 'Yüksek vites hızı',
    'fieldHelp.maxRpmGear3':
        'Yüksek viteste en yüksek motor devri, "Yokuş iniş hızı" değerinin yüzdesi olarak. Yalnızca yokuş iniş kontrolü açıkken çalışır.',
    'field.gear1AmpMax': 'Düşük vites akımı',
    'fieldHelp.gear1AmpMax':
        'En yüksek batarya akımının yüzdesi olarak. Daha düşüğü daha az güçtür.',
    'field.gear2AmpMax': 'Orta vites akımı',
    'fieldHelp.gear2AmpMax':
        'En yüksek batarya akımının yüzdesi olarak. Daha düşüğü daha az güçtür.',
    'field.gearChangingSwitch': 'Vites kontrolü',
    'fieldHelp.gearChangingSwitch':
        'Sonraki vites için bir buton veya her vites için konumu olan bir anahtar. Bir portun işlevi buna uymalıdır.',
    'field.defaultGear': 'Açılış vitesi',
    'fieldHelp.defaultGear':
        'Yalnızca vitesler bir butonla değiştiğinde kullanılır.',
    'field.sportCurrentLimit': 'Spor modu akım sınırı',
    'fieldHelp.sportCurrentLimit':
        'Tüm viteslerde en yüksek batarya akımı. Düşük ve orta vites bunun bir yüzdesini alır. Daha yükseği daha fazla güç ve ısı verir.',
    'field.fluxWeakening': 'Spor modu akı zayıflatma',
    'fieldHelp.fluxWeakening':
        'Motoru daha az torkla daha hızlı döndürür. Eski sürümler bunu yalnızca spor modunda, yeniler her viteste kullanır. Kılavuzlar en yüksek değer olarak 3000, 4000 ve 5000 veriyor. Neyin güvenli olduğu motora bağlıdır.',
    'field.sportModeTimeLimit': 'Spor modunun süre sınırı var',
    'fieldHelp.sportModeTimeLimit':
        'Aşırı ısınmaya karşı, spor modunun yüksek akımına yalnızca aşağıdaki süre boyunca izin verir. Orijinal yazılım buna "Automatic logout" diyor.',
    'field.sportModeDuration': 'Spor modu süresi',
    'fieldHelp.sportModeDuration':
        'Spor modunda en uzun süre. Bir yazılım sürümünde, herhangi bir viteste yüksek akımla.',
    'field.sportModeRecoveryTime': 'Spor modu bekleme süresi',
    'fieldHelp.sportModeRecoveryTime':
        'Bundan sonra spor modu tekrar çalışana kadar bekleme süresi. Bir yazılım sürümünde, herhangi bir viteste yüksek akım için.',
    'field.speedLimiter': 'Hız sınırlayıcı',
    'fieldHelp.speedLimiter':
        'Hızı aşağıdaki yüzdeyle sınırlar. Bir portun işlevi de olabilir. Votol, bu açıkken viteslerin değiştirilemeyeceğini söylüyor.',
    'field.speedLimit': 'Sınırlı hız',
    'fieldHelp.speedLimit': 'En yüksek hızın yüzdesi olarak.',
    'field.reverseSpeedMax': 'Geri vites hızı',
    'fieldHelp.reverseSpeedMax': 'En yüksek hızın yüzdesi olarak.',
    'field.cruiseControl': 'Hız sabitleyici',
    'fieldHelp.cruiseControl':
        'Gaz kumandası olmadan hızı korur. Frenlemek veya yaptığınız başka herhangi bir şey bunu sonlandırır. Hız sabitleyici işlevi olan bir port gerekir.',
    'field.hillDescentControlHDC': 'Yokuş iniş kontrolü (HDC)',
    'fieldHelp.hillDescentControlHDC':
        'Motoru aşağıdaki hızla sınırlar ve bunun üstünde fren yapar. Diğer hız sınırları yalnızca bu açıkken çalışır. Daha yeni Votol programları buna "Constant speed" diyor.',
    'field.hillDescentControlSpeed': 'Yokuş iniş hızı',
    'fieldHelp.hillDescentControlSpeed':
        'En yüksek motor devri. Yokuş iniş kontrolü bunun üstünde fren yapar. Vitesler, hız sınırlayıcı, geri vites ve itme desteği sınırları bunun yüzdeleridir.',
    'field.hillHoldControlHHC': 'Yokuşta tutma kontrolü (HHC)',
    'fieldHelp.hillHoldControlHHC':
        'Yokuşta kalkarken aracın geri kaymasını bir süre önler. Motor sürücüsünü ısıtır. Bir kılavuz, üç tekerlekliler için olduğunu söylüyor.',
    'field.movingVehicleBooster': 'İtme desteği',
    'fieldHelp.movingVehicleBooster':
        'Aracı iterken motor yardım eder. Orijinal yazılım buna "Moving vehicle booster" diyor.',
    'field.movingVehicleBoosterSpeed': 'İtme desteği hızı',
    'fieldHelp.movingVehicleBoosterSpeed':
        'En yüksek motor devrinin yüzdesi olarak. Kılavuzlar yürüme hızı, en fazla 3 km/h diyor.',
    'field.movingVehicleBoosterTorque': 'İtme desteği torku',

    'fieldHelp.movingVehicleBoosterTorque':
        'Motorun ne kadar güçlü yardım ettiği. Birimi yok.',
    'field.motorVType': 'Motor tipi',
    'fieldHelp.motorVType':
        'Mıknatısların rotordaki yeri: yüzeyinde (hub motorlarda yaygın) veya içinde V şeklinde (orta motorlarda yaygın).',
    'field.polePairs': 'Kutup çifti',
    'fieldHelp.polePairs':
        'Motordaki manyetik kutup çiftleri. Üreticisine sorun. Yanlış bir sayı yanlış bir hız verir.',
    'field.hallShiftAngle': 'Hall sensörü açısı',
    'fieldHelp.hallShiftAngle':
        'Konum sensörlerinin (Hall sensörleri) motora nasıl yerleştirildiği. Kılavuzlar bunun hub motorlarda genellikle -60 olduğunu söylüyor.',
    'field.exchangeHallYellowBlue':
        'Sarı ve mavi Hall kablolarının yerini değiştir',
    'fieldHelp.exchangeHallYellowBlue':
        'Motora uyması için, bu iki ince sensör kablosunun yerini değiştirmek gibidir.',
    'field.exchangePhaseBlueGreen':
        'Mavi ve yeşil faz kablolarının yerini değiştir',
    'fieldHelp.exchangePhaseBlueGreen':
        'Motora uyması için, bu iki kalın motor kablosunun yerini değiştirmek gibidir.',
    'field.motorRotationReversed': 'Motor yönü',
    'fieldHelp.motorRotationReversed':
        'İleri giderken motorun hangi yöne döndüğü. Motorun nasıl monte edildiğine bağlıdır.',
    'field.motorKP': 'Akım kontrolü KP',
    'fieldHelp.motorKP':
        'Motor sürücüsünün motor akımını ne kadar güçlü düzelttiği. Motor gürültülüyse düşürün. Bir kılavuz bunun değiştirilmemesini söylüyor. Eski sürümlerde bu, yüksek vitesteki akı zayıflatmadır.',
    'field.fluxWeakeningKI': 'Akım kontrolü KI',
    'fieldHelp.fluxWeakeningKI':
        'Motor akımında kalan hataları düzeltir. Motor yüksek hızda sarsılıyorsa bunu her seferinde yalnızca 50 değiştirin: İki kılavuz artırıyor, biri azaltıyor. Orijinal yazılım buna "Flux-Weakening Value" diyor.',
    'field.weakFluxCalibration': 'Akı zayıflatma katsayısı',
    'fieldHelp.weakFluxCalibration':
        'Akı zayıflatma motoru hızlandırdığında motor eksenlerinin ince ayarını yapar. Kılavuz bunu motor ekseni değerlerine bakarak yapıyor ve değiştirmeye gerek görmüyor.',
    'field.fluxCompensation': 'Akı zayıflatma kompanzasyonu',
    'fieldHelp.fluxCompensation':
        'Motor akımını en yüksek tork için böler (MTPA). Kılavuzlar hub motorlar için 15 veya 10 ile 20 arası diyor. Orta motorlar daha fazlasını gerektirir.',
    'field.overModulation': 'Aşırı modülasyon (KD)',
    'fieldHelp.overModulation':
        'Aynı voltajdan biraz daha fazla hız. Bir kılavuz hub motorlar için 0 ile 14, orta motorlar için 10 ile 20 arasını, bir diğeri ise değiştirilmemesini söylüyor.',
    'field.damping': 'Sönümleme',
    'fieldHelp.damping':
        'Motorun kendiliğinden dönmesini önler. Çok yüksekse motor çok çabuk durur ve dururken gürültülü olur. Kılavuz 10 ile 30 arasını söylüyor. Diğer sürümler bunu çok daha büyük sayılarla çekiş kontrolü için kullanır.',
    'field.startPhaseCurrent': 'Kalkış faz akımı',
    'fieldHelp.startPhaseCurrent':
        'Hızlanmanın başındaki faz akımı sınırı. Daha yükseği daha güçlü kalkış yapar. Eski sürümlerde bu, orta vitesteki akı zayıflatmadır.',
    'field.phaseLimitCurrent': 'Azaltılmış faz akımı',
    'fieldHelp.phaseLimitCurrent':
        'Sürekli izin verilen faz akımı. Daha fazlasına yalnızca aşağıdaki koruma süresi boyunca izin verilir.',
    'field.phaseLimitTime': 'Koruma süresi',
    'fieldHelp.phaseLimitTime':
        'Kondansatörleri korumak için, azaltılmış faz akımından fazlasına ne kadar süre izin verildiği. Birimi yok.',
    'field.motorHighTemp': 'Motor: gücü azaltmaya başla',
    'fieldHelp.motorHighTemp':
        'Güç bu sıcaklıktan itibaren düşer. Doğru motor sıcaklık sensörüne ayarlı bir port gerekir.',
    'field.motorOverTemp': 'Motor: durdurma',
    'fieldHelp.motorOverTemp':
        'Bu sıcaklıktan itibaren motora güç verilmez. Diğer ikisinin arasına ayarlayın. Doğru motor sıcaklık sensörüne ayarlı bir port gerekir.',
    'field.motorMaxTemp': 'Motor: güç azaltmanın sonu',
    'fieldHelp.motorMaxTemp':
        'Gücün sıfıra ineceği yer, ama motor zaten yukarıdaki sıcaklıkta durur. Daha düşüğü gücün daha hızlı düşmesini sağlar. Votol, yukarıdakinden 10 °C (18 °F) fazlasını söylüyor. Doğru motor sıcaklık sensörüne ayarlı bir port gerekir.',
    'field.controllerTempLimit': 'Motor sürücüsü: gücü azaltmaya başla',
    'fieldHelp.controllerTempLimit':
        'Güç bu sıcaklıktan itibaren düşer ve yaklaşık 20 °C (36 °F) fazlasında kesilir. Bir yazılım sürümü, 51 °C altındaki veya 199 °C üstündeki değerler yerine 120 °C kullanır. Bazı sürümler bunu kullanmaz veya başka bir şey için kullanır.',
    'field.regenerativeBrakingEBS': 'Rejeneratif frenleme (EBS)',
    'fieldHelp.regenerativeBrakingEBS':
        'Motorun ne kadar güçlü fren yaptığı ve bataryayı şarj ettiği. Çok yüksek bir değer, tekerleklerin ıslak yolda kaymasına neden olabilir. Kılavuzlar iki tekerlek için %8 ile %20, üç veya dört tekerlek için %20 ile %30 arasını söylüyor. 0 kapalıdır; bu şekilde şarj edilemeyen bataryalar içindir.',
    'field.lowBrake': 'Düşük seviyeli fren',
    'fieldHelp.lowBrake':
        'Şaseye bağlayan bir fren anahtarı. Diğer sürümler buna "Motor noise reduction" diyor ve bununla birlikte "Akı zayıflatma katsayısı" değerinin 25 artırılmasını söylüyor, yoksa motor yüksek hızda fazla hızlı döner.',
    'field.speedometerOutputOneLin': 'Hız göstergesi sinyali',
    'fieldHelp.speedometerOutputOneLin':
        'Göstergenin gerektirdiği. Bir portun işlevi buna uymalıdır.',
    'field.speedometerAdjustment': 'Hız göstergesi düzeltmesi',
    'fieldHelp.speedometerAdjustment':
        'Aracın hızını değil, göstergeyi düzeltir. Bir yazılım sürümünde 9428 düzeltme yok demektir. Diğer durumda: gerçek hız bölü gösterilen hız, çarpı 64, yuvarlanmış, çarpı 256. Bazı sürümler bunu kullanmaz veya başka bir şey için kullanır. O zaman dokunmayın.',

    // Ports
    'portPart.Fud': 'Çeşit',
    'portPartHelp.Fud':
        'Orijinal yazılım bunlara yalnızca F, U ve D diyor. Hall hız göstergesi çıkışında F bir sayı, U ise hız içindir.',
    'portPart.Io': 'Yön',
    'portPartHelp.Io':
        'Motor sürücüsü bu pini okuyor mu (bir anahtar), yoksa ona çıkış mı veriyor (bir ışık)? İşleve uymalıdır.',
    'portPart.La': 'Diğer etkin seviye',
    'portPartHelp.La':
        'İşlevi hangi voltajın açtığını tersine çevirir. Orijinal yazılımda LA.',
    'portPart.Program': 'İşlev',
    'portPartHelp.Program':
        'Bağlı olana ve işlevin diğer ayarlarına uymalıdır. Buradaki bir CAN kimliği, motor sürücüsünü programlar için ulaşılamaz yapabilir.',
    'portPart.Sw': 'Yaylı buton',
    'portPartHelp.Sw':
        'Anahtar için değil, bırakılınca geri dönen bir buton için. Orijinal yazılımda SW.',
    'portPartOriginal.Fud': 'Page 5, F/U/D',
    'portPartOriginal.Io': 'Page 5, IO',
    'portPartOriginal.La': 'Page 5, LA',
    'portPartOriginal.Program': 'Page 5, {number}: {name}',
    'portPartOriginal.Sw': 'Page 5, SW',
    'ports.activeLevel': 'diğer etkin seviye (LA)',
    'ports.input': 'Giriş',
    'ports.momentary': 'yaylı buton (SW)',
    'ports.nothing.94': '94 numaralı yazılımda hiçbir şey yapmaz.',
    'ports.nothing.30': '30 numaralı yazılımda hiçbir şey yapmaz.',
    'ports.nothing.both': '94 ve 30 numaralı yazılımlarda hiçbir şey yapmaz.',
    'ports.output': 'Çıkış (IO)',
    'ports.unknown': 'Bilinmeyen işlev',
    'ports.unknownGroup': 'Bilinmeyen işlevler',
    'ports.variant': 'çeşit {mode}',
    'portFunction.0': 'Kullanılmıyor',
    'portFunction.1': 'Düşük hız anahtarı',
    'portFunction.2': 'Düşük vites ışığı',
    'portFunction.3': 'Orta vites ışığı',
    'portFunction.4': 'Yüksek vites ışığı',
    'portFunction.5': 'Yüksek hız anahtarı',
    'portFunction.6': 'Vites butonu',
    'portFunction.7': 'Hırsızlık önleme',
    'portFunction.8': 'Eve dönüş modu (limp home)',
    'portFunction.9': 'Geri',
    'portFunction.10': 'Tek hat gösterge',
    'portFunction.11': 'Yan ayak',
    'portFunction.12': 'Hall hız göstergesi çıkışı',
    'portFunction.13': 'Yumuşak kalkış',
    'portFunction.14': 'Hız sabitleyici butonu',
    'portFunction.15': 'Fren, yüksek seviyede etkin',
    'portFunction.16': 'Park',
    'portFunction.17': 'Spor modu',
    'portFunction.19': 'Acil durdurma (bazı sürümlerde güvenli başlatma)',
    'portFunction.23': 'Hız sınırlayıcı',
    'portFunction.24': 'Elektronik frenleme açık veya kapalı',
    'portFunction.25': 'Hız sabitleyici ve eve dönüş modu',
    'portFunction.26': 'Vitesler ve eve dönüş modu',
    'portFunction.27': 'Fren, düşük seviyede etkin',
    'portFunction.29': 'Park ve eve dönüş modu',
    'portFunction.30': 'Basılıyken geri',
    'portFunction.31': 'Yokuş inişi kapalı',
    'portFunction.32': 'Voltaj seçimi',
    'portFunction.33': 'Otomatik hız sabitleyici',
    'portFunction.34': 'Sürüş butonu',
    'portFunction.35': 'Geri butonu',
    'portFunction.36': 'Elektronik fren kontrolü',
    'portFunction.37': 'KTY83-122 motor sıcaklık sensörü',
    'portFunction.38': 'Ön şarj',
    'portFunction.39': 'Ana röle',
    'portFunction.46': 'İki vites',
    'portFunction.47': 'Dört vites',
    'portFunction.49': 'Gaz kumandasını etkinleştirme',
    'portFunction.50': 'Serbest gidişi etkinleştirme',
    'portFunction.51': 'KTY84-150 motor sıcaklık sensörü',
    'portFunction.52': 'MF52-103 (B3380) motor sıcaklık sensörü',
    'portFunction.53': 'Vites yükseltme',
    'portFunction.54': 'Vites düşürme',
    'portFunction.55': 'Park, kendiliğinden girip çıkabilir',
    'portFunction.56': 'Kurşun-asit veya lityum batarya',
    'portFunction.58': 'Hız sabitleyici ve geri',
    'portFunction.60': 'Sele anahtarı',
    'portFunction.61': 'Fan',
    'portFunction.65': 'Çekiş kontrolü kapalı',
    // Only names in the original software say what these do.
    'portFunction.21': 'Kendi kendine öğrenme, motor dönebilir',
    'portFunction.40': 'Fren, yüksek seviyede etkin (artı)',
    'portFunction.41': 'Fren, düşük seviyede etkin (artı)',
    'portFunction.42': 'Motor yönü (bazı sürümlerde +180°)',
    'portFunction.44': 'Motor yönü (120, bazı sürümlerde 120N)',
    'portFunction.45': 'Motor yönü (60, bazı sürümlerde 120P)',
    'portFunction.57': 'Park tutma algılama',
    'portFunction.63': 'CAN üzerinden gaz',
    'portFunction.64': 'Park, geri, hız sabitleyici ve eve dönüş modu',
    'portFunction.66': 'Park, geri, vitesler ve eve dönüş modu',
    'portFunction.67': 'Kontak blokajı (key interlock)',
    // Their names say little. These are what firmware 94 does.
    'portFunction.18': 'Fren ve gaz seçenekleri',
    'portFunction.43': 'Düşük hız anahtarı, yüksek hız anahtarıyla',
    'portFunction.62': 'Manyetik fren (bazı sürümlerde ışık veya gaz)',
    'portFunction.70': 'Uzun basışla geri',
    'portFunction.118': 'İki motor sürücüsü için sınırlı kayma',
    'portFunction.119': 'Yumuşak gaz',
    // The CAN ID of the controller
    'portFunction.120': 'CAN kimliği H',
    'portFunction.121': 'CAN kimliği G',
    'portFunction.122': 'CAN kimliği F',
    'portFunction.123': 'CAN kimliği E',
    'portFunction.124': 'CAN kimliği D',
    'portFunction.125': 'CAN kimliği C',
    'portFunction.126': 'CAN kimliği B',
    'portFunction.127': 'CAN kimliği A',
    'portFunctionHelp.6':
        '94, 260S, EM100GT ve FD yazılımlarında, araç neredeyse dururken bu butonu basılı tutmak, başka bir portta "Geri" gibi geri gidebilen bir işlev varsa geriyi de açar. Bu buton geriyi bitirmeyebilir. Aracı kapatmak bitirir.',
    'portFunctionHelp.18':
        '94 ve 30 numaralı yazılımlarda bu portun seçenekleri aracın sürüşünü değiştirir ve pini kullanılmaz. "Yaylı buton": gaz kumandası bırakılınca motor, "Rejeneratif frenleme (EBS)" ayarındaki güçle fren yapar. "Diğer etkin seviye": gaz kumandası kısmen açıkken, motor hızlandıkça güç azalır. İkisi de seçiliyken motor, gaz kumandası açıkken de fren yapabilir. Birden fazla portta bu işlev veya bir CAN kimliği varsa, bunlardan yalnızca biri geçerlidir.',
    'portFunctionHelp.30':
        '30 numaralı yazılımda ve diğer birçok sürümde, bu açıkken araç gaz kumandası olmadan kendiliğinden geri gider. 94 ve 260S numaralı yazılımlarda ve diğer bazı sürümlerde, bu açıkken gaz kumandasının etkisi yoktur, belki sonrasında da araç kapatılana kadar. Araç orada da kendiliğinden gidebilir.',
    'portFunctionHelp.43':
        '94 ve 30 numaralı yazılımlarda: yalnızca bu açıkken düşük hız, yalnızca başka bir porttaki "Yüksek hız anahtarı" açıkken spor modu, diğer durumlarda orta hız.',
    'portFunctionHelp.52':
        '94 ve 30 numaralı yazılımlarda motor sürücüsü bununla motor sıcaklığını ölçmez. Her zaman 25 °C gösterir ve motoru ısıdan korumaz. Diğer sürümler bunu kullanıyor olabilir.',
    'portFunctionHelp.62':
        '94 numaralı yazılımda bu fren, araç dururken ve gaz kumandası bırakılmışken tutar. Bu portu değil, her zaman motor sürücüsünün aynı pinini kullanır. Herhangi bir arızadan sonra fren, sürüş sırasında bile devreye girer ve araç kapatılana kadar devrede kalır.',
    'portFunctionHelp.70':
        '94 ve 260S numaralı yazılımlarda, araç neredeyse dururken butonu basılı tutmak geriyi açar, kısa bir basış bitirir. Başka bir portta "Hız sabitleyici ve eve dönüş modu" gibi geri gidebilen bir işlev gerekir.',
    'portFunctionHelp.118':
        '94 numaralı yazılımda bu, CAN üzerinden birbirine bağlı iki motor sürücüsü içindir. Yalnızca bir tane varsa, motoru çok yavaş tutabilir.',
    'portFunctionHelp.119':
        '94 numaralı yazılımda gaz kumandasının küçük hareketleri, spor modu dışında daha yumuşak etki eder.',

    // Dangerous
    'dangerous.intro':
        'Bunlar bir aracı hareket ettirebilir veya bir motor sürücüsünü çalışmaz hâle getirebilir.',
    'dangerous.canId': 'CAN kimliği',
    'dangerous.canIdHelp':
        'Portlar sekmesindeki PD15 portuyla, "CAN kimliği A" ile "CAN kimliği H" arasındaki işlevlerle seçilir. Çoğu program yalnızca A üzerindeki bir motor sürücüsüne ulaşır. Revvia diğerlerini "Tekrar Dene" ile bulur.',
    'dangerous.canIdNone':
        'Hiçbir port seçim yapmıyor, bu yüzden büyük olasılıkla varsayılan (A) geçerlidir.',
    'dangerous.canIdPort': 'seçen port: {name}',
    'dangerous.restart': 'Yeniden başlatma',
    'dangerous.restartHelp':
        'Bu, tahriki birkaç saniyeliğine keser. Sona ermiş arızaları da siler.',
    'dangerous.restartLearning':
        '⚠ Kendi kendine öğrenme açık olabilir. Bu durumda motor bir sonraki açılışta kendiliğinden dönebilir.',
    'dangerous.restartSilent':
        'Motor sürücüsü yanıt vermiyor, bu yüzden Revvia motorun dönüp dönmediğini göremiyor. Yeniden başlatma tahriki keser.',
    'dangerous.remote': 'Uzaktan kumanda',
    'dangerous.firmware': 'Motor sürücüsüne yazılım yükleme',

    // Firmware
    'firmware.title': 'Motor sürücüsüne yazılım yükleme',
    'firmware.open': 'Yazılım Yüklemeyi Aç',
    'firmware.dangerTitle': 'Bu, aracı çalışmaz hâle getirebilir',
    'firmware.dangerFile':
        'Yalnızca tam olarak bu motor sürücüsü için olan bir dosya kullanın. Yanlış bir dosya onu kullanılamaz hâle getirebilir.',
    'firmware.dangerFail':
        'Yükleme başarısız olursa araç, başka bir yükleme başarılı olana kadar çalışmaz.',
    'firmware.dangerReady':
        'Bataryayı şarj edin, şarj cihazını çıkarın ve aracı park edin.',
    'firmware.needAdapter':
        'Önce Revvia CAN Bridge, bir USB CAN adaptörü veya mavi USB adaptörüyle bağlanın.',
    'firmware.silent':
        'Motor sürücüsü yanıt vermiyor. Yalnızca daha önce bir yükleme başarısız olduysa devam edin.',
    'firmware.waiting': 'Motor sürücüsünden yanıt bekleniyor.',
    'firmware.choose': 'Dosya Seç',
    'firmware.known': '"{controller}" için sürüm {version}',
    'firmware.unknown': 'Bilinmeyen yazılım. Dosya bozuk değil.',
    'firmware.unknownQuestion':
        'Revvia bu dosyayı tanımıyor. Bu motor sürücüsü için olduğundan emin misiniz?',
    'firmware.silentQuestion':
        'Revvia neyin bağlı olduğunu kontrol edemez. Bu, siyah bantlı mavi adaptör mü ve dosya bu motor sürücüsü için mi?',
    'firmware.silentQuestionDirect':
        'Revvia neyin bağlı olduğunu kontrol edemez. Dosya bu motor sürücüsü için mi?',
    'firmware.start': 'Yükle',
    'firmware.phase.reading': 'Ayarlar okunuyor',
    'firmware.phase.storing': 'Dosya adaptöre gönderiliyor',
    'firmware.phase.installing':
        'Adaptör motor sürücüsünü güncelliyor. Bu yaklaşık 15 saniye sürer. Hiçbir şeyi çıkarmayın veya kapatmayın.',
    'firmware.phase.sending':
        'Dosya motor sürücüsüne gönderiliyor. Hiçbir şeyi çıkarmayın veya kapatmayın.',
    'firmware.phase.checking':
        'Motor sürücüsü bekleniyor, en fazla bir dakika. Hiçbir şeyi çıkarmayın veya kapatmayın.',
    'firmware.result.cancelled': 'İptal edildi. Motor sürücüsü değiştirilmedi.',
    'firmware.result.notStarted': 'Motor sürücüsüne hiçbir şey yüklenmedi.',
    'firmware.result.same': 'Motor sürücüsü yanıt veriyor ve ayarları aynı.',
    'firmware.result.different':
        'Motor sürücüsü yanıt veriyor, ama bazı ayarlar farklı. Öncekiler, az önce kaydedilen dosyada.',
    'firmware.result.answers': 'Motor sürücüsü yeniden yanıt veriyor.',
    'firmware.result.silent': 'Motor sürücüsü yanıt vermiyor.',
    'firmware.result.interrupted':
        'Yükleme tamamlanmadı. Motor sürücüsünde şu anda çalışan bir yazılım olmayabilir.',
    'firmware.confirmed': 'Motor sürücüsü yeni yazılımı onayladı.',
    'firmware.signals':
        'Güncellemenin nasıl bittiğini yalnızca adaptör bilir. İki kısa bip ve yeşil ışık: başarılı oldu. Üç bip ve yanıp sönen kırmızı ışık: başarısız oldu, bu yüzden dosyayı tekrar yükleyin.',
    'firmware.retry':
        'Önce adaptör üç kez bipleyene kadar veya 2 dakika boyunca her şeyi olduğu gibi bırakın. Hâlâ çalışıyor olabilir. Sonra aracı kapatın ve 30 saniye sonra tekrar açın. Adaptörü çıkarıp tekrar takın ve bağlanın. Motor sürücüsü yanıt vermezse aynı dosyayı tekrar yükleyin.',
    'firmware.retryDirect':
        'Bağlantı sona erdiyse yeniden bağlanın. Sonra aynı dosyayı tekrar yükleyin. Motor sürücüsü dosyayı istemezse adaptörü takılı bırakın, aracı kapatın ve 30 saniye sonra tekrar açın. Sonra dosyayı tekrar yükleyin. Revvia bağlanamazsa aracı kapatın, bağlanmayı başlatın ve Revvia istediğinde aracı açın.',
    'firmware.again': 'Geri',
    'problem.firmwareFile':
        'Bu, CAN hattı olan bir motor sürücüsü için yazılım değil veya dosya bozuk.',
    'problem.firmwareChannel':
        'Motor sürücüsü başka bir CAN kanalı kullanıyor. Önce onu A kanalına taşıyın.',
    'problem.firmwareAdapter':
        'Bu adaptör yazılım yükleyemez. Revvia CAN Bridge, bir USB CAN adaptörü veya mavi USB adaptörünü kullanın.',
    'problem.firmwareRefused':
        'Adaptör dosyayı kabul etmedi. Tekrar takın, bağlanın ve yeniden deneyin.',
    'problem.firmwareBusy':
        'Adaptör yanıt vermiyor. Hâlâ çalışıyor olabilir, bu yüzden 2 dakika bekleyin. Sonra tekrar takın, bağlanın ve yeniden deneyin.',
    'problem.firmwareNotSent':
        'Motor sürücüsüne hiçbir şey gönderilmedi. Diğer adaptörlerin bağlantısını kesin, yeniden bağlanın ve tekrar deneyin.',
    'problem.firmwareNoStart': 'Motor sürücüsü dosyayı istemiyor.',
    'problem.firmwareStopped': 'Motor sürücüsü dosyanın tamamını almadı.',
    'problem.firmwareUnsure':
        'Adaptör dosyanın tamamını onaylamadı. Adaptör iki kısa bip sesi çıkarmadıysa dosyayı tekrar yükleyin.',

    'remote.title': 'Uzaktan Kumanda',
    'remote.open': 'Uzaktan Kumandayı Aç',
    'remote.dangerTitle': 'Motor dönecek',
    'remote.dangerWheel':
        'Aracı, tahrik tekerlekleri yerden kaldırılmış durumda sehpaya alın.',
    'remote.dangerSwitch':
        'Aracın açma kapama anahtarını elinizin altında tutun. Her zaman çalışan tek durdurma yolu odur.',
    'remote.dangerIgnored':
        'Bu sırada park, gaz kumandası, frenler ve yan ayak hiçbir işe yaramaz.',
    'remote.confirm':
        'Araç, tahrik tekerlekleri yerden kaldırılmış durumda sehpa üzerinde ve açma kapama anahtarına ulaşabiliyorum.',
    'remote.level': 'En yüksek gaz',
    'remote.percent': '%{percent}',
    'remote.offline': 'Önce motor sürücüsüne bağlanın.',
    'remote.start': 'Kontrolü Al',
    'remote.stop': 'DURDUR',
    'remote.forward': 'İleri İçin Basılı Tut',
    'remote.reverse': 'Geri İçin Basılı Tut',
    'remote.stillTurning':
        'Motor hâlâ dönüyor. Durana kadar bekleyin ve tekrar basın.',
    'remote.throttle': 'Gaz',
    'remote.phase.reading': 'Ayarlar okunuyor',
    'remote.phase.watching': 'Motorun durduğu kontrol ediliyor',
    'remote.phase.taking': 'Kontrol alınıyor',
    'remote.phase.ready':
        'Hazır. Motoru döndürmek için bir düğmeyi basılı tutun.',
    'remote.phase.running': 'Çalışıyor. Gazı kesmek için düğmeyi bırakın.',
    'remote.phase.stopping': 'Kontrol geri veriliyor',
    'remote.phase.coasting': 'Motorun durması bekleniyor',
    'remote.mayTurn': 'Motor hâlâ dönüyor olabilir. Aracı kapatın.',
    'remote.oldFault':
        '"Gaz kumandası hatası" uzaktan kumandadan sonra normaldir. Aracı sürdüğünüzde veya yeniden başlattığınızda kaybolur.',
    'remote.gear':
        'Vites şimdi Orta. Sürmeden önce kendi vitesinizi tekrar seçin.',
    'remote.again': 'Tekrar Başlat',
    'remote.ended': 'Siz durdurdunuz. Kontrol yeniden araçta.',
    'remote.reason.answer': 'Durduruldu: Motor sürücüsü yanıt vermedi.',
    'remote.reason.battery':
        '{voltage} V olan batarya voltajı, motor sürücüsünün sınırlarının dışında.',
    'remote.reason.calibration':
        'Motor sürücüsündeki voltaj veya akım kalibrasyonu olağan dışı, bu yüzden uzaktan kumanda güvenli değil.',
    'remote.reason.current':
        'Durduruldu: {current} A, yük olmadan dönen bir motor için çok fazla. Onu hiçbir şeyin engellemediğini kontrol edin.',
    'remote.reason.fault': 'Motor sürücüsünün bildirdiği: {faults}',
    'remote.reason.hidden': 'Durduruldu: Uygulama artık ekranda değildi.',
    'remote.reason.idle':
        'Durduruldu: Bir dakika boyunca hiçbir düğme kullanılmadı.',
    'remote.reason.left': 'Durduruldu: Sayfadan ayrıldınız.',
    'remote.reason.lost':
        'Bağlantı başarısız oldu veya başka bir sekme onu kullanıyor. Motor sürücüsü, son mesajdan yarım saniye sonra kendiliğinden durur.',
    'remote.reason.moving':
        'Motor {rpm} RPM ile dönüyor. Durana kadar bekleyin.',
    'remote.reason.brake': 'Fren basılı. Bırakın ve tekrar başlatın.',
    'remote.reason.notTaken':
        'Motor sürücüsü parkta kaldı ve uzaktan kumandayı kabul etmedi.',
    'remote.reason.otherButton': 'Durduruldu: İki yöne birden basıldı.',
    'remote.reason.paused':
        'Durduruldu: Tarayıcı uygulamayı {ms} ms duraklattı. Diğer uygulamaları kapatın ve tekrar deneyin.',
    'remote.reason.speed':
        'Durduruldu: {rpm} RPM, bu gaz için beklenenden fazla.',
    'remote.reason.throttle':
        'Motor sürücüsündeki gaz kumandası voltajları birbirine uymuyor. Önce onları kontrol edin.',
    'remote.reason.unread':
        'Ayarlar iki kez okundu ve aynı değildi. Tekrar deneyin.',
    'throttle.title': 'Gaz Kumandası Kalibrasyonu',
    'throttle.open': 'Gerçek Gaz Kumandasıyla Karşılaştır',
    'throttle.how': 'Nasıl ölçülür',
    'throttle.measure': 'Ölçüm',
    'throttle.safety':
        'Aracı, tahrik tekerlekleri yerden kaldırılmış durumda sehpaya alın. Park olmadan, gaz kumandasını açtığınızda motor tam hızda döner.',
    'throttle.wires':
        'Yalnızca gaz kumandasının ince kablolarına dokunun ve asla ikisini birbirine bağlamayın. Kalın olanlar bataryanın tehlikeli voltajını taşır.',
    'throttle.stepStand': 'Aracı açın ve varsa parkta bırakın.',
    'throttle.stepProbe':
        'Multimetre: DC volt, kırmızı kablo A değil V soketinde. Siyah probu fişin arkasından şase kablosuna değdirin.',
    'throttle.stepSupply':
        'Kırmızı prob besleme kablosunda: çoğu zaman 5 V civarında.',
    'throttle.stepClosed':
        'Kırmızı prob sinyal kablosunda, gaz kumandası bırakılmış. Üç ölçüm: yavaşça kapattıktan sonra, bırakıp hızla kapanmasından sonra ve kablosunu oynatırken.',
    'throttle.stepOpen':
        'Gaz kumandasını yavaşça sonuna kadar açın, yalnızca bir an için. Üç ölçüm.',
    'throttle.closed': 'Kapalı',
    'throttle.opened': 'Tam açık',
    'throttle.reading': 'Ölçüm {number}, V',
    'throttle.supply': 'Besleme kablosu, V',
    'throttle.needed':
        'Beslemeyi, kapalı gaz kumandasının en az iki ölçümünü ve açık gaz kumandasının bir ölçümünü girin.',
    'throttle.spread':
        'Aynı konumun ölçümleri birbirinden çok farklı. Gaz kumandası takılıyor olabilir veya bir temas kötü olabilir. Ayarları değiştirmeden önce bunu giderin.',
    'throttle.result': 'Karşılaştırma',
    'throttle.noSettings':
        'Karşılaştırmak için motor sürücüsüne bağlanın veya bir dosya açın.',
    'throttle.now': 'Şu an {value}.',
    'throttle.suggested': 'Önerilen: {value}',
    'throttle.allFit': 'Ayarlar gaz kumandanıza uyuyor. Değişiklik gerekmiyor.',
    'throttle.someWrong': 'Gaz kumandanıza uymayan ayarlar: {count}',
    'throttle.use': 'Önerilen Değerleri Kullan',
    'throttle.verdict.close': 'Yanındaki ayara çok yakın.',
    'throttle.verdict.creeps': 'Çok düşük: Motor kendiliğinden dönebilir.',
    'throttle.verdict.early': 'Düşük: Tam gaz erken gelir.',
    'throttle.verdict.faults':
        'Normal kullanım gaz kumandası arızasına neden olur.',
    'throttle.verdict.fits': 'Uyuyor.',
    'throttle.verdict.late':
        'Yüksek: Gaz kumandasının ilk bölümü hiçbir şey yapmaz.',
    'throttle.verdict.never': 'Çok yüksek: Tam gaza her zaman ulaşılmaz.',
    'throttle.verdict.tight': 'Çalışıyor, ama ucu ucuna.',
    'throttle.verdict.unnoticed':
        'Kopuk bir kablo veya kısa devre fark edilmeyebilir.',
    'throttle.problem.highOpen':
        'Açık gaz kumandası: Besleme voltajına, kısa devreyi fark edemeyecek kadar yakın. Tekrar ölçün ve gaz kumandasını kontrol edin.',
    'throttle.problem.lowClosed':
        'Kapalı gaz kumandası: 0 V’a, kopuk bir kabloyu fark edemeyecek kadar yakın. Tekrar ölçün ve gaz kumandasını kontrol edin.',
    'throttle.problem.number': '1.25 gibi sayılar girin.',
    'throttle.problem.range':
        'Kapalı ve açık gaz kumandası, güvenli ayarlar için birbirine çok yakın. Tekrar ölçün ve gaz kumandasını kontrol edin.',
    'throttle.problem.swapped':
        'Gaz kumandası açıldığında voltaj yükselmelidir. Tekrar ölçün ve sayıların yerini öylece değiştirmeyin. Gerçekten düşüyorsa bu ayarları kullanmayın: Motor tam güçle çalışmaya başlayabilir.',
    'throttle.problem.voltage':
        'Bu voltajlar bir gaz kumandası için mümkün değil. Besleme 3 ile 5,5 V arasındadır ve sinyal daha düşüktür.',

    // Ending the factory mode of a controller
    'unlock.title': 'Motor Sürücüsünün Kilidini Aç',
    'unlock.intro':
        'Bu motor sürücüsü, marka olarak 15 sayısıyla fabrika modunda. Birçok kişi buna kilitli bara sınırı (busbar limit) diyor. Yazdığınız ayarların hiçbirini saklamaz, bu yüzden yeniden başlatmadan sonra eskileri geri gelir.',
    'unlock.what':
        'Kilidi açmak buna son verir. Marka "Genel" olur ve diğer ayarlar okundukları gibi geri yazılır. Revvia birkaç kez yazar ve her seferinden sonra motor sürücüsünü yeniden başlatır. Bu yaklaşık bir dakika sürer.',
    'unlock.limitRisk':
        'Motor sürücüsü ayrıca "Spor modu akım sınırı" ve "Şarj akımı sınırı" için ayarlanabilecek yeni bir en yüksek değer alır. Aşırı akım bataryaya, kablolara ve motor sürücüsüne zarar verebilir veya yangın çıkarabilir.',
    'unlock.others':
        '"Aşırı voltaj sınırı", "Faz akımı sınırı" ve "Spor modu akı zayıflatma" için ayarlanabilecek en yüksek değer, şu anki değer olur.',
    'unlock.limit': 'Yeni en yüksek akım (A)',
    'unlock.range': '{min} – {max} A',
    'unlock.start': 'Kilidi Aç',
    'unlock.question':
        'Bu motor sürücüsünün kilidi açılsın ve en fazla {limit} A akıma izin verilsin mi?',
    'unlock.keep':
        'Aracı kapatmayın, gaz kumandasına dokunmayın ve bu sayfayı kapatmayın.',
    'unlock.step.limits': 'Adım 1 / 3: yeni sınırlar',
    'unlock.step.brand': 'Adım 2 / 3: yeni marka',
    'unlock.step.brandAgain': 'Adım 2 / 3: yeni marka, bir kez daha',
    'unlock.step.undervoltage': 'Adım 3 / 3: fabrika modunu sonlandırma',
    'unlock.step.restore': 'Düşük voltaj sınırı eski değerine getiriliyor',
    'unlock.result.unlocked':
        'Motor sürücüsünün kilidi açıldı ve ayarları yeniden saklıyor. Akım sınırları hâlâ önceki gibi. Onları şimdi değiştirebilirsiniz.',
    'unlock.result.locked':
        'Motor sürücüsü hâlâ kilitli. Ayarları öncekiyle aynı.',
    'unlock.result.notRestarted':
        'Motor sürücüsünün yeniden başladığını gösteren hiçbir şey yok, bu yüzden Revvia durdu. Aracı kapatıp açın ve yeniden bağlanın. Sonra yazma sayfasında karşılaştırın.',
    'unlock.result.different':
        'Motor sürücüsünde olması gereken ayarlar yok. Ayarlar doğru olana kadar aracı kullanmayın. Neyin farklı olduğunu yazma sayfası gösterir.',
    'unlock.result.failed':
        'Kilit açma erken durdu. Aracı kapatıp açın, yeniden bağlanın ve yazma sayfasında karşılaştırın. Sonra tekrar deneyebilirsiniz.',
    'unlock.result.notStarted': 'Motor sürücüsüne hiçbir şey gönderilmedi.',
    'unlock.result.unstored':
        'Motor sürücüsü hâlâ kilitli. Yeniden başlatmadan sonra, öncekinden farklı ayarları var. Belki öncekileri hiç saklamamıştı. Ayarlar doğru olana kadar aracı kullanmayın. Sonra tekrar deneyebilirsiniz.',
    'unlock.undervoltageRisk':
        'Karşılaştırmadan önce aracı kullanmayın. Düşük voltaj sınırı 2,1 V olabilir; bu, bataryayı neredeyse hiç korumaz.',
    'unlock.showWrite': 'Yazma Sayfasını Aç',
    'unlock.cannot.notLocked':
        'Bu motor sürücüsü kilitli değil. Marka sayısı 15 değil.',
    'unlock.cannot.fault':
        'Motor sürücüsü kendisiyle veya belleğiyle ilgili bir arıza ya da motorun dönmemesi gerekirken döndüğünü bildiriyor. Revvia bu arızayla onun kilidini açmaz.',
    'unlock.cannot.edits': 'Önce değişikliklerinizi geri alın.',
    'unlock.cannot.learning':
        'Bir port kendi kendine öğrenmeye ayarlı, bu yüzden motor yeniden başlatmada kendiliğinden dönebilir. Revvia böyle bir motor sürücüsünün kilidini açmaz.',
    'unlock.cannot.restart':
        'Motor sürücüsü, saklamadığı ayarları gösteriyor olabilir. Aracı kapatıp açın ve yeniden bağlanın. Revvia ile bir şey yazıldıysa önce onu yazma sayfasında karşılaştırın. Bu mesaj kalırsa motor sürücüsünde bir arıza olabilir. Revvia bu arızayla onun kilidini açamaz.',
    'unlock.cannot.which':
        'Önce yazma sayfasında, bunun daha önce ayar yazılan motor sürücüsü olup olmadığını belirtin.',
    'unlock.cannot.unusual':
        'Kilidi açmak bir ayarı değiştirebilir: Bir akım veya voltaj çok yüksek ya da düşük voltaj sınırı 2,1 V.',

    'problem.unlockLimit': '{min} ile {max} arasında bir tam sayı girin.',
    'problem.unlockRefused':
        'Motor sürücüsü önceki durumunda değil, bu yüzden Revvia durdu.',
    'problem.unlockFault':
        'Motor sürücüsü kendisiyle veya belleğiyle ilgili bir arıza ya da motorun dönmemesi gerekirken döndüğünü bildiriyor. Bu yüzden Revvia durdu.',
};
