/**
 * Design tool terms, using the names found in Figma
 *
 * To add a term, copy an entry and change its fields (see Term and Detail in src/types.ts).
 * Picture helpers are documented in src/components/picture.tsx.
 */
import { box, dot, label, line, lines, picture } from '../../components/picture'
import type { Group } from '../../types'

export const tools: Group = {
  id: 'alat',
  title: 'Alat kerja desainer',
  terms: [
    {
      name: 'Frame',
      meaning: 'Wadah di Figma untuk menampung benda lain, dari satu tombol sampai satu layar.',
      example: 'Buat frame baru seukuran layar HP.',
      picture: picture(
        label(76, 20, 'Login', 'muted', 'start'),
        box(76, 26, 108, 124, 'outline', 0),
        box(90, 44, 80, 12, 'ink'),
        box(90, 70, 80, 18),
        box(90, 96, 80, 18),
        box(90, 122, 80, 18, 'mint'),
      ),
      detail: {
        why: 'Berbeda dari kotak biasa, frame punya isi. Isinya bisa ikut menyesuaikan saat ukuran frame berubah.',
        when: 'Untuk setiap layar dan setiap bagian yang punya susunan sendiri.',
        avoid: 'Menumpuk benda lepas di kanvas tanpa frame. Susunannya sulit dipindahkan dan diserahkan.',
        source: 'https://help.figma.com/hc/en-us/articles/360041539473-Frames-in-Figma-Design',
      },
    },
    {
      name: 'Layer',
      meaning: 'Setiap benda di file desain, tersusun bertumpuk di daftar sebelah kiri.',
      example: 'Beri nama layer-nya, jangan “Rectangle 47”.',
      picture: picture(
        ...['Teks', 'Tombol', 'Latar'].flatMap((name, i) => [
          box(18, 34 + i * 32, 84, 26, i === 1 ? 'mint' : 'paper', 4),
          label(60, 51 + i * 32, name, i === 1 ? 'onMint' : ''),
        ]),
        <path d="M130 104l54 -22l54 22l-54 22z" className="soft" />,
        <path d="M130 80l54 -22l54 22l-54 22z" className="mint" />,
        <path d="M130 56l54 -22l54 22l-54 22z" className="ink" />,
      ),
      detail: {
        why: 'Urutan di daftar menentukan mana yang tampil di depan. Yang paling atas menutupi yang di bawahnya.',
        when: 'Rapikan dan beri nama sebelum file dibagikan ke tim.',
        avoid: 'Membiarkan nama bawaan. Pengembang akan kesulitan mencari bagian yang dimaksud.',
        source: 'https://help.figma.com/hc/en-us/articles/360039831974-View-layers-and-pages-in-the-left-sidebar',
      },
    },
    {
      name: 'Component',
      meaning: 'Elemen induk yang bisa dipakai berulang kali.',
      example: 'Jadikan tombol ini component.',
      picture: picture(
        box(88, 18, 84, 38, 'ink', 8),
        label(130, 42, 'Tombol', 'onInk'),
        line('M130 60v22M56 100v-18h148v18M130 82v18', 'dashed'),
        ...[20, 94, 168].map((x) => box(x, 102, 72, 32, 'mint', 8)),
        label(200, 34, 'induk', 'muted'),
      ),
      detail: {
        why: 'Perubahan di induk ikut mengubah semua salinannya. Seratus tombol bisa diperbarui sekali jalan.',
        when: 'Untuk elemen yang muncul lebih dari beberapa kali: tombol, isian, card.',
        avoid: 'Membuat component dari semua hal, termasuk yang hanya dipakai sekali.',
        source: 'https://help.figma.com/hc/en-us/articles/360038662654-Guide-to-components-in-Figma',
      },
    },
    {
      name: 'Instance',
      meaning: 'Salinan dari component yang tetap terhubung ke induknya.',
      example: 'Pakai instance, jangan salin tombolnya manual.',
      picture: picture(
        box(20, 60, 80, 38, 'ink', 8),
        label(60, 84, 'Tombol', 'onInk'),
        line('M106 79h34M140 79v-34h14M140 79v34h14', 'dashed'),
        box(158, 26, 82, 36, 'mint', 8),
        label(199, 48, 'Simpan', 'onMint'),
        box(158, 96, 82, 36, 'mint', 8),
        label(199, 118, 'Kirim', 'onMint'),
      ),
      detail: {
        why: 'Teks atau warnanya boleh diubah di satu tempat, sedangkan sisanya tetap mengikuti induk.',
        when: 'Setiap kali memakai elemen dari design system.',
        avoid: 'Memutus hubungannya (detach) hanya untuk perubahan kecil. Salinan itu tidak akan ikut diperbarui lagi.',
        source: 'https://help.figma.com/hc/en-us/articles/360039150733-Apply-changes-to-instances',
      },
    },
    {
      name: 'Auto layout',
      meaning: 'Pengaturan supaya isi frame tersusun dan menyesuaikan jarak sendiri.',
      example: 'Pasang auto layout di daftar ini.',
      picture: picture(
        box(26, 56, 74, 40, 'outline', 8),
        label(63, 80, 'Beli'),
        line('M108 76h16m-7 -6l7 6l-7 6'),
        box(132, 56, 108, 40, 'outline', 8),
        label(186, 80, 'Beli sekarang'),
        label(130, 126, 'lebarnya mengikuti isi', 'muted'),
      ),
      detail: {
        why: 'Arah, jarak, dan padding disimpan sebagai aturan. Menambah satu item tidak lagi berarti menggeser semua item lain.',
        when: 'Untuk tombol, daftar, menu, dan form.',
        avoid: 'Mengatur jarak dengan menggeser manual di dalamnya.',
        source: 'https://help.figma.com/hc/en-us/articles/360040451373-Guide-to-auto-layout-in-Figma',
      },
    },
    {
      name: 'Constraints',
      meaning: 'Aturan tentang bagaimana benda bergerak saat ukuran wadahnya berubah.',
      example: 'Atur constraints tombol tutup ke kanan atas.',
      picture: picture(
        box(20, 44, 70, 76, 'outline', 0),
        box(68, 50, 16, 16, 'mint'),
        line('M98 82h16m-7 -6l7 6l-7 6'),
        box(124, 44, 116, 76, 'outline', 0),
        box(218, 50, 16, 16, 'mint'),
        line('M130 58h82', 'dashed'),
      ),
      detail: {
        why: 'Tanpa aturan ini, benda tetap di koordinat lamanya dan bisa keluar dari tempatnya saat layar melebar.',
        when: 'Untuk benda yang harus menempel di sisi tertentu, misalnya tombol tutup atau navigasi bawah.',
        avoid: 'Memakainya untuk menyusun daftar. Auto layout lebih cocok untuk itu.',
        source: 'https://help.figma.com/hc/en-us/articles/360039957734-Apply-constraints-to-define-how-layers-resize',
      },
    },
    {
      name: 'Style guide',
      meaning: 'Dokumen aturan gaya: warna, huruf, logo, dan cara menulis.',
      example: 'Cek style guide sebelum memilih warna.',
      picture: picture(
        box(40, 14, 180, 132, 'paper', 8),
        ...[0, 1, 2, 3].map((i) => box(54 + i * 40, 28, 32, 32, i === 0 ? 'ink' : i === 1 ? 'mint' : i === 2 ? 'soft' : 'outline')),
        label(74, 100, 'Aa', '', 'middle', { fontSize: '30px' }),
        lines(108, 80, 98, 3),
        label(54, 130, 'Pakai “kamu”, bukan “Anda”', 'muted', 'start'),
      ),
      detail: {
        why: 'Aturan tertulis menjaga hasil tetap seragam walaupun dikerjakan banyak orang.',
        when: 'Saat lebih dari satu orang membuat desain atau tulisan.',
        avoid: 'Menyamakannya dengan design system. Style guide hanya satu bagian di dalamnya.',
        source: 'https://www.nngroup.com/articles/design-systems-vs-style-guides/',
      },
    },
    {
      name: 'UI kit',
      meaning: 'Kumpulan komponen siap pakai untuk mendesain dengan cepat.',
      example: 'Pakai UI kit iOS untuk mockup ini.',
      picture: picture(
        box(24, 24, 80, 30, 'ink', 8),
        box(24, 66, 80, 30, 'outline', 8),
        box(24, 108, 80, 30, 'mint', 15),
        box(124, 24, 112, 52, 'paper', 8),
        lines(134, 36, 92, 3),
        box(124, 90, 48, 24, 'ink', 12),
        dot(160, 102, 9, 'paper'),
        dot(200, 102, 12),
        box(124, 128, 112, 8, 'soft'),
      ),
      detail: {
        why: 'Komponen dasar tidak perlu digambar dari nol, jadi waktumu terpakai untuk masalah yang sebenarnya.',
        when: 'Untuk mockup cepat, atau saat mendesain mengikuti gaya sebuah platform.',
        avoid: 'Memakai semuanya tanpa menyesuaikan. Hasilnya mirip dengan produk orang lain.',
        source: 'https://help.figma.com/hc/en-us/articles/24037724065943-Start-designing-with-UI-kits',
      },
    },
    {
      name: 'Moodboard',
      meaning: 'Kolase gambar, warna, dan huruf untuk menangkap suasana yang diinginkan.',
      example: 'Buat moodboard bertema hangat dan sederhana.',
      picture: picture(
        box(24, 16, 86, 58, 'mint'),
        box(116, 16, 50, 58, 'ink'),
        box(172, 16, 64, 34),
        box(24, 80, 50, 64),
        box(80, 80, 86, 64, 'outline'),
        label(123, 124, 'Aa', '', 'middle', { fontSize: '32px' }),
        box(172, 56, 64, 88, 'mint'),
      ),
      detail: {
        why: 'Kata seperti “modern” ditafsirkan berbeda oleh tiap orang. Gambar membuat maksudnya terlihat sama.',
        when: 'Di awal, sebelum menentukan gaya visual.',
        avoid: 'Memilih gambar hanya karena bagus. Setiap gambar sebaiknya punya alasan.',
        source: 'https://www.nngroup.com/articles/mood-boards/',
      },
    },
    {
      name: 'Design critique',
      meaning: 'Sesi membahas desain bersama untuk menilai apakah tujuannya tercapai.',
      example: 'Jadwalkan design critique hari Kamis.',
      picture: picture(
        box(80, 40, 100, 80, 'paper', 6),
        box(90, 50, 80, 28, 'mint'),
        lines(90, 88, 80, 2),
        box(14, 18, 74, 28, 'ink', 8),
        label(51, 36, 'Tujuannya?', 'onInk'),
        box(166, 108, 82, 28, 'ink', 8),
        label(207, 126, 'Coba geser', 'onInk'),
      ),
      detail: {
        why: 'Mata baru melihat hal yang sudah tidak terlihat oleh pembuatnya. Hasilnya lebih baik kalau yang dibahas tujuan, bukan selera.',
        when: 'Saat desain masih mudah diubah, bukan sehari sebelum rilis.',
        avoid: 'Komentar “Saya tidak suka warnanya”. Hubungkan masukan dengan kebutuhan pengguna.',
        source: 'https://www.nngroup.com/articles/design-critiques/',
      },
    },
  ],
}
