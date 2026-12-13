window.PROB_JA = [
  {
    id: "JA-1", src: "EX-JA", srcLabel: "Exercise-JA", num: 1, topic: "T5", qType: "Numerical",
    question: "Three events $E_1, E_2, E_3$ are mutually independent with $P(\\text{only } E_1) = \\alpha$, $P(\\text{only } E_2) = \\beta$, $P(\\text{only } E_3) = \\gamma$, and $P(\\text{none occurs}) = p$. If $(\\alpha - 2\\beta)p = \\alpha\\beta$ and $(\\beta - 3\\gamma)p = 2\\beta\\gamma$, and all event probabilities lie in $(0,1)$, find $\\frac{P(E_1)}{P(E_3)}$. [JA-2013]",
    options: [],
    answer: "$6$",
    viz: { kind: "venn3", caption: "Independent events E₁, E₂, E₃: ratios α/p = x/(1−x) etc.", a: "E₁ (x=6z)", b: "E₂ (y=3z)", c: "E₃ (z)", center: "xyz", onlyA: "α", onlyB: "β", onlyC: "γ" },
    facts: [
      { kind: "norm", name: "Independence", desc: "Let $P(E_1)=x,\\; P(E_2)=y,\\; P(E_3)=z$." },
      { kind: "vel", name: "Ratios to p", desc: "$\\frac{\\alpha}{p} = \\frac{x}{1-x}$, $\\frac{\\beta}{p} = \\frac{y}{1-y}$, $\\frac{\\gamma}{p} = \\frac{z}{1-z}$." }
    ],
    ncert: "If $E_1, E_2, E_3$ are mutually independent, their complements are also independent: $\\alpha = x(1-y)(1-z)$ and $p = (1-x)(1-y)(1-z)$, so $\\frac{\\alpha}{p} = \\frac{x}{1-x}$, etc.",
    breakdown: "Divide $(\\alpha - 2\\beta)p = \\alpha\\beta$ by $p^2$: $\\frac{x}{1-x} - \\frac{2y}{1-y} = \\frac{xy}{(1-x)(1-y)} \\Rightarrow x(1-y)-2y(1-x)=xy \\Rightarrow x = 2y$.",
    solve: "Similarly, dividing $(\\beta - 3\\gamma)p = 2\\beta\\gamma$ by $p^2$ gives $y(1-z)-3z(1-y)=2yz \\Rightarrow y = 3z$.$$\\frac{P(E_1)}{P(E_3)} = \\frac{x}{z} = \\frac{2(3z)}{z} = 6$$"
  },
  {
    id: "JA-2", src: "EX-JA", srcLabel: "Exercise-JA", num: 2, topic: "T7", qType: "Comprehension",
    question: "[Paragraph Q2–3] Three boxes $B_1, B_2, B_3$ contain balls as: $B_1(1W, 3R, 2B)$, $B_2(2W, 3R, 4B)$, $B_3(3W, 4R, 5B)$. A box is chosen at random and two balls are drawn from it without replacement. If the drawn balls are $1$ white and $1$ red, then the probability that they came from box $B_2$ is: [JA-2013]",
    options: [
      { text: "(A) $116/181$", correct: false },
      { text: "(B) $126/181$", correct: false },
      { text: "(C) $65/181$", correct: false },
      { text: "(D) $55/181$", correct: true }
    ],
    answer: "(D) $55/181$",
    viz: { kind: "tree", caption: "Bayes' Theorem: B₂ posterior given 1W & 1R drawn", root: "Box (1/3)", branches: [
      { label: "B₁ (6 balls)", p: "1/3", children: [{ label: "1W,1R", p: "3/15 = 1/5" }] },
      { label: "B₂ (9 balls)", p: "1/3", highlight: true, children: [{ label: "1W,1R", p: "6/36 = 1/6", highlight: true }] },
      { label: "B₃ (12 balls)", p: "1/3", children: [{ label: "1W,1R", p: "12/66 = 2/11" }] }
    ]},
    facts: [
      { kind: "norm", name: "Likelihoods", desc: "$P(E\\mid B_1)=1/5,\\; P(E\\mid B_2)=1/6,\\; P(E\\mid B_3)=2/11$." },
      { kind: "vel", name: "NCERT Bayes", desc: "$P(B_2\\mid E) = \\frac{P(B_2)P(E\\mid B_2)}{\\sum P(B_i)P(E\\mid B_i)}$." }
    ],
    ncert: "Apply NCERT Bayes' Theorem over equally likely priors $P(B_1)=P(B_2)=P(B_3)=\\frac{1}{3}$.",
    breakdown: "$P(E\\mid B_1)=\\frac{1\\cdot 3}{{^6C_2}}=\\frac{1}{5}$, $P(E\\mid B_2)=\\frac{2\\cdot 3}{{^9C_2}}=\\frac{1}{6}$, $P(E\\mid B_3)=\\frac{3\\cdot 4}{{^{12}C_2}}=\\frac{2}{11}$.",
    solve: "$$P(B_2\\mid E) = \\frac{1/6}{1/5 + 1/6 + 2/11} = \\frac{55}{66 + 55 + 60} = \\frac{55}{181}$$Correct option: **(D)**."
  },
  {
    id: "JA-3", src: "EX-JA", srcLabel: "Exercise-JA", num: 3, topic: "T5", qType: "Comprehension",
    question: "[Paragraph Q2–3] Using the same three boxes $B_1(1W,3R,2B)$, $B_2(2W,3R,4B)$, $B_3(3W,4R,5B)$, if one ball is drawn from EACH of the boxes $B_1, B_2, B_3$, then the probability that all three drawn balls are of the same colour is: [JA-2013]",
    options: [
      { text: "(A) $82/648$", correct: true },
      { text: "(B) $90/648$", correct: false },
      { text: "(C) $558/648$", correct: false },
      { text: "(D) $566/648$", correct: false }
    ],
    answer: "(A) $82/648$",
    viz: { kind: "bars", caption: "Independent draws (denom 6×9×12 = 648): WWW + RRR + BBB", bars: [
      { label: "All White", val: 6, pLabel: "6/648", highlight: true },
      { label: "All Red", val: 36, pLabel: "36/648", highlight: true },
      { label: "All Black", val: 40, pLabel: "40/648", highlight: true }
    ]},
    facts: [
      { kind: "norm", name: "Total Outcomes", desc: "$6\\times 9\\times 12 = 648$ independent combinations." },
      { kind: "vel", name: "Same Colour", desc: "$P(WWW) + P(RRR) + P(BBB)$." }
    ],
    ncert: "By NCERT Independence across the three boxes, sum the mutually exclusive events $WWW$, $RRR$, and $BBB$.",
    breakdown: "$P(WWW) = \\frac{1\\cdot 2\\cdot 3}{648} = \\frac{6}{648}$; $P(RRR) = \\frac{3\\cdot 3\\cdot 4}{648} = \\frac{36}{648}$; $P(BBB) = \\frac{2\\cdot 4\\cdot 5}{648} = \\frac{40}{648}$.",
    solve: "$$P(\\text{same colour}) = \\frac{6 + 36 + 40}{648} = \\frac{82}{648}$$Correct option: **(A)**."
  },
  {
    id: "JA-4", src: "EX-JA", srcLabel: "Exercise-JA", num: 4, topic: "T2", qType: "Single Correct",
    question: "Three boys and two girls stand in a queue. The probability that the number of boys ahead of every girl is at least one more than the number of girls ahead of her, is: [JA-2014]",
    options: [
      { text: "(A) $1/2$", correct: true },
      { text: "(B) $1/3$", correct: false },
      { text: "(C) $2/3$", correct: false },
      { text: "(D) $3/4$", correct: false }
    ],
    answer: "(A) $1/2$",
    viz: { kind: "custom", caption: "Valid (B,G) queue sequences: 5 out of C(5,2)=10", shapes: [
      { type: "rect", x: 24, y: 40, w: 252, h: 118, fill: "#f8fafc", stroke: "#334155" },
      { type: "text", x: 150, y: 60, text: "Before G₁: ≥1 B | Before G₂: ≥2 B", bold: true, color: "#1d4ed8", size: 9.8 },
      { type: "text", x: 150, y: 84, text: "Pos 1 = B; valid (G₁,G₂) positions:", size: 9.5 },
      { type: "text", x: 150, y: 106, text: "BGBGB, BGBBG, BBGGB, BBGBG, BBBGG", bold: true, color: "#059669", size: 9.5 },
      { type: "text", x: 150, y: 132, text: "5 favourable / 10 total gender patterns = 1/2", bold: true, size: 9.8 }
    ]},
    facts: [
      { kind: "norm", name: "Gender Patterns", desc: "Total patterns of 3B, 2G $= \\frac{5!}{3!2!} = 10$." },
      { kind: "vel", name: "Valid Sequences", desc: "Slot 1 is $B$; $\\ge 2$ boys among first 3 slots ($5$ patterns)." }
    ],
    ncert: "By NCERT Classical Probability, count the equally likely arrangements of $(3B, 2G)$ satisfying $b_1 \\ge 1$ ahead of the $1^{\\text{st}}$ girl and $b_2 \\ge 2$ ahead of the $2^{\\text{nd}}$ girl.",
    breakdown: "Slot $1$ must be $B$. The $2$ girls occupy positions $(2,4), (2,5), (3,4), (3,5)$, or $(4,5)$ — that is, $5$ valid gender sequences (and for each, individuals permute in $3!2!$ ways).",
    solve: "$$P = \\frac{5 \\times 3!2!}{5!} = \\frac{5}{10} = \\frac{1}{2}$$Correct option: **(A)**."
  },
  {
    id: "JA-5", src: "EX-JA", srcLabel: "Exercise-JA", num: 5, topic: "T5", qType: "Comprehension",
    question: "[Paragraph Q5–6] Box 1 contains three cards bearing numbers $1, 2, 3$; Box 2 contains five cards bearing $1, 2, 3, 4, 5$; Box 3 contains seven cards bearing $1, 2, 3, 4, 5, 6, 7$. A card is drawn from each of the boxes independently, bearing $x_1, x_2, x_3$. The probability that $x_1 + x_2 + x_3$ is odd, is: [JA-2014]",
    options: [
      { text: "(A) $29/105$", correct: false },
      { text: "(B) $53/105$", correct: true },
      { text: "(C) $57/105$", correct: false },
      { text: "(D) $1/2$", correct: false }
    ],
    answer: "(B) $53/105$",
    viz: { kind: "bars", caption: "4 Odd-Sum Triples out of 3×5×7 = 105", bars: [
      { label: "O,O,O", val: 24, pLabel: "2·3·4 = 24", highlight: true },
      { label: "O,E,E", val: 12, pLabel: "2·2·3 = 12", highlight: true },
      { label: "E,O,E", val: 9, pLabel: "1·3·3 = 9", highlight: true },
      { label: "E,E,O", val: 8, pLabel: "1·2·4 = 8", highlight: true }
    ]},
    facts: [
      { kind: "norm", name: "Box Parities", desc: "$B_1$: $(2O,1E)$; $B_2$: $(3O,2E)$; $B_3$: $(4O,3E)$." },
      { kind: "vel", name: "Odd Sum Condition", desc: "Either all $3$ odd or $1$ odd & $2$ even." }
    ],
    ncert: "Sum the independent joint probabilities of the $4$ mutually exclusive parity cases giving an odd sum.",
    breakdown: "Total $3\\times 5\\times 7 = 105$. Favourable counts: $(O,O,O)=2\\cdot 3\\cdot 4=24$, $(O,E,E)=2\\cdot 2\\cdot 3=12$, $(E,O,E)=1\\cdot 3\\cdot 3=9$, $(E,E,O)=1\\cdot 2\\cdot 4=8$.",
    solve: "$$P(\\text{odd sum}) = \\frac{24 + 12 + 9 + 8}{105} = \\frac{53}{105}$$Correct option: **(B)**."
  },
  {
    id: "JA-6", src: "EX-JA", srcLabel: "Exercise-JA", num: 6, topic: "T2", qType: "Comprehension",
    question: "[Paragraph Q5–6] Using the same three boxes ($x_1 \\in \\{1..3\\}, x_2 \\in \\{1..5\\}, x_3 \\in \\{1..7\\}$), the probability that $x_1, x_2, x_3$ are in an arithmetic progression is: [JA-2014]",
    options: [
      { text: "(A) $9/105$", correct: false },
      { text: "(B) $10/105$", correct: false },
      { text: "(C) $11/105$", correct: true },
      { text: "(D) $7/105$", correct: false }
    ],
    answer: "(C) $11/105$",
    viz: { kind: "custom", caption: "AP condition 2x₂ = x₁ + x₃: x₁, x₃ must have same parity", shapes: [
      { type: "rect", x: 24, y: 42, w: 120, h: 110, fill: "#dcfce7", stroke: "#059669" },
      { type: "text", x: 84, y: 66, text: "Both Odd:", bold: true, color: "#065f46" },
      { type: "text", x: 84, y: 90, text: "x₁ ∈ {1,3} (2)", size: 9.5 },
      { type: "text", x: 84, y: 110, text: "x₃ ∈ {1,3,5,7} (4)", size: 9.5 },
      { type: "text", x: 84, y: 132, text: "2×4 = 8 triples", bold: true },
      { type: "rect", x: 156, y: 42, w: 120, h: 110, fill: "#dbeafe", stroke: "#1d4ed8" },
      { type: "text", x: 216, y: 66, text: "Both Even:", bold: true, color: "#1e40af" },
      { type: "text", x: 216, y: 90, text: "x₁ ∈ {2} (1)", size: 9.5 },
      { type: "text", x: 216, y: 110, text: "x₃ ∈ {2,4,6} (3)", size: 9.5 },
      { type: "text", x: 216, y: 132, text: "1×3 = 3 triples (Total 11)", bold: true }
    ]},
    facts: [
      { kind: "norm", name: "AP Condition", desc: "$2x_2 = x_1 + x_3$ forces $x_1 \\equiv x_3 \\pmod 2$." },
      { kind: "vel", name: "Range Check", desc: "$1 \\le \\frac{x_1+x_3}{2} \\le \\frac{3+7}{2} = 5$, always inside Box 2!" }
    ],
    ncert: "By NCERT Classical Probability, every same-parity pair $(x_1, x_3)$ uniquely fixes $x_2 = \\frac{x_1+x_3}{2} \\in \\{1,2,3,4,5\\}$.",
    breakdown: "Both $x_1, x_3$ odd: $2\\times 4 = 8$ ways. Both $x_1, x_3$ even: $1\\times 3 = 3$ ways. Total favourable AP triples $= 8 + 3 = 11$.",
    solve: "$$P(\\text{AP}) = \\frac{11}{3\\times 5\\times 7} = \\frac{11}{105}$$Correct option: **(C)**."
  },
  {
    id: "JA-7", src: "EX-JA", srcLabel: "Exercise-JA", num: 7, topic: "T8", qType: "Numerical",
    question: "The minimum number of times a fair coin needs to be tossed, so that the probability of getting at least two heads is at least $0.96$, is _________. [JA-2015]",
    options: [],
    answer: "$8$",
    viz: { kind: "bars", caption: "Binomial P(X ≥ 2) = 1 − (n+1)/2ⁿ ≥ 0.96", bars: [
      { label: "n=6", val: 0.891, pLabel: "57/64 ≈ 0.891" },
      { label: "n=7", val: 0.9375, pLabel: "120/128 = 0.9375" },
      { label: "n=8", val: 0.9648, pLabel: "247/256 ≥ 0.96", highlight: true }
    ]},
    facts: [
      { kind: "norm", name: "Complement", desc: "$P(X\\ge 2) = 1 - P(0) - P(1) = 1 - \\frac{1+n}{2^n}$." },
      { kind: "vel", name: "Bound", desc: "$2^n \\ge 25(n+1)$ holds first at $n=8$." }
    ],
    ncert: "For $n$ fair coin tosses ($p=q=1/2$), use NCERT Binomial Distribution and its complement.",
    breakdown: "$1 - \\frac{1+n}{2^n} \\ge 0.96 \\Leftrightarrow \\frac{n+1}{2^n} \\le \\frac{4}{100} = \\frac{1}{25} \\Leftrightarrow 2^n \\ge 25(n+1)$.",
    solve: "At $n=7$: $2^7 = 128 < 25(8) = 200$. At $n=8$: $2^8 = 256 \\ge 25(9) = 225$.$$\\text{Minimum tosses } n = 8$$"
  },
  {
    id: "JA-8", src: "EX-JA", srcLabel: "Exercise-JA", num: 8, topic: "T7", qType: "Multiple Correct",
    question: "[Paragraph Q8–9] Box I contains $n_1$ red and $n_2$ black balls. Box II contains $n_3$ red and $n_4$ black balls. One of the two boxes is chosen at random and a ball is drawn, which is found to be red. If the probability that this red ball came from Box II is $1/3$, then which of the following can be correct values of $(n_1, n_2, n_3, n_4)$? [JA-2015]",
    options: [
      { text: "(A) $n_1=3,\\; n_2=3,\\; n_3=5,\\; n_4=15$", correct: true },
      { text: "(B) $n_1=3,\\; n_2=6,\\; n_3=10,\\; n_4=50$", correct: true },
      { text: "(C) $n_1=8,\\; n_2=6,\\; n_3=5,\\; n_4=20$", correct: false },
      { text: "(D) $n_1=6,\\; n_2=12,\\; n_3=5,\\; n_4=20$", correct: false }
    ],
    answer: "(A), (B)",
    viz: { kind: "tree", caption: "Bayes P(Box II | R) = 1/3 ⇔ P(R|I) = 2 P(R|II)", root: "Box (1/2)", branches: [
      { label: "Box I", p: "1/2", children: [{ label: "Red", p: "n₁/(n₁+n₂)" }] },
      { label: "Box II", p: "1/2", highlight: true, children: [{ label: "Red", p: "n₃/(n₃+n₄)", highlight: true }] }
    ]},
    facts: [
      { kind: "norm", name: "Bayes Relation", desc: "$\\frac{p_2}{p_1 + p_2} = \\frac{1}{3} \\Leftrightarrow p_1 = 2p_2$." },
      { kind: "vel", name: "Option Check", desc: "(A): $1/2 = 2(1/4)$; (B): $1/3 = 2(1/6)$." }
    ],
    ncert: "By NCERT Bayes' Theorem with $P(\\text{I}) = P(\\text{II}) = \\frac{1}{2}$, set $p_1 = \\frac{n_1}{n_1+n_2}$ and $p_2 = \\frac{n_3}{n_3+n_4}$.",
    breakdown: "$P(\\text{II}\\mid R) = \\frac{p_2}{p_1+p_2} = \\frac{1}{3} \\Rightarrow p_1 = 2p_2$, i.e. $\\frac{n_1}{n_1+n_2} = \\frac{2n_3}{n_3+n_4}$.",
    solve: "Testing options: **(A)** $\\frac{3}{6} = 2\\cdot\\frac{5}{20}$ (True); **(B)** $\\frac{3}{9} = 2\\cdot\\frac{10}{60}$ (True); (C) $\\frac{4}{7} \\neq \\frac{2}{5}$; (D) $\\frac{1}{3} \\neq \\frac{2}{5}$. Correct options: **(A), (B)**."
  },
  {
    id: "JA-9", src: "EX-JA", srcLabel: "Exercise-JA", num: 9, topic: "T6", qType: "Multiple Correct",
    question: "[Paragraph Q8–9] A ball is drawn at random from Box I ($n_1$ red, $n_2$ black) and transferred to Box II without observing its colour. Now a ball is drawn at random from Box I; if the probability that it is red is $\\frac{1}{3}$, then which of the following can be valid values of $(n_1, n_2)$? [JA-2015]",
    options: [
      { text: "(A) $n_1 = 4,\\; n_2 = 6$", correct: false },
      { text: "(B) $n_1 = 2,\\; n_2 = 3$", correct: false },
      { text: "(C) $n_1 = 10,\\; n_2 = 20$", correct: true },
      { text: "(D) $n_1 = 3,\\; n_2 = 6$", correct: true }
    ],
    answer: "(C), (D)",
    viz: { kind: "tree", caption: "Unobserved transfer preserves P(R₂) = n₁/(n₁+n₂) = 1/3", root: "Box I", branches: [
      { label: "Transfer R₁", p: "n₁/N", highlight: true, children: [{ label: "Draw R₂", p: "(n₁−1)/(N−1)", highlight: true }] },
      { label: "Transfer B₁", p: "n₂/N", highlight: true, children: [{ label: "Draw R₂", p: "n₁/(N−1)", highlight: true }] }
    ]},
    facts: [
      { kind: "norm", name: "Total Probability", desc: "$N=n_1+n_2$: $P(R_2) = \\frac{n_1}{N}\\frac{n_1-1}{N-1} + \\frac{n_2}{N}\\frac{n_1}{N-1}$." },
      { kind: "vel", name: "Symmetry Result", desc: "$P(R_2) = \\frac{n_1}{n_1+n_2} = \\frac{1}{3} \\Rightarrow n_2 = 2n_1$." }
    ],
    ncert: "Apply NCERT Law of Total Probability over the unobserved first ball transferred out of Box I ($N = n_1+n_2$).",
    breakdown: "$P(R_2) = \\frac{n_1(n_1-1 + n_2)}{N(N-1)} = \\frac{n_1(N-1)}{N(N-1)} = \\frac{n_1}{n_1+n_2}$.",
    solve: "$$\\frac{n_1}{n_1+n_2} = \\frac{1}{3} \\Rightarrow n_2 = 2n_1$$Only **(C)** $(10, 20)$ and **(D)** $(3, 6)$ satisfy $n_2 = 2n_1$. Correct options: **(C), (D)**."
  },
  {
    id: "JA-10", src: "EX-JA", srcLabel: "Exercise-JA", num: 10, topic: "T7", qType: "Single Correct",
    question: "A computer producing factory has only two plants $T_1$ and $T_2$. Plant $T_1$ produces $20\\%$ and plant $T_2$ produces $80\\%$ of the total computers. $7\\%$ of computers produced in the factory turn out to be defective. It is known that $P(\\text{defective}\\mid T_1) = 10\\,P(\\text{defective}\\mid T_2)$. A computer is chosen at random and found to be NOT defective; the probability that it was produced in plant $T_2$ is: [JA-2016]",
    options: [
      { text: "(A) $36/73$", correct: false },
      { text: "(B) $47/79$", correct: false },
      { text: "(C) $78/93$", correct: true },
      { text: "(D) $75/83$", correct: false }
    ],
    answer: "(C) $78/93$",
    viz: { kind: "tree", caption: "Bayes for Non-Defective: P(T₂ | D') = 0.78 / 0.93 = 78/93", root: "Factory", branches: [
      { label: "T₁ (20%)", p: "0.20", children: [{ label: "D (0.25)", p: "10p" }, { label: "Not D (0.15)", p: "1−10p" }] },
      { label: "T₂ (80%)", p: "0.80", highlight: true, children: [{ label: "D (0.025)", p: "p" }, { label: "Not D (0.78)", p: "1−p", highlight: true }] }
    ]},
    facts: [
      { kind: "norm", name: "Find Defect Rate p", desc: "$0.2(10p) + 0.8(p) = 0.07 \\Rightarrow p = 0.025$." },
      { kind: "vel", name: "NCERT Bayes", desc: "$P(T_2\\mid \\bar{D}) = \\frac{P(T_2)P(\\bar{D}\\mid T_2)}{1 - P(D)}$." }
    ],
    ncert: "Find $p = P(D\\mid T_2)$ using Law of Total Probability, then apply NCERT Bayes' Theorem to the non-defective event $\\bar{D}$.",
    breakdown: "$2.8p = 0.07 \\Rightarrow p = 0.025$, so $P(\\bar{D}\\mid T_2) = 1 - 0.025 = 0.975$ and $P(\\bar{D}) = 1 - 0.07 = 0.93$.",
    solve: "$$P(T_2\\mid \\bar{D}) = \\frac{0.80 \\times 0.975}{0.93} = \\frac{0.78}{0.93} = \\frac{78}{93}$$Correct option: **(C)**."
  },
  {
    id: "JA-11", src: "EX-JA", srcLabel: "Exercise-JA", num: 11, topic: "T8", qType: "Comprehension",
    question: "[Paragraph Q11–12] Football teams $T_1$ and $T_2$ play two independent matches against each other. In each match, probabilities for $T_1$ are: Win $1/2$, Draw $1/6$, Loss $1/3$. Scoring: Win $=3$, Draw $=1$, Loss $=0$ points. Let $X$ and $Y$ be total points of $T_1$ and $T_2$ after $2$ matches. Find $P(X > Y)$: [JA-2016]",
    options: [
      { text: "(A) $1/4$", correct: false },
      { text: "(B) $5/12$", correct: true },
      { text: "(C) $1/2$", correct: false },
      { text: "(D) $7/12$", correct: false }
    ],
    answer: "(B) $5/12$",
    viz: { kind: "tree", caption: "T₁ leads overall (X > Y): WW, WD, or DW", root: "2 Matches", branches: [
      { label: "W₁ (1/2)", p: "1/2", highlight: true, children: [{ label: "W₂ (6 vs 0)", p: "1/2", highlight: true }, { label: "D₂ (4 vs 1)", p: "1/6", highlight: true }] },
      { label: "D₁ (1/6)", p: "1/6", highlight: true, children: [{ label: "W₂ (4 vs 1)", p: "1/2", highlight: true }] }
    ]},
    facts: [
      { kind: "norm", name: "Point Outcomes", desc: "For $T_1$: $WW$ (6 vs 0), $WD/DW$ (4 vs 1)." },
      { kind: "vel", name: "Probabilities", desc: "$P(W)=1/2,\\; P(D)=1/6$ independently each match." }
    ],
    ncert: "List match-pairs giving $X > Y$ and add probabilities using NCERT Independence of the two matches.",
    breakdown: "$X > Y$ happens iff $(W, W)$, $(W, D)$, or $(D, W)$.",
    solve: "$$P(X > Y) = \\left(\\frac{1}{2}\\right)^2 + 2\\left(\\frac{1}{2}\\right)\\left(\\frac{1}{6}\\right) = \\frac{1}{4} + \\frac{1}{6} = \\frac{5}{12}$$Correct option: **(B)**."
  },
  {
    id: "JA-12", src: "EX-JA", srcLabel: "Exercise-JA", num: 12, topic: "T8", qType: "Comprehension",
    question: "[Paragraph Q11–12] For the same football tournament between $T_1$ and $T_2$ ($P(W)=1/2, P(D)=1/6, P(L)=1/3$), find $P(X = Y)$: [JA-2016]",
    options: [
      { text: "(A) $11/36$", correct: false },
      { text: "(B) $1/3$", correct: false },
      { text: "(C) $13/36$", correct: true },
      { text: "(D) $1/2$", correct: false }
    ],
    answer: "(C) $13/36$",
    viz: { kind: "bars", caption: "Tie cases (X = Y): DD (2 vs 2) and WL/LW (3 vs 3)", bars: [
      { label: "D, D", val: 1, pLabel: "1/36", highlight: true },
      { label: "W, L or L, W", val: 12, pLabel: "12/36 = 1/3", highlight: true },
      { label: "X ≠ Y", val: 23, pLabel: "23/36" }
    ]},
    facts: [
      { kind: "norm", name: "Tie Cases", desc: "$(D,D)$ gives $2=2$; $(W,L),(L,W)$ give $3=3$." },
      { kind: "vel", name: "Sum", desc: "$\\frac{1}{36} + 2\\cdot\\frac{1}{2}\\cdot\\frac{1}{3} = \\frac{13}{36}$." }
    ],
    ncert: "Sum the mutually exclusive independent match pairs giving equal total points $X = Y$.",
    breakdown: "$P(D,D) = \\left(\\frac{1}{6}\\right)^2 = \\frac{1}{36}$; $P(W,L) + P(L,W) = 2\\left(\\frac{1}{2}\\right)\\left(\\frac{1}{3}\\right) = \\frac{1}{3}$.",
    solve: "$$P(X = Y) = \\frac{1}{36} + \\frac{1}{3} = \\frac{13}{36}$$Correct option: **(C)**."
  },
  {
    id: "JA-13", src: "EX-JA", srcLabel: "Exercise-JA", num: 13, topic: "T4", qType: "Multiple Correct",
    question: "Let $X$ and $Y$ be two events such that $P(X) = \\frac{1}{3}$, $P(X\\mid Y) = \\frac{1}{2}$, and $P(Y\\mid X) = \\frac{2}{5}$. Then: [JA-2017]",
    options: [
      { text: "(A) $P(X'\\mid Y) = 1/2$", correct: true },
      { text: "(B) $P(X\\cap Y) = 1/5$", correct: false },
      { text: "(C) $P(X\\cup Y) = 2/5$", correct: false },
      { text: "(D) $P(Y) = 4/15$", correct: true }
    ],
    answer: "(A), (D)",
    viz: { kind: "venn2", caption: "P(X)=1/3=5/15, P(X∩Y)=2/15, P(Y)=4/15", a: "X (5/15)", b: "Y (4/15)", onlyA: "3/15", both: "2/15", onlyB: "2/15", neither: "Outside: 8/15" },
    facts: [
      { kind: "norm", name: "Intersection", desc: "$P(X\\cap Y) = P(X)P(Y\\mid X) = \\frac{1}{3}\\cdot\\frac{2}{5} = \\frac{2}{15}$." },
      { kind: "vel", name: "P(Y) & Complement", desc: "$P(Y) = \\frac{2/15}{1/2} = \\frac{4}{15}$, $P(X'\\mid Y) = 1 - P(X\\mid Y)$." }
    ],
    ncert: "Use NCERT Multiplication Theorem $P(X\\cap Y) = P(X)P(Y\\mid X) = P(Y)P(X\\mid Y)$ and conditional complement rule.",
    breakdown: "$P(X\\cap Y) = \\frac{1}{3}\\cdot\\frac{2}{5} = \\frac{2}{15}$ (so (B) is false). $P(Y) = \\frac{P(X\\cap Y)}{P(X\\mid Y)} = \\frac{2/15}{1/2} = \\frac{4}{15}$ (so **(D)** is true). $P(X\\cup Y) = \\frac{5}{15}+\\frac{4}{15}-\\frac{2}{15} = \\frac{7}{15}$ (so (C) is false).",
    solve: "$$P(X'\\mid Y) = 1 - P(X\\mid Y) = 1 - \\frac{1}{2} = \\frac{1}{2}$$Thus **(A)** and **(D)** are correct."
  },
  {
    id: "JA-14", src: "EX-JA", srcLabel: "Exercise-JA", num: 14, topic: "T2", qType: "Single Correct",
    question: "Three randomly chosen non-negative integers $x, y$ and $z$ are found to satisfy the equation $x + y + z = 10$. Then the probability that $z$ is even, is: [JA-2017]",
    options: [
      { text: "(A) $36/55$", correct: false },
      { text: "(B) $6/11$", correct: true },
      { text: "(C) $5/11$", correct: false },
      { text: "(D) $1/2$", correct: false }
    ],
    answer: "(B) $6/11$",
    viz: { kind: "bars", caption: "Solutions for x+y = 10−z at each even z ∈ {0,2,4,6,8,10}", bars: [
      { label: "z=0", val: 11, pLabel: "11", highlight: true },
      { label: "z=2", val: 9, pLabel: "9", highlight: true },
      { label: "z=4", val: 7, pLabel: "7", highlight: true },
      { label: "z=6", val: 5, pLabel: "5", highlight: true },
      { label: "z=8", val: 3, pLabel: "3", highlight: true },
      { label: "z=10", val: 1, pLabel: "1", highlight: true }
    ]},
    facts: [
      { kind: "norm", name: "Total Solutions", desc: "Stars & bars: ${^{10+3-1}C_{3-1}} = {^{12}C_2} = 66$." },
      { kind: "vel", name: "Even z Sum", desc: "$11 + 9 + 7 + 5 + 3 + 1 = 36$." }
    ],
    ncert: "By NCERT Classical Probability, count non-negative integer solutions $(x,y,z)$ via combinations with repetition.",
    breakdown: "Total $n(S) = {^{12}C_2} = 66$. For fixed even $z$, $x+y = 10-z$ has $(11-z)$ non-negative solutions. Summing for $z=0,2,4,6,8,10$: $11+9+7+5+3+1 = 36$.",
    solve: "$$P(z\\text{ even}) = \\frac{36}{66} = \\frac{6}{11}$$Correct option: **(B)**."
  },
  {
    id: "JA-15", src: "EX-JA", srcLabel: "Exercise-JA", num: 15, topic: "T2", qType: "Comprehension",
    question: "[Paragraph Q15–16] There are five students $S_1, S_2, S_3, S_4, S_5$ in a music class and five seats $R_1, R_2, R_3, R_4, R_5$ arranged in a row, where initially $S_i$ is allotted seat $R_i$. On examination day, the students are randomly allotted the five seats. What is the probability that $S_1$ gets the seat $R_1$ and NONE of the remaining four students gets the seat originally allotted to him/her? [JA-2018]",
    options: [
      { text: "(A) $3/40$", correct: true },
      { text: "(B) $1/8$", correct: false },
      { text: "(C) $7/40$", correct: false },
      { text: "(D) $1/5$", correct: false }
    ],
    answer: "(A) $3/40$",
    viz: { kind: "custom", caption: "S₁ → R₁ (fixed), S₂..S₅ deranged: D₄ = 9 out of 5! = 120", shapes: [
      { type: "rect", x: 26, y: 60, w: 46, h: 46, fill: "#dcfce7", stroke: "#059669", label: "S₁→R₁" },
      { type: "rect", x: 84, y: 60, w: 190, h: 46, fill: "#dbeafe", stroke: "#1d4ed8", label: "Derange {S₂,S₃,S₄,S₅}: D₄ = 9" },
      { type: "text", x: 150, y: 136, text: "D₄ = 4!(1 − 1 + 1/2! − 1/3! + 1/4!) = 9", bold: true, color: "#1d4ed8" },
      { type: "text", x: 150, y: 158, text: "Prob = 9 / 120 = 3 / 40", bold: true, color: "#059669" }
    ]},
    facts: [
      { kind: "norm", name: "Total Seating", desc: "$5! = 120$ equally likely permutations." },
      { kind: "vel", name: "Derangement D₄", desc: "$D_4 = 4!(1 - 1 + \\frac{1}{2} - \\frac{1}{6} + \\frac{1}{24}) = 9$." }
    ],
    ncert: "Apply Classical Probability and the Principle of Inclusion-Exclusion (Derangement Formula $D_n$) on the remaining $4$ seats.",
    breakdown: "Fix $S_1$ in $R_1$ ($1$ way), and derange $(S_2, S_3, S_4, S_5)$ across $(R_2, R_3, R_4, R_5)$ in $D_4 = 9$ ways.",
    solve: "$$P = \\frac{9}{5!} = \\frac{9}{120} = \\frac{3}{40}$$Correct option: **(A)**."
  },
  {
    id: "JA-16", src: "EX-JA", srcLabel: "Exercise-JA", num: 16, topic: "T2", qType: "Comprehension",
    question: "[Paragraph Q15–16] For $i = 1, 2, 3, 4$, let $T_i$ denote the event that the students $S_i$ and $S_{i+1}$ do NOT sit adjacent to each other on the day of examination. Then the probability $P(T_1 \\cap T_2 \\cap T_3 \\cap T_4)$ is: [JA-2018]",
    options: [
      { text: "(A) $1/15$", correct: false },
      { text: "(B) $1/10$", correct: false },
      { text: "(C) $7/60$", correct: true },
      { text: "(D) $1/5$", correct: false }
    ],
    answer: "(C) $7/60$",
    viz: { kind: "custom", caption: "Permutations of {1..5} with NO consecutive pair adjacent: 14 / 120", shapes: [
      { type: "rect", x: 24, y: 38, w: 252, h: 122, fill: "#f8fafc", stroke: "#334155" },
      { type: "text", x: 150, y: 58, text: "Group by starting student:", bold: true, color: "#1d4ed8", size: 9.5 },
      { type: "text", x: 150, y: 78, text: "Start 1: 13524, 14253 (2)  |  Start 5: sym (2)", size: 9 },
      { type: "text", x: 150, y: 98, text: "Start 2: 24135, 24153, 25314 (3)  |  Start 4: sym (3)", size: 9 },
      { type: "text", x: 150, y: 118, text: "Start 3: 31425, 31524, 35241, 35142 (4)", size: 9 },
      { type: "text", x: 150, y: 142, text: "Total valid = 2+3+4+3+2 = 14 ⇒ 14/120 = 7/60", bold: true, color: "#059669", size: 9.5 }
    ]},
    facts: [
      { kind: "norm", name: "Total Seating", desc: "$n(S) = 5! = 120$." },
      { kind: "vel", name: "Adjacency Free", desc: "Count permutations of $\\{1..5\\}$ with $|\\pi_k - \\pi_{k+1}| \\ge 2$." }
    ],
    ncert: "By NCERT Classical Probability, count permutations $\\pi$ of $(1,2,3,4,5)$ with no adjacent consecutive integers ($|\\pi_k - \\pi_{k+1}| \\neq 1$).",
    breakdown: "Exhaustive count by first digit: starts with $1$: $2$; starts with $2$: $3$; starts with $3$: $4$; starts with $4$: $3$; starts with $5$: $2$. Sum $= 2+3+4+3+2 = 14$.",
    solve: "$$P(T_1\\cap T_2\\cap T_3\\cap T_4) = \\frac{14}{120} = \\frac{7}{60}$$Correct option: **(C)**."
  },
  {
    id: "JA-17", src: "EX-JA", srcLabel: "Exercise-JA", num: 17, topic: "T6", qType: "Multiple Correct",
    question: "There are three bags $B_1, B_2$ and $B_3$. Bag $B_1$ contains $5$ red and $5$ green balls, $B_2$ contains $3$ red and $5$ green balls, and $B_3$ contains $5$ red and $3$ green balls. Bags $B_1, B_2, B_3$ have selection probabilities $\\frac{3}{10}, \\frac{3}{10}, \\frac{4}{10}$ respectively. A bag is chosen and a ball is drawn at random. Let $G$ be the event that the drawn ball is green. Which of the following options is(are) correct? [JA-2019]",
    options: [
      { text: "(1) $P(B_3 \\cap G) = 3/10$", correct: false },
      { text: "(2) $P(G) = 39/80$", correct: true },
      { text: "(3) $P(G\\mid B_3) = 3/8$", correct: true },
      { text: "(4) $P(B_3\\mid G) = 5/13$", correct: false }
    ],
    answer: "(2), (3)",
    viz: { kind: "tree", caption: "Total Prob & Bayes: P(G) = 12/80 + 15/80 + 12/80 = 39/80", root: "Bag", branches: [
      { label: "B₁ (5R,5G)", p: "3/10", highlight: true, children: [{ label: "G (12/80)", p: "5/10", highlight: true }] },
      { label: "B₂ (3R,5G)", p: "3/10", highlight: true, children: [{ label: "G (15/80)", p: "5/8", highlight: true }] },
      { label: "B₃ (5R,3G)", p: "4/10", highlight: true, children: [{ label: "G (12/80)", p: "3/8", highlight: true }] }
    ]},
    facts: [
      { kind: "norm", name: "Total Prob P(G)", desc: "$\\frac{3}{10}\\cdot\\frac{5}{10} + \\frac{3}{10}\\cdot\\frac{5}{8} + \\frac{4}{10}\\cdot\\frac{3}{8} = \\frac{39}{80}$." },
      { kind: "vel", name: "Conditional P(G|B₃)", desc: "$B_3$ has $3G$ out of $8$, so $P(G\\mid B_3) = 3/8$." }
    ],
    ncert: "Apply NCERT Multiplication Theorem, Law of Total Probability, and Bayes' Theorem.",
    breakdown: "(1) $P(B_3\\cap G) = \\frac{4}{10}\\cdot\\frac{3}{8} = \\frac{3}{20} \\neq \\frac{3}{10}$. (2) $P(G) = \\frac{12}{80}+\\frac{15}{80}+\\frac{12}{80} = \\frac{39}{80}$ (**True**). (3) $P(G\\mid B_3) = \\frac{3}{8}$ (**True**).",
    solve: "(4) $P(B_3\\mid G) = \\frac{12/80}{39/80} = \\frac{12}{39} = \\frac{4}{13} \\neq \\frac{5}{13}$. Correct options: **(2), (3)**."
  },
  {
    id: "JA-18", src: "EX-JA", srcLabel: "Exercise-JA", num: 18, topic: "T4", qType: "Numerical",
    question: "Let $S$ be the sample space of all $3\\times 3$ matrices with entries from the set $\\{0, 1\\}$. Let the events $E_1$ and $E_2$ be given by $E_1 = \\{A\\in S : \\text{det}(A) = 0\\}$ and $E_2 = \\{A\\in S : \\text{sum of entries of } A \\text{ is } 7\\}$. If a matrix is chosen at random from $S$, then the conditional probability $P(E_1\\mid E_2)$ equals _________. [JA-2019]",
    options: [],
    answer: "$0.5$",
    viz: { kind: "custom", caption: "Sum = 7 means two 0's & seven 1's (C(9,2)=36 matrices)", shapes: [
      { type: "rect", x: 24, y: 42, w: 122, h: 112, fill: "#dcfce7", stroke: "#059669" },
      { type: "text", x: 85, y: 66, text: "Same row/col (18):", bold: true, color: "#065f46" },
      { type: "text", x: 85, y: 90, text: "3×C(3,2) + 3×C(3,2)", size: 9.2 },
      { type: "text", x: 85, y: 110, text: "2 identical (1,1,1) lines", size: 9.2 },
      { type: "text", x: 85, y: 132, text: "det(A) = 0 (18 cases)", bold: true },
      { type: "rect", x: 158, y: 42, w: 120, h: 112, fill: "#fee2e2", stroke: "#dc2626" },
      { type: "text", x: 218, y: 66, text: "Diff row & col (18):", bold: true, color: "#991b1b" },
      { type: "text", x: 218, y: 90, text: "0's on distinct lines", size: 9.2 },
      { type: "text", x: 218, y: 110, text: "|det(A)| = 1 ≠ 0", size: 9.2 },
      { type: "text", x: 218, y: 132, text: "P(E₁|E₂) = 18/36 = 0.5", bold: true }
    ]},
    facts: [
      { kind: "norm", name: "Reduced Space n(E₂)", desc: "Place $2$ zeros among $9$ entries: ${^9C_2} = 36$ matrices." },
      { kind: "vel", name: "Singular Criterion", desc: "Two $0$'s share a row ($9$) or column ($9$) $\\Rightarrow 18$ singular matrices." }
    ],
    ncert: "By NCERT Conditional Probability on finite sample spaces, $P(E_1\\mid E_2) = \\frac{n(E_1\\cap E_2)}{n(E_2)}$.",
    breakdown: "$A \\in E_2$ has seven $1$'s and two $0$'s, so $n(E_2)={^9C_2}=36$. If both $0$'s lie in the same row ($3\\cdot {^3C_2}=9$) or same column ($9$), the other two rows/columns are all $(1,1,1)$, giving $\\text{det}(A)=0$ ($18$ matrices). Otherwise row/col permutations map to $[[0,1,1],[1,0,1],[1,1,1]]$ whose determinant is $+1\\neq 0$.",
    solve: "$$P(E_1\\mid E_2) = \\frac{18}{36} = 0.5$$"
  },
  {
    id: "JA-19", src: "EX-JA", srcLabel: "Exercise-JA", num: 19, topic: "T5", qType: "Numerical",
    question: "Let $|X|$ denote the number of elements in set $X$. Let $S = \\{1, 2, 3, 4, 5, 6\\}$ be a sample space where each element is equally likely to occur. If $A$ and $B$ are independent events associated with $S$, then the number of all ordered pairs $(A, B)$ such that $1 \\le |B| < |A|$ equals _________. [JA-2019]",
    options: [],
    answer: "$422$",
    viz: { kind: "bars", caption: "Independent pairs (|A|, |B|) with 6 | ab and 1 ≤ |B| < |A|", bars: [
      { label: "|A|=6 (b=1..5)", val: 62, pLabel: "62 pairs", highlight: true },
      { label: "(4, 3), c=2", val: 180, pLabel: "180 pairs", highlight: true },
      { label: "(3, 2), c=1", val: 180, pLabel: "180 pairs", highlight: true }
    ]},
    facts: [
      { kind: "norm", name: "Size Equation", desc: "Let $|A|=a, |B|=b, |A\\cap B|=c$: $\\frac{c}{6}=\\frac{ab}{36}\\Rightarrow ab=6c$." },
      { kind: "vel", name: "Valid Pairs (a,b)", desc: "$(6,1..5)\\to 62$; $(4,3)\\to 180$; $(3,2)\\to 180$." }
    ],
    ncert: "Equate $P(A\\cap B) = P(A)P(B)$ over the uniform $6$-element sample space $S$ to obtain $ab = 6c$ with $1 \\le b < a \\le 6$.",
    breakdown: "(1) $a=6, c=b$: any $B\\subset S$ with $1\\le b\\le 5$ works, giving $2^6 - 2 = 62$ pairs. (2) $a=4, b=3 \\implies c=2$: ${^6C_2}{^4C_2}{^2C_1} = 15\\cdot 6\\cdot 2 = 180$. (3) $a=3, b=2 \\implies c=1$: ${^6C_1}{^5C_2}{^3C_1} = 6\\cdot 10\\cdot 3 = 180$. No other $(a,b)$ has $6\\mid ab$.",
    solve: "$$\\text{Total ordered pairs} = 62 + 180 + 180 = 422$$"
  },
  {
    id: "JA-20", src: "EX-JA", srcLabel: "Exercise-JA", num: 20, topic: "T5", qType: "Single Correct",
    question: "Suppose a biased coin $C_1$ has probability of heads $2/3$ and another biased coin $C_2$ has probability of heads $1/3$. Both coins are tossed twice; let $\\alpha$ and $\\beta$ be the numbers of heads obtained on $C_1$ and $C_2$ respectively. Then the probability that the quadratic equation $x^2 - \\alpha x + \\beta = 0$ has real and equal roots is: [JA-2020]",
    options: [
      { text: "(A) $40/81$", correct: false },
      { text: "(B) $20/81$", correct: true },
      { text: "(C) $1/2$", correct: false },
      { text: "(D) $1/4$", correct: false }
    ],
    answer: "(B) $20/81$",
    viz: { kind: "custom", caption: "Equal roots α² = 4β with α,β ∈ {0,1,2} ⇒ (0,0) or (2,1)", shapes: [
      { type: "rect", x: 24, y: 44, w: 120, h: 106, fill: "#dbeafe", stroke: "#1d4ed8" },
      { type: "text", x: 84, y: 68, text: "(α=0, β=0)", bold: true, color: "#1e40af" },
      { type: "text", x: 84, y: 94, text: "P(α=0) = (1/3)² = 1/9", size: 9.2 },
      { type: "text", x: 84, y: 114, text: "P(β=0) = (2/3)² = 4/9", size: 9.2 },
      { type: "text", x: 84, y: 134, text: "Product: 4/81", bold: true },
      { type: "rect", x: 156, y: 44, w: 120, h: 106, fill: "#dcfce7", stroke: "#059669" },
      { type: "text", x: 216, y: 68, text: "(α=2, β=1)", bold: true, color: "#065f46" },
      { type: "text", x: 216, y: 94, text: "P(α=2) = (2/3)² = 4/9", size: 9.2 },
      { type: "text", x: 216, y: 114, text: "P(β=1) = 2(1/3)(2/3) = 4/9", size: 9 },
      { type: "text", x: 216, y: 134, text: "Product: 16/81 (Sum 20/81)", bold: true }
    ]},
    facts: [
      { kind: "norm", name: "Equal Roots", desc: "$\\Delta = \\alpha^2 - 4\\beta = 0 \\Rightarrow (\\alpha,\\beta) \\in \\{(0,0), (2,1)\\}$." },
      { kind: "vel", name: "Independence", desc: "$\\alpha \\sim B(2, 2/3)$ independent of $\\beta \\sim B(2, 1/3)$." }
    ],
    ncert: "Using NCERT Binomial Distribution for $\\alpha$ and $\\beta$ ($0,1,2$) and Independence of the two coins.",
    breakdown: "$P(\\alpha=0, \\beta=0) = \\left(\\frac{1}{3}\\right)^2\\left(\\frac{2}{3}\\right)^2 = \\frac{4}{81}$; $P(\\alpha=2, \\beta=1) = \\left(\\frac{2}{3}\\right)^2 \\cdot 2\\left(\\frac{1}{3}\\right)\\left(\\frac{2}{3}\\right) = \\frac{16}{81}$.",
    solve: "$$P = \\frac{4}{81} + \\frac{16}{81} = \\frac{20}{81}$$Correct option: **(B)**."
  },
  {
    id: "JA-21", src: "EX-JA", srcLabel: "Exercise-JA", num: 21, topic: "T8", qType: "Numerical",
    question: "The probability that a missile hits a target successfully is $0.75$. In order to destroy the target completely, at least three successful hits are required. Then the minimum number of missiles that have to be fired so that the probability of completely destroying the target is NOT less than $0.95$, is _________. [JA-2020]",
    options: [],
    answer: "$6$",
    viz: { kind: "bars", caption: "P(X ≤ 2) for B(n, 3/4) must be ≤ 0.05", bars: [
      { label: "n=4", val: 0.2617, pLabel: "67/256 ≈ 0.262" },
      { label: "n=5", val: 0.1035, pLabel: "106/1024 ≈ 0.104" },
      { label: "n=6", val: 0.0376, pLabel: "154/4096 ≈ 0.038 ≤ 0.05", highlight: true }
    ]},
    facts: [
      { kind: "norm", name: "Binomial Law", desc: "$p = 3/4$, $q = 1/4$; need $P(X\\le 2) \\le 0.05$." },
      { kind: "vel", name: "Formula", desc: "$P(X\\le 2) = \\frac{1 + 3n + 9n(n-1)/2}{4^n}$." }
    ],
    ncert: "By NCERT Binomial Distribution $X \\sim B(n, 3/4)$, use $P(X\\ge 3) = 1 - [P(0)+P(1)+P(2)] \\ge 0.95$.",
    breakdown: "Check $n=5$: $P(X\\le 2) = \\frac{1 + 15 + 90}{1024} = \\frac{106}{1024} \\approx 0.1035 > 0.05$. Check $n=6$: $P(X\\le 2) = \\frac{1 + 18 + 135}{4096} = \\frac{154}{4096} \\approx 0.0376 \\le 0.05$.",
    solve: "$$P(X\\ge 3)\\text{ at }n=6\\text{ is } 1 - \\frac{154}{4096} \\approx 0.9624 \\ge 0.95 \\Rightarrow n_{\\min} = 6$$"
  },
  {
    id: "JA-22", src: "EX-JA", srcLabel: "Exercise-JA", num: 22, topic: "T5", qType: "Numerical",
    question: "Two fair dice, each with faces numbered $1,2,3,4,5,6$, are rolled together and the sum of the numbers on the faces is observed. This process is repeated till the sum is either a prime number or a perfect square. Suppose the sum turns out to be a perfect square before it turns out to be a prime number. If $p$ is the probability that this perfect square is an odd number, then the value of $14p$ is _________. [JA-2020]",
    options: [],
    answer: "$8$",
    viz: { kind: "bars", caption: "Stopping sums: Primes (15/36) vs Squares {4 (3/36), 9 (4/36)}", bars: [
      { label: "Primes {2,3,5,7,11}", val: 15, pLabel: "15/36" },
      { label: "Square 4 (Even)", val: 3, pLabel: "3/36" },
      { label: "Square 9 (Odd)", val: 4, pLabel: "4/36 ⇒ p = 4/(3+4)", highlight: true }
    ]},
    facts: [
      { kind: "norm", name: "Target Sums", desc: "Primes $= 15/36$; Square $4 = 3/36$, Square $9 = 4/36$." },
      { kind: "vel", name: "Stopping Ratio", desc: "$p = P(\\text{sum}=9 \\mid \\text{sum}\\in\\{4,9\\}) = \\frac{4/36}{7/36} = \\frac{4}{7}$." }
    ],
    ncert: "Using NCERT Independent Repeated Trials (Infinite Geometric Series), conditioned on hitting a square $\\{4,9\\}$ before any prime $\\{2,3,5,7,11\\}$.",
    breakdown: "In each independent throw, $P(\\text{stop with }9) = \\frac{4/36}{1 - 14/36} = \\frac{4}{22}$ and $P(\\text{stop with square}) = \\frac{7}{22}$. Notice the infinite retry factor cancels out in the conditional ratio.",
    solve: "$$p = \\frac{4/22}{7/22} = \\frac{4}{7} \\Rightarrow 14p = 14\\times\\frac{4}{7} = 8$$"
  },
  {
    id: "JA-23", src: "EX-JA", srcLabel: "Exercise-JA", num: 23, topic: "T7", qType: "Single Correct",
    question: "Consider three sets $E_1 = \\{1, 2, 3\\}$, $F_1 = \\{1, 3, 4\\}$ and $G_1 = \\{2, 3, 4, 5\\}$. Two elements are chosen at random, without replacement, from the set $E_1$, and let $S_1$ denote the set of these chosen elements. Let $E_2 = E_1 - S_1$ and $F_2 = F_1 \\cup S_1$. Now two elements are chosen at random, without replacement, from $F_2$, denoted $S_2$, and $G_2 = G_1 \\cup S_2$. Finally two elements are chosen at random, without replacement, from $G_2$, denoted $S_3$, and $E_3 = E_2 \\cup S_3$. Given that $E_1 = E_3$, let $p$ be the conditional probability of the event $S_1 = \\{1, 2\\}$. Then the value of $p$ is: [JA-2021]",
    options: [
      { text: "(A) $1/5$", correct: true },
      { text: "(B) $3/5$", correct: false },
      { text: "(C) $1/2$", correct: false },
      { text: "(D) $2/5$", correct: false }
    ],
    answer: "(A) $1/5$",
    viz: { kind: "tree", caption: "Bayes over S₁ ∈ {{1,2}, {2,3}, {1,3}} given S₃ = S₁", root: "S₁ (1/3 ea)", branches: [
      { label: "{1,2} → |F₂|=4", p: "1/3", highlight: true, children: [{ label: "1∈S₂ (3/6) → S₃=S₁ (1/10)", p: "1/20", highlight: true }] },
      { label: "{2,3} → |F₂|=4", p: "1/3", children: [{ label: "1∈S₂ (1/20) + 1∉S₂ (1/12)", p: "2/15" }] },
      { label: "{1,3} → |F₂|=3", p: "1/3", children: [{ label: "1∈S₂ (2/3) → S₃=S₁ (1/10)", p: "1/15" }] }
    ]},
    facts: [
      { kind: "norm", name: "Equivalence", desc: "$E_3 = E_1 \\Leftrightarrow S_3 = S_1$." },
      { kind: "vel", name: "Bayes Formula", desc: "$P(S_1=\\{1,2\\}\\mid E_3=E_1) = \\frac{1/20}{1/20 + 2/15 + 1/15}$." }
    ],
    ncert: "Apply NCERT Bayes' Theorem by computing $P(S_3 = S_1 \\mid S_1)$ for each of the $3$ equally likely subsets $S_1 \\subset E_1$.",
    breakdown: "(i) $S_1=\\{1,2\\} \\Rightarrow F_2=\\{1,2,3,4\\}$; since $1\\notin G_1$, need $1\\in S_2$ ($3/6$) and $S_3=\\{1,2\\}$ from $5$-set ($1/10$) $\\Rightarrow \\frac{1}{20}$. (ii) $S_1=\\{2,3\\} \\Rightarrow F_2=\\{1..4\\}$; $1\\in S_2$ gives $\\frac{1}{2}\\cdot\\frac{1}{10}$, $1\\notin S_2$ keeps $|G_2|=4$ giving $\\frac{1}{2}\\cdot\\frac{1}{6} \\Rightarrow \\frac{2}{15}$. (iii) $S_1=\\{1,3\\} \\Rightarrow F_2=\\{1,3,4\\}$; need $1\\in S_2$ ($2/3$) and $S_3=\\{1,3\\}$ ($1/10$) $\\Rightarrow \\frac{1}{15}$.",
    solve: "$$P(S_1=\\{1,2\\}\\mid E_1=E_3) = \\frac{1/20}{1/20 + 2/15 + 1/15} = \\frac{3}{3 + 8 + 4} = \\frac{3}{15} = \\frac{1}{5}$$Correct option: **(A)**."
  },
  {
    id: "JA-24", src: "EX-JA", srcLabel: "Exercise-JA", num: 24, topic: "T5", qType: "Numerical",
    question: "[Stem Q24–25] Three numbers are chosen at random, one after another with replacement, from the set $S = \\{1, 2, 3, \\dots, 100\\}$. Let $p_1$ be the probability that the maximum of chosen numbers is at least $81$ and $p_2$ be the probability that the minimum of chosen numbers is at most $40$. The value of $\\frac{625}{4}p_1$ is _________. [JA-2021]",
    options: [],
    answer: "$76.25$",
    viz: { kind: "custom", caption: "max ≥ 81 ⇔ NOT all 3 numbers in {1..80}", shapes: [
      { type: "rect", x: 26, y: 74, w: 196, h: 36, fill: "#e2e8f0", stroke: "#475569", label: "1 ... 80 (prob 0.8 each)" },
      { type: "rect", x: 222, y: 74, w: 54, h: 36, fill: "#dcfce7", stroke: "#059669", label: "81..100" },
      { type: "text", x: 150, y: 136, text: "p₁ = 1 − (80/100)³ = 1 − 64/125 = 61/125", bold: true, color: "#059669" }
    ]},
    facts: [
      { kind: "norm", name: "Complement Trick", desc: "$\\max \\ge 81 \\Leftrightarrow$ NOT (all $3$ numbers $\\le 80$)." },
      { kind: "vel", name: "Independent Draws", desc: "With replacement $\\Rightarrow p_1 = 1 - (0.8)^3$." }
    ],
    ncert: "By NCERT Complement & Independence, $P(\\max \\ge 81) = 1 - [P(X\\le 80)]^3$.",
    breakdown: "$P(X\\le 80) = \\frac{80}{100} = \\frac{4}{5}$, so $p_1 = 1 - \\left(\\frac{4}{5}\\right)^3 = 1 - \\frac{64}{125} = \\frac{61}{125}$.",
    solve: "$$\\frac{625}{4}p_1 = \\frac{625}{4}\\cdot\\frac{61}{125} = \\frac{305}{4} = 76.25$$"
  },
  {
    id: "JA-25", src: "EX-JA", srcLabel: "Exercise-JA", num: 25, topic: "T5", qType: "Numerical",
    question: "[Stem Q24–25] In the same setting ($3$ numbers chosen with replacement from $\\{1, 2, \\dots, 100\\}$), where $p_2$ is the probability that the minimum of chosen numbers is at most $40$, find $\\frac{125}{4}p_2$. [JA-2021]",
    options: [],
    answer: "$24.5$",
    viz: { kind: "custom", caption: "min ≤ 40 ⇔ NOT all 3 numbers in {41..100}", shapes: [
      { type: "rect", x: 26, y: 74, w: 98, h: 36, fill: "#dcfce7", stroke: "#059669", label: "1 ... 40" },
      { type: "rect", x: 124, y: 74, w: 152, h: 36, fill: "#e2e8f0", stroke: "#475569", label: "41 ... 100 (prob 0.6 each)" },
      { type: "text", x: 150, y: 136, text: "p₂ = 1 − (60/100)³ = 1 − 27/125 = 98/125", bold: true, color: "#059669" }
    ]},
    facts: [
      { kind: "norm", name: "Complement Trick", desc: "$\\min \\le 40 \\Leftrightarrow$ NOT (all $3$ numbers $\\ge 41$)." },
      { kind: "vel", name: "Calculation", desc: "$p_2 = 1 - (0.6)^3 = 98/125$." }
    ],
    ncert: "By NCERT Complement & Independence, $P(\\min \\le 40) = 1 - [P(X \\ge 41)]^3$.",
    breakdown: "There are $100 - 40 = 60$ integers in $\\{41..100\\}$, so $p_2 = 1 - \\left(\\frac{3}{5}\\right)^3 = 1 - \\frac{27}{125} = \\frac{98}{125}$.",
    solve: "$$\\frac{125}{4}p_2 = \\frac{125}{4}\\cdot\\frac{98}{125} = \\frac{98}{4} = 24.5$$"
  },
  {
    id: "JA-26", src: "EX-JA", srcLabel: "Exercise-JA", num: 26, topic: "T3", qType: "Multiple Correct",
    question: "Let $E, F$ and $G$ be three events having probabilities $P(E) = \\frac{1}{8}$, $P(F) = \\frac{1}{6}$ and $P(G) = \\frac{1}{4}$, and let $P(E\\cap F\\cap G) = \\frac{1}{10}$. For any event $H$, if $H^c$ denotes its complement, then which of the following statements is(are) TRUE? [JA-2021]",
    options: [
      { text: "(A) $P(E\\cap F\\cap G^c) \\le \\frac{1}{40}$", correct: true },
      { text: "(B) $P(E^c\\cap F\\cap G) \\le \\frac{1}{15}$", correct: true },
      { text: "(C) $P(E\\cup F\\cup G) \\le \\frac{13}{24}$", correct: true },
      { text: "(D) $P(E^c\\cap F^c\\cap G^c) \\le \\frac{5}{12}$", correct: false }
    ],
    answer: "(A), (B), (C)",
    viz: { kind: "venn3", caption: "Set Bounds from P(E)=1/8, P(F)=1/6, P(G)=1/4, center=1/10", a: "E (1/8)", b: "F (1/6)", c: "G (1/4)", center: "1/10", onlyA: "E∩F∩Gᶜ ≤ 1/40", onlyB: "", onlyC: "Eᶜ∩F∩G ≤ 1/15" },
    facts: [
      { kind: "norm", name: "Subset Bounds", desc: "$P(E\\cap F) \\le P(E)$, $P(F\\cap G) \\le P(F)$." },
      { kind: "vel", name: "Union Bound", desc: "$P(E\\cup F\\cup G) \\le P(E)+P(F)+P(G) = 13/24$." }
    ],
    ncert: "Apply NCERT Axiomatic Probability Inequalities ($A\\subset B \\Rightarrow P(A)\\le P(B)$ and Boole's inequality $P(\\bigcup A_i) \\le \\sum P(A_i)$).",
    breakdown: "(A) $P(E\\cap F\\cap G^c) = P(E\\cap F) - P(E\\cap F\\cap G) \\le \\frac{1}{8}-\\frac{1}{10} = \\frac{1}{40}$ (**True**). (B) $P(E^c\\cap F\\cap G) = P(F\\cap G)-\\frac{1}{10} \\le \\frac{1}{6}-\\frac{1}{10} = \\frac{1}{15}$ (**True**). (C) $P(E\\cup F\\cup G) \\le \\frac{1}{8}+\\frac{1}{6}+\\frac{1}{4} = \\frac{13}{24}$ (**True**).",
    solve: "For (D): $P(E^c\\cap F^c\\cap G^c) = 1 - P(E\\cup F\\cup G) \\ge 1 - \\frac{13}{24} = \\frac{11}{24} > \\frac{10}{24} = \\frac{5}{12}$, so (D) is False. Correct options: **(A), (B), (C)**."
  },
  {
    id: "JA-27", src: "EX-JA", srcLabel: "Exercise-JA", num: 27, topic: "T3", qType: "Numerical",
    question: "A number is chosen at random from the set $\\{1, 2, 3, \\dots, 2000\\}$. Let $p$ be the probability that the chosen number is a multiple of $3$ or a multiple of $7$. Then the value of $500p$ is _________. [JA-2021]",
    options: [],
    answer: "$214$",
    viz: { kind: "venn2", caption: "Multiples in {1..2000}: A (÷3), B (÷7), A∩B (÷21)", a: "Mult of 3 (666)", b: "Mult of 7 (285)", onlyA: "571", both: "95", onlyB: "190", neither: "Total union: 856" },
    facts: [
      { kind: "norm", name: "Counts", desc: "$\\lfloor 2000/3\\rfloor=666$, $\\lfloor 2000/7\\rfloor=285$, $\\lfloor 2000/21\\rfloor=95$." },
      { kind: "vel", name: "Addition Rule", desc: "$n(A\\cup B) = n(A) + n(B) - n(A\\cap B)$." }
    ],
    ncert: "By NCERT Addition Theorem, $n(A\\cup B) = n(A) + n(B) - n(A\\cap B)$.",
    breakdown: "$n(A\\cup B) = 666 + 285 - 95 = 856$ out of $2000$ equally likely numbers.",
    solve: "$$p = \\frac{856}{2000} \\Rightarrow 500p = \\frac{856}{4} = 214$$"
  },
  {
    id: "JA-28", src: "EX-JA", srcLabel: "Exercise-JA", num: 28, topic: "T3", qType: "Numerical",
    question: "In a study about a pandemic, data of $900$ persons was collected. It was found that $190$ had fever, $220$ had cough, $220$ had breathing problems, $330$ had fever or cough or both, $350$ had cough or breathing problem or both, $340$ had fever or breathing problem or both, and $30$ had all three symptoms. If a person is chosen randomly, the probability that the person has AT MOST ONE symptom is _________. [JA-2022]",
    options: [],
    answer: "$0.8$",
    viz: { kind: "venn3", caption: "900 persons: At least 2 symptoms = 50+60+40+30 = 180", a: "Fever (190)", b: "Cough (220)", c: "Breath (220)", center: "30", onlyA: "50 (F∩C only)", onlyB: "60 (C∩B only)", onlyC: "40 (F∩B only)" },
    facts: [
      { kind: "norm", name: "Pairwise Overlaps", desc: "$|F\\cap C|=80,\\; |C\\cap B|=90,\\; |F\\cap B|=70$." },
      { kind: "vel", name: "Complement", desc: "At most 1 $= 900 - |\\ge 2\\text{ symptoms}|$." }
    ],
    ncert: "Find pairwise intersections via NCERT 2-set formula $|A\\cap B| = |A|+|B|-|A\\cup B|$, then count the 'at least 2' region of the 3-set Venn diagram.",
    breakdown: "$|F\\cap C| = 190+220-330 = 80$; $|C\\cap B| = 220+220-350 = 90$; $|F\\cap B| = 190+220-340 = 70$. Persons with $\\ge 2$ symptoms $= 80+90+70 - 2(30) = 180$.",
    solve: "$$P(\\text{at most 1 symptom}) = \\frac{900 - 180}{900} = \\frac{720}{900} = 0.8$$"
  },
  {
    id: "JA-29", src: "EX-JA", srcLabel: "Exercise-JA", num: 29, topic: "T8", qType: "Matrix Match",
    question: "Two players $P_1$ and $P_2$ play a game against each other. In every round, both players roll a fair die simultaneously. If $P_1$ gets a larger number than $P_2$, scores are $(5, 0)$; if equal, $(2, 2)$; if smaller, $(0, 5)$. Let $X_i$ and $Y_i$ be total scores of $P_1, P_2$ after round $i$. Match List-I with List-II:\n(I) $P(X_2 \\ge Y_2)$  |  (P) $3/8$\n(II) $P(X_2 > Y_2)$  |  (Q) $11/16$\n(III) $P(X_3 = Y_3)$  |  (R) $5/16$\n(IV) $P(X_3 > Y_3)$  |  (S) $355/864$, (T) $77/432$. [JA-2022]",
    options: [
      { text: "(A) (I)→(Q); (II)→(R); (III)→(T); (IV)→(S)", correct: true },
      { text: "(B) (I)→(Q); (II)→(R); (III)→(T); (IV)→(T)", correct: false },
      { text: "(C) (I)→(P); (II)→(R); (III)→(Q); (IV)→(S)", correct: false },
      { text: "(D) (I)→(Q); (II)→(P); (III)→(T); (IV)→(S)", correct: false }
    ],
    answer: "(A) I→Q, II→R, III→T, IV→S",
    viz: { kind: "bars", caption: "Per-round score diff D ∈ {+5 (5/12), 0 (1/6), −5 (5/12)} is symmetric!", bars: [
      { label: "D = +5", val: 15, pLabel: "5/12", highlight: true },
      { label: "D = 0", val: 6, pLabel: "1/6" },
      { label: "D = −5", val: 15, pLabel: "5/12" }
    ]},
    facts: [
      { kind: "norm", name: "Symmetry", desc: "$P(X_n > Y_n) = \\frac{1-P(X_n=Y_n)}{2}$, $P(X_n\\ge Y_n) = \\frac{1+P(X_n=Y_n)}{2}$." },
      { kind: "vel", name: "Tie Probs", desc: "$P(X_2=Y_2) = 3/8$, $P(X_3=Y_3) = 77/432$." }
    ],
    ncert: "By NCERT Random Variables & Symmetry of $P_1, P_2$, each round gives difference $D \\in \\{+5, 0, -5\\}$ with probabilities $(\\frac{5}{12}, \\frac{1}{6}, \\frac{5}{12})$.",
    breakdown: "2 rounds: $P(X_2=Y_2) = (\\frac{1}{6})^2 + 2(\\frac{5}{12})^2 = \\frac{3}{8}$. Thus **(II)** $= \\frac{1-3/8}{2} = \\frac{5}{16}$ (R) and **(I)** $= \\frac{1+3/8}{2} = \\frac{11}{16}$ (Q).",
    solve: "3 rounds: $P(X_3=Y_3) = (\\frac{1}{6})^3 + 3!(\\frac{5}{12})^2(\\frac{1}{6}) = \\frac{1}{216} + \\frac{25}{144} = \\frac{77}{432}$ (**III→T**), so **(IV)** $= \\frac{1 - 77/432}{2} = \\frac{355}{864}$ (S). Correct option: **(A)**."
  },
  {
    id: "JA-30", src: "EX-JA", srcLabel: "Exercise-JA", num: 30, topic: "T7", qType: "Single Correct",
    question: "Consider boxes: Box I $(8R, 3B, 5G)$, Box II $(24R, 9B, 15G)$, Box III $(1B, 12G, 3Y)$, Box IV $(10G, 16O, 6W)$. One ball $b$ is drawn from Box I. If $b$ is Red, one ball is drawn from Box II; if $b$ is Blue, one from Box III; if $b$ is Green, one from Box IV. Conditional probability that one of the two chosen balls is White, given that at least one of them is Green, is: [JA-2022]",
    options: [
      { text: "(A) $15/256$", correct: false },
      { text: "(B) $3/16$", correct: false },
      { text: "(C) $5/52$", correct: true },
      { text: "(D) $1/8$", correct: false }
    ],
    answer: "(C) $5/52$",
    viz: { kind: "tree", caption: "Total Prob for ≥1 Green: 40/256 + 36/256 + 80/256 = 156/256", root: "Box I (16)", branches: [
      { label: "R (8/16) → II", p: "8/16", children: [{ label: "G (15/48)", p: "40/256", highlight: true }] },
      { label: "B (3/16) → III", p: "3/16", children: [{ label: "G (12/16)", p: "36/256", highlight: true }] },
      { label: "G (5/16) → IV", p: "5/16", highlight: true, children: [{ label: "Any (1); W is 6/32", p: "W∩G: 15/256", highlight: true }] }
    ]},
    facts: [
      { kind: "norm", name: "At Least 1 Green", desc: "$P(B) = \\frac{8}{16}\\frac{15}{48} + \\frac{3}{16}\\frac{12}{16} + \\frac{5}{16}(1) = \\frac{156}{256}$." },
      { kind: "vel", name: "White & Green", desc: "Only Box IV has White: $P(W\\cap B) = \\frac{5}{16}\\cdot\\frac{6}{32} = \\frac{15}{256}$." }
    ],
    ncert: "Apply NCERT Conditional Probability $P(W \\mid \\ge 1\\,G) = \\frac{P(W\\cap(\\ge 1\\,G))}{P(\\ge 1\\,G)}$.",
    breakdown: "White balls exist only in Box IV (reached when $b$ is Green!), so $P(\\text{one }W\\cap \\ge 1\\,G) = \\frac{5}{16}\\cdot\\frac{6}{32} = \\frac{15}{256}$. Meanwhile $P(\\ge 1\\,G) = \\frac{40 + 36 + 80}{256} = \\frac{156}{256}$.",
    solve: "$$P(W\\mid \\ge 1\\,G) = \\frac{15/256}{156/256} = \\frac{15}{156} = \\frac{5}{52}$$Correct option: **(C)**."
  },
  {
    id: "JA-31", src: "EX-JA", srcLabel: "Exercise-JA", num: 31, topic: "T2", qType: "Single Correct",
    question: "Let $X = \\{(x,y) \\in Z \\times Z : \\frac{x^2}{8} + \\frac{y^2}{20} < 1 \\text{ and } y^2 < 5x\\}$. Three distinct points $P, Q$ and $R$ are randomly chosen from $X$. Then the probability that $P, Q$ and $R$ form a triangle whose area is a POSITIVE INTEGER, is: [JA-2023]",
    options: [
      { text: "(A) $71/220$", correct: false },
      { text: "(B) $73/220$", correct: true },
      { text: "(C) $79/220$", correct: false },
      { text: "(D) $83/220$", correct: false }
    ],
    answer: "(B) $73/220$",
    viz: { kind: "custom", caption: "12 Lattice Points on x=1 (5 pts) and x=2 (7 pts)", shapes: [
      { type: "line", x1: 95, y1: 30, x2: 95, y2: 158, stroke: "#94a3b8", dashed: true },
      { type: "line", x1: 195, y1: 30, x2: 195, y2: 158, stroke: "#94a3b8", dashed: true },
      { type: "text", x: 95, y: 174, text: "x=1: 5 pts {-2..2}", bold: true, color: "#1d4ed8", size: 9.2 },
      { type: "text", x: 195, y: 174, text: "x=2: 7 pts {-3..3}", bold: true, color: "#059669", size: 9.2 },
      { type: "circle", cx: 95, cy: 62, r: 4, fill: "#2563eb" },
      { type: "circle", cx: 95, cy: 78, r: 4, fill: "#2563eb" },
      { type: "circle", cx: 95, cy: 94, r: 4, fill: "#2563eb" },
      { type: "circle", cx: 95, cy: 110, r: 4, fill: "#2563eb" },
      { type: "circle", cx: 95, cy: 126, r: 4, fill: "#2563eb" },
      { type: "circle", cx: 195, cy: 46, r: 4, fill: "#059669" },
      { type: "circle", cx: 195, cy: 62, r: 4, fill: "#059669" },
      { type: "circle", cx: 195, cy: 78, r: 4, fill: "#059669" },
      { type: "circle", cx: 195, cy: 94, r: 4, fill: "#059669" },
      { type: "circle", cx: 195, cy: 110, r: 4, fill: "#059669" },
      { type: "circle", cx: 195, cy: 126, r: 4, fill: "#059669" },
      { type: "circle", cx: 195, cy: 142, r: 4, fill: "#059669" }
    ]},
    facts: [
      { kind: "norm", name: "Total Triangles", desc: "$|X| = 5 + 7 = 12 \\Rightarrow {^{12}C_3} = 220$ triples." },
      { kind: "vel", name: "Integer Area", desc: "$\\frac{1}{2}|\\Delta y| \\in Z^+ \\Leftrightarrow \\Delta y$ is even ($\\neq 0$) on the double-point line." }
    ],
    ncert: "Find all integer lattice points in $X$ ($x\\in\\{1,2\\}$) and use Classical Probability with base $\\Delta y$ and height $\\Delta x = 1$.",
    breakdown: "$x=1$: $y\\in\\{-2..2\\}$ ($5$ pts); $x=2$: $y\\in\\{-3..3\\}$ ($7$ pts). Non-collinear triangles need $2$ pts on one vertical line and $1$ on the other; Area $= \\frac{1}{2}|y_a - y_b|$ is a positive integer iff $y_a, y_b$ have the same parity. On $x=1$: $({^3C_2}+{^2C_2})\\times 7 = 4\\times 7 = 28$. On $x=2$: $({^3C_2}+{^4C_2})\\times 5 = 9\\times 5 = 45$.",
    solve: "$$P = \\frac{28 + 45}{220} = \\frac{73}{220}$$Correct option: **(B)**."
  },
  {
    id: "JA-32", src: "EX-JA", srcLabel: "Exercise-JA", num: 32, topic: "T5", qType: "Single Correct",
    question: "A biased coin with probability of getting head $P(H) = \\frac{1}{3}$ is tossed repeatedly until two consecutive outcomes are the same. The probability that the tossing stops with heads ($HH$) is: [JA-2023]",
    options: [
      { text: "(A) $1/3$", correct: false },
      { text: "(B) $5/21$", correct: true },
      { text: "(C) $4/21$", correct: false },
      { text: "(D) $2/7$", correct: false }
    ],
    answer: "(B) $5/21$",
    viz: { kind: "tree", caption: "Stop on HH: (H, HT, HTHT, ...) + (T, THT, ...) ending in HH", root: "Start", branches: [
      { label: "Start H (1/3)", p: "1/3", highlight: true, children: [{ label: "HH stops", p: "p²/(1−pq)", highlight: true }] },
      { label: "Start T (2/3)", p: "2/3", highlight: true, children: [{ label: "THH stops", p: "qp²/(1−pq)", highlight: true }] }
    ]},
    facts: [
      { kind: "norm", name: "Alternating Prefix", desc: "Either $(HT)^k HH$ or $T(HT)^k HH$ ($k\\ge 0$)." },
      { kind: "vel", name: "Infinite GP Sum", desc: "$\\frac{p^2(1+q)}{1-pq}$ with $p=1/3, q=2/3$." }
    ],
    ncert: "Using NCERT Independence and Infinite Geometric Series, sum alternating sequences ending in $HH$.",
    breakdown: "Stopping with $HH$: $HH, HTHH, HTHTHH, \\dots$ gives $\\frac{p^2}{1-pq}$, and $THH, THTHH, \\dots$ gives $\\frac{qp^2}{1-pq}$.",
    solve: "$$P(\\text{stops with }H) = \\frac{p^2(1+q)}{1 - pq} = \\frac{(1/9)(5/3)}{1 - 2/9} = \\frac{5/27}{7/9} = \\frac{5}{21}$$Correct option: **(B)**."
  },
  {
    id: "JA-33", src: "EX-JA", srcLabel: "Exercise-JA", num: 33, topic: "T4", qType: "Numerical",
    question: "Let $X$ be the set of all five-digit numbers formed using the digits $1, 2, 2, 2, 4, 4, 0$. Let $p$ be the conditional probability that a randomly chosen number from $X$ is a multiple of $20$, given that it is a multiple of $5$. Then $38p$ is equal to _________. [JA-2023]",
    options: [],
    answer: "$31$",
    viz: { kind: "custom", caption: "Multiple of 5 ⇒ ends in 0; Multiple of 20 ⇒ tens digit ≠ 1", shapes: [
      { type: "rect", x: 24, y: 66, w: 38, h: 42, fill: "#dbeafe", stroke: "#1d4ed8", label: "d₁" },
      { type: "rect", x: 70, y: 66, w: 38, h: 42, fill: "#dbeafe", stroke: "#1d4ed8", label: "d₂" },
      { type: "rect", x: 116, y: 66, w: 38, h: 42, fill: "#dbeafe", stroke: "#1d4ed8", label: "d₃" },
      { type: "rect", x: 162, y: 66, w: 44, h: 42, fill: "#fef3c7", stroke: "#d97706", label: "d₄ ∈ {2,4}" },
      { type: "rect", x: 214, y: 66, w: 46, h: 42, fill: "#dcfce7", stroke: "#059669", label: "d₅ = 0" },
      { type: "text", x: 150, y: 136, text: "n(÷5) = 38; tens=1 has 7 cases ⇒ n(÷20) = 38−7 = 31", bold: true, color: "#059669", size: 9.5 }
    ]},
    facts: [
      { kind: "norm", name: "Multiple of 5", desc: "Must end in $0$; first 4 digits from $\\{1,2,2,2,4,4\\}$: $38$ ways." },
      { kind: "vel", name: "Multiple of 20", desc: "Last 2 digits must be $20$ or $40$ ($\\neq 10$), leaving $38-7=31$ ways." }
    ],
    ncert: "By NCERT Conditional Probability, $P(A\\mid B) = \\frac{n(A\\cap B)}{n(B)}$ since $A\\cap B$ (mult of 20) $\\subset B$ (mult of 5).",
    breakdown: "Numbers ending in $0$ use $4$ digits from $\\{1,2,2,2,4,4\\}$: no `1`: $(2,2,2,4)\\to 4$, $(2,2,4,4)\\to 6$; with `1`: $(1,2,2,2)\\to 4$, $(1,2,2,4)\\to 12$, $(1,2,4,4)\\to 12$. Total $n(B) = 38$. Those ending in `10` (not mult of 20) put $3$ from $\\{2,2,2,4,4\\}$ in first 3 spots: $1+3+3=7$ cases.",
    solve: "$$p = \\frac{38 - 7}{38} = \\frac{31}{38} \\Rightarrow 38p = 31$$"
  },
  {
    id: "JA-34", src: "EX-JA", srcLabel: "Exercise-JA", num: 34, topic: "T8", qType: "Comprehension",
    question: "[Paragraph Q34–35] Consider a $6\\times 6$ square lattice grid having $7\\times 7 = 49$ vertices $A_1, \\dots, A_{49}$. Two vertices are called \"friends\" if they are adjacent horizontally or vertically. For each $i \\in \\{0,1,2,3,4\\}$, let $p_i$ be the probability that a randomly chosen vertex has $i$ friends. If random variable $X$ takes value $i$ with probability $p_i$, then $7E(X)$ equals _________. [JA-2023]",
    options: [],
    answer: "$24$",
    viz: { kind: "bars", caption: "Friend-count distribution on 7×7 grid (49 vertices)", bars: [
      { label: "X=2 (Corners)", val: 4, pLabel: "4/49", highlight: true },
      { label: "X=3 (Edges)", val: 20, pLabel: "20/49", highlight: true },
      { label: "X=4 (Inner)", val: 25, pLabel: "25/49", highlight: true }
    ]},
    facts: [
      { kind: "norm", name: "Vertex Degrees", desc: "$4$ corners ($2$), $20$ boundary edges ($3$), $25$ interior ($4$)." },
      { kind: "vel", name: "NCERT Expectation", desc: "$E(X) = \\sum x_i p_i = \\frac{168}{49} = \\frac{24}{7}$." }
    ],
    ncert: "Construct the probability distribution of $X$ on the $49$ grid vertices and apply NCERT Mean $E(X) = \\sum i\\,p_i$.",
    breakdown: "$p_2 = \\frac{4}{49}$, $p_3 = \\frac{4\\times 5}{49} = \\frac{20}{49}$, $p_4 = \\frac{5\\times 5}{49} = \\frac{25}{49}$ ($p_0=p_1=0$).",
    solve: "$$E(X) = \\frac{2(4) + 3(20) + 4(25)}{49} = \\frac{168}{49} = \\frac{24}{7} \\Rightarrow 7E(X) = 24$$"
  },
  {
    id: "JA-35", src: "EX-JA", srcLabel: "Exercise-JA", num: 35, topic: "T2", qType: "Comprehension",
    question: "[Paragraph Q34–35] Two distinct points are chosen randomly from the $49$ vertices $A_1, \\dots, A_{49}$ of the $6\\times 6$ grid. Let $p$ be the probability that they are friends. Then the value of $7p$ is _________. [JA-2023]",
    options: [],
    answer: "$0.5$",
    viz: { kind: "custom", caption: "84 friend-edges in 7×7 grid out of C(49,2) = 1176 pairs", shapes: [
      { type: "rect", x: 34, y: 40, w: 232, h: 112, fill: "#eff6ff", stroke: "#1d4ed8" },
      { type: "text", x: 150, y: 66, text: "7×7 Vertex Grid (6×6 unit squares)", bold: true, color: "#1e40af" },
      { type: "text", x: 150, y: 92, text: "Horizontal edges: 7 rows × 6 = 42", size: 9.5 },
      { type: "text", x: 150, y: 110, text: "Vertical edges: 7 cols × 6 = 42", size: 9.5 },
      { type: "text", x: 150, y: 134, text: "p = 84 / C(49,2) = 1/14 ⇒ 7p = 0.5", bold: true, color: "#059669" }
    ]},
    facts: [
      { kind: "norm", name: "Total Pairs", desc: "$n(S) = {^{49}C_2} = \\frac{49\\times 48}{2} = 1176$." },
      { kind: "vel", name: "Friend Pairs", desc: "$42$ horizontal $+ 42$ vertical $= 84$ edges." }
    ],
    ncert: "By NCERT Classical Probability, $p = \\frac{\\text{Number of adjacent pairs}}{^{49}C_2}$.",
    breakdown: "Grid edges $= 7\\times 6 + 7\\times 6 = 84$ (also equals $\\frac{1}{2}\\times 168$ from sum of degrees in Q34).",
    solve: "$$p = \\frac{84}{49\\times 24} = \\frac{1}{14} \\Rightarrow 7p = \\frac{7}{14} = 0.5$$"
  },
  {
    id: "JA-36", src: "EX-JA", srcLabel: "Exercise-JA", num: 36, topic: "T7", qType: "Single Correct",
    question: "A student appears for a true-false quiz. Whenever he knows the answer ($K$), he answers correctly. Given that he guesses ($G$), probability of answering correctly is $1/2$. Also, probability he guessed given that his answer is correct is $1/6$. Then the probability that the student knows the answer of a randomly chosen question is: [JA-2024]",
    options: [
      { text: "(A) $1/12$", correct: false },
      { text: "(B) $1/7$", correct: false },
      { text: "(C) $5/7$", correct: true },
      { text: "(D) $5/12$", correct: false }
    ],
    answer: "(C) $5/7$",
    viz: { kind: "tree", caption: "Bayes: P(Guessed | Correct) = 1/6 ⇒ P(Knows) = 5/7", root: "Quiz", branches: [
      { label: "Knows (p)", p: "p", highlight: true, children: [{ label: "Correct (1)", p: "p" }] },
      { label: "Guesses (1−p)", p: "1−p", highlight: true, children: [{ label: "Correct (1/2)", p: "(1−p)/2", highlight: true }] }
    ]},
    facts: [
      { kind: "norm", name: "Given Conditional", desc: "$P(G\\mid C) = 1/6$ with $P(C\\mid K)=1,\\; P(C\\mid G)=1/2$." },
      { kind: "vel", name: "NCERT Bayes", desc: "$\\frac{(1-p)/2}{p + (1-p)/2} = \\frac{1-p}{1+p} = \\frac{1}{6}$." }
    ],
    ncert: "Apply NCERT Bayes' Theorem relating $P(G\\mid C)$ to unknown prior $p = P(\\text{Knows})$.",
    breakdown: "$P(C) = p(1) + (1-p)\\frac{1}{2} = \\frac{1+p}{2}$, and $P(G\\cap C) = \\frac{1-p}{2}$.",
    solve: "$$P(G\\mid C) = \\frac{1-p}{1+p} = \\frac{1}{6} \\Rightarrow 6 - 6p = 1 + p \\Rightarrow 7p = 5 \\Rightarrow p = \\frac{5}{7}$$Correct option: **(C)**."
  },
  {
    id: "JA-37", src: "EX-JA", srcLabel: "Exercise-JA", num: 37, topic: "T4", qType: "Numerical",
    question: "A bag contains $N$ balls out of which $3$ balls are white, $6$ balls are green, and the remaining balls are blue. Three balls are drawn randomly one after the other without replacement. Let $W_i, G_i, B_i$ denote white, green, blue on the $i^{\\text{th}}$ draw. If $P(W_1\\cap G_2\\cap B_3) = \\frac{2}{5N}$ and $P(B_3\\mid W_1\\cap G_2) = \\frac{2}{9}$, then $N$ equals _________. [JA-2024]",
    options: [],
    answer: "$11$",
    viz: { kind: "tree", caption: "Sequential draws w/o replacement: Blue left = N−9 out of N−2", root: "N balls", branches: [
      { label: "W₁ (3/N)", p: "3/N", highlight: true, children: [{ label: "G₂ (6/(N−1)) → B₃", p: "(N−9)/(N−2) = 2/9", highlight: true }] }
    ]},
    facts: [
      { kind: "norm", name: "Remaining Composition", desc: "After $W_1, G_2$: $N-2$ balls remain, with $N-9$ blue." },
      { kind: "vel", name: "Conditional Value", desc: "$\\frac{N-9}{N-2} = \\frac{2}{9} \\Rightarrow N = 11$." }
    ],
    ncert: "Use NCERT Conditional Probability without replacement after removing $1$ white and $1$ green ball.",
    breakdown: "Given $W_1\\cap G_2$, remaining balls $= N-2$ and blue balls $= N - 3 - 6 = N - 9$. Setting $\\frac{N-9}{N-2} = \\frac{2}{9}$ gives $9N - 81 = 2N - 4 \\Rightarrow 7N = 77 \\Rightarrow N = 11$.",
    solve: "Check $P(W_1\\cap G_2\\cap B_3) = \\frac{3}{11}\\cdot\\frac{6}{10}\\cdot\\frac{2}{9} = \\frac{2}{55} = \\frac{2}{5N}$. Thus $N = 11$."
  },
  {
    id: "JA-38", src: "EX-JA", srcLabel: "Exercise-JA", num: 38, topic: "T4", qType: "Single Correct",
    question: "Three students $S_1, S_2, S_3$ are given a problem. Let $U$ be the event that at least one solves it ($P(U)=1/2$), $P(S_1\\text{ solves}\\mid S_2^c\\cap S_3^c) = 1/10$, $P(S_2\\text{ solves}\\cap S_3^c) = 1/12$, and let $T$ be the event that $S_3$ solves it. Find $P(T)$: [JA-2025]",
    options: [
      { text: "(A) $13/36$", correct: true },
      { text: "(B) $1/3$", correct: false },
      { text: "(C) $19/60$", correct: false },
      { text: "(D) $1/4$", correct: false }
    ],
    answer: "(A) $13/36$",
    viz: { kind: "venn3", caption: "Multiply & partition Tᶜ = S₃ᶜ: P(S₃ᶜ) = 1/12 + 5/9 = 23/36", a: "S₁", b: "S₂", c: "T = S₃", center: "P(Uᶜ)=1/2", onlyA: "", onlyB: "S₂∩Tᶜ = 1/12", onlyC: "P(T)=13/36" },
    facts: [
      { kind: "norm", name: "De Morgan & Mult.", desc: "$P(S_1^c\\cap S_2^c\\cap S_3^c) = P(U^c) = 1/2 = \\frac{9}{10}P(S_2^c\\cap S_3^c)$." },
      { kind: "vel", name: "Partition S₃ᶜ", desc: "$P(S_3^c) = P(S_2\\cap S_3^c) + P(S_2^c\\cap S_3^c) = \\frac{1}{12}+\\frac{5}{9}$." }
    ],
    ncert: "By NCERT Multiplication Theorem and Partition of $S_3^c$ (no independence even needed beyond the given conditional!).",
    breakdown: "Since $P(S_1^c\\mid S_2^c\\cap S_3^c) = 1 - \\frac{1}{10} = \\frac{9}{10}$ and $P(U^c) = \\frac{1}{2}$, we get $P(S_2^c\\cap S_3^c) = \\frac{1/2}{9/10} = \\frac{5}{9}$.",
    solve: "$$P(S_3^c) = P(S_2\\cap S_3^c) + P(S_2^c\\cap S_3^c) = \\frac{1}{12} + \\frac{5}{9} = \\frac{23}{36} \\Rightarrow P(T) = 1 - \\frac{23}{36} = \\frac{13}{36}$$Correct option: **(A)**."
  },
  {
    id: "JA-39", src: "EX-JA", srcLabel: "Exercise-JA", num: 39, topic: "T7", qType: "Numerical",
    question: "A factory has three units $M_1, M_2, M_3$ producing items in the ratio $2:2:1$. Overall, $20\\%$ of the items are defective. It is known that $15\\%$ of items from $M_1$ are defective, and $P(M_2\\mid \\text{defective}) = \\frac{2}{5}$. Then the probability that a randomly chosen item from $M_3$ is defective ($P(D\\mid M_3)$) is _________. [JA-2025]",
    options: [],
    answer: "$0.3$",
    viz: { kind: "tree", caption: "Total Defective 0.20 = 0.06 (M₁) + 0.08 (M₂) + 0.06 (M₃)", root: "Ratio 2:2:1", branches: [
      { label: "M₁ (0.4)", p: "0.4", children: [{ label: "D (0.06)", p: "0.15" }] },
      { label: "M₂ (0.4)", p: "0.4", children: [{ label: "D (0.08)", p: "2/5 of 0.20" }] },
      { label: "M₃ (0.2)", p: "0.2", highlight: true, children: [{ label: "D (0.06)", p: "0.3", highlight: true }] }
    ]},
    facts: [
      { kind: "norm", name: "Joint Defective", desc: "$P(M_1\\cap D)=0.4(0.15)=0.06$, $P(M_2\\cap D)=\\frac{2}{5}(0.20)=0.08$." },
      { kind: "vel", name: "Bayes / Total Prob", desc: "$P(M_3\\cap D) = 0.20 - 0.14 = 0.06 \\Rightarrow P(D\\mid M_3)=0.06/0.2$." }
    ],
    ncert: "Combine NCERT Law of Total Probability and Conditional definition $P(M_2\\cap D) = P(D)P(M_2\\mid D)$.",
    breakdown: "Production priors: $P(M_1)=0.4,\\; P(M_2)=0.4,\\; P(M_3)=0.2$. Thus $P(M_1\\cap D)=0.06$, $P(M_2\\cap D)=0.4\\times 0.20 = 0.08$, leaving $P(M_3\\cap D) = 0.20 - 0.06 - 0.08 = 0.06$.",
    solve: "$$P(D\\mid M_3) = \\frac{P(M_3\\cap D)}{P(M_3)} = \\frac{0.06}{0.20} = 0.3$$"
  },
  {
    id: "JA-40", src: "EX-JA", srcLabel: "Exercise-JA", num: 40, topic: "T5", qType: "Multiple Correct",
    question: "Box I contains $6$ red and $9$ green balls; Box II contains $8$ red and $12$ green balls. All balls from both boxes are mixed together ($35$ balls total) and one ball is drawn at random. Let $E_1$: came from Box I, $E_2$: came from Box II, $F_1$: is red, $F_2$: is green. Which statements are TRUE? [JA-2026]",
    options: [
      { text: "(A) $E_1$ and $F_1$ are independent", correct: true },
      { text: "(B) $E_2$ and $F_2$ are dependent", correct: false },
      { text: "(C) $P(F_1\\mid E_1) = P(F_1\\mid E_2)$", correct: true },
      { text: "(D) $P(F_1\\mid E_1) > P(F_2\\mid E_2)$", correct: false }
    ],
    answer: "(A), (C)",
    viz: { kind: "custom", caption: "Both boxes have identical 2:3 Red:Green ratio!", shapes: [
      { type: "rect", x: 24, y: 44, w: 118, h: 106, fill: "#eff6ff", stroke: "#1d4ed8" },
      { type: "text", x: 83, y: 68, text: "Box I (15 balls)", bold: true, color: "#1e40af" },
      { type: "text", x: 83, y: 94, text: "6R, 9G", bold: true },
      { type: "text", x: 83, y: 116, text: "P(R|I) = 6/15 = 2/5", bold: true, color: "#059669", size: 9.2 },
      { type: "rect", x: 158, y: 44, w: 118, h: 106, fill: "#eff6ff", stroke: "#1d4ed8" },
      { type: "text", x: 217, y: 68, text: "Box II (20 balls)", bold: true, color: "#1e40af" },
      { type: "text", x: 217, y: 94, text: "8R, 12G", bold: true },
      { type: "text", x: 217, y: 116, text: "P(R|II) = 8/20 = 2/5", bold: true, color: "#059669", size: 9.2 }
    ]},
    facts: [
      { kind: "norm", name: "Equal Ratios", desc: "$P(F_1\\mid E_1)=\\frac{6}{15}=\\frac{2}{5}=\\frac{8}{20}=P(F_1\\mid E_2)=P(F_1)$." },
      { kind: "vel", name: "Independence", desc: "Origin box does NOT affect colour prob $\\Rightarrow$ all $(E_i, F_j)$ independent!" }
    ],
    ncert: "By NCERT Independence criterion, $E_i$ and $F_j$ are independent iff $P(F_j\\mid E_i) = P(F_j)$.",
    breakdown: "$P(F_1)=\\frac{14}{35}=\\frac{2}{5}$ and $P(F_2)=\\frac{21}{35}=\\frac{3}{5}$. Notice $P(F_1\\mid E_1)=\\frac{6}{15}=\\frac{2}{5}=P(F_1)$ (**A True**), $P(F_1\\mid E_2)=\\frac{8}{20}=\\frac{2}{5}=P(F_1\\mid E_1)$ (**C True**).",
    solve: "$P(F_2\\mid E_2)=\\frac{12}{20}=\\frac{3}{5}=P(F_2)$ so $E_2, F_2$ are independent ((B) False), and $P(F_1\\mid E_1)=\\frac{2}{5} < \\frac{3}{5}=P(F_2\\mid E_2)$ ((D) False). Correct options: **(A), (C)**."
  },
  {
    id: "JA-41", src: "EX-JA", srcLabel: "Exercise-JA", num: 41, topic: "T8", qType: "Numerical",
    question: "There are $6$ distinct Mathematics books and $5$ distinct Physics books. Six books are chosen at random. Let $M$ and $P$ denote the numbers of chosen Maths and Physics books respectively, and define $X = |M - P|$. If $\\alpha = E(X)$ is the mean of $X$, find $77\\alpha$. [JA-2026]",
    options: [],
    answer: "$100$",
    viz: { kind: "bars", caption: "Hypergeometric counts (out of C(11,6)=462) & X = |M−P|", bars: [
      { label: "M=1, X=4", val: 6, pLabel: "6" },
      { label: "M=2, X=2", val: 75, pLabel: "75", highlight: true },
      { label: "M=3, X=0", val: 200, pLabel: "200" },
      { label: "M=4, X=2", val: 150, pLabel: "150", highlight: true },
      { label: "M=5, X=4", val: 30, pLabel: "30", highlight: true },
      { label: "M=6, X=6", val: 1, pLabel: "1" }
    ]},
    facts: [
      { kind: "norm", name: "Total Selections", desc: "${^{11}C_6} = 462$ equally likely $6$-book sets." },
      { kind: "vel", name: "Mean Formula", desc: "$\\alpha = E(|M-P|) = \\sum |M-P|\\,P(M)$." }
    ],
    ncert: "Compute the probability distribution of $(M, P)$ ($M+P=6$, $1\\le M\\le 6$) and evaluate NCERT Expectation $E(X) = \\sum x_k p_k$.",
    breakdown: "Counts ${^6C_M}{^5C_{6-M}}$ and $|M-P|$ values: $M=1: 6\\;(X=4)$; $M=2: 75\\;(X=2)$; $M=3: 200\\;(X=0)$; $M=4: 150\\;(X=2)$; $M=5: 30\\;(X=4)$; $M=6: 1\\;(X=6)$.",
    solve: "$$\\alpha = \\frac{4(6) + 2(75) + 0(200) + 2(150) + 4(30) + 6(1)}{462} = \\frac{600}{462} = \\frac{100}{77} \\Rightarrow 77\\alpha = 100$$"
  }
];
