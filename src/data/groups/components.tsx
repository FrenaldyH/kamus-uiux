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
import { box, label, line, lines, picture } from '../../components/picture'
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
  ],
}
