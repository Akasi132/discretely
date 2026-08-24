/* POST /api/attempt  { credential, problemId, answer }

   The only place points are awarded. Grading happens here against the key in
   api/_lib/bank.js, which never reaches the browser. Points land once per
   (player, problem): the unique index on `solves` is what enforces that, so two
   simultaneous requests cannot both score.

   The explanation comes back in the response — that is the first moment the
   client is allowed to see it. */

const { byId, grade, POINTS } = require('./_lib/grade');
const { requireUser } = require('./_lib/auth');
const { collections } = require('./_lib/db');
const { tierFor, weekKey } = require('./_lib/tier');

module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ error: 'POST only' });

  try {
    const who = await requireUser(req, res);
    if (!who) return;

    const body = req.body || {};
    const problem = byId(body.problemId);
    if (!problem) return res.status(400).json({ error: 'unknown problem' });

    const correct = grade(problem, body.answer);
    const worth = POINTS[problem.d];

    const { users, solves } = await collections();
    const now = new Date();
    const week = weekKey(now);

    /* One attempt per problem, right or wrong.

       The explanation is returned either way — that is the teaching half of the
       app. But if a miss could be retried, a player could fail on purpose, read
       the explanation, and resubmit for full points. So the attempt is recorded
       whatever the outcome, and the unique index refuses a second one. */
    let awarded = 0;
    let firstAttempt = false;

    try {
      await solves.insertOne({
        _id: who.sub + ':' + problem.id,
        user: who.sub, problemId: problem.id,
        correct, points: correct ? worth : 0,
        unit: problem.unit, d: problem.d, at: now
      });
      firstAttempt = true;
      if (correct) awarded = worth;
    } catch (e) {
      if (e && e.code === 11000) firstAttempt = false;   // already attempted, no points
      else throw e;
    }

    /* Roll the weekly bucket before adding to it, so a stale week never inflates. */
    const before = await users.findOne({ _id: who.sub }, { projection: { week: 1 } });
    if (before && before.week !== week)
      await users.updateOne({ _id: who.sub }, { $set: { week, weekPoints: 0 } });

    if (firstAttempt){
      await users.updateOne(
        { _id: who.sub },
        {
          $inc: { points: awarded, weekPoints: awarded,
                  solved: correct ? 1 : 0, attempted: 1 },
          $set: { name: who.name, picture: who.picture, week, seenAt: now },
          $setOnInsert: { createdAt: now }
        },
        { upsert: true }
      );
    }

    const me = await users.findOne({ _id: who.sub });
    const total = (me && me.points) || 0;

    res.status(200).json({
      correct,
      firstAttempt,
      alreadyAttempted: !firstAttempt,
      awarded,
      worth,
      why: problem.why,
      points: total,
      weekPoints: (me && me.weekPoints) || 0,
      tier: tierFor(total)
    });
  } catch (e) {
    console.error('[attempt]', e);
    res.status(500).json({ error: 'server error' });
  }
};
