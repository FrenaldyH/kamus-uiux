/**
 * Page pattern terms
 *
 * To add a term, copy an entry and change its fields (see Term and Detail in src/types.ts).
 * Picture helpers are documented in src/components/picture.tsx.
 */
import { box, dot, label, line, lines, picture } from '../../components/picture'
import type { Group } from '../../types'

export const patterns: Group = {
  id: 'pola',
  title: 'Pola halaman',
  terms: [
    {
      name: 'Landing page',
      meaning: 'Halaman dengan satu tujuan, biasanya dibuka dari iklan atau email.',
      example: 'Buat landing page untuk promo Ramadan.',
      picture: picture(
        box(66, 10, 128, 140, 'paper', 8),
        box(80, 24, 100, 12, 'ink'),
        lines(92, 46, 76, 2),
        box(98, 72, 64, 22, 'mint', 6),
        label(130, 87, 'Daftar', 'onMint'),
        box(80, 106, 100, 34),
      ),
      detail: {
        why: 'Halaman ini punya satu sasaran pembaca dan satu tindakan, jadi tidak ada menu lain yang mengalihkan perhatian.',
        when: 'Untuk kampanye dengan tujuan jangka pendek yang jelas.',
        avoid: 'Menjejalkan semua informasi perusahaan. Itu tugas halaman utama.',
        source: 'https://mailchimp.com/marketing-glossary/landing-pages/',
      },
    },
    {
      name: 'Dashboard',
      meaning: 'Satu halaman berisi rangkuman angka dan grafik untuk dipantau.',
      example: 'Taruh penjualan hari ini paling atas di dashboard.',
      picture: picture(
        ...[0, 1, 2].flatMap((i) => [box(20 + i * 76, 16, 68, 36, 'paper', 6), box(28 + i * 76, 24, 30, 10, i === 0 ? 'mint' : 'ink')]),
        box(20, 60, 144, 84, 'paper', 6),
        line('M30 128l28 -24l26 10l30 -34l38 12'),
        box(172, 60, 68, 84, 'paper', 6),
        ...[26, 44, 34].map((h, i) => box(182 + i * 18, 134 - h, 12, h, 'mint', 2)),
      ),
      detail: {
        why: 'Semua yang perlu dipantau terlihat sekilas, sehingga orang bisa cepat bertindak. Panjang dan posisi lebih mudah dibandingkan daripada luas atau sudut.',
        when: 'Untuk data yang rutin dipantau, misalnya penjualan atau stok.',
        avoid: 'Menampilkan semua data yang ada. Pilih yang memengaruhi keputusan.',
        source: 'https://www.nngroup.com/articles/dashboards-preattentive/',
      },
    },
    {
      name: 'Onboarding checklist',
      meaning: 'Daftar langkah awal untuk pengguna baru.',
      example: 'Tampilkan onboarding checklist setelah daftar.',
      picture: picture(
        box(46, 16, 168, 128, 'paper', 8),
        label(60, 40, 'Mulai di sini', '', 'start', { fontSize: '13px' }),
        ...['Buat akun', 'Isi profil', 'Undang teman'].flatMap((step, i) => [
          dot(68, 64 + i * 28, 8, i === 0 ? 'mint' : 'soft'),
          label(84, 68 + i * 28, step, i === 0 ? 'muted' : '', 'start'),
        ]),
        line('M64 64l3 4l6 -7'),
      ),
      detail: {
        why: 'Pengguna baru tahu langkah berikutnya, sehingga lebih kecil kemungkinannya berhenti sebelum merasakan manfaat produk.',
        when: 'Untuk produk yang perlu disiapkan dulu sebelum berguna.',
        avoid: 'Daftar yang panjang. Pilih beberapa langkah yang benar-benar membawa ke manfaat pertama.',
        source: 'https://userpilot.com/blog/user-onboarding-checklist/',
      },
    },
    {
      name: 'Mega menu',
      meaning: 'Menu lebar yang menampilkan banyak pilihan dalam beberapa kolom.',
      example: 'Ganti dropdown kategori jadi mega menu.',
      picture: picture(
        box(16, 18, 228, 22, 'ink', 4),
        label(50, 33, 'Belanja', 'onInk'),
        box(16, 44, 228, 96, 'paper', 6),
        ...[0, 1, 2].flatMap((i) => [box(28 + i * 74, 56, 40, 9, 'mint'), lines(28 + i * 74, 76, 56, 5)]),
      ),
      detail: {
        why: 'Semua pilihan terlihat sekaligus dan dikelompokkan, jadi orang tidak perlu mengingat isi menu sebelumnya.',
        when: 'Untuk situs dengan banyak kategori, misalnya toko online.',
        avoid: 'Memindahkannya begitu saja ke HP. Layar kecil butuh susunan menu yang berbeda.',
        source: 'https://www.nngroup.com/articles/mega-menus-work-well/',
      },
    },
    {
      name: 'Infinite scroll',
      meaning: 'Isi baru terus dimuat saat halaman digulir ke bawah.',
      example: 'Pakai infinite scroll di halaman foto.',
      picture: picture(
        box(80, -10, 100, 180, 'paper', 0),
        ...[0, 1, 2, 3].map((i) => box(90, 6 + i * 36, 80, 28, i === 3 ? 'soft' : 'mint')),
        line('M206 40v70m-8 -9l8 9l8 -9'),
      ),
      detail: {
        why: 'Orang tidak perlu berhenti untuk menekan halaman berikutnya. Akibatnya, tidak ada penanda posisi dan footer sulit dicapai.',
        when: 'Untuk isi yang dinikmati santai, misalnya media sosial.',
        avoid: 'Memakainya saat orang mencari atau membandingkan sesuatu. Pagination lebih mudah untuk kembali ke posisi tadi.',
        source: 'https://www.nngroup.com/articles/infinite-scrolling-tips/',
      },
    },
    {
      name: 'Filter',
      meaning: 'Menyaring daftar supaya hanya yang sesuai yang tampil.',
      example: 'Tambah filter harga dan ukuran.',
      picture: picture(
        box(18, 20, 70, 120, 'paper', 6),
        ...[0, 1, 2, 3].flatMap((i) => [box(28, 34 + i * 26, 12, 12, i === 1 ? 'ink' : 'outline', 3), box(46, 36 + i * 26, 32, 8)]),
        ...[0, 1, 2, 3].map((i) => box(102 + (i % 2) * 72, 20 + Math.floor(i / 2) * 63, 64, 55, 'mint', 6)),
      ),
      detail: {
        why: 'Daftar panjang jadi bisa ditangani tanpa membaca semuanya. Nama kategorinya harus bisa ditebak dan bebas istilah teknis.',
        when: 'Saat daftarnya panjang dan setiap orang punya kebutuhan berbeda.',
        avoid: 'Menampilkan semua filter dengan bobot sama. Dahulukan yang paling sering dipakai.',
        source: 'https://www.nngroup.com/articles/filter-categories-values/',
      },
    },
    {
      name: 'Autocomplete',
      meaning: 'Saran yang muncul saat mengetik. Isian dengan daftar saran disebut combobox.',
      example: 'Pasang autocomplete di pencarian kota.',
      picture: (
        <div className="live">
          <label htmlFor="demo-autocomplete">Ketik huruf B</label>
          <input className="fld" id="demo-autocomplete" list="demo-cities" autoComplete="off" />
          <datalist id="demo-cities">
            <option value="Balikpapan" />
            <option value="Bandung" />
            <option value="Bogor" />
          </datalist>
        </div>
      ),
      detail: {
        why: 'Memilih dari saran lebih cepat daripada mengetik lengkap, dan mencegah salah eja.',
        when: 'Untuk daftar yang panjang, misalnya kota, negara, atau produk.',
        avoid: 'Memaksa pilihan dari daftar kalau jawabannya memang bisa di luar itu.',
        source: 'https://component.gallery/components/combobox/',
      },
    },
    {
      name: 'Pricing page',
      meaning: 'Halaman yang membandingkan paket dan harganya.',
      example: 'Tonjolkan paket tengah di pricing page.',
      picture: picture(
        ...['Gratis', 'Pro', 'Tim'].flatMap((name, i) => [
          box(16 + i * 78, i === 1 ? 14 : 26, 72, i === 1 ? 132 : 112, i === 1 ? 'mint' : 'paper', 8),
          label(52 + i * 78, i === 1 ? 38 : 48, name, i === 1 ? 'onMint' : ''),
          lines(26 + i * 78, 64, 52, 3, i === 1 ? 'paper' : 'soft'),
          box(26 + i * 78, 108, 52, 18, 'ink', 5),
        ]),
      ),
      detail: {
        why: 'Orang datang untuk membandingkan. Susunan berdampingan membuat bedanya terlihat tanpa harus diingat.',
        when: 'Saat ada beberapa paket dengan isi berbeda.',
        avoid: 'Menyembunyikan syarat penting di tooltip atau catatan kecil.',
        source: 'https://www.smashingmagazine.com/2022/07/designing-better-pricing-page/',
      },
    },
    {
      name: 'Social proof',
      meaning: 'Bukti dari orang lain, misalnya ulasan, jumlah pembeli, atau testimoni.',
      example: 'Tambah social proof di bawah harga.',
      picture: picture(
        label(130, 52, '★★★★★', '', 'middle', { fontSize: '24px' }),
        label(130, 74, '4,8 dari 1.204 ulasan'),
        ...[0, 1, 2, 3].map((i) => dot(94 + i * 24, 106, 15, i % 2 ? 'ink' : 'mint')),
      ),
      detail: {
        why: 'Saat ragu, orang melihat apa yang dilakukan orang lain sebagai petunjuk.',
        when: 'Di dekat keputusan penting, misalnya membeli atau mendaftar.',
        avoid: 'Ulasan palsu. Selain menipu, satu temuan saja merusak semua kepercayaan.',
        source: 'https://www.nngroup.com/articles/social-proof-ux/',
      },
    },
    {
      name: 'Halaman 404',
      meaning: 'Halaman yang muncul saat alamat yang dibuka tidak ditemukan.',
      example: 'Beri tautan ke beranda di halaman 404.',
      picture: picture(
        label(130, 68, '404', '', 'middle', { fontSize: '44px' }),
        label(130, 92, 'Halaman ini tidak ditemukan', 'muted'),
        box(84, 106, 92, 28, 'mint', 6),
        label(130, 124, 'Ke beranda', 'onMint'),
      ),
      detail: {
        why: 'Tautan rusak pasti terjadi. Halaman yang membantu membuat orang melanjutkan, bukan pergi.',
        when: 'Di setiap situs. Sediakan pencarian dan tautan ke halaman utama.',
        avoid: 'Hanya menampilkan kode error tanpa jalan keluar.',
        source: 'https://www.nngroup.com/articles/improving-dreaded-404-error-message/',
      },
    },
  ],
}
