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

  function arenaForTrophies(trophies) {
    let result = ARENAS[0];
    for (const arena of ARENAS) if (trophies >= arena.req) result = arena;
    return result;
  }
  const currentArena = () => ARENAS.find(a => a.id === save.arena) || arenaForTrophies(save.trophies);
  const previewArena = () => ARENAS.find(a => a.id === previewArenaId) || currentArena();
  const nextArena = () => ARENAS.find(a => a.req > save.trophies) || null;
  const arenaNumber = id => ARENAS.findIndex(a => a.id === id) + 1;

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
    setText('#hero-next', next ? `NEXT · ${fmt(next.req)} 🏆` : 'LEGENDARY LEAGUE');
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
      target.innerHTML = deck.map(c => `<div class="mini-card" style="--card-color:${c.color}" title="${c.name}"><span>${c.icon}</span><b>${c.cost}</b></div>`).join('');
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
        <div class="log-info"><b>${resultLabel(h.result)}</b><small>vs. ${h.opponent || 'Rival'} · ${timeAgo(h.ts)} · 👑 ${crowns[0]}:${crowns[1]}</small></div>
        <span class="log-delta ${cls}">${h.delta > 0 ? '+' : ''}${h.delta} 🏆</span></div>`;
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
        <span class="mini-road-emblem">${a.emblem}</span>
        <b>${a.name}</b>
        <small>${active ? 'ACTIVE' : unlocked ? `${fmt(a.req)} 🏆` : `🔒 ${fmt(a.req)}`}</small>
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
        <span class="history-crowns">${crowns[0]} : ${crowns[1]} 👑</span>
        <span class="history-delta ${cls}">${h.delta > 0 ? '+' : ''}${h.delta} 🏆</span></div>`;
    }).join('') : '<div class="empty-state">Your battle log is empty. The arena awaits.</div>';
  }

  function renderMilestones() {
    const target = $('#milestone-list');
    if (!target) return;
    const list = [
      { icon: '🌱', title: 'First steps', desc: 'Win your first battle', cur: save.wins, goal: 1 },
      { icon: '🛡️', title: 'Protector of the grove', desc: 'Destroy 25 enemy towers', cur: save.towersDestroyed, goal: 25 },
      { icon: '👑', title: 'On the throne', desc: 'Reach 1,500 trophies', cur: save.trophies, goal: 1500 },
      { icon: '🗺️', title: 'World traveler', desc: 'Battle in 4 different arenas', cur: new Set((save.history || []).map(h => h.arena).filter(Boolean)).size, goal: 4 }
    ];
    target.innerHTML = list.map(m => {
      const done = m.cur >= m.goal;
      const pct = clamp(m.cur / m.goal * 100, 0, 100);
      return `<div class="milestone"><span>${m.icon}</span>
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
  function cardMarkup(card, inDeck = false) {
    const owned = save.owned.includes(card.id);
    return `<button class="game-card rarity-${card.rarity || 'common'} ${inDeck ? 'in-deck' : ''} ${owned ? '' : 'locked-card'}" data-card="${card.id}" style="--card-color:${card.color}" title="${card.name}">
      <span class="card-glow"></span>
      <span class="card-cost">${card.cost}</span>
      <span class="card-rarity">${(card.rarity || 'common').toUpperCase()}</span>
      <span class="card-portrait"><span>${card.icon}</span></span>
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
          <span class="slot-icon">${card.icon}</span>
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
          <span class="arena-thumb">${arena.emblem}</span>
          <span class="arena-node-info">
            <small>ARENA ${i + 1} · ${active ? 'ACTIVE' : isUnlocked ? 'UNLOCKED' : 'LOCKED'}</small>
            <b>${arena.name}</b>
            <span>${isUnlocked ? `${fmt(arena.req)}+ 🏆` : `Requires ${fmt(arena.req)} 🏆`}</span>
          </span>
          <span class="arena-check">${active ? '✓' : isUnlocked ? '›' : '🔒'}</span>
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
      ${isUnlocked ? '' : `<div class="arena-lock-badge">🔒 UNLOCKS AT ${fmt(arena.req)} 🏆</div>`}
      <div class="arena-detail-copy">
        <div class="arena-detail-top">
          <span class="arena-detail-num">ARENA ${idx} · ${arena.short}</span>
          <span class="arena-detail-range">${next ? `${fmt(arena.req)} – ${fmt(next.req - 1)} 🏆` : 'LEGENDARY LEAGUE'}</span>
        </div>
        <h2>${arena.name}</h2>
        <p class="arena-detail-tagline">${arena.tagline}</p>
        <div class="arena-perks">${arena.perks.map(p => `<span class="arena-perk">✦ ${p}</span>`).join('')}</div>
        <div class="arena-detail-actions">
          ${isUnlocked
            ? `<button class="btn" data-battle-arena="${arena.id}">⚔ BATTLE HERE</button>`
            : '<button class="btn btn-ghost" disabled>🔒 LOCKED</button>'}
          ${isUnlocked && !active ? `<button class="btn btn-ghost" data-set-arena="${arena.id}">SET AS HOME</button>` : ''}
          <span class="arena-detail-note ${isUnlocked ? '' : 'locked'}">${isUnlocked ? (active ? '★ YOUR ACTIVE ARENA' : `${fmt(arena.req)} trophies to enter`) : `Reach ${fmt(arena.req)} trophies to unlock`}</span>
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
      <div class="modal-icon">🎁</div>
      <h2>Chest opened!</h2>
      <p>Your adventure has uncovered a little treasure.</p>
      <div class="modal-rewards">
        <div class="reward-row"><span>🪙</span>Gold<b>+${fmt(gold)}</b></div>
        ${gems ? `<div class="reward-row"><span>💎</span>Gems<b>+${gems}</b></div>` : ''}
        ${unique.map(card => `<div class="reward-row"><span>${card.icon}</span>${card.name}<b>×${picks.filter(p => p.id === card.id).length}</b></div>`).join('')}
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
    const ctx = prepCanvas(canvas, 1000, 600);
    if (!ctx) return;
    const idx = ARENAS.findIndex(a => a.id === arena.id);
    const dark = idx === 1 || idx === 3 || idx === 5 || idx === 6 || idx === 7;

    const sky = ctx.createLinearGradient(0, 0, 0, 600);
    sky.addColorStop(0, arena.sky[0]);
    sky.addColorStop(.55, arena.sky[1]);
    sky.addColorStop(1, withAlpha(arena.field[1], .9));
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, 1000, 600);

    if (dark) {
      for (let i = 0; i < 66; i++) {
        const x = (i * 137 + 41) % 1000;
        const y = (i * 61 + 17) % 320;
        ctx.globalAlpha = .2 + (i % 5) * .12;
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(x, y, i % 7 === 0 ? 1.6 : .8, 0, TAU);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    }

    // sun / moon
    const sunX = 812, sunY = 104;
    const glow = ctx.createRadialGradient(sunX, sunY, 4, sunX, sunY, 190);
    glow.addColorStop(0, withAlpha(arena.glow, .85));
    glow.addColorStop(.25, withAlpha(arena.accent, .3));
    glow.addColorStop(1, withAlpha(arena.accent, 0));
    ctx.fillStyle = glow;
    ctx.beginPath(); ctx.arc(sunX, sunY, 190, 0, TAU); ctx.fill();
    ctx.fillStyle = withAlpha(arena.glow, .9);
    ctx.beginPath(); ctx.arc(sunX, sunY, dark ? 34 : 43, 0, TAU); ctx.fill();
    if (dark) {
      ctx.fillStyle = withAlpha(arena.sky[0], .96);
      ctx.beginPath(); ctx.arc(sunX + 13, sunY - 9, 31, 0, TAU); ctx.fill();
    }

    // clouds
    for (let i = 0; i < 6; i++) {
      const speed = .007 + (i % 3) * .003;
      const x = ((i * 260 + now * speed * (i % 2 ? 1 : -1)) % 1320 + 1320) % 1320 - 180;
      const y = 86 + (i * 67) % 180;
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
    drawRidge(ctx, 452, 150, withAlpha(arena.field[1], .32), idx * 90 + 20);
    drawRidge(ctx, 486, 105, withAlpha(arena.field[1], .55), idx * 90 + 250);

    // ground haze
    const haze = ctx.createLinearGradient(0, 430, 0, 600);
    haze.addColorStop(0, withAlpha(arena.field[0], 0));
    haze.addColorStop(.45, withAlpha(arena.field[0], .35));
    haze.addColorStop(1, withAlpha(arena.deep, .85));
    ctx.fillStyle = haze;
    ctx.fillRect(0, 430, 1000, 170);

    // floating island
    drawFloatingIsland(ctx, 700, 385, arena, now, idx);

    // lake / lava pool below
    ctx.globalAlpha = .65;
    const pool = ctx.createLinearGradient(0, 530, 0, 600);
    pool.addColorStop(0, withAlpha(arena.water[0], .15));
    pool.addColorStop(1, withAlpha(arena.water[1], .8));
    ctx.fillStyle = pool;
    ctx.beginPath(); ctx.ellipse(560, 570, 470, 52, 0, 0, TAU); ctx.fill();
    ctx.globalAlpha = 1;

    // foreground mist
    const fog = ctx.createLinearGradient(0, 470, 0, 600);
    fog.addColorStop(0, withAlpha(arena.sky[1], 0));
    fog.addColorStop(1, withAlpha(arena.sky[1], .62));
    ctx.fillStyle = fog;
    ctx.fillRect(0, 470, 1000, 130);

    // drifting motes
    for (let i = 0; i < 22; i++) {
      const x = (i * 151 + now * .012 * (i % 2 ? 1 : -1)) % 1000;
      const y = 300 + (i * 71) % 260 + Math.sin(now * .001 + i) * 8;
      ctx.globalAlpha = .25 + (i % 4) * .1;
      ctx.fillStyle = arena.glow;
      ctx.beginPath();
      ctx.arc((x + 1000) % 1000, y, 1 + (i % 3), 0, TAU);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  function drawFloatingIsland(ctx, cx, cy, arena, now, idx) {
    const bob = Math.sin(now / 1500 + idx) * 7;
    cy += bob;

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

    // props behind castle
    drawSceneProp(ctx, arena.prop, cx - 198, cy - 32, .9, arena, now);
    drawSceneProp(ctx, arena.prop, cx + 196, cy - 38, 1.0, arena, now);
    drawSceneProp(ctx, arena.prop, cx - 124, cy + 15, .52, arena, now);
    drawSceneProp(ctx, arena.prop, cx + 138, cy + 18, .58, arena, now);

    // castle
    drawSceneCastle(ctx, cx, cy - 22, 1, arena, now);

    // emblem medallion
    drawSceneEmblem(ctx, cx, cy - 246 + Math.sin(now / 700) * 4, arena);

    // floating side rocks
    const rocks = [[cx - 318, cy + 30, .55], [cx + 320, cy + 62, .42], [cx - 286, cy + 160, .3], [cx + 292, cy + 170, .36]];
    rocks.forEach(([x, y, s], i) => {
      ctx.save();
      ctx.translate(x, y + Math.sin(now / 1200 + i) * 5);
      ctx.scale(s, s);
      fillPolygon(ctx, [[-28, -4], [25, -10], [22, 18], [2, 44], [-22, 22]], '#463c4d', 'rgba(255,255,255,.12)');
      ctx.fillStyle = withAlpha(arena.field[0], .65);
      ctx.beginPath(); ctx.ellipse(0, -8, 28, 10, 0, 0, TAU); ctx.fill();
      ctx.restore();
    });
  }

  function drawSceneCastle(ctx, x, baseY, scale, arena, now) {
    ctx.save();
    ctx.translate(x, baseY);
    ctx.scale(scale, scale);

    const stone = arena.prop === 'bone' ? '#91899c' : '#d9e0ea';
    const stoneShade = arena.prop === 'bone' ? '#625a70' : '#97a5ba';
    const stoneDark = arena.prop === 'bone' ? '#403a50' : '#697a94';
    const roof = arena.deep;
    const roofLight = arena.accent;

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
    const icon = info.result === 'win' ? '🏆' : info.result === 'loss' ? '🛡️' : '🤝';
    const blurb = info.result === 'win'
      ? 'The grove sings your name. Your legend grows.'
      : info.result === 'loss'
        ? 'Every champion learns from a hard-fought match.'
        : 'Two crowns clash and neither yields. An honorable draw.';
    const deltaText = info.delta > 0 ? `+${info.delta} trophies` : info.delta < 0 ? `${info.delta} trophies` : 'No trophy change';
    showModal(`
      <div class="modal-icon">${icon}</div>
      <h2>${label}</h2>
      <div class="modal-crowns"><span class="blue">${info.crowns.blue}</span> 👑 : 👑 <span class="red">${info.crowns.red}</span></div>
      <p>${blurb}</p>
      <div class="modal-reward">${deltaText} &nbsp;·&nbsp; +${fmt(info.gold)} gold</div>
      ${info.newArena ? `<div class="modal-new-arena"><span>${info.newArena.emblem}</span><div><b>New arena unlocked!</b><small>${info.newArena.name} · ARENA ${arenaNumber(info.newArena.id)}</small></div></div>` : ''}
      <div class="modal-actions">
        <button class="modal-action ghost" data-battle-done>HOME</button>
        <button class="modal-action" data-rematch="${info.arenaId}">REMATCH</button>
      </div>`);
  }

  function leaveBattleFlow() {
    if (!battle) { setScreen('home'); return; }
    if (battle.phase === 'countdown' || battle.ended) { exitBattle(); return; }
    showModal(`
      <div class="modal-icon">🚪</div>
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
        <span class="b-icon">${card.icon}</span>
        <span class="b-name">${card.name}</span>
        <span class="b-type">${card.type === 'spell' ? 'SPELL' : 'TROOP'}</span>
      </button>`;
    }).join('');
    const nextId = battle.queue[0] || battle.cycle[0];
    const next = byId(nextId);
    const nextNode = $('#next-card');
    if (nextNode && next) {
      nextNode.textContent = next.icon;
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

  function drawRiver(ctx, now) {
    const arena = battle.arena;
    const top = GAME.riverTop, bottom = GAME.riverBottom;
    const bankTop = [project(0, top - 15), project(800, top - 15), project(800, top), project(0, top)];
    const bankBottom = [project(0, bottom), project(800, bottom), project(800, bottom + 15), project(0, bottom + 15)];
    fillPolygon(ctx, bankTop, withAlpha(arena.stone, .6));
    fillPolygon(ctx, bankBottom, withAlpha(arena.stone, .6));
    fillPolygon(ctx, bankTop, withAlpha('#ffffff', .1));
    fillPolygon(ctx, bankBottom, withAlpha('#000000', .16));

    const river = [project(0, top), project(800, top), project(800, bottom), project(0, bottom)];
    const water = ctx.createLinearGradient(0, project(0, top).y, 0, project(0, bottom).y);
    water.addColorStop(0, arena.water[1]);
    water.addColorStop(.45, arena.water[0]);
    water.addColorStop(.62, arena.water[0]);
    water.addColorStop(1, arena.water[1]);
    fillPolygon(ctx, river, water);

    ctx.save();
    pathPolygon(ctx, river);
    ctx.clip();

    // edge shadow + centre glow give the water depth
    const topY = project(0, top).y, bottomY = project(0, bottom).y;
    const depth = ctx.createLinearGradient(0, topY, 0, bottomY);
    depth.addColorStop(0, 'rgba(0,0,0,.34)');
    depth.addColorStop(.24, 'rgba(0,0,0,0)');
    depth.addColorStop(.76, 'rgba(0,0,0,0)');
    depth.addColorStop(1, 'rgba(0,0,0,.34)');
    ctx.fillStyle = depth;
    ctx.fillRect(0, topY, VIEW.w, bottomY - topY);

    const shimmer = ctx.createRadialGradient(500, (topY + bottomY) / 2, 4, 500, (topY + bottomY) / 2, 460);
    shimmer.addColorStop(0, withAlpha(arena.glow, .3));
    shimmer.addColorStop(.6, withAlpha(arena.glow, .08));
    shimmer.addColorStop(1, withAlpha(arena.glow, 0));
    ctx.fillStyle = shimmer;
    ctx.fillRect(0, topY, VIEW.w, bottomY - topY);

    for (let i = 0; i < 44; i++) {
      const y = top + 5 + (i * 17) % (bottom - top - 8);
      const x = ((i * 137 + now * .035) % 940) - 70;
      const a = project(x, y);
      const b = project(x + 18, y);
      ctx.strokeStyle = withAlpha(i % 3 ? '#ffffff' : arena.glow, .2 + (i % 4) * .06);
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.quadraticCurveTo((a.x + b.x) / 2, a.y - 2, b.x, b.y);
      ctx.stroke();
    }
    // drifting glints
    for (let i = 0; i < 9; i++) {
      const gx = ((i * 211 + now * .012 * (i % 2 ? 1 : -1)) % 1000 + 1000) % 1000;
      const gy = topY + 12 + (i * 31) % Math.max(8, bottomY - topY - 24);
      ctx.fillStyle = withAlpha('#ffffff', .18 + (i % 3) * .1);
      ctx.beginPath();
      ctx.ellipse(gx, gy, 5 + (i % 3) * 2, 1.3, 0, 0, TAU);
      ctx.fill();
    }
    if (arena.prop === 'ember' || arena.prop === 'dragon') {
      const lava = ctx.createLinearGradient(0, topY, 0, bottomY);
      lava.addColorStop(0, withAlpha(arena.accent, .34));
      lava.addColorStop(.5, withAlpha('#ff5d2e', .2));
      lava.addColorStop(1, withAlpha(arena.accent, .3));
      ctx.fillStyle = lava;
      ctx.fillRect(0, topY, VIEW.w, bottomY - topY);
    }
    ctx.restore();

    pathPolygon(ctx, river);
    ctx.strokeStyle = withAlpha('#0b1524', .55);
    ctx.lineWidth = 4;
    ctx.stroke();
    pathPolygon(ctx, river);
    ctx.strokeStyle = withAlpha(arena.glow, .4);
    ctx.lineWidth = 1.4;
    ctx.stroke();
  }

  function drawBridge(ctx, x1, x2, arena, now) {
    const yTop = 190, yBottom = 290;
    const a = project(x1, yTop), b = project(x2, yTop), c = project(x2, yBottom), d = project(x1, yBottom);
    fillPolygon(ctx, [[a.x + 5, a.y + 12], [b.x + 5, b.y + 12], [c.x + 5, c.y + 12], [d.x + 5, d.y + 12]], 'rgba(0,0,0,.3)');
    const wood = ctx.createLinearGradient(0, a.y, 0, c.y);
    wood.addColorStop(0, '#9a6a33');
    wood.addColorStop(.5, '#d2a05c');
    wood.addColorStop(1, '#7d4a1d');
    fillPolygon(ctx, [[a.x, a.y], [b.x, b.y], [c.x, c.y], [d.x, d.y]], wood, '#4a2e10', 2);
    for (let y = yTop + 6; y < yBottom - 3; y += 10) {
      const p1 = project(x1 + 3, y);
      const p2 = project(x2 - 3, y);
      ctx.strokeStyle = 'rgba(67,38,9,.55)';
      ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(p1.x, p1.y); ctx.lineTo(p2.x, p2.y); ctx.stroke();
      ctx.strokeStyle = 'rgba(255,226,164,.14)';
      ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(p1.x, p1.y - 1.6); ctx.lineTo(p2.x, p2.y - 1.6); ctx.stroke();
    }
    // centre plank highlight
    const midTop = project((x1 + x2) / 2, yTop);
    const midBot = project((x1 + x2) / 2, yBottom);
    ctx.strokeStyle = 'rgba(255,232,178,.18)';
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(midTop.x, midTop.y + 6); ctx.lineTo(midBot.x, midBot.y - 6); ctx.stroke();
    // stone footings at both ends
    for (const [fy, fs] of [[yTop - 2, .7], [yBottom + 2, 1]]) {
      const f1 = project(x1, fy), f2 = project(x2, fy);
      ctx.fillStyle = withAlpha(arena.stone, .9);
      roundRectPath(ctx, f1.x - 4, f1.y - 4 * fs, (f2.x - f1.x) + 8, 8 * fs, 3);
      ctx.fill();
      ctx.strokeStyle = 'rgba(10,19,34,.55)';
      ctx.lineWidth = 1.2;
      ctx.stroke();
    }
    for (const x of [x1 + 5, x2 - 5]) {
      const p1 = project(x, yTop);
      const p2 = project(x, yBottom);
      ctx.strokeStyle = '#4d3113';
      ctx.lineWidth = 5;
      ctx.beginPath(); ctx.moveTo(p1.x, p1.y); ctx.lineTo(p2.x, p2.y); ctx.stroke();
      ctx.strokeStyle = withAlpha(arena.glow, .6);
      ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(p1.x, p1.y); ctx.lineTo(p2.x, p2.y); ctx.stroke();
      for (const y of [198, 240, 282]) {
        const p = project(x, y);
        ctx.fillStyle = '#5b3a17';
        ctx.beginPath(); ctx.arc(p.x, p.y, 3.4, 0, TAU); ctx.fill();
        ctx.fillStyle = withAlpha(arena.glow, .75);
        ctx.beginPath(); ctx.arc(p.x, p.y - 4, 1.6, 0, TAU); ctx.fill();
      }
    }
    // lanterns on the near corners
    for (const lx of [x1 - 3, x2 + 3]) {
      const post = project(lx, yBottom + 3);
      const top = project(lx, yBottom - 13);
      ctx.strokeStyle = '#3a2a17';
      ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.moveTo(post.x, post.y); ctx.lineTo(top.x, top.y); ctx.stroke();
      const flick = .82 + Math.sin(now * .011 + lx) * .16;
      const halo = ctx.createRadialGradient(top.x, top.y - 5, 1, top.x, top.y - 5, 26);
      halo.addColorStop(0, withAlpha(arena.glow, .55 * flick));
      halo.addColorStop(1, withAlpha(arena.glow, 0));
      ctx.fillStyle = halo;
      ctx.beginPath(); ctx.arc(top.x, top.y - 5, 26, 0, TAU); ctx.fill();
      ctx.fillStyle = '#2b2119';
      roundRectPath(ctx, top.x - 4, top.y - 10, 8, 9, 2);
      ctx.fill();
      ctx.fillStyle = withAlpha(arena.glow, .95);
      roundRectPath(ctx, top.x - 2.6, top.y - 8.4, 5.2, 6, 1.6);
      ctx.fill();
      ctx.fillStyle = '#e9d6a1';
      fillPolygon(ctx, [[top.x - 5, top.y - 10], [top.x, top.y - 14], [top.x + 5, top.y - 10]], '#e9d6a1');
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
    const grad = ctx.createLinearGradient(-w / 2, 0, w / 2, 0);
    grad.addColorStop(0, bodyDark);
    grad.addColorStop(.35, body);
    grad.addColorStop(.7, bodyLight);
    grad.addColorStop(1, bodyDark);
    roundRectPath(ctx, -w / 2, -h, w, h, 5 * s);
    ctx.fillStyle = grad; ctx.fill();
    ctx.strokeStyle = 'rgba(8,15,28,.72)'; ctx.lineWidth = 2; ctx.stroke();
    // stone bands
    ctx.strokeStyle = 'rgba(255,255,255,.16)';
    ctx.lineWidth = 1;
    for (let y = -h + 12 * s; y < -8 * s; y += 14 * s) {
      ctx.beginPath(); ctx.moveTo(-w / 2 + 3, y); ctx.lineTo(w / 2 - 3, y); ctx.stroke();
    }
    // battlements
    for (let i = -2; i <= 2; i++) {
      roundRectPath(ctx, i * (w / 5) - w / 12, -h - 10 * s, w / 6, 13 * s, 2 * s);
      ctx.fillStyle = bodyLight; ctx.fill();
      ctx.strokeStyle = 'rgba(8,15,28,.6)'; ctx.lineWidth = 1.4; ctx.stroke();
    }
    // door / window
    ctx.fillStyle = 'rgba(10,16,30,.75)';
    ctx.beginPath();
    ctx.moveTo(-7 * s, 0);
    ctx.lineTo(-7 * s, -20 * s);
    ctx.arc(0, -20 * s, 7 * s, Math.PI, 0);
    ctx.lineTo(7 * s, 0);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = withAlpha(battle.arena.glow, .7);
    ctx.fillRect(-3 * s, -18 * s, 6 * s, 5 * s);

    // flag
    const flagX = w / 2 + 2 * s;
    ctx.strokeStyle = '#2a2118';
    ctx.lineWidth = 2.5 * s;
    ctx.beginPath(); ctx.moveTo(flagX, -h - 8 * s); ctx.lineTo(flagX, -h - 36 * s); ctx.stroke();
    const wave = Math.sin(now * .004 + tower.x) * 3 * s;
    fillPolygon(ctx, [[flagX, -h - 35 * s], [flagX + 19 * s + wave, -h - 28 * s], [flagX, -h - 20 * s]], battle.arena.accent, withAlpha('#fff3c3', .5), 1);

    if (king) {
      const cy = -h - 20 * s;
      fillPolygon(ctx, [
        [-15 * s, cy + 8 * s], [-16 * s, cy - 7 * s], [-7 * s, cy + 1 * s], [0, cy - 12 * s],
        [7 * s, cy + 1 * s], [16 * s, cy - 7 * s], [15 * s, cy + 8 * s]
      ], '#ffd25b', '#fff2b0', 1.5);
      ctx.fillStyle = '#b5790d';
      ctx.beginPath(); ctx.arc(0, cy + 2 * s, 2.5 * s, 0, TAU); ctx.fill();
    }

    // health bar
    const hpRatio = tower.hp / tower.max;
    const barW = 54 * s;
    ctx.fillStyle = 'rgba(5,10,22,.8)';
    roundRectPath(ctx, -barW / 2, -h - 30 * s, barW, 6 * s, 3 * s); ctx.fill();
    ctx.fillStyle = blue ? '#6fd4ff' : '#ff858c';
    roundRectPath(ctx, -barW / 2 + 1.5, -h - 28.5 * s, (barW - 3) * hpRatio, 3 * s, 1.5 * s); ctx.fill();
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
    const scale = p.s * size * 1.5;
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

    // emoji face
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
