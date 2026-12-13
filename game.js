(() => {
  'use strict';

  /* ============================================================
     DATA
     ============================================================ */
  const TAU = Math.PI * 2;
  const ARENAS = [
    {
      id: 'grove', name: 'Royal Grove', short: 'THE ROYAL GROVE', emblem: '🌿', req: 0,
      accent: '#8ff06b', glow: '#ccff9b', deep: '#2c7a3b', prop: 'grove',
      sky: ['#5fb6ee', '#dff6c8'], field: ['#83cc63', '#3e8f45'], water: ['#57c8dd', '#247f9e'], stone: '#d8c99a',
      tagline: 'Where every legend takes root. Open meadows, gentle rivers, and a crown waiting in the oak.',
      perks: ['Sunlit meadows', 'Gentle river flow', 'Seasonal blooms']
    },
    {
      id: 'bone', name: 'Bone Yard', short: 'THE BONE YARD', emblem: '💀', req: 250,
      accent: '#c89bff', glow: '#e9c8ff', deep: '#4d327a', prop: 'bone',
      sky: ['#3c3059', '#a281c6'], field: ['#7d788d', '#494355'], water: ['#567e88', '#2b4655'], stone: '#b7aec4',
      tagline: 'The fallen still guard these fields. Ancient graves rattle whenever a crown is contested.',
      perks: ['Haunted graves', 'Bone-white stones', 'Midnight fog']
    },
    {
      id: 'frost', name: 'Frostfall Keep', short: 'FROSTFALL KEEP', emblem: '❄️', req: 600,
      accent: '#8df3ff', glow: '#d6fbff', deep: '#256f8f', prop: 'frost',
      sky: ['#82cdf0', '#eefcff'], field: ['#dcf4ff', '#8ac1d8'], water: ['#8de9ff', '#3e9bb9'], stone: '#d6ecf4',
      tagline: 'A frozen fortress carved from living ice. Every step echoes across the glacier.',
      perks: ['Glacier lanes', 'Ice crystal groves', 'Frozen river']
    },
    {
      id: 'ember', name: 'Ember Foundry', short: 'THE EMBER FOUNDRY', emblem: '🔥', req: 1000,
      accent: '#ffb15f', glow: '#ffd79a', deep: '#7a2d1d', prop: 'ember',
      sky: ['#5d1e2f', '#ef8a4c'], field: ['#9c5a45', '#5b3333'], water: ['#ff9a4f', '#c03f29'], stone: '#806753',
      tagline: 'Forge your legend in rivers of fire. The foundry never cools, and neither do its champions.',
      perks: ['Molten river', 'Ash-stained lanes', 'Rising embers']
    },
    {
      id: 'sunken', name: 'Sunken Temple', short: 'THE SUNKEN TEMPLE', emblem: '🌊', req: 1500,
      accent: '#6cf6df', glow: '#c3fff4', deep: '#1f6e75', prop: 'sunken',
      sky: ['#4fc6dc', '#dbfcff'], field: ['#62c8b0', '#2d7d7b'], water: ['#5ee8e0', '#1d899e'], stone: '#b4d4cc',
      tagline: 'Tides have swallowed a thousand kingdoms. Their temple still hums beneath the waterline.',
      perks: ['Coral bridges', 'Broken pillars', 'Tidal glow']
    },
    {
      id: 'storm', name: 'Storm Peaks', short: 'THE STORM PEAKS', emblem: '⚡', req: 2100,
      accent: '#a9c8ff', glow: '#dbe8ff', deep: '#334a86', prop: 'storm',
      sky: ['#31456f', '#a9bce4'], field: ['#8496b3', '#4d5f82'], water: ['#7fc7f0', '#2e6c9e'], stone: '#aab6cc',
      tagline: 'Lightning splits the sky above the highest road in the realm. Only the bold climb this far.',
      perks: ['Thunder ridge', 'Storm river', 'Jagged heights']
    },
    {
      id: 'moon', name: 'Moonlit Marsh', short: 'THE MOONLIT MARSH', emblem: '🌙', req: 2800,
      accent: '#a5f08d', glow: '#dbffcf', deep: '#2b5a4a', prop: 'moon',
      sky: ['#151c3e', '#6f6cc0'], field: ['#4d6a55', '#263d38'], water: ['#4ca3a0', '#1f4f60'], stone: '#8fa99a',
      tagline: 'Fireflies drift over water black as ink. The marsh rewards patience and punishes pride.',
      perks: ['Glowing mushrooms', 'Mist channels', 'Firefly nights']
    },
    {
      id: 'dragon', name: "Dragon's Roost", short: "THE DRAGON'S ROOST", emblem: '🐉', req: 3600,
      accent: '#ffb03b', glow: '#ffe1a0', deep: '#7a241b', prop: 'dragon',
      sky: ['#2d1426', '#b94d37'], field: ['#6d4038', '#3b2429'], water: ['#ff8b3d', '#a12c20'], stone: '#7d5b4a',
      tagline: 'The final roost of the crowned dragons. Beat your wings, take the throne, and do not look down.',
      perks: ['Dragon bones', 'Lava falls', 'Crown of cinders']
    }
  ];

  const CARDS = [
    { id: 'knight', name: 'Grove Knight', icon: '🛡️', cost: 3, type: 'troop', rarity: 'common', color: '#83b7e5', hp: 210, damage: 27, speed: 30, range: 28, rate: .9 },
    { id: 'archer', name: 'Wild Archer', icon: '🏹', cost: 3, type: 'troop', rarity: 'common', color: '#ef91b2', hp: 115, damage: 19, speed: 34, range: 115, rate: 1.05 },
    { id: 'giant', name: 'Oak Giant', icon: '🌳', cost: 5, type: 'troop', rarity: 'rare', color: '#b8a06a', hp: 470, damage: 50, speed: 19, range: 31, rate: 1.35, towerOnly: true, size: 1.35 },
    { id: 'mage', name: 'Ember Mage', icon: '🧙', cost: 4, type: 'troop', rarity: 'epic', color: '#ad8be3', hp: 135, damage: 36, speed: 25, range: 108, rate: 1.25, splash: 42 },
    { id: 'ranger', name: 'Falcon Ranger', icon: '🦅', cost: 4, type: 'troop', rarity: 'rare', color: '#77d4bd', hp: 155, damage: 30, speed: 33, range: 132, rate: 1.1 },
    { id: 'golem', name: 'Moss Golem', icon: '🪨', cost: 6, type: 'troop', rarity: 'epic', color: '#879b73', hp: 590, damage: 58, speed: 15, range: 30, rate: 1.5, towerOnly: true, size: 1.45 },
    { id: 'scout', name: 'Thorn Scout', icon: '🗡️', cost: 2, type: 'troop', rarity: 'common', color: '#d8cf78', hp: 98, damage: 20, speed: 45, range: 27, rate: .7 },
    { id: 'healer', name: 'Dawn Healer', icon: '✨', cost: 4, type: 'troop', rarity: 'rare', color: '#f2d579', hp: 145, damage: 12, speed: 28, range: 88, rate: 1.2 },
    { id: 'fireball', name: 'Sunflare', icon: '☄️', cost: 4, type: 'spell', rarity: 'rare', color: '#f29251', damage: 118, radius: 70 },
    { id: 'freeze', name: 'Frost Bind', icon: '❄️', cost: 3, type: 'spell', rarity: 'epic', color: '#75ddeb', damage: 22, radius: 84 },
    { id: 'volley', name: 'Arrow Volley', icon: '🏹', cost: 3, type: 'spell', rarity: 'common', color: '#8ed5a3', damage: 76, radius: 66 },
    { id: 'spark', name: 'Star Spark', icon: '⚡', cost: 2, type: 'spell', rarity: 'common', color: '#d4a9ff', damage: 58, radius: 48 },
    { id: 'wolf', name: 'Moon Wolf', icon: '🐺', cost: 3, type: 'troop', rarity: 'rare', color: '#9db6d2', hp: 155, damage: 25, speed: 48, range: 25, rate: .75 },
    { id: 'guard', name: 'Royal Guard', icon: '⚔️', cost: 3, type: 'troop', rarity: 'common', color: '#e4be6c', hp: 185, damage: 24, speed: 29, range: 27, rate: .9 },
    { id: 'dryad', name: 'Briar Dryad', icon: '🌿', cost: 3, type: 'troop', rarity: 'rare', color: '#82cc90', hp: 130, damage: 20, speed: 30, range: 92, rate: 1 },
    { id: 'imp', name: 'Cinder Imp', icon: '😈', cost: 2, type: 'troop', rarity: 'common', color: '#ee9275', hp: 88, damage: 17, speed: 40, range: 25, rate: .7 },
    { id: 'meteor', name: 'Starfall', icon: '🌠', cost: 5, type: 'spell', rarity: 'legendary', color: '#e5b6ff', damage: 158, radius: 88 },
    { id: 'banner', name: 'War Banner', icon: '🚩', cost: 2, type: 'spell', rarity: 'epic', color: '#e7d080', damage: 0, radius: 75 }
  ];
  const CARD_MAP = new Map(CARDS.map(c => [c.id, c]));
  const byId = id => CARD_MAP.get(id);
  const DECK_PRESET = ['knight', 'archer', 'giant', 'mage', 'fireball', 'freeze', 'scout', 'ranger'];
  const OPPONENTS = [
    { name: 'Foxglove', avatar: '🦊' }, { name: 'MossyMender', avatar: '🌱' },
    { name: 'IceWizard42', avatar: '🧊' }, { name: 'ThornQueen', avatar: '🌹' },
    { name: 'BrambleKing', avatar: '🃏' }, { name: 'NightOwl', avatar: '🦉' },
    { name: 'CinderFox', avatar: '🔥' }, { name: 'StoneWarden', avatar: '🗿' }
  ];

  const defaults = {
    gold: 2480, gems: 320, trophies: 1240, matches: 24, wins: 16,
    streak: 2, bestStreak: 7, towersDestroyed: 12, xp: 2460,
    deck: [...DECK_PRESET], owned: CARDS.map(c => c.id), arena: 'ember',
    chestClaimed: false, goldClaimed: false, questClaimed: false, questProgress: 2,
    sound: true,
    history: [
      { result: 'win', opponent: 'MossyMender', crowns: [2, 1], delta: 28, ts: Date.now() - 120000 },
      { result: 'loss', opponent: 'IceWizard42', crowns: [0, 1], delta: -19, ts: Date.now() - 86400000 }
    ]
  };

  /* ============================================================
     SAVE STATE
     ============================================================ */
  function loadSave() {
    let stored = null;
    try { stored = JSON.parse(localStorage.getItem('realm-rivals-save') || 'null'); } catch (e) { console.warn('Save data could not be loaded', e); }
    const merged = { ...defaults, ...(stored || {}) };
    const num = (key, fallback) => Number.isFinite(Number(merged[key])) ? Math.max(0, Number(merged[key])) : fallback;
    merged.gold = num('gold', defaults.gold);
    merged.gems = num('gems', defaults.gems);
    merged.trophies = num('trophies', defaults.trophies);
    merged.matches = num('matches', defaults.matches);
    merged.wins = Math.min(merged.matches, num('wins', defaults.wins));
    merged.streak = num('streak', defaults.streak);
    merged.bestStreak = num('bestStreak', defaults.bestStreak);
    merged.towersDestroyed = num('towersDestroyed', defaults.towersDestroyed);
    merged.xp = Math.min(3000, num('xp', defaults.xp));
    merged.questProgress = Math.min(3, num('questProgress', defaults.questProgress));
    merged.deck = Array.isArray(merged.deck) ? [...new Set(merged.deck.filter(id => byId(id)))].slice(0, 8) : [...defaults.deck];
    if (!merged.deck.length) merged.deck = [...defaults.deck];
    merged.owned = Array.isArray(merged.owned) ? [...new Set([...defaults.owned, ...merged.owned.filter(id => byId(id))])] : [...defaults.owned];
    merged.history = Array.isArray(merged.history) ? merged.history.filter(h => h && typeof h === 'object').slice(0, 10) : [...defaults.history];
    merged.sound = merged.sound !== false;
    merged.chestClaimed = !!merged.chestClaimed;
    merged.goldClaimed = !!merged.goldClaimed;
    merged.questClaimed = !!merged.questClaimed;
    const arena = ARENAS.find(a => a.id === merged.arena && merged.trophies >= a.req);
    merged.arena = (arena || arenaForTrophies(merged.trophies)).id;
    return merged;
  }

  let save = loadSave();
  const persist = () => { try { localStorage.setItem('realm-rivals-save', JSON.stringify(save)); } catch (e) { console.warn('Save data could not be stored', e); } };

  let activeScreen = 'home';
  let filter = 'all';
  let searchTerm = '';
  let previewArenaId = save.arena;
  let toastTimer = 0;
  let battle = null;
  let lastFrame = 0;
  let unitSeq = 0;
  let audioCtx = null;

  /* ============================================================
     SMALL HELPERS
     ============================================================ */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const rand = (a, b) => a + Math.random() * (b - a);
  const pick = list => list[Math.floor(Math.random() * list.length)];
  const fmt = n => Math.floor(n).toLocaleString();
  const setText = (sel, value) => { const el = $(sel); if (el) el.textContent = value; };

  function withAlpha(hex, alpha) {
    if (!hex) return `rgba(255,255,255,${alpha})`;
    let h = String(hex).replace('#', '');
    if (h.length === 3) h = h.split('').map(c => c + c).join('');
    const n = parseInt(h, 16);
    return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${alpha})`;
  }

  function mixHex(a, b, t) {
    const parse = hex => {
      let h = String(hex || '#ffffff').replace('#', '');
      if (h.length === 3) h = h.split('').map(c => c + c).join('');
      const n = parseInt(h, 16);
      return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
    };
    const ca = parse(a), cb = parse(b);
    const c = ca.map((v, i) => Math.round(v + (cb[i] - v) * t));
    return `rgb(${c[0]},${c[1]},${c[2]})`;
  }

  function arenaForTrophies(trophies) {
    let result = ARENAS[0];
    for (const arena of ARENAS) if (trophies >= arena.req) result = arena;
    return result;
  }
  const currentArena = () => ARENAS.find(a => a.id === save.arena) || arenaForTrophies(save.trophies);
  const previewArena = () => ARENAS.find(a => a.id === previewArenaId) || currentArena();
  const nextArena = () => ARENAS.find(a => a.req > save.trophies) || null;
  const arenaNumber = id => ARENAS.findIndex(a => a.id === id) + 1;

  const ARENA_SIGILS = {
    royal: a => `<path d="M53 10C72 22 84 42 77 62 70 80 51 90 29 86 30 62 39 32 53 10Z" fill="${a.accent}" stroke="#160f2a" stroke-opacity=".5" stroke-width="2.4"/>
      <path d="M53 18C45 42 40 64 40 80" stroke="${a.deep}" stroke-width="2.6" fill="none" stroke-linecap="round"/>
      <path d="M50 36 64 30M46 50 62 44M43 64 58 60" stroke="${a.deep}" stroke-width="2" stroke-linecap="round" opacity=".8"/>
      <path d="M54 16C66 26 74 40 73 54" stroke="${a.glow}" stroke-width="2" fill="none" opacity=".7"/>`,
    bone: a => `<path d="M50 12C32 12 20 26 20 44c0 10 5 17 11 21v9c0 5 4 8 9 8h20c5 0 9-3 9-8v-9c6-4 11-11 11-21 0-18-12-32-30-32Z" fill="${a.glow}" stroke="#160f2a" stroke-opacity=".55" stroke-width="2.4"/>
      <circle cx="38" cy="44" r="7" fill="#241a2e"/><circle cx="62" cy="44" r="7" fill="#241a2e"/>
      <path d="M50 54 45 64h10Z" fill="#241a2e"/>
      <path d="M40 74v10M50 74v10M60 74v10" stroke="#241a2e" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M27 30c-4 4-6 9-6 14" stroke="${a.accent}" stroke-width="3" fill="none" opacity=".7"/>`,
    frost: a => `<g stroke="${a.accent}" stroke-width="4.2" stroke-linecap="round" fill="none">
        <path d="M50 12v76M17 32l66 36M83 32 17 68"/></g>
      <g stroke="${a.glow}" stroke-width="1.6" stroke-linecap="round" fill="none" opacity=".9">
        <path d="M50 14v10M50 76v10M42 22l4 7M58 22l-4 7M28 35l6 5M72 65l-6-5M74 36l-6 4M26 64l6-4"/></g>
      <circle cx="50" cy="50" r="6" fill="${a.glow}"/>`,
    ember: a => `<path d="M50 10c7 16 19 23 19 41 0 17-9 30-19 34-10-4-19-17-19-34 0-12 5-20 11-27 1 9 5 13 8 7 1-8 0-14 0-21Z" fill="${a.accent}" stroke="#160f2a" stroke-opacity=".5" stroke-width="2.4"/>
      <path d="M50 44c4 8 9 12 9 21 0 9-4 15-9 18-5-3-9-9-9-18 0-7 4-12 9-21Z" fill="${a.glow}" opacity=".95"/>
      <path d="M50 60c2 4 4 6 4 11 0 4-2 7-4 8-2-1-4-4-4-8 0-5 2-7 4-11Z" fill="#fff7dd"/>`,
    sunken: a => `<path d="M12 66c10-13 22-13 32 0s22 13 32 0" fill="none" stroke="${a.accent}" stroke-width="6" stroke-linecap="round"/>
      <path d="M16 48c9-11 20-11 29 0s20 11 29 0" fill="none" stroke="${a.glow}" stroke-width="3.4" stroke-linecap="round" opacity=".85"/>
      <path d="M24 80c7-8 15-8 22 0s15 8 22 0" fill="none" stroke="${a.deep}" stroke-width="3" stroke-linecap="round" opacity=".7"/>
      <circle cx="70" cy="24" r="8" fill="${a.glow}" opacity=".8"/>`,
    storm: a => `<path d="M56 8 26 52h16l-8 40 34-54H52l12-30Z" fill="${a.accent}" stroke="#160f2a" stroke-opacity=".45" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M56 8 46 33h13L48 56h12l-8 22 15-31H54l10-23Z" fill="${a.glow}" opacity=".7"/>
      <path d="M74 18l3 8 8 1-6 5 2 8-7-5-7 5 2-8-6-5 8-1Z" fill="${a.glow}" opacity=".8"/>`,
    moon: a => `<circle cx="50" cy="50" r="30" fill="${a.glow}" opacity=".22"/>
      <path d="M64 14a34 34 0 1 0 0 68 40 40 0 0 1 0-68Z" fill="${a.accent}" stroke="#160f2a" stroke-opacity=".4" stroke-width="2.2"/>
      <path d="M72 22l2 6 6 1-5 4 2 6-5-4-6 4 2-6-5-4 6-1Z" fill="${a.glow}"/>
      <circle cx="80" cy="52" r="3" fill="${a.glow}" opacity=".8"/>
      <circle cx="70" cy="70" r="2" fill="${a.glow}" opacity=".6"/>`,
    dragon: a => `<path d="M20 56 30 34 44 42 50 24 60 42 76 32 71 54 88 60 68 66 62 88 51 68 34 84 34 62Z" fill="${a.accent}" stroke="#160f2a" stroke-opacity=".55" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M42 52 52 48M58 48 68 52" stroke="${a.glow}" stroke-width="3.4" stroke-linecap="round"/>
      <path d="M40 70 51 74 62 70" fill="none" stroke="#160f2a" stroke-width="2" opacity=".5" stroke-linecap="round"/>
      <path d="M50 24 46 12 56 18Z" fill="${a.glow}" opacity=".8"/>`
  };

  function arenaSigil(arena) {
    const draw = ARENA_SIGILS[arena.id];
    return draw ? `<span class="arena-sigil"><svg viewBox="0 0 100 100" aria-hidden="true">${draw(arena)}</svg></span>` : `<span class="arena-sigil">${arena.emblem}</span>`;
  }

  function timeAgo(ts) {
    const diff = Math.max(0, Date.now() - Number(ts || Date.now())) / 60000;
    if (diff < 1) return 'Just now';
    if (diff < 60) return `${Math.floor(diff)} min ago`;
    if (diff < 1440) return `${Math.floor(diff / 60)}h ago`;
    return `${Math.floor(diff / 1440)}d ago`;
  }

  /* ============================================================
     AUDIO
     ============================================================ */
  function beep(freq, duration, type = 'sine', volume = .035, slide = 0) {
    if (!save.sound) return;
    try {
      audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      const t = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, t);
      if (slide) osc.frequency.exponentialRampToValueAtTime(Math.max(40, freq + slide), t + duration);
      gain.gain.setValueAtTime(volume, t);
      gain.gain.exponentialRampToValueAtTime(.0001, t + duration);
      osc.connect(gain); gain.connect(audioCtx.destination);
      osc.start(t); osc.stop(t + duration + .02);
    } catch (e) { /* audio is optional */ }
  }
  function sfx(kind) {
    if (kind === 'deploy') { beep(280, .12, 'triangle', .045, 180); }
    else if (kind === 'spell') { beep(180, .3, 'sawtooth', .04, -90); beep(520, .2, 'sine', .025, -260); }
    else if (kind === 'hit') { beep(120, .05, 'square', .018, -30); }
    else if (kind === 'win') { beep(523, .16, 'triangle', .05, 0); setTimeout(() => beep(659, .16, 'triangle', .05), 130); setTimeout(() => beep(784, .3, 'triangle', .05), 260); }
    else if (kind === 'lose') { beep(330, .2, 'triangle', .04, -90); setTimeout(() => beep(220, .3, 'triangle', .04, -60), 160); }
    else if (kind === 'chest') { beep(660, .12, 'triangle', .04); setTimeout(() => beep(990, .2, 'triangle', .04), 100); }
    else if (kind === 'fight') { beep(392, .12, 'square', .04); setTimeout(() => beep(587, .22, 'square', .04), 100); }
    else if (kind === 'click') { beep(420, .04, 'sine', .018); }
  }

  /* ============================================================
     TOAST / MODAL
     ============================================================ */
  function toast(message) {
    const node = $('#toast');
    if (!node) return;
    node.textContent = message;
    node.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => node.classList.remove('show'), 2300);
  }

  function showModal(html) {
    const modal = $('#modal');
    if (!modal) return;
    $('#modal-content').innerHTML = html;
    modal.classList.add('show');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
  }
  function hideModal() {
    const modal = $('#modal');
    if (!modal) return;
    modal.classList.remove('show');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
  }

  /* ============================================================
     HOME
     ============================================================ */
  function renderHomeArena() {
    const arena = currentArena();
    const next = nextArena();
    const hero = $('#hero-arena');
    if (hero) {
      hero.style.setProperty('--a-accent', arena.accent);
      hero.style.setProperty('--a-glow', arena.glow);
      hero.style.setProperty('--a-deep', arena.deep);
    }
    document.documentElement.style.setProperty('--a-accent', arena.accent);
    document.documentElement.style.setProperty('--a-glow', arena.glow);
    document.documentElement.style.setProperty('--a-deep', arena.deep);
    setText('#hero-arena-number', `ARENA ${arenaNumber(arena.id)}`);
    setText('#hero-arena-tag', arena.short);
    setText('#hero-arena-name', arena.name);
    setText('#hero-arena-tagline', arena.tagline);
    setText('#arena-trophies', fmt(save.trophies));
    const heroNext = $('#hero-next');
    if (heroNext) heroNext.innerHTML = next ? `NEXT · ${fmt(next.req)} ${uiIcon('trophy', 'tiny-icon')}` : 'LEGENDARY LEAGUE';
    const fill = $('#arena-progress-fill');
    if (fill) {
      const span = next ? Math.max(1, next.req - arena.req) : 1;
      fill.style.width = `${next ? clamp((save.trophies - arena.req) / span * 100, 4, 100) : 100}%`;
    }
  }

  function renderHomeDeck() {
    const deck = save.deck.map(byId).filter(Boolean);
    const target = $('#home-deck');
    if (target) {
      target.innerHTML = deck.map(c => `<div class="mini-card" style="--card-color:${c.color}" title="${c.name}">${cardArt(c, 'mini-art')}<b>${c.cost}</b></div>`).join('');
    }
    const avg = deck.length ? deck.reduce((sum, c) => sum + c.cost, 0) / deck.length : 0;
    $$('[data-deck-count]').forEach(el => el.textContent = `${save.deck.length} / 8`);
    setText('#home-avg-elixir', avg.toFixed(1));
    setText('#deck-avg-elixir', avg.toFixed(1));
  }

  function renderQuest() {
    const progress = Math.min(3, save.questProgress || 0);
    setText('#quest-count', `${progress} / 3`);
    setText('#quest-fill', '');
    const fill = $('#quest-fill');
    if (fill) fill.style.width = `${progress / 3 * 100}%`;
    const claim = $('#quest-claim');
    if (claim) {
      claim.disabled = save.questClaimed || progress < 3;
      claim.textContent = save.questClaimed ? 'CLAIMED' : 'CLAIM';
    }
  }

  function renderChests() {
    setText('#chest-count', save.chestClaimed ? '1 / 4' : '2 / 4');
    const wood = $('.chest-open[data-chest="wood"]');
    if (wood) {
      wood.classList.toggle('claimed', save.chestClaimed);
      const small = wood.querySelector('small');
      const badge = wood.querySelector('i');
      if (small) small.textContent = save.chestClaimed ? 'Already opened' : 'Tap to open';
      if (badge) badge.textContent = save.chestClaimed ? '✓' : 'READY';
    }
  }

  function logMedal(result) {
    if (result === 'win') return '<span class="log-medal win">✓</span>';
    if (result === 'loss') return '<span class="log-medal loss">×</span>';
    return '<span class="log-medal draw">=</span>';
  }
  function resultLabel(result) {
    return result === 'win' ? 'Victory!' : result === 'loss' ? 'Defeat' : 'Draw';
  }

  function renderHomeLog() {
    const target = $('#home-log');
    if (!target) return;
    const rows = (save.history || []).slice(0, 3);
    target.innerHTML = rows.length ? rows.map(h => {
      const crowns = Array.isArray(h.crowns) ? h.crowns : [0, 0];
      const cls = h.result === 'win' ? 'up' : h.result === 'loss' ? 'down' : 'flat';
      return `<div class="log-row">${logMedal(h.result)}
        <div class="log-info"><b>${resultLabel(h.result)}</b><small>vs. ${h.opponent || 'Rival'} · ${timeAgo(h.ts)} · ${uiIcon('crown', 'tiny-icon')} ${crowns[0]}:${crowns[1]}</small></div>
        <span class="log-delta ${cls}">${h.delta > 0 ? '+' : ''}${h.delta} ${uiIcon('trophy', 'tiny-icon')}</span></div>`;
    }).join('') : '<div class="empty-state">No battles yet. Forge your first legend.</div>';
  }

  function renderHomeRoad() {
    const target = $('#home-arena-road');
    if (!target) return;
    const idx = ARENAS.findIndex(a => a.id === currentArena().id);
    const start = Math.max(0, Math.min(ARENAS.length - 3, idx - 1));
    target.innerHTML = ARENAS.slice(start, start + 3).map(a => {
      const unlocked = save.trophies >= a.req;
      const active = a.id === save.arena;
      return `<button class="mini-road-row ${active ? 'active' : ''} ${unlocked ? '' : 'locked'}" data-go-arena="${a.id}" style="--a1:${a.sky[0]};--a2:${a.sky[1]}">
        <span class="mini-road-emblem">${arenaSigil(a)}</span>
        <b>${a.name}</b>
        <small>${active ? 'ACTIVE' : unlocked ? `${fmt(a.req)} ${uiIcon('trophy', 'tiny-icon')}` : `${uiIcon('lock', 'tiny-icon')} ${fmt(a.req)}`}</small>
      </button>`;
    }).join('');
  }

  /* ============================================================
     PROFILE
     ============================================================ */
  function renderHistory() {
    const target = $('#battle-history');
    if (!target) return;
    const rows = (save.history || []).slice(0, 8);
    target.innerHTML = rows.length ? rows.map(h => {
      const crowns = Array.isArray(h.crowns) ? h.crowns : [0, 0];
      const cls = h.result === 'win' ? 'up' : h.result === 'loss' ? 'down' : 'flat';
      return `<div class="history-row">${logMedal(h.result)}
        <div class="history-info"><b>${resultLabel(h.result)} <span style="color:#8fa4ca;font-weight:700">vs. ${h.opponent || 'Rival'}</span></b><small>${timeAgo(h.ts)}</small></div>
        <span class="history-crowns">${crowns[0]} : ${crowns[1]} ${uiIcon('crown', 'tiny-icon')}</span>
        <span class="history-delta ${cls}">${h.delta > 0 ? '+' : ''}${h.delta} ${uiIcon('trophy', 'tiny-icon')}</span></div>`;
    }).join('') : '<div class="empty-state">Your battle log is empty. The arena awaits.</div>';
  }

  function renderMilestones() {
    const target = $('#milestone-list');
    if (!target) return;
    const list = [
      { icon: 'leaf', title: 'First steps', desc: 'Win your first battle', cur: save.wins, goal: 1 },
      { icon: 'shield', title: 'Protector of the grove', desc: 'Destroy 25 enemy towers', cur: save.towersDestroyed, goal: 25 },
      { icon: 'crown', title: 'On the throne', desc: 'Reach 1,500 trophies', cur: save.trophies, goal: 1500 },
      { icon: 'map', title: 'World traveler', desc: 'Battle in 4 different arenas', cur: new Set((save.history || []).map(h => h.arena).filter(Boolean)).size, goal: 4 }
    ];
    target.innerHTML = list.map(m => {
      const done = m.cur >= m.goal;
      const pct = clamp(m.cur / m.goal * 100, 0, 100);
      return `<div class="milestone">${uiIcon(m.icon)}
        <div class="milestone-info"><b>${m.title}</b><small>${m.desc}</small></div>
        ${done ? '<span class="milestone-done">COMPLETE ✓</span>' : `<div class="milestone-progress"><b>${fmt(Math.min(m.cur, m.goal))} / ${fmt(m.goal)}</b><div class="progress"><i style="width:${pct}%"></i></div></div>`}
      </div>`;
    }).join('');
  }

  function renderProfile() {
    const arena = currentArena();
    setText('#profile-arena-name', arena.name);
    setText('#hero-trophies', fmt(save.trophies));
    setText('#matches-played', fmt(save.matches));
    setText('#profile-wins', fmt(save.wins));
    setText('#profile-winrate', `${save.matches ? Math.round(save.wins / save.matches * 100) : 0}%`);
    setText('#profile-crowns', fmt(save.towersDestroyed));
    setText('#profile-xp', fmt(save.xp));
    const xpFill = $('#profile-xp-fill');
    if (xpFill) xpFill.style.width = `${clamp(save.xp / 3000 * 100, 2, 100)}%`;
    renderMilestones();
    renderHistory();
  }

  function renderOffers() {
    const btn = $('[data-buy="gold"]');
    if (btn) {
      btn.textContent = save.goldClaimed ? 'CLAIMED' : 'CLAIM';
      btn.classList.toggle('claimed', save.goldClaimed);
    }
  }

  function updateShopTimer() {
    const now = new Date();
    const end = new Date(now);
    end.setHours(24, 0, 0, 0);
    const diff = Math.max(0, end - now);
    const h = String(Math.floor(diff / 3600000)).padStart(2, '0');
    const m = String(Math.floor(diff % 3600000 / 60000)).padStart(2, '0');
    const s = String(Math.floor(diff % 60000 / 1000)).padStart(2, '0');
    $$('[data-shop-timer]').forEach(el => { el.textContent = `${h}:${m}:${s}`; });
  }

  function syncStats() {
    setText('#top-trophies', fmt(save.trophies));
    setText('#arena-trophies', fmt(save.trophies));
    setText('#hero-trophies', fmt(save.trophies));
    setText('#gold-count', fmt(save.gold));
    setText('#gem-count', fmt(save.gems));
    const arena = currentArena();
    if (save.trophies < arena.req) save.arena = arenaForTrophies(save.trophies).id;
    renderHomeArena();
    renderHomeDeck();
    renderQuest();
    renderChests();
    renderHomeLog();
    renderHomeRoad();
    renderProfile();
    renderOffers();
    if (activeScreen === 'arenas') renderArenas();
    persist();
  }

  /* ============================================================
     CARDS & DECK
     ============================================================ */
  /* ============================================================
     CARD ART — hand-drawn vector icon set
     ============================================================ */
  const CARD_ART = {
    knight: p => `<svg viewBox="0 0 100 100" aria-hidden="true">
      <path d="M50 12 80 23v27c0 19-14 33-30 39-16-6-30-20-30-39V23Z" fill="${p.a}" stroke="${p.ink}" stroke-opacity=".6" stroke-width="2.6"/>
      <path d="M50 12 80 23v27c0 19-14 33-30 39Z" fill="#0b1124" opacity=".18"/>
      <path d="M50 19 73 28v22c0 15-10 26-23 31-13-5-23-16-23-31V28Z" fill="none" stroke="${p.l}" stroke-width="1.5" opacity=".8"/>
      <path d="M35 54 33 38l7 6 10-11 10 11 7-6-2 16Z" fill="${p.gold}" stroke="${p.gold2}" stroke-width="1.8" stroke-linejoin="round"/>
      <rect x="34" y="53" width="32" height="5.5" rx="2.4" fill="${p.gold2}"/>
      <circle cx="50" cy="43" r="2.6" fill="${p.cream}"/>
      <path d="M26 34 22 30M74 34l4-4M50 70v10" stroke="${p.l}" stroke-width="1.4" opacity=".55"/>
    </svg>`,
    archer: p => `<svg viewBox="0 0 100 100" aria-hidden="true">
      <path d="M70 14C40 29 40 71 70 86" fill="none" stroke="${p.wood2}" stroke-width="7.5" stroke-linecap="round"/>
      <path d="M70 14C40 29 40 71 70 86" fill="none" stroke="${p.a}" stroke-width="4.6" stroke-linecap="round"/>
      <path d="M70 14C40 29 40 71 70 86" fill="none" stroke="${p.l}" stroke-width="1.3" opacity=".8"/>
      <path d="M70 15V85" stroke="${p.cream}" stroke-width="1.8" opacity=".9"/>
      <path d="M22 50h50" stroke="${p.wood2}" stroke-width="4.4" stroke-linecap="round"/>
      <path d="M84 50 70 43v14Z" fill="${p.steel}" stroke="${p.ink}" stroke-opacity=".55" stroke-width="1.8" stroke-linejoin="round"/>
      <path d="M22 50l10-6v12Z" fill="${p.gold}"/>
      <path d="M22 50l4-9 4 4-8 5Zm0 0 4 9 4-4-8-5Z" fill="${p.a}" opacity=".9"/>
      <path d="M30 47h20" stroke="${p.l}" stroke-width="1.2" opacity=".7"/>
    </svg>`,
    giant: p => `<svg viewBox="0 0 100 100" aria-hidden="true">
      <path d="M39 92 36 54q-1-11 8-13h12q9 2 8 13l-3 38Z" fill="${p.wood}" stroke="${p.ink}" stroke-opacity=".55" stroke-width="2.4"/>
      <path d="M42 92 41 58M50 92V56M58 92l1-34" stroke="${p.wood2}" stroke-width="1.7" opacity=".6" stroke-linecap="round"/>
      <path d="M36 66C28 65 21 59 15 50l7-5c5 7 10 11 16 12Z" fill="${p.wood}" stroke="${p.ink}" stroke-opacity=".5" stroke-width="2"/>
      <path d="M64 66c8-1 15-7 21-16l-7-5c-5 7-10 11-16 12Z" fill="${p.wood}" stroke="${p.ink}" stroke-opacity=".5" stroke-width="2"/>
      <path d="M15 50l-4-5 6-2Zm70 0 4-5-6-2Z" fill="${p.a}"/>
      <circle cx="50" cy="26" r="19" fill="${p.a}" stroke="${p.ink}" stroke-opacity=".5" stroke-width="2.2"/>
      <circle cx="31" cy="34" r="13" fill="${p.d}" stroke="${p.ink}" stroke-opacity=".45" stroke-width="1.8"/>
      <circle cx="69" cy="34" r="13" fill="${p.d}" stroke="${p.ink}" stroke-opacity=".45" stroke-width="1.8"/>
      <circle cx="27" cy="25" r="9" fill="${p.d}" stroke="${p.ink}" stroke-opacity=".4" stroke-width="1.6"/>
      <circle cx="73" cy="25" r="9" fill="${p.d}" stroke="${p.ink}" stroke-opacity=".4" stroke-width="1.6"/>
      <circle cx="44" cy="20" r="7" fill="${p.l}" opacity=".45"/>
      <circle cx="60" cy="27" r="4" fill="${p.l}" opacity=".25"/>
      <ellipse cx="43.5" cy="50" rx="3.2" ry="4.2" fill="${p.gold}"/>
      <ellipse cx="56.5" cy="50" rx="3.2" ry="4.2" fill="${p.gold}"/>
      <circle cx="43.5" cy="51" r="1.3" fill="#241a10"/>
      <circle cx="56.5" cy="51" r="1.3" fill="#241a10"/>
      <path d="M43 62q7 4 14 0" fill="none" stroke="${p.wood2}" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M33 70l-5 8M67 69l5 8" stroke="${p.wood2}" stroke-width="2" opacity=".5" stroke-linecap="round"/>
      <path d="M28 62c-3 1-5 4-6 7l6 1 4-6Z" fill="#79b95c" opacity=".8"/>
      <path d="M72 61c3 1 5 4 6 7l-6 1-4-6Z" fill="#79b95c" opacity=".8"/>
    </svg>`,
    mage: p => `<svg viewBox="0 0 100 100" aria-hidden="true">
      <path d="M22 92 26 46q1-14 12-22l12-9 12 9q11 8 12 22l4 46Z" fill="${p.a}" stroke="${p.ink}" stroke-opacity=".55" stroke-width="2.4"/>
      <path d="M50 15q12 9 13 23l3 50h-8l-2-44-6-8Z" fill="#0b1124" opacity=".16"/>
      <path d="M50 13q14 0 18 16 3 13-6 20-12 9-24 0-9-7-6-20Q36 13 50 13Z" fill="${p.d}" stroke="${p.ink}" stroke-opacity=".5" stroke-width="2.2"/>
      <ellipse cx="50" cy="38" rx="10" ry="11" fill="#2a1c33"/>
      <ellipse cx="50" cy="41" rx="8.6" ry="9.4" fill="${p.cream}" opacity=".92"/>
      <circle cx="46.5" cy="40" r="1.7" fill="#2a1c33"/>
      <circle cx="53.5" cy="40" r="1.7" fill="#2a1c33"/>
      <path d="M46 46q4 2 8 0" fill="none" stroke="#2a1c33" stroke-width="1.5" stroke-linecap="round"/>
      <path d="M20 92 27 30" stroke="${p.wood2}" stroke-width="4.2" stroke-linecap="round"/>
      <path d="M20 92 27 30" stroke="${p.wood}" stroke-width="2.2" stroke-linecap="round"/>
      <circle cx="28" cy="25" r="10" fill="${p.gold}" opacity=".28"/>
      <circle cx="28" cy="25" r="6" fill="${p.gold}" stroke="${p.gold2}" stroke-width="1.6"/>
      <circle cx="26" cy="23" r="2" fill="${p.cream}"/>
      <path d="M64 24l3-6M70 30l6-2M62 34l-4-5" stroke="${p.gold}" stroke-width="1.8" stroke-linecap="round" opacity=".8"/>
      <path d="M38 74h24l-2 10H40Z" fill="${p.gold2}" opacity=".55"/>
    </svg>`,
    ranger: p => `<svg viewBox="0 0 100 100" aria-hidden="true">
      <path d="M50 44C42 31 27 25 11 29c13 4 22 10 30 21Z" fill="${p.d}" stroke="${p.ink}" stroke-opacity=".5" stroke-width="2"/>
      <path d="M50 44c8-13 23-19 39-15-13 4-22 10-30 21Z" fill="${p.d}" stroke="${p.ink}" stroke-opacity=".5" stroke-width="2"/>
      <path d="M50 38c8 0 12 8 12 20 0 13-5 26-12 33-7-7-12-20-12-33 0-12 4-20 12-20Z" fill="${p.a}" stroke="${p.ink}" stroke-opacity=".55" stroke-width="2.3"/>
      <path d="M50 38c8 0 12 8 12 20 0 13-5 26-12 33Z" fill="#0b1124" opacity=".14"/>
      <path d="M38 46c4 4 8 6 12 6s8-2 12-6" fill="none" stroke="${p.l}" stroke-width="1.4" opacity=".7"/>
      <circle cx="50" cy="27" r="11" fill="${p.a}" stroke="${p.ink}" stroke-opacity=".55" stroke-width="2.2"/>
      <path d="M50 22 57 30 50 36 43 30Z" fill="${p.cream}" opacity=".2"/>
      <circle cx="46" cy="26" r="1.9" fill="${p.ink}"/>
      <circle cx="54" cy="26" r="1.9" fill="${p.ink}"/>
      <path d="M50 30l4 6-4 2-4-2Z" fill="${p.gold}"/>
      <path d="M49 66 50 88 45 80 40 86 46 64Z" fill="${p.d}"/>
      <path d="M51 66 50 88 55 80 60 86 54 64Z" fill="${p.d}"/>
      <path d="M34 38 26 34M66 38l8-4" stroke="${p.cream}" stroke-width="1.3" opacity=".5"/>
    </svg>`,
    golem: p => `<svg viewBox="0 0 100 100" aria-hidden="true">
      <path d="M27 90 22 57 33 41h34l11 16-5 33Z" fill="${p.a}" stroke="${p.ink}" stroke-opacity=".55" stroke-width="2.4"/>
      <path d="M27 90 22 57l11-16h17v49Z" fill="#0b1124" opacity=".12"/>
      <path d="M18 60 12 78l10 4 8-16Z" fill="${p.d}" stroke="${p.ink}" stroke-opacity=".5" stroke-width="2"/>
      <path d="M82 60 88 78l-10 4-8-16Z" fill="${p.d}" stroke="${p.ink}" stroke-opacity=".5" stroke-width="2"/>
      <path d="M38 20 62 20 66 34 60 44H40L34 34Z" fill="${p.a}" stroke="${p.ink}" stroke-opacity=".55" stroke-width="2.2"/>
      <path d="M42 29 47 29M53 29 58 29" stroke="${p.gold}" stroke-width="3" stroke-linecap="round"/>
      <path d="M44 39q6 3 12 0" fill="none" stroke="${p.ink}" stroke-width="1.8" opacity=".5" stroke-linecap="round"/>
      <path d="M30 44q-5 2-7 8l8 3 5-8Z" fill="#79b95c" opacity=".85"/>
      <path d="M67 45q6 1 9 6l-7 5-6-7Z" fill="#79b95c" opacity=".85"/>
      <path d="M40 66h8M56 70h10" stroke="${p.l}" stroke-width="1.5" opacity=".5" stroke-linecap="round"/>
      <path d="M44 82l6-4 5 5" fill="none" stroke="${p.d}" stroke-width="1.6" opacity=".7"/>
      <circle cx="63" cy="55" r="2" fill="${p.gold}" opacity=".8"/>
    </svg>`,
    scout: p => `<svg viewBox="0 0 100 100" aria-hidden="true">
      <path d="M50 8 58 46 50 60 42 46Z" fill="${p.steel}" stroke="${p.ink}" stroke-opacity=".55" stroke-width="2"/>
      <path d="M50 8 58 46 50 60Z" fill="${p.steel2}" opacity=".55"/>
      <path d="M50 12 54 46 50 55Z" fill="#ffffff" opacity=".45"/>
      <rect x="36" y="58" width="28" height="6" rx="3" fill="${p.gold}" stroke="${p.gold2}" stroke-width="1.2"/>
      <path d="M46 64h8v20h-8Z" fill="${p.wood2}"/>
      <path d="M46 68h8M46 73h8M46 78h8" stroke="${p.wood}" stroke-width="1.6"/>
      <circle cx="50" cy="88" r="4.4" fill="${p.gold}" stroke="${p.gold2}" stroke-width="1.2"/>
      <path d="M26 88C18 68 22 46 36 32" fill="none" stroke="#79b95c" stroke-width="3" stroke-linecap="round"/>
      <path d="M22 66l-7 2 5-6Zm-1-12-7-3 7-3Zm6-12-3-7 7 3Z" fill="#79b95c"/>
      <path d="M28 82l-5 6M64 44l6-4" stroke="${p.l}" stroke-width="1.3" opacity=".6"/>
    </svg>`,
    healer: p => `<svg viewBox="0 0 100 100" aria-hidden="true">
      <circle cx="50" cy="47" r="26" fill="${p.gold}" opacity=".2"/>
      <circle cx="50" cy="47" r="15" fill="${p.gold}" stroke="${p.gold2}" stroke-width="2"/>
      <circle cx="50" cy="47" r="8" fill="${p.cream}"/>
      <path d="M50 14v13M50 67v13M17 47h13M70 47h13M27 24l9 9M65 61l9 9M73 24l-9 9M35 61l-9 9" stroke="${p.gold}" stroke-width="3.4" stroke-linecap="round"/>
      <path d="M23 30l4-9M77 30l-4-9" stroke="${p.cream}" stroke-width="1.6" stroke-linecap="round" opacity=".7"/>
      <path d="M38 84c8-6 16-6 24 0" fill="none" stroke="${p.a}" stroke-width="3" stroke-linecap="round"/>
      <path d="M50 84V70" stroke="${p.a}" stroke-width="3" stroke-linecap="round"/>
      <path d="M40 76c-3-6 0-11 5-12-1 5 1 9 5 12Z" fill="${p.a}" opacity=".9"/>
      <circle cx="28" cy="47" r="1.6" fill="${p.cream}"/>
      <circle cx="72" cy="47" r="1.6" fill="${p.cream}"/>
    </svg>`,
    fireball: p => `<svg viewBox="0 0 100 100" aria-hidden="true">
      <path d="M16 92C28 68 40 52 58 32 42 54 34 70 28 92Z" fill="#e8641f"/>
      <path d="M24 90C34 68 44 54 60 38 46 56 38 72 34 90Z" fill="#ffa63d"/>
      <path d="M32 88C40 70 48 58 62 44 50 60 44 72 40 88Z" fill="#ffd166"/>
      <circle cx="68" cy="34" r="17" fill="#b93a12" opacity=".5"/>
      <circle cx="68" cy="34" r="14" fill="#ff8a2e" stroke="#8f2c0c" stroke-width="1.6"/>
      <circle cx="68" cy="34" r="10" fill="#ffb347"/>
      <circle cx="66" cy="31" r="5.4" fill="#fff3c9"/>
      <path d="M48 20l3-8M82 18l2-7M86 46l8 2M52 52l-4 7" stroke="${p.gold}" stroke-width="2.4" stroke-linecap="round" opacity=".9"/>
      <circle cx="44" cy="16" r="2" fill="#ffd166"/>
      <circle cx="88" cy="34" r="1.6" fill="#ffd166"/>
    </svg>`,
    freeze: p => `<svg viewBox="0 0 100 100" aria-hidden="true">
      <g stroke="${p.a}" stroke-width="4" stroke-linecap="round" fill="none">
        <path d="M50 10v80"/>
        <path d="M15 30 85 70"/>
        <path d="M85 30 15 70"/>
      </g>
      <g stroke="${p.l}" stroke-width="1.6" stroke-linecap="round" fill="none" opacity=".85">
        <path d="M50 12v12M50 76v12M41 20l4 8M55 20l-4 8M59 80l-4-8M45 80l4-8"/>
        <path d="M19 33l10 6M81 67l-10-6M78 33l-8 6M22 67l8-6"/>
      </g>
      <path d="M50 36 62 43v14L50 64 38 57V43Z" fill="${p.a}" opacity=".45" stroke="${p.cream}" stroke-width="2"/>
      <circle cx="50" cy="50" r="5" fill="${p.cream}"/>
      <circle cx="50" cy="50" r="2" fill="#ffffff"/>
    </svg>`,
    volley: p => `<svg viewBox="0 0 100 100" aria-hidden="true">
      <g stroke="${p.ink}" stroke-opacity=".5" stroke-linecap="round" fill="none">
        <path d="M18 14 48 54" stroke="${p.wood2}" stroke-width="4"/>
        <path d="M38 10 60 48" stroke="${p.wood2}" stroke-width="4"/>
        <path d="M60 8 72 42" stroke="${p.wood2}" stroke-width="4"/>
      </g>
      <g fill="${p.steel}" stroke="${p.ink}" stroke-opacity=".5" stroke-width="1.6" stroke-linejoin="round">
        <path d="M54 52 42 50 50 64Z"/>
        <path d="M66 46 56 42 60 55Z"/>
        <path d="M77 40 69 35 70 47Z"/>
      </g>
      <path d="M18 14l-9-1 5 8Z" fill="${p.a}"/>
      <path d="M38 10l-8-3 3 9Z" fill="${p.a}"/>
      <path d="M60 8l-8-3 3 8Z" fill="${p.a}"/>
      <path d="M34 30l6 20M52 28l7 18M68 24l6 16" stroke="${p.l}" stroke-width="1.3" opacity=".55" stroke-linecap="round"/>
    </svg>`,
    spark: p => `<svg viewBox="0 0 100 100" aria-hidden="true">
      <path d="M56 6 26 52h16l-8 42 34-54H52l12-34Z" fill="${p.gold}" stroke="${p.ink}" stroke-opacity=".45" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M56 6 46 32h14L48 56h13l-8 22 15-32H54l10-24Z" fill="${p.cream}" opacity=".55"/>
      <path d="M22 66l4-10 5 9-6 6Zm58-46 4-9 4 10-5 4Z" fill="${p.a}" opacity=".85"/>
      <circle cx="79" cy="60" r="3" fill="${p.cream}"/>
      <circle cx="24" cy="30" r="2.2" fill="${p.cream}"/>
    </svg>`,
    wolf: p => `<svg viewBox="0 0 100 100" aria-hidden="true">
      <circle cx="73" cy="26" r="16" fill="${p.cream}" opacity=".2"/>
      <circle cx="73" cy="26" r="9" fill="${p.cream}" opacity=".28"/>
      <path d="M17 16 36 28 50 21 64 28 83 16 78 47c0 22-11 34-28 43-17-9-28-21-28-43Z" fill="${p.d}" stroke="${p.ink}" stroke-opacity=".6" stroke-width="2.5"/>
      <path d="M17 16l4 17 13-7Zm66 0-4 17-13-7Z" fill="${p.a}"/>
      <path d="M24 30l2 9 6-4Zm52 0-2 9-6-4Z" fill="${p.cream}" opacity=".35"/>
      <path d="M24 56 15 60l7 5-6 6 9 2M76 56l9 4-7 5 6 6-9 2" fill="${p.d}"/>
      <path d="M50 44 64 60 50 80 36 60Z" fill="${p.l}" opacity=".65"/>
      <path d="M50 58l8 9-8 8-8-8Z" fill="${p.ink}" opacity=".72"/>
      <path d="M50 57v9" stroke="${p.ink}" stroke-width="1.4" opacity=".5"/>
      <path d="M34 45 45 42M66 45 55 42" stroke="${p.gold}" stroke-width="4" stroke-linecap="round"/>
      <path d="M34 45 39 44M61 44 66 45" stroke="${p.ink}" stroke-width="1.6" stroke-linecap="round"/>
      <path d="M42 74l4 7-6-2Zm16 0-4 7 6-2Z" fill="${p.cream}"/>
      <path d="M38 32q12-4 24 0" fill="none" stroke="${p.l}" stroke-width="1.4" opacity=".4"/>
    </svg>`,
    guard: p => `<svg viewBox="0 0 100 100" aria-hidden="true">
      <g stroke="${p.ink}" stroke-opacity=".5" stroke-width="2" stroke-linejoin="round">
        <path d="M22 88 74 20l6 4-52 68Z" fill="${p.steel}"/>
        <path d="M78 88 26 20l-6 4 52 68Z" fill="${p.steel2}"/>
      </g>
      <path d="M74 20 66 30l6 4 6-8Z" fill="${p.gold}"/>
      <path d="M26 20 34 30l-6 4-6-8Z" fill="${p.gold}"/>
      <path d="M22 88l-4 4M78 88l4 4" stroke="${p.gold2}" stroke-width="4" stroke-linecap="round"/>
      <circle cx="50" cy="54" r="20" fill="${p.a}" stroke="${p.gold}" stroke-width="2.6"/>
      <circle cx="50" cy="54" r="14" fill="none" stroke="${p.cream}" stroke-width="1.2" opacity=".6"/>
      <path d="M40 58 38 46l6 4 6-8 6 8 6-4-2 12Z" fill="${p.gold}" stroke="${p.gold2}" stroke-width="1.4" stroke-linejoin="round"/>
      <circle cx="50" cy="58" r="2" fill="${p.cream}"/>
    </svg>`,
    dryad: p => `<svg viewBox="0 0 100 100" aria-hidden="true">
      <path d="M50 80c-14 0-22-10-22-22 0-14 10-26 22-38 12 12 22 24 22 38 0 12-8 22-22 22Z" fill="${p.d}" opacity=".55"/>
      <path d="M50 30c10 0 16 8 16 18 0 11-7 18-16 18s-16-7-16-18c0-10 6-18 16-18Z" fill="${p.l}" stroke="${p.ink}" stroke-opacity=".45" stroke-width="2.2"/>
      <path d="M50 8c-4 8-10 10-18 9 5 7 11 9 18 7 7 2 13 0 18-7-8 1-14-1-18-9Z" fill="${p.a}"/>
      <path d="M26 22c6 2 10 7 12 13-8 1-14-2-16-8Zm48 0c-6 2-10 7-12 13 8 1 14-2 16-8Z" fill="${p.a}"/>
      <path d="M36 32c-6 1-10 5-12 10 7 0 12-3 15-8Z" fill="${p.a}" opacity=".85"/>
      <path d="M64 32c6 1 10 5 12 10-7 0-12-3-15-8Z" fill="${p.a}" opacity=".85"/>
      <circle cx="44" cy="44" r="2" fill="${p.ink}"/>
      <circle cx="56" cy="44" r="2" fill="${p.ink}"/>
      <path d="M46 52q4 3 8 0" fill="none" stroke="${p.ink}" stroke-width="1.8" stroke-linecap="round"/>
      <path d="M50 66v22" stroke="${p.a}" stroke-width="4" stroke-linecap="round"/>
      <path d="M50 72c-6 0-10 4-11 9 6 1 10-2 11-7Z" fill="${p.a}"/>
      <path d="M50 78c6 0 10 4 11 9-6 1-10-2-11-7Z" fill="${p.a}"/>
      <circle cx="50" cy="24" r="4" fill="${p.gold}"/>
      <circle cx="50" cy="24" r="1.7" fill="${p.cream}"/>
    </svg>`,
    imp: p => `<svg viewBox="0 0 100 100" aria-hidden="true">
      <path d="M24 44 16 22l18 10Z" fill="${p.d}" stroke="${p.ink}" stroke-opacity=".5" stroke-width="2"/>
      <path d="M76 44 84 22 66 32Z" fill="${p.d}" stroke="${p.ink}" stroke-opacity=".5" stroke-width="2"/>
      <path d="M24 38 62 32 80 44 76 66 62 82H38L24 66Z" fill="${p.a}" stroke="${p.ink}" stroke-opacity=".55" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M20 48 8 42l10 12Z" fill="${p.a}"/>
      <path d="M80 48 92 42 82 54Z" fill="${p.a}"/>
      <circle cx="40" cy="52" r="7" fill="${p.cream}"/>
      <circle cx="60" cy="52" r="7" fill="${p.cream}"/>
      <circle cx="41" cy="53" r="3" fill="${p.ink}"/>
      <circle cx="59" cy="53" r="3" fill="${p.ink}"/>
      <path d="M38 68q12 8 24 0-4 12-12 12t-12-12Z" fill="#3a1420"/>
      <path d="M43 70l3 4 3-3 3 3 3-4" fill="none" stroke="${p.cream}" stroke-width="1.6" stroke-linejoin="round"/>
      <path d="M34 34l8-4M66 34l-8-4" stroke="${p.cream}" stroke-width="1.4" opacity=".5"/>
    </svg>`,
    meteor: p => `<svg viewBox="0 0 100 100" aria-hidden="true">
      <path d="M12 88C34 74 48 58 58 40 48 60 36 76 22 90Z" fill="${p.d}" opacity=".7"/>
      <path d="M18 82C38 70 50 56 60 40 50 58 40 72 28 84Z" fill="${p.l}" opacity=".6"/>
      <path d="M62 10l6 17 18 1-14 12 5 18-15-10-15 10 5-18-14-12 18-1Z" fill="${p.a}" stroke="${p.ink}" stroke-opacity=".45" stroke-width="2" stroke-linejoin="round"/>
      <path d="M62 18l4 12 12 1-9 8 3 12-10-7-10 7 3-12-9-8 12-1Z" fill="${p.cream}" opacity=".8"/>
      <path d="M34 26l3 8 8 1-6 5 2 8-7-5-7 5 2-8-6-5 8-1Z" fill="${p.cream}" opacity=".85"/>
      <circle cx="83" cy="62" r="2.4" fill="${p.cream}"/>
      <circle cx="20" cy="30" r="1.8" fill="${p.cream}"/>
      <path d="M70 76l2 6 6 1-5 4 2 6-5-4-6 4 2-6-5-4 6-1Z" fill="${p.a}" opacity=".8"/>
    </svg>`,
    banner: p => `<svg viewBox="0 0 100 100" aria-hidden="true">
      <path d="M28 92 32 12" stroke="${p.wood2}" stroke-width="4.6" stroke-linecap="round"/>
      <path d="M28 92 32 12" stroke="${p.gold2}" stroke-width="1.5" stroke-linecap="round" opacity=".8"/>
      <circle cx="32" cy="9" r="4.2" fill="${p.gold}" stroke="${p.gold2}" stroke-width="1.4"/>
      <path d="M36 15c12 3 24-2 44 0l-6 13 6 11c-18 2-31-3-44 0Z" fill="${p.d}"/>
      <path d="M35 14c12 3 24-2 45 0l-7 14 7 12c-19 2-32-3-45 0Z" fill="${p.a}" stroke="${p.ink}" stroke-opacity=".45" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M35 14c12 3 24-2 45 0l-7 14" fill="none" stroke="${p.cream}" stroke-width="1.3" opacity=".45"/>
      <path d="M57 21 54 31h-4l-1 9h13l-1-9h-4Z" fill="${p.gold}" stroke="${p.gold2}" stroke-width="1.2" stroke-linejoin="round"/>
      <path d="M50 24c2-3 5-3 7 0" fill="none" stroke="${p.cream}" stroke-width="1.2" opacity=".6"/>
      <path d="M18 92c5-11 17-11 22 0Z" fill="${p.wood}" stroke="${p.wood2}" stroke-width="1.6"/>
      <path d="M44 17c3-1 5-1 8-1M42 37c3 1 6 1 9 1" stroke="${p.cream}" stroke-width="1" opacity=".3"/>
    </svg>`
  };

  function cardArtPalette(card) {
    const base = card.color || '#7fa8d8';
    return {
      a: base,
      d: mixHex(base, '#0b1124', .42),
      l: mixHex(base, '#fff4d8', .34),
      gold: '#ffd35c', gold2: '#c9871c', cream: '#fff2c8',
      steel: '#dbe6f6', steel2: '#8b9cb9',
      wood: '#8b6234', wood2: '#4e3417', ink: '#160f2a'
    };
  }

  function cardArtSvg(card) {
    const draw = CARD_ART[card.id];
    return draw ? draw(cardArtPalette(card)) : '';
  }

  function cardArt(card, extra = '') {
    const svg = cardArtSvg(card);
    if (!svg) return `<span class="card-art ${extra}">${card.icon}</span>`;
    return `<span class="card-art ${extra}">${svg}</span>`;
  }

  /* Small UI icon set ---------------------------------------- */
  const UI_ICONS = {
    leaf: '<path d="M50 86V48" stroke="#5faa4f" stroke-width="5" stroke-linecap="round"/><path d="M50 54C36 52 27 42 28 28c14-1 23 8 22 26Z" fill="#7ed06a" stroke="#2f6a2c" stroke-width="2"/><path d="M50 66c12-2 20-11 20-24-13-1-21 8-20 24Z" fill="#5cbb57" stroke="#2f6a2c" stroke-width="2"/>',
    shield: '<path d="M50 12 82 24v26c0 20-14 32-32 38-18-6-32-18-32-38V24Z" fill="#6da8dd" stroke="#264d78" stroke-width="2.6"/><path d="M50 20 74 29v21c0 15-10 24-24 30-14-6-24-15-24-30V29Z" fill="#a8d4ff" opacity=".55"/><path d="M36 50l10 10 20-22" fill="none" stroke="#eafaff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>',
    crown: '<path d="M18 70 14 32l18 12 18-24 18 24 18-12-4 38Z" fill="#ffce55" stroke="#8a5408" stroke-width="2.6" stroke-linejoin="round"/><rect x="18" y="68" width="64" height="12" rx="4" fill="#e8a52b" stroke="#8a5408" stroke-width="2.4"/><circle cx="50" cy="49" r="4" fill="#ff8fae"/><circle cx="32" cy="58" r="3" fill="#7fd7ff"/><circle cx="68" cy="58" r="3" fill="#7fd7ff"/>',
    map: '<path d="M14 24 36 16l28 8 22-8v60l-22 8-28-8-22 8Z" fill="#e9d6a1" stroke="#6d5222" stroke-width="2.6" stroke-linejoin="round"/><path d="M36 16v60M64 24v60" stroke="#b79a5c" stroke-width="2"/><circle cx="52" cy="48" r="15" fill="#79c9c1" stroke="#256a68" stroke-width="2.4"/><path d="M52 36 57 48 52 60 47 48Z" fill="#ffcf5c" stroke="#8a5408" stroke-width="1.4"/>',
    swords: '<g transform="rotate(45 50 50)"><rect x="43" y="6" width="14" height="50" rx="4" fill="#e8f0fb" stroke="#38455c" stroke-width="2"/><rect x="31" y="54" width="38" height="9" rx="4" fill="#ffce55" stroke="#8a5408" stroke-width="1.6"/><rect x="45" y="61" width="10" height="18" rx="3" fill="#8a5a24"/><circle cx="50" cy="83" r="5.5" fill="#ffce55" stroke="#8a5408" stroke-width="1.4"/></g><g transform="rotate(-45 50 50)"><rect x="43" y="6" width="14" height="50" rx="4" fill="#afc0d8" stroke="#38455c" stroke-width="2"/><rect x="31" y="54" width="38" height="9" rx="4" fill="#e8a52b" stroke="#7d4a06" stroke-width="1.6"/><rect x="45" y="61" width="10" height="18" rx="3" fill="#6b431c"/><circle cx="50" cy="83" r="5.5" fill="#e8a52b" stroke="#7d4a06" stroke-width="1.4"/></g>',
    medal: '<path d="M32 12 46 44 34 50 20 20Z" fill="#e0506b"/><path d="M68 12 54 44 66 50 80 20Z" fill="#3f7fd0"/><circle cx="50" cy="58" r="23" fill="#ffce55" stroke="#8a5408" stroke-width="2.6"/><circle cx="50" cy="58" r="16" fill="#ffe9a3"/><path d="M50 46l4 8 9 1-7 6 2 9-8-4-8 4 2-9-7-6 9-1Z" fill="#e8a52b"/>',
    flame: '<path d="M50 10c8 17 21 25 21 44 0 18-10 30-21 34-11-4-21-16-21-34 0-12 5-21 12-29 1 10 5 14 8 7 1-8 0-14 1-22Z" fill="#ff8a3d" stroke="#8f2c0c" stroke-width="2.4"/><path d="M50 46c5 9 10 13 10 22 0 9-4 15-10 18-6-3-10-9-10-18 0-8 5-13 10-22Z" fill="#ffd166"/><path d="M50 64c2 4 4 6 4 10 0 4-2 6-4 8-2-2-4-4-4-8 0-4 2-6 4-10Z" fill="#fff6d8"/>',
    trophy: '<path d="M30 14h40v14c0 14-8 24-20 27-12-3-20-13-20-27Z" fill="#ffce55" stroke="#8a5408" stroke-width="2.6"/><path d="M30 20H16v8c0 10 7 16 16 16M70 20h14v8c0 10-7 16-16 16" fill="none" stroke="#c9871c" stroke-width="4"/><path d="M48 55h4v18h-4Z" fill="#e8a52b"/><path d="M34 78h32l-3 10H37Z" fill="#e8a52b" stroke="#8a5408" stroke-width="2.2"/><path d="M50 26l3 6 7 1-5 4 2 7-7-4-7 4 2-7-5-4 7-1Z" fill="#fff2b8"/>',
    home: '<path d="M14 48 50 14l36 34-6 6-6-5v33q0 5-5 5H31q-5 0-5-5V49l-6 5Z" fill="#f2c25a" stroke="#7d4a06" stroke-width="2.4" stroke-linejoin="round"/><path d="M40 86V62h20v24" fill="#8a5a24" stroke="#5b370c" stroke-width="2"/><circle cx="50" cy="42" r="6" fill="#ffe9a3" stroke="#a96a10" stroke-width="1.6"/>',
    cards: '<rect x="20" y="24" width="40" height="56" rx="7" fill="#5f86c9" stroke="#223a63" stroke-width="2.4" transform="rotate(-9 40 52)"/><rect x="40" y="20" width="40" height="58" rx="7" fill="#f4ecd6" stroke="#7a5c28" stroke-width="2.4" transform="rotate(8 60 50)"/><path d="M62 34l4 9 9 1-7 6 2 9-8-4-8 4 2-9-7-6 9-1Z" fill="#ffce55" stroke="#a96a10" stroke-width="1.4"/>',
    bag: '<path d="M26 38h48l7 42q1 8-7 8H26q-8 0-7-8Z" fill="#c98a43" stroke="#5b370c" stroke-width="2.6"/><path d="M36 38c0-8 5-14 14-14s14 6 14 14" fill="none" stroke="#7d4a06" stroke-width="4"/><path d="M36 46h28" stroke="#8a5a24" stroke-width="2" opacity=".6"/><circle cx="50" cy="66" r="9" fill="#ffce55" stroke="#a96a10" stroke-width="1.8"/><path d="M50 60v12M46 64h8M46 68h8" stroke="#a96a10" stroke-width="1.8" stroke-linecap="round"/>',
    lock: '<rect x="22" y="44" width="56" height="42" rx="8" fill="#ffce55" stroke="#8a5408" stroke-width="2.6"/><path d="M34 44v-8a16 16 0 0 1 32 0v8" fill="none" stroke="#c9871c" stroke-width="5"/><circle cx="50" cy="61" r="5" fill="#5b370c"/><path d="M50 65v9" stroke="#5b370c" stroke-width="4" stroke-linecap="round"/>',
    battleSwords: '<g transform="rotate(45 50 50)"><rect x="42" y="6" width="16" height="50" rx="5" fill="#33200a" stroke="#1b1002" stroke-width="2"/><rect x="30" y="53" width="40" height="10" rx="4" fill="#5a3a11" stroke="#1b1002" stroke-width="1.6"/><rect x="45" y="61" width="10" height="18" rx="3" fill="#4a2e0a"/><circle cx="50" cy="83" r="5.5" fill="#5a3a11" stroke="#1b1002" stroke-width="1.4"/></g><g transform="rotate(-45 50 50)"><rect x="42" y="6" width="16" height="50" rx="5" fill="#4a2e0a" stroke="#1b1002" stroke-width="2"/><rect x="30" y="53" width="40" height="10" rx="4" fill="#7d4a06" stroke="#1b1002" stroke-width="1.6"/><rect x="45" y="61" width="10" height="18" rx="3" fill="#33200a"/><circle cx="50" cy="83" r="5.5" fill="#7d4a06" stroke="#1b1002" stroke-width="1.4"/></g>',
    coin: '<circle cx="50" cy="50" r="37" fill="#ffce55" stroke="#8a5408" stroke-width="2.8"/><circle cx="50" cy="50" r="28" fill="#ffe9a3" stroke="#c9871c" stroke-width="1.6"/><path d="M50 29l6 13 14 2-10 10 3 14-13-7-13 7 3-14-10-10 14-2Z" fill="#e8a52b"/><path d="M36 32a22 22 0 0 1 10-6" stroke="#fff8d6" stroke-width="4" fill="none" stroke-linecap="round" opacity=".8"/>',
    gem: '<path d="M50 13 79 38 50 88 21 38Z" fill="#59cde8" stroke="#0e3d4e" stroke-width="2.4" stroke-linejoin="round"/><path d="M50 13 79 38 50 48 21 38Z" fill="#b8f6ff"/><path d="M21 38 50 48 50 88Z" fill="#7ce3f6"/><path d="M79 38 50 48 50 88Z" fill="#2fa6c4"/><path d="M50 13 65 38 50 48 35 38Z" fill="#e6ffff"/><path d="M37 29 43 21" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round" opacity=".8"/>',
    door: '<path d="M30 88V34c0-10 9-18 20-18s20 8 20 18v54Z" fill="#4a2e14" stroke="#1d1103" stroke-width="2.6"/><path d="M38 88V38c0-7 5-12 12-12s12 5 12 12v50Z" fill="#7a4f22"/><circle cx="60" cy="58" r="4" fill="#ffce55" stroke="#8a5408" stroke-width="1.6"/><path d="M26 88h48" stroke="#1d1103" stroke-width="4" stroke-linecap="round"/>',
    gift: '<rect x="18" y="40" width="64" height="42" rx="6" fill="#e05f72" stroke="#7d1f32" stroke-width="2.4"/><rect x="14" y="30" width="72" height="15" rx="5" fill="#ef7587" stroke="#7d1f32" stroke-width="2.4"/><path d="M50 30v52M46 30c-9 0-13-4-13-8 4-4 10-2 13 8ZM54 30c9 0 13-4 13-8-4-4-10-2-13 8Z" fill="#ffd25b" stroke="#a96a10" stroke-width="2"/>',
    crest: '<path d="M50 14 82 26v27c0 20-14 31-32 37-18-6-32-17-32-37V26Z" fill="#f0b53c" stroke="#7d4a06" stroke-width="2.8"/><path d="M50 20 76 30v23c0 16-11 26-26 31-15-5-26-15-26-31V30Z" fill="#ffe9a3" opacity=".75"/><path d="M50 22 70 30v21c0 13-9 22-20 27-11-5-20-14-20-27V30Z" fill="#c8871a" opacity=".22"/><path d="M50 74V50" stroke="#5faa4f" stroke-width="5" stroke-linecap="round"/><path d="M50 58C38 56 30 47 31 35c12-1 20 8 19 23Z" fill="#7ed06a" stroke="#2f6a2c" stroke-width="2.2"/><path d="M50 66c10-2 17-9 17-20-11-1-18 7-17 20Z" fill="#5cbb57" stroke="#2f6a2c" stroke-width="2.2"/><path d="M32 20 28 6l9 5 13-9 13 9 9-5-4 14Z" fill="#ffd25b" stroke="#8a5408" stroke-width="2.2" stroke-linejoin="round"/><circle cx="50" cy="12" r="3" fill="#ff8fae"/>'
  };

  function uiIcon(name, extra = '') {
    const body = UI_ICONS[name];
    if (!body) return `<span class="ui-icon ${extra}"></span>`;
    return `<span class="ui-icon ${extra}"><svg viewBox="0 0 100 100" aria-hidden="true">${body}</svg></span>`;
  }

  /* Shop art ------------------------------------------------- */
  const chestArt = (body, lid, metal, metalDark, emblem) => `<svg viewBox="0 0 100 100" aria-hidden="true">
    <ellipse cx="50" cy="89" rx="32" ry="6" fill="rgba(8,10,22,.3)"/>
    <path d="M15 42q0-17 35-17t35 17v36q0 10-10 10H25q-10 0-10-10Z" fill="${body}" stroke="#160f2a" stroke-opacity=".55" stroke-width="2.6"/>
    <path d="M15 42q0-17 35-17t35 17v11H15Z" fill="${lid}" stroke="#160f2a" stroke-opacity=".55" stroke-width="2.6"/>
    <path d="M15 53h70v8H15Z" fill="${metal}" stroke="${metalDark}" stroke-width="1.2"/>
    <path d="M27 45h8v41h-8Z" fill="${metal}" stroke="${metalDark}" stroke-width="1.2"/>
    <path d="M65 45h8v41h-8Z" fill="${metal}" stroke="${metalDark}" stroke-width="1.2"/>
    <rect x="43" y="48" width="14" height="17" rx="3.5" fill="${metal}" stroke="${metalDark}" stroke-width="1.4"/>
    <circle cx="50" cy="56" r="2.4" fill="${metalDark}"/>
    <path d="M50 58v5" stroke="${metalDark}" stroke-width="2" stroke-linecap="round"/>
    <path d="M24 30q6-5 14-7M76 30q-6-5-14-7" stroke="#ffffff" stroke-width="1.6" fill="none" opacity=".25"/>
    <path d="M21 47v30M79 47v30" stroke="#ffffff" stroke-width="1.2" opacity=".2"/>
    ${emblem}
  </svg>`;

  const crownSmall = '<path d="M40 36 38 25l5 4 7-8 7 8 5-4-2 11Z" fill="#ffe08a" stroke="#a96a10" stroke-width="1.2" stroke-linejoin="round"/>';
  const heartSmall = '<path d="M50 40c-2-5-9-5-9 1 0 4 6 7 9 10 3-3 9-6 9-10 0-6-7-6-9-1Z" fill="#ff8fb2" stroke="#8f2d52" stroke-width="1.2"/>';
  const diamondSmall = '<path d="M50 27 58 35 50 41 42 35Z" fill="#dff6ff" stroke="#5f97b7" stroke-width="1.2"/>';

  const STATIC_ART = {
    gold: `<svg viewBox="0 0 100 100" aria-hidden="true">
      <circle cx="50" cy="58" r="34" fill="#ffdf8a" opacity=".18"/>
      <ellipse cx="50" cy="82" rx="30" ry="10" fill="#8a5a12" opacity=".55"/>
      <ellipse cx="50" cy="76" rx="29" ry="10" fill="#ffce55" stroke="#5b370c" stroke-width="2.2"/>
      <ellipse cx="50" cy="76" rx="20" ry="6" fill="#e8a52b" opacity=".6"/>
      <ellipse cx="47" cy="65" rx="29" ry="10" fill="#ffd975" stroke="#5b370c" stroke-width="2.2"/>
      <ellipse cx="47" cy="65" rx="20" ry="6" fill="#e8a52b" opacity=".55"/>
      <ellipse cx="53" cy="54" rx="29" ry="10" fill="#ffe9a3" stroke="#5b370c" stroke-width="2.2"/>
      <ellipse cx="53" cy="54" rx="21" ry="6.4" fill="#ffce55"/>
      <path d="M53 39l4 9 10 1-7 7 2 10-9-5-9 5 2-10-7-7 10-1Z" fill="#e8a52b" stroke="#a96a10" stroke-width="1.2"/>
      <path d="M28 30l2 6 6 1-5 4 2 6-5-4-6 4 2-6-5-4 6-1Z" fill="#fff3c0" opacity=".9"/>
      <circle cx="76" cy="34" r="2.6" fill="#fff3c0" opacity=".8"/>
    </svg>`,
    gem: `<svg viewBox="0 0 100 100" aria-hidden="true">
      <circle cx="50" cy="52" r="33" fill="#6fe6ff" opacity=".18"/>
      <path d="M50 12 79 37 50 89 21 37Z" fill="#59cde8" stroke="#0e3d4e" stroke-opacity=".6" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M50 12 79 37 50 47 21 37Z" fill="#b8f6ff"/>
      <path d="M21 37 50 47 50 89Z" fill="#7ce3f6"/>
      <path d="M79 37 50 47 50 89Z" fill="#2fa6c4"/>
      <path d="M50 12 66 37 50 47 34 37Z" fill="#e6ffff"/>
      <path d="M35 30 42 22" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round" opacity=".8"/>
      <path d="M74 22l3 7 7 1-6 4 2 7-6-4-6 4 2-7-6-4 7-1Z" fill="#d8fbff" opacity=".8"/>
    </svg>`,
    wood: chestArt('#a9743c', '#bd8548', '#c9a05a', '#7c5524', crownSmall),
    silver: chestArt('#c3cfdf', '#d9e4f3', '#f4f9ff', '#78889f', diamondSmall),
    royal: chestArt('#8d63d6', '#a27ce8', '#ffd15c', '#9c6412', heartSmall),
    legendary: chestArt('#d79a32', '#efb54d', '#ffe9a3', '#a2650c', crownSmall),
    locked: chestArt('#7c8497', '#929bad', '#c3ccdd', '#525c6f', '<rect x="41" y="19" width="18" height="15" rx="3" fill="#c3ccdd" stroke="#525c6f" stroke-width="1.6"/><path d="M45 20v-3a5 5 0 0 1 10 0v3" fill="none" stroke="#c3ccdd" stroke-width="2.2"/><circle cx="50" cy="26" r="1.6" fill="#3c4657"/>')
  };

  function paintStaticArt() {
    document.querySelectorAll('[data-art]').forEach(node => {
      const key = node.dataset.art;
      if (key === 'archer') {
        const card = byId('archer');
        node.innerHTML = card ? cardArt(card, 'offer-card-art') : '';
        return;
      }
      if (key === 'crest' || key === 'trophy') {
        node.classList.add('ui-icon', `${key}-icon`);
        node.innerHTML = `<svg viewBox="0 0 100 100" aria-hidden="true">${UI_ICONS[key]}</svg>`;
        return;
      }
      if (STATIC_ART[key]) node.innerHTML = `<span class="ui-art">${STATIC_ART[key]}</span>`;
    });
    document.querySelectorAll('[data-icon]').forEach(node => {
      node.innerHTML = uiIcon(node.dataset.icon);
    });
  }

  // Canvas-friendly copies of the vector art, loaded once and reused.
  const ART_IMAGES = {};
  function cardArtImage(card) {
    if (!CARD_ART[card.id]) return null;
    let entry = ART_IMAGES[card.id];
    if (!entry) {
      entry = ART_IMAGES[card.id] = { img: new Image(), ready: false, started: false };
    }
    if (!entry.started) {
      entry.started = true;
      const svg = cardArtSvg(card).replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" ');
      entry.img.onload = () => { entry.ready = true; };
      entry.img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
    }
    return entry.ready ? entry.img : null;
  }

  function cardMarkup(card, inDeck = false) {
    const owned = save.owned.includes(card.id);
    return `<button class="game-card rarity-${card.rarity || 'common'} ${inDeck ? 'in-deck' : ''} ${owned ? '' : 'locked-card'}" data-card="${card.id}" style="--card-color:${card.color}" title="${card.name}">
      <span class="card-glow"></span>
      <span class="card-cost">${card.cost}</span>
      <span class="card-rarity">${(card.rarity || 'common').toUpperCase()}</span>
      <span class="card-portrait">${cardArt(card)}</span>
      <span class="card-name">${card.name}</span>
      <span class="card-type">${card.type === 'spell' ? 'SPELL' : 'TROOP'}</span>
      ${inDeck ? '<span class="card-check">✓</span>' : ''}
    </button>`;
  }

  function renderCollection() {
    const slots = $('#deck-slots');
    if (slots) {
      slots.innerHTML = Array.from({ length: 8 }, (_, i) => {
        const card = byId(save.deck[i]);
        if (!card) return `<button class="deck-card empty" data-empty="${i}">＋<b>EMPTY</b></button>`;
        return `<button class="deck-card" data-remove="${card.id}" style="--card-color:${card.color}" title="Remove ${card.name}">
          <span class="slot-cost">${card.cost}</span>
          ${cardArt(card, 'slot-art')}
          <span class="slot-name">${card.name}</span>
        </button>`;
      }).join('');
    }

    const grid = $('#card-collection');
    if (grid) {
      const query = searchTerm.trim().toLowerCase();
      const list = CARDS.filter(card => save.owned.includes(card.id))
        .filter(card => filter === 'all' || card.type === filter)
        .filter(card => !query || card.name.toLowerCase().includes(query));
      grid.innerHTML = list.length
        ? list.map(card => cardMarkup(card, save.deck.includes(card.id))).join('')
        : '<div class="empty-state" style="grid-column:1/-1">No cards match that search.</div>';
    }
    setText('#collection-total', String(CARDS.length));
    setText('#owned-count', `${save.owned.length} cards`);
    renderHomeDeck();
  }

  function deckToggle(id) {
    const card = byId(id);
    if (!card) return;
    const index = save.deck.indexOf(id);
    if (index >= 0) {
      if (save.deck.length <= 1) { toast('Keep at least one card in your deck'); return; }
      save.deck.splice(index, 1);
      toast(`${card.name} removed from deck`);
    } else {
      if (save.deck.length >= 8) { toast('Deck is full — remove a card first'); return; }
      save.deck.push(id);
      toast(`${card.name} added to deck`);
    }
    renderCollection();
    syncStats();
    sfx('click');
  }

  function autoDeck() {
    const owned = new Set(save.owned);
    const picks = DECK_PRESET.filter(id => owned.has(id));
    for (const card of CARDS) {
      if (picks.length >= 8) break;
      if (owned.has(card.id) && !picks.includes(card.id)) picks.push(card.id);
    }
    save.deck = picks.slice(0, 8);
    renderCollection();
    syncStats();
    toast('Battle deck auto-filled');
    sfx('click');
  }

  /* ============================================================
     ARENAS
     ============================================================ */
  function renderArenas() {
    if (!ARENAS.some(a => a.id === previewArenaId)) previewArenaId = save.arena;
    const unlocked = ARENAS.filter(a => save.trophies >= a.req).length;
    const summary = $('#arena-summary');
    if (summary) summary.innerHTML = `<b>${unlocked} / ${ARENAS.length}</b><span>ARENAS UNLOCKED</span>`;
    setText('#arena-unlocked-pill', `${unlocked} / ${ARENAS.length}`);
    const road = $('#arena-road');
    if (road) {
      road.innerHTML = ARENAS.map((arena, i) => {
        const isUnlocked = save.trophies >= arena.req;
        const selected = arena.id === previewArenaId;
        const active = arena.id === save.arena;
        return `<button class="arena-node ${selected ? 'selected' : ''} ${isUnlocked ? '' : 'locked'}" data-open-arena="${arena.id}" style="--a1:${arena.sky[0]};--a2:${arena.sky[1]};--aa:${arena.accent}">
          <span class="arena-thumb">${arenaSigil(arena)}</span>
          <span class="arena-node-info">
            <small>ARENA ${i + 1} · ${active ? 'ACTIVE' : isUnlocked ? 'UNLOCKED' : 'LOCKED'}</small>
            <b>${arena.name}</b>
            <span>${isUnlocked ? `${fmt(arena.req)}+ ${uiIcon('trophy', 'tiny-icon')}` : `Requires ${fmt(arena.req)} ${uiIcon('trophy', 'tiny-icon')}`}</span>
          </span>
          <span class="arena-check">${active ? '✓' : isUnlocked ? '›' : uiIcon('lock', 'tiny-icon')}</span>
        </button>`;
      }).join('');
    }
    renderArenaDetail(previewArena());
  }

  function renderArenaDetail(arena) {
    const detail = $('#arena-detail');
    if (!detail) return;
    const isUnlocked = save.trophies >= arena.req;
    const active = arena.id === save.arena;
    const idx = arenaNumber(arena.id);
    const next = ARENAS[idx];
    detail.style.setProperty('--a-accent', arena.accent);
    detail.style.setProperty('--a-glow', arena.glow);
    detail.style.setProperty('--a-deep', arena.deep);
    detail.innerHTML = `
      <canvas id="arena-preview-canvas" aria-hidden="true"></canvas>
      <div class="arena-detail-shade"></div>
      ${isUnlocked ? '' : `<div class="arena-lock-badge">${uiIcon('lock', 'tiny-icon')} UNLOCKS AT ${fmt(arena.req)} ${uiIcon('trophy', 'tiny-icon')}</div>`}
      <div class="arena-detail-copy">
        <div class="arena-detail-top">
          <span class="arena-detail-num">ARENA ${idx} · ${arena.short}</span>
          <span class="arena-detail-range">${next ? `${fmt(arena.req)} – ${fmt(next.req - 1)} ${uiIcon('trophy', 'tiny-icon')}` : 'LEGENDARY LEAGUE'}</span>
        </div>
        <h2>${arena.name}</h2>
        <p class="arena-detail-tagline">${arena.tagline}</p>
        <div class="arena-perks">${arena.perks.map(p => `<span class="arena-perk">✦ ${p}</span>`).join('')}</div>
        <div class="arena-detail-actions">
          ${isUnlocked
            ? `<button class="btn" data-battle-arena="${arena.id}">${uiIcon('battleSwords')} BATTLE HERE</button>`
            : `<button class="btn btn-ghost" disabled>${uiIcon('lock', 'tiny-icon')} LOCKED</button>`}
          ${isUnlocked && !active ? `<button class="btn btn-ghost" data-set-arena="${arena.id}">SET AS HOME</button>` : ''}
          <span class="arena-detail-note ${isUnlocked ? '' : 'locked'}">${isUnlocked ? (active ? '★ YOUR ACTIVE ARENA' : '✓ UNLOCKED · READY TO BATTLE') : `Reach ${fmt(arena.req)} trophies to unlock`}</span>
        </div>
      </div>`;
  }

  function setArena(id) {
    const arena = ARENAS.find(a => a.id === id);
    if (!arena) return false;
    if (save.trophies < arena.req) { toast(`Reach ${fmt(arena.req)} trophies to unlock ${arena.name}`); return false; }
    save.arena = arena.id;
    previewArenaId = arena.id;
    syncStats();
    renderArenas();
    toast(`${arena.name} is now your home arena`);
    sfx('click');
    return true;
  }

  /* ============================================================
     SHOP & CHESTS
     ============================================================ */
  function grantChest(cardCount, gold, gems) {
    const picks = Array.from({ length: cardCount }, () => pick(CARDS));
    picks.forEach(card => { if (!save.owned.includes(card.id)) save.owned.push(card.id); });
    save.gold += gold;
    save.gems += gems;
    save.xp = Math.min(3000, save.xp + 25);
    syncStats();
    renderCollection();
    sfx('chest');
    const unique = [...new Map(picks.map(c => [c.id, c])).values()];
    showModal(`
      <div class="modal-icon"><span class="ui-art">${STATIC_ART.wood}</span></div>
      <h2>Chest opened!</h2>
      <p>Your adventure has uncovered a little treasure.</p>
      <div class="modal-rewards">
        <div class="reward-row">${uiIcon('coin')}Gold<b>+${fmt(gold)}</b></div>
        ${gems ? `<div class="reward-row">${uiIcon('gem')}Gems<b>+${gems}</b></div>` : ''}
        ${unique.map(card => `<div class="reward-row">${cardArt(card, 'reward-art')}${card.name}<b>×${picks.filter(p => p.id === card.id).length}</b></div>`).join('')}
      </div>
      <button class="modal-action" data-close>AWESOME</button>`);
  }

  function openChest(source) {
    if (source === 'wood') {
      if (save.chestClaimed) { toast('Your wooden chest is already open'); return; }
      save.chestClaimed = true;
      grantChest(1, 140, 0);
    } else if (source === 'shop') {
      if (save.gold < 500) { toast('Not enough gold'); return; }
      save.gold -= 500;
      grantChest(3, 700, 12);
    }
  }

  function buyOffer(kind) {
    if (kind === 'gold') {
      if (save.goldClaimed) { toast('Daily gold has already been claimed'); return; }
      save.gold += 1000;
      save.goldClaimed = true;
      toast('You claimed 1,000 gold!');
    } else if (kind === 'archer') {
      if (save.gold < 150) { toast('Not enough gold'); return; }
      save.gold -= 150;
      if (!save.owned.includes('archer')) save.owned.push('archer');
      toast('Wild Archer cards added to your collection');
    } else if (kind === 'gems') {
      if (save.gold < 400) { toast('Not enough gold'); return; }
      save.gold -= 400;
      save.gems += 80;
      toast('80 gems added to your purse');
    }
    syncStats();
    renderCollection();
    sfx('click');
  }

  /* ============================================================
     NAVIGATION
     ============================================================ */
  function setScreen(name) {
    if (!$(`#${name}-screen`)) return;
    activeScreen = name;
    $$('.screen').forEach(screen => screen.classList.toggle('active', screen.id === `${name}-screen`));
    $$('[data-screen]').forEach(button => button.classList.toggle('selected', button.dataset.screen === name));
    if (name !== 'battle') document.body.classList.remove('battle-mode');
    if (name === 'cards') renderCollection();
    if (name === 'arenas') renderArenas();
    if (name === 'shop') updateShopTimer();
    if (name === 'profile') renderProfile();
    if (name === 'home') renderHomeArena();
    window.scrollTo({ top: 0, behavior: 'auto' });
    sfx('click');
  }

  /* ============================================================
     SHARED CANVAS HELPERS
     ============================================================ */
  function prepCanvas(canvas, logicalW, logicalH) {
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    if (rect.width < 4 || rect.height < 4) return null;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const pw = Math.round(rect.width * dpr);
    const ph = Math.round(rect.height * dpr);
    if (canvas.width !== pw || canvas.height !== ph) { canvas.width = pw; canvas.height = ph; }
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;
    ctx.setTransform(pw / logicalW, 0, 0, ph / logicalH, 0, 0);
    ctx.clearRect(0, 0, logicalW, logicalH);
    return ctx;
  }

  function pathPolygon(ctx, points) {
    if (!points || !points.length) return;
    const px = p => Array.isArray(p) ? p[0] : p.x;
    const py = p => Array.isArray(p) ? p[1] : p.y;
    ctx.beginPath();
    ctx.moveTo(px(points[0]), py(points[0]));
    for (let i = 1; i < points.length; i++) ctx.lineTo(px(points[i]), py(points[i]));
    ctx.closePath();
  }

  function fillPolygon(ctx, points, fill, stroke, width = 1) {
    pathPolygon(ctx, points);
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.stroke(); }
  }

  function roundRectPath(ctx, x, y, w, h, r) {
    ctx.beginPath();
    const radius = Math.min(r, Math.abs(w) / 2, Math.abs(h) / 2);
    if (ctx.roundRect) { ctx.roundRect(x, y, w, h, radius); return; }
    ctx.moveTo(x + radius, y);
    ctx.arcTo(x + w, y, x + w, y + h, radius);
    ctx.arcTo(x + w, y + h, x, y + h, radius);
    ctx.arcTo(x, y + h, x, y, radius);
    ctx.arcTo(x, y, x + w, y, radius);
    ctx.closePath();
  }

  function drawRidge(ctx, baseY, height, color, seed) {
    ctx.beginPath();
    ctx.moveTo(-20, baseY + 40);
    for (let x = -20; x <= 1020; x += 34) {
      const y = baseY - (Math.sin((x + seed) * .012) * .5 + .5) * height
        - Math.sin((x + seed) * .031) * height * .24;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(1020, baseY + 40);
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
  }

  /* ============================================================
     HERO / ARENA PREVIEW DIORAMA
     ============================================================ */
  function drawArenaScene(canvas, arena, now) {
    const rect = canvas.getBoundingClientRect();
    if (rect.width < 8 || rect.height < 8) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const pw = Math.round(rect.width * dpr);
    const ph = Math.round(rect.height * dpr);
    if (canvas.width !== pw || canvas.height !== ph) { canvas.width = pw; canvas.height = ph; }
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // The banner is wide and short: derive the scene height from the real
    // aspect ratio so the diorama is never squashed.
    const W = 1000;
    const H = Math.max(320, Math.round(W * rect.height / rect.width));
    const k = clamp(H / 620, .6, 1.02);
    const uni = pw / W;
    ctx.setTransform(uni, 0, 0, uni, 0, 0);
    ctx.clearRect(0, 0, W, H);

    const idx = ARENAS.findIndex(a => a.id === arena.id);
    const dark = idx === 1 || idx === 3 || idx === 5 || idx === 6 || idx === 7;
    const sunX = W * .865, sunY = H * .145, sunR = (dark ? 27 : 36) * clamp(H / 560, .8, 1.05);

    const sky = ctx.createLinearGradient(0, 0, 0, H);
    sky.addColorStop(0, arena.sky[0]);
    sky.addColorStop(.58, arena.sky[1]);
    sky.addColorStop(1, withAlpha(arena.field[1], .92));
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, W, H);

    if (dark) {
      for (let i = 0; i < 66; i++) {
        const x = (i * 137 + 41) % W;
        const y = (i * 61 + 17) % (H * .62);
        ctx.globalAlpha = .2 + (i % 5) * .12;
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(x, y, i % 7 === 0 ? 1.6 : .8, 0, TAU);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    }

    // sun / moon with a soft corona
    const glow = ctx.createRadialGradient(sunX, sunY, 4, sunX, sunY, 210 * sunR / 43);
    glow.addColorStop(0, withAlpha(arena.glow, .9));
    glow.addColorStop(.22, withAlpha(arena.accent, .34));
    glow.addColorStop(1, withAlpha(arena.accent, 0));
    ctx.fillStyle = glow;
    ctx.beginPath(); ctx.arc(sunX, sunY, 210 * sunR / 43, 0, TAU); ctx.fill();
    const orb = ctx.createRadialGradient(sunX - sunR * .3, sunY - sunR * .35, 2, sunX, sunY, sunR);
    orb.addColorStop(0, '#fffdf1');
    orb.addColorStop(.45, withAlpha(arena.glow, .98));
    orb.addColorStop(1, withAlpha(arena.accent, .9));
    ctx.fillStyle = orb;
    ctx.beginPath(); ctx.arc(sunX, sunY, sunR, 0, TAU); ctx.fill();
    if (dark) {
      ctx.fillStyle = 'rgba(30,26,52,.16)';
      for (const [ox, oy, r] of [[-10, -6, 10], [6, 7, 7], [12, -8, 4.5]]) {
        ctx.beginPath(); ctx.arc(sunX + ox * sunR / 34, sunY + oy * sunR / 34, r * sunR / 34, 0, TAU); ctx.fill();
      }
      // thin ember rim around the moon
      ctx.strokeStyle = withAlpha(arena.accent, .55);
      ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.arc(sunX, sunY, sunR + 2.4, 0, TAU); ctx.stroke();
    }

    // clouds
    for (let i = 0; i < 6; i++) {
      const speed = .007 + (i % 3) * .003;
      const x = ((i * 260 + now * speed * (i % 2 ? 1 : -1)) % 1320 + 1320) % 1320 - 180;
      const y = H * .15 + (i * 67) % Math.max(40, H * .3);
      ctx.globalAlpha = .1 + (i % 3) * .035;
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.ellipse(x, y, 95, 25, 0, 0, TAU);
      ctx.ellipse(x + 58, y + 8, 64, 19, 0, 0, TAU);
      ctx.ellipse(x - 54, y + 10, 52, 16, 0, 0, TAU);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    // distant mountains
    drawRidge(ctx, H * .76, H * .28, withAlpha(arena.field[1], .32), idx * 90 + 20);
    drawRidge(ctx, H * .815, H * .19, withAlpha(arena.field[1], .55), idx * 90 + 250);

    // ground haze
    const haze = ctx.createLinearGradient(0, H * .72, 0, H);
    haze.addColorStop(0, withAlpha(arena.field[0], 0));
    haze.addColorStop(.45, withAlpha(arena.field[0], .35));
    haze.addColorStop(1, withAlpha(arena.deep, .85));
    ctx.fillStyle = haze;
    ctx.fillRect(0, H * .72, W, H * .28);

    // distant birds
    for (let i = 0; i < 4; i++) {
      const bx = W * .58 + i * 26 + Math.sin(now * .0005 + i) * 6;
      const by = H * .2 + (i % 2) * 9;
      const flap = Math.sin(now * .004 + i * 1.7) * 2;
      ctx.strokeStyle = withAlpha(arena.deep, .5);
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(bx - 5, by + flap);
      ctx.quadraticCurveTo(bx - 2, by - 1.5, bx, by + .6);
      ctx.quadraticCurveTo(bx + 2, by - 1.5, bx + 5, by + flap);
      ctx.stroke();
    }

    // floating island
    drawFloatingIsland(ctx, W * .7, H * .62, arena, now, idx, k);

    // lake / lava pool below
    const pool = ctx.createRadialGradient(W * .56, H * .96, 10, W * .56, H * .96, 520 * k);
    pool.addColorStop(0, withAlpha(arena.water[0], .34));
    pool.addColorStop(.55, withAlpha(arena.water[1], .3));
    pool.addColorStop(1, withAlpha(arena.water[1], 0));
    ctx.fillStyle = pool;
    ctx.beginPath(); ctx.ellipse(W * .56, H * .96, 520 * k, 72 * k, 0, 0, TAU); ctx.fill();

    // foreground mist
    const fog = ctx.createLinearGradient(0, H * .78, 0, H);
    fog.addColorStop(0, withAlpha(arena.sky[1], 0));
    fog.addColorStop(1, withAlpha(arena.sky[1], .62));
    ctx.fillStyle = fog;
    ctx.fillRect(0, H * .78, W, H * .22);

    // drifting motes
    for (let i = 0; i < 22; i++) {
      const x = (i * 151 + now * .012 * (i % 2 ? 1 : -1)) % W;
      const y = H * .48 + (i * 71) % Math.max(20, H * .45) + Math.sin(now * .001 + i) * 8;
      ctx.globalAlpha = .25 + (i % 4) * .1;
      ctx.fillStyle = arena.glow;
      ctx.beginPath();
      ctx.arc((x + W) % W, y, 1 + (i % 3), 0, TAU);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  function drawFloatingIsland(ctx, cx, cy, arena, now, idx, k = 1) {
    const bob = Math.sin(now / 1500 + idx) * 7;
    cy += bob;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(k, k);
    ctx.translate(-cx, -cy);

    const glow = ctx.createRadialGradient(cx, cy - 30, 30, cx, cy - 20, 370);
    glow.addColorStop(0, withAlpha(arena.glow, .22));
    glow.addColorStop(1, withAlpha(arena.glow, 0));
    ctx.fillStyle = glow;
    ctx.beginPath(); ctx.ellipse(cx, cy - 20, 380, 240, 0, 0, TAU); ctx.fill();

    // underside rock
    const rock = [
      [cx - 252, cy - 8], [cx + 252, cy - 8], [cx + 216, cy + 42],
      [cx + 148, cy + 98], [cx + 64, cy + 148], [cx - 18, cy + 186],
      [cx - 102, cy + 148], [cx - 176, cy + 96], [cx - 232, cy + 38]
    ];
    const rockGrad = ctx.createLinearGradient(cx, cy - 20, cx, cy + 190);
    rockGrad.addColorStop(0, '#5b4d5e');
    rockGrad.addColorStop(.45, '#3a3041');
    rockGrad.addColorStop(1, '#191521');
    fillPolygon(ctx, rock, rockGrad);
    ctx.strokeStyle = 'rgba(255,255,255,.08)';
    ctx.lineWidth = 2;
    for (let i = 1; i <= 4; i++) {
      ctx.beginPath();
      ctx.moveTo(cx - 220 + i * 18, cy + 12);
      ctx.quadraticCurveTo(cx - 60 + i * 22, cy + 70 + i * 14, cx + 30 + i * 24, cy + 172 - i * 12);
      ctx.stroke();
    }
    // rock highlights
    ctx.fillStyle = 'rgba(255,255,255,.05)';
    for (let i = 0; i < 7; i++) {
      const x = cx - 150 + i * 48;
      ctx.beginPath(); ctx.ellipse(x, cy + 60 + (i % 3) * 24, 17, 7, -.4, 0, TAU); ctx.fill();
    }

    if (arena.prop === 'frost') {
      ctx.fillStyle = withAlpha('#d8fbff', .8);
      for (let i = 0; i < 7; i++) {
        const x = cx - 180 + i * 56;
        const len = 18 + (i % 3) * 12;
        fillPolygon(ctx, [[x - 5, cy + 18], [x, cy + 18 + len], [x + 5, cy + 18]], withAlpha('#c8f6ff', .5));
      }
    }
    if (arena.prop === 'sunken') {
      const fall = ctx.createLinearGradient(cx + 208, cy + 30, cx + 208, cy + 190);
      fall.addColorStop(0, withAlpha('#a6fff2', .7));
      fall.addColorStop(1, withAlpha('#3cd3d0', 0));
      ctx.fillStyle = fall;
      fillPolygon(ctx, [[cx + 190, cy + 16], [cx + 226, cy + 22], [cx + 242, cy + 172], [cx + 214, cy + 190]], fall);
    }

    // warm rim light on the cliff edge
    const rim = ctx.createLinearGradient(cx + 60, cy, cx + 250, cy + 60);
    rim.addColorStop(0, withAlpha(arena.glow, 0));
    rim.addColorStop(1, withAlpha(arena.glow, .3));
    ctx.fillStyle = rim;
    fillPolygon(ctx, [[cx + 150, cy + 6], [cx + 252, cy - 6], [cx + 216, cy + 42], [cx + 148, cy + 98]], rim);

    // grass top
    ctx.fillStyle = 'rgba(0,0,0,.22)';
    ctx.beginPath(); ctx.ellipse(cx, cy - 4, 280, 86, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = withAlpha(arena.field[1], .9);
    ctx.beginPath(); ctx.ellipse(cx, cy - 18, 274, 82, 0, 0, TAU); ctx.fill();
    const grass = ctx.createLinearGradient(cx, cy - 96, cx, cy + 54);
    grass.addColorStop(0, arena.field[0]);
    grass.addColorStop(.6, arena.field[0]);
    grass.addColorStop(1, arena.field[1]);
    ctx.fillStyle = grass;
    ctx.beginPath(); ctx.ellipse(cx, cy - 30, 264, 76, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,.1)';
    ctx.beginPath(); ctx.ellipse(cx - 26, cy - 44, 210, 50, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = withAlpha(arena.stone, .7);
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.ellipse(cx, cy - 28, 262, 75, 0, 0, TAU); ctx.stroke();

    // moat in front of the keep
    ctx.save();
    ctx.translate(cx, cy + 6);
    ctx.scale(1, .3);
    ctx.beginPath(); ctx.arc(0, 0, 130, 0, TAU);
    ctx.fillStyle = mixHex(arena.stone, arena.deep, .3);
    ctx.fill();
    ctx.beginPath(); ctx.arc(0, 0, 120, 0, TAU);
    const moatGrad = ctx.createRadialGradient(0, 0, 20, 0, 0, 158);
    moatGrad.addColorStop(0, withAlpha(arena.water[1], .95));
    moatGrad.addColorStop(.7, withAlpha(arena.water[0], .9));
    moatGrad.addColorStop(1, withAlpha(arena.water[1], .95));
    ctx.fillStyle = moatGrad;
    ctx.fill();
    for (let i = 0; i < 8; i++) {
      const a = i / 8 * TAU + now * .0004;
      ctx.strokeStyle = withAlpha(arena.glow, .22 + (i % 3) * .08);
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(0, 0, 46 + i * 9, a, a + .5);
      ctx.stroke();
    }
    ctx.beginPath(); ctx.arc(0, 0, 120, 0, TAU);
    ctx.strokeStyle = withAlpha(arena.glow, .45);
    ctx.lineWidth = 2.2;
    ctx.stroke();
    ctx.restore();

    // props behind castle
    drawSceneProp(ctx, arena.prop, cx - 198, cy - 32, .9, arena, now);
    drawSceneProp(ctx, arena.prop, cx + 196, cy - 38, 1.0, arena, now);
    drawSceneProp(ctx, arena.prop, cx - 124, cy + 15, .52, arena, now);
    drawSceneProp(ctx, arena.prop, cx + 138, cy + 18, .58, arena, now);

    // castle
    drawSceneCastle(ctx, cx, cy - 22, 1.06, arena, now);

    // causeway over the moat
    const pathGrad = ctx.createLinearGradient(0, cy - 20, 0, cy + 46);
    pathGrad.addColorStop(0, withAlpha(arena.stone, .95));
    pathGrad.addColorStop(1, mixHex(arena.stone, arena.deep, .45));
    fillPolygon(ctx, [[cx - 13, cy - 20], [cx + 13, cy - 20], [cx + 19, cy + 48], [cx - 19, cy + 48]], pathGrad, 'rgba(20,14,26,.45)', 1.4);
    for (let i = 0; i < 5; i++) {
      const y = cy - 12 + i * 12;
      const half = 13 + i * 1.6;
      ctx.strokeStyle = 'rgba(20,14,26,.28)';
      ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(cx - half, y); ctx.lineTo(cx + half, y); ctx.stroke();
    }

    ctx.restore();
  }

  function drawSceneCastle(ctx, x, baseY, scale, arena, now) {
    ctx.save();
    ctx.translate(x, baseY);
    ctx.scale(scale, scale);

    const stoneShade = arena.stone;
    const stone = mixHex(arena.stone, '#ffffff', .13);
    const stoneDark = mixHex(arena.stone, arena.deep, .62);
    const roof = arena.deep;
    const roofLight = mixHex(arena.accent, '#ffffff', .18);

    // platform
    ctx.fillStyle = 'rgba(0,0,0,.28)';
    ctx.beginPath(); ctx.ellipse(0, 6, 126, 24, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = stoneShade;
    ctx.beginPath(); ctx.ellipse(0, 0, 118, 19, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = stone;
    ctx.beginPath(); ctx.ellipse(0, -5, 112, 16, 0, 0, TAU); ctx.fill();

    // outer wall
    const wallGrad = ctx.createLinearGradient(-100, -70, 100, 0);
    wallGrad.addColorStop(0, stoneShade);
    wallGrad.addColorStop(.5, stone);
    wallGrad.addColorStop(1, stoneShade);
    roundRectPath(ctx, -104, -68, 208, 66, 4);
    ctx.fillStyle = wallGrad; ctx.fill();
    ctx.strokeStyle = stoneDark; ctx.lineWidth = 2; ctx.stroke();

    // wall blocks
    ctx.strokeStyle = 'rgba(60,72,92,.3)';
    ctx.lineWidth = 1;
    for (let y = -56; y < -6; y += 15) {
      ctx.beginPath(); ctx.moveTo(-100, y); ctx.lineTo(100, y); ctx.stroke();
    }
    for (let y = -56; y < -6; y += 15) {
      for (let bx = -100 + ((y / 15) % 2 ? 14 : 0); bx < 100; bx += 30) {
        ctx.beginPath(); ctx.moveTo(bx, y); ctx.lineTo(bx, Math.min(-6, y + 15)); ctx.stroke();
      }
    }
    // battlements
    for (let bx = -104; bx < 104; bx += 26) {
      roundRectPath(ctx, bx, -82, 15, 17, 2);
      ctx.fillStyle = stone; ctx.fill();
      ctx.strokeStyle = stoneDark; ctx.lineWidth = 1.5; ctx.stroke();
    }
    // gate
    ctx.fillStyle = '#2a2130';
    ctx.beginPath();
    ctx.moveTo(-21, -3);
    ctx.lineTo(-21, -38);
    ctx.arc(0, -38, 21, Math.PI, 0);
    ctx.lineTo(21, -3);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#d8b25d'; ctx.lineWidth = 2.5; ctx.stroke();
    ctx.fillStyle = 'rgba(255,214,115,.28)';
    ctx.fillRect(-14, -30, 28, 4);
    // gate braziers
    for (const side of [-1, 1]) {
      const bx = side * 34;
      ctx.fillStyle = '#3a2a17';
      ctx.fillRect(bx - 2, -26, 4, 24);
      const flame = .8 + Math.sin(now * .012 + side) * .2;
      const halo = ctx.createRadialGradient(bx, -32, 1, bx, -32, 20);
      halo.addColorStop(0, withAlpha(arena.accent, .5 * flame));
      halo.addColorStop(1, withAlpha(arena.accent, 0));
      ctx.fillStyle = halo;
      ctx.beginPath(); ctx.arc(bx, -32, 20, 0, TAU); ctx.fill();
      ctx.fillStyle = withAlpha('#ffcf6a', .95);
      ctx.beginPath();
      ctx.moveTo(bx - 3.4, -27);
      ctx.quadraticCurveTo(bx - 1, -34 - 4 * flame, bx, -38 - 4 * flame);
      ctx.quadraticCurveTo(bx + 1.6, -33, bx + 3.4, -27);
      ctx.closePath();
      ctx.fill();
    }

    // side towers
    for (const side of [-1, 1]) {
      const tx = side * 88;
      const towerGrad = ctx.createLinearGradient(tx - 25, 0, tx + 25, 0);
      towerGrad.addColorStop(0, stoneShade);
      towerGrad.addColorStop(.45, stone);
      towerGrad.addColorStop(1, stoneDark);
      roundRectPath(ctx, tx - 25, -112, 50, 110, 4);
      ctx.fillStyle = towerGrad; ctx.fill();
      ctx.strokeStyle = stoneDark; ctx.lineWidth = 2; ctx.stroke();
      for (let by = -100; by < -16; by += 18) {
        ctx.strokeStyle = 'rgba(60,72,92,.3)';
        ctx.beginPath(); ctx.moveTo(tx - 23, by); ctx.lineTo(tx + 23, by); ctx.stroke();
      }
      // battlements
      for (let bx = -22; bx <= 22; bx += 15) {
        roundRectPath(ctx, tx + bx - 6, -124, 12, 14, 2);
        ctx.fillStyle = stone; ctx.fill();
        ctx.strokeStyle = stoneDark; ctx.lineWidth = 1.2; ctx.stroke();
      }
      // roof
      const roofGrad = ctx.createLinearGradient(tx, -155, tx, -118);
      roofGrad.addColorStop(0, roofLight);
      roofGrad.addColorStop(1, roof);
      fillPolygon(ctx, [[tx - 32, -122], [tx, -166], [tx + 32, -122]], roofGrad, withAlpha('#ffe9a3', .75), 2);
      // window
      ctx.fillStyle = '#252034';
      ctx.beginPath(); ctx.ellipse(tx, -78, 7, 11, 0, 0, TAU); ctx.fill();
      // flag
      ctx.strokeStyle = '#47351c'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(tx, -166); ctx.lineTo(tx, -198); ctx.stroke();
      ctx.fillStyle = arena.accent;
      const wave = Math.sin(now * .004 + side) * 4;
      fillPolygon(ctx, [[tx, -196], [tx + 30 + wave, -187], [tx, -176]], arena.accent, withAlpha('#fff3c3', .6), 1);
    }

    // central keep
    const keepGrad = ctx.createLinearGradient(-36, -155, 38, 0);
    keepGrad.addColorStop(0, stoneShade);
    keepGrad.addColorStop(.42, stone);
    keepGrad.addColorStop(1, stoneDark);
    roundRectPath(ctx, -36, -158, 72, 156, 5);
    ctx.fillStyle = keepGrad; ctx.fill();
    ctx.strokeStyle = stoneDark; ctx.lineWidth = 2; ctx.stroke();
    for (let y = -144; y < -14; y += 19) {
      ctx.strokeStyle = 'rgba(60,72,92,.28)';
      ctx.beginPath(); ctx.moveTo(-34, y); ctx.lineTo(34, y); ctx.stroke();
    }
    // keep battlements
    for (let bx = -34; bx <= 24; bx += 15) {
      roundRectPath(ctx, bx, -172, 12, 17, 2);
      ctx.fillStyle = stone; ctx.fill();
      ctx.strokeStyle = stoneDark; ctx.lineWidth = 1.2; ctx.stroke();
    }
    // keep roof
    const keepRoof = ctx.createLinearGradient(0, -220, 0, -168);
    keepRoof.addColorStop(0, roofLight);
    keepRoof.addColorStop(1, roof);
    fillPolygon(ctx, [[-46, -170], [0, -220], [46, -170]], keepRoof, withAlpha('#ffe9a3', .8), 2);
    // keep window
    ctx.fillStyle = '#272039';
    ctx.beginPath(); ctx.ellipse(0, -118, 8, 13, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = '#eac36d'; ctx.lineWidth = 1.6; ctx.stroke();
    // hanging banner
    ctx.fillStyle = withAlpha(arena.deep, .95);
    fillPolygon(ctx, [[-14, -100], [14, -100], [14, -58], [0, -50], [-14, -58]], arena.deep, withAlpha('#ffe9a3', .8), 1.5);
    ctx.font = '16px serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(arena.emblem, 0, -78);
    // gold trim
    ctx.strokeStyle = 'rgba(255,221,133,.7)';
    ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(-36, -152); ctx.lineTo(36, -152); ctx.stroke();

    // warm rim light from the sun side
    const rim = ctx.createLinearGradient(0, 0, 46, 0);
    rim.addColorStop(0, withAlpha(arena.accent, 0));
    rim.addColorStop(1, withAlpha(arena.accent, .34));
    ctx.fillStyle = rim;
    roundRectPath(ctx, 12, -156, 24, 154, 4);
    ctx.fill();

    ctx.restore();
  }

  function drawSceneEmblem(ctx, x, y, arena) {
    ctx.save();
    ctx.translate(x, y);
    const glow = ctx.createRadialGradient(0, 0, 4, 0, 0, 62);
    glow.addColorStop(0, withAlpha(arena.glow, .55));
    glow.addColorStop(1, withAlpha(arena.glow, 0));
    ctx.fillStyle = glow;
    ctx.beginPath(); ctx.arc(0, 0, 62, 0, TAU); ctx.fill();
    const g = ctx.createLinearGradient(0, -32, 0, 32);
    g.addColorStop(0, '#fff3b8');
    g.addColorStop(.45, '#ffd05b');
    g.addColorStop(1, '#c47b12');
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(0, 0, 31, 0, TAU); ctx.fill();
    ctx.strokeStyle = '#fff7d6'; ctx.lineWidth = 3; ctx.stroke();
    ctx.strokeStyle = 'rgba(104,59,0,.45)'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.arc(0, 0, 24, 0, TAU); ctx.stroke();
    ctx.font = '29px "Segoe UI Emoji","Apple Color Emoji",serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(arena.emblem, 0, 2);
    for (let i = 0; i < 4; i++) {
      const a = i * 1.57 + .4;
      ctx.fillStyle = withAlpha('#fff1b3', .75);
      ctx.beginPath();
      ctx.arc(Math.cos(a) * 43, Math.sin(a) * 43, 2, 0, TAU);
      ctx.fill();
    }
    ctx.restore();
  }

  function drawSceneProp(ctx, type, x, y, scale, arena, now) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    ctx.fillStyle = 'rgba(0,0,0,.22)';
    ctx.beginPath(); ctx.ellipse(0, 4, 24, 8, 0, 0, TAU); ctx.fill();

    if (type === 'grove' || type === 'moon') {
      if (type === 'moon') {
        ctx.fillStyle = '#d9cdb4';
        roundRectPath(ctx, -4, -18, 8, 20, 3); ctx.fill();
        const cap = ctx.createLinearGradient(0, -34, 0, -14);
        cap.addColorStop(0, arena.glow);
        cap.addColorStop(1, arena.accent);
        ctx.fillStyle = cap;
        ctx.beginPath(); ctx.ellipse(0, -20, 20, 11, 0, Math.PI, TAU); ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,.65)';
        for (let i = 0; i < 3; i++) {
          ctx.beginPath(); ctx.arc(-9 + i * 9, -24, 2, 0, TAU); ctx.fill();
        }
      } else {
        ctx.fillStyle = '#5a3e28';
        roundRectPath(ctx, -4, -26, 8, 28, 3); ctx.fill();
        const colors = [arena.field[1], arena.deep, arena.field[0]];
        for (let i = 0; i < 5; i++) {
          const a = i * 1.26;
          ctx.fillStyle = colors[i % colors.length];
          ctx.beginPath();
          ctx.arc(Math.cos(a) * 12, -34 + Math.sin(a) * 8, 15 - i * .7, 0, TAU);
          ctx.fill();
        }
        ctx.fillStyle = withAlpha(arena.glow, .35);
        ctx.beginPath(); ctx.arc(-8, -44, 6, 0, TAU); ctx.fill();
      }
    } else if (type === 'bone') {
      ctx.fillStyle = '#a9a4b8';
      roundRectPath(ctx, -12, -32, 24, 32, 9); ctx.fill();
      ctx.strokeStyle = '#6c657d'; ctx.lineWidth = 1.5; ctx.stroke();
      ctx.strokeStyle = '#5b546b'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(0, -25); ctx.lineTo(0, -13); ctx.moveTo(-6, -20); ctx.lineTo(6, -20); ctx.stroke();
      ctx.fillStyle = withAlpha(arena.accent, .45);
      ctx.beginPath(); ctx.arc(14, -12, 3, 0, TAU); ctx.fill();
    } else if (type === 'frost') {
      for (let i = 0; i < 3; i++) {
        const sx = -15 + i * 14;
        const h = 28 + (i % 2) * 20;
        const g = ctx.createLinearGradient(sx, 0, sx, -h);
        g.addColorStop(0, withAlpha('#e8fdff', .85));
        g.addColorStop(1, withAlpha(arena.accent, .65));
        fillPolygon(ctx, [[sx - 8, 0], [sx, -h], [sx + 8, 0]], g, withAlpha('#ffffff', .55), 1.5);
      }
    } else if (type === 'ember' || type === 'dragon') {
      fillPolygon(ctx, [[-22, 0], [-15, -28], [4, -40], [22, -18], [18, 0]], '#40302f', 'rgba(255,170,90,.3)', 1.5);
      ctx.strokeStyle = withAlpha(arena.accent, .9);
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(-14, -8); ctx.lineTo(-2, -16); ctx.lineTo(3, -6); ctx.lineTo(13, -12); ctx.stroke();
      const glow = ctx.createRadialGradient(0, -14, 1, 0, -14, 26);
      glow.addColorStop(0, withAlpha(arena.glow, .5));
      glow.addColorStop(1, withAlpha(arena.glow, 0));
      ctx.fillStyle = glow;
      ctx.beginPath(); ctx.arc(0, -14, 26, 0, TAU); ctx.fill();
      if (type === 'dragon') {
        ctx.strokeStyle = '#d9c8a5'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(-18, 0); ctx.quadraticCurveTo(-30, -26, -12, -34); ctx.stroke();
      }
    } else if (type === 'sunken') {
      ctx.fillStyle = '#9db9b3';
      roundRectPath(ctx, -9, -44, 18, 46, 3); ctx.fill();
      ctx.fillStyle = arena.field[1];
      ctx.beginPath(); ctx.ellipse(0, -44, 12, 5, 0, 0, TAU); ctx.fill();
      ctx.strokeStyle = withAlpha(arena.accent, .55); ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(-6, -20); ctx.quadraticCurveTo(8, -12, -2, 0); ctx.stroke();
    } else {
      fillPolygon(ctx, [[-20, 0], [-8, -46], [2, -28], [13, -54], [21, 0]], withAlpha('#5f6a86', .9), 'rgba(255,255,255,.15)', 1.5);
      ctx.strokeStyle = withAlpha(arena.accent, .8);
      ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(-4, -6); ctx.lineTo(1, -18); ctx.lineTo(5, -10); ctx.lineTo(8, -20); ctx.stroke();
    }
    ctx.restore();
  }

  /* ============================================================
     BATTLE — STATE & ACTIONS
     ============================================================ */
  const VIEW = { w: 1000, h: 700, top: 84, bottom: 620 };
  const GAME = { w: 800, h: 480, riverTop: 202, riverBottom: 278, deployLine: 284, bridgeA: 250, bridgeB: 550 };

  function project(x, y) {
    const t = clamp(y / GAME.h, 0, 1);
    const s = .60 + .35 * t;
    return { x: 500 + (x - 400) * s, y: VIEW.top + t * (VIEW.bottom - VIEW.top), s };
  }
  function unproject(sx, sy) {
    const t = clamp((sy - VIEW.top) / (VIEW.bottom - VIEW.top), 0, 1);
    const s = .60 + .35 * t;
    return { x: GAME.w / 2 + (sx - 500) / s, y: t * GAME.h };
  }
  function canvasViewPoint(e) {
    const canvas = $('#arena-canvas');
    if (!canvas) return { x: 500, y: 350 };
    const rect = canvas.getBoundingClientRect();
    return {
      x: (e.clientX - rect.left) / rect.width * VIEW.w,
      y: (e.clientY - rect.top) / rect.height * VIEW.h
    };
  }

  function makeAmbient(arena) {
    const mode = arena.prop;
    return Array.from({ length: 46 }, (_, i) => {
      const base = {
        x: rand(0, 1000), y: rand(0, 760), sway: rand(.2, 1.4),
        phase: rand(0, TAU), size: rand(.8, 2.6), twinkle: rand(.6, 2.4), mode
      };
      if (mode === 'frost') return { ...base, vy: rand(10, 26), size: rand(1, 2.8), color: '#e9fdff' };
      if (mode === 'storm') return { ...base, vy: rand(130, 220), size: rand(1, 2), color: '#dce9ff', mode: 'rain' };
      if (mode === 'ember' || mode === 'dragon') return { ...base, vy: -rand(14, 42), size: rand(.8, 2.4), color: arena.glow };
      if (mode === 'moon') return { ...base, vy: rand(-4, 4), size: rand(1, 2.4), color: arena.glow, mode: 'firefly' };
      if (mode === 'sunken') return { ...base, vy: -rand(5, 16), size: rand(1, 2.6), color: '#d6fff9', mode: 'bubble' };
      if (mode === 'bone') return { ...base, vy: rand(-4, 5), size: rand(.8, 2), color: '#e5d9ff' };
      return { ...base, vy: rand(2, 9), size: rand(1, 2.4), color: arena.glow, mode: 'leaf' };
    });
  }

  function battleDeck() {
    const base = save.deck.map(byId).filter(Boolean);
    const deck = base.length ? [...base] : DECK_PRESET.map(byId).filter(Boolean);
    while (deck.length < 4) deck.push(...deck.slice(0, 4));
    return deck.map(card => card.id);
  }

  function startBattle(arenaId = save.arena) {
    const arena = ARENAS.find(a => a.id === arenaId);
    if (!arena) return;
    if (save.trophies < arena.req) { toast(`Reach ${fmt(arena.req)} trophies to enter ${arena.name}`); return; }
    if (battle) battle = null;
    hideModal();
    save.arena = arena.id;
    const atmos = $('#battle-atmos');
    if (atmos) {
      atmos.innerHTML = arenaSigil(arena);
      atmos.style.setProperty('--battle-accent', arena.accent);
      atmos.style.setProperty('--battle-glow', arena.glow);
    }
    const briefSigil = $('#battle-brief-sigil');
    if (briefSigil) briefSigil.innerHTML = arenaSigil(arena);
    setText('#battle-brief-arena', arena.short);
    document.body.style.setProperty('--battle-accent', arena.accent);
    document.body.style.setProperty('--battle-glow', arena.glow);
    previewArenaId = arena.id;
    persist();

    const deck = battleDeck();
    const opponent = pick(OPPONENTS);
    const towers = [];
    const makeTower = (team, kind, x, y) => {
      const king = kind === 'king';
      const hp = king ? 920 : 520;
      towers.push({
        team, kind, x, y, hp, max: hp, range: king ? 175 : 150,
        damage: king ? 31 : 24, rate: king ? 1.05 : 1, cool: rand(0, .4),
        shake: 0, destroyed: false
      });
    };
    makeTower('blue', 'princess', 215, 388);
    makeTower('blue', 'princess', 585, 388);
    makeTower('blue', 'king', 400, 438);
    makeTower('red', 'princess', 215, 92);
    makeTower('red', 'princess', 585, 92);
    makeTower('red', 'king', 400, 42);

    battle = {
      arena, phase: 'countdown', countdown: 3.9, running: false, ended: false,
      elapsed: 0, time: 180, elixir: 5, aiElixir: 5, units: [], towers,
      effects: [], projectiles: [], texts: [],
      hand: deck.slice(0, 4), queue: deck.slice(4), cycle: [...deck],
      selectedId: null, selectedIndex: -1, pointer: null,
      aiTimer: 3.4, crowns: { blue: 0, red: 0 }, shake: 0,
      opponent, ambient: makeAmbient(arena), resultInfo: null, _countText: ''
    };
    window.__rrBattle = battle;

    setText('#opponent-name', opponent.name);
    setText('#opponent-avatar', opponent.avatar);
    setText('#opponent-trophies', fmt(Math.max(0, save.trophies + Math.round(rand(-80, 95)))));
    setText('#battle-arena-label', `ARENA ${arenaNumber(arena.id)}`);
    setText('#blue-score', '0');
    setText('#red-score', '0');
    const stage = $('#arena-stage');
    if (stage) stage.style.setProperty('--a-accent', arena.accent);
    const banner = $('#battle-banner');
    setText('#battle-banner-text', arena.name);
    if (banner) { banner.style.animation = 'none'; void banner.offsetWidth; banner.style.animation = ''; }
    const hint = $('#arena-hint');
    if (hint) {
      hint.classList.remove('hide');
      hint.textContent = 'SELECT A CARD, THEN TAP YOUR SIDE TO DEPLOY';
    }
    const countdown = $('#countdown');
    if (countdown) {
      countdown.classList.add('show');
      countdown.classList.remove('fight');
      countdown.innerHTML = '<span>3</span>';
    }

    renderHand();
    updateBattleHud();
    document.body.classList.add('battle-mode');
    setScreen('battle');
    battle._countText = '3';
    sfx('click');
  }

  function nextCardFromQueue() {
    if (!battle) return null;
    if (!battle.queue.length) battle.queue = [...battle.cycle];
    return battle.queue.shift() || battle.cycle[0];
  }

  function consumeSelected() {
    if (!battle) return;
    const index = battle.selectedIndex;
    if (index >= 0 && index < battle.hand.length) battle.hand[index] = nextCardFromQueue();
    battle.selectedId = null;
    battle.selectedIndex = -1;
    renderHand();
  }

  function addUnit(card, team, x, y) {
    if (!battle) return;
    const unit = {
      uid: ++unitSeq, team, card: card.id, x, y,
      hp: card.hp, max: card.hp, cool: rand(.2, .5), frozen: 0,
      spawn: .55, attackAnim: 0, flash: 0, face: team === 'blue' ? 1 : -1
    };
    battle.units.push(unit);
    battle.effects.push({ kind: 'spawn', x, y, t: .6, dur: .6, color: team === 'blue' ? '#61c5ff' : '#ff7c83' });
    return unit;
  }

  function tryDeploy(x, y) {
    if (!battle || battle.phase !== 'running') { toast('The battle is starting!'); return; }
    if (!battle.selectedId) { toast('Choose a card first'); return; }
    const card = byId(battle.selectedId);
    if (!card) return;
    if (x < 16 || x > 784 || y < 16 || y > 462) { toast('Deploy inside the arena'); return; }
    if (battle.elixir < card.cost) { toast(`Need ${card.cost} elixir`); return; }
    if (card.type === 'troop' && y < GAME.deployLine) { toast('Troops must deploy on your half of the river'); return; }

    battle.elixir -= card.cost;
    if (card.type === 'spell') {
      castSpell(card, x, y, 'blue');
      sfx('spell');
    } else {
      addUnit(card, 'blue', x, y);
      sfx('deploy');
    }
    consumeSelected();
    const hint = $('#arena-hint');
    if (hint) { hint.classList.add('hide'); }
    battle.pointer = null;
  }

  function castSpell(card, x, y, team) {
    if (!battle) return;
    const enemyTeam = team === 'blue' ? 'red' : 'blue';
    for (const unit of battle.units) {
      if (unit.team !== enemyTeam || unit.hp <= 0) continue;
      if (Math.hypot(unit.x - x, unit.y - y) <= card.radius) {
        damageUnit(unit, card.damage);
        if (card.id === 'freeze') unit.frozen = Math.max(unit.frozen, 2.2);
      }
    }
    for (const tower of battle.towers) {
      if (tower.team === enemyTeam && tower.hp > 0 && Math.hypot(tower.x - x, tower.y - y) <= card.radius + 30) {
        damageTower(tower, card.damage * .6);
      }
    }
    if (card.id === 'banner') {
      for (const unit of battle.units) {
        if (unit.team === team && unit.hp > 0 && Math.hypot(unit.x - x, unit.y - y) <= card.radius) {
          unit.hp = Math.min(unit.max, unit.hp + 60);
          battle.effects.push({ kind: 'heal', x: unit.x, y: unit.y, t: .6, dur: .6, color: '#b9ff9e' });
        }
      }
    }
    const kind = card.id === 'freeze' ? 'freeze' : card.id === 'volley' ? 'volley' : card.id === 'banner' ? 'banner' : card.id === 'spark' ? 'spark' : 'blast';
    battle.effects.push({ kind, x, y, t: 1, dur: 1, color: card.color, radius: card.radius });
    if (card.id === 'fireball' || card.id === 'meteor') battle.shake = Math.max(battle.shake, .55);
    if (card.id === 'freeze') addText(x, y - 12, 'FROZEN', '#b8f8ff');
  }

  function addText(x, y, text, color) {
    if (!battle || battle.texts.length > 26) return;
    battle.texts.push({ x: x + rand(-8, 8), y, text, color, t: .8, dur: .8 });
  }

  function damageUnit(unit, amount) {
    if (!unit || unit.hp <= 0) return;
    unit.hp = Math.max(0, unit.hp - amount);
    unit.flash = .16;
    addText(unit.x, unit.y - 16, `-${Math.round(amount)}`, unit.team === 'blue' ? '#ffb0b0' : '#ffd0a0');
    if (unit.hp <= 0 && battle) {
      battle.effects.push({ kind: 'poof', x: unit.x, y: unit.y, t: .55, dur: .55, color: unit.team === 'blue' ? '#7cc8ff' : '#ff8b8b' });
    }
  }

  function damageTower(tower, amount) {
    if (!tower || tower.hp <= 0 || !battle) return;
    tower.hp = Math.max(0, tower.hp - amount);
    tower.shake = .2;
    addText(tower.x, tower.y - 30, `-${Math.round(amount)}`, '#ffe7a3');
    if (tower.hp <= 0 && !tower.destroyed) {
      tower.destroyed = true;
      battle.shake = Math.max(battle.shake, .7);
      battle.effects.push({ kind: 'boom', x: tower.x, y: tower.y, t: 1.1, dur: 1.1, color: '#ffb15f' });
      const scorer = tower.team === 'blue' ? 'red' : 'blue';
      if (tower.kind === 'king') battle.crowns[scorer] = 3;
      else battle.crowns[scorer] = Math.min(3, battle.crowns[scorer] + 1);
      updateCrownUI();
    }
  }

  function updateCrownUI() {
    if (!battle) return;
    setText('#blue-score', String(battle.crowns.blue));
    setText('#red-score', String(battle.crowns.red));
  }

  function findTarget(unit, card) {
    const enemies = battle.units.filter(other => other.team !== unit.team && other.hp > 0);
    let closest = null;
    let best = Infinity;
    const aggro = card.range > 70 ? 205 : 155;
    for (const other of enemies) {
      const d = Math.hypot(other.x - unit.x, other.y - unit.y);
      if (d < aggro && d < best) { best = d; closest = other; }
    }
    if (!card.towerOnly && closest) return closest;
    const towers = battle.towers.filter(t => t.team !== unit.team && t.hp > 0);
    towers.sort((a, b) => {
      const da = Math.hypot(a.x - unit.x, a.y - unit.y) - (a.kind === 'princess' ? 35 : 0);
      const db = Math.hypot(b.x - unit.x, b.y - unit.y) - (b.kind === 'princess' ? 35 : 0);
      return da - db;
    });
    return towers[0] || null;
  }

  function routeForTarget(unit, tx, ty) {
    const top = GAME.riverTop, bottom = GAME.riverBottom;
    const unitBottom = unit.y > bottom, unitTop = unit.y < top;
    const targetTop = ty < top, targetBottom = ty > bottom;
    const inRiver = unit.y >= top && unit.y <= bottom;
    const crossing = (unitBottom && targetTop) || (unitTop && targetBottom) || (inRiver && (targetTop || targetBottom));
    if (!crossing) return { x: tx, y: ty };
    let bridge = GAME.bridgeA;
    let bestScore = Infinity;
    for (const candidate of [GAME.bridgeA, GAME.bridgeB]) {
      const score = Math.abs(unit.x - candidate) + Math.abs(tx - candidate) * .35;
      if (score < bestScore) { bestScore = score; bridge = candidate; }
    }
    if (inRiver) {
      if (Math.abs(unit.x - bridge) > 56) return { x: bridge, y: unit.y };
      return { x: bridge + (tx - bridge) * .12, y: unitBottom ? top - 10 : bottom + 10 };
    }
    if (Math.abs(unit.x - bridge) > 55) {
      return { x: bridge, y: unitBottom ? bottom + 28 : top - 28 };
    }
    return { x: bridge + (tx - bridge) * .16, y: unitBottom ? top - 10 : bottom + 10 };
  }

  function updateUnits(dt, now) {
    for (const unit of battle.units) {
      if (unit.hp <= 0) continue;
      unit.spawn = Math.max(0, unit.spawn - dt);
      unit.attackAnim = Math.max(0, unit.attackAnim - dt);
      unit.flash = Math.max(0, unit.flash - dt);
      unit.frozen = Math.max(0, unit.frozen - dt);
      unit.cool = Math.max(0, unit.cool - dt);
      if (unit.frozen > 0) continue;
      if (unit.spawn > 0) continue;
      const card = byId(unit.card);
      if (!card) continue;

      // healer support
      if (card.id === 'healer') {
        const ally = battle.units
          .filter(other => other.team === unit.team && other !== unit && other.hp > 0 && other.hp < other.max)
          .sort((a, b) => Math.hypot(a.x - unit.x, a.y - unit.y) - Math.hypot(b.x - unit.x, b.y - unit.y))[0];
        if (ally && Math.hypot(ally.x - unit.x, ally.y - unit.y) < 115) {
          if (unit.cool <= 0) {
            ally.hp = Math.min(ally.max, ally.hp + 28);
            unit.cool = 1.15;
            unit.attackAnim = .28;
            battle.effects.push({ kind: 'heal', x: ally.x, y: ally.y, t: .55, dur: .55, color: '#c4ff9e' });
            addText(ally.x, ally.y - 22, '+28', '#b9ff9e');
          }
          continue;
        }
      }

      const target = findTarget(unit, card);
      if (!target) continue;
      const towerTarget = !!target.kind;
      const range = card.range + (towerTarget ? 26 : 0);
      const distance = Math.hypot(target.x - unit.x, target.y - unit.y);

      if (distance <= range) {
        if (unit.cool <= 0) {
          unit.cool = card.rate;
          unit.attackAnim = .28;
          if (towerTarget) damageTower(target, card.damage);
          else damageUnit(target, card.damage);
          if (card.splash) {
            for (const other of battle.units) {
              if (other.team !== unit.team && other.hp > 0 && other !== target && Math.hypot(other.x - target.x, other.y - target.y) < card.splash) {
                damageUnit(other, card.damage * .55);
              }
            }
          }
          battle.projectiles.push({
            x1: unit.x, y1: unit.y - 6, x2: target.x, y2: target.y - 8,
            t: 0, dur: card.range > 70 ? .34 : .16,
            color: unit.team === 'blue' ? '#8bd4ff' : '#ffb0a6',
            kind: card.range > 70 ? 'orb' : 'slash'
          });
          if (Math.random() < .18) sfx('hit');
        }
      } else {
        const waypoint = routeForTarget(unit, target.x, target.y);
        const dx = waypoint.x - unit.x;
        const dy = waypoint.y - unit.y;
        const d = Math.max(1, Math.hypot(dx, dy));
        const speed = card.speed * 1.45;
        unit.x += dx / d * speed * dt;
        unit.y += dy / d * speed * dt;
        if (Math.abs(dx) > .5) unit.face = dx > 0 ? 1 : -1;
        unit.x = clamp(unit.x, 20, 780);
        unit.y = clamp(unit.y, 18, 462);
      }
    }

    // gentle unit separation
    for (let i = 0; i < battle.units.length; i++) {
      const a = battle.units[i];
      if (a.hp <= 0) continue;
      for (let j = i + 1; j < battle.units.length; j++) {
        const b = battle.units[j];
        if (b.hp <= 0) continue;
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const d = Math.hypot(dx, dy);
        if (d > 0 && d < 15) {
          const push = (15 - d) / 2;
          a.x -= dx / d * push; a.y -= dy / d * push;
          b.x += dx / d * push; b.y += dy / d * push;
        }
      }
    }
    battle.units = battle.units.filter(u => u.hp > 0);
  }

  function updateTowers(dt) {
    for (const tower of battle.towers) {
      if (tower.hp <= 0) continue;
      tower.cool = Math.max(0, tower.cool - dt);
      tower.shake = Math.max(0, tower.shake - dt);
      let target = null;
      let best = Infinity;
      for (const unit of battle.units) {
        if (unit.team === tower.team || unit.hp <= 0 || unit.spawn > .25) continue;
        const d = Math.hypot(unit.x - tower.x, unit.y - tower.y);
        if (d <= tower.range && d < best) { best = d; target = unit; }
      }
      if (target && tower.cool <= 0) {
        tower.cool = tower.rate;
        damageUnit(target, tower.damage);
        battle.projectiles.push({
          x1: tower.x, y1: tower.y - 34, x2: target.x, y2: target.y - 8,
          t: 0, dur: .25, color: tower.team === 'blue' ? '#7fd2ff' : '#ff9b9b', kind: 'orb'
        });
      }
    }
  }

  function updateAI(dt) {
    battle.aiTimer -= dt;
    if (battle.aiTimer > 0) return;
    const difficulty = ARENAS.findIndex(a => a.id === battle.arena.id);
    const blueUnits = battle.units.filter(u => u.team === 'blue' && u.hp > 0);
    if (blueUnits.length >= 2 && battle.aiElixir >= 5 && Math.random() < .24) {
      const spell = byId(pick(['fireball', 'volley', 'freeze']));
      const cx = clamp(blueUnits.reduce((sum, u) => sum + u.x, 0) / blueUnits.length, 60, 740);
      const cy = clamp(blueUnits.reduce((sum, u) => sum + u.y, 0) / blueUnits.length, 60, 440);
      battle.aiElixir -= spell.cost;
      castSpell(spell, cx, cy, 'red');
      sfx('spell');
      battle.aiTimer = rand(2.6, 4.3);
      return;
    }
    const affordable = CARDS.filter(card => card.type === 'troop' && card.cost <= battle.aiElixir);
    if (!affordable.length) { battle.aiTimer = .8; return; }
    let choice = pick(affordable);
    if (battle.aiElixir >= 8 && Math.random() < .5) {
      choice = [...affordable].sort((a, b) => b.cost - a.cost)[0];
    }
    const lane = Math.random() < .5 ? GAME.bridgeA : GAME.bridgeB;
    const pushLane = blueUnits.length ? blueUnits[Math.floor(Math.random() * blueUnits.length)].x : lane;
    const spawnLane = Math.random() < .55 ? clamp(pushLane, 80, 720) : lane;
    battle.aiElixir -= choice.cost;
    addUnit(choice, 'red', clamp(spawnLane + rand(-55, 55), 40, 760), rand(58, 150));
    battle.aiTimer = Math.max(1.5, 4.35 - difficulty * .26) * rand(.78, 1.22);
  }

  function updateBattle(dt) {
    if (!battle || battle.ended) return;
    if (battle.phase === 'countdown') {
      battle.countdown -= dt;
      const countdown = $('#countdown');
      if (countdown) {
        const n = Math.ceil(battle.countdown - .9);
        if (n > 0 && String(n) !== battle._countText) {
          battle._countText = String(n);
          countdown.classList.remove('fight');
          countdown.innerHTML = `<span>${n}</span>`;
          countdown.classList.add('show');
        } else if (n <= 0 && battle._countText !== 'FIGHT') {
          battle._countText = 'FIGHT';
          countdown.classList.add('fight');
          countdown.innerHTML = '<span>FIGHT!</span>';
        }
      }
      if (battle.countdown <= 0) {
        battle.phase = 'running';
        battle.running = true;
        if (countdown) countdown.classList.remove('show');
        sfx('fight');
      }
      return;
    }
    if (!battle.running) return;

    battle.elapsed += dt;
    battle.time = Math.max(0, 180 - battle.elapsed);
    battle.shake = Math.max(0, battle.shake - dt * 2);
    const rate = battle.time <= 60 ? .72 : .36;
    battle.elixir = Math.min(10, battle.elixir + dt * rate);
    battle.aiElixir = Math.min(10, battle.aiElixir + dt * rate);

    updateUnits(dt);
    updateTowers(dt);
    updateAI(dt);

    for (const projectile of battle.projectiles) projectile.t += dt;
    battle.projectiles = battle.projectiles.filter(p => p.t < p.dur);
    for (const effect of battle.effects) effect.t -= dt;
    battle.effects = battle.effects.filter(e => e.t > 0);
    for (const text of battle.texts) text.t -= dt;
    battle.texts = battle.texts.filter(t => t.t > 0);

    const blueKing = battle.towers.find(t => t.team === 'blue' && t.kind === 'king');
    const redKing = battle.towers.find(t => t.team === 'red' && t.kind === 'king');
    if (blueKing.hp <= 0) { finishBattle('loss'); return; }
    if (redKing.hp <= 0) { finishBattle('win'); return; }
    if (battle.time <= 0) {
      const { blue, red } = battle.crowns;
      finishBattle(blue > red ? 'win' : blue < red ? 'loss' : 'draw');
    }
  }

  function finishBattle(result) {
    if (!battle || battle.ended) return;
    battle.ended = true;
    battle.running = false;
    battle.phase = 'over';
    const arena = battle.arena;
    const arenaIdx = ARENAS.findIndex(a => a.id === arena.id);
    const oldTrophies = save.trophies;
    const delta = result === 'win' ? 26 + arenaIdx * 2 : result === 'loss' ? -(14 + arenaIdx) : 0;
    const gold = result === 'win' ? 120 + arenaIdx * 20 : result === 'loss' ? 45 : 30;

    save.trophies = Math.max(0, save.trophies + delta);
    save.gold += gold;
    save.matches += 1;
    if (result === 'win') {
      save.wins += 1;
      save.streak += 1;
      save.bestStreak = Math.max(save.bestStreak, save.streak);
    } else if (result === 'loss') {
      save.streak = 0;
    }
    save.towersDestroyed += battle.crowns.blue;
    save.questProgress = Math.min(3, save.questProgress + 1);
    save.xp = Math.min(3000, save.xp + 45);
    save.history.unshift({
      result, opponent: battle.opponent.name, crowns: [battle.crowns.blue, battle.crowns.red],
      delta, ts: Date.now(), arena: arena.name
    });
    save.history = save.history.slice(0, 10);

    const newArena = ARENAS.find(a => a.req > oldTrophies && a.req <= save.trophies) || null;
    if (newArena) { save.arena = newArena.id; previewArenaId = newArena.id; }

    battle.resultInfo = { result, delta, gold, crowns: { ...battle.crowns }, arenaId: arena.id, arenaName: arena.name, newArena };
    syncStats();
    sfx(result === 'win' ? 'win' : result === 'loss' ? 'lose' : 'click');
    const expected = battle;
    setTimeout(() => { if (battle === expected) showBattleResult(); }, 650);
  }

  function showBattleResult() {
    if (!battle || !battle.resultInfo) return;
    const info = battle.resultInfo;
    const label = info.result === 'win' ? 'Victory!' : info.result === 'loss' ? 'Defeat' : 'Draw';
    const icon = uiIcon(info.result === 'win' ? 'trophy' : info.result === 'loss' ? 'shield' : 'medal');
    const blurb = info.result === 'win'
      ? 'The grove sings your name. Your legend grows.'
      : info.result === 'loss'
        ? 'Every champion learns from a hard-fought match.'
        : 'Two crowns clash and neither yields. An honorable draw.';
    const deltaText = info.delta > 0 ? `+${info.delta} trophies` : info.delta < 0 ? `${info.delta} trophies` : 'No trophy change';
    showModal(`
      <div class="modal-icon">${icon}</div>
      <h2>${label}</h2>
      <div class="modal-crowns"><span class="blue">${info.crowns.blue}</span>${uiIcon('crown', 'modal-crown-icon')} : ${uiIcon('crown', 'modal-crown-icon')}<span class="red">${info.crowns.red}</span></div>
      <p>${blurb}</p>
      <div class="modal-reward">${deltaText} &nbsp;·&nbsp; +${fmt(info.gold)} gold</div>
      ${info.newArena ? `<div class="modal-new-arena">${arenaSigil(info.newArena)}<div><b>New arena unlocked!</b><small>${info.newArena.name} · ARENA ${arenaNumber(info.newArena.id)}</small></div></div>` : ''}
      <div class="modal-actions">
        <button class="modal-action ghost" data-battle-done>HOME</button>
        <button class="modal-action" data-rematch="${info.arenaId}">REMATCH</button>
      </div>`);
  }

  function leaveBattleFlow() {
    if (!battle) { setScreen('home'); return; }
    if (battle.phase === 'countdown' || battle.ended) { exitBattle(); return; }
    showModal(`
      <div class="modal-icon">${uiIcon('door')}</div>
      <h2>Leave battle?</h2>
      <p>Leaving mid-battle counts as a defeat. Your opponent will claim the crowns.</p>
      <div class="modal-actions">
        <button class="modal-action ghost" data-close>KEEP FIGHTING</button>
        <button class="modal-action" data-forfeit>LEAVE MATCH</button>
      </div>`);
  }

  function exitBattle() {
    hideModal();
    battle = null;
    document.body.classList.remove('battle-mode');
    setScreen('home');
  }

  function onArenaPointerDown(e) {
    if (!battle) return;
    e.preventDefault();
    const view = canvasViewPoint(e);
    const point = unproject(view.x, view.y);
    battle.pointer = point;
    if (battle.phase !== 'running') { toast('The battle is starting!'); return; }
    if (!battle.selectedId) { toast('Choose a card first'); return; }
    tryDeploy(point.x, point.y);
  }

  function onArenaPointerMove(e) {
    if (!battle) return;
    const view = canvasViewPoint(e);
    battle.pointer = unproject(view.x, view.y);
  }

  /* ============================================================
     BATTLE — HUD & RENDERING
     ============================================================ */
  function renderHand() {
    const hand = $('#battle-hand');
    if (!hand) return;
    if (!battle) { hand.innerHTML = ''; return; }
    hand.innerHTML = battle.hand.map((id, i) => {
      const card = byId(id);
      if (!card) return '';
      const chosen = battle.selectedIndex === i;
      const expensive = battle.elixir < card.cost;
      return `<button class="battle-card ${chosen ? 'chosen' : ''} ${expensive ? 'expensive' : ''}" data-hand="${i}" style="--card-color:${card.color}" aria-label="${card.name}, ${card.cost} elixir">
        <span class="b-cost">${card.cost}</span>
        <span class="b-gem ${card.rarity}"></span>
        ${cardArt(card, 'hand-art')}
        <span class="b-name">${card.name}</span>
        <span class="b-type">${card.type === 'spell' ? 'SPELL' : 'TROOP'}</span>
      </button>`;
    }).join('');
    const nextId = battle.queue[0] || battle.cycle[0];
    const next = byId(nextId);
    const nextNode = $('#next-card');
    if (nextNode && next) {
      nextNode.innerHTML = cardArt(next, 'next-art');
      nextNode.style.setProperty('--next-color', next.color);
    }
  }

  function updateBattleHud() {
    if (!battle) return;
    const seconds = Math.max(0, Math.ceil(battle.time));
    const timeText = `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`;
    const timer = $('#timer-display');
    if (timer && timer.textContent !== timeText) timer.textContent = timeText;
    const timerBox = $('.battle-timer');
    if (timerBox) timerBox.classList.toggle('urgent', battle.time <= 30);
    setText('#timer-label', battle.time <= 60 && battle.phase === 'running' ? 'DOUBLE ELIXIR' : 'BATTLE TIME');
    const fill = $('#elixir-fill');
    if (fill) fill.style.width = `${battle.elixir * 10}%`;
    const value = $('#elixir-value');
    if (value) value.textContent = battle.elixir.toFixed(1);
    const double = battle.time <= 60 && battle.phase === 'running';
    const wrap = $('.elixir-wrap');
    if (wrap) wrap.classList.toggle('double', double);
    setText('#elixir-mode', double ? 'DOUBLE ELIXIR' : battle.phase === 'countdown' ? 'GET READY' : 'NORMAL');
    setText('#elixir-tip', `${battle.elixir.toFixed(1)} / 10`);
    $$('#battle-hand .battle-card').forEach((node, i) => {
      const card = byId(battle.hand[i]);
      if (card) node.classList.toggle('expensive', battle.elixir < card.cost);
    });
    updateCrownUI();
  }

  function drawBattle(now) {
    const canvas = $('#arena-canvas');
    if (!canvas || !battle) return;
    const ctx = prepCanvas(canvas, VIEW.w, VIEW.h);
    if (!ctx) return;
    ctx.save();
    if (battle.shake > 0) {
      ctx.translate((Math.random() - .5) * 16 * battle.shake, (Math.random() - .5) * 12 * battle.shake);
    }
    drawBattleBackdrop(ctx, now);
    drawBattleField(ctx, now);
    drawDeployZone(ctx);
    const drawables = [];
    for (const tower of battle.towers) drawables.push({ y: tower.y, draw: () => drawTower(ctx, tower, now) });
    for (const unit of battle.units) drawables.push({ y: unit.y, draw: () => drawUnit(ctx, unit, now) });
    drawables.sort((a, b) => a.y - b.y).forEach(item => item.draw());
    drawProjectiles(ctx);
    drawEffects(ctx, now);
    drawTexts(ctx);
    drawAmbient(ctx, now);
    drawArenaApron(ctx, now);
    drawDeployPreview(ctx);
    ctx.restore();
    drawVignette(ctx);
  }

  function drawBattleBackdrop(ctx, now) {
    const arena = battle.arena;
    const sky = ctx.createLinearGradient(0, 0, 0, VIEW.h);
    sky.addColorStop(0, arena.sky[0]);
    sky.addColorStop(.5, arena.sky[1]);
    sky.addColorStop(1, withAlpha(arena.field[1], .95));
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, VIEW.w, VIEW.h);

    const glow = ctx.createRadialGradient(500, 90, 10, 500, 90, 520);
    glow.addColorStop(0, withAlpha(arena.glow, .32));
    glow.addColorStop(1, withAlpha(arena.glow, 0));
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, VIEW.w, VIEW.h);

    drawRidge(ctx, 160, 118, withAlpha(arena.deep, .35), 40);
    drawRidge(ctx, 176, 86, withAlpha(arena.field[1], .58), 240);

    // distant sun / moon glow
    const sunX = 790, sunY = 118;
    const sunGlow = ctx.createRadialGradient(sunX, sunY, 6, sunX, sunY, 190);
    sunGlow.addColorStop(0, withAlpha(arena.glow, .5));
    sunGlow.addColorStop(.3, withAlpha(arena.accent, .18));
    sunGlow.addColorStop(1, withAlpha(arena.accent, 0));
    ctx.fillStyle = sunGlow;
    ctx.beginPath(); ctx.arc(sunX, sunY, 190, 0, TAU); ctx.fill();
    ctx.fillStyle = withAlpha(arena.glow, .55);
    ctx.beginPath(); ctx.arc(sunX, sunY, 34, 0, TAU); ctx.fill();

    // distant castle silhouettes
    ctx.fillStyle = withAlpha(arena.deep, .42);
    for (const [bx, bs] of [[120, .7], [300, .45], [640, .5], [870, .62]]) {
      const h = 46 * bs;
      ctx.fillRect(bx - 20 * bs, 158 - h, 40 * bs, h);
      ctx.fillRect(bx - 26 * bs, 162 - h * 1.35, 12 * bs, h * .5);
      ctx.fillRect(bx + 14 * bs, 162 - h * 1.2, 12 * bs, h * .42);
    }

    // team banners in the side margins
    drawSideBanner(ctx, 48, 352, 'blue', arena);
    drawSideBanner(ctx, 952, 352, 'red', arena);
    drawSideBanner(ctx, 128, 206, 'blue', arena, .62);
    drawSideBanner(ctx, 872, 206, 'red', arena, .62);

    // drifting mist along the top
    const mist = ctx.createLinearGradient(0, 40, 0, 170);
    mist.addColorStop(0, withAlpha(arena.sky[1], 0));
    mist.addColorStop(1, withAlpha(arena.sky[1], .55));
    ctx.fillStyle = mist;
    ctx.fillRect(0, 40, VIEW.w, 140);
  }

  function drawSideBanner(ctx, x, y, team, arena, scale = 1) {
    const color = team === 'blue' ? '#3c8fdf' : '#cf5b61';
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    ctx.strokeStyle = '#221a2d';
    ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -120); ctx.stroke();
    ctx.strokeStyle = withAlpha(arena.stone, .8);
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(0, -2); ctx.lineTo(0, -120); ctx.stroke();
    const g = ctx.createLinearGradient(0, -118, 0, -48);
    g.addColorStop(0, withAlpha(color, .9));
    g.addColorStop(1, withAlpha(color, .45));
    const dir = team === 'blue' ? 1 : -1;
    fillPolygon(ctx, [[0, -116], [dir * 50, -102], [dir * 44, -70], [0, -56]], g, withAlpha('#ffe9a3', .5), 1.5);
    ctx.fillStyle = 'rgba(255,255,255,.45)';
    ctx.font = '18px serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(team === 'blue' ? '♜' : '♛', dir * 22, -86);
    // base
    ctx.fillStyle = '#2b2233';
    ctx.beginPath(); ctx.ellipse(0, 2, 14, 5, 0, 0, TAU); ctx.fill();
    ctx.restore();
  }

  function drawBattleField(ctx, now) {
    const arena = battle.arena;
    const points = [project(0, 0), project(800, 0), project(800, 480), project(0, 480)];
    const rim = points.map(p => ({ x: 500 + (p.x - 500) * 1.052, y: 352 + (p.y - 352) * 1.045 }));

    // ground shadow below the arena plinth
    ctx.save();
    ctx.translate(0, 20);
    fillPolygon(ctx, rim, 'rgba(2,5,12,.42)');
    ctx.restore();

    // stone plinth edge
    const rimGrad = ctx.createLinearGradient(0, VIEW.top - 10, 0, VIEW.bottom + 12);
    rimGrad.addColorStop(0, withAlpha(arena.stone, .98));
    rimGrad.addColorStop(.5, withAlpha(arena.deep, .95));
    rimGrad.addColorStop(1, withAlpha(arena.stone, .85));
    fillPolygon(ctx, rim, rimGrad);
    pathPolygon(ctx, rim);
    ctx.strokeStyle = withAlpha(arena.glow, .5);
    ctx.lineWidth = 2;
    ctx.stroke();

    const fieldGrad = ctx.createLinearGradient(0, VIEW.top, 0, VIEW.bottom);
    fieldGrad.addColorStop(0, withAlpha(arena.field[1], .99));
    fieldGrad.addColorStop(.42, withAlpha(arena.field[0], .99));
    fieldGrad.addColorStop(.62, withAlpha(arena.field[0], .99));
    fieldGrad.addColorStop(1, withAlpha(arena.field[1], .99));
    fillPolygon(ctx, points, fieldGrad);

    ctx.save();
    pathPolygon(ctx, points);
    ctx.clip();

    // soft distant haze so the far end reads as deeper space
    const haze = ctx.createLinearGradient(0, VIEW.top, 0, VIEW.top + 190);
    haze.addColorStop(0, withAlpha(arena.deep, .34));
    haze.addColorStop(1, withAlpha(arena.deep, 0));
    ctx.fillStyle = haze;
    ctx.fillRect(0, VIEW.top, VIEW.w, 190);

    // team-side tint
    const blueTint = ctx.createLinearGradient(0, VIEW.bottom - 180, 0, VIEW.bottom);
    blueTint.addColorStop(0, 'rgba(62,150,255,0)');
    blueTint.addColorStop(1, 'rgba(62,150,255,.1)');
    ctx.fillStyle = blueTint;
    ctx.fillRect(0, VIEW.bottom - 180, VIEW.w, 180);
    const redTint = ctx.createLinearGradient(0, VIEW.top, 0, VIEW.top + 180);
    redTint.addColorStop(0, 'rgba(255,80,90,.08)');
    redTint.addColorStop(1, 'rgba(255,80,90,0)');
    ctx.fillStyle = redTint;
    ctx.fillRect(0, VIEW.top, VIEW.w, 180);

    // soft mottling instead of hard bands
    for (let i = 0; i < 9; i++) {
      const cx = 70 + ((i * 233 + 41) % 660);
      const cy = 30 + ((i * 157 + 67) % 420);
      if (cy > 178 && cy < 302) continue;
      const p = project(cx, cy);
      const r = (46 + (i % 3) * 26) * p.s;
      const patch = ctx.createRadialGradient(p.x, p.y, 2, p.x, p.y, r);
      const lighter = i % 2 === 0;
      patch.addColorStop(0, lighter ? 'rgba(255,255,255,.055)' : 'rgba(0,0,0,.06)');
      patch.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = patch;
      ctx.beginPath();
      ctx.ellipse(p.x, p.y, r, r * .5, 0, 0, TAU);
      ctx.fill();
    }

    // soft lane paths from each bridge into the field
    for (const lane of [250, 550]) {
      const near = [project(lane - 62, 276), project(lane + 62, 276)];
      const farB = [project(lane + 86, 470), project(lane - 86, 470)];
      const farT = [project(lane + 80, 8), project(lane - 80, 8)];
      fillPolygon(ctx, [near[0], near[1], farB[0], farB[1]], 'rgba(255,255,255,.038)');
      fillPolygon(ctx, [near[0], near[1], farT[0], farT[1]], 'rgba(255,255,255,.026)');
    }

    drawFieldDecor(ctx, now);
    drawFieldSigil(ctx, 400, 356, 'blue');
    drawFieldSigil(ctx, 400, 124, 'red');

    // inner shadow around the field rim
    ctx.save();
    pathPolygon(ctx, points);
    ctx.clip();
    pathPolygon(ctx, points);
    ctx.strokeStyle = 'rgba(4,8,16,.25)';
    ctx.lineWidth = 16;
    ctx.stroke();
    ctx.restore();

    drawRiver(ctx, now);
    drawBridge(ctx, 190, 310, arena, now);
    drawBridge(ctx, 490, 610, arena, now);
    ctx.restore();

    pathPolygon(ctx, points);
    ctx.strokeStyle = withAlpha('#0a1322', .6);
    ctx.lineWidth = 10;
    ctx.stroke();
    pathPolygon(ctx, points);
    ctx.strokeStyle = withAlpha(arena.stone, .95);
    ctx.lineWidth = 5;
    ctx.stroke();
    pathPolygon(ctx, points);
    ctx.strokeStyle = withAlpha(arena.glow, .42);
    ctx.lineWidth = 1.6;
    ctx.stroke();
  }

  function drawFieldSigil(ctx, x, y, team) {
    const p = project(x, y);
    const s = p.s;
    const color = team === 'blue' ? '#9fdcff' : '#ffb3a8';
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.scale(s, s);
    ctx.globalAlpha = .16;
    ctx.strokeStyle = color;

    // laurel ring made of leaves
    for (const side of [-1, 1]) {
      ctx.beginPath();
      ctx.ellipse(0, 0, 74, 25, 0, side < 0 ? Math.PI * .12 : Math.PI * .88, side < 0 ? Math.PI * .88 : Math.PI * 1.88);
      ctx.lineWidth = 1.6;
      ctx.stroke();
      for (let i = 0; i < 9; i++) {
        const a = (side < 0 ? Math.PI * .16 : Math.PI * .84) + i * .09 * (side < 0 ? 1 : 1);
        const lx = Math.cos(a) * 74;
        const ly = Math.sin(a) * 25;
        ctx.save();
        ctx.translate(lx, ly);
        ctx.rotate(a + side * .9);
        ctx.beginPath();
        ctx.ellipse(0, 0, 6.5, 2.6, 0, 0, TAU);
        ctx.stroke();
        ctx.restore();
      }
    }

    // central crown mark
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(-15, 5);
    ctx.lineTo(-17, -9);
    ctx.lineTo(-7, -2);
    ctx.lineTo(0, -15);
    ctx.lineTo(7, -2);
    ctx.lineTo(17, -9);
    ctx.lineTo(15, 5);
    ctx.quadraticCurveTo(0, 12, -15, 5);
    ctx.closePath();
    ctx.fill();

    // tick marks
    for (let i = 0; i < 12; i++) {
      const a = i / 12 * TAU;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * 84, Math.sin(a) * 28.5);
      ctx.lineTo(Math.cos(a) * 90, Math.sin(a) * 30.5);
      ctx.lineWidth = 1.2;
      ctx.stroke();
    }
    ctx.restore();

    // team light pool
    const pool = ctx.createRadialGradient(p.x, p.y, 4, p.x, p.y, 120 * s);
    pool.addColorStop(0, withAlpha(color, .09));
    pool.addColorStop(1, withAlpha(color, 0));
    ctx.fillStyle = pool;
    ctx.beginPath(); ctx.ellipse(p.x, p.y, 120 * s, 42 * s, 0, 0, TAU); ctx.fill();
  }

  function drawFieldDecor(ctx, now) {
    const arena = battle.arena;
    const kind = arena.prop;
    for (let i = 0; i < 30; i++) {
      const x = 34 + ((i * 197 + 61) % 732);
      const y = 16 + ((i * 149 + 37) % 444);
      if (y > 188 && y < 292) continue;
      if (Math.abs(x - 250) < 92 || Math.abs(x - 550) < 92) continue;
      if (Math.abs(x - 400) < 70 && (y < 70 || y > 410)) continue;
      const p = project(x, y);
      const sc = p.s;
      if (kind === 'ember' || kind === 'dragon') {
        if (i % 3 === 0) {
          ctx.strokeStyle = withAlpha(arena.accent, .55);
          ctx.lineWidth = 1.3 * sc;
          ctx.beginPath();
          ctx.moveTo(p.x - 6 * sc, p.y);
          ctx.lineTo(p.x - 1 * sc, p.y - 4 * sc);
          ctx.lineTo(p.x + 3 * sc, p.y + 1 * sc);
          ctx.lineTo(p.x + 8 * sc, p.y - 3 * sc);
          ctx.stroke();
        } else {
          ctx.fillStyle = withAlpha('#2b2028', .55);
          ctx.beginPath();
          ctx.ellipse(p.x, p.y, (3 + i % 3) * sc, (2 + i % 2) * sc, i, 0, TAU);
          ctx.fill();
        }
      } else if (kind === 'frost') {
        ctx.fillStyle = withAlpha('#eaffff', .32);
        fillPolygon(ctx, [[p.x - 3 * sc, p.y], [p.x, p.y - (6 + i % 4) * sc], [p.x + 3 * sc, p.y]], withAlpha('#eaffff', .32));
      } else if (kind === 'moon') {
        if (i % 2) {
          ctx.fillStyle = withAlpha(arena.glow, .5);
          ctx.beginPath(); ctx.arc(p.x, p.y - 2 * sc, 1.6 * sc, 0, TAU); ctx.fill();
        } else {
          ctx.strokeStyle = withAlpha(arena.field[1], .7);
          ctx.lineWidth = 1.2 * sc;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x - 2 * sc, p.y - 5 * sc);
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x + 2 * sc, p.y - 4 * sc);
          ctx.stroke();
        }
      } else if (kind === 'bone') {
        ctx.fillStyle = withAlpha('#cfc7dc', .28);
        ctx.beginPath(); ctx.ellipse(p.x, p.y, 3 * sc, 1.6 * sc, .5, 0, TAU); ctx.fill();
      } else if (kind === 'sunken') {
        ctx.strokeStyle = withAlpha('#d8fff8', .28);
        ctx.lineWidth = 1.2 * sc;
        ctx.beginPath(); ctx.arc(p.x, p.y, 3 * sc, 0, TAU); ctx.stroke();
      } else {
        ctx.strokeStyle = withAlpha(arena.field[1], .8);
        ctx.lineWidth = 1.4 * sc;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p.x - 3 * sc, p.y - 6 * sc);
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p.x + 3 * sc, p.y - 5 * sc);
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p.x + 1 * sc, p.y - 7 * sc);
        ctx.stroke();
      }
    }

    // corner rocks / clusters
    for (const [cx, cy, sz] of [[78, 350, 1], [722, 350, .9], [96, 438, 1.1], [704, 438, 1]]) {
      const p = project(cx, cy);
      ctx.fillStyle = 'rgba(0,0,0,.25)';
      ctx.beginPath(); ctx.ellipse(p.x, p.y + 3, 15 * p.s * sz, 5 * p.s * sz, 0, 0, TAU); ctx.fill();
      ctx.fillStyle = withAlpha(arena.stone, .85);
      fillPolygon(ctx, [[p.x - 13 * p.s * sz, p.y], [p.x - 7 * p.s * sz, p.y - 12 * p.s * sz], [p.x + 4 * p.s * sz, p.y - 8 * p.s * sz], [p.x + 12 * p.s * sz, p.y]], withAlpha(arena.stone, .8), withAlpha('#0a1322', .5), 1);
      if (kind === 'ember' || kind === 'dragon') {
        ctx.fillStyle = withAlpha(arena.accent, .6);
        ctx.beginPath(); ctx.ellipse(p.x - 2 * p.s, p.y - 4 * p.s, 3 * p.s, 1.4 * p.s, 0, 0, TAU); ctx.fill();
      }
    }
  }

  function riverEdge(x, base, amp, phase) {
    return base + Math.sin(x * .019 + phase) * amp + Math.sin(x * .047 + phase * 1.8) * amp * .45;
  }

  function drawRiver(ctx, now) {
    const arena = battle.arena;
    const top = GAME.riverTop, bottom = GAME.riverBottom;
    const steps = 20;
    const topLine = [], bottomLine = [], bankTopOuter = [], bankBottomOuter = [];
    for (let i = 0; i <= steps; i++) {
      const x = i * 40;
      const ty = riverEdge(x, top, 3.2, 1.3);
      const by = riverEdge(x, bottom, 3.4, 4.1);
      topLine.push(project(x, ty));
      bottomLine.push(project(x, by));
      bankTopOuter.push(project(x, ty - 13));
      bankBottomOuter.push(project(x, by + 13));
    }

    // muddy bank shelves
    const bankTop = [...bankTopOuter, ...[...topLine].reverse()];
    const bankBottom = [...bottomLine, ...[...bankBottomOuter].reverse()];
    fillPolygon(ctx, bankTop, withAlpha(arena.stone, .62));
    fillPolygon(ctx, bankBottom, withAlpha(arena.stone, .62));
    fillPolygon(ctx, bankTop, 'rgba(0,0,0,.12)');
    fillPolygon(ctx, bankBottom, 'rgba(255,255,255,.06)');

    const river = [...topLine, ...[...bottomLine].reverse()];
    const topY = topLine[0].y, bottomY = bottomLine[0].y;
    const water = ctx.createLinearGradient(0, topY, 0, bottomY);
    water.addColorStop(0, arena.water[1]);
    water.addColorStop(.32, arena.water[0]);
    water.addColorStop(.68, arena.water[0]);
    water.addColorStop(1, arena.water[1]);
    fillPolygon(ctx, river, water);

    ctx.save();
    pathPolygon(ctx, river);
    ctx.clip();

    // bank occlusion shadows
    const depth = ctx.createLinearGradient(0, topY, 0, bottomY);
    depth.addColorStop(0, 'rgba(0,0,0,.4)');
    depth.addColorStop(.2, 'rgba(0,0,0,0)');
    depth.addColorStop(.8, 'rgba(0,0,0,0)');
    depth.addColorStop(1, 'rgba(0,0,0,.32)');
    ctx.fillStyle = depth;
    ctx.fillRect(0, topY, VIEW.w, bottomY - topY);

    const shimmer = ctx.createRadialGradient(500, (topY + bottomY) / 2, 4, 500, (topY + bottomY) / 2, 430);
    shimmer.addColorStop(0, withAlpha(arena.glow, .28));
    shimmer.addColorStop(.55, withAlpha(arena.glow, .07));
    shimmer.addColorStop(1, withAlpha(arena.glow, 0));
    ctx.fillStyle = shimmer;
    ctx.fillRect(0, topY, VIEW.w, bottomY - topY);

    const isLava = arena.prop === 'ember' || arena.prop === 'dragon';

    // flowing streaks
    for (let i = 0; i < 40; i++) {
      const y = top + 5 + (i * 17) % (bottom - top - 10);
      const speed = isLava ? .012 : .032;
      const x = ((i * 137 + now * speed * (isLava ? 1.6 : 1)) % 960) - 80;
      const a = project(x, y);
      const len = 14 + (i % 5) * 7;
      const b = project(x + len, y + Math.sin(i) * 1.4);
      ctx.strokeStyle = withAlpha(i % 3 ? '#ffffff' : arena.glow, .14 + (i % 4) * .05);
      ctx.lineWidth = i % 6 === 0 ? 1.8 : 1.2;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.quadraticCurveTo((a.x + b.x) / 2, a.y - 2.4, b.x, b.y);
      ctx.stroke();
    }
    // drifting glints
    for (let i = 0; i < 10; i++) {
      const gx = ((i * 211 + now * .012 * (i % 2 ? 1 : -1)) % 1000 + 1000) % 1000;
      const gy = topY + 12 + (i * 29) % Math.max(8, bottomY - topY - 24);
      ctx.fillStyle = withAlpha('#ffffff', .14 + (i % 3) * .09);
      ctx.beginPath();
      ctx.ellipse(gx, gy, 5 + (i % 3) * 2.4, 1.2, 0, 0, TAU);
      ctx.fill();
    }

    if (isLava) {
      // molten blobs with dark crust islands
      for (let i = 0; i < 6; i++) {
        const bx = 80 + i * 128 + Math.sin(now * .0006 + i) * 24;
        const by = topY + 10 + (i * 29) % Math.max(6, bottomY - topY - 20);
        const pulse = .55 + Math.sin(now * .0022 + i * 1.7) * .18;
        const r = 16 + (i % 3) * 9;
        const blob = ctx.createRadialGradient(bx, by, 1, bx, by, r);
        blob.addColorStop(0, withAlpha('#ffe6a0', .9 * pulse));
        blob.addColorStop(.4, withAlpha('#ff8a2e', .7 * pulse));
        blob.addColorStop(1, withAlpha('#b02a18', 0));
        ctx.fillStyle = blob;
        ctx.beginPath(); ctx.ellipse(bx, by, r, r * .5, 0, 0, TAU); ctx.fill();
      }
      for (let i = 0; i < 4; i++) {
        const cx = 130 + i * 176, cy = topY + 14 + (i * 37) % Math.max(6, bottomY - topY - 26);
        ctx.fillStyle = 'rgba(38,20,18,.5)';
        ctx.beginPath(); ctx.ellipse(cx, cy, 13 + i * 3, 4.6 + i, -.2 + i * .1, 0, TAU); ctx.fill();
        ctx.strokeStyle = withAlpha('#ffb15f', .45);
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    } else if (arena.prop === 'frost') {
      // ice sheets and cracks
      for (let i = 0; i < 7; i++) {
        const cx = 90 + i * 112, cy = topY + 9 + (i * 23) % Math.max(6, bottomY - topY - 18);
        ctx.fillStyle = withAlpha('#eaffff', .16);
        fillPolygon(ctx, [[cx - 22, cy], [cx - 6, cy - 5], [cx + 18, cy - 2], [cx + 24, cy + 3], [cx - 2, cy + 5]], withAlpha('#eaffff', .16));
        ctx.strokeStyle = withAlpha('#ffffff', .35);
        ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(cx - 12, cy + 1); ctx.lineTo(cx, cy - 3); ctx.lineTo(cx + 11, cy + 1); ctx.stroke();
      }
    } else {
      // lily pads / glowing motes
      for (let i = 0; i < 6; i++) {
        const cx = 100 + i * 126 + Math.sin(now * .0004 + i) * 6;
        const cy = topY + 12 + (i * 31) % Math.max(6, bottomY - topY - 22);
        ctx.fillStyle = withAlpha(arena.deep, .55);
        ctx.beginPath(); ctx.ellipse(cx, cy, 7 + (i % 3), 2.6, 0, 0, TAU); ctx.fill();
        ctx.fillStyle = withAlpha(arena.glow, .5);
        ctx.beginPath(); ctx.arc(cx + 3, cy - 1, 1.4, 0, TAU); ctx.fill();
      }
    }
    ctx.restore();

    // foamy banks
    for (const [line, dir] of [[topLine, 1], [bottomLine, -1]]) {
      ctx.beginPath();
      line.forEach((p, i) => i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y));
      ctx.strokeStyle = withAlpha('#ffffff', .3);
      ctx.lineWidth = 1.6;
      ctx.stroke();
      ctx.strokeStyle = withAlpha(arena.glow, .35);
      ctx.lineWidth = .9;
      ctx.beginPath();
      line.forEach((p, i) => i ? ctx.lineTo(p.x, p.y + dir * 2.2) : ctx.moveTo(p.x, p.y + dir * 2.2));
      ctx.stroke();
    }

    // reeds / bank growth
    if (arena.prop !== 'ember' && arena.prop !== 'dragon') {
      for (const [base, dir] of [[top, -1], [bottom, 1]]) {
        for (let i = 0; i < 16; i++) {
          const x = 25 + ((i * 197 + 61) % 750);
          if (Math.abs(x - 250) < 70 || Math.abs(x - 550) < 70) continue;
          const y = riverEdge(x, base, base === top ? 3.2 : 3.4, base === top ? 1.3 : 4.1);
          const p = project(x, y);
          const hgt = (5 + (i % 4) * 2.5) * p.s;
          ctx.strokeStyle = withAlpha(arena.deep, .62);
          ctx.lineWidth = 1.1 * p.s;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y + dir * 1.5);
          ctx.quadraticCurveTo(p.x + (i % 2 ? 2 : -2) * p.s, p.y - hgt * .6, p.x + (i % 2 ? 3 : -3) * p.s, p.y - hgt);
          ctx.stroke();
        }
      }
    }

    // final rim
    const riverRim = [...topLine, ...[...bottomLine].reverse()];
    pathPolygon(ctx, riverRim);
    ctx.strokeStyle = withAlpha('#0b1524', .5);
    ctx.lineWidth = 3;
    ctx.stroke();
    pathPolygon(ctx, riverRim);
    ctx.strokeStyle = withAlpha(arena.glow, .3);
    ctx.lineWidth = 1.1;
    ctx.stroke();
  }

  function drawBridge(ctx, x1, x2, arena, now) {
    const yTop = 188, yBottom = 292;
    const a = project(x1, yTop), b = project(x2, yTop), c = project(x2, yBottom), d = project(x1, yBottom);
    const deck = [[a.x, a.y], [b.x, b.y], [c.x, c.y], [d.x, d.y]];

    // floating shadow in the water
    ctx.fillStyle = 'rgba(0,0,0,.28)';
    fillPolygon(ctx, [[a.x + 6, a.y + 14], [b.x + 6, b.y + 14], [c.x + 6, c.y + 14], [d.x + 6, d.y + 14]], 'rgba(0,0,0,.28)');
    // under-deck lip
    fillPolygon(ctx, [[d.x, d.y], [c.x, c.y], [c.x, c.y + 7], [d.x, d.y + 7]], '#3f2a12');
    fillPolygon(ctx, [[a.x, a.y], [b.x, b.y], [b.x, b.y + 5], [a.x, a.y + 5]], '#2f1e0c');

    // stone abutments
    for (const [fy, edge, flip] of [[yTop - 3, yTop - 9, -1], [yBottom + 3, yBottom + 11, 1]]) {
      const f1 = project(x1 - 7, fy), f2 = project(x2 + 7, fy);
      const e1 = project(x1 - 10, edge), e2 = project(x2 + 10, edge);
      ctx.fillStyle = withAlpha(arena.stone, .96);
      fillPolygon(ctx, [[f1.x, f1.y], [f2.x, f2.y], [e2.x, e2.y], [e1.x, e1.y]], withAlpha(arena.stone, .96), 'rgba(8,15,28,.5)', 1.4);
      ctx.fillStyle = 'rgba(255,255,255,.18)';
      fillPolygon(ctx, [[f1.x, f1.y], [f2.x, f2.y], [f2.x, f2.y + 2.4], [f1.x, f1.y + 2.4]], 'rgba(255,255,255,.18)');
      ctx.strokeStyle = 'rgba(8,15,28,.28)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo((f1.x + f2.x) / 2, flip < 0 ? fy : edge);
      ctx.lineTo((f1.x + f2.x) / 2, flip < 0 ? edge : fy);
      ctx.stroke();
    }

    // deck
    const wood = ctx.createLinearGradient(a.x, a.y, c.x, c.y);
    wood.addColorStop(0, '#8a5c2a');
    wood.addColorStop(.42, '#c99756');
    wood.addColorStop(1, '#6f451d');
    fillPolygon(ctx, deck, wood, '#3d250c', 2);
    ctx.save();
    pathPolygon(ctx, deck);
    ctx.clip();

    // plank seams
    for (let y = yTop + 5; y < yBottom - 2; y += 8.5) {
      const p1 = project(x1, y);
      const p2 = project(x2, y);
      ctx.strokeStyle = 'rgba(54,30,7,.62)';
      ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.moveTo(p1.x, p1.y); ctx.lineTo(p2.x, p2.y); ctx.stroke();
      ctx.strokeStyle = 'rgba(255,226,164,.16)';
      ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(p1.x, p1.y + 1.4); ctx.lineTo(p2.x, p2.y + 1.4); ctx.stroke();
    }
    // grain streaks
    for (let i = 0; i < 7; i++) {
      const gy = yTop + 10 + i * 14;
      const g1 = project(x1 + 6 + (i % 3) * 9, gy);
      const g2 = project(x1 + 34 + (i % 3) * 9, gy + 1.5);
      ctx.strokeStyle = 'rgba(90,55,18,.22)';
      ctx.lineWidth = 1.1;
      ctx.beginPath(); ctx.moveTo(g1.x, g1.y); ctx.lineTo(g2.x, g2.y); ctx.stroke();
    }
    // centre wear strip
    const midTop = project((x1 + x2) / 2, yTop);
    const midBot = project((x1 + x2) / 2, yBottom);
    ctx.strokeStyle = 'rgba(255,236,184,.14)';
    ctx.lineWidth = 6;
    ctx.beginPath(); ctx.moveTo(midTop.x, midTop.y + 6); ctx.lineTo(midBot.x, midBot.y - 6); ctx.stroke();

    // iron nails along both edges
    for (const x of [x1 + 6, x2 - 6]) {
      for (let y = yTop + 7; y < yBottom - 3; y += 17) {
        const p = project(x, y);
        ctx.fillStyle = 'rgba(40,46,58,.85)';
        ctx.beginPath(); ctx.arc(p.x, p.y, 1.6 * p.s, 0, TAU); ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,.25)';
        ctx.beginPath(); ctx.arc(p.x - .5, p.y - .5, .7 * p.s, 0, TAU); ctx.fill();
      }
    }
    ctx.restore();

    // railings
    for (const x of [x1 + 4, x2 - 4]) {
      const posts = [];
      for (const t of [.04, .3, .56, .82, .99]) {
        const y = yTop + (yBottom - yTop) * t;
        const p = project(x, y);
        posts.push({ p, topY: p.y - 10 * p.s });
      }
      // beam
      ctx.strokeStyle = '#4a2e12';
      ctx.lineWidth = 3.2 * posts[0].p.s;
      ctx.beginPath();
      posts.forEach((post, i) => i ? ctx.lineTo(post.p.x, post.topY) : ctx.moveTo(post.p.x, post.topY));
      ctx.stroke();
      ctx.strokeStyle = 'rgba(255,226,164,.28)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      posts.forEach((post, i) => i ? ctx.lineTo(post.p.x, post.topY - .8) : ctx.moveTo(post.p.x, post.topY - .8));
      ctx.stroke();
      // posts
      for (const post of posts) {
        ctx.strokeStyle = '#3c2510';
        ctx.lineWidth = 2.4 * post.p.s;
        ctx.beginPath(); ctx.moveTo(post.p.x, post.p.y); ctx.lineTo(post.p.x, post.topY); ctx.stroke();
        ctx.fillStyle = withAlpha(arena.glow, .55);
        ctx.beginPath(); ctx.arc(post.p.x, post.topY, 1.5 * post.p.s, 0, TAU); ctx.fill();
      }
    }

    // lanterns on the near corners
    for (const lx of [x1 - 4, x2 + 4]) {
      const post = project(lx, yBottom + 2);
      const top = project(lx, yBottom - 14);
      ctx.strokeStyle = '#31220f';
      ctx.lineWidth = 2.8;
      ctx.beginPath(); ctx.moveTo(post.x, post.y); ctx.lineTo(top.x, top.y); ctx.stroke();
      const flick = .82 + Math.sin(now * .011 + lx) * .16;
      const halo = ctx.createRadialGradient(top.x, top.y - 5, 1, top.x, top.y - 5, 30);
      halo.addColorStop(0, withAlpha(arena.glow, .58 * flick));
      halo.addColorStop(1, withAlpha(arena.glow, 0));
      ctx.fillStyle = halo;
      ctx.beginPath(); ctx.arc(top.x, top.y - 5, 30, 0, TAU); ctx.fill();
      ctx.fillStyle = '#2b2119';
      roundRectPath(ctx, top.x - 4.2, top.y - 10, 8.4, 9.4, 2);
      ctx.fill();
      ctx.fillStyle = withAlpha(arena.glow, .95);
      roundRectPath(ctx, top.x - 2.8, top.y - 8.4, 5.6, 6.4, 1.6);
      ctx.fill();
      ctx.fillStyle = '#e9d6a1';
      fillPolygon(ctx, [[top.x - 5.2, top.y - 10], [top.x, top.y - 14.5], [top.x + 5.2, top.y - 10]], '#e9d6a1');
    }
  }

  function drawTower(ctx, tower, now) {
    const p = project(tower.x, tower.y);
    if (tower.hp <= 0) { drawRubble(ctx, tower, p, now); return; }
    const king = tower.kind === 'king';
    const s = p.s * (king ? 1.22 : 1);
    const blue = tower.team === 'blue';
    const body = blue ? '#3f8fce' : '#c25b61';
    const bodyDark = blue ? '#1c4f82' : '#79333f';
    const bodyLight = blue ? '#8ed2ff' : '#ffa2a0';
    const shake = tower.shake > 0 ? rand(-3, 3) : 0;

    ctx.save();
    ctx.translate(p.x + shake, p.y);
    // shadow + platform
    ctx.fillStyle = 'rgba(0,0,0,.34)';
    ctx.beginPath(); ctx.ellipse(0, 4, 46 * s, 16 * s, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = withAlpha(tower.team === 'blue' ? '#2a6aa8' : '#8d3b45', .75);
    ctx.beginPath(); ctx.ellipse(0, -1, 38 * s, 13 * s, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = withAlpha(battle.arena.stone, .9);
    ctx.beginPath(); ctx.ellipse(0, -5, 33 * s, 11 * s, 0, 0, TAU); ctx.fill();

    const w = (king ? 56 : 46) * s;
    const h = (king ? 82 : 62) * s;
    const hpRatio = tower.hp / tower.max;

    // stone skirt at the base
    ctx.fillStyle = withAlpha(battle.arena.stone, .92);
    fillPolygon(ctx, [[-w / 2 - 6 * s, -7 * s], [w / 2 + 6 * s, -7 * s], [w / 2 - 1 * s, 1 * s], [-w / 2 + 1 * s, 1 * s]], withAlpha(battle.arena.stone, .92), 'rgba(8,15,28,.55)', 1.4);

    const grad = ctx.createLinearGradient(-w / 2, 0, w / 2, 0);
    grad.addColorStop(0, bodyDark);
    grad.addColorStop(.32, body);
    grad.addColorStop(.66, bodyLight);
    grad.addColorStop(1, bodyDark);
    roundRectPath(ctx, -w / 2, -h, w, h, 5 * s);
    ctx.fillStyle = grad; ctx.fill();
    ctx.strokeStyle = 'rgba(8,15,28,.72)'; ctx.lineWidth = 2; ctx.stroke();

    // gloss stripe
    ctx.fillStyle = 'rgba(255,255,255,.13)';
    roundRectPath(ctx, -w * .26, -h + 8 * s, w * .12, h - 20 * s, 3 * s);
    ctx.fill();

    // stone courses (offset bricks)
    ctx.strokeStyle = 'rgba(8,18,34,.22)';
    ctx.lineWidth = 1;
    for (let y = -h + 13 * s; y < -10 * s; y += 13 * s) {
      ctx.beginPath(); ctx.moveTo(-w / 2 + 2, y); ctx.lineTo(w / 2 - 2, y); ctx.stroke();
      ctx.strokeStyle = 'rgba(255,255,255,.1)';
      ctx.beginPath(); ctx.moveTo(-w / 2 + 2, y + 1.4); ctx.lineTo(w / 2 - 2, y + 1.4); ctx.stroke();
      ctx.strokeStyle = 'rgba(8,18,34,.22)';
    }

    // team crest above the door
    const crestY = -h * .6;
    ctx.save();
    ctx.translate(0, crestY);
    ctx.beginPath();
    ctx.moveTo(-9 * s, -11 * s);
    ctx.lineTo(9 * s, -11 * s);
    ctx.lineTo(9 * s, 2 * s);
    ctx.quadraticCurveTo(0, 12 * s, -9 * s, 2 * s);
    ctx.closePath();
    const crestGrad = ctx.createLinearGradient(0, -11 * s, 0, 11 * s);
    crestGrad.addColorStop(0, withAlpha(bodyLight, .98));
    crestGrad.addColorStop(1, withAlpha(bodyDark, .98));
    ctx.fillStyle = crestGrad; ctx.fill();
    ctx.strokeStyle = withAlpha('#ffe9a3', .85); ctx.lineWidth = 1.4; ctx.stroke();
    ctx.fillStyle = withAlpha('#ffe9a3', .95);
    fillPolygon(ctx, [
      [-5 * s, 3 * s], [-5.4 * s, -4 * s], [-2 * s, -1 * s], [0, -6 * s],
      [2 * s, -1 * s], [5.4 * s, -4 * s], [5 * s, 3 * s]
    ], withAlpha('#ffe9a3', .95));
    ctx.restore();

    // arrow slits
    for (const side of [-1, 1]) {
      const ax = side * 10.5 * s;
      ctx.fillStyle = 'rgba(8,15,28,.72)';
      roundRectPath(ctx, ax - 1.8 * s, -h * .34, 3.6 * s, 10 * s, 1.8 * s);
      ctx.fill();
      ctx.fillStyle = withAlpha(battle.arena.glow, .5);
      roundRectPath(ctx, ax - 1 * s, -h * .34 + 1.4 * s, 2 * s, 7 * s, 1 * s);
      ctx.fill();
    }

    // crenellation cap
    ctx.fillStyle = bodyLight;
    ctx.fillRect(-w / 2, -h - 3 * s, w, 6 * s);
    ctx.strokeStyle = 'rgba(8,15,28,.5)'; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.moveTo(-w / 2, -h + 3 * s); ctx.lineTo(w / 2, -h + 3 * s); ctx.stroke();

    // battlements
    for (let i = -2; i <= 2; i++) {
      const bx = i * (w / 5) - w / 12;
      roundRectPath(ctx, bx, -h - 12 * s, w / 6, 15 * s, 2 * s);
      ctx.fillStyle = bodyLight; ctx.fill();
      ctx.strokeStyle = 'rgba(8,15,28,.55)'; ctx.lineWidth = 1.3; ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,.16)';
      roundRectPath(ctx, bx + 1, -h - 11 * s, w / 6 - 2, 3.4 * s, 1.4 * s);
      ctx.fill();
    }

    // arched door with planks and an iron band
    ctx.fillStyle = 'rgba(10,16,30,.78)';
    ctx.beginPath();
    ctx.moveTo(-7.5 * s, 0);
    ctx.lineTo(-7.5 * s, -20 * s);
    ctx.arc(0, -20 * s, 7.5 * s, Math.PI, 0);
    ctx.lineTo(7.5 * s, 0);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = withAlpha('#ffe9a3', .3); ctx.lineWidth = 1.2;
    ctx.stroke();
    ctx.strokeStyle = 'rgba(138,99,54,.55)'; ctx.lineWidth = 1.2;
    for (const dx of [-3.4, 0, 3.4]) {
      ctx.beginPath(); ctx.moveTo(dx * s, 0); ctx.lineTo(dx * s, -22 * s); ctx.stroke();
    }
    ctx.strokeStyle = 'rgba(12,20,34,.6)'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(-6.5 * s, -9 * s); ctx.lineTo(6.5 * s, -9 * s); ctx.stroke();

    // wounded cracks
    if (hpRatio < .62) {
      ctx.strokeStyle = 'rgba(12,18,30,.55)';
      ctx.lineWidth = 1.3;
      const cracks = hpRatio < .3 ? 3 : 2;
      for (let i = 0; i < cracks; i++) {
        const cx = (i - (cracks - 1) / 2) * 9 * s;
        ctx.beginPath();
        ctx.moveTo(cx, -h * .78 + i * 5 * s);
        ctx.lineTo(cx + 3 * s, -h * .64 + i * 4 * s);
        ctx.lineTo(cx - 2.5 * s, -h * .52 + i * 4 * s);
        ctx.lineTo(cx + 2 * s, -h * .38 + i * 3 * s);
        ctx.stroke();
      }
    }

    // banner pole + pennant (mirrored toward the arena centre)
    const dir = tower.x <= 400 ? 1 : -1;
    ctx.save();
    ctx.translate(dir * (w / 2 + 1 * s), 0);
    ctx.scale(dir, 1);
    const poleTop = -h - 47 * s;
    ctx.strokeStyle = '#2a2118';
    ctx.lineWidth = 2.2 * s;
    ctx.beginPath(); ctx.moveTo(0, -h - 6 * s); ctx.lineTo(0, poleTop); ctx.stroke();
    ctx.fillStyle = '#ffd25b';
    ctx.beginPath(); ctx.arc(0, poleTop, 2.4 * s, 0, TAU); ctx.fill();
    const wave = Math.sin(now * .005 + tower.x) * 2.6 * s;
    const flagTop = poleTop + 2 * s;
    const flagBot = flagTop + 21 * s;
    const bannerGrad = ctx.createLinearGradient(0, flagTop, 0, flagBot);
    bannerGrad.addColorStop(0, withAlpha(blue ? '#79c6ff' : '#ff9b96', .98));
    bannerGrad.addColorStop(1, withAlpha(blue ? '#2f6fbd' : '#a9323f', .98));
    ctx.beginPath();
    ctx.moveTo(0, flagTop);
    ctx.quadraticCurveTo(9 * s + wave, flagTop + 1.5 * s, 19 * s + wave, flagTop + 7 * s);
    ctx.quadraticCurveTo(12 * s + wave, flagTop + 12 * s, 19 * s + wave, flagBot);
    ctx.quadraticCurveTo(9 * s, flagBot + 1 * s, 0, flagBot);
    ctx.closePath();
    ctx.fillStyle = bannerGrad;
    ctx.fill();
    ctx.strokeStyle = withAlpha('#ffe9a3', .5);
    ctx.lineWidth = 1.2;
    ctx.stroke();
    // pennant emblem
    ctx.fillStyle = withAlpha('#ffe9a3', .95);
    fillPolygon(ctx, [
      [5 * s, flagTop + 11 * s], [4.6 * s, flagTop + 6 * s], [7 * s, flagTop + 8.4 * s],
      [9 * s, flagTop + 5.4 * s], [11 * s, flagTop + 8.4 * s], [13.4 * s, flagTop + 6 * s], [13 * s, flagTop + 11 * s]
    ], withAlpha('#ffe9a3', .95));
    ctx.restore();

    if (king) {
      const cy = -h - 12 * s;
      const crownGrad = ctx.createLinearGradient(-16 * s, cy - 15 * s, 16 * s, cy);
      crownGrad.addColorStop(0, '#ffe9a3');
      crownGrad.addColorStop(.5, '#ffca3f');
      crownGrad.addColorStop(1, '#e29a12');
      fillPolygon(ctx, [
        [-16 * s, cy], [-17 * s, cy - 13 * s], [-8 * s, cy - 6 * s], [0, cy - 17 * s],
        [8 * s, cy - 6 * s], [17 * s, cy - 13 * s], [16 * s, cy]
      ], crownGrad, withAlpha('#fff2b0', .95), 1.4);
      ctx.fillStyle = '#c47c0c';
      ctx.beginPath(); ctx.arc(0, cy - 4 * s, 2.3 * s, 0, TAU); ctx.fill();
      ctx.fillStyle = '#e8455d';
      ctx.beginPath(); ctx.arc(0, cy - 4 * s, 1.2 * s, 0, TAU); ctx.fill();
    }

    // health bar only when damaged
    if (hpRatio < 1) {
      const barW = 50 * s;
      const barY = -h - 54 * s;
      ctx.fillStyle = 'rgba(5,10,22,.85)';
      roundRectPath(ctx, -barW / 2, barY, barW, 6 * s, 3 * s); ctx.fill();
      ctx.fillStyle = hpRatio > .45 ? (blue ? '#6fd4ff' : '#ff858c') : '#ffc35b';
      roundRectPath(ctx, -barW / 2 + 1.5, barY + 1.5 * s, (barW - 3) * hpRatio, 3 * s, 1.5 * s); ctx.fill();
    }
    ctx.restore();
  }

  function drawRubble(ctx, tower, p, now) {
    const s = p.s;
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.fillStyle = 'rgba(0,0,0,.3)';
    ctx.beginPath(); ctx.ellipse(0, 4, 40 * s, 14 * s, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = '#6f7080';
    fillPolygon(ctx, [[-32 * s, 0], [-18 * s, -18 * s], [2 * s, -8 * s], [10 * s, -24 * s], [30 * s, -4 * s], [22 * s, 4 * s]], '#77798a', 'rgba(0,0,0,.3)', 1.5);
    ctx.fillStyle = '#9a9baa';
    ctx.beginPath(); ctx.ellipse(-12 * s, -2 * s, 10 * s, 5 * s, -.4, 0, TAU); ctx.fill();
    ctx.fillStyle = withAlpha('#ffb15f', .5);
    ctx.beginPath(); ctx.ellipse(12 * s, -8 * s, 6 * s, 3 * s, .3, 0, TAU); ctx.fill();
    for (let i = 0; i < 4; i++) {
      const t = (now * .00035 + i * .25) % 1;
      ctx.globalAlpha = .28 * (1 - t);
      ctx.fillStyle = '#b8b2c4';
      ctx.beginPath(); ctx.arc((i - 1.5) * 13 * s, -20 * s - t * 35 * s, (5 + i) * s, 0, TAU); ctx.fill();
    }
    ctx.globalAlpha = 1;
    ctx.restore();
  }

  function drawUnit(ctx, unit, now) {
    const card = byId(unit.card);
    if (!card) return;
    const p = project(unit.x, unit.y);
    const size = card.size || 1;
    const scale = p.s * size * 1.6;
    const spawnScale = unit.spawn > 0 ? 1 - (unit.spawn / .55) * .45 : 1;
    const bob = Math.sin(now * .006 + unit.uid) * 1.5 * scale;
    const lunge = unit.attackAnim > 0 ? Math.sin((1 - unit.attackAnim / .28) * Math.PI) * 5 * scale : 0;
    const blue = unit.team === 'blue';
    const accent = blue ? '#8fd8ff' : '#ffb3a8';
    const deep = blue ? '#1b4a86' : '#7a2938';
    const cloth = blue ? '#2f6fb8' : '#a63f4d';

    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.scale(spawnScale, spawnScale);
    ctx.scale(unit.team === 'blue' ? 1 : -1, 1);

    // ground shadow + team ring
    ctx.fillStyle = 'rgba(0,0,0,.4)';
    ctx.beginPath(); ctx.ellipse(0, 3 * scale, 16 * scale, 5.5 * scale, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = withAlpha(accent, .7);
    ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.ellipse(0, 2 * scale, 15 * scale, 5 * scale, 0, 0, TAU); ctx.stroke();

    // soft aura so units pop against the field
    const glow = ctx.createRadialGradient(0, -26 * scale, 2, 0, -26 * scale, 30 * scale);
    glow.addColorStop(0, withAlpha(card.color, .34));
    glow.addColorStop(1, withAlpha(card.color, 0));
    ctx.fillStyle = glow;
    ctx.beginPath(); ctx.arc(0, -26 * scale, 30 * scale, 0, TAU); ctx.fill();

    const sway = Math.sin(now * .007 + unit.uid * 1.7) * 1.1 * scale;

    // cape behind the body
    ctx.fillStyle = withAlpha(cloth, .92);
    fillPolygon(ctx, [
      [-7 * scale, -30 * scale],
      [7 * scale, -30 * scale],
      [10 * scale + sway, -6 * scale],
      [0, -10 * scale],
      [-10 * scale + sway, -6 * scale]
    ], withAlpha(cloth, .92), withAlpha('#0a1424', .5), 1);

    // legs / boots
    for (const side of [-1, 1]) {
      ctx.fillStyle = '#26303f';
      roundRectPath(ctx, side * 4.6 * scale - 2.2 * scale, -9 * scale, 4.4 * scale, 9 * scale, 1.8 * scale);
      ctx.fill();
      ctx.fillStyle = withAlpha(accent, .55);
      roundRectPath(ctx, side * 4.6 * scale - 2.6 * scale, -1.6 * scale, 5.2 * scale, 2.6 * scale, 1.2 * scale);
      ctx.fill();
    }

    // torso
    const torsoY = -30 * scale + bob * .35 - lunge * .25;
    const bodyGrad = ctx.createLinearGradient(0, torsoY - 2 * scale, 0, torsoY + 20 * scale);
    bodyGrad.addColorStop(0, withAlpha('#ffffff', .42));
    bodyGrad.addColorStop(.32, card.color);
    bodyGrad.addColorStop(1, withAlpha(deep, .98));
    ctx.fillStyle = bodyGrad;
    ctx.beginPath();
    ctx.moveTo(-9.5 * scale, torsoY + 2 * scale);
    ctx.quadraticCurveTo(0, torsoY - 2.5 * scale, 9.5 * scale, torsoY + 2 * scale);
    ctx.lineTo(7.6 * scale, torsoY + 17 * scale);
    ctx.quadraticCurveTo(0, torsoY + 20.5 * scale, -7.6 * scale, torsoY + 17 * scale);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = 'rgba(6,12,24,.55)';
    ctx.lineWidth = 1.2;
    ctx.stroke();

    // belt + chest gem
    ctx.fillStyle = withAlpha('#20273a', .8);
    roundRectPath(ctx, -7 * scale, torsoY + 12 * scale, 14 * scale, 3 * scale, 1.4 * scale);
    ctx.fill();
    ctx.fillStyle = withAlpha(accent, .95);
    ctx.beginPath(); ctx.arc(0, torsoY + 8 * scale, 2.3 * scale, 0, TAU); ctx.fill();

    // shoulder pads
    for (const side of [-1, 1]) {
      ctx.fillStyle = withAlpha(accent, .85);
      ctx.beginPath();
      ctx.ellipse(side * 8.6 * scale, torsoY + 4 * scale, 3.6 * scale, 2.6 * scale, side * .35, 0, TAU);
      ctx.fill();
      ctx.strokeStyle = 'rgba(6,12,24,.4)';
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    // weapon arm towards the enemy
    const dir = unit.face || (blue ? 1 : 1);
    ctx.save();
    ctx.translate(10 * scale, torsoY + 7 * scale);
    ctx.rotate(-.7 + lunge / (7 * scale));
    ctx.strokeStyle = '#5a4632';
    ctx.lineWidth = 2 * scale;
    ctx.beginPath(); ctx.moveTo(0, 4 * scale); ctx.lineTo(0, -13 * scale); ctx.stroke();
    ctx.fillStyle = withAlpha(card.color, .95);
    fillPolygon(ctx, [[0, -19 * scale], [3.4 * scale, -13 * scale], [0, -10 * scale], [-3.4 * scale, -13 * scale]], withAlpha(card.color, .95), withAlpha('#0a1424', .6), 1);
    ctx.restore();

    // head medallion
    const headY = torsoY - 12 * scale - bob * .25;
    const headR = 11.5 * scale;
    const headGrad = ctx.createLinearGradient(0, headY - headR, 0, headY + headR);
    headGrad.addColorStop(0, withAlpha('#ffffff', .5));
    headGrad.addColorStop(.45, withAlpha(card.color, .96));
    headGrad.addColorStop(1, withAlpha(deep, .98));
    ctx.fillStyle = headGrad;
    ctx.beginPath(); ctx.arc(0, headY, headR, 0, TAU); ctx.fill();
    ctx.strokeStyle = withAlpha(accent, .95);
    ctx.lineWidth = 1.8;
    ctx.stroke();
    ctx.strokeStyle = 'rgba(6,12,24,.55)';
    ctx.lineWidth = .8;
    ctx.beginPath(); ctx.arc(0, headY, headR + 1.4, 0, TAU); ctx.stroke();

    // card portrait sigil
    const artImg = cardArtImage(card);
    if (artImg) {
      const artSize = headR * 2.05;
      ctx.save();
      ctx.shadowColor = 'rgba(0,0,0,.45)';
      ctx.shadowBlur = 2.4 * scale;
      ctx.shadowOffsetY = 1.1 * scale;
      ctx.drawImage(artImg, -artSize / 2, headY - artSize / 2, artSize, artSize);
      ctx.restore();
    } else {
      ctx.save();
      ctx.translate(0, headY);
      ctx.font = `${16.5 * scale}px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.shadowColor = 'rgba(0,0,0,.5)';
      ctx.shadowBlur = 2.5 * scale;
      ctx.shadowOffsetY = 1.2 * scale;
      ctx.fillText(card.icon, 0, .4 * scale);
      ctx.restore();
    }

    // glossy dome highlight
    ctx.fillStyle = 'rgba(255,255,255,.22)';
    ctx.beginPath(); ctx.ellipse(-3.4 * scale, headY - 4.6 * scale, 4.4 * scale, 2.4 * scale, -.5, 0, TAU); ctx.fill();

    if (unit.frozen > 0) {
      const iceTop = headY - headR - 4 * scale;
      const iceBottom = 3 * scale;
      ctx.fillStyle = 'rgba(150,230,250,.3)';
      ctx.strokeStyle = 'rgba(200,248,255,.9)';
      ctx.lineWidth = 1.4;
      roundRectPath(ctx, -13 * scale, iceTop, 26 * scale, iceBottom - iceTop, 5 * scale);
      ctx.fill(); ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,.35)';
      fillPolygon(ctx, [[-9 * scale, iceTop + 5 * scale], [-4 * scale, iceTop + 9 * scale], [-7 * scale, iceBottom - 8 * scale]], 'rgba(255,255,255,.35)');
      ctx.fillStyle = '#e8feff';
      ctx.font = `${9 * scale}px "Noto Color Emoji",serif`;
      ctx.textAlign = 'center';
      ctx.fillText('❄', 0, headY - headR - 8 * scale);
    }
    if (unit.flash > 0) {
      ctx.strokeStyle = `rgba(255,255,255,${unit.flash / .16 * .8})`;
      ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.arc(0, headY, headR + 3 * scale, 0, TAU); ctx.stroke();
    }
    if (unit.hp < unit.max) {
      const w = 32 * scale;
      const hpr = clamp(unit.hp / unit.max, 0, 1);
      const barY = headY - headR - 11 * scale;
      ctx.fillStyle = 'rgba(4,9,20,.85)';
      roundRectPath(ctx, -w / 2, barY, w, 5 * scale, 2.4 * scale); ctx.fill();
      ctx.fillStyle = hpr > .5 ? '#79ea88' : hpr > .25 ? '#ffc35b' : '#ff7078';
      roundRectPath(ctx, -w / 2 + .9, barY + .9, (w - 1.8) * hpr, 3.2 * scale, 1.5 * scale); ctx.fill();
    }
    ctx.restore();
  }

  function drawProjectiles(ctx) {
    for (const projectile of battle.projectiles) {
      const a = project(projectile.x1, projectile.y1);
      const b = project(projectile.x2, projectile.y2);
      const progress = clamp(projectile.t / projectile.dur, 0, 1);
      const x = a.x + (b.x - a.x) * progress;
      const y = a.y + (b.y - a.y) * progress - Math.sin(progress * Math.PI) * 10;
      if (projectile.kind === 'orb') {
        ctx.strokeStyle = withAlpha(projectile.color, .5);
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(x, y); ctx.stroke();
        const g = ctx.createRadialGradient(x, y, 1, x, y, 8);
        g.addColorStop(0, '#ffffff');
        g.addColorStop(.45, projectile.color);
        g.addColorStop(1, withAlpha(projectile.color, 0));
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(x, y, 8, 0, TAU); ctx.fill();
      } else {
        ctx.strokeStyle = withAlpha(projectile.color, .9);
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(x - 9, y - 5); ctx.lineTo(x, y); ctx.stroke();
      }
    }
  }

  function drawEffects(ctx, now) {
    for (const effect of battle.effects) {
      const p = project(effect.x, effect.y);
      const progress = clamp(1 - effect.t / effect.dur, 0, 1);
      const fade = 1 - progress;
      ctx.save();
      if (effect.kind === 'spawn') {
        ctx.strokeStyle = withAlpha(effect.color, fade * .9);
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.ellipse(p.x, p.y, (10 + progress * 26) * p.s, (4 + progress * 10) * p.s, 0, 0, TAU); ctx.stroke();
        for (let i = 0; i < 5; i++) {
          const a = i * 1.26 + progress * 2;
          ctx.fillStyle = withAlpha('#fff5c0', fade);
          ctx.beginPath(); ctx.arc(p.x + Math.cos(a) * progress * 26 * p.s, p.y + Math.sin(a) * progress * 12 * p.s - 6, 1.6, 0, TAU); ctx.fill();
        }
      } else if (effect.kind === 'blast' || effect.kind === 'boom') {
        const radius = (effect.kind === 'boom' ? 74 : (effect.radius || 60)) * p.s * (.4 + progress * .9);
        const grad = ctx.createRadialGradient(p.x, p.y - 6, 1, p.x, p.y - 6, radius);
        grad.addColorStop(0, `rgba(255,252,214,${fade * .95})`);
        grad.addColorStop(.3, `rgba(255,175,70,${fade * .8})`);
        grad.addColorStop(.7, withAlpha(effect.color, fade * .35));
        grad.addColorStop(1, withAlpha(effect.color, 0));
        ctx.fillStyle = grad;
        ctx.beginPath(); ctx.arc(p.x, p.y - 6, radius, 0, TAU); ctx.fill();
        ctx.strokeStyle = `rgba(255,240,180,${fade * .7})`;
        ctx.lineWidth = 3 * fade;
        ctx.beginPath(); ctx.ellipse(p.x, p.y, radius * 1.15, radius * .45, 0, 0, TAU); ctx.stroke();
        for (let i = 0; i < 12; i++) {
          const a = i / 12 * TAU + progress;
          const dist = radius * (.35 + progress * .85);
          ctx.fillStyle = `rgba(255,${170 + i * 5},90,${fade * .85})`;
          ctx.beginPath(); ctx.arc(p.x + Math.cos(a) * dist, p.y - 6 + Math.sin(a) * dist * .7, (2.4 + (i % 3)) * p.s, 0, TAU); ctx.fill();
        }
      } else if (effect.kind === 'freeze') {
        const radius = (effect.radius || 80) * p.s * (.35 + progress * .7);
        ctx.fillStyle = withAlpha('#8feeff', fade * .18);
        ctx.beginPath(); ctx.arc(p.x, p.y, radius, 0, TAU); ctx.fill();
        ctx.strokeStyle = withAlpha('#e0fdff', fade);
        ctx.lineWidth = 2;
        for (let i = 0; i < 9; i++) {
          const a = i / 9 * TAU;
          ctx.beginPath();
          ctx.moveTo(p.x + Math.cos(a) * radius * .25, p.y + Math.sin(a) * radius * .25);
          ctx.lineTo(p.x + Math.cos(a) * radius, p.y + Math.sin(a) * radius);
          ctx.stroke();
        }
        ctx.font = `${22 * p.s}px serif`;
        ctx.fillStyle = withAlpha('#e8feff', fade);
        ctx.textAlign = 'center';
        ctx.fillText('❄', p.x, p.y - 8);
      } else if (effect.kind === 'volley') {
        for (let i = 0; i < 9; i++) {
          const off = (i - 4) * 16 * p.s;
          const drop = progress * 100 * p.s + (i % 3) * 8;
          ctx.strokeStyle = withAlpha('#eaffd9', fade * .9);
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(p.x + off, p.y - drop - 34);
          ctx.lineTo(p.x + off, p.y - drop);
          ctx.stroke();
          ctx.beginPath();
          ctx.moveTo(p.x + off - 4, p.y - drop - 5);
          ctx.lineTo(p.x + off, p.y - drop);
          ctx.lineTo(p.x + off + 4, p.y - drop - 5);
          ctx.stroke();
        }
      } else if (effect.kind === 'banner') {
        ctx.strokeStyle = withAlpha('#ffe58a', fade);
        ctx.lineWidth = 3;
        ctx.beginPath(); ctx.ellipse(p.x, p.y, progress * 58 * p.s, progress * 26 * p.s, 0, 0, TAU); ctx.stroke();
        for (let i = 0; i < 6; i++) {
          const a = i / 6 * TAU;
          ctx.fillStyle = withAlpha('#fff3b0', fade * .8);
          ctx.beginPath();
          ctx.arc(p.x + Math.cos(a) * 40 * p.s, p.y + Math.sin(a) * 18 * p.s, 2.3, 0, TAU);
          ctx.fill();
        }
      } else if (effect.kind === 'spark') {
        const dist = (effect.radius || 45) * p.s * progress;
        ctx.strokeStyle = withAlpha('#f5d7ff', fade);
        ctx.lineWidth = 2;
        for (let i = 0; i < 8; i++) {
          const a = i / 8 * TAU + progress * 2;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y - 4);
          ctx.lineTo(p.x + Math.cos(a) * dist, p.y - 4 + Math.sin(a) * dist * .6);
          ctx.stroke();
        }
      } else if (effect.kind === 'poof') {
        for (let i = 0; i < 4; i++) {
          const a = i / 4 * TAU;
          ctx.fillStyle = withAlpha(effect.color, fade * .3);
          ctx.beginPath();
          ctx.arc(p.x + Math.cos(a) * progress * 22, p.y - 8 - progress * 20, (7 + i) * p.s, 0, TAU);
          ctx.fill();
        }
      } else if (effect.kind === 'heal') {
        ctx.fillStyle = withAlpha('#a8ff8a', fade * .25);
        ctx.beginPath(); ctx.arc(p.x, p.y, 14 * p.s * (1 + progress), 0, TAU); ctx.fill();
        ctx.strokeStyle = withAlpha('#c8ffae', fade);
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y - 12); ctx.lineTo(p.x, p.y + 4);
        ctx.moveTo(p.x - 8, p.y - 4); ctx.lineTo(p.x + 8, p.y - 4);
        ctx.stroke();
      }
      ctx.restore();
    }
  }

  function drawTexts(ctx) {
    for (const text of battle.texts) {
      const p = project(text.x, text.y);
      const progress = 1 - text.t / text.dur;
      ctx.save();
      ctx.globalAlpha = clamp(text.t / text.dur * 1.6, 0, 1);
      ctx.font = '900 13px Nunito, sans-serif';
      ctx.textAlign = 'center';
      ctx.lineWidth = 3;
      ctx.strokeStyle = 'rgba(5,10,22,.75)';
      ctx.strokeText(text.text, p.x, p.y - progress * 24);
      ctx.fillStyle = text.color || '#fff';
      ctx.fillText(text.text, p.x, p.y - progress * 24);
      ctx.restore();
    }
  }

  function drawAmbient(ctx, now) {
    for (const particle of battle.ambient) {
      const t = now / 1000;
      let y = (particle.y + t * particle.vy) % 780;
      if (y < 0) y += 780;
      const x = particle.x + Math.sin(t * particle.sway + particle.phase) * 26;
      const alpha = .18 + (Math.sin(t * particle.twinkle + particle.phase) * .5 + .5) * .38;
      ctx.save();
      ctx.globalAlpha = alpha;
      if (particle.mode === 'rain') {
        ctx.strokeStyle = particle.color;
        ctx.lineWidth = 1.1;
        ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 4, y + 14); ctx.stroke();
      } else if (particle.mode === 'leaf') {
        ctx.fillStyle = particle.color;
        ctx.beginPath();
        ctx.ellipse(x, y, particle.size * 2, particle.size, t + particle.phase, 0, TAU);
        ctx.fill();
      } else if (particle.mode === 'firefly') {
        const g = ctx.createRadialGradient(x, y, 0, x, y, 8);
        g.addColorStop(0, withAlpha(particle.color, .9));
        g.addColorStop(1, withAlpha(particle.color, 0));
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(x, y, 8, 0, TAU); ctx.fill();
      } else if (particle.mode === 'bubble') {
        ctx.strokeStyle = withAlpha(particle.color, .7);
        ctx.lineWidth = 1;
        ctx.beginPath(); ctx.arc(x, y, particle.size * 2, 0, TAU); ctx.stroke();
      } else {
        ctx.fillStyle = particle.color;
        ctx.beginPath(); ctx.arc(x, y, particle.size, 0, TAU); ctx.fill();
      }
      ctx.restore();
    }
  }

  function drawArenaApron(ctx, now) {
    const arena = battle.arena;
    const top = VIEW.bottom + 6;
    const grad = ctx.createLinearGradient(0, top, 0, VIEW.h);
    grad.addColorStop(0, '#12203a');
    grad.addColorStop(.45, '#0a1426');
    grad.addColorStop(1, '#04080f');
    ctx.fillStyle = grad;
    ctx.fillRect(0, top, VIEW.w, VIEW.h - top);

    // iron-trimmed lip
    ctx.fillStyle = withAlpha(arena.stone, .85);
    ctx.fillRect(0, top, VIEW.w, 3);
    ctx.fillStyle = 'rgba(255,231,164,.5)';
    ctx.fillRect(0, top + 3, VIEW.w, 1);

    // stone courses fading into shadow
    for (let row = 0; row < 3; row++) {
      const y = top + 10 + row * 16;
      const offset = row % 2 ? 22 : 0;
      for (let col = 0; col < 24; col++) {
        const x = col * 46 + offset - 20;
        ctx.fillStyle = withAlpha(arena.stone, .05 - row * .012);
        roundRectPath(ctx, x, y, 42, 13, 2);
        ctx.fill();
      }
    }

    // corner braziers
    for (const [bx, flip] of [[54, 1], [946, -1]]) {
      const flick = .8 + Math.sin(now * .013 + bx) * .12 + Math.sin(now * .021 + bx * .7) * .08;
      const fx = bx, fy = top + 30;
      const halo = ctx.createRadialGradient(fx, fy - 26, 2, fx, fy - 26, 62);
      halo.addColorStop(0, withAlpha(arena.accent, .38 * flick));
      halo.addColorStop(1, withAlpha(arena.accent, 0));
      ctx.fillStyle = halo;
      ctx.beginPath(); ctx.arc(fx, fy - 26, 62, 0, TAU); ctx.fill();
      // bowl
      ctx.fillStyle = '#241a12';
      ctx.beginPath();
      ctx.moveTo(fx - 15, fy - 14);
      ctx.lineTo(fx + 15, fy - 14);
      ctx.lineTo(fx + 9, fy);
      ctx.lineTo(fx - 9, fy);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = withAlpha(arena.stone, .7);
      ctx.lineWidth = 1.4;
      ctx.stroke();
      ctx.fillStyle = withAlpha(arena.stone, .35);
      ctx.fillRect(fx - 2, fy, 4, 20);
      // flame
      ctx.fillStyle = withAlpha('#ffb347', .9);
      ctx.beginPath();
      ctx.moveTo(fx - 8, fy - 14);
      ctx.quadraticCurveTo(fx - 3, fy - 26 - 6 * flick, fx, fy - 32 - 10 * flick);
      ctx.quadraticCurveTo(fx + 4, fy - 24 - 4 * flick, fx + 8, fy - 14);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = withAlpha('#fff0b8', .95);
      ctx.beginPath();
      ctx.moveTo(fx - 4, fy - 14);
      ctx.quadraticCurveTo(fx - 1, fy - 22, fx + 1, fy - 26 - 5 * flick);
      ctx.quadraticCurveTo(fx + 3, fy - 20, fx + 5, fy - 14);
      ctx.closePath();
      ctx.fill();
    }

    // engraved nameplate
    const cx = VIEW.w / 2, py = VIEW.bottom + 44;
    const plateW = 208, plateH = 26;
    const plate = ctx.createLinearGradient(0, py, 0, py + plateH);
    plate.addColorStop(0, 'rgba(28,44,72,.92)');
    plate.addColorStop(1, 'rgba(8,14,26,.95)');
    ctx.fillStyle = plate;
    roundRectPath(ctx, cx - plateW / 2, py, plateW, plateH, 6);
    ctx.fill();
    ctx.strokeStyle = withAlpha(arena.stone, .55);
    ctx.lineWidth = 1.4;
    ctx.stroke();
    ctx.strokeStyle = withAlpha(arena.glow, .25);
    ctx.lineWidth = 1;
    roundRectPath(ctx, cx - plateW / 2 + 3, py + 3, plateW - 6, plateH - 6, 4);
    ctx.stroke();
    ctx.fillStyle = withAlpha(arena.glow, .82);
    ctx.font = '900 10px Nunito, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(arena.short, cx, py + plateH / 2 + .5);
  }

  function drawDeployZone(ctx) {
    if (!battle || !battle.selectedId) return;
    const card = byId(battle.selectedId);
    if (!card || card.type !== 'troop') return;
    const zone = [project(18, GAME.deployLine), project(782, GAME.deployLine), project(782, 462), project(18, 462)];
    fillPolygon(ctx, zone, 'rgba(70,178,255,.055)');
    const riverLine = [project(18, GAME.deployLine), project(782, GAME.deployLine)];
    ctx.save();
    ctx.strokeStyle = 'rgba(126,220,255,.45)';
    ctx.lineWidth = 2;
    ctx.setLineDash([8, 7]);
    ctx.beginPath(); ctx.moveTo(riverLine[0].x, riverLine[0].y); ctx.lineTo(riverLine[1].x, riverLine[1].y); ctx.stroke();
    ctx.restore();
  }

  function drawDeployPreview(ctx) {
    if (!battle || !battle.selectedId || !battle.pointer) return;
    const card = byId(battle.selectedId);
    if (!card) return;
    const p = project(battle.pointer.x, battle.pointer.y);
    const valid = card.type === 'spell' || battle.pointer.y >= GAME.deployLine;
    const radius = (card.type === 'spell' ? card.radius : 34) * p.s;
    ctx.save();
    ctx.strokeStyle = valid ? '#9dff9f' : '#ff7d7d';
    ctx.fillStyle = valid ? 'rgba(141,255,139,.1)' : 'rgba(255,100,100,.1)';
    ctx.lineWidth = 2;
    ctx.setLineDash([6, 6]);
    ctx.beginPath(); ctx.ellipse(p.x, p.y, radius, radius * .45, 0, 0, TAU); ctx.fill(); ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = valid ? '#d6ffd0' : '#ffc4c4';
    ctx.font = '900 10px Nunito, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(valid ? `DEPLOY · ${card.cost}⚗` : 'YOUR SIDE ONLY', p.x, p.y - radius * .55);
    ctx.restore();
  }

  function drawVignette(ctx) {
    const vignette = ctx.createRadialGradient(500, 330, 220, 500, 350, 720);
    vignette.addColorStop(0, 'rgba(0,0,0,0)');
    vignette.addColorStop(.72, 'rgba(0,0,0,.12)');
    vignette.addColorStop(1, 'rgba(0,0,0,.52)');
    ctx.fillStyle = vignette;
    ctx.fillRect(0, 0, VIEW.w, VIEW.h);
    const top = ctx.createLinearGradient(0, 0, 0, 80);
    top.addColorStop(0, 'rgba(0,0,0,.3)');
    top.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = top;
    ctx.fillRect(0, 0, VIEW.w, 80);
  }

  /* ============================================================
     INTERACTIONS
     ============================================================ */
  function claimQuest() {
    if (save.questProgress < 3) { toast('Finish the daily quest first'); return; }
    if (save.questClaimed) { toast('Quest reward already claimed'); return; }
    save.questClaimed = true;
    save.gold += 80;
    save.xp = Math.min(3000, save.xp + 30);
    syncStats();
    toast('Daily quest complete — +80 gold');
    sfx('chest');
  }

  function toggleSound() {
    save.sound = !save.sound;
    persist();
    const btn = $('#sound-toggle');
    if (btn) {
      btn.classList.toggle('muted', !save.sound);
      btn.textContent = save.sound ? '♫' : '🔇';
      btn.setAttribute('aria-label', save.sound ? 'Mute sound' : 'Unmute sound');
    }
    if (save.sound) sfx('click');
  }

  function chooseHandCard(index) {
    if (!battle || battle.phase !== 'running') { toast('The battle is starting!'); return; }
    const id = battle.hand[index];
    const card = byId(id);
    if (!card) return;
    if (battle.selectedIndex === index) {
      battle.selectedIndex = -1;
      battle.selectedId = null;
    } else {
      battle.selectedIndex = index;
      battle.selectedId = id;
      if (battle.elixir < card.cost) toast(`${card.name} needs ${card.cost} elixir`);
      sfx('click');
    }
    renderHand();
  }

  function closeModal() {
    if (battle && battle.ended) { exitBattle(); return; }
    hideModal();
  }

  document.addEventListener('click', (event) => {
    const target = event.target;

    const screenBtn = target.closest('[data-screen]');
    if (screenBtn) {
      const name = screenBtn.dataset.screen;
      if (name === 'battle') startBattle(save.arena);
      else setScreen(name);
      return;
    }

    if (event.target.closest('#battle-button')) { startBattle(save.arena); return; }
    if (event.target.closest('#leave-battle')) { leaveBattleFlow(); return; }
    if (event.target.closest('#sound-toggle')) { toggleSound(); return; }
    if (event.target.closest('#quest-claim')) { claimQuest(); return; }
    if (event.target.closest('#auto-deck')) { autoDeck(); return; }
    if (event.target.closest('#buy-chest')) { openChest('shop'); return; }
    if (event.target.closest('#modal-close')) { closeModal(); return; }
    if (event.target.closest('.modal-backdrop')) { closeModal(); return; }

    const plus = target.closest('[data-plus]');
    if (plus) {
      toast(plus.dataset.plus === 'gems' ? 'Gem offers are on the way!' : 'Gold offers refresh daily — check the shop');
      setScreen('shop');
      return;
    }

    const chest = target.closest('[data-chest]');
    if (chest) {
      const kind = chest.dataset.chest;
      if (kind === 'wood') openChest('wood');
      else if (kind === 'silver') toast('Silver chest unlocks in 2h 18m');
      else toast('Win a battle to earn another chest');
      return;
    }

    const buy = target.closest('[data-buy]');
    if (buy) { buyOffer(buy.dataset.buy); return; }

    const cardBtn = target.closest('[data-card]');
    if (cardBtn) { deckToggle(cardBtn.dataset.card); return; }

    const removeBtn = target.closest('[data-remove]');
    if (removeBtn) { deckToggle(removeBtn.dataset.remove); return; }

    const emptySlot = target.closest('[data-empty]');
    if (emptySlot) { toast('Choose a card from your collection below'); return; }

    const filterBtn = target.closest('.filter[data-filter]');
    if (filterBtn) {
      filter = filterBtn.dataset.filter;
      $$('.filter').forEach(b => b.classList.toggle('active', b === filterBtn));
      renderCollection();
      sfx('click');
      return;
    }

    const openArena = target.closest('[data-open-arena]');
    if (openArena) {
      previewArenaId = openArena.dataset.openArena;
      renderArenas();
      sfx('click');
      return;
    }

    const gotoArena = target.closest('[data-go-arena]');
    if (gotoArena) {
      previewArenaId = gotoArena.dataset.goArena;
      setScreen('arenas');
      renderArenas();
      return;
    }

    const setHome = target.closest('[data-set-arena]');
    if (setHome) { setArena(setHome.dataset.setArena); return; }

    const battleHere = target.closest('[data-battle-arena]');
    if (battleHere) { startBattle(battleHere.dataset.battleArena); return; }

    const rematch = target.closest('[data-rematch]');
    if (rematch) { startBattle(rematch.dataset.rematch); return; }

    if (target.closest('[data-battle-done]')) { exitBattle(); return; }
    if (target.closest('[data-forfeit]')) {
      hideModal();
      if (battle && !battle.ended) finishBattle('loss');
      return;
    }
    if (target.closest('[data-close]')) { hideModal(); return; }

    const handCard = target.closest('[data-hand]');
    if (handCard) { chooseHandCard(Number(handCard.dataset.hand)); return; }
  });

  document.addEventListener('input', (event) => {
    if (event.target.id === 'card-search') {
      searchTerm = event.target.value || '';
      renderCollection();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      const modal = $('#modal');
      if (modal && modal.classList.contains('show')) { closeModal(); return; }
      if (activeScreen === 'battle') leaveBattleFlow();
    }
    if (activeScreen === 'battle' && battle && battle.phase === 'running' && /^[1-4]$/.test(event.key)) {
      chooseHandCard(Number(event.key) - 1);
    }
  });

  const battleCanvas = $('#arena-canvas');
  if (battleCanvas) {
    battleCanvas.addEventListener('pointerdown', onArenaPointerDown);
    battleCanvas.addEventListener('pointermove', onArenaPointerMove);
    battleCanvas.addEventListener('pointerleave', () => { if (battle) battle.pointer = null; });
    battleCanvas.addEventListener('contextmenu', event => event.preventDefault());
  }

  window.addEventListener('resize', () => {
    if (activeScreen === 'battle' && battle) drawBattle(performance.now());
    if (activeScreen === 'home') drawArenaScene($('#hero-canvas'), currentArena(), performance.now());
    if (activeScreen === 'arenas') drawArenaScene($('#arena-preview-canvas'), previewArena(), performance.now());
  });

  /* ============================================================
     MAIN LOOP
     ============================================================ */
  function frame(now) {
    const elapsed = Math.min(1, Math.max(0, (now - (lastFrame || now)) / 1000));
    lastFrame = now;

    if (activeScreen === 'battle' && battle) {
      // Fixed simulation steps keep game speed stable even when the render
      // rate drops on low-end devices or software rendering.
      let remaining = elapsed;
      let steps = 0;
      while (remaining > 0 && steps < 20) {
        const step = Math.min(.05, remaining);
        updateBattle(step);
        remaining -= step;
        steps += 1;
      }
      updateBattleHud();
      drawBattle(now);
    } else if (activeScreen === 'home') {
      drawArenaScene($('#hero-canvas'), currentArena(), now);
    } else if (activeScreen === 'arenas') {
      drawArenaScene($('#arena-preview-canvas'), previewArena(), now);
    }
    requestAnimationFrame(frame);
  }

  /* ============================================================
     INIT
     ============================================================ */
  function init() {
    paintStaticArt();
    syncStats();
    renderCollection();
    renderArenas();
    renderProfile();
    updateShopTimer();
    setInterval(updateShopTimer, 1000);
    const sound = $('#sound-toggle');
    if (sound) {
      sound.classList.toggle('muted', !save.sound);
      sound.textContent = save.sound ? '♫' : '🔇';
    }
    if (!localStorage.getItem('realm-rivals-save')) persist();
    requestAnimationFrame(frame);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();
