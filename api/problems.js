/* GET /api/problems?unit=<id>&count=<n>
   Returns problems with the answer key and explanation stripped.

   Signed-in players get problems they have not solved yet, so the ladder cannot
   be farmed by replaying the same easy question. Signed-out visitors can browse
   the bank read-only — they simply cannot score. */

const { BANK, publicView } = require('./_lib/grade');
const { verify, credentialFrom } = require('./_lib/auth');
const { collections } = require('./_lib/db');

function shuffle(a){
  const r = a.slice();
  for (let i = r.length - 1; i > 0; i--){
    const j = Math.floor(Math.random() * (i + 1));
    const t = r[i]; r[i] = r[j]; r[j] = t;
  }
  return r;
}

module.exports = async (req, res) => {
  if (req.method !== 'GET' && req.method !== 'POST')
    return res.status(405).json({ error: 'GET or POST' });

  try {
    const unit = req.query && req.query.unit;
    const count = Math.min(Math.max(parseInt((req.query && req.query.count) || '10', 10) || 10, 1), 25);

    let pool = BANK;
    if (unit && unit !== 'all') pool = pool.filter(p => p.unit === unit);

    let solvedCount = 0;
    const who = await verify(credentialFrom(req));
    if (who && process.env.MONGODB_URI){
      const { solves } = await collections();
      const done = await solves.find({ user: who.sub })
        .project({ problemId: 1, correct: 1 }).toArray();
      const doneSet = new Set(done.map(s => s.problemId));   // attempted, not just solved
      solvedCount = done.filter(s => s.correct).length;
      const fresh = pool.filter(p => !doneSet.has(p.id));
      if (fresh.length) pool = fresh;         // fall back to the full pool once cleared
    }

    res.setHeader('Cache-Control', 'no-store');
    res.status(200).json({
      problems: shuffle(pool).slice(0, count).map(publicView),
      remaining: pool.length,
      bankSize: BANK.length,
      solvedCount
    });
  } catch (e) {
    console.error('[problems]', e);
    res.status(500).json({ error: 'server error' });
  }
};
