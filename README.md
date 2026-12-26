# Kamus UI/UX bergambar

Kamus 301 istilah UI/UX dalam 20 kelompok, untuk pemula dan calon desainer, dalam bahasa Indonesia. Setiap istilah punya gambar atau contoh yang bisa dicoba, arti singkat, dan contoh kalimat permintaan. Sebanyak 244 istilah juga punya lipatan "Pelajari lebih dalam": kenapa, kapan dipakai, apa yang dihindari, dan tautan sumbernya.

Dibuat dengan React, TypeScript, dan Vite. Tidak ada backend: hasil build hanya file statis.

## Menjalankan

Butuh Node.js dan pnpm.

| Perintah | Fungsi |
|---|---|
| `pnpm install` | Memasang dependensi |
| `pnpm dev` | Menjalankan server lokal, perubahan kode langsung terlihat |
| `pnpm lint` | Memeriksa kesalahan umum di kode |
| `pnpm build` | Memeriksa tipe, lalu membuat `dist/` |
| `pnpm preview` | Melihat hasil build |

## Susunan

```text
src/
  App.tsx              urutan halaman dan pencarian
  types.ts             bentuk data (Term, Detail, Group, Phrase, Part)
  index.css            warna dan semua gaya
  data/
    groups/            istilah, satu file per kelompok
    phrases.ts         bahasa sehari-hari ke istilah desain
    parts.ts           bagian halaman contoh di atas
  components/
    picture.tsx        fungsi gambar SVG: box, dot, label, line, lines
    demos/             contoh yang bisa dicoba
.github/workflows/deploy.yml   terbit otomatis ke GitHub Pages
```

## Menambah istilah

Buka file kelompoknya di `src/data/groups/`, lalu tambahkan satu entri:

```tsx
{
  name: 'Nama istilah',
  meaning: 'Arti dalam satu kalimat.',
  example: 'Contoh kalimat permintaan.',
  picture: picture(box(40, 40, 180, 80, 'mint'), label(130, 84, 'teks', 'onMint')),
  detail: {
    why: 'Kenapa istilah ini penting.',
    when: 'Kapan dipakai.',
    avoid: 'Kesalahan yang umum.',
    source: 'https://alamat-halaman-rujukan',
  },
},
```

`detail` boleh dikosongkan. Kalau diisi, `source` harus halaman yang benar-benar membahas istilah itu.

Kanvas gambar berukuran 260 x 160, dengan titik (0, 0) di kiri atas.

## Terbit ke GitHub Pages

1. Di repositori GitHub, buka **Settings > Pages**, lalu ubah **Source** menjadi **GitHub Actions**. Cukup sekali.
2. Setiap push ke branch `main` menjalankan lint dan build, lalu menerbitkan `dist/`.
3. Alamatnya `https://USERNAME.github.io/NAMA-REPO/`.
