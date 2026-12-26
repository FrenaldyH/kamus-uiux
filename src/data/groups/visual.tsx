/**
 * Color, type, and shape terms
 *
 * To add a term, copy an entry and change its four fields (see Term in src/types.ts).
 * Picture helpers are documented in src/components/picture.tsx.
 */
import { ShadowDemo } from '../../components/demos/layoutDemos'
import { box, label, line, picture } from '../../components/picture'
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
    {
      name: 'Type scale',
      meaning: 'Deretan ukuran huruf yang sudah ditentukan untuk seluruh desain.',
      example: 'Pakai type scale: 14, 16, 20, 28.',
      picture: picture(
        ...[36, 28, 20, 16, 12].map((size, i) =>
          label(28, [44, 76, 100, 120, 138][i], `Aa  ${size}`, '', 'start', { fontSize: `${size}px` }),
        ),
      ),
      detail: {
        why: 'Ukuran yang terbatas dan teratur membentuk urutan penting yang konsisten.',
        when: 'Di awal proyek, sebelum banyak halaman dibuat.',
        avoid: 'Menambah ukuran baru untuk satu halaman saja, atau ukuran yang bedanya hanya 1px.',
        source: 'https://www.carbondesignsystem.com/building-blocks/foundations/typography/overview',
      },
    },
    {
      name: 'Font weight',
      meaning: 'Tebal tipisnya huruf, dari 100 (sangat tipis) sampai 900 (sangat tebal).',
      example: 'Naikkan font weight judul jadi 600.',
      picture: picture(
        label(66, 88, 'Aa', '', 'middle', { fontSize: '44px', fontWeight: '400' }),
        label(190, 88, 'Aa', '', 'middle', { fontSize: '44px', fontWeight: '600' }),
        label(66, 122, '400'),
        label(190, 122, '600'),
      ),
      detail: {
        why: 'Tebal memberi penekanan tanpa mengubah ukuran atau warna.',
        when: 'Untuk judul, label, dan angka penting.',
        avoid: 'Terlalu banyak variasi. Dua atau tiga tingkat biasanya cukup, dan font yang tipis sulit dibaca di ukuran kecil.',
        source: 'https://fonts.google.com/knowledge/glossary/weight',
      },
    },
    {
      name: 'Letter spacing',
      meaning: 'Jarak antar huruf.',
      example: 'Rapatkan letter spacing di judul besar.',
      picture: picture(
        label(130, 48, 'RAPAT', '', 'middle', { fontSize: '20px', letterSpacing: '-2px' }),
        label(130, 86, 'NORMAL', '', 'middle', { fontSize: '20px' }),
        label(130, 124, 'LONGGAR', '', 'middle', { fontSize: '20px', letterSpacing: '6px' }),
      ),
      detail: {
        why: 'Huruf besar di judul tampak renggang, sedangkan teks kapital kecil tampak sesak. Sedikit penyesuaian membuat keduanya nyaman.',
        when: 'Untuk judul besar dan label kapital kecil.',
        avoid: 'Mengubahnya berlebihan. Huruf yang terlalu jauh atau bertumpuk tidak terbaca sebagai kata.',
        source: 'https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/letter-spacing',
      },
    },
    {
      name: 'Serif dan sans serif',
      meaning: 'Serif punya kait kecil di ujung huruf. Sans serif tidak.',
      example: 'Pakai serif untuk judul artikel.',
      picture: picture(
        label(70, 92, 'Aa', '', 'middle', { fontSize: '54px', fontFamily: 'Georgia, serif', fontWeight: '400' }),
        label(190, 92, 'Aa', '', 'middle', { fontSize: '54px', fontFamily: 'Arial, sans-serif', fontWeight: '400' }),
        label(70, 126, 'serif'),
        label(190, 126, 'sans serif'),
      ),
      detail: {
        why: 'Penelitian belum bisa memastikan mana yang lebih mudah dibaca. Bedanya lebih terasa di kesan: serif sering terasa klasik, sans serif terasa modern.',
        when: 'Pilih sesuai karakter merek, lalu periksa di ukuran kecil.',
        avoid: 'Menolak serif karena dianggap buruk untuk layar. Aturan itu berasal dari layar lama yang kurang tajam.',
        source: 'https://www.nngroup.com/articles/serif-vs-sans-serif-fonts-hd-screens/',
      },
    },
    {
      name: 'Semantic color',
      meaning: 'Warna yang punya arti tetap, misalnya merah untuk bahaya.',
      example: 'Pakai semantic color hijau untuk status berhasil.',
      picture: picture(
        ...[
          ['#2e8b57', 'Berhasil'],
          ['#d99a1c', 'Peringatan'],
          ['#c0261b', 'Gagal'],
        ].flatMap(([fill, text], i) => [
          <rect key={text} x={30} y={24 + i * 40} width={32} height={28} rx={6} fill={fill} />,
          label(78, 43 + i * 40, text, '', 'start', { fontSize: '14px' }),
        ]),
      ),
      detail: {
        why: 'Setiap warna terikat pada satu peran, jadi pengguna mengenali artinya sebelum membaca.',
        when: 'Untuk status, peringatan, dan tindakan berbahaya.',
        avoid: 'Memakai merah bahaya sebagai hiasan. Sertakan juga ikon atau teks untuk yang sulit membedakan warna.',
        source: 'https://primer.style/product/getting-started/foundations/color-usage/',
      },
    },
    {
      name: 'Saturation',
      meaning: 'Kepekatan warna, dari abu-abu sampai menyala.',
      example: 'Turunkan saturation latarnya.',
      picture: picture(
        ...[0, 25, 50, 75, 100].flatMap((saturation, i) => [
          <rect key={saturation} x={20 + i * 45} y={48} width={40} height={56} rx={6} fill={`hsl(150 ${saturation}% 45%)`} />,
          label(40 + i * 45, 124, `${saturation}%`),
        ]),
      ),
      detail: {
        why: 'Warna pekat menarik perhatian, warna redup terasa tenang.',
        when: 'Pekat untuk area kecil seperti tombol. Redup untuk area luas seperti latar.',
        avoid: 'Beberapa warna menyala berdampingan. Mata cepat lelah dan tidak ada yang menonjol.',
        source: 'https://ixdf.org/literature/topics/color-theory',
      },
    },
    {
      name: 'Gradient',
      meaning: 'Peralihan halus antara dua warna atau lebih.',
      example: 'Beri gradient tipis di latar hero.',
      picture: picture(
        <defs>
          <linearGradient id="demo-gradient">
            <stop offset="0" stopColor="#86ecb1" />
            <stop offset="1" stopColor="#2f7de1" />
          </linearGradient>
        </defs>,
        <rect x="30" y="34" width="200" height="92" rx="10" fill="url(#demo-gradient)" />,
      ),
      detail: {
        why: 'Peralihan warna memberi kesan kedalaman dan arah tanpa gambar tambahan.',
        when: 'Untuk latar besar, ilustrasi, atau lapisan gelap di atas foto supaya teks terbaca.',
        avoid: 'Teks yang melintasi bagian terang dan gelap. Periksa kontrasnya di kedua ujung.',
        source: 'https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/gradient',
      },
    },
    {
      name: 'Iconography',
      meaning: 'Kumpulan ikon dengan gaya yang seragam.',
      example: 'Samakan iconography-nya, semua pakai garis 2px.',
      picture: picture(
        line('M34 78l24 -22l24 22M40 74v26h36v-26'),
        <circle cx="126" cy="74" r="15" className="outline" />,
        line('M137 85l13 14'),
        line('M182 60h40v32h-22l-10 10v-10h-8z'),
        label(58, 126, 'Beranda'),
        label(136, 126, 'Cari'),
        label(202, 126, 'Pesan'),
      ),
      detail: {
        why: 'Ikon mempercepat pengenalan, tetapi hanya sedikit yang dipahami semua orang. Teks di sebelahnya menghapus keraguan.',
        when: 'Untuk menu, tindakan yang sering dipakai, dan status.',
        avoid: 'Ikon tanpa label untuk hal yang tidak umum, atau mencampur gaya garis dan gaya penuh.',
        source: 'https://www.nngroup.com/articles/icon-usability/',
      },
    },
  ],
}
