/**
 * Color theory terms
 *
 * Pictures here use fixed colors instead of the theme tokens, because the color itself is the point.
 * To add a term, copy an entry and change its fields (see Term and Detail in src/types.ts).
 */
import { label, line, picture } from '../../components/picture'
import type { Group } from '../../types'

// One painted square; `fill` is any CSS color
const swatch = (x: number, y: number, w: number, h: number, fill: string) => (
  <rect x={x} y={y} width={w} height={h} rx={6} fill={fill} />
)

// Twelve-step color wheel; hues listed in `active` are drawn larger
const wheel = (active: number[]) => (
  <g>
    {Array.from({ length: 12 }, (_, i) => {
      const angle = (i * Math.PI) / 6 - Math.PI / 2
      const on = active.includes(i * 30)
      return (
        <circle
          key={i}
          cx={130 + Math.cos(angle) * 54}
          cy={80 + Math.sin(angle) * 54}
          r={on ? 15 : 8}
          fill={`hsl(${i * 30} 75% 52%)`}
          opacity={on ? 1 : 0.35}
        />
      )
    })}
  </g>
)

export const color: Group = {
  id: 'warna',
  title: 'Teori warna',
  terms: [
    {
      name: 'Hue',
      meaning: 'Jenis warnanya: merah, kuning, hijau, biru, dan seterusnya.',
      example: 'Geser hue-nya sedikit ke arah hijau.',
      picture: picture(
        ...Array.from({ length: 12 }, (_, i) => swatch(16 + i * 19, 48, 18, 56, `hsl(${i * 30} 75% 52%)`)),
        label(28, 126, '0°'),
        label(130, 126, '180°'),
        label(232, 126, '330°'),
      ),
      detail: {
        why: 'Hue dinyatakan sebagai sudut di roda warna, dari 0 sampai 360 derajat. Mengubah sudutnya mengganti warna tanpa mengubah terang dan pekatnya.',
        when: 'Saat membuat beberapa warna yang terasa sekeluarga.',
        avoid: 'Memakai terlalu banyak hue di satu layar.',
        source: 'https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/hue',
      },
    },
    {
      name: 'Tint',
      meaning: 'Warna yang dicampur putih, jadi lebih muda.',
      example: 'Pakai tint biru untuk latar info.',
      picture: picture(
        ...[45, 58, 71, 84, 94].map((lightness, i) => swatch(20 + i * 45, 50, 40, 56, `hsl(215 80% ${lightness}%)`)),
        label(40, 128, 'asli'),
        label(220, 128, '+ putih'),
      ),
      detail: {
        why: 'Hue-nya tetap sama, jadi warnanya masih terasa sekeluarga walaupun jauh lebih lembut.',
        when: 'Untuk latar pesan, hover, dan baris tabel yang dipilih.',
        avoid: 'Menaruh teks putih di atasnya. Kontrasnya tidak cukup.',
        source: 'https://ixdf.org/literature/topics/color-theory',
      },
    },
    {
      name: 'Shade',
      meaning: 'Warna yang dicampur hitam, jadi lebih tua.',
      example: 'Pakai shade biru untuk tombol saat ditekan.',
      picture: picture(
        ...[50, 40, 30, 20, 11].map((lightness, i) => swatch(20 + i * 45, 50, 40, 56, `hsl(215 80% ${lightness}%)`)),
        label(40, 128, 'asli'),
        label(218, 128, '+ hitam'),
      ),
      detail: {
        why: 'Versi gelap dari warna yang sama memberi kontras tanpa menambah warna baru.',
        when: 'Untuk teks di atas tint, garis tepi, dan keadaan hover atau ditekan.',
        avoid: 'Hanya memakai hitam murni untuk semua teks berwarna. Shade sering terasa lebih menyatu.',
        source: 'https://ixdf.org/literature/topics/color-theory',
      },
    },
    {
      name: 'Monochromatic',
      meaning: 'Skema dari satu hue dengan berbagai tingkat terang dan gelap.',
      example: 'Buat versi monochromatic dari biru ini.',
      picture: picture(
        swatch(30, 20, 200, 120, 'hsl(265 60% 94%)'),
        swatch(44, 34, 80, 92, 'hsl(265 55% 30%)'),
        swatch(136, 34, 80, 40, 'hsl(265 60% 55%)'),
        swatch(136, 86, 80, 40, 'hsl(265 60% 76%)'),
      ),
      detail: {
        why: 'Hanya ada satu hue, jadi hasilnya tenang dan sulit salah.',
        when: 'Untuk desain minimal, atau aplikasi yang isinya harus lebih menonjol daripada tampilannya.',
        avoid: 'Tingkat terang yang terlalu berdekatan. Tombol dan latarnya jadi sulit dibedakan.',
        source: 'https://ixdf.org/literature/topics/color-harmony',
      },
    },
    {
      name: 'Analogous',
      meaning: 'Skema dari beberapa warna yang bersebelahan di roda warna.',
      example: 'Coba skema analogous: kuning, jingga, merah.',
      picture: picture(wheel([0, 30, 60])),
      detail: {
        why: 'Warna yang bertetangga berbagi unsur yang sama, jadi terasa rukun.',
        when: 'Untuk suasana yang lembut dan menyatu, misalnya nuansa senja.',
        avoid: 'Berharap tombol utama menonjol di sini. Perlu satu warna yang lebih kontras.',
        source: 'https://ixdf.org/literature/topics/color-theory',
      },
    },
    {
      name: 'Complementary',
      meaning: 'Dua warna yang berseberangan di roda warna.',
      example: 'Pakai warna complementary untuk CTA.',
      picture: picture(wheel([30, 210]), line('M157 33L103 127', 'dashed')),
      detail: {
        why: 'Bedanya paling besar, jadi keduanya saling menonjolkan.',
        when: 'Untuk satu titik yang harus menarik perhatian, misalnya tombol utama.',
        avoid: 'Memakai keduanya sama banyak, atau sebagai teks di atas latar. Mata cepat lelah.',
        source: 'https://ixdf.org/literature/topics/complementary-colors',
      },
    },
    {
      name: 'Color temperature',
      meaning: 'Kesan hangat atau dingin dari sebuah warna.',
      example: 'Hangatkan color temperature halaman ini.',
      picture: picture(
        ...['#d64533', '#ee8434', '#f2c14e'].map((fill, i) => swatch(20 + i * 36, 46, 32, 60, fill)),
        ...['#3fa796', '#3a7ca5', '#4f5d9e'].map((fill, i) => swatch(136 + i * 36, 46, 32, 60, fill)),
        label(72, 128, 'hangat'),
        label(188, 128, 'dingin'),
      ),
      detail: {
        why: 'Merah dan jingga terasa hangat, biru dan hijau terasa dingin. Kesan itu ikut membawa pesan merek. Abu-abu pun bisa dibuat hangat atau dingin.',
        when: 'Saat memilih warna utama dan warna netral pendampingnya.',
        avoid: 'Mencampur abu-abu hangat dan dingin tanpa sengaja. Halaman terasa kurang rapi.',
        source: 'https://ixdf.org/literature/topics/color-theory',
      },
    },
    {
      name: 'Aturan 60-30-10',
      meaning: 'Pembagian warna: 60% dominan, 30% pendamping, 10% aksen.',
      example: 'Terapkan aturan 60-30-10 di halaman ini.',
      picture: picture(
        swatch(20, 40, 130, 70, '#e9ecef'),
        swatch(154, 40, 64, 70, '#33475b'),
        swatch(222, 40, 20, 70, '#ff7a45'),
        label(85, 130, '60%'),
        label(186, 130, '30%'),
        label(232, 130, '10%'),
      ),
      detail: {
        why: 'Pembagian ini menjaga keseimbangan. Aksen yang sedikit justru lebih terlihat.',
        when: 'Sebagai titik awal saat membagi warna di layar.',
        avoid: 'Mengukurnya sampai persis. Terapkan dulu, lalu sesuaikan dengan hal yang ingin ditonjolkan.',
        source: 'https://www.nngroup.com/articles/color-enhance-design/',
      },
    },
  ],
}
