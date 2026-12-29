import { readFileSync, readdirSync, statSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

export const akar = join(dirname(fileURLToPath(import.meta.url)), '..');
export const teks = (path) => readFileSync(join(akar, path), 'utf8');
/** Semua berkas di repositori, tanpa folder Git dan node_modules. */
export const semua = (folder = akar) =>
  readdirSync(folder).flatMap((nama) => {
    if (['.git', 'node_modules'].includes(nama)) return [];
    const path = join(folder, nama);
    return statSync(path).isDirectory() ? semua(path) : [relative(akar, path).replaceAll('\\', '/')];
  });
