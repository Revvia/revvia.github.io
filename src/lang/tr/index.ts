import { html } from 'fudgel';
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
    'about.html': html`
        <p>
            Revvia, Votol motor sürücülerinin ayarlarını gösteren ve değiştiren,
            canlı verilerini de gösteren ücretsiz ve açık kaynaklı bir
            uygulamadır. Bu motor sürücüleri motosikletlerde, scooterlarda,
            go-kartlarda ve Sondors Metacycle gibi diğer elektrikli araçlarda
            bulunur. Değişiklikler, siz onları dosya olarak kaydedene veya motor
            sürücüsüne yazana kadar ekranda kalır. Yanlış ayarlar bir aracı
            tehlikeli hâle getirebilir veya ona zarar verebilir. Yüklenerek veya
            yüklenmeden kullanılabilir. Bir kez açıldıktan sonra çevrimdışı da
            çalışır.
        </p>
        <p>
            Bir öneriniz, hata bildiriminiz veya bu yazılımı daha iyi yapacak
            başka bir fikriniz mi var? Projenin
            <a href="https://github.com/Revvia/revvia.github.io/">GitHub</a>
            sayfasına gidin ve bir kayıt (issue) açın. Geliştiriciye doğrudan
            <a href="mailto:fidian@rumkin.com">e-posta ile</a> de
            ulaşabilirsiniz.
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
    'connect.bluetoothUnsupported':
        'Bu tarayıcıda Bluetooth yok. Android’de Chrome veya bilgisayarda Chrome ya da Edge kullanın.',
    'connect.cable': 'USB Kablosu',
    'connect.cableUnsupported':
        'Bu tarayıcı USB kablolarını kullanamaz. Android’de Chrome veya bilgisayarda Chrome ya da Edge kullanın.',
    'connect.choose':
        'Tarayıcı bir liste gösterirse oradan adaptörünüzü seçin.',
    'connect.general':
        'Motor sürücüsüne bir adaptör bağlayın, aracı açın ve seçim yapın. USB kablosu, kablonun türüne göre CAN hattı veya seri bağlantı soketi içindir. USB-C’li bir telefonda kablo için USB-C’den USB-A’ya (OTG) bir adaptör gerekir. Bluetooth adaptörü yalnızca motor sürücüsünün seri bağlantı soketine ulaşabildiğiniz araçlar içindir.',
    'connect.iphoneHtml': html`
        <p>
            iPhone veya iPad’de şu uygulamalardan biri Bluetooth ekleyebilir.
            Orada yalnızca Bluetooth adaptörleri çalışır, USB kablosu çalışmaz.
            Revvia’yı bu uygulamalarla henüz hiç kimse denemedi. Lütfen nasıl
            gittiğini
            <a href="https://github.com/Revvia/revvia.github.io/issues"
                >GitHub</a
            >
            üzerinden bildirin.
        </p>
        <ul>
            <li>
                <a href="https://apps.apple.com/us/app/id1492822055">Bluefy</a>,
                App Store’da ücretsiz, ayrı bir tarayıcı: Gizlilik politikası,
                cihaz kimliklerini, kullanım verilerini ve web sitelerinin alan
                adlarını toplamasına izin verir. Ayrı bir tarayıcı olduğu için
                yalnızca içinde açtıklarınızı görür.
            </li>
            <li>
                <a href="https://apps.apple.com/us/app/id6761301368">beacio</a>,
                App Store’da ücretsiz, Safari için bir uzantı: Hangi web
                sitelerinin Bluetooth kullandığını, IP adresiniz ve bir kimlikle
                birlikte geliştiricisine bildirir ve bunu kapatamazsınız. Ona
                her web sitesi için değil, yalnızca Revvia için izin verin.
            </li>
        </ul>
        <p>
            İkisi de başka şirketlerindir. Revvia’nın sakladıklarını okuyabilir
            ve gönderdiklerini değiştirebilirler. Bir tarayıcıda saklanan
            ayarlar ve sürüşler diğerinde yoktur. Ayar yazmadan önce ayarları
            okumayı deneyin.
        </p>
    `,
    'connect.metacycle':
        'Sondors Metacycle: siyah bant sarılı mavi USB kablosunu (CAN) kullanın. Mavi fişi telefonunuza veya bilgisayarınıza takılır. Eşya bölmesindeki port için kablolarına ikinci bir USB fişi gerekir, aşağıya bakın. Yaygın Bluetooth adaptörü o portta çalışmaz.',
    'connect.otherCable': 'Diğer USB Yöntemini Dene',
    'connect.otherCableHelp':
        'Tarayıcının USB kablolarını kullanmak için iki yolu vardır. Hangisinin çalıştığı kabloya ve cihaza bağlıdır.',
    'connect.show': 'Ayarları ve Canlı Verileri Göster',
    'connect.title': 'Bağlantı',
    'connect.wiring': 'Adaptörü nasıl bağlarım?',
    'connect.wiringBluetooth': 'Yaygın Bluetooth adaptörü neden çalışmaz',
    'connect.wiringGuides':
        'İki sayfa da Metacyclopedia sitesindedir (İngilizce). USB portunda CAN hattı vardır, yaygın Bluetooth adaptöründe ise yalnızca seri bağlantı vardır.',
    'connect.wiringCable': 'Mavi USB kablosu nasıl bağlanır',
    'connect.wiringHelp':
        'Bir kablo veya adaptör, motor sürücüsünün ya CAN hattına ya da seri bağlantı soketine uyar, ikisine birden değil. Bunların nerede olduğu araca bağlıdır, bu yüzden aracın bağlantı şemasına bakın. Bazen fiş uyar, bazen de bir kablo yapmanız gerekir.',
    'connect.wiringMetacycle':
        'USB portu, telefon şarj edebildiğiniz eşya bölmesindedir. Siyah bant sarılı kablonun mavi fişi oraya takılmaz. O fiş telefonunuza veya bilgisayarınıza takılır. Port için, USB-A fişli bir USB veri kablosundan alınan ikinci bir fiş gerekir: kablonun diğer ucunu kesin ve aşağıdaki kılavuzdaki gibi yalnızca iki veri telini mavi kabloya bağlayın. Kırmızı ve siyah telleri birbirinden ayrı ve yalıtılmış tutun. Bu ikinci fiş yalnızca Metacycle’ın USB portuna takılır; asla bir bilgisayara, telefona veya şarj cihazına takılmaz.',
    'connect.wiringPort':
        'Metacycle’ınızın USB portuna yalnızca iki tel gidiyorsa bu çalışamaz, çünkü onlar besleme içindir. Dört tel gerekir.',
    'connect.wiringSafety':
        'Önce aracı kapatın ve kabloları hiçbir yere takılı değilken yapın. Aracın diğer kablolarında ve fişlerinde tehlikeli bir voltaj vardır: 48 ile 96 V arası, dolu bataryada daha fazlası, araç kapalıyken de. Onlara dokunmayın ve onları sökmeyin.',
    'connect.wiringTitle': 'Sondors Metacycle',
    'connect.which': 'Hangi adaptöre sahibim?',
    'adapter.bluetooth': 'Bluetooth adaptörü',
    'adapter.bluetoothAlt': 'Fişli küçük kutu',
    'adapter.bluetoothHtml': html`
        <p>Kutusu siyah veya beyazdır. "Bluetooth Adaptörü" seçin.</p>
        <p>
            Motor sürücüsünün seri bağlantı soketine takılır ve CAN hattı
            yoktur. Bu yüzden Sondors Metacycle’ın USB portunda çalışmaz.
        </p>
    `,
    'adapter.can': 'USB-CAN kablosu',
    'adapter.canAlt': 'Siyah bantlı, kablolu mavi USB fişi',
    'adapter.canHtml': html`
        <p>
            Yarı saydam mavi, üzerinde siyah elektrik bandı var. "USB Kablosu"
            seçin.
        </p>
        <p>
            EM200-2SP ile doğrulandı. EM50-4, EM80GTSP (CAN’li), EM100SP,
            EM150-2SP, EM260SP, SV120 (CAN’li) ile çalışması beklenir.
        </p>
    `,
    'adapter.blue': 'Mavi USB-seri kablosu, bantsız',
    'adapter.blueAlt': 'Kablolu mavi USB fişi',
    'adapter.blueHtml': html`
        <p>
            Henüz desteklenmiyor, ama "USB Kablosu" seçeneğini deneyebilirsiniz.
            CAN hattı yoktur.
        </p>
        <p>
            EM25P, EM30SP, EM50SP LIN, EM50-4 (CAN’siz), EM50-6, EM80GTSP
            (CAN’siz), SV120 (CAN’siz) için.
        </p>
    `,
    'adapter.black': 'Siyah bantla kaplı eski kablo',
    'adapter.blackAlt': 'Siyah bantla kaplı, kablolu USB fişi',
    'adapter.blackHtml': html`
        <p>
            Henüz desteklenmiyor, ama "USB Kablosu" seçeneğini deneyebilirsiniz.
            CAN hattı olması beklenir.
        </p>
        <p>
            EM50 (EM50S), EM100 (EM100S), EM100-4P, EM150 (EM150SP), EM200
            (EM200SP) için.
        </p>
    `,

    // Install
    'installPwa.action': 'Yükle',
    'installPwa.message': 'Ana Ekrana Yükle',

    // Choosing a language
    'language.auto': 'Tarayıcıyla aynı ({name})',
    'language.failed':
        'Bu dil yüklenemedi. İnternet bağlantısını kontrol edin ve tekrar deneyin.',
    'language.helpHtml': html`
        <p>
            İngilizce dışındaki tüm diller makine yardımıyla çevrildi ve henüz
            ana dili bu olan biri tarafından kontrol edilmedi. Emin değilseniz
            İngilizce metinle karşılaştırın. Lütfen hataları
            <a href="https://github.com/Revvia/revvia.github.io/issues"
                >GitHub</a
            >
            üzerinden veya <a href="mailto:fidian@rumkin.com">geliştiriciye</a>
            bildirin.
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

    // Settings
    'settings.colors': 'Renkler',
    'settings.colors.dark': 'Koyu',
    'settings.colors.light': 'Açık',
    'settings.colors.system': 'Otomatik',
    'settings.colorsHelp':
        'Otomatik, telefona veya bilgisayara uyar. Açık renkler güneşte daha kolay okunur.',
    'settings.speed': 'Hız ve mesafe',
    'settings.speedHelp':
        'GPS hızı ve sürüşler için; km, m ve kg veya mil, fit ve pound ile.',
    'settings.temperature': 'Sıcaklık',
    'settings.temperatureHelp':
        'Canlı veriler, grafikler, sınırlar ve kaydedilen canlı veriler için. Ayar dosyaları, orijinal yazılımdaki gibi her zaman °C olarak kalır.',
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
    'updatePwa.waiting.writing':
        'Güncelleme, ayarlar motor sürücüsüne yazılana kadar bekler.',

    // Welcome page
    'welcome.accept': 'Bu Koşulları Kabul Ediyorum',
    'welcome.acceptUnsupported': 'Kabul Ediyorum, Bağlanmadan Devam Et',
    'welcome.moreHtml': html`
        <p>
            Revvia, Votol tarafından desteklenmez veya onaylanmaz. Lütfen hata
            bildirimlerini ve önerileri
            <a href="https://github.com/Revvia/revvia.github.io/"
                >GitHub sayfasına</a
            >
            veya <a href="mailto:fidian@rumkin.com">geliştiriciye</a> gönderin.
        </p>
    `,
    'welcome.summary':
        'Motosiklet, scooter veya go-kart gibi elektrikli aracınızdaki Votol motor sürücüsünün ayarlarını gösterir ve değiştirir. Canlı verileri de gösterir. Ayarları dosya olarak kaydedebilir veya motor sürücüsüne yazabilirsiniz. Siz istemeden ve onaylamadan asla hiçbir şey yazmaz. Yanlış ayarlar bir aracı tehlikeli hâle getirebilir veya ona zarar verebilir.',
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
        'Bu tarayıcı web sayfaları için USB ve Bluetooth sunmuyor, bu yüzden bir motor sürücüsüne bağlanamaz. Yine de bir ayar dosyası açabilir ve ayarların ne yaptığını okuyabilirsiniz. Bağlanmak için Android’de Chrome veya bilgisayarda Chrome ya da Edge kullanın.',
};
