import { html } from 'fudgel';
import type { LanguageData } from '../../i18n/languages';

// The Indonesian texts of en-us-capture.ts, in the same order
export const idCapture: LanguageData = {
    'capture.title': 'Rekam CAN',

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
    'capture.bitRateHelp': 'Mulailah dengan 250.',
    'capture.safetyHtml': html`
        <p>
            ⚠ Jangan pernah memasang atau mereset adaptor saat berkendara.
            Nonaktifkan resistor terminasinya (120 ohm).
        </p>
    `,

    // Recording
    'capture.start': 'Mulai merekam',
    'capture.stop': 'Hentikan rekaman',
    'capture.connecting': 'Menghubungkan ke adaptor',
    'capture.connectingHelp':
        'Pilih adaptor Anda di daftar. Jika ponsel bertanya apakah akan memasangkan (pairing), izinkan.',
    'capture.question': 'Adaptor ini dapat mengganggu kendaraan',
    'capture.questionHtml': html`
        <p>
            Adaptor ini mengonfirmasi pesan dari perangkat lain. Pada kecepatan
            yang salah, adaptor mengganggu CAN bus: bagian kendaraan dapat
            melaporkan kesalahan, atau berhenti berfungsi sampai kendaraan
            dimatikan lalu dihidupkan. Adaptor yang buruk juga dapat melakukan
            itu pada kecepatan yang benar.
        </p>
        <p>
            Jika kendaraan menampilkan kesalahan, hentikan rekaman, cabut
            adaptor dari komputer, lalu matikan dan hidupkan kendaraan. Cabut
            juga jika halaman ini mogok atau dimuat ulang, atau jika adaptor
            tidak menjawab lagi. Adaptor dapat tetap aktif tanpa Revvia.
        </p>
        <p>Adaptor belum aktif. Jika Anda tidak yakin, batalkan.</p>
    `,
    'capture.questionParked':
        'Kendaraan diparkir, dan tetap diparkir selama perekaman.',
    'capture.questionSpeed':
        'Saya sudah mencari tahu: CAN bus kendaraan ini memiliki kecepatan {count} kbit/s.',
    'capture.questionAgree': 'Rekam dengan adaptor ini',
    'capture.stopping':
        'Menyimpan frame terakhir. Ini dapat memakan waktu beberapa detik.',

    // In the bar below every page, so these are short
    'capture.bar.recording': 'Merekam CAN',
    'capture.bar.stopping': 'Mengambil frame terakhir',
    'capture.bar.disconnected': 'Adaptor terputus',
    'capture.bar.errors': 'Hanya error, kecepatan salah?',
    'capture.bar.quiet': 'Tidak ada yang diterima',
    'capture.bar.wrongSpeed':
        'Tidak ada yang diterima. Hentikan jika kendaraan hidup',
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
    'capture.missingUnknown': '{count}, mungkin lebih',
    'capture.neverReceived':
        'Tidak ada yang diterima. Apakah kendaraan hidup? Apakah CAN H dan CAN L terhubung, dan tidak tertukar? Jika semua itu benar, coba kecepatan lain.',
    'capture.neverReceivedSpeed':
        'Tidak ada yang diterima. Itu normal selama kendaraan mati. Jika kendaraan hidup, hentikan sekarang dan cabut adaptor dari komputer: kecepatannya kemungkinan salah, dan adaptor mengganggu CAN bus. Jangan mencoba kecepatan lain. Periksa dahulu CAN H dan CAN L.',
    'capture.nothingNow':
        'Saat ini tidak ada yang diterima. Jika kendaraan hidup, hentikan, pasang lagi adaptor saat kendaraan diparkir, dan mulai rekaman lain.',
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

    // Guided steps
    'capture.steps': 'Langkah terpandu',
    'capture.step.quiet': 'Menit tenang',
    'capture.stepHelp.quiet':
        'Putuskan Revvia dari kontroler. Biarkan kendaraan hidup dan diparkir, dan jangan sentuh apa pun selama satu menit.',
    'capture.step.actions': 'Rem, mode, dan baterai',
    'capture.stepHelp.actions':
        'Satu per satu: tekan tombolnya pada saat itu, lalu tunggu beberapa detik. Tahan rem beberapa saat. Tuliskan tingkat pengisian baterai ke dalam catatan.',
    'capture.quickMark.brake': 'Rem',
    'capture.quickMark.mode': 'Mode diubah',
    'capture.quickMark.battery': 'Tingkat baterai',
    'capture.step.settings': 'Baca pengaturan',
    'capture.stepHelp.settings':
        'Membaca lagi pengaturan. Memerlukan kontroler dengan adaptornya sendiri.',
    'capture.step.live': 'Data langsung',
    'capture.stepHelp.live':
        'Membaca data langsung selama satu menit, untuk membandingkan nilai yang diketahui. Memerlukan kontroler dengan adaptornya sendiri.',
    'capture.step.program': 'Program lain',
    'capture.stepHelp.program':
        'Misalnya mengunggah firmware. Mulai tepat sebelum itu, dan akhiri ketika itu selesai.',
    'capture.stepStartButton': 'Mulai',
    'capture.stepEndButton': 'Akhiri',
    'capture.stepRunning': 'Berjalan',
    'capture.stepLeft': 'Sisa detik: {count}',
    'capture.stepConnect': 'Hubungkan kontroler',
    'capture.stepDisconnect': 'Putuskan kontroler',
    'capture.notQuiet':
        'Kontroler terhubung, jadi ini tidak tenang. Putuskan dahulu.',

    // The recording that just ended
    'capture.result.stored': 'Rekaman disimpan: {duration}, {frames} frame',
    'capture.result.short':
        'Rekaman berakhir terlalu cepat. Disimpan: {duration}, {frames} frame',
    'capture.result.empty':
        'Tidak ada yang diterima, sehingga rekaman ini kosong.',
    'capture.emptyHelp':
        'Periksa bahwa kendaraan hidup dan kabelnya terhubung, atau coba kecepatan lain.',
    'capture.emptyHelpSpeed':
        'Cabut adaptor dari komputer, lalu periksa kabelnya dan bahwa kendaraan hidup. Jangan mencoba kecepatan lain dengan adaptor ini: kecepatan yang salah mengganggu CAN bus. Jika sesuatu di kendaraan tidak berfungsi sekarang, matikan lalu hidupkan kendaraan.',
    'capture.notesFirst':
        'Tuliskan apa yang terjadi pada setiap tanda di bawah, lalu simpan filenya.',
    'capture.share':
        'Untuk membantu, simpan filenya dan kirimkan kepada pembuat (lihat Tentang).',
    'capture.another': 'Rekaman lain',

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
    'capture.keep': 'Pertahankan',
    'capture.save': 'Simpan file',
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
    'capture.changedSinceExport':
        'Anda belum menyimpannya sebagai file sejak perubahan terakhir.',

    // Help
    'capture.private':
        'Sebelum Anda membagikan file: isinya semua pesan kendaraan, catatan Anda, mungkin pengaturan, dan jika pengunggahan direkam, firmware itu.',
};
