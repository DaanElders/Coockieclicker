/* ============================================================
   PRINCE MINI STAR CLICKER - Game Logic
   ============================================================ */

// ── Game State ──────────────────────────────────────────────
const state = {
  cookies: 0,
  totalCookies: 0,
  cookiesPerClick: 1,
  cookiesPerSecond: 0,
  buildings: {},
  purchasedUpgrades: new Set(),
  lastSave: Date.now(),
};

// ── Buildings Config ──────────────────────────────────────────
// 18 gebouwen, van goedkoop naar duur
const BUILDINGS = [
  {
    id: 'cursor',
    name: 'Magische Cursor',
    emoji: '👆',
    desc: 'Klikt automatisch sterren voor je',
    baseCps: 0.1,
    baseCost: 15,
    unlockAt: 0,
  },
  {
    id: 'elf',
    name: 'Sterrelf',
    emoji: '🧝',
    desc: 'Kleine elven verzamelen sterren',
    baseCps: 0.5,
    baseCost: 80,
    unlockAt: 10,
  },
  {
    id: 'grandma',
    name: 'Prins-Oma',
    emoji: '👵',
    desc: 'Bakt sterenkoekjes met liefde',
    baseCps: 1.2,
    baseCost: 200,
    unlockAt: 50,
  },
  {
    id: 'garden',
    name: 'Sterentuin',
    emoji: '🌸',
    desc: 'Kweekt gloeiende sterrenplanten',
    baseCps: 5,
    baseCost: 800,
    unlockAt: 150,
  },
  {
    id: 'mine',
    name: 'Sterrengroeve',
    emoji: '⛏️',
    desc: 'Graaft edelsterren uit de aardkorst',
    baseCps: 15,
    baseCost: 3000,
    unlockAt: 600,
  },
  {
    id: 'observatory',
    name: 'Sterrenwacht',
    emoji: '🔭',
    desc: 'Vangt sterren op uit de ruimte',
    baseCps: 35,
    baseCost: 10000,
    unlockAt: 2000,
  },
  {
    id: 'factory',
    name: 'Sterrenfabriek',
    emoji: '🏭',
    desc: 'Massaproductie van ministarren',
    baseCps: 80,
    baseCost: 35000,
    unlockAt: 8000,
  },
  {
    id: 'bank',
    name: 'Sterenbank',
    emoji: '🏦',
    desc: 'Investeer in sterrenaandelen',
    baseCps: 200,
    baseCost: 120000,
    unlockAt: 25000,
  },
  {
    id: 'laboratory',
    name: 'Kwantum Lab',
    emoji: '🔬',
    desc: 'Synthetiseert sterren op moleculair niveau',
    baseCps: 500,
    baseCost: 450000,
    unlockAt: 80000,
  },
  {
    id: 'temple',
    name: 'Sterentempel',
    emoji: '🛕',
    desc: 'Eeuwenoude rituelen roepen sterren op',
    baseCps: 1400,
    baseCost: 1500000,
    unlockAt: 250000,
  },
  {
    id: 'castle',
    name: 'Prins Kasteel',
    emoji: '🏰',
    desc: 'Een magisch kasteel dat sterren ademt',
    baseCps: 4000,
    baseCost: 6000000,
    unlockAt: 1000000,
  },
  {
    id: 'wizard',
    name: 'Sterentovenaar',
    emoji: '🧙',
    desc: 'Tovert sterren uit het niets',
    baseCps: 10000,
    baseCost: 20000000,
    unlockAt: 4000000,
  },
  {
    id: 'dragon',
    name: 'Sterendraak',
    emoji: '🐉',
    desc: 'Spuwt vuur dat sterren smeedt',
    baseCps: 30000,
    baseCost: 80000000,
    unlockAt: 15000000,
  },
  {
    id: 'portal',
    name: 'Sterrenportaal',
    emoji: '🌀',
    desc: 'Portaal naar de sterrengalerij-dimensie',
    baseCps: 100000,
    baseCost: 350000000,
    unlockAt: 60000000,
  },
  {
    id: 'spaceship',
    name: 'Sterrenruimteschip',
    emoji: '🚀',
    desc: 'Oogst sterren vlakbij verre melkwegstelsels',
    baseCps: 350000,
    baseCost: 1500000000,
    unlockAt: 250000000,
  },
  {
    id: 'timemachine',
    name: 'Tijdmachine',
    emoji: '⏰',
    desc: 'Haal sterren op uit de toekomst',
    baseCps: 1200000,
    baseCost: 7000000000,
    unlockAt: 1000000000,
  },
  {
    id: 'antimatter',
    name: 'Antimaterie Reactor',
    emoji: '⚛️',
    desc: 'Zet antimaterie om in pure sterrenenergie',
    baseCps: 5000000,
    baseCost: 35000000000,
    unlockAt: 5000000000,
  },
  {
    id: 'prism',
    name: 'Prisma van de Prins',
    emoji: '🌈',
    desc: 'Het ultieme sieraad van Prince Mini Star',
    baseCps: 25000000,
    baseCost: 200000000000,
    unlockAt: 25000000000,
  },
];

// ── Upgrades Config ───────────────────────────────────────────
const UPGRADES = [
  // ── Klik upgrades ──
  {
    id: 'star_touch',
    name: 'Sterentoets',
    emoji: '✨',
    desc: '+1 ster per klik',
    cost: 50,
    condition: () => state.totalCookies >= 5,
    effect: () => { state.cookiesPerClick += 1; },
  },
  {
    id: 'reinforced_fingers',
    name: 'Versterkte Vingers',
    emoji: '💪',
    desc: '+3 sterren per klik',
    cost: 250,
    condition: () => state.totalCookies >= 25,
    effect: () => { state.cookiesPerClick += 3; },
  },
  {
    id: 'star_gloves',
    name: 'Sterren-Handschoenen',
    emoji: '🧤',
    desc: 'Verdubbel klik kracht',
    cost: 1000,
    condition: () => state.totalCookies >= 150,
    effect: () => { state.cookiesPerClick *= 2; },
  },
  {
    id: 'turbo_click',
    name: 'Turbo Klik',
    emoji: '⚡',
    desc: '+10 sterren per klik',
    cost: 5000,
    condition: () => state.totalCookies >= 800,
    effect: () => { state.cookiesPerClick += 10; },
  },
  {
    id: 'royal_palm',
    name: 'Koninklijke Palm',
    emoji: '🫱',
    desc: '×3 klik kracht',
    cost: 75000,
    condition: () => state.totalCookies >= 15000,
    effect: () => { state.cookiesPerClick *= 3; },
  },
  {
    id: 'diamond_finger',
    name: 'Diamanten Vinger',
    emoji: '💎',
    desc: '+50 sterren per klik',
    cost: 600000,
    condition: () => state.totalCookies >= 120000,
    effect: () => { state.cookiesPerClick += 50; },
  },
  {
    id: 'galaxy_touch',
    name: 'Galactische Aanraking',
    emoji: '🌌',
    desc: '×5 klik kracht',
    cost: 10000000,
    condition: () => state.totalCookies >= 2000000,
    effect: () => { state.cookiesPerClick *= 5; },
  },
  {
    id: 'princes_signet',
    name: 'Zegelring van de Prins',
    emoji: '👑',
    desc: '+500 sterren per klik',
    cost: 100000000,
    condition: () => state.totalCookies >= 20000000,
    effect: () => { state.cookiesPerClick += 500; },
  },

  // ── Cursor upgrades ──
  {
    id: 'cursor_boost',
    name: 'Cursor Olie',
    emoji: '🖱️',
    desc: 'Cursors ×2 beter',
    cost: 200,
    condition: () => (state.buildings['cursor'] || 0) >= 1,
    effect: () => { applyBuildingMultiplier('cursor', 2); },
  },
  {
    id: 'cursor_ai',
    name: 'AI Cursor',
    emoji: '🤖',
    desc: 'Cursors ×3 beter',
    cost: 8000,
    condition: () => (state.buildings['cursor'] || 0) >= 10,
    effect: () => { applyBuildingMultiplier('cursor', 3); },
  },

  // ── Elf upgrades ──
  {
    id: 'elf_shoes',
    name: 'Elfenschoenen',
    emoji: '👟',
    desc: 'Elven ×2 sneller',
    cost: 500,
    condition: () => (state.buildings['elf'] || 0) >= 1,
    effect: () => { applyBuildingMultiplier('elf', 2); },
  },
  {
    id: 'elf_wings',
    name: 'Elfenvleugels',
    emoji: '🪽',
    desc: 'Elven ×3 sneller',
    cost: 15000,
    condition: () => (state.buildings['elf'] || 0) >= 5,
    effect: () => { applyBuildingMultiplier('elf', 3); },
  },

  // ── Oma upgrades ──
  {
    id: 'secret_recipe',
    name: 'Geheim Recept',
    emoji: '📜',
    desc: 'Prins-Oma\'s ×2 beter',
    cost: 2000,
    condition: () => (state.buildings['grandma'] || 0) >= 1,
    effect: () => { applyBuildingMultiplier('grandma', 2); },
  },
  {
    id: 'grandma_league',
    name: 'Oma-Prinses Kring',
    emoji: '👵✨',
    desc: 'Prins-Oma\'s ×3 efficiënter',
    cost: 40000,
    condition: () => (state.buildings['grandma'] || 0) >= 5,
    effect: () => { applyBuildingMultiplier('grandma', 3); },
  },

  // ── Sterentuin upgrades ──
  {
    id: 'star_fertilizer',
    name: 'Sterren-Mest',
    emoji: '🌱',
    desc: 'Sterentuin ×2 beter',
    cost: 12000,
    condition: () => (state.buildings['garden'] || 0) >= 1,
    effect: () => { applyBuildingMultiplier('garden', 2); },
  },
  {
    id: 'magic_water',
    name: 'Magisch Water',
    emoji: '💧',
    desc: 'Sterentuin ×2 beter',
    cost: 150000,
    condition: () => (state.buildings['garden'] || 0) >= 5,
    effect: () => { applyBuildingMultiplier('garden', 2); },
  },

  // ── Groeve upgrades ──
  {
    id: 'drill_bits',
    name: 'Diamantboren',
    emoji: '🔩',
    desc: 'Groeven ×2 beter',
    cost: 60000,
    condition: () => (state.buildings['mine'] || 0) >= 1,
    effect: () => { applyBuildingMultiplier('mine', 2); },
  },
  {
    id: 'dynamite',
    name: 'Sterrenlont',
    emoji: '💥',
    desc: 'Groeven ×2 beter',
    cost: 800000,
    condition: () => (state.buildings['mine'] || 0) >= 5,
    effect: () => { applyBuildingMultiplier('mine', 2); },
  },

  // ── Sterrenwacht upgrades ──
  {
    id: 'better_lens',
    name: 'Kristallen Lens',
    emoji: '🔭',
    desc: 'Sterrenwacht ×2 beter',
    cost: 150000,
    condition: () => (state.buildings['observatory'] || 0) >= 1,
    effect: () => { applyBuildingMultiplier('observatory', 2); },
  },

  // ── Fabriek upgrades ──
  {
    id: 'conveyor_belt',
    name: 'Gouden Lopende Band',
    emoji: '🏗️',
    desc: 'Fabrieken ×2 beter',
    cost: 500000,
    condition: () => (state.buildings['factory'] || 0) >= 1,
    effect: () => { applyBuildingMultiplier('factory', 2); },
  },
  {
    id: 'robot_workers',
    name: 'Robotarbeiders',
    emoji: '🦾',
    desc: 'Fabrieken ×3 beter',
    cost: 5000000,
    condition: () => (state.buildings['factory'] || 0) >= 10,
    effect: () => { applyBuildingMultiplier('factory', 3); },
  },

  // ── Kasteel upgrades ──
  {
    id: 'castle_moat',
    name: 'Sterenslotgracht',
    emoji: '🏰',
    desc: 'Kasteel ×2 beter',
    cost: 20000000,
    condition: () => (state.buildings['castle'] || 0) >= 1,
    effect: () => { applyBuildingMultiplier('castle', 2); },
  },

  // ── Draak upgrades ──
  {
    id: 'dragon_scale',
    name: 'Drakenschub',
    emoji: '🐉',
    desc: 'Draken ×2 beter',
    cost: 500000000,
    condition: () => (state.buildings['dragon'] || 0) >= 1,
    effect: () => { applyBuildingMultiplier('dragon', 2); },
  },

  // ── Globale bonussen ──
  {
    id: 'star_storm',
    name: 'Sterrenstorm',
    emoji: '🌪️',
    desc: '+20% alle CPS',
    cost: 400000,
    condition: () => state.totalCookies >= 100000,
    effect: () => { globalCpsMultiplier *= 1.2; },
  },
  {
    id: 'double_production',
    name: 'Dubbele Productie',
    emoji: '×2',
    desc: 'Verdubbel alle CPS',
    cost: 5000000,
    condition: () => state.totalCookies >= 1000000,
    effect: () => { globalCpsMultiplier *= 2; },
  },
  {
    id: 'royal_decree',
    name: 'Koninklijk Besluit',
    emoji: '📯',
    desc: '×3 alle CPS',
    cost: 50000000,
    condition: () => state.totalCookies >= 10000000,
    effect: () => { globalCpsMultiplier *= 3; },
  },
  {
    id: 'star_singularity',
    name: 'Sterren Singulariteit',
    emoji: '🌌',
    desc: '×5 alle CPS',
    cost: 500000000,
    condition: () => state.totalCookies >= 100000000,
    effect: () => { globalCpsMultiplier *= 5; },
  },
  {
    id: 'prince_blessing',
    name: 'Zegen van de Prins',
    emoji: '👑✨',
    desc: '×10 alle CPS',
    cost: 10000000000,
    condition: () => state.totalCookies >= 2000000000,
    effect: () => { globalCpsMultiplier *= 10; },
  },
];

// ── Milestones / Achievements ─────────────────────────────────
const MILESTONES = [
  { cookies: 1, emoji: '⭐', label: 'Eerste ster!' },
  { cookies: 50, emoji: '🌟', label: '50 sterren' },
  { cookies: 500, emoji: '✨', label: '500 glinstering' },
  { cookies: 5000, emoji: '🎉', label: '5K ster-feest' },
  { cookies: 50000, emoji: '🏆', label: 'Sterrenkoning' },
  { cookies: 500000, emoji: '💫', label: '500K Sterren!' },
  { cookies: 5000000, emoji: '🌠', label: 'Sterren-Prins' },
  { cookies: 50000000, emoji: '🪐', label: 'Planetair' },
  { cookies: 1e9, emoji: '🌌', label: 'Galactisch Heerser' },
  { cookies: 1e12, emoji: '👑', label: 'Prince Mini Star!' },
];

// ── Multipliers ───────────────────────────────────────────────
let globalCpsMultiplier = 1;
const buildingMultipliers = {};

function applyBuildingMultiplier(id, factor) {
  buildingMultipliers[id] = (buildingMultipliers[id] || 1) * factor;
  recalcCps();
}

function recalcCps() {
  let total = 0;
  for (const b of BUILDINGS) {
    const count = state.buildings[b.id] || 0;
    const mult = buildingMultipliers[b.id] || 1;
    total += b.baseCps * count * mult;
  }
  state.cookiesPerSecond = total * globalCpsMultiplier;
}

// ── Building Cost ─────────────────────────────────────────────
function getBuildingCost(building) {
  const count = state.buildings[building.id] || 0;
  return Math.ceil(building.baseCost * Math.pow(1.15, count));
}

// ── Number Formatting ─────────────────────────────────────────
function fmt(n) {
  if (n >= 1e18) return (n / 1e18).toFixed(2) + ' triljard';
  if (n >= 1e15) return (n / 1e15).toFixed(2) + ' biljard';
  if (n >= 1e12) return (n / 1e12).toFixed(2) + ' biljoen';
  if (n >= 1e9) return (n / 1e9).toFixed(2) + ' miljard';
  if (n >= 1e6) return (n / 1e6).toFixed(2) + ' miljoen';
  if (n >= 1e3) return (n / 1e3).toFixed(1) + 'K';
  return Math.floor(n).toLocaleString('nl-NL');
}

// ── Click Handler ─────────────────────────────────────────────
const cookieBtn = document.getElementById('cookie-btn');
const clickRipple = document.getElementById('click-ripple');
const particlesCont = document.getElementById('particles-container');

cookieBtn.addEventListener('click', (e) => {
  const gained = state.cookiesPerClick;
  state.cookies += gained;
  state.totalCookies += gained;

  // Ripple
  clickRipple.classList.remove('animate');
  void clickRipple.offsetWidth;
  clickRipple.classList.add('animate');

  // Floating number
  spawnClickParticle(e.clientX, e.clientY, gained);

  // Mini stars burst
  spawnMiniStars(e.clientX, e.clientY, Math.min(5, Math.floor(state.cookiesPerClick / 2) + 1));

  updateDisplay();
  checkMilestones();
  checkUpgrades();
});

// ── Particle Spawners ─────────────────────────────────────────
function spawnClickParticle(x, y, amount) {
  const el = document.createElement('div');
  el.className = 'click-particle';
  el.textContent = '+' + fmt(amount) + ' ⭐';
  el.style.left = (x - 20 + (Math.random() * 40 - 20)) + 'px';
  el.style.top = (y - 20) + 'px';
  particlesCont.appendChild(el);
  el.addEventListener('animationend', () => el.remove());
}

function spawnMiniStars(x, y, count) {
  const stars = ['⭐', '🌟', '✨', '💫', '🌠'];
  for (let i = 0; i < count; i++) {
    const el = document.createElement('div');
    el.className = 'mini-cookie';
    const angle = (Math.PI * 2 * i / count) + (Math.random() * 0.6 - 0.3);
    const dist = 55 + Math.random() * 55;
    el.style.left = x + 'px';
    el.style.top = y + 'px';
    el.style.setProperty('--tx', Math.cos(angle) * dist + 'px');
    el.style.setProperty('--ty', Math.sin(angle) * dist + 'px');
    el.textContent = stars[Math.floor(Math.random() * stars.length)];
    particlesCont.appendChild(el);
    el.addEventListener('animationend', () => el.remove());
  }
}

// ── Background Particles ──────────────────────────────────────
function spawnBgParticles() {
  const container = document.getElementById('bg-particles');
  const emojis = ['⭐', '✨', '🌟', '💫', '🌠', '👑'];
  for (let i = 0; i < 22; i++) {
    const el = document.createElement('div');
    el.className = 'bg-particle';
    const size = 10 + Math.random() * 22;
    el.style.cssText = `
      left: ${Math.random() * 100}%;
      width: ${size}px;
      height: ${size}px;
      background: ${Math.random() > 0.5 ? 'rgba(251,191,36,0.15)' : 'rgba(139,92,246,0.1)'};
      animation-duration: ${8 + Math.random() * 16}s;
      animation-delay: ${-Math.random() * 16}s;
    `;
    if (Math.random() > 0.4) {
      el.style.background = 'transparent';
      el.style.fontSize = size + 'px';
      el.style.width = 'auto';
      el.style.height = 'auto';
      el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
      el.style.opacity = '0';
    }
    container.appendChild(el);
  }
}

spawnBgParticles();

// ── Milestones Tracking ───────────────────────────────────────
const achievedMilestones = new Set();
const milestonesEl = document.getElementById('milestones');

function checkMilestones() {
  for (const m of MILESTONES) {
    if (!achievedMilestones.has(m.cookies) && state.totalCookies >= m.cookies) {
      achievedMilestones.add(m.cookies);
      addMilestoneBadge(m);
      showAchievement(m.emoji, m.label);
    }
  }
}

function addMilestoneBadge(m) {
  const badge = document.createElement('div');
  badge.className = 'milestone-badge';
  badge.innerHTML = `<span>${m.emoji}</span><span>${m.label}</span>`;
  milestonesEl.appendChild(badge);
}

// ── Achievement Popup ─────────────────────────────────────────
const achPopup = document.getElementById('achievement-popup');
const achIcon = document.getElementById('ach-icon');
const achTitle = document.getElementById('ach-title');
const achDesc = document.getElementById('ach-desc');
let achTimer = null;

function showAchievement(icon, desc) {
  achIcon.textContent = icon;
  achDesc.textContent = desc;
  achTitle.textContent = '✨ Prestatie behaald!';
  achPopup.classList.add('show');
  clearTimeout(achTimer);
  achTimer = setTimeout(() => achPopup.classList.remove('show'), 3500);
}

// ── Buildings Rendering ───────────────────────────────────────
const buildingsList = document.getElementById('buildings-list');

function renderBuildings() {
  buildingsList.innerHTML = '';
  for (const b of BUILDINGS) {
    const count = state.buildings[b.id] || 0;
    const cost = getBuildingCost(b);
    const locked = state.totalCookies < b.unlockAt;
    const afford = state.cookies >= cost;
    const cps = b.baseCps * (buildingMultipliers[b.id] || 1) * globalCpsMultiplier;
    const progress = Math.min(1, state.cookies / cost);

    const card = document.createElement('div');
    card.className = 'building-card' + (locked ? ' locked' : !afford ? ' cant-afford' : '');
    card.id = 'building-' + b.id;
    card.innerHTML = `
      <div class="building-emoji">${b.emoji}</div>
      <div class="building-info">
        <div class="building-name">${locked ? '???' : b.name}</div>
        <div class="building-desc">${locked ? 'Ontgrendel bij ' + fmt(b.unlockAt) + ' ⭐' : b.desc}</div>
        ${count > 0 ? `<div class="building-cps">+${fmt(cps)} ⭐/s elk</div>` : ''}
      </div>
      <div class="building-right">
        <div class="building-count">${count}</div>
        <div class="building-cost ${!locked && afford ? 'can-afford' : ''}">
          ⭐ ${locked ? '???' : fmt(cost)}
        </div>
      </div>
      <div class="building-progress" style="width:${progress * 100}%"></div>
    `;

    if (!locked) {
      card.addEventListener('click', () => buyBuilding(b));
    }

    buildingsList.appendChild(card);
  }
}

function buyBuilding(b) {
  const cost = getBuildingCost(b);
  if (state.cookies < cost) return;
  state.cookies -= cost;
  state.buildings[b.id] = (state.buildings[b.id] || 0) + 1;
  recalcCps();
  updateDisplay();
  checkUpgrades();
  renderBuildings();
  renderUpgrades();

  const card = document.getElementById('building-' + b.id);
  if (card) {
    card.style.transition = 'transform 0.1s ease';
    card.style.transform = 'scale(0.97)';
    setTimeout(() => { card.style.transform = ''; }, 120);
  }
}

// ── Upgrades Rendering ────────────────────────────────────────
const upgradesGrid = document.getElementById('upgrades-grid');

function renderUpgrades() {
  upgradesGrid.innerHTML = '';
  for (const u of UPGRADES) {
    if (state.purchasedUpgrades.has(u.id)) {
      const btn = document.createElement('button');
      btn.className = 'upgrade-btn purchased';
      btn.innerHTML = `
        ${u.emoji}
        <div class="upgrade-tooltip">
          <div class="tip-name">${u.name}</div>
          <div class="tip-desc">✅ Gekocht</div>
        </div>
      `;
      upgradesGrid.appendChild(btn);
      continue;
    }

    if (!u.condition()) continue;

    const canAfford = state.cookies >= u.cost;
    const btn = document.createElement('button');
    btn.className = 'upgrade-btn';
    btn.disabled = !canAfford;
    btn.innerHTML = `
      ${u.emoji}
      <div class="upgrade-tooltip">
        <div class="tip-name">${u.name}</div>
        <div class="tip-cost">⭐ ${fmt(u.cost)}</div>
        <div class="tip-desc">${u.desc}</div>
      </div>
    `;

    btn.addEventListener('click', () => buyUpgrade(u));
    upgradesGrid.appendChild(btn);
  }
}

function buyUpgrade(u) {
  if (state.purchasedUpgrades.has(u.id)) return;
  if (state.cookies < u.cost) return;
  state.cookies -= u.cost;
  state.purchasedUpgrades.add(u.id);
  u.effect();
  recalcCps();
  updateDisplay();
  renderBuildings();
  renderUpgrades();
  showAchievement(u.emoji, u.name + ' gekocht!');
}

function checkUpgrades() {
  renderUpgrades();
}

// ── Display Updates ───────────────────────────────────────────
const cookieCountEl = document.getElementById('cookie-count');
const cpsValueEl = document.getElementById('cps-value');
const totalValueEl = document.getElementById('total-value');
const clickPowerEl = document.getElementById('click-power');

let lastDisplayedCookies = -1;

function updateDisplay() {
  const c = Math.floor(state.cookies);
  if (c !== lastDisplayedCookies) {
    cookieCountEl.textContent = fmt(c);
    if (Math.abs(c - lastDisplayedCookies) > 0) {
      cookieCountEl.classList.remove('pop');
      void cookieCountEl.offsetWidth;
      cookieCountEl.classList.add('pop');
    }
    lastDisplayedCookies = c;
  }
  cpsValueEl.textContent = fmt(state.cookiesPerSecond);
  totalValueEl.textContent = fmt(state.totalCookies);
  clickPowerEl.textContent = fmt(state.cookiesPerClick);
}

// ── Game Loop ─────────────────────────────────────────────────
let lastTick = performance.now();

function gameTick(now) {
  const dt = (now - lastTick) / 1000;
  lastTick = now;

  const gained = state.cookiesPerSecond * dt;
  state.cookies += gained;
  state.totalCookies += gained;

  updateDisplay();
  checkMilestones();

  requestAnimationFrame(gameTick);
}

// ── Periodic Full Render ──────────────────────────────────────
setInterval(() => {
  renderBuildings();
  renderUpgrades();
}, 500);

// ── Save & Load ───────────────────────────────────────────────
function saveGame() {
  const saveData = {
    cookies: state.cookies,
    totalCookies: state.totalCookies,
    cookiesPerClick: state.cookiesPerClick,
    buildings: state.buildings,
    purchasedUpgrades: [...state.purchasedUpgrades],
    globalCpsMultiplier,
    buildingMultipliers: Object.assign({}, buildingMultipliers),
    savedAt: Date.now(),
  };
  localStorage.setItem('prince_mini_star_save', JSON.stringify(saveData));
}

function loadGame() {
  try {
    // Try new save key first, fall back to old key
    const raw = localStorage.getItem('prince_mini_star_save')
      || localStorage.getItem('cookieclicker_save');
    if (!raw) return;
    const data = JSON.parse(raw);

    state.cookies = data.cookies || 0;
    state.totalCookies = data.totalCookies || 0;
    state.cookiesPerClick = data.cookiesPerClick || 1;
    state.buildings = data.buildings || {};

    (data.purchasedUpgrades || []).forEach(id => {
      state.purchasedUpgrades.add(id);
      const u = UPGRADES.find(u => u.id === id);
      if (u) u.effect();
    });

    if (data.buildingMultipliers) {
      Object.assign(buildingMultipliers, data.buildingMultipliers);
    }

    // Offline progress
    const elapsed = (Date.now() - (data.savedAt || Date.now())) / 1000;
    recalcCps();
    if (elapsed > 5 && state.cookiesPerSecond > 0) {
      const offline = Math.floor(state.cookiesPerSecond * Math.min(elapsed, 3600 * 8));
      state.cookies += offline;
      state.totalCookies += offline;
      showAchievement('💤', `Offline: +${fmt(offline)} ⭐`);
    }

    recalcCps();
    checkMilestones();
    console.log('Prince Mini Star Clicker geladen!');
  } catch (e) {
    console.warn('Laden mislukt:', e);
  }
}

// Autosave every 10s
setInterval(saveGame, 10000);

// ── Init ─────────────────────────────────────────────────────
function init() {
  loadGame();
  renderBuildings();
  renderUpgrades();
  updateDisplay();
  requestAnimationFrame(gameTick);
}

init();
