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
  ],
}
