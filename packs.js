// ============================================================
//  Footy Brain — packs.js  v3
//  FIFA Ultimate Team-style pack opening system
//  Collectable cards · Rarity glows · Flip animations
//  Vibration · Particle bursts · Daily reward integration
//
//  CUSTOMISE: Add cards to PLAYER_CHARACTERS, KNOWLEDGE_CARDS
//  or TITLES arrays below. Keep the same object shape.
// ============================================================
'use strict';

// ─────────────────────────────────────────────
//  RARITY CONFIG
//  CUSTOMISE: Adjust weights to change drop rates
// ─────────────────────────────────────────────
var RARITY_CONFIG = {
  common:    { label:'Common',    weight:52, color:'#94a3b8', glow:'rgba(148,163,184,.4)',  shine:'rgba(148,163,184,.15)' },
  uncommon:  { label:'Uncommon',  weight:26, color:'#4ade80', glow:'rgba(74,222,128,.5)',   shine:'rgba(74,222,128,.12)' },
  rare:      { label:'Rare',      weight:13, color:'#60a5fa', glow:'rgba(96,165,250,.6)',   shine:'rgba(96,165,250,.15)' },
  epic:      { label:'Epic',      weight:7,  color:'#c084fc', glow:'rgba(192,132,252,.65)', shine:'rgba(192,132,252,.18)' },
  legendary: { label:'Legendary', weight:2,  color:'#fbbf24', glow:'rgba(251,191,36,.8)',   shine:'rgba(251,191,36,.22)' },
};

// Pro players get better odds
var RARITY_CONFIG_PRO = {
  common:    { label:'Common',    weight:38, color:'#94a3b8', glow:'rgba(148,163,184,.4)',  shine:'rgba(148,163,184,.15)' },
  uncommon:  { label:'Uncommon',  weight:28, color:'#4ade80', glow:'rgba(74,222,128,.5)',   shine:'rgba(74,222,128,.12)' },
  rare:      { label:'Rare',      weight:20, color:'#60a5fa', glow:'rgba(96,165,250,.6)',   shine:'rgba(96,165,250,.15)' },
  epic:      { label:'Epic',      weight:11, color:'#c084fc', glow:'rgba(192,132,252,.65)', shine:'rgba(192,132,252,.18)' },
  legendary: { label:'Legendary', weight:3,  color:'#fbbf24', glow:'rgba(251,191,36,.8)',   shine:'rgba(251,191,36,.22)' },
};

function rollRarity(isPro) {
  var table = isPro ? RARITY_CONFIG_PRO : RARITY_CONFIG;
  var total = 0;
  var keys = Object.keys(table);
  for (var i = 0; i < keys.length; i++) total += table[keys[i]].weight;
  var roll = Math.random() * total;
  for (var j = 0; j < keys.length; j++) {
    roll -= table[keys[j]].weight;
    if (roll <= 0) return keys[j];
  }
  return 'common';
}

// ─────────────────────────────────────────────
//  CARD CATALOGUE
//  CUSTOMISE: Add/edit cards here. Same shape required.
// ─────────────────────────────────────────────

// ── PLAYER CHARACTERS ──────────────────────
var PLAYER_CHARACTERS = [
  // Common
  { id:'char_grassroots', type:'character', rarity:'common',   emoji:'⚽', name:'The Grassroots Kid',     desc:'Learning the basics. Potential everywhere.', catchphrase:'Every legend started here!' },
  { id:'char_sunday',     type:'character', rarity:'common',   emoji:'🥅', name:'Sunday League Steve',    desc:'Heart of gold. Left foot of mystery.',       catchphrase:'LADS. LADS. LADS.' },
  { id:'char_keeper',     type:'character', rarity:'common',   emoji:'🧤', name:'Safe Hands',             desc:'Between the sticks. Talks too much.',        catchphrase:"KEEPER'S BALL!" },
  { id:'char_linesman',   type:'character', rarity:'common',   emoji:'🚩', name:'Flagman',                desc:'Always in the right place. Never offside.',  catchphrase:'Flag stays down.' },
  // Uncommon
  { id:'char_el_rayo',    type:'character', rarity:'uncommon', emoji:'⚡', name:'El Rayo',                desc:'Spanish winger. Electric pace. Always cutting inside.', catchphrase:'¡Vamos!' },
  { id:'char_la_ola',     type:'character', rarity:'uncommon', emoji:'🌊', name:'La Ola',                 desc:'Argentine midfielder. Flowing play.',        catchphrase:'El fútbol es arte.' },
  { id:'char_engine',     type:'character', rarity:'uncommon', emoji:'⚙️', name:'The Engine',             desc:'Irish box-to-box warrior. Never stops.',     catchphrase:"I'm not even tired!" },
  { id:'char_wall',       type:'character', rarity:'uncommon', emoji:'🧱', name:'The Wall',               desc:'Italian centre-back. Impossible to beat.',   catchphrase:'Non si passa.' },
  { id:'char_thinker',    type:'character', rarity:'uncommon', emoji:'🎯', name:'The Thinker',            desc:'Already knows your next pass. It\'s unsettling.', catchphrase:'I read it.' },
  // Rare
  { id:'char_professor',  type:'character', rarity:'rare',     emoji:'🧠', name:'The Professor',          desc:'German midfielder. Scans every 2 seconds.',  catchphrase:'I processed this 3 passes ago.' },
  { id:'char_lion',       type:'character', rarity:'rare',     emoji:'🦁', name:'The Lion',               desc:'English centre-back. Fearless. Roars.',      catchphrase:'THIS IS MY BOX!' },
  { id:'char_tornado',    type:'character', rarity:'rare',     emoji:'🌪️', name:'Tornado',                desc:'Brazilian forward. Unpredictable.',          catchphrase:'O jogo bonito!' },
  { id:'char_eagle',      type:'character', rarity:'rare',     emoji:'🦅', name:'The Eagle',              desc:'Dutch defender. Aerial dominance.',          catchphrase:'Totaalvoetbal.' },
  { id:'char_fox',        type:'character', rarity:'rare',     emoji:'🦊', name:'The Fox',                desc:'Poacher. Always in the right place.',        catchphrase:'I smell goals.' },
  // Epic
  { id:'char_bullseye',   type:'character', rarity:'epic',     emoji:'🎯', name:'Bullseye',               desc:'French striker. Never misses. Clinical.',    catchphrase:"Place. Don't power." },
  { id:'char_maestro',    type:'character', rarity:'epic',     emoji:'🎼', name:'El Maestro',             desc:'Spanish playmaker. Pirlo vibes.',            catchphrase:'The game is chess. I play chess.' },
  { id:'char_phoenix',    type:'character', rarity:'epic',     emoji:'🔥', name:'The Phoenix',            desc:'Comeback king. Always rises.',               catchphrase:'Down? Never for long.' },
  // Legendary
  { id:'char_goat',       type:'character', rarity:'legendary',emoji:'🐐', name:'The G.O.A.T.',           desc:'Unknown club. Unknown nationality. Unstoppable.', catchphrase:'You already know.', animated:true },
  { id:'char_kaiser',     type:'character', rarity:'legendary',emoji:'👑', name:'The Kaiser',             desc:'The sweeper. The libero. Complete.',          catchphrase:'The game bends to me.', animated:true },
  { id:'char_wizard',     type:'character', rarity:'legendary',emoji:'🧙', name:'The Wizard',             desc:'No one knows how he does it. Not even him.',  catchphrase:'Magic.', animated:true },
];

// ── KNOWLEDGE CARDS ─────────────────────────
//  CUSTOMISE: Add football facts here
var KNOWLEDGE_CARDS = [
  { id:'kc_cruyff_turn',   type:'knowledge', rarity:'uncommon', emoji:'🌀', name:'The Cruyff Turn',        topic:'Skill',     fact:'Johan Cruyff unveiled this move at the 1974 World Cup. Sweden\'s Jan Olsson was the first victim. It changed football forever.' },
  { id:'kc_total_football',type:'knowledge', rarity:'rare',     emoji:'🔄', name:'Total Football',         topic:'Tactics',   fact:'Ajax in the early 1970s created a system where every player could play every position. Rinus Michels and Cruyff were the architects. It changed how the world thinks about football.' },
  { id:'kc_offside',       type:'knowledge', rarity:'common',   emoji:'🚩', name:'The Offside Rule',       topic:'Rules',     fact:'Changed in 1925 — defenders needed dropped from 3 to 2. Goals immediately tripled from 1.6 to 3.7 per game on average.' },
  { id:'kc_xg',            type:'knowledge', rarity:'rare',     emoji:'📊', name:'Expected Goals (xG)',    topic:'Analytics', fact:'A penalty has xG of 0.76 — not the near-certainty it feels. A shot from 35 metres averages about 0.02 xG. Quality, not quantity of shots.' },
  { id:'kc_gegenpressing', type:'knowledge', rarity:'epic',     emoji:'⚡', name:'Gegenpressing',          topic:'Tactics',   fact:'Klopp: "The best playmaker in the world is gegenpressing." In the 3-5 seconds after losing the ball, the opponent is disorganised. Win it back then.' },
  { id:'kc_wall_pass',     type:'knowledge', rarity:'common',   emoji:'↔️', name:'The One-Two',            topic:'Technique', fact:'The one-two (wall pass) is as old as the game. A teammate becomes a wall — the ball travels faster than any defender can react. Simple and devastating.' },
  { id:'kc_hungary_1953',  type:'knowledge', rarity:'epic',     emoji:'🏟️', name:'Hungary 6-3, 1953',      topic:'History',   fact:'England\'s first ever home defeat to foreign opposition. Hidegkuti\'s false 9 was so advanced England literally didn\'t know who to mark.' },
  { id:'kc_ppda',          type:'knowledge', rarity:'rare',     emoji:'📈', name:'PPDA Explained',         topic:'Analytics', fact:'Passes Per Defensive Action. Liverpool under Klopp regularly posted below 7. A team at 14 presses far less than one at 6.' },
  { id:'kc_half_space',    type:'knowledge', rarity:'uncommon', emoji:'🔷', name:'The Half-Space',         topic:'Tactics',   fact:'Between the winger and centre-forward. Özil, Iniesta and De Bruyne spent entire careers operating there — the most dangerous zone.' },
  { id:'kc_brazil_1970',   type:'knowledge', rarity:'legendary',emoji:'🌟', name:'Brazil 1970',            topic:'History',   fact:'Many consider Brazil\'s 1970 squad the greatest team in history. Jairzinho scored in every single game — the only player ever to do so in a World Cup.' },
  { id:'kc_shearer',       type:'knowledge', rarity:'uncommon', emoji:'⚽', name:'Alan Shearer',           topic:'History',   fact:'260 Premier League goals — a record since 2006. Scored 30+ in a season three times. The benchmark all English strikers are measured against.' },
  { id:'kc_tiki_taka',     type:'knowledge', rarity:'rare',     emoji:'🎨', name:'Tiki-Taka',              topic:'Tactics',   fact:'Guardiola\'s Barcelona made an average of 800+ passes per game. Spain won three consecutive major tournaments using the same philosophy. Possession as the best defence.' },
];

// ── TITLES ─────────────────────────────────
var TITLES = [
  { id:'title_grassroots', type:'title', rarity:'common',    emoji:'📋', name:'Grassroots Hero',   display:'Grassroots Hero' },
  { id:'title_sunday',     type:'title', rarity:'common',    emoji:'☀️', name:'Sunday League Star', display:'Sunday League Star' },
  { id:'title_reader',     type:'title', rarity:'uncommon',  emoji:'📚', name:'Football Brainiac',  display:'Football Brainiac' },
  { id:'title_playmaker',  type:'title', rarity:'rare',      emoji:'🎯', name:'The Playmaker',      display:'The Playmaker' },
  { id:'title_specialist', type:'title', rarity:'rare',      emoji:'🎓', name:'Set Piece Specialist',display:'Set Piece Specialist' },
  { id:'title_gaffer',     type:'title', rarity:'epic',      emoji:'📋', name:'The Gaffer',         display:'The Gaffer' },
  { id:'title_general',    type:'title', rarity:'epic',      emoji:'⚔️', name:'Pitch General',      display:'Pitch General' },
  { id:'title_goat',       type:'title', rarity:'legendary', emoji:'🐐', name:'The G.O.A.T.',       display:'The G.O.A.T.' },
  { id:'title_legend',     type:'title', rarity:'legendary', emoji:'🏆', name:'Living Legend',       display:'Living Legend' },
];

// ── ALL ITEMS COMBINED ──────────────────────
var ALL_ITEMS = [].concat(PLAYER_CHARACTERS, KNOWLEDGE_CARDS, TITLES);

function getItemsByRarity(rarity) {
  return ALL_ITEMS.filter(function(i) { return i.rarity === rarity; });
}

function getItemDef(id) {
  return ALL_ITEMS.find(function(i) { return i.id === id; }) || { name:id, emoji:'📦', rarity:'common' };
}

// ─────────────────────────────────────────────
//  PACK ROLLING — pity timer included
// ─────────────────────────────────────────────
var PITY_THRESHOLD = 20; // guarantee rare+ after 20 attempts

function rollPrize() {
  if (!S.totalAttempts) S.totalAttempts = 0;
  if (!S.sinceLastRare) S.sinceLastRare = 0;
  S.totalAttempts++;
  S.sinceLastRare++;

  var rarity = rollRarity(typeof hasPro === 'function' && hasPro());

  // Pity timer
  if (S.sinceLastRare >= PITY_THRESHOLD && (rarity === 'common' || rarity === 'uncommon')) {
    rarity = 'rare';
  }
  if (rarity === 'rare' || rarity === 'epic' || rarity === 'legendary') {
    S.sinceLastRare = 0;
  }

  var pool = getItemsByRarity(rarity);
  if (!pool.length) { rarity = 'common'; pool = getItemsByRarity('common'); }
  var item = pool[Math.floor(Math.random() * pool.length)];
  if (typeof saveState === 'function') saveState();
  return Object.assign({}, item, { rarity:rarity });
}

function rollMultiplePrizes(count) {
  var prizes = [];
  for (var i = 0; i < count; i++) prizes.push(rollPrize());
  return prizes;
}

function awardPrize(prize) {
  if (!S.collection) S.collection = [];
  var entry = { id:prize.id, type:prize.type, rarity:prize.rarity, earnedAt:new Date().toISOString() };
  var alreadyOwns = S.collection.some(function(c){ return c.id === prize.id; });
  if (!alreadyOwns || prize.type === 'powerup') {
    S.collection.push(entry);
  }
  if (typeof saveState === 'function') saveState();
  return entry;
}

// ─────────────────────────────────────────────
//  VIBRATION HELPER
// ─────────────────────────────────────────────
function vibratePack() {
  if (navigator.vibrate) navigator.vibrate([200, 100, 200, 100, 400]);
}
function vibrateCard(rarity) {
  if (!navigator.vibrate) return;
  if (rarity === 'legendary') navigator.vibrate([100, 50, 100, 50, 100, 50, 400]);
  else if (rarity === 'epic') navigator.vibrate([150, 80, 300]);
  else if (rarity === 'rare') navigator.vibrate([100, 60, 200]);
  else navigator.vibrate([80]);
}

// ─────────────────────────────────────────────
//  CSS INJECTION — pack styles + card flip
// ─────────────────────────────────────────────
(function injectPackCSS() {
  if (document.getElementById('fb-pack-css')) return;
  var s = document.createElement('style');
  s.id = 'fb-pack-css';
  s.textContent = [
    // ── Pack container ──────────────────────────────────────
    '.pack-overlay{position:fixed;inset:0;z-index:700;background:rgba(0,0,0,.92);',
    'display:flex;flex-direction:column;align-items:center;justify-content:center;',
    'padding:16px;backdrop-filter:blur(12px);overflow:hidden;}',

    // ── Pack closed box ──────────────────────────────────────
    '.pack-box{width:220px;height:300px;border-radius:22px;display:flex;',
    'flex-direction:column;align-items:center;justify-content:center;',
    'cursor:pointer;position:relative;overflow:hidden;',
    'transition:transform .15s;-webkit-tap-highlight-color:transparent;}',
    '.pack-box:active{transform:scale(.97);}',

    // ── Rarity glow borders ─────────────────────────────────
    '.pack-common{background:linear-gradient(135deg,#1e293b,#0f172a);border:3px solid #475569;}',
    '.pack-uncommon{background:linear-gradient(135deg,#052e16,#14532d);border:3px solid #4ade80;',
    'box-shadow:0 0 30px rgba(74,222,128,.25),0 0 60px rgba(74,222,128,.1);}',
    '.pack-rare{background:linear-gradient(135deg,#0c1445,#1e3a5f);border:3px solid #60a5fa;',
    'box-shadow:0 0 30px rgba(96,165,250,.3),0 0 60px rgba(96,165,250,.12);',
    'animation:packPulseRare 2.5s ease-in-out infinite;}',
    '.pack-epic{background:linear-gradient(135deg,#2e1065,#581c87);border:3px solid #c084fc;',
    'box-shadow:0 0 40px rgba(192,132,252,.35),0 0 80px rgba(192,132,252,.15);',
    'animation:packPulseEpic 2s ease-in-out infinite;}',
    '.pack-legendary{background:linear-gradient(135deg,#451a03,#78350f,#451a03);border:3px solid #fbbf24;',
    'box-shadow:0 0 50px rgba(251,191,36,.5),0 0 100px rgba(251,191,36,.2);',
    'animation:packPulseLeg 1.8s ease-in-out infinite;}',

    '@keyframes packPulseRare{0%,100%{box-shadow:0 0 30px rgba(96,165,250,.3),0 0 60px rgba(96,165,250,.1);}50%{box-shadow:0 0 50px rgba(96,165,250,.5),0 0 100px rgba(96,165,250,.2);}}',
    '@keyframes packPulseEpic{0%,100%{box-shadow:0 0 40px rgba(192,132,252,.3),0 0 80px rgba(192,132,252,.1);}50%{box-shadow:0 0 65px rgba(192,132,252,.6),0 0 130px rgba(192,132,252,.25);}}',
    '@keyframes packPulseLeg{0%,100%{box-shadow:0 0 50px rgba(251,191,36,.4),0 0 100px rgba(251,191,36,.15);}50%{box-shadow:0 0 80px rgba(251,191,36,.7),0 0 160px rgba(251,191,36,.3);}}',

    // ── Pack sheen sweep ─────────────────────────────────────
    '.pack-sheen{position:absolute;inset:0;pointer-events:none;',
    'background:linear-gradient(135deg,transparent 30%,rgba(255,255,255,.08) 50%,transparent 70%);',
    'animation:sheenSweep 3s linear infinite;}',
    '@keyframes sheenSweep{0%{transform:translateX(-100%) translateY(-100%);}100%{transform:translateX(100%) translateY(100%);}}',

    // ── Pack shake on open ───────────────────────────────────
    '@keyframes packShake{0%,100%{transform:rotate(0);}15%{transform:rotate(-4deg) scale(1.05);}30%{transform:rotate(4deg) scale(1.08);}45%{transform:rotate(-3deg) scale(1.06);}60%{transform:rotate(3deg) scale(1.04);}75%{transform:rotate(-1deg) scale(1.02);}}',
    '.pack-shaking{animation:packShake .55s ease forwards !important;}',

    // ── Card flip container ──────────────────────────────────
    '.card-flip-scene{perspective:1000px;width:200px;height:280px;cursor:pointer;}',
    '.card-flip-inner{position:relative;width:100%;height:100%;transform-style:preserve-3d;',
    'transition:transform .7s cubic-bezier(.4,0,.2,1);}',
    '.card-flip-inner.flipped{transform:rotateY(180deg);}',
    '.card-face{position:absolute;inset:0;backface-visibility:hidden;border-radius:18px;',
    'display:flex;flex-direction:column;align-items:center;justify-content:center;}',
    '.card-back{background:linear-gradient(135deg,#0a1628,#1a0d28);border:3px solid rgba(255,255,255,.15);}',
    '.card-back-pattern{position:absolute;inset:0;border-radius:16px;',
    'background:repeating-conic-gradient(rgba(255,255,255,.03) 0%,transparent 25%);',
    'opacity:.5;}',
    '.card-front{transform:rotateY(180deg);}',

    // ── Card rarity fronts ───────────────────────────────────
    '.card-common{background:linear-gradient(160deg,#1e293b,#0f172a);border:3px solid #475569;}',
    '.card-uncommon{background:linear-gradient(160deg,#052e16,#0f172a);border:3px solid #4ade80;',
    'box-shadow:0 0 20px rgba(74,222,128,.3);}',
    '.card-rare{background:linear-gradient(160deg,#0c1445,#1e3a5f);border:3px solid #60a5fa;',
    'box-shadow:0 0 25px rgba(96,165,250,.4);}',
    '.card-epic{background:linear-gradient(160deg,#2e1065,#581c87);border:3px solid #c084fc;',
    'box-shadow:0 0 30px rgba(192,132,252,.5);}',
    '.card-legendary{background:linear-gradient(160deg,#451a03,#78350f);border:3px solid #fbbf24;',
    'box-shadow:0 0 40px rgba(251,191,36,.6);}',

    // ── Card fly-in animation ────────────────────────────────
    '@keyframes cardFlyIn{from{opacity:0;transform:translateY(60px) scale(.7) rotateY(-25deg);}to{opacity:1;transform:translateY(0) scale(1) rotateY(0);}}',
    '.card-fly{animation:cardFlyIn .55s cubic-bezier(.34,1.4,.64,1) both;}',

    // ── Legendary crown bob ──────────────────────────────────
    '@keyframes crownBob{from{transform:translateX(-50%) translateY(0);}to{transform:translateX(-50%) translateY(-5px);}}',

    // ── Particle canvas ──────────────────────────────────────
    '.pack-particles{position:absolute;inset:0;pointer-events:none;z-index:1;}',

    // ── Multi-card grid ──────────────────────────────────────
    '.cards-revealed-grid{display:flex;gap:12px;flex-wrap:wrap;justify-content:center;max-width:440px;}',
    '.mini-card{width:120px;height:168px;border-radius:14px;display:flex;flex-direction:column;',
    'align-items:center;justify-content:center;gap:4px;cursor:pointer;',
    'transition:transform .2s;flex-shrink:0;}',
    '.mini-card:hover{transform:scale(1.07) translateY(-4px);}',

    // ── Collection screen grid ───────────────────────────────
    '.coll-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;padding:12px;}',
    '.coll-card{aspect-ratio:3/4;border-radius:14px;display:flex;flex-direction:column;',
    'align-items:center;justify-content:center;gap:6px;cursor:pointer;',
    'transition:transform .18s;padding:8px;}',
    '.coll-card:hover{transform:scale(1.06);}',
    '.coll-card.mystery{background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.06);}',
    '.coll-card.mystery .coll-emoji{filter:brightness(0);opacity:.15;}',

    // ── Card zoom overlay ────────────────────────────────────
    '.card-zoom-overlay{position:fixed;inset:0;z-index:800;background:rgba(0,0,0,.9);',
    'display:flex;align-items:center;justify-content:center;padding:24px;',
    'cursor:pointer;backdrop-filter:blur(8px);}',
    '.card-zoom-box{max-width:320px;width:100%;border-radius:24px;padding:28px 20px;',
    'text-align:center;animation:cardFlyIn .4s cubic-bezier(.34,1.4,.64,1) both;}',
  ].join('');
  document.head.appendChild(s);
})();

// ─────────────────────────────────────────────
//  PARTICLE BURST — canvas-based sparks
// ─────────────────────────────────────────────
function spawnParticles(container, rarity) {
  var cfg = RARITY_CONFIG[rarity] || RARITY_CONFIG.common;
  var colors = {
    common:    ['#94a3b8','#cbd5e1','#fff'],
    uncommon:  ['#4ade80','#86efac','#d1fae5'],
    rare:      ['#60a5fa','#93c5fd','#bfdbfe'],
    epic:      ['#c084fc','#d8b4fe','#ede9fe'],
    legendary: ['#fbbf24','#fcd34d','#fef3c7','#fff'],
  }[rarity] || ['#fff'];

  var canvas = document.createElement('canvas');
  canvas.className = 'pack-particles';
  canvas.width  = container.offsetWidth  || 300;
  canvas.height = container.offsetHeight || 400;
  container.appendChild(canvas);
  var ctx = canvas.getContext('2d');

  var count = rarity === 'legendary' ? 80 : rarity === 'epic' ? 55 : rarity === 'rare' ? 35 : 20;
  var particles = [];
  for (var i = 0; i < count; i++) {
    particles.push({
      x:  canvas.width  * (.3 + Math.random() * .4),
      y:  canvas.height * (.3 + Math.random() * .4),
      vx: (Math.random() - .5) * (rarity === 'legendary' ? 12 : 8),
      vy: (Math.random() - .5) * (rarity === 'legendary' ? 12 : 8) - (Math.random() * 4),
      size:  2 + Math.random() * (rarity === 'legendary' ? 5 : 3),
      color: colors[Math.floor(Math.random() * colors.length)],
      alpha: 1,
      decay: .015 + Math.random() * .025,
      shape: Math.random() > .7 ? 'star' : 'circle',
    });
  }

  function drawStar(ctx, x, y, r, col, a) {
    ctx.globalAlpha = a;
    ctx.fillStyle = col;
    ctx.beginPath();
    for (var k = 0; k < 5; k++) {
      var angle = (k * 4 * Math.PI / 5) - Math.PI / 2;
      var ox = x + r * Math.cos(angle);
      var oy = y + r * Math.sin(angle);
      k === 0 ? ctx.moveTo(ox, oy) : ctx.lineTo(ox, oy);
    }
    ctx.closePath();
    ctx.fill();
  }

  var frame;
  function tick() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    var alive = false;
    particles.forEach(function(p) {
      if (p.alpha <= 0) return;
      p.x  += p.vx;
      p.y  += p.vy;
      p.vy += .2; // gravity
      p.alpha -= p.decay;
      if (p.alpha > 0) {
        alive = true;
        if (p.shape === 'star') {
          drawStar(ctx, p.x, p.y, p.size, p.color, p.alpha);
        } else {
          ctx.globalAlpha = p.alpha;
          ctx.fillStyle   = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    });
    ctx.globalAlpha = 1;
    if (alive) frame = requestAnimationFrame(tick);
    else { cancelAnimationFrame(frame); if (canvas.parentNode) canvas.remove(); }
  }
  tick();
}

// ─────────────────────────────────────────────
//  STATE — tracks current pack session
// ─────────────────────────────────────────────
var _packSession = {
  overlay:  null,
  prizes:   [],
  revealed: 0,
  onDone:   null,
};

// ─────────────────────────────────────────────
//  OPEN PACK — main entry point
//  prizes: array from rollMultiplePrizes()
//  onDone: callback when all collected
// ─────────────────────────────────────────────
function openFUTPack(prizes, onDone) {
  if (!Array.isArray(prizes)) prizes = [prizes];
  _packSession.prizes   = prizes;
  _packSession.revealed = 0;
  _packSession.onDone   = onDone || function(){};

  // Find the highest rarity in this pack
  var rarityOrder = ['common','uncommon','rare','epic','legendary'];
  var topRarity = prizes.reduce(function(best, p) {
    return rarityOrder.indexOf(p.rarity) > rarityOrder.indexOf(best) ? p.rarity : best;
  }, 'common');

  // Vibrate on open
  vibratePack();

  // Build overlay
  var overlay = document.createElement('div');
  overlay.className = 'pack-overlay';
  overlay.id = 'fut-pack-overlay';

  var cfg = RARITY_CONFIG[topRarity];

  overlay.innerHTML =
    '<div style="position:relative;text-align:center;width:100%;max-width:360px;">' +

    // Title
    '<div style="font-family:\'Bebas Neue\',sans-serif;font-size:1.3rem;color:' + cfg.color + ';' +
    'letter-spacing:.12em;margin-bottom:6px;text-shadow:0 0 16px ' + cfg.glow + ';">' +
    cfg.label.toUpperCase() + ' PACK</div>' +
    '<div style="font-size:.7rem;color:rgba(240,244,255,.4);margin-bottom:20px;">' +
    (prizes.length > 1 ? prizes.length + ' cards inside' : 'Tap to reveal your card') +
    '</div>' +

    // Pack box
    '<div id="fut-pack-box" class="pack-box pack-' + topRarity + '" onclick="revealPackCards()">' +
    '<div class="pack-sheen"></div>' +
    '<div style="font-size:4rem;margin-bottom:8px;position:relative;z-index:1;">📦</div>' +
    '<div style="font-family:\'Bebas Neue\',sans-serif;font-size:1.8rem;color:' + cfg.color + ';' +
    'position:relative;z-index:1;text-shadow:0 0 12px ' + cfg.glow + ';">' +
    cfg.label.toUpperCase() + '</div>' +
    '<div style="font-size:.7rem;color:rgba(255,255,255,.45);margin-top:6px;position:relative;z-index:1;">TAP TO OPEN</div>' +
    '</div>' +

    // Cards area (hidden until opened)
    '<div id="fut-cards-area" style="display:none;width:100%;margin-top:20px;"></div>' +

    // Collect all button (hidden until all revealed)
    '<div id="fut-collect-area" style="display:none;margin-top:20px;">' +
    '<button onclick="collectAllPrizesAndClose()" style="width:100%;padding:14px;border:none;border-radius:14px;' +
    'background:linear-gradient(135deg,' + cfg.color + ',' + cfg.color + 'bb);' +
    'color:#000;font-family:\'DM Sans\',sans-serif;font-weight:900;font-size:1rem;cursor:pointer;">' +
    'Collect All ✨</button>' +
    '</div>' +
    '</div>';

  document.body.appendChild(overlay);
  _packSession.overlay = overlay;

  // Confetti for rare+ packs
  if (typeof confetti === 'function' && (topRarity === 'rare' || topRarity === 'epic' || topRarity === 'legendary')) {
    var confettiColors = {
      rare:      ['#60a5fa','#93c5fd','#fff'],
      epic:      ['#c084fc','#d8b4fe','#fff'],
      legendary: ['#fbbf24','#fcd34d','#fff','#4ade80'],
    }[topRarity];
    confetti({ particleCount: topRarity === 'legendary' ? 150 : topRarity === 'epic' ? 90 : 45,
               spread: topRarity === 'legendary' ? 100 : 75, origin:{ y:.65 }, colors:confettiColors });
  }
}

// Called when user taps the pack box
window.revealPackCards = function() {
  var packBox = document.getElementById('fut-pack-box');
  var cardsArea = document.getElementById('fut-cards-area');
  if (!packBox || !cardsArea || _packSession.revealed > 0) return;

  // Shake animation before opening
  packBox.classList.add('pack-shaking');
  vibratePack();

  setTimeout(function() {
    packBox.style.display = 'none';
    cardsArea.style.display = 'flex';
    cardsArea.style.flexDirection = 'column';
    cardsArea.style.alignItems = 'center';

    if (_packSession.prizes.length === 1) {
      // Single card — big flip reveal
      showSingleCardFlip(_packSession.prizes[0], cardsArea);
    } else {
      // Multiple cards — grid of flip cards
      showMultiCardGrid(_packSession.prizes, cardsArea);
    }
  }, 600);
};

function showSingleCardFlip(prize, container) {
  var cfg = RARITY_CONFIG[prize.rarity] || RARITY_CONFIG.common;
  var scene = document.createElement('div');
  scene.className = 'card-flip-scene';
  scene.style.marginBottom = '16px';
  scene.innerHTML = buildFlipCardHTML(prize, 'large');
  container.appendChild(scene);

  // Tap to flip
  scene.addEventListener('click', function flipIt() {
    scene.removeEventListener('click', flipIt);
    var inner = scene.querySelector('.card-flip-inner');
    if (!inner) return;
    inner.classList.add('flipped');
    vibrateCard(prize.rarity);

    // Particles on reveal
    setTimeout(function() {
      spawnParticles(container, prize.rarity);
      if (typeof confetti === 'function' && (prize.rarity === 'epic' || prize.rarity === 'legendary')) {
        confetti({ particleCount: prize.rarity === 'legendary' ? 200 : 100,
                   spread: 90, origin:{ y:.6 },
                   colors: prize.rarity === 'legendary' ? ['#fbbf24','#fff','#4ade80'] : ['#c084fc','#e9d5ff','#fff'] });
      }
    }, 350);

    // Show card details below after flip
    setTimeout(function() {
      var detail = document.createElement('div');
      detail.className = 'card-fly';
      detail.style.cssText = 'text-align:center;padding:12px 0;';
      detail.innerHTML =
        '<div style="font-family:\'Bebas Neue\',sans-serif;font-size:1.6rem;color:' + cfg.color + ';' +
        'text-shadow:0 0 12px ' + cfg.glow + ';margin-bottom:4px;">' +
        cfg.label.toUpperCase() + '!</div>' +
        '<div style="font-weight:800;font-size:1rem;margin-bottom:3px;">' + prize.name + '</div>' +
        (prize.desc  ? '<div style="font-size:.78rem;color:rgba(240,244,255,.55);margin-bottom:4px;">' + prize.desc  + '</div>' : '') +
        (prize.fact  ? '<div style="font-size:.78rem;color:rgba(240,244,255,.55);margin-bottom:4px;">' + prize.fact  + '</div>' : '') +
        (prize.catchphrase ? '<div style="font-size:.75rem;font-style:italic;color:' + cfg.color + ';">"' + prize.catchphrase + '"</div>' : '');
      container.appendChild(detail);

      _packSession.revealed++;
      showCollectButton();
    }, 750);
  });

  // Auto-flip hint pulse
  setTimeout(function() {
    scene.style.animation = 'packPulseRare 1.5s ease-in-out infinite';
  }, 100);
}

function showMultiCardGrid(prizes, container) {
  var grid = document.createElement('div');
  grid.className = 'cards-revealed-grid';
  container.appendChild(grid);

  prizes.forEach(function(prize, idx) {
    setTimeout(function() {
      var scene = document.createElement('div');
      scene.style.cssText = 'perspective:800px;width:120px;height:168px;cursor:pointer;flex-shrink:0;';
      scene.innerHTML = buildFlipCardHTML(prize, 'mini');
      grid.appendChild(scene);

      scene.addEventListener('click', function flipMini() {
        scene.removeEventListener('click', flipMini);
        var inner = scene.querySelector('.card-flip-inner');
        if (inner) inner.classList.add('flipped');
        vibrateCard(prize.rarity);
        spawnParticles(container, prize.rarity);
        _packSession.revealed++;
        if (_packSession.revealed >= _packSession.prizes.length) {
          setTimeout(showCollectButton, 400);
        }
      });
    }, idx * 180);
  });
}

function buildFlipCardHTML(prize, size) {
  var cfg = RARITY_CONFIG[prize.rarity] || RARITY_CONFIG.common;
  var isLarge = size === 'large';
  var cardClass = 'card-' + prize.rarity;

  return '<div class="card-flip-inner">' +
    // Back face
    '<div class="card-face card-back">' +
    '<div class="card-back-pattern"></div>' +
    '<div style="font-size:' + (isLarge ? '3.5' : '2') + 'rem;position:relative;z-index:1;">🧠</div>' +
    '<div style="font-family:\'Bebas Neue\',sans-serif;font-size:' + (isLarge ? '1.2' : '.75') + 'rem;' +
    'color:rgba(255,255,255,.4);position:relative;z-index:1;letter-spacing:.08em;margin-top:8px;">FOOTY BRAIN</div>' +
    '</div>' +
    // Front face
    '<div class="card-face card-front ' + cardClass + ' card-fly" style="flex-direction:column;gap:4px;padding:' + (isLarge ? '16px 12px' : '8px 6px') + ';">' +
    // Rarity pip top right
    '<div style="position:absolute;top:8px;right:8px;width:' + (isLarge ? '10px' : '7px') + ';height:' + (isLarge ? '10px' : '7px') + ';' +
    'border-radius:50%;background:' + cfg.color + ';box-shadow:0 0 8px ' + cfg.glow + ';"></div>' +
    // Legendary crown
    (prize.rarity === 'legendary' ? '<div style="position:absolute;top:-14px;left:50%;transform:translateX(-50%);font-size:1.4rem;animation:crownBob .9s ease-in-out infinite alternate;">👑</div>' : '') +
    // Card content
    '<div style="font-size:' + (isLarge ? '3.5' : '2') + 'rem;">' + prize.emoji + '</div>' +
    '<div style="font-weight:800;font-size:' + (isLarge ? '.9' : '.58') + 'rem;text-align:center;line-height:1.2;">' + prize.name + '</div>' +
    '<div style="font-size:' + (isLarge ? '.7' : '.5') + 'rem;color:' + cfg.color + ';font-weight:700;letter-spacing:.06em;text-transform:uppercase;">' + cfg.label + '</div>' +
    // Card type badge
    '<div style="position:absolute;bottom:8px;font-size:' + (isLarge ? '.6' : '.45') + 'rem;color:rgba(255,255,255,.35);letter-spacing:.05em;text-transform:uppercase;">' +
    (prize.type === 'character' ? 'PLAYER' : prize.type === 'knowledge' ? 'KNOWLEDGE' : 'TITLE') + '</div>' +
    '</div>' +
    '</div>';
}

function showCollectButton() {
  var area = document.getElementById('fut-collect-area');
  if (area) area.style.display = 'block';
}

window.collectAllPrizesAndClose = function() {
  _packSession.prizes.forEach(function(prize) { awardPrize(prize); });
  var names = _packSession.prizes.map(function(p){ return p.name; }).join(', ');
  if (typeof showToast === 'function') showToast('🎉 Added to collection: ' + names);

  if (_packSession.overlay && _packSession.overlay.parentNode) {
    _packSession.overlay.remove();
  }
  _packSession.overlay = null;

  if (typeof _packSession.onDone === 'function') {
    _packSession.onDone(_packSession.prizes);
  }
  _packSession.prizes   = [];
  _packSession.revealed = 0;
  _packSession.onDone   = null;

  // Refresh collection if visible
  if (typeof renderCollection === 'function') renderCollection();
  if (typeof renderPrizesScreen === 'function') renderPrizesScreen();
};

// ─────────────────────────────────────────────
//  DAILY REWARD — 1-3 cards on correct daily answer
// ─────────────────────────────────────────────
window.awardDailyPack = function(score, total) {
  // 1 card baseline, 2 if 7+/10, 3 if perfect
  var packSize = score >= total ? 3 : score >= 7 ? 2 : 1;
  var prizes = rollMultiplePrizes(packSize);

  // Small delay so the quiz results render first
  setTimeout(function() {
    openFUTPack(prizes, function() {
      if (typeof updateHomeScreen === 'function') updateHomeScreen();
    });
  }, 900);
};

// ─────────────────────────────────────────────
//  COLLECTION SCREEN RENDERER
//  Renders into #coll-content
// ─────────────────────────────────────────────
window.renderCollection = function() {
  var el = document.getElementById('coll-content');
  var cnt = document.getElementById('coll-count');
  if (!el) return;

  var owned = (S.collection || []);
  if (cnt) cnt.textContent = owned.length + ' card' + (owned.length !== 1 ? 's' : '');

  el.innerHTML = '';

  if (owned.length === 0) {
    el.innerHTML =
      '<div style="text-align:center;padding:3rem 1rem;">' +
      '<div style="font-size:4rem;margin-bottom:12px;">🎴</div>' +
      '<div style="font-family:\'Bebas Neue\',sans-serif;font-size:1.8rem;color:var(--amber);margin-bottom:8px;">NO CARDS YET</div>' +
      '<div style="color:rgba(240,244,255,.45);font-size:.85rem;line-height:1.65;max-width:280px;margin:0 auto 20px;">' +
      'Complete the daily challenge to earn your first card pack. The better you score, the more cards you get.' +
      '</div>' +
      '<button onclick="showScreen(\'s-daily\');setNav(\'nb-daily\')" style="padding:12px 28px;border:none;border-radius:12px;' +
      'background:var(--lime);color:#000;font-family:\'DM Sans\',sans-serif;font-weight:900;font-size:.9rem;cursor:pointer;">' +
      '🔥 Daily Challenge</button></div>';
    return;
  }

  // Sort by rarity (legendary first), then date
  var rarityOrder = { legendary:0, epic:1, rare:2, uncommon:3, common:4 };
  var sorted = owned.slice().sort(function(a, b) {
    var rd = (rarityOrder[a.rarity] || 4) - (rarityOrder[b.rarity] || 4);
    if (rd !== 0) return rd;
    return new Date(b.earnedAt || 0) - new Date(a.earnedAt || 0);
  });

  // Build grid with all card slots (owned + mystery)
  var allIds = ALL_ITEMS.map(function(i){ return i.id; });
  var ownedIds = new Set(owned.map(function(c){ return c.id; }));

  // Stats bar
  var stats = document.createElement('div');
  stats.style.cssText = 'padding:12px 16px;display:flex;gap:12px;overflow-x:auto;scrollbar-width:none;';
  ['legendary','epic','rare','uncommon','common'].forEach(function(r) {
    var count = owned.filter(function(c){ return c.rarity === r; }).length;
    var cfg = RARITY_CONFIG[r];
    var pill = document.createElement('div');
    pill.style.cssText = 'flex-shrink:0;padding:6px 12px;border-radius:99px;font-size:.68rem;font-weight:700;' +
      'background:rgba(0,0,0,.3);border:1px solid ' + cfg.glow + ';color:' + cfg.color + ';white-space:nowrap;';
    pill.textContent = cfg.label + ': ' + count;
    stats.appendChild(pill);
  });
  el.appendChild(stats);

  // Card grid (owned cards)
  var grid = document.createElement('div');
  grid.className = 'coll-grid';

  sorted.forEach(function(entry) {
    var def = getItemDef(entry.id);
    var cfg = RARITY_CONFIG[entry.rarity] || RARITY_CONFIG.common;
    var card = document.createElement('div');
    card.className = 'coll-card card-' + entry.rarity;
    card.style.cssText = 'background:linear-gradient(160deg,' + cfg.shine + ',rgba(0,0,0,.6));' +
      'border:1.5px solid ' + cfg.glow + ';';
    card.innerHTML =
      '<div class="coll-emoji" style="font-size:1.9rem;">' + (def.emoji || '🎴') + '</div>' +
      '<div style="font-size:.56rem;font-weight:700;text-align:center;line-height:1.2;color:rgba(240,244,255,.9);">' + def.name + '</div>' +
      '<div style="font-size:.5rem;color:' + cfg.color + ';font-weight:700;letter-spacing:.06em;text-transform:uppercase;">' + cfg.label + '</div>';
    card.addEventListener('click', function() { showCardZoom(def, entry.rarity); });
    grid.appendChild(card);
  });

  el.appendChild(grid);

  // Discover section
  var remaining = ALL_ITEMS.filter(function(i){ return !ownedIds.has(i.id); });
  if (remaining.length > 0) {
    var sep = document.createElement('div');
    sep.style.cssText = 'padding:16px 16px 6px;font-size:.62rem;font-weight:700;letter-spacing:.1em;color:rgba(240,244,255,.25);text-transform:uppercase;';
    sep.textContent = remaining.length + ' Cards Left to Discover';
    el.appendChild(sep);

    var mystGrid = document.createElement('div');
    mystGrid.className = 'coll-grid';
    mystGrid.style.opacity = '.5';
    // Show first 9 mystery cards
    remaining.slice(0, 9).forEach(function() {
      var mc = document.createElement('div');
      mc.className = 'coll-card mystery';
      mc.innerHTML = '<div class="coll-emoji" style="font-size:1.9rem;">❓</div>' +
        '<div style="font-size:.56rem;font-weight:700;color:rgba(240,244,255,.25);">???</div>';
      mystGrid.appendChild(mc);
    });
    el.appendChild(mystGrid);
  }
};

// ─────────────────────────────────────────────
//  CARD ZOOM — tap a collection card to see full detail
// ─────────────────────────────────────────────
function showCardZoom(def, rarity) {
  var existing = document.getElementById('card-zoom-overlay');
  if (existing) existing.remove();

  var cfg = RARITY_CONFIG[rarity] || RARITY_CONFIG.common;
  var overlay = document.createElement('div');
  overlay.id = 'card-zoom-overlay';
  overlay.className = 'card-zoom-overlay';
  overlay.innerHTML =
    '<div class="card-zoom-box card-' + rarity + '" ' +
    'style="background:linear-gradient(160deg,' + cfg.shine + ',rgba(5,8,15,.95));border:2px solid ' + cfg.glow + ';' +
    'box-shadow:0 0 60px ' + cfg.glow + ';">' +
    (rarity === 'legendary' ? '<div style="position:relative;"><div style="position:absolute;top:-28px;left:50%;transform:translateX(-50%);font-size:2rem;animation:crownBob .9s ease-in-out infinite alternate;">👑</div></div>' : '') +
    '<div style="font-size:4rem;margin-bottom:10px;filter:drop-shadow(0 0 16px ' + cfg.glow + ');">' + (def.emoji || '🎴') + '</div>' +
    '<div style="font-family:\'Bebas Neue\',sans-serif;font-size:1.8rem;line-height:1;margin-bottom:6px;">' + def.name + '</div>' +
    '<div style="display:inline-block;padding:4px 14px;border-radius:99px;font-size:.65rem;font-weight:800;letter-spacing:.08em;text-transform:uppercase;' +
    'background:' + cfg.shine + ';border:1px solid ' + cfg.glow + ';color:' + cfg.color + ';margin-bottom:14px;">' + cfg.label + '</div>' +
    (def.desc  ? '<div style="font-size:.85rem;color:rgba(240,244,255,.7);line-height:1.6;margin-bottom:10px;">' + def.desc + '</div>' : '') +
    (def.fact  ? '<div style="font-size:.82rem;color:rgba(240,244,255,.6);line-height:1.65;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.08);border-radius:12px;padding:10px 14px;margin-bottom:10px;">' + def.fact + '</div>' : '') +
    (def.catchphrase ? '<div style="font-size:.8rem;font-style:italic;color:' + cfg.color + ';padding:8px;border-radius:10px;background:' + cfg.shine + ';">"' + def.catchphrase + '"</div>' : '') +
    '<div style="font-size:.68rem;color:rgba(240,244,255,.25);margin-top:14px;">Tap anywhere to close</div>' +
    '</div>';
  overlay.addEventListener('click', function() { overlay.remove(); });
  document.body.appendChild(overlay);
}
window.showCardZoom = showCardZoom;

// ─────────────────────────────────────────────
//  GAME WIN HANDLER (kept for compatibility)
// ─────────────────────────────────────────────
function handleGameResult(gameKey, score) {
  if (!S.gameHighScores) S.gameHighScores = {};
  var prev = S.gameHighScores[gameKey] || 0;
  if (score > prev) { S.gameHighScores[gameKey] = score; if (typeof saveState==='function') saveState(); }
  if (typeof addXP === 'function') addXP(score * 4);
}

// ─────────────────────────────────────────────
//  STUBS for backward compatibility
// ─────────────────────────────────────────────
function restoreHearts(n) {
  if (typeof S !== 'undefined') { S.hearts = Math.min(5,(S.hearts||0)+(n||5)); if(typeof saveState==='function') saveState(); }
}
function renderGameGrid() {} // games removed
var PACK_SYSTEM = true;
