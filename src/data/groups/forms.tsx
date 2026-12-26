/**
 * Form terms
 *
 * To add a term, copy an entry and change its fields (see Term and Detail in src/types.ts).
 * Picture helpers are documented in src/components/picture.tsx.
 */
import { box, label, line, lines, picture } from '../../components/picture'
import type { Group } from '../../types'

export const forms: Group = {
  id: 'formulir',
  title: 'Formulir',
  terms: [
    {
      name: 'Required field',
      meaning: 'Isian yang wajib diisi, biasanya ditandai bintang.',
      example: 'Tandai required field dengan bintang.',
      picture: picture(
        label(40, 38, 'Nama *', '', 'start'),
        box(40, 46, 180, 28, 'outline', 6),
        label(40, 98, 'Telepon (opsional)', '', 'start'),
        box(40, 106, 180, 28, 'outline', 6),
      ),
      detail: {
        why: 'Tanpa tanda, orang harus menebak mana yang boleh dilewati, lalu kena error setelah mengirim.',
        when: 'Di form yang mencampur isian wajib dan opsional.',
        avoid: 'Hanya menandai yang opsional. Pengguna harus memeriksa semua isian untuk menyimpulkan mana yang wajib.',
        source: 'https://www.nngroup.com/articles/required-fields/',
      },
    },
    {
      name: 'Hint text',
      meaning: 'Petunjuk singkat di dekat isian. Sering juga disebut helper text.',
      example: 'Tambah hint text di bawah label NIK.',
      picture: picture(
        label(36, 48, 'NIK', '', 'start', { fontSize: '14px' }),
        label(36, 68, '16 angka, ada di KTP kamu', 'muted', 'start'),
        box(36, 78, 188, 34, 'outline', 6),
      ),
      detail: {
        why: 'Pertanyaan bisa dijawab benar sejak awal, tanpa menunggu pesan error.',
        when: 'Untuk bantuan yang dibutuhkan kebanyakan orang, misalnya di mana menemukan nomornya.',
        avoid: 'Menaruhnya sebagai placeholder. Teksnya hilang begitu orang mulai mengetik.',
        source: 'https://design-system.service.gov.uk/components/text-input/',
      },
    },
    {
      name: 'Input mask',
      meaning: 'Format yang muncul otomatis saat mengetik, misalnya spasi di nomor kartu.',
      example: 'Pasang input mask di nomor kartu.',
      picture: picture(
        label(36, 58, 'Nomor kartu', '', 'start'),
        box(36, 66, 188, 36, 'outline', 6),
        label(48, 89, '4321 8765 ____ ____', '', 'start', { fontSize: '14px' }),
      ),
      detail: {
        why: 'Pengguna melihat bentuk yang diharapkan dan lebih mudah memeriksa ketikannya.',
        when: 'Untuk data yang bentuknya pasti: nomor kartu, tanggal, dan nomor telepon.',
        avoid: 'Memakainya di data yang bentuknya beragam, atau menolak teks yang ditempel.',
        source: 'https://css-tricks.com/input-masking/',
      },
    },
    {
      name: 'Autofill',
      meaning: 'Browser mengisi data yang sudah pernah disimpan.',
      example: 'Pastikan autofill jalan di form alamat.',
      picture: picture(
        box(40, 24, 180, 30, 'mint', 6),
        label(52, 43, 'Sari Dewi', 'onMint', 'start'),
        box(40, 64, 180, 30, 'mint', 6),
        label(52, 83, 'sari@contoh.com', 'onMint', 'start'),
        box(40, 104, 180, 30, 'mint', 6),
        label(52, 123, 'Jl. Melati 5, Bandung', 'onMint', 'start'),
      ),
      detail: {
        why: 'Mengetik adalah bagian paling melelahkan dari form, apalagi di HP. Mengisi otomatis juga mengurangi salah ketik.',
        when: 'Untuk pendaftaran, login, alamat, dan pembayaran.',
        avoid: 'Memecah nama atau alamat jadi banyak isian yang tidak dikenali browser.',
        source: 'https://web.dev/learn/forms/autofill',
      },
    },
    {
      name: 'Default value',
      meaning: 'Nilai yang sudah terisi sebelum pengguna memilih.',
      example: 'Jadikan Indonesia sebagai default value negara.',
      picture: picture(
        label(40, 56, 'Negara', '', 'start'),
        box(40, 64, 180, 36, 'outline', 6),
        label(52, 87, 'Indonesia', '', 'start', { fontSize: '14px' }),
        label(204, 87, '▾'),
      ),
      detail: {
        why: 'Kebanyakan orang tidak mengubah nilai awal. Nilai yang tepat menghemat waktu sekaligus memberi contoh jawaban.',
        when: 'Saat ada satu jawaban yang jelas paling umum.',
        avoid: 'Nilai awal yang menguntungkan perusahaan saja, misalnya langganan email yang sudah dicentang.',
        source: 'https://www.nngroup.com/articles/the-power-of-defaults/',
      },
    },
    {
      name: 'Password input',
      meaning: 'Isian kata sandi yang tersamar, dengan tombol untuk menampilkannya.',
      example: 'Tambah tombol Tampilkan di password input.',
      picture: (
        <div className="live">
          <label htmlFor="demo-password">Kata sandi</label>
          <input className="fld" id="demo-password" type="password" defaultValue="melati-biru" autoComplete="off" />
          <span>Isinya tersamar</span>
        </div>
      ),
      detail: {
        why: 'Melihat ketikan sendiri mengurangi kesalahan, dan membuat orang berani memakai sandi yang lebih kuat.',
        when: 'Setiap kali pengguna membuat atau memasukkan kata sandi.',
        avoid: 'Melarang tempel. Itu menghalangi aplikasi pengelola kata sandi.',
        source: 'https://design-system.service.gov.uk/components/password-input/',
      },
    },
    {
      name: 'OTP input',
      meaning: 'Isian untuk kode sekali pakai yang dikirim lewat SMS atau aplikasi.',
      example: 'Buat OTP input yang bisa terisi otomatis dari SMS.',
      picture: picture(
        ...['4', '8', '1', '', '', ''].flatMap((digit, i) => [
          box(24 + i * 36, 58, 30, 40, i === 3 ? 'mint' : 'paper', 6),
          box(24 + i * 36, 58, 30, 40, 'outline', 6),
          label(39 + i * 36, 84, digit, '', 'middle', { fontSize: '18px' }),
        ]),
        label(130, 124, 'Kirim ulang kode', 'muted'),
      ),
      detail: {
        why: 'Kode ini membuktikan bahwa pengguna memegang nomor itu. HP bisa menawarkan kode dari SMS kalau isiannya disiapkan dengan benar.',
        when: 'Untuk verifikasi nomor atau konfirmasi pembayaran.',
        avoid: 'Kotak terpisah yang tidak bisa ditempel. Satu isian biasa sering lebih andal.',
        source: 'https://web.dev/articles/sms-otp-form',
      },
    },
    {
      name: 'File upload',
      meaning: 'Bagian untuk memilih dan mengirim file.',
      example: 'Tulis batas ukuran di file upload.',
      picture: picture(
        box(40, 28, 180, 104, 'dashed', 10),
        line('M130 86v-34m-11 11l11 -11l11 11'),
        label(130, 108, 'Pilih file'),
        label(130, 124, 'PDF, maksimal 5 MB', 'muted'),
      ),
      detail: {
        why: 'Mengunggah bisa gagal karena jenis atau ukuran file. Syarat yang ditulis di depan mencegah percobaan sia-sia.',
        when: 'Hanya kalau filenya memang dibutuhkan untuk layanan itu.',
        avoid: 'Hanya menyediakan seret dan lepas. Selalu sediakan tombol pilih file.',
        source: 'https://design-system.service.gov.uk/components/file-upload/',
      },
    },
    {
      name: 'Character count',
      meaning: 'Hitungan sisa huruf yang boleh diketik.',
      example: 'Tampilkan character count di kolom bio.',
      picture: picture(
        box(36, 28, 188, 76, 'outline', 6),
        lines(48, 42, 164, 4),
        label(186, 124, 'Sisa 24 huruf'),
      ),
      detail: {
        why: 'Pengguna bisa menyesuaikan tulisannya sambil mengetik, bukan setelah ditolak.',
        when: 'Kalau ada alasan kuat untuk membatasi panjang tulisan.',
        avoid: 'Memotong ketikan diam-diam saat batasnya lewat. Biarkan terketik, lalu beri tahu kelebihannya.',
        source: 'https://design-system.service.gov.uk/components/character-count/',
      },
    },
    {
      name: 'Textarea',
      meaning: 'Kotak ketik untuk tulisan lebih dari satu baris.',
      example: 'Ganti input alamat jadi textarea.',
      picture: (
        <div className="live">
          <label htmlFor="demo-textarea">Ceritakan masalahnya</label>
          <textarea className="fld" id="demo-textarea" rows={3} />
        </div>
      ),
      detail: {
        why: 'Ukuran kotak memberi isyarat panjang jawaban yang diharapkan.',
        when: 'Untuk pertanyaan terbuka, ulasan, dan pesan.',
        avoid: 'Memakainya untuk jawaban pendek seperti nama atau nomor telepon.',
        source: 'https://design-system.service.gov.uk/components/textarea/',
      },
    },
    {
      name: 'Fieldset',
      meaning: 'Pembungkus beberapa isian yang berhubungan, lengkap dengan judulnya.',
      example: 'Kelompokkan isian alamat dalam satu fieldset.',
      picture: picture(
        box(30, 30, 200, 106, 'outline', 8),
        box(46, 22, 94, 16, 'mint'),
        label(93, 34, 'Alamat kirim', 'onMint'),
        box(46, 50, 168, 20),
        box(46, 78, 80, 20),
        box(134, 78, 80, 20),
        box(46, 106, 168, 20),
      ),
      detail: {
        why: 'Pembaca layar membacakan judul kelompoknya, jadi isian “Kota” jelas milik alamat yang mana.',
        when: 'Untuk alamat, tanggal lahir, atau sekumpulan radio.',
        avoid: 'Membungkus satu isian saja. Label biasa sudah cukup.',
        source: 'https://design-system.service.gov.uk/components/fieldset/',
      },
    },
    {
      name: 'Input stepper',
      meaning: 'Tombol kurang dan tambah untuk mengubah angka sedikit demi sedikit.',
      example: 'Pakai input stepper untuk jumlah barang.',
      picture: picture(
        box(54, 56, 44, 44, 'ink', 8),
        label(76, 84, '−', 'onInk', 'middle', { fontSize: '20px' }),
        label(130, 85, '2', '', 'middle', { fontSize: '20px' }),
        box(162, 56, 44, 44, 'ink', 8),
        label(184, 84, '+', 'onInk', 'middle', { fontSize: '20px' }),
      ),
      detail: {
        why: 'Untuk perubahan kecil, satu ketukan lebih ringan daripada membuka keyboard.',
        when: 'Untuk angka kecil yang dekat dengan nilai awalnya, misalnya jumlah tamu.',
        avoid: 'Memakainya untuk rentang besar. Tidak ada yang mau menekan 50 kali.',
        source: 'https://www.nngroup.com/articles/input-steppers/',
      },
    },
    {
      name: 'Segmented control',
      meaning: 'Deretan pilihan yang menyatu, hanya satu yang aktif.',
      example: 'Pakai segmented control untuk Harian, Mingguan, Bulanan.',
      picture: picture(
        box(26, 60, 208, 40, 'soft', 10),
        box(30, 64, 66, 32, 'paper', 8),
        label(63, 84, 'Harian'),
        label(130, 84, 'Mingguan'),
        label(198, 84, 'Bulanan'),
      ),
      detail: {
        why: 'Semua pilihan terlihat sekaligus, jadi lebih cepat daripada membuka dropdown.',
        when: 'Untuk berpindah antara sedikit pilihan atau tampilan yang setara.',
        avoid: 'Memasukkan terlalu banyak pilihan. Teksnya terpotong dan sulit ditekan di HP.',
        source: 'https://component.gallery/components/segmented-control/',
      },
    },
    {
      name: 'Error summary',
      meaning: 'Rangkuman semua kesalahan di bagian atas form.',
      example: 'Tampilkan error summary setelah form dikirim.',
      picture: picture(
        <rect x="30" y="20" width="200" height="66" rx="6" fill="none" stroke="var(--red)" strokeWidth="3" />,
        label(44, 42, 'Ada 2 masalah', '', 'start', { fontSize: '13px' }),
        label(44, 60, '• Isi nama lengkap', '', 'start'),
        label(44, 76, '• Isi email yang benar', '', 'start'),
        box(30, 100, 200, 18),
        box(30, 126, 200, 18),
      ),
      detail: {
        why: 'Di form panjang, isian yang salah bisa berada di luar layar. Rangkuman ini memberi tahu semuanya sekaligus.',
        when: 'Setelah pengiriman gagal. Buat setiap pesan menjadi tautan ke isiannya.',
        avoid: 'Menampilkan rangkuman saja. Pesan di dekat isiannya tetap dibutuhkan.',
        source: 'https://design-system.service.gov.uk/components/error-summary/',
      },
    },
  ],
}
