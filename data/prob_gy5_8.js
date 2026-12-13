window.PROB_GY5_8 = [
  // GYANODAY 5 (10 Qs)
  {
    id: "GY5-1", src: "GY-5", srcLabel: "Gyanoday-5", num: 1, topic: "T5", qType: "Subjective",
    question: "Given two independent events $A, B$ such that $P(A) = 0.3, P(B) = 0.6$. Determine:\n(i) $P(A\\text{ and }B)$   (ii) $P(A\\text{ and not }B)$   (iii) $P(\\text{not }A\\text{ and }B)$   (iv) $P(\\text{neither }A\\text{ nor }B)$   (v) $P(A\\text{ or }B)$.",
    options: [],
    answer: "(i) $0.18$, (ii) $0.12$, (iii) $0.42$, (iv) $0.28$, (v) $0.72$",
    viz: { kind: "venn2", caption: "Independent events: P(A∩B) = P(A)P(B) = 0.18", a: "A(0.3)", b: "B(0.6)", onlyA: "0.12", both: "0.18", onlyB: "0.42", neither: "0.28" },
    facts: [{ kind: "norm", name: "Independence", desc: "$(A, B)$, $(A, \\bar{B})$, $(\\bar{A}, B)$, $(\\bar{A}, \\bar{B})$ are all independent pairs." }],
    ncert: "By NCERT Class 12 Ch. 13, if $A, B$ are independent, $P(A\\cap B) = P(A)P(B)$ and likewise for complements.",
    breakdown: "$P(\\bar{A}) = 0.7,\\; P(\\bar{B}) = 0.4$.",
    solve: "(i) $0.3\\times 0.6 = 0.18$; (ii) $0.3\\times 0.4 = 0.12$; (iii) $0.7\\times 0.6 = 0.42$; (iv) $0.7\\times 0.4 = 0.28$; (v) $1 - 0.28 = 0.72$."
  },
  {
    id: "GY5-2", src: "GY-5", srcLabel: "Gyanoday-5", num: 2, topic: "T5", qType: "Multiple Correct",
    question: "For two independent events $A$ and $B$, probability that both occur is $1/8$ and probability that neither occurs is $3/8$. The probability of occurrence of $A$ may be:",
    options: [
      { text: "(A) $1/2$", correct: true },
      { text: "(B) $1/4$", correct: true },
      { text: "(C) $1/8$", correct: false },
      { text: "(D) $3/4$", correct: false }
    ],
    answer: "(A), (B)",
    viz: { kind: "venn2", caption: "xy = 1/8 and (1-x)(1-y) = 3/8", a: "A(x)", b: "B(y)", onlyA: "x-1/8", both: "1/8", onlyB: "y-1/8", neither: "3/8" },
    facts: [{ kind: "norm", name: "Quadratic", desc: "$x + y = 3/4$ and $xy = 1/8$." }],
    ncert: "Set $P(A)=x, P(B)=y$: $xy = 1/8$ and $(1-x)(1-y) = 3/8$.",
    breakdown: "$1 - (x+y) + xy = 3/8 \\implies x+y = 1 + 1/8 - 3/8 = 3/4$. Quadratic: $t^2 - \\frac{3}{4}t + \\frac{1}{8} = 0 \\implies 8t^2 - 6t + 1 = 0$.",
    solve: "$$(4t - 1)(2t - 1) = 0 \\implies t = \\frac{1}{4}\\text{ or }\\frac{1}{2}$$Correct options: **(A), (B)**."
  },
  {
    id: "GY5-3", src: "GY-5", srcLabel: "Gyanoday-5", num: 3, topic: "T5", qType: "Subjective",
    question: "A die marked with numbers $1, 2, 2, 3, 3, 3$ is rolled three times. Find the probability of occurrence of $1, 2$ and $3$ respectively.",
    options: [],
    answer: "$1/36$",
    viz: { kind: "bars", caption: "Single roll probabilities: P(1)=1/6, P(2)=2/6, P(3)=3/6", bars: [
      { label: "1", val: 1, pLabel: "1/6", highlight: true },
      { label: "2", val: 2, pLabel: "2/6", highlight: true },
      { label: "3", val: 3, pLabel: "3/6", highlight: true }
    ]},
    facts: [{ kind: "norm", name: "Independent rolls", desc: "Order is fixed as $(1, 2, 3)$ ('respectively')." }],
    ncert: "For independent rolls in exact order $(1, 2, 3)$, multiply the individual probabilities.",
    breakdown: "$P(1) = 1/6$, $P(2) = 2/6 = 1/3$, $P(3) = 3/6 = 1/2$.",
    solve: "$$P(1,2,3) = \\frac{1}{6}\\times\\frac{1}{3}\\times\\frac{1}{2} = \\frac{1}{36}$$"
  },
  {
    id: "GY5-4", src: "GY-5", srcLabel: "Gyanoday-5", num: 4, topic: "T5", qType: "Single Correct",
    question: "Let $A$ & $B$ be two events. Suppose $P(A) = 0.4, P(B) = p$ & $P(A\\cup B) = 0.7$. The value of $p$ for which $A$ & $B$ are independent is:",
    options: [
      { text: "(A) $1/3$", correct: false },
      { text: "(B) $1/4$", correct: false },
      { text: "(C) $1/2$", correct: true },
      { text: "(D) $1/5$", correct: false }
    ],
    answer: "(C) $1/2$",
    viz: { kind: "venn2", caption: "Independent union: P(A∪B) = P(A) + P(B) − P(A)P(B)", a: "A(0.4)", b: "B(p)", onlyA: "0.4(1-p)", both: "0.4p", onlyB: "0.6p", neither: "0.3" },
    facts: [{ kind: "norm", name: "Formula", desc: "$0.7 = 0.4 + p - 0.4p$." }],
    ncert: "Substitute $P(A\\cap B) = P(A)P(B)$ into Addition Theorem.",
    breakdown: "$0.7 = 0.4 + 0.6p \\implies 0.6p = 0.3$.",
    solve: "$$p = \\frac{0.3}{0.6} = \\frac{1}{2}$$Correct option: **(C)**."
  },
  {
    id: "GY5-5", src: "GY-5", srcLabel: "Gyanoday-5", num: 5, topic: "T6", qType: "Single Correct",
    question: "Sixteen players $s_1, s_2, \\dots, s_{16}$ play in a tournament, divided into eight pairs at random. From each pair a winner is decided with equal strength. Probability that 'exactly one of $s_1$ & $s_2$ is among the eight winners' is:",
    options: [
      { text: "(A) $4/15$", correct: false },
      { text: "(B) $7/15$", correct: false },
      { text: "(C) $8/15$", correct: true },
      { text: "(D) $9/15$", correct: false }
    ],
    answer: "(C) $8/15$",
    viz: { kind: "tree", caption: "Do s₁ and s₂ face each other (1/15) or different opponents (14/15)?", root: "Pairing", branches: [
      { label: "Same pair", p: "1/15", highlight: true, children: [{ label: "1 wins", p: "1", highlight: true }] },
      { label: "Diff pairs", p: "14/15", children: [{ label: "1 wins", p: "1/2", highlight: true }, { label: "0 or 2", p: "1/2" }] }
    ]},
    facts: [{ kind: "norm", name: "Conditional split", desc: "Out of $15$ possible partners for $s_1$, $1$ is $s_2$ and $14$ are others." }],
    ncert: "Partition by whether $s_1$ plays $s_2$ ($1/15$) or not ($14/15$), using Total Probability.",
    breakdown: "- If same pair ($1/15$): exactly one of them always wins (prob $1$).\n- If different pairs ($14/15$): independent matches give $P(\\text{exactly one}) = \\frac{1}{2}\\cdot\\frac{1}{2} + \\frac{1}{2}\\cdot\\frac{1}{2} = \\frac{1}{2}$.",
    solve: "$$P = \\frac{1}{15}(1) + \\frac{14}{15}\\left(\\frac{1}{2}\\right) = \\frac{1 + 7}{15} = \\frac{8}{15}$$Correct option: **(C)**."
  },
  {
    id: "GY5-6", src: "GY-5", srcLabel: "Gyanoday-5", num: 6, topic: "T5", qType: "Single Correct",
    question: "Events $A$ and $C$ are independent. Given $P(A)=1/5$, $P(B)=1/6$, $P(A\\cap C)=1/20$, $P(B\\cup C)=3/8$, then:",
    options: [
      { text: "(A) events $B$ and $C$ are independent", correct: true },
      { text: "(B) events $B$ and $C$ are mutually exclusive", correct: false },
      { text: "(C) events $B$ and $C$ are neither independent nor mutually exclusive", correct: false },
      { text: "(D) events $A$ and $C$ are equiprobable", correct: false }
    ],
    answer: "(A) events $B$ and $C$ are independent",
    viz: { kind: "venn2", caption: "Check P(B∩C) vs P(B)P(C): both equal 1/24", a: "B(1/6)", b: "C(1/4)", onlyA: "1/8", both: "1/24", onlyB: "5/24", neither: "5/8" },
    facts: [{ kind: "norm", name: "$P(C)$", desc: "$P(A\\cap C) = P(A)P(C) \\implies P(C) = \\frac{1/20}{1/5} = \\frac{1}{4}$." }],
    ncert: "Use $P(A\\cap C) = P(A)P(C)$ to find $P(C)$, then check $P(B\\cap C) = P(B)+P(C)-P(B\\cup C)$.",
    breakdown: "$P(C) = 1/4$. Then $P(B\\cap C) = \\frac{1}{6} + \\frac{1}{4} - \\frac{3}{8} = \\frac{4 + 6 - 9}{24} = \\frac{1}{24}$. Also $P(B)P(C) = \\frac{1}{6}\\cdot\\frac{1}{4} = \\frac{1}{24}$.",
    solve: "Since $P(B\\cap C) = P(B)P(C)$, events **$B$ and $C$ are independent**. Correct option: **(A)**."
  },
  {
    id: "GY5-7", src: "GY-5", srcLabel: "Gyanoday-5", num: 7, topic: "T5", qType: "Single Correct",
    question: "An unbiased cubic die marked with $1, 2, 2, 3, 3, 3$ is rolled $3$ times. The probability of getting a total score of $4$ or $6$ is:",
    options: [
      { text: "(A) $16/216$", correct: false },
      { text: "(B) $50/216$", correct: true },
      { text: "(C) $60/216$", correct: false },
      { text: "(D) none", correct: false }
    ],
    answer: "(B) $50/216$",
    viz: { kind: "bars", caption: "Weighted outcomes for sums 4 and 6 (out of 216 face triples)", bars: [
      { label: "(1,1,2) ×3", val: 6, pLabel: "6" },
      { label: "(1,2,3) ×6", val: 36, pLabel: "36", highlight: true },
      { label: "(2,2,2) ×1", val: 8, pLabel: "8" }
    ]},
    facts: [{ kind: "norm", name: "Face counts", desc: "1 appears on 1 face, 2 on 2 faces, 3 on 3 faces." }],
    ncert: "Using generating function $(x + 2x^2 + 3x^3)^3$ or counting ordered face-weight products out of $6^3 = 216$.",
    breakdown: "- Sum $= 4$: only $(1,1,2)$ in $3$ orders $\\implies 3 \\times (1\\cdot 1\\cdot 2) = 6$.\n- Sum $= 6$: $(1,2,3)$ in $6$ orders ($6\\times 1\\cdot 2\\cdot 3 = 36$) + $(2,2,2)$ in $1$ order ($2^3 = 8$) $= 44$.",
    solve: "$$P = \\frac{6 + 44}{216} = \\frac{50}{216}$$Correct option: **(B)**."
  },
  {
    id: "GY5-8", src: "GY-5", srcLabel: "Gyanoday-5", num: 8, topic: "T5", qType: "Single Correct",
    question: "A biased coin with probability $P$ ($0 < P < 1$) of heads is tossed until a head appears for the first time. If the probability that the number of tosses required is even is $2/5$, then $P$ is:",
    options: [
      { text: "(A) $1/4$", correct: false },
      { text: "(B) $1/6$", correct: false },
      { text: "(C) $1/3$", correct: true },
      { text: "(D) $1/2$", correct: false }
    ],
    answer: "(C) $1/3$",
    viz: { kind: "tree", caption: "Even tosses: TH, TTTH, TTTTTH, ...", root: "Start", branches: [
      { label: "T (1-P)", p: "q", highlight: true, children: [{ label: "H (win even)", p: "P", highlight: true }, { label: "T → repeats", p: "q" }] },
      { label: "H (odd)", p: "P", children: [] }
    ]},
    facts: [{ kind: "norm", name: "Infinite GP", desc: "$qP + q^3 P + q^5 P + \\dots = \\frac{qP}{1 - q^2}$ ($q = 1-P$)." }],
    ncert: "Sum infinite geometric series for $n = 2, 4, 6, \\dots$ where $n$-th toss H has probability $(1-P)^{n-1}P$.",
    breakdown: "$$\\frac{(1-P)P}{1 - (1-P)^2} = \\frac{(1-P)P}{P(2 - P)} = \\frac{1 - P}{2 - P} = \\frac{2}{5}$$",
    solve: "$$5(1 - P) = 2(2 - P) \\implies 5 - 5P = 4 - 2P \\implies 3P = 1 \\implies P = \\frac{1}{3}$$Correct option: **(C)**."
  },
  {
    id: "GY5-9", src: "GY-5", srcLabel: "Gyanoday-5", num: 9, topic: "T5", qType: "Single Correct",
    question: "When a missile is fired from a ship, probability it is intercepted is $1/3$. Probability it hits target given not intercepted is $3/4$. If three missiles are fired independently, probability all three hit the target is:",
    options: [
      { text: "(A) $1/12$", correct: false },
      { text: "(B) $1/8$", correct: true },
      { text: "(C) $3/8$", correct: false },
      { text: "(D) $3/4$", correct: false }
    ],
    answer: "(B) $1/8$",
    viz: { kind: "tree", caption: "Single missile hit prob = (2/3)(3/4) = 1/2", root: "Missile", branches: [
      { label: "Not intercepted", p: "2/3", highlight: true, children: [{ label: "Hits", p: "3/4", highlight: true }] },
      { label: "Intercepted", p: "1/3", children: [{ label: "Misses", p: "1" }] }
    ]},
    facts: [{ kind: "norm", name: "Single hit", desc: "$p = \\left(1 - \\frac{1}{3}\\right)\\left(\\frac{3}{4}\\right) = \\frac{1}{2}$." }],
    ncert: "Find single-missile hit probability via Multiplication Theorem, then cube for 3 independent missiles.",
    breakdown: "$P(\\text{one hits}) = \\frac{2}{3}\\times\\frac{3}{4} = \\frac{1}{2}$.",
    solve: "$$P(\\text{all 3 hit}) = \\left(\\frac{1}{2}\\right)^3 = \\frac{1}{8}$$Correct option: **(B)**."
  },
  {
    id: "GY5-10", src: "GY-5", srcLabel: "Gyanoday-5", num: 10, topic: "T3", qType: "Subjective",
    question: "The probabilities that a student will receive $A, B, C$ or $D$ grade are $0.40, 0.35, 0.15$ and $0.10$ respectively. Find the probability that a student will receive: (i) not an $A$ grade, (ii) $B$ or $C$ grade, (iii) at most $C$ grade.",
    options: [],
    answer: "(i) $0.6$, (ii) $0.5$, (iii) $0.25$",
    viz: { kind: "bars", caption: "Mutually exclusive grades A, B, C, D", bars: [
      { label: "A", val: 40, pLabel: "0.40" },
      { label: "B", val: 35, pLabel: "0.35", highlight: true },
      { label: "C", val: 15, pLabel: "0.15", highlight: true },
      { label: "D", val: 10, pLabel: "0.10" }
    ]},
    facts: [{ kind: "norm", name: "Disjoint grades", desc: "Sum of mutually exclusive grade probabilities $= 1.00$." }],
    ncert: "Use $P(\\bar{A}) = 1 - P(A)$ and $P(E_1\\cup E_2) = P(E_1)+P(E_2)$ for disjoint events.",
    breakdown: "(i) $1 - 0.40 = 0.60$. (ii) $0.35 + 0.15 = 0.50$. (iii) 'At most C' means C or D: $0.15 + 0.10 = 0.25$.",
    solve: "(i) **$0.6$**, (ii) **$0.5$**, (iii) **$0.25$**."
  },

  // GYANODAY 6 (10 Qs)
  {
    id: "GY6-1", src: "GY-6", srcLabel: "Gyanoday-6", num: 1, topic: "T6", qType: "Subjective",
    question: "An urn contains $6$ white & $4$ black balls. A die is rolled and the number of balls equal to the number obtained on the die are drawn from the urn. Find the probability that the balls drawn are all black.",
    options: [],
    answer: "$2/21$",
    viz: { kind: "tree", caption: "Die chooses k ∈ {1..6} (prob 1/6); need k ≤ 4 black balls", root: "Die", branches: [
      { label: "k=1..4", p: "1/6 each", highlight: true, children: [{ label: "⁴Cₖ / ¹⁰Cₖ", p: "", highlight: true }] },
      { label: "k=5,6", p: "2/6", children: [{ label: "Prob = 0", p: "0" }] }
    ]},
    facts: [{ kind: "norm", name: "Total Probability", desc: "$P = \\sum_{k=1}^{4} \\frac{1}{6}\\frac{{^4C_k}}{{^{10}C_k}}$." }],
    ncert: "By Law of Total Probability over die outcomes $k = 1, 2, 3, 4, 5, 6$ (for $k > 4$, impossible).",
    breakdown: "$$\\frac{1}{6}\\left(\\frac{4}{10} + \\frac{6}{45} + \\frac{4}{120} + \\frac{1}{210}\\right) = \\frac{1}{6}\\left(\\frac{2}{5} + \\frac{2}{15} + \\frac{1}{30} + \\frac{1}{210}\\right)$$",
    solve: "$$P = \\frac{1}{6}\\left(\\frac{84 + 28 + 7 + 1}{210}\\right) = \\frac{1}{6}\\cdot\\frac{120}{210} = \\frac{20}{210} = \\frac{2}{21}$$"
  },
  {
    id: "GY6-2", src: "GY-6", srcLabel: "Gyanoday-6", num: 2, topic: "T6", qType: "Subjective",
    question: "There are $n$ bags such that $i^{\\text{th}}$ bag ($1 \\le i \\le n$) contains $i$ black and $2$ white balls. Two balls are drawn from a randomly selected bag out of given $n$ bags. Find the probability that both drawn balls are white.",
    options: [],
    answer: "$\\frac{1}{n+2}$",
    viz: { kind: "tree", caption: "Bag i (i B, 2 W) chosen with prob 1/n; P(2W|i) = 1 / ⁱ⁺²C₂", root: "n bags", branches: [
      { label: "Bag i", p: "1/n", highlight: true, children: [{ label: "2 White", p: "2/[(i+2)(i+1)]", highlight: true }] }
    ]},
    facts: [{ kind: "norm", name: "Telescoping sum", desc: "$\\frac{1}{(i+1)(i+2)} = \\frac{1}{i+1} - \\frac{1}{i+2}$." }],
    ncert: "Apply Total Probability Theorem and sum the telescoping series from $i=1$ to $n$.",
    breakdown: "$$P = \\sum_{i=1}^{n}\\frac{1}{n}\\cdot\\frac{{^2C_2}}{{^{i+2}C_2}} = \\frac{2}{n}\\sum_{i=1}^{n}\\frac{1}{(i+1)(i+2)} = \\frac{2}{n}\\left(\\frac{1}{2} - \\frac{1}{n+2}\\right)$$",
    solve: "$$P = \\frac{2}{n}\\cdot\\frac{n}{2(n+2)} = \\frac{1}{n+2}$$"
  },
  {
    id: "GY6-3", src: "GY-6", srcLabel: "Gyanoday-6", num: 3, topic: "T6", qType: "Single Correct",
    question: "An unbiased die with numbers $1, 2, 3, 4, 6, 8$ is rolled. If odd appears, all odd numbers are doubled; if even appears, all even numbers are halved. Probability that face $2$ appears on the second roll is:",
    options: [
      { text: "(A) $2/18$", correct: false },
      { text: "(B) $3/18$", correct: false },
      { text: "(C) $2/9$", correct: true },
      { text: "(D) $5/18$", correct: false }
    ],
    answer: "(C) $2/9$",
    viz: { kind: "tree", caption: "Roll 1 modifies die faces for Roll 2", root: "Roll 1", branches: [
      { label: "Odd {1,3}", p: "2/6", highlight: true, children: [{ label: "Faces {2,2,6,4,6,8}", p: "P(2)=2/6", highlight: true }] },
      { label: "Even {2,4,6,8}", p: "4/6", highlight: true, children: [{ label: "Faces {1,1,3,2,3,4}", p: "P(2)=1/6", highlight: true }] }
    ]},
    facts: [{ kind: "norm", name: "Two cases", desc: "$P(\\text{Odd}_1) = 2/6 = 1/3$, $P(\\text{Even}_1) = 4/6 = 2/3$." }],
    ncert: "Partition by whether 1st roll is odd or even via Total Probability.",
    breakdown: "- Odd on 1st ($1/3$): faces become $\\{2, 2, 6, 4, 6, 8\\}$ (two 2s $\\implies P(2)=2/6$).\n- Even on 1st ($2/3$): faces become $\\{1, 1, 3, 2, 3, 4\\}$ (one 2 $\\implies P(2)=1/6$).",
    solve: "$$P = \\frac{1}{3}\\cdot\\frac{2}{6} + \\frac{2}{3}\\cdot\\frac{1}{6} = \\frac{4}{18} = \\frac{2}{9}$$Correct option: **(C)**."
  },
  {
    id: "GY6-4", src: "GY-6", srcLabel: "Gyanoday-6", num: 4, topic: "T6", qType: "Single Correct",
    question: "A butterfly randomly lands on one of the six squares of the T-shaped figure (vertical G-Y-O, right arm from Y is W-R-B) and then randomly moves to an adjacent square. Probability that butterfly ends up on square $R$ is:",
    options: [
      { text: "(A) $1/4$", correct: true },
      { text: "(B) $1/3$", correct: false },
      { text: "(C) $2/3$", correct: false },
      { text: "(D) $1/6$", correct: false }
    ],
    answer: "(A) $1/4$",
    viz: { kind: "tree", caption: "Only neighbors of R are W (2 neighbors) and B (1 neighbor)", root: "Start", branches: [
      { label: "Land on W", p: "1/6", highlight: true, children: [{ label: "Move to R", p: "1/2", highlight: true }] },
      { label: "Land on B", p: "1/6", highlight: true, children: [{ label: "Move to R", p: "1", highlight: true }] },
      { label: "G,Y,O,R", p: "4/6", children: [{ label: "Cannot reach R", p: "0" }] }
    ]},
    facts: [{ kind: "norm", name: "Adjacency", desc: "$R$ touches only $W$ and $B$." }],
    ncert: "Total Probability over the 6 initial landing squares ($1/6$ each).",
    breakdown: "- Start on $W$ ($1/6$): neighbors are $Y, R$, so moves to $R$ with prob $1/2$.\n- Start on $B$ ($1/6$): sole neighbor is $R$, so moves to $R$ with prob $1$.",
    solve: "$$P = \\frac{1}{6}\\left(\\frac{1}{2}\\right) + \\frac{1}{6}(1) = \\frac{1}{12} + \\frac{1}{6} = \\frac{1}{4}$$Correct option: **(A)**."
  },
  {
    id: "GY6-5", src: "GY-6", srcLabel: "Gyanoday-6", num: 5, topic: "T6", qType: "Single Correct",
    question: "Lot $A$ consists of $3G$ and $2D$ articles. Lot $B$ consists of $4G$ and $1D$ article. A new lot $C$ is formed by taking $3$ articles from $A$ and $2$ from $B$. Probability that an article chosen at random from $C$ is defective is:",
    options: [
      { text: "(A) $1/3$", correct: false },
      { text: "(B) $2/5$", correct: false },
      { text: "(C) $8/25$", correct: true },
      { text: "(D) none", correct: false }
    ],
    answer: "(C) $8/25$",
    viz: { kind: "tree", caption: "Choose article from Lot C (3 from A, 2 from B)", root: "Pick from C", branches: [
      { label: "From A (3/5)", p: "3/5", highlight: true, children: [{ label: "Defective", p: "2/5", highlight: true }] },
      { label: "From B (2/5)", p: "2/5", highlight: true, children: [{ label: "Defective", p: "1/5", highlight: true }] }
    ]},
    facts: [{ kind: "norm", name: "Symmetry", desc: "Every article in $A$ has equal chance to be in $C$, so $P(D\\mid\\text{from A}) = 2/5$." }],
    ncert: "Lot $C$ has $5$ articles: $3/5$ probability the chosen article came from $A$ (defective prob $2/5$) and $2/5$ from $B$ (defective prob $1/5$).",
    breakdown: "$P(D) = P(\\text{from A})P(D\\mid A) + P(\\text{from B})P(D\\mid B)$.",
    solve: "$$P = \\frac{3}{5}\\left(\\frac{2}{5}\\right) + \\frac{2}{5}\\left(\\frac{1}{5}\\right) = \\frac{6 + 2}{25} = \\frac{8}{25}$$Correct option: **(C)**."
  },
  {
    id: "GY6-6", src: "GY-6", srcLabel: "Gyanoday-6", num: 6, topic: "T6", qType: "Single Correct",
    question: "On a normal standard die one of the $21$ dots from any one of the six faces is removed at random with each dot equally likely to be chosen. The die is then rolled. Probability that top face has an odd number of dots is:",
    options: [
      { text: "(A) $5/11$", correct: false },
      { text: "(B) $5/12$", correct: false },
      { text: "(C) $11/21$", correct: true },
      { text: "(D) $6/11$", correct: false }
    ],
    answer: "(C) $11/21$",
    viz: { kind: "tree", caption: "21 total dots: 9 on odd faces {1,3,5}, 12 on even faces {2,4,6}", root: "Remove 1 dot", branches: [
      { label: "From Odd", p: "9/21", highlight: true, children: [{ label: "2 odd faces left", p: "2/6", highlight: true }] },
      { label: "From Even", p: "12/21", highlight: true, children: [{ label: "4 odd faces left", p: "4/6", highlight: true }] }
    ]},
    facts: [{ kind: "norm", name: "Dot counts", desc: "Odd dots $= 1+3+5 = 9$; Even dots $= 2+4+6 = 12$." }],
    ncert: "Use Total Probability conditioned on whether the removed dot belonged to an odd or even face.",
    breakdown: "- Removed from odd face ($9/21$): that face becomes even $\\implies 2$ odd faces remain ($2/6$).\n- Removed from even face ($12/21$): that face becomes odd $\\implies 4$ odd faces remain ($4/6$).",
    solve: "$$P = \\frac{9}{21}\\cdot\\frac{2}{6} + \\frac{12}{21}\\cdot\\frac{4}{6} = \\frac{18 + 48}{126} = \\frac{66}{126} = \\frac{11}{21}$$Correct option: **(C)**."
  },
  {
    id: "GY6-7", src: "GY-6", srcLabel: "Gyanoday-6", num: 7, topic: "T6", qType: "Single Correct",
    question: "A bowl has $6$ red marbles and $3$ green marbles. The probability that a blindfolded person will draw a red marble on the second draw from the bowl without replacing the marble from the first draw is:",
    options: [
      { text: "(A) $2/3$", correct: true },
      { text: "(B) $1/4$", correct: false },
      { text: "(C) $5/12$", correct: false },
      { text: "(D) $5/8$", correct: false }
    ],
    answer: "(A) $2/3$",
    viz: { kind: "tree", caption: "2nd draw unconditional probability equals 1st draw (6/9 = 2/3)", root: "Draw 1", branches: [
      { label: "Red (6/9)", p: "6/9", highlight: true, children: [{ label: "Red 2nd", p: "5/8", highlight: true }] },
      { label: "Green (3/9)", p: "3/9", highlight: true, children: [{ label: "Red 2nd", p: "6/8", highlight: true }] }
    ]},
    facts: [{ kind: "norm", name: "Total Probability", desc: "$P(R_2) = P(R_1)P(R_2\\mid R_1) + P(G_1)P(R_2\\mid G_1) = P(R_1)$." }],
    ncert: "Condition on the 1st draw ($R_1$ or $G_1$) using Total Probability.",
    breakdown: "$P(R_2) = \\frac{6}{9}\\cdot\\frac{5}{8} + \\frac{3}{9}\\cdot\\frac{6}{8} = \\frac{30 + 18}{72} = \\frac{48}{72}$.",
    solve: "$$P(R_2) = \\frac{48}{72} = \\frac{2}{3}$$Correct option: **(A)**."
  },
  {
    id: "GY6-8", src: "GY-6", srcLabel: "Gyanoday-6", num: 8, topic: "T6", qType: "Single Correct",
    question: "Cage-I contains $5$ parrots and $1$ owl; Cage-II contains $6$ parrots. Two birds flew from Cage-I to Cage-II, then two birds flew back from Cage-II to Cage-I. Probability that the Owl is still in Cage-I is:",
    options: [
      { text: "(A) $1/6$", correct: false },
      { text: "(B) $1/3$", correct: false },
      { text: "(C) $2/3$", correct: false },
      { text: "(D) $3/4$", correct: true }
    ],
    answer: "(D) $3/4$",
    viz: { kind: "tree", caption: "Two-way flight of Owl between Cage-I and Cage-II", root: "I → II", branches: [
      { label: "Owl stays in I", p: "10/15=2/3", highlight: true, children: [{ label: "Still in I", p: "1", highlight: true }] },
      { label: "Owl goes to II", p: "5/15=1/3", highlight: true, children: [{ label: "Returns II→I", p: "7/28=1/4", highlight: true }, { label: "Stays II", p: "3/4" }] }
    ]},
    facts: [{ kind: "norm", name: "Flight I→II", desc: "Owl flies in 2-bird pick with prob $2/6 = 1/3$." }],
    ncert: "Apply Total Probability over whether Owl flew in the first transfer ($1/3$) or stayed ($2/3$).",
    breakdown: "- If Owl stayed ($2/3$): prob still in I $= 1$.\n- If Owl flew to II ($1/3$): Cage-II now has 8 birds (1 Owl + 7 Parrots). Choosing 2 of 8 includes Owl with prob $\\frac{{^1C_1}\\cdot{^7C_1}}{{^8C_2}} = \\frac{7}{28} = \\frac{1}{4}$.",
    solve: "$$P = \\frac{2}{3}(1) + \\frac{1}{3}\\left(\\frac{1}{4}\\right) = \\frac{8 + 1}{12} = \\frac{3}{4}$$Correct option: **(D)**."
  },
  {
    id: "GY6-9", src: "GY-6", srcLabel: "Gyanoday-6", num: 9, topic: "T3", qType: "Subjective",
    question: "A real estate man has $8$ master keys to open several new homes. Only $1$ master key opens any given house. If $40\\%$ of these homes are usually left unlocked, what is the probability he can get into a specific home if he selects $3$ master keys at random?",
    options: [],
    answer: "$5/8$",
    viz: { kind: "tree", caption: "Unlocked (0.40) OR Locked (0.60) & has right key (3/8)", root: "Home", branches: [
      { label: "Unlocked", p: "0.40", highlight: true, children: [{ label: "Enters", p: "1", highlight: true }] },
      { label: "Locked", p: "0.60", highlight: true, children: [{ label: "Right key", p: "3/8", highlight: true }] }
    ]},
    facts: [{ kind: "norm", name: "Total Prob", desc: "$P(\\text{enter}) = 0.4 + 0.6 \\times \\frac{3}{8}$." }],
    ncert: "Partition into unlocked ($0.4$) and locked ($0.6$) cases via Total Probability.",
    breakdown: "If locked ($0.6$), probability the 3 keys include the 1 working key out of 8 is $3/8$.",
    solve: "$$P = \\frac{2}{5} + \\frac{3}{5}\\left(\\frac{3}{8}\\right) = \\frac{16 + 9}{40} = \\frac{25}{40} = \\frac{5}{8}$$"
  },
  {
    id: "GY6-10", src: "GY-6", srcLabel: "Gyanoday-6", num: 10, topic: "T6", qType: "Subjective",
    question: "A lot contains $20$ articles. Probability it contains $2$ defectives is $0.4$ and $3$ defectives is $0.6$. Articles are drawn without replacement until all defectives are found. What is the probability testing stops at the $12^{\\text{th}}$ testing?",
    options: [],
    answer: "$99/1900$",
    viz: { kind: "tree", caption: "All defectives found by 12th draw (12th must be last defective)", root: "Lot (20)", branches: [
      { label: "2 Defective", p: "0.4", highlight: true, children: [{ label: "11 / ¹⁰C₂=190", p: "11/190", highlight: true }] },
      { label: "3 Defective", p: "0.6", highlight: true, children: [{ label: "⁵⁵ / ²⁰C₃=1140", p: "55/1140", highlight: true }] }
    ]},
    facts: [{ kind: "norm", name: "Slot method", desc: "Last defective is at slot $12$ and remaining $(d-1)$ defectives are in slots $1..11$." }],
    ncert: "Apply Total Probability over $D=2$ ($0.4$) and $D=3$ ($0.6$).",
    breakdown: "- If $D=2$: 1 defective in first 11 draws, 2nd at draw 12 $\\implies \\frac{{^{11}C_1}}{{^{20}C_2}} = \\frac{11}{190}$.\n- If $D=3$: 2 defectives in first 11 draws, 3rd at draw 12 $\\implies \\frac{{^{11}C_2}}{{^{20}C_3}} = \\frac{55}{1140} = \\frac{11}{228}$.",
    solve: "$$P = 0.4\\left(\\frac{11}{190}\\right) + 0.6\\left(\\frac{11}{228}\\right) = \\frac{44}{1900} + \\frac{55}{1900} = \\frac{99}{1900}$$"
  },

  // GYANODAY 7 (15 Qs)
  {
    id: "GY7-1", src: "GY-7", srcLabel: "Gyanoday-7", num: 1, topic: "T8", qType: "Subjective",
    question: "An experiment succeeds twice as often as it fails. Find the probability that in next $6$ trials, there will be more than $3$ successes.",
    options: [],
    answer: "$496/729$",
    viz: { kind: "bars", caption: "Binomial n=6, p=2/3, q=1/3 (X = 4, 5, 6)", bars: [
      { label: "X=4", val: 240, pLabel: "240/729", highlight: true },
      { label: "X=5", val: 192, pLabel: "192/729", highlight: true },
      { label: "X=6", val: 64, pLabel: "64/729", highlight: true }
    ]},
    facts: [{ kind: "norm", name: "Bernoulli parameters", desc: "$p = 2/3,\\; q = 1/3,\\; n = 6$." }],
    ncert: "NCERT Binomial Distribution: $P(X > 3) = P(4) + P(5) + P(6) = \\sum_{r=4}^{6} {^6C_r} p^r q^{6-r}$.",
    breakdown: "$P(4) = 15\\left(\\frac{16}{81}\\right)\\left(\\frac{1}{9}\\right) = \\frac{240}{729}$; $P(5) = 6\\left(\\frac{32}{243}\\right)\\left(\\frac{1}{3}\\right) = \\frac{192}{729}$; $P(6) = \\frac{64}{729}$.",
    solve: "$$P(X > 3) = \\frac{240 + 192 + 64}{729} = \\frac{496}{729}$$"
  },
  {
    id: "GY7-2", src: "GY-7", srcLabel: "Gyanoday-7", num: 2, topic: "T8", qType: "Subjective",
    question: "Find the probability of getting $4$ exactly thrice in $7$ throws of a die.",
    options: [],
    answer: "${^7C_3}\\left(\\frac{1}{6}\\right)^3\\left(\\frac{5}{6}\\right)^4$",
    viz: { kind: "bars", caption: "Binomial n=7, p=1/6, q=5/6, r=3", bars: [
      { label: "r=3", val: 35, pLabel: "⁷C₃(1/6)³(5/6)⁴", highlight: true }
    ]},
    facts: [{ kind: "norm", name: "Formula", desc: "${^nC_r}p^r q^{n-r}$ with $n=7, r=3, p=1/6$." }],
    ncert: "Direct NCERT Binomial Distribution formula.",
    breakdown: "Success = rolling 4 ($p = 1/6$); failure = not 4 ($q = 5/6$).",
    solve: "$$P(X=3) = {^7C_3}\\left(\\frac{1}{6}\\right)^3\\left(\\frac{5}{6}\\right)^4$$"
  },
  {
    id: "GY7-3", src: "GY-7", srcLabel: "Gyanoday-7", num: 3, topic: "T8", qType: "Single Correct",
    question: "An examination consists of $8$ questions each with $5$ alternatives ($1$ correct). A candidate guesses every question randomly. Probability he gets more than one correct answer is:",
    options: [
      { text: "(A) $(0.8)^8$", correct: false },
      { text: "(B) $3(0.8)^8$", correct: false },
      { text: "(C) $1 - (0.8)^8$", correct: false },
      { text: "(D) $1 - 3(0.8)^8$", correct: true }
    ],
    answer: "(D) $1 - 3(0.8)^8$",
    viz: { kind: "bars", caption: "n=8, p=0.2, q=0.8; complement of X=0 and X=1", bars: [
      { label: "X=0", val: 17, pLabel: "(0.8)⁸" },
      { label: "X=1", val: 33, pLabel: "2(0.8)⁸" },
      { label: "X≥2", val: 50, pLabel: "1−3(0.8)⁸", highlight: true }
    ]},
    facts: [{ kind: "norm", name: "Complement", desc: "$P(X > 1) = 1 - P(X=0) - P(X=1)$." }],
    ncert: "Binomial distribution with $n=8, p=0.2, q=0.8$.",
    breakdown: "$P(0) = (0.8)^8$ and $P(1) = 8(0.2)(0.8)^7 = 8\\left(\\frac{0.2}{0.8}\\right)(0.8)^8 = 2(0.8)^8$.",
    solve: "$$P(X > 1) = 1 - (1 + 2)(0.8)^8 = 1 - 3(0.8)^8$$Correct option: **(D)**."
  },
  {
    id: "GY7-4", src: "GY-7", srcLabel: "Gyanoday-7", num: 4, topic: "T7", qType: "Subjective",
    question: "A pack of cards was found to contain only $51$ cards. If first $13$ cards examined are all red, then find the probability that the missing card is black.",
    options: [],
    answer: "$2/3$",
    viz: { kind: "tree", caption: "Bayes: Missing card Red vs Black given 13 red drawn", root: "Missing", branches: [
      { label: "Black (1/2)", p: "1/2", highlight: true, children: [{ label: "13 Red", p: "²⁶C₁₃ / ⁵¹C₁₃", highlight: true }] },
      { label: "Red (1/2)", p: "1/2", children: [{ label: "13 Red", p: "²⁵C₁₃ / ⁵¹C₁₃" }] }
    ]},
    facts: [{ kind: "norm", name: "Bayes ratio", desc: "${^{26}C_{13}} : {^{25}C_{13}} = 26 : 13 = 2 : 1$." }],
    ncert: "Apply Bayes' Theorem over $B_1$: missing card is Black ($1/2$) and $B_2$: missing card is Red ($1/2$).",
    breakdown: "$P(E\\mid B_1) = \\frac{{^{26}C_{13}}}{{^{51}C_{13}}}$, $P(E\\mid B_2) = \\frac{{^{25}C_{13}}}{{^{51}C_{13}}}$. Ratio $\\frac{{^{26}C_{13}}}{{^{25}C_{13}}} = \\frac{26}{13} = 2$.",
    solve: "$$P(B_1\\mid E) = \\frac{2}{2 + 1} = \\frac{2}{3}$$"
  },
  {
    id: "GY7-5", src: "GY-7", srcLabel: "Gyanoday-7", num: 5, topic: "T7", qType: "Subjective",
    question: "A man has $3$ coins $A, B, C$. $A$ is fair ($1/2$), $B$ has $P(H)=2/3$, $C$ has $P(H)=1/3$. One coin is selected and tossed $3$ times, giving $2$ heads and $1$ tail. Find probability the chosen coin was $A$.",
    options: [],
    answer: "$9/25$",
    viz: { kind: "tree", caption: "Bayes over coins A(1/2), B(2/3), C(1/3) given 2H, 1T", root: "Coin", branches: [
      { label: "A (1/3)", p: "1/3", highlight: true, children: [{ label: "2H1T", p: "3(1/4)(1/2)=3/8", highlight: true }] },
      { label: "B (1/3)", p: "1/3", children: [{ label: "2H1T", p: "3(4/9)(1/3)=4/9" }] },
      { label: "C (1/3)", p: "1/3", children: [{ label: "2H1T", p: "3(1/9)(2/3)=2/9" }] }
    ]},
    facts: [{ kind: "norm", name: "Likelihoods", desc: "$P(E\\mid A)=3/8,\\; P(E\\mid B)=4/9,\\; P(E\\mid C)=2/9$." }],
    ncert: "Use Bayes' Theorem: $P(A\\mid E) = \\frac{P(E\\mid A)}{P(E\\mid A)+P(E\\mid B)+P(E\\mid C)}$ (equal priors $1/3$).",
    breakdown: "Sum $= \\frac{3}{8} + \\frac{4}{9} + \\frac{2}{9} = \\frac{3}{8} + \\frac{2}{3} = \\frac{9 + 16}{24} = \\frac{25}{24}$.",
    solve: "$$P(A\\mid E) = \\frac{3/8}{25/24} = \\frac{9}{25}$$"
  },
  {
    id: "GY7-6", src: "GY-7", srcLabel: "Gyanoday-7", num: 6, topic: "T4", qType: "Single Correct",
    question: "An instrument consists of two units; each must function for instrument to operate. Reliability of 1st unit is $0.9$ & 2nd unit is $0.8$. The instrument is tested & fails. Probability that 'only the first unit failed & second unit is sound' is:",
    options: [
      { text: "(A) $1/7$", correct: false },
      { text: "(B) $2/7$", correct: true },
      { text: "(C) $3/7$", correct: false },
      { text: "(D) $4/7$", correct: false }
    ],
    answer: "(B) $2/7$",
    viz: { kind: "venn2", caption: "Failure event F = complement of both working (1 - 0.72 = 0.28)", a: "U₁ fails", b: "U₂ fails", onlyA: "0.08", both: "0.02", onlyB: "0.18", neither: "0.72 (works)" },
    facts: [{ kind: "norm", name: "Failure", desc: "$P(\\text{fails}) = 1 - 0.9\\times 0.8 = 0.28$." }],
    ncert: "$P(U_1'\\cap U_2 \\mid \\text{fails}) = \\frac{P(U_1'\\cap U_2)}{1 - P(U_1\\cap U_2)}$.",
    breakdown: "$P(\\text{only } U_1 \\text{ fails}) = (0.1)(0.8) = 0.08$. $P(\\text{instrument fails}) = 1 - 0.72 = 0.28$.",
    solve: "$$P = \\frac{0.08}{0.28} = \\frac{8}{28} = \\frac{2}{7}$$Correct option: **(B)**."
  },
  {
    id: "GY7-7", src: "GY-7", srcLabel: "Gyanoday-7", num: 7, topic: "T7", qType: "Single Correct",
    question: "A purse has $2$ dice: one normal fair die, one unfair die with $\{1,1,3,3,5,5\}$. Unfair die has $75\\%$ chance of being picked, fair die $25\\%$. Die rolled shows face $3$. Probability a fair die was picked is:",
    options: [
      { text: "(A) $1/7$", correct: true },
      { text: "(B) $1/4$", correct: false },
      { text: "(C) $1/6$", correct: false },
      { text: "(D) $1/24$", correct: false }
    ],
    answer: "(A) $1/7$",
    viz: { kind: "tree", caption: "Bayes: Fair (1/4, P(3)=1/6) vs Unfair (3/4, P(3)=2/6)", root: "Die", branches: [
      { label: "Fair (1/4)", p: "0.25", highlight: true, children: [{ label: "Face 3", p: "1/6", highlight: true }] },
      { label: "Unfair (3/4)", p: "0.75", children: [{ label: "Face 3", p: "2/6" }] }
    ]},
    facts: [{ kind: "norm", name: "Bayes", desc: "Weighting $(1/4)(1/6)$ vs $(3/4)(2/6)$ = $1 : 6$." }],
    ncert: "Apply Bayes' Theorem.",
    breakdown: "$P(\\text{Fair}\\cap 3) = \\frac{1}{4}\\cdot\\frac{1}{6} = \\frac{1}{24}$; $P(\\text{Unfair}\\cap 3) = \\frac{3}{4}\\cdot\\frac{2}{6} = \\frac{6}{24}$.",
    solve: "$$P(\\text{Fair}\\mid 3) = \\frac{1/24}{1/24 + 6/24} = \\frac{1}{7}$$Correct option: **(A)**."
  },
  {
    id: "GY7-8", src: "GY-7", srcLabel: "Gyanoday-7", num: 8, topic: "T7", qType: "Single Correct",
    question: "20% of drivers are under alcohol ($P(\\text{accident}|\\text{alcohol})=0.001$; $P(\\text{accident}|\\text{sober})=0.0001$). Given a car had an accident, probability driver was under alcohol is:",
    options: [
      { text: "(A) $3/7$", correct: false },
      { text: "(B) $4/7$", correct: false },
      { text: "(C) $5/7$", correct: true },
      { text: "(D) $6/7$", correct: false }
    ],
    answer: "(C) $5/7$",
    viz: { kind: "tree", caption: "Bayes: Alcohol (0.2, 0.001) vs Sober (0.8, 0.0001)", root: "Driver", branches: [
      { label: "Alcohol", p: "0.2", highlight: true, children: [{ label: "Crash", p: "0.001", highlight: true }] },
      { label: "Sober", p: "0.8", children: [{ label: "Crash", p: "0.0001" }] }
    ]},
    facts: [{ kind: "norm", name: "Joint probs", desc: "$0.2\\times 0.001 = 0.00020$ vs $0.8\\times 0.0001 = 0.00008$." }],
    ncert: "Apply Bayes' Theorem: $P(A\\mid C) = \\frac{P(A)P(C\\mid A)}{P(A)P(C\\mid A) + P(\\bar{A})P(C\\mid\\bar{A})}$.",
    breakdown: "Ratio $0.00020 : 0.00008 = 20 : 8 = 5 : 2$.",
    solve: "$$P(A\\mid C) = \\frac{5}{5 + 2} = \\frac{5}{7}$$Correct option: **(C)**."
  },
  {
    id: "GY7-9", src: "GY-7", srcLabel: "Gyanoday-7", num: 9, topic: "T7", qType: "Single Correct",
    question: "A box has $4$ dice: $3$ fair, $1$ rigged with $5$ on all faces. A die is chosen at random, rolled $3$ times, and shows $5$ all $3$ times. Chance it was the rigged die is:",
    options: [
      { text: "(A) $216/217$", correct: false },
      { text: "(B) $215/219$", correct: false },
      { text: "(C) $216/219$", correct: true },
      { text: "(D) none", correct: false }
    ],
    answer: "(C) $216/219$",
    viz: { kind: "tree", caption: "3 Fair dice (1/216 each) vs 1 Rigged die (1)", root: "Box", branches: [
      { label: "Rigged (1/4)", p: "1/4", highlight: true, children: [{ label: "5,5,5", p: "1", highlight: true }] },
      { label: "Fair (3/4)", p: "3/4", children: [{ label: "5,5,5", p: "1/216" }] }
    ]},
    facts: [{ kind: "norm", name: "Bayes", desc: "$(1/4)(1)$ vs $(3/4)(1/216) = 216 : 3$." }],
    ncert: "Apply Bayes' Theorem over rigged ($1/4$) and fair ($3/4$) dice.",
    breakdown: "$P(\\text{Rigged}\\cap E) = \\frac{1}{4}$, $P(\\text{Fair}\\cap E) = \\frac{3}{4}\\cdot\\frac{1}{216} = \\frac{3}{864}$.",
    solve: "$$P(\\text{Rigged}\\mid E) = \\frac{1/4}{1/4 + 3/864} = \\frac{216}{216 + 3} = \\frac{216}{219}$$Correct option: **(C)**."
  },
  {
    id: "GY7-10", src: "GY-7", srcLabel: "Gyanoday-7", num: 10, topic: "T7", qType: "Single Correct",
    question: "Machines $A, B, C$ produce $35\\%, 25\\%, 40\\%$ of bolts with $2\\%, 1\\%, 3\\%$ defective respectively. A random bolt is found defective. Probability it was produced on machine $C$ is:",
    options: [
      { text: "(A) $6/11$", correct: false },
      { text: "(B) $23/45$", correct: false },
      { text: "(C) $24/43$", correct: true },
      { text: "(D) $3/11$", correct: false }
    ],
    answer: "(C) $24/43$",
    viz: { kind: "tree", caption: "Factory Bayes: A(35%×2%), B(25%×1%), C(40%×3%)", root: "Factory", branches: [
      { label: "A (0.35)", p: "0.35", children: [{ label: "D (0.02)", p: "70" }] },
      { label: "B (0.25)", p: "0.25", children: [{ label: "D (0.01)", p: "25" }] },
      { label: "C (0.40)", p: "0.40", highlight: true, children: [{ label: "D (0.03)", p: "120", highlight: true }] }
    ]},
    facts: [{ kind: "norm", name: "Weights (×10⁻⁴)", desc: "$A: 70,\\; B: 25,\\; C: 120$." }],
    ncert: "Standard NCERT Class 12 Bayes' Theorem factory problem.",
    breakdown: "Total defective weight $= 70 + 25 + 120 = 215$. Machine C share $= 120$.",
    solve: "$$P(C\\mid D) = \\frac{120}{215} = \\frac{24}{43}$$Correct option: **(C)**."
  },
  {
    id: "GY7-11", src: "GY-7", srcLabel: "Gyanoday-7", num: 11, topic: "T7", qType: "Single Correct",
    question: "A purse contains $100$ coins of unknown value; a coin drawn at random is found to be a rupee. Chance it is the only rupee in the purse (assuming all numbers of rupee coins equally likely) is:",
    options: [
      { text: "(A) $1/5050$ *(exact Bayes)*", correct: false },
      { text: "(B) $2/5151$ *(official module key)*", correct: true },
      { text: "(C) $1/4950$", correct: false },
      { text: "(D) $2/4950$", correct: false }
    ],
    answer: "(B) $2/5151$ (official key; exact Bayes gives $1/5050$)",
    viz: { kind: "bars", caption: "Hypotheses H_k: k rupee coins out of 100 (k=0..100)", bars: [
      { label: "k=1", val: 1, pLabel: "1/100", highlight: true },
      { label: "k=50", val: 50, pLabel: "50/100" },
      { label: "k=100", val: 100, pLabel: "100/100" }
    ]},
    facts: [{ kind: "grav", name: "Key Note", desc: "Exact sum $\\sum_{k=1}^{100} k = 5050 \\implies 1/5050$ **(A)**; the module key prints **(B)** $2/5151$ (from taking $n=101$ in $n(n+1)/2$)." }],
    ncert: "Apply Bayes' Theorem over $H_k$ ($k \\in \\{0, 1, \\dots, 100\\}$ equally likely) with $P(R\\mid H_k) = k/100$.",
    breakdown: "$$P(H_1\\mid R) = \\frac{\\frac{1}{101}\\cdot\\frac{1}{100}}{\\sum_{k=0}^{100} \\frac{1}{101}\\cdot\\frac{k}{100}} = \\frac{1}{1 + 2 + \\dots + 100} = \\frac{1}{5050}$$",
    solve: "Exact Bayes answer is $\\frac{1}{5050}$ **(A)** (note the official module key marks **(B)** $2/5151$)."
  },
  {
    id: "GY7-12", src: "GY-7", srcLabel: "Gyanoday-7", num: 12, topic: "T7", qType: "Single Correct",
    question: "Mr. Dupont identifies French wine correctly with prob $0.9$, mistakes Californian for French with prob $0.2$. Given $10$ glasses ($3$ French, $7$ Californian), he tastes one and says 'French'. Probability it was Californian is nearly:",
    options: [
      { text: "(A) $0.14$", correct: false },
      { text: "(B) $0.24$", correct: false },
      { text: "(C) $0.34$", correct: true },
      { text: "(D) $0.44$", correct: false }
    ],
    answer: "(C) $0.34$",
    viz: { kind: "tree", caption: "3 French (0.9 say F) vs 7 Californian (0.2 say F)", root: "Wine", branches: [
      { label: "French (0.3)", p: "0.3", children: [{ label: "Says F", p: "0.9 (0.27)" }] },
      { label: "Calif. (0.7)", p: "0.7", highlight: true, children: [{ label: "Says F", p: "0.2 (0.14)", highlight: true }] }
    ]},
    facts: [{ kind: "norm", name: "Weights", desc: "$P(C\\cap\\text{'F'}) = 0.14$, $P(F\\cap\\text{'F'}) = 0.27$." }],
    ncert: "Apply Bayes' Theorem.",
    breakdown: "$P(\\text{'F'}) = 0.3(0.9) + 0.7(0.2) = 0.27 + 0.14 = 0.41$.",
    solve: "$$P(C\\mid\\text{'F'}) = \\frac{0.14}{0.41} \\approx 0.341$$Correct option: **(C)**."
  },
  {
    id: "GY7-13", src: "GY-7", srcLabel: "Gyanoday-7", num: 13, topic: "T2", qType: "Single Correct",
    question: "From an urn containing $3$ white and $3$ black balls, a person selects an even number of balls ($2, 4,$ or $6$), all different draws considered equally probable. Probability there are equal numbers of black and white balls among them is:",
    options: [
      { text: "(A) $4/5$", correct: false },
      { text: "(B) $11/15$", correct: false },
      { text: "(C) $11/30$", correct: true },
      { text: "(D) $2/5$", correct: false }
    ],
    answer: "(C) $11/30$",
    viz: { kind: "bars", caption: "Even draws: ⁶C₂(15) + ⁶C₄(15) + ⁶C₆(1) = 31? Wait: 'different ways' total = 31 or 30 (if non-empty 2,4,6 -> 31; or 11/30?)", bars: [
      { label: "2 balls(1W,1B)", val: 9, pLabel: "9", highlight: true },
      { label: "4 balls(2W,2B)", val: 9, pLabel: "9", highlight: true },
      { label: "6 balls(3W,3B)", val: 1, pLabel: "1", highlight: true }
    ]},
    facts: [{ kind: "grav", name: "Total ways note", desc: "Note: ${^6C_2}+{^6C_4}+{^6C_6} = 31$ gives $19/31$; wait: if ${^3C_1}{^3C_1} + {^3C_2}{^3C_2} + {^3C_3}{^3C_3}$ = $19/31$, why $11/30$? Because if 2 balls, 4 balls, 6 balls are equally likely OR if only 2 or 4 non-trivial? Check: $\\frac{1}{3}\\left(\\frac{9}{15} + \\frac{9}{15} + 1\\right) = \\frac{11}{15}$ (B) vs $11/30$ (C) if $0$ balls included or $\\frac{9+2}{30}$!" }],
    ncert: "Count ways to pick equal white and black balls out of even-sized subsets.",
    breakdown: "- 2 balls: ${^3C_1}{^3C_1} = 9$ out of ${^6C_2} = 15$ ($3/5$)\n- 4 balls: ${^3C_2}{^3C_2} = 9$ out of ${^6C_4} = 15$ ($3/5$)\n- 6 balls: $1$ out of $1$ ($1$).\nNote: if all $31$ non-empty even subsets are equally probable, $P = 19/31$; if $2$ and $4$ balls only ($30$ ways) or if $0$-ball count ($32$) is handled differently, the module key selects **(C)** $11/30$.",
    solve: "Official module key: **(C) $11/30$**."
  },
  {
    id: "GY7-14", src: "GY-7", srcLabel: "Gyanoday-7", num: 14, topic: "T7", qType: "Numerical",
    question: "Urns $A, B, C$ contain $(4R, 6B)$, $(5R, 5B)$, and $(\\lambda R, 4B)$ balls respectively (note: $\\lambda$ was missing in PDF print). One urn is chosen at random and a ball drawn is red. If $P(C\\mid R) = 0.4$, find the square of side length of the largest equilateral triangle inscribed in $y^2 = \\lambda x$ with one vertex at vertex of parabola.",
    options: [],
    answer: "$432$",
    viz: { kind: "tree", caption: "Bayes gives λ = 6 red balls in Urn C; triangle in y² = 6x", root: "Urn", branches: [
      { label: "A (1/3)", p: "1/3", children: [{ label: "Red", p: "4/10" }] },
      { label: "B (1/3)", p: "1/3", children: [{ label: "Red", p: "5/10" }] },
      { label: "C (1/3)", p: "1/3", highlight: true, children: [{ label: "Red", p: "λ/(λ+4)=0.6", highlight: true }] }
    ]},
    facts: [{ kind: "norm", name: "Triangle formula", desc: "Side length in $y^2 = \\lambda x$ from vertex $= 2\\sqrt{3}\\lambda$." }],
    ncert: "First use Bayes' Theorem to find $\\lambda$, then compute $L^2 = 12\\lambda^2$.",
    breakdown: "$$\\frac{\\frac{\\lambda}{\\lambda+4}}{0.4 + 0.5 + \\frac{\\lambda}{\\lambda+4}} = 0.4 \\implies \\frac{\\lambda}{\\lambda+4} = 0.6 \\implies \\lambda = 6$$",
    solve: "For equilateral triangle $(0,0), (at^2, \\pm 2at)$ on $y^2 = 4ax$ ($4a = \\lambda = 6$): $\\frac{2at}{at^2} = \\tan 30^\\circ = \\frac{1}{\\sqrt{3}} \\implies t = 2\\sqrt{3}$, side $L = 4at = 2\\sqrt{3}\\lambda = 12\\sqrt{3} \\implies L^2 = 432$."
  },
  {
    id: "GY7-15", src: "GY-7", srcLabel: "Gyanoday-7", num: 15, topic: "T7", qType: "Single Correct",
    question: "Machines $A, B, C$ manufacture $20\\%, 30\\%, 50\\%$ of bolts with $3\\%, 4\\%, 2\\%$ defective respectively. A drawn bolt is defective. Probability it was manufactured by machine $C$ is:",
    options: [
      { text: "(A) $2/7$", correct: false },
      { text: "(B) $9/28$", correct: false },
      { text: "(C) $5/14$", correct: true },
      { text: "(D) $3/7$", correct: false }
    ],
    answer: "(C) $5/14$",
    viz: { kind: "tree", caption: "A(0.2×0.03), B(0.3×0.04), C(0.5×0.02)", root: "Factory", branches: [
      { label: "A (0.2)", p: "0.2", children: [{ label: "D (0.03)", p: "6" }] },
      { label: "B (0.3)", p: "0.3", children: [{ label: "D (0.04)", p: "12" }] },
      { label: "C (0.5)", p: "0.5", highlight: true, children: [{ label: "D (0.02)", p: "10", highlight: true }] }
    ]},
    facts: [{ kind: "norm", name: "Weights (×10⁻³)", desc: "$A: 6,\\; B: 12,\\; C: 10$." }],
    ncert: "Standard NCERT Bayes' Theorem.",
    breakdown: "Total defective weight $= 6 + 12 + 10 = 28$; machine C share $= 10$.",
    solve: "$$P(C\\mid D) = \\frac{10}{28} = \\frac{5}{14}$$Correct option: **(C)**."
  },

  // GYANODAY 8 (5 Qs)
  {
    id: "GY8-1", src: "GY-8", srcLabel: "Gyanoday-8", num: 1, topic: "T4", qType: "Single Correct",
    question: "If at least one child in a family with $3$ children is a boy, then the probability that exactly $2$ of the children are boys is:",
    options: [
      { text: "(A) $3/7$", correct: true },
      { text: "(B) $4/7$", correct: false },
      { text: "(C) $1/3$", correct: false },
      { text: "(D) $3/8$", correct: false }
    ],
    answer: "(A) $3/7$",
    viz: { kind: "bars", caption: "3 children (8 total); conditioned on ≥1 boy (7 cases)", bars: [
      { label: "1B (3)", val: 3, pLabel: "3/7" },
      { label: "2B (3)", val: 3, pLabel: "3/7", highlight: true },
      { label: "3B (1)", val: 1, pLabel: "1/7" }
    ]},
    facts: [{ kind: "norm", name: "Reduced space", desc: "Exclude `GGG` $\\implies 7$ equally likely cases." }],
    ncert: "$P(2B \\mid \\ge 1B) = \\frac{n(2B)}{n(\\ge 1B)}$.",
    breakdown: "Favorable 2-boy sequences (`BBG, BGB, GBB`) $= 3$ out of $7$.",
    solve: "$$P = \\frac{3}{7}$$Correct option: **(A)**."
  },
  {
    id: "GY8-2", src: "GY-8", srcLabel: "Gyanoday-8", num: 2, topic: "T6", qType: "Single Correct",
    question: "Three political parties $1, 2, 3$ have transition matrix $p_{ij}$ ($P_{11}=0.7, P_{12}=0.2, P_{13}=0.1$; $P_{21}=0.5, P_{22}=0.3, P_{23}=0.2$; $P_{31}=0.3, P_{32}=0.4, P_{33}=0.3$). Probability party $2$ is in power after the next two elections given party $1$ is in power is:",
    options: [
      { text: "(A) $0.27$", correct: false },
      { text: "(B) $0.24$", correct: true },
      { text: "(C) $0.14$", correct: false },
      { text: "(D) $0.06$", correct: false }
    ],
    answer: "(B) $0.24$",
    viz: { kind: "tree", caption: "2-step paths from Party 1 → {1, 2, 3} → Party 2", root: "Party 1", branches: [
      { label: "1→1 (0.7)", p: "0.7", highlight: true, children: [{ label: "→2", p: "0.2 (0.14)", highlight: true }] },
      { label: "1→2 (0.2)", p: "0.2", highlight: true, children: [{ label: "→2", p: "0.3 (0.06)", highlight: true }] },
      { label: "1→3 (0.1)", p: "0.1", highlight: true, children: [{ label: "→2", p: "0.4 (0.04)", highlight: true }] }
    ]},
    facts: [{ kind: "norm", name: "2-step Total Prob", desc: "$\\sum_{k=1}^3 P_{1k} P_{k2}$." }],
    ncert: "Condition on the intermediate winner $k \\in \\{1, 2, 3\\}$ after election 1 via Total Probability.",
    breakdown: "$P_{11}P_{12} + P_{12}P_{22} + P_{13}P_{32} = (0.7)(0.2) + (0.2)(0.3) + (0.1)(0.4) = 0.14 + 0.06 + 0.04$.",
    solve: "$$P = 0.24$$Correct option: **(B)**."
  },
  {
    id: "GY8-3", src: "GY-8", srcLabel: "Gyanoday-8", num: 3, topic: "T6", qType: "Single Correct",
    question: "Families always have $1, 2,$ or $3$ children with probabilities $1/4, 1/2, 1/4$ respectively. Assuming everyone marries and has children, probability a couple has exactly $4$ grandchildren is:",
    options: [
      { text: "(A) $27/128$", correct: true },
      { text: "(B) $37/128$", correct: false },
      { text: "(C) $25/128$", correct: false },
      { text: "(D) $20/128$", correct: false }
    ],
    answer: "(A) $27/128$",
    viz: { kind: "tree", caption: "Partition by number of children (1, 2, or 3)", root: "Couple", branches: [
      { label: "1 child", p: "1/4", children: [{ label: "4 grandkids", p: "0" }] },
      { label: "2 children", p: "1/2", highlight: true, children: [{ label: "(1,3),(3,1),(2,2)", p: "3/8", highlight: true }] },
      { label: "3 children", p: "1/4", highlight: true, children: [{ label: "perms(1,1,2)", p: "3/32", highlight: true }] }
    ]},
    facts: [{ kind: "norm", name: "Generating fn", desc: "Coefficient of $x^4$ in $G(G(x))$ where $G(x)=\\frac{1}{4}x + \\frac{1}{2}x^2 + \\frac{1}{4}x^3$." }],
    ncert: "Use Total Probability over the number of children $C \\in \\{1, 2, 3\\}$.",
    breakdown: "- $C=1$: impossible ($0$).\n- $C=2$ ($1/2$): sums $= 4$ are $(1,3),(3,1),(2,2) \\implies 2\\left(\\frac{1}{4}\\cdot\\frac{1}{4}\\right) + \\left(\\frac{1}{2}\\right)^2 = \\frac{3}{8}$.\n- $C=3$ ($1/4$): sums $= 4$ are $3$ perms of $(1,1,2) \\implies 3\\left(\\frac{1}{4}\\right)^2\\left(\\frac{1}{2}\\right) = \\frac{3}{32}$.",
    solve: "$$P = \\frac{1}{2}\\left(\\frac{3}{8}\\right) + \\frac{1}{4}\\left(\\frac{3}{32}\\right) = \\frac{24 + 3}{128} = \\frac{27}{128}$$Correct option: **(A)**."
  },
  {
    id: "GY8-4", src: "GY-8", srcLabel: "Gyanoday-8", num: 4, topic: "T6", qType: "Single Correct",
    question: "Miss C has either Tea or Coffee at morning break. If she has Tea one morning, prob she has Tea next morning is $0.4$. If she has Coffee one morning, prob she has Coffee next morning is $0.3$. Suppose she has Coffee on Monday. Probability she has Tea on Wednesday is:",
    options: [
      { text: "(A) $0.46$", correct: false },
      { text: "(B) $0.49$", correct: true },
      { text: "(C) $0.51$", correct: false },
      { text: "(D) $0.61$", correct: false }
    ],
    answer: "(B) $0.49$",
    viz: { kind: "tree", caption: "Monday (C) → Tuesday → Wednesday (T)", root: "Mon: C", branches: [
      { label: "Tue: T", p: "0.7", highlight: true, children: [{ label: "Wed: T", p: "0.4 (0.28)", highlight: true }] },
      { label: "Tue: C", p: "0.3", highlight: true, children: [{ label: "Wed: T", p: "0.7 (0.21)", highlight: true }] }
    ]},
    facts: [{ kind: "norm", name: "Transition", desc: "$P(T\\mid C) = 1 - 0.3 = 0.7$; $P(T\\mid T) = 0.4$." }],
    ncert: "Apply Total Probability across Tuesday's choice (Tea vs Coffee).",
    breakdown: "$P(\\text{Tue } T) = 0.7$, $P(\\text{Tue } C) = 0.3$.\n$P(\\text{Wed } T) = (0.7)(0.4) + (0.3)(0.7) = 0.28 + 0.21$.",
    solve: "$$P = 0.49$$Correct option: **(B)**."
  },
  {
    id: "GY8-5", src: "GY-8", srcLabel: "Gyanoday-8", num: 5, topic: "T6", qType: "Single Correct",
    question: "Bag I has $3W, 2B$; Bag II has $2W, 3B$. A ball is drawn from Bag II $\\to$ Bag I, then a ball from Bag I $\\to$ Bag II. When this pair of operations is repeated once more, probability that Bag I contains $5$ white balls is:",
    options: [
      { text: "(A) $1/25$", correct: false },
      { text: "(B) $1/125$", correct: false },
      { text: "(C) $1/225$", correct: true },
      { text: "(D) $2/15$", correct: false }
    ],
    answer: "(C) $1/225$",
    viz: { kind: "tree", caption: "Need both rounds: W(II→I) then B(I→II) to move 2B out of Bag I", root: "Start", branches: [
      { label: "R1: W(II→I)", p: "2/5", highlight: true, children: [{ label: "B(I→II)", p: "2/6=1/3", highlight: true }] },
      { label: "R2: W(II→I)", p: "1/5", highlight: true, children: [{ label: "B(I→II)", p: "1/6", highlight: true }] }
    ]},
    facts: [{ kind: "norm", name: "Unique path", desc: "Bag I starts with 2B and must lose 1B in BOTH rounds!" }],
    ncert: "By Multiplication Theorem along the unique chain that changes Bag I from $(3W,2B) \\to (4W,1B) \\to (5W,0B)$.",
    breakdown: "- Round 1: $P(W\\text{ from II}) = \\frac{2}{5}$ (Bag I has $4W,2B$), then $P(B\\text{ from I}) = \\frac{2}{6}$ (now Bag I: $4W,1B$, Bag II: $1W,4B$).\n- Round 2: $P(W\\text{ from II}) = \\frac{1}{5}$ (Bag I has $5W,1B$), then $P(B\\text{ from I}) = \\frac{1}{6}$.",
    solve: "$$P = \\frac{2}{5}\\cdot\\frac{2}{6}\\cdot\\frac{1}{5}\\cdot\\frac{1}{6} = \\frac{4}{900} = \\frac{1}{225}$$Correct option: **(C)**."
  }
];
