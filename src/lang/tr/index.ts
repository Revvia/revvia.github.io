import type { LanguageData } from '../../i18n/languages';
import { trCapture } from './capture';
import { trController } from './controller';
import { trRide } from './ride';

export { terms } from './terms';

// The Turkish texts of en-us.ts, in the same order
export const strings: LanguageData = {
    ...trCapture,
    ...trController,
    ...trRide,

    // About page
    'about.build': 'Derleme: {date}, Node.js {node} ({system})',
    'about.changes': 'Bu sürümdeki değişiklikler',
    'about.copied': 'Sürüm kopyalandı',
    'about.copy': 'Sürümü Kopyala',
    'about.notCopied': 'Tarayıcı kopyalamaya izin vermiyor',
    'about.title': 'Hakkında',
    'about.version': 'Sürüm {version}',

    // Application-related and global strings
    'app.pageTitle': '{page} - Revvia',
    'app.subtitle': ' - Votol Motor Sürücüsü Ayarları ve Canlı Verileri',
    'app.title': 'Revvia',

    // Connection page
    'connect.bluetooth': 'Bluetooth Adaptörü',
    'connect.choose':
        'Tarayıcı bir liste gösterirse oradan adaptörünüzü seçin.',
    'connect.otherCable': 'Diğer USB Yöntemini Dene',
    'connect.show': 'Ayarları ve Canlı Verileri Göster',
    'connect.title': 'Bağlantı',
    'connect.wiring': 'Adaptörü nasıl bağlarım?',
    'connect.wiringBluetooth': 'Yaygın Bluetooth adaptörü neden çalışmaz',
    'connect.wiringPort':
        'Metacycle’ınızın USB portuna yalnızca iki tel gidiyorsa bu çalışamaz, çünkü onlar besleme içindir. Dört tel gerekir.',
    'connect.wiringTitle': 'Sondors Metacycle',
    'connect.which': 'Hangi adaptöre sahibim?',
    'adapter.bluetooth': 'Bluetooth adaptörü',
    'adapter.bluetoothAlt': 'Fişli küçük kutu',
    'adapter.canAlt': 'Siyah bantlı, kablolu mavi USB fişi',
    'adapter.blueAlt': 'Kablolu mavi USB fişi',
    'adapter.blackAlt': 'Siyah bantla kaplı, kablolu USB fişi',

    // Install
    'installPwa.action': 'Yükle',
    'installPwa.message': 'Ana Ekrana Yükle',

    // Choosing a language
    'language.auto': 'Tarayıcıyla aynı ({name})',
    'language.failed':
        'Bu dil yüklenemedi. İnternet bağlantısını kontrol edin ve tekrar deneyin.',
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

    // Settings
    'settings.colors': 'Renkler',
    'settings.colors.dark': 'Koyu',
    'settings.colors.light': 'Açık',
    'settings.colors.system': 'Otomatik',
    'settings.colorsHelp':
        'Otomatik, telefona veya bilgisayara uyar. Açık renkler güneşte daha kolay okunur.',
    'settings.speed': 'Hız ve mesafe',
    'settings.temperature': 'Sıcaklık',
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
    'updatePwa.waiting.recording': 'Güncelleme, kayıt sona erene kadar bekler.',

    // Welcome page
    'welcome.accept': 'Bu Koşulları Kabul Ediyorum',
    'welcome.acceptUnsupported': 'Kabul Ediyorum, Bağlanmadan Devam Et',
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
};
