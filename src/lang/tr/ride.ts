import type { LanguageData } from '../../i18n/languages';

// The Turkish texts of en-us-ride.ts, in the same order
export const trRide: LanguageData = {
    'ride.page': 'Sürüş',
    'tab.speedometer': 'Hız Göstergesi',
    'tab.rides': 'Sürüşler',

    // GPS
    'gps.title': 'GPS ile hız',
    'gps.turnOn': 'GPS’i Aç',
    'gps.turnOff': 'GPS’i Kapat',
    'gps.signal.checking': 'GPS kontrol ediliyor',
    'gps.signal.good': 'GPS sinyali iyi',
    'gps.signal.lost': 'GPS sinyali yok',
    'gps.signal.off': 'GPS kapalı',
    'gps.signal.unsupported':
        'Bu tarayıcı web sayfalarına konum bilgisi vermiyor.',
    'gps.signal.waiting': 'GPS bekleniyor. Dışarıda daha iyi çalışır.',
    'gps.signal.weak': 'GPS sinyali zayıf',
    'gps.accuracy': 'konum ± {accuracy}',
    'gps.retry': 'Tekrar Dene',
    'gps.unknownSpeed': 'Hız bilinmiyor',
    'gps.notice':
        'Buraya değil, yola bakın. Sürüşe çıkmadan önce başlatın ve sürüş sırasında hiçbir şeye dokunmayın. Bu, aracın hız göstergesinin yerini tutmaz.',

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
    'ride.lost.controller':
        'Motor sürücüsü artık bağlı değil. Yeniden bağlanana kadar yalnızca GPS kaydedilir.',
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
    'ride.warning.cutOff':
        'Sayfa kapatıldığı veya artık bir şey saklanamadığı için sonu eksik.',
    'ride.warning.clock':
        'Bu cihazın saati değiştirildi veya cihaz uyku durumuna geçti. Saatler ve süre yanlış olabilir.',
    'ride.warning.settings':
        'Bu sürüş sırasında ayarlar veya motor sürücüsü değişti.',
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
    'ride.includeHills': 'Yokuşları ekle',
    'ride.includePositions': 'Konumları ekle',
    'ride.save': 'Sürüş Dosyasını Kaydet',

    // Comparing
    'ride.compare': 'Karşılaştır',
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
