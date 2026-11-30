const itemPage = document.querySelector('#item');
const record = document.querySelector('#item-record');
const recordNav = itemPage.querySelector('.record-nav');
const itemId = new URLSearchParams(location.search).get('id');
const index = exhibits.findIndex(record => record.id === itemId);

function renderItem() {
  const t = ui[language];
  const catalogLink = `<a class="catalog-link" href="./#index">${icon('arrow', 'back-arrow')} ${t.indexBtn}</a>`;
  const item = exhibits[index];
  if (!item) {
    document.title = t.missing + ' · RetroComp';
    record.innerHTML = `<h1>${t.missing}</h1>${catalogLink}`;
    return;
  }

  const name = local(item.name);
  const related = item.system
    ? exhibits.filter(record => record.id === item.system)
    : exhibits.filter(record => record.system === item.id);
  const metadata = [item.inventoryId, local(item.category), item.year || t.yearUnconfirmed].filter(Boolean);
  const previous = exhibits[(index - 1 + exhibits.length) % exhibits.length];
  const next = exhibits[(index + 1) % exhibits.length];

  document.title = name + ' · RetroComp';
  document.querySelector('meta[name="description"]').content = local(item.history);
  itemPage.dataset.item = item.id;
  record.innerHTML = `
    ${catalogLink}
    <article class="record-main">
      <figure class="record-picture">
        ${illustration(item)}
        <figcaption><span>${t.object} ${number(index)}</span>${t.detail}</figcaption>
      </figure>
      <div class="record-copy">
        <p class="record-type">${metadata.join(' · ')}</p>
        <h1>${name}</h1>
        <p>${local(item.history)}</p>
        ${item.source ? `<a class="source" href="${item.source[1]}" target="_blank" rel="noopener noreferrer">${t.reference} · ${item.source[0]} ${icon('external')}</a>` : ''}
        ${item.note ? `<section class="record-note"><h2>${t.note}</h2><p>${local(item.note)}</p></section>` : ''}
        ${related.length ? `<section class="record-note"><h2>${item.system ? t.system : t.accessories}</h2>
          <ul class="related-list">${related.map(record => `<li><a href="${objectRoute(record)}">${local(record.name)}</a></li>`).join('')}</ul>
        </section>` : ''}
      </div>
    </article>`;
  recordNav.hidden = false;
  recordNav.setAttribute('aria-label', t.indexLabel);
  recordNav.innerHTML = `
      <a rel="prev" href="${objectRoute(previous)}"><span>${icon('arrow', 'back-arrow')} ${t.previous}</span>${local(previous.name)}</a>
      <a rel="next" href="${objectRoute(next)}"><span>${t.next} ${icon('arrow')}</span>${local(next.name)}</a>
    `;
  if (item.id === 'zx81') {
    import('./zx81/panel.js').then(({ showPanel }) => {
      showPanel(document.querySelector('#item-feature'), language);
    });
  }
}

initLanguage(renderItem);
