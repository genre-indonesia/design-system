# Panduan agen: tampilan situs Forum Genre

Berkas ini disalin dari repositori [genre-indonesia/design-system](https://github.com/genre-indonesia/design-system). Baca sebelum membuat atau mengubah tampilan. Situs ini harus terlihat sama dengan genre.id.

## Aturan wajib

1. Pakai kelas dari `genre.css`. Jangan membuat gaya tombol, kartu, navigasi, atau footer sendiri.
2. Jangan menyunting berkas di folder ini. Perubahan akan tertimpa saat sinkronisasi.
3. Semua isi halaman berada di dalam `<div class="lg" data-motion="full">`.
4. Jangan menulis kode warna langsung. Pakai variabel seperti `var(--accent)`. Jangan menambah warna, huruf, atau mode gelap.
5. Satu layar cukup punya satu tombol merah (`glass-tint`).
6. Kaca (`glass`) hanya untuk tombol, bilah navigasi, kotak pencarian, dan lembar teks di atas foto. Kartu isi memakai latar polos tanpa garis tepi dan tanpa bayangan.
7. Logo dipakai utuh dari `logo/genre-indonesia.webp`. Jangan digambar ulang, diwarnai, atau dipotong. Nama provinsi ditulis sebagai teks di sebelahnya.
8. Jangan mengarang angka, kutipan, nama orang, atau program. Jika datanya belum ada, tulis `[ISI]` dan sebutkan di laporan akhir.
9. Jangan memakai foto buatan AI untuk menggambarkan kegiatan atau peserta.
10. Peta titik Indonesia adalah tampilan khusus Genre Satu Data (gendata.genre.id). Jangan memakainya di situs provinsi.

Jika kebutuhan halaman tidak bisa dipenuhi komponen yang ada, susun dari kelas tata letak di bawah. Setelah itu sampaikan kepada pemilik situs bahwa komponen itu sebaiknya diusulkan ke repositori pusat.

## Kerangka halaman

```html
<div class="lg" data-motion="full">
  <a href="#isi" class="skip-link">Lewati ke konten utama</a>
  <header class="lg-nav">...</header>
  <nav class="lg-tabs">...</nav>
  <main id="isi">
    <section class="lg-section"><div class="lg-wrap">...</div></section>
    <section class="lg-section lg-soft"><div class="lg-wrap">...</div></section>
  </main>
  <footer class="lg-foot">...</footer>
</div>
```

Latar bagian berselang-seling antara putih dan `lg-soft`. Beranda dibuka dengan `lg-hero` dan ditutup dengan `lg-closing`. Halaman lain dibuka dengan `lg-title`.

Kode lengkap navigasi, bilah tab, dan footer ada di [templat/beranda.html](https://github.com/genre-indonesia/design-system/blob/main/templat/beranda.html).

## Kelas yang tersedia

| Kebutuhan | Kelas |
| --- | --- |
| Lebar isi, bagian, latar | `lg-wrap`, `lg-section`, `lg-soft`, `lg-navy` |
| Judul bagian dengan tautan | `lg-head`, `lg-more` |
| Tombol utama | `lg-button glass glass-tint` |
| Tombol biasa di latar terang | `lg-button glass` |
| Tombol kedua di atas foto atau biru tua | `lg-button glass glass-clear` |
| Tombol bulat berikon | `lg-round glass` ditambah `aria-label` |
| Kelompok tombol | `lg-actions` |
| Pembuka beranda | `lg-hero`, `lg-stage`, `lg-hero-top`, `lg-hero-foot` |
| Pernyataan besar | `lg-mission`, `lg-lit` |
| Judul halaman dalam | `lg-title` |
| Kartu cerita | `lg-grid`, `lg-story lg-story-card`, `lg-photo`, `lg-story-text`, `lg-meta`, `lg-summary` |
| Cerita utama | `lg-mosaic`, `lg-story lg-story-lead`, `glass glass-dark` pada teksnya |
| Daftar ringkas | `lg-news`, `lg-news-list`, `lg-story lg-story-row` |
| Kartu bidang yang bergeser | `lg-slide`, `lg-pin`, `lg-track`, `lg-area`, `lg-area-text` |
| Angka | `lg-figures`, `lg-giant`, `lg-figure`, `gb-count` |
| Kutipan | `lg-quote`, `lg-by` |
| Sampul modul | `lg-library`, `lg-book`, `lg-book-cover` |
| Penghargaan | `lg-navy`, `lg-awards`, `lg-award` |
| Pencarian dan saringan | `lg-search glass`, `lg-chips` |
| Formulir | `lg-form`, `lg-field` |
| Halaman baca | `lg-progress`, `lg-entry-head`, `lg-byline`, `lg-cover`, `lg-prose` |
| Kartu penutup | `lg-closing`, `lg-cta`, `lg-cta-text`, `lg-holo` |
| Muncul saat digulir | `gb-reveal` |

## Variabel

`--accent` merah, `--accent-ink` teks di atas merah, `--link` tautan, `--navy` biru tua, `--ink` teks, `--quiet` teks sekunder, `--paper` latar, `--soft` latar abu-abu, `--rule` garis, `--pale` paragraf di atas biru tua, `--round` sudut 30px, `--glide` dan `--spring` kurva gerak.

Jangan menulis teks merah di atas biru tua, karena kontrasnya hanya 2,3 banding 1.

## Cara menulis

- Tulis Genre Indonesia dan Forum Genre [Provinsi]. Ejaan GenRe dan GENRE INDONESIA juga boleh, jadi jangan mengganti teks yang sudah memakainya.
- Judul memakai huruf besar di awal kalimat saja. Judul bagian di beranda diakhiri titik, misalnya "Belajar dulu, lalu melangkah."
- Label tombol diawali kata kerja, misalnya "Kenali Genre" atau "Jelajahi program". Jangan menulis "Klik di sini".
- Pakai "kami" untuk organisasi dan "kita" jika remaja ikut di dalamnya.
- Angka memakai titik untuk ribuan (33.321). Tanggal ditulis lengkap (26 Desember 2026).
- Singkatan dijelaskan saat pertama muncul, misalnya Pusat Informasi Konseling Remaja (PIK-R).
- Hindari tanda pisah panjang, kata promosi, dan pola "bukan sekadar X".

## Aksesibilitas

- Setiap halaman punya satu `h1` dan urutan judul yang tidak melompat.
- Foto yang membawa informasi diberi `alt`. Foto hiasan memakai `alt=""`.
- Setiap kolom isian punya `label`. Pesan galat ditulis dengan teks dan dihubungkan lewat `aria-describedby`.
- Halaman aktif di menu diberi `aria-current="page"`. Jika halaman itu ada di dalam menu tarik, `summary`-nya diberi `data-active`.
- Bidang yang bisa ditekan paling kecil 44px.

## Next.js dan React

Muat `genre.css` dari layout publik. Panggil `pasang` di dalam komponen klien, lalu jalankan fungsi pembersihnya setiap kali halaman berganti:

```tsx
'use client';
import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

export function GerakGenre() {
  const halaman = usePathname();
  useEffect(() => {
    let lepas: (() => void) | undefined;
    let batal = false;
    const alamat = '/genre/genre.js';
    import(/* webpackIgnore: true */ /* turbopackIgnore: true */ alamat).then(({ pasang }) => {
      const root = document.querySelector('.lg');
      if (root && !batal) lepas = pasang(root);
    });
    return () => { batal = true; lepas?.(); };
  }, [halaman]);
  return null;
}
```

## Periksa sebelum selesai

1. Buka halaman pada lebar 390px dan 1440px. Tidak ada geseran ke samping.
2. Bandingkan dengan [genre.id/design-system](https://genre.id/design-system).
3. Jalankan `npx github:genre-indonesia/design-system <folder ini> --cek` dan pastikan hasilnya "Sudah sama".
4. Pastikan tidak ada kode warna di luar variabel pada berkas yang Anda ubah.
5. Laporkan semua bagian yang masih bertanda `[ISI]`.
