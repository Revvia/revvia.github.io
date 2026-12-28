import type { LanguageData } from '../../i18n/languages';

// The Turkish texts of en-us-capture.ts, in the same order
export const trCapture: LanguageData = {
    'capture.title': 'CAN Kaydı',

    // Choices
    'capture.adapter': 'Adaptör',
    'capture.source.bluetooth': 'Bluetooth CAN Adaptörü',
    'capture.source.usb': 'candleLight Yazılımlı USB CAN Adaptörü',
    'capture.source.usbSerial': 'Seri Port Olarak USB CAN Adaptörü',
    'capture.bitRate': 'CAN hattının hızı',
    'capture.kbit': '{count} kbit/s',

    // Recording
    'capture.start': 'Kaydı Başlat',
    'capture.stop': 'Kaydı Durdur',
    'capture.connecting': 'Adaptöre bağlanıyor',
    'capture.question': 'Bu adaptör yalnızca dinlemekle kalmıyor',
    'capture.questionParked':
        'Araç park hâlinde ve kayıt sırasında park hâlinde kalacak.',
    'capture.questionSpeed':
        'Bu aracın CAN hattı için doğru hız {count} kbit/s.',
    'capture.questionAgree': 'Bu Adaptörle Kaydet',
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
    'capture.busErrors':
        'Yalnızca hatalar alınıyor. Hız muhtemelen yanlış. Durdurun ve başka bir hız deneyin.',
    'capture.warning.damaged':
        'Adaptörün bazı mesajları okunamadı, bu yüzden eksik çerçeveler olabilir.',

    // Marks
    'capture.mark': 'İşaretle',
    'capture.markKey': 'Alt+M',
    'capture.marks': 'İşaretler',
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
    'capture.step.actions': 'Fren, mod ve batarya',
    'capture.quickMark.brake': 'Fren',
    'capture.quickMark.mode': 'Mod değişti',
    'capture.quickMark.battery': 'Batarya seviyesi',
    'capture.step.settings': 'Ayarları oku',
    'capture.step.live': 'Canlı veriler',
    'capture.step.program': 'Başka bir program',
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
    'capture.notesFirst':
        'Aşağıya her işarette ne olduğunu yazın, sonra dosyayı kaydedin.',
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
    'capture.unfinishedUsb':
        'USB CAN adaptörü hâlâ takılıysa şimdi bilgisayardan çıkarın. Revvia olmadan da CAN hattında etkin kalmış olabilir.',
    'capture.keep': 'Sakla',
    'capture.save': 'Dosyayı Kaydet',
    'capture.saving': 'Dosya hazırlanıyor: %{percent}',
    'capture.saveFailed': 'Dosya hazırlanamadı.',
    'capture.showMarks': 'İşaretler ve Notlar',
    'capture.delete': 'Sil',
    'capture.deleteQuestion':
        'Bu kayıt bu cihazdan silinsin mi? Bu geri alınamaz. Kaydettiğiniz dosyalar kalır.',
    'capture.deleteDetails': '{date}, {time}, {duration}, {frames} çerçeve',
    'capture.notExported': 'Bunu dosya olarak kaydetmediniz.',
    'capture.changedSinceExport':
        'Son değişiklikten sonra bunu dosya olarak kaydetmediniz.',

    // Help
};
