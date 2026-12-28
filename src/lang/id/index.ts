import { html } from 'fudgel';
import type { LanguageData } from '../../i18n/languages';
import { idCapture } from './capture';
import { idController } from './controller';
import { idRide } from './ride';

export { terms } from './terms';

// The Indonesian texts of en-us.ts, in the same order
export const strings: LanguageData = {
    ...idCapture,
    ...idController,
    ...idRide,

    // About page
    'about.build': 'Dibuat {date} dengan Node.js {node} ({system})',
    'about.changes': 'Perubahan di versi ini',
    'about.copied': 'Versi disalin',
    'about.copy': 'Salin versi',
    'about.html': html`
        <p>
            Revvia adalah aplikasi gratis dengan kode sumber terbuka yang
            menampilkan dan mengubah pengaturan kontroler motor penggerak Votol,
            dan menampilkan data langsungnya. Kontroler ini ada di sepeda motor,
            skuter, gokar, dan kendaraan listrik lain, misalnya Sondors
            Metacycle. Perubahan tetap berada di layar sampai Anda menyimpannya
            sebagai file atau menulisnya ke kontroler. Pengaturan yang salah
            dapat membuat kendaraan berbahaya atau merusaknya. Aplikasi ini
            dapat digunakan dengan atau tanpa dipasang. Setelah dimuat, aplikasi
            ini juga berfungsi secara offline.
        </p>
        <p>
            Punya saran, laporan bug, atau cara lain agar perangkat lunak ini
            dapat menjadi lebih baik? Buka halaman proyek di
            <a href="https://github.com/Revvia/revvia.github.io/">GitHub</a> dan
            buat issue. Anda juga dapat menghubungi pembuatnya langsung
            <a href="mailto:fidian@rumkin.com">melalui email</a>.
        </p>
    `,
    'about.notCopied': 'Browser tidak mengizinkan penyalinan',
    'about.title': 'Tentang',
    'about.version': 'Versi {version}',

    // Application-related and global strings
    'app.pageTitle': '{page} - Revvia',
    'app.subtitle': ' - Pengaturan dan Data Langsung Kontroler Votol',
    'app.title': 'Revvia',

    // Connection page
    'connect.bluetooth': 'Adaptor Bluetooth',
    'connect.bluetoothUnsupported':
        'Browser ini tidak memiliki Bluetooth. Gunakan Chrome di Android, atau Chrome atau Edge di komputer.',
    'connect.cable': 'Kabel USB',
    'connect.cableUnsupported':
        'Browser ini tidak dapat menggunakan kabel USB. Gunakan Chrome di Android, atau Chrome atau Edge di komputer.',
    'connect.choose':
        'Jika browser menampilkan daftar, pilih adaptor Anda di daftar itu.',
    'connect.general':
        'Hubungkan adaptor ke kontroler, hidupkan kendaraan, lalu pilih. Kabel USB adalah untuk CAN bus atau konektor serial, tergantung kabelnya. Ponsel dengan USB-C memerlukan adaptor USB-C ke USB-A (OTG) untuk kabel itu. Adaptor Bluetooth hanya untuk kendaraan yang konektor serial kontrolernya dapat Anda jangkau.',
    // Only on iPhones and iPads, when the browser has no Bluetooth
    'connect.iphoneHtml': html`
        <p>
            Di iPhone atau iPad, salah satu aplikasi ini dapat menambahkan
            Bluetooth. Hanya adaptor Bluetooth yang berfungsi di sana, bukan
            kabel USB. Belum ada yang mencoba Revvia dengan aplikasi ini.
            Laporkan hasilnya di
            <a href="https://github.com/Revvia/revvia.github.io/issues"
                >GitHub</a
            >.
        </p>
        <ul>
            <li>
                <a href="https://apps.apple.com/us/app/id1492822055">Bluefy</a>,
                browser terpisah, gratis di App Store: Kebijakan privasinya
                mengizinkannya mengumpulkan ID perangkat, data penggunaan, dan
                nama domain situs web. Sebagai browser terpisah, aplikasi ini
                hanya melihat apa yang Anda buka di dalamnya.
            </li>
            <li>
                <a href="https://apps.apple.com/us/app/id6761301368">beacio</a>,
                ekstensi untuk Safari, gratis di App Store: Ekstensi ini memberi
                tahu pembuatnya situs web mana yang menggunakan Bluetooth,
                dengan alamat IP Anda dan sebuah ID, dan Anda tidak dapat
                menonaktifkan pengiriman itu. Izinkan hanya untuk Revvia, bukan
                untuk setiap situs web.
            </li>
        </ul>
        <p>
            Keduanya berasal dari perusahaan lain. Keduanya dapat membaca apa
            yang disimpan Revvia dan mengubah apa yang dikirimnya. Pengaturan
            dan perjalanan yang disimpan di satu browser tidak ada di browser
            lain. Cobalah membaca pengaturan sebelum Anda menulis apa pun.
        </p>
    `,
    'connect.metacycle':
        'Sondors Metacycle: gunakan kabel USB biru dengan lilitan isolasi hitam (CAN). Konektor birunya masuk ke ponsel atau komputer Anda. Kabel-kabelnya memerlukan konektor USB kedua untuk port di kompartemen penyimpanan, lihat di bawah. Adaptor Bluetooth yang biasa tidak berfungsi di port itu.',
    'connect.otherCable': 'Coba metode USB lain',
    'connect.otherCableHelp':
        'Browser memiliki dua cara untuk menggunakan kabel USB. Cara mana yang berfungsi tergantung pada kabel dan perangkatnya.',
    'connect.show': 'Tampilkan pengaturan dan data langsung',
    'connect.title': 'Koneksi',
    'connect.wiring': 'Bagaimana cara menghubungkan adaptor?',
    'connect.wiringBluetooth':
        'Mengapa adaptor Bluetooth yang biasa tidak berfungsi',
    'connect.wiringGuides':
        'Kedua halaman ada di situs web Metacyclopedia. Port USB itu memiliki CAN bus, dan adaptor Bluetooth yang biasa hanya memiliki koneksi serial.',
    'connect.wiringCable': 'Cara menyambung kabel USB biru',
    'connect.wiringHelp':
        'Sebuah kabel atau adaptor cocok untuk CAN bus atau untuk konektor serial kontroler, bukan keduanya. Letaknya tergantung pada kendaraan, jadi lihat diagram pengkabelannya. Terkadang konektornya cocok, dan terkadang Anda perlu membuat kabel.',
    'connect.wiringMetacycle':
        'Port USB ada di kompartemen penyimpanan, tempat Anda dapat mengisi daya ponsel. Konektor biru dari kabel dengan lilitan isolasi hitam tidak masuk ke sana. Konektor itu masuk ke ponsel atau komputer Anda. Port itu memerlukan konektor kedua, dari kabel data USB dengan konektor USB-A: potong ujung lainnya, dan hubungkan hanya dua kabel datanya ke kabel biru seperti di panduan di bawah. Jaga agar kabel merah dan hitam terpisah dan terisolasi. Konektor kedua ini hanya masuk ke port USB Metacycle, jangan pernah ke komputer, ponsel, atau pengisi daya.',
    'connect.wiringPort':
        'Ini tidak dapat berfungsi jika hanya dua kabel yang menuju port USB Metacycle Anda, karena kabel itu untuk daya. Diperlukan empat kabel.',
    'connect.wiringSafety':
        'Matikan kendaraan dahulu, dan buat kabel saat kabel itu tidak terpasang ke apa pun. Kabel dan konektor lain di kendaraan memiliki tegangan berbahaya: 48 sampai 96 V, lebih tinggi dengan baterai penuh, dan juga saat kendaraan mati. Jangan sentuh atau cabut kabel dan konektor itu.',
    'connect.wiringTitle': 'Sondors Metacycle',
    'connect.which': 'Adaptor mana yang saya miliki?',
    'adapter.bluetooth': 'Adaptor Bluetooth',
    'adapter.bluetoothAlt': 'Kotak kecil dengan konektor',
    'adapter.bluetoothHtml': html`
        <p>Kotaknya hitam atau putih. Gunakan "Adaptor Bluetooth".</p>
        <p>
            Adaptor ini terhubung ke konektor serial kontroler dan tidak
            memiliki CAN bus. Jadi adaptor ini tidak berfungsi di port USB
            Sondors Metacycle.
        </p>
    `,
    'adapter.can': 'Kabel USB ke CAN',
    'adapter.canAlt': 'Konektor USB biru dengan isolasi hitam dan kabel',
    'adapter.canHtml': html`
        <p>
            Biru tembus cahaya dengan lilitan isolasi listrik hitam. Gunakan
            "Kabel USB".
        </p>
        <p>
            Sudah dipastikan dengan EM200-2SP. Seharusnya berfungsi dengan
            EM50-4, EM80GTSP (dengan CAN), EM100SP, EM150-2SP, EM260SP, SV120
            (dengan CAN).
        </p>
    `,
    'adapter.blue': 'Kabel USB ke serial biru, tanpa isolasi hitam',
    'adapter.blueAlt': 'Konektor USB biru dengan kabel',
    'adapter.blueHtml': html`
        <p>
            Belum didukung, tetapi Anda dapat mencoba "Kabel USB". Kabel ini
            tidak memiliki CAN bus.
        </p>
        <p>
            Untuk EM25P, EM30SP, EM50SP LIN, EM50-4 (tanpa CAN), EM50-6,
            EM80GTSP (tanpa CAN), SV120 (tanpa CAN).
        </p>
    `,
    'adapter.black': 'Kabel lama, dibungkus isolasi hitam',
    'adapter.blackAlt':
        'Konektor USB yang dibungkus isolasi hitam dengan kabel',
    'adapter.blackHtml': html`
        <p>
            Belum didukung, tetapi Anda dapat mencoba "Kabel USB". Kabel ini
            seharusnya memiliki CAN bus.
        </p>
        <p>
            Untuk EM50 (EM50S), EM100 (EM100S), EM100-4P, EM150 (EM150SP), EM200
            (EM200SP).
        </p>
    `,

    // Install
    'installPwa.action': 'Pasang',
    'installPwa.message': 'Pasang ke layar utama',

    // Choosing a language. The languages have their own names.
    'language.auto': 'Sama seperti browser ({name})',
    'language.failed':
        'Bahasa ini tidak dapat dimuat. Periksa koneksi internet dan coba lagi.',
    'language.helpHtml': html`
        <p>
            Semua bahasa kecuali bahasa Inggris diterjemahkan dengan bantuan
            mesin, dan belum ada penutur asli yang memeriksanya. Jika ragu,
            bandingkan dengan teks bahasa Inggris. Laporkan kesalahan di
            <a href="https://github.com/Revvia/revvia.github.io/issues"
                >GitHub</a
            >
            atau <a href="mailto:fidian@rumkin.com">kepada pembuat</a>.
        </p>
    `,
    'language.loading': 'Memuat bahasa ...',
    'language.title': 'Bahasa',

    // Menu - Navigation between pages
    'menu.about': 'Tentang',
    'menu.capture': 'Rekam CAN',
    'menu.connect': 'Koneksi',
    'menu.controller': 'Kontroler',
    'menu.ride': 'Perjalanan',
    'menu.settings': 'Pengaturan aplikasi',
    'menu.title': 'Menu',

    // Settings
    'settings.colors': 'Warna',
    'settings.colors.dark': 'Gelap',
    'settings.colors.light': 'Terang',
    'settings.colors.system': 'Otomatis',
    'settings.colorsHelp':
        'Otomatis mengikuti ponsel atau komputer. Terang lebih mudah dibaca di bawah sinar matahari.',
    'settings.speed': 'Kecepatan dan jarak',
    'settings.speedHelp':
        'Untuk kecepatan GPS dan perjalanan, dengan km, m, dan kg, atau mil, kaki, dan pon.',
    'settings.temperature': 'Suhu',
    'settings.temperatureHelp':
        'Untuk data langsung, grafik, batas, dan data langsung yang disimpan. File pengaturan selalu tetap dalam °C, seperti di perangkat lunak asli.',
    'settings.title': 'Pengaturan aplikasi',

    // Services
    'service.wakeLock.released': 'Layar boleh mati',
    'service.wakeLock.obtained': 'Layar dijaga tetap menyala',

    // Update
    'updatePwa.message': 'Pembaruan tersedia!',
    'updatePwa.reload': 'Muat ulang sekarang',
    'updatePwa.skip': 'Saat dibuka berikutnya',
    'updatePwa.waiting.edits':
        'Pembaruan menunggu sampai tidak ada lagi pengaturan yang diubah.',
    'updatePwa.waiting.recording':
        'Pembaruan menunggu sampai rekaman berakhir.',
    'updatePwa.waiting.writing':
        'Pembaruan menunggu sampai pengaturan ditulis ke kontroler.',

    // Welcome page
    'welcome.accept': 'Saya menyetujui ketentuan ini',
    'welcome.acceptUnsupported': 'Saya setuju, lanjutkan tanpa menghubungkan',
    'welcome.moreHtml': html`
        <p>
            Revvia tidak disponsori maupun didukung oleh Votol. Kirimkan laporan
            bug dan saran ke
            <a href="https://github.com/Revvia/revvia.github.io/"
                >halaman GitHub</a
            >
            atau kepada <a href="mailto:fidian@rumkin.com">pembuat</a>.
        </p>
    `,
    'welcome.summary':
        'Menampilkan dan mengubah pengaturan kontroler motor penggerak Votol di kendaraan listrik Anda, misalnya sepeda motor, skuter, atau gokar. Aplikasi ini juga menampilkan data langsung. Anda dapat menyimpan pengaturan sebagai file, atau menulisnya ke kontroler. Aplikasi ini tidak pernah menulis apa pun kecuali jika Anda memintanya dan mengonfirmasinya. Pengaturan yang salah dapat membuat kendaraan berbahaya atau merusaknya.',
    'welcome.terms': 'Ketentuan penggunaan',
    // Above the terms in other languages
    'welcome.termsEnglish':
        'Untuk saat ini, ketentuan hanya tersedia dalam bahasa Inggris.',
    'welcome.termsOriginal': 'Ini adalah teks bahasa Inggris, yang berlaku.',
    'welcome.termsShowEnglish': 'Tampilkan ketentuan bahasa Inggris',
    'welcome.termsShowTranslation': 'Tampilkan terjemahan',
    'welcome.termsTranslated':
        'Ini adalah terjemahan yang dibuat dengan bantuan mesin. Jika berbeda dari teks bahasa Inggris, teks bahasa Inggris yang berlaku.',
    'welcome.title': 'Selamat datang di Revvia',
    'welcome.unsupported':
        'Browser ini tidak memiliki USB dan tidak memiliki Bluetooth untuk halaman web, sehingga tidak dapat terhubung ke kontroler. Anda tetap dapat membuka file pengaturan dan membaca apa fungsi pengaturan itu. Untuk menghubungkan, gunakan Chrome di Android, atau Chrome atau Edge di komputer.',
};
