import assert from 'node:assert/strict';
import test from 'node:test';
import { teks } from './bantu.mjs';

const token = JSON.parse(teks('src/token.json'));
const warna = Object.fromEntries(Object.entries({ ...token.warna, ...token.logo }).map(([kunci, { nilai }]) => [kunci, nilai]));
const terang = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((n) => (n <= 0.04045 ? n / 12.92 : ((n + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const kontras = (a, b) => {
  const [x, y] = [terang(a), terang(b)].sort((m, n) => n - m);
  return (x + 0.05) / (y + 0.05);
};

test('teks memenuhi WCAG AA di atas latar yang dipakai bersamanya', () => {
  for (const [atas, bawah] of [
    ['accent-ink', 'accent'],
    ['link', 'paper'],
    ['link', 'soft'],
    ['ink', 'paper'],
    ['ink', 'soft'],
    ['quiet', 'paper'],
    ['quiet', 'soft'],
    ['paper', 'navy'],
    ['pale', 'navy'],
  ]) {
    const nilai = kontras(warna[atas], warna[bawah]);
    assert.ok(nilai >= 4.5, `${atas} di atas ${bawah}: ${nilai.toFixed(2)}`);
  }
});

test('nilai warna di README dan aturan merek sama dengan token', () => {
  const readme = teks('README.md');
  const baris = readme.split('\n').filter((item) => /^\| .*`--/.test(item));
  assert.ok(baris.length >= 8);
  for (const item of baris) {
    const nama = [...item.matchAll(/`--([a-z-]+)`/g)].map((cocok) => cocok[1]);
    const nilai = item.match(/`(#[0-9a-f]{6})`/)[1];
    for (const kunci of nama) assert.equal(nilai, warna[kunci], kunci);
  }
  const dikenal = new Set(Object.values(warna));
  for (const nilai of teks('docs/merek.md').match(/#[0-9a-f]{6}\b/g)) assert.ok(dikenal.has(nilai), nilai);
});

test('angka kontras yang ditulis di aturan merek benar', () => {
  const kunci = { Tinta: 'ink', Putih: 'paper', 'Abu-abu teks': 'quiet', 'Abu-abu lembut': 'soft', 'Merah Genre': 'accent', 'Biru Tua Genre': 'navy', 'Biru pucat': 'pale' };
  const baris = [...teks('docs/merek.md').matchAll(/^\| ([^|]+) \| ([^|]+) \| ([\d,]+) \| (Ya|Tidak) \|$/gm)];
  assert.equal(baris.length, 7);
  for (const [, atas, bawah, angka, boleh] of baris) {
    const nilai = kontras(warna[kunci[atas]], warna[kunci[bawah]]);
    assert.equal(nilai.toFixed(1).replace('.', ','), angka, `${atas} di atas ${bawah}`);
    assert.equal(nilai >= 4.5, boleh === 'Ya');
  }
});
