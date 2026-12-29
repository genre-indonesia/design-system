# Memasang di situs provinsi

## Sebelum mulai

Komputer Anda perlu Node.js 20 atau yang lebih baru dan Git. Situsnya sendiri boleh dibuat dengan apa saja: HTML biasa, Next.js, WordPress, atau yang lain. Yang disalin hanya berkas CSS, JavaScript, huruf, dan gambar.

Pilih folder yang isinya tampil di alamat situs. Di Next.js, Astro, dan Vite folder itu biasanya `public`, jadi berkasnya disalin ke `public/genre` dan bisa dibuka lewat `/genre/...`.

```bash
npx github:genre-indonesia/design-system public/genre
```

Commit folder `public/genre` ke repositori situs. Situs provinsi menyajikan berkasnya sendiri, sehingga tampilannya tetap utuh walaupun GitHub atau genre.id sedang tidak bisa dibuka.

## HTML biasa

1. Salin [templat/beranda.html](../templat/beranda.html) dan [templat/halaman-baca.html](../templat/halaman-baca.html) ke proyek Anda.
2. Ganti semua `../dist/` menjadi `/genre/`.
3. Isi semua teks yang berada di dalam kurung siku.

## Next.js

Muat gayanya di layout halaman publik. Halaman admin yang memakai gaya lain tidak perlu memuatnya.

```tsx
// app/(situs)/layout.tsx
import { GerakGenre } from '@/components/gerak-genre';

export default function LayoutSitus({ children }: { children: React.ReactNode }) {
  return (
    <>
      <link rel="stylesheet" href="/genre/genre.css" precedence="default" />
      <div className="lg" data-motion="full">
        {children}
        <GerakGenre />
      </div>
    </>
  );
}
```

Komponen `GerakGenre` ada di [panduan-agen.md](panduan-agen.md#nextjs-dan-react). Komponen itu diperlukan karena Next.js mengganti halaman tanpa memuat ulang, jadi gerakan harus dilepas dan dipasang lagi.

Kalau `genre.css` diimpor lewat bundler, salin sistem desain ke folder di luar `public`, misalnya `src/genre`, lalu tulis `import '../genre/genre.css'`.

## Tailwind CSS 4

`tailwind.css` berisi warna, sudut, dan kurva gerak sebagai tema Tailwind:

```css
@import "tailwindcss";
@import "../genre/tailwind.css";
```

Kelas seperti `bg-genre-navy`, `text-genre-quiet`, dan `rounded-genre` langsung bisa dipakai. Pakai kelas itu untuk tata letak khusus provinsi. Tombol, kartu, navigasi, dan footer tetap memakai kelas dari `genre.css`.

Jika Anda hanya memerlukan nilainya, muat `token.css` dan pakai variabel seperti `var(--genre-accent)`.

## WordPress

Salin sistem desain ke folder tema anak:

```bash
npx github:genre-indonesia/design-system wp-content/themes/[tema-anak]/genre
```

Muat berkasnya dari `functions.php`:

```php
add_action( 'wp_enqueue_scripts', function () {
    $folder = get_stylesheet_directory_uri() . '/genre';
    $versi  = '1.0.0';
    wp_enqueue_style( 'genre', $folder . '/genre.css', array(), $versi );
    wp_enqueue_script_module( 'genre', $folder . '/genre-otomatis.js', array(), $versi );
} );
```

`wp_enqueue_script_module` tersedia sejak WordPress 6.5. Naikkan nilai `$versi` setiap kali menyinkronkan, supaya peramban pengunjung mengambil berkas yang baru.

Bungkus isi tema dengan `<div class="lg" data-motion="full">` di `header.php` dan tutup di `footer.php`. Isi artikel dari `the_content()` dimasukkan ke dalam `<div class="lg-prose">`.

## Sinkronisasi otomatis

1. Salin [templat/sinkron-genre.yml](../templat/sinkron-genre.yml) ke `.github/workflows/sinkron-genre.yml`.
2. Jika foldernya selain `public/genre`, ubah nilai `FOLDER` di berkas itu.
3. Di repositori situs, buka Settings, Actions, General, lalu aktifkan "Allow GitHub Actions to create and approve pull requests".

Alur itu berjalan setiap Senin pagi. Jika ada versi baru, sebuah pull request akan terbuka. Periksa tampilannya sebelum digabung.

## Periksa sebelum terbit

- Logo di bilah navigasi adalah logo Genre Indonesia dan nama provinsinya benar.
- Tidak ada lagi teks di dalam kurung siku.
- Halaman bisa dipakai di ponsel selebar 390px tanpa geseran ke samping.
- Semua tautan dan tombol bisa dicapai dengan tombol Tab.
- Foto berformat WebP, dan orang di dalamnya sudah memberi izin.
- Angka dan kutipan punya sumber.
- `npx github:genre-indonesia/design-system public/genre --cek` menampilkan "Sudah sama".

## Jika ada masalah

| Gejala | Penyebab yang perlu diperiksa |
| --- | --- |
| Halaman tidak bergaya sama sekali | Alamat `genre.css` salah, atau isi halaman belum dibungkus elemen berkelas `lg` |
| Huruf atau logo tidak muncul | Hanya sebagian folder yang disalin. Jalankan lagi perintah sinkronisasi. |
| Gaya tema lama menimpa tombol atau judul | Hapus gaya lama untuk `a`, `h1`, dan `button`, atau batasi hanya di luar `.lg` |
| Kartu tidak bergeser dan angka tidak berhitung | `genre-otomatis.js` belum dimuat, atau perangkat memakai pengaturan "kurangi gerakan" |
| Situs masih menampilkan versi lama setelah sinkronisasi | Kosongkan cache CDN atau plugin cache |
