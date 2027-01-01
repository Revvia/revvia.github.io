import type { LanguageData } from '../../i18n/languages';

// The Turkish texts of en-us-adapter.ts, in the same order
export const trAdapter: LanguageData = {
    'install.title': 'Adaptör Yazılımını Yükle',
    'install.about': 'Bluetooth CAN Adaptörü Hakkında',
    'install.board':
        'Yalnızca M5Stack AtomS3-Lite için. Revvia diğer kartların çoğunu reddeder, ama hepsini tanıyamaz.',
    'install.warning':
        'Yalnızca USB-C’yi bağlayın, başka hiçbir şey bağlamayın. Adaptörü asla aynı anda araca da bağlamayın.',
    'install.replaces':
        'Bu, adaptördeki programın yerine yenisini koyar. Adaptörde Revvia’nın yüklediği, çalışan bir yazılım varsa telefonlar ve bilgisayarlar eşleştirilmiş kalır. Aksi halde adaptör onları unutur; yüklemeden sonraki adımlar nasıl yeniden eşleştireceğinizi söyler.',
    'install.unsupported':
        'Bu tarayıcı adaptör yazılımı yükleyemez. Bilgisayarda Chrome veya Edge kullanın.',
    'install.before': 'Yüklemeden Önce',
    'install.picture':
        'CAN tabanına takılı adaptör. Daire, yandaki küçük düğmeyi gösterir.',
    'install.step.unplug':
        'Adaptörü bağlı olduğu her şeyden çıkarın, araçtan da. Buna benzer diğer kartları bu bilgisayardan çıkarın, çünkü yanlış kartın üzerine yazılabilir.',
    'install.step.plug':
        'Adaptörü bu bilgisayara, üzerinde değişiklik yapılmamış bir USB-C kablosuyla bağlayın. Araç için yaptığınız kabloyu asla kullanmayın. Bazı kablolar yalnızca şarj edebilir ve işe yaramaz.',
    'install.step.hold':
        'Yandaki küçük düğmeyi yaklaşık 2 saniye, yeşil ışık yanana kadar basılı tutun. Sonra bırakın. Işık tekrar söner.',
    'install.step.choose':
        '"Yükle" düğmesine basın ve listeden adaptörü seçin. Adı genellikle "USB JTAG/serial debug unit" olur.',
    'install.start': 'Yükle',
    'install.again': 'Tekrar Yükle',
    'install.cancelled':
        'Hiçbir şey seçilmedi. Liste boşsa veri taşıyabilen başka bir USB-C kablosu veya başka bir USB portu kullanın. Sonra yandaki düğmeyi yeşil ışık yanana kadar tekrar basılı tutun.',
    'install.keepConnected': 'Adaptörü çıkarmayın ve bu sayfayı açık bırakın.',
    'install.state.loading': 'Yazılım dosyası alınıyor ve kontrol ediliyor',
    'install.state.connecting': 'Adaptöre bağlanıyor',
    'install.state.checking': 'Doğru kart olup olmadığı kontrol ediliyor',
    'install.state.writing': 'Yükleniyor',
    'install.state.verifying': 'Yüklenen yazılım karşılaştırılıyor',
    'install.state.restarting': 'Adaptör yeniden başlatılıyor',
    'install.state.done':
        'Yazılım adaptörde ve kontrol etmek için geri okundu.',
    'install.done': 'Yüklendi',
    'install.after.press':
        'Yandaki küçük düğmeye bir kez, kısaca basın. Bu, yeni yazılımı başlatır. O zamana kadar ışık yanmayabilir.',
    'install.after.base':
        'USB-C fişini çıkarın. Adaptör CAN tabanına takılı değilse takın. Sonra USB-C’yi tekrar bağlayın.',
    'install.after.light':
        'Işık mavi renkte yavaşça parlayıp sönüyorsa adaptör çalışıyor. Işık hiç yanmıyorsa yazılımı tekrar yükleyin. Uzun süre yanan ve arada kısaca sönen kırmızı ışık, CAN donanımının başlamadığı anlamına gelir. O zaman adaptörü araca bağlamayın.',
    'install.after.pair':
        'Bluetooth için her telefonu veya bilgisayarı sırayla, tek tek eşleştirin. Cihaz daha önce eşleştirildiyse önce onun Bluetooth ayarlarından "Revvia CAN Bridge" cihazını kaldırın. O cihazda "CAN Kaydı" sayfasını açın ve "Bluetooth CAN Adaptörü" seçeneğini seçin. Sonra adaptörün üstündeki büyük düğmeyi, camgöbeği renkte yanıp sönene kadar 3 saniye basılı tutun ve bırakın. 60 saniye içinde "Kaydı Başlat" düğmesine basın ve eşleştirmeye izin verin.',
    'install.after.paired':
        'Daha önce eşleştirilmiş telefonlar ve bilgisayarlar hâlâ eşleştirilmiş durumda. Artık bir Votol motor sürücüsünün ayarlarını da okuyup yazabilirler. Yeni bir cihazı eşleştirmek için üstteki büyük düğmeyi, camgöbeği renkte yanıp sönene kadar 3 saniye basılı tutun, bırakın ve 60 saniye içinde bağlanın. Adaptörün hepsini unutması için üstteki büyük düğmeyi, beyaz yanana kadar 10 saniye basılı tutun.',
    'install.after.use':
        'Kayıt yapmak için "CAN Kaydı" sayfasında kullanın. Bir Votol motor sürücüsünün ayarları için "Bağlantı" sayfasında "Bluetooth Adaptörü" veya "USB Adaptörü" düğmesine basın. Aynı anda hem kayıt yapıp hem ayarlarla çalışamaz.',

    'problem.firmwareDamaged':
        'Yazılım dosyası Revvia’nın bu sürümüne uymuyor, bu yüzden hiçbir şey yüklenmedi. Revvia bir güncelleme sunarsa onu yükleyin. Sonra tekrar deneyin.',
    'problem.firmwareMissing':
        'Yazılım dosyası alınamadı, bu yüzden hiçbir şey yüklenmedi. İnternet bağlantısını kontrol edin. Revvia bir güncelleme sunarsa onu yükleyin. Sonra tekrar deneyin.',
    'problem.installConnect':
        'Adaptör yanıt vermiyor. Bu deneme adaptörde hiçbir şeyi değiştirmedi. Adaptörü çıkarın, tekrar takın, yandaki düğmeyi yeşil ışık yanana kadar basılı tutun ve tekrar deneyin.',
    'problem.installIncomplete':
        'Yükleme tamamlanmadı, bu yüzden adaptör şu anda çalışmıyor. Bu onarılabilir: Adaptörü çıkarın, tekrar takın, yandaki düğmeyi yeşil ışık yanana kadar basılı tutun ve yazılımı tekrar yükleyin.',
    'problem.installForSettings':
        'Adaptör ayarlar için bağlı. Yüklemeden önce "Bağlantı" sayfasında bağlantısını kesin.',
    'problem.installInUse':
        'Adaptör açılamadı, bu yüzden adaptörde hiçbir şey değiştirilmedi. Onu kullanan diğer programları ve sekmeleri kapatın. Sonra adaptörü çıkarın, tekrar takın ve bir dakika bekleyin. Linux için "Nasıl başlarım?" bölümüne bakın.',
    'problem.installOtherBoard':
        'Bu, bir M5Stack AtomS3-Lite gibi görünmüyor veya kilitli. Kartta hiçbir şey değiştirilmedi. Doğru kart buysa çıkarın ve tekrar deneyin. Değilse kendi programını başlatmak için çıkarıp tekrar takın.',
    'problem.installOtherDevice':
        'Bu başka bir cihaz, bu yüzden cihazda hiçbir şey değiştirilmedi. Listeden adaptörü seçin.',
    'problem.installRecording':
        'Bir kayıt sürüyor. Yüklemeden önce kaydı durdurun.',
};
