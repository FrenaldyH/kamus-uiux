/**
 * User research terms
 *
 * To add a term, copy an entry and change its fields (see Term and Detail in src/types.ts).
 * Picture helpers are documented in src/components/picture.tsx.
 */
import { box, dot, label, line, lines, picture } from '../../components/picture'
import type { Group } from '../../types'

export const research: Group = {
  id: 'riset',
  title: 'Riset pengguna',
  terms: [
    {
      name: 'Design thinking',
      meaning: 'Cara memecahkan masalah yang dimulai dari memahami pengguna, lalu mencari ide dan mengujinya.',
      example: 'Kerjakan masalah ini dengan design thinking.',
      picture: picture(
        ...['Pahami', 'Ide', 'Uji'].flatMap((step, i) => [
          dot(48 + i * 82, 78, 30, i === 1 ? 'mint' : 'soft'),
          label(48 + i * 82, 82, step, i === 1 ? 'onMint' : ''),
        ]),
        line('M82 78h12M164 78h12M212 114c-20 30 -144 30 -164 0m-4 10l4 -10l10 4'),
      ),
      detail: {
        why: 'Tim sering langsung melompat ke solusi. Proses ini memaksa masalahnya dipahami dulu, lalu ide diuji sebelum dibangun mahal.',
        when: 'Saat masalahnya belum jelas atau solusinya belum pernah dicoba.',
        avoid: 'Menganggapnya langkah lurus sekali jalan. Hasil uji sering membawa tim kembali ke awal.',
        source: 'https://www.nngroup.com/articles/design-thinking/',
      },
    },
    {
      name: 'User interview',
      meaning: 'Percakapan satu lawan satu untuk memahami pengalaman dan kebutuhan pengguna.',
      example: 'Lakukan user interview dengan lima pelanggan.',
      picture: picture(
        dot(60, 60, 16, 'ink'),
        box(38, 82, 44, 40, 'ink', 14),
        dot(200, 60, 16),
        box(178, 82, 44, 40, 'mint', 14),
        box(96, 34, 68, 28, 'paper', 8),
        label(130, 52, 'Ceritakan…'),
      ),
      detail: {
        why: 'Angka menunjukkan apa yang terjadi, tetapi jarang menjelaskan alasannya. Cerita langsung membuka alasan itu.',
        when: 'Di awal proyek, saat kamu belum tahu siapa penggunanya dan apa yang mereka butuhkan.',
        avoid: 'Pertanyaan yang menggiring, misalnya “Fitur ini membantu, kan?”. Minta mereka menceritakan kejadian nyata.',
        source: 'https://www.nngroup.com/articles/user-interviews/',
      },
    },
    {
      name: 'Survey',
      meaning: 'Daftar pertanyaan yang diisi banyak orang.',
      example: 'Kirim survey singkat ke pengguna baru.',
      picture: picture(
        box(70, 12, 120, 136, 'paper', 8),
        ...[34, 64, 94].flatMap((y, i) => [
          dot(88, y, 6, i === 1 ? 'ink' : 'outline'),
          box(102, y - 4, 72 - i * 10, 8),
        ]),
        box(82, 118, 54, 18, 'mint', 6),
        label(109, 131, 'Kirim', 'onMint'),
      ),
      detail: {
        why: 'Satu survey bisa menjangkau banyak orang dengan cepat. Pertanyaan tertutup memberi angka, pertanyaan terbuka memberi alasan.',
        when: 'Saat ingin mengukur sikap atau pendapat dari banyak orang.',
        avoid: 'Survey yang panjang. Tentukan dulu apa yang ingin dipelajari, lalu buang pertanyaan yang tidak menjawabnya.',
        source: 'https://www.nngroup.com/articles/qualitative-surveys/',
      },
    },
    {
      name: 'Persona',
      meaning: 'Tokoh rekaan yang mewakili satu jenis pengguna, dibuat dari data riset.',
      example: 'Cek desain ini dengan persona ibu rumah tangga.',
      picture: picture(
        box(34, 22, 192, 116, 'paper', 10),
        dot(74, 64, 22),
        dot(74, 58, 8, 'ink'),
        <path d="M60 78a14 12 0 0 1 28 0z" className="ink" />,
        label(112, 52, 'Sari, 34 tahun', '', 'start'),
        label(112, 70, 'belanja lewat HP', 'muted', 'start'),
        lines(112, 84, 98, 3),
      ),
      detail: {
        why: 'Sosok yang konkret lebih mudah diingat daripada tabel data. Tim jadi berdebat soal kebutuhan Sari, bukan selera masing-masing.',
        when: 'Setelah riset, saat tim butuh gambaran bersama tentang penggunanya.',
        avoid: 'Mengarang persona tanpa data. Hasilnya hanya memperkuat dugaan tim sendiri.',
        source: 'https://www.nngroup.com/articles/persona/',
      },
    },
    {
      name: 'Pain point',
      meaning: 'Masalah yang mengganggu pengguna saat memakai produk atau layanan.',
      example: 'Catat pain point di setiap langkah checkout.',
      picture: picture(
        line('M20 60h50l20 50l20 -50h130'),
        dot(90, 110, 10, 'ink'),
        label(90, 140, 'macet di sini'),
        label(40, 48, 'lancar', 'muted'),
        label(190, 48, 'lancar', 'muted'),
      ),
      detail: {
        why: 'Masalah bisa muncul di satu layar, di seluruh perjalanan, atau di hubungan jangka panjang dengan perusahaan. Tiap tingkat butuh perbaikan berbeda.',
        when: 'Saat menentukan apa yang diperbaiki lebih dulu.',
        avoid: 'Hanya mencari masalah di tampilan. Pengiriman yang terlambat juga pain point.',
        source: 'https://www.nngroup.com/articles/pain-points/',
      },
    },
    {
      name: 'Empathy map',
      meaning: 'Bagan empat kotak tentang apa yang pengguna katakan, pikirkan, lakukan, dan rasakan.',
      example: 'Buat empathy map dari hasil wawancara.',
      picture: picture(
        box(40, 16, 88, 62, 'paper'),
        box(132, 16, 88, 62, 'paper'),
        box(40, 82, 88, 62, 'paper'),
        box(132, 82, 88, 62, 'paper'),
        dot(130, 80, 16),
        label(80, 46, 'Berkata'),
        label(180, 46, 'Berpikir'),
        label(80, 122, 'Melakukan'),
        label(180, 122, 'Merasa'),
      ),
      detail: {
        why: 'Memisahkan ucapan dari tindakan memperlihatkan pertentangan. Orang bisa berkata mudah, padahal tindakannya ragu.',
        when: 'Setelah wawancara, untuk merangkum temuan bersama tim.',
        avoid: 'Mengisinya dengan tebakan. Setiap catatan sebaiknya berasal dari data.',
        source: 'https://www.nngroup.com/articles/empathy-mapping/',
      },
    },
    {
      name: 'User journey map',
      meaning: 'Gambar perjalanan pengguna dari awal sampai tujuan, lengkap dengan perasaannya.',
      example: 'Gambar journey map dari mencari sampai menerima barang.',
      picture: picture(
        line('M24 70C60 20 80 40 110 80S180 130 236 40'),
        dot(24, 70, 7),
        dot(110, 80, 7),
        dot(170, 108, 7, 'ink'),
        dot(236, 40, 7),
        label(34, 146, 'Cari'),
        label(110, 146, 'Bayar'),
        label(172, 146, 'Tunggu'),
        label(232, 146, 'Terima'),
      ),
      detail: {
        why: 'Tiap tim biasanya hanya melihat bagiannya. Peta ini memperlihatkan seluruh pengalaman, termasuk celah di antara bagian-bagian itu.',
        when: 'Saat pengalaman melewati banyak langkah atau banyak tim.',
        avoid: 'Menyamakannya dengan user flow. User flow berisi langkah di layar, journey map juga berisi pikiran dan perasaan.',
        source: 'https://www.nngroup.com/articles/journey-mapping-101/',
      },
    },
    {
      name: 'Affinity diagram',
      meaning: 'Mengelompokkan catatan yang mirip supaya terlihat polanya.',
      example: 'Susun hasil wawancara jadi affinity diagram.',
      picture: picture(
        ...[20, 104, 188].flatMap((x, i) => [
          box(x, 22, 52, 16, 'ink'),
          ...[46, 74, 102].slice(0, 3 - (i % 2)).flatMap((y) => [box(x, y, 24, 22, 'mint'), box(x + 28, y, 24, 22, 'mint')]),
        ]),
      ),
      detail: {
        why: 'Puluhan catatan lepas sulit disimpulkan. Setelah dikelompokkan, tema yang sering muncul terlihat dengan sendirinya.',
        when: 'Setelah riset atau sesi mencari ide, saat catatannya sudah menumpuk.',
        avoid: 'Menentukan nama kelompok sejak awal. Biarkan kelompok terbentuk dari isinya.',
        source: 'https://www.nngroup.com/articles/affinity-diagram/',
      },
    },
    {
      name: 'Problem statement',
      meaning: 'Rumusan singkat tentang masalah yang akan dipecahkan, tanpa solusinya.',
      example: 'Tulis problem statement sebelum mendesain.',
      picture: picture(
        box(24, 40, 212, 80, 'paper', 8),
        box(24, 40, 6, 80, 'mint', 0),
        label(44, 66, 'Pembeli baru (siapa)', '', 'start'),
        label(44, 86, 'gagal membayar (masalah)', '', 'start'),
        label(44, 106, 'sehingga batal beli (akibat)', '', 'start'),
      ),
      detail: {
        why: 'Rumusan yang jelas menyatukan arah tim dan membantu meyakinkan pihak lain bahwa masalahnya layak dikerjakan.',
        when: 'Di tahap awal, sebelum ada ide atau gambar.',
        avoid: 'Menyelipkan solusi, misalnya “Pengguna butuh tombol baru”. Itu menutup kemungkinan lain.',
        source: 'https://www.nngroup.com/articles/problem-statements/',
      },
    },
    {
      name: 'How might we',
      meaning: 'Pertanyaan “Bagaimana kita bisa…” yang mengubah masalah menjadi peluang ide.',
      example: 'Ubah temuan ini jadi tiga pertanyaan how might we.',
      picture: picture(
        box(24, 26, 212, 44, 'paper', 8),
        label(130, 52, 'Pembeli ragu soal ukuran'),
        line('M130 74v16m-7 -7l7 7l7 -7'),
        box(24, 94, 212, 44, 'mint', 8),
        label(130, 120, 'Bagaimana kita bisa membantunya?', 'onMint'),
      ),
      detail: {
        why: 'Kalimat tanya membuka banyak jawaban, sedangkan kalimat keluhan cenderung menutupnya.',
        when: 'Di antara tahap riset dan tahap mencari ide.',
        avoid: 'Terlalu sempit, misalnya “Bagaimana kita bisa menambah tabel ukuran?”. Solusinya sudah ada di dalam pertanyaan.',
        source: 'https://www.nngroup.com/articles/how-might-we-questions/',
      },
    },
    {
      name: 'Competitive analysis',
      meaning: 'Membandingkan desain dengan pesaing untuk melihat kelebihan dan kekurangannya.',
      example: 'Buat competitive analysis untuk tiga aplikasi sejenis.',
      picture: picture(
        ...['Kita', 'A', 'B'].flatMap((name, i) => [
          label(122 + i * 48, 36, name),
          ...[52, 80, 108].map((y, row) => dot(122 + i * 48, y + 4, 8, (i + row) % 3 === 0 ? 'soft' : 'mint')),
        ]),
        ...['Cari', 'Bayar', 'Lacak'].map((name, row) => label(30, 60 + row * 28, name, '', 'start')),
      ),
      detail: {
        why: 'Pengguna membawa kebiasaan dari produk lain. Mengetahui apa yang berhasil dan gagal di sana menghemat percobaan sendiri.',
        when: 'Di awal proyek, atau saat produkmu kalah di satu tugas tertentu.',
        avoid: 'Meniru fitur hanya karena pesaing memilikinya. Belum tentu fitur itu berhasil.',
        source: 'https://www.nngroup.com/articles/competitive-usability-evaluations/',
      },
    },
    {
      name: 'Card sorting',
      meaning: 'Peserta mengelompokkan kartu topik menurut mereka sendiri.',
      example: 'Lakukan card sorting untuk menyusun menu.',
      picture: picture(
        ...[0, 1, 2].map((i) => box(16 + i * 8, 48 + i * 12, 60, 34, i === 2 ? 'mint' : 'soft')),
        line('M104 80h26m-8 -7l8 7l-8 7'),
        box(148, 24, 96, 52, 'dashed'),
        box(148, 88, 96, 52, 'dashed'),
        box(156, 36, 36, 26, 'mint'),
        box(200, 36, 36, 26, 'mint'),
        box(156, 100, 36, 26),
        box(200, 100, 36, 26),
      ),
      detail: {
        why: 'Pengelompokan buatan tim sering mengikuti struktur kantor. Card sorting memperlihatkan cara pikir pengguna.',
        when: 'Sebelum menyusun menu atau kategori.',
        avoid: 'Memakai kata yang sama di banyak kartu. Peserta akan mencocokkan kata, bukan makna.',
        source: 'https://www.nngroup.com/articles/card-sorting-definition/',
      },
    },
    {
      name: 'Tree testing',
      meaning: 'Menguji apakah orang bisa menemukan sesuatu di susunan menu, tanpa tampilan visual.',
      example: 'Uji menu barunya dengan tree testing.',
      picture: picture(
        label(30, 36, 'Beranda', '', 'start'),
        line('M38 44v84M38 64h16M38 128h16M66 72v28M66 100h16'),
        label(60, 68, 'Bantuan', '', 'start'),
        box(86, 88, 100, 22, 'mint'),
        label(136, 103, 'Pengembalian', 'onMint'),
        label(60, 132, 'Akun', '', 'start'),
      ),
      detail: {
        why: 'Tanpa warna dan gambar, hasilnya murni menilai nama dan susunan menu.',
        when: 'Setelah card sorting, untuk memeriksa susunan yang sudah dibuat.',
        avoid: 'Memberi tugas yang menyebut nama menunya. Jawabannya jadi bocor.',
        source: 'https://www.nngroup.com/articles/tree-testing/',
      },
    },
    {
      name: 'Information architecture',
      meaning: 'Cara isi disusun, dikelompokkan, dan diberi nama supaya mudah ditemukan.',
      example: 'Rapikan information architecture-nya sebelum mendesain menu.',
      picture: picture(
        box(100, 18, 60, 26, 'mint'),
        line('M130 44v20M50 84v-20h160v20M130 64v20'),
        ...[20, 100, 180].map((x) => box(x, 84, 60, 26)),
        ...[24, 54, 104, 134, 184, 214].map((x) => box(x, 120, 22, 16, 'outline')),
      ),
      detail: {
        why: 'Navigasi hanyalah bagian yang terlihat. Di bawahnya ada susunan isi, dan kalau susunan itu kacau, menu sebagus apa pun tidak menolong.',
        when: 'Saat isinya banyak, atau pengguna sering bilang “tidak ketemu”.',
        avoid: 'Menyamakannya dengan menu. Menu adalah tampilannya, information architecture adalah kerangkanya.',
        source: 'https://www.nngroup.com/articles/ia-vs-navigation/',
      },
    },
    {
      name: 'Heuristic evaluation',
      meaning: 'Beberapa penilai memeriksa tampilan memakai daftar prinsip kemudahan.',
      example: 'Lakukan heuristic evaluation sebelum usability test.',
      picture: picture(
        box(22, 24, 96, 112, 'paper', 8),
        box(32, 34, 76, 30),
        lines(32, 76, 76, 3),
        ...[44, 76, 108].flatMap((y, i) => [
          line(i === 1 ? `M144 ${y - 6}l12 12m0 -12l-12 12` : `M143 ${y}l5 6l10 -12`),
          box(170, y - 4, 66, 8),
        ]),
      ),
      detail: {
        why: 'Masalah yang jelas bisa ditemukan tanpa peserta, jadi hemat biaya. Beberapa penilai menemukan lebih banyak daripada satu orang.',
        when: 'Sebelum menguji ke pengguna, supaya waktu uji tidak habis untuk masalah yang sudah kelihatan.',
        avoid: 'Menjadikannya pengganti pengujian. Penilai bukan pengguna sebenarnya.',
        source: 'https://www.nngroup.com/articles/how-to-conduct-a-heuristic-evaluation/',
      },
    },
    {
      name: 'A/B testing',
      meaning: 'Dua versi ditampilkan ke pengguna sungguhan, lalu hasilnya dibandingkan.',
      example: 'Uji dua teks tombol dengan A/B testing.',
      picture: picture(
        box(30, 20, 84, 92, 'paper', 8),
        box(44, 80, 56, 20, 'ink', 6),
        box(146, 20, 84, 92, 'paper', 8),
        box(160, 80, 56, 20, 'mint', 6),
        label(72, 54, 'A'),
        label(188, 54, 'B'),
        label(72, 136, '3%'),
        label(188, 136, '5%'),
      ),
      detail: {
        why: 'Pengguna dibagi secara acak, jadi beda hasilnya bisa dikaitkan dengan beda desainnya.',
        when: 'Saat pengunjung sudah banyak dan ada satu ukuran keberhasilan yang jelas.',
        avoid: 'Berharap tahu alasannya. Uji ini menunjukkan versi mana yang unggul, bukan kenapa. Cari alasannya lewat pengujian kualitatif.',
        source: 'https://www.nngroup.com/articles/ab-testing/',
      },
    },
  ],
}
