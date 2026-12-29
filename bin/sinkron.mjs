#!/usr/bin/env node
/**
 * Menyalin sistem desain Genre Indonesia ke situs provinsi.
 *   genre-desain <folder>         menyalin atau memperbarui berkas
 *   genre-desain <folder> --cek   hanya memeriksa; keluar dengan kode 1 jika ada yang berbeda
 */
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, isAbsolute, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const sumber = join(dirname(fileURLToPath(import.meta.url)), '..', 'dist');
const pilihan = process.argv.slice(2);
const folder = pilihan.find((item) => !item.startsWith('--'));
const asing = pilihan.filter((item) => item.startsWith('--') && item !== '--cek');
if (!folder || asing.length) {
  if (asing.length) console.error(`Pilihan tidak dikenal: ${asing.join(' ')}\n`);
  console.error('Pemakaian: genre-desain <folder tujuan> [--cek]\nContoh:    genre-desain public/genre');
  process.exit(2);
}
const tujuan = resolve(folder);
/** Git di Windows bisa mengubah akhir baris menjadi CRLF. Perbedaan itu diabaikan pada berkas teks. */
const isi = (path) => (/\.(css|js|json|md|svg|txt)$/.test(path) ? readFileSync(path, 'utf8').replaceAll('\r\n', '\n') : readFileSync(path));
const sidik = (path) => createHash('sha256').update(isi(path)).digest('hex');
const manifes = (path) => { try { return JSON.parse(readFileSync(path, 'utf8')); } catch { return null; } };
/** Berkas lama hanya boleh dihapus jika benar-benar berada di dalam folder tujuan. */
const didalam = (nama) => { const jalur = relative(tujuan, resolve(tujuan, nama)); return jalur && !jalur.startsWith('..') && !isAbsolute(jalur); };

const baru = manifes(join(sumber, 'versi.json'));
const lama = manifes(join(tujuan, 'versi.json'));
const status = (nama) => { const path = join(tujuan, nama); return existsSync(path) ? sidik(path) : null; };
const kurang = Object.keys(baru.berkas).filter((nama) => status(nama) === null);
const beda = Object.entries(baru.berkas).filter(([nama, nilai]) => ![null, nilai].includes(status(nama))).map(([nama]) => nama);
const usang = Object.keys(lama?.berkas ?? {}).filter((nama) => !(nama in baru.berkas) && didalam(nama) && existsSync(join(tujuan, nama)));
/** Berkas yang isinya tidak cocok dengan versi mana pun yang pernah disalin, jadi pernah disunting tangan. */
const disunting = beda.filter((nama) => lama?.berkas?.[nama] && status(nama) !== lama.berkas[nama]);

if (pilihan.includes('--cek')) {
  if (!kurang.length && !beda.length && !usang.length) { console.log(`Sudah sama dengan versi ${baru.versi}.`); process.exit(0); }
  console.error(`Belum sama dengan versi ${baru.versi}${lama ? ` (terpasang: ${lama.versi})` : ''}.`);
  for (const [label, daftar] of [['Belum ada', kurang], ['Berbeda', beda], ['Tidak dipakai lagi', usang]]) if (daftar.length) console.error(`  ${label}: ${daftar.join(', ')}`);
  if (disunting.length) console.error(`  Pernah disunting tangan: ${disunting.join(', ')}`);
  process.exit(1);
}

for (const nama of [...Object.keys(baru.berkas), 'versi.json']) {
  const path = join(tujuan, nama);
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, isi(join(sumber, nama)));
}
for (const nama of usang) rmSync(join(tujuan, nama));
if (disunting.length) console.warn(`Berkas ini pernah disunting tangan dan sudah dikembalikan ke aslinya: ${disunting.join(', ')}`);
console.log(`Genre Indonesia ${lama && lama.versi !== baru.versi ? `${lama.versi} ke ` : ''}${baru.versi}: ${kurang.length} berkas baru, ${beda.length} diperbarui, ${usang.length} dihapus di ${folder}`);
if (!lama) console.log(`\nJika situs ini dikerjakan bersama agen, tambahkan baris ini ke AGENTS.md:\nBaca ${folder.replace(/\/$/, '')}/PANDUAN-AGEN.md sebelum mengubah tampilan.`);
