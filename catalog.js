// Hit areas and marker centres use pixels in the original 1672 × 941 cabinet image.
// Only records illustrated in the cabinet have an area, a pin and a matching image crop.
const exhibits = [
  {
    id: 'zx81', inventoryId: 'RET-001', name: 'Sinclair ZX81', year: '1981',
    area: [709, 147, 245, 173], pin: [724, 166],
    category: ['Home computer', 'Calculator personal'],
    history: [
      'One kilobyte of memory was enough to start writing BASIC on the ZX81. Its flat membrane keyboard and single circuit board fit inside a case small enough to hold in one hand.',
      'Un singur kilooctet de memorie era suficient pentru a începe să scrii în BASIC pe ZX81. Tastatura cu membrană și placa electronică încăpeau într-o carcasă pe care o puteai ține într-o mână.'
    ],
    note: ['The collection includes the 1 KB computer and a separate 16 KB RAM expansion.', 'Colecția include calculatorul cu 1 KB de memorie și o extensie RAM separată de 16 KB.'],
    source: ['Centre for Computing History', 'https://www.computinghistory.org.uk/det/184/sinclair-zx81-issue-one/']
  },
  {
    id: 'zx-spectrum', inventoryId: 'RET-002', name: 'Sinclair ZX Spectrum', year: '1982',
    area: [1208, 148, 292, 173], pin: [1226, 167],
    category: ['Home computer', 'Calculator personal'],
    history: [
      'The rainbow in the corner of the Spectrum’s case hinted at what it could put on a television screen. Sinclair’s 48K model paired a compact keyboard with colour graphics and loaded software from cassette.',
      'Curcubeul de pe carcasă sugera ce putea afișa un Spectrum pe ecranul televizorului. Modelul de 48 KB combina tastatura compactă cu grafica în culori și încărca programe de pe casetă.'
    ],
    note: ['The rubber-key Spectrum appears to be the 48K version. Its memory configuration still needs confirmation.', 'Exemplarul cu taste de cauciuc pare să fie varianta de 48 KB. Capacitatea memoriei urmează să fie confirmată.'],
    source: ['Science Museum Group', 'https://collection.sciencemuseumgroup.org.uk/objects/co62580/sinclair-zx-spectrum-microcomputer-1982-1985']
  },
  {
    id: 'zx-spectrum-plus', inventoryId: 'RET-003', name: 'Sinclair ZX Spectrum+', year: '1984',
    category: ['Home computer', 'Calculator personal'],
    history: [
      'Sinclair Research gave the 48 KB Spectrum a redesigned case, a larger keyboard and a reset button. Inside, the Zilog Z80A ran at 3.5 MHz.',
      'Sinclair Research a echipat modelul Spectrum de 48 KB cu o carcasă nouă, o tastatură mai mare și un buton de resetare. Procesorul Zilog Z80A funcționa la 3,5 MHz.'
    ]
  },
  {
    id: 'zx-spectrum-plus-2', inventoryId: 'RET-004', name: 'Sinclair ZX Spectrum +2', year: '1986',
    category: ['Home computer', 'Calculator personal'],
    history: [
      'Amstrad built a cassette recorder into the case of its first Sinclair-branded Spectrum. The +2 paired 128 KB of RAM with improved sound and joystick ports.',
      'Amstrad a integrat un casetofon în carcasa primului său Spectrum sub marca Sinclair. Modelul +2 oferea 128 KB de memorie RAM, sunet îmbunătățit și porturi pentru joystick.'
    ]
  },
  {
    id: 'famicom', inventoryId: 'RET-005', name: 'Nintendo Family Computer (Famicom)', year: '1983',
    area: [701, 424, 407, 158], pin: [716, 440],
    category: ['Game console', 'Consolă de jocuri'],
    history: [
      'Nintendo introduced the Family Computer in Japan in 1983. The cream and red console became known as the Famicom. Players overseas would meet the system under another name, the Nintendo Entertainment System.',
      'Nintendo a lansat Family Computer în Japonia în 1983. Consola crem cu roșu a devenit cunoscută drept Famicom. Pe alte piețe, sistemul a primit numele Nintendo Entertainment System.'
    ],
    note: ['This Japanese HVC-001 is cataloged with two controllers and three game cartridges.', 'Exemplarul japonez HVC-001 figurează în colecție cu două controlere și trei cartușe de joc.'],
    source: ['Nintendo', 'https://www.nintendo.co.jp/corporate/en/history/index.html']
  },
  {
    id: 'mega-drive-model-1', inventoryId: 'RET-006', name: 'Sega Mega Drive Model 1', year: '1990',
    category: ['Game console', 'Consolă de jocuri'],
    history: [
      'Sega launched its 16-bit Mega Drive in Japan in 1988. The European version arrived in 1990 and used a Motorola 68000 processor.',
      'Sega a lansat consola Mega Drive pe 16 biți în Japonia în 1988. Versiunea europeană a apărut în 1990 și folosea un procesor Motorola 68000.'
    ],
    note: ['This European Model 1 was purchased on 16 November 2026.', 'Acest exemplar european Model 1 a fost cumpărat la 16 noiembrie 2026.']
  },
  {
    id: 'c64dtv', inventoryId: 'RET-007', name: 'Commodore 64 Direct-to-TV (C64DTV)', year: '2004',
    category: ['Plug-and-play system', 'Sistem plug-and-play'],
    history: [
      'Jeri Ellsworth designed the Commodore 64-compatible hardware inside this joystick for Mammoth Toys / Toy:Lobster. The joystick houses the entire gaming system and connects directly to a television.',
      'Jeri Ellsworth a proiectat pentru Mammoth Toys / Toy:Lobster componentele compatibile cu Commodore 64 din acest joystick. Joystickul conține întregul sistem de joc și se conectează direct la televizor.'
    ]
  },
  {
    id: 'thec64-mini', inventoryId: 'RET-008', name: 'THEC64 Mini', year: '2018',
    area: [1188, 424, 328, 160], pin: [1205, 440],
    category: ['Modern recreation', 'Recreare modernă'],
    history: [
      'At half the size of the Commodore 64, this miniature brings 64 games to an HDMI display. You can also plug in a USB keyboard, open BASIC and write a program of your own.',
      'Această miniatură, la jumătate din dimensiunea unui Commodore 64, oferă 64 de jocuri pe un ecran HDMI. Poți conecta și o tastatură USB pentru a scrie propriile programe în BASIC.'
    ],
    note: ['The collection includes its joystick, cataloged separately.', 'Joystickul acestui exemplar are o fișă separată în catalog.'],
    source: ['Retro Games Ltd.', 'https://retrogames.biz/products/thec64-mini/']
  },
  {
    id: 'playstation-classic', inventoryId: 'RET-009', name: 'Sony PlayStation Classic', year: '2018',
    area: [696, 682, 419, 163], pin: [712, 699],
    category: ['Modern recreation', 'Recreare modernă'],
    history: [
      'Sony shrank the silhouette of its first PlayStation for this 2018 edition. There are 20 games inside the console, ready to play without reaching for a disc.',
      'Sony a miniaturizat forma primei console PlayStation pentru această ediție din 2018. Cele 20 de jocuri sunt deja instalate și pot fi pornite fără disc.'
    ],
    note: ['Two matching controllers accompany this console. Each has its own catalog record.', 'Consola este însoțită de două controlere, fiecare cu fișa sa în catalog.'],
    source: ['Sony Interactive Entertainment', 'https://sonyinteractive.com/en/press-releases/2018/sony-interactive-entertainment-announces-playstationclassic-available-globally-from-december-3/']
  },
  {
    id: 'game-and-watch', inventoryId: 'RET-010', name: 'Game & Watch: Ball', year: null,
    area: [1238, 686, 240, 146], pin: [1252, 704],
    category: ['Handheld reissue', 'Reeditare de joc portabil'],
    history: [
      'Nintendo began selling Game & Watch in 1980. These pocket-sized games used an LCD with figures built into the display. Each new game could have its own cast of characters and its own layout of buttons.',
      'Nintendo a lansat seria Game & Watch în 1980. Jocurile de buzunar aveau un ecran LCD cu personaje desenate în segmentele afișajului. Fiecare joc putea avea propriile personaje și o altă dispunere a butoanelor.'
    ],
    note: ['The packaging reads “Colour Screen”. The maker, edition and release year of this Ball reissue still need verification.', 'Pe ambalaj scrie „Colour Screen”. Producătorul, ediția și anul lansării acestui exemplar Ball urmează să fie verificate.'],
    source: ['Nintendo', 'https://www.nintendo.com/en-gb/Hardware/Nintendo-History/Nintendo-History-625945.html']
  },
  {
    id: 'zx81-ram', system: 'zx81', name: ['ZX81 16 KB RAM expansion', 'Extensie RAM de 16 KB pentru ZX81'], year: '1981',
    area: [980, 175, 120, 157], pin: [990, 190],
    category: ['Accessory', 'Accesoriu'],
    history: [
      'With only 1 KB built in, a ZX81 could quickly run out of room for a program. A plug-in 16 KB RAM pack gave programmers space for longer listings and more data.',
      'Memoria internă de 1 KB se putea umple repede pe un ZX81. Un modul extern de 16 KB oferea spațiu pentru programe mai lungi și pentru mai multe date.'
    ],
    note: ['The pack is recorded as 16 KB. Its maker is likely Sinclair Research, pending confirmation.', 'Modulul figurează în inventar cu o capacitate de 16 KB. Producătorul este probabil Sinclair Research, dar atribuirea urmează să fie confirmată.'],
    source: ['Centre for Computing History', 'https://www.computinghistory.org.uk/det/184/sinclair-zx81-issue-one/']
  },
  {
    id: 'thec64-mini-joystick', system: 'thec64-mini',
    name: ['THEC64 Mini joystick', 'Joystick THEC64 Mini'], year: '2018',
    category: ['Accessory', 'Accesoriu'],
    history: ['Retro Games Ltd. supplied this joystick with THEC64 Mini.', 'Retro Games Ltd. a livrat acest joystick împreună cu THEC64 Mini.']
  },
  ...[1, 2].map(n => ({
    id: 'playstation-classic-controller-' + n, system: 'playstation-classic',
    name: ['PlayStation Classic controller ' + n, 'Controler PlayStation Classic ' + n], year: '2018',
    category: ['Controller', 'Controler'],
    history: ['One of the two Sony controllers supplied with the PlayStation Classic.', 'Unul dintre cele două controlere Sony livrate împreună cu PlayStation Classic.']
  })),
  ...[1, 2].map(n => ({
    id: 'famicom-controller-' + n, system: 'famicom',
    name: ['Famicom controller ' + n, 'Controler Famicom ' + n], year: '1983',
    category: ['Controller', 'Controler'],
    history: ['One of the two Nintendo controllers paired with the HVC-001 Famicom in this collection.', 'Unul dintre cele două controlere Nintendo care însoțesc consola Famicom HVC-001 din colecție.']
  })),
  ...[1, 2, 3].map(n => ({
    id: 'famicom-cartridge-' + n, system: 'famicom',
    name: ['Famicom game cartridge ' + n, 'Cartuș de joc Famicom ' + n], year: null,
    category: ['Game cartridge', 'Cartuș de joc'],
    history: ['The game title, producer and release year of this cartridge are still unidentified.', 'Titlul jocului, producătorul și anul lansării acestui cartuș urmează să fie identificate.']
  }))
];
