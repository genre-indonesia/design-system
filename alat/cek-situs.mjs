/**
 * Membandingkan src/token.json dengan nilai yang sedang dipakai genre.id.
 * Warna di genre.id bisa diganti dari Admin, Tampilan, jadi jalankan ini setelah pengaturan itu berubah.
 */
import { readFileSync } from 'node:fs';

// Alamat workers.dev dipakai karena domain utama menahan permintaan dari server dan GitHub Actions.
const alamat = process.argv[2] ?? 'https://genreindonesia.genreindonesia.workers.dev/';
const { warna } = JSON.parse(readFileSync(new URL('../src/token.json', import.meta.url), 'utf8'));
const jawaban = await fetch(alamat);
if (!jawaban.ok) { console.error(`${alamat} menjawab ${jawaban.status}`); process.exit(2); }
const html = await jawaban.text();
const halaman = html + (await Promise.all([...html.matchAll(/<link[^>]+href="([^"]+\.css[^"]*)"/g)].map(async ([, href]) => (await fetch(new URL(href, alamat))).text()))).join('\n');
const panjang = (nilai) => nilai.toLowerCase().replace(/^#(.)(.)(.)$/, '#$1$1$2$2$3$3');
let beda = 0;
for (const nama of ['accent', 'accent-ink', 'link', 'navy', 'ink', 'quiet', 'paper', 'soft', 'rule']) {
  // Pengaturan admin ditulis langsung di elemen .lg; sisanya ada di stylesheet, di aturan .lg yang pertama.
  const situs = new RegExp(`(?:style="[^"]*|\\.lg\\s*\\{[^}]*)--${nama}:\\s*(#[0-9a-f]{3,6})`, 'i').exec(halaman)?.[1];
  const sama = situs && panjang(situs) === panjang(warna[nama].nilai);
  if (!sama) beda++;
  console.log(`${sama ? 'sama ' : 'BEDA '} --${nama}: di sini ${warna[nama].nilai}, di situs ${situs ?? 'tidak ditemukan'}`);
}
process.exit(beda ? 1 : 0);
