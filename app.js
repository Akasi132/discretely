/* Discretely - Duolingo-style app logic for the discrete math course.
   Plain JS, no build step, no deps. State in localStorage. */

const KEY = 'discretely.v2';
const MAX_HEARTS = 5;
const REFILL_COST = 50;      // points to refill hearts in the shop
const FREEZE_COST = 100;     // points for a streak freeze
const XP_PER_CORRECT = 2;
const XP_PER_LESSON = 10;

/* ============================== state ============================== */
const blank = () => ({
  points:0, hearts:MAX_HEARTS, streak:0, lastDay:null, freezes:0,
  lessons:{}, mistakes:[],
  quests:{ day:null, xp:0, lessons:0, bestRun:0, claimed:[] }
});

function load(){
  try {
    const raw = JSON.parse(localStorage.getItem(KEY));
    if (!raw || typeof raw !== 'object') return blank();
    const s = Object.assign(blank(), raw);
    s.quests = Object.assign(blank().quests, raw.quests || {});
    return s;
  } catch { return blank(); }
}
function save(){ try { localStorage.setItem(KEY, JSON.stringify(state)); } catch {} }
let state = load();

const dayKey = d => d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
const today = () => dayKey(new Date());
const yesterday = () => dayKey(new Date(Date.now() - 864e5));

function touchStreak(){
  if (state.lastDay === today()) return;
  state.streak = (state.lastDay === yesterday()) ? state.streak + 1 : 1;
  state.lastDay = today();
  save();
}
function rollQuests(){
  if (state.quests.day !== today()){
    state.quests = { day:today(), xp:0, lessons:0, bestRun:0, claimed:[] };
    save();
  }
}

/* ============================== course index ============================== */
const LESSONS = [];
CURRICULUM.forEach((u, ui) => u.lessons.forEach((l, li) =>
  LESSONS.push(Object.assign({}, l, { unit:u, ui:ui, li:li }))));
const byId = id => LESSONS.find(l => l.id === id);
const isDone = id => !!(state.lessons[id] && state.lessons[id].done);

function unlocked(ui, li){
  if (li === 0) return true;                        // first lesson of every unit is open
  return isDone(CURRICULUM[ui].lessons[li - 1].id);
}
const nextLesson = () => LESSONS.find(l => !isDone(l.id) && unlocked(l.ui, l.li));
function nextInUnit(ui){
  const u = CURRICULUM[ui];
  for (let i = 0; i < u.lessons.length; i++)
    if (!isDone(u.lessons[i].id) && unlocked(ui, i)) return u.lessons[i];
  return null;
}

/* ============================== helpers ============================== */
function el(tag, cls, html){
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (html != null) n.innerHTML = html;
  return n;
}
function shuffle(a){
  const r = a.slice();
  for (let i = r.length - 1; i > 0; i--){
    const j = Math.floor(Math.random() * (i + 1));
    const t = r[i]; r[i] = r[j]; r[j] = t;
  }
  return r;
}
const norm = s => String(s).trim().toLowerCase().replace(/[\s,]/g, '');
const stripTags = s => String(s).replace(/<[^>]*>/g, '');

const ICON = {
  star:'<svg viewBox="0 0 24 24" width="34" height="34" fill="currentColor"><path d="M12 2.5l2.9 6.1 6.6.9-4.8 4.7 1.2 6.6L12 17.6 6.1 20.8l1.2-6.6L2.5 9.5l6.6-.9z"/></svg>',
  check:'<svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12.5l5.5 5.5L20 6.5"/></svg>',
  lock:'<svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor"><path d="M12 2a5 5 0 00-5 5v3H6a2 2 0 00-2 2v8a2 2 0 002 2h12a2 2 0 002-2v-8a2 2 0 00-2-2h-1V7a5 5 0 00-5-5zm-3 8V7a3 3 0 016 0v3H9z"/></svg>'
};

const MASCOT =
'<svg class="mascot" viewBox="0 0 120 140" aria-hidden="true">' +
  '<ellipse cx="60" cy="128" rx="30" ry="6" fill="#151309" opacity=".18"/>' +
  '<path d="M60 12c26 0 44 20 44 48s-18 58-44 58S16 88 16 60 34 12 60 12z" fill="#2FA84F" stroke="#151309" stroke-width="4"/>' +
  '<path d="M60 26c18 0 30 14 30 34s-12 40-30 40-30-20-30-40 12-34 30-34z" fill="#7BD196" stroke="#151309" stroke-width="3"/>' +
  '<circle cx="45" cy="56" r="14" fill="#fff"/><circle cx="75" cy="56" r="14" fill="#fff"/>' +
  '<circle cx="47" cy="57" r="6" fill="#151309"/><circle cx="73" cy="57" r="6" fill="#151309"/>' +
  '<circle cx="49" cy="55" r="2" fill="#fff"/><circle cx="75" cy="55" r="2" fill="#fff"/>' +
  '<path d="M60 68l-9 7 9 7 9-7z" fill="#EFA81C" stroke="#151309" stroke-width="2.5"/>' +
  '<path d="M30 96l-8 16 14-5zM90 96l8 16-14-5z" fill="#EFA81C" stroke="#151309" stroke-width="2.5"/>' +
'</svg>';

function toast(msg){
  const old = document.querySelector('.toast');
  if (old) old.remove();
  const t = el('div','toast', msg);
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 2200);
}

/* ============================== modal ============================== */
const modalHost = document.getElementById('modal');
function closeModal(){ modalHost.innerHTML = ''; }
function openModal(opts){
  modalHost.innerHTML = '';
  const scrim = el('div','modal-scrim');
  const box = el('div','modal');
  box.innerHTML =
    '<div class="art">' + opts.art + '</div>' +
    '<h2>' + opts.title + '</h2>' +
    '<p>' + opts.body + '</p>';
  (opts.buttons || []).forEach(b => {
    const btn = el('button','btn btn-block btn-lg ' + (b.cls || 'btn-green'), b.label);
    btn.onclick = () => { closeModal(); if (b.onClick) b.onClick(); };
    if (b.disabled) btn.disabled = true;
    box.appendChild(btn);
  });
  scrim.appendChild(box);
  scrim.onclick = e => { if (e.target === scrim && opts.dismissible !== false) closeModal(); };
  modalHost.appendChild(scrim);
}

/* ============================== chrome ============================== */
const NAV = [
  { id:'learn',       label:'Learn',       ico:'🏠' },
  { id:'practice',    label:'Practice',    ico:'⚔️' },
  { id:'leaderboard', label:'Leaderboard', ico:'🛡️' },
  { id:'quests',      label:'Quests',      ico:'🎯' },
  { id:'shop',        label:'Shop',        ico:'🛍️' }
];
let route = 'learn';

function renderNav(){
  const nav = document.getElementById('nav');
  nav.innerHTML = '';
  NAV.forEach(item => {
    const b = el('button','nav-item' + (route === item.id ? ' active' : ''),
      '<span class="nav-ico">' + item.ico + '</span><span>' + item.label + '</span>');
    b.onclick = () => { route = item.id; closeSidebar(); render(); };
    nav.appendChild(b);
  });
}

function progressStrip(){
  const s = el('div','progress-strip');
  s.innerHTML =
    '<div class="pill flag"><span class="ico">∴</span>&nbsp;Discrete Math</div>' +
    '<div class="pill streak"><span class="ico">🔥</span>' + state.streak + '</div>' +
    '<div class="pill gems"><span class="ico">💎</span>' + state.points + '</div>' +
    '<div class="pill hearts"><span class="ico">❤️</span>' + state.hearts + '</div>';
  return s;
}

function openSidebar(){
  document.getElementById('sidebar').classList.add('open');
  document.getElementById('scrim').classList.add('show');
}
function closeSidebar(){
  document.getElementById('sidebar').classList.remove('open');
  document.getElementById('scrim').classList.remove('show');
}
document.getElementById('mobileMenuBtn').onclick = openSidebar;
document.getElementById('scrim').onclick = closeSidebar;
document.querySelector('.logo').onclick = e => { e.preventDefault(); route = 'learn'; render(); };

document.getElementById('resetBtn').onclick = () => openModal({
  art:'↺', title:'Reset all progress?',
  body:'Lessons, XP, hearts and your streak all go back to zero. This cannot be undone.',
  buttons:[
    { label:'Yes, reset everything', cls:'btn-red', onClick(){
        state = blank(); save(); route = 'learn'; render(); toast('Progress reset'); } },
    { label:'Keep my progress', cls:'btn-ghost' }
  ]
});

/* ============================== learn page ============================== */
const ZIGZAG = [0, 45, 70, 45, 0, -45, -70, -45];

function viewLearn(feed){
  const fs = progressStrip();
  fs.classList.add('strip-feed');
  feed.appendChild(fs);
  const nxt = nextLesson();

  CURRICULUM.forEach((u, ui) => {
    const doneCount = u.lessons.filter(l => isDone(l.id)).length;
    const unitNext = nextInUnit(ui);
    const banner = el('div','unit-banner u' + ((ui % 10) + 1));
    banner.innerHTML =
      '<div>' +
        '<h2>' + stripTags(u.title) + '</h2>' +
        '<p>' + u.tagline + '</p>' +
      '</div>';
    const bbtn = el('button','btn btn-white',
      doneCount === u.lessons.length ? 'Practice' : (doneCount ? 'Continue' : 'Start'));
    bbtn.onclick = () => {
      if (unitNext) startLesson(unitNext.id);
      else startLesson(u.lessons[u.lessons.length - 1].id);
    };
    banner.appendChild(bbtn);
    feed.appendChild(banner);

    const path = el('div','path');
    if (ui === 0) path.innerHTML = MASCOT;
    u.lessons.forEach((l, li) => {
      const open = unlocked(ui, li);
      const done = isDone(l.id);
      const current = !!(nxt && nxt.id === l.id);
      const wrap = el('div','node-wrap');
      wrap.style.transform = 'translateX(' + ZIGZAG[li % ZIGZAG.length] + 'px)';

      if (current){ wrap.classList.add('has-label'); wrap.appendChild(el('div','node-label','Start')); }

      const node = el('button','node ' + (done ? 'done' : open ? 'current' : 'locked'),
        done ? ICON.check : open ? ICON.star : ICON.lock);
      node.title = stripTags(l.title);
      if (open) node.onclick = () => startLesson(l.id);
      else node.disabled = true;
      wrap.appendChild(node);

      wrap.appendChild(el('div','node-title', stripTags(l.title)));
      const stars = (state.lessons[l.id] && state.lessons[l.id].stars) || 0;
      wrap.appendChild(el('div','node-stars',
        [0,1,2].map(i => '<span class="' + (i < stars ? 'on' : '') + '">★</span>').join('')));
      path.appendChild(wrap);
    });
    feed.appendChild(path);
  });
}

/* ============================== quests page ============================== */
function questList(){
  const q = state.quests;
  return [
    { id:'xp20', ico:'⚡', title:'Earn 20 XP',             now:Math.min(q.xp, 20),      goal:20 },
    { id:'les2', ico:'📘', title:'Complete 2 lessons',     now:Math.min(q.lessons, 2),  goal:2  },
    { id:'run5', ico:'🎯', title:'Get 5 correct in a row', now:Math.min(q.bestRun, 5),  goal:5  }
  ];
}
function checkQuestRewards(){
  questList().forEach(q => {
    if (q.now >= q.goal && state.quests.claimed.indexOf(q.id) < 0){
      state.quests.claimed.push(q.id);
      state.points += 10;
      toast('Quest complete: ' + q.title + '  +10 XP');
    }
  });
  save();
}

function questCard(compact){
  const card = el('div','card');
  const head = el('div','card-head');
  head.innerHTML = '<h3>Daily Quests</h3>';
  if (compact){
    const a = el('a','','View all');
    a.href = '#';
    a.onclick = e => { e.preventDefault(); route = 'quests'; render(); };
    head.appendChild(a);
  }
  card.appendChild(head);
  questList().forEach(q => {
    const pct = Math.round((q.now / q.goal) * 100);
    const row = el('div','quest' + (q.now >= q.goal ? ' done' : ''));
    row.innerHTML =
      '<div class="q-ico">' + (q.now >= q.goal ? '✅' : q.ico) + '</div>' +
      '<div class="q-body">' +
        '<div class="q-title">' + q.title + '</div>' +
        '<div class="bar' + (q.now >= q.goal ? ' green' : '') + '">' +
          '<span class="fill" style="width:' + pct + '%"></span>' +
          '<div class="bar-label">' + q.now + ' / ' + q.goal + '</div>' +
        '</div>' +
      '</div>';
    card.appendChild(row);
  });
  return card;
}

function viewQuests(feed){
  const head = el('div','page-head');
  head.innerHTML =
    '<div class="art">🎯</div><h1>Quests</h1>' +
    '<p>Complete quests by earning XP. They reset at midnight.</p>';
  feed.appendChild(head);
  feed.appendChild(questCard(false));
  const note = el('p','hint','Each quest you finish pays out 10 bonus XP, once per day.');
  note.style.textAlign = 'center';
  feed.appendChild(note);
}

/* ============================== shop page ============================== */
function refillHearts(){
  if (state.hearts >= MAX_HEARTS) return toast('Your hearts are already full');
  if (state.points < REFILL_COST) return toast('Not enough XP - you need ' + REFILL_COST);
  state.points -= REFILL_COST;
  state.hearts = MAX_HEARTS;
  save(); render();
  toast('Hearts refilled');
}

function viewShop(feed){
  const head = el('div','page-head');
  head.innerHTML =
    '<div class="art">🛍️</div><h1>Shop</h1>' +
    '<p>You have <b>' + state.points + '</b> XP to spend.</p>';
  feed.appendChild(head);

  const items = [
    { ico:'❤️', title:'Refill hearts', desc:'Top your hearts back up to ' + MAX_HEARTS + '.',
      label:state.hearts >= MAX_HEARTS ? 'Full' : REFILL_COST + ' XP', cls:'btn-green',
      disabled:state.hearts >= MAX_HEARTS || state.points < REFILL_COST,
      onClick:refillHearts },
    { ico:'🧊', title:'Streak freeze',
      desc:'Keeps your streak alive for one missed day. You own ' + state.freezes + '.',
      label:FREEZE_COST + ' XP', cls:'btn-blue',
      disabled:state.points < FREEZE_COST || state.freezes >= 2,
      onClick(){ state.points -= FREEZE_COST; state.freezes++; save(); render(); toast('Streak freeze equipped'); } },
    { ico:'💪', title:'Practice your mistakes',
      desc:state.mistakes.length
        ? state.mistakes.length + ' question' + (state.mistakes.length === 1 ? '' : 's') +
          ' waiting. A round back earns a heart and never costs one.'
        : 'Nothing to practice yet - miss a question and it lands here.',
      label:'Free', cls:'btn-gold', disabled:state.mistakes.length === 0,
      onClick(){ startLesson('__practice'); } },
    { ico:'♾️', title:'Unlimited hearts', desc:'Part of Super in the real thing. Not wired up here.',
      label:'Soon', cls:'btn-ghost', disabled:true, onClick(){} }
  ];

  items.forEach(it => {
    const row = el('div','shop-item');
    row.innerHTML =
      '<div class="s-ico">' + it.ico + '</div>' +
      '<div class="s-body"><h3>' + it.title + '</h3><p>' + it.desc + '</p></div>';
    const b = el('button','btn ' + it.cls, it.label);
    b.disabled = it.disabled;
    b.onclick = it.onClick;
    row.appendChild(b);
    feed.appendChild(row);
  });
}

/* ============================== leaderboard page ============================== */
const PEERS = [
  { n:'Priya',  xp:823, c:"#EE6B2D" }, { n:'Marcus', xp:641, c:"#2B44FF" },
  { n:'Yuki',   xp:517, c:"#7B5CE6" }, { n:'Sam',    xp:428, c:"#2FA84F" },
  { n:'Dana',   xp:306, c:"#E23B2E" }, { n:'Leo',    xp:221, c:"#0F8F80" },
  { n:'Ines',   xp:137, c:"#B02878" }, { n:'Omar',   xp:74,  c:"#EFA81C" }
];

function viewLeaderboard(feed){
  const head = el('div','page-head');
  head.innerHTML =
    '<div class="art">🛡️</div><h1>Bronze League</h1>' +
    '<p>Top 3 advance to the next league.</p>';
  feed.appendChild(head);

  const rows = PEERS.concat([{ n:'You', xp:state.points, c:"#2B44FF", me:true }])
    .sort((a, b) => b.xp - a.xp);
  rows.forEach((r, i) => {
    const row = el('div','lb-row' + (r.me ? ' me' : ''));
    row.innerHTML =
      '<div class="lb-rank' + (i < 3 ? ' top' : '') + '">' + (i + 1) + '</div>' +
      '<div class="lb-av" style="background:' + r.c + '">' + r.n[0] + '</div>' +
      '<div class="lb-name">' + r.n + '</div>' +
      '<div class="lb-xp">' + r.xp + ' XP</div>';
    feed.appendChild(row);
  });
  const note = el('p','hint','Everyone but you is demo data - this build has no server or accounts.');
  note.style.textAlign = 'center';
  feed.appendChild(note);
}

/* ============================== render ============================== */
function render(){
  rollQuests();
  renderNav();
  const feed = document.getElementById('feed');
  const rail = document.getElementById('rail');
  feed.innerHTML = '';
  rail.innerHTML = '';

  if (route === 'learn') viewLearn(feed);
  else if (route === 'quests') viewQuests(feed);
  else if (route === 'shop') viewShop(feed);
  else if (route === 'practice') viewPractice(feed);
  /* the server-backed board replaces the demo one once ranked is configured */
  else if (RANKED.enabled) viewRankedLeaderboard(feed);
  else viewLeaderboard(feed);

  const strip = progressStrip();
  strip.style.justifyContent = 'flex-end';
  rail.appendChild(strip);

  if (state.mistakes.length){
    const promo = el('div','promo');
    promo.innerHTML =
      '<div style="font-size:2.4rem">💪</div>' +
      '<h3>Practice makes perfect</h3>' +
      '<p>You have ' + state.mistakes.length + ' question' + (state.mistakes.length === 1 ? '' : 's') +
      ' to win back. Finish a round to earn a heart.</p>';
    const b = el('button','btn btn-blue btn-block','Practice');
    b.onclick = () => startLesson('__practice');
    promo.appendChild(b);
    rail.appendChild(promo);
  }
  if (route !== 'quests') rail.appendChild(questCard(true));

  const promo2 = el('div','promo');
  promo2.innerHTML =
    '<div style="font-size:2.4rem">🔥</div><h3>' + state.streak + ' day streak</h3>' +
    '<p>' + (state.lastDay === today()
      ? 'Today is in the bag. Come back tomorrow.'
      : 'Finish a lesson today to keep it going.') + '</p>';
  rail.appendChild(promo2);
}

/* ============================== lesson player ============================== */
const overlay = document.getElementById('overlay');
let session = null;

function startLesson(id){
  if (state.hearts <= 0 && id !== '__practice') return heartsEmptyModal();

  let items, lesson;
  if (id === '__practice'){
    items = state.mistakes
      .map(m => { const L = byId(m.l); return L && L.ex[m.i] ? L.ex[m.i] : null; })
      .filter(Boolean);
    if (!items.length) return toast('Nothing to practice yet');
    items = shuffle(items).slice(0, 8);
    lesson = { id:'__practice', title:'Practice', teach:null, ex:items };
  } else {
    lesson = byId(id);
    if (!lesson) return;
    items = shuffle(lesson.ex);
  }

  session = { lesson:lesson, items:items, i:0, correct:0, wrong:0, run:0, xp:0,
              answered:false, taught:!lesson.teach };
  touchStreak();
  step();
}

function exitLesson(){
  session = null;
  overlay.innerHTML = '';
  document.onkeydown = null;
  render();
}

function confirmQuit(){
  openModal({
    art:'😢', title:'Wait, don\'t go!',
    body:'You will lose the progress you have made in this lesson if you quit now.',
    buttons:[
      { label:'Keep learning', cls:'btn-green' },
      { label:'End session', cls:'btn-ghost-red', onClick:exitLesson }
    ]
  });
}

function heartsEmptyModal(){
  openModal({
    art:'💔', title:'You ran out of hearts!',
    body:'Refill them in the shop, or practice your past mistakes to win one back.',
    dismissible:false,
    buttons:[
      { label:'Refill for ' + REFILL_COST + ' XP', cls:'btn-green',
        disabled:state.points < REFILL_COST,
        onClick(){ exitLesson(); refillHearts(); } },
      { label:'Practice mistakes', cls:'btn-blue',
        disabled:state.mistakes.length === 0,
        onClick(){ startLesson('__practice'); } },
      { label:'Back to learning', cls:'btn-ghost', onClick(){ exitLesson(); } }
    ]
  });
}

function step(){
  document.onkeydown = null;
  overlay.innerHTML = '';

  if (session.taught && session.i >= session.items.length) return showResults();

  const player = el('div','player');

  const head = el('div','player-head');
  const quit = el('button','quit','✕');
  quit.onclick = confirmQuit;
  const pbar = el('div','pbar');
  pbar.innerHTML = '<span style="width:' + ((session.i / session.items.length) * 100) + '%"></span>';
  const hearts = el('div','heart-count','<span>❤️</span>' + state.hearts);
  head.appendChild(quit); head.appendChild(pbar); head.appendChild(hearts);
  player.appendChild(head);

  const body = el('div','player-body');
  player.appendChild(body);
  overlay.appendChild(player);

  if (!session.taught) renderTeach(player, body);
  else renderChallenge(player, body, session.items[session.i]);
}

/* ---------- concept card ---------- */
function renderTeach(player, body){
  const t = session.lesson.teach;
  const c = el('div','challenge');
  c.innerHTML =
    '<div class="ctype">Concept</div>' +
    '<h1 class="cprompt">' + t.h + '</h1>' +
    t.body.map(p => '<p style="font-weight:700;line-height:1.55;color:var(--text-dim)">' + p + '</p>').join('') +
    (t.list
      ? '<ul style="font-weight:700;line-height:1.7;color:var(--text-dim);padding-left:1.1rem">' +
        t.list.map(x => '<li style="margin:.35rem 0">' + x + '</li>').join('') + '</ul>'
      : '');
  body.appendChild(c);

  const foot = el('div','footbar');
  const inner = el('div','footbar-in');
  inner.appendChild(el('div','verdict',''));
  const go = el('button','btn btn-green btn-lg','Got it');
  go.onclick = () => { session.taught = true; step(); };
  inner.appendChild(go);
  foot.appendChild(inner);
  player.appendChild(foot);
  document.onkeydown = e => {
    if (e.key === 'Enter'){ e.preventDefault(); go.click(); }
    if (e.key === 'Escape') confirmQuit();
  };
}

/* ---------- challenge ---------- */
const CTYPE = { mc:'Select the correct answer', multi:'Select all that apply',
                input:'Type the answer', truth:'Fill in the truth table',
                build:'Tap in the right order', match:'Tap the matching pairs' };

function renderChallenge(player, body, ex){
  const c = el('div','challenge');
  c.appendChild(el('div','ctype', CTYPE[ex.t] || 'Answer'));
  c.appendChild(el('h1','cprompt', ex.q));
  const zone = el('div','zone');
  c.appendChild(zone);
  body.appendChild(c);

  let grade = () => false, reveal = () => {}, ready = () => false;
  let keyPick = null;                       // number-key shortcut

  /* -------- multiple choice / select all -------- */
  if (ex.t === 'mc' || ex.t === 'multi'){
    const order = shuffle(ex.opts.map((o, i) => i));
    const correct = ex.t === 'mc' ? [ex.a] : ex.a;
    const chosen = new Set();
    const short = ex.opts.every(o => stripTags(o).length < 24);
    const grid = el('div','options' + (short ? ' grid2' : ''));
    const nodes = [];
    order.forEach((idx, pos) => {
      const b = el('button','opt',
        '<span class="key">' + (pos + 1) + '</span><span>' + ex.opts[idx] + '</span>');
      b.dataset.idx = idx;
      b.onclick = () => {
        if (ex.t === 'mc'){ chosen.clear(); nodes.forEach(n => n.classList.remove('sel')); }
        if (chosen.has(idx)){ chosen.delete(idx); b.classList.remove('sel'); }
        else { chosen.add(idx); b.classList.add('sel'); }
        refresh();
      };
      nodes.push(b); grid.appendChild(b);
    });
    zone.appendChild(grid);
    keyPick = n => { if (nodes[n]) nodes[n].click(); };
    ready = () => chosen.size > 0;
    grade = () => Array.from(chosen).sort().join(',') === correct.slice().sort().join(',');
    reveal = () => nodes.forEach(n => {
      const i = +n.dataset.idx;
      n.classList.add('lock');
      n.classList.remove('sel');
      if (correct.indexOf(i) >= 0) n.classList.add('right');
      else if (chosen.has(i)) n.classList.add('wrong');
    });
  }

  /* -------- typed answer -------- */
  else if (ex.t === 'input'){
    const inp = el('input','answer-input');
    inp.type = 'text'; inp.autocomplete = 'off'; inp.spellcheck = false;
    inp.placeholder = ex.hint || 'Type your answer';
    zone.appendChild(inp);
    setTimeout(() => inp.focus(), 40);
    inp.oninput = refresh;
    ready = () => inp.value.trim().length > 0;
    grade = () => ex.a.some(a => norm(a) === norm(inp.value));
    reveal = () => {
      inp.disabled = true;
      if (!ex.a.some(a => norm(a) === norm(inp.value)))
        zone.appendChild(el('div','hint','Correct answer: <b>' + ex.a[0] + '</b>'));
    };
  }

  /* -------- truth table -------- */
  else if (ex.t === 'truth'){
    const table = el('table','ttable');
    const hr = el('tr');
    ex.cols.forEach(cn => hr.appendChild(el('th', null, cn)));
    table.appendChild(hr);
    const cells = [];
    ex.rows.forEach(row => {
      const tr = el('tr');
      row.forEach(v => tr.appendChild(el('td', null, v)));
      const td = el('td','tcell empty','?');
      td.onclick = () => {
        const cur = td.dataset.v || '';
        const nx = cur === '' ? 'T' : cur === 'T' ? 'F' : '';
        td.dataset.v = nx;
        td.className = 'tcell ' + (nx === '' ? 'empty' : nx);
        td.textContent = nx === '' ? '?' : nx;
        refresh();
      };
      cells.push(td); tr.appendChild(td); table.appendChild(tr);
    });
    zone.appendChild(table);
    zone.appendChild(el('div','hint','Tap a cell to cycle ? → T → F'));
    ready = () => cells.every(x => x.dataset.v);
    grade = () => cells.every((x, i) => x.dataset.v === ex.a[i]);
    reveal = () => cells.forEach((x, i) => {
      x.onclick = null;
      if (x.dataset.v !== ex.a[i]){
        x.textContent = ex.a[i];
        x.className = 'tcell bad';
      }
    });
  }

  /* -------- token / step builder -------- */
  else if (ex.t === 'build'){
    const picked = [];
    const slot = el('div','slot' + (ex.ordered ? ' ordered' : ''));
    const bank = el('div','bank' + (ex.ordered ? ' ordered' : ''));
    function paint(){
      slot.innerHTML = '';
      if (!picked.length){
        slot.appendChild(el('span','placeholder',
          ex.ordered ? 'Tap the steps below in order' : 'Tap the tiles below'));
        return;
      }
      picked.forEach((p, i) => {
        const t = el('button','tok' + (ex.ordered ? ' step' : ''), p.text);
        t.onclick = () => { picked.splice(i, 1); p.node.classList.remove('used'); paint(); refresh(); };
        slot.appendChild(t);
      });
    }
    shuffle(ex.bank).forEach(text => {
      const b = el('button','tok' + (ex.ordered ? ' step' : ''), text);
      b.onclick = () => {
        if (b.classList.contains('used')) return;
        b.classList.add('used');
        picked.push({ text:text, node:b });
        paint(); refresh();
      };
      bank.appendChild(b);
    });
    paint();
    zone.appendChild(slot); zone.appendChild(bank);
    ready = () => picked.length === ex.a.length;
    grade = () => picked.map(p => p.text).join('|') === ex.a.join('|');
    reveal = () => {
      slot.querySelectorAll('.tok').forEach(n => { n.onclick = null; });
      bank.querySelectorAll('.tok').forEach(n => { n.onclick = null; });
      if (picked.map(p => p.text).join('|') !== ex.a.join('|')){
        zone.appendChild(el('div','hint','<b>Correct order:</b><br>' +
          ex.a.map((s, i) => (ex.ordered ? (i + 1) + '. ' : '') + s).join(ex.ordered ? '<br>' : ' ')));
      }
    };
  }

  /* -------- matching -------- */
  else if (ex.t === 'match'){
    const pairs = {};
    let selL = null;
    const grid = el('div','match');
    const cl = el('div','mcol'), cr = el('div','mcol');
    const ln = {}, rn = {};
    ex.pairs.forEach((p, i) => {
      const b = el('button','mitem', p[0]);
      b.onclick = () => {
        Object.keys(ln).forEach(k => ln[k].classList.remove('sel'));
        b.classList.add('sel'); selL = i;
      };
      ln[i] = b; cl.appendChild(b);
    });
    shuffle(ex.pairs.map((p, i) => ({ text:p[1], i:i }))).forEach(o => {
      const b = el('button','mitem', o.text);
      b.onclick = () => {
        if (selL === null) return;
        pairs[selL] = o.i;
        ln[selL].classList.remove('sel');
        ln[selL].classList.add('pair');
        b.classList.add('pair');
        selL = null; refresh();
      };
      rn[o.i] = b; cr.appendChild(b);
    });
    grid.appendChild(cl); grid.appendChild(cr);
    zone.appendChild(grid);
    zone.appendChild(el('div','hint','Tap a term on the left, then its partner on the right.'));
    ready = () => Object.keys(pairs).length === ex.pairs.length;
    grade = () => Object.keys(pairs).every(l => +l === pairs[l]);
    reveal = () => {
      const ok = grade();
      Object.keys(pairs).forEach(l => {
        const good = +l === pairs[l];
        ln[l].classList.remove('pair'); rn[pairs[l]].classList.remove('pair');
        ln[l].classList.add(good ? 'right' : 'wrong');
        rn[pairs[l]].classList.add(good ? 'right' : 'wrong');
      });
      if (!ok){
        zone.appendChild(el('div','hint','<b>Correct pairs:</b><br>' +
          ex.pairs.map(p => stripTags(p[0]) + ' - ' + stripTags(p[1])).join('<br>')));
      }
    };
  }

  /* -------- footer / check bar -------- */
  const foot = el('div','footbar');
  const inner = el('div','footbar-in');
  const verdict = el('div','verdict','');
  const action = el('button','btn btn-green btn-lg','Check');
  action.disabled = true;
  inner.appendChild(verdict); inner.appendChild(action);
  foot.appendChild(inner);
  player.appendChild(foot);

  function refresh(){ if (!session.answered) action.disabled = !ready(); }

  action.onclick = () => {
    if (!session.answered){
      const ok = grade();
      session.answered = true;
      reveal();
      foot.className = 'footbar ' + (ok ? 'good' : 'bad');
      verdict.innerHTML =
        '<div class="v-ico">' + (ok ? '✅' : '❌') + '</div>' +
        '<div><h4>' + (ok ? 'Nice!' : 'Correct solution:') + '</h4><p>' + ex.why + '</p></div>';

      const last = session.i + 1 >= session.items.length;
      if (ok){
        session.correct++; session.run++; session.xp += XP_PER_CORRECT;
        if (session.run > state.quests.bestRun){ state.quests.bestRun = session.run; save(); }
        dropMistake(ex);
        action.className = 'btn btn-green btn-lg';
        action.textContent = last ? 'Finish' : 'Continue';
      } else {
        session.wrong++; session.run = 0;
        addMistake(ex);
        if (session.lesson.id !== '__practice'){
          state.hearts = Math.max(0, state.hearts - 1);
          save();
          const hc = document.querySelector('.heart-count');
          if (hc) hc.innerHTML = '<span>❤️</span>' + state.hearts;
        }
        action.className = 'btn btn-red btn-lg';
        action.textContent = (state.hearts <= 0 && session.lesson.id !== '__practice')
          ? 'Out of hearts' : (last ? 'Finish' : 'Got it');
      }
    } else {
      if (state.hearts <= 0 && session.lesson.id !== '__practice'){
        session = null;
        overlay.innerHTML = '';
        document.onkeydown = null;
        render();                      // repaint the page behind the modal
        heartsEmptyModal();
        return;
      }
      session.answered = false; session.i++; step();
    }
  };

  document.onkeydown = e => {
    const inInput = document.activeElement && document.activeElement.tagName === 'INPUT';
    if (e.key === 'Escape'){ confirmQuit(); return; }
    if (e.key === 'Enter'){
      e.preventDefault();
      if (!action.disabled) action.click();
      return;
    }
    if (!session.answered && keyPick && !inInput && /^[1-9]$/.test(e.key)) keyPick(+e.key - 1);
  };
  refresh();
}

/* ---------- mistakes ledger ---------- */
function locate(ex){
  for (const L of LESSONS){
    const i = L.ex.indexOf(ex);
    if (i >= 0) return { l:L.id, i:i };
  }
  return null;
}
function addMistake(ex){
  const loc = locate(ex); if (!loc) return;
  if (!state.mistakes.some(m => m.l === loc.l && m.i === loc.i)) state.mistakes.push(loc);
  save();
}
function dropMistake(ex){
  const loc = locate(ex); if (!loc) return;
  const n = state.mistakes.findIndex(m => m.l === loc.l && m.i === loc.i);
  if (n >= 0){ state.mistakes.splice(n, 1); save(); }
}

/* ---------- results ---------- */
function showResults(){
  const total = session.correct + session.wrong;
  const pct = total ? Math.round((session.correct / total) * 100) : 0;
  const id = session.lesson.id;
  const practice = id === '__practice';
  const perfect = session.wrong === 0;
  let xp = session.xp;

  if (practice){
    if (state.hearts < MAX_HEARTS) state.hearts++;
  } else {
    const stars = session.wrong === 0 ? 3 : session.wrong <= 2 ? 2 : 1;
    const prev = state.lessons[id] || { stars:0, done:false };
    if (!prev.done) xp += XP_PER_LESSON;
    state.lessons[id] = { done:true, stars:Math.max(stars, prev.stars) };
    state.quests.lessons++;
  }
  state.points += xp;
  state.quests.xp += xp;
  save();
  checkQuestRewards();

  const heartsNow = state.hearts;
  overlay.innerHTML = '';
  const player = el('div','player');
  const body = el('div','player-body');
  const box = el('div','results');
  box.innerHTML =
    '<div class="art">' + (perfect ? '🏆' : '🎉') + '</div>' +
    '<h1>' + (practice ? 'Practice complete!' : perfect ? 'Perfect lesson!' : 'Lesson complete!') + '</h1>' +
    '<div class="stat-row">' +
      '<div class="stat"><div class="k">Total XP</div><div class="v">⚡ ' + xp + '</div></div>' +
      '<div class="stat blue"><div class="k">Accuracy</div><div class="v">🎯 ' + pct + '%</div></div>' +
      '<div class="stat red"><div class="k">Hearts</div><div class="v">❤️ ' + heartsNow + '</div></div>' +
    '</div>' +
    (practice ? '<p class="hint">Practicing past mistakes wins a heart back and never costs one.</p>' : '');
  body.appendChild(box);
  player.appendChild(body);

  const foot = el('div','footbar');
  const inner = el('div','footbar-in');
  const again = el('button','btn btn-ghost btn-lg','Repeat');
  again.onclick = () => startLesson(id);
  const cont = el('button','btn btn-green btn-lg','Continue');
  cont.onclick = exitLesson;
  inner.appendChild(again); inner.appendChild(cont);
  foot.appendChild(inner);
  player.appendChild(foot);
  overlay.appendChild(player);

  session = null;
  document.onkeydown = e => { if (e.key === 'Enter'){ e.preventDefault(); cont.click(); } };
}

/* ============================== boot ============================== */
render();
rankedInit();          // asks the server whether ranked play is available
