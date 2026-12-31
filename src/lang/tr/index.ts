import { html } from 'fudgel';
import type { LanguageData } from '../../i18n/languages';
import { trAdapter } from './adapter';
import { trCapture } from './capture';
import { trController } from './controller';
import { trRide } from './ride';

export { terms } from './terms';

// The Turkish texts of en-us.ts, in the same order
export const strings: LanguageData = {
    ...trAdapter,
    ...trCapture,
    ...trController,
    ...trRide,

    // About page
    'about.build': 'Derleme: {date}, Node.js {node} ({system})',
    'about.changes': 'Bu sürümdeki değişiklikler',
    'about.copied': 'Sürüm kopyalandı',
    'about.copy': 'Sürümü Kopyala',
    'about.html': html`
        <p>
            Votol motor sürücüleri için ücretsiz, açık kaynaklı uygulama. Bir
            kez yüklendikten sonra çevrimdışı çalışır. Yanlış ayarlar bir aracı
            tehlikeli hâle getirebilir veya ona zarar verebilir.
        </p>
        <p>
            Öneriler ve hata bildirimleri:
            <a href="https://github.com/Revvia/revvia.github.io/">GitHub</a>
            veya <a href="mailto:fidian@rumkin.com">geliştiriciye e-posta</a>.
        </p>
    `,
    'about.notCopied': 'Tarayıcı kopyalamaya izin vermiyor',
    'about.title': 'Hakkında',
    'about.version': 'Sürüm {version}',

    // Application-related and global strings
    'app.pageTitle': '{page} - Revvia',
    'app.subtitle': ' - Votol Motor Sürücüsü Ayarları ve Canlı Verileri',
    'app.title': 'Revvia',

    // Connection page
    'connect.bluetooth': 'Bluetooth Adaptörü',
    'connect.bluetoothUnsupported': 'Bu tarayıcıda Bluetooth yok.',
    'connect.cable': 'USB Adaptörü',
    'connect.cableUnsupported': 'Bu tarayıcı USB adaptörlerini kullanamaz.',
    'connect.choose': 'Listeden adaptörünüzü seçin.',
    'connect.iphone':
        'Ek bir uygulama, iPhone veya iPad’e Bluetooth ekleyebilir. Bu uygulama Revvia’nın gönderdiklerini okuyabilir ve değiştirebilir.',
    'connect.otherCable': 'Diğer USB Yöntemini Dene',
    'connect.show': 'Ayarları ve Canlı Verileri Göster',
    'connect.title': 'Bağlantı',

    // Install
    'installPwa.action': 'Yükle',
    'installPwa.message': 'Ana Ekrana Yükle',

    // Choosing a language
    'language.auto': 'Tarayıcıyla aynı ({name})',
    'language.failed':
        'Bu dil yüklenemedi. İnternet bağlantısını kontrol edin ve tekrar deneyin.',
    'language.helpHtml': html`
        <p>
            İngilizce dışındaki tüm diller makine tarafından çevrildi ve ana
            dili bu olan biri tarafından kontrol edilmedi. Emin değilseniz
            İngilizce metinle karşılaştırın. Lütfen hataları
            <a href="https://github.com/Revvia/revvia.github.io/issues"
                >GitHub</a
            >
            üzerinden veya
            <a href="mailto:fidian@rumkin.com">geliştiriciye</a> bildirin.
        </p>
    `,
    'language.loading': 'Dil yükleniyor ...',
    'language.title': 'Dil',

    // Menu - Navigation between pages
    'menu.about': 'Hakkında',
    'menu.capture': 'CAN Kaydı',
    'menu.connect': 'Bağlantı',
    'menu.controller': 'Motor Sürücüsü',
    'menu.ride': 'Sürüş',
    'menu.settings': 'Uygulama Ayarları',
    'menu.title': 'Menü',
    'settings.afterWriting': 'Ayarlar yazıldıktan sonra',
    'settings.afterWriting.ask': 'Kararı bana bırak',
    'settings.afterWriting.restart': 'Yeniden başlat ve kontrol et',
    'settings.afterWritingHelp':
        'Yeniden başlatma, motor sürücüsünün ayarları koruyup korumadığını gösterir. Bazı yazmalardan sonra aracı her zaman kendiniz kapatıp açmanız gerekir.',

    // Settings
    'settings.colors': 'Renkler',
    'settings.colors.dark': 'Koyu',
    'settings.colors.light': 'Açık',
    'settings.colors.system': 'Otomatik',
    'settings.restartProof': 'Yeniden başlatma kanıtı iste',
    'settings.restartProofHelp':
        'Bazı motor sürücüleri yeniden başladıklarını hiç göstermez. Bu kapalıyken, motor sürücüsü ayarları belki saklamamış olsa bile, ayarların uyuşması yeterlidir.',
    'settings.speed': 'Hız ve mesafe',
    'settings.temperature': 'Sıcaklık',
    'settings.temperatureHelp': 'Ayar dosyaları her zaman °C kullanır.',
    'settings.title': 'Uygulama Ayarları',

    // Services
    'service.wakeLock.released': 'Ekranın kapanmasına izin veriliyor',
    'service.wakeLock.obtained': 'Ekran açık tutuluyor',

    // Update
    'updatePwa.message': 'Güncelleme Var!',
    'updatePwa.reload': 'Şimdi Yeniden Yükle',
    'updatePwa.skip': 'Sonraki Açılışta',
    'updatePwa.waiting.edits':
        'Güncelleme, değiştirilmiş ayar kalmayana kadar bekler.',
    'updatePwa.waiting.firmware':
        'Güncelleme, motor sürücüsünün yazılımı yüklenene kadar bekler.',
    'updatePwa.waiting.installing':
        'Güncelleme, adaptör yazılımı yüklenene kadar bekler.',
    'updatePwa.waiting.recording': 'Güncelleme, kayıt sona erene kadar bekler.',
    'updatePwa.waiting.writing': 'Güncelleme, ayarlar yazılana kadar bekler.',

    // Welcome page
    'welcome.accept': 'Bu Koşulları Kabul Ediyorum',
    'welcome.acceptUnsupported': 'Kabul Ediyorum, Bağlanmadan Devam Et',
    'welcome.moreHtml': html`
        <p>Revvia, Votol tarafından desteklenmez veya onaylanmaz.</p>
    `,
    'welcome.summary':
        'Votol motor sürücülerinin canlı verileri ve ayarları. Siz onaylamadıkça motor sürücüsüne hiçbir şey yazılmaz. Yanlış ayarlar bir aracı tehlikeli hâle getirebilir veya ona zarar verebilir.',
    'welcome.terms': 'Kullanım koşulları',
    // Above the terms
    'welcome.termsEnglish':
        'Kullanım koşulları şimdilik yalnızca İngilizce olarak mevcuttur.',
    'welcome.termsOriginal': 'Bu, geçerli olan İngilizce metindir.',
    'welcome.termsShowEnglish': 'İngilizce Koşulları Göster',
    'welcome.termsShowTranslation': 'Çeviriyi Göster',
    'welcome.termsTranslated':
        'Bu, makine yardımıyla yapılmış bir çeviridir. İngilizce metinden farklıysa İngilizce metin geçerlidir.',
    'welcome.title': 'Revvia’ya Hoş Geldiniz',
    'welcome.unsupported':
        'Bu tarayıcı bir motor sürücüsüne bağlanamaz. Bilgisayarda Chrome veya Edge ya da Android’de Chrome kullanın. Yine de burada bir ayar dosyası açabilirsiniz.',
};
