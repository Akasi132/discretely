/* POST /api/me  { credential }
   Verifies the Google token, creates or refreshes the player row, and returns
   their standing plus the ids they have already solved (so the client can stop
   serving them). */

const { requireUser } = require('./_lib/auth');
const { BANK } = require('./_lib/grade');
const { collections } = require('./_lib/db');
const { tierFor, weekKey } = require('./_lib/tier');

module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ error: 'POST only' });
  try {
    const who = await requireUser(req, res);
    if (!who) return;

    const { users, solves } = await collections();
    const week = weekKey(new Date());
    const now = new Date();

    const existing = await users.findOne({ _id: who.sub });
    const rolled = existing && existing.week !== week;

    await users.updateOne(
      { _id: who.sub },
      {
        $set: {
          name: who.name, picture: who.picture, seenAt: now,
          week, ...(rolled ? { weekPoints: 0 } : {})
        },
        $setOnInsert: { points: 0, weekPoints: 0, solved: 0, attempted: 0, createdAt: now }
      },
      { upsert: true }
    );

    const me = await users.findOne({ _id: who.sub });
    const attempts = await solves.find({ user: who.sub })
      .project({ problemId: 1, correct: 1 }).toArray();

    res.status(200).json({
      id: me._id,
      name: me.name,
      picture: me.picture,
      points: me.points || 0,
      weekPoints: me.weekPoints || 0,
      attempted: attempts.map(a => a.problemId),
      solved: attempts.filter(a => a.correct).length,
      attemptCount: attempts.length,
      bankSize: BANK.length,
      tier: tierFor(me.points || 0)
    });
  } catch (e) {
    console.error('[me]', e);
    res.status(500).json({ error: 'server error' });
  }
};
