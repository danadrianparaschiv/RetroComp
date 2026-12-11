const ui = {
  en: {
    yearUnconfirmed: 'year unconfirmed',
    guideNav: 'Guide', cabinetNav: 'Cabinet', aboutNav: 'About', kicker: 'Interactive exhibition',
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
    rightsTitle: 'Photographs and licensing', photoRights: 'Photographs by Dan Adrian Paraschiv. All rights reserved.', licenseLink: 'Project licenses',
    guide: 'The physical display is designed to have a Romanian and English voice guide. Visitors would press a talk button and speak into a HyperX QuadCast S. A Raspberry Pi 5 would handle the conversation, with replies played through a Google Home Mini.',
    missing: 'Object not found', nav: 'Main navigation', language: 'Language'
  },
  ro: {
    yearUnconfirmed: 'an neconfirmat',
    guideNav: 'Ghid', cabinetNav: 'Vitrină', aboutNav: 'Despre', kicker: 'Expoziție interactivă',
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
    rightsTitle: 'Fotografii și licențe', photoRights: 'Fotografii de Dan Adrian Paraschiv. Toate drepturile rezervate.', licenseLink: 'Licențele proiectului',
    guide: 'Proiectul vitrinei fizice include un ghid vocal în română și engleză. Vizitatorii ar apăsa un buton pentru a vorbi la un microfon HyperX QuadCast S. Un Raspberry Pi 5 ar gestiona conversația, iar răspunsurile s-ar auzi printr-un Google Home Mini.',
    missing: 'Obiectul nu a fost găsit', nav: 'Navigare principală', language: 'Limbă'
  }
};

let language = 'en';
function readLanguage() {
  try { language = localStorage.getItem('retrocomp-language') === 'ro' ? 'ro' : 'en'; } catch {}
}
const number = index => String(index + 1).padStart(2, '0');
const local = value => Array.isArray(value) ? value[language === 'ro' ? 1 : 0] : value;
const icon = (name, extra = '') => '<svg class="icon ' + extra + '" aria-hidden="true"><use href="#' + name + '"/></svg>';
const objectRoute = item => './item.html?id=' + encodeURIComponent(item.id);

// Background percentages align each square with its cell in the four-column artwork.
function illustration(item) {
  if (item.artwork) {
    return `<img class="shelf-art" alt="" src="./assets/${item.artwork}">`;
  }
  const column = item.artCell % 4;
  const row = Math.floor(item.artCell / 4);
  return `<span class="shelf-art" aria-hidden="true" style="background-position:${column * 100 / 3}% ${row * 100 / 3}%"></span>`;
}

function initLanguage(renderPage) {
  function render() {
    const t = ui[language];
    document.documentElement.lang = language;
    document.querySelectorAll('[data-ui]').forEach(el => el.textContent = t[el.dataset.ui]);
    document.querySelectorAll('[data-lang]').forEach(el => el.setAttribute('aria-pressed', String(el.dataset.lang === language)));
    document.querySelector('#main-nav').setAttribute('aria-label', t.nav);
    document.querySelector('.languages').setAttribute('aria-label', t.language);
    renderPage();
  }

  document.querySelector('.languages').addEventListener('click', event => {
    const button = event.target.closest('[data-lang]');
    if (!button) return;
    language = button.dataset.lang;
    try { localStorage.setItem('retrocomp-language', language); } catch {}
    render();
  });
  window.addEventListener('pageshow', event => {
    if (event.persisted) {
      readLanguage();
      render();
    }
  });
  readLanguage();
  render();
}
