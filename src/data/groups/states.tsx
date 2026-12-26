/**
 * State and motion terms
 *
 * To add a term, copy an entry and change its four fields (see Term in src/types.ts).
 * Picture helpers are documented in src/components/picture.tsx.
 */
import {
  DisabledDemo,
  EmptyStateDemo,
  ErrorStateDemo,
  FocusDemo,
  HoverDemo,
  LoadingDemo,
  SkeletonDemo,
  TransitionDemo,
} from '../../components/demos/stateDemos'
import { box, dot, label, line, picture } from '../../components/picture'
import type { Group } from '../../types'

export const states: Group = {
  id: 'keadaan',
  title: 'Keadaan dan gerak',
  terms: [
    {
      name: 'Hover',
      meaning: 'Keadaan saat mouse berada di atas benda, sebelum diklik.',
      example: 'Tambah efek hover di card.',
      picture: <HoverDemo />,
    },
    {
      name: 'Focus',
      meaning: 'Garis tanda benda sedang dipilih lewat keyboard. Coba tekan Tab.',
      example: 'Jangan hilangkan garis focus.',
      picture: <FocusDemo />,
    },
    {
      name: 'Disabled',
      meaning: 'Tombol yang belum bisa diklik.',
      example: 'Buat tombol disabled sampai form lengkap.',
      picture: <DisabledDemo />,
    },
    {
      name: 'Loading',
      meaning: 'Tanda sedang memuat. Yang berputar disebut spinner.',
      example: 'Tampilkan loading saat data diambil.',
      picture: <LoadingDemo />,
    },
    {
      name: 'Skeleton',
      meaning: 'Bentuk abu-abu sementara, meniru isi yang belum datang.',
      example: 'Ganti spinner dengan skeleton.',
      picture: <SkeletonDemo />,
    },
    {
      name: 'Empty state',
      meaning: 'Tampilan saat belum ada isi. Sebaiknya memberi tahu langkah berikutnya.',
      example: 'Buat empty state untuk daftar kosong.',
      picture: <EmptyStateDemo />,
    },
    {
      name: 'Error state',
      meaning: 'Tampilan saat ada yang salah, beserta cara memperbaikinya.',
      example: 'Tulis error state yang jelas di form.',
      picture: <ErrorStateDemo />,
    },
    {
      name: 'Transition',
      meaning: 'Perubahan yang halus, tidak tiba-tiba. Klik kotaknya.',
      example: 'Beri transition 200ms saat hover.',
      picture: <TransitionDemo />,
    },
    {
      name: 'Active state',
      meaning: 'Tampilan tepat saat benda sedang ditekan.',
      example: 'Gelapkan sedikit tombolnya di active state.',
      picture: (
        <div className="live">
          <button type="button" className="btn press">
            Tekan dan tahan
          </button>
        </div>
      ),
      detail: {
        why: 'Reaksi seketika memastikan bahwa tekanannya diterima, bahkan sebelum hasilnya muncul.',
        when: 'Di semua tombol. Ini penting di HP karena tidak ada hover.',
        avoid: 'Menyamakannya dengan selected state. Active hanya berlangsung selama ditekan.',
        source: 'https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:active',
      },
    },
    {
      name: 'Selected state',
      meaning: 'Tanda bahwa sebuah pilihan sedang dipilih.',
      example: 'Perjelas selected state di pilihan ukuran.',
      picture: picture(
        ...['S', 'M', 'L'].flatMap((size, i) => [
          box(38 + i * 66, 54, 52, 52, i === 1 ? 'mint' : 'paper', 8),
          box(38 + i * 66, 54, 52, 52, 'outline', 8),
          label(64 + i * 66, 85, size, i === 1 ? 'onMint' : '', 'middle', { fontSize: '16px' }),
        ]),
        dot(156, 54, 9, 'ink'),
        <path d="M152 54l3 3l5 -6" fill="none" stroke="var(--bg)" strokeWidth="2" />,
      ),
      detail: {
        why: 'Tanpa tanda yang jelas, orang harus mengingat pilihannya sendiri.',
        when: 'Untuk tabs, filter, ukuran, dan menu yang sedang dibuka.',
        avoid: 'Membedakannya dengan warna saja. Tambahkan centang, garis, atau teks tebal.',
        source: 'https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-selected',
      },
    },
    {
      name: 'Validation',
      meaning: 'Pemeriksaan isian, beserta pesan kalau ada yang salah.',
      example: 'Tambah validation di isian email.',
      picture: picture(
        label(36, 34, 'Email', '', 'start'),
        box(36, 42, 188, 30, 'outline', 6),
        label(48, 61, 'sari@contoh.com', '', 'start'),
        line('M200 57l5 6l9 -11'),
        label(36, 98, 'Kata sandi', '', 'start'),
        <rect x="36" y="106" width="188" height="30" rx="6" fill="none" stroke="var(--red)" strokeWidth="2" />,
        label(48, 125, '•••', '', 'start'),
        label(36, 151, 'Minimal 8 huruf', '', 'start', { fill: 'var(--red)' }),
      ),
      detail: {
        why: 'Kesalahan diperbaiki di tempatnya, saat pengguna masih ingat konteksnya.',
        when: 'Setelah pengguna selesai mengisi, dan sekali lagi saat form dikirim.',
        avoid: 'Memarahi pengguna yang baru mengetik satu huruf.',
        source: 'https://www.nngroup.com/articles/indicators-validations-notifications/',
      },
    },
    {
      name: 'Micro-interaction',
      meaning: 'Reaksi kecil terhadap satu tindakan, misalnya hati yang berdenyut saat disukai.',
      example: 'Tambah micro-interaction di tombol suka.',
      picture: (
        <div className="live">
          <label className="heart">
            <input type="checkbox" aria-label="Suka" />
            <span aria-hidden="true">♥</span>
          </label>
          <span>Klik hatinya</span>
        </div>
      ),
      detail: {
        why: 'Ada pemicu, lalu ada balasan. Balasan kecil ini menunjukkan keadaan sistem, mencegah kesalahan, dan memberi karakter pada merek.',
        when: 'Untuk tindakan yang sering dilakukan: menyukai, menyimpan, menyalakan toggle.',
        avoid: 'Animasi panjang yang harus ditunggu setiap kali.',
        source: 'https://www.nngroup.com/articles/microinteractions/',
      },
    },
    {
      name: 'Easing',
      meaning: 'Perubahan kecepatan selama animasi, misalnya cepat di awal lalu melambat.',
      example: 'Ganti easing-nya jadi ease-out.',
      picture: picture(
        line('M24 24v88h88', 'dashed'),
        line('M24 112L112 24'),
        line('M146 24v88h88', 'dashed'),
        line('M146 112C160 50 190 24 234 24'),
        label(68, 136, 'linear'),
        label(190, 136, 'ease-out'),
      ),
      detail: {
        why: 'Benda nyata tidak bergerak dengan kecepatan tetap. Gerakan yang melambat di akhir terasa lebih alami.',
        when: 'Di hampir semua animasi tampilan. Ease-out cocok untuk benda yang baru muncul.',
        avoid: 'Durasi yang terlalu lama. Kebanyakan animasi cukup 100 sampai 500 milidetik.',
        source: 'https://www.nngroup.com/articles/animation-duration/',
      },
    },
  ],
}
