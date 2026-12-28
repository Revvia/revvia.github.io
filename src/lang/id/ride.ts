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
            Ini menggunakan GPS ponsel atau komputer Anda untuk mengukur
            kecepatan, jarak, dan ketinggian. Ini berfungsi dengan atau tanpa
            kontroler. Setelah ini, browser Anda meminta izin.
        </p>
        <ul>
            <li>
                Posisi Anda hanya disimpan dalam perjalanan yang Anda rekam, di
                perangkat ini. Revvia tidak pernah mengunggahnya, dan tidak ada
                peta.
            </li>
            <li>
                Ketika Anda menyimpan perjalanan sebagai file untuk dibagikan,
                posisi serta tanjakan dan turunan tidak disertakan, kecuali jika
                Anda memilih untuk menyertakannya.
            </li>
            <li>
                GPS hanya digunakan selama spidometer terbuka atau perjalanan
                direkam. Anda dapat mematikannya lagi di sini.
            </li>
        </ul>
    `,
    'gps.turnOn': 'Hidupkan GPS',
    'gps.turnOff': 'Matikan GPS',
    'gps.signal.checking': 'Memeriksa GPS',
    'gps.signal.denied':
        'Browser tidak mengizinkan Revvia menggunakan lokasi. Izinkan di pengaturan browser untuk situs ini, dan periksa apakah lokasi dihidupkan.',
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
        'Perangkat ini tidak memberikan kecepatan, sehingga kecepatan dihitung dari posisi. Nilainya terlambat beberapa detik dan kurang akurat.',
    'gps.retry': 'Coba lagi',
    'gps.unknownSpeed': 'Kecepatan tidak diketahui',
    'gps.notice':
        'Lihat jalan, bukan layar ini. Mulailah sebelum Anda berkendara dan jangan sentuh apa pun saat berkendara. Ini tidak menggantikan spidometer kendaraan.',
    'gps.units': 'Satuan dapat diubah di Pengaturan aplikasi.',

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
        'Belum ada yang direkam. GPS tidak memiliki sinyal, dan kontroler tidak terhubung.',
    'ride.nothing.waiting':
        'Belum ada yang direkam. GPS tidak memiliki sinyal, dan kontroler tidak terhubung.',
    'ride.lost':
        'Saat ini tidak ada yang direkam. Perjalanan berlanjut ketika kontroler atau GPS kembali.',
    'ride.lost.controller':
        'Kontroler tidak terhubung lagi. Hanya GPS yang direkam sampai Anda menghubungkannya lagi.',
    'ride.noSignal':
        'GPS tidak memiliki sinyal, sehingga tidak ada kecepatan, jarak, dan ketinggian sampai sinyalnya kembali. Kontroler direkam.',
    'ride.onlyGps':
        'Kontroler tidak terhubung, sehingga hanya GPS yang direkam, dengan posisi Anda. Posisi itu tetap berada di perangkat ini. Kontroler ditambahkan ketika Anda menghubungkannya.',
    'ride.withGps':
        'GPS hidup, sehingga perjalanan juga memuat posisi Anda. Posisi itu tetap berada di perangkat ini.',
    'ride.onlyController':
        'Tanpa GPS, tidak ada kecepatan, jarak, atau ketinggian. Anda dapat menghidupkannya di tab Spidometer.',
    'ride.keepOpen':
        'Biarkan Revvia terbuka dan di depan. Browser tidak memberikan data ke halaman yang tersembunyi.',
    'ride.empty':
        'Tidak ada yang dapat direkam, sehingga tidak ada perjalanan yang disimpan.',
    'ride.bar': 'Merekam perjalanan',
    'ride.bar.cutOff': 'Perjalanan terakhir terpotong.',
    'ride.bar.problem': 'Ada masalah dengan sebuah perjalanan.',
    'ride.cutOffNews':
        'Perjalanan terakhir terpotong, karena halamannya ditutup atau dimuat ulang. Semuanya sampai saat itu disimpan. Sekarang tidak ada yang direkam. Mulai perjalanan baru untuk melanjutkan.',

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
    'ride.notePlaceholder':
        'Apa yang istimewa? Misalnya, pengaturan yang diubah',
    'ride.warning.cutOff':
        'Bagian akhirnya hilang, karena halamannya ditutup atau tidak ada lagi yang dapat disimpan.',
    'ride.warning.hiddenOnce':
        'Revvia sempat sekali berada di latar belakang. Ada celah, karena browser menghentikan data pada saat itu.',
    'ride.warning.hidden':
        'Revvia berada di latar belakang {count} kali. Ada celah, karena browser menghentikan data pada saat itu.',
    'ride.warning.clock':
        'Jam perangkat ini diubah, atau perangkat ini tertidur. Waktu dan durasinya mungkin salah.',
    'ride.warning.distance':
        'Jarak hanya diketahui untuk {known} dari {all}. Sisanya tidak memiliki sinyal GPS yang baik dan tidak dihitung.',
    'ride.warning.noDistance':
        'Jarak tidak diketahui. GPS memberikan posisi, tetapi terlalu jarang, kurang akurat, atau tanpa kecepatan.',
    'ride.warning.calculated':
        'Kecepatan dihitung dari posisi, karena perangkat ini tidak memberikan semuanya. Kecepatan tertinggi akan terlalu tidak akurat, sehingga tidak ditampilkan.',
    'ride.warning.energy':
        'Energi hanya diketahui untuk {known} dari {all}. Sisanya tidak memiliki data dari kontroler dan tidak dihitung.',
    'ride.warning.noEnergy':
        'Energi tidak diketahui. Kontroler memberikan nilai, tetapi terlalu jarang.',
    'ride.warning.settings':
        'Pengaturan atau kontroler berubah selama perjalanan ini.',
    'ride.warning.noHills':
        'Tanjakan dan turunan tidak disertakan ketika file ini disimpan, sehingga tidak ada ketinggian. Orang yang menyimpannya dapat menyertakannya.',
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
        'Tegangan baterai dikali arus baterai, dijumlahkan. Arus negatif kemungkinan mengisi baterai, karena contoh di dokumentasi protokol menampilkannya bersama "Regen". Belum ada yang memastikan ini pada kendaraan. Nilai untuk tiap {distance} memerlukan sedikitnya 500 m (0,3 mi) dengan GPS dan kontroler.',
    'ride.help.heat':
        'Batasnya adalah yang ada di pengaturan kontroler, saat kontroler mulai mengurangi tenaga. Jika tidak ada batas di sini, pengaturan tidak dibaca.',
    'ride.help.rpm':
        'Dari bagian perjalanan dengan kecepatan tetap sedikitnya 20 km/h (12 mph) dan sinyal GPS yang baik. Untuk memeriksa layar kendaraan: bagi putaran motor (RPM) dengan kecepatan di layar kendaraan pada saat yang sama. Jika hasilnya lebih rendah dari angka di sini, layar kendaraan menampilkan terlalu tinggi. Jangan pernah membaca angka saat Anda berkendara. Biarkan penumpang melakukannya, atau biarkan kamera merekam keduanya.',
    'ride.help.rpmMissing':
        'Ini memerlukan sedikitnya 5 bagian selama 5 detik dengan kecepatan tetap sedikitnya 20 km/h (12 mph), sinyal GPS yang baik, dan kontroler.',
    'ride.help.hills':
        'Ketinggian dari ponsel sering salah sebesar 10 m (33 ft), dan kesalahannya berubah perlahan, sehingga terlihat seperti tanjakan dan turunan. Jadi ponsel tidak dapat menunjukkan tanjakan kecil. Angka pertama hanya memuat tanjakan dan turunan sedikitnya {threshold}. Angka kedua memuat setiap perubahan kecil, termasuk kesalahan. Nilai sebenarnya kemungkinan besar berada di antara keduanya, tetapi tanjakan yang sangat pendek mungkin tidak ada di keduanya. Ketinggian pertama dalam perjalanan sering salah, dan juga yang pertama setelah sinyal hilang. Jadi tanjakan yang hanya ada dalam 2 menit setelah itu tidak dihitung. Jika keduanya terlalu jauh berbeda, atau tidak ada tanjakan besar, tidak ada angka. Energinya hanya berat dikali tinggi. Baterai memberikan lebih dari itu, karena sebagian hilang sebagai panas. Saat turun, energi itu juga menggerakkan kendaraan, jadi jangan mengurangkannya dari energi terpakai untuk membandingkan perjalanan.',
    'ride.help.hillsMissing':
        'Ini memerlukan ketinggian dan sinyal GPS yang baik selama hampir seluruh perjalanan, dan sedikitnya 500 m (0,3 mi). Jika ponsel mengulang ketinggian yang sama selama lebih dari satu menit berkendara, ketinggian itu tidak digunakan.',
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
    'ride.fileHelp':
        'Untuk cadangan, perangkat lain, atau seseorang yang membantu Anda, termasuk AI. File selalu memuat semua nilai lain, catatan Anda, berat, tanggal dan waktu, serta pengaturan kontroler. Posisi, ketinggian, dan seberapa banyak naik dan turun hanya ada di dalamnya jika Anda memilihnya di bawah. Waktu di nama file adalah UTC, sehingga tidak menunjukkan zona waktu Anda. Tidak ada yang diunggah.',
    'ride.includeHills': 'Sertakan tanjakan dan turunan',
    'ride.includePositions': 'Sertakan posisi',
    'ride.placesHelp':
        'Hanya bagikan file ini kepada orang yang Anda percayai. File ini selalu memuat catatan Anda, berat, kecepatan, jarak, dan, jika ada kontroler, daya. Daya juga menunjukkan secara kasar di mana jalan menanjak. Dengan peta, sebuah program terkadang dapat mencari tahu rute Anda dari data ini, dan dengan demikian tempat tinggal Anda. Dengan tanjakan dan turunan, itu jauh lebih mudah. Posisi menunjukkannya secara langsung. Untuk cadangan, sertakan keduanya.',
    'ride.save': 'Simpan file perjalanan',

    // Comparing
    'ride.compare': 'Bandingkan',
    'ride.compareHelp':
        'Menampilkan perjalanan lain di samping yang ini, dan apa yang berbeda di pengaturan.',
    'ride.compareFair':
        'Bandingkan perjalanan di rute yang sama, dengan cuaca yang mirip, dan dengan kontroler yang sama hangatnya di awal. Jika tidak, panas dan energi berbeda tanpa perubahan pengaturan apa pun.',
    'ride.compareMissing':
        '"-" berarti bahwa ini tidak diketahui untuk perjalanan itu. Energi untuk tanjakan memerlukan berat, yang dapat Anda masukkan di halaman setiap perjalanan.',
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
