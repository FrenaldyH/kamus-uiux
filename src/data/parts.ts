/**
 * Parts of the sample page in the hero (components/Anatomy.tsx looks them up by name).
 */
import type { Part } from '../types'

export const parts: Part[] = [
  {
    name: 'Navbar',
    meaning: 'Baris menu di bagian paling atas, biasanya berisi logo dan tautan.',
    example: 'Tambahkan tautan Projects di navbar.',
  },
  {
    name: 'Sidebar',
    meaning: 'Kolom di samping isi utama, biasanya untuk menu atau profil.',
    example: 'Pindahkan menu ke sidebar kiri.',
  },
  {
    name: 'Hero',
    meaning: 'Bagian besar pertama yang langsung terlihat saat halaman dibuka.',
    example: 'Isi hero dengan nama dan satu kalimat perkenalan.',
  },
  {
    name: 'CTA',
    meaning: 'Call to Action: tombol paling penting, yang kamu ingin orang klik.',
    example: 'Buat CTA-nya lebih menonjol.',
  },
  {
    name: 'Section',
    meaning: 'Satu blok isi dengan satu tema, misalnya About atau Projects.',
    example: 'Tambahkan section baru untuk sertifikat.',
  },
  {
    name: 'Card',
    meaning: 'Kotak yang mengelompokkan satu hal: gambar, judul, dan keterangan.',
    example: 'Tampilkan setiap proyek sebagai card.',
  },
  {
    name: 'Footer',
    meaning: 'Bagian paling bawah halaman: kontak, hak cipta, tautan tambahan.',
    example: 'Taruh tautan media sosial di footer.',
  },
]
