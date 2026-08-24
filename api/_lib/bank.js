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
  why:'The failed guard gives <code>i ≥ n</code>, and the invariant already caps <code>i ≤ n</code>, so <code>i = n</code> exactly. Substituting into the invariant delivers the result — that squeeze is the reason the bound belongs in the invariant.' },

/* ------------------------- Week 1 · Logic (more) ------------------------- */
{ id:'r-log-6', unit:'logic', d:'easy', t:'input',
  q:'How many rows does a truth table with 5 distinct variables have?', a:['32','2^5'], hint:'a number',
  why:'<code>2⁵ = 32</code> — each variable doubles the number of rows.' },

{ id:'r-log-7', unit:'logic', d:'easy', t:'mc',
  q:'Simplify <code>p ∧ (p ∨ q)</code>.',
  opts:['<code>p</code>','<code>q</code>','<code>p ∨ q</code>','<code>p ∧ q</code>'], a:0,
  why:'Absorption. If p is false the whole thing is false; if p is true the second half is automatically true. Either way the value is p.' },

{ id:'r-log-8', unit:'logic', d:'medium', t:'mc',
  q:'Which of these is a tautology?',
  opts:['<code>(p → q) ∨ (q → p)</code>','<code>p → (p ∧ q)</code>','<code>(p ∨ q) → p</code>','<code>p ↔ ¬p</code>'], a:0,
  why:'If <code>p → q</code> fails then p is true and q is false, which makes <code>q → p</code> true. At least one of the two always holds — surprising, but that is material implication for you.' },

{ id:'r-log-9', unit:'logic', d:'medium', t:'input',
  q:'How many distinct truth functions of two variables are there?', a:['16','2^4'], hint:'a number',
  why:'A function is fixed by the value it gives in each of the 4 rows, so there are <code>2⁴ = 16</code>. And, ∧, or, xor, implication, nand and the rest are all among them.' },

{ id:'r-log-10', unit:'logic', d:'hard', t:'mc',
  q:'Which set of connectives is <b>not</b> functionally complete?',
  opts:['<code>{∧, ∨}</code>','<code>{¬, ∧}</code>','<code>{¬, →}</code>','<code>{NAND}</code>'], a:0,
  why:'Without negation you can never build a formula that is false when every variable is true — ∧ and ∨ both preserve all-true. The other three can express everything.' },

{ id:'r-log-11', unit:'logic', d:'medium', t:'mc',
  q:'<code>NAND</code> on its own is functionally complete. Which expression gives <code>¬p</code>?',
  opts:['<code>p NAND p</code>','<code>p NAND ¬p</code>','<code>(p NAND p) NAND p</code>','it cannot be done'], a:0,
  why:'<code>p NAND p = ¬(p ∧ p) = ¬p</code>. Once you have negation and NAND you can build ∧ and then everything else — which is why real hardware can be made from one gate type.' },

{ id:'r-log-12', unit:'logic', d:'easy', t:'mc',
  q:'Contrapositive of "if it rains, the ground is wet":',
  opts:['If the ground is not wet, it did not rain','If the ground is wet, it rained','If it does not rain, the ground is not wet','It rains and the ground is dry'], a:0,
  why:'Swap and negate. The second is the converse (a sprinkler breaks it) and the third is the inverse.' },

{ id:'r-log-13', unit:'logic', d:'medium', t:'input',
  q:'<code>p → q</code> is true, and <code>q</code> turns out to be <code>F</code>. What must <code>p</code> be? Write <code>T</code> or <code>F</code>.',
  a:['F','false'], hint:'T or F',
  why:'A true implication with a false conclusion forces a false hypothesis — that is <i>modus tollens</i>, and it is the contrapositive doing the work.' },

{ id:'r-log-14', unit:'logic', d:'hard', t:'mc',
  q:'Which implication between <code>∀x(P(x) → Q(x))</code> and <code>∀xP(x) → ∀xQ(x)</code> always holds?',
  opts:['The first implies the second','The second implies the first','They are equivalent','Neither implies the other'], a:0,
  why:'If every x that has P also has Q, then all-P certainly forces all-Q. The reverse fails: let P and Q both hold sometimes but never together — the second is vacuously true while the first is false.' },

{ id:'r-log-15', unit:'logic', d:'medium', t:'mc',
  q:'Which is the stronger statement?',
  opts:['<code>∃x ∀y L(x,y)</code>','<code>∀y ∃x L(x,y)</code>','They are equivalent','Neither is stronger'], a:0,
  why:'One x that works for every y certainly gives each y some x. The reverse fails — "everyone has a mother" does not mean one woman mothered everyone. Quantifier order is not decoration.' },

{ id:'r-log-16', unit:'logic', d:'easy', t:'mc',
  q:'The <b>dual</b> of <code>p ∨ (q ∧ r)</code> is:',
  opts:['<code>p ∧ (q ∨ r)</code>','<code>¬p ∧ (¬q ∨ ¬r)</code>','<code>p ∨ (q ∨ r)</code>','<code>(p ∨ q) ∧ r</code>'], a:0,
  why:'Duality swaps ∧ with ∨ and T with F, leaving variables alone. It is not the same as negating — De Morgan would also flip each variable.' },

{ id:'r-log-17', unit:'logic', d:'medium', t:'truth',
  q:'Fill the column for <code>(p ⊕ q) → p</code>.',
  cols:['p','q','(p ⊕ q) → p'], rows:[['T','T'],['T','F'],['F','T'],['F','F']], a:['T','T','F','T'],
  why:'<code>p ⊕ q</code> is true only when the inputs differ. The one failure is row 3: the hypothesis holds but p is false.' },

{ id:'r-log-18', unit:'logic', d:'medium', t:'input',
  q:'In how many of the 8 rows of a 3-variable table is <code>p ∨ q ∨ r</code> false?', a:['1'], hint:'a number',
  why:'A disjunction fails only when every part fails — the single all-false row.' },

{ id:'r-log-19', unit:'logic', d:'hard', t:'mc',
  q:'Which expression is equivalent to <code>p ↔ q</code>?',
  opts:['<code>(p ∧ q) ∨ (¬p ∧ ¬q)</code>','<code>(p ∨ q) ∧ (¬p ∨ ¬q)</code>','<code>¬p ∨ q</code>','<code>(p ∧ ¬q) ∨ (¬p ∧ q)</code>'], a:0,
  why:'A biconditional is true exactly when the sides match — both true or both false. The last option is exclusive or, which is its negation.' },

{ id:'r-log-20', unit:'logic', d:'medium', t:'multi',
  q:'Which are equivalent to <code>¬p ∨ ¬q</code>?',
  opts:['<code>¬(p ∧ q)</code>','<code>p → ¬q</code>','<code>¬(p ∨ q)</code>','<code>q → ¬p</code>'], a:[0,1,3],
  why:'De Morgan gives the first. The implication rewrite <code>A → B ≡ ¬A ∨ B</code> gives the second and fourth. <code>¬(p ∨ q)</code> is <code>¬p ∧ ¬q</code> — much stronger.' },

/* ------------------------- Week 2 · Proofs (more) ------------------------- */
{ id:'r-prf-6', unit:'proof', d:'easy', t:'mc',
  q:'To <b>disprove</b> <code>∀x P(x)</code> you must:',
  opts:['exhibit one counterexample','check every x','prove <code>∀x ¬P(x)</code>','prove the contrapositive'], a:0,
  why:'Its negation is <code>∃x ¬P(x)</code>, so one witness settles it. Proving <code>∀x ¬P(x)</code> would be far more than you need.' },

{ id:'r-prf-7', unit:'proof', d:'medium', t:'mc',
  q:'A <b>non-constructive</b> existence proof:',
  opts:['shows something exists without producing it','gives an explicit example','uses induction','is invalid'], a:0,
  why:'The classic: some irrational <code>a^b</code> is rational, shown by a case split on <code>√2^√2</code> without ever deciding which case holds.' },

{ id:'r-prf-8', unit:'proof', d:'medium', t:'mc',
  q:'Best route for "if <code>3 ∤ n</code> then <code>n² ≡ 1 (mod 3)</code>":',
  opts:['Cases on <code>n ≡ 1</code> and <code>n ≡ 2 (mod 3)</code>','Induction on n','Contradiction','A single example'], a:0,
  why:'"Not divisible by 3" splits into exactly two residues. <code>1² = 1</code> and <code>2² = 4 ≡ 1</code>, so both cases land on 1.' },

{ id:'r-prf-9', unit:'proof', d:'hard', t:'input',
  q:'The <code>√3</code> irrationality proof needs "<code>3 | a²</code> implies <code>3 | a</code>". What property of 3 makes that true? One word.',
  a:['prime','primality','it is prime'], hint:'a property',
  why:'Euclid\'s lemma: a prime dividing a product divides one of the factors. It fails for composites — <code>4 | 6²</code> but <code>4 ∤ 6</code>, which is why the same proof does not show <code>√4</code> is irrational.' },

{ id:'r-prf-10', unit:'proof', d:'medium', t:'build', ordered:true,
  q:'Order the direct proof that <code>n</code> odd implies <code>n³</code> odd.',
  bank:['Let n be an arbitrary odd integer, so n = 2k + 1 for some integer k.',
        'Then n³ = (2k+1)³ = 8k³ + 12k² + 6k + 1.',
        'Factor out the 2: n³ = 2(4k³ + 6k² + 3k) + 1.',
        'Since 4k³ + 6k² + 3k is an integer, n³ has the form 2m + 1 and is odd. ∎'],
  a:['Let n be an arbitrary odd integer, so n = 2k + 1 for some integer k.',
     'Then n³ = (2k+1)³ = 8k³ + 12k² + 6k + 1.',
     'Factor out the 2: n³ = 2(4k³ + 6k² + 3k) + 1.',
     'Since 4k³ + 6k² + 3k is an integer, n³ has the form 2m + 1 and is odd. ∎'],
  why:'The last line matters: you have to say the witness is an integer, or you have only rearranged symbols.' },

{ id:'r-prf-11', unit:'proof', d:'easy', t:'mc',
  q:'A proof by contraposition of "if <code>n²</code> is odd then <code>n</code> is odd" starts by assuming:',
  opts:['n is even','n² is odd','n is odd','n² is even'], a:0,
  why:'You prove <code>¬q → ¬p</code>: assume n is even and derive that n² is even. Assuming n² is odd would be the direct route, which is harder here.' },

{ id:'r-prf-12', unit:'proof', d:'medium', t:'mc',
  q:'What is wrong with the "all horses are the same colour" induction?',
  opts:['The step from k = 1 to k = 2 has no overlapping horse','The base case is false','It uses strong induction','Nothing — the result is true'], a:0,
  why:'The step splits a group of k+1 into two overlapping subgroups, and the overlap is what links their colours. At k = 1 the two subgroups are disjoint, so the chain never starts.' },

{ id:'r-prf-13', unit:'proof', d:'hard', t:'input',
  q:'How many people are needed to guarantee 3 mutual friends or 3 mutual strangers? (the Ramsey number <code>R(3,3)</code>)',
  a:['6'], hint:'a number',
  why:'With 6, pick a person: of the other 5 they either know 3 or are strangers to 3, and that trio settles it. With 5 a counterexample exists — a 5-cycle of friendships.' },

{ id:'r-prf-14', unit:'proof', d:'medium', t:'multi',
  q:'Which are valid ways to prove <code>p ↔ q</code>?',
  opts:['Prove <code>p → q</code> and <code>q → p</code>','Chain a series of known equivalences','Prove <code>¬q → ¬p</code> and <code>¬p → ¬q</code>','Prove <code>p → q</code> only'], a:[0,1,2],
  why:'A biconditional needs both directions, in whatever form. The third option is just those two directions stated as contrapositives.' },

{ id:'r-prf-15', unit:'proof', d:'easy', t:'mc',
  q:'A <b>vacuous</b> proof of <code>p → q</code> works by:',
  opts:['showing p is false','showing q is true','showing both are true','contradiction'], a:0,
  why:'A false hypothesis makes the implication true no matter what q says. "Every element of ∅ is purple" is vacuously true.' },

{ id:'r-prf-16', unit:'proof', d:'medium', t:'input',
  q:'The well-ordering principle says every non-empty subset of which set has a least element? One or two words.',
  a:['naturals','natural numbers','positive integers','nonneg integers','n'], hint:'a set',
  why:'It fails for the integers, the rationals and the reals — <code>{x : x &gt; 0}</code> in ℝ has no least element. It is equivalent to induction.' },

{ id:'r-prf-17', unit:'proof', d:'hard', t:'mc',
  q:'Ordinary induction, strong induction and the well-ordering principle are:',
  opts:['equivalent — each can be proved from the others','three different strengths','only equivalent for finite sets','unrelated'], a:0,
  why:'Strong induction looks more powerful but is derivable from ordinary induction applied to "P holds for everything up to n". Well-ordering proves both, and both prove it.' },

{ id:'r-prf-18', unit:'proof', d:'medium', t:'mc',
  q:'Why does ordinary induction not directly prove a statement about <b>all integers</b>?',
  opts:['It only climbs upward from a base case, so negatives are never reached','Integers are uncountable','There is no base case','It works fine as is'], a:0,
  why:'You need a second induction running downward, or a symmetry argument reducing negatives to positives.' },

{ id:'r-prf-19', unit:'proof', d:'medium', t:'input',
  q:'A proof by cases on the remainder of <code>n</code> modulo 4 has how many cases?', a:['4'], hint:'a number',
  why:'One per residue: 0, 1, 2, 3. The cases must be exhaustive or the proof has a hole.' },

{ id:'r-prf-20', unit:'proof', d:'hard', t:'mc',
  q:'You prove <code>P(1)</code> and <code>P(k) → P(k+2)</code>. What have you actually established?',
  opts:['P(n) for all odd n','P(n) for all n','P(n) for all even n','nothing'], a:0,
  why:'The step jumps by two, so it only ever reaches the odd numbers from an odd base. Covering the evens needs a second base case at 2.' },

/* -------------------------- Week 3 · Sets (more) -------------------------- */
{ id:'r-set-6', unit:'sets', d:'easy', t:'input',
  q:'<code>|A| = 8</code>. What is <code>|P(A)|</code>?', a:['256','2^8'], hint:'a number',
  why:'<code>2⁸ = 256</code>.' },

{ id:'r-set-7', unit:'sets', d:'medium', t:'input',
  q:'How many subsets of <code>{1, …, 8}</code> have exactly 3 elements?', a:['56'], hint:'a number',
  why:'<code>C(8,3) = 56</code>.' },

{ id:'r-set-8', unit:'sets', d:'medium', t:'mc',
  q:'<code>A ⊆ B</code> is equivalent to which equation?',
  opts:['<code>A ∪ B = B</code>','<code>A ∩ B = ∅</code>','<code>A ∪ B = A</code>','<code>A − B = B</code>'], a:0,
  why:'If everything in A is already in B, adding A changes nothing. Equivalently <code>A ∩ B = A</code>.' },

{ id:'r-set-9', unit:'sets', d:'hard', t:'input',
  q:'How many pairs <code>(X, Y)</code> satisfy <code>X ⊆ Y ⊆ {1,2,3}</code>?', a:['27','3^3'], hint:'a number',
  why:'Each element independently lands in X, in Y only, or in neither — three choices, so <code>3³ = 27</code>. In general the count is <code>3ⁿ</code>.' },

{ id:'r-set-10', unit:'sets', d:'medium', t:'mc',
  q:'The symmetric difference <code>A △ B</code> is:',
  opts:['<code>(A − B) ∪ (B − A)</code>','<code>A ∩ B</code>','<code>(A ∪ B) ∩ (A ∩ B)</code>','<code>A ∪ B</code>'], a:0,
  why:'Everything in exactly one of the two — the set version of exclusive or. It also equals <code>(A ∪ B) − (A ∩ B)</code>.' },

{ id:'r-set-11', unit:'sets', d:'medium', t:'input',
  q:'<code>|A| = 10, |B| = 8, |A ∩ B| = 3</code>. What is <code>|A △ B|</code>?', a:['12'], hint:'a number',
  why:'<code>(10 − 3) + (8 − 3) = 12</code>. Equivalently <code>|A ∪ B| − |A ∩ B| = 15 − 3</code>.' },

{ id:'r-set-12', unit:'sets', d:'easy', t:'mc',
  q:'Is <code>∅ ⊆ ∅</code> true?',
  opts:['Yes — every element of ∅ is in ∅, vacuously','No — you cannot compare empty sets','Only if you allow proper subsets','It is undefined'], a:0,
  why:'The condition "every element of A is in B" holds vacuously when A has no elements. Note <code>∅ ⊂ ∅</code> is false, since proper subsets must differ.' },

{ id:'r-set-13', unit:'sets', d:'medium', t:'multi',
  q:'Which hold for <b>all</b> sets A and B?',
  opts:['<code>A ∩ B ⊆ A ∪ B</code>','<code>A − B</code> and <code>B − A</code> are disjoint','<code>P(A ∩ B) = P(A) ∩ P(B)</code>','<code>A × B = B × A</code>'], a:[0,1,2],
  why:'The product is ordered, so <code>A × B = B × A</code> only when A = B or one is empty. The power-set identity does hold for intersection — but not for union.' },

{ id:'r-set-14', unit:'sets', d:'hard', t:'mc',
  q:'Is <code>P(A ∪ B) = P(A) ∪ P(B)</code>?',
  opts:['No — take <code>A = {1}, B = {2}</code>: <code>{1,2}</code> is on the left only','Yes, always','Only for disjoint A and B','Only for finite sets'], a:0,
  why:'A subset of the union may mix elements from both, and no such set is a subset of A alone or of B alone. The correct relation is <code>⊇</code>.' },

{ id:'r-set-15', unit:'sets', d:'medium', t:'input',
  q:'How many integers in <code>1…100</code> are divisible by 3 or by 5?', a:['47'], hint:'a number',
  why:'<code>33 + 20 − 6 = 47</code>, subtracting the multiples of 15 counted twice.' },

{ id:'r-set-16', unit:'sets', d:'easy', t:'input',
  q:'<code>|A| = 2, |B| = 3, |C| = 4</code>. What is <code>|A × B × C|</code>?', a:['24'], hint:'a number',
  why:'The product rule across three coordinates: <code>2 · 3 · 4 = 24</code>.' },

{ id:'r-set-17', unit:'sets', d:'medium', t:'mc',
  q:'A set with n elements has how many subsets that are neither empty nor the whole set?',
  opts:['<code>2ⁿ − 2</code>','<code>2ⁿ</code>','<code>2ⁿ − 1</code>','<code>n − 2</code>'], a:0,
  why:'All <code>2ⁿ</code> subsets, minus <code>∅</code> and the set itself.' },

{ id:'r-set-18', unit:'sets', d:'hard', t:'input',
  q:'How many ways can a 4-element set be partitioned into non-empty blocks? (the Bell number <code>B₄</code>)',
  a:['15'], hint:'a number',
  why:'<code>1 + 7 + 6 + 1 = 15</code>: one block, then 4+3 splits into two, then three, then four singletons. It is also the number of equivalence relations on a 4-set.' },

{ id:'r-set-19', unit:'sets', d:'medium', t:'mc',
  q:"Cantor's theorem says <code>|P(A)| &gt; |A|</code>:",
  opts:['for every set, including infinite ones','only for finite sets','only for the naturals','only when A is non-empty'], a:0,
  why:'The diagonal argument works at any size, which is what gives an unending hierarchy of infinities.' },

{ id:'r-set-20', unit:'sets', d:'easy', t:'input',
  q:'What is <code>|{x ∈ ℤ : |x| ≤ 5}|</code>?', a:['11'], hint:'a number',
  why:'−5 through 5 inclusive: <code>2·5 + 1 = 11</code>. Forgetting 0 is the usual slip.' },

/* ------------------ Week 4 · Relations & functions (more) ------------------ */
{ id:'r-rel-6', unit:'rel', d:'easy', t:'input',
  q:'How many relations are there from a 3-element set to a 2-element set?', a:['64','2^6'], hint:'a number',
  why:'A relation is any subset of the <code>3 × 2 = 6</code> pairs, so <code>2⁶ = 64</code>.' },

{ id:'r-rel-7', unit:'rel', d:'medium', t:'mc',
  q:'A relation that is both symmetric and antisymmetric must be:',
  opts:['a subset of the diagonal — only pairs <code>(a,a)</code>','empty','all of <code>A × A</code>','an equivalence relation'], a:0,
  why:'Symmetry says <code>aRb</code> gives <code>bRa</code>; antisymmetry then forces <code>a = b</code>. So no off-diagonal pair can survive — though the diagonal need not be complete, which is why it is not automatically reflexive.' },

{ id:'r-rel-8', unit:'rel', d:'medium', t:'input',
  q:'How many symmetric relations are there on a 3-element set?', a:['64','2^6'], hint:'a number',
  why:'Three diagonal pairs choose freely, and the three off-diagonal <i>pairs</i> of pairs move together: <code>2³⁺³ = 64</code>.' },

{ id:'r-rel-9', unit:'rel', d:'hard', t:'input',
  q:'How many relations on a 3-element set are both reflexive and symmetric?', a:['8','2^3'], hint:'a number',
  why:'Reflexivity pins the three diagonal pairs, leaving the three unordered off-diagonal pairs free: <code>2³ = 8</code>.' },

{ id:'r-rel-10', unit:'rel', d:'easy', t:'mc',
  q:'<code>f : ℝ → ℝ, f(x) = x³</code> is:',
  opts:['bijective','injective only','surjective only','neither'], a:0,
  why:'Strictly increasing, so no collisions, and every real has a real cube root. Contrast <code>x²</code>, which fails both.' },

{ id:'r-rel-11', unit:'rel', d:'medium', t:'mc',
  q:'<code>f : A → B</code> with <code>|A| = |B| = n</code> finite. If f is injective then:',
  opts:['f is automatically surjective','f may still miss elements of B','f is not a function','n must be even'], a:0,
  why:'The image has n distinct elements inside a codomain of size n, so it is all of B. This pigeonhole fact fails for infinite sets — <code>n ↦ n+1</code> on ℕ is injective and misses 0.' },

{ id:'r-rel-12', unit:'rel', d:'medium', t:'input',
  q:'How many injections are there from a 3-element set into a 5-element set?', a:['60'], hint:'a number',
  why:'<code>P(5,3) = 5·4·3 = 60</code> — the pool shrinks by one with each input placed.' },

{ id:'r-rel-13', unit:'rel', d:'hard', t:'mc',
  q:'If R and S are both transitive, is <code>R ∘ S</code> transitive?',
  opts:['Not necessarily','Yes, always','Only if R = S','Only on finite sets'], a:0,
  why:'Composition does not preserve transitivity. Transitivity of R is exactly <code>R ∘ R ⊆ R</code>, and nothing forces that for a mixed composition.' },

{ id:'r-rel-14', unit:'rel', d:'medium', t:'mc',
  q:'A <b>partial order</b> is a relation that is:',
  opts:['reflexive, antisymmetric and transitive','reflexive, symmetric and transitive','symmetric and transitive','antisymmetric only'], a:0,
  why:'Swap antisymmetry for symmetry and you get an equivalence relation instead. <code>≤</code> and <code>⊆</code> are the standard examples.' },

{ id:'r-rel-15', unit:'rel', d:'medium', t:'input',
  q:'How many total orders can be put on a 4-element set?', a:['24','4!'], hint:'a number',
  why:'A total order is exactly a way of lining the elements up, so there are <code>4! = 24</code>.' },

{ id:'r-rel-16', unit:'rel', d:'easy', t:'mc',
  q:'The identity function on a set is:',
  opts:['a bijection, and its own inverse','injective but not surjective','surjective but not injective','not a function'], a:0,
  why:'It sends each element to itself, so it collides with nothing and misses nothing, and applying it twice changes nothing.' },

{ id:'r-rel-17', unit:'rel', d:'medium', t:'mc',
  q:'<code>f : ℤ → ℤ, f(n) = 2n</code> is:',
  opts:['injective but not surjective','bijective','surjective but not injective','neither'], a:0,
  why:'Doubling never collides, but no odd number is ever hit. On the reals the same formula <i>is</i> a bijection — the codomain matters as much as the rule.' },

{ id:'r-rel-18', unit:'rel', d:'hard', t:'input',
  q:'How many equivalence relations are there on a 4-element set?', a:['15'], hint:'a number',
  why:'One per partition, and a 4-set has <code>B₄ = 15</code> partitions.' },

{ id:'r-rel-19', unit:'rel', d:'medium', t:'mc',
  q:'For any function f and any subset B of the codomain, <code>f⁻¹(B)</code>:',
  opts:['is always defined, even when f has no inverse','requires f to be bijective','requires f to be injective','is always empty'], a:0,
  why:'The preimage <code>{x : f(x) ∈ B}</code> is a set operation, not an inverse function. The notation collides, which is the usual source of confusion.' },

{ id:'r-rel-20', unit:'rel', d:'easy', t:'input',
  q:'<code>|A| = 5</code>. How many ordered pairs are in <code>A × A</code>?', a:['25'], hint:'a number',
  why:'<code>5 · 5 = 25</code> — this is also the number of cells you would fill in to specify a relation on A.' },

/* --------------------- Week 5 · Combinatorics (more) --------------------- */
{ id:'r-cmb-6', unit:'comb', d:'easy', t:'input',
  q:'What is <code>C(10, 2)</code>?', a:['45'], hint:'a number',
  why:'<code>10·9/2 = 45</code> — also the number of edges in <code>K₁₀</code>.' },

{ id:'r-cmb-7', unit:'comb', d:'medium', t:'input',
  q:'How many distinct arrangements of the letters in <code>MISSISSIPPI</code> are there?', a:['34650'], hint:'a number',
  why:'11 letters with I four times, S four times and P twice: <code>11!/(4!·4!·2!) = 34,650</code>.' },

{ id:'r-cmb-8', unit:'comb', d:'medium', t:'input',
  q:'How many binary strings of length 10 contain exactly three 1s?', a:['120'], hint:'a number',
  why:'Choose which 3 of the 10 positions hold a 1: <code>C(10,3) = 120</code>.' },

{ id:'r-cmb-9', unit:'comb', d:'hard', t:'input',
  q:'How many integer solutions does <code>x₁ + x₂ + x₃ = 10</code> have with every <code>xᵢ ≥ 0</code>?',
  a:['66'], hint:'a number',
  why:'Stars and bars: 10 stars and 2 bars, <code>C(12, 2) = 66</code>.' },

{ id:'r-cmb-10', unit:'comb', d:'hard', t:'input',
  q:'Same equation, <code>x₁ + x₂ + x₃ = 10</code>, but now every <code>xᵢ ≥ 1</code>. How many solutions?',
  a:['36'], hint:'a number',
  why:'Hand one unit to each variable first, then distribute the remaining 7 freely: <code>C(9, 2) = 36</code>.' },

{ id:'r-cmb-11', unit:'comb', d:'easy', t:'mc',
  q:'<code>P(n, n)</code> equals:',
  opts:['<code>n!</code>','<code>1</code>','<code>n</code>','<code>2ⁿ</code>'], a:0,
  why:'Arranging all n items is a permutation of the whole set. The formula gives <code>n!/0!</code>, which is why <code>0! = 1</code> is the useful convention.' },

{ id:'r-cmb-12', unit:'comb', d:'medium', t:'input',
  q:'How many 3-digit numbers have all three digits distinct? (no leading zero)', a:['648'], hint:'a number',
  why:'9 choices for the first digit, then 9 for the second (zero is back in play), then 8: <code>9·9·8 = 648</code>.' },

{ id:'r-cmb-13', unit:'comb', d:'medium', t:'mc',
  q:"Pascal's identity says <code>C(n,k)</code> equals:",
  opts:['<code>C(n−1, k−1) + C(n−1, k)</code>','<code>C(n−1, k) · C(n−1, k−1)</code>','<code>C(n, k−1) + C(n, k+1)</code>','<code>n · C(n−1, k)</code>'], a:0,
  why:'Split on whether a fixed element is in the subset. It is the rule that builds each row of Pascal\'s triangle from the one above.' },

{ id:'r-cmb-14', unit:'comb', d:'hard', t:'input',
  q:'How many ways can 12 people be split into 3 <b>unlabelled</b> teams of 4?', a:['5775'], hint:'a number',
  why:'<code>12!/(4!·4!·4!) = 34,650</code> counts labelled teams; dividing by <code>3! = 6</code> for the interchangeable team names gives 5,775.' },

{ id:'r-cmb-15', unit:'comb', d:'medium', t:'input',
  q:'What is <code>C(6,0) + C(6,1) + … + C(6,6)</code>?', a:['64','2^6'], hint:'a number',
  why:'Summing subsets of every size counts all subsets: <code>2⁶ = 64</code>.' },

{ id:'r-cmb-16', unit:'comb', d:'easy', t:'input',
  q:'From 12 club members, how many ways to pick a president and a different vice-president?', a:['132'], hint:'a number',
  why:'<code>12 · 11 = 132</code>. The roles are distinct, so order matters.' },

{ id:'r-cmb-17', unit:'comb', d:'medium', t:'mc',
  q:'The cleanest way to count "at least one" is usually:',
  opts:['count the complement and subtract from the total','sum over each possible count','use permutations','use the pigeonhole principle'], a:0,
  why:'"At least one" has many cases; "none" has exactly one. Counting strings with at least one A means <code>26ⁿ − 25ⁿ</code>.' },

{ id:'r-cmb-18', unit:'comb', d:'hard', t:'input',
  q:'How many binary strings of length 8 contain no two consecutive 1s?', a:['55'], hint:'a number',
  why:'Let <code>a(n)</code> be the count. A string ends in 0 (any valid length n−1) or in 01 (any valid length n−2), so <code>a(n) = a(n−1) + a(n−2)</code> with <code>a(1)=2, a(2)=3</code>. That runs 2, 3, 5, 8, 13, 21, 34, 55 — Fibonacci in disguise.' },

{ id:'r-cmb-19', unit:'comb', d:'medium', t:'input',
  q:'How many diagonals does a convex 12-gon have?', a:['54'], hint:'a number',
  why:'<code>C(12,2) = 66</code> vertex pairs, minus the 12 that are sides: 54. The closed form is <code>n(n−3)/2</code>.' },

{ id:'r-cmb-20', unit:'comb', d:'medium', t:'input',
  q:'How many subsets of <code>{1,…,10}</code> contain 3 but not 7?', a:['256','2^8'], hint:'a number',
  why:'Two elements are decided, and the remaining 8 choose freely: <code>2⁸ = 256</code>.' },

/* --------------------- Week 6 · Number theory (more) --------------------- */
{ id:'r-nt-6', unit:'nt', d:'easy', t:'input',
  q:'What is <code>2¹⁰ mod 1000</code>?', a:['24'], hint:'a number',
  why:'<code>2¹⁰ = 1024</code>, so the remainder is 24.' },

{ id:'r-nt-7', unit:'nt', d:'medium', t:'input',
  q:'What is <code>7⁴ mod 100</code>?', a:['1'], hint:'a number 0–99',
  why:'<code>7² = 49</code>, and <code>49² = 2401 ≡ 1 (mod 100)</code>. Squaring twice beats computing 2401 directly, and it is the same trick that makes RSA feasible.' },

{ id:'r-nt-8', unit:'nt', d:'medium', t:'input',
  q:'What is <code>lcm(24, 36)</code>?', a:['72'], hint:'a number',
  why:'<code>gcd(24,36) = 12</code>, and <code>lcm = (24·36)/12 = 72</code>.' },

{ id:'r-nt-9', unit:'nt', d:'hard', t:'input',
  q:'Solve <code>3x ≡ 1 (mod 11)</code>. Give x in <code>0…10</code>.', a:['4'], hint:'a number 0–10',
  why:'<code>3·4 = 12 ≡ 1 (mod 11)</code>, so 4 is the inverse of 3. It exists because <code>gcd(3,11) = 1</code>.' },

{ id:'r-nt-10', unit:'nt', d:'medium', t:'input',
  q:"What is Euler's totient <code>φ(12)</code>?", a:['4'], hint:'a number',
  why:'The values coprime to 12 below it are 1, 5, 7, 11 — four of them. Via the formula: <code>12·(1−1/2)·(1−1/3) = 4</code>.' },

{ id:'r-nt-11', unit:'nt', d:'hard', t:'input',
  q:'What is <code>φ(36)</code>?', a:['12'], hint:'a number',
  why:'<code>36 = 2²·3²</code>, so <code>φ(36) = 36·(1/2)·(2/3) = 12</code>.' },

{ id:'r-nt-12', unit:'nt', d:'medium', t:'input',
  q:'How many primes are there below 20?', a:['8'], hint:'a number',
  why:'2, 3, 5, 7, 11, 13, 17, 19 — eight. Remember 2 counts and 1 does not.' },

{ id:'r-nt-13', unit:'nt', d:'easy', t:'mc',
  q:'The number 1 is:',
  opts:['neither prime nor composite','prime','composite','both'], a:0,
  why:'A prime has exactly two positive divisors; 1 has one. Excluding it is what makes prime factorisation unique.' },

{ id:'r-nt-14', unit:'nt', d:'medium', t:'input',
  q:'What is <code>17² mod 12</code>?', a:['1'], hint:'a number 0–11',
  why:'Reduce first: <code>17 ≡ 5</code>, and <code>5² = 25 ≡ 1 (mod 12)</code>. Much easier than dividing 289.' },

{ id:'r-nt-15', unit:'nt', d:'hard', t:'mc',
  q:'<code>x ≡ 2 (mod 3)</code> and <code>x ≡ 3 (mod 5)</code>. What is x modulo 15?',
  opts:['<code>x ≡ 8</code>','<code>x ≡ 5</code>','<code>x ≡ 11</code>','<code>x ≡ 13</code>'], a:0,
  why:'<code>8 mod 3 = 2</code> and <code>8 mod 5 = 3</code>. The Chinese remainder theorem guarantees exactly one solution mod 15 because 3 and 5 are coprime.' },

{ id:'r-nt-16', unit:'nt', d:'medium', t:'input',
  q:'What is the sum of all positive divisors of 12?', a:['28'], hint:'a number',
  why:'<code>1 + 2 + 3 + 4 + 6 + 12 = 28</code>. Since the sum equals twice the number, 12 is a perfect number.' },

{ id:'r-nt-17', unit:'nt', d:'medium', t:'mc',
  q:"Euclid's lemma states:",
  opts:['if a prime p divides <code>ab</code> then <code>p | a</code> or <code>p | b</code>',
        'every integer has a prime factor','<code>gcd(a,b)·lcm(a,b) = ab</code>','there are infinitely many primes'], a:0,
  why:'It fails for composites: <code>4 | 2·6</code> but 4 divides neither. This lemma is what makes prime factorisation unique.' },

{ id:'r-nt-18', unit:'nt', d:'easy', t:'input',
  q:'What is <code>100 mod 7</code>?', a:['2'], hint:'a number 0–6',
  why:'<code>7·14 = 98</code>, leaving 2.' },

{ id:'r-nt-19', unit:'nt', d:'hard', t:'input',
  q:'How many trailing zeros does <code>25!</code> end with?', a:['6'], hint:'a number',
  why:'Zeros come from factors of 10 = 2·5, and fives are scarcer. Count them: <code>⌊25/5⌋ + ⌊25/25⌋ = 5 + 1 = 6</code>.' },

{ id:'r-nt-20', unit:'nt', d:'medium', t:'input',
  q:'What is <code>gcd(0, 7)</code>?', a:['7'], hint:'a number',
  why:'Everything divides 0, so the greatest common divisor is 7 itself. This is the base case the Euclidean algorithm stops at.' },

/* ------------------------ Week 7 · Graphs (more) ------------------------ */
{ id:'r-gr-6', unit:'graph', d:'easy', t:'input',
  q:'A graph has 12 edges. What is the sum of all its vertex degrees?', a:['24'], hint:'a number',
  why:'Handshake theorem: the sum is <code>2|E| = 24</code>, since each edge is counted at both ends.' },

{ id:'r-gr-7', unit:'graph', d:'medium', t:'input',
  q:'How many edges does <code>K₁₀</code> have?', a:['45'], hint:'a number',
  why:'<code>C(10,2) = 45</code> — one edge per pair of vertices.' },

{ id:'r-gr-8', unit:'graph', d:'medium', t:'mc',
  q:'A connected graph on n vertices with exactly <code>n − 1</code> edges is:',
  opts:['a tree','a cycle','complete','bipartite'], a:0,
  why:'Connected plus <code>n−1</code> edges forces acyclicity. Any two of {connected, acyclic, n−1 edges} imply the third.' },

{ id:'r-gr-9', unit:'graph', d:'hard', t:'input',
  q:'How many labelled trees are there on 5 vertices?', a:['125','5^3'], hint:'a number',
  why:"Cayley's formula: <code>n^(n−2) = 5³ = 125</code>." },

{ id:'r-gr-10', unit:'graph', d:'medium', t:'mc',
  q:'A graph is bipartite exactly when it contains:',
  opts:['no odd-length cycle','no cycle at all','no triangle','an Euler circuit'], a:0,
  why:'Two-colouring works precisely when every cycle alternates, which needs even length. Avoiding triangles is not enough — a 5-cycle has none and is still not bipartite.' },

{ id:'r-gr-11', unit:'graph', d:'medium', t:'input',
  q:'What is the chromatic number of a cycle with 7 vertices?', a:['3'], hint:'a number',
  why:'Odd cycles need 3: alternating two colours around the loop fails where the ends meet.' },

{ id:'r-gr-12', unit:'graph', d:'easy', t:'mc',
  q:'In a simple graph on n vertices, the largest possible degree is:',
  opts:['<code>n − 1</code>','<code>n</code>','<code>2n</code>','unbounded'], a:0,
  why:'No loops and no repeated edges, so a vertex can reach each of the other <code>n−1</code> vertices at most once.' },

{ id:'r-gr-13', unit:'graph', d:'hard', t:'mc',
  q:'Which pair of graphs are the obstructions to planarity in Kuratowski\'s theorem?',
  opts:['<code>K₅</code> and <code>K₃,₃</code>','<code>K₄</code> and <code>K₂,₃</code>','<code>K₆</code> and <code>K₄,₄</code>','trees and cycles'], a:0,
  why:'A graph is planar exactly when it has no subdivision of <code>K₅</code> or <code>K₃,₃</code>. Both just exceed the edge bounds that planarity allows.' },

{ id:'r-gr-14', unit:'graph', d:'medium', t:'input',
  q:'A graph has 6 vertices, each of degree 3. How many edges?', a:['9'], hint:'a number',
  why:'Degree sum <code>6·3 = 18</code>, and <code>|E| = 18/2 = 9</code>.' },

{ id:'r-gr-15', unit:'graph', d:'medium', t:'mc',
  q:'Adding any new edge to a tree:',
  opts:['creates exactly one cycle','keeps it a tree','disconnects it','doubles the number of leaves'], a:0,
  why:'The two endpoints already have a unique path between them; the new edge closes it into a cycle, and there is only one such path to close.' },

{ id:'r-gr-16', unit:'graph', d:'hard', t:'input',
  q:'How many edges does the complete bipartite graph <code>K₅,₇</code> have?', a:['35'], hint:'a number',
  why:'Every vertex on one side joins every vertex on the other: <code>5 · 7 = 35</code>.' },

{ id:'r-gr-17', unit:'graph', d:'medium', t:'mc',
  q:'The difference between an Euler path and a Hamilton path is:',
  opts:['Euler uses every edge once; Hamilton visits every vertex once','They are the same','Euler needs a connected graph and Hamilton does not','Hamilton needs even degrees'], a:0,
  why:'Euler has a clean degree criterion; deciding Hamilton is NP-complete. Mixing the two up is the classic exam error.' },

{ id:'r-gr-18', unit:'graph', d:'medium', t:'input',
  q:'What is the fewest leaves a tree with 10 vertices can have?', a:['2'], hint:'a number',
  why:'Two — achieved by a path. Any tree with at least two vertices has at least two leaves, since the ends of a longest path cannot branch further.' },

{ id:'r-gr-19', unit:'graph', d:'hard', t:'mc',
  q:"Dirac's theorem gives a sufficient condition for a Hamilton circuit. What is it?",
  opts:['<code>n ≥ 3</code> and every vertex has degree at least <code>n/2</code>','the graph is planar','every degree is even','the graph is bipartite'], a:0,
  why:'Enough edges everywhere forces a Hamilton circuit. It is only sufficient — plenty of sparse graphs are Hamiltonian, a long cycle being the obvious one.' },

{ id:'r-gr-20', unit:'graph', d:'medium', t:'input',
  q:'A forest has 10 vertices and 7 edges. How many connected components?', a:['3'], hint:'a number',
  why:'Each component is a tree with one fewer edge than vertices, so components <code>= 10 − 7 = 3</code>.' },

/* ------------------ Week 8 · Recurrences & algorithms (more) ------------------ */
{ id:'r-alg-6', unit:'alg', d:'easy', t:'mc',
  q:'<code>O(1)</code> means the running time:',
  opts:['is bounded by a constant, whatever the input size','is exactly one operation','grows slowly','is unmeasurable'], a:0,
  why:'A hash lookup averaging 300 operations is still <code>O(1)</code> — what matters is that the bound does not grow with n.' },

{ id:'r-alg-7', unit:'alg', d:'medium', t:'input',
  q:'<code>a(0) = 2</code>, <code>a(n) = a(n−1) + 3</code>. What is <code>a(10)</code>?', a:['32'], hint:'a number',
  why:'Arithmetic: <code>a(n) = 2 + 3n</code>, so <code>a(10) = 32</code>.' },

{ id:'r-alg-8', unit:'alg', d:'medium', t:'mc',
  q:'<code>T(n) = T(n−1) + n</code> solves to:',
  opts:['<code>Θ(n²)</code>','<code>Θ(n)</code>','<code>Θ(n log n)</code>','<code>Θ(2ⁿ)</code>'], a:0,
  why:'Unrolling gives <code>n + (n−1) + … + 1 = n(n+1)/2</code>. This is selection sort\'s comparison count.' },

{ id:'r-alg-9', unit:'alg', d:'hard', t:'input',
  q:'Binary search on a sorted list of 1000 items — how many comparisons in the worst case?',
  a:['10'], hint:'a number',
  why:'You need <code>⌈log₂(1001)⌉ = 10</code>, since <code>2⁹ = 512</code> is too few and <code>2¹⁰ = 1024</code> is enough.' },

{ id:'r-alg-10', unit:'alg', d:'medium', t:'mc',
  q:'Which grows faster, <code>3ⁿ</code> or <code>n³</code>?',
  opts:['<code>3ⁿ</code>','<code>n³</code>','They grow at the same rate','It depends on n'], a:0,
  why:'Exponential always beats polynomial eventually. <code>n³</code> leads early — at n = 3 they are equal — but <code>3ⁿ</code> pulls away and never looks back.' },

{ id:'r-alg-11', unit:'alg', d:'medium', t:'input',
  q:'<code>2ⁿ = 1,048,576</code>. What is n?', a:['20'], hint:'a number',
  why:'<code>2²⁰ = 1,048,576</code> — worth memorising, since it is also 1 MiB in bytes.' },

{ id:'r-alg-12', unit:'alg', d:'hard', t:'mc',
  q:'<code>T(n) = 4T(n/2) + n²</code> solves to:',
  opts:['<code>Θ(n² log n)</code>','<code>Θ(n²)</code>','<code>Θ(n³)</code>','<code>Θ(n log n)</code>'], a:0,
  why:'Master theorem case 2: <code>n^log₂4 = n²</code> matches the <code>n²</code> done per level, so every level costs the same and there are <code>log n</code> of them.' },

{ id:'r-alg-13', unit:'alg', d:'easy', t:'mc',
  q:'Breadth-first search on a graph runs in:',
  opts:['<code>Θ(V + E)</code> — every vertex and edge once','<code>Θ(V²)</code> always','<code>Θ(E log V)</code>','<code>Θ(V!)</code>'], a:0,
  why:'Each vertex is enqueued once and each edge examined once, so the cost tracks the size of the graph itself.' },

{ id:'r-alg-14', unit:'alg', d:'medium', t:'input',
  q:'<code>a(1) = 1</code>, <code>a(n) = a(n/2) + 1</code>. What is <code>a(64)</code>?', a:['7'], hint:'a number',
  why:'Halving 64 down to 1 takes 6 steps, each adding 1 to the base value of 1: <code>a(64) = 7 = log₂64 + 1</code>.' },

{ id:'r-alg-15', unit:'alg', d:'medium', t:'mc',
  q:'Which sorting algorithm runs in <code>Θ(n)</code> on an already-sorted list?',
  opts:['Insertion sort','Merge sort','Heap sort','Selection sort'], a:0,
  why:'Insertion sort makes one comparison per element and shifts nothing. Merge and heap sort do their full <code>n log n</code> work regardless, and selection sort always scans the remainder.' },

{ id:'r-alg-16', unit:'alg', d:'hard', t:'input',
  q:'<code>a(0) = 0</code>, <code>a(n) = a(n−1) + 2n − 1</code>. What is <code>a(5)</code>?', a:['25'], hint:'a number',
  why:'You are adding consecutive odd numbers, so <code>a(n) = n²</code> and <code>a(5) = 25</code>.' },

{ id:'r-alg-17', unit:'alg', d:'medium', t:'mc',
  q:'<b>Amortised</b> <code>O(1)</code> means:',
  opts:['any long sequence of operations averages constant time each','every single operation is constant time','it is constant on average random input','it is constant in the best case'], a:0,
  why:'A dynamic array\'s occasional doubling costs <code>Θ(n)</code>, but it happens rarely enough that a run of n appends costs <code>Θ(n)</code> overall. That is a worst-case guarantee about the sequence, not a probabilistic one.' },

{ id:'r-alg-18', unit:'alg', d:'medium', t:'input',
  q:'How many nodes does a complete binary tree of height 3 have? (root at height 0)', a:['15'], hint:'a number',
  why:'<code>1 + 2 + 4 + 8 = 15 = 2⁴ − 1</code>.' },

{ id:'r-alg-19', unit:'alg', d:'hard', t:'mc',
  q:'A recursive function that recurses to depth n uses how much stack space?',
  opts:['<code>Θ(n)</code> — one frame per level','<code>Θ(1)</code>','<code>Θ(log n)</code>','<code>Θ(n²)</code>'], a:0,
  why:'Each pending call keeps a frame. This is why deep recursion overflows, and why tail-call elimination matters where it exists.' },

{ id:'r-alg-20', unit:'alg', d:'easy', t:'input',
  q:'Merge sort on 1024 items — how many levels of recursion?', a:['10'], hint:'a number',
  why:'<code>log₂1024 = 10</code> halvings to reach single items. Each level does <code>Θ(n)</code> merging, which is where <code>n log n</code> comes from.' },

/* ---------------------- Week 9 · Automata (more) ---------------------- */
{ id:'r-auto-6', unit:'auto', d:'easy', t:'input',
  q:'Over <code>Σ = {0,1}</code>, how many strings have length 2 or less?', a:['7'], hint:'a number',
  why:'<code>1 + 2 + 4 = 7</code> — counting <code>ε</code>, which is easy to forget.' },

{ id:'r-auto-7', unit:'auto', d:'medium', t:'mc',
  q:'The regular languages are closed under complement. The construction is:',
  opts:['swap accepting and non-accepting states of a <b>complete DFA</b>','swap them on any NFA','reverse all transitions','delete the start state'], a:0,
  why:'It must be a DFA and it must be total. On an NFA, swapping breaks it — a string can have both an accepting and a rejecting path.' },

{ id:'r-auto-8', unit:'auto', d:'medium', t:'multi',
  q:'The regular languages are closed under which of these?',
  opts:['union','intersection','concatenation','taking an arbitrary subset'], a:[0,1,2],
  why:'Subsets are wildly not closed: <code>{0ⁿ1ⁿ}</code> is a subset of the regular language <code>0*1*</code> and is not regular.' },

{ id:'r-auto-9', unit:'auto', d:'hard', t:'input',
  q:'How many states does the minimal DFA for "an even number of a and an even number of b" over <code>{a,b}</code> have?',
  a:['4'], hint:'a number',
  why:'One state per parity pair: (even,even), (even,odd), (odd,even), (odd,odd). All four are distinguishable, and only the first accepts.' },

{ id:'r-auto-10', unit:'auto', d:'medium', t:'mc',
  q:'Converting an ε-NFA to a DFA:',
  opts:['preserves the language exactly','may change the language','is impossible','only works without ε-moves'], a:0,
  why:'The subset construction takes ε-closures at each step. NFAs, ε-NFAs and DFAs all recognise exactly the regular languages — they differ only in size.' },

{ id:'r-auto-11', unit:'auto', d:'medium', t:'input',
  q:'How many states does the minimal DFA for "contains <code>ab</code> as a substring" have?', a:['3'], hint:'a number',
  why:'Three: nothing yet, just saw an a, and found it — the last being an accepting sink you can never leave.' },

{ id:'r-auto-12', unit:'auto', d:'easy', t:'mc',
  q:'<code>(a|b)*</code> denotes:',
  opts:['every string over <code>{a,b}</code>, including <code>ε</code>','only alternating strings','only non-empty strings','only strings of even length'], a:0,
  why:'Each repetition contributes one symbol of either kind, and zero repetitions gives <code>ε</code>.' },

{ id:'r-auto-13', unit:'auto', d:'hard', t:'mc',
  q:'Is <code>{ww : w ∈ Σ*}</code> regular?',
  opts:['No — a finite machine cannot remember an unbounded first half','Yes','Only over a one-symbol alphabet','Only for finite w'], a:0,
  why:'The pumping lemma kills it. Over a single-symbol alphabet it collapses to even-length strings, which <i>is</i> regular — the general case is not.' },

{ id:'r-auto-14', unit:'auto', d:'medium', t:'mc',
  q:'Which regular expression describes binary strings ending in <code>01</code>?',
  opts:['<code>(0|1)*01</code>','<code>01(0|1)*</code>','<code>(01)*</code>','<code>0*1*01</code>'], a:0,
  why:'Anything at all, then the fixed suffix. The second option pins the <i>prefix</i> instead.' },

{ id:'r-auto-15', unit:'auto', d:'medium', t:'input',
  q:'A DFA has 5 states over an alphabet of 3 symbols. How many transitions does <code>δ</code> define?',
  a:['15'], hint:'a number',
  why:'<code>5 × 3 = 15</code> — a DFA\'s transition function is total, so none may be left out.' },

{ id:'r-auto-16', unit:'auto', d:'medium', t:'mc',
  q:'The pumping lemma can be used to:',
  opts:['prove a language is <b>not</b> regular','prove a language is regular','minimise a DFA','convert an NFA to a DFA'], a:0,
  why:'It states a property every regular language has, so failing it proves non-regularity. Passing it proves nothing — the condition is necessary, not sufficient.' },

{ id:'r-auto-17', unit:'auto', d:'easy', t:'input',
  q:'How many strings of length exactly 3 are there over <code>{0,1}</code>?', a:['8','2^3'], hint:'a number',
  why:'<code>2³ = 8</code>.' },

{ id:'r-auto-18', unit:'auto', d:'medium', t:'mc',
  q:'Is "strings over <code>{a,b}</code> of even length" regular?',
  opts:['Yes — two states tracking parity','No — it requires counting','Only for strings of a','Only for finite languages'], a:0,
  why:'Parity is one bit of memory, and one bit fits in a finite machine. Compare "equally many a and b", which needs an unbounded counter and is not regular.' },

{ id:'r-auto-19', unit:'auto', d:'hard', t:'input',
  q:'How many states does the minimal DFA for "binary strings whose value is divisible by 4" have? (reading most significant bit first)',
  a:['3'], hint:'a number',
  why:'Track the value mod 4 with <code>v → 2v + b</code>. States 1 and 3 have identical futures and neither accepts, so they merge, leaving {0}, {2} and {1,3}.' },

{ id:'r-auto-20', unit:'auto', d:'medium', t:'mc',
  q:'In a regular expression, which binds most tightly?',
  opts:['Kleene star','concatenation','union','they are equal'], a:0,
  why:'Star, then concatenation, then union — so <code>ab*|c</code> means <code>(a(b*))|c</code>.' },

/* ---------------- Week 10 · Specification & refinement (more) ---------------- */
{ id:'r-spec-6', unit:'spec', d:'easy', t:'mc',
  q:'<code>wp(skip, Q)</code> is:',
  opts:['<code>Q</code>','<code>true</code>','<code>false</code>','undefined'], a:0,
  why:'Doing nothing changes nothing, so whatever must hold after must already hold before.' },

{ id:'r-spec-7', unit:'spec', d:'medium', t:'mc',
  q:'<code>wp(x := x + 3, x &gt; 10)</code> is:',
  opts:['<code>x &gt; 7</code>','<code>x &gt; 10</code>','<code>x &gt; 13</code>','<code>x &lt; 7</code>'], a:0,
  why:'Substitute: <code>x + 3 &gt; 10</code>, which is <code>x &gt; 7</code>. Backwards reasoning subtracts where forward reasoning would add.' },

{ id:'r-spec-8', unit:'spec', d:'medium', t:'mc',
  q:'Is <code>{x = 5} x := x + 1 {x = 6}</code> valid?',
  opts:['Yes — <code>wp</code> gives <code>x = 5</code>, which the precondition supplies','No','Only if x is a natural number','Only for total correctness'], a:0,
  why:'<code>(x = 6)[x\\x+1]</code> is <code>x + 1 = 6</code>, i.e. <code>x = 5</code>, and the precondition is exactly that.' },

{ id:'r-spec-9', unit:'spec', d:'hard', t:'mc',
  q:'<code>wp(x := x − 1 ; y := x * x, y = 4)</code> is:',
  opts:['<code>x = 3 ∨ x = −1</code>','<code>x = 2 ∨ x = −2</code>','<code>x = 5</code>','<code>x = 4</code>'], a:0,
  why:'Innermost last: <code>wp(y := x*x, y = 4)</code> is <code>x² = 4</code>. Then <code>wp(x := x−1, x² = 4)</code> is <code>(x−1)² = 4</code>, so <code>x = 3</code> or <code>x = −1</code>.' },

{ id:'r-spec-10', unit:'spec', d:'medium', t:'mc',
  q:'In <code>w : [pre, post]</code>, variables <b>outside</b> the frame w:',
  opts:['must be left unchanged','may change freely','must be initialised','are undefined'], a:0,
  why:'The frame is a promise about what the program will not touch. That is why widening it weakens the specification.' },

{ id:'r-spec-11', unit:'spec', d:'medium', t:'mc',
  q:'Refinement <code>⊑</code> is:',
  opts:['reflexive and transitive, so steps can be chained','symmetric','an equivalence relation','antisymmetric only'], a:0,
  why:'Transitivity is what lets you go from specification to code in many small, individually checkable steps. It is not symmetric — code does not refine to its specification.' },

{ id:'r-spec-12', unit:'spec', d:'hard', t:'mc',
  q:'Which of these is <b>not</b> a valid refinement law?',
  opts:['Strengthen the precondition','Weaken the precondition','Strengthen the postcondition','Introduce a local variable'], a:0,
  why:'Demanding more of the caller makes the program less useful, which is the opposite of refinement. You may only ever assume less and promise more.' },

{ id:'r-spec-13', unit:'spec', d:'medium', t:'mc',
  q:'<code>abort</code> (the specification with precondition <code>false</code>) is refined by:',
  opts:['every program — it promises nothing','no program','only skip','only itself'], a:0,
  why:'With an unsatisfiable precondition there is no obligation to discharge, so anything is a legal implementation. It sits at the bottom of the refinement ordering; <code>magic</code> sits at the top.' },

{ id:'r-spec-14', unit:'spec', d:'medium', t:'input',
  q:'For <code>while x &gt; 0 do x := x − 2</code>, write a suitable variant.',
  a:['x','the value of x'], hint:'an expression',
  why:'x itself drops by 2 each pass and is bounded below by 0 while the guard holds. A variant need only strictly decrease — not by exactly one.' },

{ id:'r-spec-15', unit:'spec', d:'easy', t:'mc',
  q:'Total correctness is:',
  opts:['partial correctness plus termination','the same as partial correctness','weaker than partial correctness','only about termination'], a:0,
  why:'Partial correctness says "if it stops, the answer is right". A program that loops forever is partially correct for every postcondition, which is why the refinement calculus insists on the total version.' },

{ id:'r-spec-16', unit:'spec', d:'medium', t:'mc',
  q:'Under total correctness, <code>{P} S {false}</code> says:',
  opts:['S never terminates when started in a state satisfying P','S always terminates','P is false','S is skip'], a:0,
  why:'No final state can satisfy <code>false</code>, so if S is to be totally correct it must never reach one — it has to diverge.' },

{ id:'r-spec-17', unit:'spec', d:'hard', t:'mc',
  q:'<code>wp(if b then S₁ else S₂, Q)</code> is:',
  opts:['<code>(b ⇒ wp(S₁, Q)) ∧ (¬b ⇒ wp(S₂, Q))</code>','<code>wp(S₁, Q) ∨ wp(S₂, Q)</code>','<code>b ∧ wp(S₁, Q)</code>','<code>wp(S₁, wp(S₂, Q))</code>'], a:0,
  why:'You do not know which branch runs, so both must be prepared to deliver Q on the states that reach them. The last option is sequential composition.' },

{ id:'r-spec-18', unit:'spec', d:'medium', t:'mc',
  q:'As you refine a specification towards code, non-determinism:',
  opts:['can only decrease','can only increase','stays the same','is irrelevant'], a:0,
  why:'Refinement resolves choices the specification left open. Code, the endpoint, is fully determined — which is why you cannot refine code back into a specification.' },

{ id:'r-spec-19', unit:'spec', d:'medium', t:'input',
  q:'<code>i := 0; while i ≠ n do i := i + 1</code>, with <code>n ≥ 0</code>. Write the variant.',
  a:['n-i','n - i','n − i'], hint:'an expression',
  why:'<code>n − i</code> starts at n, falls by one per iteration, and reaches 0 exactly when the guard fails.' },

{ id:'r-spec-20', unit:'spec', d:'hard', t:'mc',
  q:'What proof obligation does the assignment law raise for <code>x : [x &gt; 0, x′ = x + 1] ⊑ x := x + 1</code>?',
  opts:['<code>x &gt; 0 ⇒ (x + 1 = x + 1)</code>, which is trivially true','<code>x &gt; 0 ⇒ x = x + 1</code>, which is false','<code>x + 1 &gt; 0</code>','none — assignment always refines'], a:0,
  why:'Substitute the assigned expression for the primed variable in the postcondition, then check it follows from the precondition. Here the substitution makes it an identity.' },

];

module.exports = { BANK, POINTS };
