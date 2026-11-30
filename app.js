const ui = {
  en: {
    yearUnconfirmed: 'year unconfirmed',
    cabinetNav: 'Cabinet', aboutNav: 'About', kicker: 'Interactive exhibition',
    title: 'The Retro<br><em>Cabinet<span>.</span></em>', page: 'The Retro Cabinet',
    introduction: 'A personal collection of home computers, game consoles and their modern revivals.',
    systems: 'Systems', accessories: 'Accessories and cartridges', system: 'System',
    indexBtn: 'Collection catalog', figure: 'Fig. 01', caption: 'Proposed cabinet layout',
    hint: 'Select an object to explore', markers: 'Markers', close: 'Close',
    object: 'Object', objects: 'objects', note: 'Collection note', detail: 'AI-generated cabinet illustration',
    previous: 'Previous', next: 'Next', reference: 'Model history', cabinetLabel: 'Interactive collection cabinet',
    indexLabel: 'Exhibition catalogue', aboutLabel: 'Exhibition notes', aboutTitle: 'About the cabinet',
    about: 'The illustrated cabinet shows the collection’s computers and game systems in a proposed black IKEA TROFAST display. Select a system to read its story. The full catalog also includes accessories and game cartridges.',
    recordsTitle: 'Reading the object notes',
    records: 'Each entry tells the history of the model and records what is known about the individual piece. System records link to their accessories and game cartridges. Some details, including the edition of Game & Watch: Ball, are still being checked.',
    guideTitle: 'The planned audio guide',
    guide: 'The physical display is designed to have a Romanian and English voice guide. Visitors would press a talk button and speak into a HyperX QuadCast S. A Raspberry Pi 5 would handle the conversation, with replies played through a Google Home Mini.',
    nav: 'Main navigation', language: 'Language'
  },
  ro: {
    yearUnconfirmed: 'an neconfirmat',
    cabinetNav: 'Vitrină', aboutNav: 'Despre', kicker: 'Expoziție interactivă',
    title: 'Vitrina<br><em>retro<span>.</span></em>', page: 'Vitrina retro',
    introduction: 'O colecție personală de calculatoare, console de jocuri și recreări moderne ale acestora.',
    systems: 'Sisteme', accessories: 'Accesorii și cartușe', system: 'Sistem',
    indexBtn: 'Catalogul colecției', figure: 'Fig. 01', caption: 'Amenajare propusă',
    hint: 'Selectează un obiect pentru a-l explora', markers: 'Marcaje', close: 'Închide',
    object: 'Obiect', objects: 'obiecte', note: 'Despre exemplar', detail: 'Ilustrație a vitrinei generată cu IA',
    previous: 'Înapoi', next: 'Înainte', reference: 'Istoria modelului', cabinetLabel: 'Vitrina interactivă a colecției',
    indexLabel: 'Catalogul expoziției', aboutLabel: 'Despre expoziție', aboutTitle: 'Despre vitrină',
    about: 'Vitrina ilustrată prezintă calculatoarele și sistemele de joc din colecție într-o amenajare propusă cu mobilier negru IKEA TROFAST. Selectează un sistem pentru a-i citi povestea. Catalogul complet include și accesorii și cartușe de joc.',
    recordsTitle: 'Cum se citesc fișele',
    records: 'Fiecare fișă prezintă istoria modelului și detaliile cunoscute despre exemplar. Fișele sistemelor includ legături către accesoriile și cartușele de joc aferente. Unele detalii, inclusiv ediția jocului Game & Watch: Ball, urmează să fie confirmate.',
    guideTitle: 'Ghidul audio propus',
    guide: 'Proiectul vitrinei fizice include un ghid vocal în română și engleză. Vizitatorii ar apăsa un buton pentru a vorbi la un microfon HyperX QuadCast S. Un Raspberry Pi 5 ar gestiona conversația, iar răspunsurile s-ar auzi printr-un Google Home Mini.',
    nav: 'Navigare principală', language: 'Limbă'
  }
};

const panel = document.querySelector('#panel');
const panelBody = document.querySelector('#panel-body');
const panelLabel = document.querySelector('#panel-label');
const closeButton = document.querySelector('.close-button');
const markerToggle = document.querySelector('.marker-toggle');
const objects = document.querySelector('#objects');
const systems = exhibits.filter(item => !item.system);
let language = 'en';
try { if (localStorage.getItem('retrocomp-language') === 'ro') language = 'ro'; } catch {}
const number = index => String(index + 1).padStart(2, '0');
const local = value => Array.isArray(value) ? value[language === 'ro' ? 1 : 0] : value;
const icon = (name, extra = '') => '<svg class="icon ' + extra + '" aria-hidden="true"><use href="#' + name + '"/></svg>';
const objectRoute = item => '#object/' + item.id;

// Background percentages align each square with its cell in the four-column artwork.
function illustration(item) {
  const column = item.artCell % 4;
  const row = Math.floor(item.artCell / 4);
  return `<span class="shelf-art" aria-hidden="true" style="background-position:${column * 100 / 3}% ${row * 100 / 3}%"></span>`;
}

function drawObjects() {
  objects.innerHTML = systems.map((item, i) => `
    <li><a class="object" href="${objectRoute(item)}">
      ${illustration(item)}
      <span class="marker" aria-hidden="true">${number(i)}</span>
      <span class="shelf-label">${local(item.name)} (${item.year || ui[language].yearUnconfirmed})</span>
    </a></li>`).join('');
}

function objectIndex() {
  const t = ui[language];
  panelLabel.textContent = t.indexLabel;
  function group(title, items) {
    const rows = items.map(item => `
      <li><a href="${objectRoute(item)}">
        <span class="list-number">${number(exhibits.indexOf(item))}</span>
        ${illustration(item)}
        <span class="list-name">${local(item.name)}</span>
        <span class="list-year">${item.year || '—'}</span>${icon('arrow')}
      </a></li>`).join('');
    return `<section class="index-group"><h3>${title} (${items.length})</h3><ul class="object-list">${rows}</ul></section>`;
  }
  return `<section class="panel-content"><div class="index-head"><h2 id="panel-title">${t.indexBtn}</h2>
    <span class="count">${exhibits.length} ${t.objects}</span></div>
    ${group(t.systems, systems)}
    ${group(t.accessories, exhibits.filter(item => item.system))}</section>`;
}

function aboutPanel() {
  const t = ui[language];
  panelLabel.textContent = t.aboutLabel;
  return `<section class="panel-content about-content"><h2 id="panel-title">${t.aboutTitle}</h2>
    <p>${t.about}</p><h3>${t.recordsTitle}</h3><p>${t.records}</p><h3>${t.guideTitle}</h3><p>${t.guide}</p></section>`;
}

function objectRecord(item, i) {
  const t = ui[language];
  const prev = exhibits[(i - 1 + exhibits.length) % exhibits.length];
  const next = exhibits[(i + 1) % exhibits.length];
  panelLabel.textContent = t.object + ' ' + number(i) + ' / ' + number(exhibits.length - 1);
  const related = item.system
    ? exhibits.filter(record => record.id === item.system)
    : exhibits.filter(record => record.system === item.id);
  const metadata = [item.inventoryId, local(item.category), item.year].filter(Boolean).join(' · ');
  return `<article class="panel-content"><div class="record-main">
    <figure class="record-picture">${illustration(item)}<figcaption>${t.detail}</figcaption></figure>
    <div><div class="record-type">${metadata}</div>
    <h2 id="panel-title">${local(item.name)}</h2><p>${local(item.history)}</p></div></div>
    ${item.note ? `<section class="record-note"><h3>${t.note}</h3><p>${local(item.note)}</p></section>` : ''}
    ${item.source ? `<a class="source" href="${item.source[1]}" target="_blank" rel="noopener noreferrer">${t.reference} · ${item.source[0]} ${icon('external')}</a>` : ''}
    ${related.length ? `<section class="record-note"><h3>${item.system ? t.system : t.accessories}</h3>
      <ul class="related-list">${related.map(record => `<li><a href="${objectRoute(record)}">${local(record.name)}</a></li>`).join('')}</ul></section>` : ''}
    </article><div class="panel-nav"><a href="${objectRoute(prev)}">${icon('arrow', 'back-arrow')} ${t.previous}</a>
    <a href="#index">${icon('list')} ${t.indexBtn}</a><a href="${objectRoute(next)}">${t.next} ${icon('arrow')}</a></div>`;
}

function renderRoute() {
  const hash = location.hash;
  const index = exhibits.findIndex(item => hash === objectRoute(item));
  const t = ui[language];
  let content;
  if (index >= 0) content = objectRecord(exhibits[index], index);
  else if (hash === '#index') content = objectIndex();
  else if (hash === '#about') content = aboutPanel();
  if (!content) {
    if (panel.open) panel.close();
    document.title = t.page + ' · RetroComp';
    return;
  }
  panelBody.innerHTML = content;
  document.title = document.querySelector('#panel-title').textContent + ' · RetroComp';
  if (!panel.open) panel.showModal();
  closeButton.focus({preventScroll:true});
  panel.scrollTop = 0;
}

function renderLanguage() {
  const t = ui[language];
  document.documentElement.lang = language;
  document.querySelectorAll('[data-ui]').forEach(el => el.textContent = t[el.dataset.ui]);
  document.querySelectorAll('[data-lang]').forEach(el => el.setAttribute('aria-pressed', String(el.dataset.lang === language)));
  document.querySelector('#title').innerHTML = t.title;
  document.querySelector('#main-nav').setAttribute('aria-label', t.nav);
  document.querySelector('.languages').setAttribute('aria-label', t.language);
  objects.setAttribute('aria-label', t.cabinetLabel);
  closeButton.setAttribute('aria-label', t.close);
  drawObjects();
  renderRoute();
}

function closePanel() {
  if (history.state?.cabinetPanel) history.back();
  else {
    history.replaceState(null, '', location.pathname + location.search);
    renderRoute();
  }
}

document.addEventListener('click', event => {
  const languageButton = event.target.closest('[data-lang]');
  if (languageButton) {
    language = languageButton.dataset.lang;
    try { localStorage.setItem('retrocomp-language', language); } catch {}
    renderLanguage();
    return;
  }
  const link = event.target.closest('a[href^="#"]');
  if (!link || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  if (link.hash === '#cabinet') {
    if (panel.open) closePanel();
    return;
  }
  // Keep a single history entry for the open viewer so Back returns to the cabinet.
  if (panel.open) history.replaceState(history.state, '', link.hash);
  else history.pushState({cabinetPanel:true}, '', link.hash);
  renderRoute();
});
markerToggle.addEventListener('click', () => {
  const hidden = objects.classList.toggle('hide-markers');
  markerToggle.setAttribute('aria-checked', String(!hidden));
});
panel.addEventListener('cancel', event => { event.preventDefault(); closePanel(); });
panel.addEventListener('click', event => {
  if (event.target !== panel) return;
  const r = panel.getBoundingClientRect();
  if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) closePanel();
});
closeButton.addEventListener('click', closePanel);
window.addEventListener('hashchange', renderRoute);
window.addEventListener('popstate', renderRoute);
renderLanguage();
