window.PROB_EX1_2 = [
  // EXERCISE 1 (30 Qs)
  {
    id: "EX1-1", src: "EX-1", srcLabel: "Exercise-1", num: 1, topic: "T2", qType: "Single Correct",
    question: "$6$ married couples are standing in a room. If $4$ people are chosen at random, then the chance that exactly one married couple is among the $4$ is:",
    options: [
      { text: "(A) $16/33$", correct: true },
      { text: "(B) $8/33$", correct: false },
      { text: "(C) $17/33$", correct: false },
      { text: "(D) $24/33$", correct: false }
    ],
    answer: "(A) $16/33$",
    viz: { kind: "bars", caption: "Pick 1 couple (⁶C₁) + 2 from remaining 5 couples (⁵C₂ × 2²)", bars: [
      { label: "1 couple", val: 240, pLabel: "240/495", highlight: true },
      { label: "0 or 2 couples", val: 255, pLabel: "255/495" }
    ]},
    facts: [{ kind: "norm", name: "$n(S)$", desc: "${^{12}C_4} = 495$." }],
    ncert: "Select 1 couple out of 6 (${^6C_1}$), then choose 2 different remaining couples (${^5C_2}$) and 1 person from each ($2\\times 2$).",
    breakdown: "$n(E) = {^6C_1}\\cdot{^5C_2}\\cdot 2\\cdot 2 = 6 \\times 10 \\times 4 = 240$.",
    solve: "$$P = \\frac{240}{495} = \\frac{16}{33}$$Correct option: **(A)**."
  },
  {
    id: "EX1-2", src: "EX-1", srcLabel: "Exercise-1", num: 2, topic: "T2", qType: "Single Correct",
    question: "The probability that a positive two digit number selected at random has its tens digit at least three more than its unit digit is:",
    options: [
      { text: "(A) $14/45$", correct: true },
      { text: "(B) $7/45$", correct: false },
      { text: "(C) $36/45$", correct: false },
      { text: "(D) $1/6$", correct: false }
    ],
    answer: "(A) $14/45$",
    viz: { kind: "bars", caption: "Two-digit numbers (90 total): tens t ≥ unit u + 3", bars: [
      { label: "u=0..6", val: 28, pLabel: "7+6+..+1=28", highlight: true },
      { label: "Others", val: 62, pLabel: "62" }
    ]},
    facts: [{ kind: "norm", name: "$n(S)$", desc: "Positive two-digit numbers $10..99 \\implies 90$." }],
    ncert: "Count pairs $(t, u)$ with $1\\le t\\le 9,\\; 0\\le u\\le 9$ and $t - u \\ge 3$.",
    breakdown: "For $u = 0,1,2,3,4,5,6$, $t \\in [u+3, 9]$ gives $7+6+5+4+3+2+1 = 28$ numbers.",
    solve: "$$P = \\frac{28}{90} = \\frac{14}{45}$$Correct option: **(A)**."
  },
  {
    id: "EX1-3", src: "EX-1", srcLabel: "Exercise-1", num: 3, topic: "T2", qType: "Single Correct",
    question: "A $5$ digit number is formed by using the digits $0, 1, 2, 3, 4$ & $5$ without repetition. The probability that the number is divisible by $6$ is:",
    options: [
      { text: "(A) $8\\%$", correct: false },
      { text: "(B) $17\\%$", correct: false },
      { text: "(C) $18\\%$", correct: true },
      { text: "(D) $36\\%$", correct: false }
    ],
    answer: "(C) $18\\%$",
    viz: { kind: "bars", caption: "Sum of all 6 digits = 15 (≡0 mod 3) ⇒ omit 0 or 3", bars: [
      { label: "Omit 0 (last 2,4)", val: 48, pLabel: "2×4!=48", highlight: true },
      { label: "Omit 3 (last 0,2,4)", val: 60, pLabel: "24+18+18=60", highlight: true }
    ]},
    facts: [{ kind: "norm", name: "$n(S)$", desc: "$5 \\times 5! = 600$ valid 5-digit numbers." }],
    ncert: "Divisible by 6 $\\iff$ divisible by 3 (sum of 5 digits divisible by 3, so omitted digit is $0$ or $3$) AND last digit is even.",
    breakdown: "- Omit $0$ (use $\\{1,2,3,4,5\\}$): last digit $\\in\\{2,4\\}$ ($2\\times 4! = 48$).\n- Omit $3$ (use $\\{0,1,2,4,5\\}$): last digit $0$ gives $4!=24$; last digit $\\in\\{2,4\\}$ gives $2\\times 3\\times 3! = 36$. Total $= 48 + 60 = 108$.",
    solve: "$$P = \\frac{108}{600} = 0.18 = 18\\%$$Correct option: **(C)**."
  },
  {
    id: "EX1-4", src: "EX-1", srcLabel: "Exercise-1", num: 4, topic: "T2", qType: "Single Correct",
    question: "Mr. A remembers a phone number started with $713$ and the next $4$ digits involve $1, 7$ and $9$ with one appearing twice. He guesses randomly. Odds in favour of dialing the correct number are:",
    options: [
      { text: "(A) $1 : 35$", correct: true },
      { text: "(B) $1 : 71$", correct: false },
      { text: "(C) $1 : 23$", correct: false },
      { text: "(D) $1 : 36$", correct: false }
    ],
    answer: "(A) $1 : 35$",
    viz: { kind: "bars", caption: "3 choices for repeated digit × (4!/2!) = 36 numbers", bars: [
      { label: "Correct", val: 1, pLabel: "1/36", highlight: true },
      { label: "Wrong", val: 35, pLabel: "35/36" }
    ]},
    facts: [{ kind: "norm", name: "Total numbers", desc: "${^3C_1}\\times \\frac{4!}{2!} = 3 \\times 12 = 36$." }],
    ncert: "Probability of guessing right is $1/36$; odds in favour $= P : (1-P)$.",
    breakdown: "3 ways to pick which of $\\{1,7,9\\}$ repeats; each gives $\\frac{4!}{2!} = 12$ arrangements ($36$ total).",
    solve: "Odds in favour $= 1 : (36 - 1) = 1 : 35$. Correct option: **(A)**."
  },
  {
    id: "EX1-5", src: "EX-1", srcLabel: "Exercise-1", num: 5, topic: "T2", qType: "Single Correct",
    question: "There are $4$ defective items in a lot consisting of $10$ items. From this lot we select $5$ items at random. Probability there will be $2$ defective items among them is:",
    options: [
      { text: "(A) $1/2$", correct: false },
      { text: "(B) $2/5$", correct: false },
      { text: "(C) $5/21$", correct: false },
      { text: "(D) $10/21$", correct: true }
    ],
    answer: "(D) $10/21$",
    viz: { kind: "bars", caption: "Pick 5 from 4D + 6G: ⁴C₂ · ⁶C₃ / ¹⁰C₅", bars: [
      { label: "2D, 3G", val: 120, pLabel: "120/252", highlight: true },
      { label: "Others", val: 132, pLabel: "132/252" }
    ]},
    facts: [{ kind: "norm", name: "Hypergeometric", desc: "${^4C_2}=6,\\; {^6C_3}=20,\\; {^{10}C_5}=252$." }],
    ncert: "By NCERT combinatorics: $P = \\frac{{^4C_2}\\cdot{^6C_3}}{{^{10}C_5}}$.",
    breakdown: "$n(E) = 6\\times 20 = 120$, $n(S) = 252$.",
    solve: "$$P = \\frac{120}{252} = \\frac{10}{21}$$Correct option: **(D)**."
  },
  {
    id: "EX1-6", src: "EX-1", srcLabel: "Exercise-1", num: 6, topic: "T2", qType: "Single Correct",
    question: "If two of the $64$ squares are chosen at random on a chess board, the probability that they have a side in common is:",
    options: [
      { text: "(A) $1/9$", correct: false },
      { text: "(B) $1/18$", correct: true },
      { text: "(C) $2/7$", correct: false },
      { text: "(D) none", correct: false }
    ],
    answer: "(B) $1/18$",
    viz: { kind: "bars", caption: "8×8 chessboard: 8×7 horizontal + 8×7 vertical shared edges = 112", bars: [
      { label: "Shared side", val: 112, pLabel: "112", highlight: true },
      { label: "Total pairs", val: 2016, pLabel: "⁶⁴C₂=2016" }
    ]},
    facts: [{ kind: "norm", name: "Internal edges", desc: "$7$ internal edges per row ($\\times 8$) $+ 7$ per col ($\\times 8$) $= 112$." }],
    ncert: "Count adjacent pairs out of ${^{64}C_2}$.",
    breakdown: "$n(E) = 2 \\times 8 \\times 7 = 112$, $n(S) = \\frac{64\\times 63}{2} = 2016$.",
    solve: "$$P = \\frac{112}{2016} = \\frac{1}{18}$$Correct option: **(B)**."
  },
  {
    id: "EX1-7", src: "EX-1", srcLabel: "Exercise-1", num: 7, topic: "T2", qType: "Single Correct",
    question: "Two red counters, three green counters and $4$ blue counters are placed in a row in random order. Probability that no two blue counters are adjacent is:",
    options: [
      { text: "(A) $7/99$", correct: false },
      { text: "(B) $7/198$", correct: false },
      { text: "(C) $5/42$", correct: true },
      { text: "(D) none", correct: false }
    ],
    answer: "(C) $5/42$",
    viz: { kind: "bars", caption: "Place 4 Blues in 6 gaps around 5 other counters: ⁶C₄ / ⁹C₄", bars: [
      { label: "No 2 B adj", val: 15, pLabel: "⁶C₄=15", highlight: true },
      { label: "All B spots", val: 126, pLabel: "⁹C₄=126" }
    ]},
    facts: [{ kind: "norm", name: "Gap method", desc: "Only the positions of the 4 blue counters among 9 slots matter: ${^6C_4}/{^9C_4}$." }],
    ncert: "5 non-blue counters create $6$ gaps; choose $4$ gaps for the $4$ blue counters.",
    breakdown: "$n(S) = \\frac{9!}{2!3!4!} = 1260$; $n(E) = \\frac{5!}{2!3!} \\times {^6C_4} = 10 \\times 15 = 150$.",
    solve: "$$P = \\frac{150}{1260} = \\frac{5}{42}$$Correct option: **(C)**."
  },
  {
    id: "EX1-8", src: "EX-1", srcLabel: "Exercise-1", num: 8, topic: "T8", qType: "Single Correct",
    question: "South African cricket captain lost the toss of a coin $13$ times out of $14$. The chance of this happening was:",
    options: [
      { text: "(A) $7/2^{13}$", correct: true },
      { text: "(B) $1/2^{13}$", correct: false },
      { text: "(C) $13/2^{14}$", correct: false },
      { text: "(D) $13/2^{13}$", correct: false }
    ],
    answer: "(A) $7/2^{13}$",
    viz: { kind: "bars", caption: "Binomial n=14, r=13, p=1/2", bars: [
      { label: "13 losses", val: 14, pLabel: "¹⁴C₁₃/2¹⁴ = 7/2¹³", highlight: true }
    ]},
    facts: [{ kind: "norm", name: "Binomial", desc: "${^{14}C_{13}}(1/2)^{14} = 14/2^{14} = 7/2^{13}$." }],
    ncert: "Apply Binomial formula $P(X=13) = {^{14}C_{13}}(1/2)^{13}(1/2)^1$.",
    breakdown: "${^{14}C_{13}} = 14$.",
    solve: "$$P = \\frac{14}{2^{14}} = \\frac{7}{2^{13}}$$Correct option: **(A)**."
  },
  {
    id: "EX1-9", src: "EX-1", srcLabel: "Exercise-1", num: 9, topic: "T2", qType: "Single Correct",
    question: "Ten prizes ($5$ A's, $3$ B's, $2$ C's) are in identical sealed envelopes. Winners select an envelope at random without replacement. When the $8^{\\text{th}}$ contestant selects, probability the remaining $3$ prizes are one A, one B and one C is:",
    options: [
      { text: "(A) $1/4$", correct: true },
      { text: "(B) $1/3$", correct: false },
      { text: "(C) $1/12$", correct: false },
      { text: "(D) $1/10$", correct: false }
    ],
    answer: "(A) $1/4$",
    viz: { kind: "bars", caption: "Symmetry: last 3 envelopes equivalent to picking 3 at random from 10", bars: [
      { label: "1A,1B,1C", val: 30, pLabel: "30/120 = 1/4", highlight: true },
      { label: "Others", val: 90, pLabel: "90/120" }
    ]},
    facts: [{ kind: "norm", name: "Equivalence", desc: "By symmetry of random permutation, last 3 items have the exact same distribution as first 3 items!" }],
    ncert: "Any unordered subset of 3 remaining prizes is equally likely out of ${^{10}C_3} = 120$.",
    breakdown: "Favorable ways for 1A, 1B, 1C $= {^5C_1}\\cdot{^3C_1}\\cdot{^2C_1} = 5\\times 3\\times 2 = 30$.",
    solve: "$$P = \\frac{30}{120} = \\frac{1}{4}$$Correct option: **(A)**."
  },
  {
    id: "EX1-10", src: "EX-1", srcLabel: "Exercise-1", num: 10, topic: "T3", qType: "Single Correct",
    question: "A coin is tossed and a die is thrown, then the probability that the outcome will be a head or a number greater than $4$ is:",
    options: [
      { text: "(A) $1/4$", correct: false },
      { text: "(B) $1/2$", correct: false },
      { text: "(C) $1/3$", correct: false },
      { text: "(D) $2/3$", correct: true }
    ],
    answer: "(D) $2/3$",
    viz: { kind: "venn2", caption: "H(1/2) and Die>4 (2/6=1/3), independent", a: "Head (1/2)", b: ">4 (1/3)", onlyA: "1/3", both: "1/6", onlyB: "1/6", neither: "1/3" },
    facts: [{ kind: "norm", name: "Addition + Indep", desc: "$P(H\\cup D) = P(H)+P(D)-P(H)P(D)$." }],
    ncert: "Apply Addition Theorem with independent events.",
    breakdown: "$P(H)=1/2$, $P(D)=2/6=1/3$, $P(H\\cap D) = (1/2)(1/3) = 1/6$.",
    solve: "$$P(H\\cup D) = \\frac{1}{2} + \\frac{1}{3} - \\frac{1}{6} = \\frac{2}{3}$$Correct option: **(D)**."
  },
  {
    id: "EX1-11", src: "EX-1", srcLabel: "Exercise-1", num: 11, topic: "T2", qType: "Single Correct",
    question: "A determinant of order $2$ is chosen at random with elements $0$ or $1$ only. The probability that the determinant chosen has non-negative value is:",
    options: [
      { text: "(A) $3/16$", correct: false },
      { text: "(B) $6/16$", correct: false },
      { text: "(C) $10/16$", correct: false },
      { text: "(D) $13/16$", correct: true }
    ],
    answer: "(D) $13/16$",
    viz: { kind: "bars", caption: "ad − bc over {0,1}⁴ (16 matrices): negative (-1) only when ad=0, bc=1 (3 cases)", bars: [
      { label: "det ≥ 0", val: 13, pLabel: "13/16", highlight: true },
      { label: "det = -1", val: 3, pLabel: "3/16" }
    ]},
    facts: [{ kind: "norm", name: "Complement", desc: "$ad - bc < 0 \\iff ad = 0$ and $bc = 1$." }],
    ncert: "Count negative cases ($ad=0, bc=1$) and subtract from $2^4 = 16$.",
    breakdown: "$bc = 1 \\implies b=1,c=1$ ($1$ way); $ad = 0 \\implies (a,d)\\in\\{(0,0),(0,1),(1,0)\\}$ ($3$ ways). Thus $3$ matrices have $\\det = -1$.",
    solve: "$$P(\\det \\ge 0) = 1 - \\frac{3}{16} = \\frac{13}{16}$$Correct option: **(D)**."
  },
  {
    id: "EX1-12", src: "EX-1", srcLabel: "Exercise-1", num: 12, topic: "T5", qType: "Single Correct",
    question: "A card is drawn & replaced in an ordinary pack of $52$ cards. Minimum number of times a card must be drawn so that there is at least an even chance ($\\ge 1/2$) of drawing a heart is:",
    options: [
      { text: "(A) $2$", correct: false },
      { text: "(B) $3$", correct: true },
      { text: "(C) $4$", correct: false },
      { text: "(D) more than four", correct: false }
    ],
    answer: "(B) $3$",
    viz: { kind: "bars", caption: "P(≥1 heart in n draws) = 1 − (3/4)ⁿ ≥ 1/2", bars: [
      { label: "n=1", val: 25, pLabel: "0.25" },
      { label: "n=2", val: 44, pLabel: "0.438" },
      { label: "n=3", val: 58, pLabel: "0.578≥0.5", highlight: true }
    ]},
    facts: [{ kind: "norm", name: "Inequality", desc: "$(3/4)^n \\le 1/2$." }],
    ncert: "Using independent trials with $P(\\text{not heart}) = 39/52 = 3/4$.",
    breakdown: "$1 - (3/4)^n \\ge 1/2 \\implies (3/4)^n \\le 1/2$. Try $n=2$: $9/16 > 1/2$; $n=3$: $27/64 < 1/2$.",
    solve: "Minimum $n = 3$. Correct option: **(B)**."
  },
  {
    id: "EX1-13", src: "EX-1", srcLabel: "Exercise-1", num: 13, topic: "T3", qType: "Single Correct",
    question: "A license plate is $3$ capital letters followed by $3$ digits. Probability that a plate has either a letter palindrome or a digit palindrome (or both) is:",
    options: [
      { text: "(A) $7/52$", correct: true },
      { text: "(B) $9/65$", correct: false },
      { text: "(C) $8/65$", correct: false },
      { text: "(D) none", correct: false }
    ],
    answer: "(A) $7/52$",
    viz: { kind: "venn2", caption: "Independent events: P(A)=1/26, P(B)=1/10", a: "Letter Pal.", b: "Digit Pal.", onlyA: "9/260", both: "1/260", onlyB: "25/260", neither: "225/260" },
    facts: [{ kind: "norm", name: "3-char palindrome", desc: "1st and 3rd match $\\implies$ prob $1/26$ (letters), $1/10$ (digits)." }],
    ncert: "Use $P(A\\cup B) = P(A) + P(B) - P(A)P(B)$ (or $1 - P(\\bar{A})P(\\bar{B})$).",
    breakdown: "$P(A) = \\frac{26\\cdot 26}{26^3} = \\frac{1}{26}$; $P(B) = \\frac{10\\cdot 10}{10^3} = \\frac{1}{10}$.",
    solve: "$$P(A\\cup B) = 1 - \\left(\\frac{25}{26}\\right)\\left(\\frac{9}{10}\\right) = 1 - \\frac{45}{52} = \\frac{7}{52}$$Correct option: **(A)**."
  },
  {
    id: "EX1-14", src: "EX-1", srcLabel: "Exercise-1", num: 14, topic: "T5", qType: "Single Correct",
    question: "Horses $a, b, c$ have winning probabilities $0.3, 0.5, 0.2$ respectively. If they race $3$ times, probability that 'same horse wins all $3$ races' and probability that '$a, b, c$ each wins one race' are respectively:",
    options: [
      { text: "(A) $8/50;\\; 9/50$", correct: true },
      { text: "(B) $16/100,\\; 3/100$", correct: false },
      { text: "(C) $12/50;\\; 15/50$", correct: false },
      { text: "(D) $10/50;\\; 8/50$", correct: false }
    ],
    answer: "(A) $8/50;\\; 9/50$",
    viz: { kind: "bars", caption: "3 independent races: a(0.3), b(0.5), c(0.2)", bars: [
      { label: "Same wins 3", val: 16, pLabel: "0.16 = 8/50", highlight: true },
      { label: "1 each (3!)", val: 18, pLabel: "0.18 = 9/50", highlight: true }
    ]},
    facts: [{ kind: "norm", name: "Multinomial", desc: "3! permutations of $(a, b, c)$ give $6(0.3)(0.5)(0.2)$." }],
    ncert: "Apply independent multiplication + addition of disjoint sequences.",
    breakdown: "1) Same horse all 3: $(0.3)^3 + (0.5)^3 + (0.2)^3 = 0.027 + 0.125 + 0.008 = 0.16 = \\frac{8}{50}$.\n2) One each: $3! \\times (0.3)(0.5)(0.2) = 6 \\times 0.03 = 0.18 = \\frac{9}{50}$.",
    solve: "Correct option: **(A)**."
  },
  {
    id: "EX1-15", src: "EX-1", srcLabel: "Exercise-1", num: 15, topic: "T5", qType: "Single Correct",
    question: "Two cubes have faces painted red or blue. First cube has $5$ red and $1$ blue face. When rolled together, probability two top faces show same colour is $1/2$. Number of red faces on second cube is:",
    options: [
      { text: "(A) $1$", correct: false },
      { text: "(B) $2$", correct: false },
      { text: "(C) $3$", correct: true },
      { text: "(D) $4$", correct: false }
    ],
    answer: "(C) $3$",
    viz: { kind: "tree", caption: "Cube 1 (5R, 1B) × Cube 2 (xR, (6-x)B)", root: "Roll", branches: [
      { label: "C1 Red (5/6)", p: "5/6", highlight: true, children: [{ label: "C2 Red", p: "x/6", highlight: true }] },
      { label: "C1 Blue (1/6)", p: "1/6", highlight: true, children: [{ label: "C2 Blue", p: "(6-x)/6", highlight: true }] }
    ]},
    facts: [{ kind: "norm", name: "Equation", desc: "$\\frac{5}{6}\\frac{x}{6} + \\frac{1}{6}\\frac{6-x}{6} = \\frac{1}{2}$." }],
    ncert: "Sum $P(R_1)P(R_2) + P(B_1)P(B_2) = 1/2$.",
    breakdown: "$\\frac{5x + 6 - x}{36} = \\frac{1}{2} \\implies 4x + 6 = 18 \\implies 4x = 12$.",
    solve: "$$x = 3$$Correct option: **(C)**."
  },
  {
    id: "EX1-16", src: "EX-1", srcLabel: "Exercise-1", num: 16, topic: "T4", qType: "Single Correct",
    question: "A committee of $3$ is chosen from $3$ men and $2$ women, and a chairperson is chosen randomly from the committee. Probability that committee has $2$ women & $1$ man AND chairperson is a woman is:",
    options: [
      { text: "(A) $1/5$", correct: true },
      { text: "(B) $8/15$", correct: false },
      { text: "(C) $2/3$", correct: false },
      { text: "(D) $3/10$", correct: false }
    ],
    answer: "(A) $1/5$",
    viz: { kind: "tree", caption: "Select (2W,1M) then pick woman chair (2/3)", root: "3M, 2W", branches: [
      { label: "2W, 1M", p: "3/10", highlight: true, children: [{ label: "Chair W", p: "2/3", highlight: true }] }
    ]},
    facts: [{ kind: "norm", name: "Multiplication", desc: "$P(E\\cap C) = P(E)\\cdot P(C\\mid E)$." }],
    ncert: "Use Multiplication Theorem: $P(\\text{2W, 1M}) \\times P(\\text{Woman chair} \\mid \\text{2W, 1M})$.",
    breakdown: "$P(2W,1M) = \\frac{{^2C_2}\\cdot{^3C_1}}{{^5C_3}} = \\frac{3}{10}$. Then $P(\\text{Woman chair}) = \\frac{2}{3}$.",
    solve: "$$P = \\frac{3}{10}\\times\\frac{2}{3} = \\frac{1}{5}$$Correct option: **(A)**."
  },
  {
    id: "EX1-17", src: "EX-1", srcLabel: "Exercise-1", num: 17, topic: "T6", qType: "Single Correct",
    question: "A bag contains $3$ R & $3$ G balls and a person draws out $3$ at random. He then drops $3$ blue balls into the bag & again draws out $3$ at random. Chance that the $3$ later balls are all of different colours is:",
    options: [
      { text: "(A) $15\\%$", correct: false },
      { text: "(B) $20\\%$", correct: false },
      { text: "(C) $27\\%$", correct: true },
      { text: "(D) $40\\%$", correct: false }
    ],
    answer: "(C) $27\\%$",
    viz: { kind: "tree", caption: "Stage 1 leaves 3 balls (3R/0G, 2R/1G, 1R/2G, 0R/3G) + 3B added", root: "Draw 3", branches: [
      { label: "2R,1G or 1R,2G", p: "18/20", highlight: true, children: [{ label: "1R,1G,1B", p: "6/20", highlight: true }] },
      { label: "3R or 3G", p: "2/20", children: [{ label: "Prob = 0", p: "0" }] }
    ]},
    facts: [{ kind: "norm", name: "Total Prob", desc: "Only $(2R,1G,3B)$ and $(1R,2G,3B)$ allow 1 of each color." }],
    ncert: "Condition on the 3 balls remaining after Stage 1 ($n=20$ draws total).",
    breakdown: "Remaining can be $(2R,1G)$ with prob $\\frac{^3C_2\\cdot^3C_1}{^6C_3} = \\frac{9}{20}$, or $(1R,2G)$ with prob $\\frac{9}{20}$. After adding $3B$, probability of drawing $(1R,1G,1B)$ in each case is $\\frac{2\\times 1\\times 3}{{^6C_3}} = \\frac{6}{20}$.",
    solve: "$$P = 2\\left(\\frac{9}{20}\\cdot\\frac{6}{20}\\right) = \\frac{108}{400} = 0.27 = 27\\%$$Correct option: **(C)**."
  },
  {
    id: "EX1-18", src: "EX-1", srcLabel: "Exercise-1", num: 18, topic: "T2", qType: "Single Correct",
    question: "An urn contains $10$ balls coloured either black or red. Selecting $2$ balls, probability one of each colour is $8/15$. Assuming more black than red, probability that at least one black ball is selected is:",
    options: [
      { text: "(A) $18/45$", correct: false },
      { text: "(B) $30/45$", correct: false },
      { text: "(C) $39/45$", correct: true },
      { text: "(D) $41/45$", correct: false }
    ],
    answer: "(C) $39/45$",
    viz: { kind: "bars", caption: "10 balls: b = 6 Black, r = 4 Red (since 6×4/45 = 8/15)", bars: [
      { label: "≥1 Black", val: 39, pLabel: "39/45", highlight: true },
      { label: "2 Red", val: 6, pLabel: "⁴C₂=6/45" }
    ]},
    facts: [{ kind: "norm", name: "Solve for b, r", desc: "$b(10-b) = 24$ with $b > r \\implies b = 6, r = 4$." }],
    ncert: "Find $b, r$ from $\\frac{br}{{^{10}C_2}} = \\frac{8}{15}$, then use complement $1 - P(\\text{both red})$.",
    breakdown: "$\\frac{b(10-b)}{45} = \\frac{8}{15} \\implies b(10-b) = 24 \\implies b = 6, r = 4$. $P(2R) = \\frac{{^4C_2}}{45} = \\frac{6}{45}$.",
    solve: "$$P(\\ge 1\\text{ Black}) = 1 - \\frac{6}{45} = \\frac{39}{45}$$Correct option: **(C)**."
  },
  {
    id: "EX1-19", src: "EX-1", srcLabel: "Exercise-1", num: 19, topic: "T2", qType: "Single Correct",
    question: "Numbers $a, b$ are selected randomly (with replacement) from $\\{0, 1, 2, \\dots, 99\\}$. Probability that $3^a + 7^b$ has digit $8$ at units place is:",
    options: [
      { text: "(A) $1/16$", correct: false },
      { text: "(B) $2/16$", correct: false },
      { text: "(C) $4/16$", correct: false },
      { text: "(D) $3/16$", correct: true }
    ],
    answer: "(D) $3/16$",
    viz: { kind: "bars", caption: "4×4 mod-4 residue pairs: (1,7), (7,1), (9,9) end in 8", bars: [
      { label: "Units digit 8", val: 3, pLabel: "3/16", highlight: true },
      { label: "Other 13 pairs", val: 13, pLabel: "13/16" }
    ]},
    facts: [{ kind: "norm", name: "Cyclicity 4", desc: "100 consecutive integers cover 25 full cycles of 4." }],
    ncert: "Last digits of $3^a$ are $\\{1,3,9,7\\}$ (equally likely, 25 each) and of $7^b$ are $\\{1,7,9,3\\}$ (25 each).",
    breakdown: "Out of $4\\times 4 = 16$ last-digit pairs, sums ending in $8$ are $(1,7)$, $(7,1)$, and $(9,9)$ ($3$ pairs).",
    solve: "$$P = \\frac{3}{16}$$Correct option: **(D)**."
  },
  {
    id: "EX1-20", src: "EX-1", srcLabel: "Exercise-1", num: 20, topic: "T5", qType: "Single Correct",
    question: "If $a, b, c$ are chosen randomly with replacement from $\\{1, 2, 3, 4, 5\\}$, the probability that $(ab + c)$ is even is:",
    options: [
      { text: "(A) $35/125$", correct: false },
      { text: "(B) $59/125$", correct: true },
      { text: "(C) $64/125$", correct: false },
      { text: "(D) $75/125$", correct: false }
    ],
    answer: "(B) $59/125$",
    viz: { kind: "tree", caption: "ab+c even ⇔ (ab odd & c odd) OR (ab even & c even)", root: "Parity", branches: [
      { label: "ab odd (9/25)", p: "9/25", highlight: true, children: [{ label: "c odd (3/5)", p: "27/125", highlight: true }] },
      { label: "ab even (16/25)", p: "16/25", highlight: true, children: [{ label: "c even (2/5)", p: "32/125", highlight: true }] }
    ]},
    facts: [{ kind: "norm", name: "Set parity", desc: "3 odds $\\{1,3,5\\}$, 2 evens $\\{2,4\\}$." }],
    ncert: "$P(ab\\text{ odd}) = (3/5)^2 = 9/25$, $P(ab\\text{ even}) = 16/25$.",
    breakdown: "$$P(ab+c\\text{ even}) = \\frac{9}{25}\\cdot\\frac{3}{5} + \\frac{16}{25}\\cdot\\frac{2}{5} = \\frac{27 + 32}{125}$$",
    solve: "$$P = \\frac{59}{125}$$Correct option: **(B)**."
  },
  {
    id: "EX1-21", src: "EX-1", srcLabel: "Exercise-1", num: 21, topic: "T6", qType: "Single Correct",
    question: "An ant is at vertex $A$ of triangle $ABC$. Every move goes to either adjacent vertex with probability $1/2$. Probability that at the end of $4^{\\text{th}}$ movement the ant is back at $A$ is:",
    options: [
      { text: "(A) $4/16$", correct: false },
      { text: "(B) $6/16$", correct: true },
      { text: "(C) $7/16$", correct: false },
      { text: "(D) $8/16$", correct: false }
    ],
    answer: "(B) $6/16$",
    viz: { kind: "tree", caption: "Markov recurrence: P_k(A) = ½(1 − P_{k-1}(A))", root: "Step 0: A", branches: [
      { label: "Step 1: not A", p: "1", highlight: true, children: [{ label: "Step 2: A (1/2)", p: "1/2", highlight: true }] },
      { label: "Step 3: A (1/4)", p: "1/4", children: [{ label: "Step 4: A (6/16)", p: "3/8", highlight: true }] }
    ]},
    facts: [{ kind: "norm", name: "Recurrence", desc: "From $B$ or $C$, prob to land at $A$ next step is $1/2$." }],
    ncert: "Track probability $p_k$ of being at $A$ after $k$ steps: $p_0 = 1,\\; p_{k+1} = \\frac{1}{2}(1 - p_k)$.",
    breakdown: "$p_1 = 0$, $p_2 = \\frac{1}{2}(1-0) = \\frac{1}{2}$, $p_3 = \\frac{1}{2}(1-\\frac{1}{2}) = \\frac{1}{4}$, $p_4 = \\frac{1}{2}(1-\\frac{1}{4}) = \\frac{3}{8} = \\frac{6}{16}$.",
    solve: "$$P = \\frac{6}{16}$$Correct option: **(B)**."
  },
  {
    id: "EX1-22", src: "EX-1", srcLabel: "Exercise-1", num: 22, topic: "T4", qType: "Single Correct",
    question: "Mr. A and Mr. B each have a bag with $5$ distinct balls (blue, green, orange, red, violet). A transfers $1$ random ball to B, then B transfers $1$ random ball to A. Probability contents of the two bags are the same is:",
    options: [
      { text: "(A) $1/6$", correct: false },
      { text: "(B) $1/5$", correct: false },
      { text: "(C) $1/3$", correct: true },
      { text: "(D) $1/2$", correct: false }
    ],
    answer: "(C) $1/3$",
    viz: { kind: "tree", caption: "B gets a duplicate of A's ball (2 of 6 balls restore original bags)", root: "A→B (any)", branches: [
      { label: "B now has 6 balls", p: "1", highlight: true, children: [{ label: "Picks either copy (2/6)", p: "2/6 = 1/3", highlight: true }, { label: "Other 4 balls", p: "4/6" }] }
    ]},
    facts: [{ kind: "norm", name: "Symmetry", desc: "After A transfers color $X$, B has 6 balls including **2** of color $X$." }],
    ncert: "Original contents are restored iff B returns the same colour that A gave.",
    breakdown: "Whichever ball $X$ A transfers (prob $1$), B now holds two $X$-balls out of $6$ balls total!",
    solve: "$$P = \\frac{2}{6} = \\frac{1}{3}$$Correct option: **(C)**."
  },
  {
    id: "EX1-23", src: "EX-1", srcLabel: "Exercise-1", num: 23, topic: "T2", qType: "Single Correct",
    question: "A box contains $10$ tickets numbered $1$ to $10$. Two tickets are drawn one by one without replacement. Probability that $|x_1 - x_2| \\ge 4$ is:",
    options: [
      { text: "(A) $7/30$", correct: false },
      { text: "(B) $7/15$", correct: true },
      { text: "(C) $11/30$", correct: false },
      { text: "(D) $10/30$", correct: false }
    ],
    answer: "(B) $7/15$",
    viz: { kind: "bars", caption: "Unordered pairs {x,y} out of ¹⁰C₂=45 with |x−y| ≥ 4", bars: [
      { label: "|x−y| ≥ 4", val: 21, pLabel: "21/45 = 7/15", highlight: true },
      { label: "|x−y| ≤ 3", val: 24, pLabel: "24/45" }
    ]},
    facts: [{ kind: "norm", name: "Bijection trick", desc: "Pairs with $y - x \\ge 4 \\iff (y-3) - x \\ge 1$ in $\\{1..7\\} \\implies {^7C_2} = 21$." }],
    ncert: "Count pairs $(x, y)$ with $1\\le x < y \\le 10$ and $y - x \\ge 4$ out of ${^{10}C_2} = 45$.",
    breakdown: "With $y' = y - 3$, $1 \\le x < y' \\le 7$, giving ${^7C_2} = 21$ pairs!",
    solve: "$$P = \\frac{21}{45} = \\frac{7}{15}$$Correct option: **(B)**."
  },
  {
    id: "EX1-24", src: "EX-1", srcLabel: "Exercise-1", num: 24, topic: "T5", qType: "Single Correct",
    question: "The probability that a radar will detect an object in one cycle is $p$. The probability that the object will be detected in $n$ cycles is:",
    options: [
      { text: "(A) $1 - p^n$", correct: false },
      { text: "(B) $1 - (1 - p)^n$", correct: true },
      { text: "(C) $p^n$", correct: false },
      { text: "(D) $p(1-p)^{n-1}$", correct: false }
    ],
    answer: "(B) $1 - (1 - p)^n$",
    viz: { kind: "bars", caption: "Complement of missing in all n independent cycles", bars: [
      { label: "Miss all n", val: 20, pLabel: "(1-p)ⁿ" },
      { label: "Detected ≥1", val: 80, pLabel: "1−(1−p)ⁿ", highlight: true }
    ]},
    facts: [{ kind: "norm", name: "At least once", desc: "$1 - P(\\text{undetected in all } n\\text{ cycles})$." }],
    ncert: "Standard NCERT independent trials complement formula.",
    breakdown: "Probability missed in 1 cycle $= 1-p$; missed in all $n$ independent cycles $= (1-p)^n$.",
    solve: "$$P = 1 - (1 - p)^n$$Correct option: **(B)**."
  },
  {
    id: "EX1-25", src: "EX-1", srcLabel: "Exercise-1", num: 25, topic: "T3", qType: "Single Correct",
    question: "Three numbers are chosen at random without replacement from $\\{1, 2, \\dots, 10\\}$. Probability that the minimum is $3$ OR their maximum is $7$ is:",
    options: [
      { text: "(A) $1/2$", correct: false },
      { text: "(B) $1/3$", correct: false },
      { text: "(C) $1/4$", correct: false },
      { text: "(D) $11/40$", correct: true }
    ],
    answer: "(D) $11/40$",
    viz: { kind: "venn2", caption: "A: min=3 (⁷C₂=21), B: max=7 (⁶C₂=15), A∩B: {3,k,7} (3)", a: "Min=3 (21)", b: "Max=7 (15)", onlyA: "18", both: "3", onlyB: "12", neither: "87" },
    facts: [{ kind: "norm", name: "$n(S)$", desc: "${^{10}C_3} = 120$." }],
    ncert: "Apply Addition Theorem $n(A\\cup B) = n(A) + n(B) - n(A\\cap B)$.",
    breakdown: "$n(A) = {^7C_2} = 21$ (other 2 from $\\{4..10\\}$); $n(B) = {^6C_2} = 15$ (other 2 from $\\{1..6\\}$); $n(A\\cap B) = {^3C_1} = 3$ (middle from $\\{4,5,6\\}$).",
    solve: "$$P(A\\cup B) = \\frac{21 + 15 - 3}{120} = \\frac{33}{120} = \\frac{11}{40}$$Correct option: **(D)**."
  },
  {
    id: "EX1-26", src: "EX-1", srcLabel: "Exercise-1", num: 26, topic: "T6", qType: "Single Correct",
    question: "In a maths paper, section $A$ is compulsory ($P(\\text{pass A})=p$), and student randomly selects one of $B$ ($P=q$) or $C$ ($P=1/2$). Passing requires passing $A$ AND passing the chosen section. If overall pass probability is $1/2$, possible $(p, q)$ is:",
    options: [
      { text: "(A) $p = q = 1$", correct: false },
      { text: "(B) $p = q = 1/2$", correct: false },
      { text: "(C) $p = 1, q = 0$", correct: false },
      { text: "(D) $p = 1, q = 1/2$", correct: true }
    ],
    answer: "(D) $p = 1, q = 1/2$",
    viz: { kind: "tree", caption: "Pass A (p), then choose B (1/2) or C (1/2)", root: "Student", branches: [
      { label: "Chooses B (1/2)", p: "1/2", highlight: true, children: [{ label: "Passes A∩B", p: "pq", highlight: true }] },
      { label: "Chooses C (1/2)", p: "1/2", highlight: true, children: [{ label: "Passes A∩C", p: "p/2", highlight: true }] }
    ]},
    facts: [{ kind: "norm", name: "Total Prob", desc: "$p\\left(\\frac{1}{2}q + \\frac{1}{2}\\cdot\\frac{1}{2}\\right) = \\frac{1}{2}$." }],
    ncert: "Multiply $P(\\text{pass } A)$ by Total Probability of passing the randomly picked optional section.",
    breakdown: "$$\\frac{p}{2}\\left(q + \\frac{1}{2}\\right) = \\frac{1}{2} \\implies p(2q + 1) = 2$$",
    solve: "Testing options: $p = 1, q = 1/2$ gives $1(1 + 1) = 2$. Correct option: **(D)**."
  },
  {
    id: "EX1-27", src: "EX-1", srcLabel: "Exercise-1", num: 27, topic: "T4", qType: "Single Correct",
    question: "If $C$ and $D$ are two events such that $C \\subset D$ and $P(D) \\neq 0$, then the correct statement among the following is:",
    options: [
      { text: "(1) $P(C\\mid D) < P(C)$", correct: false },
      { text: "(2) $P(C\\mid D) = \\frac{P(D)}{P(C)}$", correct: false },
      { text: "(3) $P(C\\mid D) = P(C)$", correct: false },
      { text: "(4) $P(C\\mid D) \\ge P(C)$", correct: true }
    ],
    answer: "(4) $P(C\\mid D) \\ge P(C)$",
    viz: { kind: "venn2", caption: "C ⊂ D ⇒ C ∩ D = C, and P(D) ≤ 1", a: "C", b: "D", onlyA: "0", both: "P(C)", onlyB: "P(D)-P(C)", neither: "" },
    facts: [{ kind: "norm", name: "Formula", desc: "$P(C\\mid D) = \\frac{P(C\\cap D)}{P(D)} = \\frac{P(C)}{P(D)}$." }],
    ncert: "Since $C \\subset D$, $C\\cap D = C$. Since $0 < P(D) \\le 1$, dividing by $P(D)$ cannot decrease $P(C)$!",
    breakdown: "$P(C\\mid D) = \\frac{P(C)}{P(D)} \\ge P(C)$ (with equality when $P(D)=1$ or $P(C)=0$).",
    solve: "Correct option: **(4)**."
  },
  {
    id: "EX1-28", src: "EX-1", srcLabel: "Exercise-1", num: 28, topic: "T8", qType: "Single Correct",
    question: "Consider $5$ independent Bernoulli's trials each with probability of success $p$. If probability of at least one failure is $\\ge \\frac{31}{32}$, then $p$ lies in the interval:",
    options: [
      { text: "(1) $[0, 1/2]$", correct: true },
      { text: "(2) $(11/12, 1]$", correct: false },
      { text: "(3) $(1/2, 3/4]$", correct: false },
      { text: "(4) $(3/4, 11/12]$", correct: false }
    ],
    answer: "(1) $[0, 1/2]$",
    viz: { kind: "bars", caption: "1 − p⁵ ≥ 31/32 ⇔ p⁵ ≤ 1/32 ⇔ p ≤ 1/2", bars: [
      { label: "p ≤ 1/2", val: 50, pLabel: "[0, 1/2]", highlight: true },
      { label: "p > 1/2", val: 50, pLabel: "(1/2, 1]" }
    ]},
    facts: [{ kind: "norm", name: "Complement", desc: "At least 1 failure = not all 5 successes ($1 - p^5$)." }],
    ncert: "Using Bernoulli trials: $P(\\text{all 5 successes}) = p^5$.",
    breakdown: "$1 - p^5 \\ge \\frac{31}{32} \\implies p^5 \\le \\frac{1}{32} = \\left(\\frac{1}{2}\\right)^5 \\implies p \\le \\frac{1}{2}$.",
    solve: "Since $p \\ge 0$, $p \\in [0, 1/2]$. Correct option: **(1)**."
  },
  {
    id: "EX1-29", src: "EX-1", srcLabel: "Exercise-1", num: 29, topic: "T4", qType: "Single Correct",
    question: "Let $A, B, C$ be pairwise independent events with $P(C) > 0$ and $P(A\\cap B\\cap C) = 0$. Then $P(A^c\\cap B^c\\mid C)$ is equal to:",
    options: [
      { text: "(1) $P(A^c) - P(B)$", correct: true },
      { text: "(2) $P(A) - P(B^c)$", correct: false },
      { text: "(3) $P(A^c) + P(B^c)$", correct: false },
      { text: "(4) $P(A^c) - P(B^c)$", correct: false }
    ],
    answer: "(1) $P(A^c) - P(B)$",
    viz: { kind: "venn3", caption: "Inside C, A∩B∩C = ∅ ⇒ P((A∪B)ᶜ∩C) = P(C) − P(A∩C) − P(B∩C)", a: "A", b: "B", c: "C", center: "0", onlyA: "", onlyB: "", onlyC: "P(Aᶜ∩Bᶜ∩C)" },
    facts: [{ kind: "norm", name: "De Morgan + Inclusion", desc: "$P(A^c\\cap B^c\\cap C) = P(C) - P(A\\cap C) - P(B\\cap C) + P(A\\cap B\\cap C)$." }],
    ncert: "Expand $P(A^c\\cap B^c\\mid C) = \\frac{P((A\\cup B)^c\\cap C)}{P(C)}$ and substitute pairwise independence.",
    breakdown: "$$\\frac{P(C) - P(A)P(C) - P(B)P(C) + 0}{P(C)} = 1 - P(A) - P(B) = P(A^c) - P(B)$$",
    solve: "Correct option: **(1)**."
  },
  {
    id: "EX1-30", src: "EX-1", srcLabel: "Exercise-1", num: 30, topic: "T4", qType: "Single Correct",
    question: "Three numbers are chosen at random without replacement from $\\{1, 2, 3, \\dots, 8\\}$. Probability that their minimum is $3$, given that their maximum is $6$, is:",
    options: [
      { text: "(1) $2/5$", correct: false },
      { text: "(2) $3/8$", correct: false },
      { text: "(3) $1/5$", correct: true },
      { text: "(4) $1/4$", correct: false }
    ],
    answer: "(3) $1/5$",
    viz: { kind: "bars", caption: "Given max=6: choose 2 from {1..5} (10 ways); min=3 gives {3,4,6},{3,5,6}", bars: [
      { label: "min=3", val: 2, pLabel: "2/10 = 1/5", highlight: true },
      { label: "Others", val: 8, pLabel: "8/10" }
    ]},
    facts: [{ kind: "norm", name: "Conditioning", desc: "Max $= 6 \\implies$ other 2 from $\\{1,2,3,4,5\\}$ (${^5C_2} = 10$)." }],
    ncert: "Restrict sample space to triples with $\\max = 6$.",
    breakdown: "Out of $10$ triples, those with $\\min = 3$ are $\\{3, 4, 6\\}$ and $\\{3, 5, 6\\}$ ($2$ triples).",
    solve: "$$P = \\frac{2}{10} = \\frac{1}{5}$$Correct option: **(3)**."
  },

  // EXERCISE 2 (25 Qs)
  {
    id: "EX2-1", src: "EX-2", srcLabel: "Exercise-2", num: 1, topic: "T2", qType: "Multiple Correct",
    question: "A boy has blue and green marbles; number of blue marbles $b \\in \\{2, 3, \\dots, 13\\}$. If two marbles chosen at random have different colour with probability $1/2$, possible number(s) of blue marbles is:",
    options: [
      { text: "(A) $2$", correct: false },
      { text: "(B) $3$", correct: true },
      { text: "(C) $6$", correct: true },
      { text: "(D) $10$", correct: true }
    ],
    answer: "(B), (C), (D)",
    viz: { kind: "bars", caption: "(b − g)² = b + g ⇒ b, g are consecutive triangular numbers", bars: [
      { label: "(3,1)", val: 3, pLabel: "b=3", highlight: true },
      { label: "(6,3)", val: 6, pLabel: "b=6", highlight: true },
      { label: "(10,6)", val: 10, pLabel: "b=10", highlight: true }
    ]},
    facts: [{ kind: "norm", name: "Diophantine", desc: "$4bg = (b+g)(b+g-1) \\implies (b-g)^2 = b+g$." }],
    ncert: "Set $\\frac{bg}{{^{b+g}C_2}} = \\frac{1}{2}$ and solve for integers $b, g \\ge 1$.",
    breakdown: "$4bg = (b+g)^2 - (b+g) \\implies (b-g)^2 = b+g$. Setting $b-g = \\pm k$ ($k\\ge 1$), $b = \\frac{k(k\\pm 1)}{2} \\in \\{1, 3, 6, 10, 15, \\dots\\}$.",
    solve: "Values in $\\{2, \\dots, 13\\}$ are **$3, 6, 10$**. Correct options: **(B), (C), (D)**."
  },
  {
    id: "EX2-2", src: "EX-2", srcLabel: "Exercise-2", num: 2, topic: "T4", qType: "Multiple Correct",
    question: "If $A$ & $B$ are two events such that $P(B)\\neq 1$, $B^C$ denotes complement of $B$, then:",
    options: [
      { text: "(A) $P(A/B^C) = \\frac{P(A) - P(A\\cap B)}{1 - P(B)}$", correct: true },
      { text: "(B) $P(A\\cap B) \\ge P(A) + P(B) - 1$", correct: true },
      { text: "(C) $P(A) >,< P(A/B)$ according as $P(A/B^C) >,< P(A)$", correct: true },
      { text: "(D) $P(A/B^C) + P(A^C/B^C) = 1$", correct: true }
    ],
    answer: "(A), (B), (C), (D)",
    viz: { kind: "venn2", caption: "Total Probability: P(A) = P(B)P(A|B) + P(Bᶜ)P(A|Bᶜ)", a: "A", b: "B", onlyA: "A∩Bᶜ", both: "A∩B", onlyB: "B∩Aᶜ", neither: "Aᶜ∩Bᶜ" },
    facts: [{ kind: "norm", name: "Weighted average", desc: "$P(A)$ lies strictly between $P(A\\mid B)$ and $P(A\\mid B^C)$." }],
    ncert: "Verify each standard identity from $P(A\\mid B^C) = \\frac{P(A\\cap B^C)}{P(B^C)}$ and $P(A\\cup B)\\le 1$.",
    breakdown: "- (A): $P(A\\cap B^C) = P(A) - P(A\\cap B)$.\n- (B): $P(A\\cup B) \\le 1 \\implies P(A\\cap B) \\ge P(A)+P(B)-1$.\n- (C): $P(A) = P(B)P(A|B) + P(B^C)P(A|B^C)$ is a weighted average of $P(A|B)$ and $P(A|B^C)$, so $P(A)$ lies between them.\n- (D): Conditional probabilities of $A$ and $A^C$ given $B^C$ sum to $1$.",
    solve: "All four **(A), (B), (C), (D)** are true."
  },
  {
    id: "EX2-3", src: "EX-2", srcLabel: "Exercise-2", num: 3, topic: "T4", qType: "Multiple Correct",
    question: "For $P(A) = 3/8$; $P(B) = 1/2$; $P(A\\cup B) = 5/8$, which hold(s) good?",
    options: [
      { text: "(A) $P(A^c/B) = 2P(A/B^c)$", correct: true },
      { text: "(B) $P(B) = P(A/B)$", correct: true },
      { text: "(C) $15P(A^c/B^c) = 8P(B/A^c)$", correct: false },
      { text: "(D) $P(A/B^c) = P(A\\cap B)$", correct: true }
    ],
    answer: "(A), (B), (D)",
    viz: { kind: "venn2", caption: "P(A∩B) = 3/8 + 1/2 − 5/8 = 1/4", a: "A(3/8)", b: "B(1/2)", onlyA: "1/8", both: "1/4", onlyB: "1/4", neither: "3/8" },
    facts: [{ kind: "norm", name: "Atomic values", desc: "$P(A\\cap B)=1/4, P(A\\cap B^c)=1/8, P(A^c\\cap B)=1/4, P(A^c\\cap B^c)=3/8$." }],
    ncert: "Find $P(A\\cap B) = 1/4$ first, note $A, B$ are NOT independent? Wait: $P(A)P(B) = 3/16 \\neq 1/4$! Compute all conditionals directly.",
    breakdown: "$P(A^c/B) = \\frac{1/4}{1/2} = \\frac{1}{2}$; $P(A/B^c) = \\frac{1/8}{1/2} = \\frac{1}{4}$ $\\implies$ **(A)** and **(D)** hold! $P(A/B) = \\frac{1/4}{1/2} = \\frac{1}{2} = P(B)$ $\\implies$ **(B)** holds. For (C): $15(3/5)=9 \\neq 8(2/5)=16/5$.",
    solve: "Correct options: **(A), (B), (D)**."
  },
  {
    id: "EX2-4", src: "EX-2", srcLabel: "Exercise-2", num: 4, topic: "T5", qType: "Multiple Correct",
    question: "If $E_1$ and $E_2$ are two events such that $P(E_1)=1/4$, $P(E_2/E_1)=1/2$ and $P(E_1/E_2)=1/4$:",
    options: [
      { text: "(A) $E_1$ and $E_2$ are independent", correct: true },
      { text: "(B) $E_1$ and $E_2$ are exhaustive", correct: false },
      { text: "(C) $E_2$ is twice as likely to occur as $E_1$", correct: true },
      { text: "(D) $P(E_1\\cap E_2), P(E_1), P(E_2)$ are in G.P.", correct: true }
    ],
    answer: "(A), (C), (D)",
    viz: { kind: "venn2", caption: "P(E₁)=1/4, P(E₂)=1/2, P(E₁∩E₂)=1/8 (Independent!)", a: "E₁(1/4)", b: "E₂(1/2)", onlyA: "1/8", both: "1/8", onlyB: "3/8", neither: "3/8" },
    facts: [{ kind: "norm", name: "Compute P(E₂)", desc: "$P(E_1\\cap E_2) = \\frac{1}{4}\\cdot\\frac{1}{2} = \\frac{1}{8} \\implies P(E_2) = \\frac{1/8}{1/4} = \\frac{1}{2}$." }],
    ncert: "Use $P(E_1/E_2) = P(E_1) = 1/4$ directly to see independence!",
    breakdown: "$P(E_1\\cap E_2) = 1/8$, $P(E_1) = 1/4$, $P(E_2) = 1/2$ ($= 2P(E_1)$ **(C)**; ratio $2$ so G.P. **(D)**). $P(E_1\\cup E_2) = 5/8 \\neq 1$ ((B) false).",
    solve: "Correct options: **(A), (C), (D)**."
  },
  {
    id: "EX2-5", src: "EX-2", srcLabel: "Exercise-2", num: 5, topic: "T5", qType: "Multiple Correct",
    question: "Two events $A$ and $B$: $P(A\\cup B)=5/6$, $P(A\\cap B)=1/3$, $P(\\bar{B})=1/2$. Then:",
    options: [
      { text: "(A) $A$ and $B$ are equally likely", correct: false },
      { text: "(B) $A$ and $B$ are independent", correct: true },
      { text: "(C) $P(A/B) = 2/3$", correct: true },
      { text: "(D) $3P(A) = 4P(B)$", correct: true }
    ],
    answer: "(B), (C), (D)",
    viz: { kind: "venn2", caption: "P(A)=2/3, P(B)=1/2, P(A∩B)=1/3", a: "A(2/3)", b: "B(1/2)", onlyA: "1/3", both: "1/3", onlyB: "1/6", neither: "1/6" },
    facts: [{ kind: "norm", name: "Find P(A)", desc: "$P(A) = \\frac{5}{6} + \\frac{1}{3} - \\frac{1}{2} = \\frac{2}{3}$." }],
    ncert: "Use Addition Theorem to get $P(A)$, then verify $P(A\\cap B) = P(A)P(B)$.",
    breakdown: "$P(B) = 1/2, P(A) = 2/3$. Check: $P(A)P(B) = \\frac{2}{3}\\cdot\\frac{1}{2} = \\frac{1}{3} = P(A\\cap B)$ **(B)**; $P(A/B) = P(A) = 2/3$ **(C)**; $3(2/3) = 2 = 4(1/2)$ **(D)**.",
    solve: "Correct options: **(B), (C), (D)**."
  },
  {
    id: "EX2-6", src: "EX-2", srcLabel: "Exercise-2", num: 6, topic: "T3", qType: "Multiple Correct",
    question: "The probabilities of $A\\cap B, A, B, A\\cup B$ are in A.P. with second term ($P(A)$) equal to the common difference. Therefore $A$ and $B$ are:",
    options: [
      { text: "(A) mutually exclusive", correct: true },
      { text: "(B) independent", correct: false },
      { text: "(C) such that one of them must occur", correct: false },
      { text: "(D) such that one is twice as likely as the other", correct: true }
    ],
    answer: "(A), (D)",
    viz: { kind: "bars", caption: "A.P. with a₂ = d = p ⇒ terms are 0, p, 2p, 3p", bars: [
      { label: "A∩B", val: 0, pLabel: "0" },
      { label: "A", val: 1, pLabel: "p", highlight: true },
      { label: "B", val: 2, pLabel: "2p", highlight: true },
      { label: "A∪B", val: 3, pLabel: "3p" }
    ]},
    facts: [{ kind: "norm", name: "A.P. check", desc: "$P(A\\cap B) = P(A) - d = 0$." }],
    ncert: "Since $a_2 = d = p$, the first term is $a_2 - d = 0$!",
    breakdown: "Terms are $P(A\\cap B)=0$ (mutually exclusive **(A)**), $P(A)=p$, $P(B)=2p$ (twice as likely **(D)**), $P(A\\cup B)=3p \\le 1$ (need not be $1$, so (C) false; and $0 \\neq 2p^2$ so (B) false).",
    solve: "Correct options: **(A), (D)**."
  },
  {
    id: "EX2-7", src: "EX-2", srcLabel: "Exercise-2", num: 7, topic: "T2", qType: "Multiple Correct",
    question: "A box contains $11$ tickets numbered $1$ to $11$. Six tickets are drawn simultaneously. $E_1$: sum is even, $E_2$: sum is odd. Which hold good?",
    options: [
      { text: "(A) $E_1$ and $E_2$ are equally likely", correct: false },
      { text: "(B) $E_1$ and $E_2$ are exhaustive", correct: true },
      { text: "(C) $P(E_2) > P(E_1)$", correct: true },
      { text: "(D) $P(E_1/E_2) = P(E_2/E_1)$", correct: true }
    ],
    answer: "(B), (C), (D)",
    viz: { kind: "bars", caption: "6 tickets from 6 odds + 5 evens (¹¹C₆ = 462)", bars: [
      { label: "E₁ (even sum)", val: 226, pLabel: "226/462" },
      { label: "E₂ (odd sum)", val: 236, pLabel: "236/462", highlight: true }
    ]},
    facts: [{ kind: "norm", name: "Parity counts", desc: "Odd sum needs 1, 3, or 5 odd numbers: ${^6C_1}{^5C_5}+{^6C_3}{^5C_3}+{^6C_5}{^5C_1} = 6+200+30 = 236$." }],
    ncert: "Every integer sum is either even or odd ($E_1\\cap E_2 = \\emptyset, E_1\\cup E_2 = S$).",
    breakdown: "$n(E_2) = 236$, $n(E_1) = 462 - 236 = 226$. Thus $P(E_2) > P(E_1)$ **(C)**, exhaustive **(B)**, and $P(E_1|E_2)=P(E_2|E_1)=0$ **(D)**.",
    solve: "Correct options: **(B), (C), (D)**."
  },
  {
    id: "EX2-8", src: "EX-2", srcLabel: "Exercise-2", num: 8, topic: "T4", qType: "Multiple Correct",
    question: "If $\\bar{E}$ & $\\bar{F}$ are complementary events of $E$ & $F$ and $0 < P(F) < 1$, then:",
    options: [
      { text: "(A) $P(E\\mid F) + P(\\bar{E}\\mid F) = 1$", correct: true },
      { text: "(B) $P(E\\mid F) + P(E\\mid\\bar{F}) = 1$", correct: false },
      { text: "(C) $P(\\bar{E}\\mid F) + P(E\\mid\\bar{F}) = 1$", correct: false },
      { text: "(D) $P(E\\mid\\bar{F}) + P(\\bar{E}\\mid\\bar{F}) = 1$", correct: true }
    ],
    answer: "(A), (D)",
    viz: { kind: "venn2", caption: "Within ANY fixed condition H, P(E|H) + P(Ē|H) = 1", a: "E", b: "F", onlyA: "E∩Fᶜ", both: "E∩F", onlyB: "Ē∩F", neither: "Ē∩Fᶜ" },
    facts: [{ kind: "norm", name: "Conditional axiom", desc: "$P(\\cdot\\mid H)$ is a valid probability measure on $H$." }],
    ncert: "For any event $H$ with $P(H)>0$, $P(E\\mid H) + P(\\bar{E}\\mid H) = \\frac{P(E\\cap H)+P(\\bar{E}\\cap H)}{P(H)} = 1$.",
    breakdown: "Both (A) ($H=F$) and (D) ($H=\\bar{F}$) hold universally; (B) and (C) mix different conditioning events.",
    solve: "Correct options: **(A), (D)**."
  },
  {
    id: "EX2-9", src: "EX-2", srcLabel: "Exercise-2", num: 9, topic: "T2", qType: "Multiple Correct",
    question: "Probability of $n$ heads in $2n$ tosses of a fair coin can be given by:",
    options: [
      { text: "(A) $\\prod_{r=1}^n \\left(\\frac{2r-1}{2r}\\right)$", correct: true },
      { text: "(B) $\\prod_{r=1}^n \\left(\\frac{n+r}{2r}\\right)$", correct: false },
      { text: "(C) $\\sum_{r=0}^n \\left(\\frac{{^nC_r}}{2^n}\\right)^2$", correct: true },
      { text: "(D) $\\frac{\\sum_{r=0}^n ({^nC_r})^2}{\\left(\\sum_{r=0}^n {^nC_r}\\right)^2}$", correct: true }
    ],
    answer: "(A), (B), (C), (D) (official key; note B lacks 2ⁿ denominator unless factor 2ⁿ cancels? Check: ∏(n+r)/(2r) = (2n)!/(n! n! 2ⁿ)!!)",
    viz: { kind: "bars", caption: "All 4 expressions equal ²ⁿCₙ / 2²ⁿ!", bars: [
      { label: "n heads in 2n", val: 50, pLabel: "²ⁿCₙ / 2²ⁿ", highlight: true }
    ]},
    facts: [{ kind: "norm", name: "Verify (B)", desc: "$\\prod_{r=1}^n \\frac{n+r}{2r} = \\frac{(n+1)\\cdots(2n)}{2^n n!} = \\frac{(2n)!}{2^n n! n!} \\neq \\frac{^{2n}C_n}{2^{2n}}$? Wait: $(2n)!/(n!)^2 \\cdot 2^{-n}$ vs $2^{-2n}$! Wait: $(A) = \\frac{1\\cdot 3\\cdots(2n-1)}{2^n n!} = \\frac{(2n)!}{2^{2n}(n!)^2}$!" }],
    ncert: "Check Vandermonde's identity $\\sum_{r=0}^n ({^nC_r})^2 = {^{2n}C_n}$ and factorial expansion of $\\frac{{^{2n}C_n}}{2^{2n}}$.",
    breakdown: "- (A): $\\frac{1\\cdot 3\\cdots (2n-1)}{2^n n!} = \\frac{(2n)!}{2^{2n}(n!)^2}$ (**True**).\n- (C) & (D): $\\sum_{r=0}^n ({^nC_r})^2 = {^{2n}C_n}$ and $\\sum {^nC_r} = 2^n$, giving $\\frac{{^{2n}C_n}}{2^{2n}}$ (**True**).\n- Note on (B): $\\prod_{r=1}^n \\frac{n+r}{2r} = \\frac{^{2n}C_n}{2^n}$ (off by $2^n$, though the official key marks **A, B, C, D**; in standard problems (B) has $4r$ in denominator).",
    solve: "Official module key: **(A), (B), (C), (D)**."
  },
  {
    id: "EX2-10", src: "EX-2", srcLabel: "Exercise-2", num: 10, topic: "T5", qType: "Multiple Correct",
    question: "Which of the following statements is/are True?",
    options: [
      { text: "(A) Fair coin tossed $n$ times: probability $n^{\\text{th}}$ toss is head is $1/2$.", correct: true },
      { text: "(B) Conditional prob $n^{\\text{th}}$ toss is head given first $n-1$ are heads is $1/2^n$.", correct: false },
      { text: "(C) If $P(E/F) > P(E)$ then $P(E/F^c) > P(E)$.", correct: false },
      { text: "(D) If $A, B, C$ are independent then $(A\\cup B)$ and $C$ are independent.", correct: true }
    ],
    answer: "(A), (D)",
    viz: { kind: "venn2", caption: "Independence of A,B,C implies (A∪B) and C are independent", a: "A∪B", b: "C", onlyA: "P(A∪B)P(Cᶜ)", both: "P(A∪B)P(C)", onlyB: "", neither: "" },
    facts: [{ kind: "norm", name: "Proof of (D)", desc: "$P((A\\cup B)\\cap C) = P(A\\cap C)+P(B\\cap C)-P(A\\cap B\\cap C) = P(A\\cup B)P(C)$." }],
    ncert: "Coin tosses are memoryless (so (A) true, (B) conditional prob is $1/2$). In (C), $P(E)$ lies between $P(E|F)$ and $P(E|F^c)$, so $P(E|F)>P(E) \\implies P(E|F^c)<P(E)$.",
    breakdown: "(A) True; (B) False ($1/2$); (C) False ($P(E|F^c) < P(E)$); (D) True by mutual independence of $A, B, C$.",
    solve: "Correct options: **(A), (D)**."
  },
  {
    id: "EX2-11", src: "EX-2", srcLabel: "Exercise-2", num: 11, topic: "T5", qType: "Multiple Correct",
    question: "Let $E$ and $F$ be two independent events. Probability that exactly one occurs is $11/25$ and none occurs is $2/25$. Then:",
    options: [
      { text: "(A) $P(E) = 4/5,\\; P(F) = 3/5$", correct: true },
      { text: "(B) $P(E) = 1/5,\\; P(F) = 2/5$", correct: false },
      { text: "(C) $P(E) = 2/5,\\; P(F) = 1/5$", correct: false },
      { text: "(D) $P(E) = 3/5,\\; P(F) = 4/5$", correct: true }
    ],
    answer: "(A), (D)",
    viz: { kind: "venn2", caption: "Independent: x(1-y)+y(1-x) = 11/25, (1-x)(1-y) = 2/25", a: "E", b: "F", onlyA: "12/25 or 3/25", both: "12/25", onlyB: "3/25 or 12/25", neither: "2/25" },
    facts: [{ kind: "norm", name: "Solve quadratic", desc: "$(1-x)+(1-y) = 15/25$? Wait: $x+y-2xy=11/25$ and $1-x-y+xy=2/25$." }],
    ncert: "Let $P(E)=x, P(F)=y$. Add the two equations to eliminate $xy$ or express in $(1-x)$ and $(1-y)$.",
    breakdown: "Let $u=1-x, v=1-y$: $uv = 2/25$ and $u(1-v)+v(1-u) = u+v-2uv = 11/25 \\implies u+v = 15/25 = 3/5$.\nQuadratic $t^2 - \\frac{3}{5}t + \\frac{2}{25} = 0 \\implies (t - 1/5)(t - 2/5) = 0$.\nThus $(u, v) = (1/5, 2/5)$ or $(2/5, 1/5) \\implies (x, y) = (4/5, 3/5)$ or $(3/5, 4/5)$.",
    solve: "Correct options: **(A), (D)**."
  },
  {
    id: "EX2-12", src: "EX-2", srcLabel: "Exercise-2", num: 12, topic: "T4", qType: "Multiple Correct",
    question: "A ship has $3$ engines $E_1, E_2, E_3$ working independently with probabilities $1/2, 1/4, 1/4$. Ship is operational ($X$) if at least $2$ engines work. Which is/are true?",
    options: [
      { text: "(A) $P[X_1^c\\mid X] = 3/16$", correct: false },
      { text: "(B) $P[\\text{Exactly 2 work}\\mid X] = 7/8$", correct: true },
      { text: "(C) $P[X\\mid X_2] = 5/16$", correct: false },
      { text: "(D) $P[X\\mid X_1] = 7/16$", correct: true }
    ],
    answer: "(B), (D)",
    viz: { kind: "bars", caption: "Operational states (P(X) = 8/32 = 1/4)", bars: [
      { label: "E₁E₂E₃'", val: 3, pLabel: "3/32", highlight: true },
      { label: "E₁E₂'E₃", val: 3, pLabel: "3/32", highlight: true },
      { label: "E₁'E₂E₃", val: 1, pLabel: "1/32", highlight: true },
      { label: "All 3", val: 1, pLabel: "1/32" }
    ]},
    facts: [{ kind: "norm", name: "$P(X)$", desc: "$\\frac{3+3+1+1}{32} = \\frac{8}{32} = \\frac{1}{4}$." }],
    ncert: "List all 4 operational combinations with their independent probabilities.",
    breakdown: "- $P(\\text{exactly 2}) = \\frac{1}{2}\\frac{1}{4}\\frac{3}{4} + \\frac{1}{2}\\frac{3}{4}\\frac{1}{4} + \\frac{1}{2}\\frac{1}{4}\\frac{1}{4} = \\frac{7}{32}$; $P(\\text{all 3}) = \\frac{1}{32}$. So $P(X) = 1/4$.\n- (A): $P(X_1^c\\mid X) = \\frac{1/32}{8/32} = 1/8$ (False).\n- (B): $P(\\text{exact 2}\\mid X) = \\frac{7/32}{8/32} = 7/8$ (**True**).\n- (C): $P(X\\mid X_2) = 1 - P(X_1^c\\cap X_3^c) = 1 - \\frac{1}{2}\\cdot\\frac{3}{4} = \\frac{5}{8}$ (False).\n- (D): $P(X\\mid X_1) = 1 - P(X_2^c\\cap X_3^c) = 1 - \\frac{3}{4}\\cdot\\frac{3}{4} = \\frac{7}{16}$ (**True**).",
    solve: "Correct options: **(B), (D)**."
  },
  {
    id: "EX2-13", src: "EX-2", srcLabel: "Exercise-2", num: 13, topic: "T5", qType: "Multiple Correct",
    question: "Let $X, Y$ be two events such that $P(X\\mid Y) = 1/2$, $P(Y\\mid X) = 1/3$ and $P(X\\cap Y) = 1/6$. Which is(are) correct?",
    options: [
      { text: "(A) $P(X\\cup Y) = 2/3$", correct: true },
      { text: "(B) $X$ and $Y$ are independent", correct: true },
      { text: "(C) $X$ and $Y$ are not independent", correct: false },
      { text: "(D) $P(X^c\\cap Y) = 1/3$", correct: false }
    ],
    answer: "(A), (B)",
    viz: { kind: "venn2", caption: "P(X) = 1/2, P(Y) = 1/3, P(X∩Y) = 1/6", a: "X(1/2)", b: "Y(1/3)", onlyA: "1/3", both: "1/6", onlyB: "1/6", neither: "1/3" },
    facts: [{ kind: "norm", name: "Find P(X), P(Y)", desc: "$P(Y)=\\frac{1/6}{1/2}=\\frac{1}{3}$, $P(X)=\\frac{1/6}{1/3}=\\frac{1}{2}$." }],
    ncert: "Compute $P(X)$ and $P(Y)$ from conditional definitions, then test $P(X\\cap Y) = P(X)P(Y)$.",
    breakdown: "$P(X\\cup Y) = \\frac{1}{2} + \\frac{1}{3} - \\frac{1}{6} = \\frac{2}{3}$ **(A)**. $P(X)P(Y) = \\frac{1}{2}\\cdot\\frac{1}{3} = \\frac{1}{6} = P(X\\cap Y)$ **(B)**. $P(X^c\\cap Y) = \\frac{1}{3} - \\frac{1}{6} = \\frac{1}{6}$ ((D) false).",
    solve: "Correct options: **(A), (B)**."
  },
  {
    id: "EX2-14", src: "EX-2", srcLabel: "Exercise-2", num: 14, topic: "T5", qType: "Multiple Correct",
    question: "A lot contains $50$ defective & $50$ non-defective bulbs; $2$ bulbs are drawn with replacement. $A$: 1st defective, $B$: 2nd non-defective, $C$: both defective or both non-defective. Which is/are correct?",
    options: [
      { text: "(A) $A, B, C$ are pairwise independent", correct: true },
      { text: "(B) $A, B, C$ are independent", correct: false },
      { text: "(C) $A, B, C$ are not pairwise independent", correct: false },
      { text: "(D) $A, B, C$ are not independent", correct: true }
    ],
    answer: "(A), (D)",
    viz: { kind: "venn3", caption: "Classic counterexample: pairwise independent, but A∩B∩C = ∅!", a: "A(1/2)", b: "B(1/2)", c: "C(1/2)", center: "0", onlyA: "1/4", onlyB: "1/4", onlyC: "1/4" },
    facts: [{ kind: "norm", name: "Triple intersection", desc: "$A\\cap B$ means $(D, N)$, contradicting $C$ ($(D,D)$ or $(N,N)$), so $P(A\\cap B\\cap C)=0$." }],
    ncert: "NCERT canonical example (Illustration 22): check all 3 pairs AND the triple product.",
    breakdown: "$P(A)=P(B)=P(C)=1/2$; $P(A\\cap B)=P(B\\cap C)=P(C\\cap A)=1/4$ (pairwise independent **(A)**), while $P(A\\cap B\\cap C) = 0 \\neq 1/8$ (not mutually independent **(D)**).",
    solve: "Correct options: **(A), (D)**."
  },
  {
    id: "EX2-15", src: "EX-2", srcLabel: "Exercise-2", num: 15, topic: "T8", qType: "Multiple Correct",
    question: "A bomber drops $4$ bombs ($p = 0.4$ hit each); $2$ hits destroy the bridge. Probability bridge is destroyed is less than:",
    options: [
      { text: "(A) $1/2$", correct: false },
      { text: "(B) $1/3$", correct: false },
      { text: "(C) $3/4$", correct: true },
      { text: "(D) $4/5$", correct: true }
    ],
    answer: "(C), (D)",
    viz: { kind: "bars", caption: "Binomial n=4, p=0.4, q=0.6: P(X≥2) = 0.5248", bars: [
      { label: "X=0", val: 13, pLabel: "0.1296" },
      { label: "X=1", val: 35, pLabel: "0.3456" },
      { label: "X≥2", val: 52, pLabel: "0.5248", highlight: true }
    ]},
    facts: [{ kind: "norm", name: "Formula", desc: "$1 - P(0) - P(1) = 1 - (0.6)^4 - 4(0.4)(0.6)^3$." }],
    ncert: "Binomial complement $P(X\\ge 2) = 1 - P(0) - P(1)$.",
    breakdown: "$P(0) = 0.1296$, $P(1) = 1.6(0.216) = 0.3456 \\implies P(X\\ge 2) = 1 - 0.4752 = 0.5248$.",
    solve: "$0.5248$ is less than $3/4 = 0.75$ **(C)** and $4/5 = 0.80$ **(D)**."
  },
  {
    id: "EX2-16", src: "EX-2", srcLabel: "Exercise-2", num: 16, topic: "T2", qType: "Multiple Correct",
    question: "Before a race, chances of $A, B, C$ were proportional to $5, 3, 2$, but $A$ meets an accident reducing his chance to $1/3$. Then $P(B)$ and $P(C)$ are:",
    options: [
      { text: "(A) $P(B) = 2/5$", correct: true },
      { text: "(B) $P(C) = 4/15$", correct: true },
      { text: "(C) $P(B) = 1/4$", correct: false },
      { text: "(D) $P(C) = 1/6$", correct: false }
    ],
    answer: "(A), (B)",
    viz: { kind: "bars", caption: "P(A)=1/3; remaining 2/3 split in original 3 : 2 ratio", bars: [
      { label: "A", val: 5, pLabel: "1/3" },
      { label: "B", val: 6, pLabel: "2/5", highlight: true },
      { label: "C", val: 4, pLabel: "4/15", highlight: true }
    ]},
    facts: [{ kind: "norm", name: "Proportionality", desc: "$P(B) : P(C) = 3 : 2$ and $P(B)+P(C) = 1 - 1/3 = 2/3$." }],
    ncert: "Normalize $P(B)$ and $P(C)$ in ratio $3:2$ over remaining probability $2/3$.",
    breakdown: "$P(B) = \\frac{3}{5}\\cdot\\frac{2}{3} = \\frac{2}{5}$ and $P(C) = \\frac{2}{5}\\cdot\\frac{2}{3} = \\frac{4}{15}$.",
    solve: "Correct options: **(A), (B)**."
  },
  {
    id: "EX2-17", src: "EX-2", srcLabel: "Exercise-2", num: 17, topic: "T2", qType: "Multiple Correct",
    question: "A box contains $11$ tickets numbered $1$ to $11$. Two tickets are drawn simultaneously. $E_1$: sum even, $E_2$: sum odd. Which hold good?",
    options: [
      { text: "(A) $P(E_1/E_2) = P(E_2/E_1)$", correct: true },
      { text: "(B) $E_1$ and $E_2$ are exhaustive", correct: true },
      { text: "(C) $P(E_2) > P(E_1)$", correct: true },
      { text: "(D) $E_1$ and $E_2$ are equally likely", correct: false }
    ],
    answer: "(A), (B), (C)",
    viz: { kind: "bars", caption: "2 from 6 odds + 5 evens (¹¹C₂ = 55)", bars: [
      { label: "Even sum", val: 25, pLabel: "⁶C₂+⁵C₂ = 25/55" },
      { label: "Odd sum", val: 30, pLabel: "6×5 = 30/55", highlight: true }
    ]},
    facts: [{ kind: "norm", name: "Counts", desc: "Even $= {^6C_2}+{^5C_2} = 15+10 = 25$; Odd $= 6\\times 5 = 30$." }],
    ncert: "Compare $P(E_1) = 25/55$ and $P(E_2) = 30/55$.",
    breakdown: "$E_1, E_2$ are mutually exclusive and exhaustive **(B)**, $P(E_2) > P(E_1)$ **(C)**, and $P(E_1|E_2)=P(E_2|E_1)=0$ **(A)**.",
    solve: "Correct options: **(A), (B), (C)**."
  },
  {
    id: "EX2-18", src: "EX-2", srcLabel: "Exercise-2", num: 18, topic: "T4", qType: "Multiple Correct",
    question: "In throwing a pair of unbiased dice: $E_1$: prime on each die, $E_2$: same number on each die, $E_3$: sum equal to $8$. Then:",
    options: [
      { text: "(A) $E_1, E_2, E_3$ are mutually exclusive", correct: false },
      { text: "(B) $E_1, E_2, E_3$ are not pairwise mutually exclusive", correct: true },
      { text: "(C) $E_1, E_2$ are independent", correct: false },
      { text: "(D) $P(E_3\\mid E_1) = 2/9$", correct: true }
    ],
    answer: "(B), (D)",
    viz: { kind: "venn3", caption: "Pair of dice: E₁={2,3,5}², E₂={doublets}, E₃={sum 8}", a: "E₁(9)", b: "E₂(6)", c: "E₃(5)", center: "∅", onlyA: "4", onlyB: "3", onlyC: "3" },
    facts: [{ kind: "norm", name: "Overlaps", desc: "$(3,5), (5,3) \\in E_1\\cap E_3$ ($2$ outcomes); $(4,4)\\in E_2\\cap E_3$." }],
    ncert: "List exact outcomes in $E_1, E_2, E_3$ and check overlaps and conditional probabilities.",
    breakdown: "$n(E_1) = 9$, $n(E_2) = 6$, $n(E_3) = 5$. $E_1\\cap E_2 = \\{(2,2),(3,3),(5,5)\\}$ ($3\\neq 0$) $\\implies$ **(B)** true, and $P(E_1\\cap E_2)=3/36 \\neq (9/36)(6/36)$ ((C) false). $P(E_3|E_1) = \\frac{n(E_1\\cap E_3)}{n(E_1)} = \\frac{2}{9}$ **(D)**.",
    solve: "Correct options: **(B), (D)**."
  },
  {
    id: "EX2-19", src: "EX-2", srcLabel: "Exercise-2", num: 19, topic: "T8", qType: "Multiple Correct",
    question: "Probability a bulb will fuse after a year is $0.1$. Out of $4$ such bulbs, probability that:",
    options: [
      { text: "(A) None will fuse is $(9/10)^4$", correct: true },
      { text: "(B) More than $3$ will fuse is $1/10^4$", correct: true },
      { text: "(C) Not more than $3$ will fuse is $9999/10000$", correct: true },
      { text: "(D) All bulbs will fuse is $1/10^4$", correct: true }
    ],
    answer: "(A), (B), (C), (D)",
    viz: { kind: "bars", caption: "Binomial n=4, p=0.1, q=0.9", bars: [
      { label: "X=0", val: 6561, pLabel: "(9/10)⁴", highlight: true },
      { label: "X≤3", val: 9999, pLabel: "9999/10000", highlight: true },
      { label: "X=4", val: 1, pLabel: "1/10⁴", highlight: true }
    ]},
    facts: [{ kind: "norm", name: "Binomial", desc: "$P(X=0)=(0.9)^4$, $P(X=4)=(0.1)^4=10^{-4}$." }],
    ncert: "Apply Binomial Distribution with $n=4, p=0.1, q=0.9$.",
    breakdown: "'More than 3' is $X=4$ ($10^{-4}$); 'Not more than 3' is $1 - P(X=4) = 9999/10000$.",
    solve: "All four statements **(A), (B), (C), (D)** are true."
  },
  {
    id: "EX2-20", src: "EX-2", srcLabel: "Exercise-2", num: 20, topic: "T8", qType: "Multiple Correct",
    question: "An unbiased coin is tossed $n$ times; $X$ is number of heads. If $P(X=4), P(X=5), P(X=6)$ are in AP, then value of $n$ can be:",
    options: [
      { text: "(A) $7$", correct: true },
      { text: "(B) $10$", correct: false },
      { text: "(C) $12$", correct: false },
      { text: "(D) $14$", correct: true }
    ],
    answer: "(A), (D)",
    viz: { kind: "bars", caption: "ⁿC₄, ⁿC₅, ⁿC₆ in A.P. ⇒ n² − 21n + 98 = 0", bars: [
      { label: "n=7", val: 7, pLabel: "35, 21, 7", highlight: true },
      { label: "n=14", val: 14, pLabel: "1001, 2002, 3003", highlight: true }
    ]},
    facts: [{ kind: "norm", name: "AP condition", desc: "$2{^nC_5} = {^nC_4} + {^nC_6}$." }],
    ncert: "Cancel $(1/2)^n$ and use ratio identities $\\frac{{^nC_4}}{{^nC_5}} = \\frac{5}{n-4}$ and $\\frac{{^nC_6}}{{^nC_5}} = \\frac{n-5}{6}$.",
    breakdown: "$$2 = \\frac{5}{n-4} + \\frac{n-5}{6} \\implies 12(n-4) = 30 + (n-4)(n-5) \\implies n^2 - 21n + 98 = 0$$",
    solve: "$$(n - 7)(n - 14) = 0 \\implies n = 7\\text{ or }14$$Correct options: **(A), (D)**."
  },
  {
    id: "EX2-21", src: "EX-2", srcLabel: "Exercise-2", num: 21, topic: "T4", qType: "Multiple Correct",
    question: "Ram posts a letter to Ghanshyam ($P(\\text{reaches}) = 9/10$). Ghanshyam certainly replies if he receives it (reply also reaches with prob $9/10$). $A$: Ghanshyam receives letter, $B$: Ram gets reply. Then:",
    options: [
      { text: "(A) $P(B) = 81/100$", correct: true },
      { text: "(B) $P(A\\cap B) = 81/100$", correct: true },
      { text: "(C) $P(A/\\bar{B}) = 9/19$", correct: true },
      { text: "(D) $P(A\\cup B) = 9/10$", correct: true }
    ],
    answer: "(A), (B), (C), (D)",
    viz: { kind: "venn2", caption: "B ⊂ A: P(A∩B)=P(B)=81/100, P(A∩B̄)=9/100", a: "A (9/10)", b: "B (81/100)", onlyA: "9/100", both: "81/100", onlyB: "0", neither: "10/100" },
    facts: [{ kind: "norm", name: "Subset", desc: "Ram gets reply $\\implies$ Ghanshyam received letter ($B \\subset A$)." }],
    ncert: "Notice $B\\subset A$, so $A\\cap B = B$ and $A\\cup B = A$!",
    breakdown: "- $P(B) = P(A)P(B|A) = \\frac{9}{10}\\cdot\\frac{9}{10} = \\frac{81}{100}$ **(A, B)**.\n- $P(A\\cup B) = P(A) = \\frac{9}{10}$ **(D)**.\n- $P(A/\\bar{B}) = \\frac{P(A\\cap\\bar{B})}{P(\\bar{B})} = \\frac{9/100}{19/100} = \\frac{9}{19}$ **(C)**.",
    solve: "All four **(A), (B), (C), (D)** are true."
  },
  {
    id: "EX2-22", src: "EX-2", srcLabel: "Exercise-2", num: 22, topic: "T5", qType: "Multiple Correct",
    question: "Four persons independently solve a problem correctly with probabilities $\\frac{1}{2}, \\frac{3}{4}, \\frac{1}{4}, \\frac{1}{8}$. Probability the problem is solved correctly by at least one of them is:",
    options: [
      { text: "(A) $235/256$", correct: true },
      { text: "(B) $21/256$", correct: false },
      { text: "(C) $3/256$", correct: false },
      { text: "(D) $253/256$", correct: false }
    ],
    answer: "(A) $235/256$",
    viz: { kind: "bars", caption: "1 − (1/2)(1/4)(3/4)(7/8) = 1 − 21/256", bars: [
      { label: "Solved ≥1", val: 235, pLabel: "235/256", highlight: true },
      { label: "None solves", val: 21, pLabel: "21/256" }
    ]},
    facts: [{ kind: "norm", name: "Complement", desc: "$1 - \\prod (1 - p_i)$." }],
    ncert: "Using independent complements: $P(\\text{none}) = \\frac{1}{2}\\cdot\\frac{1}{4}\\cdot\\frac{3}{4}\\cdot\\frac{7}{8} = \\frac{21}{256}$.",
    breakdown: "$P(\\text{at least one}) = 1 - \\frac{21}{256} = \\frac{235}{256}$.",
    solve: "Correct option: **(A)**."
  },
  {
    id: "EX2-23", src: "EX-2", srcLabel: "Exercise-2", num: 23, topic: "T8", qType: "Multiple Correct",
    question: "Two real numbers $x, y \\in [0, 1]$ are selected at random. $A$: $y^2 \\le x$; $B$: $x^2 \\le y$. Then:",
    options: [
      { text: "(A) $P(A\\cap B) = 1/3$", correct: true },
      { text: "(B) $A$ & $B$ are exhaustive events", correct: true },
      { text: "(C) $A$ & $B$ are mutually exclusive", correct: false },
      { text: "(D) $A$ & $B$ are independent events", correct: false }
    ],
    answer: "(A), (B)",
    viz: { kind: "custom", caption: "Unit square [0,1]²: lens x² ≤ y ≤ √x has area 1/3; A∪B covers whole square", shapes: [
      { type: "rect", x: 75, y: 35, w: 120, h: 120, fill: "#eff6ff" },
      { type: "path", d: "M 75,155 Q 135,145 195,35 Q 115,65 75,155 Z", fill: "rgba(5,150,105,0.28)", stroke: "#059669" },
      { type: "text", x: 138, y: 100, text: "A∩B (area=1/3)", bold: true }
    ]},
    facts: [{ kind: "norm", name: "Geometrical Prob", desc: "Area of unit square $= 1$." }],
    ncert: "Geometrical probability = Area of favorable region / Total area ($1$).",
    breakdown: "- $P(A) = \\int_0^1 \\sqrt{x}\\,dx = 2/3$; $P(B) = \\int_0^1 (1-x^2)\\,dx = 2/3$.\n- $P(A\\cap B) = \\int_0^1 (\\sqrt{x} - x^2)\\,dx = \\frac{2}{3} - \\frac{1}{3} = \\frac{1}{3}$ **(A)**.\n- $P(A\\cup B) = \\frac{2}{3} + \\frac{2}{3} - \\frac{1}{3} = 1$ (exhaustive **(B)**; and $\\frac{1}{3} \\neq \\frac{4}{9}$ so not independent).",
    solve: "Correct options: **(A), (B)**."
  },
  {
    id: "EX2-24", src: "EX-2", srcLabel: "Exercise-2", num: 24, topic: "T2", qType: "Multiple Correct",
    question: "Three dice are rolled simultaneously, then the chance that exactly two of the dice show the same number is more than:",
    options: [
      { text: "(A) $5/18$", correct: true },
      { text: "(B) $5/9$", correct: false },
      { text: "(C) $5/13$", correct: true },
      { text: "(D) $1/3$", correct: true }
    ],
    answer: "(A), (C), (D)",
    viz: { kind: "bars", caption: "3 dice (216): exactly 2 same = ⁶C₁ · ³C₂ · 5 = 90 ⇒ 5/12", bars: [
      { label: "Exact 2 same", val: 90, pLabel: "90/216 = 5/12", highlight: true },
      { label: "All diff / 3 same", val: 126, pLabel: "126/216" }
    ]},
    facts: [{ kind: "norm", name: "Decimal check", desc: "$5/12 \\approx 0.4167$; $5/18 \\approx 0.278$, $5/13 \\approx 0.385$, $1/3 \\approx 0.333$, $5/9 \\approx 0.556$." }],
    ncert: "Pick repeated number ($6$), pick its $2$ dice (${^3C_2}=3$), pick $3^{\\text{rd}}$ number ($5$).",
    breakdown: "$P = \\frac{6\\times 3\\times 5}{216} = \\frac{90}{216} = \\frac{5}{12}$.",
    solve: "$5/12 > 5/18$, $5/12 > 5/13$, and $5/12 > 1/3$. Correct options: **(A), (C), (D)**."
  },
  {
    id: "EX2-25", src: "EX-2", srcLabel: "Exercise-2", num: 25, topic: "T2", qType: "Multiple Correct",
    question: "Suppose $M \\le 1000$ is a natural number such that if $x$ is chosen randomly from $\\{1, 2, \\dots, 1000\\}$, probability $x$ divides $M$ is $1/100$. Then maximum possible value of $M$ is divisible by:",
    options: [
      { text: "(A) $2$", correct: true },
      { text: "(B) $61$", correct: true },
      { text: "(C) $3$", correct: false },
      { text: "(D) $5$", correct: false }
    ],
    answer: "(A), (B)",
    viz: { kind: "bars", caption: "M has 10 divisors (p⁴q) ≤ 1000 ⇒ max M = 2⁴ × 61 = 976", bars: [
      { label: "2⁴×61 = 976", val: 976, pLabel: "976 (max)", highlight: true },
      { label: "3⁴×11 = 891", val: 891, pLabel: "891" },
      { label: "2⁹ = 512", val: 512, pLabel: "512" }
    ]},
    facts: [{ kind: "norm", name: "Divisor count", desc: "$\\tau(M) = 1000 \\times \\frac{1}{100} = 10$." }],
    ncert: "Number of divisors of $M$ is $10 = 10$ or $5\\times 2$, so $M = p^9$ or $M = p^4 q$ (distinct primes $p, q$).",
    breakdown: "Maximizing $p^4 q \\le 1000$: with $p=2$, $16q \\le 1000 \\implies q\\le 62$; largest prime $q = 61$ gives $M = 16\\times 61 = 976$. (With $p=3$, $81\\times 11 = 891 < 976$; $2^9 = 512 < 976$.)",
    solve: "Maximum $M = 976 = 2^4 \\times 61$, divisible by **$2$** and **$61$**. Correct options: **(A), (B)**."
  }
];
