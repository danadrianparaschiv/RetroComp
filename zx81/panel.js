// SPDX-License-Identifier: GPL-2.0-or-later
import { Keyboard, rows, legend, keyChord } from './keyboard.js';

const copy = {
  en: {
    title:'Sinclair BASIC emulator', start:'Start emulator', reset:'Reset', load:'Load .p file',
    intro:'Boot the ZX81 with its 8 KB ROM and 16 KB RAM expansion.',
    help:'At the K cursor, press P for PRINT. Try P, 2, Shift+K, 2, Enter to print 4.',
    modes:'Shift+Enter selects functions (F). Then press O for PEEK. Shift+9 toggles graphics (G). On the on-screen keyboard, tap Shift before the next key.',
    screen:'ZX81 screen. Focus here to use your keyboard.', keyboard:'ZX81 keyboard', starting:'Starting…',
    failed:'The emulator could not start. Try again.', invalid:'Choose a ZX81 .p file that fits in 16 KB of RAM.',
    loaded:'Loaded', resetDone:'ZX81 reset.', credits:'Emulator and ROM credits'
  },
  ro: {
    title:'Emulator Sinclair BASIC', start:'Pornește emulatorul', reset:'Resetează', load:'Încarcă un fișier .p',
    intro:'Pornește ZX81 cu memoria ROM de 8 KB și extensia RAM de 16 KB.',
    help:'La cursorul K, apasă P pentru PRINT. Încearcă P, 2, Shift+K, 2, Enter pentru a afișa 4.',
    modes:'Shift+Enter selectează funcțiile (F). Apasă apoi O pentru PEEK. Shift+9 comută modul grafic (G). Pe tastatura de pe ecran, atinge Shift înainte de următoarea tastă.',
    screen:'Ecran ZX81. Selectează-l pentru a folosi tastatura.', keyboard:'Tastatură ZX81', starting:'Se pornește…',
    failed:'Emulatorul nu a pornit. Încearcă din nou.', invalid:'Alege un fișier ZX81 .p care încape în memoria RAM de 16 KB.',
    loaded:'Fișier încărcat', resetDone:'ZX81 a fost resetat.', credits:'Credite pentru emulator și ROM'
  }
};

let panel;
export function showPanel(host, language) {
  if (!panel) panel = createPanel(host);
  panel.translate(language);
}

function createPanel(host) {
  const stylesheet = document.createElement('link');
  stylesheet.rel = 'stylesheet';
  stylesheet.href = new URL('./panel.css', import.meta.url);
  document.head.append(stylesheet);

  host.innerHTML = `<section class="zx-panel" aria-labelledby="zx-heading">
    <h2 id="zx-heading" data-zx="title"></h2><p data-zx="intro"></p>
    <button type="button" class="zx-start" data-zx="start"></button>
    <div class="zx-console" hidden>
      <canvas width="320" height="240" tabindex="0"></canvas>
      <div class="zx-input"><p data-zx="help"></p>
        <div class="zx-keys" role="group">${rows.map(row => `<div>${row.map(key =>
          `<button type="button" data-key="${key}">${key}<small>${legend(key)}</small></button>`
        ).join('')}</div>`).join('')}</div>
        <p class="zx-modes" data-zx="modes"></p>
        <div class="zx-actions"><button type="button" data-zx="load"></button>
          <input type="file" accept=".p" hidden><button type="button" data-zx="reset"></button></div>
      </div>
    </div>
    <p class="zx-status" role="status"></p>
    <a class="source" href="./zx81/credits.html" data-zx="credits"></a>
  </section>`;
  const find = selector => host.querySelector(selector);
  const start = find('.zx-start');
  const consoleView = find('.zx-console');
  const canvas = find('canvas');
  const keys = find('.zx-keys');
  const shift = find('[data-key="Shift"]');
  const upload = find('input');
  const status = find('.zx-status');
  const keyboard = new Keyboard();
  let machine, core, rom, context, raster, pixels, tick, lastTime;
  let message, filename, language = 'en', loadGeneration = 0;
  function translate(lang) {
    language = lang;
    host.querySelectorAll('[data-zx]').forEach(el => { el.textContent = copy[lang][el.dataset.zx]; });
    canvas.setAttribute('aria-label', copy[lang].screen);
    keys.setAttribute('aria-label', copy[lang].keyboard);
    status.textContent = message ? [copy[lang][message], filename].filter(Boolean).join(' · ') : '';
  }
  function report(key, name) {
    message = key;
    filename = name;
    translate(language);
  }
  function release() {
    keyboard.clear();
    shift.setAttribute('aria-pressed', 'false');
  }

  function animate(time) {
    // Match the 50 Hz PAL machine on both 60 Hz and high-refresh displays.
    // Limit catch-up after a stalled frame or a suspended browser tab.
    lastTime = Math.max(lastTime, time - 80);
    while (time - lastTime >= 20) {
      keyboard.scan(machine.keys);
      machine.frame(pixels, () => context.putImageData(raster, -42, -32));
      lastTime += 20;
    }
    tick = requestAnimationFrame(animate);
  }
  function reset(bytes) {
    const fresh = new core.ZX81(rom);
    if (bytes) fresh.loadTape(bytes);
    machine = fresh;
    release();
    canvas.focus({preventScroll:true});
  }
  function resume() {
    if (!machine || document.hidden || tick !== undefined) return;
    lastTime = performance.now();
    tick = requestAnimationFrame(animate);
  }
  function suspend() {
    cancelAnimationFrame(tick);
    tick = undefined;
    release();
  }
  document.addEventListener('visibilitychange', () => document.hidden ? suspend() : resume());
  window.addEventListener('pagehide', suspend);
  window.addEventListener('pageshow', resume);
  window.addEventListener('blur', release);

  start.addEventListener('click', async () => {
    start.disabled = true;
    report('starting');
    try {
      core = await import('./machine.js');
      const response = await fetch(new URL('./zx81.rom', import.meta.url));
      if (!response.ok) throw new Error('ROM unavailable');
      rom = new Uint8Array(await response.arrayBuffer());
      context = canvas.getContext('2d');
      raster = context.createImageData(core.RASTER_WIDTH, core.RASTER_HEIGHT);
      pixels = new Uint32Array(raster.data.buffer);
      reset();
      consoleView.hidden = false;
      start.hidden = true;
      canvas.focus({preventScroll:true});
      report();
      resume();
    } catch {
      start.disabled = false;
      report('failed');
    }
  });
  canvas.addEventListener('keydown', event => {
    const chord = keyChord(event.code);
    if (!chord || event.metaKey || event.ctrlKey || event.altKey) return;
    event.preventDefault();
    if (!event.repeat) keyboard.change(event.code, chord);
  });
  canvas.addEventListener('keyup', event => keyboard.change(event.code, null));
  canvas.addEventListener('blur', release);

  keys.addEventListener('click', event => {
    const button = event.target.closest('[data-key]');
    if (!button) return;
    const key = button.dataset.key;
    const shifted = shift.getAttribute('aria-pressed') === 'true';
    if (key === 'Shift') {
      shift.setAttribute('aria-pressed', String(!shifted));
    } else {
      keyboard.tap(shifted ? ['Shift', key] : [key]);
      shift.setAttribute('aria-pressed', 'false');
    }
  });
  find('[data-zx="reset"]').addEventListener('click', () => {
    loadGeneration++;
    reset();
    report('resetDone');
  });
  find('[data-zx="load"]').addEventListener('click', () => upload.click());
  upload.addEventListener('change', async () => {
    const file = upload.files[0];
    if (!file) return;
    const generation = ++loadGeneration;
    upload.value = '';
    try {
      if (!/\.p$/i.test(file.name) || file.size > core.MAX_TAPE_SIZE) throw new Error('Invalid file');
      const bytes = new Uint8Array(await file.arrayBuffer());
      if (generation !== loadGeneration) return;
      reset(bytes);
      report('loaded', file.name);
    } catch {
      if (generation === loadGeneration) report('invalid');
    }
  });
  release();
  return {translate};
}
