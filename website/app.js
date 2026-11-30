const panel = document.querySelector('#panel');
const panelBody = document.querySelector('#panel-body');
const panelLabel = document.querySelector('#panel-label');
const closeButton = document.querySelector('.close-button');
const markerToggle = document.querySelector('.marker-toggle');
const objects = document.querySelector('#objects');
const systems = exhibits.filter(item => !item.system);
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
    <p>${t.about}</p><h3>${t.recordsTitle}</h3><p>${t.records}</p><h3>${t.guideTitle}</h3><p>${t.guide}</p>
    <h3>${t.rightsTitle}</h3><p>${t.photoRights} <a href="https://github.com/danadrianparaschiv/RetroComp/blob/main/LICENSE">${t.licenseLink}</a></p></section>`;
}

function renderRoute() {
  const hash = location.hash;
  const legacyItem = exhibits.find(item => hash === '#object/' + item.id);
  if (legacyItem) {
    location.replace(objectRoute(legacyItem));
    return;
  }
  const t = ui[language];
  let content;
  if (hash === '#index') content = objectIndex();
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
  document.querySelector('#title').innerHTML = t.title;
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
initLanguage(renderLanguage);
