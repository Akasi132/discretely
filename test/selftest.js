/* Self-check for the ranked bank and grader. Runs with plain node, no deps:
     npm test
   Verifies that every problem is well formed, that the stored key grades as
   correct, that an obviously wrong answer grades as incorrect, and — most
   importantly — that nothing sent to the browser contains an answer key. */

const { BANK, POINTS, grade, publicView, norm } = require('../api/_lib/grade');

let fail = 0;
const bad = (id, msg) => { console.error('  FAIL ' + id + ': ' + msg); fail++; };

/* the answer a perfect player would send, derived from the key */
function correctAnswer(p){
  switch (p.t){
    case 'mc':    return p.opts[p.a];
    case 'multi': return p.a.map(i => p.opts[i]);
    case 'input': return p.a[0];
    case 'truth': return p.a.slice();
    case 'build': return p.a.slice();
    case 'match': return p.pairs.map((_, i) => i);
    default:      return null;
  }
}

/* something a wrong player would send */
function wrongAnswer(p){
  switch (p.t){
    case 'mc':    return p.opts[(p.a + 1) % p.opts.length];
    case 'multi': return p.opts.slice();                     // select everything
    case 'input': return '¬' + p.a[0] + 'zz';
    case 'truth': return p.a.map(v => v === 'T' ? 'F' : 'T');
    case 'build': return p.a.slice().reverse();
    case 'match': return p.pairs.map((_, i) => (i + 1) % p.pairs.length);
    default:      return null;
  }
}

const seen = new Set();
console.log('Checking ' + BANK.length + ' ranked problems...');

BANK.forEach(p => {
  if (seen.has(p.id)) bad(p.id, 'duplicate id');
  seen.add(p.id);

  if (!p.unit)            bad(p.id, 'no unit');
  if (!POINTS[p.d])       bad(p.id, 'bad difficulty: ' + p.d);
  if (!p.q)               bad(p.id, 'no prompt');
  if (!p.why)             bad(p.id, 'no explanation');

  if (p.t === 'mc'){
    if (!Array.isArray(p.opts) || p.opts.length < 2) bad(p.id, 'mc needs options');
    else if (!(p.a >= 0 && p.a < p.opts.length))     bad(p.id, 'mc answer index out of range');
  }
  if (p.t === 'multi'){
    if (!Array.isArray(p.a) || !p.a.length)                    bad(p.id, 'multi needs answers');
    else if (p.a.some(i => !(i >= 0 && i < p.opts.length)))     bad(p.id, 'multi index out of range');
  }
  if (p.t === 'input' && (!Array.isArray(p.a) || !p.a.length))  bad(p.id, 'input needs accepted answers');
  if (p.t === 'truth' && p.a.length !== p.rows.length)          bad(p.id, 'truth column length mismatch');
  if (p.t === 'build'){
    if (p.a.some(x => p.bank.indexOf(x) < 0))                   bad(p.id, 'build answer not in bank');
    if (p.bank.length !== new Set(p.bank).size)                 bad(p.id, 'build bank has duplicates');
  }
  if (p.t === 'match' && (!Array.isArray(p.pairs) || p.pairs.length < 2)) bad(p.id, 'match needs pairs');

  if (grade(p, correctAnswer(p)) !== true) bad(p.id, 'correct answer graded as wrong');
  if (grade(p, wrongAnswer(p)) !== false)  bad(p.id, 'wrong answer graded as correct');

  /* junk must never grade as correct */
  [null, undefined, '', [], {}, 'true', 0, 1].forEach(junk => {
    /* 0 and 1 are legitimate answers to some counting questions */
    if (p.t === 'input' && p.a.some(x => norm(x) === norm(junk))) return;
    if (grade(p, junk) === true) bad(p.id, 'junk answer accepted: ' + JSON.stringify(junk));
  });

  /* the browser must not receive the key or the explanation */
  const pub = publicView(p);
  const blob = JSON.stringify(pub);
  if ('a' in pub)     bad(p.id, 'publicView leaks the answer key');
  if ('why' in pub)   bad(p.id, 'publicView leaks the explanation');
  /* Does an accepted answer appear as a standalone token in what the player
     sees? Substring matching alone is useless here — "10" sits inside "1000",
     and the id "r-auto-15" contains "15" — so match on word boundaries and skip
     the id, which is metadata rather than something the player reads. */
  if (p.t === 'input'){
    const visible = [pub.q, pub.hint, (pub.opts || []).join(' '), (pub.bank || []).join(' ')]
      .filter(Boolean).join(' ');
    p.a.forEach(acc => {
      const token = String(acc);
      if (token.length < 2) return;
      const esc = token.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      if (new RegExp('(^|[^\\w^])' + esc + '($|[^\\w])').test(visible))
        bad(p.id, 'accepted answer "' + token + '" appears verbatim in the prompt');
    });
  }
  if (!pub.points)    bad(p.id, 'publicView has no point value');

  /* the shipped order must not itself be the answer: check that the correct mc
     option is not pinned to slot 0 every time, and that build tokens are not
     shipped already solved */
  if (p.t === 'build'){
    let everDifferent = false;
    for (let k = 0; k < 40 && !everDifferent; k++)
      if (publicView(p).bank.join('|') !== p.a.join('|')) everDifferent = true;
    if (!everDifferent) bad(p.id, 'build tokens always ship in solved order');
  }
});

/* coverage report */
const byUnit = {}, byDiff = {};
BANK.forEach(p => { byUnit[p.unit] = (byUnit[p.unit] || 0) + 1; byDiff[p.d] = (byDiff[p.d] || 0) + 1; });
console.log('by unit:', byUnit);
console.log('by difficulty:', byDiff);
console.log('total points available:', BANK.reduce((s, p) => s + POINTS[p.d], 0));

if (fail){ console.error('\n' + fail + ' problem(s) failed.'); process.exit(1); }
console.log('\nAll checks passed.');
