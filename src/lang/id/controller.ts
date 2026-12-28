import type { LanguageData } from '../../i18n/languages';

// The Indonesian texts of en-us-controller.ts, in the same order
export const idController: LanguageData = {
    'controller.title': 'Kontroler',
    'controller.editing':
        'Ketuk nama pengaturan untuk melihat fungsinya. Perubahan Anda tetap berada di aplikasi sampai Anda menulisnya ke kontroler atau menyimpannya sebagai file.',
    'controller.original': 'Perangkat lunak asli:',
    'controller.raw': 'Disimpan sebagai',
    'controller.unknownValue': 'Tidak diketahui',

    // What the connection is doing. These are in the header, so keep them short.
    'state.notConnected': 'Offline',
    'state.connecting': 'Menghubungkan',
    'state.reconnecting': 'Menyambung ulang',
    'state.reading': 'Membaca',
    'state.noAnswer': 'Tidak menjawab',
    'state.live': 'Langsung',
    'state.paused': 'Dijeda',
    'state.writing': 'Menulis',
    'state.comparing': 'Membandingkan',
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
    'action.showFaults': 'Tampilkan',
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
    'edit.unlimited':
        'Batasnya tidak diketahui. Berhati-hatilah dengan nilai yang jauh dari nilai aslinya.',
    'edit.was': 'Diubah, sebelumnya {value}',

    // The list of all changes
    'changes.back': 'Kembali ke pengaturan',
    'changes.dangerous': 'Berbahaya.',
    'changes.discard': 'Buang semua',
    'changes.discardQuestion':
        'Kembali ke pengaturan yang telah dibaca atau dibuka? Setelah itu, perubahan Anda hilang.',
    'changes.inController':
        'Anda juga memiliki perubahan pada pengaturan kontroler. Perubahan itu tidak ada di kontroler.',
    'changes.inControllerMaybe':
        'Anda juga memiliki perubahan pada pengaturan kontroler. Perubahan itu mungkin ada di kontroler.',
    'changes.inFile': 'Anda juga memiliki perubahan pada file yang dibuka.',
    'changes.many': '{count} perubahan',
    'changes.maybeInController': '{changes}, mungkin ada di kontroler',
    'changes.none': 'Tidak ada perubahan.',
    'changes.notWritten':
        'Perubahan ini hanya ada di aplikasi. Halaman berikutnya menulisnya ke kontroler, setelah Anda mengonfirmasinya. Anda juga dapat menyimpannya sebagai file.',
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
    'write.untested':
        'Penulisan belum pernah dicoba pada kontroler sungguhan, hanya pada kontroler simulasi. Fitur ini dibuat dari apa yang diketahui tentang perangkat lunak asli. Jangan mengandalkannya.',
    'write.help':
        'Pengaturan ini berubah di kontroler. Semua yang lain tetap seperti sekarang. Revvia lebih dahulu membaca pengaturan lagi dan menyimpan cadangan, kemudian menulis, lalu membacanya kembali untuk dibandingkan.',
    'write.paused':
        'Data langsung dihentikan, sehingga pengaturan tidak dibaca sekarang. Mulai data langsung untuk melanjutkan.',
    'write.source': 'Pengaturan ini berasal dari kontroler dengan: {source}',
    'write.summary':
        '{count}. Kotak yang harus dicentang di daftar ini: {needed}.',
    'write.allKnown':
        'Semua pengaturan dikirim. Dibandingkan dengan yang dibaca dari kontroler ini, {time}: {changes}',
    'write.allUnknown':
        'Semua pengaturan dikirim. Apa yang berubah tidak diketahui',
    'write.allUnknownEdited':
        'Semua pengaturan dikirim. Apa yang berubah tidak diketahui. Perubahan Anda sendiri: {changes}',
    'write.offline': 'Hubungkan ke kontroler untuk menulis ke kontroler itu.',
    'write.repairLink':
        'Cara orang lain memperbaiki kontroler yang tidak mempertahankan pengaturan',
    'write.cannot.noChanges': 'Tidak ada perubahan untuk ditulis.',
    'write.onlyLeftOut':
        'Tidak ada hal lain yang berbeda. Centang kotak di atas jika Anda ingin menulisnya.',
    'write.cannot.noController':
        'Pengaturan kontroler tidak diketahui saat ini. Pengaturan harus dibaca sebelum penulisan. Ini terjadi dengan sendirinya selama kontroler menjawab.',
    'write.cannot.noSettings': 'Tidak ada pengaturan untuk ditulis.',
    'write.cannot.otherModel':
        'Pengaturan ini berasal dari model kontroler lain, sehingga tidak dapat ditulis ke kontroler ini.',
    'write.cannot.unused':
        'Sesuatu yang Anda masukkan tidak dapat digunakan. Selesaikan atau urungkan dahulu.',
    'write.cannot.which':
        'Nyatakan dahulu kontroler mana ini. Pertanyaannya ada di atas.',
    'write.calibration':
        'Tulis kalibrasi juga: {fields}. Kalibrasi hanya berlaku untuk satu kontroler, dan pengaturan ini mungkin berasal dari kontroler lain.',
    'write.calibrationBack':
        'Tulis kembali kalibrasi juga: {fields}. Kalibrasi ini sebelumnya dibaca dari kontroler ini.',
    'write.can':
        'Tulis pengaturan CAN bus juga: kemungkinan {can}. Dengan pengaturan yang salah, mungkin tidak ada lagi adaptor CAN yang dapat menjangkau kontroler.',
    'write.origin.backup':
        'Pengaturan ini sebelumnya dibaca dari kontroler ini. Semua yang berbeda ditulis kembali, termasuk kalibrasi.',
    'write.origin.wanted':
        'Inilah yang seharusnya ada di kontroler ini. Pengaturan ini sudah dikirim, tetapi mungkin tidak pernah ada di kontroler.',
    'write.origin.otherBackup':
        'Pengaturan ini dibaca dari sebuah kontroler dengan perangkat ini, tetapi Revvia tidak tahu apakah itu kontroler ini. Jadi kalibrasi dan pengaturan CAN bus tetap seperti sekarang, kecuali jika Anda memilih yang lain.',
    'write.origin.file':
        'Revvia tidak tahu dari mana pengaturan ini berasal. Jadi kalibrasi dan pengaturan CAN bus tetap seperti sekarang, kecuali jika Anda memilih yang lain.',
    'write.blindOrigin.backup':
        'Pengaturan ini dibaca dari sebuah kontroler dengan perangkat ini, tetapi Revvia tidak tahu apakah itu kontroler ini. Semua isinya dikirim, termasuk kalibrasi dan pengaturan CAN bus, yang hanya berlaku untuk satu kontroler.',
    'write.blindOrigin.file':
        'Revvia tidak tahu dari mana pengaturan ini berasal. Semua isinya dikirim, termasuk kalibrasi dan pengaturan CAN bus, yang hanya berlaku untuk satu kontroler.',
    'write.edited': 'Ini perubahan Anda sendiri. Sebelumnya, nilainya: {value}',
    'write.unknownStays':
        'Data yang artinya tidak diketahui juga berbeda. Data itu tidak ditulis, karena tidak ada yang tahu apa fungsinya.',
    'write.unknownBlind':
        'Ada satu pengecualian: data yang artinya tidak diketahui juga berbeda, dan data itu dikirim seperti yang sebelumnya dimiliki kontroler ini, bukan seperti yang ada di pengaturan ini.',
    'can.setting': 'kanal {id}, {speed} (nomor {raw})',
    'can.automatic': 'kanal {id}, kecepatan otomatis (nomor {raw})',
    'write.unusual':
        'Revvia tidak akan mengizinkan nilai ini, atau tidak tahu apa fungsinya. Nilai ini mungkin berasal dari file yang rusak.',
    'write.riskAbove': 'Apa yang dapat terjadi dijelaskan di bagian atas.',
    'write.tick': 'Saya menginginkan perubahan ini',
    'write.tickField': 'Saya menginginkan perubahan ini: {field}',
    'write.checks': 'Sebelum menulis',
    'write.tickedAgain':
        'Pengaturan telah dibaca lagi dan hasilnya sama. Silakan konfirmasi lagi hanya yang berikut ini.',
    'write.tabs':
        'Tutup semua tab dan jendela Revvia yang lain. Tab dengan versi yang lebih lama tidak tahu bahwa tab itu harus menunggu selama tab ini menulis.',
    'write.noLocks':
        'Browser ini tidak dapat mencegah tab Revvia lain mengirim selama tab ini menulis. Jadi penting bahwa semuanya ditutup.',
    'write.missingOne': '1 kotak belum dicentang.',
    'write.missingMany': '{count} kotak belum dicentang.',
    'write.showMissing': 'Ke yang pertama',
    'write.check.canSetting':
        'Ini kemungkinan pengaturan CAN bus, dan nilainya berubah dari {from} menjadi {to}. Setelah itu, kontroler mungkin tidak dapat dijangkau dengan adaptor CAN.',
    'write.check.fault':
        'Kontroler melaporkan: {faults}. Dengan gangguan ini, kontroler mungkin menyimpan pengaturan dengan salah atau tidak menyimpannya sama sekali, atau motor penggerak mungkin berputar saat tidak seharusnya. Setelah penulisan sebelumnya, "Menulis ke memori" adalah normal sampai kontroler dimulai ulang, jadi matikan lalu hidupkan kendaraan dahulu. Saya tetap ingin menulis.',
    'write.check.backup':
        'Tidak ada cadangan baru, sehingga isi kontroler saat ini dapat hilang selamanya.',
    'write.check.canId':
        'Sebuah port memilih CAN ID. Setelah itu, kontroler mungkin tidak dapat dijangkau dengan adaptor ini.',
    'write.check.learning':
        'Sebuah port diatur ke self-learning. Motor penggerak mungkin berputar sendiri saat kontroler dihidupkan berikutnya. Motor penggerak terpasang dengan kuat, dan tidak ada orang di dekat roda.',
    'write.check.sameInFile':
        '{values} Isi file sama dengan isi kontroler. Saya ingin mempertahankannya.',
    'write.check.oldFunction': '{ports} Saya menginginkan fungsi yang baru.',
    'write.check.otherModel':
        'Nomor modelnya berbeda: {now} di kontroler, {other} di pengaturan ini. Saya yakin bahwa pengaturan ini untuk kontroler ini. Sebagian perangkat lunak mengubah nomor yang tidak dikenal menjadi nomor lain.',
    'write.check.otherModelStays':
        'Nomor modelnya berbeda: {now} di kontroler, {other} di pengaturan ini. Saya yakin bahwa pengaturan ini untuk kontroler ini. Nomor model itu sendiri tidak ditulis dan tetap seperti sekarang.',
    'write.oldFunction':
        '{port} sebelum self-learning adalah "{old}", dan menjadi "{new}".',
    'write.check.otherVersion':
        'Pengaturan ini berasal dari versi perangkat keras atau perangkat lunak lain, dan mungkin memiliki arti lain di kontroler ini. Saya telah memeriksa setiap pengaturan.',
    'write.check.otherVersionStays':
        'Pengaturan ini berasal dari versi perangkat keras atau perangkat lunak lain ({other}), dan mungkin memiliki arti lain di kontroler ini. Saya telah memeriksa setiap pengaturan. Nomor versi itu sendiri tidak ditulis dan tetap seperti sekarang ({now}).',
    'write.check.sameController':
        'Pengaturan ini berasal dari kontroler ini, bukan hanya dari jenis yang sama. Kalibrasi juga diganti, dan dengan kalibrasi dari kontroler lain, tegangan dan arus diukur dengan salah.',
    'write.check.standing':
        'Kendaraan diparkir dan tidak dapat roboh atau menggelinding. Roda penggerak terangkat dari tanah atau dapat berputar bebas. Tidak ada orang yang menyentuh handel gas. Penulisan langsung berlaku dan memutus tenaga penggerak, juga saat motor penggerak berputar.',
    'write.check.unknown':
        'Isi kontroler saat ini tidak diketahui, sehingga Revvia tidak dapat menunjukkan apa yang berubah. Saya telah memeriksa semua pengaturan di daftar di atas. Data yang artinya tidak diketahui tidak ada di daftar, dan juga dikirim.',
    'write.check.unknownBackup':
        'Isi kontroler saat ini tidak diketahui, sehingga Revvia tidak dapat menunjukkan apa yang berubah. Pengaturan ini sebelumnya disimpan di perangkat ini, dengan perubahan di daftar di atas, dan saya menginginkan semuanya. Data yang artinya tidak diketahui juga dikirim.',
    'write.check.unknownData':
        'Data yang artinya tidak diketahui juga berbeda. Sebelumnya kontroler ini memilikinya seperti itu, dan saya ingin mengembalikannya.',
    'write.backupHelp':
        'Pengaturan yang ada di kontroler sekarang disimpan di perangkat ini sebelum penulisan. Simpan juga sebagai file, untuk berjaga-jaga jika perangkat ini rusak.',
    'write.saveNow': 'Simpan pengaturan saat ini',
    'write.start': 'Tulis ke kontroler',
    'write.blind': 'Tulis tanpa membaca dahulu',
    'write.blindTitle': 'Menulis tanpa membaca dahulu',
    'write.formTitle': 'Apa yang ditulis',
    'write.showForm': 'Tampilkan perubahan lain untuk ditulis',
    'write.blindHelp':
        'Hanya untuk kontroler yang tidak menjawab sama sekali. Semua pengaturan dikirim, bukan hanya perubahannya, dan tidak ada cadangan. Jika ternyata kontroler menjawab, tidak ada yang ditulis.',
    'write.blindOpen':
        'Pilih apa yang akan dikirim: file pengaturan, atau cadangan dari bagian akhir halaman ini.',
    'write.blindList':
        'Jika Anda tidak memilih yang lain, pengaturan di daftar di bawah dikirim.',
    'write.notBlind': 'Jangan lakukan itu',
    'write.silentTitle': 'Kontroler tidak menjawab',
    'write.silent':
        'Hidupkan kendaraan dan periksa konektornya. Jika kontroler tidak pernah menjawab, misalnya setelah CAN ID yang salah ditulis, Anda dapat mengirim pengaturan ke kontroler tanpa membacanya dahulu.',
    'write.silentRestart':
        'Itu normal selama kendaraan mati. Hidupkan setelah 10 detik, dan Revvia melanjutkan dengan sendirinya. Hanya jika kontroler tidak pernah menjawab, Anda dapat mengirim pengaturan ke kontroler tanpa membacanya dahulu.',
    'write.unreadable.title':
        'Sesuatu yang disimpan di sini tidak dapat dibaca',
    'write.unreadable.some':
        'Perangkat ini menyimpan sesuatu tentang penulisan atau cadangan yang tidak dapat dibaca oleh versi Revvia ini. Data itu mungkin rusak, dan mungkin tentang masalah yang belum terselesaikan. Revvia membiarkannya apa adanya.',
    'write.unreadable.all':
        'Apa yang disimpan perangkat ini tentang penulisan dan cadangan tidak dapat dibaca. Data itu mungkin rusak, atau berasal dari versi Revvia yang lebih baru, dan mungkin tentang masalah yang belum terselesaikan. Revvia tidak mengubahnya, sehingga tidak ada yang dapat ditulis sekarang. Jika ada versi yang lebih baru, muat ulang halaman ini.',
    'write.unreadable.action': 'Kesampingkan',
    'write.unreadable.question':
        'Revvia kemudian mulai tanpa data itu, dan tidak memperingatkan tentang isinya. Data itu tidak dihapus: tetap ada di penyimpanan halaman ini dengan nama lain.',
    'write.everything': 'Semua pengaturan diganti',
    'write.question':
        'Biarkan kendaraan dan adaptor tetap hidup sampai ini selesai. Ini memakan waktu beberapa detik, atau hingga satu menit dengan koneksi yang buruk. Apa yang tertinggal di kontroler setelah penulisan yang terputus tidak diketahui.',
    'write.factory.title': 'Tulis, meskipun mungkin tidak disimpan?',
    'write.factory.question':
        'Angka 15 sebagai merek dapat berupa mode pabrik. Demikianlah adanya di firmware dua versi, 30 dan 94. Tegangan kurang sebesar tepat 2,1 V berarti hal yang sama di versi 94. Versi 30 menyimpannya sebagai batas yang sebenarnya, sehingga baterai hampir tidak terlindungi dari pengosongan yang terlalu dalam. Kontroler lain mungkin berbeda.\n\nDalam mode pabrik, penulisan tidak menyimpan satu pun pengaturan. Penulisan hanya mengubah model dan batas atas tersembunyi, misalnya untuk tegangan lebih dan arus, dan tidak ada yang dapat membaca batas itu. Nilai baru terlihat benar sampai kontroler dimulai ulang. Setelah itu, nilai lama kembali. Kontroler dapat mempertahankan angka 15, dan kemudian tampak hanya dapat dibaca.\n\nUntuk menghindari ini, batalkan, dan ubah nilai itu.',
    'write.factory.action': 'Tetap tulis',
    'write.factory.sent':
        'Angka 15 sebagai merek dapat berupa mode pabrik yang tidak menyimpan satu pun pengaturan. Di sebagian versi, tegangan kurang sebesar tepat 2,1 V berarti hal yang sama, dan di versi lain itu adalah batas yang sebenarnya, yang hampir tidak melindungi baterai. Sampai kontroler dimulai ulang, tidak ada yang dapat melihat yang mana.',
    'write.questionTitle': 'Tulis ke kontroler sekarang?',
    'write.learningNote':
        '⚠ Self-learning aktif. Motor penggerak mungkin berputar sendiri saat dihidupkan berikutnya. Pasang motor penggerak dengan kuat dan jauhkan semua orang dari roda.',
    'write.phase.reading': 'Membaca dan memeriksa kontroler',
    'write.phase.comparing': 'Membaca dan membandingkan',
    'write.phase.sending': 'Menulis',
    'write.phase.verifying': 'Membaca kembali dan membandingkan',
    'write.attempt':
        'Percobaan {count} dari {total}. Ini dapat memakan waktu hingga setengah menit.',
    'write.keepOpen':
        'Jangan matikan kendaraan, jangan cabut apa pun, dan jangan tutup halaman ini.',
    'write.phaseCompare': 'Tidak ada yang diubah di kontroler.',
    'write.pages': 'Bagian yang telah dikirim: {count} dari {total}.',
    'write.interrupted':
        'Penulisan itu terputus setelah {count} dari {total} bagian. Yang seharusnya berubah sudah ada, tetapi hanya mulai ulang yang menunjukkan apakah itu bertahan.',
    'write.failed.interrupted': 'Penulisan terputus',
    'write.failed.refused': 'Kali ini tidak ada yang dikirim',
    'write.failed.compare': 'Pembandingan tidak berhasil',
    'write.notCompared':
        'Jadi ini tidak memberi informasi baru tentang isi kontroler. Periksa koneksi, dan bandingkan lagi.',
    'write.earlier': 'Terakhir dibandingkan pada {time}',
    'write.earlier.details':
        'Pembandingan terakhir dilakukan pada {time}. Itu tidak menunjukkan isi kontroler sekarang.',
    'write.earlier.different':
        'Pembandingan terakhir dilakukan pada {time}. Pengaturan yang telah dibaca Revvia dari sebuah kontroler tidak sama, jadi hasil ini mungkin tidak benar lagi.',
    'write.otherOpenTitle': 'Masalah lain belum terselesaikan',
    'write.otherOpen':
        'Sebuah kontroler masih memiliki masalah dari penulisan lain. Jangan gunakan kendaraan itu.',
    'write.showOther': 'Tampilkan yang itu',
    'write.which':
        'Revvia menulis ke sebuah kontroler pada {time}: {what}. Apakah yang terhubung sekarang adalah kontroler yang sama? Dan apakah kontroler itu telah dimatikan lalu dihidupkan sejak {since}?',
    'write.whichSilent':
        'Revvia menulis ke sebuah kontroler pada {time}: {what}. Apakah yang terhubung sekarang adalah kontroler yang sama?',
    'write.whichDifferent':
        'Pengaturannya bukan yang diketahui Revvia pada {since}.',
    'write.whichTitle': 'Kontroler mana ini?',
    'write.whichHelp':
        'Dua kontroler dari jenis yang sama terlihat sama bagi Revvia. Jika Anda menyatakan bahwa ini kontroler yang sama dan itu salah, Revvia menawarkan pengaturan yang sebenarnya milik kontroler lain. Jika Anda tidak yakin, biarkan kendaraan seperti sekarang dan cari tahu dahulu.',
    'write.whichOff':
        'Jika Anda tidak tahu apakah kontroler sudah dimatikan, nyatakan bahwa kontroler belum dimatikan. Anda dapat mematikan lalu menghidupkannya nanti.',
    'write.isSame': 'Yang sama',
    'write.isSameOff': 'Yang sama, sudah dimatikan',
    'write.isSameOn': 'Yang sama, belum dimatikan',
    'write.isAnother': 'Kontroler lain',
    'write.notConnected':
        'Ini bukan tentang kontroler yang terhubung sekarang.',
    'write.notStored':
        'Ini tidak dapat disimpan di perangkat ini. Revvia hanya mengetahuinya sampai halaman ini ditutup atau dimuat ulang. Kosongkan sebagian ruang penyimpanan, atau tinggalkan jendela privat.',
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
    'write.verdict.failed': 'Kontroler mungkin tidak menyimpan pengaturan',
    'write.verdict.old': 'Kontroler masih memiliki pengaturan lama',
    'write.verdict.lost': 'Kontroler kembali memiliki pengaturan lama',
    'write.verdict.partly': 'Tidak semuanya seperti yang seharusnya',
    'write.verdict.unchecked':
        'Pengaturan telah dibaca kembali, tetapi satu pemeriksaan belum ada',
    'write.verdict.unknown': 'Isi kontroler sekarang tidak diketahui',
    'write.stored.details':
        'Pengaturan telah dibaca kembali dua kali, dan semuanya seperti yang seharusnya.',
    'write.stored.unproven':
        'Sampai dimulai ulang, kontroler dapat menampilkan apa yang dikirim, juga ketika kontroler tidak menyimpannya. Hanya mulai ulang yang menunjukkan apakah pengaturan bertahan.',
    'write.stored.others':
        'Pengaturan telah dibaca kembali dua kali, dan semua yang lain seperti yang seharusnya.',
    'write.otherData.details':
        'Pengaturan telah dibaca kembali dua kali, dan setiap pengaturan yang artinya diketahui seperti yang seharusnya. Sesuatu yang lain berbeda:',
    'write.otherData.meaning':
        'Revvia tidak tahu apa fungsinya. Orang lain pernah melihat perbedaan seperti ini setelah penulisan yang berhasil, jadi ini mungkin normal. Tetapi tidak ada yang dapat menjaminnya.',
    'write.accepted.details':
        'Anda memilih untuk mempertahankan isi kontroler: {fields}. Itu bukan yang dikirim.',
    'write.left.details':
        'Bagian ini dari pengaturan yang dibuka tidak ditulis. Kontroler masih memiliki: {fields}.',
    'write.memory.details':
        'Pengaturan telah dibaca kembali dan seperti yang seharusnya. Kontroler juga melaporkan gangguan 9, "Menulis ke memori". Di firmware dua versi, setiap penulisan memunculkannya sampai kontroler dimulai ulang. Jadi itu tidak menunjukkan apakah pengaturan telah disimpan, dan hanya mulai ulang yang menunjukkannya.',
    'write.waits':
        'Tidak semuanya seperti yang dikirim. Sampai kontroler dimulai ulang, itu tidak menunjukkan apa pun tentang apa yang telah disimpan.',
    'write.fault9':
        'Kontroler juga melaporkan gangguan 9, "Menulis ke memori". Itu normal setelah penulisan sampai kontroler dimulai ulang, dan tidak menunjukkan apa pun tentang apakah pengaturan telah disimpan.',
    'write.failed.details':
        'Kontroler masih melaporkan gangguan 9, "Menulis ke memori", setelah dimulai ulang. Itu tidak diharapkan, dan alasannya tidak diketahui. Mungkin ada yang salah dengan pengaturan yang disimpan.',
    'write.kept.details':
        'Pengaturan dibandingkan pada {time}, setelah kontroler dimatikan lalu dihidupkan, dan seperti yang seharusnya.',
    'write.learned.details': 'Self-learning menemukan ini: {values}.',
    'write.old.details':
        'Pengaturan telah dibaca kembali dua kali. Ini adalah pengaturan terakhir yang benar, dari sebelum penulisan ini atau penulisan terdahulu yang gagal.',
    'write.old.kept':
        'Pengaturan dibaca setelah kontroler dimatikan lalu dihidupkan. Ini adalah pengaturan terakhir yang benar, dari sebelumnya.',
    'write.old.waits':
        'Yang seharusnya berubah tidak ada di sana sekarang. Hanya mulai ulang yang menunjukkan apa yang telah disimpan.',
    'write.old.refused':
        'Yang seharusnya berubah tidak ada di sana, meskipun semuanya telah dikirim. Sebagian kontroler tidak mengizinkan pengaturannya diubah.',
    'write.old.interrupted':
        'Penulisan terputus, dan tidak ada bagian darinya di sana.',
    'write.old.lost':
        'Pengaturan baru ada di kontroler setelah penulisan, tetapi kontroler tidak mempertahankannya.',
    'write.count': 'Seperti yang dikirim: {count} dari {total}.',
    'write.stillOld': '{field}: masih {now}. Seharusnya {wanted}.',
    'write.isOther': '{field}: sekarang {now}. Seharusnya {wanted}.',
    'write.alsoOther': 'Juga berbeda: {fields}.',
    'write.canOther':
        'Kemungkinan pengaturan CAN bus: sekarang {now}. Seharusnya {wanted}.',
    'write.noMemoryState': 'Kontroler tidak menyatakan apakah ada gangguan.',
    'write.notConfirmed':
        'Kontroler tidak mengonfirmasi bahwa pengaturan telah diterima. Itu mungkin normal untuk versi ini, tetapi periksa lagi pengaturan setelah mulai ulang.',
    'write.otherBytes':
        'Data yang artinya tidak diketahui telah berubah, di: {bytes}.',
    'write.unknown.details':
        'Pengaturan telah dikirim, tetapi tidak dapat dibaca kembali. Kontroler mungkin memiliki semuanya, sebagian, atau tidak satu pun.',
    'write.unknown.blind':
        'Semuanya telah dikirim, tetapi kontroler tidak menjawab. Itu normal sampai kontroler dimulai ulang.',
    'write.others':
        'Jika itu tidak berhasil atau bukan yang Anda inginkan, lakukan salah satu dari ini sebagai gantinya:',
    'write.step.doNotDrive':
        'Jangan gunakan kendaraan, dan biarkan roda penggerak terangkat dari tanah.',
    'write.step.doNotDriveThat':
        'Jangan gunakan kendaraan itu, dan biarkan roda penggeraknya terangkat dari tanah.',
    'write.step.keepOn':
        'Jika bisa, biarkan kendaraan tetap hidup untuk saat ini.',
    'write.step.connect': 'Periksa konektornya, lalu hubungkan lagi.',
    'write.step.compare':
        'Baca kontroler dan bandingkan. Itu tidak mengubah apa pun.',
    'write.step.compareAfter':
        'Ketika kontroler menjawab, nyatakan bahwa ini kontroler yang sama dan bahwa kontroler sudah dimatikan. Kemudian kontroler dibandingkan. Jika Revvia tidak bertanya, gunakan "Sudah dimatikan dan dihidupkan, bandingkan".',
    'write.step.restart': 'Matikan kendaraan, tunggu 10 detik, lalu hidupkan.',
    'write.step.restartToUse':
        'Matikan kendaraan, tunggu 10 detik, lalu hidupkan. Sebagian pengaturan mungkin baru digunakan setelah itu.',
    'write.step.learning':
        '⚠ Sebelum dihidupkan berikutnya: self-learning aktif, sehingga motor penggerak mungkin berputar sendiri. Pasang motor penggerak dengan kuat, angkat roda penggerak, dan jauhkan semua orang.',
    'write.step.learningRestart':
        'Matikan kendaraan, tunggu 10 detik, lalu hidupkan. Biarkan motor penggerak sampai selesai.',
    'write.step.learningPort':
        'Ketika motor penggerak selesai, kembalikan port ini ke fungsi lamanya, lalu tulis itu: {ports}. Jangan tulis seluruh cadangan, karena itu akan membatalkan apa yang telah dipelajari.',
    'write.step.checkAgain':
        'Ketika Revvia bertanya, nyatakan bahwa ini kontroler yang sama dan bahwa kontroler sudah dimatikan. Kemudian kontroler dibandingkan lagi, dan hanya itu yang menunjukkan bahwa pengaturan dipertahankan. Jika Revvia tidak bertanya, gunakan "Sudah dimatikan dan dihidupkan, bandingkan".',
    'write.step.checkMemory':
        'Ketika Revvia bertanya, nyatakan bahwa ini kontroler yang sama dan bahwa kontroler sudah dimatikan. Kemudian kontroler dibandingkan lagi. Jika Revvia tidak bertanya, gunakan "Sudah dimatikan dan dihidupkan, bandingkan".',
    'write.step.checkOld':
        'Ketika Revvia bertanya, nyatakan bahwa ini kontroler yang sama dan bahwa kontroler sudah dimatikan. Kemudian kontroler dibandingkan lagi, dan hanya itu yang menunjukkan bahwa pengaturan lama bertahan. Jika Revvia tidak bertanya, gunakan "Sudah dimatikan dan dihidupkan, bandingkan".',
    'write.step.test':
        'Uji rem dan gas dengan roda penggerak terangkat dari tanah.',
    'write.step.testAndUse':
        'Uji rem dan gas dengan roda penggerak terangkat dari tanah sebelum Anda berkendara. Setelah itu, ini selesai.',
    'write.step.canId':
        'Jika kontroler tidak menjawab setelah dihidupkan, CAN ID atau pengaturan CAN bus-nya mungkin berbeda sekarang. Hubungkan dengan konektor serial sebagai gantinya, atau tulis pengaturan lama tanpa membaca dahulu.',
    'write.step.power':
        'Jika kontroler tidak menjawab, matikan kendaraan, tunggu 10 detik, hidupkan, lalu hubungkan lagi.',
    'write.step.oldAgain':
        'Kontroler memiliki pengaturan sebelumnya, dan tidak satu pun dari yang dikirim sejak itu ada di sana. Anda dapat mencoba menulis sekali lagi.',
    'write.step.tryAgain':
        'Untuk mencoba pengaturan baru sekali lagi, gunakan "Buka yang seharusnya", lalu tulis itu.',
    'write.step.memoryStays':
        'Sampai saat itu, tidak ada yang tahu apakah pengaturan bertahan. Jika gangguan masih ada setelah mulai ulang, mungkin ada yang salah dengan pengaturan yang disimpan.',
    'write.step.repair':
        'Kontroler mungkin perlu diperbaiki. Anda dapat memulai ulang kontroler dan membandingkannya sekali lagi.',
    'write.step.accept':
        'Pertahankan isi kontroler, jika kontroler tidak pernah menerima nilai ini, atau jika Anda mengubahnya dengan perangkat lunak lain. Hanya lakukan ini jika Anda tahu bahwa nilai itu aman.',
    'write.step.keep':
        'Yang masih berbeda tidak dapat ditulis oleh Revvia. Jika Anda tahu bahwa itu aman untuk kendaraan ini, pertahankan isi kontroler.',
    'write.step.keepOther':
        'Jika perbedaannya tetap ada dan semuanya berfungsi, gunakan "Pertahankan isi kontroler". Setelah itu, Revvia tidak memperingatkan tentang hal itu lagi.',
    'write.step.report':
        'Simpan laporan masalah, dan mintalah bantuan dengan laporan itu.',
    'write.step.wrongOne':
        'Jika ternyata ini kontroler lain, jangan menulis ke kontroler ini. Hubungkan lagi, dan pilih "Kontroler lain" ketika Revvia bertanya.',
    'write.step.model':
        'Revvia tidak pernah menulis nomor model setelah membaca. Perangkat lunak asli mengubah nomor yang tidak dikenalnya menjadi 5, dan setelah itu tetap seperti itu.',
    'write.step.maybeLearned':
        'Self-learning mungkin menemukan nilai yang berbeda itu, atau kontroler tidak mempertahankan apa yang dikirim. Revvia tidak dapat mengetahui yang mana. Jika motor penggerak telah melakukan self-learning sejak penulisan, gunakan "Pertahankan isi kontroler". Jika tidak, gunakan "Buka yang seharusnya", lalu tulis itu.',
    'write.step.writeAgain': 'Gunakan "Buka yang seharusnya", lalu tulis itu.',
    'write.step.stop':
        'Jangan tulis hal yang sama lagi, karena itu tidak berhasil. Simpan laporan masalah, dan mintalah bantuan dengan laporan itu.',
    'write.step.factory':
        'Jangan tulis hal yang sama lagi. Angka 15 sebagai merek dapat berupa mode pabrik, seperti di firmware dua versi. Tegangan kurang sebesar tepat 2,1 V berarti hal yang sama di salah satunya. Penulisan kemudian tidak menyimpan satu pun pengaturan, dan hanya mengubah batas atas tersembunyi. Kontroler dapat mempertahankan angka 15, dan kemudian tampak hanya dapat dibaca. Tautan di bawah menunjukkan cara orang lain memperbaikinya.',
    'write.step.limited':
        'Jangan tulis hal yang sama lagi. Kontroler mungkin memiliki batas atas tersembunyi untuk ini, dan mungkin telah menurunkan nilainya ke batas itu. Revvia tidak dapat membaca atau mengubah batas seperti itu. Simpan laporan masalah, atau lanjutkan dengan nilai yang lebih rendah.',
    'write.step.restore':
        'Kembali: gunakan "Buka pengaturan sebelumnya", lalu tulis itu.',
    'write.step.noBackup':
        'Tidak ada cadangan dari penulisan ini. Untuk kembali, buka file pengaturan dan tulis file itu.',
    'write.step.connectThat':
        'Hubungkan kontroler yang telah ditulis. Kemudian nyatakan bahwa ini kontroler yang sama, dan kontroler dibandingkan.',
    'write.step.blind':
        'Jika kontroler tidak pernah menjawab, buka salah satu pengaturan dengan tombol di bawah, dan tulis tanpa membaca dahulu. Itu ditawarkan di sini selama kontroler terhubung dan tidak menjawab.',
    'write.step.blindHelp':
        'Gunakan konektor serial kontroler, atau mintalah bantuan. Laporan masalah membantu untuk itu, dan ada tombol untuk laporan itu di bawah.',
    'write.button.compare': 'Baca dan bandingkan',
    'write.button.connect': 'Hubungkan',
    'write.button.isSame': 'Ternyata ini yang sama',
    'write.button.report': 'Simpan laporan masalah',
    'write.button.restarted': 'Sudah dimatikan dan dihidupkan, bandingkan',
    'write.button.accept': 'Pertahankan isi kontroler',
    'write.showSteps': 'Tampilkan langkah berikutnya',
    'write.button.base': 'Buka pengaturan sebelumnya',
    'write.button.wanted': 'Buka yang seharusnya',
    'write.button.close': 'Tutup pesan ini',
    'write.closeTitle': 'Tutup peringatan ini?',
    'write.closeQuestion':
        'Masalahnya belum terselesaikan. Revvia tidak akan mengingatkan Anda lagi. Revvia hanya bertanya kontroler mana ini sebelum penulisan berikutnya.',
    'write.closeAction': 'Tutup peringatan',
    'write.acceptTitle': 'Pertahankan isi kontroler?',
    'write.acceptQuestion':
        'Revvia kemudian menganggap nilai ini benar, dan tidak memperingatkan tentangnya lagi. Hanya lakukan ini jika Anda tahu bahwa nilai itu aman untuk kendaraan ini.',
    'write.backups': 'Cadangan di perangkat ini',
    'write.backupsHelp':
        'Isi kontroler sebelum setiap penulisan. Buka salah satu untuk menulisnya kembali. Yang tertua dihapus setelah 20 penulisan, dan semuanya dihapus ketika data halaman ini dibersihkan.',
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
        'Arus baterai yang terlalu besar dapat membuat kontroler rusak terbakar. Arus itu juga dapat membuat proteksi baterai memutus daya saat berkendara.',
    'risk.brakeSwitch':
        'Sebuah manual menyebutkan bahwa ini adalah jenis sakelar rem. Jika tidak cocok, kontroler mungkin tidak mendeteksi rem, dan motor penggerak mungkin terus menarik. Uji rem dengan roda penggerak terangkat dari tanah. Di versi lain, ini adalah peredam bising motor penggerak. Lihat bantuan pengaturan ini.',
    'risk.calibration':
        'Manual-manual menyebutkan bahwa ini tidak perlu diubah. Batas tegangan dan arus kemungkinan menggunakan nilai yang sudah dikoreksi, sehingga dengan angka yang salah batas itu mungkin tidak melindungi baterai dan kontroler.',
    'risk.canId':
        'Ini kemungkinan mengubah CAN ID yang didengarkan kontroler. Setelah itu, Revvia, program lain, dan layar kendaraan mungkin tidak dapat menjangkau kontroler lagi, dan kontroler terlihat seperti rusak.',
    'risk.directionPort':
        'Menurut namanya, fungsi ini mengubah arah putaran motor penggerak, mungkin sebesar suatu sudut. Jika tidak cocok dengan motor penggerak, motor itu mungkin bergetar, berputar ke arah yang salah, atau berputar tak terkendali, mungkin juga saat berkendara. Uji dengan roda penggerak terangkat dari tanah.',
    'risk.fluxWeakening':
        'Pelemahan fluks (flux weakening) yang terlalu besar dapat melemahkan magnet motor penggerak secara permanen dan membuat kontroler rusak terbakar.',
    'risk.interlockPort':
        'Menurut namanya, fungsi ini mencegah motor penggerak bekerja pada saat tertentu, misalnya saat parkir atau saat jok kosong. Tanpa fungsi ini, atau dengan sinyal yang salah, motor penggerak mungkin bekerja saat Anda tidak menduganya.',
    'risk.motorMatch':
        'Jika ini tidak cocok dengan motor penggerak, motor itu dapat bergetar, berputar ke arah yang salah, atau berputar tak terkendali. Uji dengan roda penggerak terangkat dari tanah.',
    'risk.outputPort':
        'Kontroler kemudian memberi keluaran pada pin ini, bukan membacanya. Jika sakelar atau sensor terhubung ke pin ini, kontroler mungkin rusak.',
    'risk.overvoltage':
        'Di atas tegangan yang menjadi rancangan baterai dan kontroler, keduanya dapat rusak.',
    'risk.phaseCurrent':
        'Manual-manual menyebutkan bahwa arus fase hanya boleh diturunkan. Terlalu besar, atau terlalu lama, membuat kontroler terlalu panas dan rusak terbakar.',
    'risk.powerPort':
        'Port ini berhubungan dengan relai utama atau pre-charge-nya. Dengan pengaturan yang salah, kendaraan mungkin tidak dapat hidup, kehilangan daya saat berkendara, atau merusak relai.',
    'risk.regeneration':
        'Ini mengisi baterai. Jika lebih besar dari yang dapat diterima baterai, proteksi baterai dapat memutus baterai, dan kontroler dapat rusak terbakar.',
    'risk.reverseSpeed':
        'Sebuah manual menyebutkan agar tidak menggunakan lebih dari 30 % saat mundur, karena adanya kecelakaan.',
    'risk.safetyPort':
        'Port ini berhubungan dengan rem, standar samping, atau penghenti darurat. Dengan pengaturan yang salah, motor penggerak mungkin terus bekerja saat harus berhenti, atau rem mungkin aktif saat berkendara.',
    'risk.secureBoot':
        'Tanpa ini, kendaraan mungkin siap berjalan begitu dihidupkan, tanpa menggunakan sakelar pengaman dahulu. Motor penggerak kemudian mungkin berputar saat Anda tidak menduganya.',
    'risk.selfLearning':
        'Motor penggerak mungkin berputar sendiri saat kontroler dihidupkan berikutnya, untuk mempelajari sudut dan pasang kutubnya. Manual menyebutkan agar motor penggerak diikat kuat dahulu, untuk mencegah guncangan. Motor penggerak harus terpasang dengan kuat, jadi jangan pernah memegangnya dengan tangan. Biarkan roda penggerak terangkat dari tanah, dan jauhkan tangan serta pakaian darinya. Setelah itu, kembalikan fungsi lama port ini.',
    'risk.startPhaseCurrent':
        'Sebuah manual menyebutkan bahwa arus fase awal tidak boleh lebih tinggi dari batas arus fase. Kontroler mungkin terlalu panas dan rusak terbakar.',
    'risk.temperature':
        'Motor penggerak atau kontroler menjadi lebih panas sebelum dilindungi, dan dapat rusak.',
    'risk.temperaturePort':
        'Port ini terhubung ke sensor suhu motor penggerak. Tanpa fungsi yang benar, kontroler mungkin tidak mendeteksi bahwa motor penggerak terlalu panas. Manual-manual menyebutkan bahwa port ini tidak dapat diubah.',
    'risk.throttleEnd':
        'Kontroler memberi tenaga penuh mulai dari tegangan ini. Jika lebih rendah, memutar gas sedikit saja mungkin sudah memberi tenaga penuh.',
    'risk.throttlePort':
        'Menurut namanya, fungsi ini mengambil nilai gas dari pesan di CAN bus. Motor penggerak mungkin berputar tanpa menggunakan gas, atau tidak mengikuti gas.',
    'risk.throttleProtect':
        'Kontroler mungkin tidak lagi mendeteksi kabel gas yang putus. Motor penggerak dapat bekerja tanpa menggunakan gas.',
    'risk.throttleStart':
        'Jika ini di bawah tegangan gas tertutup, motor penggerak dapat mulai berputar sendiri begitu kendaraan dihidupkan.',
    'risk.undervoltage':
        'Baterai dapat terkuras terlalu dalam. Ketika proteksinya memutus baterai saat berbeban, kontroler dapat rusak terbakar.',

    // Electrical safety. The second is next to every advice about faults
    // that is about wires, plugs or the relay. The first is above those faults.
    'safety.highVoltage':
        'Bahaya, tegangan tinggi: 48 sampai 96 V, dan lebih tinggi dengan baterai penuh. Sengatan listrik atau korsleting dapat menyebabkan kematian, juga saat kendaraan mati. Matikan kendaraan dan hanya lihat. Jangan sentuh, cabut, atau buka apa pun. Serahkan sisanya kepada bengkel kendaraan listrik.',
    'safety.wiring':
        'Tegangan tinggi, juga saat kendaraan mati. Hanya lihat, jangan sentuh.',

    // Messages above the tabs
    'notice.cancelled':
        'Tidak ada adaptor yang dipilih. Jika adaptor tidak ada di daftar, periksa apakah adaptor terpasang dan mendapat daya.',
    'notice.closing':
        'Menutup koneksi terakhir. Penghubungan dimulai setelah itu.',
    'notice.connecting':
        'Menghubungkan. Jika browser menampilkan daftar, pilih adaptor Anda di daftar itu.',
    'notice.file': 'Menampilkan file {name}. Ini bukan yang ada di kontroler.',
    'notice.fileUnknown':
        'Menampilkan file {name}. Tidak diketahui apakah isi kontroler sama.',
    'notice.fileSame':
        'Menampilkan file {name}. Kontroler memiliki pengaturan yang sama.',
    'notice.last':
        'Pengaturan ini dibaca pada {time}. Ini bukan data langsung, dan mungkin berbeda sekarang.',
    'notice.noAnswer':
        'Kontroler tidak menjawab. Hidupkan kendaraan dan periksa apakah adaptor terpasang. Aplikasi terus mencoba.',
    'notice.noAnswerBluetooth':
        'Adaptor Bluetooth yang biasa memerlukan konektor serial kontroler. Adaptor itu tidak mendapat jawaban dari CAN bus, misalnya di port USB Sondors Metacycle.',
    'notice.write.running':
        'Pengaturan sedang ditulis ke kontroler. Biarkan kendaraan tetap hidup.',
    'notice.write.problem':
        'Penulisan ke sebuah kontroler tidak berakhir dengan baik. Jangan gunakan kendaraan itu sampai masalahnya terselesaikan.',
    'notice.write.compare':
        'Pengaturan baru belum dibandingkan setelah mulai ulang. Matikan lalu hidupkan kendaraan, hubungkan, dan bandingkan.',
    'notice.write.compareOld':
        'Kontroler memiliki pengaturan dari sebelum penulisan terakhir. Matikan lalu hidupkan kendaraan, hubungkan, dan bandingkan.',
    'notice.write.memory':
        'Hanya mulai ulang yang menunjukkan apa yang disimpan oleh penulisan terakhir. Jangan gunakan kendaraan sebelum Anda mematikan lalu menghidupkannya dan membandingkan.',
    'notice.write.otherData':
        'Setelah penulisan terakhir, sebagian data yang artinya tidak diketahui berbeda di kontroler. Itu mungkin normal. Lihat apa yang harus dilakukan.',
    'notice.write.unreadable':
        'Perangkat ini menyimpan sesuatu tentang penulisan yang tidak dapat dibaca. Itu mungkin tentang masalah yang belum terselesaikan.',
    'notice.silent':
        'Jika kontroler tidak pernah menjawab, Anda juga dapat menulis pengaturan ke kontroler tanpa membacanya dahulu.',
    'notice.write.learning':
        'Sebuah port masih diatur ke self-learning. Motor penggerak mungkin berputar sendiri saat dihidupkan berikutnya. Kembalikan port itu setelah selesai.',
    'notice.reconnecting': 'Koneksi Bluetooth terputus. Menyambung ulang ...',

    // What happened to changes that were not stored in the controller
    'edits.discarded':
        'Perubahan Anda dibuang, karena pengaturan di kontroler tidak sama dengan saat Anda membuatnya. Ini mungkin kontroler lain. Dibuang: {fields}.',
    'edits.fileDiscarded':
        'File ditutup atau diganti, sehingga perubahan Anda pada file itu dibuang: {fields}.',
    'edits.kept':
        'Ini koneksi baru. Kontroler memiliki pengaturan yang sama seperti sebelumnya, sehingga perubahan Anda masih ada di sini: {fields}. Urungkan jika ini kontroler lain.',

    // Tabs without settings
    'empty.noAnswer':
        'Tidak ada yang dapat ditampilkan sampai kontroler menjawab. Anda juga dapat membuka file pengaturan.',
    'empty.notConnected':
        'Hubungkan ke kontroler untuk melihat pengaturan dan data langsungnya, atau buka file pengaturan.',
    'empty.unsupported':
        'Browser ini tidak dapat terhubung ke kontroler, tetapi Anda dapat membuka file pengaturan.',
    'empty.waiting':
        'Menunggu data kontroler. Ini memakan waktu beberapa detik.',

    // Times
    'time.minutes': '{count} mnt',
    'time.seconds': '{count} dtk',

    // File tab
    'file.settings': 'Pengaturan',
    'file.open': 'Buka file pengaturan',
    'file.saveSettings': 'Simpan file pengaturan',
    'file.changes':
        'File yang disimpan memuat {changes}. Menyimpan file tidak mengubah kontroler.',
    'file.read': 'Baca lagi',
    'file.showFile': 'Tampilkan file yang dibuka',
    'file.writing': 'Cadangan dan penulisan',
    'file.writingHelp':
        'Di sini Anda dapat menulis pengaturan, dan menemukan cadangan. Setiap penulisan lebih dahulu menyimpan cadangan di perangkat ini, kecuali ketika kontroler yang tidak menjawab ditulis tanpa dibaca.',
    'file.backups': 'Cadangan dan penulisan',
    'file.live': 'Data langsung',
    'file.liveHelp':
        'Semuanya sejak aplikasi dibuka, untuk program lembar kerja. Data ini hilang ketika aplikasi ditutup.',
    'file.saveLive': 'Simpan data langsung (CSV)',
    'file.clearLive': 'Hapus data langsung',
    'file.clearLiveQuestion':
        'Hapus grafik, statistik, dan gangguan? Ini tidak dapat diurungkan.',
    'file.liveCleared': 'Data langsung dihapus',
    'file.report': 'Laporan masalah',
    'file.reportHelp':
        'Apa yang saling dikirim oleh aplikasi dan kontroler, juga selama koneksi sebelumnya, sampai Anda menghapusnya. Laporan ini memuat semua pengaturan kontroler tersebut, nama adaptor, browser Anda, model ponsel, dan versi sistem. Kirimkan kepada pembuat ketika sesuatu tidak berfungsi. Setiap orang yang mendapatkannya dapat membaca semua ini.',
    'file.saveReport': 'Simpan laporan masalah',
    'file.eraseReport': 'Hapus laporan masalah',
    'file.eraseReportQuestion':
        'Hapus laporan masalah? Sebuah masalah mungkin sulit diulang. Ini tidak dapat diurungkan.',
    'file.reportErased': 'Laporan masalah dihapus',
    'file.saved': '{name} disimpan ke folder unduhan Anda',
    'file.savedChanges':
        '{name} disimpan, dengan {changes}. Menyimpan file tidak mengubah kontroler.',
    'file.without':
        'Tidak ada di file, karena tidak dapat digunakan: {fields}.',
    'file.unfinished':
        'Tidak ada di file, karena Anda belum selesai memasukkannya: {fields}.',
    'source.none': 'Belum ada pengaturan untuk disimpan.',
    'source.controller':
        'Ditampilkan sekarang: dibaca dari kontroler pada {time}.',
    'source.expired':
        'Ditampilkan sekarang: dibaca dari kontroler pada {time}. Sejak itu, kontroler tidak selalu menjawab, sehingga ini mungkin berbeda sekarang.',
    'source.file': 'Ditampilkan sekarang: file {name}, bukan kontroler.',
    'source.last':
        'Ditampilkan sekarang: dibaca dari kontroler pada {time}, sebelum koneksinya diputus. Bukan data langsung.',

    // Problems. The code of the problem is added to these.
    'problem.unknown': 'Terjadi kesalahan. Detail:',
    'problem.alreadyConnected': 'Koneksi lain masih terbuka. Putuskan dahulu.',
    'problem.blocked':
        'Browser memblokir akses ke adaptor. Periksa izin halaman ini, muat ulang halaman, dan coba lagi.',
    'problem.bluetoothUnavailable':
        'Bluetooth tidak dapat digunakan. Hidupkan Bluetooth, dan izinkan browser menggunakannya di pengaturan ponsel atau komputer.',
    'problem.bluetoothUnreachable':
        'Adaptor tidak merespons. Pastikan adaptor mendapat daya, mendekatlah, dan coba lagi. Adaptor hanya dapat terhubung ke satu perangkat pada satu waktu.',
    'problem.bluetoothLost':
        'Koneksi Bluetooth terputus dan tidak kembali. Mendekatlah dan hubungkan lagi.',
    'problem.notAnAdapter':
        'Perangkat itu bukan adaptor serial. Hubungkan lagi dan pilih yang lain dari daftar.',
    'problem.adapterUnsupported':
        'Adaptor Bluetooth ini bekerja dengan cara yang belum didukung. Simpan laporan masalah di tab File dan kirimkan kepada pembuat.',
    'problem.cableLost':
        'Koneksi ke kabel terputus. Periksa konektor USB dan hubungkan lagi.',
    'problem.cableOpen':
        'Kabel tidak dapat dibuka. Tutup program dan halaman lain yang menggunakannya, cabut kabel, pasang lagi, dan coba lagi.',
    'problem.cableIsCanAdapter':
        'Itu adaptor CAN untuk halaman "Rekam CAN". Pilih kabel biru untuk kontroler.',
    'problem.cableUnsupported':
        'Perangkat USB ini tidak berfungsi dengan cara ini. Coba cara lain untuk menghubungkan, atau kabel lain.',
    'problem.sendStuck':
        'Adaptor berhenti menerima data, sehingga koneksinya diputus. Hubungkan lagi.',
    'problem.sendFailed':
        'Pengiriman ke adaptor gagal, sehingga koneksinya diputus. Hubungkan lagi.',
    'problem.notPaired':
        'Adaptor belum mengenal perangkat ini. Tahan tombol besarnya selama 3 detik sampai berkedip dengan warna sian (cyan), mulai lagi dalam 60 detik, dan izinkan pemasangan (pairing).',
    'problem.notListening':
        'Adaptor tidak mengonfirmasi bahwa adaptor hanya mendengarkan, sehingga tidak ada yang direkam. Lepaskan adaptor dari kendaraan.',
    'problem.notRecordingAdapter':
        'Perangkat itu bukan adaptor CAN dengan perangkat lunak Revvia Adapter. Mulai lagi dan pilih yang lain.',
    'problem.adapterFormat':
        'Perangkat lunak adaptor tidak cocok dengan versi Revvia ini. Perbarui keduanya.',
    'problem.adapterSettings':
        'Adaptor tidak menerima pengaturan. Matikan lalu hidupkan adaptor saat kendaraan diparkir, dan mulai lagi.',
    'problem.adapterChanged':
        'Halaman atau program lain mengubah pengaturan adaptor, sehingga rekaman berakhir. Semuanya sampai saat itu disimpan. Tutup halaman atau program itu, dan mulai rekaman lain.',
    'problem.adapterInUse':
        'Tab Revvia lain menggunakan adaptor. Hentikan rekaman di sana dahulu.',
    'problem.usbAccess':
        'Browser tidak dapat membuka adaptor USB. Tutup program dan halaman lain yang menggunakannya, atau pasang lagi adaptor. Di Linux, browser memerlukan izin, lihat "Adaptor CAN USB di Linux" di halaman ini.',
    'problem.usbBusy':
        'Program atau driver lain menggunakan adaptor USB. Tutup program atau driver itu. Di Linux, biasanya itu driver gs_usb, lihat "Adaptor CAN USB di Linux" di halaman ini.',
    'problem.usbUnknown':
        'Perangkat USB ini tidak berfungsi sebagai adaptor CAN di sini. Diperlukan perangkat lunak candleLight (gs_usb). Jika milik Anda terlihat seperti port serial, pilih jenis adaptor USB yang lain.',
    'problem.usbNotSilent':
        'Adaptor USB ini tidak dapat hanya mendengarkan, sehingga tidak digunakan. Perangkat lunaknya mungkin sudah terlalu usang.',
    'problem.usbBitRate':
        'Adaptor USB ini tidak dapat menggunakan kecepatan ini. Pilih yang lain.',
    'problem.serialAccess':
        'Browser tidak dapat membuka adaptor USB. Tutup program dan halaman lain yang menggunakannya. Jika Anda baru saja memasangnya, tunggu satu menit. Di Linux, Anda memerlukan izin, lihat "Adaptor CAN USB di Linux" di halaman ini.',
    'problem.serialNotSilent':
        'Tidak dapat dipastikan bahwa perangkat lunak adaptor USB ini hanya mendengarkan. Adaptor ini mungkin mengganggu CAN bus kendaraan, sehingga Revvia tidak menggunakannya. Lihat "Perangkat lunak untuk CANable 2" di halaman ini.',
    'problem.serialUnknown':
        'Perangkat USB ini tidak menjawab seperti adaptor CAN yang dikenal Revvia. Pasang lagi dan coba lagi, atau pilih jenis adaptor USB yang lain. Lihat juga "Perangkat lunak untuk CANable 2" di halaman ini.',
    'problem.usbSetup':
        'Adaptor USB tidak menerima pengaturan. Pasang lagi dan coba lagi.',
    'problem.usbLost':
        'Koneksi ke adaptor USB terputus, sehingga rekaman berakhir. Semuanya sampai saat itu disimpan. Cabut adaptor dari komputer, karena adaptor masih dapat aktif di CAN bus. Kemudian pasang lagi dan mulai rekaman lain.',
    'problem.usbUnplugged':
        'Adaptor USB dicabut sebelum rekaman dimulai, atau koneksinya terputus. Pasang lagi dan coba lagi.',
    'problem.storageFull':
        'Tidak ada ruang tersisa di perangkat ini, sehingga tidak ada lagi yang dapat disimpan. Yang disimpan sebelumnya masih ada. Simpan rekaman dan perjalanan Anda sebagai file, lalu hapus di sini.',
    'problem.storageFailed':
        'Browser tidak dapat menyimpan atau membaca ini. Jendela privat dan perangkat yang penuh dapat menjadi penyebabnya. Yang disimpan sebelumnya masih ada.',
    'problem.recordingDeleted':
        'Ini tidak ada lagi di perangkat ini. Mungkin dihapus di tab lain.',
    'problem.rideFile':
        'Ini bukan file perjalanan dari Revvia, atau file ini telah diubah atau rusak. Tidak ada yang disimpan.',
    'problem.rideFileSize': 'File ini terlalu besar untuk sebuah perjalanan.',
    'problem.rideOpening':
        'Tab lain menghapus perjalanan ini saat filenya sedang dibuka. Tidak ada bagian darinya yang disimpan. Buka lagi file itu.',
    'problem.rideVersion':
        'File perjalanan ini berasal dari versi Revvia lain. Perbarui aplikasi dan coba lagi.',
    'problem.disconnected': 'Koneksi ke kontroler berakhir.',
    'problem.writeOffline': 'Tidak ada koneksi ke kontroler.',
    'problem.writeNoRead':
        'Kontroler tidak mengirim pengaturannya. Periksa koneksi dan coba lagi.',
    'problem.writeReadsDiffer':
        'Pengaturan dibaca dua kali, dan hasilnya tidak sama. Koneksinya mungkin buruk. Periksa konektornya dan coba lagi.',
    'problem.writeChanged':
        'Kontroler memiliki pengaturan yang berbeda dari yang ada di layar. Ini mungkin kontroler lain. Lihat lagi daftarnya.',
    'problem.writeNoLive':
        'Kontroler tidak menyatakan apakah motor penggerak diam. Coba lagi.',
    'problem.writeMotor':
        'Motor penggerak sedang berputar. Tunggu sampai motor penggerak diam, dan jangan sentuh handel gas.',
    'problem.writeFault':
        'Kontroler melaporkan gangguan pada dirinya sendiri, memorinya, atau motor penggerak yang berputar tak terkendali, yang tidak ada saat Anda mengonfirmasi. Matikan lalu hidupkan kendaraan. Jika gangguan tetap ada, halaman ini bertanya apakah Anda tetap ingin menulis.',
    'problem.writeFactory':
        'Tidak ada yang dikirim. Pengaturan ini dapat memulai mode pabrik yang tidak menyimpan satu pun dari pengaturan ini, dan itu belum dikonfirmasi untuk nilai yang persis ini. Mulai lagi penulisan, dan baca peringatannya.',
    'problem.writeNoBackup':
        'Cadangan tidak dapat disimpan di perangkat ini. Jendela privat dan perangkat yang penuh dapat menjadi penyebabnya.',
    'problem.writeSlept':
        'Perangkat ini tertidur atau terlalu lambat, sehingga penulisan berhenti. Biarkan layar tetap menyala.',
    'problem.writeNotRead':
        'Kontroler tidak mengirim pengaturannya, atau tidak mengirim hal yang sama dua kali.',
    'problem.writeOtherTab': 'Tab Revvia lain sedang menulis. Buka tab itu.',
    'problem.writeTabBusy':
        'Tab Revvia lain menggunakan koneksi dan tidak berhenti. Tutup semua tab lain, dan coba lagi.',
    'problem.writeAnswers':
        'Ternyata kontroler menjawab, sehingga tidak ada yang ditulis tanpa cadangan. Tunggu sampai pengaturannya ditampilkan, dan tulis dengan cara biasa. Jika pengaturan tidak pernah muncul, periksa konektornya.',
    'problem.writeNoise':
        'Sesuatu diterima, tetapi bukan jawaban yang lengkap. Entah koneksinya buruk, atau adaptor mengulang semua yang dikirim. Jadi tidak ada yang tahu apakah kontroler memang tidak menjawab, dan tidak ada yang ditulis. Periksa konektornya, atau gunakan adaptor lain.',
    'problem.writeOther':
        'Anda menyatakan bahwa ini kontroler lain. Hubungkan kontroler yang telah ditulis untuk membandingkannya.',
    'problem.writeWhich':
        'Nyatakan dahulu apakah ini kontroler yang telah ditulis sebelumnya.',
    'problem.writeCompared':
        'Kontroler dibandingkan dahulu, dan tidak memiliki apa yang ditulis sebelumnya. Lihat hal itu di halaman ini, lalu putuskan apa yang akan ditulis.',
    'problem.writeUnreadable':
        'Perangkat ini menyimpan sesuatu tentang penulisan yang tidak dapat dibaca, dan Revvia tidak menimpanya. Kesampingkan dahulu. Tombol untuk itu ada di halaman ini.',
    'problem.fileSize':
        'File ini terlalu besar untuk file pengaturan. Pilih file .ini dari perangkat lunak ini atau perangkat lunak asli.',
    'problem.fileRead': 'File tidak dapat dibaca. Pilih lagi file itu.',
    'problem.fileLine':
        'Ini bukan file pengaturan. Baris {line} bukan angka dari -128 sampai 255.',
    'problem.fileCount':
        'Ini bukan file pengaturan yang lengkap. File ini memiliki {count} angka, bukan {expected}.',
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
    'dashboard.axes': 'Tampilkan nilai sumbu motor penggerak',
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
        'Garis menunjukkan rata-rata 5 detik. Area berarsir terbentang dari nilai terendah sampai tertinggi.',
    'dashboard.historyNote':
        'Ini disimpan sampai aplikasi ditutup. Untuk menyimpannya lebih lama, rekam perjalanan di halaman Perjalanan, atau simpan di tab File.',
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
        'Hapus daftar ini? Gangguan yang masih aktif akan muncul kembali. Ini tidak mengubah apa pun di kontroler.',

    'metric.rpm': 'Putaran motor',
    'metric.power': 'Daya baterai',
    'metric.current': 'Arus baterai',
    'metric.voltage': 'Tegangan baterai',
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
    'fault.11': 'Pemeriksaan awal gagal',
    'fault.12': 'Kontroler terlalu panas',
    'fault.13': 'Arus lebih (perangkat lunak)',
    'fault.14': 'Kegagalan gas',
    'fault.15': 'Kesalahan sensor arus 1',
    'fault.16': 'Kesalahan sensor arus 2',
    'fault.17': 'Kegagalan rem',
    'fault.18': 'Kesalahan pemilihan sensor Hall',
    'fault.19': 'Kegagalan rangkaian penggerak (driver)',
    'fault.20': 'Korsleting MOSFET sisi atas (high side)',
    'fault.21': 'Kabel fase tidak terhubung',
    'fault.22': 'Korsleting kabel fase',
    'fault.23': 'Kegagalan chip kontroler',
    'fault.24': 'Kegagalan pre-charge',
    'fault.27': 'Motor penggerak terlalu panas',
    'fault.31': 'Tingkat pengisian baterai 0',
    'fault.unknown': 'Gangguan tidak dikenal {bit}',

    // What to check
    'faultHelp.1':
        'Arusnya jauh terlalu tinggi. Berhentilah, matikan kendaraan, dan lihat apakah ada kabel motor penggerak yang rusak atau bersentuhan.',
    'faultHelp.2':
        'Tegangan baterai terlalu rendah. Isi baterai. Jika baterai penuh, matikan kendaraan dan lihat konektor baterai.',
    'faultHelp.3':
        'Matikan kendaraan, dan lihat apakah ada air dan kerusakan pada konektor dan kabel tipis sensor Hall motor penggerak.',
    'faultHelp.4':
        'Tegangan baterai terlalu tinggi. Ini dapat terjadi saat mengerem dengan baterai penuh. Jika bukan itu, periksa pengisi daya dan batas tegangan lebih.',
    'faultHelp.5':
        'Kontroler menemukan masalah pada dirinya sendiri. Matikan lalu hidupkan kendaraan. Jika muncul lagi, kontroler mungkin perlu diperbaiki.',
    'faultHelp.6':
        'Motor penggerak tidak dapat berputar. Periksa bahwa tidak ada yang menghalangi motor penggerak atau bagian yang digerakkannya, dan bahwa rem tidak macet.',
    'faultHelp.7':
        'Tegangan gas berada di luar batasnya. Lepaskan gas, lalu matikan dan hidupkan kendaraan. Jika muncul lagi, matikan kendaraan dan lihat konektor gas.',
    'faultHelp.8':
        'Motor penggerak berputar saat tidak seharusnya. Jangan gunakan kendaraan. Periksa gas dan pengaturan motor penggerak.',
    'faultHelp.9':
        'Setelah pengaturan ditulis, atau setelah self-learning, ini normal sampai mulai ulang. Jika masih ada setelah itu, alasannya tidak diketahui, dan mungkin ada yang salah dengan pengaturan yang disimpan. Jangan gunakan kendaraan sebelum Anda mematikan lalu menghidupkannya, dan membandingkan pengaturan.',
    'faultHelp.11':
        'Daftar gangguan tidak menjelaskan yang satu ini. Ini mungkin membantu: matikan kendaraan, lalu hidupkan lagi tanpa menyentuh gas dan rem. Jika muncul lagi, matikan kendaraan dan lihat konektor keduanya.',
    'faultHelp.12':
        'Berhentilah dan biarkan kontroler mendingin. Periksa apakah udara dapat mencapainya.',
    'faultHelp.13':
        'Arusnya di atas batas. Berakselerasilah lebih halus. Jika muncul lagi, matikan kendaraan dan lihat kabel motor penggerak.',
    'faultHelp.14':
        'Kontroler tidak mendapat sinyal yang baik dari gas. Jangan gunakan kendaraan. Matikan kendaraan, dan lihat konektor dan kabel gas.',
    'faultHelp.15':
        'Kontroler tidak dapat mengukur arus. Matikan lalu hidupkan kendaraan. Jika muncul lagi, kontroler mungkin perlu diperbaiki.',
    'faultHelp.16':
        'Kontroler tidak dapat mengukur arus. Matikan lalu hidupkan kendaraan. Jika muncul lagi, kontroler mungkin perlu diperbaiki.',
    'faultHelp.17':
        'Periksa bahwa sakelar rem berfungsi dan bahwa rem tidak aktif terus-menerus. Uji rem sebelum menggunakan kendaraan.',
    'faultHelp.18':
        'Sensor Hall tidak cocok dengan pengaturan. Periksa pengaturan motor penggerak. Matikan kendaraan, dan lihat konektor sensor.',
    'faultHelp.19':
        'Bagian kontroler yang menggerakkan motor penggerak melaporkan kegagalan. Penyebabnya juga dapat berupa motor penggerak atau kabelnya. Matikan kendaraan, dan lihat kabel motor penggerak yang tebal dahulu. Jika kabel terlihat baik, mintalah motor penggerak dan kontroler diperiksa.',
    'faultHelp.20':
        'Transistor daya di kontroler rusak, atau kabel motor penggerak bersentuhan. Matikan kendaraan dan jangan memindahkannya jauh. Kontroler mungkin perlu diperbaiki.',
    'faultHelp.21':
        'Salah satu dari tiga kabel motor penggerak yang tebal tidak memiliki kontak. Matikan kendaraan dan lihat kabel-kabel itu.',
    'faultHelp.22':
        'Kabel motor penggerak yang tebal saling bersentuhan atau menyentuh logam lain, atau kontroler rusak. Matikan kendaraan dan lihat kabelnya.',
    'faultHelp.23':
        'Kontroler memiliki kerusakan di dalam. Matikan lalu hidupkan kendaraan. Jika muncul lagi, kontroler perlu diperbaiki.',
    'faultHelp.24':
        'Kontroler tidak dapat mengisi kapasitornya saat dihidupkan. Matikan kendaraan, dan lihat konektor baterai dan relai utama.',
    'faultHelp.27': 'Berhentilah dan biarkan motor penggerak mendingin.',
    'faultHelp.31':
        'Baterai melaporkan bahwa baterai kosong. Isi baterai. Jika baterai penuh, matikan kendaraan dan lihat konektornya.',
    'faultHelp.unknown':
        'Program ini tidak mengenal gangguan ini. Simpan laporan masalah di tab File dan kirimkan kepada pembuat.',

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
        'Kategori tegangan baterai. Sebuah manual menyebutkan bahwa ini tidak boleh lebih tinggi dari yang menjadi rancangan kontroler.',
    'field.overvoltage': 'Batas tegangan lebih',
    'fieldHelp.overvoltage':
        'Di atas tegangan ini, kontroler tidak memberi tenaga ke motor penggerak. Terlalu tinggi dapat merusak kontroler. Terlalu rendah menyebabkan masalah dengan baterai penuh.',
    'field.softUndervoltage': 'Batas awal tegangan kurang',
    'fieldHelp.softUndervoltage':
        'Di bawah tegangan ini, kontroler mengurangi tenaga untuk melindungi baterai.',
    'field.underVoltage': 'Batas tegangan kurang',
    'fieldHelp.underVoltage':
        'Di bawah tegangan ini, kontroler berhenti memberi tenaga ke motor penggerak.',
    'field.undervoltageVariation': 'Pemulihan tegangan kurang',
    'fieldHelp.undervoltageVariation':
        'Setelah berhenti karena tegangan kurang, tegangan harus naik sebesar ini sebelum kendaraan berjalan lagi.',
    'field.voltageCalibration': 'Kalibrasi tegangan',
    'fieldHelp.voltageCalibration':
        'Mengoreksi tegangan baterai yang diukur. Ini angka tanpa satuan. Manual-manual menyebutkan bahwa ini tidak perlu diubah. Nilai yang salah dapat menyebabkan gangguan tegangan kurang atau tegangan lebih yang palsu.',
    'field.doubleVoltageDetection': 'Deteksi tegangan ganda',
    'fieldHelp.doubleVoltageDetection':
        'Mengizinkan baterai yang satu kategori tegangan di atas atau di bawah tegangan nominal.',
    'field.doubleVoltageDetectHigh': 'Standar tegangan ganda',
    'fieldHelp.doubleVoltageDetectHigh':
        'Apakah tegangan nominal adalah yang lebih rendah atau yang lebih tinggi dari keduanya.',
    'field.busCurrentLimit': 'Batas arus baterai',
    'fieldHelp.busCurrentLimit':
        'Batas arus antara baterai dan kontroler. Label bahasa Tionghoanya adalah "batas arus bus", tetapi versi lain dari perangkat lunak itu dan sebuah manual menyebutnya arus regeneratif: arus tertinggi untuk mengisi baterai.',
    'field.phaseCurrentMax': 'Batas arus fase',
    'fieldHelp.phaseCurrentMax':
        'Batas arus ke motor penggerak. Ini angka tanpa satuan, karena tidak ada manual yang menyebutkan hubungannya dengan ampere. Manual-manual menyebutkan bahwa ini hanya boleh diturunkan dari nilai yang sesuai dengan kontroler. Terlalu tinggi membuat kontroler terlalu panas dan hancur.',
    'field.currentCalibration': 'Kalibrasi arus',
    'fieldHelp.currentCalibration':
        'Mengoreksi arus baterai yang diukur. Ini angka tanpa satuan. Manual-manual menyebutkan bahwa ini tidak perlu diubah.',
    'field.throttleLowProtect': 'Tegangan gangguan bawah',
    'fieldHelp.throttleLowProtect':
        'Tegangan gas yang lebih rendah adalah gangguan gas, misalnya kabel putus.',
    'field.throttleStart': 'Tegangan mulai',
    'fieldHelp.throttleStart':
        'Motor penggerak mulai berputar di atas tegangan ini. Nilainya harus lebih tinggi dari tegangan gas tertutup.',
    'field.throttleEnd': 'Tegangan gas penuh',
    'fieldHelp.throttleEnd':
        'Tegangan ini dan yang lebih tinggi adalah gas 100%.',
    'field.throttleHighProtect': 'Tegangan gangguan atas',
    'fieldHelp.throttleHighProtect':
        'Tegangan gas yang lebih tinggi adalah gangguan gas, misalnya korsleting.',
    'field.startingTorque': 'Torsi awal',
    'fieldHelp.startingTorque':
        'Torsi saat mulai bergerak. Ini untuk motor dengan girboks dan biasanya harus 0.',
    'field.torqueSmoothingFactor': 'Torsi pertautan roda gigi',
    'fieldHelp.torqueSmoothingFactor':
        'Menghaluskan saat roda gigi pada motor dengan girboks mulai bertautan. 0 berarti tanpa penghalusan.',
    'field.rateOfRise': 'Laju akselerasi',
    'fieldHelp.rateOfRise':
        'Seberapa cepat tenaga mengikuti saat gas dibuka. Lebih tinggi berarti lebih cepat.',
    'field.rateOfDecline': 'Laju deselerasi',
    'fieldHelp.rateOfDecline':
        'Seberapa cepat tenaga turun saat gas ditutup. Lebih tinggi berarti lebih cepat.',
    'field.softStart': 'Start halus',
    'fieldHelp.softStart': 'Berakselerasi dengan halus dari keadaan diam.',
    'field.softStartGrade': 'Tingkat start halus',
    'fieldHelp.softStartGrade':
        'Manual menyebutkan bahwa tingkat yang lebih tinggi memberi lebih banyak tenaga saat start.',
    'field.secureBoot': 'Start aman',
    'fieldHelp.secureBoot':
        'Sakelar pengaman harus digunakan sebelum kendaraan berjalan. Perangkat lunak asli menyebutnya "Secure boot", tetapi ini tidak ada hubungannya dengan keamanan perangkat lunak.',
    'field.model': 'Model',
    'fieldHelp.model':
        'Model yang dilaporkan kontroler. EM-200/2SP melaporkan EM-100S.',
    'field.brand': 'Merek',
    'fieldHelp.brand':
        'Produsen kendaraan. Pengaruh sebagian besar angka tidak diketahui. Angka 15 bukan merek: di firmware dua versi, angka itu berarti bahwa penulisan tidak menyimpan satu pun pengaturan, hanya model dan batas atas tersembunyi. Kontroler kemudian tampak hanya dapat dibaca. Ini ditemukan di dalam kode dan belum dicoba. Revvia memperingatkan sebelum menulis 15.',
    'field.softwareVersion': 'Versi firmware',
    'fieldHelp.softwareVersion': 'Versi perangkat lunak di kontroler.',
    'field.hardwareVersion': 'Versi perangkat keras',
    'fieldHelp.hardwareVersion': 'Versi kontroler itu sendiri.',

    'field.maxRpmGear1': 'Kecepatan gigi rendah',
    'fieldHelp.maxRpmGear1':
        'Persentase dari putaran tertinggi motor penggerak.',
    'field.maxRpmGear2': 'Kecepatan gigi sedang',
    'fieldHelp.maxRpmGear2':
        'Persentase dari putaran tertinggi motor penggerak.',
    'field.maxRpmGear3': 'Kecepatan gigi tinggi',
    'fieldHelp.maxRpmGear3':
        'Persentase dari putaran tertinggi motor penggerak.',
    'field.gear1AmpMax': 'Arus gigi rendah',
    'fieldHelp.gear1AmpMax': 'Persentase dari arus baterai tertinggi.',
    'field.gear2AmpMax': 'Arus gigi sedang',
    'fieldHelp.gear2AmpMax': 'Persentase dari arus baterai tertinggi.',
    'field.gearChangingSwitch': 'Pengendali gigi',
    'fieldHelp.gearChangingSwitch':
        'Cara gigi dipindahkan. Fungsi sebuah port harus cocok dengan ini.',
    'field.defaultGear': 'Gigi saat dihidupkan',
    'fieldHelp.defaultGear':
        'Hanya digunakan jika gigi dipindahkan dengan tombol tekan.',
    'field.sportCurrentLimit': 'Batas arus mode sport',
    'fieldHelp.sportCurrentLimit':
        'Arus baterai tertinggi dalam mode sport. Di perangkat lunak asli, ini ada di grup "Sport mode".',
    'field.fluxWeakening': 'Pelemahan fluks mode sport',
    'fieldHelp.fluxWeakening':
        'Memutar motor penggerak lebih cepat dengan mengorbankan torsi (flux weakening). Lebih tinggi berarti lebih cepat, hingga 5000.',
    'field.sportModeTimeLimit': 'Mode sport memiliki batas waktu',
    'fieldHelp.sportModeTimeLimit':
        'Keluar dari mode sport setelah waktu di bawah ini. Perangkat lunak asli menyebutnya "Automatic logout".',
    'field.sportModeDuration': 'Durasi mode sport',
    'fieldHelp.sportModeDuration':
        'Waktu terlama dalam mode sport, jika ada batas waktu.',
    'field.sportModeRecoveryTime': 'Waktu pemulihan mode sport',
    'fieldHelp.sportModeRecoveryTime':
        'Setelah batas waktu, berapa lama sampai mode sport berfungsi lagi.',
    'field.speedLimiter': 'Pembatas kecepatan',
    'fieldHelp.speedLimiter':
        'Membatasi kecepatan kendaraan. Pembatas ini juga dapat menjadi fungsi sebuah port.',
    'field.speedLimit': 'Kecepatan terbatas',
    'fieldHelp.speedLimit':
        'Persentase dari kecepatan tertinggi saat dibatasi.',
    'field.reverseSpeedMax': 'Kecepatan mundur',
    'fieldHelp.reverseSpeedMax':
        'Persentase dari kecepatan tertinggi saat mundur. Sebuah manual menyebutkan agar tidak menggunakan lebih dari 30 %, karena adanya kecelakaan.',
    'field.cruiseControl': 'Cruise control',
    'fieldHelp.cruiseControl': 'Memerlukan port dengan fungsi cruise control.',
    'field.hillDescentControlHDC': 'Kontrol turunan (HDC)',
    'fieldHelp.hillDescentControlHDC':
        'Mengerem dengan motor penggerak di atas kecepatan di bawah ini. Sondors menggunakannya untuk membatasi kecepatan tertinggi. Sebuah manual menyebutkan bahwa ini tidak cocok untuk motor hub, karena poros motor penggerak dapat menjadi longgar.',
    'field.hillDescentControlSpeed': 'Kecepatan kontrol turunan',
    'fieldHelp.hillDescentControlSpeed':
        'Putaran terendah motor penggerak saat kontrol turunan mulai mengerem.',
    'field.hillHoldControlHHC': 'Penahan di tanjakan (HHC)',
    'fieldHelp.hillHoldControlHHC':
        'Menahan kendaraan tetap diam saat start di tanjakan. Ini memanaskan kontroler. Sebuah manual menyebutkan bahwa ini untuk kendaraan roda tiga.',
    'field.movingVehicleBooster': 'Bantuan dorong',
    'fieldHelp.movingVehicleBooster':
        'Motor penggerak membantu saat mendorong kendaraan. Perangkat lunak asli menyebutnya "Moving vehicle booster".',
    'field.movingVehicleBoosterSpeed': 'Kecepatan bantuan dorong',
    'fieldHelp.movingVehicleBoosterSpeed':
        'Persentase dari putaran tertinggi motor penggerak.',
    'field.movingVehicleBoosterTorque': 'Torsi bantuan dorong',
    'fieldHelp.movingVehicleBoosterTorque':
        'Torsi tertinggi saat membantu. Ini angka tanpa satuan.',

    'field.motorVType': 'Jenis motor penggerak',
    'fieldHelp.motorVType':
        'Cara magnet dipasang. Motor hub biasanya bermagnet permukaan (surface-mount) dan motor mid-drive tipe V.',
    'field.polePairs': 'Pasang kutub',
    'fieldHelp.polePairs':
        'Jumlah pasang kutub di motor penggerak. Nilai yang salah memberikan kecepatan yang salah.',
    'field.hallShiftAngle': 'Sudut sensor Hall',
    'fieldHelp.hallShiftAngle':
        'Harus cocok dengan motor penggerak. Nilai yang salah dapat membuat motor penggerak berputar tak terkendali.',
    'field.exchangeHallYellowBlue': 'Tukar kabel Hall kuning dan biru',
    'fieldHelp.exchangeHallYellowBlue':
        'Mencocokkan kontroler dengan motor penggerak tanpa mengubah kabel.',
    'field.exchangePhaseBlueGreen': 'Tukar kabel fase biru dan hijau',
    'fieldHelp.exchangePhaseBlueGreen':
        'Mencocokkan kontroler dengan motor penggerak tanpa mengubah kabel.',
    'field.motorRotationReversed': 'Arah motor penggerak',
    'fieldHelp.motorRotationReversed': 'Ke arah mana motor penggerak berputar.',
    'field.motorKP': 'KP motor',
    'fieldHelp.motorKP':
        'Menyesuaikan suara dan resonansi motor penggerak saat start. Turunkan untuk motor penggerak yang berisik. Perangkat lunak asli secara keliru menyebutnya "High Flux-Weakening Value".',
    'field.fluxWeakeningKI': 'KI pelemahan fluks',
    'fieldHelp.fluxWeakeningKI':
        'Menyetel getaran pada kecepatan tinggi. Dari 100 sampai 1200 dengan langkah 50.',
    'field.weakFluxCalibration': 'Koefisien fluks lemah',
    'fieldHelp.weakFluxCalibration':
        'Menyesuaikan tegangan dan arus sumbu D dan Q ketika pelemahan fluks membuat motor penggerak lebih cepat. Manual menyetelnya sambil melihat nilai sumbu motor penggerak.',
    'field.fluxCompensation': 'Kompensasi pelemahan fluks',
    'fieldHelp.fluxCompensation':
        'Versi lain menyebutnya MTPA, torsi maksimum per ampere: torsi terbesar dengan arus fase terkecil.',
    'field.overModulation': 'Overmodulasi (KD)',
    'fieldHelp.overModulation':
        'Menaikkan putaran nominal motor penggerak dan menurunkan arusnya tanpa beban. Manual menyebutkan 0 sampai 14 untuk motor hub dan 10 sampai 20 untuk motor mid-drive.',
    'field.damping': 'Peredaman',
    'fieldHelp.damping':
        'Mencegah motor penggerak berputar sendiri. Manual menyebutkan 10 sampai 30, tetapi versi lain menggunakannya untuk kontrol traksi, dengan angka yang jauh lebih tinggi.',
    'field.startPhaseCurrent': 'Arus fase awal',
    'fieldHelp.startPhaseCurrent':
        'Batas arus fase untuk bagian pertama akselerasi. Tidak boleh lebih tinggi dari batas arus fase. Perangkat lunak asli secara keliru menyebutnya "Mid Flux-Weakening Value".',
    'field.phaseLimitCurrent': 'Arus fase yang dikurangi',
    'fieldHelp.phaseLimitCurrent':
        'Kemungkinan batas arus fase setelah waktu proteksi. Perangkat lunak asli secara keliru menyebutnya "High Flux-Weakening Value".',
    'field.phaseLimitTime': 'Waktu proteksi',
    'fieldHelp.phaseLimitTime':
        'Berapa lama arus fase tertinggi diizinkan, untuk melindungi kapasitor. Perangkat lunak asli secara keliru menyebutnya "Mid Flux-Weakening Value".',
    'field.motorHighTemp': 'Motor penggerak: mulai mengurangi tenaga',
    'fieldHelp.motorHighTemp':
        'Tahap pertama proteksi. Memerlukan port dengan sensor suhu motor penggerak yang benar.',
    'field.motorOverTemp': 'Motor penggerak: kurangi tenaga lebih banyak',
    'fieldHelp.motorOverTemp': 'Tahap kedua proteksi.',
    'field.motorMaxTemp': 'Motor penggerak: berhenti',
    'fieldHelp.motorMaxTemp':
        'Motor penggerak tidak mendapat tenaga pada suhu ini.',
    'field.controllerTempLimit': 'Kontroler: mulai mengurangi tenaga',
    'fieldHelp.controllerTempLimit':
        'Kontroler berhenti sepenuhnya pada 20 °C (36 °F) di atas ini.',
    'field.regenerativeBrakingEBS': 'Pengereman regeneratif (EBS)',
    'fieldHelp.regenerativeBrakingEBS':
        'Seberapa kuat motor penggerak mengerem dan mengisi baterai. 0 berarti nonaktif, untuk baterai yang tidak dapat diisi dengan cara ini.',
    'field.lowBrake': 'Rem low',
    'fieldHelp.lowBrake':
        'Label bahasa Tionghoanya adalah "aktifkan rem low", yaitu sakelar rem yang terhubung ke ground. Versi lain menyebutnya "Motor noise reduction" (peredam bising motor penggerak), dan menyebutkan bahwa motor penggerak berputar terlalu cepat pada kecepatan tinggi kecuali jika kompensasi pelemahan fluks dinaikkan sebesar 25.',
    'field.speedometerOutputOneLin': 'Sinyal spidometer',
    'fieldHelp.speedometerOutputOneLin':
        'Apa yang diperlukan layar kendaraan. Fungsi sebuah port harus cocok dengan ini. Sondors Metacycle menggunakan sinyal satu kabel.',
    'field.speedometerAdjustment': 'Koreksi spidometer',
    'fieldHelp.speedometerAdjustment':
        'Mengoreksi kecepatan di layar kendaraan. Ini adalah kecepatan sebenarnya dibagi kecepatan yang ditampilkan, dikali 16384.',

    // Ports
    'ports.intro':
        'Fungsi setiap pin kontroler. Yang digunakan ditampilkan lebih dahulu. Ketuk nama pin atau pengaturan untuk melihat fungsinya. Perubahan Anda tetap berada di aplikasi sampai Anda menulisnya ke kontroler atau menyimpannya sebagai file.',
    'portPart.Fud': 'Varian',
    'portPartHelp.Fud':
        'Sebagian fungsi memiliki varian. Perangkat lunak asli hanya menyebutnya F, U, dan D. Dengan keluaran spidometer Hall, F adalah untuk angka dan U untuk kecepatan.',
    'portPart.Io': 'Arah',
    'portPartHelp.Io':
        'Apakah kontroler membaca pin ini atau memberi keluaran padanya. Ini harus cocok dengan fungsinya.',
    'portPart.La': 'Level aktif lain',
    'portPartHelp.La':
        'Membalik tegangan mana yang mengaktifkan fungsi. Perangkat lunak asli menyebutnya LA.',
    'portPart.Program': 'Fungsi',
    'portPartHelp.Program':
        'Untuk apa pin ini. Ini harus cocok dengan apa yang terhubung ke pin itu, dan dengan pengaturan lain yang berkaitan dengan fungsi tersebut.',
    'portPart.Sw': 'Momentary (kembali sendiri)',
    'portPartHelp.Sw':
        'Untuk tombol yang kembali sendiri setelah ditekan, bukan sakelar. Perangkat lunak asli menyebutnya SW.',
    'portPartOriginal.Fud': 'Page 5, F/U/D',
    'portPartOriginal.Io': 'Page 5, IO',
    'portPartOriginal.La': 'Page 5, LA',
    'portPartOriginal.Program': 'Page 5, {number}: {name}',
    'portPartOriginal.Sw': 'Page 5, SW',
    'ports.activeLevel': 'level aktif lain (LA)',
    'ports.input': 'Masukan',
    'ports.momentary': 'momentary (SW)',
    'ports.output': 'Keluaran (IO)',
    'ports.unknown': 'Fungsi tidak dikenal ({number})',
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
    // It isn't known what these do. The number is the one in the original
    // software, which counts from 1. Its name is shown below this.
    'portFunction.18': 'Fungsi tidak dikenal (19)',
    'portFunction.20': 'Fungsi tidak dikenal (21)',
    'portFunction.22': 'Fungsi tidak dikenal (23)',
    'portFunction.28': 'Fungsi tidak dikenal (29)',
    'portFunction.43': 'Fungsi tidak dikenal (44)',
    'portFunction.48': 'Fungsi tidak dikenal (49)',
    'portFunction.59': 'Fungsi tidak dikenal (60)',
    'portFunction.62': 'Fungsi tidak dikenal (63)',
    'portFunction.70': 'Fungsi tidak dikenal (71)',
    'portFunction.71': 'Fungsi tidak dikenal (72)',
    'portFunction.72': 'Fungsi tidak dikenal (73)',
    'portFunction.73': 'Fungsi tidak dikenal (74)',
    'portFunction.74': 'Fungsi tidak dikenal (75)',
    'portFunction.118': 'Fungsi tidak dikenal (119)',
    'portFunction.119': 'Fungsi tidak dikenal (120)',
    // The CAN ID of the controller
    'portFunction.120': 'CAN ID H',
    'portFunction.121': 'CAN ID G',
    'portFunction.122': 'CAN ID F',
    'portFunction.123': 'CAN ID E',
    'portFunction.124': 'CAN ID D',
    'portFunction.125': 'CAN ID C',
    'portFunction.126': 'CAN ID B',
    'portFunction.127': 'CAN ID A',

    // Dangerous
    'dangerous.intro':
        'Ini dapat membuat kendaraan bergerak, atau membuat kontroler berhenti berfungsi. Semua ini memerlukan konfirmasi, dan satu konfirmasi lagi sebelum ditulis ke kontroler.',
    'dangerous.canId': 'CAN ID',
    'dangerous.canIdHelp':
        'Untuk mengubahnya, pilih fungsi sebuah port di tab Port. Kontroler kemungkinan mendengarkan salah satu dari delapan CAN ID. Port dengan fungsi dari "CAN ID A" sampai "CAN ID H" kemungkinan memilihnya. Ketika ini berubah, program yang menggunakan ID lama mungkin tidak dapat menjangkau kontroler lagi, yang terlihat seolah-olah kontroler rusak.',
    'dangerous.canIdNone':
        'Tidak ada port yang memilihnya, jadi kemungkinan yang berlaku adalah standarnya (A).',
    'dangerous.canIdPort': 'dipilih oleh port {name}',
    'dangerous.remote': 'Kendali jarak jauh',
    'dangerous.remoteHelp':
        'Perangkat lunak, bukan pengendara, yang mengendalikan gas dan gigi. Motor penggerak dapat berputar.',
    'dangerous.firmware': 'Pemasangan firmware (download)',
    'dangerous.firmwareHelp':
        'Mengganti perangkat lunak di kontroler. Ini tetap tidak tersedia sampai diketahui cara memulihkan kontroler dari pemasangan firmware yang gagal.',
    'dangerous.unavailable': 'Belum tersedia',
};
