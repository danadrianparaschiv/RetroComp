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
