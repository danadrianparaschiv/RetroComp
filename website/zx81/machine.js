// SPDX-License-Identifier: GPL-2.0-or-later
// ZX81 PAL video timing adapted from JtyOne / EightyOne. See credits.html.
import { Z80 } from './z80.js';

const RAM_BASE = 0x4000;
const RAM_SIZE = 0x4000;
const SAVE_START = 0x4009;
export const MAX_TAPE_SIZE = RAM_BASE + RAM_SIZE - SAVE_START;
export const RASTER_WIDTH = 417;
export const RASTER_HEIGHT = 380;
const WHITE = 0xfff4f4f4;
const BLACK = 0xff000000;

export class ZX81 {
  constructor(rom) {
    if (rom.length !== 8192) throw new Error('Expected the 8 KB ZX81 ROM');
    this.rom = rom;
    this.ram = new Uint8Array(RAM_SIZE);
    this.keys = new Uint8Array(8);
    this.cpu = new Z80(this);
    this.cpu.reset();
    this.lineCycles = 207;
    this.row = 0;
    this.shiftRegister = 0;
    this.nmiEnabled = false;
    this.videoEnabled = false;
    this.interruptPending = false;
    this.overshoot = 0;
    this.syncLength = 0;
    this.sync = 0;
    this.position = 0;
    this.remainingCycles = 0;
  }

  readByte(address) {
    return address & RAM_BASE ? this.ram[address & 0x3fff] : this.rom[address & 0x1fff];
  }

  writeByte(address, value) {
    if (address & RAM_BASE) this.ram[address & 0x3fff] = value;
  }

  opcodeFetch(address) {
    const value = this.readByte(address);
    if (!(address & 0x8000) || (value & 0x40)) return value;

    // The ULA substitutes NOP while the CPU executes characters in the display file.
    const page = this.cpu.getI();
    const glyph = (page & 0xfe) << 8 | (value & 63) << 3 | this.row;
    let pixels = page < 64 ? this.readByte(glyph) : 0xff;
    if (value & 0x80) pixels ^= 0xff;
    this.shiftRegister |= pixels;
    return 0;
  }

  readPort(port) {
    if (port & 1) return 0xff;
    this.portAction = 'read';
    let pressed = 0;
    for (let row = 0; row < 8; row++) {
      if (!(port & (0x100 << row))) pressed |= this.keys[row];
    }
    return 0x7f & ~pressed;
  }

  writePort(port) {
    switch (port & 0xff) {
      case 0xfd: this.nmiEnabled = false; break;
      case 0xfe: this.nmiEnabled = true; break;
    }
    this.portAction = 'write';
  }

  loadTape(bytes) {
    // A .p is a raw SAVE image from VERSN (0x4009), without a filename or CPU registers.
    if (bytes.length < 0x407d - SAVE_START || bytes.length > MAX_TAPE_SIZE) {
      throw new Error('Invalid 16 KB ZX81 snapshot size');
    }
    const stack = 0x7ffc;
    this.ram.set([0xff, 0x80, 0xfc, 0x7f, 0, 0x80, 0, 0, 0]);
    this.ram.set([0x76, 0x06, 0x00, 0x3e], stack - RAM_BASE);
    this.ram.set(bytes, SAVE_START - RAM_BASE);
    this.cpu.setIY(RAM_BASE);
    this.cpu.setI(0x1e);
    this.cpu.setSP(stack);
    this.cpu.setPC(0x0207); // ROM continuation after a successful LOAD
  }

  scanLine(pixels) {
    const start = this.position;
    let cycles = 0;
    if (this.sync) {
      pixels.fill(this.videoEnabled ? WHITE : BLACK, this.position, this.position + 2 * this.overshoot);
      this.position += 2 * this.overshoot;
      this.overshoot = 0;
      this.sync = 0;
      this.syncLength = 0;
    }
    do {
      this.portAction = null;
      let ticks = this.cpu.doOpcode();
      if (this.interruptPending) {
        ticks += this.cpu.interrupt(ticks);
        this.interruptPending = false;
      }
      for (let dot = 0; dot < ticks * 2; dot++) {
        pixels[this.position++] = this.videoEnabled && !(this.shiftRegister & 0x8000) ? WHITE : BLACK;
        this.shiftRegister <<= 1;
      }
      if (this.portAction === 'write') {
        if (!this.videoEnabled) this.row = 0;
        if (this.syncLength) this.sync = 2;
        this.videoEnabled = true;
      } else if (this.portAction === 'read' && !this.nmiEnabled) {
        this.videoEnabled = false;
        if (!this.syncLength) this.sync = 0;
      }
      this.lineCycles -= ticks;
      this.interruptPending = !(this.cpu.getR() & 0x40);
      if (!this.videoEnabled) this.syncLength += ticks;
      if (this.lineCycles <= 0) {
        if (this.nmiEnabled) {
          const wait = this.cpu.nmi(this.position - start);
          this.lineCycles -= wait;
          ticks += wait;
        }
        this.overshoot = -this.lineCycles;
        if (this.videoEnabled && !this.syncLength) {
          this.syncLength = 10;
          this.sync = 1;
          this.position = Math.min(this.position, start + 414);
          this.row = (this.row + 1) & 7;
        }
        this.lineCycles += 207;
      }
      cycles += ticks;
    } while (this.position - start < 420 && !this.sync);
    if (this.sync === 2) {
      this.lineCycles = 207;
      this.overshoot = 0;
    }
    return cycles;
  }

  frame(pixels, present) {
    this.remainingCycles += 64584;
    while (this.remainingCycles > 0) {
      this.remainingCycles -= this.scanLine(pixels);
      if (this.position >= RASTER_WIDTH * (RASTER_HEIGHT - 1)) this.sync = 1;
      if (this.syncLength < 10) this.sync = 0;
      if (this.sync) {
        const column = this.position % RASTER_WIDTH;
        if (column > 405) this.position += RASTER_WIDTH - column;
        const line = this.position / RASTER_WIDTH;
        if (line >= 323 || (line > 283 && this.syncLength > 350)) {
          this.position = 0;
          present();
        }
      }
    }
  }
}
