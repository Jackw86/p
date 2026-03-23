// core.js — Footy Brain engine v2
// Duolingo-style: ordered difficulty, fading, legendary, on-a-roll, checkpoints

'use strict';

// ══════════════════════════════════════════════════════════════
//  CONSTANTS
// ══════════════════════════════════════════════════════════════

var STATE_KEY     = 'footybrain_v4';
var STATE_VERSION = 4;

var POSITIONS = ['Striker','Midfielder','Winger','Full-Back','Defender','Goalkeeper','All-Rounder'];

var CHAPTER_LEVELS = [
  { n:1, name:'Kickabout',  icon:'🌱', color:'#4ade80', bg:'rgba(74,222,128,.13)',  border:'rgba(74,222,128,.25)',  pass:7,  xp:20,  cta:"Let's Go →",      difficulty:[1],   desc:'Foundation questions — nice and easy' },
  { n:2, name:'Training',   icon:'⚽', color:'#5edfff', bg:'rgba(94,223,255,.12)',  border:'rgba(94,223,255,.25)',  pass:7,  xp:35,  cta:'Start Training →', difficulty:[1,2], desc:'Building up — questions get trickier' },
  { n:3, name:'Academy',    icon:'🏫', color:'#ffb627', bg:'rgba(255,182,39,.12)',  border:'rgba(255,182,39,.25)',  pass:8,  xp:55,  cta:'Enter Academy →',  difficulty:[2,3], desc:'Academy standard — stay focused' },
  { n:4, name:'Pro',        icon:'🎖️', color:'#f87171', bg:'rgba(248,113,113,.12)', border:'rgba(248,113,113,.25)', pass:8,  xp:80,  cta:'Go Pro →',         difficulty:[3,4], desc:'Pro level — these will challenge you' },
  { n:5, name:'Elite',      icon:'👑', color:'#fbbf24', bg:'rgba(251,191,36,.13)',  border:'rgba(251,191,36,.3)',   pass:9,  xp:120, cta:'Bring It On →',    difficulty:[4],   desc:'Elite only — 9/10 required to pass' },
];

var LEGENDARY_LEVEL = {
  n:6, name:'Legendary', icon:'🔥', color:'#ff5e8a', bg:'rgba(255,94,138,.13)',
  border:'rgba(255,94,138,.3)', pass:9, xp:200, cta:'Claim Legend Status →',
  difficulty:[3,4], desc:'No hearts. 9/10 required. Are you ready?',
  noHearts: true
};

var QUESTIONS_PER_LEVEL = 10;
var FADE_DAYS           = 7;
var ROLL_THRESHOLD      = 3;
var CHECKPOINT_PASS     = 8;

var ZONE_DEFS = [
  { id:'grassroots', name:'GRASSROOTS',   emoji:'🌱', color:'#4ade80', bg:'rgba(74,222,128,.07)',  border:'rgba(74,222,128,.14)', unlockAt:1,  desc:'Foundations every footballer needs' },
  { id:'sunday',     name:'SUNDAY LEAGUE',emoji:'⚽', color:'#5edfff', bg:'rgba(94,223,255,.06)',  border:'rgba(94,223,255,.12)', unlockAt:3,  desc:'Technique sharpens · Position unlocks' },
  { id:'academy',    name:'ACADEMY',      emoji:'🏫', color:'#ffb627', bg:'rgba(255,182,39,.06)',  border:'rgba(255,182,39,.12)', unlockAt:5,  desc:'Tactics begin · Questions get harder' },
  { id:'reserve',    name:'RESERVE TEAM', emoji:'🎖️', color:'#f87171', bg:'rgba(248,113,113,.06)', border:'rgba(248,113,113,.1)', unlockAt:6,  desc:'Mental game unlocks · Tactics deepen' },
  { id:'semipro',    name:'SEMI-PRO',     emoji:'💼', color:'#9b7fff', bg:'rgba(155,127,255,.06)', border:'rgba(155,127,255,.1)', unlockAt:7,  desc:'Advanced tactics · Fitness science' },
  { id:'pro',        name:'PROFESSIONAL', emoji:'🏆', color:'#fbbf24', bg:'rgba(251,191,36,.06)',  border:'rgba(251,191,36,.1)', unlockAt:8,  desc:'Analytics · Scouting · The deep end' },
  { id:'superstar',  name:'SUPERSTAR',    emoji:'⭐', color:'#ff9fff', bg:'rgba(255,159,255,.06)', border:'rgba(255,159,255,.12)', unlockAt:11, desc:'Superstar level — only the elite reach here' },
  { id:'goat',       name:'G.O.A.T',      emoji:'🐐', color:'#ff5e8a', bg:'rgba(255,94,138,.07)',  border:'rgba(255,94,138,.14)', unlockAt:14, desc:'Greatest Of All Time — the final frontier' },
];

var XP_LEVELS = [
  0,       // L0  (unused)
  150,     // L1  Grassroots Hero
  350,     // L2  Sunday League Regular
  650,     // L3  Reserve Team Player
  1050,    // L4  Academy Graduate
  1550,    // L5  Semi-Pro
  2200,    // L6  Professional
  3000,    // L7  International
  4000,    // L8  Elite
  5200,    // L9  World Class
  6600,    // L10 Living Legend
  8500,    // L11 Superstar
  11000,   // L12 Superstar Elite
  14000,   // L13 Icon
  18000,   // L14 All-Time Great
  23000,   // L15 GOAT
];
var LEVEL_TITLES = [
  '',
  'Grassroots Hero',      // 1
  'Sunday League Regular',// 2
  'Reserve Team Player',  // 3
  'Academy Graduate',     // 4
  'Semi-Pro',             // 5
  'Professional',         // 6
  'International',        // 7
  'Elite',                // 8
  'World Class',          // 9
  'Living Legend',        // 10
  'Superstar',            // 11
  'Superstar Elite',      // 12
  'Icon',                 // 13
  'All-Time Great',       // 14
  'GOAT',                 // 15
];

// ══════════════════════════════════════════════════════════════
//  DEFAULT STATE
// ══════════════════════════════════════════════════════════════

var DEFAULT_STATE = {
  version: STATE_VERSION, name: '', position: '', xp: 0, streak: 0, lastLogin: '',
  chapterProgress: {}, completedChapters: [], masteredChapters: [], legendaryChapters: [],
  quizScores: {}, quizAttempts: {}, gameHighScores: {}, fastAnswers: 0,
  dailyChallengesCompleted: 0, lastDailyDate: '', badges: [],
  hearts: 5, heartRegenStart: null,
  collection: [], totalAttempts: 0, sinceLastRare: 0, powerUps: {},
  isPro: false, proExpires: null, seenIntros: {}, questionHistory: {},
  checkpointsDone: {}, currentRoll: 0,
  leagueTier: 'bronze', leagueWeeklyXP: 0, leagueWeek: 1, lastLeagueReset: null,
  settings: { darkMode: true, sound: true, reducedMotion: false },
};

var S = Object.assign({}, DEFAULT_STATE);

// ══════════════════════════════════════════════════════════════
//  PERSISTENCE
// ══════════════════════════════════════════════════════════════

function loadState() {
  try {
    var raw = localStorage.getItem(STATE_KEY) || localStorage.getItem('footybrain_v3');
    if (!raw) return;
    var parsed = JSON.parse(raw);
    if (!parsed.version || parsed.version < STATE_VERSION) {
      S = Object.assign({}, DEFAULT_STATE, parsed, { version: STATE_VERSION });
      if (parsed.quizScores) {
        Object.keys(parsed.quizScores).forEach(function(id) {
          var score = parsed.quizScores[id];
          if (!S.chapterProgress[id]) S.chapterProgress[id] = {};
          if (score > 0) S.chapterProgress[id].lvl1 = { done:true, bestScore:Math.min(score,10), attempts:1, completedAt:Date.now() };
        });
      }
      saveState();
    } else {
      S = Object.assign({}, DEFAULT_STATE, parsed);
    }
  } catch(e) { console.warn('State load failed'); }
}

function saveState() {
  try { localStorage.setItem(STATE_KEY, JSON.stringify(S)); }
  catch(e) { console.warn('State save failed'); }
}

function resetState() {
  S = Object.assign({}, DEFAULT_STATE, { name: S.name, position: S.position, settings: Object.assign({}, S.settings) });
  saveState();
}

// ══════════════════════════════════════════════════════════════
//  XP & LEVELLING
// ══════════════════════════════════════════════════════════════

function getLevelFromXP(xp) {
  for (var i = XP_LEVELS.length - 1; i >= 0; i--) {
    if (xp >= XP_LEVELS[i]) return i + 1;
  }
  return 1;
}

function getLevelProgress(xp) {
  var lv = getLevelFromXP(xp);
  if (lv >= XP_LEVELS.length) return 100;
  var start = XP_LEVELS[lv-1], end = XP_LEVELS[lv];
  return Math.round((xp - start) / (end - start) * 100);
}

function getXPToNext(xp) {
  var lv = getLevelFromXP(xp);
  if (lv >= XP_LEVELS.length) return 0;
  return XP_LEVELS[lv] - xp;
}

function getLevelTitle(xp) { return LEVEL_TITLES[getLevelFromXP(xp)] || 'Legend'; }

function getXPMultiplier() {
  var mult = hasPro() ? 2 : 1;
  if (S.streak >= 7) mult = Math.max(mult, 1.5);
  if (S.streak >= 3) mult = Math.max(mult, 1.25);
  if ((S.currentRoll || 0) >= ROLL_THRESHOLD) mult += 0.25;
  return mult;
}

function addXP(amount) {
  var actual = Math.round(amount * getXPMultiplier());
  if (actual <= 0) return 0;
  var lvBefore = getLevelFromXP(S.xp);
  S.xp += actual;
  var lvAfter = getLevelFromXP(S.xp);
  saveState();
  spawnFloatingXP(actual);
  if (lvAfter > lvBefore) { playLevelUp(); setTimeout(function(){ showLevelUpModal(lvAfter); }, 700); }
  checkBadges();
  // Update league weekly XP
  if (typeof updateLeagueXP === 'function') updateLeagueXP(actual);
  return actual;
}

// ══════════════════════════════════════════════════════════════
//  CHAPTER PROGRESS
// ══════════════════════════════════════════════════════════════

function getChapterLevelProgress(chapterId) { return S.chapterProgress[chapterId] || {}; }

function getLevelData(chapterId, levelNum) {
  var prog = getChapterLevelProgress(chapterId);
  return prog['lvl' + levelNum] || { done:false, bestScore:0, attempts:0, completedAt:null };
}

function isLevelComplete(chapterId, levelNum) { return getLevelData(chapterId, levelNum).done === true; }

function isLevelUnlocked(chapterId, levelNum) {
  if (levelNum === 1) return true;
  return isLevelComplete(chapterId, levelNum - 1);
}

function levelsCompleted(chapterId) {
  var count = 0;
  for (var n = 1; n <= 5; n++) { if (isLevelComplete(chapterId, n)) count++; }
  return count;
}

function isChapterMastered(chapterId) { return levelsCompleted(chapterId) === 5; }
function isLegendaryUnlocked(chapterId) { return isChapterMastered(chapterId); }
function isLegendaryComplete(chapterId) { return !!(S.legendaryChapters && S.legendaryChapters.includes(chapterId)); }

function getChapterFadeState(chapterId) {
  if (!isChapterMastered(chapterId)) return 'fresh';
  var latest = 0;
  for (var n = 1; n <= 5; n++) {
    var d = getLevelData(chapterId, n);
    if (d.completedAt && d.completedAt > latest) latest = d.completedAt;
  }
  if (!latest) return 'fresh';
  var days = (Date.now() - latest) / 86400000;
  if (days >= FADE_DAYS) return 'stale';
  if (days >= FADE_DAYS * 0.7) return 'fading';
  return 'fresh';
}

function chapterNodeState(chapterId) {
  var done = levelsCompleted(chapterId);
  if (done === 0) return 'idle';
  if (isLegendaryComplete(chapterId)) return 'legendary';
  if (done === 5) {
    var fade = getChapterFadeState(chapterId);
    if (fade === 'stale') return 'stale';
    if (fade === 'fading') return 'fading';
    return 'mastered';
  }
  return 'active';
}

function recordLevelResult(chapterId, levelNum, score, isLegendary) {
  if (!S.chapterProgress[chapterId]) S.chapterProgress[chapterId] = {};
  var key  = isLegendary ? 'legendary' : 'lvl' + levelNum;
  var lv   = isLegendary ? LEGENDARY_LEVEL : CHAPTER_LEVELS[levelNum - 1];
  var prev = S.chapterProgress[chapterId][key] || { done:false, bestScore:0, attempts:0 };
  var passed = score >= lv.pass;

  S.chapterProgress[chapterId][key] = {
    done: passed || prev.done,
    bestScore: Math.max(score, prev.bestScore),
    attempts: prev.attempts + 1,
    completedAt: passed ? Date.now() : (prev.completedAt || null),
  };

  if (isLegendary && passed) {
    if (!S.legendaryChapters) S.legendaryChapters = [];
    if (!S.legendaryChapters.includes(chapterId)) S.legendaryChapters.push(chapterId);
  }
  if (!isLegendary && passed && !S.completedChapters.includes(chapterId)) S.completedChapters.push(chapterId);
  if (!isLegendary && isChapterMastered(chapterId) && !S.masteredChapters.includes(chapterId)) S.masteredChapters.push(chapterId);

  saveState();
  return passed;
}

// ══════════════════════════════════════════════════════════════
//  QUESTION POOL — difficulty ordered easy→hard within level
// ══════════════════════════════════════════════════════════════

function buildQuestionPool(chapter, position, levelNum, isLegendary) {
  var lv    = isLegendary ? LEGENDARY_LEVEL : CHAPTER_LEVELS[levelNum - 1];
  var diffs = lv.difficulty;
  var qs    = chapter.questions;
  var pool  = [];

  if (Array.isArray(qs)) {
    pool = qs.filter(function(q) { return !q.difficulty || diffs.includes(q.difficulty); });
    pool = shuffleArray(pool).slice(0, QUESTIONS_PER_LEVEL);
  } else {
    var core    = (qs.core    || []).filter(function(q) { return matchesDifficulty(q, diffs); });
    var posPool = (qs[position] || []).filter(function(q) { return matchesDifficulty(q, diffs); });
    var others  = [];
    POSITIONS.forEach(function(p) {
      if (p !== position && p !== 'All-Rounder') {
        (qs[p] || []).forEach(function(q) { if (matchesDifficulty(q, diffs)) others.push(q); });
      }
    });
    others = shuffleArray(others);

    var used = {};
    function addUnique(arr, max) {
      var added = 0;
      for (var i = 0; i < arr.length && added < max; i++) {
        if (!used[arr[i].q]) { pool.push(arr[i]); used[arr[i].q] = true; added++; }
      }
    }
    addUnique(shuffleArray(core),    Math.ceil(QUESTIONS_PER_LEVEL * 0.5));
    addUnique(shuffleArray(posPool), Math.ceil(QUESTIONS_PER_LEVEL * 0.3));
    addUnique(others,                QUESTIONS_PER_LEVEL);

    var fallback = shuffleArray([].concat(core, posPool, others));
    addUnique(fallback, QUESTIONS_PER_LEVEL);

    while (pool.length < QUESTIONS_PER_LEVEL && core.length > 0) {
      pool.push(core[pool.length % core.length]);
    }
    pool = pool.slice(0, QUESTIONS_PER_LEVEL);
  }

  // Sort by difficulty ASC — easy first, hard last
  pool.sort(function(a, b) { return (a.difficulty || 2) - (b.difficulty || 2); });

  // Shuffle within each difficulty band
  var bands = {}, result = [];
  pool.forEach(function(q) { var d = q.difficulty || 2; if (!bands[d]) bands[d] = []; bands[d].push(q); });
  [1, 2, 3, 4].forEach(function(d) { if (bands[d]) result = result.concat(shuffleArray(bands[d])); });

  return result.map(shuffleQuestion);
}

function matchesDifficulty(q, diffs) { return !q.difficulty || diffs.includes(q.difficulty); }

function shuffleQuestion(q) {
  var opts = q.opts.slice();
  var correct = opts[q.a];
  
  // Normalise answer lengths to reduce "longest = correct" pattern
  // Trim correct answer if it's significantly longer than the longest wrong answer
  var wrongOpts = opts.filter(function(o, i) { return i !== q.a; });
  var maxWrongLen = Math.max.apply(null, wrongOpts.map(function(o) { return o.length; }));
  var correctLen = correct.length;
  
  if (correctLen > maxWrongLen * 1.5 && correctLen > 40) {
    // Trim correct answer to be max 40% longer than the longest wrong answer
    var maxAllowed = Math.max(maxWrongLen + 15, 45);
    var trimmed = correct;
    if (correctLen > maxAllowed) {
      // Try to trim at a natural break point near the target length
      var breakPoints = [' — ', '. ', ', which', ', making', ' and ', ', so ', ', '];
      for (var b = 0; b < breakPoints.length; b++) {
        // Search in a wide window around the target
        var searchFrom = Math.max(20, maxAllowed - 25);
        var searchTo = maxAllowed + 40;
        var idx = correct.indexOf(breakPoints[b], searchFrom);
        if (idx > 20 && idx <= searchTo) {
          trimmed = correct.substring(0, idx);
          break;
        }
      }
      // If no break found, hard cut at maxAllowed
      if (trimmed === correct && correctLen > maxAllowed + 20) {
        trimmed = correct.substring(0, maxAllowed);
        // Clean up to last word boundary
        var lastSpace = trimmed.lastIndexOf(' ');
        if (lastSpace > 20) trimmed = trimmed.substring(0, lastSpace);
      }
    }
    // Replace correct in opts array
    opts[q.a] = trimmed;
    correct = trimmed;
  }
  
  var shuffled = shuffleArray(opts);
  return Object.assign({}, q, { opts: shuffled, a: shuffled.indexOf(correct) });
}

function shuffleArray(arr) {
  var a = arr.slice();
  for (var i = a.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1));
    var t = a[i]; a[i] = a[j]; a[j] = t;
  }
  return a;
}

// ══════════════════════════════════════════════════════════════
//  CHECKPOINT SYSTEM
// ══════════════════════════════════════════════════════════════

var ZONE_CHAPTER_MAP = {
  grassroots: ['f1','r1','f2','f5','r2'],
  sunday:     ['f3','f4','t1','t2','t3','s1','m1','d1','g1','f8','f12'],
  academy:    ['f6','f7','f9','s2','s3','w1','w2','fb1','fb2','mi2','mi3','gk2_dist','gk3_box','gk4_1v1','d2'],
  reserve:    ['ta4','ta5','ta6','ta7','mg1','mg2','mg3','r3','r4','biz1','biz2','biz3'],
  semipro:    ['ta8','ta9','ta10','f10','f11','fit1','fit2','biz4'],
  pro:        ['an1','an2','man1','man2','p1','p2'],
};

function isCheckpointDone(zoneId) { return !!(S.checkpointsDone && S.checkpointsDone[zoneId]); }

function passCheckpoint(zoneId) {
  if (!S.checkpointsDone) S.checkpointsDone = {};
  S.checkpointsDone[zoneId] = true;
  saveState();
}

function startCheckpointQuiz(zoneId) {
  var chapterIds = ZONE_CHAPTER_MAP[zoneId] || [];
  var allQs = [];
  chapterIds.forEach(function(id) {
    var ch = typeof getChapterById === 'function' ? getChapterById(id) : null;
    if (!ch) return;
    var qs = ch.questions;
    var pool = Array.isArray(qs) ? qs : (qs.core || []);
    pool.forEach(function(q) { if ((q.difficulty || 2) >= 2) allQs.push(q); });
  });
  var questions = shuffleArray(allQs).slice(0, 10).map(shuffleQuestion);
  S.currentRoll = 0;
  QZ = { chapter:null, levelNum:null, questions:questions, index:0, score:0, startTime:0, fastCount:0,
         isDaily:false, isLegendary:false, isCheckpoint:true, checkpointZone:zoneId };
  showScreen('s-quiz');
  renderQuizHeader();
  renderQuestion();
}

// ══════════════════════════════════════════════════════════════
//  HEARTS
// ══════════════════════════════════════════════════════════════

var MAX_HEARTS     = 5;
var HEART_REGEN_MS = 30 * 60 * 1000;

function getHearts() {
  if (hasPro()) return MAX_HEARTS;
  if (S.hearts >= MAX_HEARTS) return MAX_HEARTS;
  if (S.heartRegenStart) {
    var elapsed = Date.now() - S.heartRegenStart;
    var regened = Math.floor(elapsed / HEART_REGEN_MS);
    if (regened > 0) {
      S.hearts = Math.min(MAX_HEARTS, S.hearts + regened);
      S.heartRegenStart = S.hearts < MAX_HEARTS ? S.heartRegenStart + regened * HEART_REGEN_MS : null;
      saveState();
    }
  }
  return S.hearts;
}

function loseHeart() {
  if (hasPro() || (QZ && QZ.isLegendary)) return;
  S.hearts = Math.max(0, (S.hearts || MAX_HEARTS) - 1);
  if (!S.heartRegenStart) S.heartRegenStart = Date.now();
  saveState();
  if (S.hearts === 0) showNoHeartsModal();
}

function getHeartRegenText() {
  if (!S.heartRegenStart) return '';
  var remaining = HEART_REGEN_MS - ((Date.now() - S.heartRegenStart) % HEART_REGEN_MS);
  return 'Next heart in ' + Math.ceil(remaining / 60000) + ' min';
}

function showNoHeartsModal() {
  var o = document.createElement('div');
  o.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,.88);z-index:1000;display:flex;align-items:center;justify-content:center;padding:1.5rem;';
  o.innerHTML = '<div style="background:#0a1020;border:1px solid rgba(255,94,138,.25);border-radius:24px;padding:2rem;text-align:center;max-width:340px;width:100%;">' +
    '<div style="font-size:3.5rem;margin-bottom:.5rem;">💔</div>' +
    '<h2 style="font-family:\'Bebas Neue\',sans-serif;font-size:2rem;color:#ff5e8a;margin-bottom:.4rem;">Out of Hearts!</h2>' +
    '<p style="font-size:.88rem;color:rgba(240,244,255,.5);margin-bottom:.3rem;">' + getHeartRegenText() + '</p>' +
    '<p style="font-size:.82rem;color:rgba(240,244,255,.4);margin-bottom:1.25rem;">Hearts refill every 30 mins. Pro = unlimited.</p>' +
    '<div style="display:flex;flex-direction:column;gap:.5rem;">' +
    '<button onclick="this.closest(\'div[style]\').remove()" style="background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.12);color:#f0f4ff;font-family:\'DM Sans\',sans-serif;font-weight:700;font-size:.9rem;padding:.85rem;border-radius:12px;cursor:pointer;">Wait ⏱️</button>' +
    '<button onclick="this.closest(\'div[style]\').remove();showProModal()" style="background:linear-gradient(135deg,#fbbf24,#d97706);color:#000;border:none;font-family:\'DM Sans\',sans-serif;font-weight:900;font-size:.9rem;padding:.85rem;border-radius:12px;cursor:pointer;">⭐ Go Pro</button>' +
    '</div></div>';
  document.body.appendChild(o);
}

// ══════════════════════════════════════════════════════════════
//  PRO
// ══════════════════════════════════════════════════════════════

function hasPro() {
  if (!S.isPro) return false;
  if (!S.proExpires) return true;
  return Date.now() < S.proExpires;
}

function grantPro(durationMs) {
  S.isPro = true; S.proExpires = durationMs ? Date.now() + durationMs : null;
  S.hearts = MAX_HEARTS; saveState();
}

// ══════════════════════════════════════════════════════════════
//  STREAK
// ══════════════════════════════════════════════════════════════

function checkStreak() {
  var today = new Date().toDateString();
  var yesterday = new Date(Date.now() - 86400000).toDateString();
  if (S.lastLogin === today) return;
  S.streak = (S.lastLogin === yesterday || S.lastLogin === new Date(Date.now() - 26*3600000).toDateString())
    ? S.streak + 1 : (!S.lastLogin ? 1 : 1);
  S.lastLogin = today; saveState();
}

// ══════════════════════════════════════════════════════════════
//  SEEN INTROS
// ══════════════════════════════════════════════════════════════

function hasSeenIntro(chapterId, levelNum) { return !!(S.seenIntros && S.seenIntros[chapterId + '_' + levelNum]); }
function markIntroSeen(chapterId, levelNum) {
  if (!S.seenIntros) S.seenIntros = {};
  S.seenIntros[chapterId + '_' + levelNum] = true; saveState();
}

// ══════════════════════════════════════════════════════════════
//  ON A ROLL
// ══════════════════════════════════════════════════════════════

function updateRoll(correct) {
  if (correct) {
    S.currentRoll = (S.currentRoll || 0) + 1;
    if (S.currentRoll === ROLL_THRESHOLD) showOnARoll();
  } else {
    S.currentRoll = 0;
  }
}

function showOnARoll() {
  var div = document.createElement('div');
  div.style.cssText = 'position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);z-index:500;' +
    'background:linear-gradient(135deg,#b8ff57,#5edfff);color:#000;font-family:\'Bebas Neue\',sans-serif;' +
    'font-size:2rem;padding:.6rem 1.4rem;border-radius:16px;pointer-events:none;animation:rollPop .8s cubic-bezier(.34,1.56,.64,1) both;';
  div.textContent = '🔥 On A Roll!';
  document.body.appendChild(div);
  setTimeout(function() { if (div.parentNode) div.remove(); }, 1500);
}

// ══════════════════════════════════════════════════════════════
//  QUIZ ENGINE
// ══════════════════════════════════════════════════════════════

var QZ = { chapter:null, levelNum:1, questions:[], index:0, score:0,
           startTime:0, fastCount:0, isDaily:false, isLegendary:false,
           isCheckpoint:false, checkpointZone:null };

function startChapterLevel(chapterId, levelNum, isLegendary) {
  var ch = typeof getChapterById === 'function' ? getChapterById(chapterId) : null;
  if (!ch) return;
  if (!isLegendary && getHearts() <= 0) { showNoHeartsModal(); return; }
  markIntroSeen(chapterId, levelNum);
  var questions = buildQuestionPool(ch, S.position || 'All-Rounder', levelNum, isLegendary);
  S.currentRoll = 0;
  QZ = { chapter:ch, levelNum: isLegendary ? 6 : levelNum, questions:questions,
         index:0, score:0, startTime:0, fastCount:0,
         isDaily:false, isLegendary:!!isLegendary, isCheckpoint:false, checkpointZone:null };
  showScreen('s-quiz'); renderQuizHeader(); renderQuestion();
}

function startDailyQuiz() {
  var questions = typeof getDailyQuestions === 'function' ? getDailyQuestions(10) : [];
  S.currentRoll = 0;
  QZ = { chapter:null, levelNum:null, questions:questions, index:0, score:0, startTime:0,
         fastCount:0, isDaily:true, isLegendary:false, isCheckpoint:false, checkpointZone:null };
  showScreen('s-quiz'); renderQuizHeader(); renderQuestion();
}

function renderQuizHeader() {
  var ch = QZ.chapter, lvNum = QZ.levelNum;
  var lv = QZ.isLegendary ? LEGENDARY_LEVEL : (lvNum ? CHAPTER_LEVELS[Math.min(lvNum,5) - 1] : null);
  var titleEl = elId('quizChapterTitle');
  if (titleEl) {
    if (QZ.isCheckpoint) titleEl.textContent = '🏁 Zone Checkpoint';
    else if (QZ.isDaily) titleEl.textContent = '📅 Daily Challenge';
    else if (ch) titleEl.textContent = ch.emoji + ' ' + ch.title + (lv ? ' · ' + lv.icon + ' ' + lv.name : '');
  }
  var totalEl = elId('qTotal'); if (totalEl) totalEl.textContent = QZ.questions.length;
  var heartsEl = elId('quizHearts');
  if (heartsEl) {
    if (QZ.isLegendary) {
      heartsEl.innerHTML = '<span style="font-size:.7rem;font-weight:800;color:#ff5e8a;background:rgba(255,94,138,.12);padding:.2rem .55rem;border-radius:99px;border:1px solid rgba(255,94,138,.25);">NO HEARTS</span>';
    } else {
      var h = getHearts();
      heartsEl.innerHTML = [1,2,3,4,5].map(function(i) {
        return '<span style="font-size:.8rem;' + (i>h?'opacity:.2;filter:grayscale(1);':'') + '">❤️</span>';
      }).join('');
    }
  }
}

function renderQuestion() {
  var q = QZ.questions[QZ.index];
  if (!q) { finishQuiz(); return; }
  QZ.startTime = Date.now();
  var total = QZ.questions.length;
  var numEl = elId('qNum'); if (numEl) numEl.textContent = QZ.index + 1;
  var progEl = elId('quizProgress'); if (progEl) progEl.style.width = Math.round(QZ.index/total*100) + '%';
  renderQuizHeader();

  var diffLabels = ['','🟢 Beginner','🔵 Intermediate','🟠 Advanced','🔴 Expert'];
  var area = elId('quiz-area'); if (!area) return;

  area.innerHTML =
    '<div class="glass anim-slide" style="padding:1.2rem;margin-bottom:.82rem;">' +
      (q.difficulty ? '<div style="font-size:.7rem;color:var(--t2);margin-bottom:.35rem;">' + (diffLabels[q.difficulty]||'') + '</div>' : '') +
      '<div style="font-size:1.05rem;font-weight:700;line-height:1.5;">' + q.q + '</div>' +
    '</div>' +
    '<div id="options" style="display:flex;flex-direction:column;gap:.48rem;">' +
      q.opts.map(function(opt, i) {
        return '<button class="qopt" id="opt-' + i + '" onclick="selectAnswer(' + i + ')" style="' +
          'width:100%;padding:.85rem .92rem;background:rgba(255,255,255,.04);border:1.5px solid rgba(255,255,255,.08);' +
          'border-radius:12px;color:#f0f4ff;font-family:\'DM Sans\',sans-serif;font-size:.875rem;font-weight:500;' +
          'text-align:left;cursor:pointer;display:flex;align-items:flex-start;gap:.65rem;transition:all .13s;-webkit-tap-highlight-color:transparent;min-height:52px;">' +
          '<span style="min-width:22px;height:22px;border-radius:7px;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.12);' +
          'display:flex;align-items:center;justify-content:center;font-size:.68rem;font-weight:800;color:rgba(240,244,255,.5);flex-shrink:0;">' +
          String.fromCharCode(65+i) + '</span><span>' + opt + '</span></button>';
      }).join('') +
    '</div><div id="quiz-feedback" style="margin-top:.88rem;"></div><div id="quiz-next" style="margin-top:.65rem;"></div>';
}

function selectAnswer(idx) {
  var q = QZ.questions[QZ.index]; if (!q) return;
  document.querySelectorAll('.qopt').forEach(function(b){ b.disabled=true; b.style.cursor='not-allowed'; });
  var correct = idx === q.a;
  var fast    = (Date.now() - QZ.startTime) < 5000 && correct;
  var optBtn  = elId('opt-' + idx), corBtn = elId('opt-' + q.a);
  if (optBtn) {
    if (correct) {
      optBtn.style.borderColor='#b8ff57'; optBtn.style.background='rgba(184,255,87,.07)';
      var sp = optBtn.querySelectorAll('span'); if(sp[0]){sp[0].style.background='#b8ff57';sp[0].style.color='#000';}
    } else { optBtn.style.borderColor='#ff5e8a'; optBtn.style.background='rgba(255,94,138,.07)'; optBtn.style.animation='shake .35s ease'; }
  }
  if (!correct && corBtn) { corBtn.style.borderColor='#b8ff57'; corBtn.style.background='rgba(184,255,87,.07)'; }
  correct ? playCorrect() : playWrong();
  if (!correct) loseHeart();
  if (correct) QZ.score++;
  if (fast)    QZ.fastCount++;
  updateRoll(correct);

  if (QZ.chapter) {
    var key = QZ.chapter.id + '_' + QZ.index;
    if (!S.questionHistory) S.questionHistory = {};
    if (!S.questionHistory[key]) S.questionHistory[key] = {correct:0,incorrect:0};
    S.questionHistory[key][correct?'correct':'incorrect']++;
  }

  var gafferReact = typeof getGafferReaction === 'function' ? getGafferReaction(correct) : (correct ? '✅ Correct!' : '❌ Not quite...');
  var fb = elId('quiz-feedback');
  if (fb) {
    fb.innerHTML = '<div class="anim-slide" style="padding:.88rem;border-radius:12px;' +
      'background:' + (correct?'rgba(184,255,87,.07)':'rgba(255,94,138,.07)') + ';' +
      'border:1px solid ' + (correct?'rgba(184,255,87,.2)':'rgba(255,94,138,.2)') + ';">' +
      '<div style="display:flex;align-items:center;gap:.5rem;margin-bottom:.35rem;">' +
        '<div style="font-size:1.2rem;filter:drop-shadow(0 0 6px ' + (correct?'#b8ff57':'#ff5e8a') + ');">🧠</div>' +
        '<div style="font-weight:700;color:' + (correct?'#b8ff57':'#ff5e8a') + ';font-size:.9rem;">' +
          gafferReact +
          (fast?' <span style="color:#ffb627;font-size:.75rem;">⚡ Fast!</span>':'') +
          (!correct&&!QZ.isLegendary?' <span style="font-size:.75rem;color:rgba(240,244,255,.4);">❤️ -1</span>':'') +
        '</div>' +
      '</div>' +
      '<div style="font-size:.84rem;color:rgba(240,244,255,.65);line-height:1.55;">' + (q.exp||'') + '</div>' +
      '</div>';
  }

  // Coach Says every 3 correct
  if (correct && typeof checkCoachSays === 'function' && QZ.chapter) {
    checkCoachSays(QZ.score, QZ.chapter.cat || 'default');
  }

  var isLast = QZ.index >= QZ.questions.length - 1;
  var nextEl = elId('quiz-next');
  if (nextEl) {
    nextEl.innerHTML = '<button class="anim-slide" onclick="' + (isLast?'finishQuiz()':'nextQuestion()') + '" style="' +
      'width:100%;padding:.88rem;border:none;border-radius:13px;' +
      'background:' + (isLast?'var(--lime)':'rgba(255,255,255,.07)') + ';' +
      'color:' + (isLast?'#000':'#f0f4ff') + ';' +
      'font-family:\'DM Sans\',sans-serif;font-weight:900;font-size:.92rem;cursor:pointer;transition:all .14s;">' +
      (isLast?'See Results 🏆':'Next →') + '</button>';
  }
}

function nextQuestion() { QZ.index++; renderQuestion(); }

function finishQuiz() {
  var ch = QZ.chapter, lvNum = QZ.levelNum;
  var total = QZ.questions.length, score = QZ.score;
  var lv = QZ.isLegendary ? LEGENDARY_LEVEL : (lvNum && lvNum <= 5 ? CHAPTER_LEVELS[lvNum-1] : null);
  var passed = false;

  if (QZ.isCheckpoint) {
    passed = score >= CHECKPOINT_PASS;
    if (passed) passCheckpoint(QZ.checkpointZone);
  } else if (QZ.isDaily) {
    S.dailyChallengesCompleted = (S.dailyChallengesCompleted||0) + 1;
    S.lastDailyDate = new Date().toDateString();
    passed = true;
    // Award daily pack — 1 card baseline, 2 for 7+, 3 for perfect
    if (typeof awardDailyPack === 'function') {
      awardDailyPack(score, total);
    }
  } else if (ch && lvNum) {
    passed = recordLevelResult(ch.id, lvNum <= 5 ? lvNum : null, score, QZ.isLegendary);
  }

  S.fastAnswers = (S.fastAnswers||0) + QZ.fastCount;
  S.currentRoll = 0;
  saveState(); checkBadges();

  var baseXP = QZ.isCheckpoint?100 : QZ.isDaily?60 : (lv?lv.xp:20);
  var earnXP  = Math.round(baseXP * (score/total));
  var bonusXP = (passed && !QZ.isDaily) ? Math.round(baseXP*0.5) : 0;
  addXP(earnXP + bonusXP);

  var pct = Math.round(score/total*100);
  if (pct === 100) { if(typeof confetti!=='undefined') confetti({particleCount:180,spread:90,origin:{y:.55}}); playGoal(); }
  else if (passed) { if(typeof confetti!=='undefined') confetti({particleCount:80,spread:60,origin:{y:.55}}); }

  var progEl = elId('quizProgress'); if(progEl) progEl.style.width='100%';

  var emoji = pct===100?'🏆':passed?'⭐':pct>=60?'👍':'💪';
  var msg   = pct===100?'PERFECT!':passed?(QZ.isLegendary?'🔥 LEGENDARY!':'LEVEL COMPLETE!'):'KEEP GOING!';
  var area  = elId('quiz-area'); if (!area) return;

  var nextLvl     = (!QZ.isLegendary && !QZ.isCheckpoint && lvNum && lvNum < 5) ? lvNum+1 : null;
  var nextUnlocked = nextLvl && ch && isLevelUnlocked(ch.id, nextLvl) && passed;
  var showLegendary = passed && ch && isLegendaryUnlocked(ch.id) && !QZ.isLegendary && lvNum===5;

  area.innerHTML =
    '<div style="text-align:center;padding:1rem 0;" class="anim-slide">' +
    '<div style="font-size:4.5rem;margin-bottom:.5rem;">' + emoji + '</div>' +
    '<h2 style="font-family:\'Bebas Neue\',sans-serif;font-size:2.6rem;color:' + (passed?'var(--lime)':'var(--amber)') + ';line-height:1;">' + score + '/' + total + '</h2>' +
    '<div style="font-family:\'Bebas Neue\',sans-serif;font-size:1.3rem;color:rgba(240,244,255,.45);margin-bottom:.85rem;">' + msg + '</div>' +
    '<div style="display:flex;gap:.5rem;justify-content:center;flex-wrap:wrap;margin-bottom:1.25rem;">' +
      '<div class="glass2" style="padding:.55rem .9rem;text-align:center;"><div style="font-weight:900;color:var(--lime);">+' + earnXP + ' XP</div><div style="font-size:.66rem;color:rgba(240,244,255,.4);">Earned</div></div>' +
      (bonusXP>0?'<div class="glass2" style="padding:.55rem .9rem;text-align:center;"><div style="font-weight:900;color:var(--amber);">+'+bonusXP+'</div><div style="font-size:.66rem;color:rgba(240,244,255,.4);">Bonus</div></div>':'') +
    '</div>' +
    (passed&&lv?'<div style="background:'+lv.bg+';border:1px solid '+lv.border+';border-radius:99px;padding:.4rem 1rem;display:inline-flex;align-items:center;gap:.4rem;margin-bottom:1rem;font-size:.8rem;font-weight:700;color:'+lv.color+';">'+lv.icon+' '+(QZ.isLegendary?'Legendary':'Level '+lvNum)+' Complete!</div>':'') +
    (!passed&&!QZ.isCheckpoint?'<p style="color:var(--amber);font-size:.82rem;margin-bottom:1rem;">Need '+(lv?lv.pass:CHECKPOINT_PASS)+'/'+total+' to pass. Try again!</p>':'') +
    (QZ.isCheckpoint&&!passed?'<p style="color:var(--rose);font-size:.82rem;margin-bottom:1rem;">Need '+CHECKPOINT_PASS+'/10 to unlock the next zone.</p>':'') +
    '<div style="display:flex;flex-direction:column;gap:.5rem;">' +
      (showLegendary?'<button onclick="startChapterLevel(\''+ch.id+'\',5,true)" style="width:100%;padding:.88rem;border:none;border-radius:13px;background:linear-gradient(135deg,#ff5e8a,#9b7fff);color:#fff;font-family:\'DM Sans\',sans-serif;font-weight:900;font-size:.95rem;cursor:pointer;">🔥 Legendary Challenge →</button>':'') +
      (nextUnlocked?'<button onclick="openLevelIntro(\''+ch.id+'\','+nextLvl+')" style="width:100%;padding:.88rem;border:none;border-radius:13px;background:linear-gradient(135deg,'+CHAPTER_LEVELS[nextLvl-1].color+','+CHAPTER_LEVELS[nextLvl-1].color+'bb);color:#000;font-family:\'DM Sans\',sans-serif;font-weight:900;font-size:.95rem;cursor:pointer;">'+CHAPTER_LEVELS[nextLvl-1].icon+' Level '+nextLvl+' — '+CHAPTER_LEVELS[nextLvl-1].name+' →</button>':'') +
      (!QZ.isCheckpoint&&ch&&lvNum?'<button onclick="openLevelIntro(\''+ch.id+'\','+(QZ.isLegendary?5:lvNum)+(QZ.isLegendary?',true':'')+')" style="width:100%;padding:.88rem;border:1.5px solid rgba(255,255,255,.1);border-radius:13px;background:rgba(255,255,255,.05);color:#f0f4ff;font-family:\'DM Sans\',sans-serif;font-weight:700;font-size:.88rem;cursor:pointer;">'+(passed?'Replay 🔄':'Retry 💪')+'</button>':'') +
      (QZ.isCheckpoint&&!passed?'<button onclick="startCheckpointQuiz(\''+QZ.checkpointZone+'\')" style="width:100%;padding:.88rem;border:none;border-radius:13px;background:linear-gradient(135deg,var(--amber),#d97706);color:#000;font-family:\'DM Sans\',sans-serif;font-weight:900;font-size:.95rem;cursor:pointer;">Try Again 🏁</button>':'') +
      '<button onclick="goHome()" style="width:100%;padding:.88rem;border:1px solid rgba(255,255,255,.07);border-radius:13px;background:transparent;color:rgba(240,244,255,.4);font-family:\'DM Sans\',sans-serif;font-weight:600;font-size:.84rem;cursor:pointer;">← Back to Path</button>' +
    '</div></div>';
}

// ══════════════════════════════════════════════════════════════
//  DEFAULT CONTENT HELPERS
// ══════════════════════════════════════════════════════════════

function getDefaultQuote(ch, levelNum) {
  var q = ['Every great player started with the basics.','Technique sharpens with practice — these will challenge you.','Good players separate from average ones here.','Pro level. What coaches teach at academies.','Only the best reach Level 5. Near-perfect required.'];
  return q[(levelNum-1)%q.length] || q[0];
}

function getDefaultLearns(ch, levelNum, lvDef) {
  return ['Core concepts at ' + lvDef.name + ' level', (ch.cat||'Football') + ' fundamentals', lvDef.desc, 'Building toward Level ' + Math.min(levelNum+1,5)];
}

// ══════════════════════════════════════════════════════════════
//  SOUND
// ══════════════════════════════════════════════════════════════

var _audioCtx = null;
function getAudio() {
  if (!_audioCtx) { try { _audioCtx = new (window.AudioContext || window.webkitAudioContext)(); } catch(e){} }
  return _audioCtx;
}
function playTone(freq, dur, type, vol) {
  if (!S.settings||!S.settings.sound) return;
  var ctx = getAudio(); if (!ctx) return;
  try {
    var o=ctx.createOscillator(), g=ctx.createGain();
    o.connect(g); g.connect(ctx.destination);
    o.type=type||'sine'; o.frequency.setValueAtTime(freq,ctx.currentTime);
    g.gain.setValueAtTime(vol||0.15,ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001,ctx.currentTime+dur);
    o.start(ctx.currentTime); o.stop(ctx.currentTime+dur);
  } catch(e){}
}
function playCorrect()  { playTone(523,.12); setTimeout(function(){playTone(659,.15);},100); }
function playWrong()    { playTone(220,.25,'sawtooth',.1); }
function playLevelUp()  { [523,659,784,1047].forEach(function(f,i){setTimeout(function(){playTone(f,.2);},i*120);}); }
function playGoal()     { [784,880,1047].forEach(function(f,i){setTimeout(function(){playTone(f,.18);},i*80);}); }

// ══════════════════════════════════════════════════════════════
//  FLOATING XP + LEVEL UP
// ══════════════════════════════════════════════════════════════

function spawnFloatingXP(amount) {
  var div = document.createElement('div');
  div.textContent = '+' + amount + ' XP';
  div.style.cssText = 'position:fixed;bottom:90px;right:20px;z-index:500;background:#b8ff57;color:#000;font-weight:900;font-family:\'Bebas Neue\',sans-serif;font-size:1.35rem;padding:.32rem .82rem;border-radius:99px;pointer-events:none;animation:floatUp 1.2s ease forwards;';
  document.body.appendChild(div);
  setTimeout(function(){ if(div.parentNode) div.remove(); }, 1300);
}

// ══════════════════════════════════════════════════════════════
//  BADGES
// ══════════════════════════════════════════════════════════════

function checkBadges() {
  if (typeof BADGES === 'undefined') return;
  var newEarned = false;
  BADGES.forEach(function(b) {
    if (S.badges.includes(b.id)) return;
    var earned = typeof getEarnedBadges==='function' ? getEarnedBadges(S).some(function(e){return e.id===b.id;}) : false;
    if (earned) { S.badges.push(b.id); newEarned=true; setTimeout(function(){showToast('🏅 Badge: '+b.name+'!');},600); }
  });
  if (newEarned) saveState();
}

// ══════════════════════════════════════════════════════════════
//  HELPERS
// ══════════════════════════════════════════════════════════════

function elId(id) { return id ? document.getElementById(id) : null; }
window.elId = elId;
function setEl(id, val) { var e = elId(id); if (e) e.textContent = val; }

(function injectAnims() {
  if (document.getElementById('pf-anims')) return;
  var s = document.createElement('style'); s.id = 'pf-anims';
  s.textContent =
    '@keyframes floatUp{0%{opacity:1;transform:translateY(0) scale(1)}80%{opacity:1;transform:translateY(-60px) scale(1.1)}100%{opacity:0;transform:translateY(-80px) scale(.9)}}' +
    '@keyframes slideIn{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}' +
    '@keyframes popIn{0%{transform:scale(.7);opacity:0}70%{transform:scale(1.08)}100%{transform:scale(1);opacity:1}}' +
    '@keyframes shake{0%,100%{transform:translateX(0)}20%{transform:translateX(-7px)}40%{transform:translateX(7px)}60%{transform:translateX(-4px)}80%{transform:translateX(4px)}}' +
    '@keyframes rollPop{0%{transform:translate(-50%,-50%) scale(.5);opacity:0}60%{transform:translate(-50%,-50%) scale(1.1)}100%{transform:translate(-50%,-50%) scale(1);opacity:1}}' +
    '.anim-slide{animation:slideIn .32s ease both}.anim-pop{animation:popIn .4s cubic-bezier(.34,1.56,.64,1) both}' +
    '.glass{background:rgba(255,255,255,.04);backdrop-filter:saturate(180%) blur(18px);-webkit-backdrop-filter:saturate(180%) blur(18px);border:1px solid rgba(255,255,255,.07);border-radius:16px;position:relative;overflow:hidden}' +
    '.glass::before{content:\'\';position:absolute;top:0;left:0;right:0;height:1px;background:linear-gradient(90deg,transparent,rgba(255,255,255,.1),transparent);pointer-events:none}' +
    '.glass2{background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.13);border-radius:16px;position:relative}' +
    '.hidden{display:none!important}';
  document.head.appendChild(s);
})();
