/* Sistem desain Genre Indonesia 1.0.1. Jangan disunting di sini: perubahan akan tertimpa saat sinkronisasi. */
/**
 * Gerak situs Genre Indonesia. Halaman tetap terbaca dan semua tautan tetap jalan tanpa berkas ini.
 * Dengan bundler: import { pasang } from './genre.js', panggil pasang(elemenLg), lalu panggil fungsi yang
 * dikembalikannya saat halaman dilepas. Tanpa bundler: muat genre-otomatis.js.
 */
export function pasang(root, motion = root.dataset.motion || 'full') {
  const calm = motion !== 'full' || matchMedia('(prefers-reduced-motion: reduce)').matches;
  const abort = new AbortController();
  const { signal } = abort;
  const cleanups = [() => abort.abort(), observeCountUp(root, motion)];
  const all = (selector) => Array.from(root.querySelectorAll(selector));
  root.addEventListener(
    'pointermove',
    (event) => {
      const glass = event.target.closest?.('.glass');
      if (!glass) return;
      const box = glass.getBoundingClientRect();
      glass.style.setProperty('--mx', `${event.clientX - box.left}px`);
      glass.style.setProperty('--my', `${event.clientY - box.top}px`);
    },
    { passive: true, signal },
  );
  root.addEventListener(
    'click',
    (event) => {
      const photo = event.target.closest?.('.lg-story > a, .lg-book')?.querySelector('.lg-photo, .lg-book-cover');
      if (photo && !calm) photo.style.viewTransitionName = 'lg-cover';
    },
    { signal },
  );
  addEventListener(
    'pageshow',
    () =>
      all('.lg-photo, .lg-book-cover').forEach((photo) => {
        photo.style.viewTransitionName = '';
      }),
    { signal },
  );
  for (const nav of all('.lg-links, .lg-tabs')) slideHighlight(nav, signal);
  closeMenus(root, signal);
  cleanups.push(adapt(root, signal), lenses(root));
  for (const section of all('.lg-slide')) cleanups.push(slide(section, calm, signal));
  for (const crest of all('.lg-holo')) cleanups.push(hologram(crest, calm, signal));
  if (!calm && !CSS.supports('animation-timeline: view()')) cleanups.push(rise(all('.gb-reveal')));
  return () => cleanups.forEach((run) => run());
}

/** Penanda di belakang menu aktif bergeser ke menu yang disorot, lalu kembali. */
function slideHighlight(nav, signal) {
  const pip = nav.querySelector('.lg-pip');
  if (!pip) return;
  const place = (target) => {
    const item = target instanceof HTMLElement ? target : null;
    pip.style.opacity = item ? '1' : '0';
    if (!item) return;
    const box = item.getBoundingClientRect();
    const own = nav.getBoundingClientRect();
    pip.style.width = `${box.width}px`;
    pip.style.translate = `${box.left - own.left}px 0`;
  };
  const home = () => place(nav.querySelector('[aria-current="page"], [data-active]')?.closest('a, summary'));
  const over = (event) => {
    const item = event.target.closest('a, summary, button');
    if (item && !item.closest('.lg-drop-panel')) place(item);
  };
  nav.addEventListener(
    'pointerover',
    (event) => {
      if (event.pointerType === 'mouse') over(event);
    },
    { signal },
  );
  nav.addEventListener('focusin', over, { signal });
  nav.addEventListener('pointerleave', home, { signal });
  nav.addEventListener('focusout', home, { signal });
  addEventListener('resize', home, { signal });
  home();
  document.fonts?.ready.then(() => {
    if (!signal.aborted) home();
  });
}

/** Menu tarik menutup saat tombol Escape ditekan atau bagian lain diklik. */
function closeMenus(root, signal) {
  const close = (event) =>
    root.querySelectorAll('.lg-drop[open]').forEach((menu) => {
      if (event instanceof KeyboardEvent ? event.key !== 'Escape' : menu.contains(event.target)) return;
      if (event instanceof KeyboardEvent && menu.contains(document.activeElement)) menu.querySelector('summary')?.focus();
      menu.open = false;
    });
  document.addEventListener('keydown', close, { signal });
  document.addEventListener('pointerdown', close, { signal });
}

/** Bilah kaca menyesuaikan terang-gelapnya dengan bagian di bawahnya, dan bilah atas bersembunyi saat halaman dibaca turun. */
function adapt(root, signal) {
  const bars = Array.from(root.querySelectorAll('.lg-nav, .lg-tabs'));
  const dark = Array.from(root.querySelectorAll('.lg-stage, .lg-navy, .lg-cta'));
  let last = scrollY;
  let frame = 0;
  const update = () => {
    frame = 0;
    const boxes = dark.map((section) => section.getBoundingClientRect());
    for (const bar of bars) {
      const box = bar.getBoundingClientRect();
      const line = box.top + box.height / 2;
      bar.dataset.on = boxes.some((area) => area.top <= line && area.bottom >= line) ? 'dark' : 'light';
    }
    if (Math.abs(scrollY - last) > 6) {
      root.dataset.reading = scrollY > last && scrollY > 160 ? 'down' : 'up';
      last = scrollY;
    }
  };
  const queue = () => {
    frame ||= requestAnimationFrame(update);
  };
  addEventListener('scroll', queue, { passive: true, signal });
  addEventListener('resize', queue, { signal });
  update();
  return () => cancelAnimationFrame(frame);
}

/** Menjaga angka tetap di antara dua batas. */
const clamp = (value, low, high) => Math.min(high, Math.max(low, value));

/** Bagian dengan deretan yang lebih lebar dari layar ditahan selama halaman digulir. Jika tidak muat, deretan digeser biasa dengan tombol panah. */
function slide(section, calm, signal) {
  const pin = section.querySelector('.lg-pin');
  const track = pin?.querySelector('.lg-track');
  if (!pin || !track?.children.length) return () => {};
  const timeline = CSS.supports('animation-timeline: view()');
  const items = Array.from(track.children);
  const rail = document.createElement('div');
  rail.className = 'lg-rail';
  rail.setAttribute('aria-hidden', 'true');
  rail.appendChild(document.createElement('i'));
  pin.appendChild(rail);
  const paddles = document.createElement('div');
  paddles.className = 'lg-paddles';
  const steps = [
    ['Sebelumnya', -1],
    ['Berikutnya', 1],
  ].map(([label, step]) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'lg-round glass';
    button.setAttribute('aria-label', label);
    button.innerHTML = `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${step < 0 ? 'm15 18-6-6 6-6' : 'm9 18 6-6-6-6'}"/></svg>`;
    button.addEventListener(
      'click',
      () => track.scrollBy({ left: step * (items[0].offsetWidth + 20), behavior: calm ? 'instant' : 'smooth' }),
      { signal },
    );
    paddles.appendChild(button);
    return button;
  });
  let shift = 0;
  let pinned = false;
  let frame = 0;
  const top = () => section.getBoundingClientRect().top + scrollY;
  const place = () => {
    frame = 0;
    if (!pinned) {
      steps[0].disabled = track.scrollLeft < 4;
      steps[1].disabled = track.scrollLeft >= track.scrollWidth - track.clientWidth - 4;
    } else if (!timeline) section.style.setProperty('--go', String(clamp((scrollY - top()) / shift, 0, 1)));
  };
  const queue = () => {
    frame ||= requestAnimationFrame(place);
  };
  const measure = () => {
    const edge = Math.max(20, (pin.clientWidth - 1200) / 2);
    const last = items[items.length - 1];
    shift = Math.round(last.offsetLeft + last.offsetWidth - items[0].offsetLeft + edge * 2 - pin.clientWidth);
    section.style.setProperty('--edge', `${edge}px`);
    section.style.setProperty('--shift', String(Math.max(0, shift)));
    section.classList.add('is-pinned');
    const style = getComputedStyle(pin);
    const needed = Array.from(pin.children).reduce(
      (sum, child) => {
        const own = getComputedStyle(child);
        return sum + child.offsetHeight + parseFloat(own.marginTop) + parseFloat(own.marginBottom);
      },
      parseFloat(style.paddingTop) + parseFloat(style.paddingBottom),
    );
    pinned = !calm && shift > 40 && needed <= pin.offsetHeight + 1;
    section.classList.toggle('is-pinned', pinned);
    if (pinned || shift <= 4) paddles.remove();
    else (section.querySelector('.lg-head') ?? pin).appendChild(paddles);
    if (pinned) track.scrollLeft = 0;
    place();
  };
  track.addEventListener(
    'focusin',
    (event) => {
      if (!pinned) return;
      const item = items.find((node) => node.contains(event.target));
      if (item && event.target.matches(':focus-visible'))
        scrollTo({ top: top() + clamp(item.offsetLeft - items[0].offsetLeft, 0, shift), behavior: 'smooth' });
    },
    { signal },
  );
  let drag = null;
  pin.addEventListener(
    'pointerdown',
    (event) => {
      if (pinned && event.pointerType === 'touch') drag = { id: event.pointerId, x: event.clientX, speed: 0, at: event.timeStamp };
    },
    { signal },
  );
  pin.addEventListener(
    'pointermove',
    (event) => {
      if (drag?.id !== event.pointerId) return;
      const step = drag.x - event.clientX;
      drag.speed = step / Math.max(1, event.timeStamp - drag.at);
      drag.x = event.clientX;
      drag.at = event.timeStamp;
      scrollBy({ top: step, behavior: 'instant' });
    },
    { signal },
  );
  for (const type of ['pointerup', 'pointercancel'])
    pin.addEventListener(
      type,
      (event) => {
        if (drag?.id !== event.pointerId) return;
        if (type === 'pointerup' && Math.abs(drag.speed) > 0.3) scrollBy({ top: clamp(drag.speed * 260, -700, 700), behavior: 'smooth' });
        drag = null;
      },
      { signal },
    );
  pin.addEventListener(
    'wheel',
    (event) => {
      if (!pinned || Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return;
      event.preventDefault();
      scrollBy({ top: event.deltaX, behavior: 'instant' });
    },
    { passive: false, signal },
  );
  addEventListener('scroll', queue, { passive: true, signal });
  track.addEventListener('scroll', queue, { passive: true, signal });
  let width = 0;
  const watch = new ResizeObserver(() => {
    const now = innerWidth + track.offsetWidth * 1e5 + items[items.length - 1].offsetLeft * 1e-5;
    if (now !== width) {
      measure();
      width = innerWidth + track.offsetWidth * 1e5 + items[items.length - 1].offsetLeft * 1e-5;
    }
  });
  watch.observe(section);
  items.forEach((item) => watch.observe(item));
  measure();
  document.fonts?.ready.then(() => {
    if (!signal.aborted) measure();
  });
  return () => {
    watch.disconnect();
    cancelAnimationFrame(frame);
    rail.remove();
    paddles.remove();
    section.classList.remove('is-pinned');
  };
}

/** Lambang di kartu penutup berputar mengikuti guliran dan kursor. */
function hologram(holder, calm, signal) {
  const image = holder.querySelector('img');
  const source = image?.src;
  if (!image || !source || holder.querySelector('.lg-holo-body')) return () => {};
  const make = (name, parent) => {
    const node = document.createElement('div');
    node.className = name;
    parent.appendChild(node);
    return node;
  };
  const float = make('lg-holo-float', holder);
  const body = make('lg-holo-body', float);
  body.style.setProperty('--shape', `url("${encodeURI(decodeURI(source)).replace(/"/g, '%22')}")`);
  const layers = innerWidth < 820 ? 4 : 7;
  for (let i = 0; i < layers; i++) {
    const edge = make('lg-holo-edge', body);
    const copy = image.cloneNode();
    copy.alt = '';
    edge.setAttribute('aria-hidden', 'true');
    edge.appendChild(copy);
    edge.style.transform = `translateZ(${14 - (i + 1) * (28 / layers)}px)`;
  }
  const face = make('lg-holo-face', body);
  face.appendChild(image);
  make('lg-holo-glare', face);
  const undo = () => {
    holder.appendChild(image);
    float.remove();
  };
  if (calm) return undo;
  const lean = { x: 0, y: 0 };
  const now = { x: 5, y: -18 };
  let frame = 0;
  let visible = false;
  const turn = () => {
    const box = holder.getBoundingClientRect();
    const way = clamp((innerHeight / 2 - box.top - box.height / 2) / innerHeight, -0.8, 0.8);
    const goal = { x: -way * 26 + lean.y * -16, y: way * 64 + lean.x * 26 };
    now.x += (goal.x - now.x) * 0.11;
    now.y += (goal.y - now.y) * 0.11;
    body.style.setProperty('--rx', `${now.x.toFixed(2)}deg`);
    body.style.setProperty('--ry', `${now.y.toFixed(2)}deg`);
    body.style.setProperty('--fx', `${(50 + now.y * 1.5).toFixed(1)}%`);
    frame = visible && Math.abs(goal.x - now.x) + Math.abs(goal.y - now.y) > 0.05 ? requestAnimationFrame(turn) : 0;
  };
  const wake = () => {
    if (visible) frame ||= requestAnimationFrame(turn);
  };
  addEventListener('scroll', wake, { passive: true, signal });
  const area = holder.parentElement ?? holder;
  area.addEventListener(
    'pointermove',
    (event) => {
      if (event.pointerType !== 'mouse') return;
      const box = holder.getBoundingClientRect();
      lean.x = clamp((event.clientX - box.left - box.width / 2) / box.width, -1, 1);
      lean.y = clamp((event.clientY - box.top - box.height / 2) / box.height, -1, 1);
      wake();
    },
    { passive: true, signal },
  );
  area.addEventListener(
    'pointerleave',
    () => {
      lean.x = lean.y = 0;
      wake();
    },
    { signal },
  );
  const seen = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    wake();
  });
  seen.observe(holder);
  return () => {
    seen.disconnect();
    cancelAnimationFrame(frame);
    undo();
  };
}

/** Gerak masuk untuk peramban yang belum mengenal animation-timeline. */
function rise(nodes) {
  const seen = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        seen.unobserve(entry.target);
        entry.target.animate(
          [
            { opacity: 0.4, transform: 'translateY(36px)' },
            { opacity: 1, transform: 'none' },
          ],
          { duration: 800, easing: 'cubic-bezier(.2,.8,.2,1)' },
        );
      }
    },
    { threshold: 0 },
  );
  nodes.forEach((node) => {
    if (node.getBoundingClientRect().top > innerHeight) seen.observe(node);
  });
  return () => seen.disconnect();
}

/** Pembiasan di tepi kaca. Hanya Chromium yang mendukungnya; peramban lain memakai kaca buram dari CSS. */
function lenses(root) {
  const brands = navigator.userAgentData?.brands ?? [];
  if (!brands.some((item) => item.brand === 'Chromium')) return () => {};
  const space = 'http://www.w3.org/2000/svg';
  const defs = document.createElementNS(space, 'svg');
  defs.setAttribute('width', '0');
  defs.setAttribute('height', '0');
  defs.setAttribute('aria-hidden', 'true');
  defs.style.position = 'absolute';
  root.appendChild(defs);
  const targets = Array.from(root.querySelectorAll('.lg-bar-glass, .lg-stage .lg-button.glass-clear, .lg-search'));
  const build = (node) => {
    const width = Math.round(node.offsetWidth);
    const height = Math.round(node.offsetHeight);
    const id = `lens-${targets.indexOf(node)}`;
    if (!width || !height || node.dataset.size === `${width}x${height}`) return;
    node.dataset.size = `${width}x${height}`;
    const radius = Math.min(parseFloat(getComputedStyle(node).borderTopLeftRadius) || 0, height / 2, width / 2);
    const depth = Math.min(20, height / 2.6);
    const filter = document.createElementNS(space, 'filter');
    filter.id = id;
    for (const [name, value] of Object.entries({
      x: '0',
      y: '0',
      width: String(width),
      height: String(height),
      filterUnits: 'userSpaceOnUse',
      primitiveUnits: 'userSpaceOnUse',
      'color-interpolation-filters': 'sRGB',
    }))
      filter.setAttribute(name, value);
    const image = document.createElementNS(space, 'feImage');
    for (const [name, value] of Object.entries({
      href: bend(width, height, radius, depth),
      x: '0',
      y: '0',
      width: String(width),
      height: String(height),
      preserveAspectRatio: 'none',
      result: 'map',
    }))
      image.setAttribute(name, value);
    const blur = document.createElementNS(space, 'feGaussianBlur');
    blur.setAttribute('in', 'SourceGraphic');
    blur.setAttribute('stdDeviation', node.classList.contains('lg-button') ? '2' : '5');
    blur.setAttribute('result', 'soft');
    const shift = document.createElementNS(space, 'feDisplacementMap');
    for (const [name, value] of Object.entries({
      in: 'soft',
      in2: 'map',
      scale: String(depth * 3.4),
      xChannelSelector: 'R',
      yChannelSelector: 'G',
    }))
      shift.setAttribute(name, value);
    for (const part of [image, blur, shift]) filter.appendChild(part);
    defs.querySelector(`#${id}`)?.remove();
    defs.appendChild(filter);
    node.style.backdropFilter = `url(#${id}) saturate(1.7)`;
  };
  let timer = 0;
  const watch = new ResizeObserver((entries) => {
    clearTimeout(timer);
    const nodes = entries.map((entry) => entry.target);
    timer = window.setTimeout(() => (nodes.length ? targets : []).forEach(build), 120);
  });
  targets.forEach((node) => watch.observe(node));
  return () => {
    watch.disconnect();
    clearTimeout(timer);
    defs.remove();
    targets.forEach((node) => {
      node.style.backdropFilter = '';
      delete node.dataset.size;
    });
  };
}

/** Peta pembiasan: datar di tengah, menekuk di sepanjang tepi. */
function bend(width, height, radius, depth) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext('2d');
  const picture = context.createImageData(width, height);
  for (let y = 0; y < height; y++)
    for (let x = 0; x < width; x++) {
      const px = x + 0.5 - width / 2;
      const py = y + 0.5 - height / 2;
      const qx = Math.abs(px) - (width / 2 - radius);
      const qy = Math.abs(py) - (height / 2 - radius);
      const inside = -(Math.min(Math.max(qx, qy), 0) + Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) - radius);
      let nx = 0;
      let ny = 0;
      if (qx > 0 && qy > 0) {
        const length = Math.hypot(qx, qy) || 1;
        nx = qx / length;
        ny = qy / length;
      } else if (qx > qy) nx = 1;
      else ny = 1;
      const pull = inside < depth ? (1 - Math.max(0, inside) / depth) ** 2.2 : 0;
      const at = (y * width + x) * 4;
      picture.data[at] = 128 - 127 * pull * nx * Math.sign(px);
      picture.data[at + 1] = 128 - 127 * pull * ny * Math.sign(py);
      picture.data[at + 2] = 128;
      picture.data[at + 3] = 255;
    }
  context.putImageData(picture, 0, 0);
  return canvas.toDataURL();
}


/** Memecah "440.000+" menjadi awalan, angka, dan akhiran. Titik memisahkan ribuan, koma menandai desimal. */
function parseCount(value) {
  const match = /^(\D*?)(\d[\d.]*(?:,\d+)?)(\D*)$/.exec(value.trim());
  if (!match) return null;
  const [, prefix, digits, suffix] = match;
  const [whole, fraction = ''] = digits.split(',');
  const target = Number(whole.replace(/\./g, '') + (fraction ? `.${fraction}` : ''));
  return Number.isFinite(target) ? { prefix, target, decimals: fraction.length, grouping: whole.includes('.'), suffix } : null;
}
function formatCount(n, decimals, grouping = true) {
  return new Intl.NumberFormat('id-ID', { minimumFractionDigits: decimals, maximumFractionDigits: decimals, useGrouping: grouping }).format(
    n,
  );
}
const COUNT_SELECTOR = '[data-count], .gb-count';
function figureOf(node) {
  const declared = node.getAttribute('data-count');
  if (declared !== null)
    return {
      final: declared,
      write: (text) => {
        node.textContent = text;
      },
    };
  const find = (parent) => {
    for (const child of Array.from(parent.childNodes)) {
      if (child.nodeType === 3) {
        if (parseCount(child.data)) return child;
      } else {
        const inner = find(child);
        if (inner) return inner;
      }
    }
    return null;
  };
  const text = find(node);
  return text
    ? {
        final: text.data,
        write: (value) => {
          text.data = value;
        },
      }
    : null;
}

/** Angka berhitung naik satu kali saat pertama terlihat. HTML-nya selalu sudah berisi angka akhir. */
function observeCountUp(root, motion) {
  if (
    !root ||
    motion !== 'full' ||
    typeof window === 'undefined' ||
    !window.matchMedia ||
    !window.IntersectionObserver ||
    !window.requestAnimationFrame
  )
    return () => {};
  const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (preference.matches) return () => {};
  const frames = new Map();
  const finish = (node) => {
    const running = frames.get(node);
    if (!running) return;
    window.cancelAnimationFrame(running.id);
    frames.delete(node);
    running.figure.write(running.figure.final);
  };
  const observer = new window.IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        const node = entry.target;
        const figure = figureOf(node);
        const parsed = figure && parseCount(figure.final);
        if (!figure || !parsed || parsed.target === 0) continue;
        const duration = 1400 + Math.min(900, Math.log10(parsed.target + 1) * 150);
        let start = 0;
        const step = (now) => {
          if (!start) start = now;
          const t = Math.min(1, (now - start) / duration);
          const eased = t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
          const value = parsed.decimals ? parsed.target * eased : Math.round(parsed.target * eased);
          figure.write(parsed.prefix + formatCount(value, parsed.decimals, parsed.grouping) + parsed.suffix);
          if (t < 1) frames.set(node, { id: window.requestAnimationFrame(step), figure });
          else finish(node);
        };
        figure.write(parsed.prefix + formatCount(0, parsed.decimals, parsed.grouping) + parsed.suffix);
        frames.set(node, { id: window.requestAnimationFrame(step), figure });
      }
    },
    { threshold: 0.35 },
  );
  root.querySelectorAll(COUNT_SELECTOR).forEach((node) => observer.observe(node));
  const stop = () => {
    observer.disconnect();
    [...frames.keys()].forEach(finish);
  };
  const changed = (event) => {
    if (event.matches) stop();
  };
  preference.addEventListener('change', changed);
  return () => {
    stop();
    preference.removeEventListener('change', changed);
  };
}
