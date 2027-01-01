import type { LanguageData } from '../../i18n/languages';

// The Indonesian texts of en-us-adapter.ts, in the same order
export const idAdapter: LanguageData = {
    'install.title': 'Instal firmware adaptor',
    'install.about': 'Tentang adaptor CAN Bluetooth',
    'install.board':
        'Hanya untuk M5Stack AtomS3-Lite. Revvia menolak sebagian besar papan lain, tetapi tidak dapat mengenali semuanya.',
    'install.warning':
        'Hubungkan USB-C saja, dan jangan hubungkan yang lain. Jangan pernah menghubungkan adaptor ke kendaraan pada saat yang sama.',
    'install.replaces':
        'Ini mengganti program di adaptor. Jika adaptor memiliki firmware yang berfungsi dan diinstal oleh Revvia, ponsel dan komputer tetap dipasangkan (pairing). Jika tidak, adaptor melupakannya, dan langkah-langkah setelah instalasi menjelaskan cara memasangkannya lagi.',
    'install.unsupported':
        'Browser ini tidak dapat menginstal firmware. Gunakan Chrome atau Edge di komputer.',
    'install.before': 'Sebelum menginstal',
    'install.picture':
        'Adaptor di dudukan CAN (CAN base). Lingkaran menandai tombol kecil di samping.',
    'install.step.unplug':
        'Lepaskan adaptor dari semuanya, juga dari kendaraan. Cabut papan lain yang serupa dari komputer ini, karena papan yang salah dapat tertimpa.',
    'install.step.plug':
        'Hubungkan adaptor ke komputer ini dengan kabel USB-C yang tidak diubah. Jangan pernah menggunakan kabel yang Anda buat untuk kendaraan. Sebagian kabel hanya dapat mengisi daya, dan tidak berfungsi di sini.',
    'install.step.hold':
        'Tahan tombol kecil di samping selama sekitar 2 detik, sampai lampu hijau menyala. Lalu lepaskan. Lampu itu padam lagi.',
    'install.step.choose':
        'Tekan "Instal", dan pilih adaptor di daftar. Namanya biasanya "USB JTAG/serial debug unit".',
    'install.start': 'Instal',
    'install.again': 'Instal lagi',
    'install.cancelled':
        'Tidak ada yang dipilih. Jika daftarnya kosong, gunakan kabel USB-C lain yang dapat mengirim data, atau port USB lain. Lalu tahan lagi tombol di samping sampai lampu hijau menyala.',
    'install.keepConnected':
        'Jangan cabut adaptor, dan biarkan halaman ini terbuka.',
    'install.state.loading': 'Memuat dan memeriksa file firmware',
    'install.state.connecting': 'Menghubungkan ke adaptor',
    'install.state.checking': 'Memeriksa apakah ini papan yang benar',
    'install.state.writing': 'Menginstal',
    'install.state.verifying': 'Membandingkan yang telah diinstal',
    'install.state.restarting': 'Memulai ulang adaptor',
    'install.state.done':
        'Firmware sudah ada di adaptor, dan telah dibaca kembali untuk memeriksanya.',
    'install.done': 'Terinstal',
    'install.after.press':
        'Tekan tombol kecil di samping satu kali, sebentar saja. Ini menjalankan firmware baru. Lampu dapat tetap padam sampai saat itu.',
    'install.after.base':
        'Cabut USB-C. Jika adaptor tidak berada di dudukan CAN (CAN base), pasang adaptor di dudukan itu. Lalu hubungkan USB-C lagi.',
    'install.after.light':
        'Adaptor berfungsi jika lampu berdenyut perlahan dengan warna biru. Jika lampu tetap padam, instal lagi. Lampu merah yang menyala lama dengan jeda singkat berarti perangkat keras CAN tidak mulai bekerja. Jika begitu, jangan hubungkan adaptor ke kendaraan.',
    'install.after.pair':
        'Untuk Bluetooth, pasangkan (pairing) setiap ponsel atau komputer, satu per satu. Jika pernah dipasangkan, hapus dulu "Revvia CAN Bridge" di pengaturan Bluetooth perangkat itu. Di perangkat itu, buka halaman "Rekam CAN" dan pilih "Adaptor CAN Bluetooth". Lalu tahan tombol besar di atas adaptor selama 3 detik sampai berkedip dengan warna sian (cyan), dan lepaskan. Dalam 60 detik, tekan "Mulai merekam" dan izinkan pemasangan (pairing).',
    'install.after.paired':
        'Ponsel dan komputer yang pernah dipasangkan (pairing) masih tetap dipasangkan. Sekarang semuanya juga dapat membaca dan menulis pengaturan kontroler Votol. Untuk memasangkan (pairing) perangkat baru, tahan tombol besar di atas selama 3 detik sampai berkedip dengan warna sian (cyan), lepaskan, dan hubungkan dalam 60 detik. Agar adaptor melupakan semuanya, tahan tombol besar di atas selama 10 detik, sampai menyala putih.',
    'install.after.use':
        'Gunakan di halaman "Rekam CAN" untuk merekam. Untuk pengaturan kontroler Votol, tekan "Adaptor Bluetooth" atau "Adaptor USB" di halaman "Koneksi". Adaptor tidak dapat merekam dan menangani pengaturan secara bersamaan.',

    'problem.firmwareDamaged':
        'File firmware tidak cocok dengan versi Revvia ini, sehingga tidak ada yang diinstal. Jika Revvia menawarkan pembaruan, instal pembaruan itu. Lalu coba lagi.',
    'problem.firmwareMissing':
        'Firmware tidak dapat dimuat, sehingga tidak ada yang diinstal. Periksa koneksi internet. Jika Revvia menawarkan pembaruan, instal pembaruan itu. Lalu coba lagi.',
    'problem.installConnect':
        'Adaptor tidak menjawab. Percobaan ini tidak mengubah apa pun di adaptor. Cabut adaptor, hubungkan lagi, tahan tombol di samping sampai lampu hijau menyala, dan coba lagi.',
    'problem.installIncomplete':
        'Instalasi tidak selesai, sehingga adaptor tidak berfungsi sekarang. Ini dapat diperbaiki: cabut adaptor, hubungkan lagi, tahan tombol di samping sampai lampu hijau menyala, dan instal lagi.',
    'problem.installForSettings':
        'Adaptor terhubung untuk pengaturan. Putuskan di halaman "Koneksi" sebelum Anda menginstal.',
    'problem.installInUse':
        'Adaptor tidak dapat dibuka, sehingga tidak ada yang diubah di adaptor. Tutup program dan tab lain yang menggunakannya. Lalu cabut adaptor, hubungkan lagi, dan tunggu satu menit. Untuk Linux, lihat "Bagaimana cara memulainya?".',
    'problem.installOtherBoard':
        'Ini tampaknya bukan M5Stack AtomS3-Lite, atau papan ini terkunci. Tidak ada yang diubah di papan ini. Jika papan ini memang jenis itu, cabut dan coba lagi. Jika bukan, cabut dan hubungkan lagi untuk menjalankan programnya sendiri.',
    'problem.installOtherDevice':
        'Ini perangkat lain, sehingga tidak ada yang diubah di perangkat itu. Pilih adaptor di daftar.',
    'problem.installRecording':
        'Rekaman sedang berlangsung. Hentikan sebelum Anda menginstal.',
};
