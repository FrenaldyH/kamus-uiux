/**
 * Design process terms
 *
 * To add a term, copy an entry and change its fields (see Term and Detail in src/types.ts).
 * Picture helpers are documented in src/components/picture.tsx.
 */
import { box, dot, label, line, lines, picture } from '../../components/picture'
import type { Group } from '../../types'

export const process: Group = {
  id: 'proses',
  title: 'Proses desain lanjutan',
  terms: [
    {
      name: 'Human-centered design',
      meaning: 'Pendekatan yang memusatkan rancangan pada manusia yang memakainya.',
      example: 'Mulai dari kebutuhan perawat, pakai human-centered design.',
      picture: picture(
        dot(130, 80, 26),
        dot(130, 73, 8, 'ink'),
        <path d="M114 97a16 14 0 0 1 32 0z" className="ink" />,
        ...[
          [48, 44, 'butuh'], [212, 44, 'mampu'], [48, 126, 'batas'], [212, 126, 'situasi'],
        ].map(([x, y, text]) => label(Number(x), Number(y), String(text))),
        line('M68 50l32 14M192 50l-32 14M68 116l32 -18M192 116l-32 -18', 'dashed'),
      ),
      detail: {
        why: 'Standar ISO 9241-210 menyebut tujuannya: membuat sistem yang berguna dan mudah dipakai, dengan fokus pada pengguna dan kebutuhannya.',
        when: 'Sepanjang proyek, bukan hanya di awal.',
        avoid: 'Mengandalkan pendapat rapat sebagai pengganti pengguna.',
        source: 'https://www.nist.gov/itl/iad/visualization-and-usability-group/human-factors-human-centered-design',
      },
    },
    {
      name: 'Inclusive design',
      meaning: 'Merancang untuk orang dengan latar dan kemampuan yang beragam.',
      example: 'Tambah pilihan “tidak ingin menyebutkan”, terapkan inclusive design.',
      picture: picture(
        ...[0, 1, 2, 3, 4].flatMap((i) => [
          dot(42 + i * 44, 64 + (i % 2) * 8, 13, i % 2 ? 'ink' : 'mint'),
          box(28 + i * 44, 82 + (i % 2) * 8, 28, 40 - (i % 2) * 8, i % 2 ? 'ink' : 'mint', 10),
        ]),
      ),
      detail: {
        why: 'Tidak ada pengguna “rata-rata”. Usia, bahasa, perangkat, dan kemampuan setiap orang berbeda.',
        when: 'Saat memilih peserta riset, gambar, isian form, dan bahasa.',
        avoid: 'Menyamakannya dengan aksesibilitas. Aksesibilitas adalah bagian darinya, cakupannya lebih luas.',
        source: 'https://www.nngroup.com/articles/inclusive-design/',
      },
    },
    {
      name: 'Stakeholder',
      meaning: 'Orang yang berkepentingan atau berpengaruh pada proyek.',
      example: 'Tunjukkan rancangannya ke stakeholder sebelum lanjut.',
      picture: picture(
        dot(130, 80, 24),
        label(130, 84, 'proyek', 'onMint', 'middle', { fontSize: '10px' }),
        <circle cx="130" cy="80" r="52" className="dashed" />,
        ...[
          [130, 28, 'bos'], [182, 80, 'CS'], [130, 132, 'legal'], [78, 80, 'dev'],
        ].flatMap(([x, y, text]) => [
          dot(Number(x), Number(y), 17, 'ink'),
          label(Number(x), Number(y) + 4, String(text), 'onInk', 'middle', { fontSize: '10px' }),
        ]),
      ),
      detail: {
        why: 'Mereka memegang izin, anggaran, dan pengetahuan. Kalau baru dilibatkan di akhir, keputusan bisa dibongkar ulang.',
        when: 'Petakan di awal: siapa yang tertarik, dan siapa yang bisa menentukan.',
        avoid: 'Menganggap semuanya butuh dilibatkan sama banyak.',
        source: 'https://www.nngroup.com/articles/stakeholder-analysis/',
      },
    },
    {
      name: 'Brainstorming',
      meaning: 'Mengumpulkan ide sebanyak mungkin tanpa langsung menilainya.',
      example: 'Brainstorming 15 menit untuk ide halaman kosong.',
      picture: picture(
        dot(130, 80, 20),
        label(130, 84, '?', 'onMint', 'middle', { fontSize: '16px' }),
        line('M112 68L76 46M148 68l36 -22M110 88L70 108M150 88l40 20M130 58V34M130 102v24', 'dashed'),
        ...[
          [50, 28], [180, 28], [40, 98], [186, 98], [114, 12], [114, 126],
        ].map(([x, y]) => box(x, y, 32, 22)),
      ),
      detail: {
        why: 'Ide pertama biasanya yang paling umum. Jumlah yang banyak membuka jalan ke ide yang lebih segar.',
        when: 'Setelah masalahnya jelas dan sebelum memilih solusi.',
        avoid: 'Mengkritik di tengah sesi. Orang langsung berhenti menyumbang ide.',
        source: 'https://ixdf.org/literature/topics/brainstorming',
      },
    },
    {
      name: 'User scenario',
      meaning: 'Cerita singkat tentang pengguna yang mencoba mencapai tujuan di situasi tertentu.',
      example: 'Tulis user scenario saat pengguna memesan di jalan.',
      picture: picture(
        box(26, 26, 208, 108, 'paper', 8),
        label(40, 52, 'Siapa: Sari, di dalam bus', '', 'start'),
        label(40, 78, 'Tujuan: pesan makan siang', '', 'start'),
        label(40, 104, 'Situasi: sinyal lemah, buru-buru', '', 'start'),
      ),
      detail: {
        why: 'Situasi nyata memunculkan kebutuhan yang tidak terlihat di meja kerja, misalnya sinyal lemah atau satu tangan memegang tas.',
        when: 'Saat mencari ide atau menyusun tugas pengujian.',
        avoid: 'Menulis langkah di layar terlalu rinci. Itu sudah masuk ke user flow.',
        source: 'https://www.nngroup.com/articles/scenario-mapping-personas/',
      },
    },
    {
      name: 'Storyboard',
      meaning: 'Cerita bergambar tentang pengguna memakai produk, seperti komik.',
      example: 'Gambar storyboard tiga adegan untuk ide ini.',
      picture: picture(
        ...[0, 1, 2].flatMap((i) => [
          box(14 + i * 80, 34, 72, 70, 'paper', 4),
          box(14 + i * 80, 34, 72, 70, 'outline', 4),
          dot(38 + i * 80, 62, 8, 'ink'),
          box(30 + i * 80, 72, 16, 24, 'ink', 6),
        ]),
        box(58, 72, 18, 18),
        box(136, 58, 14, 26, 'mint'),
        label(230, 68, '♥', '', 'middle', { fontSize: '18px' }),
        ...['lapar', 'pesan', 'senang'].map((text, i) => label(50 + i * 80, 124, text)),
      ),
      detail: {
        why: 'Gambar dan urutan kejadian lebih mudah diingat daripada paragraf, dan menunjukkan situasinya, bukan hanya layarnya.',
        when: 'Untuk menjelaskan ide ke tim atau stakeholder.',
        avoid: 'Menghabiskan waktu di keindahan gambar. Orang lidi sudah cukup.',
        source: 'https://www.nngroup.com/articles/storyboards-visualize-ideas/',
      },
    },
    {
      name: 'Low-fidelity prototype',
      meaning: 'Purwarupa kasar yang cepat dibuat untuk menguji alur.',
      example: 'Uji alurnya dulu dengan low-fidelity prototype.',
      picture: picture(
        ...[34, 146].flatMap((x) => [
          box(x, 18, 80, 124, 'outline', 6),
          box(x + 10, 30, 60, 30, 'dashed'),
          line(`M${x + 10} 74h60M${x + 10} 86h44`),
          box(x + 10, 110, 60, 20, 'outline'),
        ]),
        line('M118 120h22m-7 -6l7 6l-7 6'),
      ),
      detail: {
        why: 'Karena cepat dibuat, mudah pula dibuang. Peserta juga lebih berani mengkritik gambar yang belum jadi.',
        when: 'Di awal, saat susunan dan alurnya masih sering berubah.',
        avoid: 'Menanyakan pendapat soal warna atau gaya. Bagian itu memang belum ada.',
        source: 'https://www.nngroup.com/articles/ux-prototype-hi-lo-fidelity/',
      },
    },
    {
      name: 'High-fidelity prototype',
      meaning: 'Purwarupa yang tampilan dan geraknya mendekati produk jadi.',
      example: 'Siapkan high-fidelity prototype untuk uji akhir.',
      picture: picture(
        ...[34, 146].flatMap((x) => [
          box(x, 18, 80, 124, 'paper', 10),
          box(x + 10, 30, 60, 34, 'mint', 6),
          lines(x + 10, 74, 60, 2, 'ink'),
          box(x + 10, 108, 60, 22, 'ink', 8),
        ]),
        line('M118 120h22m-7 -6l7 6l-7 6'),
      ),
      detail: {
        why: 'Peserta bertingkah lebih alami karena terasa sungguhan. Penguji juga bisa fokus mengamati, bukan menjelaskan.',
        when: 'Setelah alurnya matang, untuk menguji detail dan meyakinkan stakeholder.',
        avoid: 'Membuatnya terlalu awal. Orang jadi sayang membuang hasil yang sudah rapi.',
        source: 'https://www.nngroup.com/articles/ux-prototype-hi-lo-fidelity/',
      },
    },
    {
      name: 'Paper prototype',
      meaning: 'Purwarupa dari kertas. Satu orang berperan sebagai komputer dan mengganti layarnya.',
      example: 'Uji idenya sore ini dengan paper prototype.',
      picture: picture(
        <g transform="rotate(-6 80 80)">
          {box(40, 24, 80, 112, 'paper', 2)}
          {line('M50 44h60M50 62h40M50 80h60M50 106h34v16h-34z')}
        </g>,
        <g transform="rotate(5 180 80)">
          {box(140, 24, 80, 112, 'paper', 2)}
          {line('M150 40h60v40h-60zM150 96h60M150 112h36')}
        </g>,
      ),
      detail: {
        why: 'Tidak butuh aplikasi atau kode. Masalah besar pada alur bisa ketahuan sebelum satu baris kode ditulis.',
        when: 'Di hari-hari pertama, atau saat merancang bersama orang yang bukan desainer.',
        avoid: 'Menunda karena gambarnya jelek. Yang diuji adalah alurnya.',
        source: 'https://www.nngroup.com/articles/paper-prototyping/',
      },
    },
    {
      name: 'Design sprint',
      meaning: 'Proses lima hari untuk memahami masalah, membuat purwarupa, dan mengujinya.',
      example: 'Selesaikan ide ini dalam satu design sprint.',
      picture: picture(
        ...['Sen', 'Sel', 'Rab', 'Kam', 'Jum'].flatMap((day, i) => [
          box(16 + i * 46, 44, 42, 56, i === 4 ? 'mint' : 'paper', 6),
          label(37 + i * 46, 64, day, i === 4 ? 'onMint' : ''),
          label(37 + i * 46, 86, ['peta', 'sketsa', 'pilih', 'buat', 'uji'][i], i === 4 ? 'onMint' : 'muted'),
        ]),
      ),
      detail: {
        why: 'Batas waktu memaksa tim memutuskan. Di hari kelima sudah ada masukan pengguna, bukan sekadar perdebatan. Metode ini berasal dari Google Ventures.',
        when: 'Untuk masalah besar yang risikonya tinggi dan tim bisa berkumpul penuh.',
        avoid: 'Memakainya untuk perbaikan kecil yang jawabannya sudah jelas.',
        source: 'https://ixdf.org/literature/topics/design-sprints',
      },
    },
    {
      name: 'Lean UX',
      meaning: 'Cara kerja yang berputar cepat: buat dugaan, coba, ukur, perbaiki.',
      example: 'Tulis dugaannya dulu, kita kerjakan dengan Lean UX.',
      picture: picture(
        <circle cx="130" cy="80" r="50" className="dashed" />,
        ...[
          [130, 30, 'duga'], [178, 104, 'coba'], [82, 104, 'ukur'],
        ].flatMap(([x, y, text], i) => [
          dot(Number(x), Number(y), 22, i === 0 ? 'mint' : 'soft'),
          label(Number(x), Number(y) + 4, String(text), i === 0 ? 'onMint' : ''),
        ]),
      ),
      detail: {
        why: 'Yang dikejar adalah hasil bagi pengguna, bukan dokumen yang tebal. Salah arah ketahuan lebih awal.',
        when: 'Saat bekerja bersama tim pengembang yang rilisnya sering.',
        avoid: 'Memakai kata “lean” sebagai alasan melewatkan riset.',
        source: 'https://ixdf.org/literature/topics/lean-ux',
      },
    },
    {
      name: 'Design audit',
      meaning: 'Pemeriksaan menyeluruh terhadap desain yang sudah ada.',
      example: 'Lakukan design audit, hitung ada berapa gaya tombol.',
      picture: picture(
        box(20, 30, 60, 22, 'ink', 0),
        box(20, 60, 60, 22, 'ink', 6),
        box(20, 90, 60, 22, 'ink', 11),
        box(92, 30, 60, 22, 'mint', 6),
        box(92, 60, 60, 26, 'outline', 6),
        box(92, 94, 60, 18, 'soft', 6),
        <circle cx="200" cy="66" r="28" className="outline" />,
        line('M220 86l20 22'),
        label(200, 70, '6 gaya', '', 'middle', { fontSize: '10px' }),
      ),
      detail: {
        why: 'Produk yang tumbuh bertahun-tahun mengumpulkan ketidakkonsistenan. Setelah semuanya dijajarkan, masalahnya sulit dibantah.',
        when: 'Sebelum membuat design system atau mendesain ulang.',
        avoid: 'Berhenti di daftar temuan. Tentukan mana yang diperbaiki dulu dan siapa yang mengerjakan.',
        source: 'https://ixdf.org/literature/topics/design-audits',
      },
    },
  ],
}
