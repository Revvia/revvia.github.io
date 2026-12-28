import { html } from 'fudgel';
import type { LanguageData } from '../../i18n/languages';

// The Turkish texts of en-us-capture.ts, in the same order
export const trCapture: LanguageData = {
    'capture.title': 'CAN Kaydı',
    'capture.intro':
        'Ne anlama geldiklerini bulmak için aracın CAN hattındaki mesajları bir dosyaya kaydeder. Bunun için dinleme yapan ikinci bir adaptör gerekir. Motor sürücüsü aynı anda kendi kablosuyla bağlı olabilir, ama olması gerekmez.',
    'capture.notReport':
        'Revvia ile ilgili sorunlar için bunun yerine motor sürücüsü sayfasının Dosya sekmesindeki sorun raporunu kullanın.',

    // Choices
    'capture.adapter': 'Adaptör',
    'capture.source.bluetooth': 'Bluetooth CAN Adaptörü',
    'capture.source.usb': 'candleLight Yazılımlı USB CAN Adaptörü',
    'capture.source.usbSerial': 'Seri Port Olarak USB CAN Adaptörü',
    'capture.sourceHelp.bluetooth':
        'Revvia Adapter yazılımlı, "BLE Adapter" adlı ev yapımı adaptör. İlk seferde büyük düğmesini, camgöbeği renkte yanıp sönene kadar 3 saniye basılı tutun. Sonra 60 saniye içinde başlatın ve eşleştirmeye izin verin. Seri bağlantı soketi için olan yaygın Bluetooth adaptörü burada çalışmaz.',
    'capture.sourceHelp.usb':
        'Bilgisayara takılı, candleLight yazılımlı (gs_usb) bir adaptör. Sizinki tarayıcının gösterdiği listede yoksa listeyi kapatın ve seri port olan seçeneği seçin. Motor sürücüsü için olan mavi USB kablosu burada çalışmaz.',
    'capture.sourceHelp.usbSerial':
        'Bilgisayarda seri port olarak görünen bir CANable 2. Sık sık birlikte satıldığı yazılım yalnızca dinlemekle kalmaz. Başkalarının mesajlarını onaylar. Sizinkinde bu yazılım varsa Revvia başlamadan önce size sorar. CANable 2.5 yazılımıyla yalnızca dinler. Aşağıdaki "CANable 2 için yazılım" bölümüne bakın. Sizinki tarayıcının gösterdiği listede yoksa listeyi kapatın ve candleLight olan seçeneği seçin. Motor sürücüsü için olan mavi USB kablosu burada çalışmaz.',
    'capture.unsupported.bluetooth':
        'Bu tarayıcıda Bluetooth yok. Android’de Chrome veya bilgisayarda Chrome ya da Edge kullanın.',
    'capture.unsupported.usb':
        'Bu tarayıcı USB cihazlarını kullanamaz. Bilgisayarda Chrome veya Edge kullanın.',
    'capture.unsupported.usbSerial':
        'Bu tarayıcı seri portları kullanamaz. Bilgisayarda Chrome veya Edge kullanın.',
    'capture.bitRate': 'CAN hattının hızı',
    'capture.kbit': '{count} kbit/s',
    'capture.bitRateHelp':
        '250 ile başlayın. Örneğin Sondors Metacycle sahipleri 250 bildiriyor.',
    'capture.safety': 'Bağlamadan önce',
    'capture.safetyHtml': html`
        <ul>
            <li>
                Adaptörü yalnızca araç park hâlindeyken bağlayın. Sürüş
                sırasında asla takmayın veya sıfırlamayın.
            </li>
            <li>
                Adaptörün sonlandırma direncini kapatın (120 ohm, çoğunlukla
                küçük bir anahtar veya köprü). Aracın kendi direnci vardır.
            </li>
            <li>
                Revvia adaptörle CAN hattına asla mesaj göndermez. Adaptör
                yalnızca dinler, tek bir istisna vardır: sık sık birlikte
                satıldığı yazılımı kullanan bir CANable 2, başkalarının
                mesajlarını da onaylar. Revvia bunu fark eder ve önce size
                sorar. Bluetooth adaptörü yalnızca dinleme modunda olduğunu
                onaylar, aksi hâlde Revvia başlamaz. Seri port olan diğer USB
                adaptörlerinin de bunu bildirmesi gerekir, ama Revvia onların
                donanımını kontrol edemez. candleLight yazılımlı bir adaptöre
                her zaman yalnızca dinlemesi söylenir, ama o bunu yaptığını
                onaylayamaz.
            </li>
        </ul>
    `,

    // Recording
    'capture.start': 'Kaydı Başlat',
    'capture.stop': 'Kaydı Durdur',
    'capture.connecting': 'Adaptöre bağlanıyor',
    'capture.connectingHelp':
        'Tarayıcı bir liste gösterirse oradan adaptörünüzü seçin. Telefon eşleştirme izni isterse izin verin.',
    'capture.question': 'Bu adaptör yalnızca dinlemekle kalmıyor',
    'capture.questionHtml': html`
        <p>
            Bu adaptörün yazılımı, "yalnızca dinle" komutunu yok sayıyor. CAN
            hattındaki her cihaz gibi oradaki mesajları onaylıyor. Kendisi mesaj
            göndermez, Revvia da onunla mesaj göndermez.
        </p>
        <p>
            Yanlış bir hızda aracın CAN hattındaki iletişimi bozar. O zaman
            aracın parçaları hata bildirebilir veya araç kapatılıp açılana kadar
            çalışmayı durdurabilir. Adaptörün saati çok hassas değildir, bu
            yüzden doğru hızda da mesajları bozabilir. Kötü bir adaptörle bu
            tekrar tekrar olabilir.
        </p>
        <p>
            Araç bir hata gösterirse kaydı durdurun, adaptörü bilgisayardan
            çıkarın ve aracı kapatıp açın. Bu sayfa çökerse veya yeniden
            yüklenirse ya da adaptör artık yanıt vermezse adaptörü o zaman da
            çıkarın. Adaptör, Revvia olmadan da CAN hattında etkin kalabilir.
        </p>
        <p>
            Adaptör henüz CAN hattında etkin değil. Emin değilseniz iptal edin.
            Başka bir yazılımla yalnızca dinler. Bu isteğe bağlıdır, bu
            sayfadaki "CANable 2 için yazılım" bölümüne bakın.
        </p>
    `,
    'capture.questionParked':
        'Araç park hâlinde ve kayıt sırasında park hâlinde kalacak.',
    'capture.questionSpeed':
        'Bu aracın CAN hattı için doğru hız {count} kbit/s.',
    'capture.questionAgree': 'Bu Adaptörle Kaydet',
    'capture.stopping':
        'Son çerçeveler adaptörden alınıyor ve saklanıyor. Bu birkaç saniye sürebilir.',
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
        'Hiçbir şey alınmıyor. Araç açık mı? CAN H ve CAN L bağlı mı, yer değiştirmemiş mi? Bunlar doğruysa başka bir hız deneyin.',
    'capture.neverReceivedSpeed':
        'Hiçbir şey alınmıyor. Araç henüz kapalıyken bu normaldir. Araç açıksa ve hâlâ hiçbir şey gelmiyorsa kaydı şimdi durdurun ve adaptörü bilgisayardan çıkarın. Hız muhtemelen yanlış ve bu durumda bu adaptör CAN hattındaki iletişimi bozar. Bunu bildiremez. Onunla başka hızlar denemeyin. Başka bir kayıttan önce CAN H ve CAN L’nin bağlı olduğunu ve yer değiştirmediğini kontrol edin.',
    'capture.nothingNow':
        'Şu anda hiçbir şey alınmıyor. Araç hâlâ açık mı? Açıksa kaydı durdurun, araç park hâlindeyken adaptörü çıkarıp tekrar takın ve yeni bir kayıt başlatın.',
    'capture.busErrors':
        'Yalnızca hatalar alınıyor. Hız muhtemelen yanlış. Durdurun ve başka bir hız deneyin.',
    'capture.interrupted':
        'Adaptörün bağlantısı kesildi. Yeniden bağlanmaya çalışılıyor. Yaklaşın ve adaptörün elektrik aldığını kontrol edin.',
    'capture.lowSpace':
        'Bu cihazda az yer kaldı. Cihaz dolduğunda kayıt sona erer.',
    'capture.warning.lost':
        'Adaptör veya bağlantı çok yavaş olduğu için bu kayıtta eksik çerçeveler var.',
    'capture.warning.lostUnknown':
        'Bu kayıtta eksik çerçeveler var ve kaç tane olduğu bilinmiyor.',
    'capture.warning.damaged':
        'Adaptörün bazı mesajları okunamadı, bu yüzden eksik çerçeveler olabilir.',
    'capture.warning.interrupted':
        'Adaptörle bağlantı bir süre kesildi, bu yüzden eksik çerçeveler olabilir.',
    'capture.warning.background':
        'Bu sayfa bir süre arka plandaydı, bu yüzden eksik çerçeveler olabilir. Kayıt sırasında sayfayı açık tutun.',

    // Marks
    'capture.mark': 'İşaretle',
    'capture.markKey': 'Alt+M',
    'capture.marks': 'İşaretler',
    'capture.marksHelp':
        'Bir şey olduğu anda, örneğin frene bastığınızda, İşaretle düğmesine basın. Ne olduğunu sonra yazabilirsiniz.',
    'capture.markSet': 'İşaret {mark}, saat {time}',
    'capture.markTitle': 'İşaret {mark}',
    'capture.markTime': '{time} (başlangıçtan {passed} sonra)',
    'capture.markNote': 'İşaret {mark} için not',
    'capture.noMarks': 'Henüz işaret yok.',
    'capture.notePlaceholder': 'Ne oldu?',
    'capture.undo': 'Geri Al',
    'capture.undoMark': 'İşareti geri al: {mark}',
    'capture.undone': 'Geri alındı',
    'capture.restore': 'Geri Getir',
    'capture.restoreMark': 'İşareti geri getir: {mark}',

    // Guided steps
    'capture.steps': 'Yönlendirmeli adımlar',
    'capture.stepsHelp':
        'Bunlar isteğe bağlıdır. Her biri başında ve sonunda bir işaret koyar.',
    'capture.step.quiet': 'Sessiz dakika',
    'capture.stepHelp.quiet':
        'Yalnızca adaptör bağlı, motor sürücüsünün kablosu bağlı değil. Araç açık ve park hâlinde. Bir dakika boyunca hiçbir şeye dokunmayın. Bu, sorulmadan nelerin gönderildiğini gösterir.',
    'capture.step.actions': 'Fren, mod ve batarya',
    'capture.stepHelp.actions':
        'Her seferinde tek bir şey yapın, tam o anda onun düğmesine basın ve aralarda birkaç saniye bekleyin. Fren kolunu bir süre basılı tutun. Batarya için, aracın göstergesindeki seviyeyi nota yazın.',
    'capture.quickMark.brake': 'Fren',
    'capture.quickMark.mode': 'Mod değişti',
    'capture.quickMark.battery': 'Batarya seviyesi',
    'capture.step.settings': 'Ayarları oku',
    'capture.stepHelp.settings':
        'Motor sürücüsünün kendi kablosuyla bağlı olmasını gerektirir. Ayarları tekrar okur ve bu bitince sona erer.',
    'capture.step.live': 'Canlı veriler',
    'capture.stepHelp.live':
        'Motor sürücüsünün kendi kablosuyla bağlı olmasını gerektirir. Bir dakika boyunca canlı veri ister; böylece bilinen değerler CAN mesajlarıyla karşılaştırılabilir.',
    'capture.step.program': 'Başka bir program',
    'capture.stepHelp.program':
        'Motor sürücüsüne yazılım yükleme gibi, bilgisayardaki bir programın yaptığı bir şey için. Bu adımı hemen öncesinde başlatın ve iş bitince sonlandırın.',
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
        'Adaptörü bilgisayardan çıkarın. Sonra aracın açık ve kabloların bağlı olduğunu kontrol edin. Bu adaptörle başka hızlar denemeyin, çünkü yanlış bir hızda CAN hattındaki iletişimi bozar. Araçta şimdi bir şey çalışmıyorsa aracı kapatıp açın.',
    'capture.notesFirst':
        'Aşağıya her işarette ne olduğunu yazın, sonra dosyayı kaydedin.',
    'capture.share':
        'Kayıtlar bu cihazda kalır. Revvia onları yüklemez. Yardımcı olmak için dosyayı kaydedin ve geliştiriciye gönderin (Hakkında sayfasına bakın).',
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
        '{date}, {time} tarihli kayıt yarıda kesildi, örneğin sayfa kapatıldığı için. Şu saate kadarki her şey saklandı: {end}.',
    'capture.unfinishedUsb':
        'USB CAN adaptörü hâlâ takılıysa şimdi bilgisayardan çıkarın. Revvia olmadan da CAN hattında etkin kalmış olabilir.',
    'capture.keep': 'Sakla',
    'capture.save': 'Dosyayı Kaydet',
    'capture.saving': 'Dosya hazırlanıyor: %{percent}',
    'capture.saveFailed': 'Dosya hazırlanamadı.',
    'capture.saveIncomplete':
        'Dosya kaydedildi, ama tarayıcı bu kaydın tüm çerçevelerini okuyamadı. Kaç tanesinin eksik olduğu dosyada yazıyor.',
    'capture.showMarks': 'İşaretler ve Notlar',
    'capture.delete': 'Sil',
    'capture.deleteQuestion':
        'Bu kayıt bu cihazdan silinsin mi? Bu geri alınamaz. Kaydettiğiniz dosyalar kalır.',
    'capture.deleteDetails': '{date}, {time}, {duration}, {frames} çerçeve',
    'capture.notExported': 'Bunu dosya olarak kaydetmediniz.',
    'capture.changedSinceExport':
        'Son değişiklikten sonra bunu dosya olarak kaydetmediniz.',
    'capture.private':
        'Bir dosyayı paylaşmadan önce: aracın CAN hattında gönderdiği her şey ve notlarınız dosyanın içindedir. Motor sürücüsü bağlıysa ayarları da dosyadadır. Motor sürücüsüne yazılım yükleme kaydedildiyse dosya bu yazılımı içerebilir.',

    // Help
    'capture.how': 'Adaptörleri nasıl bağlarım?',
    'capture.howHtml': html`
        <p>
            Dinleme adaptörü aracın CAN H ve CAN L hatlarına bağlanır.
            Revvia’nın veya başka bir programın yaptıklarını kaydetmek için,
            motor sürücüsünün mavi USB kablosu da aynı anda aynı iki hatta
            bağlanır.
        </p>
        <p>
            Örneğin Sondors Metacycle’ın eşya bölmesindeki USB portunda bu
            hatlar vardır. İki adaptör için orada bir USB hub değil, dört
            kontağın tümünü bağlayan bir çoklayıcı kablo gerekir.
        </p>
        <p>
            Kayıt sırasında bu sayfayı açık ve önde tutun. Bu sırada Revvia’nın
            diğer sayfalarını kullanabilirsiniz.
        </p>
    `,
    'capture.canable': 'CANable 2 için yazılım',
    'capture.canableHtml': html`
        <p>
            Birçok CANable 2 adaptörü, "yalnızca dinle" komutunu yok sayan bir
            yazılımla satılır. Bu yazılım CAN hattındaki her mesajı onaylar. Hız
            yanlışsa hattaki iletişimi de bozar. Bu,
            <code>lsusb</code> çıktısındaki adı
            <code>normaldotcom/canable2.git</code> ile biten yazılımdır. Revvia
            bunu fark eder ve başlamadan önce her seferinde size sorar.
        </p>
        <p>
            Bu sayfa çöktüğünde veya yeniden yüklendiğinde ya da adaptör artık
            yanıt vermediğinde her CANable 2, CAN hattında etkin kalabilir. O
            zaman onu bilgisayardan çıkarın.
        </p>
        <p>
            Başka bir yazılımla adaptör yalnızca dinler. Bu isteğe bağlıdır, ama
            araç için daha güvenlidir. Örneğin Revvia,
            <a
                href="https://github.com/Elmue/CANable-2.5-firmware-Slcan-and-Candlelight"
                >CANable 2.5</a
            >
            ile çalışır; bu yazılım yalnızca dinlediğini kendisi bildirir.
            Revvia’nın geliştiricisine ait değildir. Adaptörünüze hangi dosyanın
            uyduğunu ve nasıl yükleneceğini kılavuzu anlatır. Adaptörü seri port
            olarak kullanmak için adı "Slcan2.5" ile başlayan bir dosya alın.
            "Candlelight2.5" ile başlayanlar diğer seçenek içindir.
        </p>
        <p>
            Bunu adaptör araca bağlı değilken yapın. Bir anahtarı veya köprüyü
            değiştirdiyseniz sonlandırma direncini tekrar kapatın.
        </p>
    `,
    'capture.linux': 'Linux’ta USB CAN adaptörü',
    'capture.linuxHtml': html`
        <h3>Seri port olarak</h3>
        <p>
            Seri portları kullanmak için izniniz olmalıdır. Çoğu sistemde bu
            izin <code>dialout</code> grubundadır. Yalnızca bir kez şunu yapın,
            sonra oturumu kapatıp tekrar açın:
        </p>
        <p><code>sudo usermod -aG dialout $USER</code></p>
        <p>
            Başka bir şey gerekmez. Aynı anda <code>slcand</code> kullanmayın.
            Adaptör, taktıktan hemen sonra açılamazsa bir dakika bekleyin ve
            tekrar deneyin. ModemManager hizmeti modem arar ve adaptörü
            kullanıyor olabilir.
        </p>
        <h3>candleLight ile</h3>
        <p>
            Linux’un bu adaptörler için gs_usb adlı kendi aygıt sürücüsü vardır.
            O adaptörü kullanırken tarayıcı kullanamaz. Tarayıcının adaptörü
            açmak için izne de ihtiyacı vardır.
        </p>
        <ol>
            <li>
                Yalnızca bir kez: şu satırı
                <code>/etc/udev/rules.d/70-candle-usb.rules</code> dosyasına
                yazın. Adaptörünüzün numaraları farklıysa (bkz.
                <code>lsusb</code>) onları değiştirin.
                <p>
                    <code
                        >SUBSYSTEMS=="usb", ATTRS{idVendor}=="1d50",
                        ATTRS{idProduct}=="606f", MODE="660",
                        TAG+="uaccess"</code
                    >
                </p>
                Sonra <code>sudo udevadm control --reload</code> komutunu
                çalıştırın.
            </li>
            <li>Adaptörü takın.</li>
            <li>
                Bundan sonra her seferinde adaptörü aygıt sürücüsünden alın:
                <p><code>sudo modprobe -r gs_usb</code></p>
            </li>
        </ol>
        <p>
            Revvia olmadan, aygıt sürücüsü ve can-utils içindeki
            <code>candump</code> da kayıt yapabilir, ama işaretler olmadan:
        </p>
        <p>
            <code
                >sudo modprobe gs_usb<br />sudo ip link set can0 up type can
                bitrate 250000 listen-only on<br />candump -L can0 &gt;
                recording.log</code
            >
        </p>
    `,
};
