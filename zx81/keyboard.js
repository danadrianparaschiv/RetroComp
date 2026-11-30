// Matrix order follows A8–A15 and D0–D4 on the ZX81 keyboard connector.
const matrix = [
  ['Shift','Z','X','C','V'], ['A','S','D','F','G'], ['Q','W','E','R','T'],
  ['1','2','3','4','5'], ['0','9','8','7','6'], ['P','O','I','U','Y'],
  ['Enter','L','K','J','H'], ['Space','.','M','N','B']
];

export const rows = [
  '1234567890'.split(''), 'QWERTYUIOP'.split(''),
  [...'ASDFGHJKL', 'Enter'], ['Shift', ...'ZXCVBNM.', 'Space']
];
const commands = 'NEW SCROLL CONT DIM REM FOR GOTO GOSUB INPUT LOAD LIST LET PAUSE NEXT POKE PRINT PLOT RUN SAVE RAND IF CLS UNPLOT CLEAR RETURN COPY'.split(' ');
export const legend = key => /^[A-Z]$/.test(key) ? commands[key.charCodeAt(0) - 65] : '';

export function keyChord(code) {
  if (/^Key[A-Z]$/.test(code)) return [code.slice(3)];
  if (/^Digit[0-9]$/.test(code)) return [code.slice(5)];
  const special = {
    ShiftLeft:['Shift'], ShiftRight:['Shift'], Enter:['Enter'], Space:['Space'], Period:['.'],
    Backspace:['Shift','0'], ArrowLeft:['Shift','5'], ArrowDown:['Shift','6'],
    ArrowUp:['Shift','7'], ArrowRight:['Shift','8'], Comma:['Shift','.'],
    Minus:['Shift','J'], Equal:['Shift','L'], Slash:['Shift','V']
  };
  return special[code];
}

export class Keyboard {
  constructor() { this.clear(); }

  clear() {
    this.held = new Map();
    this.queue = [];
    this.active = [];
    this.frames = 0;
  }

  change(code, chord) {
    if (chord) this.held.set(code, chord);
    else if (!this.held.delete(code)) return;
    this.queue.push([...this.held.values()].flat());
  }

  tap(chord) {
    const held = [...this.held.values()].flat();
    this.queue.push([...held, ...chord], held);
  }

  scan(keys) {
    // Allow time for the ROM to debounce the key and redraw its edit line between transitions.
    if (!this.frames && this.queue.length) {
      this.active = this.queue.shift();
      this.frames = 4;
    }
    if (this.frames) this.frames--;
    keys.fill(0);
    for (let row = 0; row < matrix.length; row++) {
      for (let bit = 0; bit < 5; bit++) {
        if (this.active.includes(matrix[row][bit])) keys[row] |= 1 << bit;
      }
    }
  }
}
