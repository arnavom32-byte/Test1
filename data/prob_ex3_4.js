window.PROB_EX3_4 = [
  // EXERCISE 3 (10 Qs)
  {
    id: "EX3-1", src: "EX-3", srcLabel: "Exercise-3", num: 1, topic: "T6", qType: "Comprehension",
    question: "[Paragraph Q1–2] A JEE aspirant estimates success probability $0.8$ if she studies $10\\text{ hr/day}$ (prob $0.1$), $0.6$ if $7\\text{ hr/day}$ (prob $0.2$), and $0.4$ if $4\\text{ hr/day}$ (prob $0.7$). The chance she will be successful is:",
    options: [
      { text: "(A) $0.28$", correct: false },
      { text: "(B) $0.38$", correct: false },
      { text: "(C) $0.48$", correct: true },
      { text: "(D) $0.58$", correct: false }
    ],
    answer: "(C) $0.48$",
    viz: { kind: "tree", caption: "Total Probability over study hours (10h, 7h, 4h)", root: "Study", branches: [
      { label: "10h (0.1)", p: "0.1", highlight: true, children: [{ label: "Success (0.08)", p: "0.8", highlight: true }] },
      { label: "7h (0.2)", p: "0.2", highlight: true, children: [{ label: "Success (0.12)", p: "0.6", highlight: true }] },
      { label: "4h (0.7)", p: "0.7", highlight: true, children: [{ label: "Success (0.28)", p: "0.4", highlight: true }] }
    ]},
    facts: [{ kind: "norm", name: "Total Prob", desc: "$\\sum P(H_i)P(S\\mid H_i)$." }],
    ncert: "Apply Law of Total Probability.",
    breakdown: "$P(S) = (0.1)(0.8) + (0.2)(0.6) + (0.7)(0.4) = 0.08 + 0.12 + 0.28$.",
    solve: "$$P(S) = 0.48$$Correct option: **(C)**."
  },
  {
    id: "EX3-2", src: "EX-3", srcLabel: "Exercise-3", num: 2, topic: "T7", qType: "Comprehension",
    question: "[Paragraph Q1–2] Given that she is successful, the chance she studied for $4$ hours is:",
    options: [
      { text: "(A) $6/12$", correct: false },
      { text: "(B) $7/12$", correct: true },
      { text: "(C) $8/12$", correct: false },
      { text: "(D) $9/12$", correct: false }
    ],
    answer: "(B) $7/12$",
    viz: { kind: "tree", caption: "Bayes' Theorem: P(4h | Success) = 0.28 / 0.48", root: "Study", branches: [
      { label: "4h (0.7)", p: "0.7", highlight: true, children: [{ label: "Success (0.28)", p: "0.4", highlight: true }] },
      { label: "10h or 7h", p: "0.3", children: [{ label: "Success (0.20)", p: "" }] }
    ]},
    facts: [{ kind: "norm", name: "Bayes", desc: "$P(H_3\\mid S) = \\frac{P(H_3\\cap S)}{P(S)}$." }],
    ncert: "By NCERT Bayes' Theorem using $P(S) = 0.48$ from Q1.",
    breakdown: "$P(4\\text{h}\\cap S) = 0.7\\times 0.4 = 0.28$.",
    solve: "$$P(4\\text{h}\\mid S) = \\frac{0.28}{0.48} = \\frac{7}{12}$$Correct option: **(B)**."
  },
  {
    id: "EX3-3", src: "EX-3", srcLabel: "Exercise-3", num: 3, topic: "T3", qType: "Comprehension",
    question: "[Paragraph Q3–4] Bus A late prob $= 1/5$, Bus B late prob $= 7/25$, and $P(B\\text{ late}\\mid A\\text{ late}) = 9/10$. Probability neither bus will be late is:",
    options: [
      { text: "(A) $2/25$", correct: false },
      { text: "(B) $18/25$", correct: false },
      { text: "(C) $7/10$", correct: true },
      { text: "(D) $12/25$", correct: false }
    ],
    answer: "(C) $7/10$",
    viz: { kind: "venn2", caption: "P(A∩B) = (1/5)(9/10) = 9/50; neither = 1 − P(A∪B)", a: "A late(10/50)", b: "B late(14/50)", onlyA: "1/50", both: "9/50", onlyB: "5/50", neither: "35/50 = 7/10" },
    facts: [{ kind: "norm", name: "De Morgan", desc: "$P(\\bar{A}\\cap\\bar{B}) = 1 - P(A\\cup B)$." }],
    ncert: "Find $P(A\\cap B) = P(A)P(B\\mid A)$, then $P(A\\cup B)$ and subtract from $1$.",
    breakdown: "$P(A\\cap B) = \\frac{1}{5}\\cdot\\frac{9}{10} = \\frac{9}{50}$. $P(A\\cup B) = \\frac{10}{50} + \\frac{14}{50} - \\frac{9}{50} = \\frac{15}{50} = \\frac{3}{10}$.",
    solve: "$$P(\\text{neither late}) = 1 - \\frac{3}{10} = \\frac{7}{10}$$Correct option: **(C)**."
  },
  {
    id: "EX3-4", src: "EX-3", srcLabel: "Exercise-3", num: 4, topic: "T4", qType: "Comprehension",
    question: "[Paragraph Q3–4] Probability that bus $A$ is late given that bus $B$ is late is:",
    options: [
      { text: "(A) $12/28$", correct: false },
      { text: "(B) $22/28$", correct: false },
      { text: "(C) $18/28$", correct: true },
      { text: "(D) $2/28$", correct: false }
    ],
    answer: "(C) $18/28$",
    viz: { kind: "venn2", caption: "P(A|B) = P(A∩B)/P(B) = (9/50)/(7/25)", a: "A late", b: "B late", onlyA: "1/50", both: "9/50", onlyB: "5/50", neither: "35/50" },
    facts: [{ kind: "norm", name: "Bayes / Cond.", desc: "$P(A\\mid B) = \\frac{P(A\\cap B)}{P(B)}$." }],
    ncert: "Direct Conditional Probability using $P(A\\cap B) = 9/50$ and $P(B) = 7/25 = 14/50$.",
    breakdown: "$$P(A\\mid B) = \\frac{9/50}{14/50} = \\frac{9}{14} = \\frac{18}{28}$$",
    solve: "Correct option: **(C)**."
  },
  {
    id: "EX3-5", src: "EX-3", srcLabel: "Exercise-3", num: 5, topic: "T5", qType: "Comprehension",
    question: "[Paragraph Q5–6] Two whole numbers are randomly selected and multiplied. $E_1$: product divisible by $5$; $E_2$: unit's place in product is $5$. Probability $P(E_1)$ is:",
    options: [],
    answer: "$0.36$",
    viz: { kind: "venn2", caption: "Last digits d₁, d₂ ∈ {0..9}: P(neither ∈ {0,5}) = (8/10)² = 0.64", a: "d₁∈{0,5}", b: "d₂∈{0,5}", onlyA: "0.16", both: "0.04", onlyB: "0.16", neither: "0.64" },
    facts: [{ kind: "norm", name: "Divisible by 5", desc: "At least one number ends in $0$ or $5$ ($p = 2/10 = 0.2$)." }],
    ncert: "Use complement: neither ends in $0$ nor $5$.",
    breakdown: "$P(\\bar{E}_1) = (0.8)^2 = 0.64$.",
    solve: "$$P(E_1) = 1 - 0.64 = 0.36$$"
  },
  {
    id: "EX3-6", src: "EX-3", srcLabel: "Exercise-3", num: 6, topic: "T4", qType: "Comprehension",
    question: "[Paragraph Q5–6] Probability $P(E_2 / E_1)$ is:",
    options: [],
    answer: "$0.25$",
    viz: { kind: "bars", caption: "E₂ ⊂ E₁: both odd (0.5²) minus both in {1,3,7,9} (0.4²) = 0.09", bars: [
      { label: "E₂ (ends in 5)", val: 9, pLabel: "0.09", highlight: true },
      { label: "E₁ (ends in 0 or 5)", val: 36, pLabel: "0.36" }
    ]},
    facts: [{ kind: "norm", name: "Subset", desc: "$E_2 \\subset E_1 \\implies P(E_2 \\mid E_1) = P(E_2)/P(E_1)$." }],
    ncert: "Product ends in 5 $\\iff$ both factors are odd AND at least one ends in 5.",
    breakdown: "$P(E_2) = (0.5)^2 - (0.4)^2 = 0.25 - 0.16 = 0.09$.",
    solve: "$$P(E_2\\mid E_1) = \\frac{0.09}{0.36} = 0.25$$"
  },
  {
    id: "EX3-7", src: "EX-3", srcLabel: "Exercise-3", num: 7, topic: "T8", qType: "Comprehension",
    question: "[Paragraph Q7–8] A regular tetrahedral die has faces $2, 2, 3, 4$. Two such dice are thrown together. Probability of scoring a sum of $6$ on each of $3$ successive throws **cannot** be:",
    options: [
      { text: "(A) $(2/16)^3$", correct: true },
      { text: "(B) $(3/16)^3$", correct: true },
      { text: "(C) $(5/16)^3$", correct: false },
      { text: "(D) $(6/16)^3$", correct: true }
    ],
    answer: "(A), (B), (D)",
    viz: { kind: "bars", caption: "16 ordered pairs from {2,2,3,4}×{2,2,3,4}: sum 6 has 5 pairs", bars: [
      { label: "Sum 4", val: 4, pLabel: "4/16" },
      { label: "Sum 5", val: 4, pLabel: "4/16" },
      { label: "Sum 6", val: 5, pLabel: "5/16", highlight: true },
      { label: "Sum 7,8", val: 3, pLabel: "3/16" }
    ]},
    facts: [{ kind: "norm", name: "Sum 6 pairs", desc: "Four $(2,4)/(4,2)$ pairs + one $(3,3)$ = $5$ pairs." }],
    ncert: "Compute probability of sum $6$ in one throw ($5/16$), then cube for $3$ independent throws.",
    breakdown: "Actual probability $= (5/16)^3$ **(C)**. Hence it **cannot** be (A), (B), or (D).",
    solve: "Correct options (cannot be): **(A), (B), (D)**."
  },
  {
    id: "EX3-8", src: "EX-3", srcLabel: "Exercise-3", num: 8, topic: "T5", qType: "Comprehension",
    question: "[Paragraph Q7–8] Probability of scoring more than $4$ on at least one of the three successive throws is **greater than**:",
    options: [
      { text: "(A) $63/64$", correct: false },
      { text: "(B) $21/64$", correct: true },
      { text: "(C) $42/64$", correct: true },
      { text: "(D) $3/64$", correct: true }
    ],
    answer: "(B), (C), (D)",
    viz: { kind: "bars", caption: "P(sum > 4 in 1 throw) = 12/16 = 3/4 ⇒ P(≥1 in 3) = 63/64", bars: [
      { label: "Exact", val: 63, pLabel: "63/64", highlight: true },
      { label: "Fail all 3", val: 1, pLabel: "1/64" }
    ]},
    facts: [{ kind: "norm", name: "Complement", desc: "Sum $\\le 4$ occurs only for $(2,2)$ ($4/16 = 1/4$)." }],
    ncert: "$P(\\text{at least once}) = 1 - (1/4)^3 = 63/64$.",
    breakdown: "Since probability equals $63/64$, it is NOT strictly greater than $63/64$ ((A) false), and IS greater than $21/64$, $42/64$, and $3/64$.",
    solve: "Correct options: **(B), (C), (D)**."
  },
  {
    id: "EX3-9", src: "EX-3", srcLabel: "Exercise-3", num: 9, topic: "T5", qType: "Matrix Match",
    question: "Match List-I with List-II ($P=1, Q=2, R=3, S=4$):\n(I) Prob that units digit in square of even integer is $4$ is $p$; find $5p$.\n(II) Independent $A, B$ with $P(A\\cap B)=1/6, P(A)=1/3$; find $6P(B/\\bar{A})$.\n(III) Random mapping $S=\\{1..n\\}\\to S$ is one-one with prob $3/32$; find $n$.\n(IV) Boy has $20\\%$ hit chance; $p = P(\\text{first hit at } n^{\\text{th}})$ satisfies $625p^2 - 175p + 12 < 0$; find $n$.",
    options: [
      { text: "(A) (I)→Q, (II)→R, (III)→S, (IV)→R", correct: true },
      { text: "(B) (I)→R, (II)→Q, (III)→R, (IV)→S", correct: false },
      { text: "(C) (I)→P, (II)→S, (III)→R, (IV)→Q", correct: false },
      { text: "(D) (I)→Q, (II)→P, (III)→Q, (IV)→R", correct: false }
    ],
    answer: "(A) (I)→Q(2), (II)→R(3), (III)→S(4), (IV)→R(3)",
    viz: { kind: "bars", caption: "List-I outputs: (I)=2, (II)=3, (III)=4, (IV)=3", bars: [
      { label: "(I) 5p", val: 2, pLabel: "2(Q)", highlight: true },
      { label: "(II) 6P(B)", val: 3, pLabel: "3(R)", highlight: true },
      { label: "(III) n", val: 4, pLabel: "4(S)", highlight: true },
      { label: "(IV) n", val: 3, pLabel: "3(R)", highlight: true }
    ]},
    facts: [{ kind: "norm", name: "Four parts", desc: "Even units $\\{0,2,4,6,8\\}$ square to $\\{0,4,6,6,4\\}$." }],
    ncert: "Solve each sub-problem independently.",
    breakdown: "- **(I)**: Last digits $2, 8$ out of $5$ even last digits square to $4 \\implies p = 2/5 \\implies 5p = 2$ (**Q**).\n- **(II)**: $P(B|\\bar{A}) = P(B) = \\frac{1/6}{1/3} = \\frac{1}{2} \\implies 6(1/2) = 3$ (**R**).\n- **(III)**: $\\frac{n!}{n^n} = \\frac{3}{32} \\implies n=4$ ($24/256 = 3/32$) (**S**).\n- **(IV)**: $(25p-3)(25p-4) < 0 \\implies \\frac{3}{25} < p < \\frac{4}{25}$. $p = (0.8)^{n-1}(0.2) \\implies 0.6 < (0.8)^{n-1} < 0.8 \\implies n-1 = 2 \\implies n = 3$ (**R**).",
    solve: "Correct option: **(A)**."
  },
  {
    id: "EX3-10", src: "EX-3", srcLabel: "Exercise-3", num: 10, topic: "T2", qType: "Matrix Match",
    question: "Match Column-I with Column-II ($P=4, Q=6, R=8, S=10$):\n(A) Two different numbers from $\\{0,1,\\dots,10\\}$; prob sum & diff both multiples of $4$ is $x/55$; find $x$.\n(B) $2$ red, $2$ blue, $2$ white & $g>0$ green socks; prob 2 random socks same colour is $1/5$; find $g$.\n(C) Red and blue socks, at most $17$ total; prob both red or both blue is $1/2$. Largest possible number of red socks is:",
    options: [],
    answer: "(A)→Q(6), (B)→P(4), (C)→S(10)",
    viz: { kind: "bars", caption: "Matrix match results: (A)=6, (B)=4, (C)=10", bars: [
      { label: "(A) x", val: 6, pLabel: "6(Q)", highlight: true },
      { label: "(B) green", val: 4, pLabel: "4(P)", highlight: true },
      { label: "(C) max red", val: 10, pLabel: "10(S)", highlight: true }
    ]},
    facts: [{ kind: "norm", name: "Sum & diff mod 4", desc: "$a+b, a-b$ both div by 4 $\\iff$ both $\\equiv 0$, or both $\\equiv 2\\pmod 4$." }],
    ncert: "Solve each combinatorial condition carefully.",
    breakdown: "- **(A)**: $\\{0,4,8\\}$ ($^3C_2=3$) + $\\{2,6,10\\}$ ($^3C_2=3$) $= 6$ pairs out of $^{11}C_2 = 55 \\implies x = 6$ (**Q**).\n- **(B)**: $\\frac{1 + 1 + 1 + {^gC_2}}{{^{g+6}C_2}} = \\frac{1}{5} \\implies 5(6 + g^2 - g) = (g+6)(g+5) \\implies 4g^2 - 16g = 0 \\implies g = 4$ (**P**).\n- **(C)**: Just like Ex-2 Q1, $(r-b)^2 = r+b \\le 17 \\implies k^2 \\le 17 \\implies k \\le 4$. Largest $r = \\frac{4^2+4}{2} = 10$ (with $b=6$, total $16 \\le 17$) (**S**).",
    solve: "**(A)→Q; (B)→P; (C)→S**."
  },

  // EXERCISE 4 (10 Qs)
  {
    id: "EX4-1", src: "EX-4", srcLabel: "Exercise-4", num: 1, topic: "T6", qType: "Numerical",
    question: "Group 1 has $5$ science & $3$ engg. subjects; Group 2 has $3$ science & $5$ engg. subjects. An unbiased die is cast: if $3$ or $5$ turns up, subject is selected from Group 1, else Group 2. If prob an engg. subject is selected is $k$, find $48k$.",
    options: [],
    answer: "$26$",
    viz: { kind: "tree", caption: "Die {3,5} (1/3) → G1 (3/8); else (2/3) → G2 (5/8)", root: "Die", branches: [
      { label: "G1 (1/3)", p: "1/3", highlight: true, children: [{ label: "Engg", p: "3/8", highlight: true }] },
      { label: "G2 (2/3)", p: "2/3", highlight: true, children: [{ label: "Engg", p: "5/8", highlight: true }] }
    ]},
    facts: [{ kind: "norm", name: "Total Prob", desc: "$k = \\frac{1}{3}\\cdot\\frac{3}{8} + \\frac{2}{3}\\cdot\\frac{5}{8}$." }],
    ncert: "Apply Total Probability Theorem.",
    breakdown: "$k = \\frac{3 + 10}{24} = \\frac{13}{24}$.",
    solve: "$$48k = 48\\left(\\frac{13}{24}\\right) = 26$$"
  },
  {
    id: "EX4-2", src: "EX-4", srcLabel: "Exercise-4", num: 2, topic: "T6", qType: "Numerical",
    question: "$A$ is one of $6$ horses entered for a race, ridden by $B$ or $C$. It is $2$ to $1$ ($2:1$) that $B$ rides $A$ ($P=2/3$), in which case all horses are equally likely to win; if $C$ rides $A$, his chance is trebled ($1/2$). If odds against $A$ winning are $p/q$ (coprime), find $pq$.",
    options: [],
    answer: "$65$",
    viz: { kind: "tree", caption: "B rides (2/3) → win 1/6; C rides (1/3) → win 3/6 = 1/2", root: "Jockey", branches: [
      { label: "B (2/3)", p: "2/3", highlight: true, children: [{ label: "Win", p: "1/6", highlight: true }] },
      { label: "C (1/3)", p: "1/3", highlight: true, children: [{ label: "Win", p: "1/2", highlight: true }] }
    ]},
    facts: [{ kind: "norm", name: "Total Prob", desc: "$P(\\text{win}) = \\frac{2}{3}\\cdot\\frac{1}{6} + \\frac{1}{3}\\cdot\\frac{1}{2} = \\frac{5}{18}$." }],
    ncert: "Find $P(A\\text{ wins})$ by Total Probability, then compute odds against $= \\frac{1 - P}{P}$.",
    breakdown: "$P(A) = \\frac{1}{9} + \\frac{1}{6} = \\frac{5}{18}$. Odds against $= \\frac{13/18}{5/18} = \\frac{13}{5}$.",
    solve: "$p = 13, q = 5 \\implies pq = 13 \\times 5 = 65$."
  },
  {
    id: "EX4-3", src: "EX-4", srcLabel: "Exercise-4", num: 3, topic: "T5", qType: "Numerical",
    question: "Entries of $\\det\\begin{pmatrix}a & b \\\\ c & d\\end{pmatrix}$ are random independent integers, each odd with probability $p$. If probability the determinant is even is $1/2$, find $\\lfloor 1000/p \\rfloor$.",
    options: [],
    answer: "$1414$",
    viz: { kind: "bars", caption: "P(ad odd)=p², P(det even) = (1−p²)² + (p²)² = 1/2", bars: [
      { label: "p = 1/√2", val: 707, pLabel: "1000/p = 1414.2", highlight: true }
    ]},
    facts: [{ kind: "norm", name: "Parity of ad−bc", desc: "Even $\\iff$ both $ad, bc$ even OR both $ad, bc$ odd." }],
    ncert: "$P(ad\\text{ odd}) = p^2$, $P(ad\\text{ even}) = 1 - p^2$.",
    breakdown: "$(1 - p^2)^2 + (p^2)^2 = \\frac{1}{2} \\implies 2p^4 - 2p^2 + \\frac{1}{2} = 0 \\implies (2p^2 - 1)^2 = 0 \\implies p = \\frac{1}{\\sqrt{2}}$.",
    solve: "$$\\left\\lfloor\\frac{1000}{1/\\sqrt{2}}\\right\\rfloor = \\lfloor 1000\\sqrt{2}\\rfloor = \\lfloor 1414.21\\rfloor = 1414$$"
  },
  {
    id: "EX4-4", src: "EX-4", srcLabel: "Exercise-4", num: 4, topic: "T2", qType: "Numerical",
    question: "A room has $3$ electric lamps. From $10$ electric bulbs of which $6$ are good, $3$ are selected at random & put in the lamps. If probability the room is lighted is $\\lambda$, find $90\\lambda$.",
    options: [],
    answer: "$87$",
    viz: { kind: "bars", caption: "Room lighted ⇔ ≥1 good bulb (complement: all 3 defective)", bars: [
      { label: "Lighted", val: 116, pLabel: "116/120 = 29/30", highlight: true },
      { label: "Dark (3 bad)", val: 4, pLabel: "⁴C₃=4/120" }
    ]},
    facts: [{ kind: "norm", name: "Complement", desc: "Dark only if all 3 chosen from 4 bad bulbs (${^4C_3}=4$)." }],
    ncert: "$\\lambda = 1 - \\frac{{^4C_3}}{{^{10}C_3}}$.",
    breakdown: "$\\lambda = 1 - \\frac{4}{120} = \\frac{116}{120} = \\frac{29}{30}$.",
    solve: "$$90\\lambda = 90\\left(\\frac{29}{30}\\right) = 87$$"
  },
  {
    id: "EX4-5", src: "EX-4", srcLabel: "Exercise-4", num: 5, topic: "T6", qType: "Numerical",
    question: "An author writes a good book with prob $1/2$. If good, it is published with prob $2/3$; if not, published with prob $1/4$. Probability at least one book is published if he writes two is $k$; find $576k$.",
    options: [],
    answer: "$407$",
    viz: { kind: "tree", caption: "Single book publish prob = ½(2/3) + ½(1/4) = 11/24", root: "1 Book", branches: [
      { label: "Good (1/2)", p: "1/2", highlight: true, children: [{ label: "Pub (2/3)", p: "1/3", highlight: true }] },
      { label: "Not good (1/2)", p: "1/2", highlight: true, children: [{ label: "Pub (1/4)", p: "1/8", highlight: true }] }
    ]},
    facts: [{ kind: "norm", name: "2 books", desc: "$k = 1 - (1 - 11/24)^2 = 1 - (13/24)^2$." }],
    ncert: "Find single-book publish prob $p$ via Total Probability, then $k = 1 - (1-p)^2$.",
    breakdown: "$p = \\frac{1}{2}\\cdot\\frac{2}{3} + \\frac{1}{2}\\cdot\\frac{1}{4} = \\frac{1}{3} + \\frac{1}{8} = \\frac{11}{24}$. Thus $1 - p = \\frac{13}{24}$.",
    solve: "$$k = 1 - \\frac{169}{576} = \\frac{407}{576} \\implies 576k = 407$$"
  },
  {
    id: "EX4-6", src: "EX-4", srcLabel: "Exercise-4", num: 6, topic: "T7", qType: "Numerical",
    question: "Biased coin comes up heads $3$ times as often as tails ($P(H)=3/4, P(T)=1/4$). If H, draw from Urn-I ($2W, 5R$); if T, draw from Urn-II ($7W, 4R$). Given a red chip was drawn, let $p = P(H\\mid R)$. Find $\\lfloor 1/p \\rfloor$.",
    options: [],
    answer: "$1.00$ (exact $1/p = 1.186 \\implies \\lfloor 1/p\\rfloor = 1$)",
    viz: { kind: "tree", caption: "Bayes: H(3/4, 5/7) vs T(1/4, 4/11)", root: "Coin", branches: [
      { label: "H (3/4)", p: "3/4", highlight: true, children: [{ label: "Red", p: "5/7", highlight: true }] },
      { label: "T (1/4)", p: "1/4", children: [{ label: "Red", p: "4/11" }] }
    ]},
    facts: [{ kind: "norm", name: "Bayes", desc: "$p = \\frac{15/28}{15/28 + 1/11} = \\frac{165}{193}$." }],
    ncert: "Apply Bayes' Theorem: $p = P(H\\mid R)$.",
    breakdown: "$P(H\\cap R) = \\frac{3}{4}\\cdot\\frac{5}{7} = \\frac{15}{28}$; $P(T\\cap R) = \\frac{1}{4}\\cdot\\frac{4}{11} = \\frac{1}{11}$. Thus $\\frac{1}{p} = 1 + \\frac{1/11}{15/28} = 1 + \\frac{28}{165} = \\frac{193}{165} \\approx 1.17$.",
    solve: "$$\\left\\lfloor\\frac{1}{p}\\right\\rfloor = \\lfloor 1.17\\rfloor = 1.00$$"
  },
  {
    id: "EX4-7", src: "EX-4", srcLabel: "Exercise-4", num: 7, topic: "T2", qType: "Numerical",
    question: "A pair of fair dice is tossed. Find the probability that the maximum of the two numbers is greater than $4$.",
    options: [],
    answer: "$0.55$ (exact $5/9 \\approx 0.555\\dots$)",
    viz: { kind: "bars", caption: "max ≤ 4 ⇔ both ∈ {1,2,3,4} (16/36 = 4/9) ⇒ P(max > 4) = 5/9", bars: [
      { label: "max > 4", val: 20, pLabel: "20/36 = 5/9", highlight: true },
      { label: "max ≤ 4", val: 16, pLabel: "16/36 = 4/9" }
    ]},
    facts: [{ kind: "norm", name: "Complement", desc: "$1 - (4/6)^2 = 1 - 4/9 = 5/9$." }],
    ncert: "Complement of $\\max(d_1, d_2) > 4$ is BOTH dice $\\le 4$.",
    breakdown: "$P(d_1\\le 4\\text{ and }d_2\\le 4) = \\frac{4}{6}\\cdot\\frac{4}{6} = \\frac{16}{36} = \\frac{4}{9}$.",
    solve: "$$P = 1 - \\frac{4}{9} = \\frac{5}{9} \\approx 0.555$$ (rounded to $0.55$ in 2-decimal grid)."
  },
  {
    id: "EX4-8", src: "EX-4", srcLabel: "Exercise-4", num: 8, topic: "T2", qType: "Numerical",
    question: "Chance of 1st event is square of chance of 2nd ($p_1 = p_2^2$), and odds against 1st are cubes of odds against 2nd. Find chance of 2nd event ($p_2$, neither sure nor impossible).",
    options: [],
    answer: "$0.33$ (exact $1/3$)",
    viz: { kind: "bars", caption: "(1 − p²)/p² = ((1 − p)/p)³ ⇒ p = 1/3", bars: [
      { label: "p₂ = 1/3", val: 33, pLabel: "1/3 ≈ 0.33", highlight: true },
      { label: "p₁ = 1/9", val: 11, pLabel: "1/9" }
    ]},
    facts: [{ kind: "norm", name: "Odds equation", desc: "$\\frac{1 - p^2}{p^2} = \\left(\\frac{1-p}{p}\\right)^3$." }],
    ncert: "Use Odds against $E = \\frac{1-P(E)}{P(E)}$.",
    breakdown: "Since $0 < p < 1$, divide by $\\frac{1-p}{p^2} \\neq 0$: $1 + p = \\frac{(1-p)^2}{p} \\implies p + p^2 = 1 - 2p + p^2 \\implies 3p = 1$.",
    solve: "$$p_2 = \\frac{1}{3} \\approx 0.33$$"
  },
  {
    id: "EX4-9", src: "EX-4", srcLabel: "Exercise-4", num: 9, topic: "T5", qType: "Numerical",
    question: "Players $A$ and $B$ alternately toss a biased coin ($P(H)=p, P(T)=1-p$), $A$ starting. $A$ wins if $A$ gets Tail before $B$ gets Head; else $B$ wins. For a fair game ($P(A)=1/2$), $p = \\frac{\\sqrt{a}-1}{b}$; find $a/b$.",
    options: [],
    answer: "$2.50$",
    viz: { kind: "tree", caption: "Round 1: A gets T (q, wins) OR A gets H (p) then B gets H (p, B wins) or T (q, reset)", root: "A tosses", branches: [
      { label: "T (q=1-p)", p: "q", highlight: true, children: [{ label: "A wins", p: "1", highlight: true }] },
      { label: "H (p)", p: "p", children: [{ label: "B: H → B wins", p: "p" }, { label: "B: T → reset", p: "q" }] }
    ]},
    facts: [{ kind: "norm", name: "Recursive prob", desc: "$P(A) = q + pq P(A) \\implies P(A) = \\frac{q}{1 - pq}$." }],
    ncert: "Set up self-similar equation after one full round ($A$ then $B$).",
    breakdown: "$$\\frac{q}{1 - (1-q)q} = \\frac{1}{2} \\implies 2q = 1 - q + q^2 \\implies q^2 - 3q + 1 = 0 \\implies q = \\frac{3 - \\sqrt{5}}{2}$$",
    solve: "$$p = 1 - q = \\frac{\\sqrt{5} - 1}{2} \\implies a = 5,\\; b = 2 \\implies \\frac{a}{b} = 2.50$$"
  },
  {
    id: "EX4-10", src: "EX-4", srcLabel: "Exercise-4", num: 10, topic: "T2", qType: "Numerical",
    question: "In a batch of $10$ articles, $4$ are defective. $6$ articles are taken for inspection. If more than $2$ articles in this sample are defective, the whole batch is rejected. Find probability batch will be rejected.",
    options: [],
    answer: "$0.45$ (exact $19/42 \\approx 0.452$)",
    viz: { kind: "bars", caption: "Sample 6 from 4D + 6G: reject if 3D or 4D (⁶C₃·⁴C₃ + ⁶C₂·⁴C₄)/¹⁰C₆", bars: [
      { label: "3D,3G", val: 80, pLabel: "80/210", highlight: true },
      { label: "4D,2G", val: 15, pLabel: "15/210", highlight: true },
      { label: "≤2D (accept)", val: 115, pLabel: "115/210" }
    ]},
    facts: [{ kind: "norm", name: "$n(S)$", desc: "${^{10}C_6} = 210$." }],
    ncert: "Batch rejected if $D = 3$ or $D = 4$ in sample of $6$.",
    breakdown: "$n(3D) = {^4C_3}\\cdot{^6C_3} = 4\\times 20 = 80$; $n(4D) = {^4C_4}\\cdot{^6C_2} = 1\\times 15 = 15$.",
    solve: "$$P = \\frac{80 + 15}{210} = \\frac{95}{210} = \\frac{19}{42} \\approx 0.45$$"
  }
];
