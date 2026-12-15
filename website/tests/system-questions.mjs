import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { runInNewContext } from 'node:vm';

// Load the classic scripts in their normal page order, sharing one global scope.
const scripts = ['catalog.js', 'shared.js', 'item-references.js']
  .map(file => readFileSync(new URL('../' + file, import.meta.url), 'utf8'));
const { exhibits, itemReferences, sources, render } = runInNewContext([
  ...scripts,
  `({ exhibits, itemReferences, sources, render(entry, lang) {
    language = lang;
    return renderReferences(entry, false);
  } })`
].join('\n'));

test('Each record shows localized sales with sources for reported figures', () => {
  for (const { id, system } of exhibits) {
    const entry = itemReferences[id];
    const { text, refs = [] } = entry.sales;
    assert.notEqual(text[0], text[1], id);
    if (!system) assert.ok(refs.length, id);
    for (const [i, lang] of ['en', 'ro'].entries()) {
      const section = render(entry, lang).split('class="record-note item-sales"')[1]?.split('</section>')[0];
      assert.ok(section?.includes(i ? 'Unități vândute' : 'Units sold'), id);
      assert.ok(text[i].trim() && section.includes(text[i]), id);
      if (!refs.length) assert.ok(text[i].startsWith(i ? 'Număr necunoscut' : 'Unknown'), id);
      for (const ref of refs) {
        assert.ok(section.includes(`href="${sources[ref][1]}"`), id);
      }
    }
  }
});

const questions = {
  doom: {
    headings: ['Can it play Doom?', 'Poate rula Doom?'],
    videos: {
      'zx-spectrum': ['spectrumVideo48'],
      'zx-spectrum-plus': ['spectrumVideo48'],
      'zx-spectrum-plus-2': ['spectrumVideo128'],
      famicom: ['fcDoomVideo'],
      'mega-drive-model-1': ['megaDoomVideo', 'doom32xVideo'],
      'playstation-classic': ['psDoomVideo'],
      'game-boy': ['dmgPlusVideo'],
      wii: ['wiiDoomVideo']
    }
  },
  web: {
    headings: ['Can you browse the web?', 'Poți naviga pe web?'],
    videos: { zx81: ['zeddyVideo'], 'game-boy': ['gbWifiVideo'], wii: ['wiiBrowserVideo'] }
  },
  linux: {
    headings: ['Can it run Linux?', 'Poate rula Linux?'],
    videos: {
      famicom: ['nes86Video'],
      'mega-drive-model-1': ['genesisLinuxVideo'],
      'thec64-mini': ['miniLinuxVideo'],
      'playstation-classic': ['psLinuxVideo'],
      'game-boy': ['dmgPlusOverview'],
      wii: ['wiiLinuxVideo']
    }
  }
};

for (const [field, { headings, videos }] of Object.entries(questions)) {
  test(headings[0] + ' Only systems show the answer, sources and demos in both languages', () => {
    for (const { id, system } of exhibits) {
      const entry = itemReferences[id];
      const answer = entry[field];
      assert.equal(Boolean(answer), !system, id);
      if (answer) {
        assert.ok(answer.refs.length, id);
        assert.notEqual(answer.text[0], answer.text[1], id);
      }
      for (const [index, lang] of ['en', 'ro'].entries()) {
        const html = render(entry, lang);
        const section = html.split(`class="record-note item-${field}"`)[1]?.split('</section>')[0];
        assert.equal(Boolean(section), !system, id);
        if (system) continue;
        assert.ok(section.includes(`<h2>${headings[index]}</h2>`), id);
        assert.ok(answer.text[index].trim() && section.includes(answer.text[index]), id);
        for (const ref of answer.refs) {
          assert.ok(section.includes(`href="${sources[ref][1]}"`), id);
        }
        const label = lang === 'en' ? 'Watch on YouTube' : 'Vezi pe YouTube';
        const expected = videos[id] ?? [];
        assert.equal(section.split(label).length - 1, expected.length, id);
        for (const ref of expected) {
          const [title, href] = sources[ref];
          assert.match(href, /^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}(&t=\d+s)?$/);
          assert.ok(section.includes(`href="${href}" target="_blank" rel="noopener noreferrer">${label} · ${title}`), id);
        }
      }
    }
  });
}
