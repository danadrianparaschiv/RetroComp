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

function galleryMedia(item) {
  const ad = commercials[item.id] || commercials[item.system];
  const base = './assets/photos/' + item.id + '/';
  const media = item.photos?.length
    ? item.photos.map(([file, en, ro]) => ({
        kind: 'photo', caption: local([en, ro]), src: base + file + '.webp',
        thumb: base + 'thumbs/' + file + '.webp'
      }))
    : [{kind: 'art', caption: ui[language].object + ' ' + number(exhibits.indexOf(item)) + ' · ' + ui[language].detail}];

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
  const firstPhoto = media.findIndex(entry => entry.kind === 'photo');
  let current;
  // The enlarged viewer cycles only through the photographs after the video.
  const dialog = firstPhoto < 0 ? null : photoViewer(gallery, item, delta => {
    const count = media.length - firstPhoto;
    select(firstPhoto + (current - firstPhoto + delta + count) % count);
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
      if (!stage.querySelector('.photo-cover')) {
        stage.innerHTML = `<button type="button" class="photo-cover" aria-haspopup="dialog"><img alt=""><span>${local(['Enlarge photo', 'Mărește fotografia'])}</span></button>`;
        stage.querySelector('button').addEventListener('click', () => dialog.showModal());
      }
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

function photoViewer(gallery, item, move) {
  gallery.insertAdjacentHTML('beforeend', `
    <dialog class="photo-viewer" aria-label="${local(item.name)}">
      <button type="button" class="photo-close" autofocus>${local(['Close', 'Închide'])} ×</button>
      <img class="photo-large" alt="">
      <div class="photo-controls">
        <button type="button" class="photo-prev" aria-label="${local(['Previous photo', 'Fotografia precedentă'])}">←</button>
        <p aria-live="polite"></p>
        <button type="button" class="photo-next" aria-label="${local(['Next photo', 'Fotografia următoare'])}">→</button>
      </div>
    </dialog>`);
  const dialog = gallery.querySelector('dialog');
  const large = dialog.querySelector('.photo-large');
  dialog.querySelector('.photo-close').addEventListener('click', () => dialog.close());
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
