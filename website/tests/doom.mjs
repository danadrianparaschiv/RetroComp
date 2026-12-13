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

test('only systems show a sourced Doom answer in each language', () => {
  for (const { id, system } of exhibits) {
    const entry = itemReferences[id];
    assert.equal(Boolean(entry.doom), !system, id);
    if (!system) {
      assert.ok(entry.doom.refs.length, id);
      assert.notEqual(entry.doom.text[0], entry.doom.text[1], id);
    }
    for (const [lang, heading, index] of [['en', 'Can it play Doom?', 0], ['ro', 'Poate rula Doom?', 1]]) {
      const html = render(entry, lang);
      assert.equal(html.includes('item-doom'), !system, id);
      if (system) continue;
      const answer = entry.doom.text[index];
      assert.ok(answer.trim() && html.includes(answer), id);
      assert.ok(html.includes(`<h2>${heading}</h2>`), id);
      for (const ref of entry.doom.refs) {
        assert.ok(html.includes(`href="${sources[ref][1]}"`), id);
      }
    }
  }
});

test('Doom gameplay links match the documented versions in both languages', () => {
  const demos = {
    'zx-spectrum': ['spectrumVideo48'],
    'zx-spectrum-plus': ['spectrumVideo48'],
    'zx-spectrum-plus-2': ['spectrumVideo128'],
    famicom: ['fcDoomVideo'],
    'mega-drive-model-1': ['megaDoomVideo', 'doom32xVideo'],
    'playstation-classic': ['psDoomVideo'],
    'game-boy': ['dmgPlusVideo'],
    wii: ['wiiDoomVideo']
  };
  for (const { id } of exhibits) {
    for (const [lang, label] of [['en', 'Watch on YouTube'], ['ro', 'Vezi pe YouTube']]) {
      const html = render(itemReferences[id], lang);
      const videos = demos[id] ?? [];
      assert.equal(html.split(label).length - 1, videos.length, id);
      for (const ref of videos) {
        const [title, href] = sources[ref];
        assert.match(href, /^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}(&t=\d+s)?$/);
        assert.ok(html.includes(`href="${href}" target="_blank" rel="noopener noreferrer">${label} · ${title}`), id);
      }
    }
  }
});
