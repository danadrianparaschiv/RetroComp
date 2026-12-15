(() => {
  const launcher = document.querySelector('#open-guide');
  const currentId = document.querySelector('#item')?.dataset.item;
  const item = exhibits.find(record => record.id === currentId);
  const history = [];
  let pending = false;
  let status = '';

  const words = {
    en: {
      title: 'Ask the guide', collection: 'The collection', send: 'Send', close: 'Close',
      question: 'Your question', placeholder: 'What would you like to know?', guide: 'Guide', you: 'You',
      waiting: 'Reading the catalog…', offline: 'Explore the catalog with the questions below. Live chat is offline.',
      error: 'The guide could not connect. Try again or choose a catalog question.',
      limit: 'The guide has reached its daily limit. The catalog questions are still available.',
      disclosure: 'Free-text questions and recent turns are sent to OpenAI.'
    },
    ro: {
      title: 'Întreabă ghidul', collection: 'Colecția', send: 'Trimite', close: 'Închide',
      question: 'Întrebarea ta', placeholder: 'Ce ai vrea să afli?', guide: 'Ghid', you: 'Tu',
      waiting: 'Consult catalogul…', offline: 'Explorează catalogul folosind întrebările de mai jos. Conversația live este indisponibilă.',
      error: 'Conexiunea cu ghidul a eșuat. Încearcă din nou sau alege o întrebare din catalog.',
      limit: 'Ghidul a atins limita zilnică. Întrebările din catalog sunt în continuare disponibile.',
      disclosure: 'Întrebările libere și ultimele replici sunt trimise către OpenAI.'
    }
  };

  function starter(label, answer, records) {
    return { question: local(label), answer, items: records.map(record => record.id) };
  }

  function starters() {
    if (item) {
      const ref = itemReferences[item.id];
      const choices = [
        starter(['What is its story?', 'Care este povestea sa?'], local(item.history), [item])
      ];
      if (item.note) choices.push(starter(['What do we know about this specimen?', 'Ce știm despre acest exemplar?'], local(item.note), [item]));
      if (ref?.price) choices.push(starter(['How much did it cost at launch?', 'Cât costa la lansare?'], local(ref.price.text), [item]));
      if (choices.length < 3 && ref?.specs) {
        const specs = Object.entries(ref.specs).map(([field, value]) => local(specLabels[field]) + ' · ' + local(value));
        choices.push(starter(['What are its specifications?', 'Ce specificații are?'], specs.join('\n'), [item]));
      }
      if (ref?.sales) choices.push(starter(['How many were sold?', 'Câte unități s-au vândut?'], local(ref.sales.text), [item]));
      return choices;
    }
    const tour = ['zx81', 'famicom', 'thec64-mini'].map(id => exhibits.find(record => record.id === id)).filter(Boolean);
    const computers = exhibits.filter(record => record.category[0] === 'Home computer');
    const revivals = exhibits.filter(record => record.category[0] === 'Modern recreation');
    const names = records => records.map(record => local(record.name)).join(', ') + '.';
    return [
      starter(['Give me a three-stop tour.', 'Propune-mi un tur cu trei opriri.'],
        tour.map(record => local(record.name) + ' — ' + local(record.history)).join('\n\n'), tour),
      starter(['Which home computers can I explore?', 'Ce calculatoare personale pot explora?'], names(computers), computers),
      starter(['Which systems are modern recreations?', 'Ce sisteme sunt recreări moderne?'], names(revivals), revivals)
    ];
  }

  const dialog = document.createElement('dialog');
  dialog.className = 'guide-panel';
  dialog.setAttribute('aria-labelledby', 'guide-title');
  dialog.innerHTML = `
    <header class="guide-head"><div><p class="eyebrow guide-context"></p><h2 id="guide-title"></h2></div>
      <button type="button" class="guide-close">×</button></header>
    <div class="guide-scroll"><div class="guide-log" role="log"></div>
      <p class="guide-offline"></p><div class="guide-starters"></div></div>
    <p class="guide-status" role="status"></p>
    <form class="guide-form"><label for="guide-question"></label>
      <div class="guide-compose"><input id="guide-question" maxlength="800" required autocomplete="off">
        <button type="submit"></button></div><small></small></form>`;
  document.body.append(dialog);
  const find = selector => dialog.querySelector(selector);
  const form = find('form');
  const input = find('input');
  const send = find('button[type=submit]');
  const choices = find('.guide-starters');
  const log = find('.guide-log');

  function updateControls() {
    input.readOnly = pending;
    send.disabled = pending;
    for (const button of choices.children) button.disabled = pending;
    find('.guide-status').textContent = words[language][status] || '';
  }

  function render() {
    const t = words[language];
    find('.guide-context').textContent = item ? local(item.name) : t.collection;
    find('h2').textContent = t.title;
    find('.guide-close').setAttribute('aria-label', t.close);
    find('label').textContent = t.question;
    input.placeholder = t.placeholder;
    send.textContent = t.send;
    find('small').textContent = t.disclosure;
    form.hidden = !guideApiUrl;
    find('.guide-offline').textContent = guideApiUrl ? '' : t.offline;
    choices.replaceChildren();
    for (const choice of starters()) {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = choice.question;
      button.addEventListener('click', () => ask(choice.question, choice));
      choices.append(button);
    }
    updateControls();
  }

  function message(speaker, text, items = []) {
    const block = document.createElement('div');
    block.className = 'guide-message ' + speaker;
    const label = document.createElement('strong');
    label.textContent = words[language][speaker];
    const copy = document.createElement('p');
    copy.textContent = text;
    block.append(label, copy);
    for (const id of items) {
      const record = exhibits.find(candidate => candidate.id === id);
      if (!record) continue;
      const link = document.createElement('a');
      link.href = objectRoute(record);
      link.textContent = local(record.name);
      block.append(link);
    }
    log.append(block);
    block.scrollIntoView({ block: 'nearest' });
  }

  async function ask(question, choice) {
    if (pending || !question) return;
    let result = choice;
    status = '';
    if (!choice) {
      pending = true;
      status = 'waiting';
      updateControls();
      try {
        const response = await fetch(guideApiUrl, {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          signal: AbortSignal.timeout(32000),
          body: JSON.stringify({ item: item?.id ?? null, language, question, history: history.slice(-4) })
        });
        if (!response.ok) throw new Error(response.status === 429 ? 'limit' : 'error');
        result = await response.json();
        if (typeof result?.answer !== 'string' || !Array.isArray(result.items)) throw new Error('error');
        input.value = '';
        status = '';
      } catch (error) {
        status = error.message === 'limit' ? 'limit' : 'error';
        return;
      } finally {
        pending = false;
        updateControls();
      }
    }
    message('you', question);
    message('guide', result.answer, result.items);
    history.push({ question, answer: result.answer.slice(0, 2400) });
    updateControls();
    if (dialog.open && !choice) input.focus({ preventScroll: true });
  }

  launcher.addEventListener('click', () => {
    render();
    dialog.showModal();
  });
  find('.guide-close').addEventListener('click', () => dialog.close());
  form.addEventListener('submit', event => {
    event.preventDefault();
    ask(input.value.trim());
  });
})();
