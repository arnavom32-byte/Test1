window.PROB_JM = [
  {
    id: "JM-1", src: "EX-JM", srcLabel: "Exercise-JM", num: 1, topic: "T8", qType: "Single Correct",
    question: "A multiple choice examination has $5$ questions. Each question has three alternative answers of which exactly one is correct. The probability that a student will get $4$ or more correct answers just by guessing is: [JM-2013]",
    options: [
      { text: "(1) $17/3^5$", correct: false },
      { text: "(2) $13/3^5$", correct: false },
      { text: "(3) $11/3^5$", correct: true },
      { text: "(4) $10/3^5$", correct: false }
    ],
    answer: "(3) $11/3^5$",
    viz: { kind: "bars", caption: "Binomial B(n=5, p=1/3): X >= 4 highlighted", bars: [
      { label: "0", val: 32, pLabel: "32/243" },
      { label: "1", val: 80, pLabel: "80/243" },
      { label: "2", val: 80, pLabel: "80/243" },
      { label: "3", val: 40, pLabel: "40/243" },
      { label: "4", val: 10, pLabel: "10/243", highlight: true },
      { label: "5", val: 1, pLabel: "1/243", highlight: true }
    ]},
    facts: [
      { kind: "norm", name: "Bernoulli Trials", desc: "$n=5$, $p=1/3$ (correct), $q=2/3$ (wrong)." },
      { kind: "vel", name: "NCERT Formula", desc: "$P(X=r) = {^nC_r}\\,p^r q^{n-r}$." }
    ],
    ncert: "Each guess is an independent Bernoulli trial with success probability $p = \\frac{1}{3}$ and failure probability $q = 1 - \\frac{1}{3} = \\frac{2}{3}$. By NCERT Binomial Distribution, $P(X\\ge 4) = P(X=4) + P(X=5)$.",
    breakdown: "$P(X=4) = {^5C_4}\\left(\\frac{1}{3}\\right)^4\\left(\\frac{2}{3}\\right)^1 = \\frac{5\\cdot 2}{3^5} = \\frac{10}{3^5}$; $P(X=5) = {^5C_5}\\left(\\frac{1}{3}\\right)^5 = \\frac{1}{3^5}$.",
    solve: "$$P(X\\ge 4) = \\frac{10}{3^5} + \\frac{1}{3^5} = \\frac{11}{3^5}$$Correct option: **(3)**."
  },
  {
    id: "JM-2", src: "EX-JM", srcLabel: "Exercise-JM", num: 2, topic: "T5", qType: "Single Correct",
    question: "Let $A$ and $B$ be two events such that $P(\\overline{A\\cup B}) = \\frac{1}{6}$, $P(A\\cap B) = \\frac{1}{4}$ and $P(\\bar{A}) = \\frac{1}{4}$, where $\\bar{A}$ stands for the complement of the event $A$. Then the events $A$ and $B$ are: [JM-2014]",
    options: [
      { text: "(1) mutually exclusive and independent", correct: false },
      { text: "(2) equally likely but not independent", correct: false },
      { text: "(3) independent but not equally likely", correct: true },
      { text: "(4) independent and equally likely", correct: false }
    ],
    answer: "(3) independent but not equally likely",
    viz: { kind: "venn2", caption: "P(A)=3/4, P(B)=1/3, P(A∩B)=1/4 = P(A)P(B)", a: "A (3/4)", b: "B (1/3)", onlyA: "1/2", both: "1/4", onlyB: "1/12", neither: "Outside: 1/6" },
    facts: [
      { kind: "norm", name: "Complement", desc: "$P(A) = 1 - P(\\bar{A}) = 3/4$, $P(A\\cup B) = 5/6$." },
      { kind: "vel", name: "Independence", desc: "Check $P(A\\cap B) = P(A)\\cdot P(B)$." }
    ],
    ncert: "Using NCERT complement rule, Addition Theorem $P(A\\cup B) = P(A) + P(B) - P(A\\cap B)$, and Independence criterion $P(A\\cap B) = P(A)P(B)$.",
    breakdown: "$P(A) = 1 - \\frac{1}{4} = \\frac{3}{4}$ and $P(A\\cup B) = 1 - \\frac{1}{6} = \\frac{5}{6}$. Substituting into Addition Theorem: $\\frac{5}{6} = \\frac{3}{4} + P(B) - \\frac{1}{4} \\Rightarrow P(B) = \\frac{5}{6} - \\frac{1}{2} = \\frac{1}{3}$.",
    solve: "$$P(A)\\cdot P(B) = \\frac{3}{4}\\cdot\\frac{1}{3} = \\frac{1}{4} = P(A\\cap B)$$Since $P(A\\cap B) = P(A)P(B)$, $A$ and $B$ are independent. Since $P(A) = \\frac{3}{4} \\neq \\frac{1}{3} = P(B)$, they are not equally likely. Correct option: **(3)**."
  },
  {
    id: "JM-3", src: "EX-JM", srcLabel: "Exercise-JM", num: 3, topic: "T5", qType: "Single Correct",
    question: "Let two fair six-faced dice $A$ and $B$ be thrown simultaneously. If $E_1$ is the event that die $A$ shows up four, $E_2$ is the event that die $B$ shows up two and $E_3$ is the event that the sum of numbers on both dice is odd, then which of the following statements is NOT true? [JM-2016]",
    options: [
      { text: "(1) $E_1$, $E_2$ and $E_3$ are independent", correct: true },
      { text: "(2) $E_1$ and $E_2$ are independent", correct: false },
      { text: "(3) $E_2$ and $E_3$ are independent", correct: false },
      { text: "(4) $E_1$ and $E_3$ are independent", correct: false }
    ],
    answer: "(1) $E_1$, $E_2$ and $E_3$ are independent",
    viz: { kind: "venn3", caption: "Pairwise independent, but E₁∩E₂∩E₃ = ∅ (sum 4+2=6 is even)", a: "E₁ (A=4)", b: "E₂ (B=2)", c: "E₃ (Odd Sum)", center: "0 ≠ 1/72", onlyA: "P=1/6", onlyB: "P=1/6", onlyC: "P=1/2" },
    facts: [
      { kind: "norm", name: "Pairwise Checks", desc: "$P(E_1\\cap E_2)=1/36$, $P(E_1\\cap E_3)=1/12$, $P(E_2\\cap E_3)=1/12$." },
      { kind: "grav", name: "Mutual Condition", desc: "Requires $P(E_1\\cap E_2\\cap E_3) = P(E_1)P(E_2)P(E_3)$." }
    ],
    ncert: "By NCERT, three events are mutually independent if all pairs are independent AND $P(E_1\\cap E_2\\cap E_3) = P(E_1)P(E_2)P(E_3)$.",
    breakdown: "$P(E_1)=\\frac{1}{6}$, $P(E_2)=\\frac{1}{6}$, $P(E_3)=\\frac{1}{2}$. Pairwise: $P(E_1\\cap E_2)=\\frac{1}{36}=P(E_1)P(E_2)$; $P(E_1\\cap E_3)=\\frac{3}{36}=\\frac{1}{12}=P(E_1)P(E_3)$; $P(E_2\\cap E_3)=\\frac{3}{36}=\\frac{1}{12}=P(E_2)P(E_3)$.",
    solve: "$$E_1\\cap E_2 = \\{(4,2)\\}\\text{ has sum }4+2=6\\text{ (even)} \\Rightarrow E_1\\cap E_2\\cap E_3 = \\emptyset$$$$P(E_1\\cap E_2\\cap E_3) = 0 \\neq \\frac{1}{6}\\cdot\\frac{1}{6}\\cdot\\frac{1}{2} = \\frac{1}{72}$$Hence $E_1, E_2, E_3$ are NOT mutually independent. Statement **(1)** is NOT true."
  },
  {
    id: "JM-4", src: "EX-JM", srcLabel: "Exercise-JM", num: 4, topic: "T8", qType: "Single Correct",
    question: "A box contains $15$ green and $10$ yellow balls. If $10$ balls are randomly drawn, one-by-one, with replacement, then the variance of the number of green balls drawn is: [JM-2017]",
    options: [
      { text: "(1) $6/25$", correct: false },
      { text: "(2) $12/5$", correct: true },
      { text: "(3) $6$", correct: false },
      { text: "(4) $4$", correct: false }
    ],
    answer: "(2) $12/5$",
    viz: { kind: "custom", caption: "With Replacement: n=10 Bernoulli trials, p=3/5, q=2/5", shapes: [
      { type: "rect", x: 34, y: 42, w: 96, h: 108, fill: "#dcfce7", stroke: "#059669" },
      { type: "text", x: 82, y: 92, text: "15 Green", bold: true, color: "#065f46" },
      { type: "text", x: 82, y: 112, text: "10 Yellow", bold: true, color: "#a16207" },
      { type: "rect", x: 162, y: 54, w: 112, h: 84, fill: "#eff6ff", stroke: "#1d4ed8" },
      { type: "text", x: 218, y: 82, text: "n=10 (w/ repl)", bold: true, color: "#1e40af" },
      { type: "text", x: 218, y: 104, text: "p = 15/25 = 3/5", bold: true },
      { type: "text", x: 218, y: 122, text: "Var = npq = 12/5", bold: true, color: "#be185d" }
    ]},
    facts: [
      { kind: "norm", name: "Parameters", desc: "$n=10$, $p = 15/25 = 3/5$, $q = 10/25 = 2/5$." },
      { kind: "vel", name: "NCERT Variance", desc: "$\\sigma^2 = npq$ for Binomial distribution." }
    ],
    ncert: "Drawing with replacement makes each draw independent, so the number of green balls $X \\sim B(n, p)$ with variance $\\sigma^2 = npq$.",
    breakdown: "$n = 10$, $p = \\frac{15}{15+10} = \\frac{3}{5}$, $q = 1 - \\frac{3}{5} = \\frac{2}{5}$.",
    solve: "$$\\sigma^2 = npq = 10\\times\\frac{3}{5}\\times\\frac{2}{5} = \\frac{12}{5}$$Correct option: **(2)**."
  },
  {
    id: "JM-5", src: "EX-JM", srcLabel: "Exercise-JM", num: 5, topic: "T2", qType: "Single Correct",
    question: "If two different numbers are taken from the set $\\{0, 1, 2, 3, \\dots, 10\\}$, then the probability that their sum as well as absolute difference are both multiple of $4$, is: [JM-2017]",
    options: [
      { text: "(1) $7/55$", correct: false },
      { text: "(2) $6/55$", correct: true },
      { text: "(3) $12/55$", correct: false },
      { text: "(4) $14/45$", correct: false }
    ],
    answer: "(2) $6/55$",
    viz: { kind: "custom", caption: "Valid mod-4 pairs from {0..10}: {0,4,8} or {2,6,10}", shapes: [
      { type: "rect", x: 24, y: 40, w: 120, h: 112, fill: "#dbeafe", stroke: "#1d4ed8" },
      { type: "text", x: 84, y: 66, text: "0 mod 4: {0,4,8}", bold: true, color: "#1e40af" },
      { type: "text", x: 84, y: 92, text: "{0,4}, {0,8}, {4,8}", size: 9.5 },
      { type: "text", x: 84, y: 122, text: "3 pairs", bold: true },
      { type: "rect", x: 158, y: 40, w: 120, h: 112, fill: "#dcfce7", stroke: "#059669" },
      { type: "text", x: 218, y: 66, text: "2 mod 4: {2,6,10}", bold: true, color: "#065f46" },
      { type: "text", x: 218, y: 92, text: "{2,6}, {2,10}, {6,10}", size: 9.5 },
      { type: "text", x: 218, y: 122, text: "3 pairs (Total 6/55)", bold: true }
    ]},
    facts: [
      { kind: "norm", name: "Total Pairs", desc: "$n(S) = {^{11}C_2} = 55$." },
      { kind: "vel", name: "Condition", desc: "$4\\mid(a+b)$ and $4\\mid|a-b|$ $\\Rightarrow$ same even parity mod 4." }
    ],
    ncert: "By NCERT Classical Probability, $P(E) = \\frac{n(E)}{n(S)}$. If $4 \\mid (a+b)$ and $4 \\mid (a-b)$, adding shows $4 \\mid 2a$, so $a$ is even and $a \\equiv b$ (both $0$ mod $4$ or both $2$ mod $4$).",
    breakdown: "Multiples of $4$ in $\\{0..10\\}$: $\\{0, 4, 8\\}$ give ${^3C_2}=3$ pairs. Numbers giving remainder $2$ mod $4$: $\\{2, 6, 10\\}$ give ${^3C_2}=3$ pairs. Total $n(E) = 3 + 3 = 6$.",
    solve: "$$P(E) = \\frac{6}{{^{11}C_2}} = \\frac{6}{55}$$Correct option: **(2)**."
  },
  {
    id: "JM-6", src: "EX-JM", srcLabel: "Exercise-JM", num: 6, topic: "T3", qType: "Single Correct",
    question: "For three events $A, B$ and $C$, $P(\\text{Exactly one of }A\\text{ or }B\\text{ occurs}) = P(\\text{Exactly one of }B\\text{ or }C\\text{ occurs}) = P(\\text{Exactly one of }C\\text{ or }A\\text{ occurs}) = \\frac{1}{4}$ and $P(\\text{All the three events occur simultaneously}) = \\frac{1}{16}$. Then the probability that at least one of the events occurs, is: [JM-2017]",
    options: [
      { text: "(1) $3/16$", correct: false },
      { text: "(2) $7/32$", correct: false },
      { text: "(3) $7/16$", correct: true },
      { text: "(4) $7/64$", correct: false }
    ],
    answer: "(3) $7/16$",
    viz: { kind: "venn3", caption: "Sum of pairwise 'exactly one' = 3/4 ⇒ P(A∪B∪C) = 3/8 + 1/16", a: "A", b: "B", c: "C", center: "1/16", onlyA: "P(A∩B')∪", onlyB: "P(B∩A')", onlyC: "Sum = 7/16" },
    facts: [
      { kind: "norm", name: "Exactly-one Formula", desc: "$P(A\\text{ or }B\\text{ only}) = P(A)+P(B)-2P(A\\cap B)$." },
      { kind: "vel", name: "Union Formula", desc: "$P(A\\cup B\\cup C) = \\sum P(A) - \\sum P(A\\cap B) + P(A\\cap B\\cap C)$." }
    ],
    ncert: "Use NCERT 2-event symmetric difference $P((A\\cap B')\\cup(A'\\cap B)) = P(A)+P(B)-2P(A\\cap B)$ and 3-event Inclusion-Exclusion Principle.",
    breakdown: "$P(A)+P(B)-2P(A\\cap B) = \\frac{1}{4}$, $P(B)+P(C)-2P(B\\cap C) = \\frac{1}{4}$, $P(C)+P(A)-2P(C\\cap A) = \\frac{1}{4}$. Adding all three: $2[\\sum P(A) - \\sum P(A\\cap B)] = \\frac{3}{4} \\Rightarrow \\sum P(A) - \\sum P(A\\cap B) = \\frac{3}{8}$.",
    solve: "$$P(A\\cup B\\cup C) = \\left[\\sum P(A) - \\sum P(A\\cap B)\\right] + P(A\\cap B\\cap C) = \\frac{3}{8} + \\frac{1}{16} = \\frac{7}{16}$$Correct option: **(3)**."
  },
  {
    id: "JM-7", src: "EX-JM", srcLabel: "Exercise-JM", num: 7, topic: "T6", qType: "Single Correct",
    question: "A bag contains $4$ red and $6$ black balls. A ball is drawn at random from the bag, its colour is observed and this ball along with two additional balls of the same colour are returned to the bag. If now a ball is drawn at random from the bag, then the probability that this drawn ball is red, is: [JM-2018]",
    options: [
      { text: "(1) $2/5$", correct: true },
      { text: "(2) $1/5$", correct: false },
      { text: "(3) $3/4$", correct: false },
      { text: "(4) $3/10$", correct: false }
    ],
    answer: "(1) $2/5$",
    viz: { kind: "tree", caption: "Polya Urn Total Probability: P(R₂) = 24/120 + 24/120 = 2/5", root: "4R, 6B", branches: [
      { label: "R₁ (6R,6B)", p: "4/10", highlight: true, children: [{ label: "R₂", p: "6/12", highlight: true }, { label: "B₂", p: "6/12" }] },
      { label: "B₁ (4R,8B)", p: "6/10", highlight: true, children: [{ label: "R₂", p: "4/12", highlight: true }, { label: "B₂", p: "8/12" }] }
    ]},
    facts: [
      { kind: "norm", name: "Case 1 (R₁)", desc: "Prob $4/10$; new bag has $6R, 6B$, so $P(R_2\\mid R_1)=6/12$." },
      { kind: "vel", name: "Case 2 (B₁)", desc: "Prob $6/10$; new bag has $4R, 8B$, so $P(R_2\\mid B_1)=4/12$." }
    ],
    ncert: "Partition the first draw into $R_1$ (red) and $B_1$ (black) and apply NCERT Law of Total Probability: $P(R_2) = P(R_1)P(R_2\\mid R_1) + P(B_1)P(R_2\\mid B_1)$.",
    breakdown: "After adding 2 balls of drawn colour, total balls becomes $12$. $P(R_1)=\\frac{4}{10}, P(R_2\\mid R_1)=\\frac{6}{12}$; $P(B_1)=\\frac{6}{10}, P(R_2\\mid B_1)=\\frac{4}{12}$.",
    solve: "$$P(R_2) = \\frac{4}{10}\\cdot\\frac{6}{12} + \\frac{6}{10}\\cdot\\frac{4}{12} = \\frac{48}{120} = \\frac{2}{5}$$Correct option: **(1)**."
  },
  {
    id: "JM-8", src: "EX-JM", srcLabel: "Exercise-JM", num: 8, topic: "T6", qType: "Single Correct",
    question: "An urn contains $5$ red and $2$ green balls. A ball is drawn at random from the urn. If the drawn ball is green, then a red ball is added to the urn and if the drawn ball is red, then a green ball is added to the urn; the original ball is not returned to the urn. Now a second ball is drawn at random from it. The probability that the second ball is red, is: [JM-2019]",
    options: [
      { text: "(1) $26/49$", correct: false },
      { text: "(2) $32/49$", correct: true },
      { text: "(3) $27/49$", correct: false },
      { text: "(4) $21/49$", correct: false }
    ],
    answer: "(2) $32/49$",
    viz: { kind: "tree", caption: "Total Prob (Total stays 7): P(R₂) = 20/49 + 12/49 = 32/49", root: "5R, 2G", branches: [
      { label: "R₁ → 4R,3G", p: "5/7", highlight: true, children: [{ label: "R₂", p: "4/7", highlight: true }] },
      { label: "G₁ → 6R,1G", p: "2/7", highlight: true, children: [{ label: "R₂", p: "6/7", highlight: true }] }
    ]},
    facts: [
      { kind: "norm", name: "If 1st Red", desc: "1R removed, 1G added $\\Rightarrow (4R, 3G)$, $P(R_2\\mid R_1) = 4/7$." },
      { kind: "vel", name: "If 1st Green", desc: "1G removed, 1R added $\\Rightarrow (6R, 1G)$, $P(R_2\\mid G_1) = 6/7$." }
    ],
    ncert: "Apply NCERT Law of Total Probability over mutually exclusive first-draw outcomes $R_1$ and $G_1$.",
    breakdown: "$P(R_1) = \\frac{5}{7} \\implies P(R_2\\mid R_1) = \\frac{4}{7}$; $P(G_1) = \\frac{2}{7} \\implies P(R_2\\mid G_1) = \\frac{6}{7}$.",
    solve: "$$P(R_2) = \\frac{5}{7}\\cdot\\frac{4}{7} + \\frac{2}{7}\\cdot\\frac{6}{7} = \\frac{20+12}{49} = \\frac{32}{49}$$Correct option: **(2)**."
  },
  {
    id: "JM-9", src: "EX-JM", srcLabel: "Exercise-JM", num: 9, topic: "T6", qType: "Single Correct",
    question: "An unbiased coin is tossed. If the outcome is a head then a pair of unbiased dice is rolled and the sum of the numbers obtained on them is noted. If the toss of the coin results in tail then a card from a well-shuffled pack of nine cards numbered $1, 2, 3, \\dots, 9$ is randomly picked and the number on the card is noted. The probability that the noted number is either $7$ or $8$ is: [JM-2019]",
    options: [
      { text: "(1) $13/36$", correct: false },
      { text: "(2) $19/36$", correct: false },
      { text: "(3) $19/72$", correct: true },
      { text: "(4) $15/72$", correct: false }
    ],
    answer: "(3) $19/72$",
    viz: { kind: "tree", caption: "Two-stage Total Probability: Coin → Dice or Cards", root: "Coin", branches: [
      { label: "H (2 Dice)", p: "1/2", highlight: true, children: [{ label: "Sum 7 or 8", p: "11/36", highlight: true }] },
      { label: "T (Cards 1..9)", p: "1/2", highlight: true, children: [{ label: "Card 7 or 8", p: "2/9", highlight: true }] }
    ]},
    facts: [
      { kind: "norm", name: "On Head", desc: "Sum $7$ ($6$ ways) or $8$ ($5$ ways) $\\Rightarrow 11/36$." },
      { kind: "vel", name: "On Tail", desc: "Card $7$ or $8$ out of $\\{1..9\\} \\Rightarrow 2/9 = 8/36$." }
    ],
    ncert: "Using NCERT Law of Total Probability over coin outcomes $H$ and $T$ ($P(H)=P(T)=1/2$).",
    breakdown: "For 2 dice, sum $7$: $6$ outcomes; sum $8$: $5$ outcomes $\\Rightarrow P(E\\mid H)=\\frac{11}{36}$. For 9 cards, $P(E\\mid T)=\\frac{2}{9}$.",
    solve: "$$P(E) = \\frac{1}{2}\\cdot\\frac{11}{36} + \\frac{1}{2}\\cdot\\frac{2}{9} = \\frac{11}{72} + \\frac{8}{72} = \\frac{19}{72}$$Correct option: **(3)**."
  },
  {
    id: "JM-10", src: "EX-JM", srcLabel: "Exercise-JM", num: 10, topic: "T5", qType: "Single Correct",
    question: "If the probability of hitting a target by a shooter, in any shot, is $\\frac{1}{3}$, then the minimum number of independent shots at the target required by him so that the probability of hitting the target at least once is greater than $\\frac{5}{6}$, is: [JM-2019]",
    options: [
      { text: "(1) $6$", correct: false },
      { text: "(2) $5$", correct: true },
      { text: "(3) $4$", correct: false },
      { text: "(4) $3$", correct: false }
    ],
    answer: "(2) $5$",
    viz: { kind: "bars", caption: "P(≥1 hit) = 1 − (2/3)ⁿ vs Threshold 5/6 ≈ 0.833", bars: [
      { label: "n=2", val: 0.556, pLabel: "5/9" },
      { label: "n=3", val: 0.704, pLabel: "19/27" },
      { label: "n=4", val: 0.802, pLabel: "65/81" },
      { label: "n=5", val: 0.868, pLabel: "211/243 > 5/6", highlight: true }
    ]},
    facts: [
      { kind: "norm", name: "Complement Rule", desc: "$P(\\ge 1\\text{ hit}) = 1 - P(\\text{all miss}) = 1 - (2/3)^n$." },
      { kind: "vel", name: "Inequality", desc: "$(3/2)^n > 6 \\Rightarrow n \\ge 5$." }
    ],
    ncert: "By NCERT Independent Trials, $P(\\text{at least one hit in }n\\text{ shots}) = 1 - q^n$ where $q = 1 - p = \\frac{2}{3}$.",
    breakdown: "Require $1 - \\left(\\frac{2}{3}\\right)^n > \\frac{5}{6} \\Leftrightarrow \\left(\\frac{2}{3}\\right)^n < \\frac{1}{6} \\Leftrightarrow \\left(\\frac{3}{2}\\right)^n > 6$.",
    solve: "For $n=4$: $\\left(\\frac{3}{2}\\right)^4 = \\frac{81}{16} = 5.0625 < 6$. For $n=5$: $\\left(\\frac{3}{2}\\right)^5 = \\frac{243}{32} = 7.59375 > 6$. Thus minimum $n = 5$. Correct option: **(2)**."
  },
  {
    id: "JM-11", src: "EX-JM", srcLabel: "Exercise-JM", num: 11, topic: "T2", qType: "Single Correct",
    question: "Let $S = \\{1, 2, \\dots, 20\\}$. A subset $B$ of $S$ is said to be \"nice\", if the sum of the elements of $B$ is $203$. Then the probability that a randomly chosen subset of $S$ is \"nice\" is: [JM-2019]",
    options: [
      { text: "(1) $6/2^{20}$", correct: false },
      { text: "(2) $5/2^{20}$", correct: true },
      { text: "(3) $4/2^{20}$", correct: false },
      { text: "(4) $7/2^{20}$", correct: false }
    ],
    answer: "(2) $5/2^{20}$",
    viz: { kind: "custom", caption: "Sum(B) = 203 ⇔ Sum(S\\B) = 210 − 203 = 7 (5 subsets)", shapes: [
      { type: "rect", x: 24, y: 40, w: 252, h: 118, fill: "#f8fafc", stroke: "#334155" },
      { type: "text", x: 150, y: 60, text: "Total Sum(1..20) = 210 ⇒ Complement Sums to 7", bold: true, color: "#1d4ed8", size: 9.5 },
      { type: "text", x: 150, y: 84, text: "1-element: {7} (1)", size: 9.5 },
      { type: "text", x: 150, y: 104, text: "2-element: {1,6}, {2,5}, {3,4} (3)", size: 9.5 },
      { type: "text", x: 150, y: 124, text: "3-element: {1,2,4} (1)", size: 9.5 },
      { type: "text", x: 150, y: 144, text: "Total nice subsets = 1+3+1 = 5 out of 2²⁰", bold: true, color: "#059669", size: 9.8 }
    ]},
    facts: [
      { kind: "norm", name: "Total Subsets", desc: "$n(S) = 2^{20}$." },
      { kind: "vel", name: "Complement Trick", desc: "Sum$(B)=203 \\Leftrightarrow$ Sum$(S\\setminus B)=210-203=7$." }
    ],
    ncert: "By NCERT Classical Probability, use the bijection $B \\leftrightarrow S\\setminus B$: since $\\sum_{k=1}^{20} k = 210$, counting subsets summing to $203$ equals counting subsets summing to $7$.",
    breakdown: "Subsets of $S$ summing to $7$ are $\\{7\\}$, $\\{1,6\\}$, $\\{2,5\\}$, $\\{3,4\\}$, and $\\{1,2,4\\}$ ($5$ subsets).",
    solve: "$$P(\\text{nice}) = \\frac{5}{2^{20}}$$Correct option: **(2)**."
  },
  {
    id: "JM-12", src: "EX-JM", srcLabel: "Exercise-JM", num: 12, topic: "T2", qType: "Single Correct",
    question: "If a fair die is rolled repeatedly until two $4$'s appear in succession, then the probability that the game ends on the $5^{\\text{th}}$ throw is: [JM-2019]",
    options: [
      { text: "(1) $150/6^5$", correct: false },
      { text: "(2) $175/6^5$", correct: true },
      { text: "(3) $200/6^5$", correct: false },
      { text: "(4) $225/6^5$", correct: false }
    ],
    answer: "(2) $175/6^5$",
    viz: { kind: "custom", caption: "5-throw sequence ending in first '44': (x₁, x₂, ≠4, 4, 4)", shapes: [
      { type: "rect", x: 24, y: 66, w: 44, h: 44, fill: "#dbeafe", stroke: "#1d4ed8", label: "x₁" },
      { type: "rect", x: 76, y: 66, w: 44, h: 44, fill: "#dbeafe", stroke: "#1d4ed8", label: "x₂" },
      { type: "rect", x: 128, y: 66, w: 48, h: 44, fill: "#fef3c7", stroke: "#d97706", label: "≠ 4 (5)" },
      { type: "rect", x: 184, y: 66, w: 42, h: 44, fill: "#dcfce7", stroke: "#059669", label: "4 (1)" },
      { type: "rect", x: 234, y: 66, w: 42, h: 44, fill: "#dcfce7", stroke: "#059669", label: "4 (1)" },
      { type: "text", x: 72, y: 132, text: "(x₁,x₂) ≠ (4,4) → 36−1 = 35", bold: true, size: 9.5 },
      { type: "text", x: 150, y: 156, text: "Favourable = 35 × 5 × 1 × 1 = 175", bold: true, color: "#059669" }
    ]},
    facts: [
      { kind: "norm", name: "Total Outcomes", desc: "5 die throws give $6^5$ equally likely tuples." },
      { kind: "vel", name: "Constraints", desc: "Pos 4,5 = $4$; Pos 3 $\\neq 4$; $(x_1,x_2)\\neq(4,4)$." }
    ],
    ncert: "By NCERT Classical Probability, count $5$-tuples $(x_1, x_2, x_3, x_4, x_5)$ in $\\{1..6\\}^5$ whose first consecutive pair $(4,4)$ occurs at positions $(4,5)$.",
    breakdown: "Must have $x_4 = x_5 = 4$ ($1\\times 1$ way) and $x_3 \\neq 4$ ($5$ ways). Because $x_3 \\neq 4$, $(x_2,x_3)$ cannot be $(4,4)$, so $(x_1,x_2)$ only needs to avoid $(4,4)$: $6^2 - 1 = 35$ ways.",
    solve: "$$P(\\text{ends on }5^{\\text{th}}\\text{ throw}) = \\frac{35 \\times 5}{6^5} = \\frac{175}{6^5}$$Correct option: **(2)**."
  },
  {
    id: "JM-13", src: "EX-JM", srcLabel: "Exercise-JM", num: 13, topic: "T8", qType: "Single Correct",
    question: "In a game, a man wins Rs $100$ if he gets $5$ or $6$ on a throw of a fair die and loses Rs $50$ for getting any other number on the die. If he decides to throw the die either till he gets a five or a six or to a maximum of three throws, then his expected gain/loss (in rupees) is: [JM-2019]",
    options: [
      { text: "(1) $\\frac{400}{3}$ gain", correct: false },
      { text: "(2) $\\frac{400}{3}$ loss", correct: false },
      { text: "(3) $0$", correct: true },
      { text: "(4) $\\frac{400}{9}$ loss", correct: false }
    ],
    answer: "(3) $0$",
    viz: { kind: "tree", caption: "Stop on {5,6} (+100) else (−50), max 3 throws", root: "Start", branches: [
      { label: "W₁ (+100)", p: "1/3", highlight: true },
      { label: "L₁ (−50)", p: "2/3", children: [{ label: "W₂ (+50 net)", p: "1/3", highlight: true }, { label: "L₂→W₃/L₃", p: "2/3" }] }
    ]},
    facts: [
      { kind: "norm", name: "Distribution of X", desc: "$X=100$ ($1/3$), $50$ ($2/9$), $0$ ($4/27$), $-150$ ($8/27$)." },
      { kind: "vel", name: "NCERT Expectation", desc: "$E(X) = \\sum x_i p_i$." }
    ],
    ncert: "Compute the probability distribution of net gain $X$ and apply NCERT Expected Value $E(X) = \\sum x_i P(X=x_i)$.",
    breakdown: "Let $p = \\frac{1}{3}$ (win $+100$) and $q = \\frac{2}{3}$ (lose $-50$): Throw 1 win: $X=100, P=1/3$; Throw 2 win: $X=50, P=2/9$; Throw 3 win: $X=0, P=4/27$; 3 losses: $X=-150, P=8/27$.",
    solve: "$$E(X) = 100\\left(\\frac{1}{3}\\right) + 50\\left(\\frac{2}{9}\\right) + 0\\left(\\frac{4}{27}\\right) - 150\\left(\\frac{8}{27}\\right) = \\frac{900 + 300 - 1200}{27} = 0$$Correct option: **(3)**."
  },
  {
    id: "JM-14", src: "EX-JM", srcLabel: "Exercise-JM", num: 14, topic: "T4", qType: "Single Correct",
    question: "Suppose that two families each have $2$ children. Assume each child is equally likely to be a boy or a girl independently. What is the conditional probability that all four children are girls given that at least two of them are girls? [JM-2019]",
    options: [
      { text: "(1) $1/11$", correct: true },
      { text: "(2) $1/17$", correct: false },
      { text: "(3) $1/10$", correct: false },
      { text: "(4) $1/12$", correct: false }
    ],
    answer: "(1) $1/11$",
    viz: { kind: "venn2", caption: "4 independent children (2⁴ = 16 outcomes): E ⊂ F", a: "F: ≥2 Girls (11)", b: "E: 4 Girls (1)", onlyA: "10", both: "1", onlyB: "0", neither: "≤1 Girl: 5" },
    facts: [
      { kind: "norm", name: "Sample Space", desc: "$2^4 = 16$ equally likely $4$-tuples of $(B,G)$." },
      { kind: "vel", name: "Reduced Space", desc: "$n(F) = \\binom{4}{2}+\\binom{4}{3}+\\binom{4}{4} = 11$." }
    ],
    ncert: "By NCERT Conditional Probability, $P(E\\mid F) = \\frac{P(E\\cap F)}{P(F)} = \\frac{n(E\\cap F)}{n(F)}$ when all $16$ child-outcomes are equally likely.",
    breakdown: "Let $E$ be 'all 4 girls' ($n(E)=\\binom{4}{4}=1$) and $F$ be 'at least 2 girls' ($n(F) = 16 - \\binom{4}{0} - \\binom{4}{1} = 16 - 1 - 4 = 11$). Since $E \\subset F$, $E\\cap F = E$.",
    solve: "$$P(E\\mid F) = \\frac{n(E)}{n(F)} = \\frac{1}{11}$$Correct option: **(1)**."
  },
  {
    id: "JM-15", src: "EX-JM", srcLabel: "Exercise-JM", num: 15, topic: "T2", qType: "Single Correct",
    question: "Three of the six vertices of a regular hexagon are chosen at random. The probability that the triangle with these vertices is equilateral, equals: [JM-2019]",
    options: [
      { text: "(1) $3/10$", correct: false },
      { text: "(2) $1/10$", correct: true },
      { text: "(3) $3/20$", correct: false },
      { text: "(4) $1/5$", correct: false }
    ],
    answer: "(2) $1/10$",
    viz: { kind: "custom", caption: "2 Equilateral triangles Δ₁₃₅, Δ₂₄₆ out of C(6,3)=20", shapes: [
      { type: "circle", cx: 150, cy: 100, r: 58, fill: "#f8fafc", stroke: "#94a3b8" },
      { type: "path", d: "M 150 42 L 200 129 L 100 129 Z", fill: "rgba(37,99,235,0.16)", stroke: "#1d4ed8", width: 1.8 },
      { type: "path", d: "M 150 158 L 200 71 L 100 71 Z", fill: "rgba(5,150,105,0.16)", stroke: "#059669", width: 1.8 },
      { type: "text", x: 150, y: 176, text: "2 equilateral / 20 total triangles = 1/10", bold: true, color: "#1d4ed8" }
    ]},
    facts: [
      { kind: "norm", name: "Total Triangles", desc: "${^6C_3} = 20$." },
      { kind: "vel", name: "Equilateral", desc: "Alternate vertices $\\{1,3,5\\}$ and $\\{2,4,6\\}$ ($2$ triangles)." }
    ],
    ncert: "By NCERT Classical Probability, $P(E) = \\frac{n(E)}{n(S)}$ where every $3$-vertex selection from the $6$ vertices is equally likely.",
    breakdown: "Total triangles $= {^6C_3} = 20$. Only two choices skip every second vertex around the regular hexagon to form equal $60^{\\circ}$ sides: $\\Delta V_1 V_3 V_5$ and $\\Delta V_2 V_4 V_6$.",
    solve: "$$P(\\text{equilateral}) = \\frac{2}{20} = \\frac{1}{10}$$Correct option: **(2)**."
  },
  {
    id: "JM-16", src: "EX-JM", srcLabel: "Exercise-JM", num: 16, topic: "T8", qType: "Single Correct",
    question: "In a workshop, there are five machines and the probability of any one of them to be out of service on a day is $\\frac{1}{4}$. If the probability that at most two machines will be out of service on the same day is $\\left(\\frac{3}{4}\\right)^3 k$, then $k$ is equal to: [JM-2020]",
    options: [
      { text: "(1) $17/2$", correct: false },
      { text: "(2) $4$", correct: false },
      { text: "(3) $17/8$", correct: true },
      { text: "(4) $17/4$", correct: false }
    ],
    answer: "(3) $17/8$",
    viz: { kind: "bars", caption: "Binomial B(5, 1/4): at most 2 failures (X=0,1,2)", bars: [
      { label: "X=0", val: 243, pLabel: "243/1024", highlight: true },
      { label: "X=1", val: 405, pLabel: "405/1024", highlight: true },
      { label: "X=2", val: 270, pLabel: "270/1024", highlight: true },
      { label: "X=3", val: 90, pLabel: "90/1024" },
      { label: "X=4", val: 15, pLabel: "15/1024" }
    ]},
    facts: [
      { kind: "norm", name: "Binomial Law", desc: "$n=5$, $p=1/4$, $q=3/4$." },
      { kind: "vel", name: "At Most 2", desc: "$P(X\\le 2) = P(0)+P(1)+P(2)$." }
    ],
    ncert: "Using NCERT Binomial Distribution with $n = 5$ machines, $p = \\frac{1}{4}$ (out of service), $q = \\frac{3}{4}$ (working).",
    breakdown: "$P(X\\le 2) = {^5C_0}\\left(\\frac{3}{4}\\right)^5 + {^5C_1}\\left(\\frac{1}{4}\\right)\\left(\\frac{3}{4}\\right)^4 + {^5C_2}\\left(\\frac{1}{4}\\right)^2\\left(\\frac{3}{4}\\right)^3$.",
    solve: "$$P(X\\le 2) = \\left(\\frac{3}{4}\\right)^3 \\left(\\frac{9}{16} + \\frac{15}{16} + \\frac{10}{16}\\right) = \\left(\\frac{3}{4}\\right)^3\\cdot\\frac{34}{16} = \\left(\\frac{3}{4}\\right)^3\\cdot\\frac{17}{8}$$Thus $k = \\frac{17}{8}$. Correct option: **(3)**."
  },
  {
    id: "JM-17", src: "EX-JM", srcLabel: "Exercise-JM", num: 17, topic: "T2", qType: "Single Correct",
    question: "If $10$ different balls are to be placed in $4$ distinct boxes at random, then the probability that two of these boxes contain exactly $2$ and $3$ balls is: [JM-2020]",
    options: [
      { text: "(1) $945/2^{11}$", correct: false },
      { text: "(2) $965/2^{11}$", correct: false },
      { text: "(3) $945/2^{10}$", correct: true },
      { text: "(4) $965/2^{10}$", correct: false }
    ],
    answer: "(3) $945/2^{10}$",
    viz: { kind: "custom", caption: "Box partition: choose 2 boxes for sizes (2,3), rest 5 balls → other 2", shapes: [
      { type: "rect", x: 24, y: 50, w: 56, h: 66, fill: "#dcfce7", stroke: "#059669", label: "Box A: 2" },
      { type: "rect", x: 90, y: 50, w: 56, h: 66, fill: "#dbeafe", stroke: "#1d4ed8", label: "Box B: 3" },
      { type: "rect", x: 158, y: 50, w: 120, h: 66, fill: "#fef3c7", stroke: "#d97706", label: "Other 2 boxes: 2⁵" },
      { type: "text", x: 150, y: 148, text: "NTA Official Key: (⁴P₂ · ¹⁰C₂ · ⁸C₃ · 2⁵) / 4¹⁰ = 945 / 2¹⁰", bold: true, color: "#059669", size: 9.2 }
    ]},
    facts: [
      { kind: "norm", name: "Total Placements", desc: "Each of $10$ balls has $4$ choices $\\Rightarrow 4^{10} = 2^{20}$." },
      { kind: "grav", name: "Key Note", desc: "Official NTA formula gives $945/2^{10}$; subtracting $(2,3,2,3)$ overlap gives $17\\cdot 945/2^{15}$." }
    ],
    ncert: "By NCERT Classical Probability and Permutations & Combinations, select $2$ distinct boxes in order ($4\\times 3$ ways), put $2$ and $3$ balls in them, and distribute the remaining $5$ balls into the remaining $2$ boxes.",
    breakdown: "Following the standard JEE Main solution: $n(E) = (4\\times 3)\\cdot {^{10}C_2}\\cdot {^8C_3}\\cdot 2^5 = 12\\cdot 45\\cdot 56\\cdot 2^5$, while $n(S) = 4^{10} = 2^{20}$. (Exact inclusion-exclusion correcting the $(2,3,2,3)$ overlap yields $17\\cdot 945/2^{15}$.)",
    solve: "$$P = \\frac{12\\cdot 45\\cdot 56\\cdot 2^5}{2^{20}} = \\frac{3\\cdot 45\\cdot 7\\cdot 2^3}{2^{13}} = \\frac{945}{2^{10}}$$NTA Official Key: **(3)**."
  },
  {
    id: "JM-18", src: "EX-JM", srcLabel: "Exercise-JM", num: 18, topic: "T5", qType: "Single Correct",
    question: "A box contains $20$ cards numbered/labelled with $10$ cards as $A$ and $10$ cards as $B$. Cards are drawn at random, one by one with replacement, until a second $A$-card is obtained. Then the probability that the second $A$-card appears before the third $B$-card is: [JM-2020]",
    options: [
      { text: "(1) $11/16$", correct: true },
      { text: "(2) $13/16$", correct: false },
      { text: "(3) $9/16$", correct: false },
      { text: "(4) $15/16$", correct: false }
    ],
    answer: "(1) $11/16$",
    viz: { kind: "tree", caption: "Stop when 2nd A arrives before 3rd B (p=q=1/2)", root: "Start", branches: [
      { label: "AA (len 2)", p: "1/4", highlight: true },
      { label: "ABA, BAA (len 3)", p: "2/8", highlight: true },
      { label: "Perm(A,B,B)+A (len 4)", p: "3/16", highlight: true }
    ]},
    facts: [
      { kind: "norm", name: "Each Draw", desc: "$P(A) = 10/20 = 1/2$, $P(B) = 1/2$ (with replacement)." },
      { kind: "vel", name: "Stopping States", desc: "2nd A at draw 2, 3, or 4 (at most two B's)." }
    ],
    ncert: "Sum probabilities of mutually exclusive independent sequences where $2$nd $A$ appears on draw $2$, $3$, or $4$ (so $<3$ $B$'s appear).",
    breakdown: "Draw 2 ($AA$): $\\left(\\frac{1}{2}\\right)^2 = \\frac{1}{4}$. Draw 3 ($ABA, BAA$): $2\\left(\\frac{1}{2}\\right)^3 = \\frac{1}{4}$. Draw 4 ($ABBA, BABA, BBAA$): $\\binom{3}{1}\\left(\\frac{1}{2}\\right)^4 = \\frac{3}{16}$.",
    solve: "$$P = \\frac{1}{4} + \\frac{1}{4} + \\frac{3}{16} = \\frac{11}{16}$$Correct option: **(1)**."
  },
  {
    id: "JM-19", src: "EX-JM", srcLabel: "Exercise-JM", num: 19, topic: "T2", qType: "Single Correct",
    question: "Four fair dice are thrown independently and the numbers shown are taken as entries of a $2\\times 2$ matrix. The probability that all four entries are distinct and the matrix is non-singular is: [JM-2021]",
    options: [
      { text: "(1) $45/162$", correct: false },
      { text: "(2) $23/81$", correct: false },
      { text: "(3) $22/81$", correct: false },
      { text: "(4) $43/162$", correct: true }
    ],
    answer: "(4) $43/162$",
    viz: { kind: "custom", caption: "4 distinct entries in {1..6}: P(6,4)=360 minus 16 singular = 344", shapes: [
      { type: "rect", x: 30, y: 46, w: 96, h: 90, fill: "#eff6ff", stroke: "#1d4ed8" },
      { type: "text", x: 78, y: 78, text: "[ a   b ]", bold: true, size: 12 },
      { type: "text", x: 78, y: 102, text: "[ c   d ]", bold: true, size: 12 },
      { type: "text", x: 78, y: 124, text: "ad ≠ bc", bold: true, color: "#059669" },
      { type: "rect", x: 142, y: 46, w: 136, h: 90, fill: "#fef3c7", stroke: "#d97706" },
      { type: "text", x: 210, y: 74, text: "Distinct: ⁶P₄ = 360", bold: true, size: 9.5 },
      { type: "text", x: 210, y: 94, text: "Singular (ad=bc): 16", size: 9.5 },
      { type: "text", x: 210, y: 116, text: "1·6=2·3 (8), 2·6=3·4 (8)", size: 9 }
    ]},
    facts: [
      { kind: "norm", name: "All Distinct", desc: "${^6P_4} = 6\\times 5\\times 4\\times 3 = 360$ matrices out of $6^4=1296$." },
      { kind: "vel", name: "Singular Equalities", desc: "Only $1\\cdot 6 = 2\\cdot 3$ and $2\\cdot 6 = 3\\cdot 4$ occur." }
    ],
    ncert: "By NCERT Classical Probability, count $2\\times 2$ matrices with $4$ distinct entries in $\\{1..6\\}$ and subtract those where $\\text{det} = ad - bc = 0$.",
    breakdown: "Total matrices $= 6^4 = 1296$. Distinct-entry matrices $= {^6P_4} = 360$. Singular distinct cases ($ad=bc$): either $\\{a,d\\},\\{b,c\\} = \\{1,6\\},\\{2,3\\}$ ($2\\times 2\\times 2 = 8$ ways) or $\\{2,6\\},\\{3,4\\}$ ($8$ ways), total $16$ singular matrices.",
    solve: "$$P = \\frac{360 - 16}{1296} = \\frac{344}{1296} = \\frac{43}{162}$$Correct option: **(4)**."
  },
  {
    id: "JM-20", src: "EX-JM", srcLabel: "Exercise-JM", num: 20, topic: "T2", qType: "Single Correct",
    question: "The probability that a randomly selected $2$-digit number belongs to the set $\\{n \\in N : (2^n - 2)\\text{ is a multiple of }3\\}$ is equal to: [JM-2021]",
    options: [
      { text: "(1) $1/6$", correct: false },
      { text: "(2) $2/3$", correct: false },
      { text: "(3) $1/2$", correct: true },
      { text: "(4) $1/3$", correct: false }
    ],
    answer: "(3) $1/2$",
    viz: { kind: "bars", caption: "2-digit numbers n ∈ {10..99} (90 total): 3 | (2ⁿ−2) ⇔ n odd", bars: [
      { label: "n even (45)", val: 45, pLabel: "2ⁿ−2 ≡ −1 mod 3" },
      { label: "n odd (45)", val: 45, pLabel: "2ⁿ−2 ≡ 0 mod 3", highlight: true }
    ]},
    facts: [
      { kind: "norm", name: "2-Digit Sample Space", desc: "$n \\in \\{10, 11, \\dots, 99\\} \\Rightarrow n(S) = 90$." },
      { kind: "vel", name: "Mod 3 Test", desc: "$2^n - 2 \\equiv (-1)^n - 2 \\pmod 3$, divisible by $3$ iff $n$ is odd." }
    ],
    ncert: "Using NCERT Classical Probability, test $2^n - 2 = (3-1)^n - 2$ modulo $3$ via Binomial expansion.",
    breakdown: "$(3-1)^n - 2 = 3k + (-1)^n - 2$. For $n$ even: $(-1)^n - 2 = -1$ (not divisible by $3$). For $n$ odd: $(-1)^n - 2 = -3$ (multiple of $3$). Among $90$ two-digit numbers, $45$ are odd.",
    solve: "$$P = \\frac{45}{90} = \\frac{1}{2}$$Correct option: **(3)**."
  },
  {
    id: "JM-21", src: "EX-JM", srcLabel: "Exercise-JM", num: 21, topic: "T8", qType: "Numerical",
    question: "A bag contains $4$ white and $6$ black balls. Three balls are drawn at random from the bag. Let $X$ be the number of white balls among the drawn balls. If $\\sigma^2$ is the variance of $X$, then $100\\sigma^2$ is equal to _________. [JM-2022]",
    options: [],
    answer: "$56$",
    viz: { kind: "bars", caption: "X = # White Balls drawn (3 without replacement from 4W, 6B)", bars: [
      { label: "X=0", val: 20, pLabel: "1/6", highlight: true },
      { label: "X=1", val: 60, pLabel: "1/2", highlight: true },
      { label: "X=2", val: 36, pLabel: "3/10", highlight: true },
      { label: "X=3", val: 4, pLabel: "1/30", highlight: true }
    ]},
    facts: [
      { kind: "norm", name: "PMF of X", desc: "$P(0)=1/6,\\; P(1)=1/2,\\; P(2)=3/10,\\; P(3)=1/30$." },
      { kind: "vel", name: "NCERT Variance", desc: "$\\sigma^2 = E(X^2) - [E(X)]^2$." }
    ],
    ncert: "Construct the probability distribution of random variable $X$ (NCERT Class 12 Ch. 13) and compute $\\text{Var}(X) = \\sum x_i^2 p_i - (\\sum x_i p_i)^2$.",
    breakdown: "$n(S) = {^{10}C_3} = 120$. $P(X=0)=\\frac{{^6C_3}}{120}=\\frac{1}{6}$, $P(X=1)=\\frac{{^4C_1}{^6C_2}}{120}=\\frac{1}{2}$, $P(X=2)=\\frac{{^4C_2}{^6C_1}}{120}=\\frac{3}{10}$, $P(X=3)=\\frac{{^4C_3}}{120}=\\frac{1}{30}$.",
    solve: "$$E(X) = 1\\left(\\frac{1}{2}\\right) + 2\\left(\\frac{3}{10}\\right) + 3\\left(\\frac{1}{30}\\right) = 1.2$$$$E(X^2) = 1\\left(\\frac{1}{2}\\right) + 4\\left(\\frac{3}{10}\\right) + 9\\left(\\frac{1}{30}\\right) = 2.0$$$$\\sigma^2 = 2.0 - (1.2)^2 = 0.56 \\Rightarrow 100\\sigma^2 = 56$$"
  },
  {
    id: "JM-22", src: "EX-JM", srcLabel: "Exercise-JM", num: 22, topic: "T2", qType: "Single Correct",
    question: "The probability that a randomly chosen relation on the set $S = \\{x, y\\}$ is both symmetric and transitive is: [JM-2022]",
    options: [
      { text: "(A) $5/16$", correct: true },
      { text: "(B) $9/16$", correct: false },
      { text: "(C) $11/16$", correct: false },
      { text: "(D) $13/16$", correct: false }
    ],
    answer: "(A) $5/16$",
    viz: { kind: "custom", caption: "Relations on {x,y}: 2⁴=16 total; 5 symmetric & transitive", shapes: [
      { type: "rect", x: 24, y: 40, w: 124, h: 112, fill: "#dcfce7", stroke: "#059669" },
      { type: "text", x: 86, y: 62, text: "No (x,y), (y,x):", bold: true, color: "#065f46" },
      { type: "text", x: 86, y: 84, text: "∅, {(x,x)}, {(y,y)}", size: 9.2 },
      { type: "text", x: 86, y: 102, text: "{(x,x), (y,y)}", size: 9.2 },
      { type: "text", x: 86, y: 128, text: "4 relations", bold: true },
      { type: "rect", x: 158, y: 40, w: 120, h: 112, fill: "#dbeafe", stroke: "#1d4ed8" },
      { type: "text", x: 218, y: 62, text: "Has (x,y) & (y,x):", bold: true, color: "#1e40af" },
      { type: "text", x: 218, y: 90, text: "Transitivity forces", size: 9 },
      { type: "text", x: 218, y: 106, text: "both (x,x) & (y,y)", size: 9 },
      { type: "text", x: 218, y: 128, text: "1 relation (Total 5/16)", bold: true }
    ]},
    facts: [
      { kind: "norm", name: "Total Relations", desc: "$S\\times S$ has $4$ pairs $\\Rightarrow 2^4 = 16$ relations." },
      { kind: "vel", name: "Sym & Trans", desc: "$4$ diagonal subsets + full $S\\times S$ ($5$ total)." }
    ],
    ncert: "By NCERT Classical Probability, count subsets $R \\subseteq S\\times S$ satisfying both symmetry and transitivity.",
    breakdown: "Symmetric relations split into two cases: (1) $(x,y),(y,x)\\notin R$: any subset of $\\{(x,x),(y,y)\\}$ is transitive ($2^2=4$ relations); (2) $(x,y),(y,x)\\in R$: transitivity forces $(x,x),(y,y)\\in R$, giving $1$ relation ($S\\times S$).",
    solve: "$$P = \\frac{4 + 1}{16} = \\frac{5}{16}$$Correct option: **(A)**."
  },
  {
    id: "JM-23", src: "EX-JM", srcLabel: "Exercise-JM", num: 23, topic: "T2", qType: "Single Correct",
    question: "Let $N$ denote the sum of the numbers obtained when two fair dice are rolled. If the probability that $N-2$, $\\sqrt{3N}$, $N+2$ are in geometric progression is $\\frac{k}{48}$, then $k$ is equal to: [JM-2023]",
    options: [
      { text: "(1) $2$", correct: false },
      { text: "(2) $4$", correct: true },
      { text: "(3) $16$", correct: false },
      { text: "(4) $8$", correct: false }
    ],
    answer: "(2) $4$",
    viz: { kind: "bars", caption: "Two-dice sum N: (√(3N))² = (N−2)(N+2) ⇒ N=4 only (3/36)", bars: [
      { label: "N=2", val: 1, pLabel: "1/36" },
      { label: "N=3", val: 2, pLabel: "2/36" },
      { label: "N=4", val: 3, pLabel: "3/36 = 4/48", highlight: true },
      { label: "N=5", val: 4, pLabel: "4/36" },
      { label: "N=6", val: 5, pLabel: "5/36" },
      { label: "N=7", val: 6, pLabel: "6/36" }
    ]},
    facts: [
      { kind: "norm", name: "GP Condition", desc: "$(\\sqrt{3N})^2 = (N-2)(N+2) \\Rightarrow N^2 - 3N - 4 = 0$." },
      { kind: "vel", name: "Valid Sum", desc: "$N = 4 \\in \\{2..12\\}$ has $3$ dice pairs: $(1,3),(2,2),(3,1)$." }
    ],
    ncert: "Solve the GP relation $b^2 = ac$ to find valid sums $N \\in \\{2..12\\}$, then apply NCERT Classical Probability over $n(S) = 36$.",
    breakdown: "$3N = N^2 - 4 \\Rightarrow (N-4)(N+1) = 0$. Since $N\\ge 2$, only $N = 4$ satisfies the condition (giving positive GP terms $2, 2\\sqrt{3}, 6$). Pairs summing to $4$: $(1,3), (2,2), (3,1)$.",
    solve: "$$P(N=4) = \\frac{3}{36} = \\frac{1}{12} = \\frac{4}{48} \\Rightarrow k = 4$$Correct option: **(2)**."
  },
  {
    id: "JM-24", src: "EX-JM", srcLabel: "Exercise-JM", num: 24, topic: "T5", qType: "Single Correct",
    question: "A fair die is thrown until $2$ appears. Then the probability that $2$ appears in an even number of throws is: [JM-2024]",
    options: [
      { text: "(1) $5/6$", correct: false },
      { text: "(2) $1/6$", correct: false },
      { text: "(3) $5/11$", correct: true },
      { text: "(4) $6/11$", correct: false }
    ],
    answer: "(3) $5/11$",
    viz: { kind: "tree", caption: "First 2 on throw 2, 4, 6, ... (Geometric Series)", root: "Die", branches: [
      { label: "Throw 1: 2", p: "1/6" },
      { label: "Throw 1 ≠2", p: "5/6", highlight: true, children: [{ label: "Throw 2: 2 (Win)", p: "1/6", highlight: true }, { label: "Repeat cycle", p: "5/6" }] }
    ]},
    facts: [
      { kind: "norm", name: "Trial Probabilities", desc: "$p = 1/6$ (get $2$), $q = 5/6$ (not $2$)." },
      { kind: "vel", name: "Infinite GP", desc: "$qp + q^3p + q^5p + \\dots = \\frac{qp}{1-q^2}$." }
    ],
    ncert: "Using NCERT Independent Trials and Infinite Geometric Progression sum $S_\\infty = \\frac{a}{1-r}$.",
    breakdown: "Getting first $2$ on an even throw ($2^{\\text{nd}}, 4^{\\text{th}}, 6^{\\text{th}}, \\dots$) means independent failures precede it: $P = qp + q^3p + q^5p + \\dots$ with $p = \\frac{1}{6}$, $q = \\frac{5}{6}$.",
    solve: "$$P = \\frac{qp}{1 - q^2} = \\frac{(5/6)(1/6)}{1 - 25/36} = \\frac{5/36}{11/36} = \\frac{5}{11}$$Correct option: **(3)**."
  },
  {
    id: "JM-25", src: "EX-JM", srcLabel: "Exercise-JM", num: 25, topic: "T2", qType: "Single Correct",
    question: "If a $2\\times 2$ matrix is formed with entries chosen randomly from the set $\\{0, 1\\}$, then the probability that the matrix is invertible is: [JM-2025]",
    options: [
      { text: "(1) $5/8$", correct: false },
      { text: "(2) $3/16$", correct: false },
      { text: "(3) $1/8$", correct: false },
      { text: "(4) $3/8$", correct: true }
    ],
    answer: "(4) $3/8$",
    viz: { kind: "custom", caption: "2×2 binary matrices: 6 invertible (|ad−bc|=1) out of 16", shapes: [
      { type: "rect", x: 26, y: 44, w: 116, h: 108, fill: "#dcfce7", stroke: "#059669" },
      { type: "text", x: 84, y: 66, text: "ad=1, bc=0", bold: true, color: "#065f46" },
      { type: "text", x: 84, y: 90, text: "a=d=1 (1 way)", size: 9.5 },
      { type: "text", x: 84, y: 110, text: "(b,c)≠(1,1) (3 ways)", size: 9.5 },
      { type: "text", x: 84, y: 132, text: "3 matrices", bold: true },
      { type: "rect", x: 158, y: 44, w: 116, h: 108, fill: "#dbeafe", stroke: "#1d4ed8" },
      { type: "text", x: 216, y: 66, text: "ad=0, bc=1", bold: true, color: "#1e40af" },
      { type: "text", x: 216, y: 90, text: "b=c=1 (1 way)", size: 9.5 },
      { type: "text", x: 216, y: 110, text: "(a,d)≠(1,1) (3 ways)", size: 9.5 },
      { type: "text", x: 216, y: 132, text: "3 matrices (Total 6/16)", bold: true }
    ]},
    facts: [
      { kind: "norm", name: "Total Matrices", desc: "$2^4 = 16$ matrices over $\\{0,1\\}$." },
      { kind: "vel", name: "Invertible", desc: "$ad - bc \\neq 0 \\Leftrightarrow (ad, bc) = (1,0)$ or $(0,1)$." }
    ],
    ncert: "By NCERT Classical Probability, a matrix is invertible iff $\\text{det}(A) = ad - bc \\neq 0$.",
    breakdown: "Since $a,b,c,d\\in\\{0,1\\}$, $ad,bc\\in\\{0,1\\}$, so $ad-bc\\neq 0$ only when $ad=1, bc=0$ ($1\\times 3 = 3$ ways) or $ad=0, bc=1$ ($3\\times 1 = 3$ ways).",
    solve: "$$P(\\text{invertible}) = \\frac{3 + 3}{16} = \\frac{6}{16} = \\frac{3}{8}$$Correct option: **(4)**."
  }
];
