window.PROB_GY1_4 = [
  // GYANODAY 1 (10 Qs)
  {
    id: "GY1-1", src: "GY-1", srcLabel: "Gyanoday-1", num: 1, topic: "T1", qType: "Subjective",
    question: "Two balls are drawn from a bag containing $2$ Red ($R_1, R_2$) and $3$ Black ($B_1, B_2, B_3$) balls. Write the sample space of this experiment.",
    options: [],
    answer: "$\\{B_1 R_1, B_2 R_1, B_3 R_1, B_1 R_2, B_2 R_2, B_3 R_2, B_1 B_2, B_2 B_3, B_1 B_3, R_1 R_2\\}$",
    viz: { kind: "bars", caption: "10 unordered pairs from {R₁,R₂,B₁,B₂,B₃}", bars: [
      { label: "RR", val: 1, pLabel: "1" },
      { label: "RB", val: 6, pLabel: "6", highlight: true },
      { label: "BB", val: 3, pLabel: "3" }
    ]},
    facts: [{ kind: "norm", name: "$n(S)$", desc: "${^5C_2} = 10$ unordered pairs (treating balls as distinct)." }],
    ncert: "By NCERT Class 11 Ch. 16, when two balls are drawn simultaneously without replacement, the sample space consists of all ${^5C_2} = 10$ distinct pairs.",
    breakdown: "Label red balls $R_1, R_2$ and black balls $B_1, B_2, B_3$. Pairs can be 1 Red + 1 Black ($2 \\times 3 = 6$), 2 Black (${^3C_2} = 3$), or 2 Red (${^2C_2} = 1$).",
    solve: "$$S = \\{B_1 R_1, B_2 R_1, B_3 R_1, B_1 R_2, B_2 R_2, B_3 R_2, B_1 B_2, B_2 B_3, B_1 B_3, R_1 R_2\\}$$"
  },
  {
    id: "GY1-2", src: "GY-1", srcLabel: "Gyanoday-1", num: 2, topic: "T1", qType: "Subjective",
    question: "Out of $2$ men and $3$ women a team of two persons is to be formed such that there is exactly one man and one woman. Write the sample space of this experiment.",
    options: [],
    answer: "$\\{M_1 W_1, M_2 W_1, M_1 W_2, M_2 W_2, M_1 W_3, M_2 W_3\\}$",
    viz: { kind: "tree", caption: "2 Men × 3 Women = 6 team outcomes", root: "Team", branches: [
      { label: "M₁", p: "man", children: [{ label: "M₁W₁", p: "" }, { label: "M₁W₂", p: "" }, { label: "M₁W₃", p: "" }] },
      { label: "M₂", p: "man", children: [{ label: "M₂W₁", p: "" }, { label: "M₂W₂", p: "" }, { label: "M₂W₃", p: "" }] }
    ]},
    facts: [{ kind: "norm", name: "$n(S)$", desc: "$2 \\times 3 = 6$ equally likely man-woman pairs." }],
    ncert: "Sample space $S$ is the Cartesian product of the man choices $\\{M_1, M_2\\}$ and woman choices $\\{W_1, W_2, W_3\\}$.",
    breakdown: "Each man ($M_1$ or $M_2$) can pair with any of the 3 women ($W_1, W_2, W_3$).",
    solve: "$$S = \\{M_1 W_1, M_2 W_1, M_1 W_2, M_2 W_2, M_1 W_3, M_2 W_3\\}$$"
  },
  {
    id: "GY1-3", src: "GY-1", srcLabel: "Gyanoday-1", num: 3, topic: "T1", qType: "Subjective",
    question: "A coin is tossed and if head comes up, a die is thrown. But if tail comes up, the coin is tossed again. Write the sample space of this experiment.",
    options: [],
    answer: "$\\{H1, H2, H3, H4, H5, H6, TH, TT\\}$",
    viz: { kind: "tree", caption: "Sequential experiment sample space (8 outcomes)", root: "Coin 1", branches: [
      { label: "H → Die", p: "1/2", children: [{ label: "H1..H3", p: "1/6" }, { label: "H4..H6", p: "1/6" }] },
      { label: "T → Coin", p: "1/2", children: [{ label: "TH", p: "1/2" }, { label: "TT", p: "1/2" }] }
    ]},
    facts: [{ kind: "norm", name: "$n(S)$", desc: "$6 + 2 = 8$ sample points (note: $H_i$ has prob $1/12$, while $TH, TT$ have prob $1/4$)." }],
    ncert: "In a compound experiment (NCERT Class 11 Ex. 16.1), trace each branch to its terminal outcome.",
    breakdown: "Branch 1 ($H$): followed by die $\\{1,2,3,4,5,6\\}$ giving $H1, H2, H3, H4, H5, H6$.\nBranch 2 ($T$): followed by coin $\\{H,T\\}$ giving $TH, TT$.",
    solve: "$$S = \\{H1, H2, H3, H4, H5, H6, TH, TT\\}$$"
  },
  {
    id: "GY1-4", src: "GY-1", srcLabel: "Gyanoday-1", num: 4, topic: "T1", qType: "Single Correct",
    question: "In a toss of a die, consider following events: $A$: An even number turns up, $B$: A prime number turns up. These events are:",
    options: [
      { text: "(A) Equally likely events", correct: true },
      { text: "(B) Mutually exclusive events", correct: false },
      { text: "(C) Exhaustive events", correct: false },
      { text: "(D) None of these", correct: false }
    ],
    answer: "(A) Equally likely events",
    viz: { kind: "venn2", caption: "Die S={1..6}: A={2,4,6}, B={2,3,5}", a: "A (Even)", b: "B (Prime)", onlyA: "4, 6", both: "2", onlyB: "3, 5", neither: "1 (outside A∪B)" },
    facts: [
      { kind: "norm", name: "$A \\cap B$", desc: "$\\{2\\} \\neq \\emptyset$ (not mutually exclusive)." },
      { kind: "vel", name: "$A \\cup B$", desc: "$\\{2,3,4,5,6\\} \\neq S$ ($1$ missing, not exhaustive)." }
    ],
    ncert: "Equally likely: $P(A) = P(B)$; Mutually exclusive: $A\\cap B = \\emptyset$; Exhaustive: $A\\cup B = S$.",
    breakdown: "$S = \\{1,2,3,4,5,6\\}$, $A = \\{2,4,6\\}$ ($P(A)=3/6=1/2$), $B = \\{2,3,5\\}$ ($P(B)=3/6=1/2$).",
    solve: "Since $P(A) = P(B) = 1/2$, $A$ and $B$ are **Equally likely events**. Correct option: **(A)**."
  },
  {
    id: "GY1-5", src: "GY-1", srcLabel: "Gyanoday-1", num: 5, topic: "T1", qType: "Multiple Correct",
    question: "In tossing a coin twice: $P$: Both Heads, $Q$: Both Tails, $R$: First H & Second T, $S$: First T & Second H. Then events $P, Q, R$ and $S$ are:",
    options: [
      { text: "(A) Equally Likely", correct: true },
      { text: "(B) Mutually Exclusive", correct: true },
      { text: "(C) Exhaustive", correct: true },
      { text: "(D) All of these", correct: true }
    ],
    answer: "(A), (B), (C), (D)",
    viz: { kind: "bars", caption: "Sample space of 2 coin tosses: 4 elementary events", bars: [
      { label: "P(HH)", val: 1, pLabel: "1/4", highlight: true },
      { label: "Q(TT)", val: 1, pLabel: "1/4", highlight: true },
      { label: "R(HT)", val: 1, pLabel: "1/4", highlight: true },
      { label: "S(TH)", val: 1, pLabel: "1/4", highlight: true }
    ]},
    facts: [{ kind: "norm", name: "Elementary events", desc: "Singleton disjoint subsets covering all of $S$." }],
    ncert: "Elementary events of a fair sample space are automatically equally likely, mutually exclusive, and exhaustive.",
    breakdown: "$P=\\{HH\\}, Q=\\{TT\\}, R=\\{HT\\}, S=\\{TH\\}$. Each has probability $1/4$, pairwise intersections are $\\emptyset$, and $P\\cup Q\\cup R\\cup S = S$.",
    solve: "All three properties hold (**D**: All of these; key prints **ABCD**)."
  },
  {
    id: "GY1-6", src: "GY-1", srcLabel: "Gyanoday-1", num: 6, topic: "T1", qType: "Multiple Correct",
    question: "In tossing a coin thrice: $P$: All Heads, $Q$: All Tails, $R$: At least one Head, $S$: At least one Tail. Which option(s) is/are correct?",
    options: [
      { text: "(A) Events $P$ and $Q$ are equally likely", correct: true },
      { text: "(B) Events $Q$ and $S$ are mutually exclusive", correct: false },
      { text: "(C) Events $R$ and $S$ are exhaustive", correct: true },
      { text: "(D) Events $R$ and $S$ are equally likely", correct: true }
    ],
    answer: "(A), (C), (D)",
    viz: { kind: "venn2", caption: "3 coin tosses (8 outcomes): R vs S", a: "R (≥1H)", b: "S (≥1T)", onlyA: "HHH (P)", both: "6 mixed", onlyB: "TTT (Q)", neither: "∅" },
    facts: [
      { kind: "norm", name: "$P(P)=P(Q)$", desc: "$1/8$ each." },
      { kind: "vel", name: "$P(R)=P(S)$", desc: "$7/8$ each and $R \\cup S = S_{\\text{total}}$." }
    ],
    ncert: "Check cardinalities in $S$ ($n(S)=8$) and intersections.",
    breakdown: "$P=\\{HHH\\}$ ($1/8$), $Q=\\{TTT\\}$ ($1/8$), $R=S\\setminus\\{TTT\\}$ ($7/8$), $S=S\\setminus\\{HHH\\}$ ($7/8$). Note $Q\\subset S \\Rightarrow Q\\cap S = Q \\neq \\emptyset$ ((B) false).",
    solve: "**(A), (C), (D)** are true."
  },
  {
    id: "GY1-7", src: "GY-1", srcLabel: "Gyanoday-1", num: 7, topic: "T1", qType: "Multiple Correct",
    question: "In rolling a fair die: $P$: even, $Q$: odd, $R$: prime, $S$: composite. Which option(s) is/are **INCORRECT**?",
    options: [
      { text: "(A) Events $P, Q, R$ and $S$ are equally likely", correct: true },
      { text: "(B) Events $Q$ and $S$ are mutually exclusive", correct: false },
      { text: "(C) Events $R$ and $S$ are exhaustive", correct: true },
      { text: "(D) Events $R$ and $S$ are equally likely", correct: true }
    ],
    answer: "(A), (C), (D)",
    viz: { kind: "bars", caption: "Sizes of P, Q, R, S on {1,2,3,4,5,6}", bars: [
      { label: "P(2,4,6)", val: 3, pLabel: "3/6" },
      { label: "Q(1,3,5)", val: 3, pLabel: "3/6" },
      { label: "R(2,3,5)", val: 3, pLabel: "3/6" },
      { label: "S(4,6)", val: 2, pLabel: "2/6", highlight: true }
    ]},
    facts: [{ kind: "grav", name: "Number 1", desc: "$1$ is neither prime nor composite!" }],
    ncert: "On a die: $P=\\{2,4,6\\}, Q=\\{1,3,5\\}, R=\\{2,3,5\\}, S=\\{4,6\\}$.",
    breakdown: "$P(P)=P(Q)=P(R)=1/2$ while $P(S)=1/3 \\neq 1/2$ (so (A) & (D) are false). $R\\cup S = \\{2,3,4,5,6\\}$ omits $1$ (so (C) is false). $Q\\cap S = \\emptyset$ (so (B) is true).",
    solve: "The **incorrect** statements are **(A), (C), (D)**."
  },
  {
    id: "GY1-8", src: "GY-1", srcLabel: "Gyanoday-1", num: 8, topic: "T1", qType: "Multiple Correct",
    question: "Two fair dice are rolled simultaneously: $P$: 1st die even, $Q$: 2nd die odd, $R$: 1st die prime, $S$: 2nd die composite. Which option(s) is/are correct?",
    options: [
      { text: "(A) Events $P$ and $Q$ are equally likely", correct: true },
      { text: "(B) Events $Q$ and $S$ are mutually exclusive", correct: true },
      { text: "(C) Events $P, Q, R$ and $S$ are exhaustive", correct: false },
      { text: "(D) Events $R$ and $S$ are equally likely *(official key includes D)*", correct: true }
    ],
    answer: "(A), (B), (D)",
    viz: { kind: "venn2", caption: "2nd die: Q(odd {1,3,5}) vs S(composite {4,6})", a: "Q (1,3,5)", b: "S (4,6)", onlyA: "1,3,5", both: "∅", onlyB: "4,6", neither: "2" },
    facts: [
      { kind: "norm", name: "$Q \\cap S$", desc: "No face is both odd and composite ($\\{1,3,5\\}\\cap\\{4,6\\} = \\emptyset$)." },
      { kind: "grav", name: "Note on (D)", desc: "Strictly $P(R)=3/6=1/2$ and $P(S)=2/6=1/3$, though the module key lists ABD." }
    ],
    ncert: "Compute probabilities in $S$ ($36$ outcomes) and check intersections.",
    breakdown: "$P(P)=18/36=1/2$, $P(Q)=18/36=1/2 \\implies$ (A) true. $Q$ (2nd odd) & $S$ (2nd composite) are disjoint $\\implies$ (B) true. Outcome $(1,2)$ is in none of $P,Q,R,S$ $\\implies$ (C) false.",
    solve: "Mathematically **(A), (B)** hold (with $P(R)=1/2, P(S)=1/3$); official module key prints **(A), (B), (D)**."
  },
  {
    id: "GY1-9", src: "GY-1", srcLabel: "Gyanoday-1", num: 9, topic: "T1", qType: "Multiple Correct",
    question: "Two fair dice are rolled simultaneously: $P$: sum is $7$, $Q$: sum $> 7$, $R$: sum $< 7$, $S$: both dice same. Which option(s) is/are correct?",
    options: [
      { text: "(A) Events $R$ and $Q$ are equally likely", correct: true },
      { text: "(B) Events $P$ and $S$ are mutually exclusive", correct: true },
      { text: "(C) Events $P, Q, R$ and $S$ are exhaustive", correct: true },
      { text: "(D) Events $R$ and $S$ are mutually exclusive", correct: false }
    ],
    answer: "(A), (B), (C)",
    viz: { kind: "bars", caption: "Two dice sums: <7 (15), =7 (6), >7 (15)", bars: [
      { label: "R (<7)", val: 15, pLabel: "15/36", highlight: true },
      { label: "P (=7)", val: 6, pLabel: "6/36" },
      { label: "Q (>7)", val: 15, pLabel: "15/36", highlight: true },
      { label: "S (doublet)", val: 6, pLabel: "6/36" }
    ]},
    facts: [{ kind: "norm", name: "$P \\cup Q \\cup R$", desc: "$15 + 6 + 15 = 36$ covers all sums." }],
    ncert: "Use symmetry of two-dice sums around $7$ and parity of doublets ($2k$ is always even).",
    breakdown: "$P(R)=P(Q)=15/36$ ((A) true). Doublets have even sum so $P\\cap S = \\emptyset$ ((B) true). $P\\cup Q\\cup R = S_{\\text{total}}$ ((C) true). $(1,1),(2,2),(3,3)\\in R\\cap S$ ((D) false).",
    solve: "Correct options: **(A), (B), (C)**."
  },
  {
    id: "GY1-10", src: "GY-1", srcLabel: "Gyanoday-1", num: 10, topic: "T1", qType: "Multiple Correct",
    question: "A card is chosen from 52 cards: $P$: Hearts or Clubs, $Q$: Red colour, $R$: Diamonds or Spades, $S$: Face Card. Which option(s) is/are correct?",
    options: [
      { text: "(A) Events $P$ and $Q$ are equally likely", correct: true },
      { text: "(B) Events $P$ and $R$ are mutually exclusive", correct: true },
      { text: "(C) Events $P, Q$ and $S$ are exhaustive", correct: false },
      { text: "(D) Events $R$ and $S$ are mutually exclusive", correct: false }
    ],
    answer: "(A), (B)",
    viz: { kind: "venn2", caption: "52 cards: P(H∪C, 26) vs R(D∪S, 26)", a: "P (H∪C)", b: "R (D∪S)", onlyA: "26 cards", both: "∅", onlyB: "26 cards", neither: "0" },
    facts: [{ kind: "norm", name: "4 suits", desc: "13 cards per suit; 12 face cards (J, Q, K of each suit)." }],
    ncert: "Check counts out of 52 cards.",
    breakdown: "$n(P) = 13+13 = 26$, $n(Q) = 26$, $n(R) = 26$. $P$ and $Q$ are equally likely **(A)**. $P\\cap R = \\emptyset$ **(B)**. Non-face Spades (e.g. $2\\spadesuit$) are outside $P\\cup Q\\cup S$ ((C) false). $J\\diamondsuit \\in R\\cap S$ ((D) false).",
    solve: "Correct options: **(A), (B)**."
  },

  // GYANODAY 2 (20 Qs)
  {
    id: "GY2-1", src: "GY-2", srcLabel: "Gyanoday-2", num: 1, topic: "T2", qType: "Subjective",
    question: "A coin is tossed successively three times. Find the probability of getting exactly one head or two heads.",
    options: [],
    answer: "$3/4$",
    viz: { kind: "bars", caption: "Heads in 3 coin tosses (8 outcomes)", bars: [
      { label: "0H", val: 1, pLabel: "1/8" },
      { label: "1H", val: 3, pLabel: "3/8", highlight: true },
      { label: "2H", val: 3, pLabel: "3/8", highlight: true },
      { label: "3H", val: 1, pLabel: "1/8" }
    ]},
    facts: [{ kind: "norm", name: "$n(S)$", desc: "$2^3 = 8$ equally likely outcomes." }],
    ncert: "$P(E) = \\frac{n(E)}{n(S)}$ where favorable cases are 1H (`HTT,THT,TTH`) and 2H (`HHT,HTH,THH`).",
    breakdown: "Total outcomes $= 8$. Favorable $= 3 + 3 = 6$ (or complement of $\\{HHH, TTT\\}$).",
    solve: "$$P(E) = \\frac{6}{8} = \\frac{3}{4}$$"
  },
  {
    id: "GY2-2", src: "GY-2", srcLabel: "Gyanoday-2", num: 2, topic: "T2", qType: "Subjective",
    question: "A bag contains $5$ red and $4$ green balls. Four balls are drawn at random then find the probability that two balls are of red and two balls are of green colour.",
    options: [],
    answer: "$10/21$",
    viz: { kind: "bars", caption: "Draw 4 from 5R + 4G (total ⁹C₄ = 126)", bars: [
      { label: "2R,2G", val: 60, pLabel: "60/126", highlight: true },
      { label: "Others", val: 66, pLabel: "66/126" }
    ]},
    facts: [{ kind: "norm", name: "Combinations", desc: "$n(S) = {^9C_4} = 126$, $n(E) = {^5C_2}\\times{^4C_2} = 10\\times 6 = 60$." }],
    ncert: "Using NCERT combinations: $P(E) = \\frac{{^5C_2}\\cdot{^4C_2}}{{^9C_4}}$.",
    breakdown: "Choose 2 red from 5 in ${^5C_2}=10$ ways and 2 green from 4 in ${^4C_2}=6$ ways.",
    solve: "$$P(E) = \\frac{10 \\times 6}{126} = \\frac{60}{126} = \\frac{10}{21}$$"
  },
  {
    id: "GY2-3", src: "GY-2", srcLabel: "Gyanoday-2", num: 3, topic: "T2", qType: "Subjective",
    question: "Two natural numbers are selected at random, find the probability that their sum is divisible by $10$.",
    options: [],
    answer: "$1/10$",
    viz: { kind: "bars", caption: "Last digits modulo 10: for any 1st digit, 1 of 10 matches", bars: [
      { label: "Sum≡0(mod 10)", val: 1, pLabel: "1/10", highlight: true },
      { label: "Other 9", val: 9, pLabel: "9/10" }
    ]},
    facts: [{ kind: "norm", name: "Modulo 10", desc: "Unit digit of each natural number is equally likely in $\\{0,1,\\dots,9\\}$." }],
    ncert: "Divisibility by 10 depends solely on the last digits $d_1, d_2 \\in \\{0,1,\\dots,9\\}$.",
    breakdown: "For each of the 10 equally likely choices of $d_1$, there is **uniquely 1** choice of $d_2 = (10 - d_1)\\bmod 10$ making $d_1 + d_2$ divisible by $10$.",
    solve: "$$P = \\frac{10}{100} = \\frac{1}{10}$$"
  },
  {
    id: "GY2-4", src: "GY-2", srcLabel: "Gyanoday-2", num: 4, topic: "T5", qType: "Subjective",
    question: "Five cards are drawn successively from a pack of $52$ cards with replacement. Find the probability that there is at least one Ace.",
    options: [],
    answer: "$\\frac{(13)^5 - (12)^5}{(13)^5}$",
    viz: { kind: "bars", caption: "5 independent draws (P(Ace)=1/13, P(not Ace)=12/13)", bars: [
      { label: "No Ace", val: 67, pLabel: "(12/13)⁵" },
      { label: "≥1 Ace", val: 33, pLabel: "1-(12/13)⁵", highlight: true }
    ]},
    facts: [{ kind: "norm", name: "Complement", desc: "$P(\\ge 1\\text{ Ace}) = 1 - P(\\text{no Ace in 5 draws})$." }],
    ncert: "Use complement rule $P(E) = 1 - P(\\bar{E})$ for independent repeated draws with replacement.",
    breakdown: "In each draw, $P(\\text{not Ace}) = \\frac{48}{52} = \\frac{12}{13}$. For 5 independent draws, $P(\\text{no Ace}) = \\left(\\frac{12}{13}\\right)^5$.",
    solve: "$$P(\\ge 1\\text{ Ace}) = 1 - \\left(\\frac{12}{13}\\right)^5 = \\frac{13^5 - 12^5}{13^5}$$"
  },
  {
    id: "GY2-5", src: "GY-2", srcLabel: "Gyanoday-2", num: 5, topic: "T2", qType: "Subjective",
    question: "A cube with all six faces coloured is cut into $64$ cubical blocks of the same size which are thoroughly mixed. Find the probability that $2$ randomly chosen blocks have $2$ coloured faces each.",
    options: [],
    answer: "$23/168$",
    viz: { kind: "bars", caption: "4×4×4 cube (64 blocks): 24 edge cubes have 2 painted faces", bars: [
      { label: "3 faces", val: 8, pLabel: "8" },
      { label: "2 faces", val: 24, pLabel: "24", highlight: true },
      { label: "1 face", val: 24, pLabel: "24" },
      { label: "0 faces", val: 8, pLabel: "8" }
    ]},
    facts: [{ kind: "norm", name: "$n=4$", desc: "Blocks with 2 painted faces $= 12(n - 2) = 12(2) = 24$." }],
    ncert: "Count 2-face painted edge blocks $= 12(4-2) = 24$, then use $P(E) = \\frac{n(E)}{n(S)}$.",
    breakdown: "Total ways to choose 2 cubes $= {^{64}C_2}$. Favorable ways $= {^{24}C_2}$.",
    solve: "$$P = \\frac{^{24}C_2}{^{64}C_2} = \\frac{24 \\times 23}{64 \\times 63} = \\frac{3 \\times 23}{8 \\times 63} = \\frac{23}{168}$$"
  },
  {
    id: "GY2-6", src: "GY-2", srcLabel: "Gyanoday-2", num: 6, topic: "T3", qType: "Subjective",
    question: "A card is drawn at random from a well shuffled deck of $52$ cards. Find the probability that the card is:\n(i) king or a red card   (ii) club or a diamond   (iii) king or a queen   (iv) king or an ace   (v) spade or a club   (vi) neither a heart nor a king",
    options: [],
    answer: "(i) $7/13$, (ii) $1/2$, (iii) $2/13$, (iv) $2/13$, (v) $1/2$, (vi) $9/13$",
    viz: { kind: "venn2", caption: "Case (i) King (4) ∪ Red (26): 2 overlap (K♥, K♦)", a: "King (4)", b: "Red (26)", onlyA: "2", both: "2", onlyB: "24", neither: "24" },
    facts: [{ kind: "norm", name: "Addition Rule", desc: "$P(A\\cup B) = P(A) + P(B) - P(A\\cap B)$." }],
    ncert: "Apply NCERT Addition Theorem & De Morgan's Law $P(\\bar{A}\\cap\\bar{B}) = 1 - P(A\\cup B)$.",
    breakdown: "(i) $\\frac{4+26-2}{52}=\\frac{28}{52}$; (ii) $\\frac{13+13}{52}$; (iii) $\\frac{4+4}{52}$; (iv) $\\frac{4+4}{52}$; (v) $\\frac{13+13}{52}$; (vi) $1 - \\frac{13+4-1}{52} = \\frac{36}{52}$.",
    solve: "(i) **$7/13$**, (ii) **$1/2$**, (iii) **$2/13$**, (iv) **$2/13$**, (v) **$1/2$**, (vi) **$9/13$**."
  },
  {
    id: "GY2-7", src: "GY-2", srcLabel: "Gyanoday-2", num: 7, topic: "T2", qType: "Subjective",
    question: "A bag contains $5$ white, $7$ black, and $4$ red balls; find the chance that three balls drawn at random are all white.",
    options: [],
    answer: "$1/56$",
    viz: { kind: "bars", caption: "Total 16 balls (5W, 7B, 4R): draw 3 white", bars: [
      { label: "3 White", val: 10, pLabel: "⁵C₃=10", highlight: true },
      { label: "Others", val: 550, pLabel: "550" }
    ]},
    facts: [{ kind: "norm", name: "Total balls", desc: "$5 + 7 + 4 = 16$." }],
    ncert: "$P(3W) = \\frac{{^5C_3}}{{^{16}C_3}}$.",
    breakdown: "${^5C_3} = 10$ and ${^{16}C_3} = \\frac{16\\times 15\\times 14}{6} = 560$.",
    solve: "$$P = \\frac{10}{560} = \\frac{1}{56}$$"
  },
  {
    id: "GY2-8", src: "GY-2", srcLabel: "Gyanoday-2", num: 8, topic: "T2", qType: "Subjective",
    question: "Thirteen persons take their places at a round table. Find the odds against two particular persons sitting together.",
    options: [],
    answer: "$5 : 1$",
    viz: { kind: "bars", caption: "13 at round table: 12 gaps total, 2 adjacent to person A", bars: [
      { label: "Together", val: 2, pLabel: "2/12=1/6" },
      { label: "Not together", val: 10, pLabel: "10/12=5/6", highlight: true }
    ]},
    facts: [{ kind: "norm", name: "Circular permutation", desc: "Total ways $= 12!$, together $= 11!\\times 2!$." }],
    ncert: "Seat the 1st person anywhere; out of the remaining 12 seats, 2 are adjacent to them.",
    breakdown: "$P(\\text{together}) = \\frac{11!\\times 2!}{12!} = \\frac{2}{12} = \\frac{1}{6}$, so $P(\\text{not together}) = \\frac{5}{6}$.",
    solve: "Odds against $= P(\\bar{E}) : P(E) = \\frac{5}{6} : \\frac{1}{6} = 5 : 1$."
  },
  {
    id: "GY2-9", src: "GY-2", srcLabel: "Gyanoday-2", num: 9, topic: "T2", qType: "Subjective",
    question: "Consider a function $f(x)$ that has zeroes $4$ and $9$. Given that Mr. A randomly selects a number from the set $\\{-10, -9, \\dots, 9, 10\\}$, what is the probability that Mr. A chooses a zero of $f(x^2)$?",
    options: [],
    answer: "$4/21$",
    viz: { kind: "bars", caption: "21 integers in [-10,10]: zeroes of f(x²) are {-3,-2,2,3}", bars: [
      { label: "Zeroes (4)", val: 4, pLabel: "4/21", highlight: true },
      { label: "Non-zeroes (17)", val: 17, pLabel: "17/21" }
    ]},
    facts: [{ kind: "norm", name: "Roots", desc: "$x^2 \\in \\{4, 9\\} \\iff x \\in \\{\\pm 2, \\pm 3\\}$." }],
    ncert: "$f(x^2) = 0$ iff $x^2$ equals a zero of $f$, i.e., $x^2 = 4$ or $x^2 = 9$.",
    breakdown: "Total integers from $-10$ to $10$ inclusive $= 21$. Favorable roots $= \\{-3, -2, 2, 3\\}$ ($4$ values).",
    solve: "$$P = \\frac{4}{21}$$"
  },
  {
    id: "GY2-10", src: "GY-2", srcLabel: "Gyanoday-2", num: 10, topic: "T4", qType: "Subjective",
    question: "(a) A fair die is tossed. If the number is odd, find the probability that it is prime.\n(b) Three fair coins are tossed. If both heads and tails appear, determine the probability that exactly one head appears.",
    options: [],
    answer: "(a) $2/3$, (b) $1/2$",
    viz: { kind: "venn2", caption: "Reduced sample space conditioning", a: "Odd {1,3,5}", b: "Prime {2,3,5}", onlyA: "1", both: "3, 5", onlyB: "2", neither: "4, 6" },
    facts: [{ kind: "norm", name: "Conditional", desc: "$P(B\\mid A) = \\frac{n(A\\cap B)}{n(A)}$." }],
    ncert: "Conditioning restricts the sample space to the given event $A$.",
    breakdown: "(a) Odd $= \\{1,3,5\\}$ ($3$ outcomes); primes among them $= \\{3,5\\}$ ($2$ outcomes).\n(b) Both H & T appear $\\implies 8 - 2 = 6$ outcomes; exactly 1H $= \\{HTT, THT, TTH\\}$ ($3$ outcomes).",
    solve: "(a) $P = \\frac{2}{3}$; (b) $P = \\frac{3}{6} = \\frac{1}{2}$."
  },
  {
    id: "GY2-11", src: "GY-2", srcLabel: "Gyanoday-2", num: 11, topic: "T2", qType: "Single Correct",
    question: "Mr. A lives at origin $(0,0)$ and has his office at $(4,5)$. His friend lives at $(2,3)$. Mr. A moves one block at a time in $+x$ or $+y$ direction. If all paths are equally likely, probability that he passes his friend's house is:",
    options: [
      { text: "(A) $1/2$", correct: false },
      { text: "(B) $10/21$", correct: true },
      { text: "(C) $1/4$", correct: false },
      { text: "(D) $11/21$", correct: false }
    ],
    answer: "(B) $10/21$",
    viz: { kind: "custom", caption: "Grid paths (0,0) → (2,3) → (4,5)", shapes: [
      { type: "rect", x: 60, y: 40, w: 180, h: 120, fill: "#f8fafc" },
      { type: "circle", cx: 60, cy: 160, r: 5, fill: "#1d4ed8", label: "(0,0)" },
      { type: "circle", cx: 150, cy: 88, r: 6, fill: "#be185d", label: "(2,3)" },
      { type: "circle", cx: 240, cy: 40, r: 5, fill: "#059669", label: "(4,5)" },
      { type: "line", x1: 60, y1: 160, x2: 150, y2: 88, dashed: true, stroke: "#be185d" },
      { type: "line", x1: 150, y1: 88, x2: 240, y2: 40, dashed: true, stroke: "#be185d" }
    ]},
    facts: [{ kind: "norm", name: "Grid paths", desc: "Shortest paths from $(0,0)$ to $(m,n)$ $= {^{m+n}C_m}$." }],
    ncert: "Total paths $(0,0)\\to(4,5) = {^9C_4}$. Paths via $(2,3) = \\text{paths }(0,0)\\to(2,3) \\times \\text{paths }(2,3)\\to(4,5)$.",
    breakdown: "$n(S) = {^9C_4} = 126$. $n(E) = {^5C_2} \\times {^4C_2} = 10 \\times 6 = 60$.",
    solve: "$$P = \\frac{60}{126} = \\frac{10}{21}$$Correct option: **(B)**."
  },
  {
    id: "GY2-12", src: "GY-2", srcLabel: "Gyanoday-2", num: 12, topic: "T2", qType: "Single Correct",
    question: "Three normal dice (red, blue, green) are rolled simultaneously. Let $P$ be the probability that sum of numbers on red and blue equals the number on green. If $P = a/b$ in lowest terms, then $(a + b)$ equals:",
    options: [
      { text: "(A) $79$", correct: false },
      { text: "(B) $77$", correct: true },
      { text: "(C) $61$", correct: false },
      { text: "(D) $57$", correct: false }
    ],
    answer: "(B) $77$",
    viz: { kind: "bars", caption: "Number of pairs (R,B) summing to G ∈ {2,3,4,5,6}", bars: [
      { label: "G=2", val: 1, pLabel: "1" },
      { label: "G=3", val: 2, pLabel: "2" },
      { label: "G=4", val: 3, pLabel: "3" },
      { label: "G=5", val: 4, pLabel: "4" },
      { label: "G=6", val: 5, pLabel: "5", highlight: true }
    ]},
    facts: [{ kind: "norm", name: "$n(S)$", desc: "$6^3 = 216$ triples $(R, B, G)$." }],
    ncert: "Count positive integer solutions to $R + B = G$ for $G = 2, 3, 4, 5, 6$.",
    breakdown: "For a fixed $G$, $R\\in\\{1,\\dots,G-1\\}$ gives $(G-1)$ pairs: $1 + 2 + 3 + 4 + 5 = 15$ outcomes.",
    solve: "$$P = \\frac{15}{216} = \\frac{5}{72} \\implies a + b = 5 + 72 = 77$$Correct option: **(B)**."
  },
  {
    id: "GY2-13", src: "GY-2", srcLabel: "Gyanoday-2", num: 13, topic: "T2", qType: "Single Correct",
    question: "There are three passengers on an airport shuttle bus that makes stops at four different hotels. The probability that all three passengers will be staying at different hotels is:",
    options: [
      { text: "(A) $1/16$", correct: false },
      { text: "(B) $1/4$", correct: false },
      { text: "(C) $3/8$", correct: true },
      { text: "(D) $3/4$", correct: false }
    ],
    answer: "(C) $3/8$",
    viz: { kind: "tree", caption: "3 passengers choosing from 4 hotels", root: "Hotels", branches: [
      { label: "P₁: 4/4", p: "1", children: [{ label: "P₂: 3/4", p: "diff", children: [] }] },
      { label: "P₃: 2/4", p: "1/2", highlight: true, children: [] }
    ]},
    facts: [{ kind: "norm", name: "$n(S)$", desc: "$4^3 = 64$ hotel assignments." }],
    ncert: "Favorable ways = ${^4P_3} = 4 \\times 3 \\times 2 = 24$.",
    breakdown: "Total assignments $= 4^3 = 64$; all distinct $= 4\\times 3\\times 2 = 24$.",
    solve: "$$P = \\frac{24}{64} = \\frac{3}{8}$$Correct option: **(C)**."
  },
  {
    id: "GY2-14", src: "GY-2", srcLabel: "Gyanoday-2", num: 14, topic: "T2", qType: "Single Correct",
    question: "$n$ different books ($n \\ge 3$) are put at random in a shelf. Among these books there is a particular book $A$ and a particular book $B$. The probability that there are exactly $r$ books between $A$ and $B$ is:",
    options: [
      { text: "(A) $\\frac{2}{n(n-1)}$", correct: false },
      { text: "(B) $\\frac{2(n - r - 1)}{n(n-1)}$", correct: true },
      { text: "(C) $\\frac{2(n - r - 2)}{n(n-1)}$", correct: false },
      { text: "(D) $\\frac{n - r}{n(n-1)}$", correct: false }
    ],
    answer: "(B) $\\frac{2(n - r - 1)}{n(n-1)}$",
    viz: { kind: "custom", caption: "Pair {A, B} separated by r books: position (i, i+r+1)", shapes: [
      { type: "rect", x: 35, y: 80, w: 34, h: 32, fill: "#dbeafe", label: "A" },
      { type: "rect", x: 75, y: 80, w: 120, h: 32, fill: "#f1f5f9", label: "r books" },
      { type: "rect", x: 201, y: 80, w: 34, h: 32, fill: "#dcfce7", label: "B" }
    ]},
    facts: [{ kind: "norm", name: "Index pairs", desc: "Total pairs of positions $= {^nC_2} = \\frac{n(n-1)}{2}$." }],
    ncert: "Consider only the pair of positions occupied by $\\{A, B\\}$ out of ${^nC_2}$ equally likely unordered pairs.",
    breakdown: "Valid position pairs $(i, i+r+1)$ exist for $i = 1, 2, \\dots, n - r - 1$, i.e., $(n - r - 1)$ pairs (or using permutations: $2!(n-r-1)(n-2)!$ out of $n!$).",
    solve: "$$P = \\frac{n - r - 1}{{^nC_2}} = \\frac{2(n - r - 1)}{n(n - 1)}$$Correct option: **(B)**."
  },
  {
    id: "GY2-15", src: "GY-2", srcLabel: "Gyanoday-2", num: 15, topic: "T2", qType: "Single Correct",
    question: "Of all the mappings that can be defined from set $A = \\{1, 2, 3, 4\\} \\to B = \\{5, 6, 7, 8, 9\\}$, a mapping is randomly selected. The chance that the selected mapping is strictly monotonic is:",
    options: [
      { text: "(A) $1/125$", correct: false },
      { text: "(B) $2/125$", correct: true },
      { text: "(C) $5/4096$", correct: false },
      { text: "(D) $5/2048$", correct: false }
    ],
    answer: "(B) $2/125$",
    viz: { kind: "bars", caption: "Total functions = 5⁴ = 625; strictly monotonic = 2 × ⁵C₄ = 10", bars: [
      { label: "Increasing", val: 5, pLabel: "⁵C₄=5", highlight: true },
      { label: "Decreasing", val: 5, pLabel: "⁵C₄=5", highlight: true }
    ]},
    facts: [{ kind: "norm", name: "Strictly monotonic", desc: "Either strictly increasing OR strictly decreasing." }],
    ncert: "Choosing 4 distinct image values from 5 determines a unique strictly increasing (and unique strictly decreasing) mapping.",
    breakdown: "$n(S) = 5^4 = 625$. Favorable $= 2 \\times {^5C_4} = 2 \\times 5 = 10$.",
    solve: "$$P = \\frac{10}{625} = \\frac{2}{125}$$Correct option: **(B)**."
  },
  {
    id: "GY2-16", src: "GY-2", srcLabel: "Gyanoday-2", num: 16, topic: "T2", qType: "Subjective",
    question: "A coin is biased so that heads is three times as likely to appear as tails. Find $P(H)$ and $P(T)$. If such a coin is tossed twice, find the probability that head occurs at least once.",
    options: [],
    answer: "$P(H)=3/4,\\; P(T)=1/4;\\; 15/16$",
    viz: { kind: "bars", caption: "Biased coin: P(H)=3/4, P(T)=1/4", bars: [
      { label: "H", val: 3, pLabel: "3/4", highlight: true },
      { label: "T", val: 1, pLabel: "1/4" }
    ]},
    facts: [{ kind: "norm", name: "Axiom", desc: "$P(H) + P(T) = 1$." }],
    ncert: "Set $P(T) = p$, $P(H) = 3p$, then use $1 - P(TT)$ for two independent tosses.",
    breakdown: "$3p + p = 1 \\implies p = 1/4 = P(T)$ and $P(H) = 3/4$. In 2 tosses, $P(TT) = (1/4)^2 = 1/16$.",
    solve: "$P(H)=3/4$, $P(T)=1/4$, and $P(\\ge 1\\text{ H}) = 1 - \\frac{1}{16} = \\frac{15}{16}$."
  },
  {
    id: "GY2-17", src: "GY-2", srcLabel: "Gyanoday-2", num: 17, topic: "T2", qType: "Subjective",
    question: "In a single throw of three dice, determine the probability of getting:\n(i) a total of $5$   (ii) a total of at most $5$   (iii) a total of at least $5$.",
    options: [],
    answer: "(i) $1/36$, (ii) $5/108$, (iii) $53/54$",
    viz: { kind: "bars", caption: "Sum of 3 dice (total 216): S=3(1), S=4(3), S=5(6)", bars: [
      { label: "Sum=3", val: 1, pLabel: "1" },
      { label: "Sum=4", val: 3, pLabel: "3" },
      { label: "Sum=5", val: 6, pLabel: "6", highlight: true }
    ]},
    facts: [{ kind: "norm", name: "Integer solutions", desc: "$x_1+x_2+x_3 = k$ ($x_i\\ge 1$) has ${^{k-1}C_2}$ solutions for $3\\le k\\le 8$." }],
    ncert: "Count ordered triples $(x_1, x_2, x_3)$ out of $6^3 = 216$.",
    breakdown: "(i) Sum $= 5$: ${^{4}C_2} = 6$ ways.\n(ii) Sum $\\le 5$: Sum 3 ($1$) + Sum 4 ($3$) + Sum 5 ($6$) $= 10$ ways.\n(iii) Sum $\\ge 5$: complement of Sum $\\le 4$ ($1+3=4$ ways) $= 216 - 4 = 212$ ways.",
    solve: "(i) $6/216 = 1/36$; (ii) $10/216 = 5/108$; (iii) $212/216 = 53/54$."
  },
  {
    id: "GY2-18", src: "GY-2", srcLabel: "Gyanoday-2", num: 18, topic: "T2", qType: "Subjective",
    question: "A natural number $x$ is randomly selected from the set of first $100$ natural numbers. Find the probability that it satisfies $x + \\frac{100}{x} > 50$.",
    options: [],
    answer: "$11/20$",
    viz: { kind: "bars", caption: "Integers in {1..100} satisfying x² − 50x + 100 > 0", bars: [
      { label: "{1,2}", val: 2, pLabel: "2", highlight: true },
      { label: "{3..47}", val: 45, pLabel: "45" },
      { label: "{48..100}", val: 53, pLabel: "53", highlight: true }
    ]},
    facts: [{ kind: "norm", name: "Quadratic check", desc: "$x^2 - 50x + 100 > 0$ fails for $3 \\le x \\le 47$." }],
    ncert: "Solve the inequality for integer $x \\in \\{1,\\dots,100\\}$ and divide favorable count by $100$.",
    breakdown: "$x=1 \\Rightarrow 101>50$; $x=2 \\Rightarrow 52>50$; $x=3 \\Rightarrow 36.3<50$; $x=47 \\Rightarrow 49.1<50$; $x=48 \\Rightarrow 50.08>50$. Thus $x \\in \\{1,2\\} \\cup \\{48,\\dots,100\\}$ gives $2 + 53 = 55$ values.",
    solve: "$$P = \\frac{55}{100} = \\frac{11}{20}$$"
  },
  {
    id: "GY2-19", src: "GY-2", srcLabel: "Gyanoday-2", num: 19, topic: "T2", qType: "Subjective",
    question: "3 students $A, B$ and $C$ are in a swimming race. $A$ and $B$ have the same probability of winning and each is twice as likely to win as $C$. Find the probability that $B$ or $C$ wins (no ties).",
    options: [],
    answer: "$3/5$",
    viz: { kind: "bars", caption: "Weights: P(A)=2/5, P(B)=2/5, P(C)=1/5", bars: [
      { label: "A", val: 2, pLabel: "2/5" },
      { label: "B", val: 2, pLabel: "2/5", highlight: true },
      { label: "C", val: 1, pLabel: "1/5", highlight: true }
    ]},
    facts: [{ kind: "norm", name: "Mutually Exclusive", desc: "$P(A)+P(B)+P(C) = 1$." }],
    ncert: "Since $A, B, C$ are mutually exclusive and exhaustive, $P(B \\cup C) = P(B) + P(C)$.",
    breakdown: "Let $P(C) = p \\implies P(A) = P(B) = 2p \\implies 5p = 1 \\implies p = 1/5$.",
    solve: "$$P(B\\text{ or }C) = \\frac{2}{5} + \\frac{1}{5} = \\frac{3}{5}$$"
  },
  {
    id: "GY2-20", src: "GY-2", srcLabel: "Gyanoday-2", num: 20, topic: "T2", qType: "Subjective",
    question: "A box contains $7$ tickets numbered $1$ to $7$. If $3$ tickets are drawn without replacement, one at a time, determine the probability that they are alternatively either odd-even-odd or even-odd-even.",
    options: [],
    answer: "$2/7$",
    viz: { kind: "tree", caption: "4 Odd {1,3,5,7} and 3 Even {2,4,6}", root: "Draw 1", branches: [
      { label: "O-E-O", p: "4/7", highlight: true, children: [{ label: "6/35", p: "(3/6)(3/5)" }] },
      { label: "E-O-E", p: "3/7", highlight: true, children: [{ label: "4/35", p: "(4/6)(2/5)" }] }
    ]},
    facts: [{ kind: "norm", name: "Two disjoint patterns", desc: "$P(\\text{OEO}) + P(\\text{EOE})$." }],
    ncert: "Count ordered draws or use sequential without-replacement multiplication.",
    breakdown: "$P(\\text{OEO}) = \\frac{4}{7}\\cdot\\frac{3}{6}\\cdot\\frac{3}{5} = \\frac{6}{35}$. $P(\\text{EOE}) = \\frac{3}{7}\\cdot\\frac{4}{6}\\cdot\\frac{2}{5} = \\frac{4}{35}$.",
    solve: "$$P = \\frac{6}{35} + \\frac{4}{35} = \\frac{10}{35} = \\frac{2}{7}$$"
  },

  // GYANODAY 3 (10 Qs)
  {
    id: "GY3-1", src: "GY-3", srcLabel: "Gyanoday-3", num: 1, topic: "T3", qType: "Subjective",
    question: "Draw Venn diagram of: (a) $(A^C \\cap B^C) \\cup (A \\cap B)$   (b) $B^C \\cup (A^C \\cap B)$.",
    options: [],
    answer: "(a) Outside $(A\\cup B)$ plus $(A\\cap B)$; (b) Everything except $(A\\cap B)$, i.e. $(A\\cap B)^C$",
    viz: { kind: "venn2", caption: "Venn (b): Bᶜ ∪ (Aᶜ ∩ B) = (A ∩ B)ᶜ", a: "A", b: "B", bg: "#dbeafe", fillA: "rgba(37,99,235,0.22)", fillB: "rgba(37,99,235,0.22)", onlyA: "Included", both: "Excluded (b)", onlyB: "Included", neither: "Included in both (a) & (b)" },
    facts: [{ kind: "norm", name: "Distributive Law", desc: "$B^C \\cup (A^C \\cap B) = (B^C \\cup A^C)\\cap(B^C\\cup B) = A^C\\cup B^C = (A\\cap B)^C$." }],
    ncert: "Apply NCERT Class 11 Sets laws (De Morgan & Distributive properties).",
    breakdown: "(a) $(A^C\\cap B^C) = (A\\cup B)^C$ is the outer region; union with $A\\cap B$ shades outer region + center lens.\n(b) $B^C \\cup (A^C\\cap B) = (A\\cap B)^C$ shades everything EXCEPT $A\\cap B$.",
    solve: "Part (a) shades $(A\\cup B)^C \\cup (A\\cap B)$; Part (b) shades $(A\\cap B)^C$."
  },
  {
    id: "GY3-2", src: "GY-3", srcLabel: "Gyanoday-3", num: 2, topic: "T3", qType: "Multiple Correct",
    question: "If $A$ and $B$ are two mutually exclusive events, then:",
    options: [
      { text: "(A) $P(A) \\le P(\\bar{B})$", correct: true },
      { text: "(B) $P(\\bar{A} \\cap \\bar{B}) = P(\\bar{A}) - P(B)$", correct: true },
      { text: "(C) $P(\\bar{A} \\cup \\bar{B}) = 0$", correct: false },
      { text: "(D) $P(\\bar{A} \\cap B) = P(B)$", correct: true }
    ],
    answer: "(A), (B), (D)",
    viz: { kind: "venn2", caption: "Mutually exclusive: A ∩ B = ∅ ⇒ A ⊆ Bᶜ and B ⊆ Aᶜ", a: "A", b: "B", onlyA: "P(A)", both: "0", onlyB: "P(B)", neither: "1-P(A)-P(B)" },
    facts: [{ kind: "norm", name: "$A\\cap B=\\emptyset$", desc: "$P(A)+P(B)\\le 1 \\implies P(A) \\le 1 - P(B) = P(\\bar{B})$." }],
    ncert: "For disjoint sets, $A \\subseteq \\bar{B}$ and $B \\subseteq \\bar{A}$.",
    breakdown: "$P(A\\cup B) = P(A)+P(B) \\le 1 \\Rightarrow P(A) \\le P(\\bar{B})$ **(A)**; $P(\\bar{A}\\cap\\bar{B}) = 1-P(A)-P(B) = P(\\bar{A})-P(B)$ **(B)**; $P(\\bar{A}\\cup\\bar{B}) = 1 - P(A\\cap B) = 1 \\neq 0$ ((C) false); $\\bar{A}\\cap B = B$ **(D)**.",
    solve: "Correct options: **(A), (B), (D)**."
  },
  {
    id: "GY3-3", src: "GY-3", srcLabel: "Gyanoday-3", num: 3, topic: "T3", qType: "Subjective",
    question: "A bag contains $6$ white, $5$ black and $4$ red balls. Find the probability of getting either a white or a black ball in a single draw.",
    options: [],
    answer: "$11/15$",
    viz: { kind: "bars", caption: "15 balls total: 6W + 5B + 4R", bars: [
      { label: "White(6)", val: 6, pLabel: "6/15", highlight: true },
      { label: "Black(5)", val: 5, pLabel: "5/15", highlight: true },
      { label: "Red(4)", val: 4, pLabel: "4/15" }
    ]},
    facts: [{ kind: "norm", name: "Disjoint", desc: "$P(W\\cup B) = P(W) + P(B)$." }],
    ncert: "Drawing a white ball and drawing a black ball are mutually exclusive.",
    breakdown: "Total balls $= 6 + 5 + 4 = 15$. Favorable $= 6 + 5 = 11$.",
    solve: "$$P(W\\cup B) = \\frac{6}{15} + \\frac{5}{15} = \\frac{11}{15}$$"
  },
  {
    id: "GY3-4", src: "GY-3", srcLabel: "Gyanoday-3", num: 4, topic: "T3", qType: "Subjective",
    question: "In a class of $125$ students, $70$ passed in English, $55$ in Mathematics and $30$ in both. Find the probability that a student selected at random has passed in (a) at least one subject, (b) only one subject.",
    options: [],
    answer: "(a) $19/25$, (b) $13/25$",
    viz: { kind: "venn2", caption: "125 students: E(70), M(55), E∩M(30)", a: "English", b: "Maths", onlyA: "40", both: "30", onlyB: "25", neither: "30" },
    facts: [{ kind: "norm", name: "Venn counts", desc: "Only $E = 70-30=40$, Only $M = 55-30=25$." }],
    ncert: "$n(E\\cup M) = n(E) + n(M) - n(E\\cap M)$; $n(\\text{only one}) = n(E\\cup M) - n(E\\cap M)$.",
    breakdown: "(a) $n(E\\cup M) = 70 + 55 - 30 = 95$. (b) $n(\\text{only one}) = 40 + 25 = 65$.",
    solve: "(a) $\\frac{95}{125} = \\frac{19}{25}$; (b) $\\frac{65}{125} = \\frac{13}{25}$."
  },
  {
    id: "GY3-5", src: "GY-3", srcLabel: "Gyanoday-3", num: 5, topic: "T3", qType: "Subjective",
    question: "Let $A$ and $B$ be two events such that $P(A\\cup\\bar{B}) = \\frac{7}{10}$, $P(\\bar{A}\\cup B) = \\frac{9}{10}$, $P(\\bar{A}\\cup\\bar{B}) = \\frac{8}{10}$, $P(A\\cup B) = \\frac{6}{10}$. Find:\n(i) $P(\\text{exactly one of }A, B)$   (ii) $P(\\text{exactly one of }A, \\bar{B})$   (iii) $P(A\\cap\\bar{B})$   (iv) $P(\\bar{A}\\cap B)$   (v) $P((\\bar{A}\\cup\\bar{B})\\cap(A\\cup B))$   (vi) $P((\\bar{A}\\cup B)\\cup(A\\cup\\bar{B}))$",
    options: [],
    answer: "(i) $4/10$, (ii) $6/10$, (iii) $1/10$, (iv) $3/10$, (v) $4/10$, (vi) $1$",
    viz: { kind: "venn2", caption: "4 atomic Venn regions from complements", a: "A", b: "B", onlyA: "1/10", both: "2/10", onlyB: "3/10", neither: "4/10" },
    facts: [{ kind: "norm", name: "Complements", desc: "Each given union omits exactly one of the 4 disjoint Venn regions!" }],
    ncert: "Using De Morgan's Law, the complement of each given union directly gives one atomic region!",
    breakdown: "- $P(\\bar{A}\\cap B) = 1 - P(A\\cup\\bar{B}) = 3/10$ **(iv)**\n- $P(A\\cap\\bar{B}) = 1 - P(\\bar{A}\\cup B) = 1/10$ **(iii)**\n- $P(A\\cap B) = 1 - P(\\bar{A}\\cup\\bar{B}) = 2/10$\n- $P(\\bar{A}\\cap\\bar{B}) = 1 - P(A\\cup B) = 4/10$.",
    solve: "(i) $P(A\\cap\\bar{B}) + P(\\bar{A}\\cap B) = 1/10 + 3/10 = 4/10$.\n(ii) $P(A\\cap B) + P(\\bar{A}\\cap\\bar{B}) = 2/10 + 4/10 = 6/10$.\n(iii) $1/10$. (iv) $3/10$.\n(v) $P(\\text{exactly one of } A, B) = 4/10$.\n(vi) $(A\\cup\\bar{B})\\cup(\\bar{A}\\cup B) = S \\implies 1$."
  },
  {
    id: "GY3-6", src: "GY-3", srcLabel: "Gyanoday-3", num: 6, topic: "T3", qType: "Single Correct",
    question: "From a pack of $52$ playing cards, face cards and tens are removed and kept aside, then a card is drawn at random from the remaining cards. $A$: Ace, $H$: Heart, $S$: Spade. Which holds?",
    options: [
      { text: "(A) $9P(A) = 4P(H)$", correct: true },
      { text: "(B) $P(S) = 4P(A\\cap H)$", correct: false },
      { text: "(C) $3P(H) = 4P(A\\cup S)$", correct: false },
      { text: "(D) $P(H) = 12P(A\\cap S)$", correct: false }
    ],
    answer: "(A) $9P(A) = 4P(H)$",
    viz: { kind: "bars", caption: "36 cards left (9 per suit: A, 2..9)", bars: [
      { label: "Aces (4)", val: 4, pLabel: "4/36", highlight: true },
      { label: "Hearts (9)", val: 9, pLabel: "9/36", highlight: true },
      { label: "Spades (9)", val: 9, pLabel: "9/36" }
    ]},
    facts: [{ kind: "norm", name: "Remaining deck", desc: "$52 - 12\\text{ (face)} - 4\\text{ (tens)} = 36$ cards." }],
    ncert: "Calculate probabilities over the reduced deck of $36$ cards.",
    breakdown: "$P(A) = 4/36 = 1/9$; $P(H) = P(S) = 9/36 = 1/4$; $P(A\\cap S) = 1/36$.",
    solve: "Check (A): $9 P(A) = 9(1/9) = 1 = 4(1/4) = 4 P(H)$. Correct option: **(A)**."
  },
  {
    id: "GY3-7", src: "GY-3", srcLabel: "Gyanoday-3", num: 7, topic: "T3", qType: "Subjective",
    question: "Let $A, B, C$ be events with $P(A)=\\frac{16}{30}$, $P(B)=\\frac{18}{30}$, $P(C)=\\frac{1}{3}$, $P(A\\cap B)=\\frac{7}{30}$, $P(B\\cap C)=\\frac{1}{10}$, $P(C\\cap A)=\\frac{1}{6}$, $P(A\\cap B\\cap C)=\\frac{1}{30}$. Find:\n(i) at least 1, (ii) exactly 1, (iii) at most 1, (iv) at least 2, (v) at most 2, (vi) exactly 2, (vii) $P(A\\cup\\bar{B})$, (viii) $P(A\\cup\\bar{B}\\cup\\bar{C})$, (ix) $P((\\bar{A}\\cup B)\\cap\\bar{C})$, (x) $P((\\bar{A}\\cap B)\\cup(A\\cap\\bar{C}))$.",
    options: [],
    answer: "(i) $1$, (ii) $17/30$, (iii) $17/30$, (iv) $13/30$, (v) $29/30$, (vi) $12/30$, (vii) $19/30$, (viii) $28/30$, (ix) $1/2$, (x) $22/30$",
    viz: { kind: "venn3", caption: "3-event Venn regions (denominators = 30)", a: "A(16)", b: "B(18)", c: "C(10)", center: "1", onlyA: "6", onlyB: "9", onlyC: "2" },
    facts: [{ kind: "norm", name: "30ths breakdown", desc: "$A\\cap B\\cap\\bar{C}=6,\\; B\\cap C\\cap\\bar{A}=2,\\; A\\cap C\\cap\\bar{B}=4,\\; \\bar{A}\\cap\\bar{B}\\cap\\bar{C}=0$." }],
    ncert: "Compute all 8 disjoint regions of the 3-circle Venn diagram in 30ths!",
    breakdown: "Multiplied by 30: $A\\cap B\\cap C=1$; $A\\cap B\\cap\\bar{C}=6$; $B\\cap C\\cap\\bar{A}=2$; $A\\cap C\\cap\\bar{B}=4$.\nOnly $A = 16-6-4-1 = 5$? Wait: $16-(6+4+1)=5$? Let's sum: $C=10 \implies$ only $C = 10-(4+2+1)=3$; $B=18 \implies$ only $B = 18-(6+2+1)=9$; $A=16 \implies$ only $A = 16-(6+4+1)=5$. Check sum $= 5+9+3+6+2+4+1 = 30$!",
    solve: "Summing the 30ths directly:\n(i) $30/30 = 1$\n(ii) $(5+9+3)/30 = 17/30$\n(iii) $1 - P(\\text{at least 2}) = 17/30$\n(iv) $(6+2+4+1)/30 = 13/30$\n(v) $1 - 1/30 = 29/30$\n(vi) $(6+2+4)/30 = 12/30$\n(vii) $1 - P(\\bar{A}\\cap B) = 1 - (9+2)/30 = 19/30$\n(viii) $1 - P(\\bar{A}\\cap B\\cap C) = 1 - 2/30 = 28/30$\n(ix) $P(\\bar{C}) - P(A\\cap\\bar{B}\\cap\\bar{C}) = 20/30 - 5/30 = 15/30 = 1/2$\n(x) $(9+2 + 5+6)/30 = 22/30$."
  },
  {
    id: "GY3-8", src: "GY-3", srcLabel: "Gyanoday-3", num: 8, topic: "T2", qType: "Single Correct",
    question: "A red, blue, green and white fair die are rolled once, yielding outcomes $a, b, c, d$. Let $E$ be the event $|(a-1)(b-2)(c-3)(d-6)| = 1$. Then $P(E)$ is:",
    options: [
      { text: "(A) $1/324$", correct: true },
      { text: "(B) $1/648$", correct: false },
      { text: "(C) $2/324$", correct: false },
      { text: "(D) $1/162$", correct: false }
    ],
    answer: "(A) $1/324$",
    viz: { kind: "bars", caption: "Each factor must be ±1: (a-1)=1, (b-2)=±1, (c-3)=±1, (d-6)=-1", bars: [
      { label: "a∈{2}", val: 1, pLabel: "1" },
      { label: "b∈{1,3}", val: 2, pLabel: "2", highlight: true },
      { label: "c∈{2,4}", val: 2, pLabel: "2", highlight: true },
      { label: "d∈{5}", val: 1, pLabel: "1" }
    ]},
    facts: [{ kind: "norm", name: "Integer product = ±1", desc: "Product of integers has magnitude $1$ iff every factor is $\\pm 1$." }],
    ncert: "Each integer factor must lie in $\\{-1, +1\\}$ within the die domain $\\{1,2,3,4,5,6\\}$.",
    breakdown: "$a-1 = \\pm 1 \\implies a=2$ (1 way); $b-2=\\pm 1 \\implies b\\in\\{1,3\\}$ (2 ways); $c-3=\\pm 1 \\implies c\\in\\{2,4\\}$ (2 ways); $d-6=\\pm 1 \\implies d=5$ (1 way). Total favorable $= 1\\times 2\\times 2\\times 1 = 4$.",
    solve: "$$P(E) = \\frac{4}{6^4} = \\frac{4}{1296} = \\frac{1}{324}$$Correct option: **(A)**."
  },
  {
    id: "GY3-9", src: "GY-3", srcLabel: "Gyanoday-3", num: 9, topic: "T3", qType: "Subjective",
    question: "Find the range of possible values of $P(A\\cap B)$ and $P(A\\cup B)$ if:\n(i) $P(A) = \\frac{24}{40}, P(B) = \\frac{20}{40}$   (ii) $P(A) = \\frac{17}{30}, P(B) = \\frac{12}{30}$.",
    options: [],
    answer: "(i) $\\frac{1}{10}\\le P(A\\cap B)\\le\\frac{1}{2},\\; \\frac{3}{5}\\le P(A\\cup B)\\le 1$; (ii) $0\\le P(A\\cap B)\\le\\frac{12}{30},\\; \\frac{17}{30}\\le P(A\\cup B)\\le\\frac{29}{30}$",
    viz: { kind: "venn2", caption: "Bounds: max(0, P(A)+P(B)−1) ≤ P(A∩B) ≤ min(P(A),P(B))", a: "A", b: "B", onlyA: "P(A)-x", both: "x", onlyB: "P(B)-x", neither: "≥ 0" },
    facts: [{ kind: "norm", name: "Inclusion bounds", desc: "$\\max(P(A),P(B)) \\le P(A\\cup B) \\le \\min(1, P(A)+P(B))$." }],
    ncert: "Use $0 \\le P(A\\cap B) \\le \\min(P(A),P(B))$ and $P(A\\cup B) = P(A)+P(B)-P(A\\cap B) \\le 1$.",
    breakdown: "(i) $\\max(0, \\frac{24+20-40}{40}) = \\frac{4}{40} = \\frac{1}{10} \\le P(A\\cap B) \\le \\frac{20}{40} = \\frac{1}{2}$; union in $[\\frac{24}{40}, 1] = [\\frac{3}{5}, 1]$.\n(ii) $\\max(0, \\frac{29-30}{30}) = 0 \\le P(A\\cap B) \\le \\frac{12}{30}$; union in $[\\frac{17}{30}, \\frac{29}{30}]$.",
    solve: "(i) $\\frac{1}{10}\\le P(A\\cap B)\\le\\frac{1}{2}$, $\\frac{3}{5}\\le P(A\\cup B)\\le 1$.\n(ii) $0\\le P(A\\cap B)\\le\\frac{12}{30}$, $\\frac{17}{30}\\le P(A\\cup B)\\le\\frac{29}{30}$."
  },
  {
    id: "GY3-10", src: "GY-3", srcLabel: "Gyanoday-3", num: 10, topic: "T3", qType: "Subjective",
    question: "In a class of $100$ students: $45$ study Maths, $48$ Physics, $40$ Chemistry, $12$ M&P, $11$ P&C, $15$ M&C, and $5$ all three. Find probability that a randomly selected student studies (a) only one subject, (b) neither physics nor chemistry.",
    options: [],
    answer: "(a) $0.72$, (b) $0.23$",
    viz: { kind: "venn3", caption: "100 students: M(45), P(48), C(40)", a: "M(45)", b: "P(48)", c: "C(40)", center: "5", onlyA: "23", onlyB: "30", onlyC: "19" },
    facts: [{ kind: "norm", name: "Pairwise-only", desc: "Only M&P $= 7$, Only P&C $= 6$, Only M&C $= 10$." }],
    ncert: "Fill inside-out on a 3-set Venn diagram: start at $M\\cap P\\cap C = 5$.",
    breakdown: "Only M $= 45 - (7+10+5) = 23$; Only P $= 48 - (7+6+5) = 30$; Only C $= 40 - (6+10+5) = 19$. Outside all 3 $= 100 - (23+30+19+7+6+10+5) = 0$!\n(a) Only one subject $= 23 + 30 + 19 = 72$.\n(b) Neither P nor C $= \\text{Only M} + \\text{None} = 23 + 0 = 23$ (also $100 - (48 + 40 - 11) = 23$).",
    solve: "(a) $72/100 = 0.72$; (b) $23/100 = 0.23$."
  },

  // GYANODAY 4 (10 Qs)
  {
    id: "GY4-1", src: "GY-4", srcLabel: "Gyanoday-4", num: 1, topic: "T4", qType: "Single Correct",
    question: "A bag contains $2$ black, $4$ white and $3$ red balls. Balls are drawn one by one without replacement until all balls are drawn. Probability that balls drawn are in sequence of $2$ black, $4$ white and $3$ red is:",
    options: [
      { text: "(A) $1/1260$", correct: true },
      { text: "(B) $1/7560$", correct: false },
      { text: "(C) $1/210$", correct: false },
      { text: "(D) None of these", correct: false }
    ],
    answer: "(A) $1/1260$",
    viz: { kind: "tree", caption: "Sequential without-replacement draw: BB WWWW RRR", root: "9 balls", branches: [
      { label: "2 Black", p: "2/9·1/8", highlight: true, children: [{ label: "4 White", p: "4!/7·6·5·4", highlight: true }] },
      { label: "3 Red", p: "1", children: [] }
    ]},
    facts: [{ kind: "norm", name: "Total arrangements", desc: "$\\frac{9!}{2!4!3!} = 1260$ equally likely colour sequences." }],
    ncert: "Equivalently, out of $\\frac{9!}{2!4!3!} = 1260$ distinguishable colour sequences, exactly $1$ is `BBWWWWRRR`.",
    breakdown: "$$P = \\frac{2}{9}\\cdot\\frac{1}{8}\\cdot\\frac{4}{7}\\cdot\\frac{3}{6}\\cdot\\frac{2}{5}\\cdot\\frac{1}{4}\\cdot\\frac{3}{3}\\cdot\\frac{2}{2}\\cdot\\frac{1}{1} = \\frac{2!4!3!}{9!}$$",
    solve: "$$P = \\frac{1}{1260}$$Correct option: **(A)**."
  },
  {
    id: "GY4-2", src: "GY-4", srcLabel: "Gyanoday-4", num: 2, topic: "T4", qType: "Subjective",
    question: "Three cards are drawn successively, without replacement from a pack of $52$ well shuffled cards. What is the probability that the drawn cards are face cards of same suit?",
    options: [],
    answer: "$1/5525$",
    viz: { kind: "tree", caption: "Any of 4 suits (3 face cards per suit)", root: "52 cards", branches: [
      { label: "1st face", p: "12/52", highlight: true, children: [{ label: "Same suit 2nd", p: "2/51", children: [{ label: "3rd", p: "1/50", highlight: true }] }] }
    ]},
    facts: [{ kind: "norm", name: "Face cards per suit", desc: "J, Q, K (3 per suit; 4 suits)." }],
    ncert: "Using Multiplication Theorem: $P = 4 \\times \\frac{3}{52}\\times\\frac{2}{51}\\times\\frac{1}{50}$ (or $\\frac{4\\times {^3C_3}}{{^{52}C_3}}$).",
    breakdown: "4 suits, each has 1 favorable 3-card set of J, Q, K: ${^{52}C_3} = 22100$.",
    solve: "$$P = \\frac{4}{22100} = \\frac{1}{5525}$$"
  },
  {
    id: "GY4-3", src: "GY-4", srcLabel: "Gyanoday-4", num: 3, topic: "T4", qType: "Single Correct",
    question: "A pair of numbers is picked up randomly (without replacement) from the set $\\{1, 2, 3, 5, 7, 11, 12, 13, 17, 19\\}$. Probability that $11$ was picked given that the sum of the numbers was even, is nearly:",
    options: [
      { text: "(A) $0.1$", correct: false },
      { text: "(B) $0.125$", correct: false },
      { text: "(C) $0.24$", correct: true },
      { text: "(D) $0.18$", correct: false }
    ],
    answer: "(C) $0.24$",
    viz: { kind: "venn2", caption: "Even sum: 2 evens {2,12} (1 pair) or 8 odds (²⁸ pairs)", a: "Sum Even (29)", b: "Has 11 (9)", onlyA: "22 pairs", both: "7 pairs", onlyB: "2 pairs", neither: "" },
    facts: [{ kind: "norm", name: "Parity", desc: "Sum is even $\\iff$ both odd (${^8C_2}=28$) OR both even (${^2C_2}=1$)." }],
    ncert: "$P(A\\mid B) = \\frac{n(A\\cap B)}{n(B)}$ where $B$ = even sum ($n(B)=29$).",
    breakdown: "Pairs with $11$ and even sum must pair $11$ with one of the other $7$ odd numbers ($7$ pairs).",
    solve: "$$P(11\\mid \\text{even sum}) = \\frac{7}{29} \\approx 0.241$$Correct option: **(C)**."
  },
  {
    id: "GY4-4", src: "GY-4", srcLabel: "Gyanoday-4", num: 4, topic: "T4", qType: "Single Correct",
    question: "For a biased die: $P(1)=0.10, P(2)=0.32, P(3)=0.21, P(4)=0.15, P(5)=0.05, P(6)=0.17$. You are told either face $1$ or face $2$ turned up. Probability it is face $1$ is:",
    options: [
      { text: "(A) $1/6$", correct: false },
      { text: "(B) $1/10$", correct: false },
      { text: "(C) $5/49$", correct: false },
      { text: "(D) $5/21$", correct: true }
    ],
    answer: "(D) $5/21$",
    viz: { kind: "bars", caption: "Conditioned on {1, 2}: P(1)=0.10, P(2)=0.32", bars: [
      { label: "Face 1", val: 10, pLabel: "0.10", highlight: true },
      { label: "Face 2", val: 32, pLabel: "0.32" }
    ]},
    facts: [{ kind: "norm", name: "Conditional", desc: "$P(1\\mid 1\\cup 2) = \\frac{P(1)}{P(1)+P(2)}$." }],
    ncert: "By NCERT Conditional Probability: $P(A\\mid B) = \\frac{P(A\\cap B)}{P(B)}$.",
    breakdown: "$P(1\\cup 2) = 0.10 + 0.32 = 0.42$.",
    solve: "$$P = \\frac{0.10}{0.42} = \\frac{10}{42} = \\frac{5}{21}$$Correct option: **(D)**."
  },
  {
    id: "GY4-5", src: "GY-4", srcLabel: "Gyanoday-4", num: 5, topic: "T4", qType: "Single Correct",
    question: "The probability that an automobile will be stolen and found within one week is $0.0006$. The probability that an automobile will be stolen is $0.0015$. The probability that a stolen automobile will be found in one week is:",
    options: [
      { text: "(A) $0.3$", correct: false },
      { text: "(B) $0.4$", correct: true },
      { text: "(C) $0.5$", correct: false },
      { text: "(D) $0.6$", correct: false }
    ],
    answer: "(B) $0.4$",
    viz: { kind: "venn2", caption: "P(Found | Stolen) = P(F ∩ S) / P(S)", a: "Stolen", b: "Found", onlyA: "0.0009", both: "0.0006", onlyB: "-", neither: "-" },
    facts: [{ kind: "norm", name: "Formula", desc: "$P(F\\mid S) = \\frac{P(F\\cap S)}{P(S)}$." }],
    ncert: "Direct NCERT conditional probability formula.",
    breakdown: "$P(F\\cap S) = 0.0006$, $P(S) = 0.0015$.",
    solve: "$$P(F\\mid S) = \\frac{0.0006}{0.0015} = \\frac{6}{15} = 0.4$$Correct option: **(B)**."
  },
  {
    id: "GY4-6", src: "GY-4", srcLabel: "Gyanoday-4", num: 6, topic: "T4", qType: "Single Correct",
    question: "A box contains $100$ tickets numbered $1, 2, \\dots, 100$. Two tickets are chosen at random. Given that the maximum number on the two chosen tickets is not more than $10$, the minimum number on them is $5$ with probability:",
    options: [
      { text: "(A) $1/9$", correct: true },
      { text: "(B) $2/11$", correct: false },
      { text: "(C) $3/19$", correct: false },
      { text: "(D) none", correct: false }
    ],
    answer: "(A) $1/9$",
    viz: { kind: "bars", caption: "Conditioned on both ∈ {1..10} (⁴⁵ pairs)", bars: [
      { label: "Min=5 ({5,6..10})", val: 5, pLabel: "5/45", highlight: true },
      { label: "Other pairs", val: 40, pLabel: "40/45" }
    ]},
    facts: [{ kind: "norm", name: "Reduced sample space", desc: "Max $\\le 10 \\iff$ both tickets from $\\{1,2,\\dots,10\\}$." }],
    ncert: "Restrict sample space to pairs from $\\{1,\\dots,10\\}$ ($n(B) = {^{10}C_2} = 45$).",
    breakdown: "Pairs with $\\min = 5$ and $\\max \\le 10$ are $(5,6), (5,7), (5,8), (5,9), (5,10)$ ($5$ pairs).",
    solve: "$$P = \\frac{5}{45} = \\frac{1}{9}$$Correct option: **(A)**."
  },
  {
    id: "GY4-7", src: "GY-4", srcLabel: "Gyanoday-4", num: 7, topic: "T2", qType: "Single Correct",
    question: "Two boys $A$ and $B$ find a jumble of $n$ ropes lying on the floor. Each takes hold of one loose end randomly. If the probability that they are both holding the same rope is $1/101$, then $n$ equals:",
    options: [
      { text: "(A) $101$", correct: false },
      { text: "(B) $100$", correct: false },
      { text: "(C) $51$", correct: true },
      { text: "(D) $50$", correct: false }
    ],
    answer: "(C) $51$",
    viz: { kind: "bars", caption: "2n loose ends: A picks 1; B picks from remaining 2n−1 ends", bars: [
      { label: "Same rope", val: 1, pLabel: "1/(2n-1)", highlight: true },
      { label: "Different rope", val: 10, pLabel: "(2n-2)/(2n-1)" }
    ]},
    facts: [{ kind: "norm", name: "Total ends", desc: "$n$ ropes have $2n$ loose ends." }],
    ncert: "Once $A$ picks any loose end, $(2n-1)$ ends remain, of which only $1$ belongs to the same rope!",
    breakdown: "$P(\\text{same rope}) = \\frac{1}{2n - 1} = \\frac{1}{101}$.",
    solve: "$$2n - 1 = 101 \\implies 2n = 102 \\implies n = 51$$Correct option: **(C)**."
  },
  {
    id: "GY4-8", src: "GY-4", srcLabel: "Gyanoday-4", num: 8, topic: "T4", qType: "Single Correct",
    question: "A key to room $C_3$ is dropped into a jar with five other keys. Keys are drawn randomly without replacement until $C_3$ is chosen. What are the odds in favour that $C_3$ is obtained on the $2^{\\text{nd}}$ try?",
    options: [
      { text: "(A) $1 : 4$", correct: false },
      { text: "(B) $1 : 5$", correct: true },
      { text: "(C) $1 : 6$", correct: false },
      { text: "(D) $5 : 6$", correct: false }
    ],
    answer: "(B) $1 : 5$",
    viz: { kind: "tree", caption: "6 keys total: fail on 1st (5/6), succeed on 2nd (1/5)", root: "6 keys", branches: [
      { label: "Wrong 1st", p: "5/6", highlight: true, children: [{ label: "C₃ on 2nd", p: "1/5", highlight: true }] },
      { label: "C₃ on 1st", p: "1/6", children: [] }
    ]},
    facts: [{ kind: "norm", name: "Symmetry", desc: "Every position $1^{\\text{st}},\\dots,6^{\\text{th}}$ is equally likely ($1/6$)." }],
    ncert: "Multiply probabilities $P(\\text{wrong on 1st}) \\times P(C_3\\text{ on 2nd} \\mid \\text{wrong on 1st})$.",
    breakdown: "$P(\\text{2nd try}) = \\frac{5}{6} \\times \\frac{1}{5} = \\frac{1}{6}$, so $P(\\text{not 2nd}) = \\frac{5}{6}$.",
    solve: "Odds in favour $= \\frac{1}{6} : \\frac{5}{6} = 1 : 5$. Correct option: **(B)**."
  },
  {
    id: "GY4-9", src: "GY-4", srcLabel: "Gyanoday-4", num: 9, topic: "T4", qType: "Subjective",
    question: "College degree adults: Male (Employed $460$, Unemployed $40$), Female (Employed $140$, Unemployed $260$). An employed person is selected at random. Find the probability that the chosen one is male.",
    options: [],
    answer: "$23/30$",
    viz: { kind: "bars", caption: "Conditioned on Employed (460 + 140 = 600)", bars: [
      { label: "Male (460)", val: 460, pLabel: "460/600", highlight: true },
      { label: "Female (140)", val: 140, pLabel: "140/600" }
    ]},
    facts: [{ kind: "norm", name: "$n(\\text{Employed})$", desc: "$460 + 140 = 600$." }],
    ncert: "$P(\\text{Male} \\mid \\text{Employed}) = \\frac{n(\\text{Male} \\cap \\text{Employed})}{n(\\text{Employed})}$.",
    breakdown: "Out of $600$ employed adults, $460$ are male.",
    solve: "$$P = \\frac{460}{600} = \\frac{23}{30}$$"
  },
  {
    id: "GY4-10", src: "GY-4", srcLabel: "Gyanoday-4", num: 10, topic: "T6", qType: "Subjective",
    question: "In each of a set of games it is $2$ to $1$ in favour of the winner of the previous game. What is the chance that the player who wins the first game shall win at least three of the next four?",
    options: [],
    answer: "$4/9$",
    viz: { kind: "tree", caption: "Winner-stays-favoured (p=2/3 for prev winner, else 1/3)", root: "Won G1", branches: [
      { label: "W₂ (2/3)", p: "2/3", highlight: true, children: [{ label: "WWW: 16/81", p: "8/27", highlight: true }, { label: "2W+1L: 16/81", p: "", highlight: true }] },
      { label: "L₂ (1/3)", p: "1/3", children: [{ label: "LWWW: 4/81", p: "1/3·2/3·2/3", highlight: true }] }
    ]},
    facts: [{ kind: "norm", name: "State transition", desc: "After winning previous game, win prob $= 2/3$; after losing, win prob $= 1/3$." }],
    ncert: "Enumerate the mutually exclusive win/loss sequences over the next 4 games ($G_2, G_3, G_4, G_5$) with $\\ge 3$ wins.",
    breakdown: "- `WWWW`: $\\frac{2}{3}\\cdot\\frac{2}{3}\\cdot\\frac{2}{3}\\cdot\\frac{2}{3} = \\frac{16}{81}$\n- `LWWW`: $\\frac{1}{3}\\cdot\\frac{1}{3}\\cdot\\frac{2}{3}\\cdot\\frac{2}{3} = \\frac{4}{81}$\n- `WLWW`: $\\frac{2}{3}\\cdot\\frac{1}{3}\\cdot\\frac{1}{3}\\cdot\\frac{2}{3} = \\frac{4}{81}$\n- `WWLW`: $\\frac{2}{3}\\cdot\\frac{2}{3}\\cdot\\frac{1}{3}\\cdot\\frac{1}{3} = \\frac{4}{81}$\n- `WWWL`: $\\frac{2}{3}\\cdot\\frac{2}{3}\\cdot\\frac{2}{3}\\cdot\\frac{1}{3} = \\frac{8}{81}$.",
    solve: "$$P = \\frac{16 + 4 + 4 + 4 + 8}{81} = \\frac{36}{81} = \\frac{4}{9}$$"
  }
];
