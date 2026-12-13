// Dates refer to the campaign or promotion, not the YouTube upload.
const commercials = {
  zx81: {
    youtube: 'DElx9pk2oks', start: 26,
    caption: ['ZX81 print ads · ZX81 Museum, 1981–83', 'Reclame tipărite pentru ZX81 · ZX81 Museum, 1981–83']
  },
  'zx-spectrum': {
    youtube: 'N-aRK9lv5TI',
    caption: ['ZX Spectrum TV commercial · Spain, 1983', 'Reclamă TV pentru ZX Spectrum · Spania, 1983']
  },
  'zx-spectrum-plus': {
    youtube: 'V1GOHx-P_YU',
    caption: ['ZX Spectrum+ launch commercial · UK, 1984', 'Reclamă de lansare pentru ZX Spectrum+ · Regatul Unit, 1984']
  },
  'zx-spectrum-plus-2': {
    youtube: 'Ac6XUND-eIg',
    caption: ['ZX Spectrum +2 launch commercial · Spain, 1986', 'Reclamă de lansare pentru ZX Spectrum +2 · Spania, 1986']
  },
  famicom: {
    youtube: 'L0q1A08LDMY',
    caption: ['Famicom launch commercial · Japan, 1983', 'Reclamă de lansare pentru Famicom · Japonia, 1983']
  },
  'mega-drive-model-1': {
    youtube: 'ufzs_ej5jmk',
    caption: ['Mega Drive launch commercial · Japan, 1988', 'Reclamă de lansare pentru Mega Drive · Japonia, 1988']
  },
  c64dtv: {
    youtube: 'JsAiPblVz58',
    caption: ['Commodore 64 Direct-to-TV commercial · QVC', 'Reclamă pentru Commodore 64 Direct-to-TV · QVC']
  },
  'thec64-mini': {
    youtube: '6-K9CCLghiE',
    caption: ['THEC64 Mini official promo · Retro Games, 2017', 'Prezentare oficială THEC64 Mini · Retro Games, 2017']
  },
  'playstation-classic': {
    youtube: 'YTYnNZRJscQ',
    caption: ['PlayStation Classic reveal trailer · PlayStation Europe, 2018', 'Trailer de prezentare PlayStation Classic · PlayStation Europe, 2018']
  },
  'game-and-watch': {
    youtube: 'cwhU1qVXuXY',
    caption: ['Game & Watch commercial featuring the original Ball · Japan, 1980', 'Reclamă Game & Watch cu versiunea originală Ball · Japonia, 1980']
  },
  'game-boy': {
    youtube: 'UkOk_E_3J0E',
    caption: ['Game Boy launch commercial · Japan, 1989', 'Reclamă de lansare pentru Game Boy · Japonia, 1989']
  },
  'donkey-kong': {
    youtube: 'v_nuXCD83U0',
    caption: ['Donkey Kong and Oil Panic commercial · Japan, 1982', 'Reclamă pentru Donkey Kong și Oil Panic · Japonia, 1982']
  },
  wii: {
    youtube: 'uGSmC-FllNk',
    caption: ['Wii launch commercial · USA, 2006', 'Reclamă de lansare pentru Wii · SUA, 2006']
  }
};

// Each scan and thumbnail uses the system ID as its filename.
const printAds = {
  zx81: {
    caption: ['ZX81 and 16 KB RAM pack · Personal Computer World, July 1982',
      'ZX81 și extensia RAM de 16 KB · Personal Computer World, iulie 1982'],
    source: ['Nosher', 'https://nosher.net/archives/computers/adve_048']
  },
  'zx-spectrum': {
    caption: ['ZX Spectrum · Practical Computing, November 1982',
      'ZX Spectrum · Practical Computing, noiembrie 1982'],
    source: ['Nosher', 'https://nosher.net/archives/computers/sinclair_spec_praccomp_nov82']
  },
  'zx-spectrum-plus': {
    caption: ['Official Spectrum+ upgrade kit · Your Computer, March 1985',
      'Kitul oficial de modernizare pentru Spectrum+ · Your Computer, martie 1985'],
    source: ['Nosher', 'https://nosher.net/archives/computers/your_computer_1985-03_001']
  },
  'zx-spectrum-plus-2': {
    caption: ['ZX Spectrum +2 · Your Computer, June 1987',
      'ZX Spectrum +2 · Your Computer, iunie 1987'],
    source: ['Nosher', 'https://nosher.net/archives/computers/your_computer_1987-06-00_022_sinclar%2B2']
  },
  famicom: {
    caption: ['Nintendo Family Computer · Japanese launch flyer',
      'Nintendo Family Computer · Pliant de lansare din Japonia'],
    source: ['FamicomRoom', 'https://fc1983.com/tirashi.html']
  },
  'mega-drive-model-1': {
    caption: ['Mega Drive bundles · Hobby Consolas, Spain, issue 14',
      'Pachete Mega Drive · Hobby Consolas, Spania, nr. 14'],
    source: ['Modo Portátil', 'https://modoportatil.com/historia-mega-drive/']
  },
  c64dtv: {
    caption: ['C64DTV · Tulip promotion reprinted in TPUG Newsletter, Fall–Winter 2004, p. 3',
      'C64DTV · Prezentare promoțională Tulip republicată în TPUG Newsletter, toamnă–iarnă 2004, p. 3'],
    source: ['TPUG (PDF)', 'https://www.tpug.ca/tpug-media/nl/FallWinter2004.pdf#page=3']
  },
  'thec64-mini': {
    caption: ['THEC64 Mini and joystick · Retro Games sales sheet, 2017',
      'THEC64 Mini și joystickul inclus · Pliant comercial Retro Games, 2017'],
    source: ['Kjell & Company (PDF)', 'https://www.kjell.com/globalassets/mediaassets/710325_97800_datasheet_en.pdf#page=1']
  },
  'playstation-classic': {
    caption: ['PlayStation Classic with two controllers · Falabella Black Friday catalogue, 2019, p. 12',
      'PlayStation Classic cu două controlere · Catalogul Falabella de Black Friday, 2019, p. 12'],
    source: ['Falabella (PDF)', 'https://www.falabella.com/static/RDF/site/content/infoComplementaria/electro/pdf/catalogoElectroBlackFriday2019.pdf#page=12']
  },
  'game-and-watch': {
    caption: ['Original Game & Watch Ball (AC-01) · Japanese flyer, scan by Nelson and Kestrel Lee',
      'Modelul original Game & Watch Ball (AC-01) · Pliant japonez scanat de Nelson și Kestrel Lee'],
    source: ['QJ’s Game & Watch', 'https://www.oocities.org/qj_gw/flyers.html']
  },
  'game-boy': {
    caption: ['Game Boy and accessories · Hobby Consolas, Spain, issue 5',
      'Game Boy și accesorii · Hobby Consolas, Spania, nr. 5'],
    source: ['Modo Portátil', 'https://modoportatil.com/historia-game-boy/']
  },
  'donkey-kong': {
    caption: ['Game & Watch Donkey Kong · Two-screen handheld',
      'Game & Watch Donkey Kong · Consola portabilă cu două ecrane'],
    source: ['Retro Replay', 'https://retro-replay.com/magazine-ad-scans/misc-systems/handheld-electronic-games/donkey-kong-game-watch/']
  },
  wii: {
    caption: ['Wii · UK magazine ad, January 2007',
      'Wii · Reclamă din presa britanică, ianuarie 2007'],
    source: ['Retro Replay', 'https://retro-replay.com/magazine-ad-scans/nintendo/wii/hardware-peripherals/nintendo-wii-january-2007-uk/']
  }
};

function galleryMedia(item) {
  const ad = commercials[item.id] || commercials[item.system];
  const printId = printAds[item.id] ? item.id : item.system;
  const print = printAds[printId];
  const base = './assets/photos/' + item.id + '/';
  const media = item.photos?.length
    ? item.photos.map(([file, en, ro]) => ({
        kind: 'photo', caption: local([en, ro]), src: base + file + '.webp',
        thumb: base + 'thumbs/' + file + '.webp'
      }))
    : [{kind: 'art', caption: ui[language].object + ' ' + number(exhibits.indexOf(item)) + ' · ' + ui[language].detail}];

  if (print) {
    const prefix = printId === item.id ? local(['Print ad', 'Reclamă tipărită'])
      : local(['System print ad', 'Reclamă tipărită pentru sistem']);
    media.unshift({
      kind: 'print', caption: prefix + ' · ' + local(print.caption), source: print.source,
      src: './assets/print-ads/' + printId + '.webp',
      thumb: './assets/print-ads/thumbs/' + printId + '.webp'
    });
  }
  if (ad) {
    const prefix = item.system && !commercials[item.id] ? local(['System video · ', 'Video despre sistem · ']) : '';
    media.unshift({
      kind: 'video', caption: prefix + local(ad.caption),
      thumb: 'https://i.ytimg.com/vi/' + ad.youtube + '/hqdefault.jpg',
      watch: 'https://www.youtube.com/watch?v=' + ad.youtube + (ad.start ? '&t=' + ad.start + 's' : ''),
      embed: 'https://www.youtube-nocookie.com/embed/' + ad.youtube + '?autoplay=1&playsinline=1' + (ad.start ? '&start=' + ad.start : '')
    });
  }
  return media;
}

function showMediaGallery(gallery, item, initialIndex) {
  const media = galleryMedia(item);
  const preview = entry => entry.kind === 'art' ? illustration(item) : `<img alt="" src="${entry.thumb}">`;
  gallery.innerHTML = `
    <figure>
      <div class="media-stage"></div>
      <figcaption class="photo-caption" aria-live="polite"></figcaption>
    </figure>
    <div class="photo-thumbs" role="group" aria-label="${local(['Choose media', 'Alege conținutul media'])}">
      ${media.map(entry => `<button type="button" class="${entry.kind}-thumb" aria-label="${entry.caption}">${preview(entry)}</button>`).join('')}
    </div>
    <small class="photo-credit" hidden>© Dan Adrian Paraschiv · ${local(['All rights reserved.', 'Toate drepturile rezervate.'])}</small>`;
  const stage = gallery.querySelector('.media-stage');
  const caption = gallery.querySelector('figcaption');
  const thumbs = Array.from(gallery.querySelectorAll('.photo-thumbs button'));
  const images = media.filter(entry => entry.kind === 'print' || entry.kind === 'photo');
  let current;
  const dialog = imageViewer(gallery, item, images.length, delta => {
    const next = (images.indexOf(media[current]) + delta + images.length) % images.length;
    select(media.indexOf(images[next]));
  });

  function select(index) {
    if (current === index) return;
    current = index;
    gallery.dataset.index = current;
    const entry = media[current];
    const label = (current + 1) + ' / ' + media.length + ' · ' + entry.caption;
    caption.textContent = label;
    thumbs.forEach((thumb, i) => thumb.setAttribute('aria-pressed', String(i === current)));
    gallery.querySelector('.photo-credit').hidden = entry.kind !== 'photo';
    if (entry.kind === 'video') {
      stage.innerHTML = `<button type="button" class="video-cover" aria-label="${local(['Play video', 'Redă videoclipul'])} · ${entry.caption}">${preview(entry)}</button>`;
      stage.querySelector('button').addEventListener('click', () => {
        stage.innerHTML = `<iframe title="${entry.caption}" src="${entry.embed}" referrerpolicy="strict-origin-when-cross-origin" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`;
        stage.querySelector('iframe').focus();
      });
      caption.insertAdjacentHTML('beforeend', `<a class="source" href="${entry.watch}" target="_blank" rel="noopener noreferrer">${local(['Watch on YouTube', 'Vezi pe YouTube'])} ${icon('external')}</a>`);
    } else if (entry.kind === 'art') {
      stage.innerHTML = illustration(item);
    } else {
      const isPrint = entry.kind === 'print';
      if (isPrint) {
        const [archive, url] = entry.source;
        caption.insertAdjacentHTML('beforeend', `<a class="source" href="${url}" target="_blank" rel="noopener noreferrer">${local(['Source', 'Sursă'])} · ${archive} ${icon('external')}</a>`);
      }
      if (!stage.querySelector('.photo-cover')) {
        stage.innerHTML = '<button type="button" class="photo-cover" aria-haspopup="dialog"><img alt=""><span></span></button>';
        stage.querySelector('button').addEventListener('click', () => dialog.showModal());
      }
      stage.querySelector('span').textContent = isPrint ? local(['Enlarge ad', 'Mărește reclama']) : local(['Enlarge photo', 'Mărește fotografia']);
      const scan = dialog.querySelector('.full-scan');
      scan.hidden = !isPrint;
      if (isPrint) scan.href = entry.src;
      for (const img of [stage.querySelector('img'), dialog.querySelector('.photo-large')]) {
        img.src = entry.src;
        img.alt = entry.caption;
      }
      dialog.querySelector('p').textContent = label;
    }
  }

  thumbs.forEach((thumb, i) => thumb.addEventListener('click', () => select(i)));
  select(initialIndex);
}

function imageViewer(gallery, item, count, move) {
  gallery.insertAdjacentHTML('beforeend', `
    <dialog class="photo-viewer" aria-label="${local(item.name)}">
      <div class="viewer-toolbar">
        <a class="full-scan source" hidden target="_blank" rel="noopener noreferrer">${local(['Open full-size ad', 'Deschide reclama la dimensiune originală'])} ${icon('external')}</a>
        <button type="button" class="photo-close" autofocus>${local(['Close', 'Închide'])} ×</button>
      </div>
      <img class="photo-large" alt="">
      <div class="photo-controls">
        <button type="button" class="photo-prev" aria-label="${local(['Previous image', 'Imaginea precedentă'])}">←</button>
        <p aria-live="polite"></p>
        <button type="button" class="photo-next" aria-label="${local(['Next image', 'Imaginea următoare'])}">→</button>
      </div>
    </dialog>`);
  const dialog = gallery.querySelector('dialog');
  const large = dialog.querySelector('.photo-large');
  dialog.querySelector('.photo-close').addEventListener('click', () => dialog.close());
  if (count < 2) {
    dialog.querySelectorAll('.photo-controls button').forEach(button => button.hidden = true);
    return dialog;
  }
  dialog.querySelector('.photo-prev').addEventListener('click', () => move(-1));
  dialog.querySelector('.photo-next').addEventListener('click', () => move(1));
  dialog.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      move(event.key === 'ArrowRight' ? 1 : -1);
    }
  });
  let start;
  large.addEventListener('touchstart', event => { start = event.touches.length === 1 ? event.touches[0] : null; }, {passive:true});
  large.addEventListener('touchend', event => {
    if (!start || event.touches.length) return;
    const dx = event.changedTouches[0].clientX - start.clientX;
    const dy = event.changedTouches[0].clientY - start.clientY;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) move(dx < 0 ? 1 : -1);
    start = null;
  }, {passive:true});
  return dialog;
}
