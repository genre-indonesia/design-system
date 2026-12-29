<p align="center"><img src="logo/genre-indonesia.png" alt="Lambang Genre Indonesia" width="180"></p>

# Design System

Panduan merek dan sistem desain web Genre Indonesia. Isinya logo, warna, huruf, tombol, komponen, dan cara menulis yang dipakai [genre.id](https://genre.id). Situs Forum Genre di setiap provinsi menyalin berkas yang sama dari sini, sehingga pengunjung yang berpindah dari situs pusat ke situs daerah tetap merasa berada di tempat yang sama.

Versi yang bisa dilihat langsung ada di [genre.id/design-system](https://genre.id/design-system).

![Halaman pembuka Design System](docs/gambar/pembuka.webp)

## Pasang di situs provinsi

Jalankan perintah ini di folder proyek situs Anda. Komputer Anda perlu Git dan Node.js 20 atau yang lebih baru.

```bash
npx github:genre-indonesia/design-system public/genre
```

Perintah itu menyalin CSS, skrip gerak, huruf, logo, dan panduan untuk agen ke `public/genre`. Setelah itu, muat berkasnya di halaman dan bungkus seluruh isi dengan elemen berkelas `lg`:

```html
<link rel="stylesheet" href="/genre/genre.css">
<script type="module" src="/genre/genre-otomatis.js"></script>

<div class="lg" data-motion="full">
  <a class="lg-button glass glass-tint" href="/tentang">Kenali Genre</a>
</div>
```

Cara pasang untuk Next.js, Tailwind, dan WordPress ada di [docs/situs-provinsi.md](docs/situs-provinsi.md). Kalau situsnya baru mau dibuat, mulai saja dari [contoh beranda](templat/beranda.html) dan [contoh halaman baca](templat/halaman-baca.html).

## Tetap sama dengan pusat

Jika ada versi baru, jalankan lagi perintah yang sama. Berkas lama diganti, dan berkas yang sudah tidak dipakai dihapus. Untuk memeriksa tanpa mengubah apa pun, tambahkan `--cek`:

```bash
npx github:genre-indonesia/design-system public/genre --cek
```

Pembaruan juga bisa berjalan sendiri. Salin [templat/sinkron-genre.yml](templat/sinkron-genre.yml) ke `.github/workflows/` di repositori provinsi. Setiap Senin pagi alur itu mengambil versi terbaru dan membuka pull request jika ada yang berubah.

Jangan menyunting berkas di `public/genre`, karena perubahannya hilang pada sinkronisasi berikutnya. Kalau ada yang perlu diperbaiki, buka issue atau pull request di repositori ini supaya semua provinsi ikut mendapatkannya.

## Bekerja dengan agen

Repositori ini menyediakan petunjuk untuk Claude Code, Codex, Cursor, dan agen lain yang membaca `AGENTS.md`.

Di proyek situs provinsi, panduan ringkasnya sudah ikut tersalin sebagai `PANDUAN-AGEN.md`. Tambahkan baris berikut ke `AGENTS.md` proyek itu:

```text
Baca public/genre/PANDUAN-AGEN.md sebelum mengubah tampilan.
```

Claude Code membaca `CLAUDE.md`. Isi berkas itu cukup satu baris, `@AGENTS.md`, supaya petunjuknya tidak perlu ditulis dua kali.

Setelah itu Anda bisa meminta agen dengan kalimat biasa, misalnya:

```text
Buat halaman Program untuk Forum Genre Jawa Barat. Ikuti public/genre/PANDUAN-AGEN.md,
pakai komponen yang sudah ada, dan jangan menambah warna atau huruf baru.
Bagian yang datanya belum ada beri tanda [ISI].
```

Untuk agen yang mengubah repositori ini sendiri, aturannya ada di [AGENTS.md](AGENTS.md).

## Isi sistem desain

### Warna

Halaman didominasi putih dan abu-abu. Merah menandai tindakan utama, sedangkan biru tua dipakai untuk pembuka, penghargaan, dan kartu penutup.

![Contoh warna](docs/gambar/warna.webp)

| Nama | Variabel | Nilai | Dipakai untuk |
| --- | --- | --- | --- |
| Merah Genre | `--accent`, `--link` | `#b80000` | Tombol utama, tautan, garis progres baca |
| Biru Tua Genre | `--navy` | `#0c2237` | Pembuka, penghargaan, kartu penutup |
| Tinta | `--ink` | `#1d1d1f` | Judul dan isi |
| Abu-abu teks | `--quiet` | `#636369` | Tanggal, ringkasan, keterangan |
| Putih | `--paper` | `#ffffff` | Latar halaman |
| Abu-abu lembut | `--soft` | `#f5f5f7` | Latar bagian, kartu, footer |
| Garis | `--rule` | `#d9d9de` | Garis pemisah |
| Biru pucat | `--pale` | `#c9d5e3` | Paragraf di atas biru tua |

### Huruf

Perangkat Apple menampilkan San Francisco dan perangkat lain menampilkan Inter. Judul bagian memakai tebal 650 dengan jarak huruf rapat, isi halaman 17px, dan isi artikel 19px.

![Contoh huruf](docs/gambar/huruf.webp)

### Tombol

Satu layar cukup punya satu tombol merah. Tindakan kedua memakai kaca bening atau tautan biasa.

![Contoh tombol](docs/gambar/tombol.webp)

### Komponen

Navigasi, kartu cerita, kartu bidang, kutipan, angka, pencarian, formulir, sampul modul, kartu penutup, dan footer. Kode setiap komponen ada di [docs/komponen.md](docs/komponen.md).

![Contoh komponen](docs/gambar/komponen.webp)

### Contoh halaman

![Contoh beranda situs provinsi](docs/gambar/beranda.webp)

## Yang sama dan yang boleh berbeda

| Sama di semua situs | Diisi oleh provinsi |
| --- | --- |
| Logo Genre Indonesia di bilah navigasi | Nama forum di sebelah logo |
| Warna, huruf, ukuran judul, dan jarak | Judul, isi, program, dan angka provinsi |
| Bentuk tombol, kartu, navigasi, dan footer | Isi menu, kontak, alamat, dan media sosial |
| Gerakan dan aturan aksesibilitas | Foto kegiatan dan urutan bagian |

Aturan logo, nama, foto, dan cara menulis ada di [docs/merek.md](docs/merek.md).

## Isi folder

| Folder | Isi |
| --- | --- |
| `dist/` | Berkas siap pakai yang disalin ke situs provinsi. Dibuat otomatis dari `src/`. |
| `src/` | Sumbernya: `token.json` untuk warna dan ukuran, `genre.css`, `genre.js`, huruf, dan logo |
| `docs/` | Aturan merek, kode komponen, dan cara pasang |
| `templat/` | Contoh halaman dan alur sinkronisasi untuk repositori provinsi |
| `logo/` | Logo ukuran besar untuk cetak dan media sosial |
| `index.html`, `situs/` | Halaman panduan |

Untuk melihat halaman panduan di komputer sendiri:

```bash
npx serve .
```

## Mengubah sistem desain

1. Ubah berkas di `src/` atau `docs/panduan-agen.md`.
2. Jalankan `npm run bangun`, lalu `npm run uji`.
3. Naikkan `version` di `package.json` dan catat perubahannya di [CATATAN-PERUBAHAN.md](CATATAN-PERUBAHAN.md).
4. Buka pull request.

Warna genre.id bisa diganti dari menu Tampilan di halaman admin. Setelah menggantinya, jalankan `npm run cek-situs`. Perintah itu membandingkan nilai di sini dengan nilai yang sedang tampil di genre.id.

## Logo dan lisensi

Logo adalah identitas Genre Indonesia. Pakai hanya untuk kegiatan dan situs Forum Genre atau PIK-R, sesuai aturan di [docs/merek.md](docs/merek.md).

Huruf Inter memakai lisensi SIL Open Font License 1.1, teksnya ada di [src/fonts/LISENSI-INTER.txt](src/fonts/LISENSI-INTER.txt). Peta titik di `indonesia-titik.svg` disusun dari batas provinsi karya Deny Herianto, Indonesia GeoJSON & TopoJSON Maps (38 Provinces), lisensi CC BY 4.0. Ikon pada contoh diambil dari [Lucide](https://lucide.dev), lisensi ISC.

Pertanyaan bisa dikirim ke [kontak@genre.id](mailto:kontak@genre.id).
