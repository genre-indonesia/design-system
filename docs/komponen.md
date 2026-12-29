# Komponen

Semua kode di bawah harus berada di dalam elemen berkelas `lg`. Tampilannya bisa dilihat di [genre.id/design-system](https://genre.id/design-system). Teks dalam kurung siku diganti dengan isi provinsi Anda.

Alamat gambar pada contoh memakai `/genre/`, yaitu folder hasil sinkronisasi ke `public/genre`.

- [Kerangka halaman](#kerangka-halaman)
- [Navigasi](#navigasi)
- [Tombol](#tombol)
- [Pembuka beranda](#pembuka-beranda)
- [Pernyataan](#pernyataan)
- [Judul bagian dan judul halaman](#judul-bagian-dan-judul-halaman)
- [Kartu cerita](#kartu-cerita)
- [Baris yang bergeser](#baris-yang-bergeser)
- [Kutipan](#kutipan)
- [Angka](#angka)
- [Modul](#modul)
- [Penghargaan](#penghargaan)
- [Pencarian, saringan, dan nomor halaman](#pencarian-saringan-dan-nomor-halaman)
- [Formulir](#formulir)
- [Halaman baca](#halaman-baca)
- [Kartu penutup](#kartu-penutup)
- [Footer](#footer)
- [Gerakan](#gerakan)

## Kerangka halaman

```html
<div class="lg" data-motion="full">
  <a href="#isi" class="skip-link">Lewati ke konten utama</a>
  <!-- navigasi -->
  <main id="isi">
    <section class="lg-section">
      <div class="lg-wrap">[Isi di latar putih]</div>
    </section>
    <section class="lg-section lg-soft">
      <div class="lg-wrap">[Isi di latar abu-abu]</div>
    </section>
  </main>
  <!-- footer -->
</div>
```

`lg-wrap` membatasi lebar isi sampai 1200px. `lg-section` memberi jarak atas dan bawah. Pakai `lg-soft` pada bagian yang berselang agar batas antarbagian terlihat tanpa garis.

## Navigasi

Bilah kaca di atas dipakai mulai lebar 821px. Di bawah itu, menu pindah ke bilah tab di tepi bawah layar.

```html
<header class="lg-nav"><div class="lg-bar">
  <i class="glass lg-bar-glass" aria-hidden="true"></i>
  <a class="lg-brand" href="/"><img src="/genre/logo/genre-indonesia.webp" alt="" width="30" height="34"><span>Forum Genre [Provinsi]</span></a>
  <nav class="lg-links" aria-label="Navigasi utama"><i class="lg-pip" aria-hidden="true"></i>
    <a href="/" aria-current="page">Home</a>
    <a href="/tentang">Tentang</a>
    <details class="lg-drop"><summary>Layanan</summary><div class="lg-drop-panel glass">
      <a href="/artikel">Artikel</a>
      <a href="/modul">Modul</a>
    </div></details>
  </nav>
</div></header>
```

`lg-pip` adalah latar yang bergeser mengikuti menu yang disorot. Halaman yang sedang dibuka diberi `aria-current="page"`. Jika halaman itu berada di dalam menu tarik, tambahkan `data-active` pada `summary`.

Bilah tab dan lembar menu untuk ponsel ada di [templat/beranda.html](../templat/beranda.html). Isi tab dibatasi empat, termasuk tombol Menu.

## Tombol

```html
<div class="lg-actions">
  <a class="lg-button glass glass-tint" href="/tentang">Kenali Genre</a>
  <a class="lg-button glass" href="/kontak">Kenali kami</a>
</div>

<a class="lg-more" href="/program">Semua program</a>
```

| Kelas | Dipakai saat |
| --- | --- |
| `glass-tint` | Tindakan utama, satu di setiap layar |
| `glass` saja | Tindakan biasa di atas latar terang |
| `glass-clear` | Tindakan kedua di atas foto atau biru tua |
| `lg-more` | Tautan ke daftar lengkap |

Tombol berikon wajib punya `aria-label`:

```html
<button type="button" class="lg-round glass" aria-label="Berikutnya">
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>
</button>
```

## Pembuka beranda

```html
<section class="lg-hero"><div class="lg-stage">
  <img src="[foto.webp]" alt="" width="1600" height="900" fetchpriority="high">
  <div class="lg-hero-top"><h1>Saatnya yang muda, yang berencana.</h1></div>
  <div class="lg-hero-foot">
    <p>Forum Genre [Provinsi] menemani remaja [Provinsi] merencanakan masa depan.</p>
    <div class="lg-actions">
      <a class="lg-button glass glass-tint" href="/tentang">Kenali Genre</a>
      <a class="lg-button glass glass-clear" href="/program">Jelajahi program</a>
    </div>
  </div>
</div></section>
```

Judul berada di atas foto dan tombol di bawah, jadi wajah di tengah foto tidak tertutup. Latar di belakang foto berwarna biru tua, sehingga teks tetap terbaca saat foto belum termuat.

Tambahkan kelas `lg-home` pada `main` di beranda supaya footer diberi jarak dari kartu penutup.

## Pernyataan

```html
<section class="lg-section lg-mission"><div class="lg-wrap">
  <h2 class="gb-reveal">Rumah bagi remaja yang merencanakan masa depan.</h2>
  <p class="lg-lit">[Dua atau tiga kalimat tentang forum.]</p>
</div></section>
```

Kata pada `lg-lit` menyala satu per satu saat halaman digulir. Pakai sekali saja di beranda.

## Judul bagian dan judul halaman

```html
<div class="lg-head">
  <h2>Cerita dan inspirasi terbaru.</h2>
  <a class="lg-more" href="/artikel">Semua artikel</a>
</div>
```

Halaman selain beranda dibuka dengan `lg-title`:

```html
<header class="lg-title"><div class="lg-wrap">
  <h1>Tentang kita</h1>
  <p>[Pengantar satu atau dua kalimat.]</p>
</div></header>
```

## Kartu cerita

```html
<div class="lg-grid">
  <article class="lg-story lg-story-card gb-reveal"><a href="/artikel/[alamat]">
    <span class="lg-photo"><img src="[foto.webp]" alt="" width="960" height="640" loading="lazy"></span>
    <span class="lg-story-text">
      <span class="lg-meta"><span>Kegiatan</span><time datetime="2026-12-26">26 Desember 2026</time></span>
      <h3>[Judul artikel]</h3>
      <span class="lg-summary">[Ringkasan]</span>
    </span>
  </a></article>
</div>
```

Jika belum ada foto, ganti `img` dengan `<span class="lg-photo-empty">[Judul]</span>`.

Kartu yang sama bisa disusun dengan dua cara lain.

`lg-mosaic` menampilkan satu cerita utama dengan teks di atas foto, diikuti dua kartu:

```html
<div class="lg-mosaic">
  <article class="lg-story lg-story-lead"><a href="/impact/[alamat]">
    <span class="lg-photo"><img src="[foto.webp]" alt="" width="960" height="640" loading="lazy"></span>
    <span class="lg-story-text glass glass-dark">
      <span class="lg-meta"><span>Impact</span><time datetime="2026-12-26">26 Desember 2026</time></span>
      <h3>[Judul laporan]</h3>
    </span>
  </a></article>
  <!-- dua lg-story-card -->
</div>
```

`lg-news` menampilkan satu kartu besar dan daftar ringkas di sebelahnya:

```html
<div class="lg-news">
  <!-- satu lg-story-card -->
  <div class="lg-news-list">
    <article class="lg-story lg-story-row"><a href="/artikel/[alamat]">
      <span class="lg-photo"><img src="[foto.webp]" alt="" width="960" height="640" loading="lazy"></span>
      <span class="lg-story-text">
        <span class="lg-meta"><span>Opini</span><time datetime="2026-12-20">20 Desember 2026</time></span>
        <h3>[Judul artikel]</h3>
      </span>
    </a></article>
  </div>
</div>
```

## Baris yang bergeser

Bagian ini tertahan di layar dan kartunya bergeser ke samping mengikuti guliran halaman. Jika layarnya terlalu pendek atau gerakan dikurangi, kartu digeser dengan jari atau tombol panah.

```html
<section class="lg-section lg-soft lg-slide"><div class="lg-pin">
  <div class="lg-wrap"><div class="lg-head"><h2>Ruang untuk tumbuh bersama.</h2></div></div>
  <ul class="lg-track">
    <li class="lg-area">
      <img src="[foto.webp]" alt="" width="960" height="1200" loading="lazy">
      <div class="lg-area-text"><h3><a href="/program/kesehatan">Kesehatan</a></h3><p>[Penjelasan singkat]</p></div>
    </li>
  </ul>
</div></section>
```

Foto pada `lg-area` boleh dihilangkan. Tanpa foto, kartu memakai latar biru tua.

## Kutipan

```html
<figure class="lg-quote">
  <blockquote>[Kutipan persis seperti yang disampaikan.]</blockquote>
  <figcaption class="lg-by">
    <img src="[foto.webp]" alt="" width="56" height="56" loading="lazy">
    <p><strong>[Nama lengkap]</strong><br>[Jabatan atau asal PIK-R]</p>
  </figcaption>
</figure>
```

Tanda petik ditambahkan otomatis oleh CSS, jadi jangan mengetiknya lagi. Beberapa kutipan bisa dimasukkan ke dalam `lg-track` seperti pada baris yang bergeser.

## Angka

```html
<section class="lg-section lg-figures"><div class="lg-wrap">
  <p class="lg-giant gb-count">[0]</p>
  <p class="lg-giant-label">Anggota aktif</p>
  <dl>
    <div class="lg-figure"><dt>Forum Genre Kabupaten/Kota</dt><dd class="gb-count">[0]</dd></div>
    <div class="lg-figure"><dt>Pusat Informasi Konseling Remaja (PIK-R)</dt><dd class="gb-count">[0]</dd></div>
  </dl>
</div></section>
```

`gb-count` membuat angka berhitung naik saat terlihat. Tulis angka akhirnya langsung di HTML, supaya tetap terbaca ketika JavaScript tidak berjalan.

## Modul

```html
<div class="lg-library">
  <a class="lg-book" href="/modul/[alamat]">
    <span class="lg-book-cover"><img src="[sampul.webp]" alt="" width="500" height="700" loading="lazy"></span>
    <strong>[Judul modul]</strong>
  </a>
</div>
```

Untuk rak yang bergeser di beranda, ganti `lg-library` dengan `lg-track lg-shelf` di dalam `lg-slide`.

## Penghargaan

```html
<section class="lg-section lg-navy"><div class="lg-wrap">
  <div class="lg-head"><h2>Penghargaan dan kemitraan.</h2></div>
  <ul class="lg-awards">
    <li class="lg-award">
      <img src="[logo.webp]" alt="" width="200" height="200" loading="lazy">
      <h3>[Nama penghargaan dan tahun]</h3>
      <p>[Kategori atau peringkat]</p>
    </li>
  </ul>
</div></section>
```

## Pencarian, saringan, dan nomor halaman

```html
<form class="lg-search glass" role="search" action="/artikel">
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
  <label class="sr-only" for="cari">Cari artikel</label>
  <input id="cari" type="search" name="q" placeholder="Cari artikel">
  <button type="submit" class="lg-button glass glass-tint">Cari</button>
</form>

<nav class="lg-chips" aria-label="Saring kategori">
  <a href="/artikel" aria-current="page">Semua <span>[24]</span></a>
  <a href="/artikel?kategori=opini">Opini <span>[9]</span></a>
</nav>

<p class="lg-found" role="status">[24] artikel</p>

<nav class="lg-pages" aria-label="Halaman">
  <span></span>
  <span aria-current="page">Halaman 1</span>
  <a class="lg-round glass" rel="next" href="/artikel?page=2" aria-label="Halaman berikutnya">
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>
  </a>
</nav>
```

Jika pencarian tidak menemukan apa pun:

```html
<div class="lg-empty">
  <h2>Belum ada hasil.</h2>
  <p>Coba kata kunci lain, atau lihat semuanya.</p>
  <a class="lg-button glass" href="/artikel">Semua artikel</a>
</div>
```

## Formulir

```html
<form class="lg-form" method="post" action="[alamat pengiriman]">
  <label class="lg-field">Nama lengkap<input type="text" name="nama" autocomplete="name" required></label>
  <label class="lg-field">Email
    <input type="email" name="email" autocomplete="email" aria-invalid="true" aria-describedby="galat-email">
    <span id="galat-email" role="alert">Alamat email belum lengkap. Contoh: nama@contoh.id</span>
  </label>
  <label class="lg-field">Pesan
    <textarea name="pesan" aria-describedby="bantu-pesan"></textarea>
    <small id="bantu-pesan">Paling banyak 500 karakter.</small>
  </label>
  <button type="submit" class="lg-button glass glass-tint">Kirim pesan</button>
</form>
```

`aria-invalid` dan pesan galat hanya ditambahkan setelah isian diperiksa.

## Halaman baca

Contoh lengkapnya ada di [templat/halaman-baca.html](../templat/halaman-baca.html).

```html
<i class="lg-progress" aria-hidden="true"></i>
<article>
  <header class="lg-entry-head">
    <a class="lg-button lg-back glass" href="/artikel">Semua artikel</a>
    <h1>[Judul artikel]</h1>
    <div class="lg-byline"><img src="[penulis.webp]" alt="" width="46" height="46"><span><strong>[Penulis]</strong><time datetime="2026-12-26">26 Desember 2026</time></span></div>
  </header>
  <figure class="lg-cover"><img src="[foto.webp]" alt="[Isi foto]" width="1200" height="800"></figure>
  <div class="lg-prose">
    <p>[Paragraf pembuka]</p>
    <h2>[Subjudul]</h2>
    <p>[Isi]</p>
  </div>
  <nav class="lg-chips lg-tags" aria-label="Tag artikel"><a href="/artikel?q=pikr">#pikr</a></nav>
</article>
```

`lg-prose` mengatur judul, paragraf, daftar, kutipan, gambar, dan tabel di dalamnya. Isi artikel dari WordPress atau CMS lain dimasukkan ke dalam elemen ini tanpa kelas tambahan.

## Kartu penutup

```html
<section class="lg-section lg-closing"><div class="lg-wrap"><div class="lg-cta">
  <div class="lg-cta-text">
    <h2>Bersama, kita rencanakan masa depan.</h2>
    <p>[Ajakan singkat]</p>
    <div class="lg-actions"><a class="lg-button glass glass-tint" href="/kontak">Terhubung dengan kami</a></div>
  </div>
  <div class="lg-holo"><img src="/genre/logo/genre-indonesia.webp" alt="" width="440" height="433"></div>
</div></div></section>
```

Lambang di dalam `lg-holo` mengikuti gerak kursor. Pakai satu kali saja, di akhir halaman.

## Footer

```html
<footer class="lg-foot"><div class="lg-wrap">
  <p class="lg-foot-line">Saatnya yang muda yang berencana.</p>
  <div class="lg-foot-columns">
    <nav aria-label="Jelajahi"><h2>Jelajahi</h2><a href="/tentang">Tentang kita</a><a href="/artikel">Artikel</a></nav>
    <nav aria-label="Media sosial"><h2>Media sosial</h2><a href="[alamat]">Instagram</a></nav>
    <div><h2>Mari terhubung</h2><a href="mailto:[email]">[email]</a></div>
    <div><h2>Sekretariat</h2><address>[Alamat sekretariat]</address></div>
  </div>
  <p>© [Tahun] Forum Genre [Provinsi]. Bagian dari <a href="https://genre.id">Genre Indonesia</a>.</p>
</div></footer>
```

## Gerakan

`genre-otomatis.js` menjalankan gerakan pada setiap elemen berkelas `lg`. Atribut `data-motion` menyalakan atau mematikannya:

| Nilai | Hasil |
| --- | --- |
| `full` | Semua gerakan, sama dengan genre.id |
| `off` | Tanpa gerakan |

Jika pengunjung mengaktifkan pengaturan "kurangi gerakan" di perangkatnya, gerakan berhenti apa pun nilai atributnya. Jika JavaScript gagal dimuat, semua isi tetap terlihat.
