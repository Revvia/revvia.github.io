import type { LanguageData } from '../../i18n/languages';

// The Turkish texts of en-us-controller.ts, in the same order
export const trController: LanguageData = {
    'controller.title': 'Motor Sürücüsü',
    'controller.editing':
        'Bir ayarın ne yaptığını görmek için adına dokunun. Değişiklikleriniz, siz onları motor sürücüsüne yazana veya dosya olarak kaydedene kadar uygulamada kalır.',
    'controller.original': 'Orijinal yazılım:',
    'controller.raw': 'Kayıtlı değer:',
    'controller.unknownValue': 'Bilinmiyor',

    // In the header, so short
    'state.notConnected': 'Bağlı değil',
    'state.connecting': 'Bağlanıyor',
    'state.reconnecting': 'Yeniden bağlanıyor',
    'state.reading': 'Okunuyor',
    'state.noAnswer': 'Yanıt yok',
    'state.live': 'Canlı',
    'state.paused': 'Duraklatıldı',
    'state.writing': 'Yazılıyor',
    'state.comparing': 'Karşılaştırılıyor',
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
    'action.showFaults': 'Göster',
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
    'edit.unlimited':
        'Sınırları bilinmiyor. Orijinalinden çok farklı değerlerde dikkatli olun.',
    'edit.was': 'Değiştirildi, önceki değer: {value}',

    // The list of all changes
    'changes.back': 'Ayarlara Dön',
    'changes.dangerous': 'Tehlikeli.',
    'changes.discard': 'Tümünden Vazgeç',
    'changes.discardQuestion':
        'Okunan veya açılan ayarlara geri dönülsün mü? Bundan sonra değişiklikleriniz kaybolur.',
    'changes.inController':
        'Motor sürücüsünün ayarlarında da değişiklikleriniz var. Bunlar motor sürücüsünde değil.',
    'changes.inControllerMaybe':
        'Motor sürücüsünün ayarlarında da değişiklikleriniz var. Bunlar motor sürücüsünde olabilir.',
    'changes.inFile': 'Açılan dosyada da değişiklikleriniz var.',
    'changes.many': '{count} değişiklik',
    'changes.maybeInController': '{changes}, motor sürücüsünde olabilir',
    'changes.none': 'Değişiklik yok.',
    'changes.notWritten':
        'Bu değişiklikler yalnızca uygulamada. Sonraki sayfa, siz onayladıktan sonra onları motor sürücüsüne yazar. Onları dosya olarak da kaydedebilirsiniz.',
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
    'write.untested':
        'Yazma henüz gerçek bir motor sürücüsünde denenmedi, yalnızca simüle edilmiş birinde denendi. Orijinal yazılım hakkında bilinenlere göre yapıldı. Ona güvenmeyin.',
    'write.help':
        'Motor sürücüsünde bu ayarlar değişir. Diğerlerinin hepsi olduğu gibi kalır. Revvia önce ayarları tekrar okur ve bir yedek saklar, sonra yazar ve karşılaştırmak için ayarları geri okur.',
    'write.paused':
        'Canlı veriler durduruldu, bu yüzden ayarlar şu anda okunmuyor. Devam etmek için onları başlatın.',
    'write.source':
        'Bu ayarların geldiği motor sürücüsünün özellikleri: {source}',
    'write.summary': '{count}. Bu listede işaretlenecek kutu sayısı: {needed}.',
    'write.allKnown':
        'Tüm ayarlar gönderilir. Bu motor sürücüsünden okunanlara göre fark ({time}): {changes}',
    'write.allUnknown': 'Tüm ayarlar gönderilir. Neyin değişeceği bilinmiyor',
    'write.allUnknownEdited':
        'Tüm ayarlar gönderilir. Neyin değişeceği bilinmiyor. Sizin değişiklikleriniz: {changes}',
    'write.offline': 'Motor sürücüsüne yazmak için ona bağlanın.',
    'write.repairLink':
        'Başkaları, hiçbir ayarı saklamayan bir motor sürücüsünü nasıl onardı',
    'write.cannot.noChanges': 'Yazılacak değişiklik yok.',
    'write.onlyLeftOut':
        'Başka hiçbir şey farklı değil. Onu yazmak istiyorsanız yukarıdaki kutuyu işaretleyin.',
    'write.cannot.noController':
        'Motor sürücüsünün ayarları şu anda bilinmiyor. Yazmadan önce okunmaları gerekir. Motor sürücüsü yanıt verdiği sürece bu kendiliğinden olur.',
    'write.cannot.noSettings': 'Yazılacak ayar yok.',
    'write.cannot.otherModel':
        'Bu ayarlar başka bir model motor sürücüsünden, bu yüzden buna yazılamazlar.',
    'write.cannot.unused':
        'Girdiğiniz bir şey kullanılamıyor. Önce onu tamamlayın veya geri alın.',
    'write.cannot.which':
        'Önce bunun hangi motor sürücüsü olduğunu belirtin. Soru yukarıda.',
    'write.calibration':
        'Kalibrasyonu da yaz: {fields}. Kalibrasyon tek bir motor sürücüsüne aittir ve bu ayarlar başka bir motor sürücüsünden olabilir.',
    'write.calibrationBack':
        'Kalibrasyonu da geri yaz: {fields}. Daha önce bu motor sürücüsünden okundu.',
    'write.can':
        'CAN hattı ayarlarını da yaz: muhtemelen {can}. Yanlış bir ayarla hiçbir CAN adaptörü motor sürücüsüne artık ulaşamayabilir.',
    'write.origin.backup':
        'Bu ayarlar daha önce bu motor sürücüsünden okundu. Kalibrasyon da dahil, farklı olan her şey geri yazılır.',
    'write.origin.wanted':
        'Bu motor sürücüsünde olması gerekenler bunlar. Gönderildiler, ama belki hiç motor sürücüsünde olmadılar.',
    'write.origin.otherBackup':
        'Bu ayarlar bu cihazla bir motor sürücüsünden okundu, ama Revvia bunun o motor sürücüsü olduğunu bilmiyor. Bu yüzden siz başka bir seçim yapmadıkça kalibrasyon ve CAN hattı ayarları olduğu gibi kalır.',
    'write.origin.file':
        'Revvia bu ayarların nereden geldiğini bilmiyor. Bu yüzden siz başka bir seçim yapmadıkça kalibrasyon ve CAN hattı ayarları olduğu gibi kalır.',
    'write.blindOrigin.backup':
        'Bu ayarlar bu cihazla bir motor sürücüsünden okundu, ama Revvia bunun o motor sürücüsü olduğunu bilmiyor. İçlerindeki her şey gönderilir; tek bir motor sürücüsüne ait olan kalibrasyon ve CAN hattı ayarları da.',
    'write.blindOrigin.file':
        'Revvia bu ayarların nereden geldiğini bilmiyor. İçlerindeki her şey gönderilir; tek bir motor sürücüsüne ait olan kalibrasyon ve CAN hattı ayarları da.',
    'write.edited': 'Bu sizin değişikliğiniz. Önceki değer: {value}',
    'write.unknownStays':
        'Anlamı bilinmeyen veriler de farklı. Ne yaptıklarını kimse bilmediği için bunlar yazılmaz.',
    'write.unknownBlind':
        'Bir istisna var: anlamı bilinmeyen veriler de farklı ve bunlar bu ayarlarda olduğu gibi değil, bu motor sürücüsünde daha önce olduğu gibi gönderilir.',
    'can.setting': 'kanal {id}, {speed} (sayı {raw})',
    'can.automatic': 'kanal {id}, otomatik hız (sayı {raw})',
    'write.unusual':
        'Revvia bu değere izin vermezdi veya ne yaptığını bilmiyor. Bozuk bir dosyadan geliyor olabilir.',
    'write.riskAbove': 'Neler olabileceği daha yukarıda açıklanıyor.',
    'write.tick': 'Bu değişikliği istiyorum',
    'write.tickField': 'Bu değişikliği istiyorum: {field}',
    'write.checks': 'Yazmadan önce',
    'write.tickedAgain':
        'Ayarlar tekrar okundu ve aynı. Lütfen yalnızca bunları tekrar onaylayın.',
    'write.tabs':
        'Revvia’nın diğer tüm sekmelerini ve pencerelerini kapatın. Eski sürümlü bir sekme, bu sekme yazarken beklemesi gerektiğini bilmez.',
    'write.noLocks':
        'Bu tarayıcı, bu sekme yazarken Revvia’nın diğer sekmelerinin veri göndermesini engelleyemez. Bu yüzden kapalı olmaları önemlidir.',
    'write.missingOne': '1 kutu işaretli değil.',
    'write.missingMany': '{count} kutu işaretli değil.',
    'write.showMissing': 'İlkine Git',
    'write.check.canSetting':
        'Bu muhtemelen CAN hattı ayarı. Şu anki: {from}. Yeni: {to}. Bundan sonra motor sürücüsüne bir CAN adaptörüyle ulaşılamayabilir.',
    'write.check.fault':
        'Motor sürücüsünün bildirdiği arızalar: {faults}. Bu durumda ayarları yanlış saklayabilir veya hiç saklamayabilir ya da motor dönmemesi gerekirken dönebilir. Önceki bir yazmadan sonra "Belleğe yazma" yeniden başlatmaya kadar normaldir, bu yüzden önce aracı kapatıp açın. Yine de yazmak istiyorum.',
    'write.check.backup':
        'Yeni bir yedek yok, bu yüzden motor sürücüsünde şu anda olanlar kalıcı olarak kaybolabilir.',
    'write.check.canId':
        'Bir port bir CAN kimliği seçiyor. Bundan sonra motor sürücüsüne bu adaptörle ulaşılamayabilir.',
    'write.check.learning':
        'Bir port kendi kendine öğrenmeye ayarlı. Motor sürücüsünün bir sonraki açılışında motor kendiliğinden dönebilir. Motor sağlam biçimde monte edilmiş ve tekerleğin yakınında kimse yok.',
    'write.check.sameInFile':
        '{values} Dosyada, motor sürücüsündekinin aynısı var. Bunun böyle kalmasını istiyorum.',
    'write.check.oldFunction': '{ports} Yeni işlevleri istiyorum.',
    'write.check.otherModel':
        'Model numarası farklı: motor sürücüsünde {now}, bu ayarlarda {other}. Ayarların bu motor sürücüsü için olduğundan eminim. Bazı yazılımlar bilmedikleri bir numarayı başka bir numarayla değiştirir.',
    'write.check.otherModelStays':
        'Model numarası farklı: motor sürücüsünde {now}, bu ayarlarda {other}. Ayarların bu motor sürücüsü için olduğundan eminim. Model numarasının kendisi yazılmaz ve olduğu gibi kalır.',
    'write.oldFunction':
        '{port}: kendi kendine öğrenmeden önce "{old}" idi, şimdi "{new}" olur.',
    'write.check.otherVersion':
        'Ayarlar başka bir donanım veya yazılım sürümünden ve bu motor sürücüsünde başka bir anlama gelebilir. Her birini kontrol ettim.',
    'write.check.otherVersionStays':
        'Ayarlar başka bir donanım veya yazılım sürümünden ({other}) ve bu motor sürücüsünde başka bir anlama gelebilir. Her birini kontrol ettim. Sürüm numaralarının kendisi yazılmaz ve olduğu gibi kalır ({now}).',
    'write.check.sameController':
        'Bu ayarlar yalnızca aynı türden bir motor sürücüsünden değil, tam olarak bu motor sürücüsünden. Kalibrasyon da değiştirilir; başka bir motor sürücüsünün kalibrasyonuyla voltaj ve akım yanlış ölçülür.',
    'write.check.standing':
        'Araç park hâlinde; devrilemez ve kendiliğinden hareket edemez. Tahrik tekerleği yerden kaldırılmış veya serbestçe dönebiliyor. Kimse gaz koluna dokunmuyor. Yazılanlar hemen kullanılır ve yazma, motor dönerken de tahriki keser.',
    'write.check.unknown':
        'Motor sürücüsünde şu anda ne olduğu bilinmiyor, bu yüzden Revvia neyin değişeceğini gösteremiyor. Yukarıdaki listede bulunan tüm ayarları kontrol ettim. Anlamı bilinmeyen veriler listede yok ve onlar da gönderilir.',
    'write.check.unknownBackup':
        'Motor sürücüsünde şu anda ne olduğu bilinmiyor, bu yüzden Revvia neyin değişeceğini gösteremiyor. Bu ayarlar daha önce, yukarıdaki listede bulunan değişikliklerle bu cihazda saklandı ve hepsini istiyorum. Anlamı bilinmeyen veriler de gönderilir.',
    'write.check.unknownData':
        'Anlamı bilinmeyen veriler de farklı. Bu motor sürücüsünde daha önce böyleydi ve onu geri istiyorum.',
    'write.backupHelp':
        'Yazmadan önce, motor sürücüsünde şu anda olan ayarlar bu cihazda saklanır. Bu cihazın bozulması ihtimaline karşı onları dosya olarak da kaydedin.',
    'write.saveNow': 'Şu Anki Ayarları Kaydet',
    'write.start': 'Motor Sürücüsüne Yaz',
    'write.blind': 'Önce Okumadan Yaz',
    'write.blindTitle': 'Önce okumadan yaz',
    'write.formTitle': 'Yazılacaklar',
    'write.showForm': 'Yazılacak Diğer Değişiklikleri Göster',
    'write.blindHelp':
        'Yalnızca hiç yanıt vermeyen bir motor sürücüsü için. Yalnızca değişiklikler değil, tüm ayarlar gönderilir ve yedek yoktur. Motor sürücüsü yine de yanıt verirse hiçbir şey yazılmaz.',
    'write.blindOpen':
        'Ne gönderileceğini seçin: bir ayar dosyası veya bu sayfanın sonundaki yedeklerden biri.',
    'write.blindList':
        'Başka bir şey seçmezseniz aşağıdaki listede bulunan ayarlar gönderilir.',
    'write.notBlind': 'Bunu Yapma',
    'write.silentTitle': 'Motor sürücüsü yanıt vermiyor',
    'write.silent':
        'Aracı açın ve fişleri kontrol edin. Motor sürücüsü, örneğin yanlış bir CAN kimliği yazıldıktan sonra, hiç yanıt vermiyorsa ona önce okumadan ayar gönderebilirsiniz.',
    'write.silentRestart':
        'Araç kapalıyken bu normaldir. 10 saniye sonra aracı açın; Revvia kendiliğinden devam eder. Yalnızca hiç yanıt vermiyorsa motor sürücüsüne önce okumadan ayar gönderebilirsiniz.',
    'write.unreadable.title': 'Burada saklanan bir şey okunamıyor',
    'write.unreadable.some':
        'Bu cihazda, bir yazma veya yedekle ilgili, Revvia’nın bu sürümünün okuyamadığı bir şey saklanıyor. Bozulmuş olabilir ve çözülmemiş bir sorunla ilgili olabilir. Revvia onu olduğu gibi bırakıyor.',
    'write.unreadable.all':
        'Bu cihazda yazmalar ve yedeklerle ilgili saklananlar okunamıyor. Bozulmuş veya Revvia’nın daha yeni bir sürümünden olabilirler ve çözülmemiş bir sorunla ilgili olabilirler. Revvia bunları değiştirmez, bu yüzden şu anda hiçbir şey yazılamaz. Daha yeni bir sürüm varsa bu sayfayı yeniden yükleyin.',
    'write.unreadable.action': 'Bir Kenara Koy',
    'write.unreadable.question':
        'Revvia bundan sonra onsuz başlar ve içindekiler hakkında uyarmaz. Silinmez: başka bir adla bu sayfanın deposunda kalır.',
    'write.everything': 'Tüm ayarlar değiştirilir',
    'write.question':
        'Bu bitene kadar aracı ve adaptörü açık bırakın. Birkaç saniye, kötü bir bağlantıda ise bir dakikayı bulabilir. Yarıda kesilen bir yazmanın motor sürücüsünde ne bıraktığı bilinmiyor.',
    'write.factory.title': 'Saklanmayabileceği hâlde yazılsın mı?',
    'write.factory.question':
        'Marka olarak 15 sayısı bir fabrika modu olabilir. İki sürümün, 30 ve 94’ün yazılımında bu böyledir. 94 sürümünde tam 2,1 V olan bir düşük voltaj sınırı da aynı anlama gelir. 30 sürümü bunu gerçek sınır olarak saklar, bu yüzden batarya aşırı boşalmaya karşı neredeyse hiç korunmaz. Diğer motor sürücüleri farklı olabilir. Fabrika modunda bir yazma, ayarların hiçbirini saklamaz. Yalnızca modeli ve aşırı voltaj ve akım gibi değerler için gizli üst sınırları değiştirir ve bunları kimse okuyamaz. Yeni değerler yeniden başlatmaya kadar doğru görünür. Ondan sonra eskileri geri gelir. Motor sürücüsü 15 sayısını koruyabilir ve o zaman salt okunur gibi görünür. Bunu önlemek için iptal edin ve o değeri değiştirin.',
    'write.factory.action': 'Yine de Yaz',
    'write.factory.sent':
        'Marka olarak 15 sayısı, ayarların hiçbirini saklamayan bir fabrika modu olabilir. Bazı sürümlerde tam 2,1 V olan bir düşük voltaj sınırı da aynı anlama gelir, diğerlerinde ise bataryayı neredeyse hiç korumayan gerçek sınırdır. Hangisinin geçerli olduğunu yeniden başlatmaya kadar kimse göremez.',
    'write.questionTitle': 'Şimdi motor sürücüsüne yazılsın mı?',
    'write.learningNote':
        '⚠ Kendi kendine öğrenme açık. Motor bir sonraki açılışta kendiliğinden dönebilir. Motoru sağlam biçimde monte edin ve herkesi tekerlekten uzak tutun.',
    'write.phase.reading': 'Motor sürücüsü okunuyor ve kontrol ediliyor',
    'write.phase.comparing': 'Okunuyor ve karşılaştırılıyor',
    'write.phase.sending': 'Yazılıyor',
    'write.phase.verifying': 'Geri okunuyor ve karşılaştırılıyor',
    'write.attempt': 'Deneme: {count} / {total}. Bu yarım dakikayı bulabilir.',
    'write.keepOpen':
        'Aracı kapatmayın, hiçbir fişi çıkarmayın ve bu sayfayı kapatmayın.',
    'write.phaseCompare': 'Motor sürücüsünde hiçbir şey değiştirilmiyor.',
    'write.pages': 'Gönderilen parçalar: {count} / {total}.',
    'write.interrupted':
        'O yazma yarıda kesildi, gönderilen parçalar: {count} / {total}. Değişmesi gerekenler yerinde, ama kalıp kalmadıklarını yalnızca yeniden başlatma gösterir.',
    'write.failed.interrupted': 'Yazma yarıda kesildi',
    'write.failed.refused': 'Bu sefer hiçbir şey gönderilmedi',
    'write.failed.compare': 'Karşılaştırma başarısız oldu',
    'write.notCompared':
        'Bu yüzden bu, motor sürücüsünde ne olduğu hakkında yeni bir şey söylemiyor. Bağlantıyı kontrol edin ve tekrar karşılaştırın.',
    'write.earlier': 'Son karşılaştırma: {time}',
    'write.earlier.details':
        'Son karşılaştırmanın zamanı: {time}. Motor sürücüsünde şu anda ne olduğunu söylemez.',
    'write.earlier.different':
        'Son karşılaştırmanın zamanı: {time}. Revvia’nın bir motor sürücüsünden okuduğu ayarlar aynı değil, bu yüzden bu artık doğru olmayabilir.',
    'write.otherOpenTitle': 'Başka bir sorun çözülmedi',
    'write.otherOpen':
        'Bir motor sürücüsünde başka bir yazmadan kalan bir sorun hâlâ var. O aracı kullanmayın.',
    'write.showOther': 'Onu Göster',
    'write.which':
        'Revvia bir motor sürücüsüne yazdı ({time}): {what}. Şu anda bağlı olan aynısı mı? Peki şu zamandan beri kapatılıp açıldı mı: {since}?',
    'write.whichSilent':
        'Revvia bir motor sürücüsüne yazdı ({time}): {what}. Şu anda bağlı olan aynısı mı?',
    'write.whichDifferent':
        'Ayarlar, Revvia’nın o zaman ({since}) bildiği ayarlar değil.',
    'write.whichTitle': 'Bu hangi motor sürücüsü?',
    'write.whichHelp':
        'Aynı türden iki motor sürücüsü Revvia’ya aynı görünür. Aynısı olduğunu söylerseniz ve bu yanlışsa Revvia buna, diğerine ait olan ayarları önerir. Emin değilseniz aracı olduğu gibi bırakın ve önce bunu öğrenin.',
    'write.whichOff':
        'Kapatılıp kapatılmadığını bilmiyorsanız kapatılmadığını söyleyin. Daha sonra kapatıp açabilirsiniz.',
    'write.isSame': 'Aynısı',
    'write.isSameOff': 'Aynısı, Kapatıldı',
    'write.isSameOn': 'Aynısı, Kapatılmadı',
    'write.isAnother': 'Başka Bir Motor Sürücüsü',
    'write.notConnected':
        'Bu, şu anda bağlı olan motor sürücüsüyle ilgili değil.',
    'write.notStored':
        'Bu, bu cihazda saklanamadı. Revvia bunu yalnızca bu sayfa kapatılana veya yeniden yüklenene kadar bilir. Biraz yer açın veya gizli pencereden çıkın.',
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
    'write.verdict.failed': 'Motor sürücüsü ayarları saklamamış olabilir',
    'write.verdict.old': 'Motor sürücüsünde hâlâ eski ayarlar var',
    'write.verdict.lost': 'Motor sürücüsünde yine eski ayarlar var',
    'write.verdict.partly': 'Bazı şeyler olması gerektiği gibi değil',
    'write.verdict.unchecked': 'Ayarlar geri okundu, ama bir kontrol eksik',
    'write.verdict.unknown': 'Motor sürücüsünde şu anda ne olduğu bilinmiyor',
    'write.stored.details':
        'İki kez geri okundular ve her şey olması gerektiği gibi.',
    'write.stored.unproven':
        'Motor sürücüsü, yeniden başlatmaya kadar, gönderilenleri saklamamış olsa bile gösterebilir. Ayarların kalıp kalmadığını yalnızca yeniden başlatma gösterir.',
    'write.stored.others':
        'Ayarlar iki kez geri okundu ve diğer her şey olması gerektiği gibi.',
    'write.otherData.details':
        'İki kez geri okundular ve anlamı bilinen her ayar olması gerektiği gibi. Başka bir şey farklı:',
    'write.otherData.meaning':
        'Revvia bunun ne yaptığını bilmiyor. Başkaları, başarılı olan bir yazmadan sonra böyle farklar gördü, bu yüzden normal olabilir. Ama bunu kimse garanti edemez.',
    'write.accepted.details':
        'Motor sürücüsünde olanı korumayı seçtiniz: {fields}. Bu, gönderilen değil.',
    'write.left.details':
        'Açılan ayarların bu kısmı yazılmadı. Motor sürücüsünde hâlâ olan: {fields}.',
    'write.memory.details':
        'Geri okundular ve olmaları gerektiği gibiler. Motor sürücüsü ayrıca arıza 9’u, "Belleğe yazma", bildiriyor. İki sürümün yazılımında her yazma bu arızayı ortaya çıkarır ve arıza yeniden başlatmaya kadar kalır. Bu yüzden ayarların saklanıp saklanmadığı hakkında hiçbir şey söylemez; bunu yalnızca yeniden başlatma gösterir.',
    'write.waits':
        'Bazı şeyler gönderildiği gibi değil. Yeniden başlatmaya kadar bu, neyin saklandığı hakkında hiçbir şey söylemez.',
    'write.fault9':
        'Motor sürücüsü ayrıca arıza 9’u, "Belleğe yazma", bildiriyor. Bu, bir yazmadan sonra yeniden başlatmaya kadar normaldir ve ayarların saklanıp saklanmadığı hakkında hiçbir şey söylemez.',
    'write.failed.details':
        'Motor sürücüsü, yeniden başlatmadan sonra hâlâ arıza 9’u, "Belleğe yazma", bildiriyor. Bu beklenen bir durum değil ve nedeni bilinmiyor. Belki saklanan ayarlarda bir sorun vardır.',
    'write.kept.details':
        'Motor sürücüsü kapatılıp açıldıktan sonra karşılaştırıldılar ({time}) ve olmaları gerektiği gibiler.',
    'write.learned.details': 'Kendi kendine öğrenmenin buldukları: {values}.',
    'write.old.details':
        'İki kez geri okundular. Bunlar, bu yazmadan veya yanlış giden daha önceki bir yazmadan önceki, doğru olan son ayarlar.',
    'write.old.kept':
        'Motor sürücüsü kapatılıp açıldıktan sonra okundular. Bunlar, önceki, doğru olan son ayarlar.',
    'write.old.waits':
        'Değişmesi gerekenler şu anda yerinde değil. Neyin saklandığını yalnızca yeniden başlatma gösterir.',
    'write.old.refused':
        'Her şey gönderildiği hâlde değişmesi gerekenler yerinde değil. Bazı motor sürücüleri ayarlarının değiştirilmesine izin vermez.',
    'write.old.interrupted':
        'Yazma yarıda kesildi ve ondan hiçbir şey yerinde değil.',
    'write.old.lost':
        'Yeni ayarlar yazmadan sonra motor sürücüsündeydi, ama motor sürücüsü onları korumadı.',
    'write.count': 'Gönderildiği gibi olanlar: {count} / {total}.',
    'write.stillOld': '{field}: hâlâ {now}. Olması gereken: {wanted}.',
    'write.isOther': '{field}: şu anda {now}. Olması gereken: {wanted}.',
    'write.alsoOther': 'Ayrıca farklı olanlar: {fields}.',
    'write.canOther':
        'Muhtemelen CAN hattı ayarları: şu anda {now}. Olması gereken: {wanted}.',
    'write.noMemoryState':
        'Motor sürücüsü bir arızası olup olmadığını söylemedi.',
    'write.notConfirmed':
        'Motor sürücüsü ayarları aldığını onaylamadı. Bu, bu sürüm için normal olabilir, ama yeniden başlatmadan sonra onları tekrar kontrol edin.',
    'write.otherBytes': 'Anlamı bilinmeyen veriler değişti, yerleri: {bytes}.',
    'write.unknown.details':
        'Ayarlar gönderildi, ama geri okunamadı. Motor sürücüsünde hepsi, bir kısmı veya hiçbiri olabilir.',
    'write.unknown.blind':
        'Her şey gönderildi, ama motor sürücüsü yanıt vermedi. Yeniden başlatılana kadar bu normaldir.',
    'write.others':
        'Bu işe yaramazsa veya istediğiniz bu değilse bunun yerine şunlardan biri:',
    'write.step.doNotDrive':
        'Aracı kullanmayın ve tahrik tekerleğini yerden kaldırılmış durumda tutun.',
    'write.step.doNotDriveThat':
        'O aracı kullanmayın ve tahrik tekerleğini yerden kaldırılmış durumda tutun.',
    'write.step.keepOn': 'Mümkünse aracı şimdilik açık bırakın.',
    'write.step.connect': 'Fişleri kontrol edin ve tekrar bağlanın.',
    'write.step.compare':
        'Motor sürücüsünü okuyun ve karşılaştırın. Bu hiçbir şeyi değiştirmez.',
    'write.step.compareAfter':
        'Motor sürücüsü yanıt verdiğinde aynı motor sürücüsü olduğunu ve kapatıldığını söyleyin. Sonra karşılaştırılır. Revvia sormazsa "Kapatılıp Açıldı, Karşılaştır" düğmesini kullanın.',
    'write.step.restart': 'Aracı kapatın, 10 saniye bekleyin ve açın.',
    'write.step.restartToUse':
        'Aracı kapatın, 10 saniye bekleyin ve açın. Bazı ayarlar belki ancak bundan sonra kullanılır.',
    'write.step.learning':
        '⚠ Bir sonraki açılıştan önce: kendi kendine öğrenme açık, bu yüzden motor kendiliğinden dönebilir. Motoru sağlam biçimde monte edin, tahrik tekerleğini yerden kaldırın ve herkesi uzak tutun.',
    'write.step.learningRestart':
        'Aracı kapatın, 10 saniye bekleyin ve açın. Motorun bitirmesini bekleyin.',
    'write.step.learningPort':
        'Motor bitirdiğinde bu porta eski işlevini geri verin ve bunu yazın: {ports}. Yedeğin tamamını yazmayın, çünkü bu, öğrenilenleri geri alır.',
    'write.step.checkAgain':
        'Revvia sorduğunda aynı motor sürücüsü olduğunu ve kapatıldığını söyleyin. Sonra tekrar karşılaştırılır ve ayarların korunduğunu yalnızca bu gösterir. Revvia sormazsa "Kapatılıp Açıldı, Karşılaştır" düğmesini kullanın.',
    'write.step.checkMemory':
        'Revvia sorduğunda aynı motor sürücüsü olduğunu ve kapatıldığını söyleyin. Sonra tekrar karşılaştırılır. Revvia sormazsa "Kapatılıp Açıldı, Karşılaştır" düğmesini kullanın.',
    'write.step.checkOld':
        'Revvia sorduğunda aynı motor sürücüsü olduğunu ve kapatıldığını söyleyin. Sonra tekrar karşılaştırılır ve eski ayarların kaldığını yalnızca bu gösterir. Revvia sormazsa "Kapatılıp Açıldı, Karşılaştır" düğmesini kullanın.',
    'write.step.test':
        'Frenleri ve gaz kolunu, tahrik tekerleği yerden kaldırılmış durumdayken test edin.',
    'write.step.testAndUse':
        'Sürüşe çıkmadan önce frenleri ve gaz kolunu, tahrik tekerleği yerden kaldırılmış durumdayken test edin. Sonra bu iş tamamdır.',
    'write.step.canId':
        'Motor sürücüsü açılıştan sonra yanıt vermezse CAN kimliği veya CAN hattı ayarları artık farklı olabilir. Bunun yerine seri bağlantı soketiyle bağlanın veya eski ayarları önce okumadan yazın.',
    'write.step.power':
        'Yanıt vermezse aracı kapatın, 10 saniye bekleyin, açın ve tekrar bağlanın.',
    'write.step.oldAgain':
        'Motor sürücüsünde önceki ayarlar var, o zamandan beri gönderilenlerden ise hiçbiri yok. Bir kez daha yazmayı deneyebilirsiniz.',
    'write.step.tryAgain':
        'Yeni ayarları bir kez daha denemek için "Olması Gerekenleri Aç" düğmesini kullanın ve bunları yazın.',
    'write.step.memoryStays':
        'O zamana kadar ayarların kalıp kalmayacağını kimse bilmez. Arıza yeniden başlatmadan sonra hâlâ varsa belki saklanan ayarlarda bir sorun vardır.',
    'write.step.repair':
        'Motor sürücüsünün onarılması gerekebilir. Onu yeniden başlatıp bir kez daha karşılaştırabilirsiniz.',
    'write.step.accept':
        'Motor sürücüsü bu değerleri hiç kabul etmiyorsa veya onları başka bir yazılımla değiştirdiyseniz motor sürücüsünde olanı koruyun. Bunu yalnızca güvenli olduklarını biliyorsanız yapın.',
    'write.step.keep':
        'Hâlâ farklı olan şey Revvia tarafından yazılamaz. Bunun bu araç için güvenli olduğunu biliyorsanız motor sürücüsünde olanı koruyun.',
    'write.step.keepOther':
        'Fark kalırsa ve her şey çalışıyorsa "Motor Sürücüsündekini Koru" düğmesini kullanın. O zaman Revvia artık bu konuda uyarmaz.',
    'write.step.report': 'Sorun raporunu kaydedin ve onunla yardım isteyin.',
    'write.step.wrongOne':
        'Bu aslında başka bir motor sürücüsüyse ona yazmayın. Tekrar bağlanın ve Revvia sorduğunda "Başka Bir Motor Sürücüsü" seçeneğini seçin.',
    'write.step.model':
        'Revvia, okuduktan sonra model numarasını asla yazmaz. Orijinal yazılım bilmediği bir numarayı 5 yapar ve sonra öyle kalır.',
    'write.step.maybeLearned':
        'Farklı olan değerleri kendi kendine öğrenme bulmuş olabilir veya motor sürücüsü gönderilenleri korumamıştır. Revvia hangisi olduğunu bilemez. Motor, yazmadan sonra kendi kendine öğrenmeyi yaptıysa "Motor Sürücüsündekini Koru" düğmesini kullanın. Yapmadıysa "Olması Gerekenleri Aç" düğmesini kullanın ve bunları yazın.',
    'write.step.writeAgain':
        '"Olması Gerekenleri Aç" düğmesini kullanın ve bunları yazın.',
    'write.step.stop':
        'Aynısını tekrar yazmayın, çünkü işe yaramadı. Sorun raporunu kaydedin ve onunla yardım isteyin.',
    'write.step.factory':
        'Aynısını tekrar yazmayın. Marka olarak 15 sayısı, iki sürümün yazılımında olduğu gibi, bir fabrika modu olabilir. Bunlardan birinde tam 2,1 V olan bir düşük voltaj sınırı da aynı anlama gelir. O zaman bir yazma, ayarların hiçbirini saklamaz ve yalnızca gizli üst sınırları değiştirir. Bir motor sürücüsü 15 sayısını koruyabilir ve o zaman salt okunur gibi görünür. Aşağıdaki bağlantı, başkalarının bunu nasıl onardığını gösterir.',
    'write.step.limited':
        'Aynısını tekrar yazmayın. Motor sürücüsünün bunun için gizli bir üst sınırı olabilir ve değeri o sınıra düşürmüş olabilir. Revvia böyle bir sınırı okuyamaz veya değiştiremez. Sorun raporunu kaydedin veya düşük değerle devam edin.',
    'write.step.restore':
        'Geri dönün: "Önceki Ayarları Aç" düğmesini kullanın ve onları yazın.',
    'write.step.noBackup':
        'Bu yazmadan bir yedek yok. Geri dönmek için bir ayar dosyası açın ve onu yazın.',
    'write.step.connectThat':
        'Yazılan motor sürücüsünü bağlayın. Sonra aynısı olduğunu söyleyin; ardından karşılaştırılır.',
    'write.step.blind':
        'Motor sürücüsü hiç yanıt vermiyorsa aşağıdaki düğmelerle ayarlardan birini açın ve önce okumadan yazın. Bu, motor sürücüsü bağlıyken ve yanıt vermezken burada sunulur.',
    'write.step.blindHelp':
        'Motor sürücüsünün seri bağlantı soketini kullanın veya yardım isteyin. Sorun raporu buna yardımcı olur; aşağıda bunun için bir düğme var.',
    'write.button.compare': 'Oku ve Karşılaştır',
    'write.button.connect': 'Bağlan',
    'write.button.isSame': 'Aslında Aynısı',
    'write.button.report': 'Sorun Raporunu Kaydet',
    'write.button.restarted': 'Kapatılıp Açıldı, Karşılaştır',
    'write.button.accept': 'Motor Sürücüsündekini Koru',
    'write.showSteps': 'Sonra Ne Yapılacağını Göster',
    'write.button.base': 'Önceki Ayarları Aç',
    'write.button.wanted': 'Olması Gerekenleri Aç',
    'write.button.close': 'Bu Mesajı Kapat',
    'write.closeTitle': 'Bu uyarı kapatılsın mı?',
    'write.closeQuestion':
        'Sorun çözülmedi. Revvia size bunu bir daha hatırlatmaz. Yalnızca bir sonraki yazmadan önce bunun hangi motor sürücüsü olduğunu sorar.',
    'write.closeAction': 'Uyarıyı Kapat',
    'write.acceptTitle': 'Motor sürücüsündeki korunsun mu?',
    'write.acceptQuestion':
        'Revvia bundan sonra bu değerleri doğru kabul eder ve artık onlar hakkında uyarmaz. Bunu yalnızca bu araç için güvenli olduklarını biliyorsanız yapın.',
    'write.backups': 'Bu cihazdaki yedekler',
    'write.backupsHelp':
        'Her yazmadan önce bir motor sürücüsünde olanlar. Geri yazmak için birini açın. En eskileri 20 yazmadan sonra, hepsi ise bu sayfanın verileri temizlendiğinde silinir.',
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
        'Çok yüksek batarya akımı motor sürücüsünü yakabilir. Ayrıca bataryanın korumasının sürüş sırasında gücü kesmesine neden olabilir.',
    'risk.brakeSwitch':
        'Bir kılavuz, bunun fren anahtarının türü olduğunu söylüyor. Uyuşmazsa motor sürücüsü freni fark etmeyebilir ve motor çekmeye devam edebilir. Freni, tahrik tekerleği yerden kaldırılmış durumdayken test edin. Başka sürümlerde bu, motor gürültüsünü azaltma ayarıdır. Bu ayarın yardımına bakın.',
    'risk.calibration':
        'Kılavuzlar bunu değiştirmeye gerek olmadığını söylüyor. Voltaj ve akım sınırları muhtemelen düzeltilmiş değerleri kullanır; bu yüzden yanlış bir sayı ile bataryayı ve motor sürücüsünü korumayabilirler.',
    'risk.canId':
        'Bu, muhtemelen motor sürücüsünün dinlediği CAN kimliğini değiştirir. Sonra Revvia, diğer programlar ve gösterge motor sürücüsüne artık ulaşamayabilir ve motor sürücüsü bozuk gibi görünür.',
    'risk.directionPort':
        'Adına göre bu işlev motorun yönünü, belki de bir açı kadar, değiştirir. Bu, motorla uyuşmazsa motor sarsılabilir, yanlış yöne dönebilir veya kontrolden çıkabilir; belki sürüş sırasında da. Tahrik tekerleği yerden kaldırılmış durumdayken test edin.',
    'risk.fluxWeakening':
        'Aşırı akı zayıflatma, motorun mıknatıslarını kalıcı olarak zayıflatabilir ve motor sürücüsünü yakabilir.',
    'risk.interlockPort':
        'Adına göre bu işlev, park durumunda veya sele boşken olduğu gibi belirli durumlarda motorun çalışmasını engeller. Bu işlev olmadan veya yanlış bir sinyalle motor, beklemediğiniz bir anda çalışabilir.',
    'risk.motorMatch':
        'Bu, motorla uyuşmazsa motor sarsılabilir, yanlış yöne dönebilir veya kontrolden çıkabilir. Tahrik tekerleği yerden kaldırılmış durumdayken test edin.',
    'risk.outputPort':
        'Motor sürücüsü bu durumda pini okumak yerine ona çıkış verir. Pine bir anahtar veya sensör bağlıysa motor sürücüsü zarar görebilir.',
    'risk.overvoltage':
        'Bataryanın ve motor sürücüsünün tasarlandığı voltajın üstünde ikisi de zarar görebilir.',
    'risk.phaseCurrent':
        'Kılavuzlar faz akımının yalnızca düşürülmesini söylüyor. Fazlası veya çok uzun sürmesi motor sürücüsünü aşırı ısıtır ve yakar.',
    'risk.powerPort':
        'Bu port ana röleyle veya onun ön şarjıyla ilgilidir. Yanlış bir ayarla araç açılmayabilir, sürüş sırasında gücü kesilebilir veya röle zarar görebilir.',
    'risk.regeneration':
        'Bu, bataryayı şarj eder. Bataryanın alabileceğinden fazla olursa bataryanın koruması bataryayı kapatabilir ve motor sürücüsü yanabilir.',
    'risk.reverseSpeed':
        'Bir kılavuz, kaza tehlikesi nedeniyle geri viteste %30’dan fazlasının kullanılmamasını söylüyor.',
    'risk.safetyPort':
        'Bu port bir frenle, yan ayakla veya acil durdurmayla ilgilidir. Yanlış bir ayarla motor, durması gerektiğinde çalışmaya devam edebilir veya fren sürüş sırasında devreye girebilir.',
    'risk.secureBoot':
        'Bu olmadan araç, önce emniyet anahtarı kullanılmadan, açılır açılmaz sürüşe hazır olabilir. Motor bu durumda beklemediğiniz bir anda dönebilir.',
    'risk.selfLearning':
        'Motor sürücüsü bir sonraki açılışında, motorun açısını ve kutup çiftlerini öğrenmek için motoru kendiliğinden döndürebilir. Kılavuz, sarsılmayı önlemek için önce motorun sabitlenmesini söylüyor. Motor sağlam biçimde monte edilmiş olmalıdır; onu asla elinizle tutmayın. Tahrik tekerleğini yerden kaldırılmış durumda tutun, ellerinizi ve giysilerinizi ondan uzak tutun. Sonrasında porta eski işlevini geri verin.',
    'risk.startPhaseCurrent':
        'Bir kılavuz, kalkış faz akımının faz akımı sınırından yüksek olmaması gerektiğini söylüyor. Motor sürücüsü aşırı ısınabilir ve yanabilir.',
    'risk.temperature':
        'Motor veya motor sürücüsü, koruma devreye girmeden önce daha fazla ısınır ve zarar görebilir.',
    'risk.temperaturePort':
        'Bu portta motor sıcaklık sensörü var. Doğru işlev olmadan motor sürücüsü motorun çok ısındığını fark etmeyebilir. Kılavuzlar bu portun değiştirilemeyeceğini söylüyor.',
    'risk.throttleEnd':
        'Motor sürücüsü bu voltajdan itibaren tam güç verir. Bu değer düşürülürse gaz kolunu biraz çevirmek bile tam güç verebilir.',
    'risk.throttlePort':
        'Adına göre bu işlev, gaz bilgisini CAN hattındaki mesajlardan alır. Motor, gaz kolu kullanılmadan dönebilir veya gaz kolunu izlemeyebilir.',
    'risk.throttleProtect':
        'Motor sürücüsü, gaz kolunun kopuk bir kablosunu artık fark etmeyebilir. Motor, gaz kolu kullanılmadan çalışabilir.',
    'risk.throttleStart':
        'Bu değer, kapalı gaz kolunun voltajından düşükse motor, araç açılır açılmaz kendiliğinden çalışabilir.',
    'risk.undervoltage':
        'Batarya aşırı boşalabilir. Koruması onu yük altındayken kapatırsa motor sürücüsü yanabilir.',

    // Electrical safety
    'safety.highVoltage':
        'Tehlike, yüksek voltaj: 48 ile 96 V arası, dolu bataryada daha fazlası. Elektrik çarpması veya kısa devre, araç kapalıyken de öldürebilir. Aracı kapatın ve yalnızca bakın. Hiçbir şeye dokunmayın, hiçbir şeyi sökmeyin veya açmayın. Gerisini elektrikli araç servisine bırakın.',
    'safety.wiring':
        'Yüksek voltaj, araç kapalıyken de. Yalnızca bakın, dokunmayın.',

    // Messages above the tabs
    'notice.cancelled':
        'Adaptör seçilmedi. Listede yoksa takılı olduğunu ve elektrik aldığını kontrol edin.',
    'notice.closing':
        'Önceki bağlantı kapatılıyor. Yeni bağlantı bundan sonra başlar.',
    'notice.connecting':
        'Bağlanıyor. Tarayıcı bir liste gösterirse oradan adaptörünüzü seçin.',
    'notice.file':
        'Gösterilen dosya: {name}. Motor sürücüsündeki ayarlar bunlar değil.',
    'notice.fileUnknown':
        'Gösterilen dosya: {name}. Motor sürücüsünde aynısının olup olmadığı bilinmiyor.',
    'notice.fileSame':
        'Gösterilen dosya: {name}. Motor sürücüsünde aynı ayarlar var.',
    'notice.last':
        'Bu ayarlar şu saatte okundu: {time}. Canlı değiller ve şu anda farklı olabilirler.',
    'notice.noAnswer':
        'Motor sürücüsü yanıt vermiyor. Aracı açın ve adaptörün takılı olduğunu kontrol edin. Deneme sürüyor.',
    'notice.noAnswerBluetooth':
        'Yaygın Bluetooth adaptörü, motor sürücüsünün seri bağlantı soketine takılmalıdır. CAN hattından, örneğin Sondors Metacycle’ın USB portundan, yanıt alamaz.',
    'notice.write.running':
        'Ayarlar motor sürücüsüne yazılıyor. Aracı açık bırakın.',
    'notice.write.problem':
        'Bir motor sürücüsüne yazma iyi bitmedi. Bu çözülene kadar o aracı kullanmayın.',
    'notice.write.compare':
        'Yeni ayarlar bir yeniden başlatmadan sonra henüz karşılaştırılmadı. Aracı kapatıp açın, bağlanın ve karşılaştırın.',
    'notice.write.compareOld':
        'Motor sürücüsünde son yazmadan önceki ayarlar var. Aracı kapatıp açın, bağlanın ve karşılaştırın.',
    'notice.write.memory':
        'Son yazmanın neyi sakladığını yalnızca yeniden başlatma gösterir. Aracı kapatıp açmadan ve karşılaştırma yapmadan önce kullanmayın.',
    'notice.write.otherData':
        'Son yazmadan sonra motor sürücüsünde anlamı bilinmeyen bazı veriler farklı. Bu normal olabilir. Ne yapılacağına bakın.',
    'notice.write.unreadable':
        'Bu cihazda, bir yazmayla ilgili, okunamayan bir şey saklanıyor. Çözülmemiş bir sorunla ilgili olabilir.',
    'notice.silent':
        'Motor sürücüsü hiç yanıt vermiyorsa ona, ayarlarını önce okumadan da ayar yazabilirsiniz.',
    'notice.write.learning':
        'Bir port hâlâ kendi kendine öğrenmeye ayarlı. Motor bir sonraki açılışta kendiliğinden dönebilir. Bittiğinde porta eski işlevini geri verin.',
    'notice.reconnecting': 'Bluetooth bağlantısı koptu. Yeniden bağlanıyor ...',

    // What happened to changes that were not stored in the controller
    'edits.discarded':
        'Değişiklikleriniz silindi, çünkü motor sürücüsündeki ayarlar bu değişiklikleri yaptığınız zamankiyle aynı değil. Başka bir motor sürücüsü olabilir. Silinenler: {fields}.',
    'edits.fileDiscarded':
        'Dosya kapatıldı veya yerine başkası açıldı, bu yüzden dosyadaki değişiklikleriniz silindi: {fields}.',
    'edits.kept':
        'Bu yeni bir bağlantı. Motor sürücüsünün ayarları öncekiyle aynı, bu yüzden değişiklikleriniz duruyor: {fields}. Bu başka bir motor sürücüsüyse değişiklikleri geri alın.',

    // Tabs without settings
    'empty.noAnswer':
        'Motor sürücüsü yanıt verene kadar gösterilecek bir şey yok. Bir ayar dosyası da açabilirsiniz.',
    'empty.notConnected':
        'Ayarları ve canlı verileri görmek için bir motor sürücüsüne bağlanın veya bir ayar dosyası açın.',
    'empty.unsupported':
        'Bu tarayıcı bir motor sürücüsüne bağlanamaz, ama bir ayar dosyası açabilirsiniz.',
    'empty.waiting':
        'Motor sürücüsünün verileri bekleniyor. Bu birkaç saniye sürer.',

    // Times
    'time.minutes': '{count} dk',
    'time.seconds': '{count} sn',

    // File tab
    'file.settings': 'Ayarlar',
    'file.open': 'Ayar Dosyası Aç',
    'file.saveSettings': 'Ayar Dosyasını Kaydet',
    'file.changes':
        'Kaydedilen dosyanın içeriği: {changes}. Kaydetmek motor sürücüsünü değiştirmez.',
    'file.read': 'Tekrar Oku',
    'file.showFile': 'Açılan Dosyayı Göster',
    'file.writing': 'Yedekler ve yazma',
    'file.writingHelp':
        'Burada ayarları yazabilir ve yedekleri bulabilirsiniz. Her yazma önce bu cihazda bir yedek saklar; yalnızca yanıt vermeyen bir motor sürücüsüne okumadan yazılırken saklamaz.',
    'file.backups': 'Yedekler ve Yazma',
    'file.live': 'Canlı veriler',
    'file.liveHelp':
        'Uygulama açıldığından beri gelen her şey, hesap tablosu için. Uygulama kapatılınca silinir.',
    'file.saveLive': 'Canlı Verileri Kaydet (CSV)',
    'file.clearLive': 'Canlı Verileri Sil',
    'file.clearLiveQuestion':
        'Grafikler, istatistikler ve arızalar silinsin mi? Bu geri alınamaz.',
    'file.liveCleared': 'Canlı veriler silindi',
    'file.report': 'Sorun raporu',
    'file.reportHelp':
        'Uygulama ile motor sürücüsünün birbirine gönderdikleri; siz silene kadar önceki bağlantılardakiler de dahil. Bu motor sürücülerinin tüm ayarlarını, adaptörlerin adlarını, tarayıcınızı, telefon modelinizi ve sistem sürümünü içerir. Bir şey çalışmadığında raporu geliştiriciye gönderin. Raporu alan herkes bunların hepsini okuyabilir.',
    'file.saveReport': 'Sorun Raporunu Kaydet',
    'file.eraseReport': 'Sorun Raporunu Sil',
    'file.eraseReportQuestion':
        'Sorun raporu silinsin mi? Bir sorunu tekrar oluşturmak zor olabilir. Bu geri alınamaz.',
    'file.reportErased': 'Sorun raporu silindi',
    'file.saved': 'İndirilenlere kaydedildi: {name}',
    'file.savedChanges':
        'Kaydedildi: {name}, içeriği: {changes}. Kaydetmek motor sürücüsünü değiştirmez.',
    'file.without': 'Kullanılamadığı için dosyada olmayanlar: {fields}.',
    'file.unfinished':
        'Girişini tamamlamadığınız için dosyada olmayanlar: {fields}.',
    'source.none': 'Henüz kaydedilecek ayar yok.',
    'source.controller':
        'Şu an gösterilen: motor sürücüsünden okunan ayarlar, saat {time}.',
    'source.expired':
        'Şu an gösterilen: motor sürücüsünden okunan ayarlar, saat {time}. O zamandan beri kesintisiz yanıt vermedi, bu yüzden ayarlar şu anda farklı olabilir.',
    'source.file': 'Şu an gösterilen: {name} dosyası, motor sürücüsü değil.',
    'source.last':
        'Şu an gösterilen: bağlantı kesilmeden önce motor sürücüsünden okunan ayarlar, saat {time}. Canlı değil.',

    // Problems. The code of the problem is added to these.
    'problem.unknown': 'Bir şeyler ters gitti. Ayrıntılar:',
    'problem.alreadyConnected': 'Başka bir bağlantı hâlâ açık. Önce onu kesin.',
    'problem.blocked':
        'Tarayıcı adaptöre erişimi engelledi. Bu sayfanın izinlerini kontrol edin, sayfayı yeniden yükleyin ve tekrar deneyin.',
    'problem.bluetoothUnavailable':
        'Bluetooth kullanılamıyor. Bluetooth’u açın ve telefonun veya bilgisayarın ayarlarında tarayıcının onu kullanmasına izin verin.',
    'problem.bluetoothUnreachable':
        'Adaptör yanıt vermedi. Elektrik aldığından emin olun, yaklaşın ve tekrar deneyin. Bir adaptör aynı anda yalnızca bir cihaza bağlanabilir.',
    'problem.bluetoothLost':
        'Bluetooth bağlantısı koptu ve geri gelmedi. Yaklaşın ve yeniden bağlanın.',
    'problem.notAnAdapter':
        'Bu cihaz bir seri adaptör değil. Yeniden bağlanın ve listeden başka birini seçin.',
    'problem.adapterUnsupported':
        'Bu Bluetooth adaptörü henüz desteklenmeyen bir şekilde çalışıyor. Lütfen Dosya sekmesinde sorun raporunu kaydedin ve geliştiriciye gönderin.',
    'problem.cableLost':
        'Kabloyla bağlantı koptu. USB fişini kontrol edin ve yeniden bağlanın.',
    'problem.cableOpen':
        'Kablo açılamadı. Onu kullanan diğer programları ve sayfaları kapatın, kabloyu çıkarın, tekrar takın ve yeniden deneyin.',
    'problem.cableIsCanAdapter':
        'Bu, CAN Kaydı sayfası için olan CAN adaptörü. Motor sürücüsü için olan mavi kabloyu seçin.',
    'problem.cableUnsupported':
        'Bu USB cihazı bu şekilde çalışmıyor. Diğer bağlantı yöntemini veya başka bir kabloyu deneyin.',
    'problem.sendStuck':
        'Adaptör veri almayı bıraktı, bu yüzden bağlantısı kesildi. Yeniden bağlanın.',
    'problem.sendFailed':
        'Adaptöre gönderme başarısız oldu, bu yüzden bağlantısı kesildi. Yeniden bağlanın.',
    'problem.notPaired':
        'Adaptör bu cihazı henüz tanımıyor. Büyük düğmesini, camgöbeği renkte yanıp sönene kadar 3 saniye basılı tutun, 60 saniye içinde kaydı tekrar başlatın ve eşleştirmeye izin verin.',
    'problem.notListening':
        'Adaptör yalnızca dinlediğini onaylamıyor, bu yüzden hiçbir şey kaydedilmiyor. Adaptörü araçtan ayırın.',
    'problem.notRecordingAdapter':
        'Bu cihaz, Revvia Adapter yazılımlı bir CAN adaptörü değil. Kaydı tekrar başlatın ve başka birini seçin.',
    'problem.adapterFormat':
        'Adaptörün yazılımı Revvia’nın bu sürümüne uymuyor. İkisini de güncelleyin.',
    'problem.adapterSettings':
        'Adaptör ayarları kabul etmedi. Araç park hâlindeyken adaptörü kapatıp açın ve kaydı tekrar başlatın.',
    'problem.adapterChanged':
        'Başka bir sayfa veya program adaptörün ayarlarını değiştirdi, bu yüzden kayıt sona erdi. O ana kadarki her şey saklandı. O sayfayı veya programı kapatın ve yeni bir kayıt başlatın.',
    'problem.adapterInUse':
        'Revvia’nın başka bir sekmesi adaptörü kullanıyor. Önce oradaki kaydı durdurun.',
    'problem.usbAccess':
        'Tarayıcı USB adaptörünü açamadı. Onu kullanan diğer programları ve sayfaları kapatın veya adaptörü çıkarıp tekrar takın. Linux’ta tarayıcının izne ihtiyacı vardır, bu sayfadaki "Linux’ta USB CAN adaptörü" bölümüne bakın.',
    'problem.usbBusy':
        'Başka bir program veya aygıt sürücüsü USB adaptörünü kullanıyor. Onu kapatın. Linux’ta bu genellikle gs_usb aygıt sürücüsüdür, bu sayfadaki "Linux’ta USB CAN adaptörü" bölümüne bakın.',
    'problem.usbUnknown':
        'Bu USB cihazı burada CAN adaptörü olarak çalışmıyor. candleLight yazılımı (gs_usb) gerekir. Sizinki seri port gibi görünüyorsa diğer USB adaptörü türünü seçin.',
    'problem.usbNotSilent':
        'Bu USB adaptörü yalnızca dinleme moduna geçemiyor, bu yüzden kullanılmaz. Yazılımı çok eski olabilir.',
    'problem.usbBitRate':
        'Bu USB adaptörü bu hızı kullanamaz. Başka birini seçin.',
    'problem.serialAccess':
        'Tarayıcı USB adaptörünü açamadı. Onu kullanan diğer programları ve sayfaları kapatın. Adaptörü az önce taktıysanız bir dakika bekleyin. Linux’ta izniniz olmalıdır, bu sayfadaki "Linux’ta USB CAN adaptörü" bölümüne bakın.',
    'problem.serialNotSilent':
        'Bu USB adaptörünün yazılımının yalnızca dinlediği kesin değil. Aracın CAN hattındaki iletişimi bozabilir, bu yüzden Revvia onu kullanmaz. Bu sayfadaki "CANable 2 için yazılım" bölümüne bakın.',
    'problem.serialUnknown':
        'Bu USB cihazı, Revvia’nın tanıdığı bir CAN adaptörü gibi yanıt vermedi. Çıkarıp tekrar takın ve yeniden deneyin veya diğer USB adaptörü türünü seçin. Bu sayfadaki "CANable 2 için yazılım" bölümüne de bakın.',
    'problem.usbSetup':
        'USB adaptörü ayarları kabul etmedi. Çıkarıp tekrar takın ve yeniden deneyin.',
    'problem.usbLost':
        'USB adaptörüyle bağlantı koptu, bu yüzden kayıt sona erdi. O ana kadarki her şey saklandı. Adaptörü bilgisayardan çıkarın, çünkü CAN hattında hâlâ etkin olabilir. Sonra tekrar takın ve yeni bir kayıt başlatın.',
    'problem.usbUnplugged':
        'USB adaptörü kayıt başlamadan önce çıkarıldı veya bağlantısı koptu. Tekrar takın ve yeniden deneyin.',
    'problem.storageFull':
        'Bu cihazda yer kalmadı, bu yüzden artık hiçbir şey saklanamıyor. Daha önce saklananlar duruyor. Kayıtlarınızı ve sürüşlerinizi dosya olarak kaydedin, sonra buradan silin.',
    'problem.storageFailed':
        'Tarayıcı bunu saklayamadı veya okuyamadı. Gizli pencereler ve dolu cihazlar buna neden olabilir. Daha önce saklananlar duruyor.',
    'problem.recordingDeleted':
        'Bu artık bu cihazda yok. Belki başka bir sekmede silindi.',
    'problem.rideFile':
        'Bu, Revvia’ya ait bir sürüş dosyası değil veya değiştirilmiş ya da bozulmuş. Hiçbir şey saklanmadı.',
    'problem.rideFileSize': 'Bu dosya bir sürüş için çok büyük.',
    'problem.rideOpening':
        'Dosya açılırken başka bir sekme bu sürüşü sildi. Ondan hiçbir şey saklanmadı. Dosyayı tekrar açın.',
    'problem.rideVersion':
        'Bu sürüş dosyası Revvia’nın başka bir sürümünden. Uygulamayı güncelleyin ve tekrar deneyin.',
    'problem.disconnected': 'Motor sürücüsüyle bağlantı sona erdi.',
    'problem.writeOffline': 'Motor sürücüsüyle bağlantı yok.',
    'problem.writeNoRead':
        'Motor sürücüsü ayarlarını göndermedi. Bağlantıyı kontrol edin ve tekrar deneyin.',
    'problem.writeReadsDiffer':
        'Ayarlar iki kez okundu ve aynı değildi. Bağlantı kötü olabilir. Fişleri kontrol edin ve tekrar deneyin.',
    'problem.writeChanged':
        'Motor sürücüsünde ekrandakilerden başka ayarlar var. Başka bir motor sürücüsü olabilir. Listeye tekrar bakın.',
    'problem.writeNoLive':
        'Motor sürücüsü motorun durup durmadığını söylemedi. Tekrar deneyin.',
    'problem.writeMotor':
        'Motor dönüyor. Durana kadar bekleyin ve gaz koluna dokunmayın.',
    'problem.writeFault':
        'Motor sürücüsü kendisiyle, belleğiyle veya kontrolden çıkan bir motorla ilgili, siz onayladığınızda olmayan bir arıza bildiriyor. Aracı kapatıp açın. Arıza kalırsa sayfa yine de yazmak isteyip istemediğinizi sorar.',
    'problem.writeFactory':
        'Hiçbir şey gönderilmedi. Bu ayarlar, hiçbirini saklamayan bir fabrika modunu başlatabilir ve bu, tam olarak bu değerler için onaylanmadı. Yazmayı tekrar başlatın ve uyarıyı okuyun.',
    'problem.writeNoBackup':
        'Yedek bu cihazda saklanamadı. Gizli pencereler ve dolu cihazlar buna neden olabilir.',
    'problem.writeSlept':
        'Bu cihaz uykudaydı veya çok yavaştı, bu yüzden işlem durdu. Ekranı açık tutun.',
    'problem.writeNotRead':
        'Motor sürücüsü ayarlarını göndermedi veya iki kez aynısını göndermedi.',
    'problem.writeOtherTab':
        'Revvia’nın başka bir sekmesi yazıyor. O sekmeye gidin.',
    'problem.writeTabBusy':
        'Revvia’nın başka bir sekmesi bağlantıyı kullanıyor ve durmuyor. Diğer tüm sekmeleri kapatın ve tekrar deneyin.',
    'problem.writeAnswers':
        'Motor sürücüsü yine de yanıt veriyor, bu yüzden yedek olmadan hiçbir şey yazılmadı. Ayarları gösterilene kadar bekleyin ve normal şekilde yazın. Hiç görünmezlerse fişleri kontrol edin.',
    'problem.writeNoise':
        'Bir şey geldi, ama tam bir yanıt gelmedi. Ya bağlantı kötü ya da adaptör gönderilen her şeyi tekrarlıyor. Bu yüzden motor sürücüsünün gerçekten yanıt vermediği bilinmiyor ve hiçbir şey yazılmadı. Fişleri kontrol edin veya başka bir adaptör kullanın.',
    'problem.writeOther':
        'Bunun başka bir motor sürücüsü olduğunu söylediniz. Karşılaştırmak için yazılan motor sürücüsünü bağlayın.',
    'problem.writeWhich':
        'Önce bunun daha önce yazılan motor sürücüsü olup olmadığını söyleyin.',
    'problem.writeCompared':
        'Önce motor sürücüsü karşılaştırıldı ve içinde daha önce yazılanlar yok. Buna bu sayfada bakın ve sonra ne yazacağınıza karar verin.',
    'problem.writeUnreadable':
        'Bu cihazda yazmalarla ilgili, okunamayan bir şey saklanıyor ve Revvia onun üzerine yazmaz. Önce onu bir kenara koyun. Bunun düğmesi bu sayfada.',
    'problem.fileSize':
        'Bu dosya bir ayar dosyası için çok büyük. Bu yazılımdan veya orijinal yazılımdan bir .ini dosyası seçin.',
    'problem.fileRead': 'Dosya okunamadı. Tekrar seçin.',
    'problem.fileLine':
        'Bu bir ayar dosyası değil. {line}. satır, -128 ile 255 arasında bir sayı değil.',
    'problem.fileCount':
        'Bu eksiksiz bir ayar dosyası değil. İçindeki sayı adedi {count}, olması gereken {expected}.',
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
    'dashboard.axes': 'Motor ekseni değerlerini göster',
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
        'Çizgi 5 saniyelik ortalamadır. Gölgeli alan en düşük değerden en yüksek değere kadar uzanır.',
    'dashboard.historyNote':
        'Bu veriler uygulama kapatılana kadar tutulur. Daha uzun süre saklamak için Sürüş sayfasında bir sürüş kaydedin veya verileri Dosya sekmesinde kaydedin.',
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
        'Bu liste silinsin mi? Hâlâ etkin olan arızalar geri gelir. Bu, motor sürücüsünde hiçbir şeyi değiştirmez.',

    'metric.rpm': 'Motor devri',
    'metric.power': 'Batarya gücü',
    'metric.current': 'Batarya akımı',
    'metric.voltage': 'Batarya voltajı',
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
    'fault.7': 'Gaz kolu hatası',
    'fault.8': 'Motor kontrolden çıktı',
    'fault.9':
        'Belleğe yazma: bir yazmadan sonra yeniden başlatmaya kadar normal',
    'fault.11': 'Açılış kontrolü başarısız',
    'fault.12': 'Motor sürücüsü aşırı ısındı',
    'fault.13': 'Aşırı akım (yazılım)',
    'fault.14': 'Gaz kolu arızası',
    'fault.15': 'Akım sensörü hatası 1',
    'fault.16': 'Akım sensörü hatası 2',
    'fault.17': 'Fren arızası',
    'fault.18': 'Hall sensörü seçim hatası',
    'fault.19': 'Sürme devresi arızası',
    'fault.20': 'MOSFET üst taraf kısa devresi',
    'fault.21': 'Faz kablosu bağlı değil',
    'fault.22': 'Faz kablosu kısa devresi',
    'fault.23': 'Motor sürücüsü işlemci arızası',
    'fault.24': 'Ön şarj arızası',
    'fault.27': 'Motor aşırı ısındı',
    'fault.31': 'Şarj durumu 0',
    'fault.unknown': 'Bilinmeyen arıza {bit}',

    // What to check
    'faultHelp.1':
        'Akım fazlasıyla yüksekti. Durun, aracı kapatın ve hasarlı veya birbirine değen motor kabloları olup olmadığına bakın.',
    'faultHelp.2':
        'Batarya voltajı çok düşük. Bataryayı şarj edin. Doluysa aracı kapatın ve bataryanın fişlerine bakın.',
    'faultHelp.3':
        'Aracı kapatın ve motorun Hall sensörlerinin fişinde ve ince kablolarında su veya hasar olup olmadığına bakın.',
    'faultHelp.4':
        'Batarya voltajı çok yüksek. Dolu bataryayla frenlerken olabilir. Değilse şarj cihazını ve aşırı voltaj sınırını kontrol edin.',
    'faultHelp.5':
        'Motor sürücüsü kendinde bir sorun buldu. Aracı kapatıp açın. Arıza geri gelirse motor sürücüsünün onarılması gerekebilir.',
    'faultHelp.6':
        'Motor dönemedi. Motoru veya döndürdüğü parçaları hiçbir şeyin engellemediğini ve frenlerin takılı kalmadığını kontrol edin.',
    'faultHelp.7':
        'Gaz kolu voltajı sınırlarının dışında. Gaz kolunu bırakın, aracı kapatıp açın. Arıza geri gelirse aracı kapatın ve gaz kolunun fişine bakın.',
    'faultHelp.8':
        'Motor dönmemesi gerekirken döndü. Aracı kullanmayın. Gaz kolunu ve motor ayarlarını kontrol edin.',
    'faultHelp.9':
        'Ayarlar yazıldıktan veya kendi kendine öğrenmeden sonra bu, yeniden başlatmaya kadar normaldir. Ondan sonra hâlâ varsa nedeni bilinmiyor ve belki saklanan ayarlarda bir sorun vardır. Aracı kapatıp açmadan ve ayarları karşılaştırmadan önce kullanmayın.',
    'faultHelp.11':
        'Arıza listesi bunu açıklamıyor. Şu yardımcı olabilir: aracı kapatın ve gaz koluna ve frenlere dokunmadan tekrar açın. Arıza geri gelirse aracı kapatın ve bunların fişlerine bakın.',
    'faultHelp.12':
        'Durun ve motor sürücüsünün soğumasını bekleyin. Ona hava ulaşabildiğini kontrol edin.',
    'faultHelp.13':
        'Akım sınırın üstündeydi. Daha yumuşak hızlanın. Arıza geri gelirse aracı kapatın ve motor kablolarına bakın.',
    'faultHelp.14':
        'Motor sürücüsü gaz kolundan düzgün bir sinyal almıyor. Aracı kullanmayın. Aracı kapatın ve gaz kolunun fişine ve kablolarına bakın.',
    'faultHelp.15':
        'Motor sürücüsü akımı ölçemiyor. Aracı kapatıp açın. Arıza geri gelirse motor sürücüsünün onarılması gerekebilir.',
    'faultHelp.16':
        'Motor sürücüsü akımı ölçemiyor. Aracı kapatıp açın. Arıza geri gelirse motor sürücüsünün onarılması gerekebilir.',
    'faultHelp.17':
        'Fren anahtarlarının çalıştığını ve frenin sürekli basılı olmadığını kontrol edin. Aracı kullanmadan önce frenleri test edin.',
    'faultHelp.18':
        'Hall sensörleri ayarlarla uyuşmuyor. Motor ayarlarını kontrol edin. Aracı kapatın ve sensörlerin fişine bakın.',
    'faultHelp.19':
        'Motor sürücüsünün motoru besleyen bölümü bir arıza bildiriyor. Nedeni motor veya kabloları da olabilir. Aracı kapatın ve önce kalın motor kablolarına bakın. İyi görünüyorlarsa motoru ve motor sürücüsünü kontrol ettirin.',
    'faultHelp.20':
        'Motor sürücüsündeki bir güç transistörü bozuldu veya motor kabloları birbirine değiyor. Aracı kapatın ve uzağa götürmeyin. Motor sürücüsünün onarılması gerekebilir.',
    'faultHelp.21':
        'Üç kalın motor kablosundan biri temas etmiyor. Aracı kapatın ve kablolara bakın.',
    'faultHelp.22':
        'Kalın motor kabloları birbirine veya başka bir metale değiyor ya da motor sürücüsü bozuldu. Aracı kapatın ve kablolara bakın.',
    'faultHelp.23':
        'Motor sürücüsünün içinde bir arıza var. Aracı kapatıp açın. Arıza geri gelirse motor sürücüsünün onarılması gerekir.',
    'faultHelp.24':
        'Motor sürücüsü açılırken kondansatörlerini şarj edemedi. Aracı kapatın ve bataryanın ve ana rölenin fişlerine bakın.',
    'faultHelp.27': 'Durun ve motorun soğumasını bekleyin.',
    'faultHelp.31':
        'Batarya boş olduğunu bildiriyor. Şarj edin. Doluysa aracı kapatın ve bataryanın fişlerine bakın.',
    'faultHelp.unknown':
        'Bu program bu arızayı tanımıyor. Dosya sekmesinde sorun raporunu kaydedin ve geliştiriciye gönderin.',

    // Groups
    'group.battery': 'Batarya voltajı',
    'group.current': 'Akım',
    'group.throttle': 'Gaz kolu voltajı',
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
        'Bataryanın voltaj sınıfı. Bir kılavuz, bunun motor sürücüsünün tasarlandığı değerden yüksek olmaması gerektiğini söylüyor.',
    'field.overvoltage': 'Aşırı voltaj sınırı',
    'fieldHelp.overvoltage':
        'Bu voltajın üstünde motor sürücüsü motora güç vermez. Çok yüksek bir değer motor sürücüsüne zarar verebilir. Çok düşük bir değer dolu bataryada sorun çıkarır.',
    'field.softUndervoltage': 'Yumuşak düşük voltaj sınırı',
    'fieldHelp.softUndervoltage':
        'Bu voltajın altında motor sürücüsü bataryayı korumak için gücü azaltır.',
    'field.underVoltage': 'Düşük voltaj sınırı',
    'fieldHelp.underVoltage':
        'Bu voltajın altında motor sürücüsü motora güç vermeyi keser.',
    'field.undervoltageVariation': 'Düşük voltajdan çıkış farkı',
    'fieldHelp.undervoltageVariation':
        'Düşük voltaj nedeniyle durduktan sonra aracın tekrar çalışması için voltajın bu kadar yükselmesi gerekir.',
    'field.voltageCalibration': 'Voltaj kalibrasyonu',
    'fieldHelp.voltageCalibration':
        'Ölçülen batarya voltajını düzeltir. Bu, birimi olmayan bir sayıdır. Kılavuzlar bunu değiştirmeye gerek olmadığını söylüyor. Yanlış bir değer, gerçekte olmayan düşük voltaj veya aşırı voltaj arızalarına neden olabilir.',
    'field.doubleVoltageDetection': 'Çift voltaj algılama',
    'fieldHelp.doubleVoltageDetection':
        'Nominal voltajın bir sınıf üstünde veya altında bir batarya kullanılmasına izin verir.',
    'field.doubleVoltageDetectHigh': 'Çift voltaj varsayılanı',
    'fieldHelp.doubleVoltageDetectHigh':
        'Nominal voltajın ikisinden düşük olanı mı yoksa yüksek olanı mı olduğu.',
    'field.busCurrentLimit': 'Batarya akımı sınırı',
    'fieldHelp.busCurrentLimit':
        'Batarya ile motor sürücüsü arasındaki akımın sınırı. Çince etiketi "bara akımı sınırı"dır, ama yazılımın başka sürümleri ve bir kılavuz buna rejeneratif akım diyor: bataryayı şarj ederken izin verilen en yüksek akım.',
    'field.phaseCurrentMax': 'Faz akımı sınırı',
    'fieldHelp.phaseCurrentMax':
        'Motora giden akımın sınırı. Bu, birimi olmayan bir sayıdır, çünkü hiçbir kılavuz bunun ampere nasıl karşılık geldiğini söylemiyor. Kılavuzlar, motor sürücüsüne ait değerden yalnızca aşağıya inilmesini söylüyor. Çok yüksek bir değer motor sürücüsünü aşırı ısıtır ve kullanılamaz hâle getirir.',
    'field.currentCalibration': 'Akım kalibrasyonu',
    'fieldHelp.currentCalibration':
        'Ölçülen batarya akımını düzeltir. Bu, birimi olmayan bir sayıdır. Kılavuzlar bunu değiştirmeye gerek olmadığını söylüyor.',
    'field.throttleLowProtect': 'Alt arıza voltajı',
    'fieldHelp.throttleLowProtect':
        'Gaz kolu voltajının bundan düşük olması, kopuk kablo gibi bir gaz kolu arızası sayılır.',
    'field.throttleStart': 'Başlangıç voltajı',
    'fieldHelp.throttleStart':
        'Motor bu voltajın üstünde çalışmaya başlar. Kapalı gaz kolunun voltajından yüksek olmalıdır.',
    'field.throttleEnd': 'Tam gaz voltajı',
    'fieldHelp.throttleEnd': 'Bu voltaj ve üstü %100 gazdır.',
    'field.throttleHighProtect': 'Üst arıza voltajı',
    'fieldHelp.throttleHighProtect':
        'Gaz kolu voltajının bundan yüksek olması, kısa devre gibi bir gaz kolu arızası sayılır.',
    'field.startingTorque': 'Kalkış torku',
    'fieldHelp.startingTorque':
        'Harekete başlarken verilen tork. Bu, dişli kutulu motorlar içindir ve normalde 0 olmalıdır.',
    'field.torqueSmoothingFactor': 'Dişli kavrama torku',
    'fieldHelp.torqueSmoothingFactor':
        'Dişli kutulu bir motorda dişlilerin kavrama anını yumuşatır. 0, yumuşatma yok demektir.',
    'field.rateOfRise': 'Hızlanma oranı',
    'fieldHelp.rateOfRise':
        'Gaz açılırken gücün ne kadar çabuk arttığı. Daha yüksek değer daha hızlıdır.',
    'field.rateOfDecline': 'Yavaşlama oranı',
    'fieldHelp.rateOfDecline':
        'Gaz kapatılırken gücün ne kadar çabuk azaldığı. Daha yüksek değer daha hızlıdır.',
    'field.softStart': 'Yumuşak kalkış',
    'fieldHelp.softStart': 'Duruştan yumuşak bir şekilde hızlanır.',
    'field.softStartGrade': 'Yumuşak kalkış kademesi',
    'fieldHelp.softStartGrade':
        'Kılavuz, daha yüksek kademenin kalkışta daha fazla güç verdiğini söylüyor.',
    'field.secureBoot': 'Güvenli başlatma',
    'fieldHelp.secureBoot':
        'Araç çalışmadan önce emniyet anahtarının kullanılması gerekir. Orijinal yazılım buna "Secure boot" diyor, ama yazılım güvenliğiyle ilgisi yoktur.',
    'field.model': 'Model',
    'fieldHelp.model':
        'Motor sürücüsünün bildirdiği model. EM-200/2SP, kendini EM-100S olarak bildirir.',
    'field.brand': 'Marka',
    'fieldHelp.brand':
        'Aracın üreticisi. Çoğu sayının etkisi bilinmiyor. 15 sayısı bir marka değildir: iki sürümün yazılımında, bir yazmanın ayarların hiçbirini saklamadığı, yalnızca modeli ve gizli üst sınırları sakladığı anlamına gelir. Motor sürücüsü o zaman salt okunur gibi görünür. Bu, kodda bulundu ve denenmedi. Revvia, 15 yazmadan önce uyarır.',
    'field.softwareVersion': 'Yazılım sürümü',
    'fieldHelp.softwareVersion': 'Motor sürücüsündeki yazılımın sürümü.',
    'field.hardwareVersion': 'Donanım sürümü',
    'fieldHelp.hardwareVersion': 'Motor sürücüsünün kendisinin sürümü.',

    'field.maxRpmGear1': 'Düşük vites hızı',
    'fieldHelp.maxRpmGear1': 'En yüksek motor devrinin yüzdesi.',
    'field.maxRpmGear2': 'Orta vites hızı',
    'fieldHelp.maxRpmGear2': 'En yüksek motor devrinin yüzdesi.',
    'field.maxRpmGear3': 'Yüksek vites hızı',
    'fieldHelp.maxRpmGear3': 'En yüksek motor devrinin yüzdesi.',
    'field.gear1AmpMax': 'Düşük vites akımı',
    'fieldHelp.gear1AmpMax': 'En yüksek batarya akımının yüzdesi.',
    'field.gear2AmpMax': 'Orta vites akımı',
    'fieldHelp.gear2AmpMax': 'En yüksek batarya akımının yüzdesi.',
    'field.gearChangingSwitch': 'Vites kontrolü',
    'fieldHelp.gearChangingSwitch':
        'Viteslerin nasıl değiştirildiği. Bir portun işlevi buna uymalıdır.',
    'field.defaultGear': 'Açılış vitesi',
    'fieldHelp.defaultGear':
        'Yalnızca vitesler bir butonla değiştiriliyorsa kullanılır.',
    'field.sportCurrentLimit': 'Spor modu akım sınırı',
    'fieldHelp.sportCurrentLimit':
        'Spor modundaki en yüksek batarya akımı. Orijinal yazılımda bu, "Sport mode" grubundadır.',
    'field.fluxWeakening': 'Spor modu akı zayıflatma',
    'fieldHelp.fluxWeakening':
        'Torktan kaybederek motoru daha hızlı döndürür. Daha yüksek değer daha hızlıdır, en fazla 5000.',
    'field.sportModeTimeLimit': 'Spor modunun süre sınırı var',
    'fieldHelp.sportModeTimeLimit':
        'Aşağıdaki süre dolunca spor modundan çıkar. Orijinal yazılım buna "Automatic logout" diyor.',
    'field.sportModeDuration': 'Spor modu süresi',
    'fieldHelp.sportModeDuration':
        'Süre sınırı varsa spor modunda kalınabilecek en uzun süre.',
    'field.sportModeRecoveryTime': 'Spor modu bekleme süresi',
    'fieldHelp.sportModeRecoveryTime':
        'Süre sınırı dolduktan sonra spor modunun tekrar çalışmasına kadar geçen süre.',
    'field.speedLimiter': 'Hız sınırlayıcı',
    'fieldHelp.speedLimiter':
        'Aracın hızını sınırlar. Sınırlayıcı bir portun işlevi de olabilir.',
    'field.speedLimit': 'Sınırlı hız',
    'fieldHelp.speedLimit': 'Hız sınırlıyken en yüksek hızın yüzdesi.',
    'field.reverseSpeedMax': 'Geri vites hızı',
    'fieldHelp.reverseSpeedMax':
        'Geri viteste en yüksek hızın yüzdesi. Bir kılavuz, kaza tehlikesi nedeniyle %30’dan fazlasının kullanılmamasını söylüyor.',
    'field.cruiseControl': 'Hız sabitleyici',
    'fieldHelp.cruiseControl':
        'Hız sabitleyici işlevi olan bir port gerektirir.',
    'field.hillDescentControlHDC': 'Yokuş iniş kontrolü (HDC)',
    'fieldHelp.hillDescentControlHDC':
        'Aşağıdaki hızın üstünde motorla fren yapar. Sondors bunu en yüksek hızı sınırlamak için kullandı. Bir kılavuz, motor mili gevşeyebileceği için bunun hub motorlara uygun olmadığını söylüyor.',
    'field.hillDescentControlSpeed': 'Yokuş iniş hızı',
    'fieldHelp.hillDescentControlSpeed':
        'Yokuş iniş kontrolünün fren yapmaya başladığı en düşük motor devri.',
    'field.hillHoldControlHHC': 'Yokuşta tutma kontrolü (HHC)',
    'fieldHelp.hillHoldControlHHC':
        'Yokuşta kalkarken aracı sabit tutar. Bu, motor sürücüsünü ısıtır. Bir kılavuz, bunun üç tekerlekli araçlar için olduğunu söylüyor.',
    'field.movingVehicleBooster': 'İtme desteği',
    'fieldHelp.movingVehicleBooster':
        'Aracı iterken motor yardım eder. Orijinal yazılım buna "Moving vehicle booster" diyor.',
    'field.movingVehicleBoosterSpeed': 'İtme desteği hızı',
    'fieldHelp.movingVehicleBoosterSpeed': 'En yüksek motor devrinin yüzdesi.',
    'field.movingVehicleBoosterTorque': 'İtme desteği torku',
    'fieldHelp.movingVehicleBoosterTorque':
        'Yardım ederken verilen en yüksek tork. Bu, birimi olmayan bir sayıdır.',

    'field.motorVType': 'Motor tipi',
    'fieldHelp.motorVType':
        'Mıknatısların nasıl yerleştirildiği. Hub motorlar genellikle yüzey mıknatıslı, orta motorlar V tipidir.',
    'field.polePairs': 'Kutup çifti',
    'fieldHelp.polePairs':
        'Motordaki kutup çiftlerinin sayısı. Yanlış bir değer yanlış bir hız gösterir.',
    'field.hallShiftAngle': 'Hall sensörü açısı',
    'fieldHelp.hallShiftAngle':
        'Motora uymalıdır. Yanlış bir değer motorun kontrolden çıkmasına neden olabilir.',
    'field.exchangeHallYellowBlue':
        'Sarı ve mavi Hall kablolarının yerini değiştir',
    'fieldHelp.exchangeHallYellowBlue':
        'Kabloların yerini değiştirmeden motor sürücüsünü motora uydurur.',
    'field.exchangePhaseBlueGreen':
        'Mavi ve yeşil faz kablolarının yerini değiştir',
    'fieldHelp.exchangePhaseBlueGreen':
        'Kabloların yerini değiştirmeden motor sürücüsünü motora uydurur.',
    'field.motorRotationReversed': 'Motor yönü',
    'fieldHelp.motorRotationReversed': 'Motorun hangi yöne döndüğü.',
    'field.motorKP': 'Motor KP',
    'fieldHelp.motorKP':
        'Kalkışta motorun sesini ve rezonansını ayarlar. Motor çok ses çıkarıyorsa düşürün. Orijinal yazılım buna yanlışlıkla "High Flux-Weakening Value" diyor.',
    'field.fluxWeakeningKI': 'Akı zayıflatma KI',
    'fieldHelp.fluxWeakeningKI':
        'Yüksek hızdaki titreşimlerin ince ayarı. 100 ile 1200 arası, 50’lik adımlarla.',
    'field.weakFluxCalibration': 'Zayıf akı katsayısı',
    'fieldHelp.weakFluxCalibration':
        'Akı zayıflatma motoru hızlandırırken D ve Q ekseninin voltajını ve akımını ayarlar. Kılavuz, bu ayarı motor ekseni değerlerine bakarak yapıyor.',
    'field.fluxCompensation': 'Akı zayıflatma kompanzasyonu',
    'fieldHelp.fluxCompensation':
        'Başka sürümler buna MTPA, yani amper başına en yüksek tork diyor: en az faz akımıyla en fazla tork.',
    'field.overModulation': 'Aşırı modülasyon (KD)',
    'fieldHelp.overModulation':
        'Motorun nominal hızını yükseltir ve yüksüz akımını düşürür. Kılavuz, hub motorlar için 0 ile 14, orta motorlar için 10 ile 20 arasını söylüyor.',
    'field.damping': 'Sönümleme',
    'fieldHelp.damping':
        'Motorun kendiliğinden dönmesini önler. Kılavuz 10 ile 30 arasını söylüyor, ama başka sürümler bunu çok daha yüksek sayılarla çekiş kontrolü için kullanıyor.',
    'field.startPhaseCurrent': 'Kalkış faz akımı',
    'fieldHelp.startPhaseCurrent':
        'Hızlanmanın ilk bölümü için faz akımı sınırı. Faz akımı sınırından yüksek olmamalıdır. Orijinal yazılım buna yanlışlıkla "Mid Flux-Weakening Value" diyor.',
    'field.phaseLimitCurrent': 'Azaltılmış faz akımı',
    'fieldHelp.phaseLimitCurrent':
        'Muhtemelen koruma süresinden sonraki faz akımı sınırı. Orijinal yazılım buna yanlışlıkla "High Flux-Weakening Value" diyor.',
    'field.phaseLimitTime': 'Koruma süresi',
    'fieldHelp.phaseLimitTime':
        'Kondansatörleri korumak için en yüksek faz akımına ne kadar süre izin verildiği. Orijinal yazılım buna yanlışlıkla "Mid Flux-Weakening Value" diyor.',
    'field.motorHighTemp': 'Motor: gücü azaltmaya başla',
    'fieldHelp.motorHighTemp':
        'Korumanın ilk kademesi. Doğru motor sıcaklık sensörü olan bir port gerektirir.',
    'field.motorOverTemp': 'Motor: gücü daha fazla azalt',
    'fieldHelp.motorOverTemp': 'Korumanın ikinci kademesi.',
    'field.motorMaxTemp': 'Motor: dur',
    'fieldHelp.motorMaxTemp': 'Bu sıcaklıkta motora güç verilmez.',
    'field.controllerTempLimit': 'Motor sürücüsü: gücü azaltmaya başla',
    'fieldHelp.controllerTempLimit':
        'Motor sürücüsü bunun 20 °C (36 °F) üstünde tamamen durur.',
    'field.regenerativeBrakingEBS': 'Rejeneratif frenleme (EBS)',
    'fieldHelp.regenerativeBrakingEBS':
        'Motorun ne kadar güçlü fren yaptığı ve bataryayı şarj ettiği. 0 kapalıdır; bu şekilde şarj edilemeyen bataryalar içindir.',
    'field.lowBrake': 'Düşük seviyeli fren',
    'fieldHelp.lowBrake':
        'Çince etiketi "düşük seviyeli freni etkinleştir"dir; bu, şaseye bağlanan bir fren anahtarıdır. Başka sürümler buna "Motor gürültüsünü azaltma" diyor ve akı zayıflatma kompanzasyonu 25 artırılmazsa motorun yüksek hızda fazla hızlı döndüğünü söylüyor.',
    'field.speedometerOutputOneLin': 'Hız göstergesi sinyali',
    'fieldHelp.speedometerOutputOneLin':
        'Göstergenin ihtiyaç duyduğu sinyal. Bir portun işlevi buna uymalıdır. Sondors Metacycle tek hat sinyalini kullanır.',
    'field.speedometerAdjustment': 'Hız göstergesi düzeltmesi',
    'fieldHelp.speedometerAdjustment':
        'Göstergedeki hızı düzeltir. Bu, gerçek hızın gösterilen hıza bölünüp 16384 ile çarpılmasıdır.',
    'ports.intro':
        'Motor sürücüsünün her pininin ne yaptığı. Kullanılanlar öndedir. Ne yaptığını görmek için bir pinin veya ayarın adına dokunun. Değişiklikleriniz, siz onları motor sürücüsüne yazana veya dosya olarak kaydedene kadar uygulamada kalır.',

    // Ports
    'portPart.Fud': 'Çeşit',
    'portPartHelp.Fud':
        'Bazı işlevlerin çeşitleri vardır. Orijinal yazılım bunlara yalnızca F, U ve D diyor. Hall hız göstergesi çıkışında F bir sayı, U ise hız içindir.',
    'portPart.Io': 'Yön',
    'portPartHelp.Io':
        'Motor sürücüsünün bu pini okuduğu mu yoksa ona çıkış mı verdiği. İşleve uymalıdır.',
    'portPart.La': 'Diğer etkin seviye',
    'portPartHelp.La':
        'İşlevi hangi voltajın açtığını tersine çevirir. Orijinal yazılım buna LA diyor.',
    'portPart.Program': 'İşlev',
    'portPartHelp.Program':
        'Bu pinin ne için olduğu. Pine bağlı olan şeye ve işlevle ilgili diğer ayarlara uymalıdır.',
    'portPart.Sw': 'Yaylı buton',
    'portPartHelp.Sw':
        'Anahtar yerine, bırakılınca geri dönen bir buton için. Orijinal yazılım buna SW diyor.',
    'portPartOriginal.Fud': 'Page 5, F/U/D',
    'portPartOriginal.Io': 'Page 5, IO',
    'portPartOriginal.La': 'Page 5, LA',
    'portPartOriginal.Program': 'Page 5, {number}: {name}',
    'portPartOriginal.Sw': 'Page 5, SW',
    'ports.activeLevel': 'diğer etkin seviye (LA)',
    'ports.input': 'Giriş',
    'ports.momentary': 'yaylı buton (SW)',
    'ports.output': 'Çıkış (IO)',
    'ports.unknown': 'Bilinmeyen işlev ({number})',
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
    'portFunction.49': 'Gaz kolunu etkinleştirme',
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
    // The number is the one in the original software, which counts from 1.
    'portFunction.18': 'Bilinmeyen işlev (19)',
    'portFunction.20': 'Bilinmeyen işlev (21)',
    'portFunction.22': 'Bilinmeyen işlev (23)',
    'portFunction.28': 'Bilinmeyen işlev (29)',
    'portFunction.43': 'Bilinmeyen işlev (44)',
    'portFunction.48': 'Bilinmeyen işlev (49)',
    'portFunction.59': 'Bilinmeyen işlev (60)',
    'portFunction.62': 'Bilinmeyen işlev (63)',
    'portFunction.70': 'Bilinmeyen işlev (71)',
    'portFunction.71': 'Bilinmeyen işlev (72)',
    'portFunction.72': 'Bilinmeyen işlev (73)',
    'portFunction.73': 'Bilinmeyen işlev (74)',
    'portFunction.74': 'Bilinmeyen işlev (75)',
    'portFunction.118': 'Bilinmeyen işlev (119)',
    'portFunction.119': 'Bilinmeyen işlev (120)',
    // The CAN ID of the controller
    'portFunction.120': 'CAN kimliği H',
    'portFunction.121': 'CAN kimliği G',
    'portFunction.122': 'CAN kimliği F',
    'portFunction.123': 'CAN kimliği E',
    'portFunction.124': 'CAN kimliği D',
    'portFunction.125': 'CAN kimliği C',
    'portFunction.126': 'CAN kimliği B',
    'portFunction.127': 'CAN kimliği A',
    'dangerous.intro':
        'Bunlar bir aracı hareket ettirebilir veya bir motor sürücüsünü çalışamaz hâle getirebilir. Onay gerektirirler; motor sürücüsüne yazılmadan önce bir onay daha gerekir.',

    // Dangerous
    'dangerous.canId': 'CAN kimliği',
    'dangerous.canIdHelp':
        'Bunu değiştirmek için Portlar sekmesinde bir portun işlevini seçin. Motor sürücüsü muhtemelen sekiz CAN kimliğinden birini dinler. İşlevi "CAN kimliği A" ile "CAN kimliği H" arasında olan bir port muhtemelen onu seçer. Bu değişirse eski kimliği kullanan bir program motor sürücüsüne artık ulaşamayabilir ve motor sürücüsü bozuk gibi görünür.',
    'dangerous.canIdNone':
        'Hiçbir port seçim yapmıyor, bu yüzden büyük olasılıkla varsayılan (A) geçerlidir.',
    'dangerous.canIdPort': 'seçen port: {name}',
    'dangerous.remote': 'Uzaktan kumanda',
    'dangerous.remoteHelp':
        'Gaz kolunu ve vitesleri kullanıcı yerine yazılım kontrol eder. Motor dönebilir.',
    'dangerous.firmware': 'Motor sürücüsüne yazılım yükleme',
    'dangerous.firmwareHelp':
        'Motor sürücüsündeki yazılımı değiştirir. Başarısız bir yüklemenin nasıl düzeltileceği bilinene kadar kullanılamaz.',
    'dangerous.unavailable': 'Henüz kullanılamıyor',
};
