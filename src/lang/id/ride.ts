import { html } from 'fudgel';
import type { LanguageData } from '../../i18n/languages';

// The Indonesian texts of en-us-ride.ts, in the same order
export const idRide: LanguageData = {
    'ride.page': 'Perjalanan',
    'tab.speedometer': 'Spidometer',
    'tab.rides': 'Riwayat',

    // GPS
    'gps.title': 'Kecepatan dari GPS',
    'gps.explainHtml': html`
        <p>
            Kecepatan, jarak, dan ketinggian. Posisi Anda hanya disimpan dalam
            perjalanan yang Anda rekam, di perangkat ini, dan tidak pernah
            diunggah.
        </p>
    `,
    'gps.turnOn': 'Hidupkan GPS',
    'gps.turnOff': 'Matikan GPS',
    'gps.signal.checking': 'Memeriksa GPS',
    'gps.signal.denied':
        'Browser memblokir lokasi. Izinkan untuk situs ini di pengaturan browser, dan periksa apakah lokasi dihidupkan.',
    'gps.signal.good': 'Sinyal GPS baik',
    'gps.signal.lost': 'Tidak ada sinyal GPS',
    'gps.signal.off': 'GPS mati',
    'gps.signal.unsupported':
        'Browser ini tidak menyediakan lokasi untuk halaman web.',
    'gps.signal.waiting':
        'Menunggu GPS. Ini berfungsi paling baik di luar ruangan.',
    'gps.signal.weak': 'Sinyal GPS lemah',
    'gps.accuracy': 'posisi ± {accuracy}',
    'gps.derived':
        'Dihitung dari posisi: terlambat beberapa detik dan kurang akurat.',
    'gps.retry': 'Coba lagi',
    'gps.unknownSpeed': 'Kecepatan tidak diketahui',
    'gps.notice':
        'Lihat jalan, bukan ini. Jangan sentuh apa pun saat berkendara. Ini tidak menggantikan spidometer kendaraan.',

    // Recording
    'ride.start': 'Mulai perjalanan',
    'ride.stop': 'Hentikan perjalanan',
    'ride.stopQuestion': 'Akhiri perjalanan ini? Perjalanan masih direkam.',
    'ride.keep': 'Terus merekam',
    'ride.stopStore': 'Hentikan dan simpan',
    'ride.stopping': 'Menyimpan perjalanan',
    'ride.stored': 'Perjalanan disimpan di perangkat ini.',
    'ride.showStored': 'Tampilkan perjalanan ini',
    'ride.time': 'Waktu',
    'ride.distance': 'Jarak',
    'ride.energy': 'Energi terpakai',
    'ride.nothing':
        'Belum ada yang dapat direkam. Hubungkan kontroler, atau hidupkan GPS di tab Spidometer.',
    'ride.nothing.denied':
        'Belum ada yang dapat direkam. Hubungkan kontroler, atau izinkan lokasi untuk situs ini.',
    'ride.nothing.unsupported':
        'Belum ada yang dapat direkam. Hubungkan kontroler.',
    'ride.nothing.lost':
        'Belum ada yang direkam: tidak ada sinyal GPS, dan tidak ada kontroler.',
    'ride.nothing.waiting':
        'Belum ada yang direkam: tidak ada sinyal GPS, dan tidak ada kontroler.',
    'ride.lost':
        'Saat ini tidak ada yang direkam. Perjalanan berlanjut ketika kontroler atau GPS kembali.',
    'ride.lost.controller':
        'Kontroler tidak terhubung lagi. Hanya GPS yang direkam sampai Anda menghubungkannya lagi.',
    'ride.noSignal':
        'Tidak ada sinyal GPS, sehingga hanya kontroler yang direkam, tanpa kecepatan, jarak, dan ketinggian.',
    'ride.onlyGps':
        'Tanpa kontroler, hanya GPS yang direkam, dengan posisi Anda. Posisi itu tetap berada di perangkat ini.',
    'ride.withGps':
        'Perjalanan juga memuat posisi Anda. Posisi itu tetap berada di perangkat ini.',
    'ride.onlyController':
        'Untuk kecepatan, jarak, dan ketinggian, hidupkan GPS di tab Spidometer.',
    'ride.keepOpen': 'Biarkan Revvia terbuka dan di depan.',
    'ride.empty':
        'Tidak ada yang dapat direkam, sehingga tidak ada perjalanan yang disimpan.',
    'ride.bar': 'Merekam perjalanan',
    'ride.bar.cutOff': 'Perjalanan terakhir terpotong.',
    'ride.bar.problem': 'Ada masalah dengan sebuah perjalanan.',
    'ride.cutOffNews':
        'Perjalanan terakhir terpotong, karena halamannya ditutup atau dimuat ulang. Semuanya sampai saat itu disimpan.',

    // List
    'ride.list': 'Perjalanan di perangkat ini',
    'ride.none': 'Belum ada perjalanan.',
    'ride.title': '{date}, {time}',
    'ride.noGps': 'tanpa GPS',
    'ride.distanceUnknown': 'jarak tidak diketahui',
    'ride.noController': 'tanpa kontroler',
    'ride.energyUnknown': 'energi tidak diketahui',
    'ride.imported': 'dari file',
    'ride.cutOff': 'bagian akhirnya hilang',
    'ride.inOtherTab': 'Sedang direkam atau dibuka di tab lain',
    'ride.open': 'Tampilkan',
    'ride.openNamed': 'Tampilkan perjalanan {title}',
    'ride.openFile': 'Buka file perjalanan',
    'ride.opening':
        'Membuka file. Perjalanan yang panjang dapat memakan waktu sebentar.',
    'ride.space':
        'Perjalanan menggunakan sekitar {used}. Masih ada ruang untuk sekitar {left} lagi.',
    'ride.spaceUnknown': 'Perjalanan menggunakan sekitar {used}.',
    'ride.delete': 'Hapus perjalanan',
    'ride.deleteQuestion':
        'Hapus perjalanan ini dari perangkat ini? Ini tidak dapat diurungkan. File yang telah Anda simpan tetap ada.',
    'ride.notExported': 'Belum ada di file, atau telah diubah sejak itu',

    // One ride
    'ride.back': 'Semua perjalanan',
    'ride.loading': 'Memuat perjalanan',
    'ride.note': 'Catatan',
    'ride.notePlaceholder': 'Apa yang istimewa?',
    'ride.warning.cutOff':
        'Bagian akhirnya hilang, karena halamannya ditutup atau tidak ada lagi yang dapat disimpan.',
    'ride.warning.hiddenOnce':
        'Ada celah, karena Revvia sempat sekali berada di latar belakang.',
    'ride.warning.hidden':
        'Ada celah, karena Revvia berada di latar belakang {count} kali.',
    'ride.warning.clock':
        'Jam perangkat ini diubah, atau perangkat ini tertidur. Waktu dan durasinya mungkin salah.',
    'ride.warning.distance':
        'Jarak hanya menghitung {known} dari {all}. Sisanya tidak memiliki sinyal GPS yang baik.',
    'ride.warning.noDistance':
        'Jarak tidak diketahui. GPS memberikan terlalu sedikit posisi, atau kurang akurat, atau tanpa kecepatan.',
    'ride.warning.calculated':
        'Perangkat ini tidak memberikan semua kecepatan, sehingga kecepatan dihitung dari posisi. Itu terlalu tidak akurat untuk kecepatan tertinggi.',
    'ride.warning.energy':
        'Energi hanya menghitung {known} dari {all}. Sisanya tidak memiliki data dari kontroler.',
    'ride.warning.noEnergy':
        'Energi tidak diketahui, karena kontroler terlalu jarang memberikan nilai.',
    'ride.warning.settings':
        'Pengaturan atau kontroler berubah selama perjalanan ini.',
    'ride.warning.noHills':
        'File ini disimpan tanpa tanjakan dan turunan, sehingga tidak ada ketinggian. Orang yang menyimpannya dapat menyertakannya.',
    'ride.group.ride': 'Perjalanan',
    'ride.group.energy': 'Energi baterai',
    'ride.group.heat': 'Panas',
    'ride.group.rpm': 'Putaran motor dan kecepatan GPS',
    'ride.group.hills': 'Tanjakan dan turunan (perkiraan)',
    'ride.number.duration': 'Durasi',
    'ride.number.distance': 'Jarak',
    'ride.number.averageSpeed': 'Kecepatan rata-rata',
    'ride.number.highestSpeed': 'Kecepatan tertinggi',
    'ride.number.positive': 'Terpakai (arus positif)',
    'ride.number.positivePer': 'Terpakai tiap {distance}',
    'ride.number.negative': 'Diperoleh kembali (arus negatif)',
    'ride.number.negativePer': 'Diperoleh kembali tiap {distance}',
    'ride.number.controllerTempHighest': 'Kontroler, tertinggi',
    'ride.number.controllerTempLimit': 'Kontroler, batas',
    'ride.number.controllerTempNear':
        'Kontroler, waktu dalam {margin} dari batas',
    'ride.number.controllerTempOver':
        'Kontroler, waktu pada batas atau di atasnya',
    'ride.number.motorTempHighest': 'Motor penggerak, tertinggi',
    'ride.number.motorTempLimit': 'Motor penggerak, batas pertama',
    'ride.number.motorTempNear':
        'Motor penggerak, waktu dalam {margin} dari batas',
    'ride.number.motorTempOver':
        'Motor penggerak, waktu pada batas atau di atasnya',
    'ride.number.rpmPerKmh': 'RPM untuk tiap km/h',
    'ride.number.rpmPerMph': 'RPM untuk tiap mph',
    'ride.number.rpmSpread': 'Rentang biasa, untuk tiap {speed}',
    'ride.number.speedAt': 'Kecepatan pada 1000 RPM',
    'ride.number.climb': 'Naik',
    'ride.number.descent': 'Turun',
    'ride.number.lift': 'Energi untuk naik',
    'ride.number.drop': 'Energi yang dilepaskan saat turun',
    'ride.range': '{low} sampai {high} {unit}',
    'ride.tooRough': 'Terlalu kasar untuk dipastikan',
    'ride.help.energy':
        'Tegangan baterai dikali arus baterai, dijumlahkan. Arus negatif kemungkinan mengisi baterai, tetapi belum ada yang memastikannya. Nilai untuk tiap {distance} memerlukan sedikitnya 500 m (0,3 mi) dengan GPS dan kontroler.',
    'ride.help.heat':
        'Batas: saat kontroler mulai mengurangi tenaga. Jika tidak ada di sini, pengaturan tidak dibaca.',
    'ride.help.rpm':
        'Dari bagian dengan kecepatan tetap sedikitnya 20 km/h (12 mph) dan GPS yang baik. Untuk memeriksa layar kendaraan, bagi putaran motor (RPM) dengan kecepatan di layar itu pada saat yang sama. Jika hasilnya lebih rendah dari angka di sini, layar kendaraan menampilkan terlalu tinggi. Jangan pernah membaca angka saat Anda berkendara. Biarkan penumpang atau kamera melakukannya.',
    'ride.help.rpmMissing':
        'Data tidak cukup: memerlukan kontroler, GPS yang baik, dan sedikitnya 5 bagian selama 5 detik dengan kecepatan tetap 20 km/h (12 mph) atau lebih.',
    'ride.help.hills':
        'Ketinggian dari ponsel sering salah sebesar 10 m (33 ft). Angka pertama hanya memuat tanjakan dan turunan sedikitnya {threshold}, angka kedua setiap perubahan kecil, termasuk kesalahan. Nilai sebenarnya kemungkinan besar berada di antara keduanya. Tanjakan dan turunan yang sangat pendek, dan yang ada dalam 2 menit pertama atau setelah sinyal hilang, mungkin tidak ada. Energinya hanya berat dikali tinggi. Baterai memberikan lebih dari itu, karena kerugian energi. Saat turun, energi itu juga menggerakkan kendaraan, jadi jangan mengurangkannya dari energi terpakai.',
    'ride.help.hillsMissing':
        'Data tidak cukup: memerlukan GPS yang baik dengan ketinggian untuk hampir seluruh perjalanan, dan sedikitnya 500 m (0,3 mi).',
    'ride.weight':
        'Berat total dalam {unit}: kendaraan, pengendara, dan muatan',
    'ride.weightInvalid': 'Masukkan berat dari {min} sampai {max} {unit}.',
    'ride.charts': 'Grafik',
    'ride.axis': 'Grafik menurut',
    'ride.axis.time': 'Waktu',
    'ride.axis.distance': 'Jarak',
    'ride.chartHelp':
        'Tunjuk sebuah grafik untuk melihat saat yang sama di semua grafik. Ketinggian dihitung dari awal.',
    'metric.gpsSpeed': 'Kecepatan GPS',
    'metric.elevation': 'Perubahan ketinggian',

    // File
    'ride.file': 'Simpan sebagai file',
    'ride.includeHills': 'Sertakan tanjakan dan turunan',
    'ride.includePositions': 'Sertakan posisi',
    'ride.placesHelp':
        'Hanya bagikan file ini kepada orang yang Anda percayai. Kecepatan, jarak, dan terutama tanjakan dan turunan dapat menunjukkan tempat tinggal Anda, dan posisi menunjukkannya secara langsung. File ini juga memuat catatan, berat, daya, dan pengaturan Anda. Untuk cadangan, sertakan keduanya.',
    'ride.save': 'Simpan file perjalanan',

    // Comparing
    'ride.compare': 'Bandingkan',
    'ride.compareFair':
        'Hanya bandingkan perjalanan di rute yang sama, dengan cuaca yang mirip, dan dengan kontroler yang sama hangatnya di awal.',
    'ride.compareMissing':
        '"-" berarti tidak diketahui. Energi untuk tanjakan memerlukan berat, yang dapat Anda masukkan di halaman setiap perjalanan.',
    'ride.compareWith': 'Perjalanan lain',
    'ride.compareNone': 'Ini memerlukan perjalanan kedua.',
    'ride.compareTitle': 'Dua perjalanan',
    'ride.compareBack': 'Kembali ke perjalanan',
    'ride.first': 'Pertama',
    'ride.second': 'Kedua',
    'ride.value': 'Nilai',
    'ride.settings': 'Pengaturan yang berbeda',
    'ride.settingsSame': 'Pengaturannya sama.',
    'ride.settingsUnknown':
        'Pengaturan salah satu perjalanan ini tidak dibaca, sehingga tidak dapat dibandingkan.',
};
