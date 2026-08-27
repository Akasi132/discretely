/* Ranked practice - the only part of Discretely that talks to a server.

   Lessons stay entirely local: no account, no network, localStorage only.
   Here, answers are graded server-side against keys the browser never sees, and
   points land once per problem. Signing in with Google is what makes a score
   attributable to a person. */

const RANKED = {
  ready: false,          // /api/config answered
  enabled: false,        // server has both GOOGLE_CLIENT_ID and MONGODB_URI
  clientId: null,
  credential: null,      // Google ID token
  me: null,              // { name, picture, points, weekPoints, tier, solved[] }
  queue: [],             // problems fetched but not yet shown
  current: null,
  answered: false,
  bankSize: 0,
  solvedCount: 0,
  scope: 'week'
};

/* ------------------------------------------------------------------ config */
async function rankedInit(){
  try {
    const r = await fetch('/api/config');
    const cfg = await r.json();
    RANKED.clientId = cfg.googleClientId;
    RANKED.enabled = !!cfg.ranked;
  } catch { RANKED.enabled = false; }
  RANKED.ready = true;

  /* a token from this tab's earlier sign-in, if it is still valid */
  try {
    const saved = sessionStorage.getItem('discretely.gid');
    if (saved) { RANKED.credential = saved; await rankedFetchMe(); }
  } catch {}

  if (route === 'practice' || route === 'leaderboard') render();
}

function loadGoogleScript(){
  return new Promise((resolve, reject) => {
    if (window.google && window.google.accounts) return resolve();
    const s = document.createElement('script');
    s.src = 'https://accounts.google.com/gsi/client';
    s.async = true; s.defer = true;
    s.onload = resolve;
    s.onerror = () => reject(new Error('Google script blocked'));
    document.head.appendChild(s);
  });
}

async function mountGoogleButton(host){
  try {
    await loadGoogleScript();
    window.google.accounts.id.initialize({
      client_id: RANKED.clientId,
      callback: async resp => {
        RANKED.credential = resp.credential;
        try { sessionStorage.setItem('discretely.gid', resp.credential); } catch {}
        await rankedFetchMe();
        render();
      }
    });
    window.google.accounts.id.renderButton(host, {
      theme:'outline', size:'large', shape:'pill', text:'signin_with', width: 260
    });
  } catch {
    host.innerHTML = '<p class="hint">Google sign-in could not load - an extension or ' +
      'network policy may be blocking accounts.google.com.</p>';
  }
}

function rankedSignOut(){
  RANKED.credential = null; RANKED.me = null; RANKED.queue = []; RANKED.current = null;
  try { sessionStorage.removeItem('discretely.gid'); } catch {}
  try { if (window.google && window.google.accounts) window.google.accounts.id.disableAutoSelect(); } catch {}
  render();
}

/* ------------------------------------------------------------------- calls */
async function api(path, opts){
  const o = Object.assign({ headers:{} }, opts || {});
  o.headers = Object.assign({}, o.headers);
  if (RANKED.credential) o.headers.Authorization = 'Bearer ' + RANKED.credential;
  if (o.body){ o.headers['Content-Type'] = 'application/json'; o.body = JSON.stringify(o.body); }
  const r = await fetch(path, o);
  if (r.status === 401){ rankedSignOut(); toast('Session expired - sign in again'); return null; }
  if (!r.ok) throw new Error('request failed: ' + r.status);
  return r.json();
}

async function rankedFetchMe(){
  try {
    const me = await api('/api/me', { method:'POST', body:{} });
    if (me) RANKED.me = me;
  } catch { RANKED.me = null; }
}

async function rankedRefill(){
  const data = await api('/api/problems?count=10');
  if (!data) return;
  RANKED.queue = data.problems || [];
  RANKED.bankSize = data.bankSize || 0;
  RANKED.solvedCount = data.solvedCount || 0;
}

/* -------------------------------------------------------------- the player */
async function rankedNext(){
  if (!RANKED.queue.length) await rankedRefill();
  RANKED.current = RANKED.queue.shift() || null;
  RANKED.answered = false;
  render();
}

function difficultyChip(d){
  const map = { easy:['Easy','var(--green)'], medium:['Medium','var(--orange)'], hard:['Hard','var(--red)'] };
  const [label, color] = map[d] || map.easy;
  return '<span style="color:' + color + ';font-weight:900;letter-spacing:1px;' +
         'text-transform:uppercase;font-size:.72rem">' + label + '</span>';
}

function renderRankedProblem(feed){
  const p = RANKED.current;
  const card = el('div','challenge');
  card.style.margin = '0';
  card.innerHTML =
    '<div class="ctype">' + difficultyChip(p.d) +
      ' &nbsp;·&nbsp; worth ' + p.points + ' XP &nbsp;·&nbsp; ' + p.unit + '</div>' +
    '<h1 class="cprompt">' + p.q + '</h1>';
  const zone = el('div','zone');
  card.appendChild(zone);
  feed.appendChild(card);

  let getAnswer = () => null, ready = () => false, lock = () => {};

  if (p.t === 'mc' || p.t === 'multi'){
    const chosen = new Set();
    const short = p.opts.every(o => stripTags(o).length < 24);
    const grid = el('div','options' + (short ? ' grid2' : ''));
    const nodes = [];
    p.opts.forEach((text, i) => {
      const b = el('button','opt','<span class="key">' + (i + 1) + '</span><span>' + text + '</span>');
      b.onclick = () => {
        if (RANKED.answered) return;
        if (p.t === 'mc'){ chosen.clear(); nodes.forEach(n => n.classList.remove('sel')); }
        if (chosen.has(text)){ chosen.delete(text); b.classList.remove('sel'); }
        else { chosen.add(text); b.classList.add('sel'); }
        refresh();
      };
      nodes.push(b); grid.appendChild(b);
    });
    zone.appendChild(grid);
    ready = () => chosen.size > 0;
    /* text, not index - the server shuffles the options per request */
    getAnswer = () => p.t === 'mc' ? Array.from(chosen)[0] : Array.from(chosen);
    lock = () => nodes.forEach(n => n.classList.add('lock'));
  }

  else if (p.t === 'input'){
    const inp = el('input','answer-input');
    inp.type = 'text'; inp.autocomplete = 'off'; inp.spellcheck = false;
    inp.placeholder = p.hint || 'Type your answer';
    zone.appendChild(inp);
    setTimeout(() => inp.focus(), 40);
    inp.oninput = refresh;
    ready = () => inp.value.trim().length > 0;
    getAnswer = () => inp.value;
    lock = () => { inp.disabled = true; };
  }

  else if (p.t === 'truth'){
    const table = el('table','ttable');
    const hr = el('tr');
    p.cols.forEach(c => hr.appendChild(el('th', null, c)));
    table.appendChild(hr);
    const cells = [];
    p.rows.forEach(row => {
      const tr = el('tr');
      row.forEach(v => tr.appendChild(el('td', null, v)));
      const td = el('td','tcell empty','?');
      td.onclick = () => {
        if (RANKED.answered) return;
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
    ready = () => cells.every(c => c.dataset.v);
    getAnswer = () => cells.map(c => c.dataset.v);
    lock = () => cells.forEach(c => { c.onclick = null; });
  }

  else if (p.t === 'build'){
    const picked = [];
    const slot = el('div','slot' + (p.ordered ? ' ordered' : ''));
    const bankBox = el('div','bank' + (p.ordered ? ' ordered' : ''));
    function paint(){
      slot.innerHTML = '';
      if (!picked.length){
        slot.appendChild(el('span','placeholder',
          p.ordered ? 'Tap the steps below in order' : 'Tap the tiles below'));
        return;
      }
      picked.forEach((item, i) => {
        const t = el('button','tok' + (p.ordered ? ' step' : ''), item.text);
        t.onclick = () => {
          if (RANKED.answered) return;
          picked.splice(i, 1); item.node.classList.remove('used'); paint(); refresh();
        };
        slot.appendChild(t);
      });
    }
    p.bank.forEach(text => {
      const b = el('button','tok' + (p.ordered ? ' step' : ''), text);
      b.onclick = () => {
        if (RANKED.answered || b.classList.contains('used')) return;
        b.classList.add('used'); picked.push({ text:text, node:b }); paint(); refresh();
      };
      bankBox.appendChild(b);
    });
    paint();
    zone.appendChild(slot); zone.appendChild(bankBox);
    ready = () => picked.length === p.bank.length;
    getAnswer = () => picked.map(x => x.text);
    lock = () => {
      slot.querySelectorAll('.tok').forEach(n => { n.onclick = null; });
      bankBox.querySelectorAll('.tok').forEach(n => { n.onclick = null; });
    };
  }

  /* verdict bar, styled like the lesson player but scored by the server */
  const bar = el('div','card');
  bar.style.marginTop = '1.5rem';
  const verdict = el('div','verdict');
  const action = el('button','btn btn-green btn-lg','Check');
  action.disabled = true;
  const row = el('div','footbar-in');
  row.style.padding = '0';
  row.appendChild(verdict); row.appendChild(action);
  bar.appendChild(row);
  feed.appendChild(bar);

  function refresh(){ if (!RANKED.answered) action.disabled = !ready(); }

  action.onclick = async () => {
    if (!RANKED.answered){
      action.disabled = true;
      action.textContent = 'Checking…';
      let out;
      try {
        out = await api('/api/attempt', {
          method:'POST', body:{ problemId:p.id, answer:getAnswer() }
        });
      } catch {
        action.disabled = false; action.textContent = 'Check';
        toast('Could not reach the server');
        return;
      }
      if (!out) return;                             // 401 already handled

      RANKED.answered = true;
      lock();
      bar.style.background = out.correct ? 'var(--green-bg)' : 'var(--red-lt)';
      bar.style.borderColor = out.correct ? 'var(--green)' : 'var(--red)';
      verdict.className = 'verdict';
      verdict.style.color = out.correct ? 'var(--green-dk)' : 'var(--red-dk)';
      verdict.innerHTML =
        '<div class="v-ico">' + (out.correct ? '✅' : '❌') + '</div>' +
        '<div><h4>' + (out.correct
          ? (out.firstAttempt ? '+' + out.awarded + ' XP' : 'Correct - already counted')
          : (out.firstAttempt ? 'Correct solution - no points this time'
                              : 'Correct solution:')) + '</h4><p>' + out.why + '</p></div>';

      if (RANKED.me){
        RANKED.me.points = out.points;
        RANKED.me.weekPoints = out.weekPoints;
        RANKED.me.tier = out.tier;
        if (out.correct && out.firstAttempt) RANKED.me.solved += 1;
      }
      const hdr = document.getElementById('rankedScore');
      if (hdr) hdr.textContent = out.points;

      action.className = 'btn ' + (out.correct ? 'btn-green' : 'btn-red') + ' btn-lg';
      action.textContent = 'Next problem';
      action.disabled = false;
    } else {
      rankedNext();
    }
  };

  document.onkeydown = e => {
    if (e.key === 'Enter' && !action.disabled){ e.preventDefault(); action.click(); }
  };
  refresh();
}

/* ------------------------------------------------------------- the page */
function viewPractice(feed){
  document.onkeydown = null;

  const head = el('div','page-head');
  head.innerHTML =
    '<div class="art">⚔️</div><h1>Ranked Practice</h1>' +
    '<p>Harder problems, graded on the server. Easy pays 10 XP, medium 25, hard 50. ' +
    'Each problem pays out once.</p>';
  feed.appendChild(head);

  if (!RANKED.ready){ feed.appendChild(el('p','hint','Loading…')); return; }

  if (!RANKED.enabled){
    const box = el('div','card');
    box.innerHTML =
      '<h3 style="margin:0 0 .5rem">Ranked is not configured on this deployment</h3>' +
      '<p style="font-weight:700;color:var(--text-dim);font-size:.95rem">' +
      'The server needs <code>GOOGLE_CLIENT_ID</code> and <code>MONGODB_URI</code> ' +
      'set as environment variables. Lessons work without either - they never ' +
      'touch the network.</p>';
    feed.appendChild(box);
    return;
  }

  if (!RANKED.me){
    const box = el('div','card');
    box.style.textAlign = 'center';
    box.innerHTML =
      '<div style="font-size:2.4rem">🔐</div>' +
      '<h3 style="margin:.4rem 0 .3rem">Sign in to compete</h3>' +
      '<p style="font-weight:700;color:var(--text-dim);font-size:.95rem;margin-bottom:1rem">' +
      'Your score needs a name attached to it. Lessons stay local either way.</p>';
    const host = el('div');
    host.style.display = 'flex'; host.style.justifyContent = 'center';
    box.appendChild(host);
    feed.appendChild(box);
    mountGoogleButton(host);
    return;
  }

  /* signed in */
  const bar = el('div','card');
  bar.innerHTML =
    '<div style="display:flex;align-items:center;gap:.9rem">' +
      (RANKED.me.picture
        ? '<img src="' + RANKED.me.picture + '" alt="" style="width:44px;height:44px;border-radius:50%">'
        : '<div class="lb-av" style="background:var(--blue)">' + (RANKED.me.name[0] || '?') + '</div>') +
      '<div style="flex:1;min-width:0">' +
        '<div style="font-weight:900">' + RANKED.me.name + '</div>' +
        '<div style="font-size:.85rem;font-weight:700;color:var(--text-dim)">' +
          RANKED.me.tier.name + ' · ' + RANKED.me.solved + ' solved of ' +
          (RANKED.me.bankSize || RANKED.bankSize || '?') +
          (RANKED.me.tier.next
            ? ' · ' + RANKED.me.tier.toNext + ' XP to ' + RANKED.me.tier.next : '') +
        '</div>' +
      '</div>' +
      '<div style="text-align:right">' +
        '<div style="font-weight:900;font-size:1.3rem;color:var(--blue)">' +
          '💎 <span id="rankedScore">' + RANKED.me.points + '</span></div>' +
      '</div>' +
    '</div>';
  const out = el('button','btn btn-ghost','Sign out');
  out.style.marginTop = '.9rem';
  out.onclick = rankedSignOut;
  bar.appendChild(out);
  feed.appendChild(bar);

  if (!RANKED.current){
    const start = el('button','btn btn-green btn-lg btn-block','Start a problem');
    start.onclick = rankedNext;
    feed.appendChild(start);
    return;
  }
  renderRankedProblem(feed);
}

/* -------------------------------------------------- server leaderboard */
async function viewRankedLeaderboard(feed){
  const head = el('div','page-head');
  head.innerHTML =
    '<div class="art">🛡️</div><h1>Leaderboard</h1>' +
    '<p>Ranked practice only - lesson XP stays on your device.</p>';
  feed.appendChild(head);

  const toggle = el('div');
  toggle.style.cssText = 'display:flex;gap:.5rem;justify-content:center;margin-bottom:1.25rem';
  [['week','This week'],['all','All time']].forEach(([k, label]) => {
    const b = el('button','btn ' + (RANKED.scope === k ? 'btn-blue' : 'btn-ghost'), label);
    b.onclick = () => { RANKED.scope = k; render(); };
    toggle.appendChild(b);
  });
  feed.appendChild(toggle);

  const list = el('div');
  list.appendChild(el('p','hint','Loading…'));
  feed.appendChild(list);

  let data;
  try { data = await api('/api/leaderboard?scope=' + RANKED.scope); }
  catch { list.innerHTML = '<p class="hint">Could not load the leaderboard.</p>'; return; }
  if (!data) return;

  list.innerHTML = '';
  if (!data.board.length){
    list.innerHTML = '<p class="hint">Nobody has scored yet. Be first.</p>';
  }
  const drawRow = (r, me) => {
    const row = el('div','lb-row' + (me ? ' me' : ''));
    row.innerHTML =
      '<div class="lb-rank' + (r.rank <= 3 ? ' top' : '') + '">' + r.rank + '</div>' +
      (r.picture
        ? '<img src="' + r.picture + '" alt="" style="width:42px;height:42px;border-radius:50%;flex:none">'
        : '<div class="lb-av" style="background:var(--blue)">' + (r.name[0] || '?') + '</div>') +
      '<div class="lb-name">' + r.name + '</div>' +
      '<div class="lb-xp">' + r.score + ' XP</div>';
    list.appendChild(row);
  };
  data.board.forEach(r => drawRow(r, data.you && r.id === data.you.id));
  if (data.you && !data.board.some(r => r.id === data.you.id)){
    list.appendChild(el('div','hint','⋯'));
    drawRow(data.you, true);
  }
  if (!RANKED.me)
    list.appendChild(el('p','hint','Sign in on the Practice page to appear here.'));
}
