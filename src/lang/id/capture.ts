import { html } from 'fudgel';
import type { LanguageData } from '../../i18n/languages';

// The Indonesian texts of en-us-capture.ts, in the same order
export const idCapture: LanguageData = {
    'capture.title': 'Rekam CAN',
    'capture.contentsHtml': html` <p>
        File rekaman berisi semua data dari adaptor CAN, dari adaptor lain yang
        terhubung, dan dari GPS jika Anda menghidupkannya di sini atau untuk
        perjalanan. File ini <b>tidak</b> diunggah secara otomatis ke mana pun.
    </p>`,

    // Choices
    'capture.adapter': 'Adaptor',
    'capture.source.bluetooth': 'Adaptor CAN Bluetooth',
    'capture.source.usb': 'Adaptor CAN USB dengan candleLight',
    'capture.source.usbSerial': 'Adaptor CAN USB sebagai port serial',
    'capture.unsupported.bluetooth': 'Browser ini tidak memiliki Bluetooth.',
    'capture.unsupported.usb':
        'Browser ini tidak dapat menggunakan perangkat USB.',
    'capture.unsupported.usbSerial':
        'Browser ini tidak dapat menggunakan port serial.',
    'capture.bitRate': 'Kecepatan CAN bus',
    'capture.kbit': '{count} kbit/s',
    'capture.safety': 'Jangan gunakan ponsel saat berkendara.',

    // Recording
    'capture.start': 'Mulai merekam',
    'capture.stop': 'Hentikan rekaman',
    'capture.connecting': 'Menghubungkan ke adaptor',
    'capture.connectingHelp':
        'Pilih adaptor Anda di daftar. Jika ponsel bertanya apakah akan memasangkan (pairing), izinkan.',
    'capture.question':
        'Adaptor ini ikut aktif di CAN bus. Jika kecepatan CAN bus sebenarnya bukan {count} kbit/s, bagian kendaraan dapat berhenti berfungsi sampai kendaraan dimatikan lalu dihidupkan.',
    'capture.continue': 'Lanjutkan',
    'capture.stopping':
        'Menyimpan frame terakhir. Ini dapat memakan waktu beberapa detik.',
    // In the bar below every page, so these are short
    'capture.bar.recording': 'Merekam CAN',
    'capture.bar.stopping': 'Mengambil frame terakhir',
    'capture.bar.disconnected': 'Adaptor terputus',
    'capture.bar.errors': 'Hanya error, kecepatan salah?',
    'capture.bar.quiet': 'Tidak ada yang diterima',
    'capture.bar.wrongSpeed':
        'Tidak ada yang diterima. Hentikan rekaman jika kendaraan hidup',
    'capture.bar.space': 'Sisa ruang sedikit',
    'capture.bar.lost': 'Ada frame yang hilang',
    'capture.bar.maybe': 'Mungkin ada frame yang hilang',
    'capture.bar.ended': 'Rekaman berakhir karena masalah.',
    'capture.bar.notStarted': 'Rekaman tidak dimulai.',
    'capture.bar.cutOff': 'Sebuah rekaman terpotong.',
    'capture.bar.cutOffUsb': 'Sebuah rekaman terpotong. Cabut adaptor CAN USB',
    'capture.bar.show': 'Tampilkan',
    // For screen readers
    'capture.announce.stored': 'Rekaman disimpan',
    'capture.announce.empty': 'Tidak ada yang diterima. Rekaman kosong.',
    'capture.announce.short': 'Rekaman berakhir karena masalah.',
    'capture.time': 'Waktu',
    'capture.frames': 'Frame',
    'capture.rate': 'Per detik',
    'capture.missing': 'Hilang',
    'capture.live': 'Data langsung',
    'capture.positions': 'Posisi',
    'capture.missingUnknown': '{count}, mungkin lebih',
    'capture.neverReceived':
        'Tidak ada yang diterima. Apakah kendaraan hidup? Apakah CAN H dan CAN L terhubung, dan tidak tertukar? Jika semua itu benar, coba kecepatan lain.',
    'capture.neverReceivedSpeed':
        'Tidak ada yang diterima. Jika kendaraan hidup, hentikan rekaman dan cabut adaptor dari komputer: kecepatannya kemungkinan salah, dan itu mengganggu CAN bus.',
    'capture.nothingNow':
        'Saat ini tidak ada yang diterima. Jika kendaraan hidup, hentikan rekaman, pasang lagi adaptor, dan mulai rekaman lain.',
    'capture.busErrors':
        'Hanya error yang diterima. Kecepatannya kemungkinan salah. Hentikan, dan coba yang lain.',
    'capture.interrupted':
        'Adaptor terputus. Mencoba menghubungkan lagi. Mendekatlah, dan periksa dayanya.',
    'capture.lowSpace':
        'Perangkat ini hampir penuh. Rekaman berakhir ketika perangkat penuh.',
    'capture.warning.lost':
        'Ada frame yang hilang, karena adaptor atau koneksinya terlalu lambat.',
    'capture.warning.lostUnknown':
        'Ada frame yang hilang, dan tidak ada yang tahu berapa banyak.',
    'capture.warning.damaged':
        'Sebagian pesan adaptor tidak dapat dibaca, sehingga mungkin ada frame yang hilang.',
    'capture.warning.interrupted':
        'Koneksi ke adaptor sempat terputus, sehingga mungkin ada frame yang hilang.',
    'capture.warning.background':
        'Halaman ini sempat berada di latar belakang, sehingga mungkin ada frame yang hilang.',

    // Marks
    'capture.mark': 'Tandai',
    'capture.markKey': 'Alt+M',
    'capture.marks': 'Tanda',
    'capture.marksHelp':
        'Tekan Tandai ketika sesuatu terjadi, misalnya ketika Anda menekan rem.',
    'capture.markSet': 'Tanda {mark} pada {time}',
    'capture.markTitle': 'Tanda {mark}',
    'capture.markTime': '{time} ({passed} setelah mulai)',
    'capture.markNote': 'Catatan untuk tanda {mark}',
    'capture.notePlaceholder': 'Apa yang terjadi?',
    'capture.undo': 'Urungkan',
    'capture.undoMark': 'Urungkan tanda {mark}',
    'capture.undone': 'Diurungkan',
    'capture.restore': 'Pulihkan',
    'capture.restoreMark': 'Pulihkan tanda {mark}',

    // Also recorded
    'capture.gps': 'Rekam posisi GPS',
    'capture.connect':
        'Hubungkan kontroler untuk merekam data langsungnya juga',

    // Scripts: what to do for each mark
    'capture.script': 'Daftar langkah',
    'capture.script.none': 'Tanpa daftar, tanda hanya diberi nomor',
    'capture.script.brakes': 'Rem',
    'capture.script.switches': 'Lampu dan sakelar',
    'capture.script.gears': 'Gigi',
    'capture.script.own': 'Daftar saya sendiri',
    'capture.ownScript': 'Daftar langkah Anda, satu baris untuk setiap tanda',
    'capture.scriptHelp':
        'Lakukan yang tertulis di baris itu, tekan Tandai, lalu tunggu 2 detik.',
    'capture.scriptAgain': 'Dari awal',
    'capture.scriptDone': 'Daftar langkah selesai.',
    'capture.back': 'Sebelumnya',
    'capture.skip': 'Lewati',
    'capture.line.frontOn': 'Tekan rem depan',
    'capture.line.frontOff': 'Lepaskan rem depan',
    'capture.line.rearOn': 'Tekan rem belakang',
    'capture.line.rearOff': 'Lepaskan rem belakang',
    'capture.line.lightOn': 'Hidupkan lampu',
    'capture.line.lightOff': 'Matikan lampu',
    'capture.line.leftOn': 'Hidupkan lampu sein kiri',
    'capture.line.leftOff': 'Matikan lampu sein kiri',
    'capture.line.rightOn': 'Hidupkan lampu sein kanan',
    'capture.line.rightOff': 'Matikan lampu sein kanan',
    'capture.line.hornOn': 'Tekan klakson',
    'capture.line.hornOff': 'Lepaskan klakson',
    'capture.line.standDown': 'Turunkan standar samping',
    'capture.line.standUp': 'Naikkan standar samping',
    'capture.line.gearLow': 'Pindah ke gigi rendah',
    'capture.line.gearMid': 'Pindah ke gigi sedang',
    'capture.line.gearHigh': 'Pindah ke gigi tinggi',
    'capture.line.reverseOn': 'Aktifkan mode mundur',
    'capture.line.reverseOff': 'Nonaktifkan mode mundur',

    // The recording that just ended
    'capture.result.stored': 'Rekaman disimpan: {duration}, {frames} frame',
    'capture.result.short':
        'Rekaman berakhir terlalu cepat. Disimpan: {duration}, {frames} frame',
    'capture.result.empty':
        'Tidak ada yang diterima, sehingga rekaman ini kosong.',
    'capture.emptyHelp':
        'Periksa bahwa kendaraan hidup dan kabelnya terhubung, atau coba kecepatan lain.',
    'capture.emptyHelpSpeed':
        'Cabut adaptor dari komputer, lalu periksa kabel dan kecepatannya. Jika sesuatu di kendaraan tidak berfungsi sekarang, matikan lalu hidupkan kendaraan.',

    // Stored recordings
    'capture.recordings': 'Rekaman di perangkat ini',
    'capture.noRecordings': 'Belum ada rekaman.',
    'capture.recordingFrom': '{date}, {time}',
    'capture.recordingDetails': '{duration}, {frames} frame, {size}',
    'capture.megabytes': '{count} MB',
    'capture.space':
        'Rekaman menggunakan {used}. Masih ada ruang untuk sekitar {left} lagi.',
    'capture.spaceUnknown': 'Rekaman menggunakan {used}.',
    'capture.inOtherTab': 'Sedang direkam di tab lain',
    'capture.cutOff': 'Bagian akhirnya hilang.',
    'capture.unfinished':
        'Rekaman dari {date}, {time} terpotong. Rekaman itu disimpan sampai {end}.',
    'capture.unfinishedUsb':
        'Jika adaptor CAN USB masih terpasang, cabut dari komputer sekarang. Adaptor itu mungkin tetap aktif di CAN bus tanpa Revvia.',
    'capture.save': 'Simpan file',
    'capture.saveWith': 'Simpan dengan posisi',
    'capture.saveWithout': 'Simpan tanpa posisi',
    'capture.positionsHelp':
        'Rekaman ini berisi posisi GPS, yang dapat menunjukkan tempat tinggal Anda.',
    'capture.saving': 'Menyiapkan file: {percent} %',
    'capture.saveFailed': 'File tidak dapat disiapkan.',
    'capture.saveIncomplete':
        'File telah disimpan, tetapi browser tidak dapat membaca semua frame. File itu menyebutkan berapa banyak yang hilang.',
    'capture.showMarks': 'Tanda dan catatan',
    'capture.delete': 'Hapus',
    'capture.deleteQuestion':
        'Hapus rekaman ini dari perangkat ini? Ini tidak dapat diurungkan. File yang telah Anda simpan tetap ada.',
    'capture.deleteDetails': '{date}, {time}, {duration}, {frames} frame',
    'capture.deleteAll': 'Hapus semua rekaman',
    'capture.deleteAllQuestion':
        'Hapus semua rekaman ini dari perangkat ini? Ini tidak dapat diurungkan. File yang telah disimpan tetap ada, begitu juga rekaman yang masih berlangsung.',
    'capture.deleteAllDetails':
        'Rekaman: {count}. Belum disimpan sebagai file, atau diubah sejak itu: {unsaved}.',
    'capture.deletingAll': 'Menghapus rekaman',
    'capture.notExported': 'Anda belum menyimpannya sebagai file.',
    'capture.exportedPart': 'Anda hanya menyimpannya tanpa posisi.',
    'capture.changedSinceExport':
        'Anda belum menyimpannya sebagai file sejak perubahan terakhir.',
    'capture.private':
        'File berisi semua pesan kendaraan, catatan Anda, dan mungkin pengaturan serta firmware.',
};
