// ============================================================
// EMUEASY — CONFIG
// Replace these values before deploying
// ============================================================
const CONFIG = {
  RAWG_KEY: 'e28291a431624cba9982d8990c56d01f',
  AMAZON_TAG: 'emueasy-20',
  GMG_REF: 'emueasy',
  HUMBLE_REF: 'emueasy',
  // CheapShark has no payout program — affiliate links are handled per-store below
  SITE_NAME: 'EmuEasy',
  SITE_URL: 'https://emueasy.netlify.app',
};

// ============================================================
// EMULATOR DATABASE — best legal emulator per console
// ============================================================
const EMULATORS = {
  // NES
  83: {
    label: 'NES', emu: 'Mesen', ext: '.nes',
    win: 'https://github.com/SourMesen/Mesen2/releases',
    mac: 'https://github.com/SourMesen/Mesen2/releases',
    linux: 'https://github.com/SourMesen/Mesen2/releases',
    desc: 'Near-perfect NES accuracy. Lightweight and fast.',
    altEmu: 'FCEUX (alternative)',
    altUrl: 'https://fceux.com/web/download.html',
    settings: [['Video Filter','NTSC'],['Rewind','Enabled'],['Aspect Ratio','Auto'],['Save States','Slot 1']],
    loadSteps: [
      'Open Mesen',
      'Click File → Open in the top menu',
      'Navigate to your .nes ROM file and select it',
      'The game loads automatically — press Enter to start'
    ],
    controllerSetup: [
      'Click Tools → Input Configuration',
      'Under Port 1, select your controller from the dropdown',
      'Click Auto-Map to let Mesen detect your controller buttons',
      'Hit OK and you\'re ready to play'
    ],
    coreNote: null
  },

  // SNES
  79: {
    label: 'SNES', emu: 'Snes9x', ext: '.sfc / .smc',
    win: 'https://www.snes9x.com/downloads.php',
    mac: 'https://www.snes9x.com/downloads.php',
    linux: 'https://www.snes9x.com/downloads.php',
    desc: 'The gold standard for SNES emulation. Runs everything.',
    altEmu: 'bsnes (accuracy-focused alternative)',
    altUrl: 'https://github.com/bsnes-emu/bsnes/releases',
    settings: [['Video Filter','Blargg NTSC'],['Sound','High Quality'],['Aspect Ratio','4:3'],['Save States','Slot 1']],
    loadSteps: [
      'Open Snes9x',
      'Click File → Open ROM Image',
      'Select your .sfc or .smc ROM file',
      'Game starts immediately'
    ],
    controllerSetup: [
      'Click Input → Set Up Controllers',
      'Click on a button name, then press the matching button on your controller',
      'Repeat for all buttons — takes about 30 seconds',
      'Click OK to save'
    ],
    coreNote: null
  },

  // N64
  49: {
    label: 'N64', emu: 'RMG', ext: '.z64 / .n64',
    win: 'https://github.com/Rosalie241/RMG/releases',
    mac: 'https://github.com/Rosalie241/RMG/releases',
    linux: 'https://github.com/Rosalie241/RMG/releases',
    desc: 'Best N64 emulator. Uses Parallel-RDP for stunning HD visuals.',
    altEmu: 'Project64 (Windows only alternative)',
    altUrl: 'https://www.pj64-emu.com/download',
    settings: [['Graphics Plugin','Parallel-RDP'],['Widescreen Hack','On'],['Resolution','2x Native'],['Anti-Aliasing','On']],
    loadSteps: [
      'Open RMG (Rosalie\'s Mupen GUI)',
      'Click File → Open ROM',
      'Select your .z64 or .n64 ROM file',
      'Game loads to the title screen'
    ],
    controllerSetup: [
      'Click Settings → Input',
      'Under Controller 1, click Configure',
      'Press each button on your controller when prompted',
      'Click Save — the N64 layout maps automatically to modern controllers'
    ],
    coreNote: null
  },

  // GameCube
  105: {
    label: 'GameCube', emu: 'Dolphin', ext: '.iso / .gcm',
    win: 'https://dolphin-emu.org/download/',
    mac: 'https://dolphin-emu.org/download/',
    linux: 'https://dolphin-emu.org/download/',
    desc: 'Flawless GameCube & Wii emulation. Supports HD output and widescreen.',
    altEmu: null, altUrl: null,
    settings: [['Dual Core','Enabled'],['Internal Res','2x Native'],['Anti-Aliasing','2x MSAA'],['Widescreen','On']],
    loadSteps: [
      'Open Dolphin',
      'Click Open in the toolbar or drag your .iso file into the game list',
      'Double-click the game to launch',
      'Dolphin loads it — the GameCube intro plays then the game starts'
    ],
    controllerSetup: [
      'Click Controllers in the Dolphin toolbar',
      'Set Port 1 to "Standard Controller"',
      'Click Configure next to it',
      'Click each button name and press the matching button on your controller',
      'Xbox and PlayStation controllers are auto-mapped — just click Auto-Configure'
    ],
    coreNote: null
  },

  // Wii
  11: {
    label: 'Wii', emu: 'Dolphin', ext: '.iso / .wbfs',
    win: 'https://dolphin-emu.org/download/',
    mac: 'https://dolphin-emu.org/download/',
    linux: 'https://dolphin-emu.org/download/',
    desc: 'Same Dolphin app covers Wii too. Motion controls work with a sensor bar or mouse.',
    altEmu: null, altUrl: null,
    settings: [['Dual Core','Enabled'],['Motion Controls','On'],['Internal Res','2x Native'],['Widescreen','On']],
    loadSteps: [
      'Open Dolphin',
      'Click Open or drag your .iso or .wbfs file into Dolphin',
      'Double-click the game to launch',
      'For motion controls: use the mouse or a real Wii remote via Bluetooth'
    ],
    controllerSetup: [
      'Click Controllers in Dolphin',
      'Set Wiimote 1 to "Emulated Wiimote"',
      'Click Configure and map your controller buttons',
      'For real Wii remotes: set to "Real Wiimote" and pair via Bluetooth'
    ],
    coreNote: null
  },

  // GBA
  27: {
    label: 'GBA', emu: 'mGBA', ext: '.gba',
    win: 'https://mgba.io/downloads.html',
    mac: 'https://mgba.io/downloads.html',
    linux: 'https://mgba.io/downloads.html',
    desc: 'Cycle-accurate GBA emulation. Plays every GBA game perfectly.',
    altEmu: 'VisualBoyAdvance-M (classic alternative)',
    altUrl: 'https://vba-m.com/',
    settings: [['GB Player Borders','On'],['Frameskip','0'],['Save Type','Auto-detect'],['Color Correction','GBA']],
    loadSteps: [
      'Open mGBA',
      'Click File → Load ROM',
      'Select your .gba ROM file',
      'Game starts immediately — no configuration needed'
    ],
    controllerSetup: [
      'Click Tools → Game Controller',
      'Click a button name (like A Button)',
      'Press the matching button on your controller',
      'Repeat for all buttons — GBA only has A, B, L, R, Start, Select, D-Pad'
    ],
    coreNote: null
  },

  // GBC
  26: {
    label: 'GBC', emu: 'mGBA', ext: '.gbc',
    win: 'https://mgba.io/downloads.html',
    mac: 'https://mgba.io/downloads.html',
    linux: 'https://mgba.io/downloads.html',
    desc: 'mGBA handles Game Boy Color perfectly alongside GBA.',
    altEmu: null, altUrl: null,
    settings: [['SGB Palette','On'],['Frameskip','0'],['Save Type','Auto'],['Color','SGB Color']],
    loadSteps: [
      'Open mGBA',
      'Click File → Load ROM',
      'Select your .gbc ROM file',
      'Game loads — mGBA automatically applies the correct color palette'
    ],
    controllerSetup: [
      'Click Tools → Game Controller',
      'Map your buttons the same way as GBA',
      'GBC only needs A, B, Start, Select, and D-Pad'
    ],
    coreNote: null
  },

  // PS1
  16: {
    label: 'PS1', emu: 'DuckStation', ext: '.bin / .iso',
    win: 'https://github.com/stenzek/duckstation/releases',
    mac: 'https://github.com/stenzek/duckstation/releases',
    linux: 'https://github.com/stenzek/duckstation/releases',
    desc: 'The best PS1 emulator. PGXP fixes the wobbly polygon problem of real PS1 hardware.',
    altEmu: 'ePSXe (older but widely used)',
    altUrl: 'https://www.epsxe.com/download.php',
    settings: [['PGXP','Enabled'],['Resolution','4x Native'],['Texture Filter','xBR'],['Widescreen Hack','On']],
    loadSteps: [
      'Open DuckStation',
      'Click File → Open Image (or drag your .bin/.iso file in)',
      'Select your PS1 game file',
      'The PlayStation boot logo plays then the game starts'
    ],
    controllerSetup: [
      'Click Settings → Controllers',
      'Set Controller 1 to "DualShock"',
      'Click Automatic Mapping and press each button when prompted',
      'PlayStation controllers are auto-detected — Xbox maps automatically too'
    ],
    coreNote: null
  },

  // PS2
  18: {
    label: 'PS2', emu: 'PCSX2', ext: '.iso',
    win: 'https://pcsx2.net/downloads/',
    mac: 'https://pcsx2.net/downloads/',
    linux: 'https://pcsx2.net/downloads/',
    desc: 'The most compatible PS2 emulator. Runs 98% of the PS2 library.',
    altEmu: null, altUrl: null,
    settings: [['Preset','Recommended (3)'],['Resolution','2x Native'],['Widescreen Patches','On'],['Speedhacks','Preset 3']],
    loadSteps: [
      'Open PCSX2',
      'First run: use the Setup Wizard to set your BIOS file (required for PS2)',
      'Click CDVD → ISO Selector → Browse and find your .iso file',
      'Click System → Boot ISO (Fast) to launch the game'
    ],
    controllerSetup: [
      'Click Settings → Controllers',
      'Click Pad 1 tab',
      'Click each button and press the matching button on your controller',
      'Click Auto Bind to let PCSX2 automatically map a connected gamepad'
    ],
    coreNote: null
  },

  // PS3
  15: {
    label: 'PS3', emu: 'RPCS3', ext: '.pkg / .iso',
    win: 'https://rpcs3.net/download',
    mac: 'https://rpcs3.net/download',
    linux: 'https://rpcs3.net/download',
    desc: 'Impressive PS3 emulation — needs a powerful PC (4+ core CPU recommended).',
    altEmu: null, altUrl: null,
    settings: [['Renderer','Vulkan'],['Resolution','1280x720'],['Frame Limit','Auto'],['SPU Threads','Auto']],
    loadSteps: [
      'Open RPCS3',
      'First run: install PS3 firmware via File → Install Firmware (required)',
      'Click File → Boot Game and select your .pkg or folder',
      'PS3 games can take a few minutes to compile shaders on first launch — this is normal'
    ],
    controllerSetup: [
      'Click Pads in the RPCS3 toolbar',
      'Set Handler to "XInput" for Xbox controllers or "DualShock 4" for PS4',
      'Click Save — PS3/PS4 controllers connect automatically via USB or Bluetooth'
    ],
    coreNote: null
  },

  // NDS
  8: {
    label: 'NDS', emu: 'melonDS', ext: '.nds',
    win: 'https://melonds.kuribo64.net/downloads.php',
    mac: 'https://melonds.kuribo64.net/downloads.php',
    linux: 'https://melonds.kuribo64.net/downloads.php',
    desc: 'The most accurate Nintendo DS emulator. Shows both screens correctly.',
    altEmu: 'DeSmuME (classic alternative)',
    altUrl: 'https://desmume.org/download/',
    settings: [['JIT Recompiler','On'],['Screen Layout','Horizontal'],['3D Renderer','OpenGL'],['Screen Gap','0']],
    loadSteps: [
      'Open melonDS',
      'Click File → Open ROM',
      'Select your .nds ROM file',
      'Both screens appear — top and bottom just like the real DS'
    ],
    controllerSetup: [
      'Click Config → Input and Hotkeys',
      'Click each DS button (A, B, X, Y, L, R, etc.) and press your controller button',
      'The touchscreen maps to your mouse — click the bottom screen to interact',
      'Click OK to save'
    ],
    coreNote: null
  },

  // 3DS
  9: {
    label: '3DS', emu: 'Citra', ext: '.3ds / .cia',
    win: 'https://citra-emu.org/download/',
    mac: 'https://citra-emu.org/download/',
    linux: 'https://citra-emu.org/download/',
    desc: 'Best 3DS emulator with HD rendering — plays 3DS games at 4x resolution.',
    altEmu: null, altUrl: null,
    settings: [['Internal Res','4x Native'],['Disk Shader Cache','On'],['Async GPU Emulation','On'],['Audio','LLE (accurate)']],
    loadSteps: [
      'Open Citra',
      'Click File → Load File',
      'Select your .3ds or .cia game file',
      'Game loads in HD — both screens display just like the real 3DS'
    ],
    controllerSetup: [
      'Click Emulation → Configure → Controls',
      'Click each button and press your controller button to map it',
      'The Circle Pad maps to your left stick automatically',
      'Click OK to save your layout'
    ],
    coreNote: null
  },

  // RetroArch fallback for unknown/unsupported consoles
  default: {
    label: 'Retro', emu: 'RetroArch', ext: '.rom',
    win: 'https://www.retroarch.com/?page=platforms',
    mac: 'https://www.retroarch.com/?page=platforms',
    linux: 'https://www.retroarch.com/?page=platforms',
    desc: 'Universal emulator supporting 100+ consoles via "cores". Best for less common systems.',
    altEmu: null, altUrl: null,
    settings: [['Video Driver','Vulkan'],['Audio Sync','On'],['Rewind','On'],['Integer Scale','On']],
    loadSteps: [
      'Open RetroArch',
      'Go to Online Updater → Core Downloader',
      'Find and download the core (emulator plugin) for your specific console — see the cores guide below',
      'Go to Load Content and navigate to your ROM file',
      'RetroArch will ask which core to use — select the one you just downloaded'
    ],
    controllerSetup: [
      'Go to Settings → Input → Port 1 Controls',
      'RetroArch auto-detects most controllers — plug in and it maps automatically',
      'To remap manually: go to Quick Menu → Controls while a game is running',
      'Press Save Core Remap to keep your layout for this console'
    ],
    coreNote: {
      title: 'What are cores in RetroArch?',
      body: 'RetroArch is not a single emulator — it\'s a launcher that runs "cores," which are individual emulator plugins for each console. Think of RetroArch as the app, and cores as the actual emulators inside it. Each console needs its own core. Here are the best cores for common consoles:',
      cores: [
        { console: 'NES', core: 'Mesen', note: 'Most accurate NES core' },
        { console: 'SNES', core: 'Snes9x', note: 'Most compatible SNES core' },
        { console: 'Game Boy / GBC', core: 'Gambatte', note: 'Most accurate GB/GBC core' },
        { console: 'GBA', core: 'mGBA', note: 'Best GBA accuracy' },
        { console: 'N64', core: 'Mupen64Plus-Next', note: 'Best N64 core in RetroArch' },
        { console: 'PS1', core: 'Beetle PSX HW', note: 'Hardware-accelerated PS1' },
        { console: 'NDS', core: 'melonDS DS', note: 'Accurate dual-screen DS' },
        { console: 'Sega Genesis', core: 'Genesis Plus GX', note: 'Best Genesis/Mega Drive core' },
        { console: 'Sega Saturn', core: 'Beetle Saturn', note: 'Most compatible Saturn core' },
        { console: 'Arcade / MAME', core: 'MAME 2003-Plus', note: 'Best for classic arcade ROMs' },
      ],
      howTo: 'To download a core: open RetroArch → Online Updater → Core Downloader → scroll to your console → click to install. The core downloads in seconds and is ready to use immediately.'
    }
  },
};

// ============================================================
// MODERN GAME DETECTION
// ============================================================
const MODERN_ONLY_PLATFORM_IDS = [4, 187, 1, 186, 7];
const RETRO_PLATFORM_IDS = [83, 79, 49, 105, 11, 27, 26, 24, 16, 18, 15, 8, 9, 80, 14, 167, 137];
const MODERN_YEAR = 2014;

function isModernGame(game) {
  if (!game) return false;
  const plats = (game.platforms || []).map(p => p.id || p);
  const hasRetro = plats.some(id => RETRO_PLATFORM_IDS.includes(id));
  if (hasRetro) return false;
  const hasModern = plats.some(id => MODERN_ONLY_PLATFORM_IDS.includes(id));
  if (hasModern) return true;
  if (plats.length === 0) {
    if (!game.released) return false;
    return parseInt(game.released.slice(0, 4)) >= MODERN_YEAR;
  }
  const isPCOnly = plats.length === 1 && plats[0] === 4;
  if (isPCOnly && game.released) return parseInt(game.released.slice(0, 4)) >= 2019;
  if (game.released) return parseInt(game.released.slice(0, 4)) >= MODERN_YEAR;
  return false;
}

// ============================================================
// SHARED UTILITIES
// ============================================================
function getEmuInfo(platforms) {
  if (!platforms) return EMULATORS.default;
  for (const p of platforms) {
    const id = p.id || p;
    if (EMULATORS[id]) return { ...EMULATORS[id], platId: id };
  }
  return EMULATORS.default;
}

function getPlatLabel(platforms) {
  if (!platforms || !platforms.length) return 'Retro';
  for (const p of platforms) {
    const id = p.id || p;
    if (EMULATORS[id]) return EMULATORS[id].label;
  }
  return platforms[0]?.name || 'Retro';
}

function affiliateLinks(gameName) {
  const q = encodeURIComponent(gameName);
  return {
    amazon: `https://www.amazon.com/s?tag=${CONFIG.AMAZON_TAG}&k=${q}`,
    gmg: `https://www.greenmangaming.com/search/?query=${q}&ref=${CONFIG.GMG_REF}`,
    humble: `https://www.humblebundle.com/store/search?search=${q}&partner=${CONFIG.HUMBLE_REF}`,
  };
}

function rawgUrl(path) {
  const sep = path.includes('?') ? '&' : '?';
  return `https://api.rawg.io/api${path}${sep}key=${CONFIG.RAWG_KEY}`;
}

function buildStoreLinks(game) {
  const q = encodeURIComponent(game.name);
  const plats = (game.platforms || []).map(p => p.id || p);
  const links = affiliateLinks(game.name);
  let html = `
    <a class="store-link" href="${links.amazon}" target="_blank" rel="noopener">
      <div class="store-link-left"><div class="store-icon" style="background:#ff9900;">🛒</div>
      <div><div class="store-name">Amazon</div><div class="store-desc">New &amp; used copies</div></div></div>
      <span class="store-arrow">↗</span></a>`;
  if (plats.some(id => [4, 187, 15, 16, 18].includes(id)))
    html += `<a class="store-link" href="https://store.playstation.com/search/${q}" target="_blank" rel="noopener">
      <div class="store-link-left"><div class="store-icon" style="background:#003087;color:#fff;">🎮</div>
      <div><div class="store-name">PlayStation Store</div><div class="store-desc">Official digital copy</div></div></div>
      <span class="store-arrow">↗</span></a>`;
  if (plats.some(id => [1, 186, 14, 80].includes(id)))
    html += `<a class="store-link" href="https://www.microsoft.com/store/search?q=${q}" target="_blank" rel="noopener">
      <div class="store-link-left"><div class="store-icon" style="background:#107c10;color:#fff;">🎮</div>
      <div><div class="store-name">Xbox / Microsoft Store</div><div class="store-desc">Official digital copy</div></div></div>
      <span class="store-arrow">↗</span></a>`;
  if (plats.some(id => [7].includes(id)))
    html += `<a class="store-link" href="https://www.nintendo.com/search/#q=${q}" target="_blank" rel="noopener">
      <div class="store-link-left"><div class="store-icon" style="background:#e60012;color:#fff;">🎮</div>
      <div><div class="store-name">Nintendo eShop</div><div class="store-desc">Official digital copy</div></div></div>
      <span class="store-arrow">↗</span></a>`;
  html += `
    <a class="store-link" href="${links.gmg}" target="_blank" rel="noopener">
      <div class="store-link-left"><div class="store-icon" style="background:#0a3d00;color:#7fff00;">🟢</div>
      <div><div class="store-name">Green Man Gaming</div><div class="store-desc">Often discounted PC keys</div></div></div>
      <span class="store-arrow">↗</span></a>
    <a class="store-link" href="${links.humble}" target="_blank" rel="noopener">
      <div class="store-link-left"><div class="store-icon" style="background:#cc2929;color:#fff;">❤️</div>
      <div><div class="store-name">Humble Bundle</div><div class="store-desc">Bundles &amp; deals</div></div></div>
      <span class="store-arrow">↗</span></a>`;
  return html;
}

// ============================================================
// CHEAPSHARK DEAL TRACKER + AFFILIATE LINK BUILDER
//
// CheapShark does NOT have its own payout program.
// We use their API only for price DATA, then build our OWN
// affiliate links directly to each store so WE get paid.
//
// HOW TO GET PAID — sign up for each store's affiliate program:
//   Steam:       No affiliate program (direct link only)
//   GMG:         greenmangaming.com/affiliates  → add to GMG_REF in CONFIG
//   Humble:      humblebundle.com/affiliate     → add to HUMBLE_REF in CONFIG
//   GOG:         affiliate.gog.com              → add GOG_REF below
//   Fanatical:   via awin.com (search Fanatical) → add FANATICAL_REF below
//   Epic:        No public affiliate program
// ============================================================

// ADD YOUR AFFILIATE REFS HERE after signing up:
const STORE_AFFILIATES = {
  gmg:       CONFIG.GMG_REF,      // from CONFIG above
  humble:    CONFIG.HUMBLE_REF,   // from CONFIG above
  gog:       'YOUR_GOG_REF',      // get from affiliate.gog.com
  fanatical: 'YOUR_FANATICAL_REF',// get from awin.com
};

// Builds a direct affiliate link to a store for a given game name
// We use CheapShark for price DATA only, then link directly with our affiliate tags
function buildStoreAffiliateUrl(storeID, gameName, cheapsharkDealUrl) {
  const q = encodeURIComponent(gameName);
  switch(storeID) {
    case '1':  // Steam — no affiliate program, link directly
      return `https://store.steampowered.com/search/?term=${q}`;
    case '3':  // Green Man Gaming — we get paid here
      return `https://www.greenmangaming.com/search/?query=${q}&ref=${STORE_AFFILIATES.gmg}`;
    case '7':  // GOG — we get paid here
      return STORE_AFFILIATES.gog !== 'YOUR_GOG_REF'
        ? `https://www.gog.com/games?query=${q}&ref=${STORE_AFFILIATES.gog}`
        : `https://www.gog.com/games?query=${q}`;
    case '11': // Humble Store — we get paid here
      return `https://www.humblebundle.com/store/search?search=${q}&partner=${STORE_AFFILIATES.humble}`;
    case '15': // Fanatical — we get paid here via Awin
      return STORE_AFFILIATES.fanatical !== 'YOUR_FANATICAL_REF'
        ? `https://www.fanatical.com/search?search=${q}&aff_ref=${STORE_AFFILIATES.fanatical}`
        : `https://www.fanatical.com/search?search=${q}`;
    case '25': // Epic — no public affiliate program
      return `https://store.epicgames.com/browse?q=${q}`;
    case '8':  // EA / Origin
      return `https://www.ea.com/games/library`;
    case '13': // Ubisoft
      return `https://store.ubisoft.com/search?searchTerm=${q}`;
    default:   // fallback to CheapShark redirect for unknown stores
      return cheapsharkDealUrl;
  }
}

const CS_STORES = {
  '1':  { name:'Steam',           color:'#1b2838', logo:'🎮' },
  '3':  { name:'Green Man Gaming',color:'#0a3d00', logo:'🟢' },
  '7':  { name:'GOG',             color:'#86328a', logo:'🪐' },
  '11': { name:'Humble Store',    color:'#cc2929', logo:'❤️' },
  '15': { name:'Fanatical',       color:'#e4003a', logo:'🔥' },
  '25': { name:'Epic Games',      color:'#2d2d2d', logo:'⚡' },
  '8':  { name:'EA / Origin',     color:'#f56c2d', logo:'🎯' },
  '13': { name:'Ubisoft Connect', color:'#0078d7', logo:'🔵' },
};

async function fetchCheapSharkDeals(gameName) {
  // IMPORTANT: CheapShark requires domain registration before their API works.
  // Register your domain at: https://www.cheapshark.com/api/register
  // Until then this returns null and only the store buy links show in the popup.
  try {
    const searchRes = await fetch(
      'https://www.cheapshark.com/api/1.0/games?title=' + encodeURIComponent(gameName) + '&limit=5&exact=0'
    );
    const searchText = await searchRes.text();

    // CheapShark returns plain text error if domain not registered
    if (!searchRes.ok || searchText.includes('allowlist') || searchText.startsWith('Host')) {
      console.warn('CheapShark: domain not registered. Go to cheapshark.com/api to register ' + window.location.hostname);
      return null;
    }

    const games = JSON.parse(searchText);
    if (!games || !games.length) return null;

    const gameId = games[0].gameID;
    const resolvedTitle = games[0].external || gameName;

    const dealRes = await fetch('https://www.cheapshark.com/api/1.0/games?id=' + gameId);
    const dealText = await dealRes.text();
    if (!dealRes.ok || dealText.includes('allowlist')) return null;

    const dealData = JSON.parse(dealText);
    if (!dealData || !dealData.deals || !dealData.deals.length) return null;

    return {
      gameId,
      cheapestPrice: parseFloat(dealData.cheapestPriceEver ? dealData.cheapestPriceEver.price : 0),
      cheapestDate: dealData.cheapestPriceEver ? dealData.cheapestPriceEver.date : null,
      deals: dealData.deals.slice(0, 8).map(function(d) {
        var fallbackUrl = 'https://www.cheapshark.com/redirect?dealID=' + d.dealID;
        return {
          storeID: d.storeID,
          storeName: CS_STORES[d.storeID] ? CS_STORES[d.storeID].name : 'Store',
          storeLogo: CS_STORES[d.storeID] ? CS_STORES[d.storeID].logo : '🛒',
          storeColor: CS_STORES[d.storeID] ? CS_STORES[d.storeID].color : '#222',
          price: parseFloat(d.price),
          retailPrice: parseFloat(d.retailPrice),
          savings: parseFloat(d.savings),
          dealID: d.dealID,
          dealUrl: buildStoreAffiliateUrl(d.storeID, resolvedTitle, fallbackUrl),
        };
      }).sort(function(a, b) { return a.price - b.price; })
    };
  } catch(e) {
    console.warn('CheapShark fetch failed:', e.message);
    return null;
  }
}


function getDealRating(currentPrice, historicalLow) {
  if (!historicalLow || historicalLow === 0) return { label:'💰 Check price', color:'#636363' };
  const ratio = currentPrice / historicalLow;
  if (ratio <= 1.1)  return { label:'🔥 All-time low', color:'#22c55e' };
  if (ratio <= 1.5)  return { label:'✅ Great deal', color:'#86efac' };
  if (ratio <= 2.0)  return { label:'👍 Decent price', color:'#fbbf24' };
  if (ratio <= 3.0)  return { label:'⏳ Wait for a sale', color:'#f97316' };
  return { label:'❌ Overpriced — wait', color:'#ef4444' };
}

const CONSOLE_PLATFORM_IDS = {
  snes:[79], nes:[83], gba:[27,26], n64:[49], ps1:[16],
  ps2:[18], nds:[8], gamecube:[105], wii:[11], ps3:[15], '3ds':[9],
};
