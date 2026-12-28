import { html } from 'fudgel';
import type { LanguageData } from '../../i18n/languages';

// The Indonesian texts of en-us-capture.ts, in the same order
export const idCapture: LanguageData = {
    'capture.title': 'Rekam CAN',
    'capture.intro':
        'Merekam pesan di CAN bus kendaraan ke dalam file, untuk mencari tahu artinya. Ini memerlukan adaptor kedua yang mendengarkan. Kontroler dapat terhubung dengan kabelnya sendiri pada saat yang sama, tetapi tidak harus.',
    'capture.notReport':
        'Untuk masalah dengan Revvia, gunakan laporan masalah di tab File pada halaman kontroler.',

    // Choices
    'capture.adapter': 'Adaptor',
    'capture.source.bluetooth': 'Adaptor CAN Bluetooth',
    'capture.source.usb': 'Adaptor CAN USB dengan candleLight',
    'capture.source.usbSerial': 'Adaptor CAN USB sebagai port serial',
    'capture.sourceHelp.bluetooth':
        'Adaptor buatan sendiri dengan perangkat lunak Revvia Adapter, bernama "BLE Adapter". Pertama kali, tahan tombol besarnya selama 3 detik sampai berkedip dengan warna sian (cyan). Kemudian mulai dalam 60 detik dan izinkan pemasangan (pairing). Adaptor Bluetooth yang biasa untuk konektor serial tidak berfungsi di sini.',
    'capture.sourceHelp.usb':
        'Adaptor dengan perangkat lunak candleLight (gs_usb), di komputer. Jika milik Anda tidak ada di daftar yang ditampilkan browser, tutup daftar itu dan pilih yang berupa port serial. Kabel USB biru untuk kontroler tidak berfungsi di sini.',
    'capture.sourceHelp.usbSerial':
        'CANable 2 yang muncul sebagai port serial, di komputer. Perangkat lunak yang sering disertakan saat dijual tidak hanya mendengarkan. Perangkat lunak itu mengonfirmasi pesan dari perangkat lain. Jika milik Anda memilikinya, Revvia bertanya kepada Anda sebelum memulai. Dengan perangkat lunak CANable 2.5, adaptor hanya mendengarkan. Lihat "Perangkat lunak untuk CANable 2" di bawah. Jika milik Anda tidak ada di daftar yang ditampilkan browser, tutup daftar itu dan pilih yang dengan candleLight. Kabel USB biru untuk kontroler tidak berfungsi di sini.',
    'capture.unsupported.bluetooth':
        'Browser ini tidak memiliki Bluetooth. Gunakan Chrome di Android, atau Chrome atau Edge di komputer.',
    'capture.unsupported.usb':
        'Browser ini tidak dapat menggunakan perangkat USB. Gunakan Chrome atau Edge di komputer.',
    'capture.unsupported.usbSerial':
        'Browser ini tidak dapat menggunakan port serial. Gunakan Chrome atau Edge di komputer.',
    'capture.bitRate': 'Kecepatan CAN bus',
    'capture.kbit': '{count} kbit/s',
    'capture.bitRateHelp':
        'Mulailah dengan 250. Misalnya, pemilik Sondors Metacycle melaporkan 250.',
    'capture.safety': 'Sebelum Anda menghubungkannya',
    'capture.safetyHtml': html`
        <ul>
            <li>
                Hubungkan adaptor hanya saat kendaraan diparkir. Jangan pernah
                memasang atau mereset adaptor saat berkendara.
            </li>
            <li>
                Nonaktifkan resistor terminasi adaptor (120 ohm, sering berupa
                sakelar kecil atau jumper). Kendaraan memiliki resistornya
                sendiri.
            </li>
            <li>
                Revvia tidak pernah mengirim pesan apa pun di CAN bus dengan
                adaptor ini. Adaptor hanya mendengarkan, dengan satu
                pengecualian: CANable 2 dengan perangkat lunak yang sering
                disertakan saat dijual juga mengonfirmasi pesan dari perangkat
                lain. Revvia mendeteksinya dan bertanya kepada Anda dahulu.
                Adaptor Bluetooth mengonfirmasi bahwa adaptor itu hanya
                mendengarkan, jika tidak, Revvia tidak memulai. Adaptor USB lain
                yang berupa port serial juga harus menyatakannya, tetapi Revvia
                tidak dapat memeriksa perangkat kerasnya. Adaptor dengan
                candleLight selalu diperintahkan untuk hanya mendengarkan,
                tetapi tidak dapat mengonfirmasi bahwa perintah itu dijalankan.
            </li>
        </ul>
    `,

    // Recording
    'capture.start': 'Mulai merekam',
    'capture.stop': 'Hentikan rekaman',
    'capture.connecting': 'Menghubungkan ke adaptor',
    'capture.connectingHelp':
        'Jika browser menampilkan daftar, pilih adaptor Anda di daftar itu. Jika ponsel bertanya apakah akan memasangkan (pairing), izinkan.',
    'capture.question': 'Adaptor ini tidak hanya mendengarkan',
    'capture.questionHtml': html`
        <p>
            Perangkat lunak adaptor ini mengabaikan perintah untuk hanya
            mendengarkan. Adaptor ini mengonfirmasi pesan di CAN bus, seperti
            setiap perangkat lain di sana. Adaptor ini tidak mengirim pesannya
            sendiri, dan Revvia tidak mengirim pesan dengannya.
        </p>
        <p>
            Pada kecepatan yang salah, adaptor ini mengganggu CAN bus kendaraan.
            Kemudian bagian-bagian kendaraan dapat melaporkan kesalahan, atau
            berhenti berfungsi sampai kendaraan dimatikan lalu dihidupkan. Clock
            adaptor ini tidak terlalu akurat, sehingga adaptor juga dapat
            mengganggu pesan pada kecepatan yang benar. Dengan adaptor yang
            buruk, itu dapat terjadi berulang kali.
        </p>
        <p>
            Jika kendaraan menampilkan kesalahan, hentikan rekaman, cabut
            adaptor dari komputer, lalu matikan dan hidupkan kendaraan. Cabut
            juga adaptor jika halaman ini mogok atau dimuat ulang, atau jika
            adaptor tidak menjawab lagi. Adaptor dapat tetap aktif di CAN bus
            tanpa Revvia.
        </p>
        <p>
            Adaptor belum aktif di CAN bus. Jika Anda tidak yakin, batalkan.
            Dengan perangkat lunak lain, adaptor hanya mendengarkan. Itu
            opsional, lihat "Perangkat lunak untuk CANable 2" di halaman ini.
        </p>
    `,
    'capture.questionParked':
        'Kendaraan diparkir, dan tetap diparkir selama perekaman.',
    'capture.questionSpeed':
        '{count} kbit/s adalah kecepatan yang benar untuk CAN bus kendaraan ini.',
    'capture.questionAgree': 'Rekam dengan adaptor ini',
    'capture.stopping':
        'Mengambil frame terakhir dari adaptor dan menyimpannya. Ini dapat memakan waktu beberapa detik.',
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
        'Tidak ada yang diterima. Apakah kendaraan hidup? Apakah CAN H dan CAN L terhubung, dan tidak tertukar? Jika itu benar, coba kecepatan lain.',
    'capture.neverReceivedSpeed':
        'Tidak ada yang diterima. Ini normal selama kendaraan masih mati. Jika kendaraan hidup dan masih tidak ada yang masuk, hentikan sekarang dan cabut adaptor dari komputer. Kecepatannya kemungkinan salah, dan dalam hal itu adaptor ini mengganggu CAN bus. Adaptor tidak dapat melaporkannya. Jangan mencoba kecepatan lain dengannya. Sebelum rekaman lain, periksa bahwa CAN H dan CAN L terhubung dan tidak tertukar.',
    'capture.nothingNow':
        'Saat ini tidak ada yang diterima. Apakah kendaraan masih hidup? Jika ya, hentikan, pasang lagi adaptor saat kendaraan diparkir, dan mulai rekaman lain.',
    'capture.busErrors':
        'Hanya error yang diterima. Kecepatannya kemungkinan salah. Hentikan, dan coba yang lain.',
    'capture.interrupted':
        'Adaptor terputus. Mencoba menghubungkan lagi. Mendekatlah, dan periksa apakah adaptor mendapat daya.',
    'capture.lowSpace':
        'Sisa ruang di perangkat ini sedikit. Rekaman berakhir ketika ruangnya penuh.',
    'capture.warning.lost':
        'Ada frame yang hilang di rekaman ini, karena adaptor atau koneksinya terlalu lambat.',
    'capture.warning.lostUnknown':
        'Ada frame yang hilang di rekaman ini, dan tidak ada yang tahu berapa banyak.',
    'capture.warning.damaged':
        'Sebagian pesan adaptor tidak dapat dibaca, sehingga mungkin ada frame yang hilang.',
    'capture.warning.interrupted':
        'Koneksi ke adaptor sempat terputus, sehingga mungkin ada frame yang hilang.',
    'capture.warning.background':
        'Halaman ini sempat berada di latar belakang, sehingga mungkin ada frame yang hilang. Biarkan halaman tetap terbuka selama perekaman.',

    // Marks
    'capture.mark': 'Tandai',
    'capture.markKey': 'Alt+M',
    'capture.marks': 'Tanda',
    'capture.marksHelp':
        'Tekan Tandai pada saat sesuatu terjadi, misalnya ketika Anda menekan rem. Anda dapat menuliskan apa itu nanti.',
    'capture.markSet': 'Tanda {mark} pada {time}',
    'capture.markTitle': 'Tanda {mark}',
    'capture.markTime': '{time} ({passed} setelah mulai)',
    'capture.markNote': 'Catatan untuk tanda {mark}',
    'capture.noMarks': 'Belum ada tanda.',
    'capture.notePlaceholder': 'Apa yang terjadi?',
    'capture.undo': 'Urungkan',
    'capture.undoMark': 'Urungkan tanda {mark}',
    'capture.undone': 'Diurungkan',
    'capture.restore': 'Pulihkan',
    'capture.restoreMark': 'Pulihkan tanda {mark}',

    // Guided steps
    'capture.steps': 'Langkah terpandu',
    'capture.stepsHelp':
        'Ini opsional. Setiap langkah membuat tanda di awal dan di akhirnya.',
    'capture.step.quiet': 'Menit tenang',
    'capture.stepHelp.quiet':
        'Hanya adaptor yang terhubung, bukan kabel kontroler. Kendaraan hidup dan diparkir. Jangan sentuh apa pun selama satu menit. Ini menunjukkan apa yang dikirim tanpa diminta.',
    'capture.step.actions': 'Rem, mode, dan baterai',
    'capture.stepHelp.actions':
        'Lakukan satu hal pada satu waktu, tekan tombolnya pada saat itu, dan tunggu beberapa detik di antaranya. Tahan tuas rem beberapa saat. Untuk baterai, tuliskan tingkat pengisian di layar kendaraan ke dalam catatan.',
    'capture.quickMark.brake': 'Rem',
    'capture.quickMark.mode': 'Mode diubah',
    'capture.quickMark.battery': 'Tingkat baterai',
    'capture.step.settings': 'Baca pengaturan',
    'capture.stepHelp.settings':
        'Memerlukan kontroler dengan kabelnya sendiri. Membaca lagi pengaturan dan berakhir ketika itu selesai.',
    'capture.step.live': 'Data langsung',
    'capture.stepHelp.live':
        'Memerlukan kontroler dengan kabelnya sendiri. Meminta data langsung selama satu menit, sehingga nilai yang diketahui dapat dibandingkan dengan pesan CAN.',
    'capture.step.program': 'Program lain',
    'capture.stepHelp.program':
        'Untuk sesuatu yang dilakukan program di komputer, misalnya mengunggah firmware. Mulai langkah ini tepat sebelum itu dimulai, dan akhiri ketika itu selesai.',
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
        'Cabut adaptor dari komputer. Kemudian periksa bahwa kendaraan hidup dan kabelnya terhubung. Jangan mencoba kecepatan lain dengan adaptor ini, karena adaptor ini mengganggu CAN bus pada kecepatan yang salah. Jika sesuatu di kendaraan tidak berfungsi sekarang, matikan lalu hidupkan kendaraan.',
    'capture.notesFirst':
        'Tuliskan apa yang terjadi pada setiap tanda di bawah, lalu simpan filenya.',
    'capture.share':
        'Rekaman tetap berada di perangkat ini. Revvia tidak mengunggahnya. Untuk membantu, simpan filenya dan kirimkan kepada pembuat (lihat Tentang).',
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
        'Rekaman dari {date}, {time} terpotong, misalnya karena halamannya ditutup. Semuanya sampai {end} disimpan.',
    'capture.unfinishedUsb':
        'Jika adaptor CAN USB masih terpasang, cabut dari komputer sekarang. Adaptor itu mungkin tetap aktif di CAN bus tanpa Revvia.',
    'capture.keep': 'Pertahankan',
    'capture.save': 'Simpan file',
    'capture.saving': 'Menyiapkan file: {percent} %',
    'capture.saveFailed': 'File tidak dapat disiapkan.',
    'capture.saveIncomplete':
        'File telah disimpan, tetapi browser tidak dapat membaca semua frame dari rekaman ini. File itu menyebutkan berapa banyak yang hilang.',
    'capture.showMarks': 'Tanda dan catatan',
    'capture.delete': 'Hapus',
    'capture.deleteQuestion':
        'Hapus rekaman ini dari perangkat ini? Ini tidak dapat diurungkan. File yang telah Anda simpan tetap ada.',
    'capture.deleteDetails': '{date}, {time}, {duration}, {frames} frame',
    'capture.notExported': 'Anda belum menyimpannya sebagai file.',
    'capture.changedSinceExport':
        'Anda belum menyimpannya sebagai file sejak perubahan terakhir.',
    'capture.private':
        'Sebelum Anda membagikan file: isinya semua yang dikirim kendaraan di CAN bus, dan catatan Anda. Jika kontroler terhubung, file juga memuat pengaturannya. Jika pengunggahan firmware direkam, file dapat memuat firmware itu.',

    // Help
    'capture.how': 'Bagaimana cara menghubungkan adaptor?',
    'capture.howHtml': html`
        <p>
            Adaptor untuk mendengarkan dihubungkan ke CAN H dan CAN L kendaraan.
            Untuk merekam apa yang dilakukan Revvia atau program lain, kabel USB
            biru untuk kontroler dihubungkan ke dua kabel yang sama pada saat
            yang sama.
        </p>
        <p>
            Misalnya, port USB di kompartemen penyimpanan Sondors Metacycle
            memiliki kabel-kabel ini. Kedua adaptor memerlukan pembagi
            (splitter) di sana yang menghubungkan keempat kontak, bukan hub USB.
        </p>
        <p>
            Biarkan halaman ini terbuka dan di depan selama perekaman. Sementara
            itu, Anda dapat menggunakan halaman lain di Revvia.
        </p>
    `,
    'capture.canable': 'Perangkat lunak untuk CANable 2',
    'capture.canableHtml': html`
        <p>
            Banyak adaptor CANable 2 dijual dengan perangkat lunak yang
            mengabaikan perintah untuk hanya mendengarkan. Perangkat lunak itu
            mengonfirmasi setiap pesan di CAN bus. Jika kecepatannya salah,
            perangkat lunak itu juga mengganggu bus. Ini adalah perangkat lunak
            yang namanya di <code>lsusb</code> berakhir dengan
            <code>normaldotcom/canable2.git</code>. Revvia mendeteksinya, dan
            bertanya kepada Anda setiap kali sebelum memulai.
        </p>
        <p>
            CANable 2 mana pun dapat tetap aktif di CAN bus ketika halaman ini
            mogok atau dimuat ulang, atau ketika adaptor tidak menjawab lagi.
            Dalam hal itu, cabut dari komputer.
        </p>
        <p>
            Dengan perangkat lunak lain, adaptor hanya mendengarkan. Ini
            opsional, tetapi lebih aman untuk kendaraan. Misalnya, Revvia
            berfungsi dengan
            <a
                href="https://github.com/Elmue/CANable-2.5-firmware-Slcan-and-Candlelight"
                >CANable 2.5</a
            >, yang menyatakan sendiri bahwa perangkat lunak itu hanya
            mendengarkan. Perangkat lunak itu bukan dari pembuat Revvia.
            Manualnya menjelaskan file mana yang cocok dengan adaptor Anda dan
            cara memasangnya. Ambil file yang diawali dengan "Slcan2.5" untuk
            menggunakan adaptor sebagai port serial. File yang diawali dengan
            "Candlelight2.5" adalah untuk pilihan yang lain.
        </p>
        <p>
            Lakukan ini saat adaptor tidak terhubung ke kendaraan. Nonaktifkan
            lagi resistor terminasi jika Anda mengubah sakelar atau jumper.
        </p>
    `,
    'capture.linux': 'Adaptor CAN USB di Linux',
    'capture.linuxHtml': html`
        <h3>Sebagai port serial</h3>
        <p>
            Anda memerlukan izin untuk menggunakan port serial. Di sebagian
            besar sistem, grup <code>dialout</code> memilikinya. Cukup sekali,
            lakukan ini lalu keluar dari sesi (log out) dan masuk lagi:
        </p>
        <p><code>sudo usermod -aG dialout $USER</code></p>
        <p>
            Tidak ada lagi yang diperlukan. Jangan gunakan
            <code>slcand</code> pada saat yang sama. Jika adaptor tidak dapat
            dibuka tepat setelah Anda memasangnya, tunggu satu menit dan coba
            lagi. Layanan ModemManager mencari modem dan mungkin sedang
            menggunakannya.
        </p>
        <h3>Dengan candleLight</h3>
        <p>
            Linux memiliki driver sendiri untuk adaptor ini, bernama gs_usb.
            Selama driver itu menggunakan adaptor, browser tidak dapat
            menggunakannya. Browser juga memerlukan izin untuk membukanya.
        </p>
        <ol>
            <li>
                Cukup sekali: masukkan baris ini ke dalam file
                <code>/etc/udev/rules.d/70-candle-usb.rules</code>. Jika adaptor
                Anda memiliki nomor lain (lihat <code>lsusb</code>), ubah nomor
                itu.
                <p>
                    <code
                        >SUBSYSTEMS=="usb", ATTRS{idVendor}=="1d50",
                        ATTRS{idProduct}=="606f", MODE="660",
                        TAG+="uaccess"</code
                    >
                </p>
                Kemudian jalankan <code>sudo udevadm control --reload</code>.
            </li>
            <li>Pasang adaptor.</li>
            <li>
                Setiap kali setelah itu, ambil adaptor dari driver:
                <p><code>sudo modprobe -r gs_usb</code></p>
            </li>
        </ol>
        <p>
            Tanpa Revvia, driver itu dan <code>candump</code> dari can-utils
            juga dapat merekam, tetapi tanpa tanda:
        </p>
        <p>
            <code
                >sudo modprobe gs_usb<br />sudo ip link set can0 up type can
                bitrate 250000 listen-only on<br />candump -L can0 &gt;
                recording.log</code
            >
        </p>
    `,
};
