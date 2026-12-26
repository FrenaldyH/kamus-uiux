/**
 * Spacing and layout terms
 *
 * To add a term, copy an entry and change its four fields (see Term in src/types.ts).
 * Picture helpers are documented in src/components/picture.tsx.
 */
import { BreakpointDemo, StickyDemo } from '../../components/demos/layoutDemos'
import { box, label, line, lines, picture } from '../../components/picture'
import type { Group } from '../../types'

export const layout: Group = {
  id: 'jarak',
  title: 'Jarak dan tata letak',
  terms: [
    {
      name: 'Container',
      meaning: 'Wadah yang membatasi lebar isi, supaya baris teks tidak terlalu panjang di layar besar.',
      example: 'Lebarkan container jadi 1280px.',
      picture: picture(
        box(10, 14, 240, 132, 'dashed'),
        box(60, 24, 140, 112, 'mint'),
        label(130, 84, 'isi', 'onMint'),
        line('M14 80h40M206 80h40'),
        label(34, 72, 'kosong', 'muted'),
        label(226, 72, 'kosong', 'muted'),
      ),
    },
    {
      name: 'Margin',
      meaning: 'Jarak di luar kotak, antara kotak itu dan benda lain.',
      example: 'Tambah margin di bawah judul.',
      picture: picture(
        box(40, 14, 180, 132, 'dashed'),
        box(78, 46, 104, 68, 'mint'),
        label(130, 84, 'kotak', 'onMint'),
        label(130, 34, 'margin'),
        line('M44 80h30M186 80h30'),
      ),
    },
    {
      name: 'Padding',
      meaning: 'Jarak di dalam kotak, antara isi dan tepi kotak.',
      example: 'Padding tombolnya terlalu kecil.',
      picture: picture(
        box(40, 24, 180, 112, 'mint'),
        box(82, 58, 96, 44, 'paper'),
        label(130, 84, 'isi'),
        label(130, 46, 'padding', 'onMint'),
        <path d="M44 80h34M182 80h34" stroke="#111" strokeWidth="2" />,
      ),
    },
    {
      name: 'Gap',
      meaning: 'Jarak antar benda yang berjajar.',
      example: 'Samakan gap antar card.',
      picture: picture(
        box(18, 40, 62, 80, 'mint'),
        box(99, 40, 62, 80, 'mint'),
        box(180, 40, 62, 80, 'mint'),
        line('M82 80h15M163 80h15'),
        label(90, 30, 'gap'),
        label(171, 30, 'gap'),
      ),
    },
    {
      name: 'Alignment',
      meaning: 'Perataan: benda sejajar di kiri, tengah, atau kanan.',
      example: 'Ratakan teks ke kiri (align left).',
      picture: picture(
        ...[0, 0.5, 1].flatMap((shift, column) =>
          [60, 38, 50].map((width, row) =>
            box(14 + column * 84 + (64 - width) * shift, 44 + row * 18, width, 9, row === 0 ? 'ink' : 'soft'),
          ),
        ),
        label(46, 122, 'kiri'),
        label(130, 122, 'tengah'),
        label(214, 122, 'kanan'),
      ),
    },
    {
      name: 'Grid',
      meaning: 'Susunan baris dan kolom yang rapi, seperti kotak-kotak di buku matematika.',
      example: 'Tampilkan foto dalam grid 3 kolom.',
      picture: picture(
        ...[0, 1, 2, 3, 4, 5].map((i) => box(34 + (i % 3) * 66, 24 + (i > 2 ? 58 : 0), 58, 50, i % 2 ? 'soft' : 'mint')),
      ),
    },
    {
      name: 'White space',
      meaning: 'Ruang kosong yang disengaja, supaya mata bisa beristirahat dan isi terasa rapi.',
      example: 'Beri lebih banyak white space di hero.',
      picture: picture(
        box(14, 20, 108, 120, 'paper'),
        lines(20, 28, 96, 9, 'ink'),
        box(138, 20, 108, 120, 'paper'),
        lines(160, 62, 64, 3, 'ink'),
        label(68, 154, 'sesak'),
        label(192, 154, 'lega'),
      ),
    },
    {
      name: 'Responsive',
      meaning: 'Tampilan menyesuaikan diri dengan ukuran layar: laptop, tablet, atau HP.',
      example: 'Pastikan halaman ini responsive.',
      picture: picture(
        box(16, 28, 148, 94, 'outline', 8),
        box(26, 40, 38, 68, 'mint'),
        box(71, 40, 38, 68, 'mint'),
        box(116, 40, 38, 68, 'mint'),
        box(188, 22, 54, 116, 'outline', 10),
        box(196, 36, 38, 26, 'mint'),
        box(196, 67, 38, 26, 'mint'),
        box(196, 98, 38, 26, 'mint'),
      ),
    },
    {
      name: 'Breakpoint',
      meaning: 'Lebar layar tempat susunan berubah. Geser untuk melihat: di bawah 768px menjadi 1 kolom.',
      example: 'Di breakpoint mobile, jadikan satu kolom.',
      picture: <BreakpointDemo />,
    },
    {
      name: 'Sticky',
      meaning: 'Tetap menempel di layar saat halaman digulir. Coba gulir kotak ini.',
      example: 'Buat header-nya sticky.',
      picture: <StickyDemo />,
    },
    {
      name: 'Aspect ratio',
      meaning: 'Perbandingan lebar dan tinggi gambar.',
      example: 'Pakai aspect ratio 4:3 untuk semua foto.',
      picture: picture(
        box(12, 44, 58, 58, 'mint'),
        label(41, 78, '1:1', 'onMint'),
        box(82, 44, 77, 58, 'mint'),
        label(120, 78, '4:3', 'onMint'),
        box(171, 53, 78, 44, 'mint'),
        label(210, 79, '16:9', 'onMint'),
      ),
    },
    {
      name: 'Crop',
      meaning: 'Gambar dipotong supaya pas di bingkainya.',
      example: 'Fotonya jangan di-crop di bagian wajah.',
      picture: picture(
        box(80, 8, 100, 144, 'soft'),
        box(80, 46, 100, 68, 'mint'),
        box(80, 46, 100, 68, 'outline'),
        label(130, 84, 'terlihat', 'onMint'),
        label(130, 30, 'terpotong'),
        label(130, 138, 'terpotong'),
      ),
    },
    {
      name: 'Gutter',
      meaning: 'Celah di antara kolom atau baris dalam grid.',
      example: 'Samakan gutter jadi 24px.',
      picture: picture(
        ...[0, 1, 2, 3].map((i) => box(20 + i * 58, 26, 46, 96, 'mint')),
        ...[0, 1, 2].map((i) => box(67 + i * 58, 26, 10, 96, 'dashed', 0)),
        label(130, 146, 'garis putus-putus = gutter'),
      ),
      detail: {
        why: 'Celah yang tetap membuat kolom terbaca terpisah tanpa perlu garis pembatas.',
        when: 'Setiap kali memakai grid. Di CSS, gutter dibuat dengan gap.',
        avoid: 'Gutter yang lebih lebar daripada jarak ke tepi halaman. Kolomnya terasa tercerai-berai.',
        source: 'https://developer.mozilla.org/en-US/docs/Glossary/Gutters',
      },
    },
    {
      name: '8-point grid',
      meaning: 'Semua ukuran dan jarak memakai kelipatan 8.',
      example: 'Pakai 8-point grid: 8, 16, 24, 32.',
      picture: picture(
        ...[8, 16, 24, 32, 48].flatMap((size, i) => {
          const x = [24, 56, 96, 144, 196][i]
          return [box(x, 104 - size, size, size, 'mint', 2), label(x + size / 2, 124, String(size))]
        }),
      ),
      detail: {
        why: 'Pilihannya sedikit, jadi keputusan lebih cepat dan jaraknya seragam di seluruh tim.',
        when: 'Untuk padding, margin, gap, dan tinggi komponen.',
        avoid: 'Memaksakannya di ruang sempit. Kelipatan 4 boleh dipakai untuk ikon dan teks kecil.',
        source: 'https://spec.fm/specifics/8-pt-grid',
      },
    },
    {
      name: 'Above the fold',
      meaning: 'Bagian halaman yang terlihat sebelum digulir.',
      example: 'Taruh CTA di above the fold.',
      picture: picture(
        box(70, 10, 120, 140, 'paper', 6),
        box(70, 10, 120, 70, 'mint', 6),
        label(130, 50, 'langsung terlihat', 'onMint'),
        line('M40 80h180', 'dashed'),
        label(130, 116, 'perlu digulir', 'muted'),
      ),
      detail: {
        why: 'Orang mau menggulir kalau bagian atasnya menjanjikan. Bagian itu juga mendapat perhatian paling besar.',
        when: 'Saat menentukan isi hero. Ingat, batasnya berbeda di setiap perangkat.',
        avoid: 'Menjejalkan semuanya ke atas. Cukup beri alasan kuat untuk melanjutkan.',
        source: 'https://www.nngroup.com/articles/page-fold-manifesto/',
      },
    },
    {
      name: 'Overflow',
      meaning: 'Isi yang melebihi ukuran wadahnya.',
      example: 'Teksnya overflow, tolong dibungkus ke baris baru.',
      picture: picture(
        box(40, 54, 110, 50, 'outline', 6),
        label(54, 84, 'Teks yang terlalu panjang', '', 'start', { fontSize: '14px' }),
        label(95, 126, 'wadah', 'muted'),
      ),
      detail: {
        why: 'Isi asli sering lebih panjang daripada contoh. Kita harus menentukan apakah kelebihannya terlihat, disembunyikan, atau bisa digulir.',
        when: 'Periksa dengan nama panjang, angka besar, dan layar sempit.',
        avoid: 'Menyembunyikan kelebihan tanpa tanda. Pengguna tidak tahu ada isi yang hilang.',
        source: 'https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/overflow',
      },
    },
    {
      name: 'Z-index',
      meaning: 'Urutan tumpukan: angka lebih besar tampil di depan.',
      example: 'Naikkan z-index dropdown, dia tertutup card.',
      picture: picture(
        box(40, 22, 90, 66, 'soft', 6),
        box(84, 48, 90, 66, 'mint', 6),
        box(128, 74, 90, 66, 'ink', 6),
        label(58, 40, '1'),
        label(102, 66, '2', 'onMint'),
        label(146, 92, '3', 'onInk'),
      ),
      detail: {
        why: 'Layar punya lebar, tinggi, dan juga kedalaman. Nilai ini menentukan siapa yang menutupi siapa.',
        when: 'Untuk menu, modal, toast, dan header sticky yang saling bertumpuk.',
        avoid: 'Angka asal besar seperti 9999. Sepakati urutannya: header, dropdown, modal, lalu toast.',
        source: 'https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/z-index',
      },
    },
  ],
}
