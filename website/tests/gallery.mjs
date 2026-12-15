import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import test from 'node:test';
import { runInNewContext } from 'node:vm';

const scripts = ['catalog.js', 'shared.js', 'gallery.js']
  .map(file => readFileSync(new URL('../' + file, import.meta.url), 'utf8'));
const { exhibits, gallery } = runInNewContext([
  ...scripts,
  `({ exhibits, gallery(item, lang) {
    language = lang;
    return galleryMedia(item);
  } })`
].join('\n'));

test('Each cabinet system has its own pixel illustration', () => {
  for (const item of exhibits.filter(item => !item.system)) {
    assert.equal(item.artwork, 'pixel-art/' + item.id + '.webp');
    assert.ok(existsSync(new URL('../assets/' + item.artwork, import.meta.url)), item.id);
  }
});

test('Gallery order is video, localized print ad, then original photos or illustration', () => {
  for (const item of exhibits) {
    const [video, print, ...images] = gallery(item, 'en');
    const [roVideo, roPrint, ...roImages] = gallery(item, 'ro');
    assert.equal(video.kind, 'video', item.id);
    assert.notEqual(video.caption, roVideo.caption, item.id);
    assert.equal(video.watch, roVideo.watch, item.id);
    const url = new URL(video.watch);
    assert.equal(url.origin + url.pathname, 'https://www.youtube.com/watch');
    const id = url.searchParams.get('v');
    assert.match(id, /^[\w-]{11}$/);
    const embed = new URL(video.embed);
    assert.equal(embed.origin + embed.pathname, 'https://www.youtube-nocookie.com/embed/' + id);
    assert.equal(embed.searchParams.get('start'), url.searchParams.get('t')?.replace(/s$/, '') ?? null);
    assert.ok(video.thumb.includes('/' + id + '/'));
    assert.equal(print.kind, 'print', item.id);
    assert.equal(roPrint.kind, 'print', item.id);
    assert.notEqual(print.caption, roPrint.caption);
    assert.equal(print.src, roPrint.src);
    assert.equal(print.source[1], roPrint.source[1]);
    assert.ok(print.source[0]);
    assert.equal(new URL(print.source[1]).protocol, 'https:');
    for (const [url, folder] of [[print.src, ''], [print.thumb, 'thumbs/']]) {
      assert.equal(url, './assets/print-ads/' + folder + (item.system || item.id) + '.webp');
      assert.ok(existsSync(new URL('../' + url, import.meta.url)), url);
    }
    if (item.system) {
      const parent = exhibits.find(entry => entry.id === item.system);
      assert.equal(video.watch, gallery(parent, 'en')[0].watch, item.id);
      assert.match(video.caption, /^System video · /);
      assert.match(roVideo.caption, /^Video despre sistem · /);
      assert.equal(print.src, gallery(parent, 'en')[1].src);
      assert.match(print.caption, /^System print ad · /);
      assert.match(roPrint.caption, /^Reclamă tipărită pentru sistem · /);
    }
    assert.equal(images.length, item.photos?.length || 1, item.id);
    assert.equal(images.length, roImages.length);
    if (item.photos?.length) {
      item.photos.forEach(([file, en, ro], i) => {
        assert.equal(images[i].kind, 'photo');
        assert.equal(images[i].src, './assets/photos/' + item.id + '/' + file + '.webp');
        assert.equal(images[i].caption, en);
        assert.equal(roImages[i].caption, ro);
      });
    } else {
      assert.equal(images[0].kind, 'art');
      assert.match(images[0].caption, /AI-generated/);
      assert.match(roImages[0].caption, /generată cu IA/);
    }
  }
});
