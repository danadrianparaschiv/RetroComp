// Original manuals keep their published titles. Labels, scope notes and descriptive values are bilingual.
const sources = {
  zxSales: ['Centre for Computing History · ZX81', 'https://www.computinghistory.org.uk/det/184/Sinclair-ZX81/'],
  sinclairSales: ['Sinclair Bulletin · 7 (1984), PDF', 'https://www.sinclairql.net/downloads/The_Rodney_Papers_A_Sinclair_Story-SCN07-0792-0300dpi-col-ReadIRIS-SQPP.pdf#page=73'],
  spectrumSales: ['Wireframe · 56 (2021), PDF', 'https://www.mclibre.org/descargar/docs/revistas/wireframe/wireframe-56-en-202111.pdf#page=30'],
  plus2Sales: ['CRASH · 50 (1988)', 'https://crashonline.org.uk/50/sinchist.htm'],
  nintendoSales: ['Nintendo · Dedicated Video Game Sales Units', 'https://www.nintendo.co.jp/ir/en/finance/hard_soft/index.html'],
  famicomSales: ['Nintendo · Consolidated Sales Transition by Region (PDF)', 'https://www.nintendo.co.jp/ir/library/historical_data/pdf/consolidated_sales_e1506.pdf#page=2'],
  mdSales: ['METI · Japanese console history (PDF)', 'https://www.meti.go.jp/meti_lib/report/2022FY/060454.pdf#page=187'],
  dtvSales: ['Commodore Free · 10 (PDF)', 'https://commodorefree.com/legacy/magazine/vol1/issue10.pdf#page=7'],
  miniSales: ['Generation Amiga · Retro Games sales estimates', 'https://www.generationamiga.com/2026/06/13/mike-battilanas-quiet-game-how-cloanto-became-the-underdog-power-in-retro-computing/'],
  psSales: ['PlayStation LifeStyle · Media Create (2018)', 'https://www.playstationlifestyle.net/2018/12/15/playstation-classic-sales-week-1-japan/'],
  dkSales: ['David Epstein · Range, p. 196', 'https://books.google.com/books?id=oEGCDwAAQBAJ&pg=PT196'],
  watchSales: ['Kopenguin · Game & Watch', 'https://kopenguin.com/post-66878/'],
  linuxArch: ['Linux · CPU architectures', 'https://github.com/torvalds/linux/tree/master/arch'],
  fuzix: ['FUZIX · Sinclair ZX Spectrum 128K / +2', 'https://github.com/EtchedPixels/FUZIX/blob/master/docs/Platforms.md#sinclair-zx-spectrum-128k--2-with-divide-or-divmmc--zx-uno'],
  nes86: ['decrazyo · NES86', 'https://github.com/decrazyo/nes86'],
  elks: ['ELKS · Linux for 8086', 'https://github.com/ghaerr/elks'],
  linuxMD: ['LinuxMD · Linux for the Sega Mega Drive', 'https://github.com/LinuxMD/linuxmd'],
  semu: ['Onno Kortmann · semu-c64', 'https://github.com/onnokort/semu-c64'],
  psLinux: ['Raspberry Pi Official Magazine · PlayStation Classic', 'https://magazine.raspberrypi.com/articles/can-i-hack-a-playstation-classic'],
  psDebian: ['donluca · PSClassic-Debian', 'https://github.com/donluca/PSClassic-Debian'],
  dmgLinux: ['SpritesMods · DMGPlus software', 'https://spritesmods.com/?art=dmgplus&page=3'],
  wiiLinux: ['Wii-Linux', 'https://www.wii-linux.org/'],
  nes86Video: ['NES86 · ELKS', 'https://www.youtube.com/watch?v=OooHTDMUSGY&t=324s'],
  genesisLinuxVideo: ['uClinux · BlastEm', 'https://www.youtube.com/watch?v=8QblGtR-vn8'],
  miniLinuxVideo: ['THEC64 Mini · Linux', 'https://www.youtube.com/watch?v=Umd_0tBAYRc&t=700s'],
  psLinuxVideo: ['PlayStation Classic · Debian', 'https://www.youtube.com/watch?v=e4UlyjBzpgQ'],
  dmgPlusOverview: ['DMGPlus · Raspberry Pi', 'https://www.youtube.com/watch?v=EpbRpu-3eZs&t=364s'],
  wiiLinuxVideo: ['Wii · Linux', 'https://www.youtube.com/watch?v=mrdR43-sqKs&t=375s'],
  zeddyNet: ['Jungsi’s Corner · ZeddyNet', 'https://www.jungsi.de/zeddynet-sinclair-zx81/'],
  zeddyFox: ['sz81 · ZeddyNet / ZeddyFox', 'https://weggetjes.nl/sz81/manual.html'],
  zeddyVideo: ['ZeddyFox', 'https://www.youtube.com/watch?v=Y4PRiQq5VZs&t=240s'],
  channels: ['Channels · ZX Spectrum', 'https://github.com/the-channels/channels#readme'],
  channelsDemo: ['Mark Round · DevOps for the Sinclair Spectrum', 'https://www.markround.com/blog/2022/02/09/devops-for-the-sinclair-spectrum-part-4/'],
  fcNetwork: ['HCI Museum · Famicom Network System', 'https://interfacemuseum.com/exhibits/famicom-network-system/'],
  smdt: ['SweMonkey · SMDT', 'https://github.com/SweMonkey/smdt'],
  pcuae: ['PCUAE · Internet access', 'https://projectcarouselusb.eu/about-internet-on-pcuae-supported-devices/'],
  gbWifi: ['Sebastian Staacks · WiFi Game Boy Cartridge', 'https://there.oughta.be/a/wifi-game-boy-cartridge'],
  gbWifiVideo: ['Game Boy · Wikipedia', 'https://www.youtube.com/watch?v=QS4fzElm8zk&t=706s'],
  wiiBrowser: ['Nintendo · Internet Channel Overview', 'https://en-americas-support.nintendo.com/app/answers/detail/a_id/2644'],
  wiiSites: ['Nintendo · Wii Internet Browser', 'https://en-americas-support.nintendo.com/app/answers/detail/a_id/3228/p/172/c/120'],
  wiiBrowserVideo: ['Wii · Opera', 'https://www.youtube.com/watch?v=vJsS5CTsMDE&t=470s'],
  zombot: ['Smarteee · ZX81 Zombot', 'https://smarteee.itch.io/zx81-zombot'],
  spectrumDoom: ['AlColella · Doom – ZX Spectrum', 'https://alcolella.itch.io/doom-zx-spectrum'],
  spectrumDoom128: ['CordySmith · Doom Spectrum 128', 'https://cordysmith.itch.io/doomspectrum128'],
  fcDoom: ['BAKUTENDO · FC DOOM', 'https://bakutendo.net/blog-entry-457.html'],
  piPu: ['rasteri · PiPU', 'https://github.com/rasteri/PiPU'],
  megaDoom: ['akiyan · Genesis Doom64KB', 'https://github.com/akiyan/genesis-DOOM64KB'],
  doom32x: ['Centre for Computing History · Doom (32X)', 'https://www.computinghistory.org.uk/det/34970/Doom/'],
  dtvGames: ['C64-Wiki · C64DTV', 'https://www.c64-wiki.com/wiki/C64DTV'],
  c64Doom: ['Kweepa · Doom64', 'https://kweepa.itch.io/doom64'],
  psDoom: ['PlayStation Classic Wiki · Project Eris', 'https://github.com/Jetup13/PlayStation-Classic-Wiki/releases'],
  gnwDoom: ['slash-proc · gnw-doom', 'https://github.com/slash-proc/gnw-doom'],
  dmgPlus: ['Tom’s Hardware · DMGPlus', 'https://www.tomshardware.com/news/raspberry-pi-game-boy-plays-doom'],
  wiiDoom: ['WiiBrew · WiiDoom', 'https://www.wiibrew.org/wiki/WiiDoom'],
  spectrumVideo48: ['Doom – ZX Spectrum 48K/128K', 'https://www.youtube.com/watch?v=WMliVtZFKQc'],
  spectrumVideo128: ['Doom Spectrum 128', 'https://www.youtube.com/watch?v=DmMVsYf8KuI&t=123s'],
  fcDoomVideo: ['FC DOOM (Raspberry Pi)', 'https://www.youtube.com/watch?v=p0WztE8INM8'],
  megaDoomVideo: ['Doom64KB – Mega Drive', 'https://www.youtube.com/watch?v=op3LCBNLuqo'],
  doom32xVideo: ['Doom – Sega 32X', 'https://www.youtube.com/watch?v=Bl-0zsM_za4'],
  psDoomVideo: ['LZDoom – Project Eris', 'https://www.youtube.com/watch?v=sljIUFch20s&t=282s'],
  dmgPlusVideo: ['DMGPlus (Raspberry Pi)', 'https://www.youtube.com/watch?v=EpbRpu-3eZs&t=280s'],
  wiiDoomVideo: ['WiiDoom', 'https://www.youtube.com/watch?v=0dqAeJpKMjg'],
  sinclairPress: ['Sinclair Research · The Sinclair Press Releases', 'https://www.sinclairql.net/downloads/Bills_Papers_The_Sinclair_Press_Releases-SCN07-0793-0300dpi-col-SSLk-ReadIRIS-SQPP.pdf'],
  plusPrice: ['Centre for Computing History · Sinclair ZX Spectrum+', 'https://www.computinghistory.org.uk/det/510/Sinclair-ZX-Spectrum/'],
  plus2Price: ['Sinclair User · Spectrum +2 (October 1986)', 'https://retroisle.com/sinclair/zxspectrum/Articles/sinclairuser_oct86.php'],
  famicomPrice: ['Nintendo · Iwata Asks: Super Mario Developers', 'https://iwataasks.nintendo.com/interviews/wii/mario25th/2/1/'],
  megaPrice: ['Special Reserve · ST Action, issue 31', 'https://www.atarimania.com/mags/pdf/atari_st_action_31.pdf'],
  dtvPrice: ['Computer Collector · Atari Flashback vs C64 DTV (2004)', 'https://groups.google.com/g/comp.sys.cbm/c/aVKDG3eHQo0'],
  miniPrice: ['PLAION · THEC64 Mini', 'https://press.plaion.com/de/THEC64-Mini'],
  miniJoystickPrice: ['Skrolli · THEC64 Mini (2018)', 'https://skrolli.fi/RR1-2018.pysykotona.pdf'],
  zx81: ['European Society for Computer Preservation · Sinclair ZX 81', 'https://www.esocop.org/model.php?id=55'],
  zx81Book: ['Sinclair Research · ZX81 BASIC Programming', 'https://www.valoroso.it/file-share/documenti-manuali/Sinclair-ZX81-BASIC-programming.pdf'],
  ramSheet: ['Sinclair Research · ZX 16K RAM Pack — Instructions for use', 'https://www.zx81stuff.org.uk/zx81/hardwarefiles/s/Sinclair16K.Instructions.jpg'],
  spectrum: ['Sinclair Research · ZX Spectrum Technical Data', 'https://k1.spdns.de/Vintage/Sinclair/82/Sinclair%20ZX%20Spectrum/Tech%20specs/ZX%20Spectrum%20Technical%20Data.html'],
  spectrumBook: ['Sinclair Research · ZX Spectrum BASIC Programming', 'https://www.worldofspectrum.net/ZXBasicManual/index.html'],
  plusBook: ['Sinclair Research / Dorling Kindersley · ZX Spectrum+ User Guide', 'https://z00m.speccy.cz/files/ZXSpectrumPlusUserGuide.pdf'],
  plus2: ['Centre for Computing History · Sinclair ZX Spectrum +2', 'https://www.computinghistory.org.uk/det/3648/Sinclair-ZX-Spectrum-2/'],
  plus2Book: ['Amstrad · ZX Spectrum +2 Manual', 'https://raw.githubusercontent.com/spectrum4/notes/master/ZXSpectrum%2B2Manual.pdf'],
  famicom: ['Nintendo · Family Computer HVC-001', 'https://www.nintendo.com/jp/famicom/hardware/index.html'],
  famicomBook: ['Nintendo · ファミリーコンピュータ 取扱説明書', 'https://20thcenturyvideogames.com/sistemas/Nintendo-NES/manuales/NESFamicom.pdf'],
  famicomCpu: ['NESdev · CPU reference', 'https://www.nesdev.org/wiki/CPU_ALL'],
  cartridge: ['NESdev · Famicom cartridge connector', 'https://www.nesdev.org/wiki/Cartridge_connector'],
  mega: ['SEGA · Genesis Technical Overview', 'https://segaretro.org/images/1/18/GenesisTechnicalOverview.pdf'],
  megaBook: ['SEGA · Mega Drive Instruction Manual', 'https://segaretro.org/images/b/b3/Sega_Mega_Drive_Model_1_EU_Manual.pdf'],
  dtv: ['Larry Anderson · Commodore 64 DTV', 'https://portcommodore.com/dokuwiki/doku.php?id=larry:comp:commodore:commodore_8-bit_computer_family'],
  dtvBook: ['Toy:Lobster · Set-up Guide and Play Instructions', 'https://textrich.com/retro/c64d2tv.pdf'],
  mini: ['Retro Games Ltd. · THEC64 Mini', 'https://retrogames.biz/products/thec64-mini/'],
  miniBoard: ['C64-Wiki · THEC64 Mini hardware', 'https://www.c64-wiki.com/wiki/THEC64Mini'],
  miniBook: ['Retro Games Ltd. · THEC64 Mini & THEC64 User Manual', 'https://retrogames.biz/support/thec64-mini/manuals/'],
  psBoard: ['PC Watch · PlayStation Classic hardware teardown', 'https://pc.watch.impress.co.jp/docs/topic/review/1156344.html'],
  psFaq: ['Sony · PlayStation Classic FAQ', 'https://blog.playstation.com/2018/11/26/playstation-classic-the-miniature-ultimate-faq/'],
  ps: ['Sony Interactive Entertainment · PlayStation Classic', 'https://sonyinteractive.com/en/press-releases/2018/sony-interactive-entertainment-announces-playstationclassic-available-globally-from-december-3/'],
  psBook: ['Sony · PlayStation Classic Instruction Manual (SCPH-1000R)', 'https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/ps-classic/SCPH-1000R_PS%20Classic_IM%24en.pdf'],
  psBookRo: ['Sony · PlayStation Classic — Manual de instrucțiuni (SCPH-1000R)', 'https://www.playstation.com/content/dam/global_pdc/en/corporate/support/manuals/ps-classic/RO%20PlayStation%20Classic%20Instruction%20Manual_Web.pdf'],
  gameBoy: ['Nintendo · Game Boy', 'https://www.nintendo.com/en-gb/Hardware/Nintendo-History/Game-Boy/Game-Boy-627031.html'],
  gameBoyHardware: ['Rodrigo Copetti · Game Boy Architecture', 'https://www.copetti.org/writings/consoles/game-boy/'],
  gameBoyPrice: ['GAME Watch · Game Boy 35th anniversary', 'https://game.watch.impress.co.jp/docs/kikaku/1585845.html'],
  gameBoyBook: ['Nintendo · Game Boy Owner’s Manual', 'https://archive.org/download/nintendo-game-boy-usa/nintendo-game-boy-usa.pdf'],
  dk52: ['Museums Victoria · Nintendo Donkey Kong, Model DK-52', 'https://collections.museumsvictoria.com.au/items/2095501'],
  dk52Archive: ['Game & Watch · Vertical Multi Screen DK-52', 'https://gameandwatch.ru/donkey-kong/'],
  dk52Price: ['Game & Watch · DK-52 ドンキーコング', 'https://www.eonet.ne.jp/~sugidown/C2_19.htm'],
  dk52Book: ['Nintendo · Donkey Kong Multi Screen (DK-52)', 'https://gameandwatch.ru/wp-content/uploads/manual/game_watch/Donkey-Kong_dk-52_Manual_eng.pdf'],
  wii: ['Nintendo · Wii 本体', 'https://www.nintendo.co.jp/wii/console/index.html'],
  wiiSpecs: ['Nintendo · Wii 取扱説明書', 'https://www.nintendo.co.jp/wii/support/pdf/wiimanual_setup.pdf#page=36'],
  wiiHardware: ['Rodrigo Copetti · Wii Architecture', 'https://www.copetti.org/writings/consoles/wii/'],
  wiiPrice: ['Nintendo · Wii 発売 (2006)', 'https://www.nintendo.co.jp/corporate/release/2006/060914.html'],
  wiiSetup: ['Nintendo · Wii Operations Manual — System Setup', 'https://csassets.nintendo.com/noaext/image/private/t_KA_PDF/WiiOpMn_EN_setup'],
  wiiChannels: ['Nintendo · Wii Operations Manual — Channels and Settings', 'https://csassets.nintendo.com/noaext/image/private/t_KA_PDF/WiiChEng'],
  ballBook: ['Nintendo · Electronic Game & Watch Ball (AC-01)', 'https://gameandwatch.ru/wp-content/uploads/manual/game_watch/Ball_Silver_Series_Manual_GNW.pdf']
};

const specLabels = {
  model:['Model','Model'], maker:['Manufacturer','Producător'], cpu:['Processor','Procesor'],
  ram:['RAM','RAM'], rom:['ROM / firmware','ROM / firmware'], video:['Display','Afișare'],
  sound:['Sound','Sunet'], controls:['Controls','Comenzi'], media:['Software / media','Software / suport'],
  ports:['Connections','Conexiuni'], power:['Power','Alimentare'], size:['Size (W × D × H)','Dimensiuni (L × A × Î)'],
  weight:['Weight','Masă'], host:['Compatible system','Sistem compatibil'], type:['Type','Tip'],
  cable:['Cable length','Lungimea cablului'], address:['Address range','Interval de adrese'], interface:['Interface','Interfață'],
  buttons:['Buttons','Butoane'], player:['Player','Jucător'], memory:['Memory','Memorie'],
  capacity:['Capacity','Capacitate'], edition:['Edition','Ediție'], title:['Game title','Titlul jocului'],
  box:['Box marking','Inscripție pe ambalaj'], origin:['Publisher / year','Editor / an'], library:['Included games','Jocuri incluse']
};

const spectrumVideo = ['256 × 192 pixels, 8 colours with brightness and flash attributes', '256 × 192 pixeli, 8 culori cu atribute de luminozitate și clipire'];
const spectrumTape = ['External cassette recorder via EAR and MIC, 1,500 baud', 'Casetofon extern prin EAR și MIC, 1.500 baud'];
const miniGuide = [['miniBook', 'EN']];
const psGuides = [['psBook', 'EN'], ['psBookRo', 'RO']];
const famicomGuide = [['famicomBook', 'JA']];
const famicomControllerPrice = {
  text:['Included with the Famicom. In Japan in July 1983, ¥14,800 bought the console with both attached controllers.',
    'Inclus cu Famicom. În Japonia, în iulie 1983, consola cu ambele controlere atașate costa 14.800 de yeni.'],
  refs:['famicomPrice','famicom']
};
const famicomControllerSales = {
  text:['Nintendo supplied two wired controllers with each HVC-001. No separate sales figure is available for this controller.',
    'Nintendo livra câte două controlere cu fir împreună cu fiecare HVC-001. Nu avem o cifră separată pentru acest controler.'],
  refs:['famicom']
};
const psController = {
  sales: {
    text:['Two controllers came with each PlayStation Classic. No separate controller sales figure is available.',
      'Fiecare PlayStation Classic includea două controlere. Nu avem o cifră separată pentru vânzările de controlere.'],
    refs:['psFaq']
  },
  price: {
    text:['Included with the PlayStation Classic. In December 2018, the console and both controllers cost US$99.99 in the United States.',
      'Inclus cu PlayStation Classic. În decembrie 2018, pachetul de lansare din SUA costa 99,99 USD și includea două controlere.'],
    refs:['psFaq']
  },
  specs: {
    host:'Sony PlayStation Classic (SCPH-1000R)',
    type:['Wired digital gamepad','Controler digital cu fir'],
    controls:['Directional pad, △ ○ × □, L1/R1, L2/R2, SELECT and START','Cruce direcțională, △ ○ × □, L1/R1, L2/R2, SELECT și START'],
    interface:['USB cable to controller port 1 or 2','Cablu USB la portul de controler 1 sau 2'],
    cable:'1.5 m', weight:['About 140 g','Aproximativ 140 g']
  }, refs:['psBook','psFaq'], manuals:psGuides,
  note:['The console manual covers both supplied controllers, their buttons and multiplayer connections.',
    'Manualul consolei prezintă ambele controlere incluse, butoanele și conectarea pentru doi jucători.']
};
const famicomCart = {
  sales: {
    text:['Unknown until the game title and edition are identified.',
      'Număr necunoscut până la identificarea titlului și a ediției jocului.']
  },
  price: {
    text:['Unknown. The game title and edition are needed to match this cartridge to an original retail listing.',
      'Necunoscut. Pentru a găsi prețul dintr-un catalog al epocii, trebuie identificate titlul jocului și ediția cartușului.']
  },
  specs: {
    host:'Nintendo Family Computer (HVC-001)', type:['Game cartridge','Cartuș de joc'],
    interface:['60-contact edge connector, top-loading slot','Conector de margine cu 60 de contacte, introducere prin partea de sus'],
    title:['Unidentified in the collection','Neidentificat în colecție'],
    origin:['Unidentified','Neidentificate'], capacity:['ROM size, board type and save hardware unknown','Capacitatea ROM, tipul plăcii și memoria pentru salvări sunt necunoscute']
  }, refs:['famicom','cartridge'], manuals:famicomGuide,
  note:['The title is still unidentified. Nintendo’s console manual shows how to insert and eject a cartridge. A label or product code is needed to match the game booklet.',
    'Titlul este încă neidentificat. Manualul consolei Nintendo arată cum se introduce și se scoate un cartuș. Eticheta sau codul produsului ar permite identificarea manualului jocului.']
};

const itemReferences = {
  zx81: {
    sales: {
      text:['Over 1.5 million ZX81 computers worldwide.',
        'Peste 1,5 milioane de calculatoare ZX81 în întreaga lume.'],
      refs:['zxSales']
    },
    price: {
      text:['£69.95 ready-built or £49.95 as a kit in the UK in March 1981. The assembled machine included a mains adaptor. For the kit, it cost £8.95 extra.',
        'În martie 1981, în Regatul Unit, ZX81 costa 69,95 £ gata asamblat sau 49,95 £ sub formă de kit. Alimentatorul era inclus cu modelul asamblat și costa încă 8,95 £ pentru kit.'],
      refs:['sinclairPress']
    },
    specs: {
      maker:'Sinclair Research', cpu:'Z80A · 3.25 MHz', ram:['1 KB on board, expandable to 16 KB with the collection’s pack','1 KB pe placă, extensibil la 16 KB cu modulul din colecție'],
      rom:'8 KB · Sinclair BASIC', video:['Monochrome TV, 32 columns, 22 lines for BASIC output, 64 × 44 block graphics','Televizor monocrom, 32 de coloane, 22 de rânduri pentru ieșirea BASIC, grafică bloc 64 × 44'],
      controls:['Membrane keyboard with BASIC keywords','Tastatură cu membrană și comenzi BASIC'],
      media:['External cassette recorder','Casetofon extern'], ports:['UHF TV, EAR, MIC, rear expansion connector','TV UHF, EAR, MIC, conector de extensie în spate'],
      power:['External 9 V DC supply','Sursă externă de 9 V c.c.'], size:'167 × 175 × 38 mm', weight:'340 g'
    }, refs:['zx81','zx81Book'], manuals:[['zx81Book','EN']]
  },
  'zx81-ram': {
    sales: {
      text:['Unknown. The manufacturer of this 16 KB expansion is still unconfirmed.',
        'Număr necunoscut. Producătorul acestei extensii de 16 KB rămâne neconfirmat.']
    },
    price: {
      text:['£49.95 including VAT for Sinclair’s official 16 KB pack at the UK launch of the ZX81 in March 1981. The maker of this collection item is unconfirmed.',
        'La lansarea ZX81 în Regatul Unit, în martie 1981, modulul oficial Sinclair de 16 KB costa 49,95 £ cu TVA inclus. Producătorul exemplarului din colecție rămâne neconfirmat.'],
      refs:['sinclairPress']
    },
    specs: {
      host:'Sinclair ZX81', type:['Plug-in RAM expansion','Modul extern de memorie RAM'], capacity:['16 KB total addressable RAM with the pack fitted','16 KB de RAM adresabil în total cu modulul instalat'],
      address:'0x4000–0x7FFF', interface:['Rear expansion edge connector','Conectorul de extensie din spatele calculatorului'],
      power:['Supplied by the computer','De la calculator'], maker:['Attribution to Sinclair Research is unconfirmed for this pack','Atribuirea acestui exemplar firmei Sinclair Research este neconfirmată']
    }, refs:['ramSheet','zx81Book'], manuals:[['ramSheet','EN']],
    note:['Sinclair’s leaflet covers fitting the 16 KB pack and checking its capacity. The manufacturer of this specimen is still unconfirmed.',
      'Fișa Sinclair explică instalarea modulului de 16 KB și verificarea capacității. Producătorul acestui exemplar rămâne neconfirmat.']
  },
  'zx-spectrum': {
    sales: {
      text:['The original ZX Spectrum reached one million sales by summer 1984. Across all models, the Spectrum family sold about 5 million worldwide.',
        'Vânzările primului ZX Spectrum au atins pragul de un milion până în vara anului 1984. Întreaga gamă Spectrum a ajuns la aproximativ 5 milioane de unități în lume.'],
      refs:['sinclairSales','spectrumSales']
    },
    price: {
      text:['£125 for 16 KB or £175 for 48 KB at the UK launch in April 1982. The collection unit is provisionally identified as the 48 KB model.',
        'În aprilie 1982, în Regatul Unit, modelul de 16 KB costa 125 £, iar cel de 48 KB costa 175 £. Exemplarul din colecție este identificat provizoriu ca model de 48 KB.'],
      refs:['sinclairPress']
    },
    specs: {
      maker:'Sinclair Research', cpu:'Zilog Z80A · 3.5 MHz',
      ram:['Sold with 16 or 48 KB. The collection unit is provisionally identified as 48 KB.','Comercializat cu 16 sau 48 KB. Exemplarul din colecție este identificat provizoriu ca varianta de 48 KB.'],
      rom:'16 KB · Sinclair BASIC', video:spectrumVideo, sound:['Internal beeper','Difuzor intern'],
      controls:['40 rubber keys with BASIC keywords','40 de taste de cauciuc cu comenzi BASIC'],
      media:spectrumTape, ports:['UHF TV, EAR, MIC, expansion bus','TV UHF, EAR, MIC, magistrală de extensie'], size:'233 × 144 × 30 mm'
    }, refs:['spectrum','spectrumBook'], manuals:[['spectrumBook','EN']]
  },
  'zx-spectrum-plus': {
    sales: {
      text:['Around 5 million worldwide across the ZX Spectrum family. A separate total for the Spectrum+ is unavailable.',
        'Aproximativ 5 milioane de unități în întreaga lume pentru toată gama ZX Spectrum. Nu avem o cifră separată pentru Spectrum+.'],
      refs:['spectrumSales']
    },
    price: {
      text:['£179.95 for the complete 48 KB computer in the UK in October 1984.',
        'În octombrie 1984, în Regatul Unit, calculatorul complet cu 48 KB costa 179,95 £.'],
      refs:['plusPrice']
    },
    specs: {
      maker:'Sinclair Research', cpu:'Zilog Z80A · 3.5 MHz', ram:'48 KB', rom:'16 KB · Sinclair BASIC',
      video:spectrumVideo, sound:['Internal beeper','Difuzor intern'],
      controls:['Keyboard with separate cursor keys and a reset button on the case','Tastatură cu taste de cursor separate și buton de resetare pe carcasă'],
      media:spectrumTape, ports:['UHF TV, EAR, MIC, expansion bus','TV UHF, EAR, MIC, magistrală de extensie'],
      power:['External 9 V DC supply','Sursă externă de 9 V c.c.']
    }, refs:['plusBook','spectrum'], manuals:[['plusBook','EN']]
  },
  'zx-spectrum-plus-2': {
    sales: {
      text:['250,000 in the first year, according to CRASH. This figure covers the original +2.',
        '250.000 de unități în primul an, potrivit revistei CRASH. Cifra se referă la primul model +2.'],
      refs:['plus2Sales']
    },
    price: {
      text:['£149 in the UK in 1986 for the original grey 128 KB model with its built-in cassette deck.',
        'În 1986, în Regatul Unit, modelul original gri, cu 128 KB de memorie și casetofon integrat, costa 149 £.'],
      refs:['plus2Price']
    },
    specs: {
      model:['Original grey Spectrum +2 (1986)','Spectrum +2 gri, modelul original (1986)'],
      maker:'Amstrad', cpu:'Zilog Z80A · 3.54 MHz', ram:'128 KB', rom:['128 BASIC and 48 BASIC modes','Moduri 128 BASIC și 48 BASIC'],
      video:spectrumVideo, sound:['Three-channel programmable sound generator','Generator de sunet programabil cu trei canale'],
      media:['Built-in Datacorder cassette deck','Casetofon Datacorder integrat'],
      controls:['Spring-loaded keyboard, two Sinclair joystick ports','Tastatură cu arc, două porturi pentru joystick Sinclair'],
      ports:['RF TV, RGB monitor, sound, RS-232/MIDI, keypad and expansion bus','TV RF, monitor RGB, sunet, RS-232/MIDI, tastatură numerică și magistrală de extensie'],
      power:['External 9 V DC supply','Sursă externă de 9 V c.c.']
    }, refs:['plus2','plus2Book'], manuals:[['plus2Book','EN']]
  },
  famicom: {
    sales: {
      text:['19.35 million in Japan. Nintendo reports 61.91 million worldwide for the Famicom and NES combined, including Japan.',
        '19,35 milioane în Japonia. Nintendo raportează în total 61,91 milioane de console Famicom și NES în întreaga lume, inclusiv în Japonia.'],
      refs:['famicomSales']
    },
    price: {
      text:['¥14,800 was Nintendo’s suggested price in Japan on 15 July 1983. The set included both controllers.',
        'La lansarea din Japonia, pe 15 iulie 1983, Nintendo recomanda un preț de 14.800 de yeni pentru consola cu ambele controlere.'],
      refs:['famicomPrice','famicom']
    },
    specs: {
      model:'Nintendo HVC-001', cpu:'Ricoh 2A03 · 1.79 MHz', video:['Dedicated PPU, NTSC television output','Procesor video PPU dedicat, ieșire TV NTSC'],
      ram:['2 KB CPU work RAM and 2 KB video RAM','2 KB RAM de lucru pentru CPU și 2 KB RAM video'],
      media:['Interchangeable Famicom cartridges','Cartușe Famicom interschimbabile'],
      controls:['Two attached controllers. I has START/SELECT. II has a microphone and volume slider.','Două controlere atașate. I are START/SELECT, iar II are microfon și reglaj de volum.'],
      ports:['Japanese RF channels 1/2, front expansion connector','Canalele RF japoneze 1/2, conector frontal de extensie'],
      power:['HVC-002 adaptor, 10 V DC / 850 mA. Console draws about 4 W.','Adaptor HVC-002, 10 V c.c. / 850 mA. Consola consumă aproximativ 4 W.'],
      size:'150 × 220 × 60 mm'
    }, refs:['famicom','famicomCpu','famicomBook'], manuals:famicomGuide
  },
  'mega-drive-model-1': {
    sales: {
      text:['30.75 million worldwide across the Mega Drive and Genesis range. The figure includes multiple models and regions.',
        '30,75 milioane de console Mega Drive și Genesis în întreaga lume. Cifra include mai multe modele și regiuni.'],
      refs:['mdSales']
    },
    price: {
      text:['£189.99 for the UK PAL console in 1990. Special Reserve advertised the launch bundle with Altered Beast and offered a second controller free.',
        'În 1990, consola PAL costa 189,99 £ în Regatul Unit. La lansare, magazinul Special Reserve oferea pachetul cu Altered Beast și un al doilea controler gratuit.'],
      refs:['megaPrice']
    },
    specs: {
      model:['European PAL Mega Drive, Model 1','Mega Drive Model 1, versiunea europeană PAL'],
      cpu:['Motorola 68000 main CPU and Z80 sound CPU','Procesor principal Motorola 68000 și procesor de sunet Z80'],
      memory:['64 KB main RAM, 8 KB sound RAM, 64 KB video RAM','64 KB RAM principal, 8 KB RAM pentru sunet, 64 KB RAM video'],
      video:['Custom VDP, palette of 512 colours, two scrolling planes and hardware sprites','VDP dedicat, paletă de 512 culori, două planuri de derulare și sprite-uri hardware'],
      sound:['Six FM channels plus PSG tone and noise. Front stereo headphone jack with volume slider.','Șase canale FM, plus tonuri și zgomot PSG. Ieșire frontală stereo pentru căști, cu reglaj de volum.'],
      media:['ROM cartridge and side expansion slot','Cartuș ROM și slot lateral de extensie'],
      controls:['Two controller ports. Standard pad has D-pad, START, A, B and C.','Două porturi pentru controlere. Controlerul standard are cruce direcțională, START, A, B și C.'],
      ports:['A/V output and TV connection according to regional package','Ieșire A/V și conexiune TV în funcție de pachetul regional']
    }, refs:['mega','megaBook'], manuals:[['megaBook','EN / DE / FR / IT / NL']]
  },
  c64dtv: {
    sales: {
      text:['Over 200,000 through US shopping channel QVC between Thanksgiving and Christmas 2004, according to Commodore Free.',
        'Peste 200.000 de unități prin canalul american de teleshopping QVC între Ziua Recunoștinței și Crăciunul din 2004, potrivit revistei Commodore Free.'],
      refs:['dtvSales']
    },
    price: {
      text:['US$30 for one joystick at QVC in December 2004, shortly after the US launch. The launch-day offer and this unit’s regional edition remain unconfirmed.',
        'În decembrie 2004, la scurt timp după lansarea în SUA, QVC vindea un joystick cu 30 USD. Prețul din ziua lansării și ediția regională a exemplarului din colecție rămân neconfirmate.'],
      refs:['dtvPrice']
    },
    specs: {
      type:['C64-compatible computer built into a joystick','Calculator compatibil C64 integrat într-un joystick'],
      cpu:['DTV1 reference hardware implements a 6510-compatible CPU in a custom chip','În modelul de referință DTV1, un cip dedicat implementează un procesor compatibil 6510'],
      library:['30 built-in games on the 2004 DTV1','30 de jocuri integrate pe modelul DTV1 din 2004'],
      memory:['The DTV1 reference model has 128 KB RAM and 2 MB ROM. Board revision of this unit is unverified.','Modelul de referință DTV1 are 128 KB RAM și 2 MB ROM. Revizia plăcii acestui exemplar este neconfirmată.'],
      controls:['Directional stick and fire buttons, game selection from the TV menu','Manetă direcțională și butoane de foc, selectarea jocurilor din meniul de pe televizor'],
      ports:['Fixed A/V lead with yellow composite video and white mono audio plugs','Cablu A/V fix cu mufă galbenă pentru video compozit și mufă albă pentru sunet mono'],
      power:['4 × AA (LR6) alkaline batteries','4 baterii alcaline AA (LR6)']
    }, refs:['dtv','dtvBook'], manuals:[['dtvBook','EN']],
    note:['Toy:Lobster’s 2005 UK edition covers setup, controls and games. The regional edition of the collection joystick is unconfirmed.',
      'Ediția britanică Toy:Lobster din 2005 prezintă conectarea, comenzile și jocurile. Ediția regională a joystickului din colecție este neconfirmată.']
  },
  'thec64-mini': {
    sales: {
      text:['More than 250,000 from launch in 2018 through November 2023, according to a Generation Amiga estimate.',
        'Peste 250.000 de unități de la lansarea din 2018 până în noiembrie 2023, conform estimării publicației Generation Amiga.'],
      refs:['miniSales']
    },
    price: {
      text:['€79.99 in Germany on 29 March 2018, including one USB joystick.',
        'La lansarea din Germania, pe 29 martie 2018, prețul era de 79,99 € și includea un joystick USB.'],
      refs:['miniPrice','mini']
    },
    specs: {
      maker:'Retro Games Ltd.', model:['Half-scale Commodore 64 recreation','Recreare Commodore 64 la scara 1:2'],
      cpu:'Allwinner A20 · ARM Cortex-A7', memory:['256 MB RAM and 256 MB flash (2018 model)','256 MB RAM și 256 MB flash (modelul din 2018)'],
      video:['720p via HDMI','720p prin HDMI'], library:['64 built-in games','64 de jocuri integrate'],
      rom:['C64 BASIC available in classic mode','C64 BASIC disponibil în modul clasic'],
      media:['USB storage for additional software and saved programs','Stocare USB pentru software suplimentar și programe salvate'],
      controls:['Supplied USB joystick, external USB keyboard for typing','Joystick USB inclus, tastatură USB externă pentru introducerea textului'],
      ports:['HDMI, 2 × USB, Micro-USB power','HDMI, 2 × USB, alimentare Micro-USB'], power:['5 V DC via USB','5 V c.c. prin USB']
    }, refs:['mini','miniBook','miniBoard'], manuals:miniGuide
  },
  'thec64-mini-joystick': {
    sales: {
      text:['One joystick came with each THEC64 Mini. Separate sales of extra joysticks are unknown.',
        'Fiecare consolă THEC64 Mini includea un joystick. Nu se cunoaște numărul de joystickuri vândute separat.'],
      refs:['mini','miniJoystickPrice']
    },
    price: {
      text:['One joystick came with THEC64 Mini. A Finnish launch-period review in 2018 quoted €30 for a second joystick.',
        'Un joystick era inclus cu THEC64 Mini. O recenzie finlandeză din perioada lansării, în 2018, indica un preț de 30 € pentru al doilea joystick.'],
      refs:['miniJoystickPrice']
    },
    specs: {
      host:'THEC64 Mini', type:['Wired digital joystick','Joystick digital cu fir'], interface:'USB',
      controls:['Directional stick and eight buttons','Manetă direcțională și opt butoane'],
      buttons:['Two fire, two shoulder, A, B, C and MENU','Două butoane de foc, două superioare, A, B, C și MENU'],
      power:['Via the USB connection','Prin conexiunea USB']
    }, refs:['miniBook','mini'], manuals:miniGuide,
    note:['See “THEC64 Joystick” for the button layout and menu controls.','Secțiunea „THEC64 Joystick” prezintă dispunerea butoanelor și comenzile meniului.']
  },
  'playstation-classic': {
    sales: {
      text:['About 120,000 in Japan during launch week in December 2018, according to Media Create.',
        'Aproximativ 120.000 de unități în Japonia în săptămâna lansării din decembrie 2018, potrivit Media Create.'],
      refs:['psSales']
    },
    price: {
      text:['US$99.99 in the United States and CA$129.99 in Canada on 3 December 2018, including two controllers.',
        'La lansarea din 3 decembrie 2018, consola cu două controlere costa 99,99 USD în Statele Unite și 129,99 CAD în Canada.'],
      refs:['psFaq']
    },
    specs: {
      model:'Sony SCPH-1000R', cpu:'MediaTek MT8167A · ARM Cortex-A35', memory:'1 GB DDR3 · 16 GB eMMC', library:['20 pre-installed games','20 de jocuri preinstalate'],
      video:'HDMI · 720p / 480p', sound:'Linear PCM',
      controls:['Two wired digital controllers','Două controlere digitale cu fir'],
      ports:['HDMI out, two controller ports, Micro-B USB power','Ieșire HDMI, două porturi pentru controlere, alimentare USB Micro-B'],
      power:['5 V DC / 1.0 A, maximum 5 W','5 V c.c. / 1,0 A, maximum 5 W'],
      size:'149 × 105 × 33 mm', weight:['Console about 170 g','Consola aproximativ 170 g']
    }, refs:['psBook','ps','psBoard'], manuals:psGuides
  },
  'game-and-watch': {
    sales: {
      text:['Unknown for this “Colour Screen” reissue. For comparison, about 250,000 units of the original 1980 Ball shipped worldwide.',
        'Număr necunoscut pentru această reeditare „Colour Screen”. Ca reper, Nintendo a livrat aproximativ 250.000 de exemplare ale modelului original Ball din 1980 în întreaga lume.'],
      refs:['watchSales']
    },
    price: {
      text:['Unknown for this Ball reissue. The “Colour Screen” box has yet to be matched to a manufacturer and edition.',
        'Necunoscut pentru această reeditare Ball. Producătorul și ediția cutiei cu inscripția „Colour Screen” rămân de identificat.']
    },
    specs: {
      type:['Handheld Ball reissue, according to the collection record','Reeditare portabilă Ball, conform fișei de colecție'],
      box:'“Colour Screen”', edition:['Manufacturer, model code and release year unconfirmed','Producătorul, codul modelului și anul lansării sunt neconfirmate'],
      controls:['The original AC-01 has left/right buttons, GAME A, GAME B and TIME','Modelul original AC-01 are butoane stânga/dreapta, GAME A, GAME B și TIME'],
      power:['Battery type of this reissue unconfirmed','Tipul bateriei acestei reeditări este neconfirmat']
    }, refs:['ballBook'], manuals:[['ballBook','EN']],
    note:['Reference for the original Nintendo AC-01. The “Colour Screen” packaging does not identify this reissue well enough to match its own manual.',
      'Manual de referință pentru modelul original Nintendo AC-01. Inscripția „Colour Screen” nu identifică suficient această reeditare pentru a-i atribui un manual propriu.']
  },
  'game-boy': {
    sales: {
      text:['118.69 million worldwide for the Game Boy family, including Game Boy Color. Nintendo groups the original DMG-01 with the other models.',
        '118,69 milioane de unități în întreaga lume pentru gama Game Boy, inclusiv Game Boy Color. Nintendo include modelul original DMG-01 în acest total.'],
      refs:['nintendoSales']
    },
    price: {
      text:['Nintendo launched the Game Boy in Japan on 21 April 1989 at ¥12,500.',
        'Nintendo a lansat consola Game Boy în Japonia pe 21 aprilie 1989, la prețul de 12.500 de yeni.'],
      refs:['gameBoyPrice']
    },
    specs: {
      model:'Nintendo Game Boy · DMG-01',
      cpu:['Sharp SM83, 8-bit, approximately 4.19 MHz','Sharp SM83, 8 biți, aproximativ 4,19 MHz'],
      ram:['8 KB work RAM and 8 KB video RAM','8 KB de memorie de lucru și 8 KB de memorie video'],
      video:['160 × 144 pixel monochrome LCD, four shades','Ecran LCD monocrom de 160 × 144 pixeli, patru nuanțe'],
      sound:['Four channels, built-in speaker and stereo headphone output','Patru canale, difuzor încorporat și ieșire stereo pentru căști'],
      controls:['Directional pad, A, B, SELECT and START','Cruce direcțională, A, B, SELECT și START'],
      media:['Interchangeable Game Pak cartridges','Cartușe Game Pak interschimbabile'],
      ports:['Game Link, headphones and external power','Game Link, căști și alimentare externă'],
      power:['Four AA batteries, about 15 hours of play','Patru baterii AA, aproximativ 15 ore de joc'],
      size:'90 × 32 × 148 mm', weight:['About 300 g with batteries','Aproximativ 300 g cu baterii']
    }, refs:['gameBoy','gameBoyHardware','gameBoyBook'], manuals:[['gameBoyBook','EN']]
  },
  'donkey-kong': {
    sales: {
      text:['Around 8 million worldwide for the 1982 Donkey Kong Game & Watch (DK-52).',
        'Aproximativ 8 milioane de exemplare în întreaga lume pentru Donkey Kong din seria Game & Watch (DK-52, 1982).'],
      refs:['dkSales','watchSales']
    },
    price: {
      text:['The Multi Screen edition of Donkey Kong launched in Japan on 3 June 1982 at ¥6,000.',
        'Ediția Multi Screen a jocului Donkey Kong a apărut în Japonia pe 3 iunie 1982, la prețul de 6.000 de yeni.'],
      refs:['dk52Price']
    },
    specs: {
      model:'Nintendo Game & Watch · DK-52', edition:'Multi Screen',
      type:['Orange folding handheld with a clock and alarm','Joc portabil cu carcasă portocalie pliabilă, ceas și alarmă'],
      video:['Two vertically stacked segmented LCDs','Două ecrane LCD cu segmente, dispuse unul deasupra celuilalt'],
      controls:['Directional pad, START/JUMP, GAME A, GAME B, TIME and ALARM','Cruce direcțională, START/JUMP, GAME A, GAME B, TIME și ALARM'],
      media:['Built-in Donkey Kong game with two difficulty settings','Jocul Donkey Kong integrat, cu două niveluri de dificultate'],
      power:['Two LR44 button cells','Două baterii tip pastilă LR44'],
      size:['115 × 73 × 23 mm closed, 115 × 143 × 25 mm open','115 × 73 × 23 mm închis, 115 × 143 × 25 mm deschis']
    }, refs:['dk52','dk52Archive','dk52Book'], manuals:[['dk52Book','EN']]
  },
  wii: {
    sales: {
      text:['101.63 million Wii consoles worldwide across all models. Nintendo counts the Wii U separately.',
        '101,63 milioane de console Wii în întreaga lume, incluzând toate modelele. Nintendo raportează separat vânzările Wii U.'],
      refs:['nintendoSales']
    },
    price: {
      text:['Nintendo launched the Wii in Japan on 2 December 2006 at ¥25,000, including tax.',
        'Nintendo a lansat consola Wii în Japonia pe 2 decembrie 2006, la prețul de 25.000 de yeni, cu taxe incluse.'],
      refs:['wiiPrice']
    },
    specs: {
      model:['Nintendo Wii · RVL-001 (reference model)','Nintendo Wii · RVL-001 (model de referință)'],
      cpu:'IBM PowerPC Broadway · 729 MHz',
      ram:'24 MB 1T-SRAM + 64 MB GDDR3',
      memory:['512 MB internal flash storage, SD card slot','Memorie flash internă de 512 MB, slot pentru card SD'],
      video:['Hollywood graphics at 243 MHz, up to 480p via component cable','Procesor grafic Hollywood la 243 MHz, până la 480p prin cablu video pe componente'],
      sound:['Stereo, Dolby Pro Logic II in supported games','Stereo, Dolby Pro Logic II în jocurile compatibile'],
      controls:['Up to four Wii Remotes, Nunchuk and Sensor Bar','Până la patru telecomenzi Wii Remote, Nunchuk și bară de senzori'],
      media:['12 cm Wii discs and 8 cm Nintendo GameCube discs','Discuri Wii de 12 cm și Nintendo GameCube de 8 cm'],
      ports:['Wi-Fi 802.11b/g, Bluetooth, two USB ports, AV Multi Out, Sensor Bar, four GameCube controller ports and two GameCube memory card slots',
        'Wi-Fi 802.11b/g, Bluetooth, două porturi USB, AV Multi Out, conector pentru bara de senzori, patru porturi pentru controlere GameCube și două sloturi pentru carduri de memorie GameCube'],
      power:['External adapter, 12 V DC, 3.7 A','Alimentator extern, 12 V c.c., 3,7 A'],
      size:['44 × 215.4 × 157 mm upright','44 × 215,4 × 157 mm în poziție verticală'],
      weight:['About 1.2 kg','Aproximativ 1,2 kg']
    }, refs:['wii','wiiSpecs','wiiHardware','wiiSetup','wiiChannels'], manuals:[['wiiSetup','EN'],['wiiChannels','EN']]
  },
  'famicom-controller-1': {
    sales: famicomControllerSales,
    price: famicomControllerPrice,
    specs: {
      model:'Nintendo · Controller I', host:'Family Computer HVC-001', player:'1',
      interface:['Fixed cable to console','Cablu fix către consolă'], controls:['Directional pad, A and B','Cruce direcțională, A și B'], buttons:'SELECT, START'
    }, refs:['famicom'], manuals:famicomGuide,
    note:['See the Controller I diagram in the console manual.','Vezi schema controlerului I din manualul consolei.']
  },
  'famicom-controller-2': {
    sales: famicomControllerSales,
    price: famicomControllerPrice,
    specs: {
      model:'Nintendo · Controller II', host:'Family Computer HVC-001', player:'2',
      interface:['Fixed cable to console','Cablu fix către consolă'], controls:['Directional pad, A and B','Cruce direcțională, A și B'],
      sound:['Built-in microphone with volume slider','Microfon încorporat cu reglaj de volum']
    }, refs:['famicom'], manuals:famicomGuide,
    note:['See the Controller II diagram for the microphone and its volume control.','Vezi schema controlerului II pentru microfon și reglajul de volum.']
  },
  'playstation-classic-controller-1':psController,
  'playstation-classic-controller-2':psController,
  'famicom-cartridge-1':famicomCart,
  'famicom-cartridge-2':famicomCart,
  'famicom-cartridge-3':famicomCart
};

const doomBySystem = {
  zx81: {
    text:['No known version runs on a ZX81, even with the 16 KB RAM pack. Doom did inspire Zombot, a separate ZX81 game that requires the ZXpand+ expansion.',
      'Nu se cunoaște nicio versiune de Doom care să ruleze pe ZX81, nici cu extensia de 16 KB. Doom a inspirat însă Zombot, un alt joc pentru ZX81 care necesită extensia ZXpand+.'],
    refs:['zombot']
  },
  'zx-spectrum': {
    text:['Yes, if this is the 48 KB model. AlColella’s fan remake needs at least 48 KB, and this Spectrum’s memory size is still unconfirmed.',
      'Da, dacă este modelul de 48 KB. Versiunea refăcută de AlColella cere cel puțin 48 KB, iar memoria acestui exemplar rămâne de verificat.'],
    refs:['spectrumDoom'], videos:['spectrumVideo48']
  },
  'zx-spectrum-plus': {
    text:['Yes, as a fan remake. The Spectrum+ has the 48 KB needed for AlColella’s simplified version of Doom.',
      'Da, într-o versiune refăcută de fani. Cei 48 KB ai modelului Spectrum+ sunt suficienți pentru versiunea simplificată a jocului Doom creată de AlColella.'],
    refs:['spectrumDoom'], videos:['spectrumVideo48']
  },
  'zx-spectrum-plus-2': {
    text:['Yes, as a fan remake. With 128 KB, the +2 can play Doom Spectrum 128, which recreates eight levels from the shareware episode.',
      'Da, într-o versiune refăcută de fani. Cu 128 KB de memorie, modelul +2 poate rula Doom Spectrum 128, care recreează opt niveluri din episodul shareware.'],
    refs:['spectrumDoom128'], videos:['spectrumVideo128']
  },
  famicom: {
    text:['Yes, with a special cartridge. A Raspberry Pi inside the FC DOOM cartridge runs the game. The Famicom handles the controls and TV output.',
      'Da, cu un cartuș special. Un Raspberry Pi din cartușul FC DOOM rulează jocul. Consola Famicom preia comenzile și trimite imaginea la televizor.'],
    refs:['fcDoom','piPu'], videos:['fcDoomVideo']
  },
  'mega-drive-model-1': {
    text:['Yes. The unofficial Doom64KB port runs two maps on the Mega Drive alone. Sega’s 1994 release has 17 maps and requires the 32X add-on.',
      'Da. Versiunea neoficială Doom64KB oferă două hărți pe Mega Drive fără extensii. Ediția lansată de Sega în 1994 are 17 hărți și necesită extensia 32X.'],
    refs:['megaDoom','doom32x'], videos:['megaDoomVideo','doom32xVideo']
  },
  c64dtv: {
    text:['No. The unmodified joystick has 30 built-in games. Doom is missing from the list, and there’s no disk drive socket to load the C64 fan remake.',
      'Nu. Doom lipsește dintre cele 30 de jocuri incluse. Pentru a încărca versiunea de C64 de pe dischetă, ar trebui modificat joystickul.'],
    refs:['dtvGames','c64Doom']
  },
  'thec64-mini': {
    text:['Probably. Kweepa’s Doom64 remake comes as a D64 disk image, a format the Mini can load from USB. This particular game remains unverified on the Mini.',
      'Probabil. Doom64, versiunea refăcută de Kweepa, vine ca imagine de dischetă D64. Mini poate încărca acest format de pe un stick USB, dar compatibilitatea cu jocul rămâne neconfirmată.'],
    refs:['c64Doom','miniBoard']
  },
  'playstation-classic': {
    text:['Yes, with extra software. Project Eris lets the PlayStation Classic run LZDoom with Doom game data. Doom is absent from the 20 built-in games.',
      'Da, cu software suplimentar. Prin Project Eris, consola poate rula LZDoom cu fișierele jocului Doom. Doom lipsește dintre cele 20 de jocuri preinstalate.'],
    refs:['psDoom','psFaq'], videos:['psDoomVideo']
  },
  'game-and-watch': {
    text:['Unconfirmed. The gnw-doom port needs a specific STM32H7B0 chip. The “Colour Screen” label on this Ball box tells us too little to identify the chip inside.',
      'Neconfirmat. Versiunea gnw-doom necesită un cip STM32H7B0. Inscripția „Colour Screen” de pe cutia jocului Ball nu ne spune ce cip se află în aparat.'],
    refs:['gnwDoom']
  },
  'game-boy': {
    text:['No known port runs on a stock DMG-01. The DMGPlus project runs Doom on a Raspberry Pi Zero W fitted inside a Game Boy case.',
      'Nu se cunoaște nicio versiune pentru un DMG-01 nemodificat. În proiectul DMGPlus, Doom rulează pe un Raspberry Pi Zero W montat în carcasa unui Game Boy.'],
    refs:['dmgPlus'], videos:['dmgPlusVideo']
  },
  'donkey-kong': {
    text:['No. Both DK-52 screens have fixed graphics for Donkey Kong. They can show ladders and barrels, but they cannot draw a Doom level.',
      'Nu. Ambele ecrane ale modelului DK-52 au elemente grafice fixe pentru Donkey Kong. Pot afișa scări și butoaie, dar nu pot desena un nivel din Doom.'],
    refs:['dk52']
  },
  wii: {
    text:['Yes, with homebrew software. WiiDoom uses the PrBoom engine to play Doom on a Wii with the game’s WAD data file.',
      'Da, cu software creat de comunitate. WiiDoom folosește motorul PrBoom și fișierul de date WAD al jocului pentru a rula Doom pe Wii.'],
    refs:['wiiDoom'], videos:['wiiDoomVideo']
  }
};

const spectrumWeb = {
  text:['Only selected sites. With a Spectranet network adapter, the Channels app can display forum discussions. A second computer converts the posts and pictures for the Spectrum.',
    'Doar pe anumite site-uri. Cu o interfață de rețea Spectranet, aplicația Channels poate afișa discuții de pe forumuri. Un al doilea calculator adaptează mesajele și imaginile pentru Spectrum.'],
  refs:['channels','channelsDemo']
};

const webBySystem = {
  zx81: {
    text:['Yes, in text only. ZeddyFox can open simple web pages with a ZeddyNet Ethernet interface and more memory than the 16 KB pack in this collection provides.',
      'Da, doar în mod text. ZeddyFox poate deschide pagini web simple cu o interfață Ethernet ZeddyNet și mai multă memorie decât oferă extensia de 16 KB din colecție.'],
    refs:['zeddyNet','zeddyFox'], videos:['zeddyVideo']
  },
  'zx-spectrum': {
    text:['Only selected sites, if this is the 48 KB model. A Spectranet adapter and the Channels app let you read forums with help from a second computer that converts the pages.',
      'Doar pe anumite site-uri, dacă acesta este modelul de 48 KB. Cu interfața Spectranet și aplicația Channels poți citi forumuri cu ajutorul unui al doilea calculator care adaptează paginile.'],
    refs:spectrumWeb.refs
  },
  'zx-spectrum-plus': spectrumWeb,
  'zx-spectrum-plus-2': spectrumWeb,
  famicom: {
    text:['No. In 1988, Japanese families could already check stock prices by modem on the Famicom. A numeric keypad gave them access to a fixed set of services.',
      'Nu. În 1988, familiile din Japonia puteau deja verifica prețurile acțiunilor pe Famicom cu ajutorul unui modem. O tastatură numerică le dădea acces la o listă fixă de servicii.'],
    refs:['fcNetwork']
  },
  'mega-drive-model-1': {
    text:['No built-in browser. With a serial connection, the SMDT program lets you chat on IRC or connect to a remote computer via Telnet.',
      'Nu are browser integrat. Printr-o conexiune serială, programul SMDT îți permite să discuți pe IRC sau să te conectezi la alt calculator prin Telnet.'],
    refs:['smdt']
  },
  c64dtv: {
    text:['No. The joystick plugs straight into a TV and plays games from its own memory. It comes without a network port or a browser.',
      'Nu. Joystickul se conectează direct la televizor și rulează jocuri din memoria proprie. Din fabrică nu are port de rețea sau browser.'],
    refs:['dtvGames']
  },
  'thec64-mini': {
    text:['No browser comes with the Mini. With PCUAE and a compatible network adapter you can connect to bulletin board systems (BBS). Web browsing on the Mini remains unverified.',
      'Mini nu vine cu un browser. Cu PCUAE și un adaptor de rețea compatibil te poți conecta la sisteme de mesagerie de tip BBS. Navigarea pe web pe acest model rămâne neconfirmată.'],
    refs:['mini','pcuae']
  },
  'playstation-classic': {
    text:['No. Sony designed the PlayStation Classic for offline play. The standard console has no internet connection or web browser.',
      'Nu. Sony a conceput PlayStation Classic pentru jocuri offline. În configurația din fabrică, consola nu se poate conecta la internet și nu are browser.'],
    refs:['psFaq']
  },
  'game-and-watch': {
    text:['Unconfirmed for this reissue. The original Ball had a juggling game and a clock. The “Colour Screen” box gives no evidence of a browser or network connection.',
      'Neconfirmat pentru această reeditare. Modelul original Ball oferea un joc de jonglerie și un ceas. Inscripția „Colour Screen” de pe cutie nu indică prezența unui browser sau a unei conexiuni la rețea.'],
    refs:['ballBook']
  },
  'game-boy': {
    text:['Only in a limited way. Sebastian Staacks built a Wi-Fi cartridge that lets you enter a Wikipedia article title and read an extract on the Game Boy. It cannot open arbitrary web addresses.',
      'Doar în anumite limite. Sebastian Staacks a construit un cartuș Wi-Fi cu care poți introduce titlul unui articol de pe Wikipedia și citi un fragment pe Game Boy. Nu poți deschide orice adresă web.'],
    refs:['gbWifi'], videos:['gbWifiVideo']
  },
  'donkey-kong': {
    text:['No. The DK-52’s two screens have fixed shapes for the characters, ladders and platforms. They cannot display the changing text and pictures of a web page.',
      'Nu. Cele două ecrane ale modelului DK-52 au forme fixe pentru personaje, scări și platforme. Nu pot afișa textele și imaginile variate ale unei pagini web.'],
    refs:['dk52']
  },
  wii: {
    text:['Yes, on a Wii with the Internet Channel installed. Its Opera browser lets you point at links with the Wii Remote. Some modern sites no longer load, and the Wii Shop closed to new downloads in 2019.',
      'Da, pe un Wii cu Internet Channel instalat. În browserul Opera poți selecta linkuri cu telecomanda Wii. Unele site-uri moderne nu se mai încarcă, iar Wii Shop nu mai oferă descărcări noi din 2019.'],
    refs:['wiiBrowser','wiiSites'], videos:['wiiBrowserVideo']
  }
};

const linuxBySystem = {
  zx81: {
    text:['No known Linux port runs on the ZX81’s 8-bit Z80. The RAM pack in this collection brings the total to 16 KB, enough for larger BASIC programs.',
      'Nu se cunoaște nicio versiune de Linux pentru procesorul Z80 pe 8 biți al calculatorului ZX81. Extensia din colecție mărește memoria la 16 KB, suficient pentru programe BASIC mai mari.'],
    refs:['linuxArch','zx81']
  },
  'zx-spectrum': {
    text:['No. Both the 16 KB and 48 KB models use the same Z80 processor. The Linux kernel has no native support for this chip.',
      'Nu. Ambele modele, de 16 KB și de 48 KB, folosesc același procesor Z80. Nucleul Linux nu are suport nativ pentru acest cip.'],
    refs:['linuxArch','spectrum']
  },
  'zx-spectrum-plus': {
    text:['No. The Spectrum+ introduced a new keyboard and a reset button, but kept the 48 KB Spectrum’s Z80 processor. No native Linux port is known for it.',
      'Nu. Spectrum+ a primit o tastatură nouă și un buton de resetare, dar a păstrat procesorul Z80 al modelului de 48 KB. Nu se cunoaște nicio versiune nativă de Linux pentru el.'],
    refs:['linuxArch','plusPrice']
  },
  'zx-spectrum-plus-2': {
    text:['No native Linux port is known for the +2. With a DivIDE or DivMMC storage adapter, the grey 128 KB model can run FUZIX, a separate Unix-like operating system.',
      'Nu se cunoaște nicio versiune nativă de Linux pentru +2. Cu un adaptor de stocare DivIDE sau DivMMC, modelul gri de 128 KB poate rula FUZIX, un sistem de operare distinct, de tip Unix.'],
    refs:['linuxArch','fuzix']
  },
  famicom: {
    text:['Unconfirmed on this Japanese Famicom. On the related NES, NES86 can run ELKS, an early branch of Linux, by emulating an Intel 8086 PC. The project supports the EverDrive N8 Pro cartridge. The video shows an emulated NES.',
      'Neconfirmat pe acest Famicom japonez. Pe consola înrudită NES, programul NES86 emulează un PC cu procesor Intel 8086 și poate rula ELKS, o ramură timpurie a sistemului Linux. Proiectul acceptă cartușul EverDrive N8 Pro. Videoclipul prezintă un NES emulat.'],
    refs:['nes86','elks'], videos:['nes86Video']
  },
  'mega-drive-model-1': {
    text:['Yes, with extra memory. LinuxMD runs on the console’s Motorola 68000 using 4 MB of RAM from a Mega EverDrive Core cartridge. The video shows another port, uClinux, in the BlastEm emulator.',
      'Da, cu memorie suplimentară. LinuxMD rulează pe procesorul Motorola 68000 al consolei și folosește 4 MB de RAM de pe un cartuș Mega EverDrive Core. Videoclipul prezintă o altă versiune, uClinux, în emulatorul BlastEm.'],
    refs:['linuxMD'], videos:['genesisLinuxVideo']
  },
  c64dtv: {
    text:['No known version runs on the unmodified joystick. The semu-c64 experiment boots Linux on a Commodore 64 by emulating a RISC-V processor. It needs a memory expansion that the C64DTV lacks.',
      'Nu se cunoaște nicio versiune care să ruleze pe joystickul nemodificat. Proiectul semu-c64 pornește Linux pe un Commodore 64 prin emularea unui procesor RISC-V. Are nevoie de o extensie de memorie pe care C64DTV nu o are.'],
    refs:['semu','dtvGames']
  },
  'thec64-mini': {
    text:['Yes, every time you switch it on. Linux runs on the Mini’s ARM processor and hosts VICE, the software that emulates a Commodore 64. The video shows the Linux boot messages over a serial connection.',
      'Da, la fiecare pornire. Linux rulează pe procesorul ARM al consolei și găzduiește VICE, programul care emulează un Commodore 64. În videoclip se văd mesajele de pornire ale Linuxului printr-o conexiune serială.'],
    refs:['miniBoard'], videos:['miniLinuxVideo']
  },
  'playstation-classic': {
    text:['Yes. Linux already runs behind the game menu. The unofficial PSClassic-Debian project goes further and puts a Debian desktop on the TV.',
      'Da. Linux rulează deja în spatele meniului de jocuri. Proiectul neoficial PSClassic-Debian permite chiar afișarea unui mediu grafic Debian pe televizor.'],
    refs:['psLinux','psDebian'], videos:['psLinuxVideo']
  },
  'game-and-watch': {
    text:['Unconfirmed. The packaging identifies this Ball reissue only as “Colour Screen”. Its processor and memory are still unknown, so there is no verified Linux port for this edition.',
      'Neconfirmat. Pe ambalajul acestei reeditări Ball apare doar mențiunea „Colour Screen”. Procesorul și memoria rămân necunoscute, iar compatibilitatea cu Linux nu a fost verificată pentru această ediție.'],
    refs:['ballBook']
  },
  'game-boy': {
    text:['No native Linux port is known for the original DMG-01. The video shows the DMGPlus conversion. A Raspberry Pi inside the case runs Raspbian Linux while the Nintendo logo scrolls down the Game Boy screen.',
      'Nu se cunoaște nicio versiune nativă de Linux pentru modelul original DMG-01. Videoclipul prezintă modificarea DMGPlus. Un Raspberry Pi montat în carcasă pornește distribuția Linux Raspbian în timp ce sigla Nintendo coboară pe ecran.'],
    refs:['dmgLinux','gameBoyHardware'], videos:['dmgPlusOverview']
  },
  'donkey-kong': {
    text:['No. Nintendo built the DK-52 to run Donkey Kong and keep time. The handheld has no way to load another operating system.',
      'Nu. Nintendo a proiectat modelul DK-52 pentru jocul Donkey Kong și funcțiile de ceas. Aparatul nu permite încărcarea unui alt sistem de operare.'],
    refs:['dk52','dk52Book']
  },
  wii: {
    text:['Yes, with homebrew software. Wii-Linux boots on the Wii’s own PowerPC processor. With a USB keyboard you can use a command line or a graphical desktop on the TV.',
      'Da, cu software creat de comunitate. Wii-Linux pornește pe procesorul PowerPC al consolei. Cu o tastatură USB poți folosi pe televizor o linie de comandă sau un mediu grafic.'],
    refs:['wiiLinux'], videos:['wiiLinuxVideo']
  }
};

for (const [id, entry] of Object.entries(itemReferences)) {
  if (doomBySystem[id]) entry.doom = doomBySystem[id];
  if (webBySystem[id]) entry.web = webBySystem[id];
  if (linuxBySystem[id]) entry.linux = linuxBySystem[id];
}

function renderReferences(entry, specsOpen) {
  if (!entry) return '';
  const sourceLink = (id, languageCode = '', prefix = '') => {
    const [title, href] = sources[id];
    return `<a href="${href}" target="_blank" rel="noopener noreferrer">${prefix}${title}${languageCode ? ` <span class="doc-lang">(${languageCode})</span>` : ''} ${icon('external')}</a>`;
  };
  const sourceList = (ids, prefix = '') => `<ul class="document-links">${ids.map(id => `<li>${sourceLink(id, '', prefix)}</li>`).join('')}</ul>`;
  const question = (field, heading) => {
    const answer = entry[field];
    if (!answer) return '';
    return `<section class="record-note item-${field}"><h2>${local(heading)}</h2>
      <p>${local(answer.text)}</p>
      ${answer.videos ? sourceList(answer.videos, local(['Watch on YouTube · ','Vezi pe YouTube · '])) : ''}
      ${sourceList(answer.refs)}
    </section>`;
  };
  const rows = Object.entries(entry.specs).map(([field, value]) =>
    `<div><dt>${local(specLabels[field])}</dt><dd>${local(value)}</dd></div>`
  ).join('');
  return `<details class="record-note item-specs"${specsOpen ? ' open' : ''}>
    <summary>${local(['Full specifications','Specificații complete'])}</summary>
    <dl>${rows}</dl>
    <p class="reference-label">${local(['Specification sources','Sursele specificațiilor'])}</p>
    ${sourceList(entry.refs)}
  </details>
  ${question('doom', ['Can it play Doom?','Poate rula Doom?'])}
  ${question('web', ['Can you browse the web?','Poți naviga pe web?'])}
  ${question('linux', ['Can it run Linux?','Poate rula Linux?'])}
  <section class="record-note item-price"><h2>${local(['Original retail price','Preț de vânzare la lansare'])}</h2>
    <p>${local(entry.price.text)}</p>
    ${entry.price.refs ? sourceList(entry.price.refs) : ''}
  </section>
  <section class="record-note item-sales"><h2>${local(['Units sold','Unități vândute'])}</h2>
    <p>${local(entry.sales.text)}</p>
    ${entry.sales.refs ? sourceList(entry.sales.refs) : ''}
  </section>
  <section class="record-note item-manual"><h2>${local(['Manual','Manual'])}</h2>
    ${entry.note ? `<p>${local(entry.note)}</p>` : ''}
    <ul class="document-links">${entry.manuals.map(([id, lang]) => `<li>${sourceLink(id, lang)}</li>`).join('')}</ul>
  </section>`;
}

// The text guide backend reads the same records as the static site.
if (typeof module !== 'undefined') module.exports = { itemReferences, sources };
