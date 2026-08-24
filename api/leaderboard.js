/* GET /api/leaderboard?scope=week|all
   Top 50 plus, when signed in, your own row and rank even if you are below the
   cut. Names and avatars come from Google, so they are whatever the player's
   account says. */

const { verify, credentialFrom } = require('./_lib/auth');
const { collections } = require('./_lib/db');
const { tierFor, weekKey } = require('./_lib/tier');

module.exports = async (req, res) => {
  if (req.method !== 'GET' && req.method !== 'POST')
    return res.status(405).json({ error: 'GET or POST' });

  try {
    const scope = (req.query && req.query.scope) === 'all' ? 'all' : 'week';
    const field = scope === 'all' ? 'points' : 'weekPoints';
    const { users } = await collections();
    const week = weekKey(new Date());

    const filter = scope === 'all' ? {} : { week };
    const rows = await users.find(filter)
      .project({ name: 1, picture: 1, points: 1, weekPoints: 1, solved: 1 })
      .sort({ [field]: -1, seenAt: 1 })
      .limit(50)
      .toArray();

    const board = rows.map((u, i) => ({
      rank: i + 1,
      id: u._id,
      name: u.name || 'Player',
      picture: u.picture || '',
      score: u[field] || 0,
      solved: u.solved || 0,
      tier: tierFor(u.points || 0).name
    }));

    let you = null;
    const who = await verify(credentialFrom(req));
    if (who){
      const inBoard = board.find(r => r.id === who.sub);
      if (inBoard) you = inBoard;
      else {
        const me = await users.findOne({ _id: who.sub });
        if (me){
          const score = me[field] || 0;
          const ahead = await users.countDocuments({ ...filter, [field]: { $gt: score } });
          you = {
            rank: ahead + 1, id: me._id, name: me.name || 'Player',
            picture: me.picture || '', score, solved: me.solved || 0,
            tier: tierFor(me.points || 0).name
          };
        }
      }
    }

    res.setHeader('Cache-Control', 'no-store');
    res.status(200).json({ scope, week, board, you });
  } catch (e) {
    console.error('[leaderboard]', e);
    res.status(500).json({ error: 'server error' });
  }
};
