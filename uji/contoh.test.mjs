import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { dirname, join, normalize } from 'node:path';
import test from 'node:test';
import { akar, semua, teks } from './bantu.mjs';

const css = teks('src/genre.css') + teks('situs/panduan.css');
const skrip = teks('src/genre.js');
/** Penanda tanpa gaya sendiri, dipakai juga di genre.id. */
const penanda = new Set(['lg-figure']);
const dikenal = (kelas) => penanda.has(kelas) || new RegExp(`\\.${kelas}(?![\\w-])`).test(css) || skrip.includes(`.${kelas}`);
const berkas = semua().filter((path) => /\.(html|md)$/.test(path) && !path.startsWith('dist/'));

test('setiap kelas pada contoh ada di CSS atau dipakai skrip', () => {
  const hilang = [];
  for (const path of berkas) {
    for (const [, daftar] of teks(path).matchAll(/class(?:Name)?="([^"]+)"/g)) {
      for (const kelas of daftar.split(/\s+/)) if (/^(lg|gb|ds|glass|sr|skip)/.test(kelas) && !dikenal(kelas)) hilang.push(`${path}: ${kelas}`);
    }
  }
  assert.deepEqual([...new Set(hilang)], []);
});

test('kelas yang disebut di panduan agen ada di CSS atau dipakai skrip', () => {
  const kelas = new Set([...teks('docs/panduan-agen.md').matchAll(/`([^`\n]+)`/g)].flatMap(([, isi]) => isi.split(/\s+/)).filter((item) => /^(lg|gb|glass)(-[a-z-]+)?$/.test(item)));
  assert.ok(kelas.size > 40);
  assert.deepEqual([...kelas].filter((item) => !dikenal(item)), []);
});

test('tautan dan gambar ke berkas di repositori tidak putus', () => {
  const putus = [];
  for (const path of berkas) {
    const isi = path.endsWith('.md') ? teks(path).replace(/```[\s\S]*?```/g, '') : teks(path);
    const alamat = [...isi.matchAll(/(?:href|src)="([^"]+)"/g), ...isi.matchAll(/\]\(([^)\s]+)\)/g)].map((cocok) => cocok[1]);
    for (const item of alamat) {
      if (/^(https?:|mailto:|tel:|#|\/)/.test(item)) continue;
      const tujuan = normalize(join(dirname(path), item.split('#')[0]));
      if (!existsSync(join(akar, tujuan))) putus.push(`${path}: ${item}`);
    }
  }
  assert.deepEqual(putus, []);
});

test('tautan di dalam halaman punya tujuan', () => {
  for (const path of berkas.filter((item) => item.endsWith('.html'))) {
    const isi = teks(path);
    const id = new Set([...isi.matchAll(/\sid="([^"]+)"/g)].map((cocok) => cocok[1]));
    for (const [, tujuan] of isi.matchAll(/href="#([^"]+)"/g)) assert.ok(id.has(tujuan), `${path}: #${tujuan}`);
    for (const [, tujuan] of isi.matchAll(/aria-describedby="([^"]+)"/g)) assert.ok(id.has(tujuan), `${path}: ${tujuan}`);
    assert.equal((isi.match(/<h1[\s>]/g) ?? []).length, 1, `${path}: jumlah h1`);
    for (const [gambar] of isi.matchAll(/<img\b[^>]*>/g)) assert.match(gambar, /\salt="/, `${path}: ${gambar}`);
  }
});

test('contoh tidak menulis kode warna langsung', () => {
  for (const path of berkas.filter((item) => item.endsWith('.html'))) assert.doesNotMatch(teks(path), /style="[^"]*#[0-9a-f]{3,8}\b/i, path);
});

test('setiap logo dan huruf yang disebut CSS ikut disalin', () => {
  for (const nama of ['genre.css', 'tailwind.css']) {
    for (const [, alamat] of teks(`dist/${nama}`).matchAll(/url\(['"]?(\.\/[^'")]+)/g)) assert.ok(existsSync(join(akar, 'dist', alamat)), `${nama}: ${alamat}`);
  }
});
