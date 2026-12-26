/**
 * Mobile and gesture terms
 *
 * To add a term, copy an entry and change its fields (see Term and Detail in src/types.ts).
 * Picture helpers are documented in src/components/picture.tsx.
 */
import { box, dot, label, line, lines, picture } from '../../components/picture'
import type { Group } from '../../types'

export const mobile: Group = {
  id: 'mobile',
  title: 'Mobile dan gestur',
  terms: [
    {
      name: 'Mobile first',
      meaning: 'Mendesain untuk layar HP dulu, baru diperluas ke layar besar.',
      example: 'Kerjakan mobile first, mulai dari lebar 360px.',
      picture: picture(
        box(24, 40, 38, 76, 'mint', 6),
        line('M70 78h16m-7 -6l7 6l-7 6'),
        box(94, 32, 58, 84, 'outline', 6),
        line('M160 78h12m-7 -6l7 6l-7 6'),
        box(178, 32, 72, 60, 'outline', 6),
        label(43, 138, '1'),
        label(123, 138, '2'),
        label(214, 138, '3'),
      ),
      detail: {
        why: 'Layar kecil memaksa kamu memilih yang paling penting. Memperluas susunan sederhana lebih mudah daripada menjejalkan tampilan desktop ke HP.',
        when: 'Untuk situs yang banyak dibuka dari HP.',
        avoid: 'Berhenti di versi HP. Di layar besar, ruang tambahannya tetap perlu dimanfaatkan.',
        source: 'https://developer.mozilla.org/en-US/docs/Glossary/Mobile_First',
      },
    },
    {
      name: 'Thumb zone',
      meaning: 'Area layar yang mudah dijangkau jempol.',
      example: 'Pindahkan tombol utama ke thumb zone.',
      picture: picture(
        box(90, 8, 80, 144, 'paper', 12),
        <path d="M94 148V96c30 -10 60 0 72 30v22z" className="mint" />,
        box(90, 8, 80, 144, 'outline', 12),
        label(130, 36, 'sulit', 'muted'),
        label(124, 126, 'mudah', 'onMint'),
      ),
      detail: {
        why: 'Banyak orang memegang HP dengan satu tangan. Bagian bawah mudah dijangkau, sedangkan sudut atas butuh usaha lebih.',
        when: 'Saat menaruh navigasi dan tindakan yang sering dipakai.',
        avoid: 'Menaruh tombol hapus di area termudah. Tindakan berbahaya lebih baik butuh sedikit usaha.',
        source: 'https://www.smashingmagazine.com/2016/09/the-thumb-zone-designing-for-mobile-users/',
      },
    },
    {
      name: 'Safe area',
      meaning: 'Area layar yang tidak tertutup lekukan kamera, sudut bulat, atau bilah sistem.',
      example: 'Tombol bawahnya keluar dari safe area.',
      picture: picture(
        box(86, 6, 88, 148, 'outline', 16),
        box(112, 10, 36, 10, 'ink', 5),
        box(94, 28, 72, 102, 'mint'),
        box(112, 142, 36, 4, 'ink', 2),
        label(130, 82, 'aman', 'onMint'),
      ),
      detail: {
        why: 'Bentuk layar tiap HP berbeda. Isi yang ditaruh sampai tepi bisa tertutup kamera atau bertabrakan dengan gestur sistem.',
        when: 'Untuk header, navigasi bawah, dan tampilan layar penuh.',
        avoid: 'Ikut memotong latarnya. Latar boleh sampai tepi, yang harus aman adalah teks dan tombolnya.',
        source: 'https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/env',
      },
    },
    {
      name: 'Swipe',
      meaning: 'Mengusap layar ke satu arah.',
      example: 'Geser pesan ke kiri untuk menghapus, pakai swipe.',
      picture: picture(
        box(24, 56, 212, 44, 'ink', 6),
        label(206, 82, 'Hapus', 'onInk'),
        box(24, 56, 150, 44, 'mint', 6),
        lines(36, 70, 100, 2, 'ink'),
        line('M160 122h-60m8 -7l-8 7l8 7'),
      ),
      detail: {
        why: 'Gestur ini menghemat tempat karena tidak perlu tombol. Kelemahannya, tidak ada tanda bahwa gestur itu tersedia.',
        when: 'Untuk jalan pintas di daftar, misalnya mengarsipkan pesan.',
        avoid: 'Menjadikannya satu-satunya cara. Sediakan juga tombol yang terlihat.',
        source: 'https://www.nngroup.com/articles/contextual-swipe/',
      },
    },
    {
      name: 'Long press',
      meaning: 'Menekan dan menahan untuk memunculkan pilihan tambahan.',
      example: 'Tampilkan menu salin saat long press.',
      picture: picture(
        box(28, 58, 90, 44, 'mint', 8),
        dot(73, 80, 12, 'ink'),
        <circle cx="73" cy="80" r="20" className="outline" />,
        box(146, 32, 90, 92, 'paper', 8),
        label(191, 56, 'Salin'),
        label(191, 82, 'Bagikan'),
        label(191, 108, 'Hapus'),
      ),
      detail: {
        why: 'Satu benda bisa punya tindakan utama lewat ketukan dan tindakan tambahan lewat tekan lama. Getaran kecil biasanya memberi tanda bahwa gesturnya diterima.',
        when: 'Untuk menu tambahan atau memilih beberapa item.',
        avoid: 'Menyembunyikan fungsi penting di sini. Banyak orang tidak pernah menemukannya.',
        source: 'https://developer.android.com/develop/ui/compose/touch-input/pointer-input/tap-and-press',
      },
    },
    {
      name: 'Pinch to zoom',
      meaning: 'Merenggangkan atau merapatkan dua jari untuk memperbesar atau memperkecil.',
      example: 'Aktifkan pinch to zoom di foto produk.',
      picture: picture(
        box(60, 24, 140, 112, 'soft', 8),
        dot(108, 98, 12),
        dot(152, 62, 12),
        line('M98 106l-20 16m2 -11l-2 11l11 0M162 54l20 -16m-11 0l11 0l-2 11'),
      ),
      detail: {
        why: 'Jarak dua jari langsung mengatur ukuran, jadi terasa seperti menarik benda nyata.',
        when: 'Untuk peta, foto, dan dokumen.',
        avoid: 'Mematikan zoom di halaman web. Orang dengan penglihatan rendah membutuhkannya.',
        source: 'https://developer.mozilla.org/en-US/docs/Web/API/Pointer_events/Pinch_zoom_gestures',
      },
    },
    {
      name: 'Pull to refresh',
      meaning: 'Menarik daftar ke bawah dari bagian paling atas untuk memuat data terbaru.',
      example: 'Tambah pull to refresh di daftar pesanan.',
      picture: picture(
        box(84, 8, 92, 144, 'paper', 12),
        <path d="M122 34a10 10 0 1 0 8 -4m-5 -5l6 5l-6 5" className="outline" />,
        lines(96, 66, 68, 6),
        box(84, 8, 92, 144, 'outline', 12),
        line('M200 40v60m-7 -8l7 8l7 -8'),
      ),
      detail: {
        why: 'Orang mencari kabar terbaru di bagian atas daftar, jadi gesturnya menyatu dengan gerakan menggulir.',
        when: 'Untuk daftar yang sering berubah: pesan, berita, dan pesanan.',
        avoid: 'Memakainya di halaman yang isinya tetap, atau tanpa tanda sedang memuat.',
        source: 'https://developer.android.com/develop/ui/compose/components/pull-to-refresh',
      },
    },
    {
      name: 'Haptic feedback',
      meaning: 'Getaran kecil sebagai reaksi atas sentuhan.',
      example: 'Beri haptic feedback saat pembayaran berhasil.',
      picture: picture(
        box(100, 24, 60, 112, 'mint', 10),
        line('M84 56q-10 24 0 48M70 48q-14 32 0 64M176 56q10 24 0 48M190 48q14 32 0 64'),
        label(130, 84, 'dzt', 'onMint'),
      ),
      detail: {
        why: 'Getaran sampai ke pengguna walaupun mereka tidak sedang menatap titik yang ditekan.',
        when: 'Untuk momen yang berarti: berhasil, gagal, atau tekan lama diterima.',
        avoid: 'Bergetar di setiap ketukan. Lama-lama mengganggu dan maknanya hilang.',
        source: 'https://developer.android.com/develop/ui/views/haptics/haptics-principles',
      },
    },
    {
      name: 'Push notification',
      meaning: 'Pesan dari aplikasi yang muncul walaupun aplikasinya tidak dibuka.',
      example: 'Kirim push notification saat pesanan tiba.',
      picture: picture(
        box(76, 8, 108, 144, 'soft', 12),
        box(84, 26, 92, 42, 'paper', 8),
        box(91, 34, 16, 16, 'mint'),
        label(112, 43, 'Pesanan tiba', '', 'start', { fontSize: '9px' }),
        lines(112, 50, 54, 1),
      ),
      detail: {
        why: 'Pesan yang tepat waktu dan sesuai kebutuhan mengajak orang kembali. Pesan yang tidak relevan terasa mengganggu.',
        when: 'Untuk hal yang penting bagi pengguna, misalnya status pesanan.',
        avoid: 'Meminta izin saat aplikasi baru dibuka. Jelaskan dulu manfaatnya, lalu minta di saat yang tepat.',
        source: 'https://www.nngroup.com/articles/push-notification/',
      },
    },
    {
      name: 'Splash screen',
      meaning: 'Layar pembuka yang muncul sebentar saat aplikasi dimulai.',
      example: 'Pakai logo saja di splash screen.',
      picture: picture(
        box(34, 10, 78, 140, 'mint', 12),
        dot(73, 80, 18, 'ink'),
        line('M122 80h18m-7 -6l7 6l-7 6'),
        box(150, 10, 78, 140, 'paper', 12),
        box(158, 24, 62, 14, 'ink'),
        lines(158, 50, 62, 6),
      ),
      detail: {
        why: 'Aplikasi butuh waktu untuk siap. Layar ini menutup jeda itu dan memberi tanda bahwa aplikasi sudah merespons.',
        when: 'Saat aplikasi dibuka dari keadaan tertutup.',
        avoid: 'Memperlamanya demi memamerkan merek. Pengguna datang untuk mengerjakan sesuatu.',
        source: 'https://developer.android.com/develop/ui/views/launch/splash-screen',
      },
    },
  ],
}
