/**
 * Accessibility terms
 *
 * To add a term, copy an entry and change its fields (see Term and Detail in src/types.ts).
 * Picture helpers are documented in src/components/picture.tsx.
 */
import { box, dot, label, line, lines, picture } from '../../components/picture'
import type { Group } from '../../types'

export const accessibility: Group = {
  id: 'aksesibilitas',
  title: 'Aksesibilitas',
  terms: [
    {
      name: 'WCAG',
      meaning: 'Pedoman internasional dari W3C supaya web bisa dipakai semua orang.',
      example: 'Pastikan halaman ini memenuhi WCAG tingkat AA.',
      picture: picture(
        box(30, 92, 60, 40, 'soft'),
        box(100, 62, 60, 70, 'mint'),
        box(170, 32, 60, 100, 'ink'),
        label(60, 116, 'A'),
        label(130, 102, 'AA', 'onMint'),
        label(200, 86, 'AAA', 'onInk'),
      ),
      detail: {
        why: 'Pedoman ini berisi syarat yang bisa diuji, jadi penilaian tidak bergantung pada perasaan. Tingkatnya A, AA, dan AAA, dari yang paling dasar.',
        when: 'Sejak awal mendesain. Tingkat AA adalah target yang paling umum.',
        avoid: 'Memeriksanya hanya di akhir proyek. Perbaikan di akhir jauh lebih mahal.',
        source: 'https://www.w3.org/WAI/standards-guidelines/wcag/',
      },
    },
    {
      name: 'Alt text',
      meaning: 'Teks pengganti yang menjelaskan isi atau fungsi gambar.',
      example: 'Tulis alt text untuk semua foto produk.',
      picture: picture(
        box(24, 34, 96, 72, 'mint', 6),
        label(72, 74, 'foto', 'onMint'),
        line('M128 70h20m-7 -6l7 6l-7 6'),
        box(156, 34, 88, 72, 'paper', 6),
        label(200, 62, '“Sepatu lari'),
        label(200, 78, 'warna biru”'),
        label(200, 130, 'alt text', 'muted'),
      ),
      detail: {
        why: 'Pembaca layar membacakannya sebagai ganti gambar. Teks ini juga tampil kalau gambar gagal dimuat, dan dipakai mesin pencari.',
        when: 'Untuk setiap gambar yang membawa informasi atau berfungsi sebagai tombol.',
        avoid: 'Menulis “gambar sepatu” atau nama file. Untuk gambar hiasan, kosongkan saja alt-nya.',
        source: 'https://webaim.org/techniques/alttext/',
      },
    },
    {
      name: 'Screen reader',
      meaning: 'Aplikasi yang mengubah isi layar menjadi suara atau braille.',
      example: 'Coba halaman ini dengan screen reader.',
      picture: picture(
        box(24, 30, 110, 90, 'paper', 8),
        box(36, 44, 86, 12, 'ink'),
        lines(36, 68, 86, 3),
        line('M156 58v36M172 48v56M188 62v28M204 42v68M220 60v32'),
        label(188, 134, 'dibacakan', 'muted'),
      ),
      detail: {
        why: 'Aplikasi ini membaca struktur di balik halaman, bukan tampilannya. Karena itu heading, label, dan alt text sangat menentukan.',
        when: 'Uji alur penting dengannya, misalnya pendaftaran dan pembayaran.',
        avoid: 'Tombol yang hanya berisi ikon tanpa nama. Pengguna hanya mendengar “tombol”.',
        source: 'https://developer.mozilla.org/en-US/docs/Glossary/Screen_reader',
      },
    },
    {
      name: 'Keyboard navigation',
      meaning: 'Memakai halaman hanya dengan keyboard, tanpa mouse.',
      example: 'Pastikan menu ini mendukung keyboard navigation.',
      picture: picture(
        ...['Tab', 'Enter', 'Esc'].flatMap((key, i) => [
          box(28 + i * 72, 52, 60, 44, 'paper', 8),
          box(28 + i * 72, 52, 60, 44, 'outline', 8),
          label(58 + i * 72, 78, key),
        ]),
        label(58, 118, 'pindah', 'muted'),
        label(130, 118, 'pilih', 'muted'),
        label(202, 118, 'tutup', 'muted'),
      ),
      detail: {
        why: 'Orang tunanetra dan orang dengan gangguan gerak banyak yang tidak memakai mouse. Beberapa alat bantu juga bekerja dengan meniru keyboard.',
        when: 'Untuk semua hal yang bisa diklik. Coba sendiri dengan tombol Tab.',
        avoid: 'Fungsi yang hanya muncul saat mouse di atasnya.',
        source: 'https://webaim.org/techniques/keyboard/',
      },
    },
    {
      name: 'Focus order',
      meaning: 'Urutan benda yang terpilih saat tombol Tab ditekan.',
      example: 'Focus order-nya melompat, perbaiki urutannya.',
      picture: picture(
        ...['Nama', 'Email', 'Kirim'].flatMap((name, i) => [
          box(70, 20 + i * 44, 140, 30, i === 2 ? 'mint' : 'paper', 6),
          label(140, 39 + i * 44, name, i === 2 ? 'onMint' : ''),
          dot(44, 35 + i * 44, 12, 'ink'),
          label(44, 39 + i * 44, String(i + 1), 'onInk'),
        ]),
        line('M44 50v14M44 94v14'),
      ),
      detail: {
        why: 'Pengguna keyboard hanya melihat satu titik pada satu waktu. Kalau urutannya tidak sesuai isi, mereka kehilangan arah.',
        when: 'Saat susunan visual berbeda dari susunan kode, atau saat modal dibuka.',
        avoid: 'Focus yang tetap berjalan di belakang modal yang sedang terbuka.',
        source: 'https://www.w3.org/WAI/WCAG22/Understanding/focus-order.html',
      },
    },
    {
      name: 'Skip link',
      meaning: 'Tautan “Lewati ke isi” untuk melompati menu yang berulang.',
      example: 'Tambahkan skip link di awal halaman.',
      picture: picture(
        box(20, 16, 110, 26, 'mint', 6),
        label(75, 33, 'Lewati ke isi', 'onMint'),
        ...[0, 1, 2, 3].map((i) => box(20 + i * 56, 54, 48, 18)),
        line('M138 30h100v66h-20m7 -6l-7 6l7 6'),
        box(20, 84, 190, 58, 'paper', 6),
        lines(30, 96, 170, 3),
      ),
      detail: {
        why: 'Tanpa ini, pengguna keyboard harus menekan Tab melewati seluruh menu di setiap halaman.',
        when: 'Di halaman yang punya banyak tautan sebelum isi utama. Letakkan paling awal, tampil saat mendapat focus.',
        avoid: 'Menyembunyikannya sepenuhnya, sampai tidak terlihat saat terpilih.',
        source: 'https://design-system.service.gov.uk/components/skip-link/',
      },
    },
    {
      name: 'Heading structure',
      meaning: 'Tingkatan judul dari H1 sampai H6 yang membentuk kerangka halaman.',
      example: 'Heading structure-nya lompat dari H1 ke H4, rapikan.',
      picture: picture(
        label(30, 40, 'H1  Resep Nusantara', '', 'start', { fontSize: '17px' }),
        label(56, 70, 'H2  Soto', '', 'start', { fontSize: '14px' }),
        label(82, 94, 'H3  Bahan', '', 'start'),
        label(82, 114, 'H3  Cara membuat', '', 'start'),
        label(56, 140, 'H2  Rendang', '', 'start', { fontSize: '14px' }),
      ),
      detail: {
        why: 'Pengguna pembaca layar sering melompat dari judul ke judul. Tingkatannya memberi tahu bagian mana milik bagian mana.',
        when: 'Di setiap halaman dengan lebih dari satu bagian.',
        avoid: 'Memilih tingkat judul karena ukurannya. Atur ukuran lewat gaya, atur tingkat lewat susunan isi.',
        source: 'https://www.w3.org/WAI/tutorials/page-structure/headings/',
      },
    },
    {
      name: 'Touch target',
      meaning: 'Luas area yang bisa ditekan jari.',
      example: 'Perbesar touch target ikon tutup.',
      picture: picture(
        box(38, 60, 24, 24, 'mint'),
        box(110, 50, 44, 44, 'mint'),
        box(186, 38, 48, 68, 'dashed'),
        label(210, 78, '✕'),
        label(50, 124, '24px (AA)'),
        label(132, 124, '44px (AAA)'),
        label(210, 124, 'area tekan', 'muted'),
      ),
      detail: {
        why: 'Ujung jari jauh lebih besar daripada kursor, dan sebagian orang punya tangan yang gemetar. WCAG 2.2 meminta minimal 24 x 24 piksel di tingkat AA, dan 44 x 44 piksel di tingkat AAA.',
        when: 'Untuk semua tombol dan ikon, terutama di HP.',
        avoid: 'Hanya memperbesar ikonnya. Yang penting area tekannya, jadi padding juga dihitung.',
        source: 'https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html',
      },
    },
    {
      name: 'Color blindness',
      meaning: 'Kesulitan membedakan warna tertentu.',
      example: 'Tambah ikon di status, supaya aman untuk color blindness.',
      picture: picture(
        <circle cx="54" cy="56" r="16" fill="#c0261b" />,
        <circle cx="96" cy="56" r="16" fill="#2e8b3d" />,
        <circle cx="54" cy="110" r="16" fill="#7a6a2a" />,
        <circle cx="96" cy="110" r="16" fill="#857433" />,
        label(124, 60, 'penglihatan umum', '', 'start'),
        label(124, 114, 'sulit dibedakan', '', 'start'),
      ),
      detail: {
        why: 'Sebagian orang sulit membedakan warna tertentu. Kalau arti hanya dibawa warna, pesannya tidak sampai ke mereka.',
        when: 'Untuk status, grafik, dan pesan error.',
        avoid: 'Kalimat seperti “isi kolom yang merah”. Sertakan ikon atau teks.',
        source: 'https://ixdf.org/literature/topics/color-blindness',
      },
    },
    {
      name: 'Caption',
      meaning: 'Teks di video yang memuat ucapan dan suara penting.',
      example: 'Tambahkan caption di video tutorial.',
      picture: picture(
        box(30, 18, 200, 118, 'ink', 8),
        <path d="M118 50l28 18l-28 18z" className="mint" />,
        box(56, 104, 148, 22, 'mint', 4),
        label(130, 119, '[musik] Selamat datang', 'onMint'),
      ),
      detail: {
        why: 'Orang tuli membutuhkannya untuk memahami isi. Orang yang menonton tanpa suara juga terbantu.',
        when: 'Di semua video yang punya ucapan.',
        avoid: 'Hanya menulis ucapannya. Suara penting seperti tawa atau alarm juga perlu ditulis.',
        source: 'https://www.w3.org/WAI/media/av/captions/',
      },
    },
    {
      name: 'Reduced motion',
      meaning: 'Pengaturan perangkat untuk mengurangi animasi.',
      example: 'Matikan animasi latar saat reduced motion aktif.',
      picture: picture(
        dot(40, 60, 12, 'soft'),
        dot(64, 52, 12, 'soft'),
        dot(90, 60, 12),
        label(66, 104, 'biasa'),
        line('M130 30v90', 'dashed'),
        dot(194, 60, 12),
        label(194, 104, 'dikurangi'),
      ),
      detail: {
        why: 'Gerakan besar bisa membuat sebagian orang pusing. Perangkat menyediakan pengaturannya, dan situs bisa membacanya.',
        when: 'Setiap kali memakai animasi besar, parallax, atau gerakan otomatis.',
        avoid: 'Menghapus semua petunjuk. Ganti gerakan dengan perubahan sederhana, misalnya memudar.',
        source: 'https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion',
      },
    },
  ],
}
