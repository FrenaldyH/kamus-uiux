/**
 * UX and design process terms
 *
 * To add a term, copy an entry and change its four fields (see Term in src/types.ts).
 * Picture helpers are documented in src/components/picture.tsx.
 */
import { FeedbackDemo } from '../../components/demos/stateDemos'
import { box, label, line, lines, picture } from '../../components/picture'
import type { Group } from '../../types'

export const ux: Group = {
  id: 'ux',
  title: 'UX dan proses desain',
  terms: [
    {
      name: 'User flow',
      meaning: 'Urutan langkah pengguna sampai tujuannya tercapai.',
      example: 'Gambarkan user flow untuk checkout.',
      picture: picture(
        ...['Cari', 'Pilih', 'Bayar'].flatMap((step, i) => [
          box(12 + i * 84, 60, 64, 42, i === 2 ? 'mint' : 'paper', 8),
          box(12 + i * 84, 60, 64, 42, 'outline', 8),
          label(44 + i * 84, 85, step, i === 2 ? 'onMint' : ''),
        ]),
        line('M78 81h14M162 81h14'),
      ),
    },
    {
      name: 'Wireframe',
      meaning: 'Sketsa kasar berupa kotak dan garis, tanpa warna. Untuk menentukan susunan dulu.',
      example: 'Buat wireframe-nya dulu.',
      picture: picture(
        box(70, 10, 120, 140, 'outline'),
        box(80, 20, 100, 42, 'outline'),
        line('M80 20l100 42M180 20l-100 42', 'dashed'),
        lines(80, 74, 100, 3),
        box(80, 118, 50, 20, 'outline'),
      ),
    },
    {
      name: 'Mockup',
      meaning: 'Gambar jadi yang sudah berwarna, tetapi belum bisa diklik.',
      example: 'Kirim mockup halaman utama.',
      picture: picture(
        box(70, 10, 120, 140, 'paper', 8),
        box(80, 20, 100, 42, 'mint'),
        lines(80, 74, 100, 3, 'ink'),
        box(80, 118, 50, 20, 'ink', 6),
        label(105, 132, 'Beli', 'onInk'),
      ),
    },
    {
      name: 'Prototype',
      meaning: 'Contoh yang bisa diklik untuk dicoba, sebelum dibuat sungguhan.',
      example: 'Buat prototype untuk diuji ke teman.',
      picture: picture(
        box(20, 20, 84, 120, 'paper', 8),
        box(32, 100, 60, 24, 'mint', 6),
        label(62, 116, 'Lanjut', 'onMint'),
        line('M96 112h56m-8 -7l8 7l-8 7'),
        box(158, 20, 84, 120, 'paper', 8),
        label(200, 84, 'Berhasil'),
      ),
    },
    {
      name: 'Usability',
      meaning: 'Seberapa mudah sesuatu dipakai. Diuji dengan melihat orang mencobanya.',
      example: 'Lakukan usability test ke 5 orang.',
      picture: picture(
        label(130, 52, 'Tugas: cari tombol beli'),
        box(40, 70, 180, 16, 'soft', 8),
        box(40, 70, 50, 16, 'mint', 8),
        label(130, 110, 'selesai dalam 5 detik', 'muted'),
      ),
    },
    {
      name: 'Accessibility (a11y)',
      meaning: 'Bisa dipakai semua orang, termasuk yang memakai keyboard atau pembaca layar.',
      example: 'Cek accessibility halaman ini.',
      picture: picture(
        box(28, 40, 90, 64, 'mint'),
        label(73, 77, 'foto', 'onMint'),
        line('M124 72h22m-8 -7l8 7l-8 7'),
        label(152, 62, 'Dibacakan:', 'muted', 'start'),
        label(152, 80, '“Tim di', '', 'start'),
        label(152, 96, 'panggung”', '', 'start'),
      ),
    },
    {
      name: 'Feedback',
      meaning: 'Reaksi sistem setelah pengguna melakukan sesuatu.',
      example: 'Beri feedback setelah tombol diklik.',
      picture: <FeedbackDemo />,
    },
    {
      name: 'Affordance',
      meaning: 'Bentuk yang memberi petunjuk cara memakainya. Tombol harus terlihat bisa ditekan.',
      example: 'Affordance-nya lemah, tombolnya mirip teks biasa.',
      picture: picture(
        label(68, 86, 'Kirim'),
        box(146, 60, 92, 42, 'ink', 8),
        label(192, 86, 'Kirim', 'onInk'),
        label(68, 134, 'bisa diklik?', 'muted'),
        label(192, 134, 'jelas tombol', 'muted'),
      ),
    },
    {
      name: 'Consistency',
      meaning: 'Hal yang sama selalu terlihat dan bekerja sama.',
      example: 'Jaga consistency bentuk tombol.',
      picture: picture(
        box(20, 30, 90, 26, 'ink', 0),
        box(20, 64, 70, 34, 'mint', 17),
        box(20, 106, 100, 22, 'outline', 6),
        box(150, 30, 90, 28, 'ink', 8),
        box(150, 66, 90, 28, 'ink', 8),
        box(150, 102, 90, 28, 'ink', 8),
        label(65, 150, 'berbeda-beda', 'muted'),
        label(195, 150, 'konsisten', 'muted'),
      ),
    },
    {
      name: 'Design system',
      meaning: 'Kumpulan aturan dan komponen siap pakai: warna, huruf, tombol, jarak.',
      example: 'Ikuti design system yang sudah ada.',
      picture: picture(
        <circle cx="42" cy="50" r="18" className="ink" />,
        <circle cx="86" cy="50" r="18" className="mint" />,
        <circle cx="130" cy="50" r="18" className="soft" />,
        label(206, 64, 'Aa', '', 'middle', { fontSize: '38px' }),
        box(24, 96, 72, 32, 'ink', 8),
        label(60, 116, 'Tombol', 'onInk'),
        box(110, 96, 56, 32, 'outline', 16),
        label(138, 116, 'Tag'),
        box(180, 96, 56, 32, 'paper'),
        box(180, 96, 56, 32, 'outline'),
      ),
    },
  ],
}
