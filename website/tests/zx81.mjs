// Run with node --test tests/zx81.mjs from the website directory (Node 22+).
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { Keyboard } from '../zx81/keyboard.js';
import { ZX81, RASTER_WIDTH, RASTER_HEIGHT, MAX_TAPE_SIZE } from '../zx81/machine.js';

const rom = readFileSync(new URL('../zx81/zx81.rom', import.meta.url));
function session(snapshot) {
  const machine = new ZX81(rom);
  const keyboard = new Keyboard();
  const pixels = new Uint32Array(RASTER_WIDTH * RASTER_HEIGHT);
  if (snapshot) machine.loadTape(snapshot);

  function advance(frames) {
    for (let i = 0; i < frames; i++) {
      keyboard.scan(machine.keys);
      machine.frame(pixels, () => {});
    }
  }
  function word(address) {
    return machine.readByte(address) | machine.readByte(address + 1) << 8;
  }
  function display() {
    const bytes = machine.ram.subarray(word(0x400c) - 0x4000, word(0x4010) - 0x4000);
    return Array.from(bytes, value => {
      if (value === 0x76) return '\n';
      if (value === 0) return ' ';
      if (value === 27) return '.';
      const character = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ'[(value & 127) - 28];
      if (!character) return '?';
      return value & 128 ? '[' + character + ']' : character;
    }).join('');
  }
  function type(...chords) {
    for (const chord of chords) {
      keyboard.tap(chord.split('+'));
      advance(10);
    }
    advance(100);
  }
  advance(200);
  return {machine, pixels, display, type, word};
}

test('production ROM boot, keyboard cursor modes, ROM arithmetic and memory bus', () => {
  assert.equal(createHash('sha256').update(rom).digest('hex'), '14ad84f4243efcd41587ff46ab932d11087043e8d455a1ed2a227b9657828dfa');
  const {machine, pixels, display, type} = session();
  assert.match(display(), /\[K\]/);
  assert.ok(pixels.includes(0xff000000) && pixels.includes(0xfff4f4f4));
  type('Shift+9');
  assert.match(display(), /\[G\]/);
  type('Shift+9','P');
  assert.match(display(), /PRINT \[L\]/);
  type('Shift+Enter');
  assert.match(display(), /PRINT \[F\]/);
  type('O','0','Enter'); // PRINT PEEK 0
  assert.match(display(), /\n211 /);
  type('O', ...'30000', 'Shift+.', '4','2','Enter'); // POKE 30000,42
  assert.equal(machine.readByte(30000), 42);
  type('P','Shift+Enter','O', ...'30000','Enter');
  assert.match(display(), /\n42 /);
  type('P','1','Shift+V','3','Enter');
  assert.match(display(), /\n0\.33333333 /);
  type('P','Shift+Enter','H','.','2','5','Enter'); // SQR .25 on the improved ROM
  assert.match(display(), /\n0\.5 /);
  machine.writeByte(0x2000, 0);
  assert.equal(machine.readByte(0x2000), 211);
  assert.equal(machine.readByte(0x8000 + 30000), 42);
});

test('a ROM-created BASIC program survives a .p image load and runs again', () => {
  const first = session();
  first.type('1','0','P','4','2','Enter');
  first.type('S','Shift+P','A','Shift+P','Enter'); // SAVE "A"
  // During the ROM's tape leader the SAVE image is ready in RAM.
  // The ROM saves VERSN up to (but excluding) E_LINE.
  const file = first.machine.ram.slice(9, first.word(0x4014) - 0x4000);
  const loaded = session(file);
  loaded.type('R','Enter');
  assert.match(loaded.display(), /\n42 /);
  assert.throws(() => loaded.machine.loadTape(new Uint8Array(1)));
  assert.throws(() => loaded.machine.loadTape(new Uint8Array(MAX_TAPE_SIZE + 1)));
});
