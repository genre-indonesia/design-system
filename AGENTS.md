# AGENTS.md

Petunjuk untuk agen yang mengubah repositori ini. Berkas di `dist/` dipakai banyak situs provinsi, jadi satu perubahan di sini sampai ke semuanya.

Jika Anda sedang mengerjakan situs provinsi, petunjuk yang tepat adalah [docs/panduan-agen.md](docs/panduan-agen.md). Di proyek provinsi berkas itu bernama `PANDUAN-AGEN.md`.

## Aturan

1. **Acuannya genre.id.** Nilai warna, nama kelas, dan ukuran harus sama dengan situs itu. Jangan menambah gaya baru yang belum dipakai di sana, kecuali pemilik repositori memintanya.
2. **Sunting `src/`, jangan `dist/`.** Folder `dist/` ditulis ulang oleh `npm run bangun`, dan hasilnya ikut di-commit.
3. **Jangan mengganti nama atau menghapus kelas, variabel, dan berkas yang sudah ada.** Situs provinsi memakainya. Jika memang harus diganti, naikkan versi mayor dan tulis langkah pindahnya di `CATATAN-PERUBAHAN.md`.
4. **Logo tidak digambar ulang.** Jangan menelusuri, mewarnai, atau membuat versi baru dengan model gambar. Pakai berkas di `logo/` dan `src/logo/`.
5. **Tanpa pustaka tambahan.** `bin/`, `alat/`, dan `src/genre.js` hanya memakai fitur bawaan Node.js dan peramban.
6. **Repositori ini terbuka untuk umum.** Jangan memasukkan kunci, token, data anggota, atau foto orang yang belum memberi izin.
7. **Gambar foto memakai WebP.** PNG hanya untuk ikon peramban dan logo cetak.

## Tempat setiap hal

| Yang diubah | Berkas |
| --- | --- |
| Warna, sudut, kurva gerak | `src/token.json` |
| Gaya komponen | `src/genre.css` |
| Gerak dan menu | `src/genre.js` |
| Aturan untuk agen di situs provinsi | `docs/panduan-agen.md` |
| Kode contoh komponen | `docs/komponen.md`, `index.html`, `templat/` |
| Penyalinan ke situs provinsi | `bin/sinkron.mjs` |

Warna baru harus ditulis di `src/token.json`, di tabel `README.md`, dan di bagian Warna pada `index.html`.

## Sebelum commit

```bash
npm run bangun
npm run uji
```

`npm run uji` memeriksa bahwa `dist/` sudah diperbarui, kontras teks cukup, kelas pada contoh benar-benar ada di CSS, tautan antarberkas tidak putus, dan penyalinan ke situs provinsi berjalan. Jangan menghapus atau melonggarkan pengujian supaya lulus.

Buka `index.html` lewat `npx serve .`, lalu periksa pada lebar 390px dan 1440px. Coba juga dengan pengaturan "kurangi gerakan" aktif.

Naikkan `version` di `package.json` setiap kali `dist/` berubah, karena nomor itulah yang dibaca situs provinsi:

- perbaikan kecil: 1.0.0 menjadi 1.0.1
- komponen atau variabel baru: 1.0.0 menjadi 1.1.0
- kelas atau variabel dihapus atau diganti nama: 1.0.0 menjadi 2.0.0

## Bahasa

Dokumen, komentar kode, dan pesan ditulis dalam bahasa Indonesia yang wajar. Kalimatnya langsung ke isi. Hindari tanda pisah panjang, pola "bukan X melainkan Y", kata promosi, dan kalimat penutup yang hanya mengulang isi. Aturan lengkapnya ada di bagian Cara menulis pada [docs/merek.md](docs/merek.md).
