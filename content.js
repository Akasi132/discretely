/* Discretely — curriculum.
   Exercise kinds:
     mc     multiple choice        {opts, a:index}
     multi  select all that apply  {opts, a:[indices]}
     input  type the answer        {a:[accepted strings], hint}
     truth  fill a truth-table col {cols, rows, a:[T/F per row]}
     build  tap tokens in order    {bank, a:[tokens in order], ordered?}
     match  pair the columns       {pairs:[[left,right],...]}
   Every exercise carries `why` — shown after answering, right or wrong. */

const CURRICULUM = [
{
  id:'logic', title:'Week 1 &middot; Logic & <em>propositions</em>',
  tagline:'Statements that are true or false, and the five connectives that glue them together.',
  lessons:[
  {
    id:'log1', title:'Propositions & connectives',
    teach:{h:'A proposition has a truth value',
      body:['A <b>proposition</b> is a sentence that is definitely true or definitely false — never both, never neither. "7 is prime" is one. "Close the door" is not.',
            'Five connectives build every compound statement:'],
      list:['<code>¬p</code> — not p (negation)','<code>p ∧ q</code> — p and q (conjunction)','<code>p ∨ q</code> — p or q, inclusive (disjunction)','<code>p → q</code> — if p then q (implication)','<code>p ↔ q</code> — p if and only if q (biconditional)']},
    ex:[
      {t:'multi', q:'Which of these are propositions?', opts:['<code>5 + 5 = 11</code>','What time is it?','Every even number &gt; 2 is a sum of two primes','<code>x + 1 = 4</code>','San José is in California'], a:[0,2,4],
       why:'A proposition needs a definite truth value. "5+5=11" is false — still a proposition. Goldbach\'s conjecture is unproven but it is still either true or false. "x+1=4" has a free variable, so it is a <i>predicate</i>, not a proposition, and a question has no truth value at all.'},
      {t:'mc', q:'p = "it is raining", q = "the game is canceled". Translate <code>¬p ∧ q</code>.',
       opts:['It is not raining and the game is canceled','It is not raining or the game is canceled','If it is not raining the game is canceled','It is raining and the game is not canceled'], a:0,
       why:'<code>¬</code> binds tighter than <code>∧</code>, so <code>¬p ∧ q</code> reads "(not p) and q".'},
      {t:'mc', q:'Which connective is <i>inclusive</i> — true when both parts are true?', opts:['<code>∨</code>','<code>⊕</code> (xor)','<code>→</code>','<code>↔</code>'], a:0,
       why:'Mathematical "or" is inclusive: <code>p ∨ q</code> is true when p, when q, or when both. Exclusive or, <code>⊕</code>, is the one that fails when both hold.'},
      {t:'build', q:'Build "if the code compiles and the tests pass, then we ship."  p = compiles, q = tests pass, r = we ship.',
       bank:['(','p','∧','q',')','→','r','∨','¬'], a:['(','p','∧','q',')','→','r'],
       why:'The hypothesis is the conjunction <code>p ∧ q</code>; parenthesize it because <code>→</code> has the lowest precedence and would otherwise grab only <code>q</code>.'},
      {t:'mc', q:'Precedence from tightest to loosest is:', opts:['<code>¬ , ∧ , ∨ , → , ↔</code>','<code>∧ , ∨ , ¬ , → , ↔</code>','<code>→ , ↔ , ¬ , ∧ , ∨</code>','<code>¬ , ∨ , ∧ , ↔ , →</code>'], a:0,
       why:'Negation first, then and, then or, then implication, then biconditional. So <code>¬p ∨ q ∧ r</code> means <code>(¬p) ∨ (q ∧ r)</code>.'},
      {t:'input', q:'How many rows does a truth table for a compound proposition with 4 distinct variables have?', a:['16'], hint:'a number',
       why:'Each variable is independently T or F, so n variables give <code>2ⁿ</code> rows. 2⁴ = 16.'}
    ]
  },
  {
    id:'log2', title:'Truth tables',
    teach:{h:'Every connective is a lookup table',
      body:['A truth table lists every combination of inputs and the resulting truth value. Memorize the two that trip people up:'],
      list:['<code>p ∨ q</code> is false <b>only</b> when both are false.','<code>p → q</code> is false <b>only</b> when p is true and q is false. A false hypothesis makes the whole implication vacuously true.']},
    ex:[
      {t:'truth', q:'Fill the column for <code>p → q</code>.', cols:['p','q','p → q'], rows:[['T','T'],['T','F'],['F','T'],['F','F']], a:['T','F','T','T'],
       why:'An implication only breaks when a true hypothesis leads to a false conclusion. Rows 3 and 4 have a false p, so the promise was never tested — those are <i>vacuously true</i>.'},
      {t:'truth', q:'Fill the column for <code>p ↔ q</code>.', cols:['p','q','p ↔ q'], rows:[['T','T'],['T','F'],['F','T'],['F','F']], a:['T','F','F','T'],
       why:'A biconditional is true exactly when the two sides <i>match</i>. It is equivalent to <code>(p → q) ∧ (q → p)</code>.'},
      {t:'truth', q:'Fill the column for <code>¬p ∨ q</code>.', cols:['p','q','¬p ∨ q'], rows:[['T','T'],['T','F'],['F','T'],['F','F']], a:['T','F','T','T'],
       why:'Identical to the <code>p → q</code> column — that is no accident. <code>p → q ≡ ¬p ∨ q</code> is the single most used rewrite in all of logic.'},
      {t:'mc', q:'A compound proposition true in <i>every</i> row is called a:', opts:['tautology','contradiction','contingency','predicate'], a:0,
       why:'All-true is a tautology (e.g. <code>p ∨ ¬p</code>), all-false is a contradiction (<code>p ∧ ¬p</code>), and a mix is a contingency.'},
      {t:'mc', q:'Which is a contradiction?', opts:['<code>p ∧ ¬p</code>','<code>p ∨ ¬p</code>','<code>p → p</code>','<code>p ↔ p</code>'], a:0,
       why:'Nothing can be both true and false, so <code>p ∧ ¬p</code> is false in every row. The other three are tautologies.'},
      {t:'input', q:'In how many of the 4 rows is <code>p ⊕ q</code> (exclusive or) true?', a:['2'], hint:'a number',
       why:'Xor is true exactly when the inputs differ: TF and FT. That is 2 of the 4 rows.'}
    ]
  },
  {
    id:'log3', title:'Converse, inverse, contrapositive',
    teach:{h:'Only one of the three is equivalent',
      body:['Start from <code>p → q</code> ("if p then q"). Three statements live nearby:'],
      list:['<b>Converse</b> <code>q → p</code> — swap. <i>Not</i> equivalent.','<b>Inverse</b> <code>¬p → ¬q</code> — negate both. <i>Not</i> equivalent.','<b>Contrapositive</b> <code>¬q → ¬p</code> — swap <i>and</i> negate. <b>Equivalent.</b>','And notice: the converse and the inverse are contrapositives of each other, so they are equivalent to each other.']},
    ex:[
      {t:'mc', q:'Contrapositive of "if <code>n</code> is odd then <code>n²</code> is odd":',
       opts:['If <code>n²</code> is even then <code>n</code> is even','If <code>n²</code> is odd then <code>n</code> is odd','If <code>n</code> is even then <code>n²</code> is even','If <code>n</code> is not odd then <code>n²</code> is odd'], a:0,
       why:'Swap and negate. "not odd" is "even" for integers, so <code>¬q → ¬p</code> becomes "n² even → n even".'},
      {t:'mc', q:'Converse of <code>p → q</code>:', opts:['<code>q → p</code>','<code>¬p → ¬q</code>','<code>¬q → ¬p</code>','<code>p ∧ ¬q</code>'], a:0,
       why:'The converse just swaps the two sides. It carries no logical guarantee from the original.'},
      {t:'match', q:'Match each name to its form (original: <code>p → q</code>).',
       pairs:[['Converse','<code>q → p</code>'],['Inverse','<code>¬p → ¬q</code>'],['Contrapositive','<code>¬q → ¬p</code>'],['Negation','<code>p ∧ ¬q</code>']],
       why:'The negation of an implication is <b>not</b> another implication — <code>¬(p → q) ≡ p ∧ ¬q</code>. To deny a promise you show the hypothesis held and the conclusion failed.'},
      {t:'mc', q:'"If it is a square then it is a rectangle" is true. What follows?',
       opts:['If it is not a rectangle then it is not a square','If it is a rectangle then it is a square','If it is not a square then it is not a rectangle','Nothing follows'], a:0,
       why:'Only the contrapositive is guaranteed. The converse fails immediately: a 2×3 rectangle is not a square.'},
      {t:'multi', q:'Which pairs are logically equivalent?',
       opts:['<code>p → q</code> and <code>¬q → ¬p</code>','<code>p → q</code> and <code>q → p</code>','<code>q → p</code> and <code>¬p → ¬q</code>','<code>p → q</code> and <code>¬p ∨ q</code>'], a:[0,2,3],
       why:'Statement and contrapositive always match — that covers the first and third (the inverse is the contrapositive of the converse). The fourth is the implication rewrite. Only statement-and-converse is a genuine mismatch.'},
      {t:'build', q:'Build the negation of <code>p → q</code>.', bank:['p','∧','¬','q','→','∨'], a:['p','∧','¬','q'],
       why:'<code>¬(p → q) ≡ p ∧ ¬q</code>. Useful in proof by contradiction: assume the hypothesis <i>and</i> the failure of the conclusion.'}
    ]
  },
  {
    id:'log4', title:'Equivalences & De Morgan',
    teach:{h:'Rewriting without changing meaning',
      body:['<code>≡</code> means the two forms have identical truth tables. The laws you will use daily:'],
      list:['<b>De Morgan</b>: <code>¬(p ∧ q) ≡ ¬p ∨ ¬q</code> and <code>¬(p ∨ q) ≡ ¬p ∧ ¬q</code> — push the negation in, flip the connective.','<b>Implication</b>: <code>p → q ≡ ¬p ∨ q</code>','<b>Distributive</b>: <code>p ∧ (q ∨ r) ≡ (p ∧ q) ∨ (p ∧ r)</code>','<b>Double negation</b>: <code>¬¬p ≡ p</code>','<b>Absorption</b>: <code>p ∨ (p ∧ q) ≡ p</code>']},
    ex:[
      {t:'mc', q:'<code>¬(p ∨ q)</code> is equivalent to:', opts:['<code>¬p ∧ ¬q</code>','<code>¬p ∨ ¬q</code>','<code>p ∧ q</code>','<code>¬p → q</code>'], a:0,
       why:'De Morgan. To deny "p or q" you must deny both — the connective flips as the negation moves inward.'},
      {t:'mc', q:'Negate "the number is even <b>and</b> greater than 10".',
       opts:['It is odd or at most 10','It is odd and at most 10','It is odd or greater than 10','It is even or at most 10'], a:0,
       why:'De Morgan again: <code>¬(A ∧ B) ≡ ¬A ∨ ¬B</code>. The "and" becomes "or" and each half flips. "not greater than 10" means ≤ 10.'},
      {t:'build', q:'Rewrite <code>¬(p → q)</code> using only <code>¬ , ∧ , ∨</code>.', bank:['p','∧','¬','q','∨','→'], a:['p','∧','¬','q'],
       why:'First <code>p → q ≡ ¬p ∨ q</code>, then negate with De Morgan: <code>¬(¬p ∨ q) ≡ p ∧ ¬q</code>.'},
      {t:'mc', q:'Simplify <code>p ∨ (p ∧ q)</code>.', opts:['<code>p</code>','<code>q</code>','<code>p ∧ q</code>','<code>p ∨ q</code>'], a:0,
       why:'Absorption. If p is true the first half already carries it; if p is false both halves fail. Either way the value is exactly p.'},
      {t:'match', q:'Match each law to its statement.',
       pairs:[['De Morgan','<code>¬(p ∧ q) ≡ ¬p ∨ ¬q</code>'],['Implication','<code>p → q ≡ ¬p ∨ q</code>'],['Distributive','<code>p ∨ (q ∧ r) ≡ (p ∨ q) ∧ (p ∨ r)</code>'],['Idempotent','<code>p ∨ p ≡ p</code>']],
       why:'These four plus double negation and absorption will simplify almost any expression you meet in this course.'},
      {t:'truth', q:'Fill the column for <code>¬p ∧ ¬q</code> and compare it to <code>¬(p ∨ q)</code>.',
       cols:['p','q','¬p ∧ ¬q'], rows:[['T','T'],['T','F'],['F','T'],['F','F']], a:['F','F','F','T'],
       why:'True only in the bottom row — exactly where <code>p ∨ q</code> is false. That matching column <i>is</i> the proof of De Morgan\'s law.'}
    ]
  }]
},
{
  id:'sets', title:'Week 3 &middot; Sets & <em>operations</em>',
  tagline:'Unordered collections, the operations on them, and the identities that follow from logic.',
  lessons:[
  {
    id:'set1', title:'Sets, membership, subsets',
    teach:{h:'A set is a collection with no order and no repeats',
      body:['<code>{1,2,3}</code>, <code>{3,2,1}</code> and <code>{1,1,2,3}</code> are all the same set. Two symbols do different jobs:'],
      list:['<code>∈</code> — membership, an <i>element</i> is in a set. <code>2 ∈ {1,2,3}</code>','<code>⊆</code> — subset, every element of one set is in another. <code>{1,2} ⊆ {1,2,3}</code>','<code>A ⊂ B</code> — proper subset: <code>A ⊆ B</code> and <code>A ≠ B</code>','<code>∅</code> is a subset of <b>every</b> set, and <code>|∅| = 0</code>.','<code>|A|</code> is the cardinality — how many elements A has.']},
    ex:[
      {t:'input', q:'What is <code>|{1, 2, 2, 3, 3, 3}|</code>?', a:['3'], hint:'a number',
       why:'Sets do not count repeats. The set is just <code>{1,2,3}</code>, so its cardinality is 3.'},
      {t:'multi', q:'Let <code>A = {1, 2, {3}}</code>. Which are true?',
       opts:['<code>{3} ∈ A</code>','<code>3 ∈ A</code>','<code>{1,2} ⊆ A</code>','<code>|A| = 3</code>','<code>∅ ⊆ A</code>'], a:[0,2,3,4],
       why:'The set <code>{3}</code> is an <i>element</i> of A, but the bare number 3 is not. A has three elements: 1, 2 and the set {3}. And the empty set is a subset of everything.'},
      {t:'mc', q:'How many elements does <code>{∅}</code> have?', opts:['1','0','2','undefined'], a:0,
       why:'<code>{∅}</code> is a box containing an empty box. The outer set has one element — the empty set. <code>∅</code> itself has zero.'},
      {t:'mc', q:'Which pair of sets is equal?', opts:['<code>{x : x² = 4}</code> and <code>{-2, 2}</code>','<code>{1,2}</code> and <code>{{1,2}}</code>','<code>∅</code> and <code>{∅}</code>','<code>{1,2,3}</code> and <code>{1,2}</code>'], a:0,
       why:'Set-builder notation just describes membership. The solutions of <code>x² = 4</code> are exactly −2 and 2.'},
      {t:'match', q:'Match notation to meaning.',
       pairs:[['<code>a ∈ A</code>','a is an element of A'],['<code>A ⊆ B</code>','every element of A is in B'],['<code>|A|</code>','the number of elements in A'],['<code>A ⊂ B</code>','A ⊆ B and A ≠ B']],
       why:'Mixing up <code>∈</code> and <code>⊆</code> is the single most common set-theory error. Elements go on the left of <code>∈</code>; sets go on both sides of <code>⊆</code>.'},
      {t:'mc', q:'<code>A ⊆ B</code> and <code>B ⊆ A</code> together mean:', opts:['<code>A = B</code>','<code>A ⊂ B</code>','<code>A ∩ B = ∅</code>','nothing in particular'], a:0,
       why:'This is the standard way to prove two sets equal: show each contains the other. You will use it constantly in proofs.'}
    ]
  },
  {
    id:'set2', title:'Union, intersection, difference',
    teach:{h:'Set operations mirror the connectives',
      body:['Each operation is a logical connective in disguise — that is why every set identity has a logic twin.'],
      list:['<code>A ∪ B</code> = {x : x ∈ A <b>∨</b> x ∈ B}','<code>A ∩ B</code> = {x : x ∈ A <b>∧</b> x ∈ B}','<code>A − B</code> = {x : x ∈ A ∧ x ∉ B}','<code>Ā</code> (complement) = {x ∈ U : x ∉ A}','Disjoint means <code>A ∩ B = ∅</code>.']},
    ex:[
      {t:'input', q:'<code>A = {1,2,3,4}</code>, <code>B = {3,4,5}</code>. List <code>A ∩ B</code> — write it like <code>{3,4}</code>.', a:['{3,4}','{3, 4}','{4,3}'], hint:'set notation',
       why:'The intersection keeps only what appears in both: 3 and 4.'},
      {t:'input', q:'Same A and B. List <code>A − B</code>.', a:['{1,2}','{1, 2}','{2,1}'], hint:'set notation',
       why:'Difference strips out anything that also lives in B, leaving 1 and 2. Note <code>B − A = {5}</code> — difference is not symmetric.'},
      {t:'mc', q:'<code>|A ∪ B|</code> equals:', opts:['<code>|A| + |B| − |A ∩ B|</code>','<code>|A| + |B|</code>','<code>|A| · |B|</code>','<code>|A| − |B|</code>'], a:0,
       why:'Inclusion–exclusion. Adding the sizes counts the overlap twice, so you subtract it once. If A and B are disjoint the correction is 0.'},
      {t:'input', q:'<code>|A| = 12</code>, <code>|B| = 9</code>, <code>|A ∩ B| = 4</code>. What is <code>|A ∪ B|</code>?', a:['17'], hint:'a number',
       why:'12 + 9 − 4 = 17.'},
      {t:'mc', q:'<code>A ∪ Ā</code> equals:', opts:['the universe <code>U</code>','<code>∅</code>','<code>A</code>','<code>Ā</code>'], a:0,
       why:'Every element is either in A or outside it — the set twin of the tautology <code>p ∨ ¬p</code>. Likewise <code>A ∩ Ā = ∅</code>.'},
      {t:'multi', q:'Which statements are always true?',
       opts:['<code>A ∩ B ⊆ A</code>','<code>A ⊆ A ∪ B</code>','<code>A ∪ B ⊆ A</code>','<code>A − B ⊆ A</code>'], a:[0,1,3],
       why:'Intersection and difference can only shrink A; union can only grow it. The third is false whenever B has an element A lacks.'}
    ]
  },
  {
    id:'set3', title:'Identities & De Morgan for sets',
    teach:{h:'The same laws, new symbols',
      body:['Every logical equivalence becomes a set identity by swapping <code>∧→∩</code>, <code>∨→∪</code>, <code>¬→</code> complement.'],
      list:['<code>‾(A ∪ B) = Ā ∩ B̄</code>','<code>‾(A ∩ B) = Ā ∪ B̄</code>','<code>A ∩ (B ∪ C) = (A ∩ B) ∪ (A ∩ C)</code>','<code>A − B = A ∩ B̄</code>','To prove a set identity: show mutual subset, or chain known identities.']},
    ex:[
      {t:'mc', q:'<code>‾(A ∩ B)</code> equals:', opts:['<code>Ā ∪ B̄</code>','<code>Ā ∩ B̄</code>','<code>A ∪ B</code>','<code>A − B</code>'], a:0,
       why:'De Morgan for sets. Falling outside "both" means missing at least one — the intersection becomes a union.'},
      {t:'mc', q:'<code>A − B</code> can be rewritten as:', opts:['<code>A ∩ B̄</code>','<code>A ∪ B̄</code>','<code>Ā ∩ B</code>','<code>‾(A ∩ B)</code>'], a:0,
       why:'"In A and not in B" is literally an intersection with the complement. This rewrite makes most difference-proofs mechanical.'},
      {t:'build', q:'Order the steps of a mutual-subset proof that <code>A ∩ B ⊆ A ∪ B</code>.',
       ordered:true, bank:['Let x be an arbitrary element of A ∩ B.','Then x ∈ A and x ∈ B, by definition of intersection.','In particular x ∈ A, so x ∈ A or x ∈ B.','Hence x ∈ A ∪ B, and since x was arbitrary, A ∩ B ⊆ A ∪ B.'],
       a:['Let x be an arbitrary element of A ∩ B.','Then x ∈ A and x ∈ B, by definition of intersection.','In particular x ∈ A, so x ∈ A or x ∈ B.','Hence x ∈ A ∪ B, and since x was arbitrary, A ∩ B ⊆ A ∪ B.'],
       why:'Every subset proof has this shape: take an arbitrary element of the left side, unfold the definitions, land in the right side, conclude.'},
      {t:'mc', q:'<code>A ∪ (A ∩ B)</code> simplifies to:', opts:['<code>A</code>','<code>B</code>','<code>A ∩ B</code>','<code>A ∪ B</code>'], a:0,
       why:'Absorption, the set twin of <code>p ∨ (p ∧ q) ≡ p</code>. Everything in <code>A ∩ B</code> was already in A.'},
      {t:'multi', q:'Which are valid identities?',
       opts:['<code>A ∪ ∅ = A</code>','<code>A ∩ ∅ = ∅</code>','<code>A ∪ U = U</code>','<code>A ∩ U = ∅</code>'], a:[0,1,2],
       why:'<code>∅</code> is the identity for union and the annihilator for intersection; <code>U</code> is the reverse. So <code>A ∩ U = A</code>, not <code>∅</code>.'},
      {t:'input', q:'If <code>A ⊆ B</code>, what is <code>A ∩ B</code>? Write <code>A</code> or <code>B</code>.', a:['a','A'], hint:'A or B',
       why:'Everything in A is already in B, so the overlap is all of A. Symmetrically <code>A ∪ B = B</code>.'}
    ]
  },
  {
    id:'set4', title:'Power sets & products',
    teach:{h:'Sets of sets, and ordered pairs',
      body:['<b>Power set</b> <code>P(A)</code> is the set of <i>all</i> subsets of A, including <code>∅</code> and A itself. If <code>|A| = n</code> then <code>|P(A)| = 2ⁿ</code> — each element is independently in or out.',
            '<b>Cartesian product</b> <code>A × B</code> is the set of ordered pairs <code>(a,b)</code> with <code>a ∈ A, b ∈ B</code>. Order matters here, so <code>A × B ≠ B × A</code> in general, and <code>|A × B| = |A| · |B|</code>.']},
    ex:[
      {t:'input', q:'<code>|A| = 5</code>. What is <code>|P(A)|</code>?', a:['32'], hint:'a number',
       why:'2⁵ = 32. Building a subset means making 5 independent in/out choices.'},
      {t:'mc', q:'<code>P({a, b})</code> is:', opts:['<code>{∅, {a}, {b}, {a,b}}</code>','<code>{{a}, {b}}</code>','<code>{a, b, {a,b}}</code>','<code>{∅, {a,b}}</code>'], a:0,
       why:'All four subsets, and the empty set and the whole set always count. 2² = 4 members.'},
      {t:'input', q:'<code>|A| = 3</code>, <code>|B| = 4</code>. What is <code>|A × B|</code>?', a:['12'], hint:'a number',
       why:'Product rule: 3 choices for the first coordinate times 4 for the second.'},
      {t:'mc', q:'What is <code>|P(∅)|</code>?', opts:['1','0','2','undefined'], a:0,
       why:'2⁰ = 1. The empty set has exactly one subset — itself — so <code>P(∅) = {∅}</code>.'},
      {t:'multi', q:'<code>A = {1,2}</code>, <code>B = {x}</code>. Which pairs are in <code>A × B</code>?',
       opts:['<code>(1,x)</code>','<code>(2,x)</code>','<code>(x,1)</code>','<code>(1,2)</code>'], a:[0,1],
       why:'The first coordinate must come from A and the second from B. <code>(x,1)</code> belongs to <code>B × A</code> instead.'},
      {t:'input', q:'How many subsets of a 6-element set have <i>exactly</i> 2 elements?', a:['15'], hint:'a number',
       why:'<code>C(6,2) = 6·5/2 = 15</code>. Summing <code>C(6,k)</code> over all k gives 2⁶ = 64, the whole power set.'}
    ]
  }]
},
{
  id:'rel', title:'Week 4 &middot; Relations & <em>functions</em>',
  tagline:'Which pairs are related, which maps are reversible, and how equivalence carves a set into pieces.',
  lessons:[
  {
    id:'rel1', title:'Properties of relations',
    teach:{h:'Three properties do most of the work',
      body:['A relation <code>R</code> on a set A is just a subset of <code>A × A</code>. Write <code>aRb</code> when <code>(a,b) ∈ R</code>.'],
      list:['<b>Reflexive</b>: <code>aRa</code> for <i>every</i> a in A.','<b>Symmetric</b>: <code>aRb → bRa</code>.','<b>Antisymmetric</b>: <code>aRb ∧ bRa → a = b</code>.','<b>Transitive</b>: <code>aRb ∧ bRc → aRc</code>.','A single missing pair kills reflexivity; a single bad pair kills the others.']},
    ex:[
      {t:'multi', q:'Which properties does <code>≤</code> on the integers have?',
       opts:['Reflexive','Symmetric','Antisymmetric','Transitive'], a:[0,2,3],
       why:'<code>a ≤ a</code> always (reflexive); <code>a ≤ b</code> and <code>b ≤ a</code> force <code>a = b</code> (antisymmetric); and it chains (transitive). It is not symmetric — <code>3 ≤ 5</code> but not the reverse. That combination makes <code>≤</code> a <b>partial order</b>.'},
      {t:'multi', q:'Which properties does "has the same birthday as" have?',
       opts:['Reflexive','Symmetric','Antisymmetric','Transitive'], a:[0,1,3],
       why:'Reflexive, symmetric and transitive — an <b>equivalence relation</b>. It is not antisymmetric: two different people can share a birthday.'},
      {t:'mc', q:'<code>A = {1,2,3}</code>, <code>R = {(1,1),(2,2),(1,2),(2,1)}</code>. Which fails?',
       opts:['Reflexive','Symmetric','Transitive','Nothing fails'], a:0,
       why:'<code>(3,3)</code> is missing, so R is not reflexive. It is symmetric and transitive on the pairs it does contain.'},
      {t:'mc', q:'Is <code>&lt;</code> on the integers transitive?', opts:['Yes','No — 1 &lt; 2 and 2 &lt; 3 but not 1 &lt; 3','Only for positives','Only for finite sets'], a:0,
       why:'Yes: <code>a &lt; b</code> and <code>b &lt; c</code> give <code>a &lt; c</code>. It is <i>ir</i>reflexive though, since <code>a &lt; a</code> never holds.'},
      {t:'match', q:'Match property to definition.',
       pairs:[['Reflexive','<code>∀a, aRa</code>'],['Symmetric','<code>aRb → bRa</code>'],['Antisymmetric','<code>aRb ∧ bRa → a = b</code>'],['Transitive','<code>aRb ∧ bRc → aRc</code>']],
       why:'Antisymmetric is not "not symmetric" — a relation can be both, e.g. equality, or neither.'},
      {t:'input', q:'How many relations are there on a set with 3 elements?', a:['512','2^9'], hint:'a number',
       why:'A relation is any subset of <code>A × A</code>, which has 9 pairs, so there are 2⁹ = 512 of them.'}
    ]
  },
  {
    id:'rel2', title:'Injective, surjective, bijective',
    teach:{h:'One-to-one, onto, both',
      body:['A function <code>f : A → B</code> sends each element of the domain A to exactly one element of B.'],
      list:['<b>Injective</b> (one-to-one): distinct inputs give distinct outputs. <code>f(x)=f(y) → x=y</code>.','<b>Surjective</b> (onto): every element of B is hit by something.','<b>Bijective</b>: both — a perfect pairing, and exactly the case where <code>f⁻¹</code> exists.','If a bijection exists between finite A and B, then <code>|A| = |B|</code>.']},
    ex:[
      {t:'mc', q:'<code>f : ℝ → ℝ, f(x) = x²</code>. This function is:',
       opts:['Neither injective nor surjective','Injective only','Surjective only','Bijective'], a:0,
       why:'<code>f(2) = f(−2) = 4</code>, so it is not injective; and nothing maps to −1, so it is not surjective onto ℝ. Restricting to <code>f : ℝ≥0 → ℝ≥0</code> would make it bijective.'},
      {t:'mc', q:'<code>f : ℝ → ℝ, f(x) = 3x + 1</code>. This function is:',
       opts:['Bijective','Injective only','Surjective only','Neither'], a:0,
       why:'Every non-constant line is a bijection on ℝ. Its inverse is <code>f⁻¹(y) = (y−1)/3</code>.'},
      {t:'mc', q:'<code>f : A → B</code> with <code>|A| = 5</code> and <code>|B| = 4</code>. What is impossible?',
       opts:['f is injective','f is surjective','f is a function at all','f hits every element of B'], a:0,
       why:'Pigeonhole: 5 inputs into 4 outputs forces a collision, so injectivity is impossible. Surjectivity is still perfectly possible.'},
      {t:'mc', q:'A function has an inverse exactly when it is:', opts:['Bijective','Injective','Surjective','Transitive'], a:0,
       why:'You need injectivity so the inverse is well defined, and surjectivity so it is defined on all of B.'},
      {t:'multi', q:'Which are injective as functions <code>ℤ → ℤ</code>?',
       opts:['<code>f(n) = 2n</code>','<code>f(n) = n + 7</code>','<code>f(n) = n²</code>','<code>f(n) = 5</code>'], a:[0,1],
       why:'Doubling and shifting never collide. Squaring sends <code>n</code> and <code>−n</code> to the same place, and a constant map collapses everything.'},
      {t:'input', q:'How many bijections are there from a 4-element set to itself?', a:['24'], hint:'a number',
       why:'A bijection on a finite set is a permutation, so there are <code>4! = 24</code>.'}
    ]
  },
  {
    id:'rel3', title:'Equivalence & partitions',
    teach:{h:'Equivalence relations slice a set cleanly',
      body:['A relation that is <b>reflexive, symmetric and transitive</b> is an <b>equivalence relation</b>. Its <b>equivalence classes</b> <code>[a] = {x : xRa}</code> partition the set: every element lands in exactly one class, and no two classes overlap.',
            'Congruence mod n is the classic example: <code>a ≡ b (mod n)</code> when <code>n | (a − b)</code>. It carves ℤ into n classes.']},
    ex:[
      {t:'multi', q:'Which are equivalence relations?',
       opts:['"has the same remainder mod 5 as"','"is a sibling of or equal to"','<code>≤</code> on ℤ','"lives in the same city as"'], a:[0,1,3],
       why:'<code>≤</code> fails symmetry, so it is a partial order, not an equivalence. The other three are reflexive, symmetric and transitive.'},
      {t:'input', q:'How many equivalence classes does congruence mod 7 create on ℤ?', a:['7'], hint:'a number',
       why:'One class per possible remainder: <code>[0]</code> through <code>[6]</code>.'},
      {t:'mc', q:'A partition of a set requires the blocks to be:',
       opts:['Non-empty, pairwise disjoint, and cover the whole set','Equal in size','Ordered','Finite in number'], a:0,
       why:'That is the exact definition, and it corresponds one-to-one with equivalence relations on the set.'},
      {t:'mc', q:'Under mod 4, which class does 23 belong to?', opts:['<code>[3]</code>','<code>[1]</code>','<code>[2]</code>','<code>[0]</code>'], a:0,
       why:'23 = 4·5 + 3, so the remainder is 3 and <code>23 ∈ [3]</code>.'},
      {t:'mc', q:'If <code>[a] ∩ [b] ≠ ∅</code> for an equivalence relation, then:',
       opts:['<code>[a] = [b]</code>','<code>a = b</code>','one class contains the other properly','nothing follows'], a:0,
       why:'Classes are either identical or disjoint — that is what makes them a partition. Sharing a single element forces the classes to coincide, though <code>a</code> and <code>b</code> themselves need not be equal.'},
      {t:'input', q:'How many blocks does the partition <code>{{1,2},{3},{4,5,6}}</code> of <code>{1..6}</code> have?', a:['3'], hint:'a number',
       why:'Three blocks, disjoint, and together covering all six elements — a valid partition.'}
    ]
  },
  {
    id:'rel4', title:'Composition & inverses',
    teach:{h:'Chaining functions, right to left',
      body:['<code>(g ∘ f)(x) = g(f(x))</code> — apply f first even though g is written first. Composition is associative but almost never commutative.'],
      list:['If f and g are injective, so is <code>g ∘ f</code>.','If f and g are surjective, so is <code>g ∘ f</code>.','<code>(g ∘ f)⁻¹ = f⁻¹ ∘ g⁻¹</code> — the order reverses, like taking off shoes and socks.','<code>f ∘ f⁻¹ = id</code>.']},
    ex:[
      {t:'input', q:'<code>f(x) = x + 3</code>, <code>g(x) = 2x</code>. What is <code>(g ∘ f)(4)</code>?', a:['14'], hint:'a number',
       why:'f first: <code>4 + 3 = 7</code>. Then g: <code>2·7 = 14</code>.'},
      {t:'input', q:'Same f and g. What is <code>(f ∘ g)(4)</code>?', a:['11'], hint:'a number',
       why:'g first: <code>2·4 = 8</code>, then <code>8 + 3 = 11</code>. Different from 14 — composition does not commute.'},
      {t:'mc', q:'<code>f(x) = 3x − 6</code>. What is <code>f⁻¹(y)</code>?',
       opts:['<code>(y + 6)/3</code>','<code>(y − 6)/3</code>','<code>3y + 6</code>','<code>1/(3y − 6)</code>'], a:0,
       why:'Solve <code>y = 3x − 6</code> for x: add 6, divide by 3. Check: <code>f⁻¹(f(2)) = (0+6)/3 = 2</code>. Note the inverse function is not a reciprocal.'},
      {t:'mc', q:'<code>(g ∘ f)⁻¹</code> equals:', opts:['<code>f⁻¹ ∘ g⁻¹</code>','<code>g⁻¹ ∘ f⁻¹</code>','<code>(f ∘ g)⁻¹</code>','<code>g ∘ f</code>'], a:0,
       why:'To undo "f then g" you must undo g first. The order flips.'},
      {t:'mc', q:'If <code>g ∘ f</code> is injective, what must be true?',
       opts:['f is injective','g is injective','both are injective','neither has to be'], a:0,
       why:'If f collided on two inputs, <code>g ∘ f</code> would collide too. g can still be non-injective away from f\'s image.'},
      {t:'build', q:'Order the steps to evaluate <code>(h ∘ g ∘ f)(2)</code> with <code>f(x)=x+1, g(x)=x², h(x)=x−3</code>.',
       ordered:true, bank:['f(2) = 3','g(3) = 9','h(9) = 6','So (h ∘ g ∘ f)(2) = 6'], a:['f(2) = 3','g(3) = 9','h(9) = 6','So (h ∘ g ∘ f)(2) = 6'],
       why:'Innermost function first, then work outward. Composition is associative so the grouping does not matter.'}
    ]
  }]
},
{
  id:'comb', title:'Week 5 &middot; Counting & <em>combinatorics</em>',
  tagline:'Product and sum rules, arrangements, selections, and the two theorems that count what you cannot list.',
  lessons:[
  {
    id:'cmb1', title:'Sum & product rules',
    teach:{h:'Two rules underlie all of counting',
      body:['<b>Product rule</b> — a task made of independent stages multiplies: <code>m</code> ways then <code>n</code> ways gives <code>m·n</code>.',
            '<b>Sum rule</b> — mutually exclusive alternatives add: <code>m</code> ways <i>or</i> <code>n</code> ways gives <code>m + n</code>.',
            'The keyword test: "and / then" usually means multiply, "or" usually means add. If the alternatives overlap, use inclusion–exclusion instead.']},
    ex:[
      {t:'input', q:'A menu has 4 mains and 3 desserts. How many main + dessert meals?', a:['12'], hint:'a number',
       why:'Product rule: 4 · 3 = 12. Two independent choices in sequence.'},
      {t:'input', q:'You may pick <i>one</i> item: 4 mains or 3 desserts. How many choices?', a:['7'], hint:'a number',
       why:'Sum rule: the options are mutually exclusive, so 4 + 3 = 7.'},
      {t:'input', q:'How many 4-character strings use letters a–z with repetition allowed?', a:['456976','26^4'], hint:'a number',
       why:'26 independent choices per position: <code>26⁴ = 456,976</code>.'},
      {t:'input', q:'How many binary strings of length 8 are there?', a:['256','2^8'], hint:'a number',
       why:'<code>2⁸ = 256</code> — the same count as subsets of an 8-element set, and for the same reason.'},
      {t:'mc', q:'A password is 3 letters <b>then</b> 2 digits. The count is:',
       opts:['<code>26³ · 10²</code>','<code>26³ + 10²</code>','<code>26 · 3 · 10 · 2</code>','<code>36⁵</code>'], a:0,
       why:'Independent stages multiply. Adding would answer "3 letters or 2 digits" instead.'},
      {t:'input', q:'How many binary strings of length 8 start with <code>1</code> and end with <code>0</code>?', a:['64','2^6'], hint:'a number',
       why:'Two positions are pinned, leaving 6 free: <code>2⁶ = 64</code>.'}
    ]
  },
  {
    id:'cmb2', title:'Permutations',
    teach:{h:'Order matters',
      body:['An arrangement of <code>r</code> items chosen from <code>n</code> distinct items, where order counts, is <code>P(n,r) = n!/(n−r)!</code>.'],
      list:['All n items: <code>P(n,n) = n!</code>','<code>0! = 1</code> — by convention, and it makes the formulas work.','Circular arrangements of n items: <code>(n−1)!</code>, since rotations are the same seating.','With repeated letters, divide by the factorial of each repeat count.']},
    ex:[
      {t:'input', q:'How many ways to arrange all 5 distinct books on a shelf?', a:['120','5!'], hint:'a number',
       why:'<code>5! = 120</code>. Five choices for the first slot, four for the next, and so on.'},
      {t:'input', q:'From 10 runners, how many ways to award gold, silver and bronze?', a:['720'], hint:'a number',
       why:'<code>P(10,3) = 10·9·8 = 720</code>. The medals are distinct, so order matters.'},
      {t:'input', q:'How many distinct arrangements of the letters in <code>LEVEL</code>?', a:['30'], hint:'a number',
       why:'5 letters with L twice and E twice: <code>5!/(2!·2!) = 120/4 = 30</code>.'},
      {t:'mc', q:'<code>P(n, n−1)</code> equals:', opts:['<code>n!</code>','<code>(n−1)!</code>','<code>n</code>','<code>n²</code>'], a:0,
       why:'<code>n!/(n−(n−1))! = n!/1! = n!</code>. Leaving one item out still fixes the whole arrangement, so the counts coincide.'},
      {t:'input', q:'How many ways can 6 people sit around a <i>circular</i> table?', a:['120','5!'], hint:'a number',
       why:'<code>(6−1)! = 120</code>. Fix one person to kill the rotational symmetry, then arrange the other five.'},
      {t:'input', q:'How many arrangements of <code>ABCDE</code> keep A and B adjacent?', a:['48'], hint:'a number',
       why:'Glue A and B into one block: <code>4! = 24</code> arrangements of the four objects, times 2 for AB vs BA, giving 48.'}
    ]
  },
  {
    id:'cmb3', title:'Combinations',
    teach:{h:'Order does not matter',
      body:['Choosing <code>r</code> from <code>n</code> without regard to order is <code>C(n,r) = n! / (r!(n−r)!)</code>, also written <code>(n choose r)</code>.'],
      list:['<code>C(n,r) = C(n, n−r)</code> — choosing who is in is the same as choosing who is out.','<code>C(n,0) = C(n,n) = 1</code>','Pascal: <code>C(n,r) = C(n−1,r−1) + C(n−1,r)</code>','Binomial theorem: <code>(x+y)ⁿ = Σ C(n,k) xⁿ⁻ᵏ yᵏ</code>','Sum of a row: <code>Σ C(n,k) = 2ⁿ</code>']},
    ex:[
      {t:'input', q:'How many 3-person committees can be formed from 8 people?', a:['56'], hint:'a number',
       why:'<code>C(8,3) = (8·7·6)/(3·2·1) = 56</code>. A committee has no ranks, so order is irrelevant.'},
      {t:'mc', q:'Which is larger, <code>P(10,3)</code> or <code>C(10,3)</code>?',
       opts:['<code>P(10,3)</code>, by a factor of <code>3!</code>','<code>C(10,3)</code>','They are equal','Depends on the items'], a:0,
       why:'Every combination corresponds to <code>3! = 6</code> ordered arrangements, so <code>P = C · r!</code>: 720 versus 120.'},
      {t:'input', q:'What is <code>C(7,5)</code>?', a:['21'], hint:'a number',
       why:'Use symmetry: <code>C(7,5) = C(7,2) = 21</code>. Far less arithmetic than expanding the factorials.'},
      {t:'input', q:'What is the coefficient of <code>x²y³</code> in <code>(x+y)⁵</code>?', a:['10'], hint:'a number',
       why:'Binomial theorem: the coefficient is <code>C(5,3) = 10</code>, choosing which 3 of the 5 factors contribute a y.'},
      {t:'input', q:'A 5-card hand from a 52-card deck — how many hands? Enter the expression value.', a:['2598960'], hint:'a number',
       why:'<code>C(52,5) = 2,598,960</code>. Order of dealing does not change the hand.'},
      {t:'mc', q:'<code>Σ_{k=0}^{n} C(n,k)</code> equals:', opts:['<code>2ⁿ</code>','<code>n!</code>','<code>n²</code>','<code>2n</code>'], a:0,
       why:'Summing subsets of every size counts all subsets, which is the power set: <code>2ⁿ</code>. It is also <code>(1+1)ⁿ</code> by the binomial theorem.'}
    ]
  },
  {
    id:'cmb4', title:'Pigeonhole & inclusion–exclusion',
    teach:{h:'Two theorems that count the uncountable',
      body:['<b>Pigeonhole</b>: put <code>n</code> items into <code>k</code> boxes with <code>n &gt; k</code> and some box holds at least two. The generalized form: some box holds at least <code>⌈n/k⌉</code>.',
            '<b>Inclusion–exclusion</b>: <code>|A ∪ B| = |A| + |B| − |A ∩ B|</code>, and for three sets add back the triple overlap: <code>|A|+|B|+|C| − |A∩B| − |A∩C| − |B∩C| + |A∩B∩C|</code>.']},
    ex:[
      {t:'input', q:'Minimum people needed to guarantee two share a birth month?', a:['13'], hint:'a number',
       why:'12 months are the pigeonholes; 13 people force a repeat. With 12 you could still have one per month.'},
      {t:'input', q:'25 students, 4 possible grades. At minimum, some grade is shared by how many students?', a:['7'], hint:'a number',
       why:'Generalized pigeonhole: <code>⌈25/4⌉ = ⌈6.25⌉ = 7</code>.'},
      {t:'input', q:'30 take math, 25 take CS, 12 take both. How many take at least one?', a:['43'], hint:'a number',
       why:'30 + 25 − 12 = 43. Without subtracting the overlap you would double-count the 12.'},
      {t:'mc', q:'Why must any 8 people include two born on the same weekday?',
       opts:['7 weekdays are the pigeonholes and 8 &gt; 7','Because 8 is even','By the product rule','It need not be true'], a:0,
       why:'Straight pigeonhole: more people than days forces a collision, regardless of who the people are.'},
      {t:'input', q:'How many integers in 1–100 are divisible by 2 or 5?', a:['60'], hint:'a number',
       why:'50 divisible by 2, 20 by 5, 10 by both (multiples of 10): <code>50 + 20 − 10 = 60</code>.'},
      {t:'mc', q:'For three sets, the triple intersection <code>|A ∩ B ∩ C|</code> is:',
       opts:['added back at the end','subtracted at the end','ignored','counted twice'], a:0,
       why:'It gets added 3 times by the singles and subtracted 3 times by the pairs, so it needs one more addition to be counted exactly once.'}
    ]
  }]
},
{
  id:'proof', title:'Week 2 &middot; Proof <em>techniques</em>',
  tagline:'Direct, contrapositive, contradiction, induction — what each one assumes and what it must show.',
  lessons:[
  {
    id:'prf1', title:'Direct proof',
    teach:{h:'Assume the hypothesis, derive the conclusion',
      body:['To prove <code>p → q</code> directly: assume p, unfold every definition, do algebra, arrive at q.',
            'Definitions you will use constantly: <code>n</code> is <b>even</b> means <code>n = 2k</code> for some integer k; <code>n</code> is <b>odd</b> means <code>n = 2k+1</code>; <code>a | b</code> ("a divides b") means <code>b = a·c</code> for some integer c.',
            'The word "arbitrary" matters — proving it for one unnamed element proves it for all.']},
    ex:[
      {t:'build', q:'Order a direct proof that the sum of two even integers is even.',
       ordered:true, bank:['Let m and n be arbitrary even integers.','Then m = 2j and n = 2k for some integers j, k.','So m + n = 2j + 2k = 2(j + k).','Since j + k is an integer, m + n is even. ∎'],
       a:['Let m and n be arbitrary even integers.','Then m = 2j and n = 2k for some integers j, k.','So m + n = 2j + 2k = 2(j + k).','Since j + k is an integer, m + n is even. ∎'],
       why:'Notice the shape: name arbitrary objects, replace words with the algebraic definition, factor to expose the required form, then explicitly say why the witness is an integer.'},
      {t:'mc', q:'"n is odd" unfolds to:', opts:['<code>n = 2k + 1</code> for some integer k','<code>n / 2</code> is an integer','<code>n = 2k</code> for some integer k','<code>n</code> is prime'], a:0,
       why:'Always convert the word into the equation before doing algebra. "For some integer k" is the part students drop and graders take marks for.'},
      {t:'mc', q:'To prove <code>p → q</code> directly you assume:', opts:['p, and derive q','q, and derive p','<code>¬q</code>, and derive <code>¬p</code>','<code>p ∧ ¬q</code>, and derive a contradiction'], a:0,
       why:'The other options describe the converse, the contrapositive proof and proof by contradiction.'},
      {t:'input', q:'If <code>m = 2j+1</code> and <code>n = 2k+1</code>, then <code>m + n = 2(j + k + ?)</code>. What replaces the <code>?</code>', a:['1'], hint:'a number',
       why:'<code>(2j+1) + (2k+1) = 2j + 2k + 2 = 2(j + k + 1)</code> — so odd plus odd is even.'},
      {t:'mc', q:'A proof that checks <code>n = 1, 2, 3</code> and stops:', opts:['is not a proof of a universal claim','is a valid proof','is proof by induction','is proof by contradiction'], a:0,
       why:'Examples can only disprove a universal claim (as a counterexample) or prove an existential one. To prove "for all n" you need an argument covering every n at once.'},
      {t:'mc', q:'Which single example disproves "every prime is odd"?', opts:['2','9','1','15'], a:0,
       why:'2 is prime and even. One counterexample is enough to kill a universally quantified statement.'}
    ]
  },
  {
    id:'prf2', title:'Contrapositive & contradiction',
    teach:{h:'When the direct route stalls, flip it',
      body:['<b>Contrapositive</b>: to prove <code>p → q</code>, prove <code>¬q → ¬p</code> instead. Ideal when the negated conclusion is the more usable algebraic fact.',
            '<b>Contradiction</b>: assume <code>p ∧ ¬q</code> and derive something impossible. The absurdity forces the assumption to fail.',
            'Rule of thumb: if the hypothesis says something about <code>n²</code> but you would rather know about <code>n</code>, take the contrapositive.']},
    ex:[
      {t:'mc', q:'To prove "if <code>n²</code> is even then <code>n</code> is even", the easiest route is:',
       opts:['Contrapositive: assume n is odd, show n² is odd','Direct: assume n² is even','Induction on n','Give examples'], a:0,
       why:'"n is odd" gives you <code>n = 2k+1</code> to work with immediately, while "n² is even" only gives <code>n² = 2m</code>, which says little about n.'},
      {t:'build', q:'Order the contrapositive proof of "if <code>n²</code> is even then <code>n</code> is even".',
       ordered:true, bank:['We prove the contrapositive: if n is odd then n² is odd.','Assume n is odd, so n = 2k + 1 for some integer k.','Then n² = 4k² + 4k + 1 = 2(2k² + 2k) + 1.','That has the form 2m + 1, so n² is odd; the contrapositive holds, hence so does the original. ∎'],
       a:['We prove the contrapositive: if n is odd then n² is odd.','Assume n is odd, so n = 2k + 1 for some integer k.','Then n² = 4k² + 4k + 1 = 2(2k² + 2k) + 1.','That has the form 2m + 1, so n² is odd; the contrapositive holds, hence so does the original. ∎'],
       why:'Announcing the technique in the first line is not decoration — it tells the reader which statement the algebra is actually establishing.'},
      {t:'mc', q:'In a proof by contradiction of <code>p → q</code> you assume:',
       opts:['<code>p ∧ ¬q</code>','<code>¬p ∧ q</code>','<code>¬p ∨ q</code>','<code>q → p</code>'], a:0,
       why:'That is exactly <code>¬(p → q)</code>. Deriving an impossibility from it shows the negation cannot hold.'},
      {t:'mc', q:'The classic proof that <code>√2</code> is irrational uses:',
       opts:['Contradiction — assume <code>√2 = a/b</code> in lowest terms','Induction on the digits','A direct construction','A counterexample'], a:0,
       why:'You derive that a and b are both even, contradicting "lowest terms". The contradiction kills the assumption that such a fraction exists.'},
      {t:'mc', q:'Assuming <code>¬q</code> and deriving a contradiction proves:',
       opts:['<code>q</code>','<code>¬q</code>','<code>q → p</code>','nothing'], a:0,
       why:'This is <i>reductio ad absurdum</i>: if the denial is impossible, the statement holds.'},
      {t:'multi', q:'Which are valid proof strategies for <code>p → q</code>?',
       opts:['Direct: assume p, derive q','Contrapositive: assume <code>¬q</code>, derive <code>¬p</code>','Contradiction: assume <code>p ∧ ¬q</code>, derive absurdity','Converse: assume q, derive p'], a:[0,1,2],
       why:'The converse is a different statement entirely — proving it tells you nothing about the original implication.'}
    ]
  },
  {
    id:'prf3', title:'Mathematical induction',
    teach:{h:'Base case, then the domino step',
      body:['To prove <code>P(n)</code> for all <code>n ≥ n₀</code>:'],
      list:['<b>Base case</b> — verify <code>P(n₀)</code> outright.','<b>Inductive hypothesis</b> — assume <code>P(k)</code> for an arbitrary <code>k ≥ n₀</code>.','<b>Inductive step</b> — prove <code>P(k+1)</code>, and you must actually <i>use</i> the hypothesis somewhere.','Conclude that <code>P(n)</code> holds for all <code>n ≥ n₀</code>.','Skipping the base case is the classic failure — the step alone proves nothing.']},
    ex:[
      {t:'build', q:'Order an induction proof that <code>1 + 2 + ... + n = n(n+1)/2</code>.',
       ordered:true, bank:['Base case: for n = 1 the left side is 1 and the right side is 1·2/2 = 1. ✓','Inductive hypothesis: assume 1 + ... + k = k(k+1)/2 for some k ≥ 1.','Then 1 + ... + k + (k+1) = k(k+1)/2 + (k+1) by the hypothesis.','Factoring gives (k+1)(k+2)/2, which is the formula at n = k+1.','By induction the formula holds for all n ≥ 1. ∎'],
       a:['Base case: for n = 1 the left side is 1 and the right side is 1·2/2 = 1. ✓','Inductive hypothesis: assume 1 + ... + k = k(k+1)/2 for some k ≥ 1.','Then 1 + ... + k + (k+1) = k(k+1)/2 + (k+1) by the hypothesis.','Factoring gives (k+1)(k+2)/2, which is the formula at n = k+1.','By induction the formula holds for all n ≥ 1. ∎'],
       why:'The third line is where the hypothesis is used — that substitution is the entire engine of the proof.'},
      {t:'mc', q:'Which part is missing if a proof only shows <code>P(k) → P(k+1)</code>?',
       opts:['The base case','The inductive hypothesis','The conclusion','Nothing'], a:0,
       why:'Without a first domino nothing falls. "n = n+1 for all n" has a perfectly fine inductive step and no valid base case.'},
      {t:'input', q:'Using <code>n(n+1)/2</code>, what is <code>1 + 2 + ... + 100</code>?', a:['5050'], hint:'a number',
       why:'<code>100·101/2 = 5050</code>.'},
      {t:'mc', q:'In the inductive step you assume:', opts:['<code>P(k)</code> for an arbitrary k','<code>P(n)</code> for all n','<code>P(k+1)</code>','the base case again'], a:0,
       why:'Assuming <code>P(n)</code> for all n would assume what you are proving. You assume it at one arbitrary k and push to <code>k+1</code>.'},
      {t:'mc', q:'To prove a statement for all <code>n ≥ 5</code>, the base case is:',
       opts:['<code>n = 5</code>','<code>n = 0</code>','<code>n = 1</code>','any n you like'], a:0,
       why:'The base case anchors at the smallest value in the claim. Everything below 5 is simply out of scope.'},
      {t:'input', q:'Prove <code>2ⁿ &gt; n²</code> for <code>n ≥ 5</code>. What is the smallest base case that works?', a:['5'], hint:'a number',
       why:'At n = 5: 32 &gt; 25 ✓. It fails at n = 4 (16 = 16) and n = 3 (8 &lt; 9), which is why the claim starts at 5.'}
    ]
  },
  {
    id:'prf4', title:'Strong induction & recursion',
    teach:{h:'Sometimes you need all the previous dominoes',
      body:['<b>Strong induction</b> assumes <code>P(n₀), ..., P(k)</code> all at once, then proves <code>P(k+1)</code>. Use it when the step drops back further than one — factoring, splitting into halves, or recursion with two prior terms.',
            'A <b>recursive definition</b> has base values plus a rule referring to smaller inputs. Fibonacci: <code>F(0)=0, F(1)=1, F(n)=F(n−1)+F(n−2)</code>. Notice it needs <i>two</i> base cases, because the rule reaches back two steps.']},
    ex:[
      {t:'mc', q:'Strong induction differs from ordinary induction because you assume:',
       opts:['every case from the base up to k','only <code>P(k)</code>','<code>P(k+1)</code>','nothing at all'], a:0,
       why:'The two are logically equivalent in power, but strong induction is far more convenient when the step needs an arbitrary earlier case.'},
      {t:'input', q:'<code>F(0)=0, F(1)=1, F(n)=F(n−1)+F(n−2)</code>. What is <code>F(7)</code>?', a:['13'], hint:'a number',
       why:'0, 1, 1, 2, 3, 5, 8, 13 — indices 0 through 7.'},
      {t:'mc', q:'Why does "every integer <code>n ≥ 2</code> has a prime factorization" want strong induction?',
       opts:['The step splits n into two smaller factors, both well below k','The base case is hard','There is no inductive step','Ordinary induction cannot handle primes'], a:0,
       why:'If <code>n = a·b</code> you need the claim for a and b, which may be anywhere below n — not just at <code>n−1</code>.'},
      {t:'input', q:'<code>a(1)=3, a(n)=2·a(n−1)+1</code>. What is <code>a(4)</code>?', a:['31'], hint:'a number',
       why:'a(2) = 7, a(3) = 15, a(4) = 31. (The closed form is <code>2ⁿ⁺¹ − 1</code>.)'},
      {t:'mc', q:'How many base cases does <code>F(n) = F(n−1) + F(n−2)</code> require?', opts:['Two','One','Three','Zero'], a:0,
       why:'The rule reaches back two steps, so it is undefined until both <code>F(0)</code> and <code>F(1)</code> are pinned down.'},
      {t:'build', q:'Order a strong-induction proof that every <code>n ≥ 2</code> has a prime factor.',
       ordered:true, bank:['Base case: 2 is prime, so it has a prime factor — itself.','Assume every integer from 2 up to k has a prime factor.','Consider k+1. If it is prime, it is its own prime factor.','Otherwise k+1 = a·b with 2 ≤ a ≤ k, so by hypothesis a has a prime factor, which also divides k+1. ∎'],
       a:['Base case: 2 is prime, so it has a prime factor — itself.','Assume every integer from 2 up to k has a prime factor.','Consider k+1. If it is prime, it is its own prime factor.','Otherwise k+1 = a·b with 2 ≤ a ≤ k, so by hypothesis a has a prime factor, which also divides k+1. ∎'],
       why:'The case split — prime or composite — is typical. Only the composite branch needs the hypothesis, and it needs it at an arbitrary earlier value.'}
    ]
  }]
},
{
  id:'graph', title:'Week 7 &middot; Graphs & <em>trees</em>',
  tagline:'Vertices, edges, degrees, and the walks and structures that make graphs useful.',
  lessons:[
  {
    id:'gr1', title:'Graph basics & degree',
    teach:{h:'A graph is vertices plus edges',
      body:['<code>G = (V, E)</code>. The <b>degree</b> <code>deg(v)</code> counts edges at v.'],
      list:['<b>Handshake theorem</b>: <code>Σ deg(v) = 2|E|</code> — every edge contributes 2.','So the number of odd-degree vertices is always <b>even</b>.','<code>Kₙ</code>, the complete graph, has <code>C(n,2) = n(n−1)/2</code> edges.','A simple graph has no loops and no repeated edges.']},
    ex:[
      {t:'input', q:'A graph has 10 edges. What is the sum of all vertex degrees?', a:['20'], hint:'a number',
       why:'Handshake theorem: <code>Σ deg(v) = 2|E| = 20</code>. Each edge is counted once at each endpoint.'},
      {t:'input', q:'How many edges does <code>K₆</code> have?', a:['15'], hint:'a number',
       why:'<code>C(6,2) = 15</code> — one edge per pair of vertices.'},
      {t:'mc', q:'Can a graph have exactly three vertices of odd degree?',
       opts:['No — the count of odd-degree vertices is always even','Yes, always','Only if it is disconnected','Only if it has loops'], a:0,
       why:'The degree sum is even, and the even-degree vertices contribute an even amount, so the odd-degree ones must pair up.'},
      {t:'input', q:'A 4-regular graph has 10 vertices. How many edges?', a:['20'], hint:'a number',
       why:'Degree sum is <code>10·4 = 40</code>, and <code>|E| = 40/2 = 20</code>.'},
      {t:'mc', q:'A graph is <b>bipartite</b> when:',
       opts:['Its vertices split into two sets with every edge crossing between them','It has exactly two components','Every vertex has degree 2','It has no cycles'], a:0,
       why:'Equivalently, a graph is bipartite exactly when it contains no odd-length cycle.'},
      {t:'input', q:'How many edges in the complete bipartite graph <code>K₃,₄</code>?', a:['12'], hint:'a number',
       why:'Every vertex on one side joins every vertex on the other: <code>3 · 4 = 12</code>.'}
    ]
  },
  {
    id:'gr2', title:'Paths, Euler, Hamilton',
    teach:{h:'Cover every edge, or every vertex',
      body:['<b>Euler circuit</b> — uses every <i>edge</i> exactly once and returns to the start. Exists exactly when the graph is connected and <b>every vertex has even degree</b>.',
            '<b>Euler path</b> (not closed) — exists when there are exactly <b>two</b> odd-degree vertices; it must start at one and end at the other.',
            '<b>Hamilton circuit</b> — visits every <i>vertex</i> exactly once. There is no known simple criterion, and deciding it is NP-complete.']},
    ex:[
      {t:'mc', q:'A connected graph has an Euler circuit exactly when:',
       opts:['every vertex has even degree','it has exactly two odd vertices','it is complete','it is a tree'], a:0,
       why:'Each visit to a vertex uses one edge in and one out, so every degree must be even for the walk to close up.'},
      {t:'mc', q:'A graph has exactly two vertices of odd degree. It has:',
       opts:['an Euler path but not an Euler circuit','an Euler circuit','neither','a Hamilton circuit'], a:0,
       why:'The path must start at one odd vertex and finish at the other, so it cannot close into a circuit.'},
      {t:'mc', q:'A Hamilton circuit visits every:', opts:['vertex exactly once','edge exactly once','edge twice','vertex twice'], a:0,
       why:'Euler is about edges, Hamilton is about vertices. Keeping those straight is half of this topic.'},
      {t:'mc', q:'Why do the Königsberg bridges have no Euler walk?',
       opts:['All four land masses have odd degree','The graph is disconnected','There are too many bridges','It has a loop'], a:0,
       why:'An Euler path allows at most two odd vertices; four is too many. This is the problem Euler solved in 1736, founding graph theory.'},
      {t:'mc', q:'Does <code>K₅</code> have an Euler circuit?', opts:['Yes — every vertex has degree 4','No — degrees are odd','Only an Euler path','It is disconnected'], a:0,
       why:'In <code>Kₙ</code> every vertex has degree <code>n−1</code>. For n = 5 that is 4, which is even, so a circuit exists.'},
      {t:'mc', q:'A graph is <b>connected</b> when:',
       opts:['there is a path between every pair of vertices','every vertex has the same degree','it has no cycles','it has n−1 edges'], a:0,
       why:'Otherwise it splits into two or more <i>components</i>, and no walk can cross between them.'}
    ]
  },
  {
    id:'gr3', title:'Trees',
    teach:{h:'Connected and acyclic',
      body:['A <b>tree</b> is a connected graph with no cycles. Several conditions are equivalent for a graph on n vertices — any two of them imply the third:'],
      list:['Connected, acyclic, and has exactly <code>n − 1</code> edges.','Exactly one simple path between any two vertices.','Adding any new edge creates a cycle; removing any edge disconnects it.','A <b>leaf</b> is a vertex of degree 1; every tree with n ≥ 2 has at least two.','A <b>spanning tree</b> keeps every vertex but only enough edges to stay connected.']},
    ex:[
      {t:'input', q:'A tree has 12 vertices. How many edges?', a:['11'], hint:'a number',
       why:'Always <code>n − 1</code>. Fewer would disconnect it, more would create a cycle.'},
      {t:'mc', q:'Which is <b>not</b> true of every tree?', opts:['It has a cycle','It is connected','It has n−1 edges','Removing an edge disconnects it'], a:0,
       why:'Acyclicity is the defining property. A connected graph <i>with</i> a cycle has at least n edges.'},
      {t:'input', q:'A connected graph has 8 vertices and 7 edges. How many cycles does it have?', a:['0'], hint:'a number',
       why:'Connected with exactly <code>n−1</code> edges means it is a tree, so no cycles at all.'},
      {t:'mc', q:'A spanning tree of a connected graph G:',
       opts:['includes all vertices of G and is a tree','includes all edges of G','is always unique','has n edges'], a:0,
       why:'"Spanning" means it reaches every vertex. Most graphs have many different spanning trees.'},
      {t:'input', q:'A full binary tree has 7 vertices. How many are leaves?', a:['4'], hint:'a number',
       why:'A full binary tree with i internal nodes has <code>2i + 1</code> vertices, so <code>i = 3</code> and there are <code>7 − 3 = 4</code> leaves.'},
      {t:'mc', q:'The maximum number of leaves in a binary tree of height <code>h</code> is:',
       opts:['<code>2ʰ</code>','<code>2h</code>','<code>h²</code>','<code>h + 1</code>'], a:0,
       why:'Each level can double the previous, so level h holds at most <code>2ʰ</code> nodes.'}
    ]
  },
  {
    id:'gr4', title:'Coloring & isomorphism',
    teach:{h:'When are two graphs the same, and how few colors suffice',
      body:['<b>Proper coloring</b>: adjacent vertices get different colors. The <b>chromatic number</b> <code>χ(G)</code> is the fewest colors needed.'],
      list:['<code>χ(Kₙ) = n</code>','<code>χ(G) = 2</code> exactly when G is bipartite (and has at least one edge).','An even cycle needs 2 colors; an odd cycle needs 3.','Every planar graph is 4-colorable (the Four Colour Theorem).','<b>Isomorphic</b> graphs have a vertex relabelling that preserves adjacency — so they share every structural invariant: vertex count, edge count, degree sequence, cycle lengths.']},
    ex:[
      {t:'input', q:'What is <code>χ(K₄)</code>?', a:['4'], hint:'a number',
       why:'Every pair is adjacent, so no two vertices can share a color.'},
      {t:'input', q:'What is the chromatic number of a cycle with 6 vertices?', a:['2'], hint:'a number',
       why:'Even cycles alternate two colors. An odd cycle forces a third at the point where the ends meet.'},
      {t:'mc', q:'Two graphs have different degree sequences. They are:',
       opts:['definitely not isomorphic','definitely isomorphic','possibly isomorphic','both trees'], a:0,
       why:'Degree sequence is an invariant, so a mismatch rules isomorphism out. Matching sequences do <i>not</i> prove isomorphism, though.'},
      {t:'mc', q:'<code>χ(G) = 2</code> tells you G is:', opts:['bipartite','complete','a tree','planar'], a:0,
       why:'The two color classes are exactly the two sides of the bipartition, and every edge must cross between them.'},
      {t:'multi', q:'Which are invariants preserved by isomorphism?',
       opts:['Number of vertices','Degree sequence','Number of edges','The specific vertex labels'], a:[0,1,2],
       why:'Isomorphism is precisely a relabelling, so the labels themselves are the one thing that need not survive.'},
      {t:'input', q:'What is the chromatic number of any tree with at least one edge?', a:['2'], hint:'a number',
       why:'Trees have no cycles, so they are bipartite: color by parity of depth from the root.'}
    ]
  }]
},
{
  id:'nt', title:'Week 6 &middot; Number <em>theory</em>',
  tagline:'Divisibility, gcd, modular arithmetic — the arithmetic that runs cryptography.',
  lessons:[
  {
    id:'nt1', title:'Divisibility & primes',
    teach:{h:'Division with remainder',
      body:['<code>a | b</code> means <code>b = a·c</code> for some integer c. The <b>division algorithm</b>: for any <code>a</code> and <code>d &gt; 0</code> there are unique <code>q, r</code> with <code>a = dq + r</code> and <code>0 ≤ r &lt; d</code>.',
            'A <b>prime</b> has exactly two positive divisors. The <b>fundamental theorem of arithmetic</b> says every integer &gt; 1 factors into primes uniquely up to order.']},
    ex:[
      {t:'input', q:'What is <code>17 mod 5</code>?', a:['2'], hint:'a number',
       why:'17 = 5·3 + 2, and the remainder must satisfy <code>0 ≤ r &lt; 5</code>.'},
      {t:'input', q:'What is <code>−7 mod 3</code>?', a:['2'], hint:'a number',
       why:'−7 = 3·(−3) + 2. The remainder is always taken non-negative, so it is 2, not −1.'},
      {t:'multi', q:'Which numbers are prime?', opts:['2','9','17','1'], a:[0,2],
       why:'9 = 3·3 is composite, and 1 is neither prime nor composite — it has only one positive divisor. Excluding it is what makes prime factorization unique.'},
      {t:'input', q:'What is the prime factorization of 60? Write like <code>2^2*3*5</code>.', a:['2^2*3*5','2^2 * 3 * 5','2*2*3*5'], hint:'use ^ and *',
       why:'<code>60 = 2² · 3 · 5</code>, and by the fundamental theorem this is the only such factorization.'},
      {t:'mc', q:'If <code>a | b</code> and <code>b | c</code>, then:', opts:['<code>a | c</code>','<code>c | a</code>','<code>a = c</code>','nothing follows'], a:0,
       why:'Divisibility is transitive: <code>b = ak</code> and <code>c = bm</code> give <code>c = a(km)</code>.'},
      {t:'input', q:'How many positive divisors does 36 have?', a:['9'], hint:'a number',
       why:'<code>36 = 2²·3²</code>, and the divisor count is <code>(2+1)(2+1) = 9</code>: pick an exponent independently for each prime.'}
    ]
  },
  {
    id:'nt2', title:'GCD & the Euclidean algorithm',
    teach:{h:'Repeated remainders find the gcd fast',
      body:['<code>gcd(a,b)</code> is the largest integer dividing both. The <b>Euclidean algorithm</b>: replace <code>(a,b)</code> with <code>(b, a mod b)</code> until the second is 0; the first is then the gcd.'],
      list:['<code>gcd(a,0) = a</code>','<code>lcm(a,b) · gcd(a,b) = a · b</code>','Coprime means <code>gcd = 1</code>.','<b>Bézout</b>: <code>gcd(a,b) = sa + tb</code> for some integers s, t.']},
    ex:[
      {t:'input', q:'What is <code>gcd(48, 18)</code>?', a:['6'], hint:'a number',
       why:'48 mod 18 = 12, 18 mod 12 = 6, 12 mod 6 = 0 → gcd is 6.'},
      {t:'build', q:'Order the Euclidean algorithm steps for <code>gcd(252, 105)</code>.',
       ordered:true, bank:['252 = 2·105 + 42','105 = 2·42 + 21','42 = 2·21 + 0','The last non-zero remainder is 21, so gcd(252,105) = 21'],
       a:['252 = 2·105 + 42','105 = 2·42 + 21','42 = 2·21 + 0','The last non-zero remainder is 21, so gcd(252,105) = 21'],
       why:'Each line divides the previous divisor by the previous remainder. The gcd is the last non-zero remainder.'},
      {t:'input', q:'<code>gcd(12, 18) = 6</code>. What is <code>lcm(12, 18)</code>?', a:['36'], hint:'a number',
       why:'<code>lcm = (12·18)/6 = 216/6 = 36</code>.'},
      {t:'mc', q:'<code>gcd(a, b) = 1</code> means a and b are:', opts:['coprime','both prime','equal','both even'], a:0,
       why:'Coprime (relatively prime) — they share no prime factor. Neither has to be prime itself: 8 and 9 are coprime.'},
      {t:'input', q:'What is <code>gcd(17, 5)</code>?', a:['1'], hint:'a number',
       why:'17 is prime and does not divide 5, so the only common divisor is 1.'},
      {t:'mc', q:'Bézout says <code>gcd(a,b)</code> can always be written as:',
       opts:['<code>sa + tb</code> for some integers s, t','<code>a·b</code>','<code>a − b</code>','<code>a mod b</code>'], a:0,
       why:'The extended Euclidean algorithm produces s and t, which is how modular inverses get computed in RSA.'}
    ]
  },
  {
    id:'nt3', title:'Modular arithmetic',
    teach:{h:'Arithmetic that wraps around',
      body:['<code>a ≡ b (mod n)</code> means <code>n | (a − b)</code>. Congruences add, subtract and multiply just like equations:'],
      list:['<code>a ≡ b</code> and <code>c ≡ d</code> give <code>a + c ≡ b + d</code> and <code>ac ≡ bd (mod n)</code>.','<b>Division does not carry over</b> — you need a modular inverse, which exists only when <code>gcd(a, n) = 1</code>.','<b>Fermat\'s little theorem</b>: if p is prime and <code>p ∤ a</code>, then <code>a^(p−1) ≡ 1 (mod p)</code>.','Reduce as you go — never compute the huge power first.']},
    ex:[
      {t:'input', q:'What is <code>(7 · 8) mod 5</code>?', a:['1'], hint:'a number',
       why:'Reduce first: <code>7 ≡ 2</code>, <code>8 ≡ 3</code>, so <code>2·3 = 6 ≡ 1 (mod 5)</code>. Same answer as 56 mod 5, with smaller numbers.'},
      {t:'input', q:'What is <code>3⁴ mod 7</code>?', a:['4'], hint:'a number',
       why:'<code>3² = 9 ≡ 2</code>, so <code>3⁴ ≡ 2² = 4 (mod 7)</code>. Squaring repeatedly keeps everything small.'},
      {t:'mc', q:'<code>a ≡ b (mod n)</code> means:', opts:['<code>n</code> divides <code>a − b</code>','<code>a</code> divides <code>b</code>','<code>a = b</code>','<code>a + b</code> is a multiple of n'], a:0,
       why:'Equivalently a and b leave the same remainder on division by n.'},
      {t:'input', q:'It is 10:00 now. What hour is it 50 hours later, on a 24-hour clock?', a:['12','12:00'], hint:'a number',
       why:'<code>(10 + 50) mod 24 = 60 mod 24 = 12</code>. Clocks are modular arithmetic in daily life.'},
      {t:'mc', q:'<code>a</code> has a multiplicative inverse mod <code>n</code> exactly when:',
       opts:['<code>gcd(a, n) = 1</code>','<code>a</code> is prime','<code>a &lt; n</code>','<code>n</code> is even'], a:0,
       why:'Bézout gives <code>sa + tn = 1</code>, so <code>sa ≡ 1 (mod n)</code> — and s is the inverse. Without coprimality no such s exists.'},
      {t:'input', q:'What is the last digit of <code>7¹⁰⁰</code>? (that is, <code>7¹⁰⁰ mod 10</code>)', a:['1'], hint:'a number',
       why:'Powers of 7 cycle mod 10 with period 4: 7, 9, 3, 1. Since <code>100 ≡ 0 (mod 4)</code>, we land on the end of the cycle: 1.'},
      {t:'mc', q:'Partition <code>S = {−16, −14, −12, −8, −6, −2, 0, 2, 3, 4, 5, 7, 10, 11, 12, 13, 16, 18, 19, 20}</code> by congruence mod 5. Which class does <code>−16</code> land in?',
       opts:['<code>[4]</code>','<code>[1]</code>','<code>[−1]</code>','<code>[0]</code>'], a:0,
       why:'<code>−16 = 5·(−4) + 4</code>, so the remainder is 4 — remainders are always taken in <code>0…4</code>, never negative. That class is <code>{−16, −6, 4, 19}</code>, and the five classes together partition all of S.'}
    ]
  }]
},
{
  id:'alg', title:'Week 8 &middot; Recurrences & <em>algorithms</em>',
  tagline:'Sequences defined by earlier terms, closed forms, and how fast an algorithm grows.',
  lessons:[
  {
    id:'alg1', title:'Sequences & recurrences',
    teach:{h:'A recurrence defines each term from the ones before it',
      body:['A <b>recurrence relation</b> gives a rule plus enough <b>base cases</b> to start it. Without the base cases nothing is defined.'],
      list:['Towers of Hanoi: <code>H(n) = 2H(n−1) + 1</code>, <code>H(1) = 1</code>','Fibonacci: <code>F(n) = F(n−1) + F(n−2)</code> — needs <i>two</i> base cases','A recurrence is <b>linear homogeneous with constant coefficients</b> when it looks like <code>a(n) = c₁a(n−1) + c₂a(n−2)</code> — no products of terms, no bare <code>n</code>, no coefficients that depend on n.','To find a closed form, compute a few terms and look for the pattern, then prove it by induction.']},
    ex:[
      {t:'input', q:'<code>a(1) = 2</code> and <code>a(n) = 3a(n−1) − 1</code>. What is <code>a(4)</code>?', a:['41'], hint:'a number',
       why:'a(2) = 3·2 − 1 = 5, a(3) = 3·5 − 1 = 14, a(4) = 3·14 − 1 = 41. Unroll one step at a time; there is no shortcut until you have a closed form.'},
      {t:'input', q:'Towers of Hanoi: <code>H(1) = 1</code>, <code>H(n) = 2H(n−1) + 1</code>. How many moves for 5 disks?', a:['31'], hint:'a number',
       why:'1, 3, 7, 15, 31. Each extra disk means solving the smaller stack twice plus one move for the big disk.'},
      {t:'mc', q:'The closed form of the Hanoi recurrence is:',
       opts:['<code>2ⁿ − 1</code>','<code>2ⁿ</code>','<code>n²</code>','<code>n! − 1</code>'], a:0,
       why:'The terms are one less than a power of two, and induction confirms <code>2ⁿ − 1</code>: <code>2(2ⁿ⁻¹ − 1) + 1 = 2ⁿ − 1</code>.'},
      {t:'input', q:'<code>F(0) = 0, F(1) = 1, F(n) = F(n−1) + F(n−2)</code>. What is <code>F(10)</code>?', a:['55'], hint:'a number',
       why:'0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55 — index 10 is 55.'},
      {t:'mc', q:'Which of these is linear, homogeneous, and has constant coefficients?',
       opts:['<code>a(n) = 2a(n−1) + 3a(n−2)</code>','<code>a(n) = a(n−1) · a(n−2)</code>','<code>a(n) = 2a(n−1) + n</code>','<code>a(n) = n·a(n−1)</code>'], a:0,
       why:'The second multiplies terms, so it is not linear. The third has the extra <code>n</code>, so it is non-homogeneous. The fourth has a coefficient that depends on n. Only the first fits the characteristic-equation method.'},
      {t:'build', q:'Unroll <code>a(1) = 1</code>, <code>a(n) = a(n−1) + 2n</code> up to <code>a(4)</code>.',
       ordered:true, bank:['a(2) = a(1) + 2·2 = 1 + 4 = 5','a(3) = a(2) + 2·3 = 5 + 6 = 11','a(4) = a(3) + 2·4 = 11 + 8 = 19'],
       a:['a(2) = a(1) + 2·2 = 1 + 4 = 5','a(3) = a(2) + 2·3 = 5 + 6 = 11','a(4) = a(3) + 2·4 = 11 + 8 = 19'],
       why:'Unrolling forward from the base case is always safe. The closed form here is <code>a(n) = n² + n − 1</code>, which you would prove by induction.'}
    ]
  },
  {
    id:'alg2', title:'Solving linear recurrences',
    teach:{h:'Guess rⁿ, get a polynomial',
      body:['For <code>a(n) = c₁a(n−1) + c₂a(n−2)</code>, substitute <code>a(n) = rⁿ</code> and divide by <code>rⁿ⁻²</code>. You are left with the <b>characteristic equation</b> <code>r² = c₁r + c₂</code>.'],
      list:['Two distinct roots <code>r₁, r₂</code>: <code>a(n) = A·r₁ⁿ + B·r₂ⁿ</code>','One repeated root <code>r</code>: <code>a(n) = (A + Bn)·rⁿ</code>','Fit A and B using the base cases.','Non-homogeneous recurrences add a particular solution on top of this general one.']},
    ex:[
      {t:'mc', q:'Characteristic equation of <code>a(n) = 5a(n−1) − 6a(n−2)</code>:',
       opts:['<code>r² − 5r + 6 = 0</code>','<code>r² + 5r − 6 = 0</code>','<code>r² = 5r · 6</code>','<code>5r − 6 = 0</code>'], a:0,
       why:'Move everything to one side: <code>rⁿ − 5rⁿ⁻¹ + 6rⁿ⁻² = 0</code>, then divide by <code>rⁿ⁻²</code>.'},
      {t:'input', q:'Roots of <code>r² − 5r + 6 = 0</code>? Write both, like <code>2,3</code>.', a:['2,3','3,2'], hint:'two numbers',
       why:'It factors as <code>(r − 2)(r − 3)</code>, so the roots are 2 and 3.'},
      {t:'mc', q:'With roots 2 and 3, the general solution is:',
       opts:['<code>a(n) = A·2ⁿ + B·3ⁿ</code>','<code>a(n) = 2ⁿ · 3ⁿ</code>','<code>a(n) = A·n² + B·n³</code>','<code>a(n) = (A + Bn)·2ⁿ</code>'], a:0,
       why:'Distinct roots give a linear combination of the two geometric sequences. A and B come from the base cases.'},
      {t:'mc', q:'If the characteristic equation has a <i>repeated</i> root <code>r</code>, the general solution is:',
       opts:['<code>(A + Bn)·rⁿ</code>','<code>A·rⁿ + B·rⁿ</code>','<code>A·rⁿ + B</code>','<code>A·r²ⁿ</code>'], a:0,
       why:'<code>A·rⁿ + B·rⁿ</code> collapses to a single constant times <code>rⁿ</code>, which cannot fit two base cases. The extra factor of n supplies the second independent solution.'},
      {t:'input', q:'<code>a(0) = 5</code>, <code>a(n) = 2a(n−1)</code>. What is <code>a(6)</code>?', a:['320'], hint:'a number',
       why:'The closed form is <code>a(n) = 5·2ⁿ</code>, so <code>a(6) = 5·64 = 320</code>.'},
      {t:'mc', q:'Which recurrence generates <code>1, 3, 9, 27, 81, …</code>?',
       opts:['<code>a(n) = 3a(n−1)</code>, <code>a(0) = 1</code>','<code>a(n) = a(n−1) + 3</code>, <code>a(0) = 1</code>','<code>a(n) = 3n</code>','<code>a(n) = a(n−1) + a(n−2)</code>'], a:0,
       why:'Each term is three times the previous — a geometric sequence, closed form <code>3ⁿ</code>. The second option would give 1, 4, 7, 10.'}
    ]
  },
  {
    id:'alg3', title:'Growth of functions',
    teach:{h:'Big-O hides constants and small terms',
      body:['<code>f = O(g)</code> means f grows <i>no faster</i> than g beyond some point: there are constants <code>c, n₀</code> with <code>f(n) ≤ c·g(n)</code> for all <code>n ≥ n₀</code>.'],
      list:['<code>Ω</code> is the lower bound, <code>Θ</code> is both — a tight bound.','Only the dominant term survives: <code>5n³ + 200n² + 9</code> is <code>Θ(n³)</code>.','The ladder to memorize: <code>1 &lt; log n &lt; √n &lt; n &lt; n log n &lt; n² &lt; n³ &lt; 2ⁿ &lt; n!</code>','The base of a logarithm only changes a constant factor, so <code>log₂n</code> and <code>log₁₀n</code> are the same Θ class.']},
    ex:[
      {t:'mc', q:'Slowest to fastest growth:',
       opts:['<code>log n, n, n log n, n², 2ⁿ</code>','<code>n, log n, n², n log n, 2ⁿ</code>','<code>log n, n log n, n, 2ⁿ, n²</code>','<code>2ⁿ, n², n log n, n, log n</code>'], a:0,
       why:'That is the standard ladder. Anything polynomial eventually loses to anything exponential.'},
      {t:'multi', q:'Which of these are <code>O(n²)</code>?',
       opts:['<code>n²</code>','<code>3n² + 5n</code>','<code>n log n</code>','<code>n³</code>'], a:[0,1,2],
       why:'Big-O is an upper bound, so anything growing more slowly also qualifies — <code>n log n</code> is <code>O(n²)</code> even though it is not <code>Θ(n²)</code>. Only <code>n³</code> outgrows the bound.'},
      {t:'mc', q:'<code>5n³ + 2n² + 7</code> is:', opts:['<code>Θ(n³)</code>','<code>Θ(n²)</code>','<code>Θ(n⁵)</code>','<code>Θ(1)</code>'], a:0,
       why:'The cubic term dominates and constants are dropped.'},
      {t:'mc', q:'<code>f = Θ(g)</code> means:',
       opts:['<code>f = O(g)</code> and <code>f = Ω(g)</code>','only <code>f = O(g)</code>','f equals g exactly','f is smaller than g'], a:0,
       why:'Θ is a tight bound: g is both a ceiling and a floor on f, up to constant factors.'},
      {t:'input', q:'Binary search on n sorted items uses about how many comparisons? Write the growth, like <code>log n</code>.',
       a:['log n','logn','log2 n','log(n)','O(log n)','θ(log n)','theta(log n)'], hint:'a growth rate',
       why:'Each comparison halves the range, so you can only halve about <code>log₂n</code> times before one item is left.'},
      {t:'mc', q:'Which grows fastest?', opts:['<code>n!</code>','<code>2ⁿ</code>','<code>n¹⁰⁰</code>','<code>n log n</code>'], a:0,
       why:'Factorial beats exponential, which beats every fixed polynomial. <code>n!</code> multiplies by n each step, while <code>2ⁿ</code> only doubles.'}
    ]
  },
  {
    id:'alg4', title:'Analyzing algorithms',
    teach:{h:'Count the operation that runs the most',
      body:['Pick the dominant operation — a comparison, a swap — and count how many times the loops run.'],
      list:['Two nested loops with the inner one bounded by the outer: <code>1 + 2 + … + n = n(n+1)/2 = Θ(n²)</code>','Divide and conquer gives a recurrence. <code>T(n) = 2T(n/2) + n → Θ(n log n)</code>, <code>T(n) = T(n/2) + 1 → Θ(log n)</code>.','Any comparison-based sort needs <code>Ω(n log n)</code> comparisons in the worst case.','Worst case, best case and average case are three different questions — always say which one you mean.']},
    ex:[
      {t:'mc', q:'<code>for i = 1..n { for j = 1..i { op } }</code> runs the inner operation how many times?',
       opts:['<code>n(n+1)/2</code>, which is <code>Θ(n²)</code>','<code>n²</code> exactly','<code>Θ(n)</code>','<code>Θ(n log n)</code>'], a:0,
       why:'The inner loop runs 1, then 2, … then n times. The triangular sum is about half of n², and constants do not change the Θ class.'},
      {t:'mc', q:'<code>T(n) = 2T(n/2) + n</code> solves to:',
       opts:['<code>Θ(n log n)</code>','<code>Θ(n)</code>','<code>Θ(n²)</code>','<code>Θ(log n)</code>'], a:0,
       why:'Merge sort. There are <code>log n</code> levels of recursion and each level does <code>Θ(n)</code> work merging.'},
      {t:'mc', q:'<code>T(n) = T(n/2) + 1</code> solves to:',
       opts:['<code>Θ(log n)</code>','<code>Θ(n)</code>','<code>Θ(n log n)</code>','<code>Θ(1)</code>'], a:0,
       why:'One subproblem of half the size and constant work per level — binary search. The number of levels is <code>log₂n</code>.'},
      {t:'match', q:'Match each algorithm to its worst-case running time.',
       pairs:[['Binary search','<code>Θ(log n)</code>'],['Merge sort','<code>Θ(n log n)</code>'],['Bubble sort','<code>Θ(n²)</code>'],['Linear search','<code>Θ(n)</code>']],
       why:'Bubble sort compares every pair in the worst case; merge sort hits the comparison-sorting lower bound of <code>Ω(n log n)</code>.'},
      {t:'multi', q:'Which are true of linear search on an unsorted list?',
       opts:['Worst case <code>Θ(n)</code>','Best case <code>Θ(1)</code>','It needs sorted input','It is <code>Θ(log n)</code>'], a:[0,1],
       why:'It may have to look at every element, but the target could be first. Needing sorted input and the log-time bound both describe binary search instead.'},
      {t:'input', q:'Any comparison-based sort needs at least how many comparisons in the worst case? Write the growth, like <code>n log n</code>.',
       a:['n log n','nlogn','n log2 n','omega(n log n)','Ω(n log n)'], hint:'a growth rate',
       why:'There are <code>n!</code> possible orderings and each comparison splits the possibilities in two, so you need at least <code>log₂(n!) = Θ(n log n)</code> comparisons.'}
    ]
  }]
},
{
  id:'auto', title:'Week 9 &middot; Regular languages & <em>automata</em>',
  tagline:'Strings, patterns and the machines that decide them — regular expressions, DFAs and minimization.',
  lessons:[
  {
    id:'auto1', title:'Alphabets, strings, languages',
    teach:{h:'A language is just a set of strings',
      body:['An <b>alphabet</b> <code>Σ</code> is a finite set of symbols. A <b>string</b> is a finite sequence of them, and <code>ε</code> is the empty string, of length 0.'],
      list:['<code>|w|</code> is the length of the string w.','<code>Σ*</code> is the set of <i>all</i> strings over Σ, including ε — always infinite, even when Σ has one symbol.','A <b>language</b> over Σ is any subset of <code>Σ*</code>.','Over an alphabet of size k there are exactly <code>kⁿ</code> strings of length n — the product rule again.']},
    ex:[
      {t:'input', q:'<code>|Σ| = 3</code>. How many strings of length exactly 4 are there over Σ?', a:['81'], hint:'a number',
       why:'Three independent choices per position: <code>3⁴ = 81</code>.'},
      {t:'mc', q:'<code>ε</code> denotes:', opts:['the empty string, of length 0','the empty set','any single symbol','an error'], a:0,
       why:'<code>ε</code> is a string with no symbols. Do not confuse it with <code>∅</code>: the language <code>{ε}</code> has one member, while <code>∅</code> has none.'},
      {t:'multi', q:'Which statements are true?',
       opts:['<code>Σ*</code> is infinite whenever Σ is non-empty','A language over Σ is a subset of <code>Σ*</code>','<code>ε ∈ Σ*</code> always','<code>Σ*</code> is finite when Σ is finite'], a:[0,1,2],
       why:'Σ* contains strings of every length, so it never stops — a finite alphabet does not give a finite star.'},
      {t:'input', q:'Concatenate <code>ab</code> and <code>ba</code>. What string do you get?', a:['abba'], hint:'a string',
       why:'Concatenation glues the second string onto the end of the first. It is associative but not commutative — <code>ba · ab = baab</code>.'},
      {t:'input', q:'What is <code>|aabba|</code>?', a:['5'], hint:'a number',
       why:'Length counts symbols with repetition, unlike the cardinality of a set.'},
      {t:'mc', q:'For any language L, <code>L*</code> always contains:',
       opts:['<code>ε</code>','every string over Σ','only strings in L','nothing'], a:0,
       why:'Kleene star means "zero or more members of L concatenated", and zero of them is <code>ε</code>. So <code>∅* = {ε}</code>.'}
    ]
  },
  {
    id:'auto2', title:'Regular expressions',
    teach:{h:'Patterns that describe exactly the regular languages',
      body:['Three operations build every regular expression: <b>union</b> <code>|</code>, <b>concatenation</b>, and <b>Kleene star</b> <code>*</code>. The shorthands <code>+</code> and <code>?</code> are built from those.'],
      list:['<code>a*</code> — zero or more a','<code>a+</code> — one or more a, i.e. <code>aa*</code>','<code>a?</code> — zero or one a','Precedence: star binds tightest, then concatenation, then union. So <code>ab|c</code> means <code>(ab)|c</code>.','A language is <b>regular</b> exactly when some regular expression describes it — and exactly when some finite automaton accepts it.']},
    ex:[
      {t:'multi', q:'Which strings match <code>g+x*os?</code>',
       opts:['<code>gggggo</code>','<code>ggxxxo</code>','<code>o</code>','<code>gooo</code>'], a:[0,1],
       why:'The pattern needs at least one g, then any number of x, then exactly one o, then an optional s. <code>o</code> fails because <code>g+</code> demands at least one g, and <code>gooo</code> fails because only a single o is allowed.'},
      {t:'mc', q:'<code>a+</code> matches:', opts:['one or more a','zero or more a','exactly one a','zero or one a'], a:0,
       why:'<code>a+</code> is shorthand for <code>aa*</code>. It is <code>a*</code> that allows the empty string.'},
      {t:'mc', q:'<code>s?</code> matches:', opts:['zero or one s','one or more s','any number of s','exactly one s'], a:0,
       why:'The question mark makes the symbol optional — the language is <code>{ε, s}</code>.'},
      {t:'multi', q:'Which strings match <code>(ab)*</code>?',
       opts:['<code>ε</code> (the empty string)','<code>ab</code>','<code>abab</code>','<code>aba</code>'], a:[0,1,2],
       why:'Star means zero or more copies of the whole block <code>ab</code>, so the length is always even and the pairs never break. <code>aba</code> ends mid-block.'},
      {t:'input', q:'Over <code>Σ = {a}</code>, how many strings of length 2 or less does <code>a*</code> match?', a:['3'], hint:'a number',
       why:'<code>ε</code>, <code>a</code> and <code>aa</code> — three of them.'},
      {t:'match', q:'Match each operator to its meaning.',
       pairs:[['<code>*</code>','zero or more'],['<code>+</code>','one or more'],['<code>?</code>','zero or one'],['<code>|</code>','either side (union)']],
       why:'Star, plus and question mark are all about repetition of the thing on their left; the bar is the only one that offers a choice between two whole expressions.'}
    ]
  },
  {
    id:'auto3', title:'Finite automata',
    teach:{h:'A machine with a finite memory',
      body:['A <b>DFA</b> is a five-tuple <code>(Q, Σ, δ, q₀, F)</code>: states, alphabet, transition function, start state, accepting states. <i>Deterministic</i> means <code>δ</code> gives exactly one next state for every (state, symbol) pair — no gaps, no choices.',
            'Feed the string in one symbol at a time and follow the arrows. The string is <b>accepted</b> if the state you finish in is in F.',
            'Use this machine for the questions below. Start state <b>I</b>, accepting states <b>{D, B, A}</b>:',
            '<span class="codeblock">δ | Z  H<br>D | D  A<br>I | Y  D<br>N | I  D<br>Y | I  B<br>B | A  Y<br>A | B  Y</span>']},
    ex:[
      {t:'mc', q:'A DFA is formally a five-tuple:',
       opts:['<code>(Q, Σ, δ, q₀, F)</code>','<code>(Q, Σ, F)</code>','<code>(Σ, δ, F)</code>','<code>(Q, δ, q₀)</code>'], a:0,
       why:'States, alphabet, transition function, one start state, and a set of accepting states. Dropping any of the five leaves the machine undefined.'},
      {t:'input', q:'A DFA has 4 states over <code>Σ = {0,1}</code>. How many transitions does <code>δ</code> define?', a:['8'], hint:'a number',
       why:'One per (state, symbol) pair: <code>4 × 2 = 8</code>. A DFA is total, so none may be missing.'},
      {t:'mc', q:'Starting in <b>I</b>, reading <code>ZH</code> ends in which state?  <span class="codeblock">I: Z→Y, H→D &nbsp; Y: Z→I, H→B</span>',
       opts:['<b>B</b>','<b>D</b>','<b>Y</b>','<b>I</b>'], a:0,
       why:'<code>I —Z→ Y —H→ B</code>. Since B is accepting, <code>ZH</code> is in the language.'},
      {t:'mc', q:'Is <code>ZZ</code> accepted?  Start <b>I</b>, accepting <b>{D, B, A}</b>. <span class="codeblock">I: Z→Y &nbsp; Y: Z→I</span>',
       opts:['No — it ends in I, which is not accepting','Yes — it ends in B','Yes — it ends in D','No — the machine gets stuck'], a:0,
       why:'<code>I —Z→ Y —Z→ I</code>. A DFA never gets stuck, but finishing outside F means the string is rejected.'},
      {t:'input', q:'Starting in <b>I</b>, which state does <code>HH</code> end in?  <span class="codeblock">I: H→D &nbsp; D: H→A</span>', a:['A','a'], hint:'a state name',
       why:'<code>I —H→ D —H→ A</code>, and A is accepting, so <code>HH</code> is in the language.'},
      {t:'multi', q:'Which are true of a DFA?',
       opts:['It has exactly one start state','It may have several accepting states','<code>δ</code> is defined for every state and symbol','It may take ε-transitions'], a:[0,1,2],
       why:'ε-moves and branching belong to NFAs. A DFA has one start state, any number of accepting states, and a total transition function.'}
    ]
  },
  {
    id:'auto4', title:'NFAs, minimization & limits',
    teach:{h:'Same power, different size — and a hard ceiling',
      body:['An <b>NFA</b> may offer several moves on one symbol, or ε-moves. It accepts if <i>some</i> path ends in an accepting state. The <b>subset construction</b> turns any n-state NFA into a DFA with at most <code>2ⁿ</code> states, so the two models recognise exactly the same languages.',
            '<b>Minimization</b> first deletes states unreachable from the start, then merges states no string can tell apart. The result is unique up to renaming.',
            'Some languages are beyond all of them. The <b>pumping lemma</b> says every regular language has a length p such that any longer string splits as <code>xyz</code> with <code>|xy| ≤ p</code>, <code>|y| ≥ 1</code>, and <code>xyⁱz</code> in the language for every <code>i ≥ 0</code>. A finite machine cannot count without bound.']},
    ex:[
      {t:'mc', q:'The subset construction turns an n-state NFA into a DFA with at most:',
       opts:['<code>2ⁿ</code> states','<code>n</code> states','<code>n²</code> states','<code>n!</code> states'], a:0,
       why:'Each DFA state is a <i>set</i> of NFA states, and an n-element set has <code>2ⁿ</code> subsets — the power set again.'},
      {t:'mc', q:'Two states of a DFA can be merged when:',
       opts:['No string leads one to accept and the other to reject','They have the same name','They are both accepting','They have the same number of outgoing arrows'], a:0,
       why:'That is the definition of indistinguishable states. Two accepting states can still differ on what happens next.'},
      {t:'mc', q:'In the machine from the last lesson (start <b>I</b>), which state is unreachable and so disappears when you minimize?',
       opts:['<b>N</b>','<b>Y</b>','<b>A</b>','<b>D</b>'], a:0,
       why:'N never appears on the right-hand side of any transition, so no string can ever get you there. Minimization deletes unreachable states before merging anything.'},
      {t:'mc', q:'The minimal DFA for a regular language is:',
       opts:['unique up to renaming the states','never unique','always the one you started with','only unique for finite languages'], a:0,
       why:'That is the Myhill–Nerode theorem, and it is why minimization is a well-defined operation rather than a heuristic.'},
      {t:'mc', q:'Which language is <b>not</b> regular?',
       opts:['<code>{0ⁿ1ⁿ : n ≥ 0}</code>','strings over <code>{0,1}</code> ending in <code>01</code>','strings with an even number of a','all strings over <code>{a,b}</code>'], a:0,
       why:'Matching the counts requires remembering an unbounded number, which a finite set of states cannot do. The pumping lemma turns that intuition into a proof.'},
      {t:'multi', q:'The pumping lemma guarantees a split <code>w = xyz</code> with:',
       opts:['<code>|xy| ≤ p</code>','<code>|y| ≥ 1</code>','<code>xyⁱz ∈ L</code> for every <code>i ≥ 0</code>','<code>|z| ≥ p</code>'], a:[0,1,2],
       why:'Nothing is promised about the tail z. The pumped part y must be non-empty and must appear within the first p symbols.'}
    ]
  }]
},
{
  id:'spec', title:'Week 10 &middot; Specification & <em>refinement</em>',
  tagline:'Pre- and postconditions, weakest preconditions, refinement laws, and proving a loop correct.',
  lessons:[
  {
    id:'spec1', title:'Pre- and postconditions',
    teach:{h:'Say what a program must achieve, not how',
      body:['A <b>Hoare triple</b> <code>{P} S {Q}</code> claims: if P holds before S runs, then Q holds afterwards.',
            'The <b>weakest precondition</b> <code>wp(S, Q)</code> is the most generous P that still guarantees Q. For an assignment it is pure substitution:'],
      list:['<code>wp(x := E, Q) = Q[x\\E]</code> — replace every x in Q by E','<code>wp(skip, Q) = Q</code>','<code>wp(S₁; S₂, Q) = wp(S₁, wp(S₂, Q))</code> — work backwards from the end','<code>{P} S {Q}</code> holds exactly when <code>P ⇒ wp(S, Q)</code>.']},
    ex:[
      {t:'mc', q:'<code>{P} S {Q}</code> asserts that:',
       opts:['If P holds before S and S terminates, Q holds after','Q holds before and P after','P and Q both always hold','S always terminates'], a:0,
       why:'That is <i>partial</i> correctness. Adding a guarantee of termination gives total correctness, which is what the refinement calculus works with.'},
      {t:'mc', q:'<code>wp(x := x + 1, x &gt; 5)</code> is:',
       opts:['<code>x &gt; 4</code>','<code>x &gt; 5</code>','<code>x &gt; 6</code>','<code>x = 5</code>'], a:0,
       why:'Substitute: <code>(x &gt; 5)[x\\x+1]</code> is <code>x + 1 &gt; 5</code>, which simplifies to <code>x &gt; 4</code>. Working backwards feels reversed at first, and that is exactly why it is mechanical.'},
      {t:'input', q:'<code>wp(x := 2*x, x = 10)</code> — write the condition on x, like <code>x = 3</code>.', a:['x=5','x = 5','5'], hint:'a condition',
       why:'<code>(x = 10)[x\\2x]</code> is <code>2x = 10</code>, so <code>x = 5</code>.'},
      {t:'mc', q:'What precondition makes <code>{P} y := x / 2 {y ≥ 3}</code> valid over the integers?',
       opts:['<code>x ≥ 6</code>','<code>x ≥ 3</code>','<code>x ≥ 0</code>','<code>y ≥ 3</code>'], a:0,
       why:'<code>wp</code> gives <code>x/2 ≥ 3</code>, i.e. <code>x ≥ 6</code>. A precondition on y is useless — y is being overwritten.'},
      {t:'multi', q:'Which statements are correct?',
       opts:['The weakest precondition is the most general P that still guarantees Q','<code>wp(skip, Q) = Q</code>','<code>{P} S {Q}</code> holds when <code>P ⇒ wp(S, Q)</code>','<code>wp(S₁; S₂, Q) = wp(S₂, wp(S₁, Q))</code>'], a:[0,1,2],
       why:'The last one has the composition backwards. You push Q through the <i>last</i> statement first: <code>wp(S₁, wp(S₂, Q))</code>.'},
      {t:'mc', q:'Is <code>{true} x := 5 {x = 5}</code> valid?',
       opts:['Yes — <code>wp</code> gives <code>5 = 5</code>, which is true','No — the precondition is too weak','Only if x was already 5','Only for positive x'], a:0,
       why:'Substituting gives the trivially true <code>5 = 5</code>, and <code>true ⇒ true</code>. An assignment of a constant needs no precondition at all.'}
    ]
  },
  {
    id:'spec2', title:'Specification statements',
    teach:{h:'A program you can compute with',
      body:['Write <code>w : [pre, post]</code> for "change only the variables in the <b>frame</b> w; if pre holds, establish post". It is a legal program term even though nobody can execute it — the point is to <i>refine</i> it into code step by step.',
            'Primed variables in the postcondition mean the final value: <code>x : [x ≥ 0, x′ = x + 1]</code>.'],
      list:['<b>Assignment law</b>: <code>w:[pre, post] ⊑ w := E</code> when <code>pre ⇒ post[w\\E]</code>','<b>skip law</b>: <code>w:[pre, post] ⊑ skip</code> when <code>pre ⇒ post</code>','<b>Sequential composition</b>: <code>w:[pre, post] ⊑ w:[pre, mid] ; w:[mid, post]</code>','A specification whose postcondition cannot be satisfied is <b>infeasible</b> — a miracle no code can implement.']},
    ex:[
      {t:'mc', q:'In <code>w : [pre, post]</code>, the frame w lists:',
       opts:['The variables the program is allowed to change','All variables in the program','The variables in the precondition','The output of the program'], a:0,
       why:'Everything outside the frame must be left alone. Widening the frame weakens the specification, because it permits more damage.'},
      {t:'mc', q:'The <b>assignment law</b> lets you replace <code>w:[pre, post]</code> with <code>w := E</code> provided:',
       opts:['<code>pre ⇒ post[w\\E]</code>','<code>post ⇒ pre</code>','<code>pre ⇒ post</code>','<code>E = w</code>'], a:0,
       why:'Substituting E for w in the postcondition must already follow from the precondition — the same substitution rule as <code>wp</code>.'},
      {t:'mc', q:'The <b>skip law</b> applies when:',
       opts:['<code>pre ⇒ post</code>','<code>post ⇒ pre</code>','the frame is empty','the postcondition is false'], a:0,
       why:'If the precondition already establishes the postcondition, doing nothing is a correct implementation.'},
      {t:'mc', q:'A specification whose postcondition can never be satisfied is:',
       opts:['infeasible — a "miracle" no code can implement','the same as skip','automatically correct','equivalent to abort'], a:0,
       why:'Refinement can never introduce a miracle, so an infeasible specification is a bug in the specification, not a challenge for the programmer.'},
      {t:'mc', q:'Why is <code>x : [true, x′ &gt; 0] ⊑ x := 1</code> valid?',
       opts:['<code>true ⇒ 1 &gt; 0</code>, so the assignment law applies','Because 1 is the smallest positive integer','Because the frame is x','It is not valid'], a:0,
       why:'Substitute 1 for x′ in the postcondition and check it follows from the precondition. The specification permits <i>any</i> positive result; choosing 1 is one legal way to satisfy it.'},
      {t:'match', q:'Match each refinement law to the condition it demands.',
       pairs:[['Assignment','<code>pre ⇒ post[w\\E]</code>'],['skip','<code>pre ⇒ post</code>'],['Strengthen postcondition','new post <code>⇒</code> old post'],['Weaken precondition','old pre <code>⇒</code> new pre']],
       why:'Notice the direction: you may promise <i>more</i> at the end and demand <i>less</i> at the start. Both make the program more useful, which is what refinement means.'}
    ]
  },
  {
    id:'spec3', title:'Refinement laws',
    teach:{h:'⊑ means "is implemented by"',
      body:['<code>S ⊑ T</code> says every behaviour of T is one the specification S already permits. Refinement removes non-determinism and adds detail; it never adds surprises.'],
      list:['<b>Weaken the precondition</b> — the program then works in more starting states.','<b>Strengthen the postcondition</b> — the program then promises more.','<b>Introduce a local variable</b>: <code>w:[pre, post] ⊑ |[ var l · w,l:[pre, post] ]|</code>, where l is fresh and must not appear in pre or post.','<b>Introduce a logical constant</b>: <code>con X · …</code> freezes an initial value so the postcondition can refer to it after the variable has changed.','Refinement is transitive, so you can chain small steps from specification all the way down to code.']},
    ex:[
      {t:'mc', q:'<code>S ⊑ T</code> means:',
       opts:['Every behaviour of T is permitted by S','T and S are identical','S is faster than T','T is a specification and S is code'], a:0,
       why:'The refinement is more determined than the specification, never less. Code is the end of the chain, not the start.'},
      {t:'mc', q:'Strengthening a postcondition is:',
       opts:['a valid refinement — the program promises more','invalid — it breaks the contract','only valid if the frame is empty','the same as weakening the precondition'], a:0,
       why:'A caller who was happy with the weaker promise is still happy with a stronger one. The risk sits with the implementer, who now has more to prove.'},
      {t:'mc', q:'Weakening a precondition is:',
       opts:['a valid refinement — the program copes with more starting states','invalid — it assumes too much','only valid for total functions','equivalent to abort'], a:0,
       why:'Assuming less makes the program more widely usable, which is exactly what refinement should do.'},
      {t:'mc', q:'The rule "introduce local variable" requires that the new variable:',
       opts:['is fresh and appears in neither the precondition nor the postcondition','is already in the frame','is a constant','is initialised to zero'], a:0,
       why:'The local variable is scaffolding inside <code>|[ var l · … ]|</code>. If it leaked into the specification it would change what the program is required to do.'},
      {t:'mc', q:'What is "introduce logical constant" (<code>con X · …</code>) for?',
       opts:['To freeze an initial value so the postcondition can still refer to it','To declare a program variable','To speed up the program','To remove the frame'], a:0,
       why:'Once you assign to x its old value is gone. Binding <code>X = x</code> up front lets the postcondition say things like <code>x′ = X + 1</code>. X is a logical constant — it never appears in the final code.'},
      {t:'build', q:'Order the refinement of <code>x : [true, x′ = 5]</code> down to code.',
       ordered:true, bank:['Start from the specification x : [true, x′ = 5].','Try the assignment law with E = 5: the proof obligation is true ⇒ (5 = 5).','That obligation holds, so the assignment is a legal refinement.','Conclude x : [true, x′ = 5] ⊑ x := 5.'],
       a:['Start from the specification x : [true, x′ = 5].','Try the assignment law with E = 5: the proof obligation is true ⇒ (5 = 5).','That obligation holds, so the assignment is a legal refinement.','Conclude x : [true, x′ = 5] ⊑ x := 5.'],
       why:'Every refinement step is: pick a law, discharge its proof obligation, rewrite. Real derivations are the same four moves repeated until only code is left.'}
    ]
  },
  {
    id:'spec4', title:'Loop invariants & termination',
    teach:{h:'Two ingredients prove a loop correct',
      body:['The <b>invariant</b> I is a property true before the loop starts and preserved by every iteration. The <b>variant</b> V is a natural-number expression that strictly decreases each iteration, which forces the loop to stop.',
            'For <code>while G do body</code> with postcondition Q you must show all four:'],
      list:['<code>pre ⇒ I</code> — the invariant starts true','<code>{I ∧ G} body {I}</code> — each iteration preserves it','<code>I ∧ ¬G ⇒ Q</code> — on exit the invariant plus the failed guard give the goal','V decreases every iteration and is bounded below — so the loop terminates']},
    ex:[
      {t:'mc', q:'A loop invariant is a property that:',
       opts:['Holds before the loop and after every iteration','Holds only at the end','Is false during the loop','Makes the loop run faster'], a:0,
       why:'It is the thing that stays true while everything else changes — which is why it, and not the code, tells you what the loop is really doing.'},
      {t:'mc', q:'When the loop exits, what do you know?',
       opts:['<code>I ∧ ¬G</code>','<code>I ∧ G</code>','<code>¬I</code>','nothing'], a:0,
       why:'The loop only stops when the guard fails, and the invariant survives. Choosing an invariant so that <code>I ∧ ¬G</code> implies your postcondition is the whole design problem.'},
      {t:'mc', q:'The variant exists to prove:',
       opts:['termination','correctness of the result','that the invariant holds','that the guard is true'], a:0,
       why:'A natural number cannot decrease forever, so a strictly decreasing bounded variant means the loop must stop. The invariant handles the result.'},
      {t:'mc', q:'For <code>while i ≠ n do i := i + 1</code> (with <code>i ≤ n</code>), a suitable variant is:',
       opts:['<code>n − i</code>','<code>i</code>','<code>n</code>','<code>i + n</code>'], a:0,
       why:'<code>n − i</code> drops by one per iteration and never goes below 0 while the guard holds. Using <code>i</code> alone fails because it <i>increases</i>.'},
      {t:'multi', q:'What must you prove for total correctness of a loop?',
       opts:['<code>pre ⇒ I</code>','<code>{I ∧ G} body {I}</code>','<code>I ∧ ¬G ⇒ post</code>','The loop body is deterministic'], a:[0,1,2],
       why:'Those three plus a variant are the whole proof. Non-deterministic bodies are perfectly acceptable — that is the normal state of a partly refined program.'},
      {t:'input', q:'<code>i := 0; while i &lt; n do i := i + 1</code>, with invariant <code>0 ≤ i ≤ n</code>. Write the variant.',
       a:['n-i','n - i','n − i'], hint:'an expression',
       why:'<code>n − i</code> starts at n, falls by one each pass, and hits 0 exactly when the guard fails.'}
    ]
  }]
}
];

/* Course order follows the UIA week-by-week syllabus. */
const UNIT_ORDER = ['logic','proof','sets','rel','comb','nt','graph','alg','auto','spec'];
CURRICULUM.sort((a, b) => UNIT_ORDER.indexOf(a.id) - UNIT_ORDER.indexOf(b.id));
