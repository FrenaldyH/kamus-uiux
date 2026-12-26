/**
 * Everyday complaints and the same request in design terms. Words between *asterisks* are
 * highlighted on the page.
 */
import type { Phrase } from '../types'

export const phrases: Phrase[] = [
  { everyday: 'Celah kosong di kiri dan kanan terlalu lebar', design: 'Lebarkan *container*-nya.' },
  { everyday: 'Tulisannya menempel ke pinggir kotak', design: 'Tambah *padding* di dalam card.' },
  { everyday: 'Kotak-kotaknya terlalu rapat', design: 'Perbesar *gap* antar card.' },
  { everyday: 'Fotonya terpotong', design: 'Foto terkena *crop*. Sesuaikan *aspect ratio*-nya.' },
  { everyday: 'Tulisannya susah dibaca karena pucat', design: '*Contrast* teksnya terlalu rendah.' },
  { everyday: 'Menunya hilang waktu halaman digulir', design: 'Buat navbar-nya *sticky*.' },
  { everyday: 'Di HP tampilannya berantakan', design: 'Layout-nya belum *responsive*.' },
  { everyday: 'Tombolnya berubah warna saat mouse lewat', design: 'Tambah *hover* state di tombol.' },
  { everyday: 'Sudut kotaknya kurang bulat', design: 'Perbesar *border radius*.' },
  { everyday: 'Semua tulisan terlihat sama penting', design: '*Visual hierarchy*-nya belum jelas.' },
  { everyday: 'Habis diklik tidak ada reaksi apa-apa', design: 'Belum ada *feedback*. Tambah *loading* dan *toast*.' },
]
