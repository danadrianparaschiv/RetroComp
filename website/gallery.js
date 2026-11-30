function showPhotoGallery(gallery, item, initialIndex) {
  const base = './assets/photos/' + item.id + '/';
  const photos = item.photos.map(([file, en, ro]) => ({file: file + '.webp', caption: local([en, ro])}));
  const enlarge = local(['Enlarge photo', 'Mărește fotografia']);
  const credit = '© Dan Adrian Paraschiv · ' + local(['All rights reserved.', 'Toate drepturile rezervate.']);
  gallery.innerHTML = `
    <figure>
      <button type="button" class="photo-cover" aria-haspopup="dialog"><img alt=""><span>${enlarge}</span></button>
      <figcaption class="photo-caption" aria-live="polite"></figcaption>
    </figure>
    <div class="photo-thumbs" role="group" aria-label="${local(['Choose a photo', 'Alege o fotografie'])}">
      ${photos.map(({file, caption}) => `<button type="button" aria-label="${caption}"><img alt="" src="${base}thumbs/${file}"></button>`).join('')}
    </div>
    <small class="photo-credit">${credit}</small>
    <dialog class="photo-viewer" aria-label="${local(item.name)}">
      <button type="button" class="photo-close" autofocus>${local(['Close', 'Închide'])} ×</button>
      <img class="photo-large" alt="">
      <div class="photo-controls">
        <button type="button" class="photo-prev" aria-label="${local(['Previous photo', 'Fotografia precedentă'])}">←</button>
        <p aria-live="polite"></p>
        <button type="button" class="photo-next" aria-label="${local(['Next photo', 'Fotografia următoare'])}">→</button>
      </div>
    </dialog>`;
  const cover = gallery.querySelector('.photo-cover');
  const dialog = gallery.querySelector('dialog');
  const large = dialog.querySelector('.photo-large');
  const thumbs = Array.from(gallery.querySelectorAll('.photo-thumbs button'));
  let current = initialIndex;

  function select(index) {
    current = (index + photos.length) % photos.length;
    gallery.dataset.index = current;
    const {file, caption} = photos[current];
    const label = (current + 1) + ' / ' + photos.length + ' · ' + caption;
    const preview = cover.querySelector('img');
    preview.src = base + file;
    preview.alt = caption;
    large.src = preview.src;
    large.alt = caption;
    gallery.querySelector('figcaption').textContent = label;
    dialog.querySelector('p').textContent = label;
    thumbs.forEach((thumb, i) => thumb.setAttribute('aria-pressed', String(i === current)));
  }

  thumbs.forEach((thumb, i) => thumb.addEventListener('click', () => select(i)));
  cover.addEventListener('click', () => dialog.showModal());
  dialog.querySelector('.photo-close').addEventListener('click', () => dialog.close());
  dialog.querySelector('.photo-prev').addEventListener('click', () => select(current - 1));
  dialog.querySelector('.photo-next').addEventListener('click', () => select(current + 1));
  dialog.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      select(current + (event.key === 'ArrowRight' ? 1 : -1));
    }
  });
  let start;
  large.addEventListener('touchstart', event => { start = event.touches.length === 1 ? event.touches[0] : null; }, {passive:true});
  large.addEventListener('touchend', event => {
    if (!start || event.touches.length) return;
    const dx = event.changedTouches[0].clientX - start.clientX;
    const dy = event.changedTouches[0].clientY - start.clientY;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) select(current + (dx < 0 ? 1 : -1));
    start = null;
  }, {passive:true});
  select(current);
}
