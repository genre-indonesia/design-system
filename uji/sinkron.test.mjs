import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { akar } from './bantu.mjs';

const jalankan = (folder, ...pilihan) => {
  const { status, stdout, stderr } = spawnSync(process.execPath, [join(akar, 'bin/sinkron.mjs'), 'public/genre', ...pilihan], { cwd: folder, encoding: 'utf8' });
  return { kode: status, isi: stdout + stderr };
};
const proyek = (t) => {
  const folder = mkdtempSync(join(tmpdir(), 'genre-'));
  t.after(() => rmSync(folder, { recursive: true, force: true }));
  return folder;
};

test('pemasangan pertama menyalin semua berkas dan memberi petunjuk untuk agen', (t) => {
  const folder = proyek(t);
  assert.equal(jalankan(folder, '--cek').kode, 1);
  assert.ok(!existsSync(join(folder, 'public')), '--cek tidak boleh menulis berkas');
  const hasil = jalankan(folder);
  assert.equal(hasil.kode, 0, hasil.isi);
  assert.match(hasil.isi, /Baca public\/genre\/PANDUAN-AGEN\.md/);
  const { berkas } = JSON.parse(readFileSync(join(folder, 'public/genre/versi.json'), 'utf8'));
  for (const nama of Object.keys(berkas)) assert.ok(existsSync(join(folder, 'public/genre', nama)), nama);
  assert.equal(jalankan(folder, '--cek').kode, 0);
});

test('berkas yang disunting tangan dilaporkan lalu dikembalikan', (t) => {
  const folder = proyek(t);
  jalankan(folder);
  const path = join(folder, 'public/genre/genre.css');
  writeFileSync(path, `${readFileSync(path, 'utf8')}\n.lg { color: green }`);
  const cek = jalankan(folder, '--cek');
  assert.equal(cek.kode, 1);
  assert.match(cek.isi, /disunting tangan: genre\.css/);
  jalankan(folder);
  assert.doesNotMatch(readFileSync(path, 'utf8'), /green/);
});

test('hanya berkas usang milik sistem desain yang dihapus', (t) => {
  const folder = proyek(t);
  jalankan(folder);
  const tujuan = join(folder, 'public/genre');
  const manifes = JSON.parse(readFileSync(join(tujuan, 'versi.json'), 'utf8'));
  manifes.versi = '0.9.0';
  manifes.berkas['lama.css'] = 'x';
  manifes.berkas['../../penting.txt'] = 'x';
  writeFileSync(join(tujuan, 'versi.json'), JSON.stringify(manifes));
  writeFileSync(join(tujuan, 'lama.css'), '');
  writeFileSync(join(tujuan, 'milik-provinsi.css'), '');
  writeFileSync(join(folder, 'penting.txt'), '');
  const hasil = jalankan(folder);
  assert.match(hasil.isi, /0\.9\.0 ke /);
  assert.ok(!existsSync(join(tujuan, 'lama.css')));
  assert.ok(existsSync(join(tujuan, 'milik-provinsi.css')));
  assert.ok(existsSync(join(folder, 'penting.txt')));
});

test('akhir baris Windows tidak dianggap perubahan', (t) => {
  const folder = proyek(t);
  jalankan(folder);
  const path = join(folder, 'public/genre/genre.css');
  writeFileSync(path, readFileSync(path, 'utf8').replaceAll('\n', '\r\n'));
  assert.equal(jalankan(folder, '--cek').kode, 0);
});

test('pilihan yang salah ditolak', (t) => {
  const folder = proyek(t);
  assert.equal(jalankan(folder, '--check').kode, 2);
  assert.ok(!existsSync(join(folder, 'public')));
});
