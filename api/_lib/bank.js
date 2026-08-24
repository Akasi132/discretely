/* Ranked practice bank — SERVER ONLY.
   This file must never be served to the browser: it holds the answer keys.
   The client receives problems with `a` and `why` stripped (see api/problems.js),
   and gets `why` back only in the response to an attempt.

   Difficulty drives points: easy 10, medium 25, hard 50.
   Problems are deliberately harder than the lesson exercises in content.js —
   several rely on material the lessons only gesture at (quantifiers, stars and
   bars, Euler's formula, the Master theorem, modular inverses). */

const POINTS = { easy: 10, medium: 25, hard: 50 };

const BANK = [

/* ============================ Week 1 · Logic ============================ */
{ id:'r-log-1', unit:'logic', d:'medium', t:'input',
  q:'In how many of the 8 rows of its truth table is <code>(p → q) ∧ (q → r)</code> true?',
  a:['4'], hint:'a number',
  why:'It fails whenever p is true and q is false, or q is true and r is false. Working through all eight rows leaves TTT, FTT, FFT and FFF — four rows.' },

{ id:'r-log-2', unit:'logic', d:'medium', t:'mc',
  q:'Simplify <code>¬(p → (q ∧ r))</code> to a form using only <code>¬, ∧, ∨</code>.',
  opts:['<code>p ∧ (¬q ∨ ¬r)</code>','<code>¬p ∧ (q ∧ r)</code>','<code>p ∨ (¬q ∧ ¬r)</code>','<code>¬p ∨ (q ∧ r)</code>'], a:0,
  why:'<code>¬(A → B) ≡ A ∧ ¬B</code>, so this is <code>p ∧ ¬(q ∧ r)</code>. De Morgan turns the second half into <code>¬q ∨ ¬r</code>.' },

{ id:'r-log-3', unit:'logic', d:'hard', t:'mc',
  q:'<code>(p → q) → r</code> and <code>p → (q → r)</code> are not equivalent. Which row separates them?',
  opts:['<code>p = F, q = F, r = F</code>','<code>p = T, q = T, r = T</code>','<code>p = T, q = F, r = T</code>','<code>p = F, q = T, r = T</code>'], a:0,
  why:'With everything false, <code>p → q</code> is true, so the left side is <code>T → F = F</code>. The right side is <code>F → (…) = T</code>. Implication is not associative, which is why the parentheses are never optional.' },

{ id:'r-log-4', unit:'logic', d:'easy', t:'mc',
  q:'<code>¬(∀x P(x))</code> is equivalent to:',
  opts:['<code>∃x ¬P(x)</code>','<code>∀x ¬P(x)</code>','<code>¬∃x P(x)</code>','<code>∃x P(x)</code>'], a:0,
  why:'To deny "everything has the property" you exhibit one thing that lacks it. The quantifier flips and the negation moves inward — the quantifier version of De Morgan.' },

{ id:'r-log-5', unit:'logic', d:'medium', t:'mc',
  q:'Push the negation all the way in: <code>¬∃x ∀y P(x, y)</code> is equivalent to:',
  opts:['<code>∀x ∃y ¬P(x, y)</code>','<code>∃x ∀y ¬P(x, y)</code>','<code>∀x ∀y ¬P(x, y)</code>','<code>∃y ∀x ¬P(x, y)</code>'], a:0,
  why:'Each quantifier flips as the negation passes it: <code>∃</code> becomes <code>∀</code>, then <code>∀</code> becomes <code>∃</code>, and the negation lands on the predicate. The order of the quantifiers never changes.' },

/* ============================ Week 2 · Proofs ============================ */
{ id:'r-prf-1', unit:'proof', d:'hard', t:'build', ordered:true,
  q:'Order the proof that <code>√2</code> is irrational.',
  bank:['Suppose for contradiction that √2 = a/b with a, b integers sharing no common factor.',
        'Then 2b² = a², so a² is even, and therefore a is even — say a = 2k.',
        'Substituting gives 2b² = 4k², so b² = 2k² and b is even too.',
        'But then a and b share the factor 2, contradicting our choice. So no such fraction exists. ∎'],
  a:['Suppose for contradiction that √2 = a/b with a, b integers sharing no common factor.',
     'Then 2b² = a², so a² is even, and therefore a is even — say a = 2k.',
     'Substituting gives 2b² = 4k², so b² = 2k² and b is even too.',
     'But then a and b share the factor 2, contradicting our choice. So no such fraction exists. ∎'],
  why:'The "no common factor" assumption is doing all the work — it is what the conclusion contradicts. A proof that omits it proves nothing.' },

{ id:'r-prf-2', unit:'proof', d:'medium', t:'mc',
  q:'What is the negation of <code>∀ε &gt; 0, ∃δ &gt; 0, ∀x (|x − a| &lt; δ → |f(x) − L| &lt; ε)</code>?',
  opts:['<code>∃ε &gt; 0, ∀δ &gt; 0, ∃x (|x − a| &lt; δ ∧ |f(x) − L| ≥ ε)</code>',
        '<code>∀ε &gt; 0, ∃δ &gt; 0, ∃x (|x − a| ≥ δ ∧ |f(x) − L| ≥ ε)</code>',
        '<code>∃ε &gt; 0, ∃δ &gt; 0, ∀x (|x − a| &lt; δ → |f(x) − L| ≥ ε)</code>',
        '<code>∀ε &gt; 0, ∀δ &gt; 0, ∀x (|x − a| ≥ δ ∨ |f(x) − L| &lt; ε)</code>'], a:0,
  why:'Every quantifier flips in order, and the implication at the core becomes a conjunction: <code>¬(A → B) ≡ A ∧ ¬B</code>. This is exactly how "f is not continuous at a" is stated.' },

{ id:'r-prf-3', unit:'proof', d:'medium', t:'mc',
  q:'In the strong-induction proof that every <code>n ≥ 2</code> has a prime factor, the composite case writes <code>n = a·b</code>. Why must we insist <code>2 ≤ a, b &lt; n</code>?',
  opts:['So the inductive hypothesis actually applies to a and b','So that a and b are prime','So that n is even','So the base case is n = 2'], a:0,
  why:'The hypothesis only covers values strictly below n and at least 2. Allowing <code>a = 1</code> or <code>a = n</code> would make the factorisation trivial and the appeal to the hypothesis illegal.' },

{ id:'r-prf-4', unit:'proof', d:'easy', t:'input',
  q:'<code>n² + n + 41</code> is prime for many n but not all. What is the smallest <code>n ≥ 0</code> where it fails?',
  a:['40'], hint:'a number',
  why:'At n = 40 you get <code>40·41 + 41 = 41·41</code>, which is composite. Checking the first 39 cases would have "confirmed" a false claim — the reason examples never prove a universal statement.' },

{ id:'r-prf-5', unit:'proof', d:'hard', t:'mc',
  q:'Proving <code>1 + 3 + 5 + … + (2n−1) = n²</code> by induction, what does the inductive step add and factor?',
  opts:['<code>k² + (2k+1) = (k+1)²</code>','<code>k² + (2k−1) = (k+1)²</code>','<code>k² + k = (k+1)²</code>','<code>k² + 2k = (k+1)²</code>'], a:0,
  why:'The <code>(k+1)</code>-th odd number is <code>2(k+1) − 1 = 2k + 1</code>. Adding it to <code>k²</code> gives <code>k² + 2k + 1</code>, which is exactly <code>(k+1)²</code>.' },

/* ============================ Week 3 · Sets ============================ */
{ id:'r-set-1', unit:'sets', d:'medium', t:'input',
  q:'What is <code>|P(P(∅))|</code>?', a:['2'], hint:'a number',
  why:'<code>P(∅) = {∅}</code>, a set with one element, so its own power set has <code>2¹ = 2</code> members: <code>∅</code> and <code>{∅}</code>.' },

{ id:'r-set-2', unit:'sets', d:'medium', t:'input',
  q:'<code>|A| = 20, |B| = 15, |C| = 12</code>; <code>|A∩B| = 7, |A∩C| = 5, |B∩C| = 4, |A∩B∩C| = 2</code>. What is <code>|A ∪ B ∪ C|</code>?',
  a:['33'], hint:'a number',
  why:'Inclusion–exclusion: <code>20 + 15 + 12 − 7 − 5 − 4 + 2 = 33</code>. The triple overlap is subtracted three times by the pairs, so it must be added back once.' },

{ id:'r-set-3', unit:'sets', d:'easy', t:'mc',
  q:'Is <code>A × (B ∪ C) = (A × B) ∪ (A × C)</code>?',
  opts:['Yes — the product distributes over union','No — products never distribute','Only when B and C are disjoint','Only when A is empty'], a:0,
  why:'A pair <code>(a, x)</code> is on the left exactly when <code>a ∈ A</code> and x is in B or in C — which is exactly the condition for being in one of the two products.' },

{ id:'r-set-4', unit:'sets', d:'hard', t:'mc',
  q:'Which De Morgan step proves <code>A − (B ∩ C) = (A − B) ∪ (A − C)</code>?',
  opts:['<code>A ∩ ‾(B ∩ C) = A ∩ (B̄ ∪ C̄)</code>, then distribute','<code>A ∩ ‾(B ∩ C) = A ∩ (B̄ ∩ C̄)</code>','<code>A ∪ ‾(B ∪ C)</code>','No De Morgan step is needed'], a:0,
  why:'Rewrite the difference as <code>A ∩ ‾(B ∩ C)</code>, apply De Morgan to flip the intersection into a union, then distribute <code>A ∩</code> across it.' },

{ id:'r-set-5', unit:'sets', d:'medium', t:'input',
  q:'<code>|A| = 3</code>. How many relations on A are reflexive?', a:['64','2^6'], hint:'a number',
  why:'A relation is a subset of the 9 pairs in <code>A × A</code>. The 3 diagonal pairs are forced to be in, leaving 6 free choices: <code>2⁶ = 64</code>.' },

/* ==================== Week 4 · Relations & functions ==================== */
{ id:'r-rel-1', unit:'rel', d:'medium', t:'input',
  q:'How many functions are there from a 4-element set to a 3-element set?', a:['81','3^4'], hint:'a number',
  why:'Each of the 4 inputs independently picks one of 3 outputs: <code>3⁴ = 81</code>. Note the base is the size of the codomain, not the domain.' },

{ id:'r-rel-2', unit:'rel', d:'hard', t:'input',
  q:'How many <b>surjections</b> are there from a 4-element set onto a 3-element set?', a:['36'], hint:'a number',
  why:'Inclusion–exclusion on the functions that miss at least one target: <code>3⁴ − 3·2⁴ + 3·1⁴ = 81 − 48 + 3 = 36</code>.' },

{ id:'r-rel-3', unit:'rel', d:'medium', t:'input',
  q:'How many distinct equivalence relations are there on a 3-element set?', a:['5'], hint:'a number',
  why:'Equivalence relations correspond exactly to partitions, and a 3-set has 5 of them — the Bell number <code>B₃</code>: one block, three ways to split 2+1, and three singletons.' },

{ id:'r-rel-4', unit:'rel', d:'easy', t:'mc',
  q:'Is <code>f(x) = x/(x+1)</code> injective on the positive reals?',
  opts:['Yes — it is strictly increasing there','No — f(1) = f(2)','Only on integers','It is not a function there'], a:0,
  why:'Solving <code>x/(x+1) = y</code> gives the single value <code>x = y/(1−y)</code>, so no two inputs collide. It is not surjective onto ℝ, though — the outputs stay below 1.' },

{ id:'r-rel-5', unit:'rel', d:'medium', t:'mc',
  q:'If <code>f</code> and <code>g</code> are both bijections, what is <code>g ∘ f</code>?',
  opts:['A bijection, with inverse <code>f⁻¹ ∘ g⁻¹</code>','Injective but maybe not surjective','Surjective but maybe not injective','Not necessarily a function'], a:0,
  why:'Injectivity and surjectivity both survive composition, and undoing "f then g" means undoing g first — the order of the inverses reverses.' },

/* ======================== Week 5 · Combinatorics ======================== */
{ id:'r-cmb-1', unit:'comb', d:'medium', t:'input',
  q:'How many ways can you choose 3 items from 10 types <b>with repetition allowed</b>, order not mattering?',
  a:['220'], hint:'a number',
  why:'Stars and bars: <code>C(n + r − 1, r) = C(12, 3) = 220</code>. Three stars and nine bars arranged in a row.' },

{ id:'r-cmb-2', unit:'comb', d:'hard', t:'input',
  q:'8 people sit at a round table. How many seatings keep two particular people <b>not</b> next to each other?',
  a:['3600'], hint:'a number',
  why:'Circular seatings total <code>7! = 5040</code>. Glue the pair together: <code>6! · 2 = 1440</code> have them adjacent. <code>5040 − 1440 = 3600</code>.' },

{ id:'r-cmb-3', unit:'comb', d:'medium', t:'input',
  q:'How many 5-letter strings over the 26-letter alphabet use no letter twice?', a:['7893600'], hint:'a number',
  why:'<code>P(26,5) = 26·25·24·23·22 = 7,893,600</code>. Order matters and the pool shrinks by one each position.' },

{ id:'r-cmb-4', unit:'comb', d:'easy', t:'input',
  q:'What is the coefficient of <code>x⁴</code> in <code>(1 + x)⁷</code>?', a:['35'], hint:'a number',
  why:'<code>C(7,4) = C(7,3) = 35</code> — choose which 4 of the 7 factors contribute an x.' },

{ id:'r-cmb-5', unit:'comb', d:'hard', t:'input',
  q:'How many derangements are there of 4 objects (no object in its own place)?', a:['9'], hint:'a number',
  why:'<code>D₄ = 4!(1 − 1/1! + 1/2! − 1/3! + 1/4!) = 24 · 9/24 = 9</code>. Inclusion–exclusion over the sets where a given object stays put.' },

/* ======================== Week 6 · Number theory ======================== */
{ id:'r-nt-1', unit:'nt', d:'medium', t:'input',
  q:'Compute <code>gcd(1071, 462)</code>.', a:['21'], hint:'a number',
  why:'1071 = 2·462 + 147; 462 = 3·147 + 21; 147 = 7·21 + 0. The last non-zero remainder is 21.' },

{ id:'r-nt-2', unit:'nt', d:'hard', t:'input',
  q:'What is the multiplicative inverse of <code>7</code> modulo <code>26</code>?', a:['15'], hint:'a number 0–25',
  why:'<code>7 · 15 = 105 = 4·26 + 1</code>, so <code>7·15 ≡ 1 (mod 26)</code>. The extended Euclidean algorithm finds it, and it exists because <code>gcd(7,26) = 1</code>.' },

{ id:'r-nt-3', unit:'nt', d:'medium', t:'input',
  q:'What is <code>3¹⁰⁰ mod 7</code>?', a:['4'], hint:'a number 0–6',
  why:'Fermat gives <code>3⁶ ≡ 1 (mod 7)</code>. Since <code>100 = 16·6 + 4</code>, this reduces to <code>3⁴ = 81 ≡ 4 (mod 7)</code>.' },

{ id:'r-nt-4', unit:'nt', d:'easy', t:'input',
  q:'How many positive divisors does 360 have?', a:['24'], hint:'a number',
  why:'<code>360 = 2³·3²·5</code>, so the count is <code>(3+1)(2+1)(1+1) = 24</code> — pick an exponent independently for each prime.' },

{ id:'r-nt-5', unit:'nt', d:'medium', t:'input',
  q:'How many solutions does <code>4x ≡ 6 (mod 10)</code> have, counted modulo 10?', a:['2'], hint:'a number',
  why:'<code>gcd(4,10) = 2</code> and 2 divides 6, so there are exactly 2 solutions: <code>x ≡ 4</code> and <code>x ≡ 9</code>. Had the gcd not divided 6 there would be none.' },

/* =========================== Week 7 · Graphs =========================== */
{ id:'r-gr-1', unit:'graph', d:'medium', t:'input',
  q:'How many distinct spanning trees does <code>K₄</code> have?', a:['16'], hint:'a number',
  why:"Cayley's formula gives <code>n^(n−2) = 4² = 16</code> labelled trees on 4 vertices, and every one of them is a spanning tree of the complete graph." },

{ id:'r-gr-2', unit:'graph', d:'medium', t:'input',
  q:'A connected simple planar graph has 10 vertices and 15 edges. How many faces does a planar drawing have?',
  a:['7'], hint:'a number',
  why:"Euler's formula <code>v − e + f = 2</code> gives <code>10 − 15 + f = 2</code>, so <code>f = 7</code> — counting the unbounded outer face." },

{ id:'r-gr-3', unit:'graph', d:'easy', t:'mc',
  q:'Does <code>K₃,₃</code> have an Euler circuit?',
  opts:['No — every vertex has degree 3, which is odd','Yes — it is connected','Yes — it is bipartite','No — it is disconnected'], a:0,
  why:'An Euler circuit needs every degree even. All six vertices here have degree 3, so there is not even an Euler path, which would allow at most two odd vertices.' },

{ id:'r-gr-4', unit:'graph', d:'medium', t:'input',
  q:'What is the maximum number of edges in a simple planar graph on 8 vertices?', a:['18'], hint:'a number',
  why:'For <code>n ≥ 3</code> the bound is <code>3n − 6 = 18</code>. It follows from Euler\'s formula plus the fact that every face is bounded by at least 3 edges.' },

{ id:'r-gr-5', unit:'graph', d:'hard', t:'input',
  q:'What is the chromatic number of the Petersen graph?', a:['3'], hint:'a number',
  why:'It contains odd cycles, so 2 colours will not do, and an explicit 3-colouring exists. Its girth is 5 — it has no triangles — which is why the answer is not higher.' },

/* ==================== Week 8 · Recurrences & algorithms ==================== */
{ id:'r-alg-1', unit:'alg', d:'medium', t:'input',
  q:'<code>a(n) = 2a(n−1) + 3a(n−2)</code>. What are the roots of its characteristic equation? Write both, like <code>2,3</code>.',
  a:['3,-1','-1,3'], hint:'two numbers',
  why:'<code>r² − 2r − 3 = 0</code> factors as <code>(r − 3)(r + 1)</code>, so the general solution is <code>A·3ⁿ + B·(−1)ⁿ</code>.' },

{ id:'r-alg-2', unit:'alg', d:'hard', t:'mc',
  q:'<code>T(n) = 3T(n/2) + n</code> solves to:',
  opts:['<code>Θ(n^log₂3)</code>, about <code>n^1.585</code>','<code>Θ(n log n)</code>','<code>Θ(n²)</code>','<code>Θ(n)</code>'], a:0,
  why:'Master theorem case 1: <code>n^log_b a = n^log₂3 ≈ n^1.585</code> grows faster than the <code>n</code> done at each level, so the leaves dominate. This is Karatsuba multiplication.' },

{ id:'r-alg-3', unit:'alg', d:'medium', t:'mc',
  q:'<code>1² + 2² + … + n²</code> is:',
  opts:['<code>Θ(n³)</code>','<code>Θ(n²)</code>','<code>Θ(n log n)</code>','<code>Θ(n⁴)</code>'], a:0,
  why:'The closed form is <code>n(n+1)(2n+1)/6</code>, a cubic. As a rule, summing a degree-k polynomial gives degree k+1.' },

{ id:'r-alg-4', unit:'alg', d:'easy', t:'mc',
  q:'<code>log(n!)</code> is:',
  opts:['<code>Θ(n log n)</code>','<code>Θ(n)</code>','<code>Θ(log n)</code>','<code>Θ(n²)</code>'], a:0,
  why:'<code>log(n!) = Σ log i</code>, which is squeezed between <code>(n/2)log(n/2)</code> and <code>n log n</code>. This is exactly the comparison-sorting lower bound.' },

{ id:'r-alg-5', unit:'alg', d:'medium', t:'input',
  q:'Towers of Hanoi with 10 disks — how many moves?', a:['1023'], hint:'a number',
  why:'<code>2¹⁰ − 1 = 1023</code>.' },

/* ======================= Week 9 · Automata ======================= */
{ id:'r-auto-1', unit:'auto', d:'hard', t:'input',
  q:'Over <code>Σ = {0,1}</code>, how many states does the <b>minimal DFA</b> for "the third symbol from the end is a 1" have?',
  a:['8','2^3'], hint:'a number',
  why:'The machine must remember the last three symbols, and all <code>2³ = 8</code> combinations are distinguishable. An NFA needs only 4 states — a clean example of the exponential gap.' },

{ id:'r-auto-2', unit:'auto', d:'medium', t:'input',
  q:'How many states does the minimal DFA accepting binary strings that represent numbers divisible by 3 have?',
  a:['3'], hint:'a number',
  why:'One state per remainder mod 3. Reading a bit updates the value to <code>2v + b</code>, so the remainder is all you ever need to remember.' },

{ id:'r-auto-3', unit:'auto', d:'easy', t:'mc',
  q:'Which regular expression describes all even-length strings over <code>{a,b}</code>?',
  opts:['<code>((a|b)(a|b))*</code>','<code>(a|b)*</code>','<code>(ab)*</code>','<code>(a|b)(a|b)*</code>'], a:0,
  why:'Repeating a two-symbol block keeps the length even. <code>(ab)*</code> is far too restrictive — it also fixes the order of the symbols.' },

{ id:'r-auto-4', unit:'auto', d:'medium', t:'mc',
  q:'To prove <code>{0ⁿ1ⁿ}</code> is not regular with the pumping lemma, which string should you pick?',
  opts:['<code>0^p 1^p</code>, where p is the pumping length','<code>01</code>','any string of length p','<code>0^p</code>'], a:0,
  why:'You need a string in the language that is at least p long, chosen so that <code>|xy| ≤ p</code> forces y to sit entirely inside the zeros. Pumping then unbalances the counts.' },

{ id:'r-auto-5', unit:'auto', d:'medium', t:'mc',
  q:'Is <code>{aⁿbᵐ : n, m ≥ 0}</code> regular?',
  opts:['Yes — <code>a*b*</code> describes it','No — it needs to count','Only when n = m','Only for finite n'], a:0,
  why:'Nothing ties n to m, so no counting is required — just "some a\'s then some b\'s". Contrast <code>{aⁿbⁿ}</code>, where the machine would have to remember n.' },

/* ================= Week 10 · Specification & refinement ================= */
{ id:'r-spec-1', unit:'spec', d:'medium', t:'mc',
  q:'<code>wp(if x &gt; 0 then y := 1 else y := −1, y = 1)</code> is:',
  opts:['<code>x &gt; 0</code>','<code>x ≤ 0</code>','<code>true</code>','<code>y = 1</code>'], a:0,
  why:'The rule is <code>(G ⇒ wp(then, Q)) ∧ (¬G ⇒ wp(else, Q))</code>. That gives <code>(x&gt;0 ⇒ true) ∧ (x≤0 ⇒ false)</code>, which simplifies to <code>x &gt; 0</code>.' },

{ id:'r-spec-2', unit:'spec', d:'hard', t:'input',
  q:'<code>wp(x := x + 1 ; y := x * 2, y = 10)</code> — write the condition on x, like <code>x = 3</code>.',
  a:['x=4','x = 4','4'], hint:'a condition',
  why:'Work backwards from the end: <code>wp(y := x*2, y = 10)</code> is <code>x = 5</code>; then <code>wp(x := x+1, x = 5)</code> is <code>x = 4</code>. Going forwards instead is the classic way to get this wrong.' },

{ id:'r-spec-3', unit:'spec', d:'medium', t:'mc',
  q:'Which is a valid refinement of <code>x : [x ≥ 0, x′ = x]</code>?',
  opts:['<code>skip</code>','<code>x := 0</code>','<code>x := x + 1</code>','nothing — it is infeasible'], a:0,
  why:'The postcondition asks for the value to be unchanged, so the skip law applies: <code>pre ⇒ post</code> holds trivially. The other two change x, violating the postcondition.' },

{ id:'r-spec-4', unit:'spec', d:'easy', t:'mc',
  q:'For a loop computing <code>s = 1 + 2 + … + n</code> with counter i, the natural invariant is:',
  opts:['<code>s = 1 + … + i ∧ 0 ≤ i ≤ n</code>','<code>s = n(n+1)/2</code>','<code>i = n</code>','<code>s &gt; 0</code>'], a:0,
  why:'The invariant should say "the answer so far is correct for what I have processed", with a bound on the counter. The closed form only becomes true at the end, so it is a postcondition, not an invariant.' },

{ id:'r-spec-5', unit:'spec', d:'hard', t:'mc',
  q:'A loop has guard <code>i &lt; n</code> and invariant <code>s = 1 + … + i ∧ 0 ≤ i ≤ n</code>. What does <code>I ∧ ¬G</code> give you?',
  opts:['<code>i = n</code> and <code>s = 1 + … + n</code> — the postcondition','only <code>i ≥ n</code>','nothing useful','<code>s = 0</code>'], a:0,
  why:'The failed guard gives <code>i ≥ n</code>, and the invariant already caps <code>i ≤ n</code>, so <code>i = n</code> exactly. Substituting into the invariant delivers the result — that squeeze is the reason the bound belongs in the invariant.' }

];

module.exports = { BANK, POINTS };
