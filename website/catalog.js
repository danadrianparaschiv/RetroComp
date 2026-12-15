// artCell indexes the 4 × 4 cabinet illustration, left to right from zero.
const exhibits = [
  {
    id: 'zx81', artwork: 'pixel-art/zx81.webp', inventoryId: 'RET-001', name: 'Sinclair ZX81', year: '1981',
    category: ['Home computer', 'Calculator personal'],
    history: [
      'One kilobyte of memory was enough to start writing BASIC on the ZX81. Its flat membrane keyboard and single circuit board fit inside a case small enough to hold in one hand.',
      'Un singur kilooctet de memorie era suficient pentru a începe să scrii în BASIC pe ZX81. Tastatura cu membrană și placa electronică încăpeau într-o carcasă pe care o puteai ține într-o mână.'
    ],
    note: ['The collection includes the 1 KB computer and a separate 16 KB RAM expansion.', 'Colecția include calculatorul cu 1 KB de memorie și o extensie RAM separată de 16 KB.'],
    source: ['Centre for Computing History', 'https://www.computinghistory.org.uk/det/184/sinclair-zx81-issue-one/']
  },
  {
    id: 'zx-spectrum', artwork: 'pixel-art/zx-spectrum.webp', inventoryId: 'RET-002', name: 'Sinclair ZX Spectrum', year: '1982',
    photos: [
      ['front-01', 'Rubber keyboard and rainbow stripe seen from above', 'Tastatura cu taste de cauciuc și dunga multicoloră, văzute de sus'],
      ['front-02', 'Low front view of the Spectrum with its box behind it', 'Spectrum văzut din față, de la nivelul tastaturii, cu ambalajul în spate'],
      ['rear-ports', 'Rear panel with the expansion connector, cassette sockets and TV output', 'Panoul din spate cu conectorul de extensie, mufele pentru casetofon și ieșirea TV'],
      ['underside-label', 'Underside with the serial number and warranty stickers', 'Partea inferioară cu numărul de serie și etichetele de garanție'],
      ['box-front', 'Front of the box with the gold Sinclair logo and Spectrum illustration', 'Fața cutiei cu sigla aurie Sinclair și ilustrația calculatorului Spectrum'],
      ['box-back', 'Back of the box with a diagram of the Spectrum and its peripherals', 'Spatele cutiei cu schema calculatorului Spectrum și a perifericelor']
    ],
    category: ['Home computer', 'Calculator personal'],
    history: [
      'The rainbow in the corner of the Spectrum’s case hinted at what it could put on a television screen. Sinclair’s 48K model paired a compact keyboard with colour graphics and loaded software from cassette.',
      'Curcubeul de pe carcasă sugera ce putea afișa un Spectrum pe ecranul televizorului. Modelul de 48 KB combina tastatura compactă cu grafica în culori și încărca programe de pe casetă.'
    ],
    note: ['The rubber-key Spectrum appears to be the 48K version. Its memory configuration still needs confirmation.', 'Exemplarul cu taste de cauciuc pare să fie varianta de 48 KB. Capacitatea memoriei urmează să fie confirmată.'],
    source: ['Science Museum Group', 'https://collection.sciencemuseumgroup.org.uk/objects/co62580/sinclair-zx-spectrum-microcomputer-1982-1985']
  },
  {
    id: 'zx-spectrum-plus', artwork: 'pixel-art/zx-spectrum-plus.webp', inventoryId: 'RET-003', name: 'Sinclair ZX Spectrum+', year: '1984',
    photos: [
      ['front-01', 'Keyboard and rainbow badge seen from above', 'Tastatura și emblema multicoloră văzute de sus'],
      ['front-02', 'Low front view showing the keyboard profile', 'Vedere din față, de la nivelul tastaturii'],
      ['side-left', 'Left side of the case and the raised keys', 'Partea stângă a carcasei și profilul tastelor'],
      ['side-right', 'Right side of the case seen at desk level', 'Partea dreaptă a carcasei, văzută de la nivelul mesei'],
      ['rear-ports', 'Rear panel with the expansion connector, cassette sockets and TV output', 'Panoul din spate cu conectorul de extensie, mufele pentru casetofon și ieșirea TV'],
      ['underside', 'Underside with the folding feet, speaker grille and serial number', 'Partea inferioară cu picioarele rabatabile, grila difuzorului și numărul de serie'],
      ['box-front', 'Front of the box with a picture of the Spectrum+ and a yellow warranty sticker', 'Fața cutiei cu imaginea calculatorului Spectrum+ și eticheta galbenă de garanție'],
      ['box-side', 'Box panel with the Spectrum+ name and rainbow stripes', 'Panoul cutiei cu numele Spectrum+ și dungile multicolore'],
      ['box-angle', 'Two faces of the box seen from above', 'Două fețe ale cutiei văzute de sus'],
      ['power-adapter', 'Power adapter with its leads and three-pin mains plug', 'Alimentatorul cu cablurile sale și ștecherul cu trei pini'],
      ['tv-cable', 'Television cable with both connectors visible', 'Cablul pentru televizor, cu ambele mufe la vedere'],
      ['guide-front', 'Front cover of the ZX Spectrum+ User Guide', 'Coperta din față a ghidului de utilizare ZX Spectrum+'],
      ['guide-contents', 'User guide open to the introduction and contents page', 'Ghidul deschis la introducere și la cuprins'],
      ['guide-back', 'Back cover of the user guide with its barcode', 'Coperta din spate a ghidului, cu codul de bare']
    ],
    category: ['Home computer', 'Calculator personal'],
    history: [
      'Sinclair Research gave the 48 KB Spectrum a redesigned case, a larger keyboard and a reset button. Inside, the Zilog Z80A ran at 3.5 MHz.',
      'Sinclair Research a echipat modelul Spectrum de 48 KB cu o carcasă nouă, o tastatură mai mare și un buton de resetare. Procesorul Zilog Z80A funcționa la 3,5 MHz.'
    ]
  },
  {
    id: 'zx-spectrum-plus-2', artwork: 'pixel-art/zx-spectrum-plus-2.webp', inventoryId: 'RET-004', name: 'Sinclair ZX Spectrum +2', year: '1986',
    photos: [
      ['front-03', 'Front view of the grey Spectrum +2', 'Vedere din față a modelului Spectrum +2 gri'],
      ['front-01', 'Keyboard and cassette deck seen from above', 'Tastatura și casetofonul văzute de sus'],
      ['detail-keyboard', 'Letter keys and BASIC keywords', 'Tastele cu litere și cuvintele-cheie BASIC'],
      ['detail-datarecorder', 'Datacorder with the cassette door open', 'Casetofonul Datacorder cu capacul deschis'],
      ['rear-ports-01', 'Rear connectors seen from above', 'Conectorii din spate văzuți de sus'],
      ['rear-ports-02', 'Rear panel and expansion port', 'Panoul din spate și portul de extensie'],
      ['underside-label-01', 'Underside with the serial-number label', 'Partea inferioară cu eticheta numărului de serie'],
      ['underside-label-02', 'Underside showing the feet and ventilation slots', 'Partea inferioară cu picioarele și fantele de ventilație'],
      ['front-02', 'Overhead view of the complete case', 'Vedere de sus a întregii carcase'],
      ['front-04', 'Front edge and cassette controls', 'Marginea frontală și butoanele casetofonului']
    ],
    category: ['Home computer', 'Calculator personal'],
    history: [
      'Amstrad built a cassette recorder into the case of its first Sinclair-branded Spectrum. The +2 paired 128 KB of RAM with improved sound and joystick ports.',
      'Amstrad a integrat un casetofon în carcasa primului său Spectrum sub marca Sinclair. Modelul +2 oferea 128 KB de memorie RAM, sunet îmbunătățit și porturi pentru joystick.'
    ]
  },
  {
    id: 'famicom', artwork: 'pixel-art/famicom.webp', inventoryId: 'RET-005', name: 'Nintendo Family Computer (Famicom)', year: '1983',
    photos: [
      ['front-03', 'Famicom with its two wired controllers laid out on either side', 'Famicom cu cele două controlere cu fir așezate de o parte și de alta'],
      ['front-01', 'Console with the controllers docked along the sides', 'Consola cu ambele controlere în suporturile laterale'],
      ['front-02', 'Front expansion port beneath the Family Computer nameplate', 'Portul frontal de extensie de sub inscripția Family Computer'],
      ['side-left', 'Left side with the controller holder empty', 'Partea stângă cu suportul controlerului gol'],
      ['rear-ports', 'Rear connectors between the two controller cables', 'Conectorii din spate, între cablurile celor două controlere'],
      ['front-04', 'Top of the console seen from the rear', 'Partea superioară a consolei, văzută din spate']
    ],
    category: ['Game console', 'Consolă de jocuri'],
    history: [
      'Nintendo introduced the Family Computer in Japan in 1983. The cream and red console became known as the Famicom. Players overseas would meet the system under another name, the Nintendo Entertainment System.',
      'Nintendo a lansat Family Computer în Japonia în 1983. Consola crem cu roșu a devenit cunoscută drept Famicom. Pe alte piețe, sistemul a primit numele Nintendo Entertainment System.'
    ],
    note: ['This Japanese HVC-001 is cataloged with two controllers and three game cartridges.', 'Exemplarul japonez HVC-001 figurează în colecție cu două controlere și trei cartușe de joc.'],
    source: ['Nintendo', 'https://www.nintendo.co.jp/corporate/en/history/index.html']
  },
  {
    id: 'mega-drive-model-1', artwork: 'pixel-art/mega-drive-model-1.webp', inventoryId: 'RET-006', name: 'Sega Mega Drive Model 1', year: '1990',
    category: ['Game console', 'Consolă de jocuri'],
    history: [
      'Sega launched its 16-bit Mega Drive in Japan in 1988. The European version arrived in 1990 and used a Motorola 68000 processor.',
      'Sega a lansat consola Mega Drive pe 16 biți în Japonia în 1988. Versiunea europeană a apărut în 1990 și folosea un procesor Motorola 68000.'
    ],
    note: ['This European Model 1 was purchased on 16 November 2026.', 'Acest exemplar european Model 1 a fost cumpărat la 16 noiembrie 2026.']
  },
  {
    id: 'c64dtv', artwork: 'pixel-art/c64dtv.webp', inventoryId: 'RET-007', name: 'Commodore 64 Direct-to-TV (C64DTV)', year: '2004',
    photos: [
      ['front', 'C64DTV joystick with two red fire buttons and the C64 badge', 'Joystickul C64DTV cu cele două butoane roșii de foc și sigla C64'],
      ['tv-connection', 'Joystick connected to the front of a CRT television with yellow and white plugs', 'Joystickul conectat la mufele frontale ale unui televizor cu tub catodic prin fișele galbenă și albă'],
      ['control-buttons', 'Buttons A to D above the power switch', 'Butoanele de la A la D deasupra comutatorului de alimentare'],
      ['fire-buttons', 'Side view of the two large fire buttons and the smaller red controls', 'Vedere laterală a celor două butoane mari de foc și a butoanelor roșii mai mici'],
      ['underside', 'Underside with the battery cover and four round feet', 'Partea inferioară cu capacul compartimentului pentru baterii și cele patru piciorușe rotunde']
    ],
    category: ['Plug-and-play system', 'Sistem plug-and-play'],
    history: [
      'Jeri Ellsworth designed the Commodore 64-compatible hardware inside this joystick for Mammoth Toys / Toy:Lobster. The joystick houses the entire gaming system and connects directly to a television.',
      'Jeri Ellsworth a proiectat pentru Mammoth Toys / Toy:Lobster componentele compatibile cu Commodore 64 din acest joystick. Joystickul conține întregul sistem de joc și se conectează direct la televizor.'
    ]
  },
  {
    id: 'thec64-mini', artwork: 'pixel-art/thec64-mini.webp', inventoryId: 'RET-008', name: 'THEC64 Mini', year: '2018',
    category: ['Modern recreation', 'Recreare modernă'],
    history: [
      'At half the size of the Commodore 64, this miniature brings 64 games to an HDMI display. You can also plug in a USB keyboard, open BASIC and write a program of your own.',
      'Această miniatură, la jumătate din dimensiunea unui Commodore 64, oferă 64 de jocuri pe un ecran HDMI. Poți conecta și o tastatură USB pentru a scrie propriile programe în BASIC.'
    ],
    note: ['The collection includes its joystick, cataloged separately.', 'Joystickul acestui exemplar are o fișă separată în catalog.'],
    source: ['Retro Games Ltd.', 'https://retrogames.biz/products/thec64-mini/']
  },
  {
    id: 'playstation-classic', artwork: 'pixel-art/playstation-classic.webp', inventoryId: 'RET-009', name: 'Sony PlayStation Classic', year: '2018',
    category: ['Modern recreation', 'Recreare modernă'],
    history: [
      'Sony shrank the silhouette of its first PlayStation for this 2018 edition. There are 20 games inside the console, ready to play without reaching for a disc.',
      'Sony a miniaturizat forma primei console PlayStation pentru această ediție din 2018. Cele 20 de jocuri sunt deja instalate și pot fi pornite fără disc.'
    ],
    note: ['Two matching controllers accompany this console. Each has its own catalog record.', 'Consola este însoțită de două controlere, fiecare cu fișa sa în catalog.'],
    source: ['Sony Interactive Entertainment', 'https://sonyinteractive.com/en/press-releases/2018/sony-interactive-entertainment-announces-playstationclassic-available-globally-from-december-3/']
  },
  {
    id: 'game-and-watch', artwork: 'pixel-art/game-and-watch.webp', inventoryId: 'RET-010', name: 'Game & Watch: Ball', year: null,
    category: ['Handheld reissue', 'Reeditare de joc portabil'],
    history: [
      'Nintendo began selling Game & Watch in 1980. These pocket-sized games used an LCD with figures built into the display. Each new game could have its own cast of characters and its own layout of buttons.',
      'Nintendo a lansat seria Game & Watch în 1980. Jocurile de buzunar aveau un ecran LCD cu personaje desenate în segmentele afișajului. Fiecare joc putea avea propriile personaje și o altă dispunere a butoanelor.'
    ],
    note: ['The packaging reads “Colour Screen”. The maker, edition and release year of this Ball reissue still need verification.', 'Pe ambalaj scrie „Colour Screen”. Producătorul, ediția și anul lansării acestui exemplar Ball urmează să fie verificate.'],
    source: ['Nintendo', 'https://www.nintendo.com/en-gb/Hardware/Nintendo-History/Nintendo-History-625945.html']
  },
  {
    id: 'game-boy', artwork: 'pixel-art/game-boy.webp', inventoryId: 'RET-011', name: 'Nintendo Game Boy (DMG-01)', year: '1989',
    category: ['Handheld console', 'Consolă portabilă'],
    history: [
      'The original Game Boy let players swap games by sliding a cartridge into the back. With a Game Link cable, two players could connect their handhelds for a head-to-head game of Tetris, each with a separate screen.',
      'La primul Game Boy, jucătorii schimbau jocul introducând un alt cartuș în partea din spate a consolei. Cu un cablu Game Link, doi jucători își puteau conecta consolele pentru o partidă de Tetris, fiecare pe propriul ecran.'
    ],
    source: ['Nintendo', 'https://www.nintendo.com/en-gb/Hardware/Nintendo-History/Game-Boy/Game-Boy-627031.html']
  },
  {
    id: 'donkey-kong', artwork: 'pixel-art/donkey-kong.webp', inventoryId: 'RET-012', name: 'Nintendo Game & Watch: Donkey Kong', year: '1982',
    category: ['Handheld electronic game', 'Joc electronic portabil'],
    history: [
      'The climb through Donkey Kong’s construction site starts on the lower screen and continues on the upper one. Nintendo designed a flat, cross-shaped directional pad for the folding case. A year later, the same idea appeared on the Famicom controller.',
      'În Donkey Kong, urcușul pe schelele șantierului începe pe ecranul de jos și continuă pe cel de sus. Pentru carcasa pliabilă, Nintendo a creat un buton direcțional plat, în formă de cruce. Un an mai târziu, aceeași soluție a apărut pe controlerul Famicom.'
    ],
    note: ['The orange DK-52 in the collection is in working order.', 'Exemplarul portocaliu DK-52 din colecție este funcțional.'],
    source: ['Nintendo · Iwata Asks', 'https://iwataasks.nintendo.com/interviews/clubn/game-and-watch-ball-reward/0/4/']
  },
  {
    id: 'wii', artwork: 'pixel-art/wii.webp', inventoryId: 'RET-013', name: 'Nintendo Wii', year: '2006',
    category: ['Game console', 'Consolă de jocuri'],
    history: [
      'In Wii Sports bowling, you held the Wii Remote like a bowling ball, swung your arm and released a button to let the ball go. That familiar gesture showed how Nintendo’s 2006 console could turn a living room into a bowling alley.',
      'La bowling în Wii Sports, țineai telecomanda Wii Remote ca pe o bilă, balansai brațul și eliberai un buton pentru a lansa bila. Cu acest gest familiar, consola lansată de Nintendo în 2006 transforma sufrageria într-o sală de bowling.'
    ],
    note: ['The model number and working condition of this Wii are unconfirmed. The illustration, specifications and manuals describe the original RVL-001.',
      'Modelul exact și starea de funcționare a consolei din colecție urmează să fie verificate. Ilustrația, specificațiile și manualele prezintă modelul original RVL-001.'],
    source: ['Nintendo · Wii Sports', 'https://www.nintendo.com/en-gb/Games/Wii/Wii-Sports-283971.html']
  },
  {
    id: 'zx81-ram', artCell: 10, system: 'zx81', name: ['ZX81 16 KB RAM expansion', 'Extensie RAM de 16 KB pentru ZX81'], year: '1981',
    category: ['Accessory', 'Accesoriu'],
    history: [
      'With only 1 KB built in, a ZX81 could quickly run out of room for a program. A plug-in 16 KB RAM pack gave programmers space for longer listings and more data.',
      'Memoria internă de 1 KB se putea umple repede pe un ZX81. Un modul extern de 16 KB oferea spațiu pentru programe mai lungi și pentru mai multe date.'
    ],
    note: ['The pack is recorded as 16 KB. Its maker is likely Sinclair Research, pending confirmation.', 'Modulul figurează în inventar cu o capacitate de 16 KB. Producătorul este probabil Sinclair Research, dar atribuirea urmează să fie confirmată.'],
    source: ['Centre for Computing History', 'https://www.computinghistory.org.uk/det/184/sinclair-zx81-issue-one/']
  },
  {
    id: 'thec64-mini-joystick', artCell: 11, system: 'thec64-mini',
    name: ['THEC64 Mini joystick', 'Joystick THEC64 Mini'], year: '2018',
    category: ['Accessory', 'Accesoriu'],
    history: ['Retro Games Ltd. supplied this joystick with THEC64 Mini.', 'Retro Games Ltd. a livrat acest joystick împreună cu THEC64 Mini.']
  },
  ...[1, 2].map(n => ({
    id: 'playstation-classic-controller-' + n, artCell: 12, system: 'playstation-classic',
    name: ['PlayStation Classic controller ' + n, 'Controler PlayStation Classic ' + n], year: '2018',
    category: ['Controller', 'Controler'],
    history: ['One of the two Sony controllers supplied with the PlayStation Classic.', 'Unul dintre cele două controlere Sony livrate împreună cu PlayStation Classic.']
  })),
  ...[1, 2].map(n => ({
    id: 'famicom-controller-' + n, artCell: 12 + n, system: 'famicom',
    name: ['Famicom controller ' + n, 'Controler Famicom ' + n], year: '1983',
    category: ['Controller', 'Controler'],
    history: ['One of the two Nintendo controllers paired with the HVC-001 Famicom in this collection.', 'Unul dintre cele două controlere Nintendo care însoțesc consola Famicom HVC-001 din colecție.']
  })),
  ...[1, 2, 3].map(n => ({
    id: 'famicom-cartridge-' + n, artCell: 15, system: 'famicom',
    name: ['Famicom game cartridge ' + n, 'Cartuș de joc Famicom ' + n], year: null,
    category: ['Game cartridge', 'Cartuș de joc'],
    history: ['The game title, producer and release year of this cartridge are still unidentified.', 'Titlul jocului, producătorul și anul lansării acestui cartuș urmează să fie identificate.']
  }))
];

// The text guide backend reads the same records as the static site.
if (typeof module !== 'undefined') module.exports = exhibits;
