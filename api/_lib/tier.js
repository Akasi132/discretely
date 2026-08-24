/* Tiers and the weekly window.

   Total points decide your tier and never reset — that is the long-term ladder.
   weekPoints drive the live leaderboard and reset every Monday, so a player who
   joins in week 9 is not permanently behind. */

const TIERS = [
  { name:'Bronze',   at:0,    color:'#cd7f32' },
  { name:'Silver',   at:250,  color:'#9aa5b1' },
  { name:'Gold',     at:750,  color:'#ffc800' },
  { name:'Sapphire', at:1500, color:'#1cb0f6' },
  { name:'Ruby',     at:3000, color:'#ff4b4b' },
  { name:'Diamond',  at:5000, color:'#8a5cf6' }
];

function tierFor(points){
  let cur = TIERS[0];
  for (const t of TIERS) if (points >= t.at) cur = t;
  const next = TIERS[TIERS.indexOf(cur) + 1] || null;
  return {
    name: cur.name,
    color: cur.color,
    next: next ? next.name : null,
    toNext: next ? next.at - points : 0
  };
}

/* ISO-ish week key, e.g. "2026-W35". Monday starts the week. */
function weekKey(d){
  const date = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()));
  const day = date.getUTCDay() || 7;                 // Sunday counts as 7
  date.setUTCDate(date.getUTCDate() + 4 - day);      // move to the week's Thursday
  const yearStart = new Date(Date.UTC(date.getUTCFullYear(), 0, 1));
  const week = Math.ceil((((date - yearStart) / 86400000) + 1) / 7);
  return date.getUTCFullYear() + '-W' + String(week).padStart(2, '0');
}

module.exports = { TIERS, tierFor, weekKey };
