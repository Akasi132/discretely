/* Server-side grading for ranked practice.
   The client posts a raw answer; nothing it sends is trusted. */

const { BANK, POINTS } = require('./bank');

const byId = id => BANK.find(p => p.id === id);

/* Same normalisation the lesson player uses: fold case, drop spaces and commas.
   Keeps "{3, 4}" and "{3,4}" equal without accepting anything looser. */
const norm = s => String(s == null ? '' : s).trim().toLowerCase().replace(/[\s,]/g, '');

/* Strict index parse. Number(null), Number('') and Number([]) are all 0, so a
   plain Number() cast would accept `null` as "option 0" — which scored every
   question whose correct option happened to be first. Only real numbers and
   non-blank numeric strings count. */
function toIndex(v){
  if (typeof v !== 'number' && typeof v !== 'string') return null;
  if (typeof v === 'string' && v.trim() === '') return null;
  const n = Number(v);
  return Number.isInteger(n) ? n : null;
}

function shuffle(a){
  const r = a.slice();
  for (let i = r.length - 1; i > 0; i--){
    const j = Math.floor(Math.random() * (i + 1));
    const t = r[i]; r[i] = r[j]; r[j] = t;
  }
  return r;
}

/* Strip the answer key and the explanation before a problem goes to the browser.

   Order matters as much as content here. Every mc problem in the bank happens to
   list its correct option first, and the build tokens are stored in solved
   order — so shipping either in stored order would hand over the answer without
   ever including an `a` field. Both get shuffled per request, and mc/multi are
   graded on the option *text* so the shuffle costs nothing. */
function publicView(p){
  const out = {
    id: p.id, unit: p.unit, d: p.d, t: p.t, q: p.q,
    points: POINTS[p.d]
  };
  if (p.opts)    out.opts = shuffle(p.opts);
  if (p.hint)    out.hint = p.hint;
  if (p.bank)    out.bank = shuffle(p.bank);
  if (p.ordered) out.ordered = p.ordered;
  if (p.cols)    { out.cols = p.cols; out.rows = p.rows; }
  if (p.pairs)   throw new Error(
    'match problems are not supported in ranked play: left and right would have ' +
    'to ship in pairing order, which is the answer key — see README');
  return out;
}

/* Grade `answer` against the stored key. Shapes, by type:
     mc     string (the chosen option's exact text)
     multi  array of option strings
     input  string
     truth  array of 'T'/'F'
     build  array of strings, in order
     match  array where entry i is the index of the right-hand item paired to left i */
function grade(problem, answer){
  const p = problem;
  switch (p.t){
    case 'mc':
      /* graded on text, not index, so the options can be shuffled per request */
      return typeof answer === 'string' && answer === p.opts[p.a];

    case 'multi': {
      if (!Array.isArray(answer)) return false;
      if (answer.some(v => typeof v !== 'string')) return false;
      const got = Array.from(new Set(answer)).sort();
      const want = p.a.map(i => p.opts[i]).sort();
      return got.length === want.length && got.every((v, i) => v === want[i]);
    }

    case 'input':
      return p.a.some(acc => norm(acc) === norm(answer));

    case 'truth':
      return Array.isArray(answer) && answer.length === p.a.length
        && answer.every((v, i) => typeof v === 'string' && v.toUpperCase() === p.a[i]);

    case 'build':
      return Array.isArray(answer) && answer.length === p.a.length
        && answer.every((v, i) => typeof v === 'string' && v === p.a[i]);

    case 'match':
      return Array.isArray(answer) && answer.length === p.pairs.length
        && answer.every((v, i) => toIndex(v) === i);

    default:
      return false;
  }
}

module.exports = { BANK, POINTS, byId, grade, publicView, norm, toIndex };
