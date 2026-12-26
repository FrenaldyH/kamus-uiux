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
  ],
}
