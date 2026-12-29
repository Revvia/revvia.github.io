import { html } from 'fudgel';
import type { LanguageData } from '../../i18n/languages';

// The Turkish texts of en-us-capture.ts, in the same order
export const trCapture: LanguageData = {
    'capture.title': 'CAN Kaydı',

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
    'capture.bitRateHelp': '250 ile başlayın.',
    'capture.safetyHtml': html`
        <p>
            ⚠ Sürüş sırasında adaptörü asla takmayın veya sıfırlamayın.
            Sonlandırma direncini (120 ohm) kapatın.
        </p>
    `,

    // Recording
    'capture.start': 'Kaydı Başlat',
    'capture.stop': 'Kaydı Durdur',
    'capture.connecting': 'Adaptöre bağlanıyor',
    'capture.connectingHelp':
        'Listeden adaptörünüzü seçin. Telefon eşleştirme izni isterse izin verin.',
    'capture.question': 'Bu adaptör aracın iletişimini bozabilir',
    'capture.questionHtml': html`
        <p>
            Diğer cihazların mesajlarını onaylar. Yanlış bir hızda CAN
            hattındaki iletişimi bozar: Aracın bazı parçaları hata bildirebilir
            veya araç kapatılıp açılana kadar çalışmayabilir. Kötü bir adaptör
            bunu doğru hızda da yapabilir.
        </p>
        <p>
            Araç bir hata gösterirse kaydı durdurun, adaptörü bilgisayardan
            çıkarın ve aracı kapatıp açın. Bu sayfa çökerse veya yeniden
            yüklenirse ya da adaptör artık yanıt vermezse de adaptörü çıkarın.
            Revvia olmadan da etkin kalabilir.
        </p>
        <p>Henüz etkin değil. Emin değilseniz iptal edin.</p>
    `,
    'capture.questionParked':
        'Araç park hâlinde ve kayıt sırasında park hâlinde kalacak.',
    'capture.questionSpeed':
        'Araştırdım: Bu aracın CAN hattının hızı {count} kbit/s.',
    'capture.questionAgree': 'Bu Adaptörle Kaydet',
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
    'capture.missingUnknown': '{count}, belki daha fazla',
    'capture.neverReceived':
        'Hiçbir şey alınmıyor. Araç açık mı? CAN H ve CAN L bağlı mı, yer değiştirmemiş mi? Bunların hepsi doğruysa başka bir hız deneyin.',
    'capture.neverReceivedSpeed':
        'Hiçbir şey alınmıyor. Araç kapalıyken bu normaldir. Araç açıksa şimdi durdurun ve adaptörü bilgisayardan çıkarın: Hız muhtemelen yanlış ve adaptör CAN hattındaki iletişimi bozuyor. Başka hızlar denemeyin. Önce CAN H ve CAN L’yi kontrol edin.',
    'capture.nothingNow':
        'Şu anda hiçbir şey alınmıyor. Araç açıksa durdurun, araç park hâlindeyken adaptörü tekrar takın ve yeni bir kayıt başlatın.',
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

    // Guided steps
    'capture.steps': 'Yönlendirmeli adımlar',
    'capture.step.quiet': 'Sessiz dakika',
    'capture.stepHelp.quiet':
        'Revvia’nın motor sürücüsüyle bağlantısını kesin. Aracı açık ve park hâlinde bırakın ve bir dakika boyunca hiçbir şeye dokunmayın.',
    'capture.step.actions': 'Fren, mod ve batarya',
    'capture.stepHelp.actions':
        'Tek tek: Tam o anda onun düğmesine basın, sonra birkaç saniye bekleyin. Freni bir süre basılı tutun. Batarya seviyesini nota yazın.',
    'capture.quickMark.brake': 'Fren',
    'capture.quickMark.mode': 'Mod değişti',
    'capture.quickMark.battery': 'Batarya seviyesi',
    'capture.step.settings': 'Ayarları oku',
    'capture.stepHelp.settings':
        'Ayarları tekrar okur. Motor sürücüsünün kendi adaptörüyle bağlı olmasını gerektirir.',
    'capture.step.live': 'Canlı veriler',
    'capture.stepHelp.live':
        'Bilinen değerleri karşılaştırmak için bir dakika boyunca canlı verileri okur. Motor sürücüsünün kendi adaptörüyle bağlı olmasını gerektirir.',
    'capture.step.program': 'Başka bir program',
    'capture.stepHelp.program':
        'Motor sürücüsüne yazılım yükleme gibi. Hemen öncesinde başlatın ve iş bitince sonlandırın.',
    'capture.stepStartButton': 'Başlat',
    'capture.stepEndButton': 'Bitir',
    'capture.stepRunning': 'Sürüyor',
    'capture.stepLeft': 'Kalan saniye: {count}',
    'capture.stepConnect': 'Motor Sürücüsünü Bağla',
    'capture.stepDisconnect': 'Motor Sürücüsünün Bağlantısını Kes',
    'capture.notQuiet':
        'Motor sürücüsü bağlı, bu yüzden hat sessiz değil. Önce bağlantısını kesin.',

    // The recording that just ended
    'capture.result.stored': 'Kayıt saklandı: {duration}, {frames} çerçeve',
    'capture.result.short':
        'Kayıt çok erken sona erdi. Saklanan: {duration}, {frames} çerçeve',
    'capture.result.empty': 'Hiçbir şey alınmadı, bu yüzden bu kayıt boş.',
    'capture.emptyHelp':
        'Aracın açık ve kabloların bağlı olduğunu kontrol edin veya başka bir hız deneyin.',
    'capture.emptyHelpSpeed':
        'Adaptörü bilgisayardan çıkarın, sonra kabloları ve aracın açık olduğunu kontrol edin. Bu adaptörle başka hızlar denemeyin: Yanlış bir hız CAN hattındaki iletişimi bozar. Araçta şimdi bir şey çalışmıyorsa aracı kapatıp açın.',
    'capture.notesFirst':
        'Aşağıya her işarette ne olduğunu yazın, sonra dosyayı kaydedin.',
    'capture.share':
        'Yardımcı olmak için dosyayı kaydedin ve geliştiriciye gönderin (Hakkında sayfasına bakın).',
    'capture.another': 'Başka bir kayıt',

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
    'capture.keep': 'Sakla',
    'capture.save': 'Dosyayı Kaydet',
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
    'capture.changedSinceExport':
        'Son değişiklikten sonra bunu dosya olarak kaydetmediniz.',

    // Help
    'capture.private':
        'Bir dosyayı paylaşmadan önce: Dosyada aracın tüm mesajları, notlarınız, belki ayarlar ve bir yazılım yükleme kaydedildiyse o yazılım bulunur.',
};
