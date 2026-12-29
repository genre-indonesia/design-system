/**
 * Menyusun folder dist/ dari src/. Folder inilah yang disalin ke situs provinsi.
 *   node alat/bangun.mjs         menulis ulang dist/
 *   node alat/bangun.mjs --cek   gagal jika dist/ belum sama dengan src/
 */
import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const akar = join(dirname(fileURLToPath(import.meta.url)), '..');
const baca = (path) => readFileSync(join(akar, path));
const teks = (path) => baca(path).toString('utf8');
const daftar = (folder) => readdirSync(folder).flatMap((nama) => { const path = join(folder, nama); return statSync(path).isDirectory() ? daftar(path) : [path]; });

const { version: versi } = JSON.parse(teks('package.json'));
const token = JSON.parse(teks('src/token.json'));
const grup = ['warna', 'bentuk', 'gerak', 'logo'];
const variabel = grup.flatMap((nama) => Object.entries(token[nama]).map(([kunci, { nilai }]) => [kunci, nilai]));
const tulis = (awalan = '') => variabel.map(([kunci, nilai]) => `  --${awalan}${kunci}: ${nilai};`).join('\n');
const kepala = `/* Sistem desain Genre Indonesia ${versi}. Jangan disunting di sini: perubahan akan tertimpa saat sinkronisasi. */\n`;

const font = `@font-face {
  font-family: 'Inter GenRe';
  src: url('./fonts/inter-latin.woff2') format('woff2');
  font-weight: 400 700;
  font-style: normal;
  font-display: swap;
}
`;
const temaTailwind = `@theme static {
${Object.entries({ ...token.warna, ...token.logo }).map(([kunci, { nilai }]) => `  --color-genre-${kunci}: ${nilai};`).join('\n')}
  --radius-genre: ${token.bentuk.round.nilai};
  --ease-genre: ${token.gerak.glide.nilai};
  --ease-genre-spring: ${token.gerak.spring.nilai};
  --font-genre: -apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Inter GenRe', 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
}
`;

const hasil = new Map([
  ['genre.css', `${kepala}${font}.lg {\n${tulis()}\n}\n\n${teks('src/genre.css')}`],
  ['token.css', `${kepala}:root {\n${tulis('genre-')}\n}\n`],
  ['tailwind.css', `${kepala}${font}${temaTailwind}`],
  ['genre.js', kepala + teks('src/genre.js')],
  ['genre-otomatis.js', kepala + teks('src/genre-otomatis.js')],
  ['indonesia-titik.svg', baca('src/indonesia-titik.svg')],
  ['PANDUAN-AGEN.md', teks('docs/panduan-agen.md')],
]);
for (const folder of ['src/fonts', 'src/logo']) for (const path of daftar(join(akar, folder))) hasil.set(relative(join(akar, 'src'), path).replaceAll('\\', '/'), readFileSync(path));
const berkas = Object.fromEntries([...hasil].sort(([a], [b]) => (a < b ? -1 : 1)).map(([nama, isi]) => [nama, createHash('sha256').update(isi).digest('hex')]));
hasil.set('versi.json', `${JSON.stringify({ versi, berkas }, null, 2)}\n`);

const tujuan = join(akar, 'dist');
if (process.argv.includes('--cek')) {
  let ada = [];
  try { ada = daftar(tujuan).map((path) => relative(tujuan, path).replaceAll('\\', '/')); } catch { /* dist belum dibuat */ }
  const beda = [...hasil].filter(([nama, isi]) => !ada.includes(nama) || !readFileSync(join(tujuan, nama)).equals(Buffer.from(isi))).map(([nama]) => nama);
  const lebih = ada.filter((nama) => !hasil.has(nama));
  if (beda.length || lebih.length) { console.error(`dist/ belum diperbarui: ${[...beda, ...lebih].join(', ')}\nJalankan: npm run bangun`); process.exit(1); }
  console.log(`dist/ sesuai dengan src/ (versi ${versi}).`);
} else {
  rmSync(tujuan, { recursive: true, force: true });
  for (const [nama, isi] of hasil) { const path = join(tujuan, nama); mkdirSync(dirname(path), { recursive: true }); writeFileSync(path, isi); }
  console.log(`dist/ versi ${versi}: ${hasil.size} berkas.`);
}
