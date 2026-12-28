import { html } from 'fudgel';
import type { LanguageData } from '../../i18n/languages';

// The Turkish texts of en-us-ride.ts, in the same order
export const trRide: LanguageData = {
    'ride.page': 'Sürüş',
    'tab.speedometer': 'Hız Göstergesi',
    'tab.rides': 'Sürüşler',

    // GPS
    'gps.title': 'GPS ile hız',
    'gps.explainHtml': html`
        <p>
            Bu özellik hızı, mesafeyi ve yüksekliği ölçmek için telefonunuzun
            veya bilgisayarınızın GPS’ini kullanır. Motor sürücüsü bağlı olsa da
            olmasa da çalışır. Tarayıcınız birazdan izin isteyecek.
        </p>
        <ul>
            <li>
                Konumunuz yalnızca kaydettiğiniz sürüşlerde ve yalnızca bu
                cihazda saklanır. Revvia onu asla yüklemez ve harita yoktur.
            </li>
            <li>
                Bir sürüşü paylaşmak için dosya olarak kaydettiğinizde, siz
                eklemeyi seçmedikçe konumlar ve yokuşlar dosyaya konmaz.
            </li>
            <li>
                GPS yalnızca hız göstergesi açıkken veya bir sürüş kaydedilirken
                kullanılır. Onu buradan tekrar kapatabilirsiniz.
            </li>
        </ul>
    `,
    'gps.turnOn': 'GPS’i Aç',
    'gps.turnOff': 'GPS’i Kapat',
    'gps.signal.checking': 'GPS kontrol ediliyor',
    'gps.signal.denied':
        'Tarayıcı, Revvia’nın konumu kullanmasına izin vermiyor. Tarayıcının ayarlarında bu site için izin verin ve konumun açık olduğunu kontrol edin.',
    'gps.signal.good': 'GPS sinyali iyi',
    'gps.signal.lost': 'GPS sinyali yok',
    'gps.signal.off': 'GPS kapalı',
    'gps.signal.unsupported':
        'Bu tarayıcı web sayfalarına konum bilgisi vermiyor.',
    'gps.signal.waiting': 'GPS bekleniyor. Dışarıda daha iyi çalışır.',
    'gps.signal.weak': 'GPS sinyali zayıf',
    'gps.accuracy': 'konum ± {accuracy}',
    'gps.derived':
        'Bu cihaz hız bilgisi vermiyor, bu yüzden hız konumlardan hesaplanıyor. Birkaç saniye gecikir ve daha az kesindir.',
    'gps.retry': 'Tekrar Dene',
    'gps.unknownSpeed': 'Hız bilinmiyor',
    'gps.notice':
        'Buraya değil, yola bakın. Sürüşe çıkmadan önce başlatın ve sürüş sırasında hiçbir şeye dokunmayın. Bu, aracın hız göstergesinin yerini tutmaz.',
    'gps.units': 'Birimler Uygulama Ayarları sayfasında değiştirilebilir.',

    // Recording
    'ride.start': 'Sürüşü Başlat',
    'ride.stop': 'Sürüşü Durdur',
    'ride.stopQuestion': 'Bu sürüş bitirilsin mi? Hâlâ kaydediliyor.',
    'ride.keep': 'Kayda Devam Et',
    'ride.stopStore': 'Durdur ve Sakla',
    'ride.stopping': 'Sürüş saklanıyor',
    'ride.stored': 'Sürüş bu cihazda saklandı.',
    'ride.showStored': 'Bu Sürüşü Göster',
    'ride.time': 'Süre',
    'ride.distance': 'Mesafe',
    'ride.energy': 'Kullanılan enerji',
    'ride.nothing':
        'Henüz kaydedilecek bir şey yok. Motor sürücüsüne bağlanın veya Hız Göstergesi sekmesinde GPS’i açın.',
    'ride.nothing.denied':
        'Henüz kaydedilecek bir şey yok. Motor sürücüsüne bağlanın veya bu site için konuma izin verin.',
    'ride.nothing.unsupported':
        'Henüz kaydedilecek bir şey yok. Motor sürücüsüne bağlanın.',
    'ride.nothing.lost':
        'Henüz hiçbir şey kaydedilmiyor. GPS sinyali yok ve motor sürücüsü bağlı değil.',
    'ride.nothing.waiting':
        'Henüz hiçbir şey kaydedilmiyor. GPS sinyali yok ve motor sürücüsü bağlı değil.',
    'ride.lost':
        'Şu anda hiçbir şey kaydedilmiyor. Motor sürücüsü veya GPS geri geldiğinde sürüş devam eder.',
    'ride.lost.controller':
        'Motor sürücüsü artık bağlı değil. Yeniden bağlanana kadar yalnızca GPS kaydedilir.',
    'ride.noSignal':
        'GPS sinyali yok, bu yüzden sinyal geri gelene kadar hız, mesafe ve yükseklik yok. Motor sürücüsü kaydediliyor.',
    'ride.onlyGps':
        'Motor sürücüsü bağlı değil, bu yüzden konumlarınızla birlikte yalnızca GPS kaydedilir. Konumlar bu cihazda kalır. Bağlandığınızda motor sürücüsü de eklenir.',
    'ride.withGps':
        'GPS açık, bu yüzden bir sürüşte konumlarınız da olur. Konumlar bu cihazda kalır.',
    'ride.onlyController':
        'GPS olmadan hız, mesafe veya yükseklik yoktur. GPS’i Hız Göstergesi sekmesinde açabilirsiniz.',
    'ride.keepOpen':
        'Revvia’yı açık ve önde tutun. Tarayıcılar gizli sayfalara veri vermez.',
    'ride.empty':
        'Kaydedilecek bir şey yoktu, bu yüzden hiçbir sürüş saklanmadı.',
    'ride.bar': 'Sürüş kaydediliyor',
    'ride.bar.cutOff': 'Son sürüş yarıda kesildi.',
    'ride.bar.problem': 'Bir sürüşte sorun oldu.',
    'ride.cutOffNews':
        'Sayfa kapatıldığı veya yeniden yüklendiği için son sürüş yarıda kesildi. O ana kadarki her şey saklandı. Şu anda hiçbir şey kaydedilmiyor. Devam etmek için yeni bir sürüş başlatın.',

    // List
    'ride.list': 'Bu cihazdaki sürüşler',
    'ride.none': 'Henüz sürüş yok.',
    'ride.title': '{date}, {time}',
    'ride.noGps': 'GPS yok',
    'ride.distanceUnknown': 'mesafe bilinmiyor',
    'ride.noController': 'motor sürücüsü yok',
    'ride.energyUnknown': 'enerji bilinmiyor',
    'ride.imported': 'dosyadan',
    'ride.cutOff': 'sonu eksik',
    'ride.inOtherTab': 'Başka bir sekmede kaydediliyor veya açılıyor',
    'ride.open': 'Göster',
    'ride.openNamed': 'Sürüşü göster: {title}',
    'ride.openFile': 'Sürüş Dosyası Aç',
    'ride.opening': 'Dosya açılıyor. Uzun bir sürüş biraz zaman alabilir.',
    'ride.space':
        'Sürüşlerin kapladığı yer: yaklaşık {used}. Yaklaşık {left} daha yer var.',
    'ride.spaceUnknown': 'Sürüşlerin kapladığı yer: yaklaşık {used}.',
    'ride.delete': 'Sürüşü Sil',
    'ride.deleteQuestion':
        'Bu sürüş bu cihazdan silinsin mi? Bu geri alınamaz. Kaydettiğiniz dosyalar kalır.',
    'ride.notExported': 'Bir dosyada yok veya dosyadan sonra değiştirildi',

    // One ride
    'ride.back': 'Tüm Sürüşler',
    'ride.loading': 'Sürüş yükleniyor',
    'ride.note': 'Not',
    'ride.notePlaceholder': 'Özel olan neydi? Örneğin değiştirilen bir ayar',
    'ride.warning.cutOff':
        'Sayfa kapatıldığı veya artık bir şey saklanamadığı için sonu eksik.',
    'ride.warning.hiddenOnce':
        'Revvia bir kez arka plandaydı. Tarayıcılar o zaman verileri durdurduğu için bir boşluk var.',
    'ride.warning.hidden':
        'Revvia {count} kez arka plandaydı. Tarayıcılar o zaman verileri durdurduğu için boşluklar var.',
    'ride.warning.clock':
        'Bu cihazın saati değiştirildi veya cihaz uyku durumuna geçti. Saatler ve süre yanlış olabilir.',
    'ride.warning.distance':
        'Mesafe yalnızca bir bölüm için biliniyor: {known} / {all}. Gerisinde iyi bir GPS sinyali yoktu ve sayılmadı.',
    'ride.warning.noDistance':
        'Mesafe bilinmiyor. GPS konum verdi, ama çok seyrek, yeterince kesin değil veya hız bilgisi olmadan.',
    'ride.warning.calculated':
        'Bu cihaz tüm hızları vermediği için hızlar konumlardan hesaplandı. En yüksek hız çok belirsiz olacağı için gösterilmiyor.',
    'ride.warning.energy':
        'Enerji yalnızca bir bölüm için biliniyor: {known} / {all}. Gerisinde motor sürücüsünden veri gelmedi ve sayılmadı.',
    'ride.warning.noEnergy':
        'Enerji bilinmiyor. Motor sürücüsü değer verdi, ama çok seyrek.',
    'ride.warning.settings':
        'Bu sürüş sırasında ayarlar veya motor sürücüsü değişti.',
    'ride.warning.noHills':
        'Bu dosya kaydedilirken yokuşlar dışarıda bırakıldı, bu yüzden yükseklik yok. Dosyayı kaydeden kişi onları ekleyebilir.',
    'ride.group.ride': 'Sürüş',
    'ride.group.energy': 'Batarya enerjisi',
    'ride.group.heat': 'Isı',
    'ride.group.rpm': 'Motor devri ve GPS hızı',
    'ride.group.hills': 'Yokuşlar (tahmin)',
    'ride.number.duration': 'Süre',
    'ride.number.distance': 'Mesafe',
    'ride.number.averageSpeed': 'Ortalama hız',
    'ride.number.highestSpeed': 'En yüksek hız',
    'ride.number.positive': 'Kullanılan (pozitif akım)',
    'ride.number.positivePer': 'Her {distance} için kullanılan',
    'ride.number.negative': 'Geri kazanılan (negatif akım)',
    'ride.number.negativePer': 'Her {distance} için geri kazanılan',
    'ride.number.controllerTempHighest': 'Motor sürücüsü, en yüksek',
    'ride.number.controllerTempLimit': 'Motor sürücüsü, sınır',
    'ride.number.controllerTempNear':
        'Motor sürücüsü, sınıra en fazla {margin} kala geçen süre',
    'ride.number.controllerTempOver':
        'Motor sürücüsü, sınırda veya üstünde geçen süre',
    'ride.number.motorTempHighest': 'Motor, en yüksek',
    'ride.number.motorTempLimit': 'Motor, ilk sınır',
    'ride.number.motorTempNear':
        'Motor, sınıra en fazla {margin} kala geçen süre',
    'ride.number.motorTempOver': 'Motor, sınırda veya üstünde geçen süre',
    'ride.number.rpmPerKmh': 'Her km/h için RPM',
    'ride.number.rpmPerMph': 'Her mph için RPM',
    'ride.number.rpmSpread': 'Olağan aralık, her {speed} için',
    'ride.number.speedAt': '1000 RPM’deki hız',
    'ride.number.climb': 'Tırmanış',
    'ride.number.descent': 'İniş',
    'ride.number.lift': 'Yukarı çıkmak için enerji',
    'ride.number.drop': 'Aşağı inerken açığa çıkan enerji',
    'ride.range': '{low} ile {high} {unit} arası',
    'ride.tooRough': 'Söylemek için fazla belirsiz',
    'ride.help.energy':
        'Batarya voltajı çarpı batarya akımının toplamı. Negatif akım muhtemelen bataryayı şarj eder, çünkü protokol belgelerindeki örnekte bu, "Regen" ile birlikte geçiyor. Bunu henüz kimse bir araçta doğrulamadı. Her {distance} için verilen değerler, hem GPS hem motor sürücüsü verisi olan en az 500 m (0,3 mi) gerektirir.',
    'ride.help.heat':
        'Sınırlar, motor sürücüsünün ayarlarında gücü azaltmaya başladığı sınırlardır. Burada sınır yoksa ayarlar okunmamıştır.',
    'ride.help.rpm':
        'Sürüşün, en az 20 km/h (12 mph) sabit hızda ve iyi bir GPS sinyaliyle geçen bölümlerinden. Göstergeyi kontrol etmek için: motor devrini (RPM) aynı andaki göstergedeki hıza bölün. Sonuç buradaki sayıdan düşükse gösterge fazla gösteriyordur. Sürüş sırasında asla sayıları okumayın. Bunu bir yolcu yapsın veya bir kamera ikisini de çeksin.',
    'ride.help.rpmMissing':
        'Bunun için en az 20 km/h (12 mph) sabit hızla geçen, 5 saniyelik en az 5 bölüm, iyi bir GPS sinyali ve motor sürücüsü gerekir.',
    'ride.help.hills':
        'Telefonun verdiği yükseklik çoğu zaman 10 m (33 ft) yanlıştır ve bu hata yavaş değiştiği için yokuş gibi görünür. Bu yüzden bir telefon küçük yokuşları gösteremez. İlk sayıda yalnızca en az {threshold} olan yokuşlar vardır. İkincisinde hatalar da dahil her küçük değişim vardır. Gerçek değer büyük olasılıkla ikisinin arasındadır, ama çok kısa yokuşlar ikisinde de eksik olabilir. Bir sürüşün ilk yükseklikleri ve sinyal kaybolduktan sonraki ilk yükseklikler de çoğu zaman yanlıştır. Bu yüzden yalnızca bunların ardından gelen 2 dakikada olan bir yokuş sayılmaz. İkisi birbirinden çok uzaksa veya büyük bir yokuş yoksa sayı gösterilmez. Enerji yalnızca ağırlık çarpı yüksekliktir. Batarya bundan fazlasını verir, çünkü bir kısmı ısı olarak kaybolur. Aşağı inmek aynı zamanda aracı hareket ettirir, bu yüzden sürüşleri karşılaştırırken bunu kullanılan enerjiden çıkarmayın.',
    'ride.help.hillsMissing':
        'Bunun için sürüşün neredeyse tamamında yükseklik ve iyi bir GPS sinyali ile en az 500 m (0,3 mi) gerekir. Telefon, sürüş sırasında bir dakikadan uzun süre aynı yüksekliği tekrarlarsa bu yükseklik kullanılmaz.',
    'ride.weight': 'Toplam ağırlık, {unit}: araç, kullanıcı ve yük',
    'ride.weightInvalid': '{min} ile {max} {unit} arasında bir ağırlık girin.',
    'ride.charts': 'Grafikler',
    'ride.axis': 'Grafiklerin ekseni',
    'ride.axis.time': 'Süre',
    'ride.axis.distance': 'Mesafe',
    'ride.chartHelp':
        'Hepsinde aynı anı görmek için bir grafiğin üzerine gelin. Yükseklik başlangıca göredir.',
    'metric.gpsSpeed': 'GPS hızı',
    'metric.elevation': 'Yükseklik değişimi',

    // File
    'ride.file': 'Dosya olarak kaydet',
    'ride.fileHelp':
        'Yedekleme, başka bir cihaz veya yapay zekâ dahil size yardım eden biri için. Dosyada her zaman diğer tüm değerler, notunuz, ağırlık, tarih ve saat ile motor sürücüsünün ayarları bulunur. Konumlar, yükseklikler ve ne kadar çıkılıp inildiği yalnızca aşağıda seçerseniz dosyaya konur. Dosya adındaki saat UTC’dir, bu yüzden saat diliminizi göstermez. Hiçbir şey yüklenmez.',
    'ride.includeHills': 'Yokuşları ekle',
    'ride.includePositions': 'Konumları ekle',
    'ride.placesHelp':
        'Bu dosyayı yalnızca güvendiğiniz kişilerle paylaşın. Dosyada her zaman notunuz, ağırlık, hız, mesafe ve motor sürücüsü bağlıysa güç bulunur. Güç, yolun yaklaşık olarak nerede yokuş çıktığını da gösterir. Bir program, harita yardımıyla bunlardan bazen güzergâhınızı ve böylece nerede yaşadığınızı bulabilir. Yokuşlarla bu çok daha kolaydır. Konumlar bunu doğrudan gösterir. Yedek için ikisini de ekleyin.',
    'ride.save': 'Sürüş Dosyasını Kaydet',

    // Comparing
    'ride.compare': 'Karşılaştır',
    'ride.compareHelp':
        'Bu sürüşün yanında başka bir sürüşü ve ayarlarda nelerin farklı olduğunu gösterir.',
    'ride.compareFair':
        'Aynı güzergâhtaki, benzer havadaki ve başlangıçta motor sürücüsünün aynı sıcaklıkta olduğu sürüşleri karşılaştırın. Yoksa ısı ve enerji, ayarlar hiç değişmeden de farklı olur.',
    'ride.compareMissing':
        '"-", bunun o sürüş için bilinmediği anlamına gelir. Yokuşlar için enerji, her sürüşün sayfasında girebileceğiniz ağırlığı gerektirir.',
    'ride.compareWith': 'Diğer sürüş',
    'ride.compareNone': 'Bunun için ikinci bir sürüş gerekir.',
    'ride.compareTitle': 'İki sürüş',
    'ride.compareBack': 'Sürüşe Dön',
    'ride.first': 'Birinci',
    'ride.second': 'İkinci',
    'ride.value': 'Değer',
    'ride.settings': 'Farklı ayarlar',
    'ride.settingsSame': 'Ayarlar aynı.',
    'ride.settingsUnknown':
        'Bu sürüşlerden birinin ayarları okunmadı, bu yüzden karşılaştırılamıyorlar.',
};
