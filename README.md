# Discretely

A Duolingo-style discrete math course. Plain HTML/CSS/JS — no build step, no
dependencies, no network calls. Open `index.html` and it runs.

The UI mirrors [sanidhyy/duolingo-clone](https://github.com/sanidhyy/duolingo-clone):
sidebar nav, unit banners, a winding lesson path, hearts/XP/streak, quests, shop,
leaderboard, and the full-screen lesson player with the green/red check bar. That
repo is Next.js + Postgres + Clerk + Stripe; this is a static rebuild of the same
interface with the auth, database and payments left out, and the course content
swapped from language learning to discrete math.

## Run it

    open index.html

Or serve it if you prefer a real origin:

    python3 -m http.server 8137     # then http://localhost:8137

## Course

10 units, 39 lessons, 235 exercises. The week structure follows the syllabus in
[valiantlynx/discrete-mathematics](https://github.com/valiantlynx/discrete-mathematics)
— logic and proofs, set theory, functions and relations, combinatorics, graphs,
algorithms — extended with the topics that repo's scripts show are actually
examined (see **Sources** below).

| Unit | Topic |
|---|---|
| Week 1 | Logic & propositions — connectives, truth tables, contrapositive, De Morgan |
| Week 2 | Proof techniques — direct, contrapositive, contradiction, induction, strong induction |
| Week 3 | Sets — membership, operations, identities, power sets & products |
| Week 4 | Relations & functions — properties, injective/surjective, equivalence, composition |
| Week 5 | Counting & combinatorics — sum/product rules, permutations, combinations, pigeonhole |
| Week 6 | Number theory — divisibility, gcd/Euclid, modular arithmetic |
| Week 7 | Graphs & trees — degree, Euler/Hamilton, trees, coloring, isomorphism |
| Week 8 | Recurrences & algorithms — recurrences, characteristic equations, big-O, analysis |
| Week 9 | Regular languages & automata — strings, regex, DFAs, minimization, pumping lemma |
| Week 10 | Specification & refinement — Hoare triples, wp, refinement laws, loop invariants |

Each lesson opens with a concept card, then 6 challenges. Every answer — right or
wrong — shows the reasoning, which is the actual teaching mechanism.

Unit order lives in `UNIT_ORDER` at the bottom of `content.js`; the array is sorted
by it at load, so reordering the course is a one-line change.

## Sources

The reference repo's README is a template — its links to `/lectures/week1/slides.pdf`
and similar are placeholders, and no notes or assignment files exist in it. What is
real there is `scripts/`, six Python files that reveal the topics the course actually
assesses:

| Script | What it shows | Where it landed here |
|---|---|---|
| `minimize_dfa.py` | A 6-state DFA over `{Z,H}` and `dfa.minify()` | Week 9 — that exact machine is the one you trace, and its unreachable state `N` is a question |
| `validate_regex.py` | Matching `g+x*os?` against positive and negative cases | Week 9 — the regex lesson uses the same pattern and cases |
| `modular_equivalence_classes.py` | Partitioning a set with negatives into classes mod 5 | Week 6 — added an exercise on which class `−16` falls into |
| `introduce_constant.py`, `introduce_local_variable.py` | Morgan-style refinement rules, `CON Z:Nat \| Z=6 . {pre} ... \| post` | Week 10 — the whole unit, built around those two named laws |
| `3/1.py` | Solving a recurrence numerically | Week 8 — recurrences and closed forms |

## Screens

- **Learn** — one banner per week in Duolingo's rotating colors, zig-zag lesson path with
  circular nodes (star = available, check = complete, lock = not yet), a "Start"
  bubble on the current lesson, mascot, and the right-hand rail with the progress
  strip, practice promo, quests widget and streak card.
- **Lesson player** — full-screen: exit ✕, progress bar, heart count; challenge;
  footer bar that turns green ("Nice!") or red ("Correct solution:") with the
  explanation, then Continue. Results screen with XP / accuracy / hearts tiles.
- **Quests** — three daily quests with progress bars, +10 XP each on completion.
- **Shop** — refill hearts, streak freeze, free mistake practice, and a disabled
  "unlimited hearts" row standing in for Super.
- **Leaderboard** — Bronze League. Everyone except you is demo data; there is no
  server or accounts in this build.
- **Modals** — exit confirmation, out-of-hearts, reset progress.

## Mechanics

- **5 hearts**, global and persistent. A wrong answer costs one. At zero you get the
  out-of-hearts modal: refill for 50 XP, or practice mistakes.
- **XP** — 2 per correct answer, +10 the first time a lesson is completed, +10 per
  daily quest. XP doubles as the shop currency (the gem counter).
- **Stars** — 3 for a clean lesson, 2 for ≤2 misses, 1 otherwise. Best run is kept.
- **Streak** — increments once per calendar day you start a lesson.
- **Mistake pile** — every missed question is saved and comes back under Practice.
  A practice round costs no hearts and wins one back.
- **Unlocking** — lesson N+1 opens when N is done; lesson 1 of every unit is always
  open, so you can jump straight to a topic.

Progress lives in `localStorage` under `discretely.v2`. Reset it from the sidebar.

## Keyboard

`1`–`9` pick an option · `Enter` check / continue · `Esc` quit the lesson.

## Exercise types

`mc` choose one · `multi` select all · `input` type the answer · `truth` fill a
truth-table column · `build` tap tokens/proof steps in order · `match` pair columns.

## Files

    index.html    shell: sidebar, feed, rail, overlay, modal hosts
    styles.css    the whole design system (Duolingo palette + Nunito)
    app.js        state, routing, the four pages, and the lesson player
    content.js    the entire curriculum — units → lessons → exercises

## Adding content

Everything is data in `content.js`. To add a lesson, push an object onto a unit's
`lessons` array:

```js
{
  id:'nt4',                                   // unique, used as the save key
  title:'Chinese remainder theorem',
  teach:{ h:'Headline', body:['<p>text</p>'], list:['<code>bullet</code>'] },
  ex:[
    { t:'mc', q:'Question?', opts:['a','b'], a:0, why:'Explanation.' },
    { t:'input', q:'Value?', a:['42'], hint:'a number', why:'...' },
    { t:'truth', q:'...', cols:['p','q','p → q'],
      rows:[['T','T'],['T','F']], a:['T','F'], why:'...' },
    { t:'build', q:'...', ordered:true, bank:['step 1','step 2'],
      a:['step 1','step 2'], why:'...' },
    { t:'match', q:'...', pairs:[['left','right']], why:'...' },
    { t:'multi', q:'...', opts:['a','b','c'], a:[0,2], why:'...' }
  ]
}
```

`why` is required on every exercise — it is shown after answering either way.
Prompt and option text may contain HTML; wrap notation in `<code>`.

Typed answers are compared with spaces and commas stripped and case folded, so list
every reasonable spelling in `a` (e.g. `['{3,4}', '{4,3}']`).

Adding an 11th unit is fine — banner colors cycle through the ten `u1`–`u10` classes.
Add the new unit's id to `UNIT_ORDER` so it lands in the right week.

## Verified

Walked in Chrome at desktop width: every one of the six challenge types renders and
grades; the green/red check bar, heart loss, keyboard shortcuts, results screen,
quest completion toast, out-of-hearts modal, mistake practice earning a heart back,
star/check path nodes, and the quests / shop / leaderboard pages all behave. No
console errors. The mobile breakpoint (≤1023px: hamburger + slide-in sidebar) is
CSS-only and was not visually checked — the window-resize tooling did not work in
this environment.

## Not included from the original repo

Clerk auth, Postgres/Drizzle, Stripe subscriptions, the admin panel, and the audio
that plays on correct/incorrect answers. Everything else is client-side only.
