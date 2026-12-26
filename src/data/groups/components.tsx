/**
 * Component terms
 *
 * To add a term, copy an entry and change its four fields (see Term in src/types.ts).
 * Picture helpers are documented in src/components/picture.tsx.
 */
import {
  AccordionDemo,
  BreadcrumbDemo,
  ButtonDemo,
  CarouselDemo,
  ChoiceDemo,
  DropdownDemo,
  InputDemo,
  ModalDemo,
  TabsDemo,
  TagDemo,
  ToastDemo,
  ToggleDemo,
  TooltipDemo,
} from '../../components/demos/componentDemos'
import { box, dot, label, line, lines, picture } from '../../components/picture'
import type { Group } from '../../types'

export const components: Group = {
  id: 'komponen',
  title: 'Komponen',
  terms: [
    {
      name: 'Button',
      meaning: 'Tombol. Yang utama disebut primary, yang kurang penting disebut secondary.',
      example: 'Jadikan Kirim sebagai primary button.',
      picture: <ButtonDemo />,
    },
    {
      name: 'Input',
      meaning: 'Kotak untuk mengetik. Tulisan di atasnya disebut label, tulisan samar di dalamnya disebut placeholder.',
      example: 'Tambah placeholder di input email.',
      picture: <InputDemo />,
    },
    {
      name: 'Dropdown',
      meaning: 'Daftar pilihan yang terbuka saat diklik.',
      example: 'Ganti pilihan kota jadi dropdown.',
      picture: <DropdownDemo />,
    },
    {
      name: 'Checkbox dan radio',
      meaning: 'Checkbox (kotak) boleh pilih banyak. Radio (bulat) hanya boleh pilih satu.',
      example: 'Pakai radio, karena jawabannya cuma satu.',
      picture: <ChoiceDemo />,
    },
    {
      name: 'Toggle',
      meaning: 'Sakelar nyala atau mati, langsung berlaku.',
      example: 'Tambah toggle untuk notifikasi.',
      picture: <ToggleDemo />,
    },
    {
      name: 'Tabs',
      meaning: 'Beberapa isi di tempat yang sama, dipilih lewat judul di atasnya.',
      example: 'Pisahkan jadi dua tabs: Kuliah dan Kerja.',
      picture: <TabsDemo />,
    },
    {
      name: 'Accordion',
      meaning: 'Judul yang diklik untuk membuka atau menutup isinya. Sering dipakai untuk FAQ.',
      example: 'Buat FAQ-nya jadi accordion.',
      picture: <AccordionDemo />,
    },
    {
      name: 'Modal',
      meaning: 'Kotak yang muncul di atas halaman dan harus ditutup dulu. Sering disebut popup.',
      example: 'Tampilkan modal konfirmasi sebelum hapus.',
      picture: <ModalDemo />,
    },
    {
      name: 'Tooltip',
      meaning: 'Keterangan kecil yang muncul saat mouse di atas benda.',
      example: 'Beri tooltip di ikon ini.',
      picture: <TooltipDemo />,
    },
    {
      name: 'Toast',
      meaning: 'Pesan singkat yang muncul lalu hilang sendiri.',
      example: 'Munculkan toast setelah data tersimpan.',
      picture: <ToastDemo />,
    },
    {
      name: 'Tag, badge, pill',
      meaning: 'Label kecil. Disebut pill kalau sisi kiri dan kanannya bulat penuh.',
      example: 'Tampilkan skill sebagai pill.',
      picture: <TagDemo />,
    },
    {
      name: 'Carousel',
      meaning: 'Deretan isi yang digeser ke samping.',
      example: 'Tampilkan foto dalam carousel.',
      picture: <CarouselDemo />,
    },
    {
      name: 'Lightbox',
      meaning: 'Foto yang membesar di atas layar gelap saat diklik.',
      example: 'Buka foto di lightbox.',
      picture: picture(
        box(-300, -50, 860, 260, 'ink', 0),
        box(60, 28, 140, 104, 'mint'),
        label(130, 84, 'foto besar', 'onMint'),
        label(236, 24, '✕', 'onInk'),
      ),
    },
    {
      name: 'Hamburger menu',
      meaning: 'Ikon tiga garis yang membuka menu, umumnya di HP.',
      example: 'Di HP, ubah navbar jadi hamburger menu.',
      picture: picture(
        box(80, 8, 100, 144, 'outline', 12),
        box(92, 22, 22, 4, 'ink', 2),
        box(92, 29, 22, 4, 'ink', 2),
        box(92, 36, 22, 4, 'ink', 2),
        lines(92, 60, 76, 5),
        line('M72 31h-34'),
        label(34, 20, 'ini'),
      ),
    },
    {
      name: 'Breadcrumb',
      meaning: 'Jejak lokasi: kamu sedang berada di halaman mana.',
      example: 'Tambah breadcrumb di atas judul.',
      picture: <BreadcrumbDemo />,
    },
    {
      name: 'Pagination',
      meaning: 'Nomor halaman untuk daftar yang panjang.',
      example: 'Pakai pagination, 10 item per halaman.',
      picture: picture(
        box(38, 62, 32, 34, 'outline'),
        box(78, 62, 32, 34, 'ink'),
        box(118, 62, 32, 34, 'outline'),
        box(158, 62, 32, 34, 'outline'),
        label(54, 83, '1'),
        label(94, 83, '2', 'onInk'),
        label(134, 83, '3'),
        label(174, 83, '4'),
        label(208, 83, '→'),
      ),
    },
    {
      name: 'Avatar',
      meaning: 'Foto profil kecil, biasanya bulat.',
      example: 'Tampilkan avatar di sebelah nama.',
      picture: picture(
        <circle cx="70" cy="80" r="34" className="mint" />,
        <circle cx="70" cy="70" r="11" className="ink" />,
        <path d="M48 102a22 18 0 0 1 44 0z" className="ink" />,
        box(120, 62, 96, 12, 'ink'),
        box(120, 84, 64, 9),
      ),
    },
    {
      name: 'Stepper',
      meaning: 'Penanda langkah: sudah sampai mana dan berapa lagi.',
      example: 'Tambah stepper di checkout tiga langkah.',
      picture: picture(
        line('M50 70h160'),
        dot(50, 70, 16, 'ink'),
        dot(130, 70, 16),
        dot(210, 70, 16, 'soft'),
        label(50, 74, '1', 'onInk'),
        label(130, 74, '2', 'onMint'),
        label(210, 74, '3'),
        label(50, 108, 'Alamat'),
        label(130, 108, 'Bayar'),
        label(210, 108, 'Selesai', 'muted'),
      ),
      detail: {
        why: 'Orang lebih tenang kalau tahu panjang prosesnya.',
        when: 'Untuk proses berurutan dengan beberapa langkah yang jelas.',
        avoid: 'Menyamakannya dengan input stepper, yaitu tombol tambah dan kurang untuk angka.',
        source: 'https://component.gallery/components/progress-indicator/',
      },
    },
    {
      name: 'Progress bar',
      meaning: 'Batang yang menunjukkan seberapa jauh sebuah proses berjalan.',
      example: 'Tampilkan progress bar saat mengunggah.',
      picture: (
        <div className="live">
          <label htmlFor="demo-progress">Mengunggah, 60%</label>
          <progress id="demo-progress" max={100} value={60} />
        </div>
      ),
      detail: {
        why: 'Menunggu terasa lebih ringan kalau ada tanda kemajuan dan perkiraan selesainya.',
        when: 'Untuk proses yang lebih dari 10 detik. Untuk 2 sampai 10 detik, spinner sudah cukup.',
        avoid: 'Batang yang berhenti lama di 99%.',
        source: 'https://www.nngroup.com/articles/progress-indicators/',
      },
    },
    {
      name: 'Slider',
      meaning: 'Tuas yang digeser untuk memilih nilai dalam rentang.',
      example: 'Pakai slider untuk volume.',
      picture: (
        <div className="live">
          <label htmlFor="demo-slider">Volume</label>
          <input className="range" id="demo-slider" type="range" />
        </div>
      ),
      detail: {
        why: 'Cepat untuk mencoba-coba nilai dan langsung melihat hasilnya.',
        when: 'Saat nilai persisnya tidak penting: volume, kecerahan, atau kisaran harga.',
        avoid: 'Memakainya untuk angka yang harus tepat. Menggeser ke satu angka tertentu itu sulit.',
        source: 'https://www.nngroup.com/articles/gui-slider-controls/',
      },
    },
    {
      name: 'Date picker',
      meaning: 'Kalender kecil untuk memilih tanggal.',
      example: 'Pasang date picker di tanggal berangkat.',
      picture: (
        <div className="live">
          <label htmlFor="demo-date">Tanggal berangkat</label>
          <input className="fld" id="demo-date" type="date" />
        </div>
      ),
      detail: {
        why: 'Hari dan akhir pekannya terlihat, dan formatnya tidak mungkin salah.',
        when: 'Untuk tanggal yang dekat, atau rentang seperti pergi dan pulang.',
        avoid: 'Memaksanya untuk tanggal lahir. Mengetik jauh lebih cepat daripada mundur puluhan tahun.',
        source: 'https://www.nngroup.com/articles/date-input/',
      },
    },
    {
      name: 'Rating',
      meaning: 'Penilaian dengan bintang, untuk dilihat atau diisi.',
      example: 'Tampilkan rating di bawah nama produk.',
      picture: picture(
        label(130, 80, '★★★★☆', '', 'middle', { fontSize: '34px' }),
        label(130, 112, '4,2 (318 ulasan)', 'muted'),
      ),
      detail: {
        why: 'Pendapat banyak orang diringkas jadi satu tanda yang dikenali semua orang.',
        when: 'Untuk produk, tempat, atau layanan yang dinilai penggunanya.',
        avoid: 'Menampilkan bintang tanpa jumlah penilai. Nilai 5 dari satu orang tidak banyak artinya.',
        source: 'https://component.gallery/components/rating/',
      },
    },
    {
      name: 'Color picker',
      meaning: 'Alat untuk memilih warna.',
      example: 'Tambah color picker untuk tema toko.',
      picture: (
        <div className="live">
          <label htmlFor="demo-color">Warna tema</label>
          <input id="demo-color" type="color" defaultValue="#86ecb1" />
        </div>
      ),
      detail: {
        why: 'Memilih dengan mata lebih mudah daripada menebak kode warna.',
        when: 'Saat pengguna memang bebas menentukan warna, misalnya di aplikasi desain.',
        avoid: 'Memberi pilihan tanpa batas kalau beberapa warna siap pakai sudah cukup.',
        source: 'https://component.gallery/components/color-picker/',
      },
    },
    {
      name: 'Button group',
      meaning: 'Beberapa tombol terkait yang dijajarkan jadi satu.',
      example: 'Gabungkan tombol perataan jadi button group.',
      picture: picture(
        box(36, 58, 188, 44, 'outline', 8),
        line('M99 58v44M161 58v44'),
        ...[0, 1, 2].flatMap((column) =>
          [26, 16, 22].map((width, row) => box(54 + column * 63 + ((26 - width) * column) / 2, 70 + row * 8, width, 4, 'ink', 2)),
        ),
      ),
      detail: {
        why: 'Menyatukannya memberi tanda bahwa tindakannya berhubungan.',
        when: 'Untuk kumpulan tindakan sejenis, misalnya rata kiri, tengah, dan kanan.',
        avoid: 'Mencampur tindakan yang tidak berhubungan, seperti Simpan dan Hapus.',
        source: 'https://component.gallery/components/button-group/',
      },
    },
    {
      name: 'Split button',
      meaning: 'Satu tombol dengan tindakan utama, ditambah panah untuk pilihan lain.',
      example: 'Ubah tombol Kirim jadi split button.',
      picture: picture(
        box(46, 30, 168, 40, 'ink', 8),
        label(112, 54, 'Kirim', 'onInk'),
        <path d="M178 30v40" stroke="var(--bg)" strokeWidth="2" />,
        label(196, 54, '▾', 'onInk'),
        box(98, 78, 116, 58, 'paper', 8),
        label(156, 100, 'Jadwalkan'),
        label(156, 124, 'Simpan draf'),
      ),
      detail: {
        why: 'Tindakan yang paling umum tetap satu klik, sedangkan variasinya tidak memenuhi layar.',
        when: 'Saat ada satu pilihan yang jelas paling sering dipakai.',
        avoid: 'Area panah yang terlalu sempit. Orang akan salah menekan tindakan utamanya.',
        source: 'https://www.nngroup.com/articles/split-buttons/',
      },
    },
    {
      name: 'FAB',
      meaning: 'Floating Action Button: tombol mengambang untuk tindakan utama di satu layar.',
      example: 'Tambah FAB untuk menulis catatan baru.',
      picture: picture(
        box(80, 8, 100, 144, 'paper', 12),
        lines(92, 26, 76, 6),
        box(80, 8, 100, 144, 'outline', 12),
        dot(156, 126, 16),
        label(156, 132, '+', 'onMint', 'middle', { fontSize: '18px' }),
      ),
      detail: {
        why: 'Posisinya tetap dan warnanya menonjol, jadi selalu mudah ditemukan.',
        when: 'Saat layar punya satu tindakan yang paling sering, misalnya membuat catatan.',
        avoid: 'Lebih dari satu FAB, atau FAB yang menutupi item terakhir di daftar.',
        source: 'https://developer.android.com/develop/ui/compose/components/fab',
      },
    },
    {
      name: 'Bottom navigation',
      meaning: 'Menu utama di bagian bawah layar HP.',
      example: 'Pindahkan menu utama ke bottom navigation.',
      picture: picture(
        box(76, 8, 108, 144, 'paper', 12),
        lines(88, 24, 84, 6),
        box(76, 118, 108, 34, 'soft', 10),
        ...[0, 1, 2, 3].map((i) => dot(92 + i * 25, 135, 7, i === 0 ? 'mint' : 'ink')),
        box(76, 8, 108, 144, 'outline', 12),
      ),
      detail: {
        why: 'Menunya selalu terlihat dan dekat dengan jempol.',
        when: 'Untuk 3 sampai 5 tujuan yang sama penting di aplikasi HP.',
        avoid: 'Memasukkan tindakan seperti Hapus. Isinya tempat tujuan, bukan perintah.',
        source: 'https://developer.android.com/develop/ui/compose/components/navigation-bar',
      },
    },
    {
      name: 'Bottom sheet',
      meaning: 'Panel yang muncul dari bawah layar HP.',
      example: 'Tampilkan pilihan ukuran di bottom sheet.',
      picture: picture(
        box(76, 8, 108, 144, 'soft', 12),
        box(76, 72, 108, 80, 'paper', 12),
        box(118, 79, 24, 4, 'ink', 2),
        lines(88, 94, 84, 4),
        box(76, 8, 108, 144, 'outline', 12),
      ),
      detail: {
        why: 'Pengguna tetap melihat halaman asalnya, dan isinya mudah dijangkau jempol.',
        when: 'Untuk detail atau pilihan singkat yang berkaitan dengan layar itu.',
        avoid: 'Menumpuk sheet di atas sheet, atau tidak menyediakan tombol tutup.',
        source: 'https://www.nngroup.com/articles/bottom-sheet/',
      },
    },
    {
      name: 'Drawer',
      meaning: 'Panel yang bergeser masuk dari tepi layar.',
      example: 'Buka filter di drawer kanan.',
      picture: picture(
        box(24, 20, 212, 120, 'soft', 8),
        lines(38, 36, 80, 6),
        box(146, 20, 90, 120, 'paper', 8),
        label(222, 38, '✕'),
        lines(158, 54, 64, 4),
        line('M138 80h-22m7 -6l-7 6l7 6'),
      ),
      detail: {
        why: 'Memberi ruang tambahan tanpa meninggalkan halaman yang sedang dibuka.',
        when: 'Untuk menu di HP, filter, keranjang, atau detail satu item.',
        avoid: 'Menaruh tugas panjang di dalamnya. Halaman sendiri lebih nyaman.',
        source: 'https://component.gallery/components/drawer/',
      },
    },
    {
      name: 'Popover',
      meaning: 'Kotak kecil yang muncul di dekat tombol setelah diklik dan bisa berisi tombol lain.',
      example: 'Tampilkan info akun di popover.',
      picture: picture(
        box(90, 106, 80, 32, 'ink', 8),
        label(130, 126, 'Akun', 'onInk'),
        box(66, 18, 128, 72, 'paper', 8),
        <path d="M122 90h16l-8 9z" className="paper" />,
        label(130, 42, 'Sari Dewi'),
        box(84, 56, 92, 22, 'mint', 6),
        label(130, 71, 'Keluar', 'onMint'),
      ),
      detail: {
        why: 'Letaknya menempel ke pemicunya, jadi jelas berhubungan dengan apa. Berbeda dari tooltip, isinya bisa diklik.',
        when: 'Untuk informasi atau tindakan tambahan yang ringan.',
        avoid: 'Menaruh informasi penting di dalamnya, karena awalnya tersembunyi.',
        source: 'https://component.gallery/components/popover/',
      },
    },
    {
      name: 'Contextual menu',
      meaning: 'Menu berisi tindakan untuk satu benda, muncul saat diminta.',
      example: 'Tambah contextual menu di setiap baris file.',
      picture: picture(
        box(20, 28, 150, 30, 'mint', 6),
        label(62, 47, 'laporan.pdf', 'onMint'),
        label(156, 47, '⋮', 'onMint', 'middle', { fontSize: '16px' }),
        box(150, 62, 90, 82, 'paper', 8),
        label(195, 84, 'Ganti nama'),
        label(195, 106, 'Bagikan'),
        label(195, 128, 'Hapus'),
      ),
      detail: {
        why: 'Tindakannya hanya yang relevan dengan benda itu, dan layar tetap bersih.',
        when: 'Untuk daftar atau tabel yang setiap itemnya punya beberapa tindakan.',
        avoid: 'Menyembunyikan tindakan utama di sini. Menu ini tidak langsung terlihat.',
        source: 'https://www.nngroup.com/articles/contextual-menus/',
      },
    },
    {
      name: 'Alert',
      meaning: 'Pesan menonjol di halaman tentang hal penting.',
      example: 'Tampilkan alert kalau pembayaran tertunda.',
      picture: picture(
        box(24, 48, 212, 60, 'paper', 8),
        box(24, 48, 6, 60, 'mint', 0),
        dot(52, 78, 11, 'ink'),
        label(52, 82, '!', 'onInk'),
        label(74, 74, 'Pembayaran belum masuk', '', 'start'),
        label(74, 92, 'Selesaikan sebelum 21.00', 'muted', 'start'),
      ),
      detail: {
        why: 'Berbeda dari toast, alert tetap di tempatnya sampai masalahnya selesai atau ditutup.',
        when: 'Untuk hal yang perlu diketahui sebelum pengguna melanjutkan.',
        avoid: 'Memasang banyak alert sekaligus. Orang akan berhenti membacanya.',
        source: 'https://component.gallery/components/alert/',
      },
    },
    {
      name: 'Table',
      meaning: 'Data dalam baris dan kolom supaya mudah dicari dan dibandingkan.',
      example: 'Tampilkan pesanan dalam table.',
      picture: picture(
        box(24, 24, 212, 24, 'ink', 4),
        label(60, 40, 'Produk', 'onInk'),
        label(136, 40, 'Stok', 'onInk'),
        label(200, 40, 'Harga', 'onInk'),
        ...[0, 1, 2].flatMap((i) => [
          box(36, 60 + i * 28, 52, 8),
          box(126, 60 + i * 28, 20, 8),
          box(184, 60 + i * 28, 34, 8, 'mint'),
          line(`M24 ${78 + i * 28}h212`, 'dashed'),
        ]),
      ),
      detail: {
        why: 'Susunannya padat. Orang memakainya untuk mencari data, membandingkan, mengubah satu baris, dan menjalankan tindakan.',
        when: 'Saat setiap item punya beberapa sifat yang sama.',
        avoid: 'Rata kiri untuk angka. Rata kanan membuat besarnya mudah dibandingkan.',
        source: 'https://www.nngroup.com/articles/data-tables/',
      },
    },
    {
      name: 'Tree view',
      meaning: 'Daftar bertingkat yang bisa dibuka tutup, seperti folder.',
      example: 'Pakai tree view untuk daftar folder.',
      picture: picture(
        label(50, 38, '▾ Proyek', '', 'start', { fontSize: '14px' }),
        label(74, 64, '▾ Desain', '', 'start', { fontSize: '14px' }),
        box(96, 74, 110, 22, 'mint'),
        label(106, 90, 'beranda.fig', 'onMint', 'start', { fontSize: '13px' }),
        label(106, 114, 'login.fig', '', 'start', { fontSize: '13px' }),
        label(74, 140, '▸ Riset', '', 'start', { fontSize: '14px' }),
      ),
      detail: {
        why: 'Lekukannya menunjukkan apa milik apa, dan cabang yang tidak dipakai bisa ditutup.',
        when: 'Untuk data yang memang bertingkat: folder, kategori, atau daftar isi.',
        avoid: 'Memakainya untuk daftar satu tingkat, atau tingkatan yang terlalu dalam.',
        source: 'https://component.gallery/components/tree-view/',
      },
    },
    {
      name: 'Divider',
      meaning: 'Garis tipis yang memisahkan dua bagian.',
      example: 'Tambah divider di antara section.',
      picture: picture(lines(40, 40, 180), line('M20 86h220'), lines(40, 102, 180)),
      detail: {
        why: 'Garis memberi batas yang tegas saat jarak saja belum cukup.',
        when: 'Di daftar yang rapat atau di antara kelompok menu.',
        avoid: 'Memberi garis di mana-mana. Coba tambah jarak dulu, sering kali garisnya tidak perlu.',
        source: 'https://component.gallery/components/separator/',
      },
    },
    {
      name: 'Anchor link',
      meaning: 'Tautan yang melompat ke bagian lain di halaman yang sama.',
      example: 'Buat daftar isi dengan anchor link.',
      picture: picture(
        box(70, 10, 120, 140, 'paper', 6),
        ...[22, 36, 50].map((y, i) => box(82, y, 56, 7, i === 1 ? 'mint' : 'soft')),
        lines(82, 70, 96, 2),
        box(82, 102, 60, 9, 'mint'),
        lines(82, 118, 96, 2),
        line('M144 40h66v66h-60m7 -6l-7 6l7 6'),
      ),
      detail: {
        why: 'Pembaca langsung sampai ke bagian yang dicari, dan daftar tautannya memberi gambaran isi halaman.',
        when: 'Untuk halaman panjang dengan bagian yang jelas. Bar kategori di kamus ini memakainya.',
        avoid: 'Judul yang tertutup header sticky setelah melompat. Sisakan jarak di atasnya.',
        source: 'https://www.nngroup.com/articles/in-page-links-content-navigation/',
      },
    },
    {
      name: 'Back-to-top button',
      meaning: 'Tombol untuk kembali ke bagian atas halaman.',
      example: 'Tambah back-to-top button di artikel panjang.',
      picture: picture(
        box(70, 8, 120, 144, 'paper', 6),
        lines(82, 22, 96, 10),
        box(148, 112, 34, 34, 'ink', 8),
        <path d="M165 138v-17m-6 6l6 -6l6 6" fill="none" stroke="var(--bg)" strokeWidth="2" />,
      ),
      detail: {
        why: 'Menggulir balik di halaman yang sangat panjang itu melelahkan, terutama di HP.',
        when: 'Untuk halaman yang lebih dari 4 layar. Taruh satu tombol di kanan bawah.',
        avoid: 'Memasangnya di halaman pendek, atau hanya memakai panah tanpa keterangan.',
        source: 'https://www.nngroup.com/articles/back-to-top/',
      },
    },
    {
      name: 'Cookie banner',
      meaning: 'Pemberitahuan untuk menerima atau menolak cookie yang tidak wajib.',
      example: 'Tambah tombol Tolak di cookie banner.',
      picture: picture(
        box(40, 10, 180, 140, 'soft', 6),
        box(40, 88, 180, 62, 'paper', 6),
        label(130, 108, 'Kami memakai cookie'),
        box(54, 118, 70, 22, 'ink', 6),
        label(89, 133, 'Terima', 'onInk'),
        box(136, 118, 70, 22, 'ink', 6),
        label(171, 133, 'Tolak', 'onInk'),
      ),
      detail: {
        why: 'Cookie untuk analisis atau iklan menyangkut privasi, jadi pengguna diberi pilihan.',
        when: 'Kalau situsmu memakai cookie yang tidak wajib. Kalau tidak memakainya, banner ini tidak perlu.',
        avoid: 'Menyembunyikan tombol Tolak atau membuatnya samar. Itu termasuk deceptive pattern.',
        source: 'https://design-system.service.gov.uk/components/cookie-banner/',
      },
    },
  ],
}
