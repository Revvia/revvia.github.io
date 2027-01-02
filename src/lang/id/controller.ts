import type { LanguageData } from '../../i18n/languages';

// The Indonesian texts of en-us-controller.ts, in the same order
export const idController: LanguageData = {
    'controller.title': 'Kontroler',
    'controller.original': 'Perangkat lunak asli:',
    'controller.raw': 'Disimpan sebagai',
    'controller.unknownValue': 'Tidak diketahui',

    // What the connection is doing. These are in the header, so keep them short.
    'state.notConnected': 'Offline',
    'state.connecting': 'Menghubungkan…',
    'state.reconnecting': 'Menyambung ulang…',
    'state.reading': 'Membaca…',
    'state.searching': 'Mencari…',
    'state.noAnswer': 'Tidak menjawab?',
    'state.live': 'Langsung',
    'state.paused': 'Dijeda',
    'state.writing': 'Menulis…',
    'state.comparing': 'Membandingkan…',
    'state.remote': 'Kendali jarak jauh…',
    'state.updating': 'Memperbarui…',
    'state.restarting': 'Memulai ulang…',
    'header.connection': 'Koneksi:',
    'header.fault': 'Gangguan. Tampilkan di dasbor.',

    // Buttons
    'action.cancel': 'Batal',
    'action.close': 'Tutup pesan ini',
    'action.closeFile': 'Tutup file',
    'action.connect': 'Hubungkan',
    'action.disconnect': 'Putuskan',
    'confirm.wait':
        'Tombol untuk melanjutkan dapat digunakan setelah {count} detik.',
    'confirm.left':
        'Tombol untuk melanjutkan dapat digunakan dalam {count} dtk.',
    'confirm.ready': 'Tombol untuk melanjutkan dapat digunakan sekarang.',
    'action.keep': 'Batal',
    'action.reconnect': 'Hubungkan lagi',
    'action.moveChannel': 'Pindah ke kanal A',
    'action.restartAdapter': 'Mulai ulang adaptor',
    'action.showFaults': 'Tampilkan',
    'action.showUnlock': 'Buka kunci',
    'action.showVehicle': 'Tampilkan pengaturan kontroler',
    'action.showWrite': 'Tampilkan',
    'action.tryAgain': 'Coba lagi',

    // Changing settings
    'edit.onlyFits':
        'Itu hanya rentang yang dapat disimpan. Tidak ada sumber yang menyebutkan nilai mana yang aman.',
    'edit.range': '{min} sampai {max}',
    'edit.riskAction': 'Ubah',
    'edit.riskNote':
        'Ini belum mengubah kontroler. Anda menulis semua perubahan sekaligus nanti.',
    'edit.rounded':
        'Kontroler tidak dapat menyimpan {typed} secara persis. Nilainya akan menjadi {stored}.',
    'edit.still': 'Tidak digunakan, masih {value}',
    'edit.undo': 'Urungkan',
    'edit.undoField': 'Urungkan: {field}',
    'edit.unlimited': 'Batasnya tidak diketahui.',
    'edit.was': 'Diubah, sebelumnya {value}',
    'ports.outputRisk':
        '"Keluaran" pada pin dengan sakelar atau sensor dapat merusak kontroler.',
    'info.start': 'Bagaimana cara memulainya?',
    'info.more': 'Apa artinya ini?',
    'info.plain': 'Apa fungsinya',
    'info.careful': 'Apa fungsinya, dan risikonya',
    'careful.any': 'Risiko',
    'careful.higher': 'Risiko dengan nilai yang lebih tinggi',
    'careful.lower': 'Risiko dengan nilai yang lebih rendah',
    'careful.on': 'Risiko saat mengaktifkan ini',
    'careful.off': 'Risiko saat menonaktifkan ini',

    // The list of all changes
    'changes.back': 'Kembali ke pengaturan',
    'changes.dangerous': 'Berbahaya.',
    'changes.discard': 'Buang semua',
    'changes.discardQuestion':
        'Buang semua perubahan dan kembali ke pengaturan yang telah dibaca atau dibuka?',
    'changes.inController':
        'Anda juga memiliki perubahan pada pengaturan kontroler. Perubahan itu tidak ada di kontroler.',
    'changes.inControllerMaybe':
        'Anda juga memiliki perubahan pada pengaturan kontroler. Perubahan itu mungkin ada di kontroler.',
    'changes.inFile': 'Anda juga memiliki perubahan pada file yang dibuka.',
    'changes.many': '{count} perubahan',
    'changes.maybeInController': '{changes}, mungkin ada di kontroler',
    'changes.none': 'Tidak ada perubahan.',
    'changes.notWritten':
        'Sejauh ini hanya ada di aplikasi. Halaman berikutnya meminta konfirmasi Anda sebelum menulis.',
    'changes.notInController': '{changes}, tidak ada di kontroler',
    'changes.one': '1 perubahan',
    'changes.review': 'Tinjau',
    'changes.show': 'Tampilkan',
    'changes.some': '{count} dari {total} perubahan',
    'changes.title': 'Tinjau perubahan',
    'changes.to': 'berubah menjadi',
    'changes.unused': 'Belum digunakan.',
    'changes.write': 'Tulis ke kontroler ...',

    // Writing to the controller
    'write.title': 'Tulis ke kontroler',
    'write.paused':
        'Data langsung dihentikan, sehingga pengaturan tidak dibaca. Mulai data langsung untuk melanjutkan.',
    'write.source': 'Dari kontroler dengan: {source}',
    'write.summary':
        '{count}. Kotak yang harus dicentang di daftar ini: {needed}.',
    'write.allKnown':
        'Semua pengaturan dikirim. Dibandingkan dengan yang dibaca dari kontroler ini, {time}: {changes}',
    'write.allUnknown':
        'Semua pengaturan dikirim. Apa yang berubah tidak diketahui',
    'write.allUnknownEdited':
        'Semua pengaturan dikirim. Apa yang berubah tidak diketahui. Perubahan Anda sendiri: {changes}',
    'write.offline': 'Hubungkan ke kontroler dahulu.',
    'write.repairLink': 'Mengapa kontroler tidak mempertahankan pengaturan',
    'write.cannot.fromCan':
        'Pengaturan ini, atau apa yang diketahui tentang kontroler ini, dibaca melalui CAN bus. Tidak semua angka dapat dibaca di sana, sehingga pengaturan ini hanya dapat ditulis ke kontroler yang merespons.',
    'write.cannot.mixed':
        'Penulisan terakhir tidak dikonfirmasi. Mulai ulang kontroler dan bandingkan terlebih dahulu, seperti dijelaskan di atas.',
    'write.cannot.noChanges': 'Tidak ada perubahan untuk ditulis.',
    'write.onlyLeftOut':
        'Tidak ada hal lain yang berbeda. Centang kotak di atas untuk menulisnya.',
    'write.cannot.noController':
        'Pengaturan kontroler belum diketahui. Pengaturan dibaca segera setelah kontroler menjawab.',
    'write.cannot.noSettings': 'Tidak ada pengaturan untuk ditulis.',
    'write.cannot.otherModel':
        'Pengaturan ini berasal dari model kontroler lain dan tidak dapat ditulis ke kontroler ini.',
    'write.cannot.unused':
        'Ada isian yang tidak dapat digunakan. Selesaikan atau urungkan dahulu.',
    'write.cannot.which': 'Nyatakan dahulu di atas kontroler mana ini.',
    'write.calibration':
        'Tulis kalibrasi juga: {fields}. Kalibrasi hanya berlaku untuk satu kontroler, dan pengaturan ini mungkin berasal dari kontroler lain.',
    'write.calibrationBack':
        'Tulis kembali kalibrasi juga: {fields}. Kalibrasi ini sebelumnya dibaca dari kontroler ini.',
    'write.can':
        'Tulis pengaturan CAN bus juga: kemungkinan {can}. Jika salah, mungkin tidak ada lagi adaptor CAN yang dapat menjangkau kontroler.',
    'write.origin.backup':
        'Sebelumnya dibaca dari kontroler ini. Semua yang berbeda ditulis kembali, termasuk kalibrasi.',
    'write.origin.wanted':
        'Yang seharusnya ada di kontroler ini. Ini sudah dikirim, tetapi mungkin tidak pernah ada di kontroler.',
    'write.origin.otherBackup':
        'Mungkin dari kontroler lain. Kalibrasi dan pengaturan CAN bus tetap seperti sekarang, kecuali jika Anda memilih yang lain.',
    'write.origin.file':
        'Tidak diketahui dari kontroler mana pengaturan ini berasal. Kalibrasi dan pengaturan CAN bus tetap seperti sekarang, kecuali jika Anda memilih yang lain.',
    'write.blindOrigin.backup':
        'Mungkin dari kontroler lain. Semuanya dikirim, termasuk kalibrasi dan pengaturan CAN bus, yang hanya berlaku untuk satu kontroler.',
    'write.blindOrigin.file':
        'Tidak diketahui dari kontroler mana pengaturan ini berasal. Semuanya dikirim, termasuk kalibrasi dan pengaturan CAN bus, yang hanya berlaku untuk satu kontroler.',
    'write.edited': 'Perubahan Anda. Sebelumnya: {value}',
    'write.unknownStays':
        'Data yang artinya tidak diketahui juga berbeda. Data itu tidak ditulis.',
    'write.unknownBlind':
        'Satu pengecualian: data yang artinya tidak diketahui dikirim seperti yang sebelumnya dimiliki kontroler ini, bukan seperti di pengaturan ini.',
    'can.unknown': 'tidak diketahui, karena adaptor ini tidak dapat membacanya',
    'can.setting': 'kanal {id}, {speed} (nomor {raw})',
    'can.automatic': 'kanal {id}, kecepatan otomatis (nomor {raw})',
    'write.unusual':
        'Revvia tidak akan mengizinkan nilai ini, atau tidak tahu apa fungsinya. Filenya mungkin rusak.',
    'write.riskAbove': 'Risiko: dijelaskan di bagian atas.',
    'write.tick': 'Saya menginginkan perubahan ini',
    'write.tickField': 'Saya menginginkan perubahan ini: {field}',
    'write.checks': 'Sebelum menulis',
    'write.tickedAgain':
        'Pengaturan telah dibaca lagi dan hasilnya sama. Konfirmasi lagi hanya yang berikut ini.',
    'write.tabs':
        'Tutup semua tab dan jendela Revvia yang lain. Semua itu dapat mengganggu penulisan.',
    'write.noLocks':
        'Browser ini tidak dapat mencegah tab Revvia lain mengirim selama penulisan.',
    'write.prepare':
        'Parkirkan kendaraan. Jangan sentuh gas. Penulisan seketika memutus tenaga penggerak. Biarkan kendaraan dan adaptor tetap hidup sampai ini selesai, hingga satu menit.',
    'write.missingOne': '1 kotak belum dicentang.',
    'write.missingMany': '{count} kotak belum dicentang.',
    'write.showMissing': 'Ke yang pertama',
    'write.check.canSetting':
        'Ini kemungkinan pengaturan CAN bus. Nilainya berubah dari {from} menjadi {to}. Setelah itu, adaptor CAN mungkin tidak dapat menjangkau kontroler.',
    'write.check.fault':
        'Kontroler melaporkan: {faults}. Kontroler mungkin menyimpan pengaturan dengan salah atau tidak menyimpannya sama sekali, atau motor penggerak mungkin berputar tanpa diduga. ("Menulis ke memori" adalah normal setelah penulisan. Mulai ulang dahulu.) Saya tetap ingin menulis.',
    'write.check.backup':
        'Tidak ada cadangan baru. Isi kontroler saat ini dapat hilang selamanya.',
    'write.check.canId':
        'Sebuah port memilih CAN ID lain. Setelah itu, program lain dan layar kendaraan mungkin tidak dapat menjangkau kontroler.',
    'write.check.learning':
        'Self-learning aktif, sehingga motor penggerak mungkin berputar sendiri saat dihidupkan berikutnya. Motor penggerak terpasang dengan kuat dan dapat berputar bebas.',
    'write.check.sameInFile':
        '{values} Isi file sama dengan isi kontroler. Saya ingin mempertahankannya.',
    'write.check.oldFunction': '{ports} Saya menginginkan fungsi yang baru.',
    'write.check.otherModel':
        'Nomor model {now} di kontroler, {other} di pengaturan ini. Sebagian perangkat lunak mengubah nomor yang tidak dikenal. Saya yakin bahwa pengaturan ini untuk kontroler ini.',
    'write.check.otherModelStays':
        'Nomor model {now} di kontroler, {other} di pengaturan ini. Nomor itu tidak ditulis. Saya yakin bahwa pengaturan ini untuk kontroler ini.',
    'write.oldFunction':
        '{port} sebelum self-learning adalah "{old}", dan menjadi "{new}".',
    'write.check.otherVersion':
        'Pengaturan ini berasal dari versi perangkat keras atau perangkat lunak lain, dan mungkin memiliki arti lain di sini. Saya telah memeriksa setiap pengaturan.',
    'write.check.otherVersionStays':
        'Pengaturan ini berasal dari versi perangkat keras atau perangkat lunak lain ({other}), dan mungkin memiliki arti lain di sini ({now}). Saya telah memeriksa setiap pengaturan. Nomor versi tidak ditulis.',
    'write.check.sameController':
        'Pengaturan ini berasal dari tepat kontroler ini, bukan hanya dari jenis yang sama. Kalibrasi juga diganti. Kalibrasi yang salah membuat kontroler mengukur tegangan dan arus dengan salah.',
    'write.check.unknown':
        'Revvia tidak dapat menunjukkan apa yang berubah, karena Revvia tidak tahu isi kontroler. Saya telah memeriksa semua pengaturan di atas. Data yang artinya tidak diketahui juga dikirim, dan tidak ada di daftar.',
    'write.check.unknownBackup':
        'Revvia tidak dapat menunjukkan apa yang berubah, karena Revvia tidak tahu isi kontroler. Saya menginginkan semua pengaturan ini, dengan perubahan di atas. Data yang artinya tidak diketahui juga dikirim.',
    'write.check.unknownModel':
        'Model dan versinya tidak dapat dibaca melalui CAN bus. Jadi Revvia tidak dapat memeriksa apakah file ini untuk kontroler ini. Saya yakin bahwa file ini untuk kontroler ini.',
    'write.check.unknownData':
        'Data yang artinya tidak diketahui juga berbeda. Sebelumnya kontroler ini memilikinya seperti itu, dan saya ingin mengembalikannya.',
    'write.saveNow': 'Simpan pengaturan saat ini',
    'write.start': 'Tulis ke kontroler',
    'write.blind': 'Tulis tanpa membaca dahulu',
    'write.blindTitle': 'Menulis tanpa membaca dahulu',
    'write.showForm': 'Tampilkan perubahan lain untuk ditulis',
    'write.blindHelp':
        'Hanya untuk kontroler yang tidak pernah menjawab. Semua pengaturan dikirim, bukan hanya perubahannya, dan tidak ada cadangan. Jika ternyata kontroler menjawab, tidak ada yang ditulis.',
    'write.blindOpen':
        'Buka file pengaturan, atau cadangan dari bagian akhir halaman ini.',
    'write.blindList':
        'Jika Anda tidak membuka apa pun, pengaturan di bawah dikirim.',
    'write.notBlind': 'Jangan lakukan itu',
    'write.silentTitle': 'Kontroler tidak menjawab',
    'write.silent':
        'Jika "Coba lagi" tidak membantu, Anda dapat menulis tanpa membaca dahulu.',
    'write.silentRestart':
        'Normal selama kendaraan mati. Hidupkan lagi, dan Revvia melanjutkan dengan sendirinya. Jika tidak, tekan "Coba lagi". Hanya jika itu juga tidak membantu, tulis tanpa membaca dahulu.',
    'write.unreadable.title':
        'Sesuatu yang disimpan di sini tidak dapat dibaca',
    'write.unreadable.some':
        'Sebagian data tersimpan tentang penulisan atau cadangan tidak dapat dibaca. Data itu mungkin rusak, dan mungkin tentang masalah yang belum terselesaikan. Data itu dibiarkan apa adanya.',
    'write.unreadable.all':
        'Data tersimpan tentang penulisan dan cadangan tidak dapat dibaca, sehingga tidak ada yang dapat ditulis sekarang. Data itu mungkin rusak atau berasal dari versi yang lebih baru, dan mungkin tentang masalah yang belum terselesaikan. Data itu dibiarkan apa adanya. Muat ulang halaman ini untuk mencari versi yang lebih baru.',
    'write.unreadable.action': 'Kesampingkan',
    'write.unreadable.question':
        'Revvia mulai tanpa data itu dan tidak memperingatkan tentang isinya. Data itu tidak dihapus, hanya disimpan dengan nama lain.',
    'write.everything': 'Semua pengaturan diganti',
    'write.factory.title': 'Tulis, meskipun mungkin tidak disimpan?',
    'write.factory.question':
        'Angka 15 sebagai merek adalah mode pabrik. Di firmware 94 dan beberapa versi lain, begitu juga tegangan kurang sebesar tepat 2,1 V. Di sebagian besar versi, itu adalah batas yang sebenarnya, yang hampir tidak melindungi baterai.\n\nDalam mode pabrik, penulisan tidak menyimpan satu pun pengaturan, hanya model dan batas atas tersembunyi yang tidak dapat dibaca siapa pun. Setelah mulai ulang, pengaturan lama kembali. Jika kontroler mempertahankan angka 15, kontroler tampak hanya dapat dibaca.\n\nUntuk menghindari ini, batalkan dan ubah nilai itu.',
    'write.factory.action': 'Tetap tulis',
    'write.factory.sent':
        'Angka 15 sebagai merek adalah mode pabrik yang tidak menyimpan satu pun pengaturan. Di sebagian versi, tegangan kurang sebesar tepat 2,1 V sama artinya. Di versi lain, itu adalah batas yang sebenarnya, yang hampir tidak melindungi baterai. Hanya mulai ulang yang menunjukkan yang mana.',
    'write.learningNote':
        '⚠ Self-learning aktif. Motor penggerak mungkin berputar sendiri saat dihidupkan berikutnya.',
    'write.phase.reading': 'Membaca dan memeriksa kontroler',
    'write.phase.comparing': 'Membaca dan membandingkan',
    'write.phase.restarting': 'Memulai ulang kontroler',
    'write.phase.sending': 'Menulis',
    'write.phase.verifying': 'Membaca kembali dan membandingkan',
    'write.attempt':
        'Percobaan {count} dari {total}. Ini dapat memakan waktu hingga setengah menit.',
    'write.keepOpen':
        'Jangan matikan kendaraan, jangan cabut apa pun, dan jangan tutup halaman ini.',
    'write.phaseCompare': 'Tidak ada yang diubah di kontroler.',
    'write.pages': 'Bagian yang telah dikirim: {count} dari {total}.',
    'write.interrupted':
        'Terputus setelah {count} dari {total} bagian. Perubahannya sudah ada, tetapi hanya mulai ulang yang menunjukkan apakah itu bertahan.',
    'write.failed.interrupted': 'Penulisan terputus',
    'write.failed.refused': 'Kali ini tidak ada yang dikirim',
    'write.failed.compare': 'Pembandingan tidak berhasil',
    'write.failed.restart': 'Mulai ulang tidak dikonfirmasi',
    'write.failed.notRestarted': 'Kontroler tidak dimulai ulang',
    'write.after.title': 'Pengaturan telah dikirim. Apa selanjutnya?',
    'write.after.note':
        '"Mulai ulang" memutus tenaga penggerak, lalu membandingkan. Hanya itu yang menunjukkan apakah pengaturan bertahan. "Periksa" membandingkan tanpa mulai ulang.',
    'write.restart.title': 'Mulai ulang kontroler?',
    'write.restart.note':
        'Ini memutus tenaga penggerak selama beberapa detik, lalu membandingkan pengaturan. Jangan sentuh gas.',
    'write.after.restart': 'Mulai ulang',
    'write.after.check': 'Periksa',
    'write.after.done': 'Selesai',
    'write.notCompared':
        'Isi kontroler masih belum diketahui lebih baik daripada sebelumnya. Periksa koneksi, dan bandingkan lagi.',
    'write.earlier': 'Terakhir dibandingkan pada {time}',
    'write.earlier.details':
        'Pembandingan ini tidak menunjukkan isi kontroler sekarang.',
    'write.earlier.different':
        'Sejak pembandingan ini, Revvia telah membaca pengaturan lain dari sebuah kontroler, jadi hasil ini mungkin tidak benar lagi.',
    'write.otherOpenTitle': 'Masalah lain belum terselesaikan',
    'write.otherOpen':
        'Sebuah kontroler masih memiliki masalah dari penulisan lain.',
    'write.showOther': 'Tampilkan yang itu',
    'write.which':
        'Revvia menulis ke sebuah kontroler pada {time}: {what}. Apakah ini kontroler yang sama? Dan apakah kontroler itu telah dimatikan lalu dihidupkan sejak {since}?',
    'write.whichSilent':
        'Revvia menulis ke sebuah kontroler pada {time}: {what}. Apakah ini kontroler yang sama?',
    'write.whichDifferent':
        'Pengaturannya bukan yang diketahui Revvia pada {since}.',
    'write.whichTitle': 'Kontroler mana ini?',
    'write.whichHelp':
        'Revvia tidak dapat membedakan dua kontroler dari jenis yang sama. Jika Anda salah memilih "Yang sama", Revvia menawarkan pengaturan kontroler yang lain. Jika Anda tidak yakin, cari tahu dahulu.',
    'write.whichOff':
        'Tidak yakin apakah kontroler sudah dimatikan? Nyatakan bahwa belum. Anda dapat mematikan lalu menghidupkannya nanti.',
    'write.isSame': 'Yang sama',
    'write.isSameOff': 'Yang sama, sudah dimatikan',
    'write.isSameOn': 'Yang sama, belum dimatikan',
    'write.isAnother': 'Kontroler lain',
    'write.notConnected':
        'Ini bukan tentang kontroler yang terhubung sekarang.',
    'write.notStored':
        'Ini tidak dapat disimpan di perangkat ini, dan hilang ketika halaman ini ditutup atau dimuat ulang. Kosongkan sebagian ruang penyimpanan, atau tinggalkan jendela privat.',
    'write.written': 'Ditulis pada {time}: {what}.',
    'write.sent': 'Dikirim pada {time}: {what}.',
    'write.started': 'Dimulai pada {time}: {what}.',
    'write.valueNow': '{field}: {value}',
    'write.canSettings': 'kemungkinan pengaturan CAN bus',
    'write.withoutField':
        'Pengaturan CAN bus atau data yang artinya tidak diketahui',
    'write.unknownData': 'data yang artinya tidak diketahui',
    'write.verdict.stored':
        'Untuk saat ini, kontroler memiliki pengaturan baru',
    'write.verdict.kept': 'Kontroler mempertahankan pengaturan baru',
    'write.verdict.storedBack':
        'Untuk saat ini, kontroler kembali memiliki pengaturan sebelumnya',
    'write.verdict.keptBack': 'Kontroler mempertahankan pengaturan sebelumnya',
    'write.verdict.storedAccepted':
        'Kontroler memiliki apa yang Anda pilih untuk dipertahankan',
    'write.verdict.keptAccepted':
        'Kontroler mempertahankan apa yang Anda pilih untuk dipertahankan',
    'write.verdict.left': 'Tidak semua pengaturan ini ditulis',
    'write.verdict.otherData': 'Pengaturan benar, tetapi data lain berbeda',
    'write.verdict.learned': 'Self-learning mengubah pengaturan',
    'write.verdict.memory':
        'Hanya mulai ulang yang menunjukkan apakah pengaturan telah disimpan',
    'write.verdict.mixed': 'Mulai ulang kontroler sebelum melakukan hal lain',
    'write.verdict.failed': 'Kontroler mungkin tidak menyimpan pengaturan',
    'write.verdict.old': 'Kontroler masih memiliki pengaturan lama',
    'write.verdict.lost': 'Kontroler kembali memiliki pengaturan lama',
    'write.verdict.partly': 'Tidak semuanya seperti yang seharusnya',
    'write.verdict.unchecked':
        'Pengaturan telah dibaca kembali, tetapi satu pemeriksaan belum ada',
    'write.verdict.unproven': 'Pengaturan sudah ada di kontroler',
    'write.verdict.unknown': 'Isi kontroler sekarang tidak diketahui',
    'write.stored.details':
        'Dibaca kembali dua kali. Semuanya seperti yang seharusnya.',
    'write.stored.unproven':
        'Sebelum mulai ulang, kontroler dapat menampilkan apa yang dikirim tanpa telah menyimpannya. Hanya mulai ulang yang menunjukkan apakah pengaturan bertahan.',
    'write.stored.others':
        'Dibaca kembali dua kali. Semua yang lain seperti yang seharusnya.',
    'write.otherData.details':
        'Dibaca kembali dua kali. Setiap pengaturan yang artinya diketahui seperti yang seharusnya, tetapi sesuatu yang lain berbeda:',
    'write.otherData.meaning':
        'Tidak diketahui apa fungsinya. Orang lain pernah melihat ini setelah penulisan yang berhasil, jadi ini mungkin normal.',
    'write.accepted.details':
        'Anda memilih untuk mempertahankan isi kontroler, bukan yang dikirim: {fields}.',
    'write.left.details': 'Tidak ditulis. Kontroler masih memiliki: {fields}.',
    'write.memory.details':
        'Dibaca kembali, dan seperti yang seharusnya. Kontroler juga melaporkan gangguan 9, "Menulis ke memori", yang dapat normal sampai mulai ulang. Hanya mulai ulang yang menunjukkan apakah pengaturan telah disimpan.',
    'write.mixed.details':
        'Kontroler tidak mengonfirmasi penulisan ini. Sampai dimulai ulang, kontroler dapat menampilkan campuran pengaturan lama dan baru, sehingga tidak ada yang dapat ditulis sebelum itu.',
    'write.waits':
        'Tidak semuanya seperti yang dikirim. Sebelum mulai ulang, itu tidak menunjukkan apa pun tentang apa yang telah disimpan.',
    'write.fault9':
        'Gangguan 9, "Menulis ke memori", adalah normal antara penulisan dan mulai ulang. Itu tidak menunjukkan apa pun tentang apakah pengaturan telah disimpan.',
    'write.failed.details':
        'Gangguan 9, "Menulis ke memori", masih ada setelah mulai ulang. Itu tidak diharapkan. Mungkin ada yang salah dengan pengaturan yang disimpan.',
    'write.kept.details':
        'Dibandingkan pada {time}, setelah kontroler dimulai ulang. Semuanya seperti yang seharusnya.',
    'write.learned.details': 'Self-learning menemukan ini: {values}.',
    'write.old.details':
        'Dibaca kembali dua kali. Ini adalah pengaturan terakhir yang benar, dari sebelum penulisan ini atau penulisan terdahulu yang gagal.',
    'write.old.kept':
        'Dibaca setelah kontroler dimulai ulang. Ini adalah pengaturan terakhir yang benar.',
    'write.old.waits':
        'Perubahannya tidak ada. Hanya mulai ulang yang menunjukkan apa yang telah disimpan.',
    'write.old.refused':
        'Semuanya telah dikirim, tetapi perubahannya tidak ada. Sebagian kontroler tidak mengizinkan perubahan.',
    'write.old.interrupted':
        'Penulisan terputus, dan tidak ada bagian darinya di sana.',
    'write.old.lost':
        'Pengaturan baru ada di sana setelah penulisan, tetapi kontroler tidak mempertahankannya.',
    'write.count': 'Seperti yang dikirim: {count} dari {total}.',
    'write.stillOld': '{field}: masih {now}. Seharusnya {wanted}.',
    'write.isOther': '{field}: sekarang {now}. Seharusnya {wanted}.',
    'write.alsoOther': 'Juga berbeda: {fields}.',
    'write.canOther':
        'Kemungkinan pengaturan CAN bus: sekarang {now}. Seharusnya {wanted}.',
    'write.noMemoryState': 'Kontroler tidak menyatakan apakah ada gangguan.',
    'write.notConfirmed':
        'Kontroler tidak mengonfirmasi bahwa pengaturan telah diterima. Itu mungkin normal untuk versi ini. Periksa lagi setelah mulai ulang.',
    'write.otherBytes':
        'Data yang artinya tidak diketahui telah berubah, di: {bytes}.',
    'write.unknown.details':
        'Pengaturan telah dikirim, tetapi tidak dapat dibaca kembali. Kontroler mungkin memiliki semuanya, sebagian, atau tidak satu pun.',
    'write.unknown.blind':
        'Semuanya telah dikirim, tetapi kontroler tidak menjawab. Itu normal sampai mulai ulang.',
    'write.others': 'Jika itu tidak berhasil atau bukan yang Anda inginkan:',
    'write.step.doNotDrive':
        'Jangan gunakan kendaraan sampai ini terselesaikan.',
    'write.step.doNotDriveThat':
        'Jangan gunakan kendaraan itu sampai ini terselesaikan.',
    'write.step.keepOn':
        'Jika bisa, biarkan kendaraan tetap hidup untuk saat ini.',
    'write.step.connect': 'Periksa konektornya, lalu hubungkan lagi.',
    'write.step.compare': 'Baca dan bandingkan. Itu tidak mengubah apa pun.',
    'write.step.compareAfter':
        'Ketika Revvia bertanya, pilih "Yang sama, sudah dimatikan". Jika Revvia tidak bertanya, gunakan "Sudah dimatikan dan dihidupkan, bandingkan".',
    'write.step.restart':
        'Matikan kendaraan, tunggu beberapa detik, dan hidupkan.',
    'write.step.anyway':
        'Atau gunakan "Tetap periksa", jika kecocokan sudah cukup bagi Anda.',
    'write.step.restartButton':
        'Tekan "Mulai ulang kontroler". Revvia melakukan sisanya. Jika itu tidak berhasil, lakukan langkah-langkah ini:',
    'write.step.restartNow': 'Matikan lalu hidupkan lagi kendaraan.',
    'write.step.restartToUse':
        'Matikan kendaraan, tunggu beberapa detik, dan hidupkan. Sebagian pengaturan mungkin baru digunakan setelah itu.',
    'write.step.learning':
        '⚠ Self-learning aktif: motor penggerak mungkin berputar sendiri saat dihidupkan berikutnya. Pasang dahulu dengan kuat, atau letakkan kendaraan pada penyangga, dengan roda-roda penggerak terangkat dari tanah.',
    'write.step.learningRestart':
        'Matikan kendaraan, tunggu 10 detik, lalu hidupkan. Biarkan motor penggerak sampai selesai.',
    'write.step.learningPort':
        'Ketika motor penggerak selesai, kembalikan port ini ke fungsi lamanya, lalu tulis itu: {ports}. Jangan tulis seluruh cadangan. Itu akan membatalkan apa yang telah dipelajari.',
    'write.step.checkAgain':
        'Ketika Revvia bertanya, pilih "Yang sama, sudah dimatikan". Jika Revvia tidak bertanya, gunakan "Sudah dimatikan dan dihidupkan, bandingkan". Hanya ini yang menunjukkan bahwa pengaturan dipertahankan.',
    'write.step.checkMemory':
        'Ketika Revvia bertanya, pilih "Yang sama, sudah dimatikan". Jika Revvia tidak bertanya, gunakan "Sudah dimatikan dan dihidupkan, bandingkan".',
    'write.step.checkOld':
        'Ketika Revvia bertanya, pilih "Yang sama, sudah dimatikan". Jika Revvia tidak bertanya, gunakan "Sudah dimatikan dan dihidupkan, bandingkan". Hanya ini yang menunjukkan bahwa pengaturan lama bertahan.',
    'write.step.canId':
        'Tidak ada jawaban setelah dihidupkan? CAN ID atau pengaturan CAN bus mungkin berbeda sekarang. Tekan "Coba lagi", lalu Revvia juga mencari CAN ID lain. Jika itu tidak membantu, gunakan konektor serial, atau tulis pengaturan lama tanpa membaca dahulu.',
    'write.step.power':
        'Jika kontroler tidak menjawab, matikan kendaraan, tunggu 10 detik, hidupkan, lalu hubungkan lagi.',
    'write.step.oldAgain':
        'Kontroler memiliki pengaturan sebelumnya, dan tidak satu pun dari yang dikirim sejak itu. Anda dapat mencoba sekali lagi.',
    'write.step.tryAgain':
        'Untuk mencoba sekali lagi, gunakan "Buka yang seharusnya", lalu tulis itu.',
    'write.step.memoryStays':
        'Sampai saat itu, tidak ada yang tahu apakah pengaturan bertahan. Jika gangguan masih ada setelah mulai ulang, mungkin ada yang salah dengan pengaturan yang disimpan.',
    'write.step.repair':
        'Kontroler mungkin perlu diperbaiki. Anda dapat memulai ulang kontroler dan membandingkan sekali lagi.',
    'write.step.accept':
        'Jika kontroler tidak pernah menerima nilai ini, atau Anda mengubahnya dengan perangkat lunak lain, Anda dapat mempertahankan isi kontroler.',
    'write.step.keep':
        'Revvia tidak dapat menulis yang masih berbeda. Anda dapat mempertahankan isi kontroler.',
    'write.step.keepOther':
        'Jika perbedaannya tetap ada dan semuanya berfungsi, gunakan "Pertahankan isi kontroler". Setelah itu, Revvia berhenti memperingatkan.',
    'write.step.report':
        'Simpan laporan masalah, dan mintalah bantuan dengan laporan itu.',
    'write.step.wrongOne':
        'Jika ternyata ini kontroler lain, jangan menulis ke kontroler ini. Hubungkan lagi, dan pilih "Kontroler lain".',
    'write.step.model':
        'Revvia tidak pernah menulis nomor model setelah membaca. Perangkat lunak asli mengubah nomor yang tidak dikenal menjadi 5, dan itu tetap seperti itu.',
    'write.step.maybeLearned':
        'Jika motor penggerak telah melakukan self-learning sejak penulisan, gunakan "Pertahankan isi kontroler". Jika tidak, kontroler tidak mempertahankan apa yang dikirim: gunakan "Buka yang seharusnya", lalu tulis itu.',
    'write.step.writeAgain': 'Gunakan "Buka yang seharusnya", lalu tulis itu.',
    'write.step.stop':
        'Jangan tulis hal yang sama lagi, karena itu tidak berhasil. Simpan laporan masalah, dan mintalah bantuan dengan laporan itu.',
    'write.step.factory':
        'Jangan tulis hal yang sama lagi. Dalam mode pabrik, penulisan tidak menyimpan satu pun pengaturan, hanya batas atas tersembunyi. Angka 15 sebagai merek dapat memulainya, dan di sebagian versi juga tegangan kurang sebesar tepat 2,1 V. Tautan di bawah menjelaskan jalan keluarnya.',
    'write.step.limited':
        'Jangan tulis hal yang sama lagi. Kontroler mungkin telah menurunkan nilainya ke batas tersembunyi, yang tidak dapat dibaca atau diubah oleh Revvia. Simpan laporan masalah, atau lanjutkan dengan nilai yang lebih rendah.',
    'write.step.restore':
        'Untuk kembali, gunakan "Buka pengaturan sebelumnya", lalu tulis itu.',
    'write.step.noBackup':
        'Penulisan ini tidak memiliki cadangan. Untuk kembali, buka file pengaturan dan tulis file itu.',
    'write.step.connectThat':
        'Hubungkan kontroler yang telah ditulis, dan nyatakan bahwa ini yang sama. Kemudian kontroler dibandingkan.',
    'write.step.blind':
        'Jika kontroler tidak pernah menjawab, buka pengaturan dengan tombol di bawah, dan tulis tanpa membaca dahulu. Ini ditawarkan selama kontroler terhubung dan tidak menjawab.',
    'write.step.blindHelp':
        'Gunakan konektor serial kontroler, atau simpan laporan masalah di bawah dan mintalah bantuan.',
    'write.button.compare': 'Baca dan bandingkan',
    'write.button.connect': 'Hubungkan',
    'write.button.isSame': 'Ternyata ini yang sama',
    'write.button.report': 'Simpan laporan masalah',
    'write.button.restart': 'Mulai ulang kontroler',
    'write.button.restarted': 'Sudah dimatikan dan dihidupkan, bandingkan',
    'write.button.accept': 'Pertahankan isi kontroler',
    'write.button.anyway': 'Tetap periksa',
    'write.button.base': 'Buka pengaturan sebelumnya',
    'write.button.wanted': 'Buka yang seharusnya',
    'write.button.close': 'Tutup pesan ini',
    'write.closeTitle': 'Tutup peringatan ini?',
    'write.closeQuestion':
        'Masalahnya belum terselesaikan, dan Revvia tidak akan mengingatkan Anda lagi. Revvia hanya bertanya kontroler mana ini sebelum penulisan berikutnya.',
    'write.closeAction': 'Tutup peringatan',
    'write.acceptTitle': 'Pertahankan isi kontroler?',
    'write.acceptQuestion':
        'Revvia menganggap nilai ini benar dan berhenti memperingatkan.',
    'write.backups': 'Cadangan di perangkat ini',
    'write.backupsHelp':
        'Dari sebelum setiap penulisan, untuk 20 penulisan terakhir. Membersihkan data halaman ini menghapusnya.',
    'write.backupLabel': '{time}, sebelum mengubah: {what}',
    'write.sentName': 'Diinginkan pada {time}',
    'write.beforeName': 'Sebelum {time}',
    'write.open': 'Buka',
    'write.openLabel': 'Buka: {name}',
    'write.showAll': 'Tampilkan semua',
    'write.showRows': 'Tampilkan semua pengaturan',
    'write.save': 'Simpan sebagai file',
    'write.saveLabel': 'Simpan sebagai file: {name}',

    // What a dangerous change can do. See controller/risks.ts for the sources.
    'risk.batteryCurrent':
        'Arus baterai yang terlalu besar, juga saat mengisi melalui pengereman, dapat membuat kontroler rusak terbakar. Proteksi baterai juga dapat memutus daya saat berkendara.',
    'risk.brakeSwitch':
        'Jika ini tidak cocok dengan sakelar rem, motor penggerak mungkin terus menarik saat Anda mengerem. Di versi lain, ini adalah pengurangan kebisingan motor penggerak, dan motor penggerak mungkin berputar terlalu cepat pada kecepatan tinggi.',
    'risk.calibration':
        'Dengan angka yang salah, batas tegangan dan arus mungkin tidak melindungi baterai dan kontroler. Manual-manual menganggap ini tidak perlu diubah.',
    'risk.canId':
        'Ini kemungkinan mengubah CAN ID kontroler. Program lain dan layar kendaraan mungkin tidak dapat menjangkaunya lagi.',
    'risk.directionPort':
        'Menurut namanya, ini mengubah arah putaran motor penggerak, mungkin sebesar suatu sudut. Jika tidak cocok, motor penggerak mungkin bergetar, berputar ke arah yang salah, atau berputar tak terkendali, mungkin juga saat berkendara.',
    'risk.fluxWeakening':
        'Nilai yang terlalu besar dapat melemahkan magnet motor penggerak secara permanen dan membuat kontroler rusak terbakar.',
    'risk.interlockPort':
        'Menurut namanya, ini menghentikan motor penggerak pada saat tertentu, misalnya saat parkir atau saat jok kosong. Tanpa ini, atau dengan sinyal yang salah, motor penggerak mungkin bekerja tanpa diduga.',
    'risk.limpHomePort':
        'Selama fungsi ini aktif, kendaraan dapat berjalan tanpa gas, maju atau mundur. Biasanya harus ada gangguan pada gas atau rem lebih dahulu, tetapi tidak di semua versi. Kendaraan mungkin terus berjalan setelah fungsi ini nonaktif lagi. Jika begitu, tahan rem dan matikan kendaraan. Cobalah limp home hanya dengan roda-roda penggerak terangkat dari tanah.',
    'risk.motorMatch':
        'Jika ini tidak cocok dengan motor penggerak, motor itu dapat bergetar, berputar ke arah yang salah, atau berputar tak terkendali.',
    'risk.outputPort':
        'Kontroler kemudian memberi keluaran pada pin ini, bukan membacanya. Jika ada sakelar atau sensor di pin ini, kontroler mungkin rusak.',
    'risk.overvoltage':
        'Jika terlalu tinggi, baterai dan kontroler dapat rusak.',
    'risk.phaseCurrent':
        'Manual-manual menyebutkan bahwa arus fase hanya boleh diturunkan. Terlalu besar, atau terlalu lama, membuat kontroler terlalu panas dan rusak terbakar.',
    'risk.powerPort':
        'Untuk relai utama atau pre-charge-nya. Jika salah, kendaraan mungkin tidak dapat hidup, kehilangan daya saat berkendara, atau merusak relai.',
    'risk.regeneration':
        'Ini mengisi baterai. Jika terlalu besar, proteksi baterai dapat memutus baterai, dan kontroler dapat rusak terbakar.',
    'risk.reversePort':
        'Kendaraan mungkin berjalan mundur sendiri tanpa gas selama fungsi ini aktif. Rem menahannya. Di beberapa versi, hal ini mungkin tidak berakhir saat fungsi ini nonaktif lagi, tetapi hanya saat kendaraan dimatikan. Cobalah hanya dengan roda-roda penggerak terangkat dari tanah.',
    'risk.reverseSpeed':
        'Sebuah manual menyebutkan agar tidak menggunakan lebih dari 30 % saat mundur, karena adanya kecelakaan.',
    'risk.safetyPort':
        'Untuk rem, standar samping, atau penghenti darurat. Jika salah, motor penggerak mungkin terus bekerja saat harus berhenti, atau rem mungkin aktif saat berkendara.',
    'risk.secureBoot':
        'Kendaraan mungkin siap berjalan begitu dihidupkan, tanpa sakelar pengaman. Motor penggerak mungkin berputar tanpa diduga.',
    'risk.selfLearning':
        'Motor penggerak mungkin berputar sendiri saat dihidupkan berikutnya, untuk mempelajari sudut dan pasang kutubnya. Pasang dengan kuat, atau letakkan kendaraan pada penyangga, dengan roda-roda penggerak terangkat dari tanah. Kemudian kembalikan port ke fungsi lamanya. Hanya sebagian versi yang melakukan ini.',
    'risk.startPhaseCurrent':
        'Sebuah manual menyebutkan bahwa arus fase awal tidak boleh lebih tinggi dari batas arus fase. Kontroler mungkin terlalu panas dan rusak terbakar.',
    'risk.temperature':
        'Motor penggerak atau kontroler menjadi lebih panas sebelum dilindungi, dan dapat rusak.',
    'risk.temperaturePort':
        'Port ini memiliki sensor suhu motor penggerak. Tanpa fungsi yang benar, kontroler mungkin tidak mendeteksi motor penggerak yang terlalu panas. Manual-manual menyebutkan agar ini tidak diubah.',
    'risk.throttleEnd':
        'Tenaga penuh mulai dari tegangan ini. Jika lebih rendah, membuka gas sedikit saja mungkin sudah memberi tenaga penuh.',
    'risk.throttlePort':
        'Di sebagian versi, ini mengambil gas dari CAN bus. Motor penggerak mungkin berputar meskipun gas tidak digunakan, atau tidak mengikutinya.',
    'risk.throttleProtect':
        'Kontroler mungkin tidak mendeteksi kabel gas yang putus. Motor penggerak dapat bekerja meskipun gas tidak digunakan.',
    'risk.throttleStart':
        'Jika ini di bawah tegangan gas tertutup, motor penggerak dapat mulai berputar sendiri begitu kendaraan dihidupkan.',
    'risk.undervoltage':
        'Baterai dapat terkuras terlalu dalam. Jika proteksinya memutus baterai saat berbeban, kontroler dapat rusak terbakar.',
    'risk.weakFlux':
        'Dengan angka yang salah, motor penggerak mungkin bergetar, kehilangan tenaga, atau menjadi terlalu panas pada kecepatan tinggi. Satu manual menyebutkan agar ini tidak diubah. Gunakan langkah kecil, dan lihat nilai sumbu motor penggerak.',
    'risk.brand':
        '15 bukan merek. Dengan nilai ini, penulisan tidak menyimpan satu pun pengaturan, hanya model dan batas atas tersembunyi, dan kontroler tampak hanya dapat dibaca.',
    'risk.currentTimeOff':
        'Di satu versi firmware, batas arus mode sport kemudian berlaku sepanjang waktu, di setiap gigi, dan tidak turun ke "Batas arus pengisian".',
    'risk.hillDescent':
        'Sebuah manual menyebutkan bahwa ini tidak cocok untuk motor hub, karena poros motor dapat menjadi longgar.',
    'risk.hillHold':
        'Ini berhenti menahan ketika kontroler terlalu panas, dan kendaraan dapat menggelinding.',
    'risk.phaseTime':
        'Arus yang terlalu besar terlalu lama membuat kontroler terlalu panas dan rusak terbakar. 0 menonaktifkan proteksi ini.',
    'risk.rateOfDecline':
        'Motor penggerak mungkin terus menarik lebih lama dari yang Anda duga setelah Anda menutup gas.',
    'risk.speedLimitsOff':
        'Batas untuk gigi, pembatas kecepatan, mundur, dan bantuan dorong hanya berfungsi selama ini aktif. Kendaraan mungkin berjalan jauh lebih cepat dari yang diduga, juga saat mundur.',
    'risk.startingTorque':
        'Dengan nilai lebih dari 0, kendaraan mungkin berjalan sendiri saat dihidupkan.',

    // Electrical safety. The second is next to every advice about faults
    // that is about wires, plugs or the relay. The first is above those faults.
    'safety.highVoltage':
        'Bahaya, tegangan tinggi: 48 sampai 96 V, lebih tinggi dengan baterai penuh. Sengatan listrik atau korsleting dapat menyebabkan kematian, juga saat kendaraan mati.',
    'safety.wiring': 'Tegangan tinggi, juga saat kendaraan mati.',
    'notice.bridge.busFailed':
        'Ada terlalu banyak kesalahan di CAN bus, sehingga adaptor berhenti mengirim. Periksa konektor dan kabel, lalu putuskan koneksi dan hubungkan lagi.',
    'notice.bridge.otherAdapter':
        'Adaptor lain juga berkomunikasi dengan kontroler. Putuskan koneksinya, atau cabut adaptor itu.',
    'notice.bridge.pair':
        'Jika perangkat Anda meminta pemasangan (pairing), terima permintaan itu. Apakah adaptor ini baru untuk perangkat ini, atau apakah adaptor melupakan perangkat ini? Jika ya, hapus "Revvia CAN Bridge" di pengaturan Bluetooth perangkat ini jika ada di sana. Tahan tombol besar adaptor selama 3 detik sampai berkedip dengan warna sian (cyan, biru kehijauan), lepaskan, dan hubungkan lagi dalam 60 detik.',
    'notice.bridge.vehicle':
        'Adaptor tidak mendengar apa pun di CAN bus. Hidupkan kendaraan, dan periksa konektor.',

    // Messages above the tabs
    'notice.cancelled':
        'Tidak ada adaptor yang dipilih. Jika adaptor tidak ada di daftar, periksa konektor dan dayanya.',
    'notice.closing': 'Menutup koneksi terakhir dahulu.',
    'notice.connecting':
        'Menghubungkan. Jika browser menampilkan daftar, pilih adaptor Anda.',
    'notice.file': 'Menampilkan file {name}, bukan kontroler.',
    'notice.fileUnknown':
        'Menampilkan file {name}. Kontroler mungkin memiliki pengaturan lain.',
    'notice.fileSame':
        'Menampilkan file {name}. Kontroler memiliki pengaturan yang sama.',
    'notice.last':
        'Dibaca pada {time}, bukan data langsung. Kontroler mungkin berbeda sekarang.',
    'notice.locked':
        'Kontroler ini terkunci. Dengan angka 15 sebagai merek, kontroler tidak menyimpan satu pun pengaturan yang Anda tulis.',
    'notice.channel':
        'Kontroler ini memakai kanal CAN {channel}, jadi perangkat lain mungkin tidak mendengarnya. Biarkan kendaraan tetap hidup sampai kontroler kembali ke kanal A.',
    'notice.noAnswer':
        'Tidak ada jawaban dari kontroler. Hidupkan kendaraan, dan periksa adaptor.',
    'notice.noAnswerBluetooth':
        'Adaptor Bluetooth yang biasa tidak memiliki CAN bus. Adaptor itu hanya berfungsi di konektor serial kontroler.',
    'notice.write.running':
        'Menulis pengaturan ke kontroler. Biarkan kendaraan tetap hidup.',
    'notice.write.problem': 'Sebuah penulisan tidak berakhir dengan baik.',
    'notice.write.compare':
        'Pengaturan baru belum dibandingkan setelah mulai ulang. Matikan lalu hidupkan kendaraan, hubungkan, dan bandingkan.',
    'notice.write.compareOld':
        'Kontroler memiliki pengaturan dari sebelum penulisan terakhir. Matikan lalu hidupkan kendaraan, hubungkan, dan bandingkan.',
    'notice.write.memory':
        'Hanya mulai ulang yang menunjukkan apa yang disimpan oleh penulisan terakhir. Matikan lalu hidupkan kendaraan, hubungkan, dan bandingkan.',
    'notice.write.otherData':
        'Setelah penulisan terakhir, sebagian data yang artinya tidak diketahui berbeda. Itu mungkin normal.',
    'notice.write.unreadable':
        'Sebagian data tersimpan tentang penulisan tidak dapat dibaca. Data itu mungkin tentang masalah yang belum terselesaikan.',
    'notice.silent':
        'Jika kontroler tidak pernah menjawab, Anda juga dapat menulis tanpa membaca dahulu.',
    'notice.write.learning':
        'Sebuah port masih diatur ke self-learning. Motor penggerak mungkin berputar sendiri saat dihidupkan berikutnya. Kembalikan port itu setelah selesai.',
    'notice.reconnecting': 'Koneksi terputus. Menyambung ulang ...',

    // Tabs without settings

    // What happened to changes that were not stored in the controller
    'edits.discarded':
        'Perubahan Anda dibuang, karena kontroler memiliki pengaturan lain sekarang. Ini mungkin kontroler lain. Dibuang: {fields}.',
    'edits.fileDiscarded':
        'File ditutup atau diganti. Perubahan yang dibuang: {fields}.',
    'edits.kept':
        'Koneksi baru, pengaturan yang sama, sehingga perubahan Anda masih ada di sini: {fields}. Urungkan jika ini kontroler lain.',
    'empty.noAnswer':
        'Tidak ada yang dapat ditampilkan sampai kontroler menjawab.',
    'empty.notConnected': 'Hubungkan ke kontroler, atau buka file pengaturan.',
    'empty.unsupported':
        'Browser ini tidak dapat terhubung ke kontroler, tetapi Anda dapat membuka file pengaturan.',
    'empty.waiting': 'Menunggu kontroler.',

    // Times
    'time.minutes': '{count} mnt',
    'time.seconds': '{count} dtk',

    // File tab
    'file.settings': 'Pengaturan',
    'file.open': 'Buka file pengaturan',
    'file.saveSettings': 'Simpan file pengaturan',
    'file.changes': 'File yang disimpan memuat {changes}.',
    'file.read': 'Baca lagi',
    'file.showFile': 'Tampilkan file yang dibuka',
    'file.writing': 'Cadangan dan penulisan',
    'file.backups': 'Cadangan dan penulisan',
    'file.live': 'Data langsung',
    'file.liveHelp': 'Sejak aplikasi dibuka. Hilang ketika aplikasi ditutup.',
    'file.saveLive': 'Simpan data langsung (CSV)',
    'file.clearLive': 'Hapus data langsung',
    'file.clearLiveQuestion':
        'Hapus grafik, statistik, dan gangguan? Ini tidak dapat diurungkan.',
    'file.liveCleared': 'Data langsung dihapus',
    'file.report': 'Laporan masalah',
    'file.reportHelp':
        'Untuk pembuat, ketika sesuatu tidak berfungsi. Laporan ini memuat pengaturan, adaptor, browser, dan model ponsel Anda, juga dari koneksi sebelumnya. Setiap orang yang mendapatkannya dapat membaca itu.',
    'file.saveReport': 'Simpan laporan masalah',
    'file.eraseReport': 'Hapus laporan masalah',
    'file.eraseReportQuestion':
        'Hapus laporan masalah? Sebuah masalah mungkin sulit diulang. Ini tidak dapat diurungkan.',
    'file.reportErased': 'Laporan masalah dihapus',
    'file.saved': '{name} disimpan ke folder unduhan Anda',
    'file.savedChanges':
        '{name} disimpan, dengan {changes}. Kontroler tidak diubah.',
    'file.without':
        'Tidak ada di file, karena tidak dapat digunakan: {fields}.',
    'file.unfinished': 'Tidak ada di file, karena belum selesai: {fields}.',
    'source.none': 'Belum ada pengaturan untuk disimpan.',
    'source.controller': 'Ditampilkan sekarang: kontroler, dibaca pada {time}.',
    'source.expired':
        'Ditampilkan sekarang: kontroler, dibaca pada {time}. Sejak itu, kontroler tidak selalu menjawab, dan mungkin berbeda sekarang.',
    'source.file': 'Ditampilkan sekarang: file {name}, bukan kontroler.',
    'source.last':
        'Ditampilkan sekarang: kontroler, dibaca pada {time} sebelum koneksinya diputus. Bukan data langsung.',

    // Saved settings and comparing
    'saved.title': 'Pengaturan tersimpan',
    'saved.link': 'Pengaturan tersimpan dan perbandingan',
    'saved.new': 'Simpan dengan nama',
    'saved.name': 'Nama',
    'saved.note': 'Catatan',
    'saved.save': 'Simpan',
    'saved.done': 'Disimpan: {name}',
    'saved.withChanges': 'Termasuk {changes} dari Anda.',
    'saved.without':
        'Tidak disertakan, karena belum dapat digunakan: {fields}.',
    'saved.noName': 'Masukkan nama.',
    'saved.nameTaken': 'Nama ini sudah dipakai.',
    'saved.failed':
        'Ini tidak dapat disimpan. Browser tidak punya ruang untuk ini atau tidak mengizinkannya.',
    'saved.unreadable':
        'Yang tersimpan di sini rusak atau berasal dari versi Revvia yang lebih baru. Isinya tidak diubah.',
    'saved.gone': 'Pengaturan ini telah dihapus di tab lain.',
    'saved.list': 'Tersimpan di browser ini',
    'saved.none': 'Belum ada yang disimpan.',
    'saved.help':
        'Membersihkan data halaman ini menghapusnya. Simpan juga yang penting sebagai file.',
    'saved.rename': 'Ganti nama',
    'saved.renameLabel': 'Ganti nama: {name}',
    'saved.delete': 'Hapus',
    'saved.deleteQuestion':
        'Hapus pengaturan tersimpan ini? Ini tidak dapat diurungkan.',
    'saved.sameAsController': 'Sama dengan kontroler',
    'saved.different': 'Perbedaan dengan kontroler: {count}',
    'saved.same': 'Kontroler memiliki pengaturan yang sama dengan: {name}.',
    'saved.differentFrom':
        'Pengaturan kontroler yang berbeda dari "{name}": {count}.',
    'saved.compare': 'Bandingkan',
    'saved.compareLabel': 'Bandingkan: {name}',
    'saved.compareHelp':
        'Untuk ini, simpan pengaturan, buka file, atau baca kontroler.',
    'saved.controller': 'Kontroler, dibaca pada {time}',
    'saved.file': 'File: {name}',
    'saved.backup': 'Cadangan: {name}',
    'saved.count': 'Perbedaan: {count}',
    'saved.noDifference': 'Tidak ada perbedaan',
    'saved.ignored':
        'Tidak dibandingkan, karena kontroler mengubahnya sendiri: byte {bytes}.',
    'saved.unknownData': 'Data yang artinya tidak diketahui',
    'saved.byte': 'Byte {number}',

    // Problems. The code of the problem is added to these.
    'problem.unknown': 'Terjadi kesalahan. Detail:',
    'problem.alreadyConnected': 'Koneksi lain masih terbuka. Putuskan dahulu.',
    'problem.blocked':
        'Browser memblokir adaptor. Periksa izin halaman ini, dan muat ulang.',
    'problem.bluetoothUnavailable':
        'Bluetooth tidak tersedia. Hidupkan Bluetooth, dan izinkan untuk browser.',
    'problem.bluetoothUnreachable':
        'Adaptor tidak merespons. Periksa dayanya, mendekatlah, dan putuskan adaptor dari perangkat lain.',
    'problem.bluetoothLost':
        'Koneksi Bluetooth terputus. Mendekatlah, dan hubungkan lagi.',
    'problem.notAnAdapter':
        'Perangkat itu bukan adaptor serial. Hubungkan lagi dan pilih yang lain.',
    'problem.adapterUnsupported':
        'Adaptor Bluetooth ini belum didukung. Simpan laporan masalah di tab File dan kirimkan kepada pembuat.',
    'problem.bridgeBusFailed':
        'Ada terlalu banyak kesalahan di CAN bus, sehingga tidak ada yang dikirim. Periksa konektor dan kabel, lalu putuskan koneksi dan hubungkan lagi.',
    'problem.bridgeForSettings':
        'Adaptor ini terhubung untuk pengaturan. Putuskan dahulu di halaman "Koneksi", lalu mulai rekaman lagi.',
    'problem.bridgeInUse':
        'Ponsel, komputer, atau program lain menggunakan adaptor ini, lewat Bluetooth atau USB. Putuskan dahulu di sana, lalu coba lagi.',
    'problem.bridgeIncomplete':
        'Tidak semua pengaturan sampai ke kontroler, sehingga kontroler tidak menyimpan apa pun.',
    'problem.bridgeNoUsb':
        'Tidak ada jawaban lewat USB. Ini memerlukan Revvia CAN Bridge dengan perangkat lunak versi 2.2 atau yang lebih baru. Jika versinya lebih lama, instal yang terbaru, atau hubungkan lewat Bluetooth.',
    'problem.bridgeNotRestarted':
        'Adaptor tidak memulai ulang kontroler. Matikan dan hidupkan kendaraan.',
    'problem.bridgeNotSent':
        'Adaptor tidak menulis apa pun. Periksa pengaturan, dan coba lagi.',
    'problem.bridgeReadFirst':
        'Adaptor ini hanya menulis ke kontroler setelah membaca pengaturannya.',
    'problem.bridgeRecords':
        'Adaptor ini sedang merekam. Hentikan dahulu rekaman di halaman "Rekam CAN", lalu hubungkan lagi.',
    'problem.bridgeRefused':
        'Kontroler menolak pengaturan dan tidak menyimpan apa pun.',
    'problem.bridgeSilent':
        'Adaptor tidak mendengar apa pun di CAN bus. Hidupkan kendaraan, periksa konektor, dan hubungkan lagi.',
    'problem.bridgeSmallPackets':
        'Bluetooth hanya mengirim paket kecil di sini, dan pengaturan memerlukan paket yang lebih besar. Putuskan koneksi dan hubungkan lagi. Jika itu tidak membantu, gunakan ponsel atau komputer lain.',
    'problem.bridgeTooOld':
        'Versi perangkat lunak di Revvia CAN Bridge ini sudah usang untuk ini. Instal yang terbaru.',
    'problem.bridgeUnreachable':
        'Adaptor tidak merespons. Periksa dayanya, mendekatlah, dan putuskan adaptor dari perangkat lain. Apakah adaptor melupakan perangkat ini? Jika ya, hapus "Revvia CAN Bridge" di pengaturan Bluetooth perangkat ini, tahan tombol besar adaptor selama 3 detik sampai berkedip dengan warna sian (cyan), dan hubungkan lagi dalam 60 detik.',
    'problem.bridgeUnsupported': 'Adaptor ini tidak dapat melakukan ini.',
    'problem.cableLost':
        'Koneksi ke adaptor terputus. Periksa konektor USB, dan hubungkan lagi.',
    'problem.cableOpen':
        'Adaptor tidak dapat dibuka. Tutup program dan halaman lain yang menggunakannya, atau pasang lagi adaptor.',
    'problem.cableUnsupported':
        'Perangkat USB ini tidak berfungsi dengan cara ini. Coba metode USB yang lain, atau adaptor lain.',
    'problem.sendStuck': 'Adaptor berhenti menerima data. Hubungkan lagi.',
    'problem.sendFailed': 'Pengiriman ke adaptor gagal. Hubungkan lagi.',
    'problem.notPaired':
        'Adaptor tidak mengenal perangkat ini. Jika "Revvia CAN Bridge" ada di pengaturan Bluetooth perangkat ini, hapus dahulu di sana. Kemudian tahan tombol besar adaptor selama 3 detik sampai berkedip dengan warna sian (cyan), mulai lagi dalam 60 detik, dan izinkan pemasangan (pairing). Jika lampunya menjadi hijau terus-menerus, tetapi perangkat ini tidak terhubung, berarti perangkat lain yang dipasangkan: tahan tombol selama 10 detik agar adaptor melupakan semuanya, lalu pasangkan lagi.',
    'problem.notListening':
        'Saat ini adaptor tidak hanya mendengarkan, sehingga tidak ada yang direkam. Jika tab atau program lain menggunakannya, putuskan dahulu di sana, lalu mulai lagi. Jika tidak, lepaskan adaptor dari kendaraan.',
    'problem.notRecordingAdapter':
        'Itu bukan adaptor CAN dengan perangkat lunak Revvia CAN Bridge. Pilih yang lain.',
    'problem.adapterFormat':
        'Perangkat lunak adaptor tidak cocok dengan versi Revvia ini. Perbarui keduanya.',
    'problem.adapterSettings':
        'Adaptor tidak menerima pengaturan. Saat kendaraan diparkir, matikan lalu hidupkan adaptor, dan mulai lagi.',
    'problem.adapterChanged':
        'Halaman atau program lain mengubah pengaturan adaptor, sehingga rekaman berakhir. Semuanya sampai saat itu disimpan. Tutup yang lain itu, dan mulai lagi.',
    'problem.adapterInUse':
        'Tab Revvia lain menggunakan adaptor. Hentikan rekamannya dahulu.',
    'problem.usbAccess':
        'Adaptor USB tidak dapat dibuka. Tutup program dan halaman lain yang menggunakannya, atau pasang lagi. Untuk Linux, lihat "Bagaimana cara memulainya?".',
    'problem.usbBusy':
        'Program atau driver lain menggunakan adaptor USB, misalnya gs_usb di Linux. Lihat "Bagaimana cara memulainya?".',
    'problem.usbUnknown':
        'Ini bukan adaptor CAN dengan perangkat lunak candleLight (gs_usb). Jika ini port serial, pilih jenis adaptor USB yang lain.',
    'problem.usbNotSilent':
        'Adaptor USB ini tidak dapat hanya mendengarkan, sehingga tidak digunakan. Perangkat lunaknya mungkin sudah terlalu usang.',
    'problem.usbBitRate':
        'Adaptor USB ini tidak memiliki kecepatan ini. Pilih yang lain.',
    'problem.serialAccess':
        'Adaptor USB tidak dapat dibuka. Tutup program dan halaman lain yang menggunakannya, atau tunggu satu menit setelah memasangnya. Untuk Linux, lihat "Bagaimana cara memulainya?".',
    'problem.serialNotSilent':
        'Tidak digunakan, karena adaptor USB ini mungkin tidak hanya mendengarkan, dan mungkin mengganggu CAN bus. Lihat "Bagaimana cara memulainya?" untuk perangkat lunak lain.',
    'problem.serialUnknown':
        'Perangkat USB ini tidak menjawab seperti adaptor CAN. Pasang lagi, atau pilih jenis yang lain.',
    'problem.usbSetup':
        'Adaptor USB tidak menerima pengaturan. Pasang lagi dan coba lagi.',
    'problem.usbLost':
        'Koneksi ke adaptor USB terputus, sehingga rekaman berakhir. Semuanya sampai saat itu disimpan. Cabut adaptor dari komputer, karena adaptor masih dapat aktif di CAN bus. Kemudian mulai rekaman lain.',
    'problem.usbUnplugged':
        'Koneksi ke adaptor USB terputus sebelum rekaman dimulai. Pasang lagi dan coba lagi.',
    'problem.storageFull':
        'Perangkat ini penuh. Yang disimpan sebelumnya masih ada. Simpan rekaman dan perjalanan Anda sebagai file, lalu hapus di sini.',
    'problem.storageFailed':
        'Browser tidak dapat menyimpan atau membaca ini, mungkin karena jendela privat atau perangkat yang penuh. Yang disimpan sebelumnya masih ada.',
    'problem.recordingDeleted':
        'Ini tidak ada lagi di perangkat ini. Mungkin tab lain menghapusnya.',
    'problem.rideFile':
        'Ini bukan file perjalanan dari Revvia, atau file ini telah diubah atau rusak. Tidak ada yang disimpan.',
    'problem.rideFileSize': 'File ini terlalu besar untuk sebuah perjalanan.',
    'problem.rideOpening':
        'Tab lain menghapus perjalanan ini saat sedang dibuka. Tidak ada yang disimpan. Buka lagi file itu.',
    'problem.rideVersion':
        'File perjalanan ini berasal dari versi Revvia lain. Perbarui aplikasi.',
    'problem.disconnected': 'Koneksi ke kontroler berakhir.',
    'problem.writeOffline': 'Tidak ada koneksi ke kontroler.',
    'problem.writeNoRead':
        'Kontroler tidak mengirim pengaturannya. Periksa koneksi dan coba lagi.',
    'problem.writeReadsDiffer':
        'Dua pembacaan pengaturan tidak sama. Periksa konektornya dan coba lagi.',
    'problem.writeChanged':
        'Kontroler memiliki pengaturan yang berbeda dari yang ada di layar, atau ini kontroler lain. Lihat lagi daftarnya.',
    'problem.writeNoLive':
        'Kontroler tidak menyatakan apakah motor penggerak diam. Coba lagi.',
    'problem.writeMixed':
        'Penulisan terakhir tidak dikonfirmasi, sehingga pengaturan dapat berupa campuran yang lama dan yang baru. Tidak ada yang dikirim. Mulai ulang kontroler terlebih dahulu.',
    'problem.writeMotor':
        'Motor penggerak sedang berputar. Tunggu sampai motor penggerak diam, dan jangan sentuh gas.',
    'problem.writeFault':
        'Kontroler melaporkan gangguan baru: pada dirinya sendiri, memorinya, atau motor penggerak yang berputar tak terkendali. Matikan lalu hidupkan kendaraan. Jika gangguan tetap ada, halaman ini bertanya apakah Anda tetap ingin menulis.',
    'problem.writeFactory':
        'Tidak ada yang dikirim. Pengaturan ini dapat memulai mode pabrik yang tidak menyimpan satu pun dari pengaturan ini, dan Anda belum mengonfirmasi itu untuk nilai yang persis ini. Mulai lagi penulisan, dan baca peringatannya.',
    'problem.writeNoBackup':
        'Cadangan tidak dapat disimpan, mungkin karena jendela privat atau perangkat yang penuh.',
    'problem.writeSlept':
        'Perangkat ini tertidur atau terlalu lambat, sehingga penulisan berhenti. Biarkan layar tetap menyala.',
    'problem.writeNotRead':
        'Kontroler tidak mengirim pengaturannya, atau tidak mengirim hal yang sama dua kali.',
    'problem.writeOnlyByHand':
        'Self-learning atau mode pabrik mungkin aktif. Jadi Revvia tidak memulai ulang kontroler ini dengan sendirinya.',
    'problem.writeOtherTab': 'Tab Revvia lain sedang menulis. Buka tab itu.',
    'problem.writeTabBusy':
        'Tab Revvia lain terus menggunakan koneksi. Tutup semua tab lain, dan coba lagi.',
    'problem.writeAnswers':
        'Ternyata kontroler menjawab, sehingga tidak ada yang ditulis tanpa cadangan. Tunggu pengaturannya, dan tulis dengan cara biasa. Jika pengaturan tidak pernah muncul, periksa konektornya.',
    'problem.writeNoise':
        'Tidak ada yang ditulis. Sesuatu diterima, tetapi bukan jawaban yang lengkap: koneksi yang buruk, atau adaptor yang mengulang apa yang dikirim. Periksa konektornya, atau gunakan adaptor lain.',
    'problem.writeOther':
        'Anda menyatakan bahwa ini kontroler lain. Untuk membandingkan, hubungkan kontroler yang telah ditulis.',
    'problem.writeWhich':
        'Nyatakan dahulu apakah ini kontroler yang telah ditulis sebelumnya.',
    'problem.writeCompared':
        'Kontroler dibandingkan dahulu, dan tidak memiliki apa yang ditulis sebelumnya. Lihat hal itu di halaman ini sebelum Anda menulis.',
    'problem.writeUnreadable':
        'Sebagian data tersimpan tentang penulisan tidak dapat dibaca, dan Revvia tidak menimpanya. Kesampingkan dahulu, dengan tombol di halaman ini.',
    'problem.fileSize':
        'Terlalu besar untuk file pengaturan. Pilih file .ini dari perangkat lunak ini atau perangkat lunak asli.',
    'problem.fileRead': 'File tidak dapat dibaca. Pilih lagi file itu.',
    'problem.fileLine':
        'Ini bukan file pengaturan. Baris {line} bukan angka dari -128 sampai 255.',
    'problem.fileCount':
        'File pengaturan ini tidak lengkap. File ini memiliki {count} angka, bukan {expected}.',
    'problem.fileUnchanged': 'Tidak ada yang diubah.',
    'problem.readOnly': 'Ini tidak dapat diubah.',
    'problem.notANumber': 'Masukkan angka, dengan titik untuk desimal.',
    'problem.notAnOption': 'Pilih salah satu opsi.',
    'problem.notWhole': 'Masukkan bilangan bulat.',
    'problem.tooManyDecimals': 'Digit setelah titik: paling banyak {decimals}.',
    'problem.tooLow': 'Nilai terendah adalah {limit}.',
    'problem.tooHigh': 'Nilai tertinggi adalah {limit}.',

    // Tabs
    'tab.dashboard': 'Dasbor',
    'tab.basic': 'Dasar',
    'tab.gears': 'Gigi',
    'tab.motor': 'Motor',
    'tab.ports': 'Port',
    'tab.file': 'File',
    'tab.dangerous': 'Berbahaya',

    // Dashboard
    'dashboard.start': 'Mulai',
    'dashboard.pause': 'Jeda',
    'dashboard.axes': 'Tampilkan nilai sumbu motor penggerak (tanpa satuan)',
    'dashboard.range': 'Periode grafik',
    'dashboard.all': 'Semua',
    'dashboard.period': 'Periode',
    'dashboard.lastMinutes': '{minutes} mnt terakhir',
    'dashboard.since': 'Sejak {time}',
    'dashboard.highest': 'Maks',
    'dashboard.lowest': 'Min',
    'dashboard.average': 'Rata-rata',
    'dashboard.floating': 'Rata-rata 5 dtk',
    'dashboard.ago': '{time} yang lalu',
    'dashboard.now': 'sekarang',
    'dashboard.lastData': 'Data terakhir pada {time}, bukan data langsung.',
    'dashboard.gear': 'Gigi',
    'dashboard.status': 'Status',
    'dashboard.legend':
        'Garis: rata-rata 5 detik, dengan nilai terendah sampai tertinggi di sekitarnya. Merah: melampaui batas di pengaturan, komponen atau baterai dapat rusak. Kuning: mendekati batas itu, dan tenaga mungkin sudah dikurangi. Tanpa warna, tidak ada batas yang diketahui atau yang dekat.',
    'dashboard.historyNote':
        'Disimpan sampai aplikasi ditutup. Untuk menyimpan lebih banyak, rekam perjalanan di halaman Perjalanan, atau simpan di tab File.',
    'dashboard.batteryLevelNote':
        'Tingkat baterai dikirim oleh baterai itu sendiri di CAN bus. Pada sebagian kendaraan, nilainya bisa salah.',
    'chart.danger': 'area merah',
    'chart.dangerReached': 'Nilainya mencapai area merah.',
    'chart.warning': 'area kuning',
    'chart.warningReached': 'Nilainya mencapai area kuning.',
    'chart.description':
        'Grafik {label}: sekarang {last}, terendah {lowest}, tertinggi {highest}. Gunakan tombol panah untuk membaca nilai.',

    // Faults that happened
    'faults.title': 'Gangguan yang terlihat',
    'faults.active': 'Aktif sekarang, pertama terlihat pada {first}',
    'faults.past': 'Pertama terlihat pada {first}, terakhir pada {last}',
    'faults.none': 'Tidak ada gangguan',
    'faults.noneThen': 'Tidak ada gangguan pada saat itu',
    'faults.clear': 'Hapus daftar gangguan',

    'faults.clearQuestion':
        'Hapus daftar ini? Gangguan yang aktif akan muncul kembali. Tidak ada yang berubah di kontroler.',
    'metric.rpm': 'Putaran motor',
    'metric.power': 'Daya baterai',
    'metric.current': 'Arus baterai',
    'metric.voltage': 'Tegangan baterai',
    'metric.batteryLevel': 'Tingkat baterai',
    'metric.controllerTemp': 'Suhu kontroler',
    'metric.motorTemp': 'Suhu motor penggerak',
    'metric.qCurrent': 'Arus sumbu Q',
    'metric.dCurrent': 'Arus sumbu D',
    'metric.qVoltage': 'Tegangan sumbu Q',
    'metric.dVoltage': 'Tegangan sumbu D',
    'gear.0': 'Rendah',
    'gear.1': 'Sedang',
    'gear.2': 'Tinggi',
    'gear.3': 'Sport',
    'status.0': 'Diam',
    'status.1': 'Inisialisasi',
    'status.2': 'Mulai',
    'status.3': 'Berjalan',
    'status.4': 'Berhenti',
    'status.5': 'Rem',
    'status.6': 'Menunggu',
    'status.7': 'Gangguan',
    'flag.reverse': 'Mundur',
    'flag.park': 'Parkir',
    'flag.brake': 'Rem',
    'flag.lock': 'Kunci antimaling',
    'flag.sideStand': 'Standar samping',
    'flag.regen': 'Regen',

    // Faults, by bit
    'fault.0': 'Rem aktif',
    'fault.1': 'Arus lebih (perangkat keras)',
    'fault.2': 'Tegangan kurang',
    'fault.3': 'Kesalahan sensor Hall motor',
    'fault.4': 'Tegangan lebih',
    'fault.5': 'Kesalahan kontroler',
    'fault.6': 'Motor penggerak terhalang',
    'fault.7': 'Kesalahan gas',
    'fault.8': 'Putaran tak terkendali',
    'fault.9': 'Menulis ke memori: normal setelah penulisan sampai mulai ulang',
    'fault.11': 'Motor penggerak terlalu cepat',
    'fault.12': 'Motor penggerak terlalu panas',
    'fault.13': 'Arus lebih (perangkat lunak)',
    'fault.14': 'Kegagalan gas',
    'fault.15': 'Kesalahan sensor arus 1',
    'fault.16': 'Kesalahan sensor arus 2',
    'fault.17': 'Kegagalan rem',
    'fault.18': 'Relai utama menutup terlalu awal atau macet',
    'fault.19': 'Kegagalan rangkaian penggerak (driver)',
    'fault.20': 'Korsleting MOSFET sisi atas (high side)',
    'fault.21': 'Kabel fase tidak terhubung',
    'fault.22': 'Korsleting kabel fase',
    'fault.23': 'Kegagalan chip kontroler',
    'fault.24': 'Kegagalan pre-charge',
    'fault.27': 'Kontroler terlalu panas',
    'fault.31': 'Tingkat pengisian baterai 0',
    'fault.unknown': 'Gangguan tidak dikenal {bit}',

    // What to check
    'faultHelp.1':
        'Arusnya jauh terlalu tinggi. Berhentilah, matikan kendaraan, dan lihat apakah ada kabel motor penggerak yang rusak atau bersentuhan.',
    'faultHelp.2':
        'Isi baterai. Jika baterai penuh, matikan kendaraan dan lihat konektor baterai.',
    'faultHelp.3':
        'Matikan kendaraan. Lihat apakah ada air dan kerusakan pada konektor dan kabel tipis sensor Hall motor penggerak.',
    'faultHelp.4':
        'Ini dapat terjadi saat mengerem dengan baterai penuh. Jika bukan itu, periksa pengisi daya dan batas tegangan lebih.',
    'faultHelp.5':
        'Sensor arus tidak berada di nol saat dihidupkan. Matikan lalu hidupkan kendaraan. Jika muncul lagi, kontroler mungkin perlu diperbaiki.',
    'faultHelp.6':
        'Periksa bahwa tidak ada yang menghalangi motor penggerak atau bagian yang digerakkannya, dan bahwa rem tidak macet.',
    'faultHelp.7':
        'Normal setelah kendali jarak jauh. Jika bukan karena itu, tegangan gas berada di luar batasnya. Lepaskan gas, lalu matikan dan hidupkan kendaraan. Jika muncul lagi, matikan kendaraan dan lihat konektor gas.',
    'faultHelp.8':
        'Motor penggerak berputar saat tidak seharusnya. Periksa gas dan pengaturan motor penggerak.',
    'faultHelp.9':
        'Normal setelah penulisan atau self-learning, sampai mulai ulang. Jika tetap ada, mungkin ada yang salah dengan pengaturan yang disimpan. Matikan lalu hidupkan kendaraan, dan bandingkan pengaturan.',
    'faultHelp.11':
        'Motor penggerak berputar lebih cepat daripada yang diizinkan kontroler. Lepaskan gas, tekan rem, dan biarkan kendaraan berhenti. Jika gangguan tetap ada, matikan dan hidupkan kendaraan. Jika muncul lagi, berkendaralah lebih pelan. Di beberapa versi, ini mungkin juga berarti bahwa arus motor penggerak salah. Jika ini juga muncul pada kecepatan rendah, jangan berkendara.',
    'faultHelp.12':
        'Berhentilah dan biarkan motor penggerak mendingin. Di firmware 94 dan 30, ini tentang motor penggerak. Versi lain mungkin memaksudkan kontroler, jadi lihat kedua suhu.',
    'faultHelp.13':
        'Berakselerasilah lebih halus. Jika muncul lagi, matikan kendaraan dan lihat kabel motor penggerak.',
    'faultHelp.14':
        'Tidak ada sinyal yang baik dari gas. Matikan kendaraan, dan lihat konektor dan kabel gas.',
    'faultHelp.15':
        'Kontroler tidak dapat mengukur arus. Matikan lalu hidupkan kendaraan. Jika muncul lagi, kontroler mungkin perlu diperbaiki.',
    'faultHelp.16':
        'Kontroler tidak dapat mengukur arus. Matikan lalu hidupkan kendaraan. Jika muncul lagi, kontroler mungkin perlu diperbaiki.',
    'faultHelp.17':
        'Rem aktif saat kontroler mulai bekerja. Lepaskan rem, lalu matikan dan hidupkan kendaraan. Jika muncul lagi, periksa bahwa sakelar rem berfungsi dan bahwa rem tidak aktif terus-menerus.',
    'faultHelp.18':
        'Ada tegangan di belakang relai utama sebelum relai itu seharusnya menutup. Matikan kendaraan, dan lihat konektor relai. Relai mungkin perlu diganti.',
    'faultHelp.19':
        'Bagian kontroler yang menggerakkan motor penggerak gagal, atau motor penggerak atau kabelnya. Matikan kendaraan, dan lihat kabel motor penggerak yang tebal. Jika kabel terlihat baik, mintalah motor penggerak dan kontroler diperiksa.',
    'faultHelp.20':
        'Transistor daya di kontroler rusak, atau kabel motor penggerak bersentuhan. Matikan kendaraan dan jangan memindahkannya jauh. Kontroler mungkin perlu diperbaiki.',
    'faultHelp.21':
        'Salah satu dari tiga kabel motor penggerak yang tebal tidak memiliki kontak. Matikan kendaraan dan lihat kabel-kabel itu.',
    'faultHelp.22':
        'Kabel motor penggerak yang tebal saling bersentuhan atau menyentuh logam lain, atau kontroler gagal. Matikan kendaraan dan lihat kabelnya.',
    'faultHelp.23':
        'Kerusakan di dalam kontroler. Matikan lalu hidupkan kendaraan. Jika muncul lagi, kontroler perlu diperbaiki.',
    'faultHelp.24':
        'Kontroler tidak dapat mengisi kapasitornya saat dihidupkan. Matikan kendaraan, dan lihat konektor baterai dan relai utama.',
    'faultHelp.27':
        'Berhentilah dan biarkan kontroler mendingin. Di firmware 94 dan 30, ini tentang kontroler. Versi lain mungkin memaksudkan motor penggerak, jadi lihat kedua suhu. Periksa bahwa udara dapat mencapai kontroler.',
    'faultHelp.31':
        'Baterai melaporkan bahwa baterai kosong. Isi baterai. Jika baterai penuh, matikan kendaraan dan lihat konektornya.',
    'faultHelp.unknown':
        'Revvia tidak mengenal yang satu ini. Simpan laporan masalah di tab File dan kirimkan kepada pembuat.',

    // Groups
    'group.battery': 'Tegangan baterai',
    'group.current': 'Arus',
    'group.throttle': 'Tegangan gas',
    'group.start': 'Akselerasi dan start',
    'group.device': 'Kontroler',
    'group.gearSpeed': 'Kecepatan tiap gigi',
    'group.gearCurrent': 'Arus tiap gigi',
    'group.gearSelection': 'Pemindahan gigi',
    'group.sportMode': 'Mode sport',
    'group.speedLimits': 'Batas kecepatan dan cruise control',
    'group.hills': 'Tanjakan dan turunan',
    'group.walkAssist': 'Bantuan dorong',
    'group.motorProfile': 'Profil motor penggerak',
    'group.motorTuning': 'Penyetelan motor penggerak',
    'group.phaseProtection': 'Proteksi arus fase',
    'group.temperature': 'Proteksi suhu',
    'group.braking': 'Pengereman regeneratif',
    'group.speedometer': 'Spidometer',

    // Values
    'option.on': 'Aktif',
    'option.off': 'Nonaktif',
    'option.voltage.0': '48 V',
    'option.voltage.1': '60 V',
    'option.voltage.2': '72 V',
    'option.voltage.3': '84 V',
    'option.voltage.4': '96 V',
    'option.voltage.5': '108 V',
    'option.voltageLow': 'Tegangan lebih rendah',
    'option.voltageHigh': 'Tegangan lebih tinggi',
    'option.model.5': 'EM-30S',
    'option.model.10': 'EM-50S',
    'option.model.20': 'EM-100S',
    'option.model.30': 'EM-150S',
    'option.model.40': 'EM-200S',
    'option.brand.0': 'Umum',
    'option.brand.1': 'Lvyuan',
    'option.brand.2': 'Lima',
    'option.brand.3': 'Lvjia',
    'option.brand.4': 'Lvjia-1',
    'option.brand.5': 'Guangyang',
    'option.gearButton': 'Tombol tekan',
    'option.gearSwitch': 'Sakelar tiga posisi',
    'option.gear.high': 'Tinggi',
    'option.gear.mid': 'Sedang',
    'option.gear.low': 'Rendah',
    'option.motorSurface': 'Magnet permukaan (surface-mount)',
    'option.motorV': 'Tipe V',
    'option.forward': 'Maju',
    'option.reverse': 'Mundur',
    'option.portMode.F': 'F',
    'option.portMode.U': 'U',
    'option.portMode.D': 'D',
    'option.input': 'Masukan',
    'option.output': 'Keluaran',
    'option.speedometerHall': 'Sinyal Hall',
    'option.speedometerOneLin': 'Satu kabel (One-Lin)',

    // Settings and what they do
    'field.voltage': 'Tegangan nominal baterai',
    'fieldHelp.voltage':
        'Tegangan nominal. Baterai penuh memiliki lebih dari itu. Jangan melebihi tegangan yang sesuai dengan rancangan kontroler. Batas tegangan di bawah tidak mengikuti ini.',
    'field.overvoltage': 'Batas tegangan lebih',
    'fieldHelp.overvoltage':
        'Di atas ini, motor penggerak tidak mendapat tenaga. Jika terlalu rendah, kendaraan mungkin tidak berjalan dengan baterai penuh. Atur sesuai baterai Anda.',
    'field.softUndervoltage': 'Batas awal tegangan kurang',
    'fieldHelp.softUndervoltage':
        'Di bawah ini, tenaga turun bertahap, sampai tidak ada lagi di batas tegangan kurang. Manual-manual menyebutkan 3 V di atas batas itu.',
    'field.underVoltage': 'Batas tegangan kurang',
    'fieldHelp.underVoltage':
        'Di bawah ini, motor penggerak tidak mendapat tenaga. Nilai lebih tinggi menyisakan lebih banyak di baterai. Atur sesuai baterai Anda.',
    'field.undervoltageVariation': 'Pemulihan tegangan kurang',
    'fieldHelp.undervoltageVariation':
        'Seberapa banyak tegangan harus naik setelah berhenti karena tegangan kurang sebelum kendaraan berjalan lagi. Manual-manual menyebutkan 1 V.',
    'field.voltageCalibration': 'Kalibrasi tegangan',
    'fieldHelp.voltageCalibration':
        'Mengoreksi tegangan baterai yang diukur. Nilai yang salah dapat menyebabkan gangguan tegangan kurang atau tegangan lebih yang palsu. Tanpa satuan.',
    'field.doubleVoltageDetection': 'Deteksi tegangan ganda',
    'fieldHelp.doubleVoltageDetection':
        'Juga mengizinkan baterai satu kategori tegangan di atas atau di bawah. Sebuah manual menyebutkan bahwa sebuah port juga memerlukan fungsi untuk ini. Di firmware 94, 30, dan 260S, tegangan yang lain mendapat nilai yang salah jika ini aktif, misalnya untuk kecepatan, jadi biarkan ini nonaktif.',
    'field.doubleVoltageDetectHigh': 'Standar tegangan ganda',
    'fieldHelp.doubleVoltageDetectHigh':
        'Apakah tegangan nominal adalah yang lebih rendah atau yang lebih tinggi dari keduanya.',
    'field.busCurrentLimit': 'Batas arus pengisian',
    'fieldHelp.busCurrentLimit':
        'Arus tertinggi untuk mengisi baterai saat motor penggerak mengerem. Paling tinggi sebesar yang diizinkan baterai. Tidak setiap baterai dapat diisi melalui pengereman, jadi tanyakan kepada pembuat baterainya. Di satu versi firmware, arus baterai saat berkendara turun ke nilai ini setelah beberapa waktu, jika "Mode sport memiliki batas waktu" aktif.',
    'field.phaseCurrentMax': 'Batas arus fase',
    'fieldHelp.phaseCurrentMax':
        'Arus ke motor penggerak, yang menghasilkan torsi. Nilai lebih tinggi berakselerasi lebih kuat dan menghasilkan lebih banyak panas. Nilai tertinggi tergantung model. Tanpa satuan.',
    'field.currentCalibration': 'Kalibrasi arus',
    'fieldHelp.currentCalibration':
        'Mengoreksi arus baterai yang diukur. Tanpa satuan.',
    'field.throttleLowProtect': 'Tegangan gangguan bawah',
    'fieldHelp.throttleLowProtect':
        'Di bawah ini adalah gangguan gas, misalnya kabel putus. Harus di bawah tegangan gas tertutup.',
    'field.throttleStart': 'Tegangan mulai',
    'fieldHelp.throttleStart':
        'Motor penggerak mulai di atas ini. Harus di atas tegangan gas tertutup. Jika jauh lebih tinggi, bagian awal langkah gas tidak berpengaruh.',
    'field.throttleEnd': 'Tegangan gas penuh',
    'fieldHelp.throttleEnd':
        'Tenaga penuh mulai dari tegangan ini. Jika gas Anda tidak pernah mencapainya, Anda tidak pernah mendapat tenaga penuh.',
    'field.throttleHighProtect': 'Tegangan gangguan atas',
    'fieldHelp.throttleHighProtect':
        'Di atas ini adalah gangguan gas, misalnya korsleting. Harus di atas tegangan gas yang terbuka penuh, dan di bawah tegangan pasokannya, 5 V.',
    'field.startingTorque': 'Torsi awal',
    'fieldHelp.startingTorque':
        'Hanya untuk motor dengan girboks: menutup celah antara gigi-gigi roda gigi saat mulai berjalan. Biasanya 0.',
    'field.torqueSmoothingFactor': 'Torsi pertautan roda gigi',
    'fieldHelp.torqueSmoothingFactor':
        'Hanya untuk motor dengan girboks: mempertautkan roda gigi tanpa sentakan. Nilai lebih tinggi menunda torsi penuh. 0 berarti nonaktif.',
    'field.rateOfRise': 'Laju akselerasi',
    'fieldHelp.rateOfRise':
        'Seberapa cepat tenaga mengikuti saat Anda membuka gas. Nilai lebih tinggi berarti lebih cepat.',
    'field.rateOfDecline': 'Laju deselerasi',
    'fieldHelp.rateOfDecline':
        'Seberapa cepat tenaga turun saat Anda menutup gas. Nilai lebih tinggi berarti lebih cepat.',
    'field.softStart': 'Start halus',
    'fieldHelp.softStart': 'Berakselerasi dengan halus dari keadaan diam.',
    'field.softStartGrade': 'Tingkat start halus',
    'fieldHelp.softStartGrade':
        'Manual menyebutkan bahwa nilai lebih tinggi memberi lebih banyak tenaga saat mulai berjalan.',
    'field.secureBoot': 'Start aman',
    'fieldHelp.secureBoot':
        'Sakelar pengaman harus digunakan sebelum kendaraan berjalan. Tanpa sakelar seperti itu, kendaraan mungkin tidak berjalan sama sekali. Perangkat lunak asli menyebutnya "Secure boot".',
    'field.model': 'Model',
    'fieldHelp.model':
        'Seperti yang dilaporkan kontroler. Mungkin tidak sama dengan label. Adaptor biru USB ke CAN menampilkan EM-100S (20) untuk setiap kontroler.',
    'field.brand': 'Merek',
    'fieldHelp.brand':
        'Produsen kendaraan. Pengaruh sebagian besar angka tidak diketahui.',
    'field.softwareVersion': 'Versi firmware',
    'fieldHelp.softwareVersion':
        'Versi yang berbeda dapat melaporkan nomor yang sama. Adaptor biru USB ke CAN menampilkan 2.32 untuk setiap kontroler.',
    'field.hardwareVersion': 'Versi perangkat keras',

    'fieldHelp.hardwareVersion':
        'Mungkin tidak tepat. Adaptor biru USB ke CAN menampilkan 1.13 untuk setiap kontroler.',
    'field.maxRpmGear1': 'Kecepatan gigi rendah',
    'fieldHelp.maxRpmGear1':
        'Putaran tertinggi motor penggerak di gigi rendah, dalam persen dari "Kecepatan kontrol turunan". Hanya berfungsi selama kontrol turunan aktif.',
    'field.maxRpmGear2': 'Kecepatan gigi sedang',
    'fieldHelp.maxRpmGear2':
        'Putaran tertinggi motor penggerak di gigi sedang, dalam persen dari "Kecepatan kontrol turunan". Hanya berfungsi selama kontrol turunan aktif.',
    'field.maxRpmGear3': 'Kecepatan gigi tinggi',
    'fieldHelp.maxRpmGear3':
        'Putaran tertinggi motor penggerak di gigi tinggi, dalam persen dari "Kecepatan kontrol turunan". Hanya berfungsi selama kontrol turunan aktif.',
    'field.gear1AmpMax': 'Arus gigi rendah',
    'fieldHelp.gear1AmpMax':
        'Dalam persen dari arus baterai tertinggi. Nilai lebih rendah berarti lebih sedikit tenaga.',
    'field.gear2AmpMax': 'Arus gigi sedang',
    'fieldHelp.gear2AmpMax':
        'Dalam persen dari arus baterai tertinggi. Nilai lebih rendah berarti lebih sedikit tenaga.',
    'field.gearChangingSwitch': 'Pengendali gigi',
    'fieldHelp.gearChangingSwitch':
        'Tombol untuk gigi berikutnya, atau sakelar dengan satu posisi untuk tiap gigi. Fungsi sebuah port harus cocok.',
    'field.defaultGear': 'Gigi saat dihidupkan',
    'fieldHelp.defaultGear':
        'Hanya digunakan jika gigi diganti dengan tombol tekan.',
    'field.sportCurrentLimit': 'Batas arus mode sport',
    'fieldHelp.sportCurrentLimit':
        'Arus baterai tertinggi di semua gigi. Gigi rendah dan sedang mendapat persentase darinya. Nilai lebih tinggi memberi lebih banyak tenaga dan panas.',
    'field.fluxWeakening': 'Pelemahan fluks mode sport',
    'fieldHelp.fluxWeakening':
        'Memutar motor penggerak lebih cepat, dengan torsi lebih kecil. Versi lama hanya menggunakan ini dalam mode sport, versi baru di setiap gigi. Manual-manual menyebutkan 3000, 4000, dan 5000 sebagai nilai tertinggi. Yang aman tergantung motor penggerak.',
    'field.sportModeTimeLimit': 'Mode sport memiliki batas waktu',
    'fieldHelp.sportModeTimeLimit':
        'Mengizinkan arus tinggi mode sport hanya selama waktu di bawah, untuk mencegah panas berlebih. Perangkat lunak asli menyebutnya "Automatic logout".',
    'field.sportModeDuration': 'Durasi mode sport',
    'fieldHelp.sportModeDuration':
        'Waktu terlama dalam mode sport. Di satu versi firmware, dengan arus tinggi di gigi mana pun.',
    'field.sportModeRecoveryTime': 'Waktu pemulihan mode sport',
    'fieldHelp.sportModeRecoveryTime':
        'Waktu tunggu setelah itu sampai mode sport berfungsi lagi. Di satu versi firmware, arus tinggi di gigi mana pun.',
    'field.speedLimiter': 'Pembatas kecepatan',
    'fieldHelp.speedLimiter':
        'Membatasi kecepatan ke persentase di bawah. Juga dapat menjadi fungsi sebuah port. Votol menyebutkan bahwa gigi tidak dapat diganti selama ini aktif.',
    'field.speedLimit': 'Kecepatan terbatas',
    'fieldHelp.speedLimit': 'Dalam persen dari kecepatan tertinggi.',
    'field.reverseSpeedMax': 'Kecepatan mundur',
    'fieldHelp.reverseSpeedMax': 'Dalam persen dari kecepatan tertinggi.',
    'field.cruiseControl': 'Cruise control',
    'fieldHelp.cruiseControl':
        'Menjaga kecepatan tanpa gas. Mengerem atau hal lain apa pun yang Anda lakukan mengakhirinya. Memerlukan port dengan fungsi cruise.',
    'field.hillDescentControlHDC': 'Kontrol turunan (HDC)',
    'fieldHelp.hillDescentControlHDC':
        'Membatasi motor penggerak ke kecepatan di bawah, dan mengerem di atasnya. Batas kecepatan lainnya hanya berfungsi selama ini aktif. Program Votol yang lebih baru menyebutnya "Constant speed".',
    'field.hillDescentControlSpeed': 'Kecepatan kontrol turunan',
    'fieldHelp.hillDescentControlSpeed':
        'Putaran tertinggi motor penggerak. Kontrol turunan mengerem di atasnya. Batas untuk gigi, pembatas kecepatan, mundur, dan bantuan dorong adalah persentase darinya.',
    'field.hillHoldControlHHC': 'Penahan di tanjakan (HHC)',
    'fieldHelp.hillHoldControlHHC':
        'Mencegah kendaraan mundur saat mulai berjalan di tanjakan, untuk beberapa saat. Memanaskan kontroler. Sebuah manual menyebutkan bahwa ini untuk kendaraan roda tiga.',
    'field.movingVehicleBooster': 'Bantuan dorong',
    'fieldHelp.movingVehicleBooster':
        'Motor penggerak membantu saat Anda mendorong kendaraan. Perangkat lunak asli menyebutnya "Moving vehicle booster".',
    'field.movingVehicleBoosterSpeed': 'Kecepatan bantuan dorong',
    'fieldHelp.movingVehicleBoosterSpeed':
        'Dalam persen dari putaran tertinggi motor penggerak. Manual-manual menyebutkan kecepatan berjalan kaki, paling tinggi 3 km/h.',
    'field.movingVehicleBoosterTorque': 'Torsi bantuan dorong',

    'fieldHelp.movingVehicleBoosterTorque':
        'Seberapa kuat motor penggerak membantu. Tanpa satuan.',
    'field.motorVType': 'Jenis motor penggerak',
    'fieldHelp.motorVType':
        'Letak magnet di rotor: di permukaannya (biasa untuk motor hub), atau di dalam berbentuk V (biasa untuk motor mid-drive).',
    'field.polePairs': 'Pasang kutub',
    'fieldHelp.polePairs':
        'Pasangan kutub magnet di motor penggerak. Tanyakan kepada pembuatnya. Angka yang salah memberi kecepatan yang salah.',
    'field.hallShiftAngle': 'Sudut sensor Hall',
    'fieldHelp.hallShiftAngle':
        'Bagaimana sensor posisi (sensor Hall) ditempatkan di motor penggerak. Manual-manual menyebutkan bahwa biasanya -60 untuk motor hub.',
    'field.exchangeHallYellowBlue': 'Tukar kabel Hall kuning dan biru',
    'fieldHelp.exchangeHallYellowBlue':
        'Seperti menukar dua kabel sensor tipis ini, agar cocok dengan motor penggerak.',
    'field.exchangePhaseBlueGreen': 'Tukar kabel fase biru dan hijau',
    'fieldHelp.exchangePhaseBlueGreen':
        'Seperti menukar dua kabel motor penggerak tebal ini, agar cocok dengan motor penggerak.',
    'field.motorRotationReversed': 'Arah motor penggerak',
    'fieldHelp.motorRotationReversed':
        'Ke arah mana motor penggerak berputar saat berjalan maju. Tergantung cara pemasangannya.',
    'field.motorKP': 'KP kontrol arus',
    'fieldHelp.motorKP':
        'Seberapa kuat kontroler mengoreksi arus motor penggerak. Turunkan jika motor penggerak berisik. Satu manual menyebutkan agar ini tidak diubah. Di versi lama, ini adalah pelemahan fluks di gigi tinggi.',
    'field.fluxWeakeningKI': 'KI kontrol arus',
    'fieldHelp.fluxWeakeningKI':
        'Mengoreksi kesalahan arus motor penggerak yang menetap. Jika motor penggerak bergetar pada kecepatan tinggi, ubah hanya 50 setiap kali: dua manual menaikkannya, satu menurunkannya. Perangkat lunak asli menyebutnya "Flux-Weakening Value".',
    'field.weakFluxCalibration': 'Koefisien pelemahan fluks',
    'fieldHelp.weakFluxCalibration':
        'Menyetel halus sumbu motor penggerak ketika pelemahan fluks membuat motor penggerak lebih cepat. Manual melakukannya sambil melihat nilai sumbu motor penggerak, dan menganggap ini tidak perlu diubah.',
    'field.fluxCompensation': 'Kompensasi pelemahan fluks',
    'fieldHelp.fluxCompensation':
        'Membagi arus motor penggerak untuk torsi terbesar (MTPA). Untuk motor hub, manual-manual menyebutkan 15, atau 10 sampai 20. Motor mid-drive memerlukan lebih.',
    'field.overModulation': 'Overmodulasi (KD)',
    'fieldHelp.overModulation':
        'Sedikit lebih banyak kecepatan dari tegangan yang sama. Satu manual menyebutkan 0 sampai 14 untuk motor hub dan 10 sampai 20 untuk motor mid-drive, manual lain menyebutkan agar ini tidak diubah.',
    'field.damping': 'Peredaman',
    'fieldHelp.damping':
        'Mencegah motor penggerak berputar sendiri. Jika terlalu tinggi, motor penggerak berhenti terlalu cepat dan berisik saat diam. Manual menyebutkan 10 sampai 30. Versi lain menggunakan ini untuk kontrol traksi, dengan angka yang jauh lebih tinggi.',
    'field.startPhaseCurrent': 'Arus fase awal',
    'fieldHelp.startPhaseCurrent':
        'Batas arus fase di awal akselerasi. Nilai lebih tinggi membuat awal lebih kuat. Di versi lama, ini adalah pelemahan fluks di gigi sedang.',
    'field.phaseLimitCurrent': 'Arus fase yang dikurangi',
    'fieldHelp.phaseLimitCurrent':
        'Arus fase yang diizinkan sepanjang waktu. Lebih dari itu hanya diizinkan selama waktu proteksi di bawah.',
    'field.phaseLimitTime': 'Waktu proteksi',
    'fieldHelp.phaseLimitTime':
        'Berapa lama arus di atas arus fase yang dikurangi diizinkan, untuk melindungi kapasitor. Tanpa satuan.',
    'field.motorHighTemp': 'Motor penggerak: mulai mengurangi tenaga',
    'fieldHelp.motorHighTemp':
        'Tenaga turun mulai dari suhu ini. Memerlukan port dengan sensor suhu motor penggerak yang benar.',
    'field.motorOverTemp': 'Motor penggerak: berhenti',
    'fieldHelp.motorOverTemp':
        'Motor penggerak tidak mendapat tenaga mulai dari suhu ini. Atur di antara dua suhu lainnya. Memerlukan port dengan sensor suhu motor penggerak yang benar.',
    'field.motorMaxTemp': 'Motor penggerak: akhir pengurangan tenaga',
    'fieldHelp.motorMaxTemp':
        'Suhu saat tenaga akan mencapai nol, tetapi motor penggerak sudah berhenti pada suhu di atas. Nilai lebih rendah membuat tenaga turun lebih cepat. Votol menyebutkan 10 °C (18 °F) lebih tinggi dari yang di atas. Memerlukan port dengan sensor suhu motor penggerak yang benar.',
    'field.controllerTempLimit': 'Kontroler: mulai mengurangi tenaga',
    'fieldHelp.controllerTempLimit':
        'Tenaga turun mulai dari suhu ini, dan berhenti pada suhu sekitar 20 °C (36 °F) lebih tinggi. Satu versi firmware menggunakan 120 °C sebagai ganti nilai di bawah 51 °C atau di atas 199 °C. Sebagian versi tidak menggunakan ini, atau menggunakannya untuk hal lain.',
    'field.regenerativeBrakingEBS': 'Pengereman regeneratif (EBS)',
    'fieldHelp.regenerativeBrakingEBS':
        'Seberapa kuat motor penggerak mengerem dan mengisi baterai. Nilai yang terlalu tinggi dapat membuat roda-roda selip di jalan basah. Manual-manual menyebutkan 8 sampai 20 % untuk roda dua, dan 20 sampai 30 % untuk roda tiga atau empat. 0 berarti nonaktif, untuk baterai yang tidak dapat diisi dengan cara ini.',
    'field.lowBrake': 'Rem low',
    'fieldHelp.lowBrake':
        'Sakelar rem yang terhubung ke ground. Versi lain menyebutnya "Motor noise reduction", dan menyebutkan agar "Koefisien pelemahan fluks" dinaikkan 25 bersamanya, atau motor penggerak berputar terlalu cepat pada kecepatan tinggi.',
    'field.speedometerOutputOneLin': 'Sinyal spidometer',
    'fieldHelp.speedometerOutputOneLin':
        'Yang diperlukan layar kendaraan. Fungsi sebuah port harus cocok.',
    'field.speedometerAdjustment': 'Koreksi spidometer',
    'fieldHelp.speedometerAdjustment':
        'Mengoreksi layar kendaraan, bukan kecepatan kendaraan. Di satu versi firmware, 9428 berarti tanpa koreksi. Jika bukan itu: kecepatan sebenarnya dibagi kecepatan yang ditampilkan, dikali 64, dibulatkan, dikali 256. Sebagian versi tidak menggunakan ini, atau menggunakannya untuk hal lain. Kalau begitu, biarkan.',

    // Ports
    'portPart.Fud': 'Varian',
    'portPartHelp.Fud':
        'Perangkat lunak asli hanya menyebutnya F, U, dan D. Dengan keluaran spidometer Hall, F adalah untuk angka dan U untuk kecepatan.',
    'portPart.Io': 'Arah',
    'portPartHelp.Io':
        'Apakah kontroler membaca pin ini (sakelar) atau memberi keluaran padanya (lampu). Harus cocok dengan fungsinya.',
    'portPart.La': 'Level aktif lain',
    'portPartHelp.La':
        'Membalik tegangan mana yang mengaktifkan fungsi. LA di perangkat lunak asli.',
    'portPart.Program': 'Fungsi',
    'portPartHelp.Program':
        'Harus cocok dengan apa yang terhubung, dan pengaturan lain dari fungsi itu. CAN ID di sini dapat membuat kontroler tidak terjangkau oleh program.',
    'portPart.Sw': 'Momentary (kembali sendiri)',
    'portPartHelp.Sw':
        'Untuk tombol yang kembali sendiri, bukan sakelar. SW di perangkat lunak asli.',
    'portPartOriginal.Fud': 'Page 5, F/U/D',
    'portPartOriginal.Io': 'Page 5, IO',
    'portPartOriginal.La': 'Page 5, LA',
    'portPartOriginal.Program': 'Page 5, {number}: {name}',
    'portPartOriginal.Sw': 'Page 5, SW',
    'ports.activeLevel': 'level aktif lain (LA)',
    'ports.input': 'Masukan',
    'ports.momentary': 'momentary (SW)',
    'ports.nothing.94': 'Tidak melakukan apa-apa di firmware 94.',
    'ports.nothing.30': 'Tidak melakukan apa-apa di firmware 30.',
    'ports.nothing.both': 'Tidak melakukan apa-apa di firmware 94 dan 30.',
    'ports.output': 'Keluaran (IO)',
    'ports.unknown': 'Fungsi tidak dikenal',
    'ports.unknownGroup': 'Fungsi tidak dikenal',
    'ports.variant': 'varian {mode}',
    'portFunction.0': 'Tidak digunakan',
    'portFunction.1': 'Sakelar kecepatan rendah',
    'portFunction.2': 'Lampu gigi rendah',
    'portFunction.3': 'Lampu gigi sedang',
    'portFunction.4': 'Lampu gigi tinggi',
    'portFunction.5': 'Sakelar kecepatan tinggi',
    'portFunction.6': 'Tombol gigi',
    'portFunction.7': 'Antimaling',
    'portFunction.8': 'Limp home',
    'portFunction.9': 'Mundur',
    'portFunction.10': 'Layar satu kabel',
    'portFunction.11': 'Standar samping',
    'portFunction.12': 'Keluaran spidometer Hall',
    'portFunction.13': 'Start halus',
    'portFunction.14': 'Tombol cruise control',
    'portFunction.15': 'Rem, aktif high',
    'portFunction.16': 'Parkir',
    'portFunction.17': 'Mode sport',
    'portFunction.19': 'Penghenti darurat (start aman di sebagian versi)',
    'portFunction.23': 'Pembatas kecepatan',
    'portFunction.24': 'Pengereman elektronik aktif atau nonaktif',
    'portFunction.25': 'Cruise control dan limp home',
    'portFunction.26': 'Gigi dan limp home',
    'portFunction.27': 'Rem, aktif low',
    'portFunction.29': 'Parkir dan limp home',
    'portFunction.30': 'Mundur selama ditekan',
    'portFunction.31': 'Kontrol turunan nonaktif',
    'portFunction.32': 'Pemilihan tegangan',
    'portFunction.33': 'Cruise control otomatis',
    'portFunction.34': 'Tombol maju (drive)',
    'portFunction.35': 'Tombol mundur',
    'portFunction.36': 'Kontrol rem elektronik',
    'portFunction.37': 'Sensor suhu motor penggerak KTY83-122',
    'portFunction.38': 'Pre-charge',
    'portFunction.39': 'Relai utama',
    'portFunction.46': 'Dua gigi',
    'portFunction.47': 'Empat gigi',
    'portFunction.49': 'Pengaktifan gas',
    'portFunction.50': 'Pengaktifan meluncur (coasting)',
    'portFunction.51': 'Sensor suhu motor penggerak KTY84-150',
    'portFunction.52': 'Sensor suhu motor penggerak MF52-103 (B3380)',
    'portFunction.53': 'Gigi naik',
    'portFunction.54': 'Gigi turun',
    'portFunction.55': 'Parkir, mungkin masuk atau keluar sendiri',
    'portFunction.56': 'Baterai timbal-asam atau litium',
    'portFunction.58': 'Cruise control dan mundur',
    'portFunction.60': 'Sakelar jok',
    'portFunction.61': 'Kipas',
    'portFunction.65': 'Kontrol traksi nonaktif',
    // Only names in the original software say what these do, except for
    // self-learning, which has a manual. Some versions have them in Chinese,
    // and those don't always agree with the others.
    'portFunction.21': 'Self-learning, motor penggerak mungkin berputar',
    'portFunction.40': 'Rem, aktif high (plus)',
    'portFunction.41': 'Rem, aktif low (plus)',
    'portFunction.42': 'Arah motor penggerak (+180° di sebagian versi)',
    'portFunction.44':
        'Arah motor penggerak (120, atau 120N di sebagian versi)',
    'portFunction.45': 'Arah motor penggerak (60, atau 120P di sebagian versi)',
    'portFunction.57': 'Deteksi penahan parkir',
    'portFunction.63': 'Gas melalui CAN',
    'portFunction.64': 'Parkir, mundur, cruise control, dan limp home',
    'portFunction.66': 'Parkir, mundur, gigi, dan limp home',
    'portFunction.67': 'Interlock kunci kontak',
    // Their names say little. These are what firmware 94 does.
    'portFunction.18': 'Opsi pengereman dan gas',
    'portFunction.43':
        'Sakelar kecepatan rendah, bersama sakelar kecepatan tinggi',
    'portFunction.62': 'Rem magnetik (lampu atau gas di sebagian versi)',
    'portFunction.70': 'Mundur dengan tekan lama',
    'portFunction.118': 'Limited slip untuk dua kontroler',
    'portFunction.119': 'Gas halus',
    // The CAN ID of the controller
    'portFunction.120': 'CAN ID H',
    'portFunction.121': 'CAN ID G',
    'portFunction.122': 'CAN ID F',
    'portFunction.123': 'CAN ID E',
    'portFunction.124': 'CAN ID D',
    'portFunction.125': 'CAN ID C',
    'portFunction.126': 'CAN ID B',
    'portFunction.127': 'CAN ID A',
    'portFunctionHelp.6':
        'Di firmware 94, 260S, EM100GT, dan FD, menahan tombol ini saat kendaraan hampir diam juga mengaktifkan mundur, jika port lain memiliki fungsi yang dapat mundur, seperti "Mundur". Tombol ini mungkin tidak mengakhirinya. Mematikan kendaraan mengakhirinya.',
    'portFunctionHelp.18':
        'Di firmware 94 dan 30, opsi port ini mengubah cara kendaraan berjalan, dan pinnya tidak digunakan. "Momentary (kembali sendiri)": motor penggerak mengerem saat gas dilepas, sekuat yang ditentukan "Pengereman regeneratif (EBS)". "Level aktif lain": dengan gas terbuka sebagian, tenaga berkurang saat motor penggerak berputar lebih cepat. Dengan keduanya, motor penggerak mungkin juga mengerem saat gas terbuka. Jika beberapa port memiliki fungsi ini atau CAN ID, hanya satu di antaranya yang berlaku.',
    'portFunctionHelp.30':
        'Di firmware 30 dan banyak versi lain, kendaraan berjalan mundur sendiri tanpa gas selama fungsi ini aktif. Di firmware 94, 260S, dan beberapa versi lain, gas tidak berpengaruh selama fungsi ini aktif, mungkin juga setelah itu sampai kendaraan dimatikan. Di sana, kendaraan mungkin juga berjalan sendiri.',
    'portFunctionHelp.43':
        'Di firmware 94 dan 30: kecepatan rendah saat hanya ini yang aktif, mode sport saat hanya "Sakelar kecepatan tinggi" di port lain yang aktif, dan kecepatan sedang selain itu.',
    'portFunctionHelp.52':
        'Di firmware 94 dan 30, kontroler tidak mengukur suhu motor penggerak dengan ini. Kontroler selalu menampilkan 25 °C, dan tidak melindungi motor penggerak dari panas. Versi lain mungkin menggunakannya.',
    'portFunctionHelp.62':
        'Di firmware 94, rem ini menahan selama kendaraan diam dan gas dilepas. Rem ini selalu menggunakan pin kontroler yang sama, bukan port ini. Setelah gangguan apa pun, rem aktif bahkan saat berkendara, dan tetap aktif sampai kendaraan dimatikan.',
    'portFunctionHelp.70':
        'Di firmware 94 dan 260S, menahan tombol saat kendaraan hampir diam mengaktifkan mundur, dan tekan singkat mengakhirinya. Port lain memerlukan fungsi yang dapat mundur, seperti "Cruise control dan limp home".',
    'portFunctionHelp.118':
        'Di firmware 94, ini untuk dua kontroler yang saling terhubung melalui CAN. Dengan hanya satu, ini dapat membuat motor penggerak tetap sangat lambat.',
    'portFunctionHelp.119':
        'Di firmware 94, gerakan gas yang kecil bekerja lebih halus, kecuali dalam mode sport.',

    // Dangerous
    'dangerous.intro':
        'Ini dapat membuat kendaraan bergerak, atau membuat kontroler berhenti berfungsi.',
    'dangerous.canId': 'CAN ID',
    'dangerous.canIdHelp':
        'Dipilih dengan port PD15 di tab Port, dengan "CAN ID A" sampai "CAN ID H". Kebanyakan program hanya dapat menjangkau kontroler di A. Revvia menemukan yang lain dengan "Coba lagi".',
    'dangerous.canIdNone':
        'Tidak ada port yang memilihnya, jadi kemungkinan yang berlaku adalah standarnya (A).',
    'dangerous.canIdPort': 'dipilih oleh port {name}',
    'dangerous.restart': 'Mulai ulang',
    'dangerous.restartHelp':
        'Ini memutus tenaga penggerak selama beberapa detik. Ini juga menghapus gangguan yang sudah berlalu.',
    'dangerous.restartLearning':
        '⚠ Self-learning mungkin aktif. Jika demikian, motor penggerak mungkin berputar sendiri saat kontroler mulai berikutnya.',
    'dangerous.restartSilent':
        'Kontroler tidak menjawab, jadi Revvia tidak dapat melihat apakah motor penggerak sedang berputar. Memulai ulang memutus tenaga penggerak.',
    'dangerous.remote': 'Kendali jarak jauh',
    'dangerous.firmware': 'Pemasangan firmware',

    // Firmware
    'firmware.title': 'Pemasangan firmware',
    'firmware.open': 'Buka firmware',
    'firmware.dangerTitle': 'Ini dapat melumpuhkan kendaraan',
    'firmware.dangerFile':
        'Hanya gunakan file yang persis untuk kontroler ini. File yang salah dapat membuatnya tidak dapat digunakan lagi.',
    'firmware.dangerFail':
        'Jika pengunggahan gagal, kendaraan tidak berjalan sampai pengunggahan lain berhasil.',
    'firmware.dangerReady':
        'Isi baterai, cabut pengisi daya, dan parkirkan kendaraan.',
    'firmware.needAdapter':
        'Hubungkan dahulu dengan Revvia CAN Bridge, adaptor CAN USB, atau adaptor USB biru.',
    'firmware.silent':
        'Kontroler tidak menjawab. Lanjutkan hanya jika sebelumnya ada pengunggahan yang gagal.',
    'firmware.waiting': 'Menunggu jawaban dari kontroler.',
    'firmware.choose': 'Pilih file',
    'firmware.known': 'Versi {version} untuk "{controller}"',
    'firmware.unknown': 'Firmware tidak dikenal. File tidak rusak.',
    'firmware.unknownQuestion':
        'Revvia tidak mengenal file ini. Apakah Anda yakin bahwa file ini untuk kontroler ini?',
    'firmware.silentQuestion':
        'Revvia tidak dapat memeriksa apa yang terhubung. Apakah itu adaptor biru dengan selotip hitam, dan apakah file ini untuk kontroler ini?',
    'firmware.silentQuestionDirect':
        'Revvia tidak dapat memeriksa apa yang terhubung. Apakah file ini untuk kontroler ini?',
    'firmware.start': 'Unggah',
    'firmware.phase.reading': 'Membaca pengaturan',
    'firmware.phase.storing': 'Mengirim file ke adaptor',
    'firmware.phase.installing':
        'Adaptor memperbarui kontroler. Ini memerlukan waktu sekitar 15 detik. Jangan cabut atau matikan apa pun.',
    'firmware.phase.sending':
        'Mengirim file ke kontroler. Jangan cabut atau matikan apa pun.',
    'firmware.phase.checking':
        'Menunggu kontroler, paling lama satu menit. Jangan cabut atau matikan apa pun.',
    'firmware.result.cancelled': 'Dibatalkan. Kontroler tidak diubah.',
    'firmware.result.notStarted': 'Tidak ada yang diunggah ke kontroler.',
    'firmware.result.same': 'Kontroler menjawab, dan pengaturannya sama.',
    'firmware.result.different':
        'Kontroler menjawab, tetapi beberapa pengaturan berbeda. Pengaturan sebelumnya ada di file yang baru saja disimpan.',
    'firmware.result.answers': 'Kontroler menjawab lagi.',
    'firmware.result.silent': 'Kontroler tidak menjawab.',
    'firmware.result.interrupted':
        'Pengunggahan tidak selesai. Kontroler sekarang mungkin tidak memiliki firmware yang berfungsi.',
    'firmware.confirmed': 'Kontroler telah mengonfirmasi firmware baru.',
    'firmware.signals':
        'Hanya adaptor yang tahu bagaimana pembaruan berakhir. Dua bip cepat dan lampu hijau: berhasil. Tiga bip dan lampu merah berkedip: gagal, jadi unggah lagi file itu.',
    'firmware.retry':
        'Pertama, biarkan semuanya apa adanya sampai adaptor berbunyi bip tiga kali, atau selama 2 menit. Adaptor mungkin masih bekerja. Lalu matikan kendaraan, dan hidupkan lagi setelah 30 detik. Cabut adaptor, pasang lagi, dan hubungkan. Jika kontroler tidak menjawab, unggah lagi file yang sama.',
    'firmware.retryDirect':
        'Hubungkan lagi jika koneksi berakhir. Lalu unggah lagi file yang sama. Jika kontroler tidak meminta file itu, biarkan adaptor tetap terpasang, matikan kendaraan, dan hidupkan lagi setelah 30 detik. Lalu unggah lagi file itu. Jika Revvia tidak dapat terhubung, matikan kendaraan, mulai menghubungkan, dan hidupkan kendaraan saat Revvia memintanya.',
    'firmware.again': 'Kembali',
    'problem.firmwareFile':
        'Ini bukan firmware untuk kontroler dengan CAN bus, atau file rusak.',
    'problem.firmwareChannel':
        'Kontroler memakai kanal CAN lain. Pindahkan dahulu ke kanal A.',
    'problem.firmwareAdapter':
        'Adaptor ini tidak dapat mengunggah firmware. Gunakan Revvia CAN Bridge, adaptor CAN USB, atau adaptor USB biru.',
    'problem.firmwareRefused':
        'Adaptor tidak menerima file. Pasang lagi adaptor, hubungkan, dan coba lagi.',
    'problem.firmwareBusy':
        'Adaptor tidak menjawab. Adaptor mungkin masih bekerja, jadi tunggu 2 menit. Lalu pasang lagi adaptor, hubungkan, dan coba lagi.',
    'problem.firmwareNotSent':
        'Tidak ada yang dikirim ke kontroler. Putuskan koneksi adaptor lain, hubungkan lagi, dan coba lagi.',
    'problem.firmwareNoStart': 'Kontroler tidak meminta file.',
    'problem.firmwareStopped': 'Kontroler tidak menerima seluruh file.',
    'problem.firmwareUnsure':
        'Adaptor tidak mengonfirmasi seluruh file. Unggah lagi, kecuali jika adaptor berbunyi dua bip cepat.',

    'remote.title': 'Kendali jarak jauh',
    'remote.open': 'Buka kendali jarak jauh',
    'remote.dangerTitle': 'Motor penggerak akan berputar',
    'remote.dangerWheel':
        'Letakkan kendaraan pada penyangga, dengan roda-roda penggerak terangkat dari tanah.',
    'remote.dangerSwitch':
        'Pastikan sakelar kendaraan dalam jangkauan. Itu satu-satunya cara menghentikan yang selalu berfungsi.',
    'remote.dangerIgnored':
        'Selama itu, parkir, gas, rem, dan standar samping tidak berpengaruh.',
    'remote.confirm':
        'Kendaraan berada pada penyangga, dengan roda-roda penggerak terangkat dari tanah, dan saya dapat menjangkau sakelar kendaraan.',
    'remote.level': 'Gas tertinggi',
    'remote.percent': '{percent}%',
    'remote.offline': 'Hubungkan ke kontroler dahulu.',
    'remote.start': 'Ambil kendali',
    'remote.stop': 'BERHENTI',
    'remote.forward': 'Tahan untuk maju',
    'remote.reverse': 'Tahan untuk mundur',
    'remote.stillTurning':
        'Motor penggerak masih berputar. Tunggu sampai motor itu diam, lalu tekan lagi.',
    'remote.throttle': 'Gas',
    'remote.phase.reading': 'Membaca pengaturan',
    'remote.phase.watching': 'Memeriksa bahwa motor penggerak diam',
    'remote.phase.taking': 'Mengambil kendali',
    'remote.phase.ready': 'Siap. Tahan tombol untuk memutar motor penggerak.',
    'remote.phase.running': 'Berjalan. Lepaskan tombol untuk melepas gas.',
    'remote.phase.stopping': 'Mengembalikan kendali',
    'remote.phase.coasting': 'Menunggu sampai motor penggerak diam',
    'remote.mayTurn':
        'Motor penggerak mungkin masih berputar. Matikan kendaraan.',
    'remote.oldFault':
        '"Kesalahan gas" adalah normal setelah kendali jarak jauh. Itu hilang ketika Anda berkendara atau memulai ulang kendaraan.',
    'remote.gear':
        'Gigi sekarang adalah Sedang. Pilih lagi gigi Anda sebelum berkendara.',
    'remote.again': 'Mulai lagi',
    'remote.ended':
        'Anda menghentikannya. Kendaraan memegang kendalinya kembali.',
    'remote.reason.answer': 'Dihentikan: kontroler tidak menjawab.',
    'remote.reason.battery':
        'Tegangan baterai {voltage} V berada di luar batas kontroler.',
    'remote.reason.calibration':
        'Kalibrasi tegangan atau arus di kontroler tidak biasa, sehingga kendali jarak jauh tidak aman.',
    'remote.reason.current':
        'Dihentikan: {current} A terlalu besar untuk motor penggerak tanpa beban. Periksa bahwa tidak ada yang menghalanginya.',
    'remote.reason.fault': 'Kontroler melaporkan: {faults}',
    'remote.reason.hidden': 'Dihentikan: aplikasi tidak lagi ada di layar.',
    'remote.reason.idle':
        'Dihentikan: tidak ada tombol yang digunakan selama satu menit.',
    'remote.reason.left': 'Dihentikan: Anda meninggalkan halaman.',
    'remote.reason.lost':
        'Koneksi gagal, atau tab lain menggunakannya. Kontroler berhenti sendiri setengah detik setelah pesan terakhir.',
    'remote.reason.moving':
        'Motor penggerak berputar dengan {rpm} RPM. Tunggu sampai motor itu diam.',
    'remote.reason.brake': 'Rem aktif. Lepaskan rem, dan mulai lagi.',
    'remote.reason.notTaken':
        'Kontroler tetap dalam parkir dan tidak menerima kendali jarak jauh.',
    'remote.reason.otherButton': 'Dihentikan: kedua arah ditekan.',
    'remote.reason.paused':
        'Dihentikan: browser menjeda aplikasi selama {ms} ms. Tutup aplikasi lain dan coba lagi.',
    'remote.reason.speed':
        'Dihentikan: {rpm} RPM lebih dari yang diharapkan untuk gas ini.',
    'remote.reason.throttle':
        'Tegangan gas di kontroler tidak cocok satu sama lain. Periksa dahulu.',
    'remote.reason.unread':
        'Pengaturan dibaca dua kali, dan hasilnya tidak sama. Coba lagi.',
    'throttle.title': 'Kalibrasi gas',
    'throttle.open': 'Bandingkan dengan gas yang sebenarnya',
    'throttle.how': 'Cara mengukur',
    'throttle.measure': 'Ukur',
    'throttle.safety':
        'Letakkan kendaraan pada penyangga, dengan roda-roda penggerak terangkat dari tanah. Tanpa parkir, motor penggerak berputar dengan kecepatan penuh saat Anda membuka gas.',
    'throttle.wires':
        'Hanya sentuh kabel tipis gas, dan jangan pernah menghubungkan dua di antaranya. Kabel yang tebal membawa tegangan baterai yang berbahaya.',
    'throttle.stepStand':
        'Hidupkan kendaraan, dan biarkan dalam parkir jika kendaraan memilikinya.',
    'throttle.stepProbe':
        'Multimeter: volt DC, kabel merah di soket untuk V, bukan A. Probe hitam pada kabel ground, dari belakang konektor.',
    'throttle.stepSupply':
        'Probe merah pada kabel pasokan: sering mendekati 5 V.',
    'throttle.stepClosed':
        'Probe merah pada kabel sinyal, gas dilepas. Tiga pembacaan: setelah menutupnya perlahan, setelah membiarkannya menutup sendiri dengan cepat, dan sambil menggerakkan kabelnya.',
    'throttle.stepOpen':
        'Buka gas perlahan sampai ujung, hanya sesaat. Tiga pembacaan.',
    'throttle.closed': 'Tertutup',
    'throttle.opened': 'Terbuka penuh',
    'throttle.reading': 'Pembacaan {number}, dalam V',
    'throttle.supply': 'Kabel pasokan, dalam V',
    'throttle.needed':
        'Masukkan tegangan pasokan, sedikitnya dua pembacaan gas tertutup, dan satu pembacaan gas terbuka.',
    'throttle.spread':
        'Pembacaan pada posisi yang sama berbeda jauh. Gas mungkin seret, atau ada kontak yang mungkin buruk. Perbaiki itu sebelum Anda mengubah pengaturan.',
    'throttle.result': 'Bandingkan',
    'throttle.noSettings':
        'Hubungkan ke kontroler atau buka file untuk membandingkan.',
    'throttle.now': 'Sekarang {value}.',
    'throttle.suggested': 'Disarankan: {value}',
    'throttle.allFit':
        'Pengaturan cocok dengan gas Anda. Tidak perlu perubahan.',
    'throttle.someWrong':
        'Pengaturan yang tidak cocok dengan gas Anda: {count}',
    'throttle.use': 'Gunakan nilai yang disarankan',
    'throttle.verdict.close': 'Terlalu dekat dengan pengaturan di sebelahnya.',
    'throttle.verdict.creeps':
        'Terlalu rendah: motor penggerak dapat berputar sendiri.',
    'throttle.verdict.early': 'Rendah: gas penuh tercapai lebih awal.',
    'throttle.verdict.faults': 'Penggunaan normal menyebabkan gangguan gas.',
    'throttle.verdict.fits': 'Cocok.',
    'throttle.verdict.late':
        'Tinggi: bagian awal langkah gas tidak berpengaruh.',
    'throttle.verdict.never':
        'Terlalu tinggi: gas penuh tidak selalu tercapai.',
    'throttle.verdict.tight': 'Berfungsi, tetapi hanya pas-pasan.',
    'throttle.verdict.unnoticed':
        'Kabel putus atau korsleting mungkin tidak terdeteksi.',
    'throttle.problem.highOpen':
        'Gas terbuka: terlalu dekat dengan tegangan pasokan untuk mendeteksi korsleting. Ukur lagi, dan periksa gas.',
    'throttle.problem.lowClosed':
        'Gas tertutup: terlalu dekat dengan 0 V untuk mendeteksi kabel putus. Ukur lagi, dan periksa gas.',
    'throttle.problem.number': 'Masukkan angka seperti 1.25.',
    'throttle.problem.range':
        'Gas tertutup dan gas terbuka terlalu dekat satu sama lain untuk pengaturan yang aman. Ukur lagi, dan periksa gas.',
    'throttle.problem.swapped':
        'Tegangan harus naik saat gas dibuka. Ukur lagi, dan jangan hanya menukar angkanya. Jika tegangan memang turun, jangan gunakan pengaturan ini: motor penggerak dapat mulai dengan tenaga penuh.',
    'throttle.problem.voltage':
        'Tegangan ini tidak mungkin untuk gas. Pasokannya 3 sampai 5,5 V, dan sinyalnya lebih rendah.',

    // Ending the factory mode of a controller
    'unlock.title': 'Buka kunci kontroler',
    'unlock.intro':
        'Kontroler ini dalam mode pabrik, dengan angka 15 sebagai merek. Banyak orang menyebut ini batas busbar yang terkunci (busbar limit). Kontroler tidak menyimpan satu pun pengaturan yang Anda tulis, sehingga setelah mulai ulang pengaturan lama kembali.',
    'unlock.what':
        'Membuka kunci mengakhiri itu. Merek menjadi "Umum", dan pengaturan lainnya ditulis kembali seperti saat dibaca. Revvia menulis beberapa kali, dan memulai ulang kontroler setiap kali selesai menulis. Ini memakan waktu sekitar satu menit.',
    'unlock.limitRisk':
        'Kontroler juga mendapat nilai tertinggi baru yang dapat diatur untuk "Batas arus mode sport" dan "Batas arus pengisian". Arus yang terlalu besar dapat merusak baterai, kabel, dan kontroler, atau menimbulkan kebakaran.',
    'unlock.others':
        'Untuk "Batas tegangan lebih", "Batas arus fase", dan "Pelemahan fluks mode sport", nilai tertinggi yang dapat diatur menjadi nilai saat ini.',
    'unlock.limit': 'Arus tertinggi baru (A)',
    'unlock.range': '{min} sampai {max} A',
    'unlock.start': 'Buka kunci',
    'unlock.question':
        'Buka kunci kontroler ini, dan izinkan arus hingga {limit} A?',
    'unlock.keep':
        'Jangan matikan kendaraan, jangan sentuh gas, dan jangan tutup halaman ini.',
    'unlock.step.limits': 'Langkah 1 dari 3: batas baru',
    'unlock.step.brand': 'Langkah 2 dari 3: merek baru',
    'unlock.step.brandAgain': 'Langkah 2 dari 3: merek baru, sekali lagi',
    'unlock.step.undervoltage': 'Langkah 3 dari 3: mengakhiri mode pabrik',
    'unlock.step.restore':
        'Mengembalikan batas tegangan kurang ke nilai semula',
    'unlock.result.unlocked':
        'Kunci kontroler sudah terbuka dan kontroler menyimpan pengaturan lagi. Batas arus masih seperti sebelumnya. Anda dapat mengubahnya sekarang.',
    'unlock.result.locked':
        'Kontroler masih terkunci. Pengaturannya sama seperti sebelumnya.',
    'unlock.result.notRestarted':
        'Tidak ada yang menunjukkan bahwa kontroler telah dimulai ulang, jadi Revvia berhenti. Matikan lalu hidupkan kendaraan, dan hubungkan lagi. Kemudian bandingkan di halaman penulisan.',
    'unlock.result.different':
        'Kontroler tidak memiliki pengaturan yang seharusnya. Jangan gunakan kendaraan sampai pengaturannya benar. Halaman penulisan menunjukkan apa yang berbeda.',
    'unlock.result.failed':
        'Pembukaan kunci berhenti sebelum selesai. Matikan lalu hidupkan kendaraan, hubungkan lagi, dan bandingkan di halaman penulisan. Kemudian Anda dapat mencoba lagi.',
    'unlock.result.notStarted': 'Tidak ada yang dikirim ke kontroler.',
    'unlock.result.unstored':
        'Kontroler masih terkunci. Setelah mulai ulang, pengaturannya berbeda dari sebelumnya. Mungkin kontroler tidak pernah menyimpan pengaturan yang sebelumnya. Jangan gunakan kendaraan sampai pengaturannya benar. Kemudian Anda dapat mencoba lagi.',
    'unlock.undervoltageRisk':
        'Jangan gunakan kendaraan sebelum Anda membandingkan. Batas tegangan kurang mungkin 2,1 V, yang hampir tidak melindungi baterai.',
    'unlock.showWrite': 'Buka halaman penulisan',
    'unlock.cannot.notLocked':
        'Kontroler ini tidak terkunci. Angka mereknya bukan 15.',
    'unlock.cannot.fault':
        'Kontroler melaporkan gangguan pada dirinya sendiri atau memorinya, atau bahwa motor penggerak berputar saat tidak seharusnya. Revvia tidak membuka kuncinya dengan gangguan itu.',
    'unlock.cannot.edits': 'Urungkan perubahan Anda dahulu.',
    'unlock.cannot.learning':
        'Sebuah port diatur ke self-learning, sehingga motor penggerak mungkin berputar sendiri saat mulai ulang. Revvia tidak membuka kunci kontroler seperti itu.',
    'unlock.cannot.restart':
        'Kontroler mungkin menampilkan pengaturan yang tidak disimpannya. Matikan lalu hidupkan kendaraan, dan hubungkan lagi. Jika ada yang ditulis dengan Revvia, bandingkan dahulu di halaman penulisan. Jika pesan ini tetap ada, kontroler mungkin mengalami gangguan. Dengan gangguan itu, Revvia tidak dapat membuka kuncinya.',
    'unlock.cannot.which':
        'Nyatakan dahulu di halaman penulisan apakah ini kontroler yang telah ditulisi sebelumnya.',
    'unlock.cannot.unusual':
        'Membuka kunci dapat mengubah suatu pengaturan: ada arus atau tegangan yang sangat tinggi, atau batas tegangan kurang adalah 2,1 V.',

    'problem.unlockLimit': 'Masukkan bilangan bulat dari {min} sampai {max}.',
    'problem.unlockRefused':
        'Kontroler tidak seperti sebelumnya, jadi Revvia berhenti.',
    'problem.unlockFault':
        'Kontroler melaporkan gangguan pada dirinya sendiri atau memorinya, atau bahwa motor penggerak berputar saat tidak seharusnya. Jadi Revvia berhenti.',
};
