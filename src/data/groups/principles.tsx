/**
 * Visual principle terms: Gestalt laws and composition
 *
 * To add a term, copy an entry and change its fields (see Term and Detail in src/types.ts).
 * Picture helpers are documented in src/components/picture.tsx.
 */
import { box, dot, label, line, lines, picture } from '../../components/picture'
import type { Group } from '../../types'

export const principles: Group = {
  id: 'prinsip',
  title: 'Prinsip visual',
  terms: [
    {
      name: 'Proximity',
      meaning: 'Benda yang berdekatan terlihat sebagai satu kelompok.',
      example: 'Dekatkan label ke input-nya supaya proximity-nya jelas.',
      picture: picture(
        ...[36, 60, 84].flatMap((x) => [dot(x, 60, 9), dot(x, 84, 9)]),
        ...[176, 200, 224].flatMap((x) => [dot(x, 60, 9), dot(x, 84, 9)]),
        label(60, 124, 'kelompok 1'),
        label(200, 124, 'kelompok 2'),
      ),
      detail: {
        why: 'Mata mengelompokkan benda lewat jarak lebih dulu, bahkan sebelum isinya dibaca. Jarak saja sudah cukup untuk menunjukkan hubungan, tanpa garis atau kotak.',
        when: 'Saat menyusun form, card, atau menu: rapatkan yang berhubungan, renggangkan yang tidak.',
        avoid: 'Memberi jarak yang sama di mana-mana. Judul yang berjarak sama ke teks di atas dan di bawahnya terlihat tidak punya pasangan.',
        source: 'https://lawsofux.com/law-of-proximity/',
      },
    },
    {
      name: 'Similarity',
      meaning: 'Benda yang mirip warna, bentuk, atau ukurannya dianggap sejenis.',
      example: 'Samakan warna semua tautan supaya similarity-nya terjaga.',
      picture: picture(
        ...[0, 1, 2, 3, 4].flatMap((column) =>
          [0, 1, 2].map((row) => dot(66 + column * 32, 44 + row * 34, 11, column % 2 ? 'mint' : 'ink')),
        ),
      ),
      detail: {
        why: 'Kemiripan memberi isyarat bahwa fungsinya juga sama, walaupun letaknya berjauhan. Pengguna cukup belajar satu kali.',
        when: 'Saat ada banyak benda dengan fungsi sama, misalnya tautan, tombol, atau kategori.',
        avoid: 'Memberi warna tautan pada teks biasa. Orang akan mencoba mengekliknya.',
        source: 'https://lawsofux.com/law-of-similarity/',
      },
    },
    {
      name: 'Common region',
      meaning: 'Benda di dalam batas yang sama terlihat sebagai satu kelompok.',
      example: 'Beri latar di bagian harga supaya jadi satu common region.',
      picture: picture(
        box(18, 40, 128, 80, 'outline', 10),
        ...[44, 82, 120, 178, 216].map((x) => dot(x, 80, 13)),
        label(82, 140, 'satu kelompok'),
      ),
      detail: {
        why: 'Batas yang jelas, baik garis maupun latar, membentuk wilayah. Mata memperlakukan isi wilayah itu sebagai satu kesatuan.',
        when: 'Saat jarak saja belum cukup memisahkan, misalnya di halaman yang padat. Card memakai prinsip ini.',
        avoid: 'Membungkus semuanya dengan kotak. Kalau semua punya batas, tidak ada kelompok yang menonjol.',
        source: 'https://lawsofux.com/law-of-common-region/',
      },
    },
    {
      name: 'Closure',
      meaning: 'Otak melengkapi bentuk yang sebenarnya tidak utuh.',
      example: 'Potong card terakhir di tepi layar supaya closure memberi tanda masih ada isi.',
      picture: picture(
        <path d="M130 34a46 46 0 0 1 44 32M176 88a46 46 0 0 1 -40 38M120 126a46 46 0 0 1 -36 -42M86 66a46 46 0 0 1 32 -31" className="outline" />,
        label(130, 84, 'tetap lingkaran'),
      ),
      detail: {
        why: 'Kita lebih mudah menangkap bentuk utuh daripada potongan-potongannya. Karena itu ikon sederhana tetap dikenali walaupun garisnya terputus.',
        when: 'Untuk ikon dan logo, atau untuk menandakan masih ada isi yang bisa digeser, dengan memotong isi di tepi layar.',
        avoid: 'Memotong tepat di antara dua card. Isinya terlihat sudah habis, jadi orang tidak menggeser.',
        source: 'https://www.nngroup.com/articles/principle-closure/',
      },
    },
    {
      name: 'Continuity',
      meaning: 'Mata cenderung mengikuti garis atau susunan yang mengalir.',
      example: 'Luruskan ikon-ikon ini supaya continuity-nya tidak putus.',
      picture: picture(
        line('M20 110C80 20 180 150 240 50', 'dashed'),
        dot(20, 110, 8),
        dot(64, 72, 8),
        dot(110, 80, 8),
        dot(156, 97, 8),
        dot(202, 90, 8),
        dot(240, 50, 8),
      ),
      detail: {
        why: 'Pikiran menyusun benda menjadi garis yang tidak terputus. Benda yang segaris dibaca sebagai satu rangkaian.',
        when: 'Untuk menu, langkah berurutan, dan deretan card yang bisa digeser.',
        avoid: 'Satu benda yang keluar dari garis tanpa alasan. Mata berhenti di sana dan mengira ada yang khusus.',
        source: 'https://ixdf.org/literature/topics/law-of-continuity',
      },
    },
    {
      name: 'Figure-ground',
      meaning: 'Mata memisahkan benda utama (figure) dari latarnya (ground).',
      example: 'Gelapkan latar di belakang modal supaya figure-ground-nya jelas.',
      picture: picture(
        box(14, 26, 108, 100, 'ink', 6),
        dot(68, 76, 28, 'mint'),
        box(138, 26, 108, 100, 'soft', 6),
        <circle cx="192" cy="76" r="28" className="soft" stroke="var(--mid)" />,
        label(68, 146, 'jelas'),
        label(192, 146, 'samar'),
      ),
      detail: {
        why: 'Sebelum memahami isi, kita harus tahu dulu mana yang di depan. Kalau bedanya samar, pengguna bekerja lebih keras hanya untuk melihat.',
        when: 'Untuk modal, dropdown, dan teks di atas foto.',
        avoid: 'Menaruh teks langsung di atas foto yang ramai. Tulisan dan latar jadi berebut perhatian.',
        source: 'https://ixdf.org/literature/topics/gestalt-principles',
      },
    },
    {
      name: 'Law of Prägnanz',
      meaning: 'Bentuk yang rumit atau ambigu dibaca sebagai bentuk paling sederhana.',
      example: 'Sederhanakan ikonnya, ingat Law of Prägnanz.',
      picture: picture(
        box(24, 48, 56, 56, 'outline', 0),
        <circle cx="88" cy="98" r="28" className="outline" />,
        line('M126 78h26m-8 -7l8 7l-8 7'),
        box(168, 50, 32, 32, 'mint', 0),
        dot(226, 66, 16),
        label(204, 112, 'kotak + bulat'),
      ),
      detail: {
        why: 'Menafsirkan bentuk sederhana butuh usaha paling kecil. Otak memilih jalan itu lebih dulu.',
        when: 'Saat merancang ikon, logo, dan ilustrasi yang harus dikenali sekilas.',
        avoid: 'Menambah detail kecil pada ikon. Di ukuran 24px detail itu hanya menjadi gangguan.',
        source: 'https://lawsofux.com/law-of-pr%C3%A4gnanz/',
      },
    },
    {
      name: 'Uniform connectedness',
      meaning: 'Benda yang dihubungkan garis atau warna terlihat paling berhubungan.',
      example: 'Sambungkan langkah-langkahnya dengan garis.',
      picture: picture(
        line('M50 60h70M160 60h50M50 106h160'),
        ...[50, 120, 160, 210].map((x) => dot(x, 60, 11)),
        dot(50, 106, 11, 'ink'),
        dot(210, 106, 11, 'ink'),
      ),
      detail: {
        why: 'Sambungan yang terlihat adalah petunjuk hubungan yang kuat. Dua benda yang tersambung dibaca sebagai pasangan walaupun berjauhan.',
        when: 'Untuk stepper, diagram alur, dan tab yang menyatu dengan isinya.',
        avoid: 'Garis hias yang kebetulan menyambungkan dua hal yang tidak berhubungan.',
        source: 'https://lawsofux.com/law-of-uniform-connectedness/',
      },
    },
    {
      name: 'Common fate',
      meaning: 'Benda yang bergerak ke arah yang sama dianggap satu kelompok.',
      example: 'Gerakkan semua item menu bersamaan, pakai common fate.',
      picture: picture(
        ...[44, 80, 116].flatMap((y) => [dot(50, y, 10), line(`M68 ${y}h40m-7 -6l7 6l-7 6`)]),
        ...[44, 80, 116].map((y) => dot(196, y, 10, 'soft')),
        label(196, 146, 'diam', 'muted'),
        label(78, 146, 'bergerak', 'muted'),
      ),
      detail: {
        why: 'Gerakan yang seragam memberi tanda bahwa benda-benda itu dikendalikan oleh hal yang sama.',
        when: 'Saat menganimasikan menu, accordion, atau daftar yang masuk bersama.',
        avoid: 'Menggerakkan benda satu kelompok ke arah berbeda. Hubungannya langsung terlihat putus.',
        source: 'https://ixdf.org/literature/topics/law-of-common-fate',
      },
    },
    {
      name: 'Balance',
      meaning: 'Berat tampilan terasa seimbang di kedua sisi, tidak harus sama persis.',
      example: 'Sisi kirinya terlalu berat, perbaiki balance-nya.',
      picture: picture(
        line('M30 112h200M130 112l-14 26h28z'),
        box(48, 54, 58, 58, 'ink'),
        box(160, 88, 24, 24, 'mint'),
        box(190, 88, 24, 24, 'mint'),
        box(175, 60, 24, 24, 'mint'),
      ),
      detail: {
        why: 'Kita membayangkan sumbu di tengah layar dan merasakan sisi mana yang lebih berat. Susunan yang seimbang terasa tenang, yang timpang terasa belum selesai.',
        when: 'Saat menyusun hero dengan teks di satu sisi dan gambar di sisi lain.',
        avoid: 'Mengira seimbang berarti simetris. Satu gambar besar bisa diimbangi beberapa benda kecil.',
        source: 'https://www.nngroup.com/articles/principles-visual-design/',
      },
    },
    {
      name: 'Symmetry',
      meaning: 'Sisi kiri dan kanan seperti bayangan cermin.',
      example: 'Buat halaman login simetris di tengah layar.',
      picture: picture(
        line('M130 16v128', 'dashed'),
        box(70, 34, 50, 40),
        box(140, 34, 50, 40),
        box(44, 86, 76, 22, 'mint'),
        box(140, 86, 76, 22, 'mint'),
      ),
      detail: {
        why: 'Susunan simetris mudah dibaca dan terasa stabil. Asimetris terasa lebih dinamis dan bisa mengarahkan mata.',
        when: 'Simetris untuk halaman satu tujuan seperti login. Asimetris untuk halaman yang perlu menonjolkan satu hal.',
        avoid: 'Memaksakan simetris pada isi yang tidak sama penting. Dua sisi jadi terlihat setara padahal tidak.',
        source: 'https://ixdf.org/literature/article/symmetry-vs-asymmetry-recalling-basic-design-principles',
      },
    },
    {
      name: 'Focal point',
      meaning: 'Titik yang pertama kali menarik mata.',
      example: 'Jadikan tombol daftar sebagai focal point.',
      picture: picture(
        ...[0, 1, 2, 3, 4].flatMap((column) => [0, 1, 2].map((row) => dot(50 + column * 40, 40 + row * 40, 9, 'soft'))),
        dot(170, 80, 20),
      ),
      detail: {
        why: 'Mata tertarik pada perbedaan. Benda yang lebih besar, lebih kontras, atau dikelilingi ruang kosong menahan pandangan lebih lama.',
        when: 'Di setiap layar yang punya satu tindakan utama.',
        avoid: 'Membuat terlalu banyak hal menonjol. Kalau semuanya berteriak, tidak ada yang terdengar.',
        source: 'https://www.smashingmagazine.com/2015/02/design-principles-dominance-focal-points-hierarchy/',
      },
    },
    {
      name: 'Visual weight',
      meaning: 'Seberapa kuat sebuah benda menarik mata.',
      example: 'Kurangi visual weight tombol Batal.',
      picture: picture(
        box(24, 52, 92, 44, 'ink', 8),
        label(70, 78, 'Simpan', 'onInk'),
        box(144, 52, 92, 44, 'outline', 8),
        label(190, 78, 'Batal'),
        label(70, 122, 'berat'),
        label(190, 122, 'ringan'),
      ),
      detail: {
        why: 'Ukuran besar, warna kuat, kontras tinggi, dan bentuk yang padat menambah berat. Berat itulah yang menentukan urutan orang melihat.',
        when: 'Saat dua tombol atau dua blok bersaing dan salah satunya harus menang.',
        avoid: 'Memberi berat yang sama pada tindakan utama dan tindakan sampingan.',
        source: 'https://www.smashingmagazine.com/2014/12/design-principles-visual-weight-direction/',
      },
    },
    {
      name: 'Scale',
      meaning: 'Memakai beda ukuran untuk menunjukkan mana yang penting.',
      example: 'Pakai scale, besarkan angka totalnya.',
      picture: picture(
        label(66, 100, 'Rp90rb', '', 'middle', { fontSize: '30px' }),
        label(190, 84, 'per bulan', 'muted'),
        label(190, 100, 'termasuk pajak', 'muted'),
      ),
      detail: {
        why: 'Benda yang besar lebih mudah terlihat, jadi dianggap lebih penting. Beda ukuran yang jelas membuat halaman bisa dipahami sekilas.',
        when: 'Untuk judul, harga, dan angka penting di dashboard.',
        avoid: 'Terlalu banyak ukuran. Cukup sekitar tiga: kecil, sedang, dan besar.',
        source: 'https://www.nngroup.com/articles/principles-visual-design/',
      },
    },
    {
      name: 'Repetition',
      meaning: 'Mengulang warna, bentuk, atau huruf yang sama di seluruh desain.',
      example: 'Ulangi gaya judul ini di semua section.',
      picture: picture(
        ...[14, 98, 182].flatMap((x) => [
          box(x, 30, 64, 100, 'paper', 8),
          box(x + 8, 38, 48, 34, 'mint'),
          box(x + 8, 82, 48, 8, 'ink'),
          lines(x + 8, 98, 48, 2),
        ]),
      ),
      detail: {
        why: 'Pengulangan membuat bagian yang terpisah terasa satu keluarga dan membentuk identitas yang mudah diingat.',
        when: 'Saat membuat banyak halaman atau banyak card.',
        avoid: 'Mengulang tanpa variasi sama sekali pada hal yang seharusnya menonjol.',
        source: 'https://www.figma.com/resource-library/graphic-design-principles/',
      },
    },
    {
      name: 'F-pattern',
      meaning: 'Pola membaca berbentuk huruf F: dua baris atas, lalu turun di sisi kiri.',
      example: 'Taruh kata penting di awal kalimat, karena orang membaca dengan F-pattern.',
      picture: picture(
        box(40, 22, 180, 18, 'mint'),
        box(40, 56, 120, 18, 'mint'),
        box(40, 90, 18, 52, 'mint'),
        lines(66, 94, 150, 4),
        lines(168, 60, 52, 1),
      ),
      detail: {
        why: 'Pola ini muncul saat teks panjang tidak punya petunjuk visual. Pembaca lalu hemat tenaga dan melewatkan banyak isi di sisi kanan.',
        when: 'Pakai sebagai peringatan. Beri subjudul, daftar, dan teks tebal supaya pembaca menemukan bagian penting.',
        avoid: 'Menganggapnya tata letak yang harus ditiru. Ini gejala teks yang sulit dipindai, bukan tujuan desain.',
        source: 'https://www.nngroup.com/articles/f-shaped-pattern-reading-web-content/',
      },
    },
    {
      name: 'Rule of thirds',
      meaning: 'Bidang dibagi tiga kali tiga, lalu benda utama ditaruh di garis atau titik potongnya.',
      example: 'Geser wajahnya ke kanan, ikuti rule of thirds.',
      picture: picture(
        box(31, 20, 198, 120, 'paper'),
        line('M97 20v120M163 20v120M31 60h198M31 100h198', 'dashed'),
        box(31, 20, 198, 120, 'outline'),
        dot(163, 60, 15),
      ),
      detail: {
        why: 'Aturan ini berasal dari fotografi. Benda utama yang sedikit keluar dari tengah menyisakan ruang dan membuat komposisi terasa hidup.',
        when: 'Saat memilih atau memotong foto, terutama untuk hero yang butuh ruang untuk teks.',
        avoid: 'Memperlakukannya sebagai hukum. Ini panduan komposisi dan boleh dilanggar.',
        source: 'https://www.adobe.com/creativecloud/photography/discover/rule-of-thirds.html',
      },
    },
    {
      name: 'Golden ratio',
      meaning: 'Perbandingan sekitar 1 : 1,618 antara dua ukuran.',
      example: 'Bagi kolom isi dan sidebar mendekati golden ratio.',
      picture: picture(
        box(34, 24, 119, 112, 'mint'),
        box(157, 24, 70, 112),
        label(94, 84, '1,618', 'onMint'),
        label(192, 84, '1'),
      ),
      detail: {
        why: 'Dua ukuran disebut golden ratio kalau perbandingannya sama dengan perbandingan jumlah keduanya terhadap yang lebih besar. Proporsi ini lama dipakai dalam seni dan arsitektur.',
        when: 'Sebagai titik awal saat menentukan lebar kolom atau ukuran huruf.',
        avoid: 'Mengejar angka persisnya. Isi dan keterbacaan tetap lebih penting daripada rasio.',
        source: 'https://www.nngroup.com/articles/golden-ratio-ui-design/',
      },
    },
  ],
}
