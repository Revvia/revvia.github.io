import type { LanguageData } from '../../i18n/languages';

// The Indonesian texts of en-us-capture.ts, in the same order
export const idCapture: LanguageData = {
    'capture.title': 'Rekam CAN',

    // Choices
    'capture.adapter': 'Adaptor',
    'capture.source.bluetooth': 'Adaptor CAN Bluetooth',
    'capture.source.usb': 'Adaptor CAN USB dengan candleLight',
    'capture.source.usbSerial': 'Adaptor CAN USB sebagai port serial',
    'capture.bitRate': 'Kecepatan CAN bus',
    'capture.kbit': '{count} kbit/s',

    // Recording
    'capture.start': 'Mulai merekam',
    'capture.stop': 'Hentikan rekaman',
    'capture.connecting': 'Menghubungkan ke adaptor',
    'capture.questionParked':
        'Kendaraan diparkir, dan tetap diparkir selama perekaman.',
    'capture.questionAgree': 'Rekam dengan adaptor ini',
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
    'capture.busErrors':
        'Hanya error yang diterima. Kecepatannya kemungkinan salah. Hentikan, dan coba yang lain.',
    'capture.warning.damaged':
        'Sebagian pesan adaptor tidak dapat dibaca, sehingga mungkin ada frame yang hilang.',

    // Marks
    'capture.mark': 'Tandai',
    'capture.markKey': 'Alt+M',
    'capture.marks': 'Tanda',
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
    'capture.step.actions': 'Rem, mode, dan baterai',
    'capture.quickMark.brake': 'Rem',
    'capture.quickMark.mode': 'Mode diubah',
    'capture.quickMark.battery': 'Tingkat baterai',
    'capture.step.settings': 'Baca pengaturan',
    'capture.step.live': 'Data langsung',
    'capture.step.program': 'Program lain',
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
    'capture.notesFirst':
        'Tuliskan apa yang terjadi pada setiap tanda di bawah, lalu simpan filenya.',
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
    'capture.unfinishedUsb':
        'Jika adaptor CAN USB masih terpasang, cabut dari komputer sekarang. Adaptor itu mungkin tetap aktif di CAN bus tanpa Revvia.',
    'capture.keep': 'Pertahankan',
    'capture.save': 'Simpan file',
    'capture.saving': 'Menyiapkan file: {percent} %',
    'capture.saveFailed': 'File tidak dapat disiapkan.',
    'capture.showMarks': 'Tanda dan catatan',
    'capture.delete': 'Hapus',
    'capture.deleteQuestion':
        'Hapus rekaman ini dari perangkat ini? Ini tidak dapat diurungkan. File yang telah Anda simpan tetap ada.',
    'capture.deleteDetails': '{date}, {time}, {duration}, {frames} frame',
    'capture.notExported': 'Anda belum menyimpannya sebagai file.',
    'capture.changedSinceExport':
        'Anda belum menyimpannya sebagai file sejak perubahan terakhir.',

    // Help
};
