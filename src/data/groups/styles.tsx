/**
 * Visual style terms
 *
 * To add a term, copy an entry and change its fields (see Term and Detail in src/types.ts).
 * Picture helpers are documented in src/components/picture.tsx.
 */
import { box, dot, label, lines, picture } from '../../components/picture'
import type { Group } from '../../types'

export const styles: Group = {
  id: 'gaya',
  title: 'Gaya visual',
  terms: [
    {
      name: 'Flat design',
      meaning: 'Gaya datar tanpa bayangan, kilau, atau kesan tiga dimensi.',
      example: 'Ubah ikonnya ke flat design.',
      picture: picture(
        box(54, 40, 152, 80, 'mint', 0),
        dot(98, 80, 22, 'ink'),
        box(136, 62, 54, 12, 'ink', 0),
        box(136, 84, 36, 12, 'paper', 0),
      ),
      detail: {
        why: 'Tampilannya bersih dan ringan. Kelemahannya, tombol bisa terlihat seperti hiasan karena tidak ada petunjuk bahwa ia bisa ditekan.',
        when: 'Untuk ilustrasi, ikon, dan tampilan yang sederhana.',
        avoid: 'Menghapus semua petunjuk klik. Beri sedikit bayangan atau warna yang konsisten untuk tombol.',
        source: 'https://www.nngroup.com/articles/flat-design/',
      },
    },
    {
      name: 'Skeuomorphism',
      meaning: 'Gaya yang meniru benda nyata, misalnya aplikasi catatan yang mirip kertas.',
      example: 'Buat kalkulatornya bergaya skeuomorphism.',
      picture: (
        <div className="live">
          <div className="skeuo">
            <i />
          </div>
          <span>Kenop seperti di radio</span>
        </div>
      ),
      detail: {
        why: 'Orang langsung tahu cara memakainya karena sudah mengenal benda aslinya. Ini membantu saat layar sentuh masih baru.',
        when: 'Saat memperkenalkan hal yang asing lewat benda yang sudah dikenal.',
        avoid: 'Hiasan yang tidak berfungsi, misalnya jahitan kulit di tepi layar.',
        source: 'https://www.nngroup.com/articles/skeuomorphism/',
      },
    },
    {
      name: 'Neumorphism',
      meaning: 'Gaya lembut yang membuat elemen tampak timbul dari latarnya.',
      example: 'Coba neumorphism untuk pemutar musik.',
      picture: (
        <div className="live neu">
          <div>▶</div>
        </div>
      ),
      detail: {
        why: 'Efeknya dari dua bayangan, terang di satu sisi dan gelap di sisi lain, dengan warna elemen sama seperti latarnya.',
        when: 'Sebagai aksen di sedikit elemen besar.',
        avoid: 'Memakainya untuk semua tombol. Kontrasnya rendah, jadi batas tombol sulit dilihat.',
        source: 'https://css-tricks.com/neumorphism-and-css/',
      },
    },
    {
      name: 'Glassmorphism',
      meaning: 'Gaya kaca buram: tembus pandang dengan latar yang dikaburkan.',
      example: 'Pakai glassmorphism di kartu cuaca.',
      picture: (
        <div className="live glass">
          <div>Kaca buram</div>
        </div>
      ),
      detail: {
        why: 'Latar yang samar menunjukkan bahwa ada lapisan di belakang, sehingga timbul kesan kedalaman.',
        when: 'Untuk lapisan di atas foto atau gradasi, misalnya panel kontrol.',
        avoid: 'Teks di atas latar yang ramai. Tambah keburaman sampai teksnya mudah dibaca.',
        source: 'https://www.nngroup.com/articles/glassmorphism/',
      },
    },
    {
      name: 'Material Design',
      meaning: 'Bahasa desain buatan Google, dipakai luas di Android.',
      example: 'Ikuti Material Design untuk versi Android.',
      picture: picture(
        box(76, 8, 108, 144, 'paper', 12),
        box(76, 8, 108, 30, 'ink', 12),
        label(130, 28, 'Kotak masuk', 'onInk'),
        ...[0, 1, 2].flatMap((i) => [dot(94, 58 + i * 28, 8, 'soft'), lines(110, 52 + i * 28, 62, 2)]),
        box(144, 114, 30, 30, 'mint', 9),
        label(159, 134, '+', 'onMint', 'middle', { fontSize: '16px' }),
      ),
      detail: {
        why: 'Google merilisnya pada tahun 2014. Panduan dan komponennya lengkap, jadi tim tidak mulai dari nol dan pengguna Android merasa akrab.',
        when: 'Untuk aplikasi Android, atau saat butuh sistem yang sudah matang.',
        avoid: 'Memakainya mentah-mentah di iPhone. Kebiasaan penggunanya berbeda.',
        source: 'https://en.wikipedia.org/wiki/Material_Design',
      },
    },
  ],
}
