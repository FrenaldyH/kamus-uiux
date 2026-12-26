/**
 * Advanced research terms: more methods and frameworks
 *
 * To add a term, copy an entry and change its fields (see Term and Detail in src/types.ts).
 * Picture helpers are documented in src/components/picture.tsx.
 */
import { box, dot, label, line, lines, picture } from '../../components/picture'
import type { Group } from '../../types'

// A simple person: head and shoulders, with (x, y) at the center of the head
const person = (x: number, y: number, color: 'ink' | 'mint' | 'soft' = 'ink') => (
  <g>
    {dot(x, y, 12, color)}
    {box(x - 17, y + 16, 34, 28, color, 12)}
  </g>
)

export const advancedResearch: Group = {
  id: 'riset-lanjutan',
  title: 'Riset lanjutan',
  terms: [
    {
      name: 'Qualitative dan quantitative',
      meaning: 'Qualitative menjelaskan kenapa lewat pengamatan. Quantitative mengukur berapa lewat angka.',
      example: 'Datanya quantitative, kita butuh qualitative untuk tahu alasannya.',
      picture: picture(
        box(20, 40, 100, 60, 'paper', 10),
        label(70, 66, '“Saya bingung'),
        label(70, 82, 'di langkah 2”'),
        label(190, 84, '37%', '', 'middle', { fontSize: '34px' }),
        label(70, 124, 'kenapa'),
        label(190, 124, 'berapa'),
      ),
      detail: {
        why: 'Keduanya menjawab pertanyaan berbeda. Angka menunjukkan besarnya masalah, pengamatan menunjukkan penyebabnya.',
        when: 'Qualitative saat mencari masalah dan solusinya. Quantitative saat mengukur atau membandingkan.',
        avoid: 'Menarik persentase dari lima peserta. Jumlah itu cukup untuk menemukan masalah, bukan untuk statistik.',
        source: 'https://www.nngroup.com/articles/quant-vs-qual/',
      },
    },
    {
      name: 'Field study',
      meaning: 'Riset yang dilakukan di tempat pengguna, bukan di ruang uji.',
      example: 'Lakukan field study di dapur restoran.',
      picture: picture(
        <path d="M40 74l54 -40l54 40v58h-108z" className="soft" />,
        person(94, 80),
        person(204, 80, 'mint'),
        line('M184 84h-54m8 -7l-8 7l8 7'),
        label(204, 146, 'peneliti', 'muted'),
      ),
      detail: {
        why: 'Di tempat aslinya terlihat hal yang tidak akan diceritakan: catatan tempel, gangguan, dan cara mengakali sistem.',
        when: 'Saat lingkungannya sangat memengaruhi, misalnya gudang atau rumah sakit.',
        avoid: 'Terlalu banyak bertanya sampai pekerjaan mereka berubah karena kehadiranmu.',
        source: 'https://www.nngroup.com/articles/field-studies/',
      },
    },
    {
      name: 'Contextual inquiry',
      meaning: 'Mengamati sekaligus mewawancarai pengguna saat mereka bekerja.',
      example: 'Dampingi kasir dengan contextual inquiry.',
      picture: picture(
        box(24, 56, 70, 48, 'ink', 6),
        box(50, 104, 18, 14, 'ink', 0),
        person(130, 72, 'mint'),
        person(212, 72),
        box(142, 18, 108, 26, 'paper', 8),
        label(196, 35, 'Kenapa begitu?'),
      ),
      detail: {
        why: 'Orang sulit menjelaskan kebiasaannya sendiri. Bertanya tepat saat kejadian membuat jawabannya lebih akurat.',
        when: 'Untuk memahami pekerjaan yang rumit sebelum merancang alatnya.',
        avoid: 'Mengubahnya jadi wawancara biasa. Biarkan peserta tetap bekerja dan kamu yang belajar.',
        source: 'https://www.nngroup.com/articles/contextual-inquiry/',
      },
    },
    {
      name: 'Diary study',
      meaning: 'Peserta mencatat sendiri pengalamannya selama beberapa hari atau minggu.',
      example: 'Adakan diary study dua minggu soal kebiasaan belanja.',
      picture: picture(
        ...[0, 1, 2, 3].flatMap((i) => [
          box(18 + i * 58, 40, 50, 74, 'paper', 5),
          box(18 + i * 58, 40, 50, 14, i === 3 ? 'mint' : 'soft', 5),
          lines(26 + i * 58, 64, 34, 3 + (i % 2)),
          label(43 + i * 58, 134, `hari ${i * 3 + 1}`, 'muted'),
        ]),
      ),
      detail: {
        why: 'Kebiasaan dan perubahan jangka panjang tidak terlihat dalam satu sesi. Catatan yang dibuat saat itu juga lebih tepat daripada ingatan.',
        when: 'Untuk kegiatan yang berulang atau tersebar dalam waktu lama.',
        avoid: 'Meminta catatan yang panjang. Peserta akan berhenti di tengah jalan.',
        source: 'https://www.nngroup.com/articles/diary-studies/',
      },
    },
    {
      name: 'Focus group',
      meaning: 'Diskusi terpandu dengan sekitar 6 sampai 9 orang tentang satu topik.',
      example: 'Adakan focus group untuk menggali pendapat soal merek.',
      picture: picture(
        <ellipse cx="130" cy="84" rx="54" ry="28" className="soft" />,
        ...[[130, 34], [198, 58], [198, 112], [130, 136], [62, 112], [62, 58]].map(([x, y], i) => dot(x, y, 13, i === 0 ? 'ink' : 'mint')),
      ),
      detail: {
        why: 'Peserta saling menanggapi, jadi muncul beragam sikap dan istilah dalam waktu singkat.',
        when: 'Untuk menggali pendapat dan perasaan di tahap awal.',
        avoid: 'Memakainya untuk menilai kemudahan. Yang dikatakan orang sering berbeda dari yang dilakukannya, dan peserta dominan mudah memengaruhi yang lain.',
        source: 'https://www.nngroup.com/articles/focus-groups-definition/',
      },
    },
    {
      name: 'Stakeholder interview',
      meaning: 'Wawancara dengan orang yang berkepentingan pada proyek, bukan penggunanya.',
      example: 'Mulai proyek ini dengan stakeholder interview.',
      picture: picture(
        person(60, 66, 'mint'),
        person(200, 66),
        box(82, 24, 96, 30, 'paper', 8),
        label(130, 43, 'Targetnya apa?'),
        label(60, 136, 'desainer', 'muted'),
        label(200, 136, 'stakeholder', 'muted'),
      ),
      detail: {
        why: 'Kamu jadi tahu tujuan bisnis, batasan, dan harapan yang sering tidak tertulis. Mereka juga lebih mendukung karena merasa didengar.',
        when: 'Di awal proyek, sebelum rencana riset dibuat.',
        avoid: 'Menganggap jawaban mereka mewakili pengguna.',
        source: 'https://www.nngroup.com/articles/stakeholder-interviews/',
      },
    },
    {
      name: 'Jobs to be done',
      meaning: 'Melihat produk sebagai sesuatu yang “disewa” orang untuk menyelesaikan suatu tugas.',
      example: 'Rumuskan jobs to be done dari aplikasi catatan ini.',
      picture: picture(
        box(22, 60, 70, 42, 'soft', 8),
        label(57, 85, 'bor'),
        line('M98 81h20m-7 -6l7 6l-7 6'),
        box(124, 38, 116, 86, 'mint', 8),
        label(182, 78, 'foto keluarga', 'onMint'),
        label(182, 94, 'terpasang', 'onMint'),
        label(57, 124, 'yang dibeli', 'muted'),
        label(182, 144, 'yang diinginkan', 'muted'),
      ),
      detail: {
        why: 'Orang tidak menginginkan produknya, tetapi hasilnya. Cara pandang ini membuka solusi yang tidak mirip produk sekarang.',
        when: 'Saat mencari arah produk baru atau memahami kenapa orang berpindah.',
        avoid: 'Menganggapnya pengganti persona. Keduanya bisa dipakai bersama.',
        source: 'https://www.nngroup.com/articles/personas-jobs-be-done/',
      },
    },
    {
      name: 'Task analysis',
      meaning: 'Mempelajari langkah-langkah yang dilakukan pengguna untuk mencapai tujuannya.',
      example: 'Buat task analysis untuk membayar listrik.',
      picture: picture(
        box(80, 14, 100, 28, 'mint', 6),
        label(130, 32, 'Bayar listrik', 'onMint'),
        line('M130 42v18M46 80v-20h168v20M130 60v20'),
        ...['Cari ID', 'Cek tagihan', 'Bayar'].flatMap((step, i) => [
          box(8 + i * 84, 80, 76, 28, 'paper', 6),
          label(46 + i * 84, 98, step),
        ]),
        line('M214 108v12M194 134v-14h40v14'),
        label(194, 148, 'PIN', 'muted'),
        label(234, 148, 'bukti', 'muted'),
      ),
      detail: {
        why: 'Dengan memecah tugas, terlihat langkah yang bisa dihapus dan informasi yang dibutuhkan di tiap langkah.',
        when: 'Sebelum merancang alur, terutama untuk tugas yang rumit.',
        avoid: 'Menuliskan cara kerja sistem sekarang saja. Yang dicari adalah tujuan penggunanya.',
        source: 'https://www.nngroup.com/articles/task-analysis/',
      },
    },
    {
      name: '5 Whys',
      meaning: 'Bertanya “kenapa” berulang kali sampai ketemu akar masalahnya.',
      example: 'Pakai 5 Whys untuk masalah pembatalan ini.',
      picture: picture(
        ...['Batal beli', 'Ongkir kaget', 'Baru tampil di akhir', 'Alamat diminta terakhir'].flatMap((text, i) => [
          box(18 + i * 18, 14 + i * 34, 164, 26, i === 3 ? 'mint' : 'paper', 6),
          label(100 + i * 18, 31 + i * 34, text, i === 3 ? 'onMint' : ''),
        ]),
        label(222, 48, 'kenapa?', 'muted'),
        label(36, 116, 'kenapa?', 'muted'),
      ),
      detail: {
        why: 'Jawaban pertama biasanya hanya gejala. Teknik dari Toyota ini mengikuti sebab akibat sampai ke sumbernya.',
        when: 'Saat masalah yang sama terus muncul walaupun sudah diperbaiki.',
        avoid: 'Memaksa harus tepat lima kali, atau berhenti di “karena orangnya ceroboh”.',
        source: 'https://ixdf.org/literature/topics/5-whys',
      },
    },
    {
      name: 'Participatory design',
      meaning: 'Pengguna ikut merancang, bukan hanya dimintai pendapat.',
      example: 'Ajak guru merancang lewat participatory design.',
      picture: picture(
        box(76, 60, 108, 62, 'paper', 6),
        box(86, 70, 40, 20, 'mint'),
        box(134, 70, 40, 42),
        box(86, 96, 40, 16),
        dot(48, 90, 14),
        dot(212, 90, 14),
        dot(130, 34, 14, 'ink'),
        line('M64 90h16M196 90h-16M130 50v14'),
      ),
      detail: {
        why: 'Pengguna adalah ahli dalam pekerjaannya sendiri. Rancangan mereka memperlihatkan apa yang paling penting bagi mereka dan alasannya.',
        when: 'Untuk bidang yang asing bagi tim, atau produk untuk komunitas tertentu.',
        avoid: 'Membangun gambar mereka apa adanya. Yang dicari adalah kebutuhan di baliknya.',
        source: 'https://ixdf.org/literature/topics/participatory-design',
      },
    },
    {
      name: 'Concept testing',
      meaning: 'Menunjukkan gambaran ide ke calon pengguna untuk melihat apakah mereka membutuhkannya.',
      example: 'Lakukan concept testing sebelum membangun fitur ini.',
      picture: picture(
        box(30, 30, 96, 100, 'paper', 8),
        <path d="M78 46a18 18 0 0 1 10 33v9h-20v-9a18 18 0 0 1 10 -33z" className="mint" />,
        lines(46, 100, 64, 2),
        label(188, 64, 'Butuh?', '', 'middle', { fontSize: '16px' }),
        label(188, 90, 'Paham?', '', 'middle', { fontSize: '16px' }),
      ),
      detail: {
        why: 'Membangun hal yang tidak dibutuhkan adalah kesalahan paling mahal. Uji ini memeriksa nilainya sebelum tampilannya.',
        when: 'Saat idenya sudah bisa dijelaskan, tetapi belum dibuat.',
        avoid: 'Percaya begitu saja pada “Saya pasti pakai”. Gali kebiasaan mereka sekarang.',
        source: 'https://www.nngroup.com/articles/which-ux-research-methods/',
      },
    },
    {
      name: 'Think aloud',
      meaning: 'Peserta mengucapkan isi pikirannya sambil memakai produk.',
      example: 'Minta peserta think aloud selama uji coba.',
      picture: picture(
        person(62, 82, 'mint'),
        box(84, 22, 164, 40, 'paper', 10),
        label(166, 40, 'Hmm, tombolnya mana ya?'),
        label(166, 54, 'Oh, mungkin di sini…'),
        dot(88, 66, 4, 'paper'),
        box(130, 80, 70, 56, 'ink', 6),
      ),
      detail: {
        why: 'Kamu mendengar dugaan dan kebingungan saat itu juga, bukan alasan yang disusun belakangan.',
        when: 'Di hampir semua pengujian kualitatif.',
        avoid: 'Memakainya saat mengukur waktu. Berbicara membuat orang bekerja lebih lambat.',
        source: 'https://www.nngroup.com/articles/thinking-aloud-the-1-usability-tool/',
      },
    },
    {
      name: 'Guerrilla testing',
      meaning: 'Uji coba singkat dan informal dengan orang di tempat umum.',
      example: 'Lakukan guerrilla testing di kantin.',
      picture: picture(
        person(70, 70),
        person(186, 70, 'mint'),
        box(114, 62, 28, 46, 'paper', 5),
        box(114, 62, 28, 46, 'outline', 5),
        label(130, 34, 'Punya waktu 5 menit?'),
        label(130, 142, 'di kantin, taman, lobi', 'muted'),
      ),
      detail: {
        why: 'Murah dan cepat, sehingga masalah besar bisa ditemukan hari itu juga.',
        when: 'Untuk produk umum yang bisa dicoba siapa saja.',
        avoid: 'Memakainya untuk tugas rumit atau produk khusus. Orang di jalan bukan penggunanya dan waktunya sempit.',
        source: 'https://ixdf.org/literature/topics/guerrilla-testing',
      },
    },
    {
      name: 'Unmoderated testing',
      meaning: 'Peserta mengerjakan tugas sendiri tanpa didampingi, biasanya lewat aplikasi.',
      example: 'Pakai unmoderated testing untuk 40 peserta.',
      picture: picture(
        ...[0, 1, 2].flatMap((i) => [
          box(18 + i * 80, 34, 64, 46, 'ink', 6),
          box(24 + i * 80, 40, 52, 34, 'mint', 3),
          person(50 + i * 80, 100, 'soft'),
        ]),
        dot(50, 57, 5, 'ink'),
        dot(130, 57, 5, 'ink'),
        dot(210, 57, 5, 'ink'),
      ),
      detail: {
        why: 'Banyak peserta bisa mengerjakannya bersamaan tanpa jadwal. Sebagai gantinya, kamu tidak bisa bertanya lebih jauh.',
        when: 'Untuk tugas yang singkat, jelas, dan butuh banyak peserta.',
        avoid: 'Instruksi yang bisa ditafsirkan ganda. Coba dulu ke satu orang sebelum disebar.',
        source: 'https://www.nngroup.com/articles/unmoderated-usability-testing/',
      },
    },
    {
      name: 'First-click testing',
      meaning: 'Melihat di mana peserta mengeklik pertama kali untuk sebuah tugas.',
      example: 'Uji halaman utama dengan first-click testing.',
      picture: picture(
        box(50, 14, 160, 130, 'paper', 8),
        box(62, 26, 136, 14, 'ink'),
        box(62, 52, 62, 38),
        box(136, 52, 62, 38, 'mint'),
        lines(62, 104, 136, 3),
        <circle cx="167" cy="71" r="14" className="outline" />,
        label(167, 75, '1', 'onMint'),
      ),
      detail: {
        why: 'Klik pertama memperlihatkan dari mana orang mengira perjalanannya dimulai. Kalau awalnya salah, sisanya ikut tersesat.',
        when: 'Setelah susunan navigasi ditentukan, untuk memeriksa halaman utama atau menu.',
        avoid: 'Berhenti di situ. Uji ini tidak memeriksa langkah berikutnya.',
        source: 'https://ixdf.org/literature/topics/first-click-testing',
      },
    },
    {
      name: 'Cognitive walkthrough',
      meaning: 'Tim menelusuri tiap langkah sambil bertanya apakah pengguna baru akan paham.',
      example: 'Lakukan cognitive walkthrough di alur pendaftaran.',
      picture: picture(
        ...[0, 1, 2].flatMap((i) => [
          box(20 + i * 80, 30, 60, 60, i === 1 ? 'mint' : 'paper', 6),
          label(50 + i * 80, 64, `langkah ${i + 1}`, i === 1 ? 'onMint' : ''),
        ]),
        line('M82 60h14M162 60h14'),
        label(130, 116, 'Tahu harus apa? Lihat tombolnya?'),
        label(130, 134, 'Paham hasilnya?'),
      ),
      detail: {
        why: 'Fokusnya satu: seberapa mudah dipelajari tanpa bantuan. Pertanyaan yang sama di tiap langkah membuat penilaiannya teratur.',
        when: 'Untuk alur baru atau rumit yang jarang dipakai.',
        avoid: 'Menyamakannya dengan heuristic evaluation. Yang ini mengikuti tugas, bukan daftar prinsip.',
        source: 'https://www.nngroup.com/articles/cognitive-walkthroughs/',
      },
    },
    {
      name: 'Eye tracking',
      meaning: 'Merekam arah pandangan mata saat orang melihat layar.',
      example: 'Cek dengan eye tracking, apakah harganya terlihat.',
      picture: picture(
        box(50, 14, 160, 132, 'paper', 8),
        box(62, 26, 70, 44),
        lines(144, 32, 54, 4),
        lines(62, 90, 136, 4),
        line('M96 48L168 44L84 96L150 112'),
        dot(96, 48, 13),
        dot(168, 44, 8),
        dot(84, 96, 10),
        dot(150, 112, 6),
      ),
      detail: {
        why: 'Orang tidak sadar apa saja yang dilihatnya, jadi tidak bisa ditanyakan. Data mata menunjukkan apa yang diperhatikan dan yang dilewati.',
        when: 'Untuk pertanyaan khusus tentang perhatian, kalau alat dan biayanya tersedia.',
        avoid: 'Menganggap dilihat berarti dipahami.',
        source: 'https://www.nngroup.com/articles/eyetracking-setup/',
      },
    },
    {
      name: 'Usability benchmarking',
      meaning: 'Mengukur kemudahan dengan angka, lalu membandingkannya dengan patokan.',
      example: 'Lakukan usability benchmarking setiap tahun.',
      picture: picture(
        line('M30 124h200'),
        box(46, 74, 40, 50, 'soft'),
        box(110, 58, 40, 66, 'soft'),
        box(174, 38, 40, 86, 'mint'),
        line('M30 66h200', 'dashed'),
        label(66, 142, '2024'),
        label(130, 142, '2025'),
        label(194, 142, '2026'),
        label(58, 58, 'patokan', 'muted'),
      ),
      detail: {
        why: 'Tanpa patokan, sulit membuktikan bahwa desain baru lebih baik. Patokannya bisa versi lama, pesaing, atau target.',
        when: 'Sebelum dan sesudah desain ulang, atau secara berkala.',
        avoid: 'Mengganti tugas atau ukurannya di tengah jalan. Hasilnya tidak bisa dibandingkan lagi.',
        source: 'https://www.nngroup.com/articles/product-ux-benchmarks/',
      },
    },
    {
      name: 'Touchpoint',
      meaning: 'Setiap titik pertemuan pelanggan dengan perusahaan: iklan, aplikasi, kurir, CS.',
      example: 'Daftar semua touchpoint sebelum membuat journey map.',
      picture: picture(
        dot(130, 80, 22),
        label(130, 84, 'kamu', 'onMint'),
        ...[
          [44, 40, 'iklan'], [216, 40, 'toko'], [44, 124, 'aplikasi'], [216, 124, 'kurir'],
        ].flatMap(([x, y, text]) => [
          box(Number(x) - 32, Number(y) - 16, 64, 30, 'paper', 8),
          label(Number(x), Number(y) + 3, String(text)),
        ]),
        line('M78 48l34 20M182 48l-34 20M78 116l34 -22M182 116l-34 -22', 'dashed'),
      ),
      detail: {
        why: 'Pengguna merasakan semuanya sebagai satu pengalaman. Aplikasi yang bagus tetap kalah oleh pengiriman yang buruk.',
        when: 'Saat memetakan perjalanan pelanggan atau mencari titik yang lemah.',
        avoid: 'Hanya menghitung yang digital.',
        source: 'https://ixdf.org/literature/topics/customer-touchpoints',
      },
    },
    {
      name: 'Service blueprint',
      meaning: 'Bagan layanan yang memuat sisi pelanggan sekaligus kerja di belakang layar.',
      example: 'Buat service blueprint untuk pesan antar.',
      picture: picture(
        ...['Pelanggan', 'Petugas', 'Dapur'].flatMap((name, row) => [
          label(14, 38 + row * 44, name, '', 'start'),
          ...[0, 1, 2].map((i) => box(84 + i * 56, 22 + row * 44, 46, 26, row === 0 ? 'mint' : row === 1 ? 'ink' : 'soft', 5)),
        ]),
        line('M10 101h240', 'dashed'),
        label(222, 156, 'tidak terlihat', 'muted'),
      ),
      detail: {
        why: 'Banyak masalah pelanggan berasal dari proses yang tidak mereka lihat. Bagan ini menghubungkan keduanya.',
        when: 'Untuk layanan yang melibatkan banyak bagian, misalnya klinik atau pesan antar.',
        avoid: 'Memulainya sebelum memahami perjalanan pelanggan. Buat journey map dulu.',
        source: 'https://www.nngroup.com/articles/service-blueprints-definition/',
      },
    },
  ],
}
