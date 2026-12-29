import { html } from 'fudgel';
import type { LanguageData } from '../../i18n/languages';

// The Turkish texts of en-us-capture.ts, in the same order
export const trCapture: LanguageData = {
    'capture.title': 'CAN Kaydı',
    'capture.contentsHtml': html` <p>
        Kayıt dosyasında CAN adaptöründen, bağlı olan diğer adaptörden ve burada
        veya bir sürüş için açarsanız GPS’ten gelen her şey bulunur. Dosya
        hiçbir yere otomatik olarak <b>yüklenmez</b>.
    </p>`,

    // Choices
    'capture.adapter': 'Adaptör',
    'capture.source.bluetooth': 'Bluetooth CAN Adaptörü',
    'capture.source.usb': 'candleLight Yazılımlı USB CAN Adaptörü',
    'capture.source.usbSerial': 'Seri Port Olarak USB CAN Adaptörü',
    'capture.unsupported.bluetooth': 'Bu tarayıcıda Bluetooth yok.',
    'capture.unsupported.usb': 'Bu tarayıcı USB cihazlarını kullanamaz.',
    'capture.unsupported.usbSerial': 'Bu tarayıcı seri portları kullanamaz.',
    'capture.bitRate': 'CAN hattının hızı',
    'capture.kbit': '{count} kbit/s',
    'capture.safety': 'Sürüş sırasında telefonu kullanmayın.',

    // Recording
    'capture.start': 'Kaydı Başlat',
    'capture.stop': 'Kaydı Durdur',
    'capture.connecting': 'Adaptöre bağlanıyor',
    'capture.connectingHelp':
        'Listeden adaptörünüzü seçin. Telefon eşleştirme izni isterse izin verin.',
    'capture.question':
        'Bu adaptör CAN hattındaki iletişime katılır. Hattın hızı gerçekten {count} kbit/s değilse aracın bazı parçaları, araç kapatılıp açılana kadar çalışmayabilir.',
    'capture.continue': 'Devam Et',
    'capture.stopping':
        'Son çerçeveler saklanıyor. Bu birkaç saniye sürebilir.',
    // In the bar below every page, so these are short
    'capture.bar.recording': 'CAN kaydediliyor',
    'capture.bar.stopping': 'Son çerçeveler alınıyor',
    'capture.bar.disconnected': 'Adaptör bağlantısı kesildi',
    'capture.bar.errors': 'Yalnızca hata, hız yanlış mı?',
    'capture.bar.quiet': 'Hiçbir şey alınmadı',
    'capture.bar.wrongSpeed': 'Hiçbir şey alınmadı. Araç açıksa kaydı durdurun',
    'capture.bar.space': 'Az yer kaldı',
    'capture.bar.lost': 'Eksik çerçeve var',
    'capture.bar.maybe': 'Eksik çerçeve olabilir',
    'capture.bar.ended': 'Kayıt bir sorun nedeniyle sona erdi.',
    'capture.bar.notStarted': 'Kayıt başlamadı.',
    'capture.bar.cutOff': 'Bir kayıt yarıda kesildi.',
    'capture.bar.cutOffUsb':
        'Bir kayıt yarıda kesildi. USB CAN adaptörünü çıkarın',
    'capture.bar.show': 'Göster',
    // For screen readers
    'capture.announce.stored': 'Kayıt saklandı',
    'capture.announce.empty': 'Hiçbir şey alınmadı. Kayıt boş.',
    'capture.announce.short': 'Kayıt bir sorun nedeniyle sona erdi.',
    'capture.time': 'Süre',
    'capture.frames': 'Çerçeve',
    'capture.rate': 'Saniyede',
    'capture.missing': 'Eksik',
    'capture.live': 'Canlı veriler',
    'capture.positions': 'Konumlar',
    'capture.missingUnknown': '{count}, belki daha fazla',
    'capture.neverReceived':
        'Hiçbir şey alınmıyor. Araç açık mı? CAN H ve CAN L bağlı mı, yer değiştirmemiş mi? Bunların hepsi doğruysa başka bir hız deneyin.',
    'capture.neverReceivedSpeed':
        'Hiçbir şey alınmıyor. Araç açıksa kaydı durdurun ve adaptörü bilgisayardan çıkarın: Hız muhtemelen yanlış ve bu, CAN hattındaki iletişimi bozuyor.',
    'capture.nothingNow':
        'Şu anda hiçbir şey alınmıyor. Araç açıksa kaydı durdurun, adaptörü tekrar takın ve yeni bir kayıt başlatın.',
    'capture.busErrors':
        'Yalnızca hatalar alınıyor. Hız muhtemelen yanlış. Durdurun ve başka bir hız deneyin.',
    'capture.interrupted':
        'Adaptörün bağlantısı kesildi. Yeniden bağlanmaya çalışılıyor. Yaklaşın ve adaptörün elektrik aldığını kontrol edin.',
    'capture.lowSpace': 'Bu cihaz neredeyse dolu. Dolduğunda kayıt sona erer.',
    'capture.warning.lost':
        'Adaptör veya bağlantı çok yavaş olduğu için eksik çerçeveler var.',
    'capture.warning.lostUnknown':
        'Eksik çerçeveler var ve kaç tane olduğunu kimse bilmiyor.',
    'capture.warning.damaged':
        'Adaptörün bazı mesajları okunamadı, bu yüzden eksik çerçeveler olabilir.',
    'capture.warning.interrupted':
        'Adaptörle bağlantı kesildi, bu yüzden eksik çerçeveler olabilir.',
    'capture.warning.background':
        'Bu sayfa arka plandaydı, bu yüzden eksik çerçeveler olabilir.',

    // Marks
    'capture.mark': 'İşaretle',
    'capture.markKey': 'Alt+M',
    'capture.marks': 'İşaretler',
    'capture.marksHelp':
        'Bir şey olduğunda, örneğin frene bastığınızda, İşaretle düğmesine basın.',
    'capture.markSet': 'İşaret {mark}, saat {time}',
    'capture.markTitle': 'İşaret {mark}',
    'capture.markTime': '{time} (başlangıçtan {passed} sonra)',
    'capture.markNote': 'İşaret {mark} için not',
    'capture.notePlaceholder': 'Ne oldu?',
    'capture.undo': 'Geri Al',
    'capture.undoMark': 'İşareti geri al: {mark}',
    'capture.undone': 'Geri alındı',
    'capture.restore': 'Geri Getir',
    'capture.restoreMark': 'İşareti geri getir: {mark}',

    // Also recorded
    'capture.gps': 'GPS konumlarını kaydet',
    'capture.connect':
        'Canlı verilerini de kaydetmek için motor sürücüsünü bağlayın',

    // Scripts: what to do for each mark
    'capture.script': 'Adım listesi',
    'capture.script.none': 'Yok, işaretlere yalnızca numara ver',
    'capture.script.brakes': 'Frenler',
    'capture.script.switches': 'Işıklar ve anahtarlar',
    'capture.script.gears': 'Vitesler',
    'capture.script.own': 'Kendi listem',
    'capture.ownScript': 'Adım listeniz, her işaret için bir satır',
    'capture.scriptHelp':
        'Satırda yazanı yapın, İşaretle düğmesine basın ve 2 saniye bekleyin.',
    'capture.scriptAgain': 'Baştan Başla',
    'capture.scriptDone': 'Adım listesi tamamlandı.',
    'capture.back': 'Önceki',
    'capture.skip': 'Atla',
    'capture.line.frontOn': 'Ön frene basın',
    'capture.line.frontOff': 'Ön freni bırakın',
    'capture.line.rearOn': 'Arka frene basın',
    'capture.line.rearOff': 'Arka freni bırakın',
    'capture.line.lightOn': 'Işığı açın',
    'capture.line.lightOff': 'Işığı kapatın',
    'capture.line.leftOn': 'Sol sinyali açın',
    'capture.line.leftOff': 'Sol sinyali kapatın',
    'capture.line.rightOn': 'Sağ sinyali açın',
    'capture.line.rightOff': 'Sağ sinyali kapatın',
    'capture.line.hornOn': 'Kornaya basın',
    'capture.line.hornOff': 'Kornayı bırakın',
    'capture.line.standDown': 'Yan ayağı indirin',
    'capture.line.standUp': 'Yan ayağı kaldırın',
    'capture.line.gearLow': 'Düşük vitese geçin',
    'capture.line.gearMid': 'Orta vitese geçin',
    'capture.line.gearHigh': 'Yüksek vitese geçin',
    'capture.line.reverseOn': 'Geri vitese geçin',
    'capture.line.reverseOff': 'Geri vitesten çıkın',

    // The recording that just ended
    'capture.result.stored': 'Kayıt saklandı: {duration}, {frames} çerçeve',
    'capture.result.short':
        'Kayıt çok erken sona erdi. Saklanan: {duration}, {frames} çerçeve',
    'capture.result.empty': 'Hiçbir şey alınmadı, bu yüzden bu kayıt boş.',
    'capture.emptyHelp':
        'Aracın açık ve kabloların bağlı olduğunu kontrol edin veya başka bir hız deneyin.',
    'capture.emptyHelpSpeed':
        'Adaptörü bilgisayardan çıkarın, sonra kabloları ve hızı kontrol edin. Araçta şimdi bir şey çalışmıyorsa aracı kapatıp açın.',

    // Stored recordings
    'capture.recordings': 'Bu cihazdaki kayıtlar',
    'capture.noRecordings': 'Henüz kayıt yok.',
    'capture.recordingFrom': '{date}, {time}',
    'capture.recordingDetails': '{duration}, {frames} çerçeve, {size}',
    'capture.megabytes': '{count} MB',
    'capture.space':
        'Kayıtların kapladığı yer: {used}. Yaklaşık {left} daha yer var.',
    'capture.spaceUnknown': 'Kayıtların kapladığı yer: {used}.',
    'capture.inOtherTab': 'Başka bir sekmede kaydediliyor',
    'capture.cutOff': 'Sonu eksik.',
    'capture.unfinished':
        '{date}, {time} tarihli kayıt yarıda kesildi. Şu saate kadarı saklandı: {end}.',
    'capture.unfinishedUsb':
        'USB CAN adaptörü hâlâ takılıysa şimdi bilgisayardan çıkarın. Revvia olmadan da CAN hattında etkin kalmış olabilir.',
    'capture.save': 'Dosyayı Kaydet',
    'capture.saveWith': 'Konumlarla Kaydet',
    'capture.saveWithout': 'Konumlar Olmadan Kaydet',
    'capture.positionsHelp':
        'Bu kayıtta GPS konumları var. Bunlar nerede yaşadığınızı gösterebilir.',
    'capture.saving': 'Dosya hazırlanıyor: %{percent}',
    'capture.saveFailed': 'Dosya hazırlanamadı.',
    'capture.saveIncomplete':
        'Dosya kaydedildi, ama tarayıcı tüm çerçeveleri okuyamadı. Kaç tanesinin eksik olduğu dosyada yazıyor.',
    'capture.showMarks': 'İşaretler ve Notlar',
    'capture.delete': 'Sil',
    'capture.deleteQuestion':
        'Bu kayıt bu cihazdan silinsin mi? Bu geri alınamaz. Kaydettiğiniz dosyalar kalır.',
    'capture.deleteDetails': '{date}, {time}, {duration}, {frames} çerçeve',
    'capture.deleteAll': 'Tüm Kayıtları Sil',
    'capture.deleteAllQuestion':
        'Bu kayıtların hepsi bu cihazdan silinsin mi? Bu geri alınamaz. Kaydedilen dosyalar kalır, hâlâ sürmekte olan bir kayıt da.',
    'capture.deleteAllDetails':
        'Kayıt sayısı: {count}. Dosya olarak kaydedilmemiş veya sonradan değiştirilmiş: {unsaved}.',
    'capture.deletingAll': 'Kayıtlar siliniyor',
    'capture.notExported': 'Bunu dosya olarak kaydetmediniz.',
    'capture.exportedPart': 'Bunu yalnızca konumlar olmadan kaydettiniz.',
    'capture.changedSinceExport':
        'Son değişiklikten sonra bunu dosya olarak kaydetmediniz.',
    'capture.private':
        'Dosyada aracın tüm mesajları, notlarınız ve belki ayarlar ile motor sürücüsünün yazılımı bulunur.',
};
