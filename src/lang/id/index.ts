import { html } from 'fudgel';
import type { LanguageData } from '../../i18n/languages';
import { idAdapter } from './adapter';
import { idCapture } from './capture';
import { idController } from './controller';
import { idRide } from './ride';

export { terms } from './terms';

// The Indonesian texts of en-us.ts, in the same order
export const strings: LanguageData = {
    ...idAdapter,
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
            Aplikasi gratis dengan kode sumber terbuka untuk kontroler motor
            penggerak Votol. Berfungsi secara offline setelah dimuat. Pengaturan
            yang salah dapat membuat kendaraan berbahaya atau merusaknya.
        </p>
        <p>
            Saran dan laporan bug:
            <a href="https://github.com/Revvia/revvia.github.io/">GitHub</a>
            atau <a href="mailto:fidian@rumkin.com">email kepada pembuat</a>.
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
    // Only on iPhones and iPads, when the browser has no Bluetooth
    'connect.bluetoothUnsupported': 'Browser ini tidak memiliki Bluetooth.',
    'connect.cable': 'Adaptor USB',
    'connect.cableUnsupported':
        'Browser ini tidak dapat menggunakan adaptor USB.',
    'connect.choose': 'Pilih adaptor Anda di daftar.',
    'connect.iphone':
        'Aplikasi tambahan dapat menambahkan Bluetooth ke iPhone atau iPad. Aplikasi itu dapat membaca dan mengubah apa yang dikirim Revvia.',
    'connect.otherCable': 'Coba metode USB lain',
    'connect.show': 'Tampilkan pengaturan dan data langsung',
    'connect.title': 'Koneksi',

    // Install
    'installPwa.action': 'Pasang',
    'installPwa.message': 'Pasang ke layar utama',

    // Choosing a language. The languages have their own names.
    'language.auto': 'Sama seperti browser ({name})',
    'language.failed':
        'Bahasa ini tidak dapat dimuat. Periksa koneksi internet dan coba lagi.',
    'language.helpHtml': html`
        <p>
            Semua bahasa kecuali bahasa Inggris diterjemahkan oleh mesin, dan
            tidak diperiksa oleh penutur asli. Jika ragu, bandingkan dengan teks
            bahasa Inggris. Laporkan kesalahan di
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
    'settings.afterWriting': 'Setelah menulis pengaturan',
    'settings.afterWriting.ask': 'Biarkan saya memutuskan',
    'settings.afterWriting.restart': 'Mulai ulang dan periksa',
    'settings.afterWritingHelp':
        'Mulai ulang menunjukkan apakah kontroler mempertahankan pengaturan. Setelah sebagian penulisan, Anda selalu harus mematikan lalu menghidupkan kendaraan sendiri.',

    // Settings
    'settings.colors': 'Warna',
    'settings.colors.dark': 'Gelap',
    'settings.colors.light': 'Terang',
    'settings.colors.system': 'Otomatis',
    'settings.restartProof': 'Wajibkan bukti mulai ulang',
    'settings.restartProofHelp':
        'Sebagian kontroler tidak pernah menunjukkan bahwa kontroler telah dimulai ulang. Jika ini nonaktif, pengaturan yang cocok sudah cukup, juga jika kontroler mungkin tidak menyimpannya.',
    'settings.speed': 'Kecepatan dan jarak',
    'settings.temperature': 'Suhu',
    'settings.temperatureHelp': 'File pengaturan selalu menggunakan °C.',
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
    'updatePwa.waiting.firmware':
        'Pembaruan menunggu sampai firmware diunggah.',
    'updatePwa.waiting.installing':
        'Pembaruan menunggu sampai firmware selesai diinstal.',
    'updatePwa.waiting.recording':
        'Pembaruan menunggu sampai rekaman berakhir.',
    'updatePwa.waiting.writing':
        'Pembaruan menunggu sampai pengaturan ditulis.',

    // Welcome page
    'welcome.accept': 'Saya menyetujui ketentuan ini',
    'welcome.acceptUnsupported': 'Saya setuju, lanjutkan tanpa menghubungkan',
    'welcome.moreHtml': html`
        <p>Revvia tidak disponsori maupun didukung oleh Votol.</p>
    `,
    'welcome.summary':
        'Data langsung dan pengaturan kontroler motor penggerak Votol. Tidak ada yang ditulis ke kontroler kecuali jika Anda mengonfirmasinya. Pengaturan yang salah dapat membuat kendaraan berbahaya atau merusaknya.',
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
        'Browser ini tidak dapat terhubung ke kontroler. Gunakan Chrome atau Edge di komputer, atau Chrome di Android. Anda tetap dapat membuka file pengaturan di sini.',
};
