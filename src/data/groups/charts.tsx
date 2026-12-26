/**
 * Data chart terms
 *
 * To add a term, copy an entry and change its fields (see Term and Detail in src/types.ts).
 * Picture helpers are documented in src/components/picture.tsx.
 */
import { box, dot, label, line, picture } from '../../components/picture'
import type { Group } from '../../types'

export const charts: Group = {
  id: 'grafik',
  title: 'Grafik data',
  terms: [
    {
      name: 'Bar chart',
      meaning: 'Grafik batang untuk membandingkan nilai antar kelompok.',
      example: 'Tampilkan penjualan per kota dengan bar chart.',
      picture: picture(
        ...[88, 64, 46, 30].map((h, i) => box(48 + i * 46, 124 - h, 32, h, i === 0 ? 'mint' : 'soft', 3)),
        line('M36 124h196'),
      ),
      detail: {
        why: 'Semua batang berdiri di garis dasar yang sama, jadi panjangnya mudah dibandingkan.',
        when: 'Untuk membandingkan kategori: kota, produk, atau cara bayar.',
        avoid: 'Memulai sumbunya bukan dari nol. Beda kecil jadi terlihat sangat besar.',
        source: 'https://www.atlassian.com/data/charts/bar-chart-complete-guide',
      },
    },
    {
      name: 'Line chart',
      meaning: 'Grafik garis untuk menunjukkan perubahan, biasanya dari waktu ke waktu.',
      example: 'Pakai line chart untuk pengunjung per bulan.',
      picture: picture(
        line('M36 20v104h196'),
        line('M44 104l36 -18l36 8l36 -34l36 6l36 -34'),
        dot(224, 32, 6),
        label(134, 146, 'waktu', 'muted'),
      ),
      detail: {
        why: 'Kemiringan garis langsung menunjukkan naik, turun, dan seberapa cepat.',
        when: 'Untuk data berurutan seperti harian atau bulanan.',
        avoid: 'Menumpuk terlalu banyak garis. Patokannya lima garis atau kurang.',
        source: 'https://www.atlassian.com/data/charts/line-chart-complete-guide',
      },
    },
    {
      name: 'Pie chart',
      meaning: 'Grafik lingkaran untuk menunjukkan bagian dari satu keseluruhan.',
      example: 'Pakai pie chart hanya untuk dua atau tiga bagian.',
      picture: picture(
        dot(130, 80, 56, 'soft'),
        <path d="M130 80V24A56 56 0 1 1 76.7 97.3z" className="mint" />,
        label(154, 92, '70%', 'onMint'),
        label(100, 62, '30%'),
      ),
      detail: {
        why: 'Bentuk lingkaran langsung menyampaikan arti “dari keseluruhan”. Kelemahannya, beda sudut yang tipis sulit dilihat.',
        when: 'Saat bagiannya sedikit dan jumlahnya 100%.',
        avoid: 'Banyak potongan yang mirip besarnya. Bar chart lebih mudah dibaca.',
        source: 'https://www.atlassian.com/data/charts/pie-chart-complete-guide',
      },
    },
    {
      name: 'Scatter plot',
      meaning: 'Titik-titik yang menunjukkan hubungan antara dua angka.',
      example: 'Buat scatter plot harga dan jumlah terjual.',
      picture: picture(
        line('M36 20v104h196'),
        ...[
          [58, 104], [76, 92], [92, 100], [108, 80], [126, 84], [142, 64], [160, 72], [176, 50], [196, 54], [212, 34],
        ].map(([x, y]) => dot(x, y, 6)),
      ),
      detail: {
        why: 'Setiap titik adalah satu data. Pola kumpulannya memperlihatkan apakah kedua angka bergerak bersama.',
        when: 'Untuk mencari hubungan, misalnya antara harga dan penjualan.',
        avoid: 'Menyimpulkan sebab akibat. Bergerak bersama belum tentu yang satu menyebabkan yang lain.',
        source: 'https://www.atlassian.com/data/charts/what-is-a-scatter-plot',
      },
    },
    {
      name: 'Sparkline',
      meaning: 'Grafik garis mini seukuran kata, tanpa sumbu.',
      example: 'Tambah sparkline di sebelah angka penjualan.',
      picture: picture(
        ...['Kopi', 'Teh', 'Susu'].flatMap((name, i) => [
          label(34, 50 + i * 34, name, '', 'start'),
          line(`M96 ${48 + i * 34}l16 ${-8 + i * 6}l16 6l16 ${-10 + i * 5}l16 4l16 ${-8 + i * 8}`),
          label(214, 50 + i * 34, ['+12%', '+3%', '-6%'][i]),
        ]),
      ),
      detail: {
        why: 'Angka saja tidak menunjukkan arahnya. Garis kecil di sebelahnya memberi konteks tanpa memakan tempat.',
        when: 'Di tabel dan kartu angka pada dashboard.',
        avoid: 'Memakainya kalau orang perlu membaca nilai persisnya.',
        source: 'https://en.wikipedia.org/wiki/Sparkline',
      },
    },
    {
      name: 'Axis',
      meaning: 'Garis acuan grafik: sumbu mendatar (x) dan sumbu tegak (y).',
      example: 'Beri satuan di axis tegaknya.',
      picture: picture(
        line('M60 20v100h170'),
        label(40, 30, '100'),
        label(44, 78, '50'),
        label(48, 122, '0'),
        ...['Jan', 'Feb', 'Mar'].flatMap((month, i) => [
          box(82 + i * 50, 80 - i * 18, 28, 40 + i * 18, 'mint', 2),
          label(96 + i * 50, 140, month),
        ]),
      ),
      detail: {
        why: 'Tanpa sumbu yang jelas, bentuk grafik tidak punya arti karena besarnya tidak diketahui.',
        when: 'Di hampir semua grafik selain pie chart dan sparkline.',
        avoid: 'Teks sumbu yang miring atau terlalu rapat. Kurangi jumlah tandanya.',
        source: 'https://www.atlassian.com/data/charts/how-to-choose-data-visualization',
      },
    },
    {
      name: 'Legend',
      meaning: 'Keterangan arti setiap warna atau bentuk di grafik.',
      example: 'Dekatkan legend ke grafiknya.',
      picture: picture(
        dot(60, 28, 6),
        label(72, 32, 'Online', '', 'start'),
        dot(140, 28, 6, 'ink'),
        label(152, 32, 'Toko', '', 'start'),
        ...[0, 1, 2].flatMap((i) => [
          box(54 + i * 62, 92 - i * 14, 20, 40 + i * 14, 'mint', 2),
          box(76 + i * 62, 72 + i * 8, 20, 60 - i * 8, 'ink', 2),
        ]),
        line('M40 132h190'),
      ),
      detail: {
        why: 'Warna tidak punya arti sendiri. Pembaca harus bisa mencocokkannya tanpa menebak.',
        when: 'Saat ada dua kelompok data atau lebih.',
        avoid: 'Legend yang jauh atau urutannya berbeda dari grafiknya. Mata harus bolak-balik.',
        source: 'https://www.datawrapper.de/blog/color-keys-for-data-visualizations',
      },
    },
    {
      name: 'Data label',
      meaning: 'Angka atau nama yang ditulis langsung di grafik.',
      example: 'Tambah data label di batang tertinggi saja.',
      picture: picture(
        ...[84, 58, 36].flatMap((h, i) => [
          box(58 + i * 54, 126 - h, 38, h, i === 0 ? 'mint' : 'soft', 3),
          label(77 + i * 54, 118 - h, String(h)),
        ]),
        line('M44 126h176'),
      ),
      detail: {
        why: 'Pembaca langsung mendapat nilainya tanpa menelusuri sumbu atau legend.',
        when: 'Saat datanya sedikit, atau ada satu titik yang ingin ditekankan.',
        avoid: 'Memberi label di semua titik. Grafiknya berubah menjadi tabel yang berantakan.',
        source: 'https://www.datawrapper.de/blog/text-in-data-visualizations',
      },
    },
  ],
}
