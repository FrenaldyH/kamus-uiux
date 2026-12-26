/**
 * Color, type, and shape terms
 *
 * To add a term, copy an entry and change its four fields (see Term in src/types.ts).
 * Picture helpers are documented in src/components/picture.tsx.
 */
import { ShadowDemo } from '../../components/demos/layoutDemos'
import { box, label, picture } from '../../components/picture'
import type { Group } from '../../types'

export const visual: Group = {
  id: 'visual',
  title: 'Warna, huruf, dan bentuk',
  terms: [
    {
      name: 'Visual hierarchy',
      meaning: 'Urutan penting yang terlihat dari ukuran, tebal, dan warna.',
      example: 'Perjelas visual hierarchy-nya, judul harus paling besar.',
      picture: picture(
        label(24, 58, 'Judul besar', '', 'start', { fontSize: '28px' }),
        label(24, 88, 'Subjudul sedang', '', 'start', { fontSize: '16px' }),
        label(24, 112, 'Teks isi yang kecil', 'muted', 'start'),
      ),
    },
    {
      name: 'Typography',
      meaning: 'Segala hal tentang huruf: jenis font, ukuran, tebal, dan jarak baris.',
      example: 'Rapikan typography di bagian About.',
      picture: picture(
        label(70, 96, 'Aa', '', 'middle', { fontSize: '60px' }),
        label(190, 60, 'Tipis', '', 'middle', { fontWeight: '400', fontSize: '16px' }),
        label(190, 88, 'Tebal', '', 'middle', { fontSize: '16px' }),
        label(190, 116, 'Miring', '', 'middle', { fontStyle: 'italic', fontSize: '16px' }),
      ),
    },
    {
      name: 'Line height',
      meaning: 'Jarak antar baris teks.',
      example: 'Naikkan line height supaya enak dibaca.',
      picture: picture(
        ...[0, 1, 2, 3].map((i) => box(20, 48 + i * 11, 96, 8, 'ink')),
        ...[0, 1, 2, 3].map((i) => box(144, 34 + i * 24, 96, 8, 'ink')),
        label(68, 140, 'rapat'),
        label(192, 140, 'longgar'),
      ),
    },
    {
      name: 'Contrast',
      meaning: 'Beda terang antara teks dan latar. Patokan umum untuk teks biasa: minimal 4,5 banding 1.',
      example: 'Contrast teks abu-abunya kurang.',
      picture: picture(
        <rect x="14" y="36" width="110" height="80" rx="6" fill="#fff" />,
        <rect x="136" y="36" width="110" height="80" rx="6" fill="#fff" />,
        label(69, 82, 'Pucat', '', 'middle', { fill: '#d2d2d2', fontSize: '18px' }),
        label(191, 82, 'Jelas', '', 'middle', { fill: '#111', fontSize: '18px' }),
        label(69, 136, 'rendah'),
        label(191, 136, 'tinggi'),
      ),
    },
    {
      name: 'Color palette',
      meaning: 'Kumpulan warna yang dipakai: utama (primary), aksen (accent), dan netral.',
      example: 'Pakai satu accent color saja.',
      picture: picture(
        box(14, 38, 110, 72, 'ink'),
        box(130, 38, 50, 72, 'mint'),
        box(186, 38, 60, 72, 'soft'),
        label(69, 130, 'primary'),
        label(155, 130, 'accent'),
        label(216, 130, 'netral'),
      ),
    },
    {
      name: 'Border radius',
      meaning: 'Seberapa bulat sudut kotak.',
      example: 'Samakan border radius semua card.',
      picture: picture(
        box(16, 48, 64, 64, 'mint', 0),
        box(98, 48, 64, 64, 'mint', 14),
        box(180, 48, 64, 64, 'mint', 32),
        label(48, 134, '0'),
        label(130, 134, '14'),
        label(212, 134, 'penuh'),
      ),
    },
    {
      name: 'Border',
      meaning: 'Garis tepi kotak.',
      example: 'Tipiskan border-nya.',
      picture: picture(
        box(30, 48, 86, 64, 'paper'),
        box(144, 48, 86, 64, 'paper'),
        box(144, 48, 86, 64, 'outline'),
        label(73, 134, 'tanpa'),
        label(187, 134, 'dengan'),
      ),
    },
    {
      name: 'Shadow',
      meaning: 'Bayangan, supaya benda terlihat terangkat.',
      example: 'Kurangi shadow di card.',
      picture: <ShadowDemo />,
    },
    {
      name: 'Opacity',
      meaning: 'Tingkat tembus pandang: 100% padat, 0% tidak terlihat.',
      example: 'Turunkan opacity latar jadi 50%.',
      picture: picture(
        <g>{box(16, 48, 64, 64, 'ink')}</g>,
        <g opacity="0.6">{box(98, 48, 64, 64, 'ink')}</g>,
        <g opacity="0.25">{box(180, 48, 64, 64, 'ink')}</g>,
        label(48, 134, '100%'),
        label(130, 134, '60%'),
        label(212, 134, '25%'),
      ),
    },
    {
      name: 'Dark mode',
      meaning: 'Versi tampilan berlatar gelap.',
      example: 'Sediakan dark mode.',
      picture: picture(
        <rect x="24" y="26" width="102" height="108" rx="8" fill="#fff" />,
        <rect x="134" y="26" width="102" height="108" rx="8" fill="#111" />,
        <rect x="36" y="42" width="60" height="10" rx="4" fill="#111" />,
        <rect x="36" y="64" width="78" height="6" rx="3" fill="#999" />,
        <rect x="36" y="78" width="78" height="6" rx="3" fill="#999" />,
        <rect x="146" y="42" width="60" height="10" rx="4" fill="#fff" />,
        <rect x="146" y="64" width="78" height="6" rx="3" fill="#888" />,
        <rect x="146" y="78" width="78" height="6" rx="3" fill="#888" />,
      ),
    },
  ],
}
