import type { LanguageData } from '../../i18n/languages';

// The Turkish texts of en-us-controller.ts, in the same order
export const trController: LanguageData = {
    'controller.title': 'Motor Sürücüsü',
    'controller.editing':
        'Bir ayarın ne yaptığını görmek için adına dokunun. Değişiklikleriniz uygulamada ve kaydettiğiniz dosyalarda kalır. Revvia henüz motor sürücüsünü değiştirmez.',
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
    'header.connection': 'Bağlantı:',
    'header.fault': 'Arıza var. Gösterge panelinde göster.',

    // Buttons
    'action.cancel': 'İptal',
    'action.close': 'Bu mesajı kapat',
    'action.closeFile': 'Dosyayı Kapat',
    'action.connect': 'Bağlan',
    'action.disconnect': 'Bağlantıyı Kes',
    'action.keep': 'İptal',
    'action.reconnect': 'Yeniden Bağlan',
    'action.showFaults': 'Göster',
    'action.showVehicle': 'Motor Sürücüsünün Ayarlarını Göster',
    'action.tryAgain': 'Tekrar Dene',

    // Changing settings
    'edit.onlyFits':
        'Bu yalnızca saklanabilen değerin sınırıdır. Hangi değerlerin güvenli olduğunu hiçbir kaynak söylemiyor.',
    'edit.range': '{min} – {max}',
    'edit.riskAction': 'Değiştir',
    'edit.riskNote': 'Bu, motor sürücüsünü henüz değiştirmez.',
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
    'changes.inFile': 'Açılan dosyada da değişiklikleriniz var.',
    'changes.many': '{count} değişiklik',
    'changes.none': 'Değişiklik yok.',
    'changes.notWritten':
        'Motor sürücüsüne yazmak henüz mümkün değil. Bu değişiklikleri dosya olarak kaydedebilirsiniz.',
    'changes.notInController': '{changes}, motor sürücüsünde değil',
    'changes.one': '1 değişiklik',
    'changes.review': 'Gözden Geçir',
    'changes.show': 'Göster',
    'changes.some': '{total} değişiklikten {count} tanesi',
    'changes.title': 'Değişiklikleri Gözden Geçir',
    'changes.to': 'yeni değer:',
    'changes.unused': 'Henüz kullanılmadı.',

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
    'notice.last':
        'Bu ayarlar şu saatte okundu: {time}. Canlı değiller ve şu anda farklı olabilirler.',
    'notice.noAnswer':
        'Motor sürücüsü yanıt vermiyor. Aracı açın ve adaptörün takılı olduğunu kontrol edin. Deneme sürüyor.',
    'notice.noAnswerBluetooth':
        'Yaygın Bluetooth adaptörü, motor sürücüsünün seri bağlantı soketine takılmalıdır. CAN hattından, örneğin Sondors Metacycle’ın USB portundan, yanıt alamaz.',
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
        'Kaydedilen dosyanın içeriği: {changes}. Motor sürücüsü değiştirilmez.',
    'file.read': 'Tekrar Oku',
    'file.showFile': 'Açılan Dosyayı Göster',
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
        'Kaydedildi: {name}, içeriği: {changes}. Motor sürücüsü değiştirilmedi.',
    'file.without': 'Kullanılamadığı için dosyada olmayanlar: {fields}.',
    'file.unfinished':
        'Girişini tamamlamadığınız için dosyada olmayanlar: {fields}.',
    'source.none': 'Henüz kaydedilecek ayar yok.',
    'source.controller':
        'Şu an gösterilen: motor sürücüsünden okunan ayarlar, saat {time}.',
    'source.expired':
        'Şu an gösterilen: motor sürücüsünden okunan ayarlar, saat {time}. O zamandan beri kesintisiz yanıt vermedi, bu yüzden ayarlar şu anda farklı olabilir.',
    'source.file':
        'Şu an gösterilen dosya: {name}. Motor sürücüsündeki ayarlar bunlar değil.',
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
    'problem.fileSize':
        'Bu dosya bir ayar dosyası için çok büyük. Bu yazılımdan veya orijinal yazılımdan bir .ini dosyası seçin.',
    'problem.fileRead': 'Dosya okunamadı. Tekrar seçin.',
    'problem.fileLine':
        'Bu bir ayar dosyası değil. {line} numaralı satır, 0 ile 255 arasında bir sayı değil.',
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
    'fault.9': 'Belleğe yazma başarısız',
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
        'Motor sürücüsü bir şeyi kaydedemedi. Aracı kapatıp açın ve ayarları bir yedekle karşılaştırın.',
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
    'fieldHelp.brand': 'Aracın üreticisi. Etkisi bilinmiyor.',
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

    // Ports
    'ports.intro':
        'Motor sürücüsünün her pininin ne yaptığı. Kullanılanlar öndedir. Ne yaptığını görmek için bir pinin veya ayarın adına dokunun. Değişiklikleriniz uygulamada ve kaydettiğiniz dosyalarda kalır. Revvia henüz motor sürücüsünü değiştirmez.',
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

    // Dangerous
    'dangerous.intro':
        'Bunlar bir aracı hareket ettirebilir veya bir motor sürücüsünü çalışamaz hâle getirebilir. Onay gerektirirler. Revvia henüz motor sürücüsünü değiştirmez, bu yüzden CAN kimliğindeki bir değişiklik şimdilik yalnızca dosyalara yazılır.',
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
