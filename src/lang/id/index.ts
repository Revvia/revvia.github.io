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
    'settings.speed': 'Kecepatan dan jarak',
    'settings.temperature': 'Suhu',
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

    // Welcome page
    'welcome.accept': 'Saya menyetujui ketentuan ini',
    'welcome.acceptUnsupported': 'Saya setuju, lanjutkan tanpa menghubungkan',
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
};
