/**
 * Metric and product terms
 *
 * To add a term, copy an entry and change its fields (see Term and Detail in src/types.ts).
 * Picture helpers are documented in src/components/picture.tsx.
 */
import { box, dot, label, line, picture } from '../../components/picture'
import type { Group } from '../../types'

export const metrics: Group = {
  id: 'metrik',
  title: 'Metrik dan produk',
  terms: [
    {
      name: 'KPI',
      meaning: 'Key Performance Indicator: angka utama untuk menilai keberhasilan.',
      example: 'Tentukan KPI sebelum mendesain ulang checkout.',
      picture: picture(
        label(84, 84, '72%', '', 'middle', { fontSize: '40px' }),
        label(84, 110, 'checkout selesai', 'muted'),
        line('M168 104l22 -20l16 8l30 -36m-14 0h14v14'),
      ),
      detail: {
        why: 'Tanpa angka yang disepakati, setiap orang punya definisi sukses sendiri.',
        when: 'Di awal proyek, supaya hasil sebelum dan sesudah bisa dibandingkan.',
        avoid: 'Memilih angka yang mudah naik tetapi tidak berarti, misalnya jumlah klik saja.',
        source: 'https://ixdf.org/literature/topics/kpi',
      },
    },
    {
      name: 'Conversion rate',
      meaning: 'Persentase pengunjung yang melakukan tindakan yang diharapkan.',
      example: 'Naikkan conversion rate halaman daftar.',
      picture: picture(
        ...Array.from({ length: 20 }, (_, i) => dot(40 + (i % 10) * 20, 50 + Math.floor(i / 10) * 26, 8, i < 2 ? 'mint' : 'soft')),
        label(130, 122, '2 dari 20 membeli = 10%'),
      ),
      detail: {
        why: 'Angka ini menghubungkan desain dengan hasil. Tindakannya tidak harus membeli, bisa mendaftar atau mengunduh.',
        when: 'Untuk membandingkan halaman yang sama dari waktu ke waktu.',
        avoid: 'Membandingkannya dengan situs lain begitu saja. Harga, produk, dan pengunjungnya berbeda.',
        source: 'https://www.nngroup.com/articles/conversion-rates/',
      },
    },
    {
      name: 'Bounce rate',
      meaning: 'Persentase kunjungan yang berakhir tanpa interaksi berarti.',
      example: 'Bounce rate artikel ini tinggi, cek isinya.',
      picture: picture(
        box(150, 28, 84, 104, 'paper', 8),
        box(160, 38, 64, 24, 'mint'),
        line('M28 62h110m-8 -7l8 7l-8 7M138 100h-110m8 -7l-8 7l8 7'),
        label(80, 50, 'masuk', 'muted'),
        label(80, 122, 'langsung pergi'),
      ),
      detail: {
        why: 'Di Google Analytics 4, ini kebalikan dari engagement rate. Kunjungan dianggap terlibat kalau lebih dari 10 detik, ada peristiwa penting, atau membuka minimal 2 halaman.',
        when: 'Untuk menemukan halaman yang tidak sesuai harapan pengunjung.',
        avoid: 'Menganggap angka tinggi selalu buruk. Bisa saja orang langsung menemukan jawabannya.',
        source: 'https://support.google.com/analytics/answer/12195621',
      },
    },
    {
      name: 'Retention',
      meaning: 'Berapa banyak pengguna yang tetap kembali setelah jangka waktu tertentu.',
      example: 'Ukur retention setelah 30 hari.',
      picture: picture(
        ...[100, 62, 46, 40, 38].flatMap((value, i) => [
          box(30 + i * 42, 122 - value, 32, value, i === 0 ? 'soft' : 'mint'),
          label(46 + i * 42, 140, i === 0 ? 'awal' : `mgg ${i}`, 'muted'),
        ]),
      ),
      detail: {
        why: 'Mendatangkan pengguna baru percuma kalau mereka tidak kembali. Angka ini menunjukkan apakah produknya benar-benar berguna.',
        when: 'Untuk aplikasi yang seharusnya dipakai rutin.',
        avoid: 'Memakai jangka waktu yang tidak cocok. Aplikasi pajak wajar dibuka setahun sekali.',
        source: 'https://amplitude.com/blog/user-retention',
      },
    },
    {
      name: 'Funnel',
      meaning: 'Rangkaian langkah menuju tujuan, dengan jumlah orang yang berkurang di tiap langkah.',
      example: 'Cek funnel checkout, banyak yang hilang di mana?',
      picture: picture(
        <path d="M30 24h200l-22 34h-156z" className="soft" />,
        <path d="M54 62h152l-26 34h-100z" className="mint" />,
        <path d="M82 100h96l-14 34h-68z" className="ink" />,
        label(130, 46, 'Lihat 1.000'),
        label(130, 84, 'Keranjang 300', 'onMint'),
        label(130, 122, 'Bayar 90', 'onInk'),
      ),
      detail: {
        why: 'Angka akhir saja tidak menunjukkan letak masalahnya. Funnel memperlihatkan di langkah mana orang paling banyak pergi.',
        when: 'Untuk alur berurutan: pendaftaran, pembelian, dan pemesanan.',
        avoid: 'Berhenti di angkanya. Funnel menunjukkan di mana, pengujian menjelaskan kenapa.',
        source: 'https://support.google.com/analytics/answer/9327974',
      },
    },
    {
      name: 'Heatmap',
      meaning: 'Peta warna yang menunjukkan bagian yang paling banyak diklik atau dilihat.',
      example: 'Lihat heatmap halaman utama sebelum mengubahnya.',
      picture: picture(
        box(50, 12, 160, 136, 'paper', 8),
        box(62, 24, 136, 10, 'ink'),
        box(62, 46, 60, 40),
        box(62, 104, 60, 22, 'ink', 6),
        <g opacity="0.35">{dot(92, 115, 34)}</g>,
        <g opacity="0.6">{dot(92, 115, 21)}</g>,
        <g opacity="0.35">{dot(170, 30, 18)}</g>,
      ),
      detail: {
        why: 'Ribuan tindakan pengguna diringkas jadi satu gambar yang mudah dibaca siapa pun.',
        when: 'Untuk melihat apakah orang menemukan tombol penting, atau mengeklik benda yang bukan tautan.',
        avoid: 'Menarik kesimpulan dari sedikit kunjungan, atau menebak alasannya dari warna saja.',
        source: 'https://contentsquare.com/guides/heatmaps/',
      },
    },
    {
      name: 'Task success rate',
      meaning: 'Persentase peserta yang berhasil menyelesaikan tugas dalam pengujian.',
      example: 'Ukur task success rate untuk tugas mencari toko.',
      picture: picture(
        ...[0, 1, 2, 3, 4].flatMap((i) => [
          dot(50 + i * 40, 66, 15, i < 4 ? 'mint' : 'soft'),
          i < 4 ? line(`M${43 + i * 40} 66l5 6l9 -11`) : line('M204 60l12 12m0 -12l-12 12'),
        ]),
        label(130, 116, '4 dari 5 berhasil = 80%'),
      ),
      detail: {
        why: 'Kalau orang tidak bisa menyelesaikan tugasnya, hal lain tidak ada artinya. Ukuran ini mudah dikumpulkan dan dijelaskan.',
        when: 'Di setiap usability test yang tugasnya punya akhir yang jelas.',
        avoid: 'Berhenti di angkanya. Ukuran ini tidak menjelaskan kenapa orang gagal.',
        source: 'https://www.nngroup.com/articles/success-rate-the-simplest-usability-metric/',
      },
    },
    {
      name: 'SUS',
      meaning: 'System Usability Scale: sepuluh pertanyaan yang menghasilkan skor kemudahan 0 sampai 100.',
      example: 'Bagikan SUS di akhir sesi pengujian.',
      picture: picture(
        label(130, 44, 'Sistem ini mudah dipakai'),
        ...[1, 2, 3, 4, 5].flatMap((n, i) => [
          dot(50 + i * 40, 76, 14, n === 4 ? 'mint' : 'soft'),
          label(50 + i * 40, 80, String(n), n === 4 ? 'onMint' : ''),
        ]),
        label(50, 114, 'tidak setuju', 'muted'),
        label(210, 114, 'setuju', 'muted'),
      ),
      detail: {
        why: 'Hasilnya satu angka, jadi sistem yang sangat berbeda pun bisa dibandingkan.',
        when: 'Setelah peserta selesai mencoba produk.',
        avoid: 'Membaca skornya sebagai persen. Skor 70 bukan berarti 70% mudah dipakai.',
        source: 'https://en.wikipedia.org/wiki/System_usability_scale',
      },
    },
    {
      name: 'NPS',
      meaning: 'Net Promoter Score: ukuran seberapa besar kemungkinan orang merekomendasikan produk.',
      example: 'Pantau NPS setiap tiga bulan.',
      picture: picture(
        ...Array.from({ length: 11 }, (_, i) => [
          box(20 + i * 20, 60, 18, 30, i < 7 ? 'soft' : i < 9 ? 'outline' : 'mint', 3),
          label(29 + i * 20, 79, String(i), i > 8 ? 'onMint' : ''),
        ]).flat(),
        label(89, 112, 'detractor'),
        label(179, 112, 'passive'),
        label(222, 48, 'promoter'),
      ),
      detail: {
        why: 'Hitungannya sederhana: persen pemberi nilai 9 dan 10 dikurangi persen pemberi nilai 0 sampai 6. Hasilnya antara -100 dan 100.',
        when: 'Untuk memantau hubungan pelanggan dengan merek dari waktu ke waktu.',
        avoid: 'Memakainya untuk menilai satu layar. Skornya dipengaruhi harga, layanan, dan hal lain di luar desain.',
        source: 'https://www.nngroup.com/articles/nps-ux/',
      },
    },
    {
      name: 'User story',
      meaning: 'Kebutuhan pengguna dalam satu kalimat: siapa, ingin apa, dan untuk apa.',
      example: 'Tulis user story untuk fitur simpan alamat.',
      picture: picture(
        box(28, 26, 204, 108, 'paper', 8),
        box(28, 26, 204, 10, 'mint', 0),
        label(42, 62, 'Sebagai pembeli,', '', 'start'),
        label(42, 84, 'saya ingin menyimpan alamat,', '', 'start'),
        label(42, 106, 'supaya checkout lebih cepat.', '', 'start'),
      ),
      detail: {
        why: 'Kalimat ini menjaga tim tetap ingat tujuan pengguna, bukan hanya daftar fitur.',
        when: 'Saat merencanakan pekerjaan bersama pengembang.',
        avoid: 'Menghilangkan bagian “supaya”. Tanpa alasan, tim tidak bisa menilai solusi lain.',
        source: 'https://www.atlassian.com/agile/project-management/user-stories',
      },
    },
  ],
}
