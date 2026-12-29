// Menampilkan nilai warna yang berlaku dan kode setiap contoh.
const lg = document.querySelector('.lg');
for (const label of document.querySelectorAll('[data-token]')) {
  const nama = document.createElement('span');
  nama.textContent = `--${label.dataset.token}`;
  label.replaceChildren(`${getComputedStyle(lg).getPropertyValue(nama.textContent).trim()} `, nama);
}

const ratakan = (html) => {
  const baris = html.replace(/^\s*\n|\s+$/g, '').split('\n');
  const menjorok = Math.min(...baris.filter((b) => b.trim()).map((b) => b.match(/^ */)[0].length));
  return baris.map((b) => b.slice(menjorok)).join('\n');
};
for (const contoh of document.querySelectorAll('[data-contoh]')) {
  const rincian = document.createElement('details');
  rincian.className = 'ds-source';
  rincian.innerHTML = '<summary>Lihat kode</summary><pre class="ds-code"><code></code></pre>';
  // Pembungkus komponen (lg-*) ikut ditampilkan; pembungkus milik halaman panduan (ds-*) tidak.
  const salinan = contoh.cloneNode(true);
  salinan.removeAttribute('data-contoh');
  salinan.classList.remove('ds-form');
  rincian.querySelector('code').textContent = ratakan(/^lg-/.test(salinan.className) ? `${' '.repeat(2)}${salinan.outerHTML}` : salinan.innerHTML);
  const keterangan = contoh.nextElementSibling;
  (keterangan?.matches('.ds-caption') ? keterangan : contoh).after(rincian);
}
