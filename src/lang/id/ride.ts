import type { LanguageData } from '../../i18n/languages';

// The Indonesian texts of en-us-ride.ts, in the same order
export const idRide: LanguageData = {
    'ride.page': 'Perjalanan',
    'tab.speedometer': 'Spidometer',
    'tab.rides': 'Riwayat',

    // GPS
    'gps.title': 'Kecepatan dari GPS',
    'gps.turnOn': 'Hidupkan GPS',
    'gps.turnOff': 'Matikan GPS',
    'gps.signal.checking': 'Memeriksa GPS',
    'gps.signal.good': 'Sinyal GPS baik',
    'gps.signal.lost': 'Tidak ada sinyal GPS',
    'gps.signal.off': 'GPS mati',
    'gps.signal.unsupported':
        'Browser ini tidak menyediakan lokasi untuk halaman web.',
    'gps.signal.waiting':
        'Menunggu GPS. Ini berfungsi paling baik di luar ruangan.',
    'gps.signal.weak': 'Sinyal GPS lemah',
    'gps.accuracy': 'posisi ± {accuracy}',
    'gps.retry': 'Coba lagi',
    'gps.unknownSpeed': 'Kecepatan tidak diketahui',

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
    'ride.lost.controller':
        'Kontroler tidak terhubung lagi. Hanya GPS yang direkam sampai Anda menghubungkannya lagi.',
    'ride.empty':
        'Tidak ada yang dapat direkam, sehingga tidak ada perjalanan yang disimpan.',
    'ride.bar': 'Merekam perjalanan',
    'ride.bar.cutOff': 'Perjalanan terakhir terpotong.',
    'ride.bar.problem': 'Ada masalah dengan sebuah perjalanan.',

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
    'ride.warning.cutOff':
        'Bagian akhirnya hilang, karena halamannya ditutup atau tidak ada lagi yang dapat disimpan.',
    'ride.warning.clock':
        'Jam perangkat ini diubah, atau perangkat ini tertidur. Waktu dan durasinya mungkin salah.',
    'ride.warning.settings':
        'Pengaturan atau kontroler berubah selama perjalanan ini.',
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
    'ride.save': 'Simpan file perjalanan',

    // Comparing
    'ride.compare': 'Bandingkan',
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
