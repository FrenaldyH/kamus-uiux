/**
 * Interface writing terms
 *
 * To add a term, copy an entry and change its fields (see Term and Detail in src/types.ts).
 * Picture helpers are documented in src/components/picture.tsx.
 */
import { box, label, line, lines, picture } from '../../components/picture'
import type { Group } from '../../types'

export const writing: Group = {
  id: 'tulisan',
  title: 'Tulisan antarmuka',
  terms: [
    {
      name: 'Tone of voice',
      meaning: 'Gaya bicara sebuah produk: santai atau resmi, lucu atau serius.',
      example: 'Buat tone of voice-nya lebih ramah.',
      picture: picture(
        box(20, 26, 150, 38, 'paper', 10),
        label(95, 50, 'Transaksi tidak berhasil.'),
        box(90, 86, 150, 38, 'mint', 10),
        label(165, 110, 'Yah, gagal. Coba lagi, ya!', 'onMint'),
        label(206, 50, 'resmi', 'muted'),
        label(52, 110, 'santai', 'muted'),
      ),
      detail: {
        why: 'Isi yang sama terasa berbeda tergantung cara menyampaikannya. NN/g membaginya ke empat ukuran: lucu atau serius, resmi atau santai, hormat atau nyeleneh, bersemangat atau datar.',
        when: 'Saat menulis untuk produk yang dikerjakan banyak orang, supaya suaranya sama.',
        avoid: 'Bercanda di saat yang salah, misalnya ketika uang pengguna tertahan.',
        source: 'https://www.nngroup.com/articles/tone-of-voice-dimensions/',
      },
    },
    {
      name: 'Headline',
      meaning: 'Judul utama yang menarik perhatian dan menjelaskan isi.',
      example: 'Ganti headline-nya jadi manfaat yang jelas.',
      picture: picture(
        label(130, 64, 'Kirim uang tanpa biaya', '', 'middle', { fontSize: '19px' }),
        lines(60, 82, 140, 2),
        box(98, 114, 64, 22, 'mint', 6),
      ),
      detail: {
        why: 'Judul sering menjadi satu-satunya bagian yang dibaca. Dari sana orang memutuskan lanjut atau pergi.',
        when: 'Di hero, artikel, dan email.',
        avoid: 'Judul yang cerdik tetapi tidak jelas. Pembaca harus paham tanpa membaca kalimat berikutnya.',
        source: 'https://www.nngroup.com/articles/headings-pickup-lines/',
      },
    },
    {
      name: 'Button label',
      meaning: 'Tulisan di tombol yang menyebutkan apa yang akan terjadi.',
      example: 'Ganti button label “OK” jadi “Hapus foto”.',
      picture: picture(
        box(28, 56, 86, 42, 'soft', 8),
        label(71, 81, 'OK'),
        box(146, 56, 86, 42, 'ink', 8),
        label(189, 81, 'Hapus foto', 'onInk'),
        label(71, 122, 'tidak jelas', 'muted'),
        label(189, 122, 'jelas', 'muted'),
      ),
      detail: {
        why: 'Banyak orang langsung melihat tombol tanpa membaca teks di atasnya. Label yang menyebut tindakannya tetap jelas walaupun berdiri sendiri.',
        when: 'Di semua tombol. Mulai dengan kata kerja, misalnya “Simpan dan lanjutkan”.',
        avoid: '“Ya” dan “Tidak”. Orang harus membaca ulang pertanyaannya.',
        source: 'https://design-system.service.gov.uk/components/button/',
      },
    },
    {
      name: 'Error message',
      meaning: 'Pesan yang menjelaskan apa yang salah dan cara memperbaikinya.',
      example: 'Tulis ulang error message ini supaya ada solusinya.',
      picture: picture(
        box(20, 26, 220, 34, 'paper', 6),
        label(130, 47, 'Error 0x80: input invalid', 'muted'),
        line('M130 66v16m-7 -7l7 7l7 -7'),
        box(20, 90, 220, 44, 'mint', 6),
        label(130, 108, 'Nomor HP kurang 2 angka.', 'onMint'),
        label(130, 124, 'Contoh: 0812 3456 7890', 'onMint'),
      ),
      detail: {
        why: 'Pengguna sedang terhambat. Pesan yang baik mudah terlihat, memakai bahasa sehari-hari, dan menunjukkan jalan keluarnya.',
        when: 'Setiap kali ada yang gagal. Simpan juga ketikan pengguna supaya tidak perlu diulang.',
        avoid: 'Menyalahkan pengguna atau menampilkan kode tanpa penjelasan.',
        source: 'https://www.nngroup.com/articles/error-message-guidelines/',
      },
    },
    {
      name: 'Confirmation dialog',
      meaning: 'Pertanyaan untuk memastikan sebelum tindakan yang berisiko dijalankan.',
      example: 'Tambah confirmation dialog sebelum menghapus akun.',
      picture: picture(
        box(36, 24, 188, 112, 'paper', 10),
        label(130, 52, 'Hapus 12 foto?', '', 'middle', { fontSize: '14px' }),
        label(130, 72, 'Foto tidak bisa dikembalikan.', 'muted'),
        box(52, 92, 72, 28, 'outline', 6),
        label(88, 110, 'Batal'),
        box(136, 92, 72, 28, 'ink', 6),
        label(172, 110, 'Hapus foto', 'onInk'),
      ),
      detail: {
        why: 'Jeda sebentar mencegah kesalahan yang mahal, asalkan pertanyaannya menyebut akibatnya dengan jelas.',
        when: 'Untuk tindakan yang sulit dibatalkan.',
        avoid: 'Memakainya di mana-mana. Orang akan terbiasa menekan “Ya” tanpa membaca.',
        source: 'https://www.nngroup.com/articles/confirmation-dialog/',
      },
    },
    {
      name: 'Link text',
      meaning: 'Kata-kata yang bisa diklik di sebuah tautan.',
      example: 'Ganti link text “klik di sini” jadi “Lihat syarat retur”.',
      picture: picture(
        label(60, 54, 'Untuk syaratnya,', 'muted', 'start'),
        label(150, 54, 'klik di sini', 'muted', 'start', { textDecoration: 'underline' }),
        label(130, 104, 'Lihat syarat retur', '', 'middle', { fontSize: '16px' }),
        line('M62 110h136'),
      ),
      detail: {
        why: 'Mata melompat dari tautan ke tautan, dan pembaca layar bisa menampilkan daftar tautan saja. Teksnya harus jelas tanpa kalimat di sekitarnya.',
        when: 'Di setiap tautan. Taruh kata paling bermakna di depan.',
        avoid: '“Klik di sini” dan “Selengkapnya” yang berulang di satu halaman.',
        source: 'https://www.nngroup.com/articles/better-link-labels/',
      },
    },
    {
      name: 'Jargon',
      meaning: 'Istilah khusus sebuah bidang yang tidak dipahami orang luar.',
      example: 'Ganti jargon “autentikasi” dengan “masuk”.',
      picture: picture(
        box(24, 60, 92, 36, 'soft', 8),
        label(70, 82, 'Autentikasi'),
        line('M122 78h18m-7 -6l7 6l-7 6'),
        box(146, 60, 92, 36, 'mint', 8),
        label(192, 82, 'Masuk', 'onMint'),
      ),
      detail: {
        why: 'Kata yang biasa bagi tim bisa asing bagi pengguna. Mereka berhenti untuk menebak, atau pergi.',
        when: 'Periksa di menu, tombol, dan pesan error. Istilah khusus boleh dipakai kalau pembacanya memang ahli.',
        avoid: 'Singkatan tanpa penjelasan.',
        source: 'https://www.nngroup.com/articles/technical-jargon/',
      },
    },
    {
      name: 'Scannable text',
      meaning: 'Tulisan yang mudah dipindai dengan subjudul, daftar, dan kata tebal.',
      example: 'Pecah paragraf ini supaya jadi scannable text.',
      picture: picture(
        lines(20, 30, 96, 9),
        box(144, 30, 60, 9, 'ink'),
        lines(144, 46, 96, 2),
        box(144, 76, 72, 9, 'ink'),
        ...[94, 108, 122].flatMap((y) => [box(144, y, 6, 6, 'mint', 3), box(156, y, 74, 6)]),
      ),
      detail: {
        why: 'Orang jarang membaca halaman web kata demi kata. Mereka memindai untuk mencari bagian yang relevan.',
        when: 'Untuk artikel, halaman bantuan, dan deskripsi produk.',
        avoid: 'Menebalkan terlalu banyak kata. Kalau semua tebal, tidak ada yang menonjol.',
        source: 'https://www.nngroup.com/articles/how-users-read-on-the-web/',
      },
    },
    {
      name: 'Localization',
      meaning: 'Menyesuaikan produk dengan bahasa dan budaya setempat. Sering disingkat l10n.',
      example: 'Siapkan localization untuk pasar Malaysia.',
      picture: picture(
        box(20, 44, 100, 72, 'paper', 8),
        label(70, 72, '12/31/2026'),
        label(70, 96, '$1,200.50'),
        line('M124 80h14m-6 -6l6 6l-6 6'),
        box(142, 44, 100, 72, 'mint', 8),
        label(192, 72, '31/12/2026', 'onMint'),
        label(192, 96, 'Rp1.200,50', 'onMint'),
      ),
      detail: {
        why: 'Bahasa hanya sebagian. Format tanggal, mata uang, gambar, dan kebiasaan juga berbeda di tiap tempat.',
        when: 'Saat produk dipakai di lebih dari satu negara atau budaya.',
        avoid: 'Merancang tombol yang pas untuk satu bahasa saja. Terjemahannya bisa jauh lebih panjang.',
        source: 'https://www.w3.org/International/questions/qa-i18n',
      },
    },
    {
      name: 'Lorem ipsum',
      meaning: 'Teks contoh tanpa arti untuk mengisi desain sementara.',
      example: 'Ganti lorem ipsum dengan teks asli.',
      picture: picture(
        box(36, 26, 188, 108, 'paper', 8),
        label(50, 56, 'Lorem ipsum dolor sit amet,', 'muted', 'start'),
        label(50, 76, 'consectetur adipiscing elit,', 'muted', 'start'),
        label(50, 96, 'sed do eiusmod tempor', 'muted', 'start'),
        label(50, 116, 'incididunt ut labore.', 'muted', 'start'),
      ),
      detail: {
        why: 'Teks yang bisa dibaca mengalihkan perhatian dari tata letak. Lorem ipsum tampak seperti tulisan wajar tanpa menarik untuk dibaca.',
        when: 'Di tahap sangat awal, saat isinya memang belum ada.',
        avoid: 'Memakainya sampai akhir. Panjang teks asli sering merusak tata letak yang tampak rapi.',
        source: 'https://www.lipsum.com/',
      },
    },
  ],
}
