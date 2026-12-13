window.EX_O1_PART1 = [
  {
    id: "O-I-1",
    ex: "O-I",
    exLabel: "Exercise O-I",
    num: 1,
    topic: "A",
    qType: "Single Correct",
    question: "A system consists of two masses connected by a massless rod lies along x-axis. $m_1 = 0.4\\text{ kg}$ is at $x_1 = 2\\text{ m}$ and $m_2 = 0.6\\text{ kg}$ is at $x_2 = 7\\text{ m}$. The distance of centre of mass from $O$ is:",
    options: [
      { text: "(A) $2\\text{ m}$", correct: false },
      { text: "(B) $3\\text{ m}$", correct: false },
      { text: "(C) $5\\text{ m}$", correct: true },
      { text: "(D) $7\\text{ m}$", correct: false }
    ],
    answer: "(C) $5\\text{ m}$",
    fbd: {
      caption: "Two masses on massless rod along x-axis",
      shapes: [
        { type: "rod", x1: 35, y1: 105, x2: 265, y2: 105, width: 3 },
        { type: "circle", cx: 40, cy: 105, r: 5, fill: "#0f172a", label: "" },
        { type: "text", x: 40, y: 125, text: "O (x=0)", bold: true },
        { type: "circle", cx: 100, cy: 105, r: 12, label: "m₁" },
        { type: "circle", cx: 235, cy: 105, r: 15, label: "m₂" },
        { type: "com", cx: 181, cy: 105, label: "COM (5m)" }
      ],
      vectors: [
        { kind: "grav", x1: 100, y1: 117, x2: 100, y2: 156, label: "m₁g" },
        { kind: "norm", x1: 100, y1: 93, x2: 100, y2: 56, label: "N₁" },
        { kind: "grav", x1: 235, y1: 120, x2: 235, y2: 162, label: "m₂g" },
        { kind: "norm", x1: 235, y1: 90, x2: 235, y2: 50, label: "N₂" },
        { kind: "tens", x1: 112, y1: 105, x2: 142, y2: 105, label: "T_rod", ly: 96 },
        { kind: "tens", x1: 220, y1: 105, x2: 192, y2: 105, label: "T_rod", ly: 96, anchor: "end" }
      ]
    },
    forces: [
      { kind: "grav", name: "$m_1 g, m_2 g$", desc: "Downward weights along $-y$." },
      { kind: "norm", name: "$N_1, N_2$", desc: "Upward support forces along $+y$." },
      { kind: "tens", name: "$T_{\\text{rod}}$", desc: "Internal rod forces along $\\pm x$ keeping separation fixed ($\\sum F_{\\text{int},x}=0$)." }
    ],
    ncert: "By NCERT Class 11 (System of Particles), the position of centre of mass of two discrete particles is $x_{\\text{com}} = \\frac{m_1 x_1 + m_2 x_2}{m_1 + m_2}$.",
    xComp: "Along $x$-axis, coordinates are $x_1 = 2\\text{ m}$ and $x_2 = 7\\text{ m}$:\n$$x_{\\text{com}} = \\frac{m_1 x_1 + m_2 x_2}{m_1 + m_2} = \\frac{0.4(2) + 0.6(7)}{0.4 + 0.6}$$",
    yComp: "Both masses lie on the $x$-axis ($y_1 = y_2 = 0$), so $y_{\\text{com}} = 0$. Vertically $\\sum F_y = (N_1 + N_2) - (m_1+m_2)g = 0$.",
    solve: "$$x_{\\text{com}} = \\frac{0.8 + 4.2}{1.0} = \\frac{5.0}{1.0} = 5\\text{ m}$$Distance from $O$ is $5\\text{ m}$. Correct option: **(C)**."
  },
  {
    id: "O-I-2",
    ex: "O-I",
    exLabel: "Exercise O-I",
    num: 2,
    topic: "A",
    qType: "Single Correct",
    question: "Two point masses $36\\text{ g}$ and $72\\text{ g}$ are located at coordinates $(2\\text{ cm}, 0)$ and $(5\\text{ cm}, 0)$. The coordinate of centre of mass will be at:",
    options: [
      { text: "(A) $(4, 0)$", correct: true },
      { text: "(B) $(4.5, 0)$", correct: false },
      { text: "(C) $(3.5, 0)$", correct: false },
      { text: "(D) $(3, 0)$", correct: false }
    ],
    answer: "(A) $(4, 0)$",
    fbd: {
      caption: "Point masses 36 g and 72 g on x-axis",
      shapes: [
        { type: "line", x1: 30, y1: 110, x2: 270, y2: 110, color: "#64748b", width: 1.6 },
        { type: "circle", cx: 100, cy: 110, r: 12, label: "36g" },
        { type: "circle", cx: 220, cy: 110, r: 16, label: "72g" },
        { type: "com", cx: 180, cy: 110, label: "COM (4,0)" }
      ],
      vectors: [
        { kind: "grav", x1: 100, y1: 122, x2: 100, y2: 160, label: "m₁g" },
        { kind: "grav", x1: 220, y1: 126, x2: 220, y2: 170, label: "m₂g" },
        { kind: "norm", x1: 100, y1: 98, x2: 100, y2: 62, label: "N₁" },
        { kind: "norm", x1: 220, y1: 94, x2: 220, y2: 52, label: "N₂" }
      ]
    },
    forces: [
      { kind: "grav", name: "$m_1 g, m_2 g$", desc: "Weights of $36\\text{ g}$ and $72\\text{ g}$ along $-y$." },
      { kind: "norm", name: "$N_1, N_2$", desc: "Static support reactions along $+y$." }
    ],
    ncert: "Using NCERT formula $\\vec{r}_{\\text{com}} = \\frac{m_1\\vec{r}_1 + m_2\\vec{r}_2}{m_1 + m_2}$ in Cartesian $(x, y)$ components.",
    xComp: "$$x_{\\text{com}} = \\frac{m_1 x_1 + m_2 x_2}{m_1 + m_2} = \\frac{36(2) + 72(5)}{36 + 72} = \\frac{1(2) + 2(5)}{1 + 2}$$",
    yComp: "Since $y_1 = 0$ and $y_2 = 0$, $y_{\\text{com}} = \\frac{36(0) + 72(0)}{108} = 0$.",
    solve: "$$x_{\\text{com}} = \\frac{2 + 10}{3} = 4\\text{ cm}, \\quad y_{\\text{com}} = 0\\text{ cm}$$Coordinate of COM is $(4, 0)$. Correct option: **(A)**."
  },
  {
    id: "O-I-3",
    ex: "O-I",
    exLabel: "Exercise O-I",
    num: 3,
    topic: "A",
    qType: "Single Correct",
    question: "Find position vector of mass center of a system of three particles of masses $1\\text{ kg}$, $2\\text{ kg}$ and $3\\text{ kg}$ located at position vectors $\\vec{r}_1 = (4\\hat{i} + 2\\hat{j} - 3\\hat{k})\\text{ m}$, $\\vec{r}_2 = (\\hat{i} - 4\\hat{j} + 2\\hat{k})\\text{ m}$ and $\\vec{r}_3 = (2\\hat{i} - 2\\hat{j} + \\hat{k})\\text{ m}$ respectively.",
    options: [
      { text: "(A) $2\\hat{i} - 2\\hat{j} + \\frac{2}{3}\\hat{k}$", correct: true },
      { text: "(B) $\\hat{i} - \\hat{j} + \\frac{2}{3}\\hat{k}$", correct: false },
      { text: "(C) $2\\hat{i} + 2\\hat{j} - \\frac{2}{3}\\hat{k}$", correct: false },
      { text: "(D) $4\\hat{i} - 4\\hat{j} + \\frac{4}{3}\\hat{k}$", correct: false }
    ],
    answer: "(A) $2\\hat{i} - 2\\hat{j} + \\frac{2}{3}\\hat{k}$",
    fbd: {
      caption: "3D position vectors relative to origin O",
      shapes: [
        { type: "circle", cx: 80, cy: 65, r: 10, label: "1kg" },
        { type: "circle", cx: 215, cy: 130, r: 12, label: "2kg" },
        { type: "circle", cx: 235, cy: 70, r: 14, label: "3kg" },
        { type: "com", cx: 185, cy: 90, label: "COM" },
        { type: "text", x: 45, y: 168, text: "O(0,0,0)", bold: true }
      ],
      vectors: [
        { kind: "ext", x1: 45, y1: 155, x2: 76, y2: 75, label: "r₁" },
        { kind: "ext", x1: 45, y1: 155, x2: 203, y2: 132, label: "r₂" },
        { kind: "ext", x1: 45, y1: 155, x2: 222, y2: 77, label: "r₃" },
        { kind: "grav", x1: 80, y1: 75, x2: 80, y2: 108, label: "m₁g" },
        { kind: "grav", x1: 215, y1: 142, x2: 215, y2: 175, label: "m₂g" },
        { kind: "grav", x1: 235, y1: 84, x2: 235, y2: 122, label: "m₃g" }
      ]
    },
    forces: [
      { kind: "grav", name: "$m_1 g, m_2 g, m_3 g$", desc: "Downward gravitational forces on the three masses." },
      { kind: "ext", name: "$\\vec{r}_1, \\vec{r}_2, \\vec{r}_3$", desc: "3D position vectors measured from origin $O$." }
    ],
    ncert: "By NCERT definition for $N$ particles: $\\vec{r}_{\\text{com}} = \\frac{\\sum m_i \\vec{r}_i}{\\sum m_i}$, computed independently along $x, y, z$.",
    xComp: "$$x_{\\text{com}} = \\frac{1(4) + 2(1) + 3(2)}{1 + 2 + 3} = \\frac{4 + 2 + 6}{6} = \\frac{12}{6} = 2\\text{ m}$$",
    yComp: "$$y_{\\text{com}} = \\frac{1(2) + 2(-4) + 3(-2)}{6} = \\frac{2 - 8 - 6}{6} = -2\\text{ m}$$And along $z$: $z_{\\text{com}} = \\frac{1(-3) + 2(2) + 3(1)}{6} = \\frac{4}{6} = \\frac{2}{3}\\text{ m}$.",
    solve: "Combining the $\\hat{i}, \\hat{j}, \\hat{k}$ components:$$\\vec{r}_{\\text{com}} = \\left(2\\hat{i} - 2\\hat{j} + \\frac{2}{3}\\hat{k}\\right)\\text{ m}$$Correct option: **(A)**."
  },
  {
    id: "O-I-4",
    ex: "O-I",
    exLabel: "Exercise O-I",
    num: 4,
    topic: "A",
    qType: "Single Correct",
    question: "A thick straight wire of length $\\pi\\text{ m}$ is fixed at its midpoint and then bent in the form of a circle. The shift in its centre of mass is:",
    options: [
      { text: "(A) $\\pi\\text{ m}$", correct: false },
      { text: "(B) $0.5\\text{ m}$", correct: true },
      { text: "(C) $2\\text{ m}$", correct: false },
      { text: "(D) $\\frac{\\pi}{2}\\text{ m}$", correct: false }
    ],
    answer: "(B) $0.5\\text{ m}$",
    fbd: {
      caption: "Midpoint fixed at origin; wire bent into circle of radius R",
      shapes: [
        { type: "rod", x1: 60, y1: 135, x2: 240, y2: 135, width: 4, label: "Straight wire (L = π)" },
        { type: "circle", cx: 150, cy: 90, r: 45, fill: "none", dashed: true },
        { type: "circle", cx: 150, cy: 135, r: 4, fill: "#be185d", label: "" },
        { type: "com", cx: 150, cy: 135, dx: 8, dy: 14, label: "COM₁ (midpoint)" },
        { type: "com", cx: 150, cy: 90, label: "COM₂ (center)" }
      ],
      vectors: [
        { kind: "ext", x1: 150, y1: 132, x2: 150, y2: 96, label: "Δy = R", lx: 156, ly: 116 },
        { kind: "grav", x1: 150, y1: 142, x2: 150, y2: 178, label: "Mg" },
        { kind: "norm", x1: 150, y1: 135, x2: 120, y2: 135, label: "R_pivot", ly: 150, anchor: "end" }
      ]
    },
    forces: [
      { kind: "grav", name: "$Mg$", desc: "Total weight acting through instantaneous COM." },
      { kind: "norm", name: "$R_{\\text{pivot}}$", desc: "Constraint force at fixed midpoint; internal bending forces reshape the wire." }
    ],
    ncert: "By NCERT symmetry of uniform continuous bodies: COM of a straight uniform wire is at its midpoint; COM of a uniform circular ring is at its geometric centre.",
    xComp: "Taking the fixed midpoint as $(0, 0)$ and the straight wire along the $x$-axis, by left-right symmetry $x_{\\text{com},i} = 0$ and $x_{\\text{com},f} = 0$, so $\\Delta x_{\\text{com}} = 0$.",
    yComp: "When bent into a circle tangent to the $x$-axis at $(0,0)$, the circle circumference is $2\\pi R = \\pi \\Rightarrow R = 0.5\\text{ m}$. The new COM lies at the circle's centre $(0, R)$.",
    solve: "$$\\text{Shift } \\Delta y_{\\text{com}} = R - 0 = 0.5\\text{ m}$$Correct option: **(B)**."
  },
  {
    id: "O-I-5",
    ex: "O-I",
    exLabel: "Exercise O-I",
    num: 5,
    topic: "A",
    qType: "Single Correct",
    question: "Centre of mass of two thin uniform rods of same length $L$ but made up of different materials & kept as shown (one along $+y$ from $0$ to $L$, one along $+x$ from $0$ to $L$), can be, if the meeting point is the origin of co-ordinates:",
    options: [
      { text: "(A) $(L/2, L/2)$", correct: false },
      { text: "(B) $(2L/3, L/2)$", correct: false },
      { text: "(C) $(L/3, L/3)$", correct: false },
      { text: "(D) $(L/3, L/6)$", correct: true }
    ],
    answer: "(D) $(L/3, L/6)$",
    fbd: {
      caption: "Two uniform rods of masses m₁ (along +y) and m₂ (along +x)",
      shapes: [
        { type: "block", x: 76, y: 40, w: 12, h: 110, fill: "#cbd5e1", label: "" },
        { type: "block", x: 88, y: 138, w: 115, h: 12, fill: "#e2e8f0", label: "" },
        { type: "com", cx: 82, cy: 95, dx: -52, dy: 0, label: "m₁(0,L/2)" },
        { type: "com", cx: 145, cy: 144, dx: -15, dy: 18, label: "m₂(L/2,0)" },
        { type: "com", cx: 124, cy: 127, label: "COM" }
      ],
      vectors: [
        { kind: "grav", x1: 82, y1: 95, x2: 82, y2: 128, label: "m₁g" },
        { kind: "grav", x1: 145, y1: 144, x2: 145, y2: 178, label: "m₂g" },
        { kind: "norm", x1: 145, y1: 138, x2: 145, y2: 105, label: "N" }
      ]
    },
    forces: [
      { kind: "grav", name: "$m_1 g, m_2 g$", desc: "Weights at midpoints $(0, L/2)$ and $(L/2, 0)$." },
      { kind: "norm", name: "$N$", desc: "Support reactions keeping the L-frame in equilibrium." }
    ],
    ncert: "Each uniform rod of length $L$ can be replaced by a point mass at its midpoint: $m_1$ at $(0, L/2)$ and $m_2$ at $(L/2, 0)$ with $m_1, m_2 > 0$.",
    xComp: "$$x_{\\text{com}} = \\frac{m_1(0) + m_2(L/2)}{m_1 + m_2} = \\frac{m_2}{m_1 + m_2}\\frac{L}{2}$$",
    yComp: "$$y_{\\text{com}} = \\frac{m_1(L/2) + m_2(0)}{m_1 + m_2} = \\frac{m_1}{m_1 + m_2}\\frac{L}{2}$$",
    solve: "Adding $x_{\\text{com}}$ and $y_{\\text{com}}$ eliminates $m_1$ and $m_2$:$$x_{\\text{com}} + y_{\\text{com}} = \\frac{m_1 + m_2}{m_1 + m_2}\\frac{L}{2} = \\frac{L}{2}$$Checking options: only $(L/3, L/6)$ gives $\\frac{L}{3} + \\frac{L}{6} = \\frac{L}{2}$ (which corresponds to $m_2 = 2m_1$). Correct option: **(D)**."
  },
  {
    id: "O-I-6",
    ex: "O-I",
    exLabel: "Exercise O-I",
    num: 6,
    topic: "A",
    qType: "Single Correct",
    question: "An infinite number of bricks are placed one over the other as shown in the figure. Each succeeding brick having half the length and breadth of its preceding brick and the mass of each succeeding brick being $1/4^{\\text{th}}$ of the preceding one. Taking $O$ (right edge) as the origin, the $x$-coordinate of centre of mass of the system of bricks is:",
    options: [
      { text: "(A) $-\\frac{a}{7}$", correct: false },
      { text: "(B) $\\frac{3a}{7}$", correct: false },
      { text: "(C) $-\\frac{3a}{7}$", correct: true },
      { text: "(D) $-\\frac{2a}{7}$", correct: false }
    ],
    answer: "(C) $-\\frac{3a}{7}$",
    fbd: {
      caption: "Infinite stacked bricks aligned at right edge O (x = 0)",
      shapes: [
        { type: "ground", x1: 20, x2: 270, y: 155, label: "Support surface" },
        { type: "block", x: 60, y: 125, w: 180, h: 30, fill: "#cbd5e1", label: "M, len a" },
        { type: "block", x: 150, y: 103, w: 90, h: 22, fill: "#e2e8f0", label: "M/4, a/2" },
        { type: "block", x: 195, y: 87, w: 45, h: 16, fill: "#f1f5f9", label: "M/16" },
        { type: "text", x: 247, y: 145, text: "O (x=0)", bold: true }
      ],
      vectors: [
        { kind: "grav", x1: 150, y1: 140, x2: 150, y2: 175, label: "Mg" },
        { kind: "grav", x1: 195, y1: 114, x2: 195, y2: 138, label: "Mg/4" },
        { kind: "norm", x1: 160, y1: 155, x2: 160, y2: 185, label: "N_floor", ly: 188 }
      ]
    },
    forces: [
      { kind: "grav", name: "$M g / 4^n$", desc: "Weights of each brick along $-y$." },
      { kind: "norm", name: "$N_{\\text{floor}}$", desc: "Total upward normal force $\\sum N = \\frac{4}{3}Mg$ along $+y$." }
    ],
    ncert: "Each uniform rectangular brick has its COM at its midpoint. Using infinite geometric series in $x_{\\text{com}} = \\frac{\\sum m_i x_i}{\\sum m_i}$.",
    xComp: "For brick $n$ ($n=0,1,2,\\dots$), mass $m_n = \\frac{M}{4^n}$, length $L_n = \\frac{a}{2^n}$, and its right edge is at $x=0$, so its midpoint is $x_n = -\\frac{a}{2^{n+1}}$:$$x_{\\text{com}} = \\frac{\\sum_{n=0}^{\\infty} \\left(\\frac{M}{4^n}\\right)\\left(-\\frac{a}{2^{n+1}}\\right)}{\\sum_{n=0}^{\\infty} \\frac{M}{4^n}} = \\frac{-\\frac{a}{2}\\sum_{n=0}^{\\infty}\\left(\\frac{1}{8}\\right)^n}{\\sum_{n=0}^{\\infty}\\left(\\frac{1}{4}\\right)^n}$$",
    yComp: "Bricks are stacked upward in $+y$, while $x_{\\text{com}}$ depends only on horizontal coordinates $x_n$. Vertically $\\sum F_y = N_{\\text{floor}} - M_{\\text{total}}g = 0$.",
    solve: "Summing the geometric progressions ($\\sum r^n = \\frac{1}{1-r}$):$$x_{\\text{com}} = \\frac{-\\frac{a}{2} \\cdot \\frac{1}{1 - 1/8}}{\\frac{1}{1 - 1/4}} = \\frac{-\\frac{a}{2} \\cdot \\frac{8}{7}}{\\frac{4}{3}} = -\\frac{4a/7}{4/3} = -\\frac{3a}{7}$$Correct option: **(C)**."
  },
  {
    id: "O-I-7",
    ex: "O-I",
    exLabel: "Exercise O-I",
    num: 7,
    topic: "A",
    qType: "Single Correct",
    question: "Find the position of centre of mass of the uniform planar section shown in figure (a $2a \\times 2a$ square in the first quadrant with the top-right $a \\times a$ square removed) with respect to the origin $(O)$:",
    options: [
      { text: "(A) $(5a/6, 5a/6)$", correct: true },
      { text: "(B) $(5a/3, 5a/3)$", correct: false },
      { text: "(C) $(3a/4, 3a/4)$", correct: false },
      { text: "(D) $(5a/4, 5a/4)$", correct: false }
    ],
    answer: "(A) $(5a/6, 5a/6)$",
    fbd: {
      caption: "L-shaped lamina = full 2a×2a square minus a×a corner",
      shapes: [
        { type: "polygon", points: "80,160 200,160 200,100 140,100 140,40 80,40", fill: "#dbeafe", label: "" },
        { type: "block", x: 140, y: 40, w: 60, h: 60, fill: "#ffffff", dashed: true, label: "Removed" },
        { type: "com", cx: 130, cy: 110, label: "COM (5a/6,5a/6)" },
        { type: "text", x: 68, y: 168, text: "O(0,0)", bold: true }
      ],
      vectors: [
        { kind: "grav", x1: 130, y1: 110, x2: 130, y2: 152, label: "Mg" },
        { kind: "norm", x1: 130, y1: 160, x2: 130, y2: 126, label: "N" }
      ]
    },
    forces: [
      { kind: "grav", name: "$Mg$", desc: "Weight of remaining L-shaped plate ($M = 3m$) acting through COM." },
      { kind: "norm", name: "$N$", desc: "Normal support balancing weight." }
    ],
    ncert: "Using NCERT cavity/subtraction method (or dividing into three equal $a \\times a$ squares of mass $m$ each, total $3m$).",
    xComp: "Full square of mass $4m$ has $x_1 = a$. Removed top-right square of mass $m$ has $x_2 = \\frac{3a}{2}$:$$x_{\\text{com}} = \\frac{4m(a) - m(3a/2)}{4m - m} = \\frac{2.5a}{3} = \\frac{5a}{6}$$",
    yComp: "By symmetry about the line $y = x$:$$y_{\\text{com}} = \\frac{4m(a) - m(3a/2)}{4m - m} = \\frac{5a}{6}$$",
    solve: "The centre of mass lies at $(5a/6, 5a/6)$. Correct option: **(A)**."
  },
  {
    id: "O-I-8",
    ex: "O-I",
    exLabel: "Exercise O-I",
    num: 8,
    topic: "A",
    qType: "Single Correct",
    question: "A hemisphere and a solid cone of same density have a common base. The centre of mass of the common structure coincides with the centre of the common base. If $R$ is the radius of hemisphere and $h$ is height of the cone, then:",
    options: [
      { text: "(A) $\\frac{h}{R} = \\sqrt{3}$", correct: true },
      { text: "(B) $\\frac{h}{R} = \\frac{1}{\\sqrt{3}}$", correct: false },
      { text: "(C) $\\frac{h}{R} = 3$", correct: false },
      { text: "(D) $\\frac{h}{R} = \\frac{1}{3}$", correct: false }
    ],
    answer: "(A) $\\frac{h}{R} = \\sqrt{3}$",
    fbd: {
      caption: "Cone (+y) and Hemisphere (-y) sharing base at y = 0",
      shapes: [
        { type: "polygon", points: "95,115 205,115 150,35", fill: "#dbeafe", label: "Cone" },
        { type: "path", d: "M 95,115 A 55,55 0 0,0 205,115 Z", fill: "#e2e8f0", label: "" },
        { type: "com", cx: 150, cy: 115, dx: 58, dy: 4, label: "Base COM (0,0)" },
        { type: "com", cx: 150, cy: 95, dx: 12, dy: -2, label: "h/4" },
        { type: "com", cx: 150, cy: 136, dx: 12, dy: 4, label: "3R/8" }
      ],
      vectors: [
        { kind: "grav", x1: 150, y1: 95, x2: 150, y2: 113, label: "m_c g", lx: 112, anchor: "end" },
        { kind: "grav", x1: 150, y1: 136, x2: 150, y2: 168, label: "m_h g", lx: 112, anchor: "end" }
      ]
    },
    forces: [
      { kind: "grav", name: "$m_c g, m_h g$", desc: "Weights of cone at $+h/4$ and hemisphere at $-3R/8$." }
    ],
    ncert: "By NCERT continuous-body COM results: solid cone COM is at $h/4$ above base; solid hemisphere COM is at $3R/8$ below base.",
    xComp: "By axial symmetry about the $y$-axis, $x_{\\text{com}} = 0$.",
    yComp: "Taking common base center as $y=0$, cone COM is at $y_c = +\\frac{h}{4}$ and hemisphere COM is at $y_h = -\\frac{3R}{8}$. For $y_{\\text{com}} = 0$:$$m_c y_c + m_h y_h = 0 \\implies \\left(\\rho\\frac{1}{3}\\pi R^2 h\\right)\\left(\\frac{h}{4}\\right) = \\left(\\rho\\frac{2}{3}\\pi R^3\\right)\\left(\\frac{3R}{8}\\right)$$",
    solve: "$$\\frac{R^2 h^2}{12} = \\frac{R^4}{4} \\implies h^2 = 3R^2 \\implies \\frac{h}{R} = \\sqrt{3}$$Correct option: **(A)**."
  },
  {
    id: "O-I-9",
    ex: "O-I",
    exLabel: "Exercise O-I",
    num: 9,
    topic: "A",
    qType: "Single Correct",
    question: "A uniform disc of radius $R$ is put over another uniform disc of radius $2R$ of the same thickness and density. The peripheries of the two discs touch each other. The location of the centre of mass of the system from the centre of large disc:",
    options: [
      { text: "(A) At $R/3$ from the centre of the bigger disc towards the centre of the smaller disk.", correct: false },
      { text: "(B) At $R/3$ from the centre of the bigger disc away from the centre of the smaller disk.", correct: false },
      { text: "(C) At $R/5$ from the centre of the bigger disc away from the centre of the smaller disk.", correct: false },
      { text: "(D) At $R/5$ from the centre of the bigger disc towards the centre of the smaller disk.", correct: true }
    ],
    answer: "(D) At $R/5$ from the centre of the bigger disc towards the centre of the smaller disk.",
    fbd: {
      caption: "Small disc (radius R, mass m) over big disc (2R, 4m)",
      shapes: [
        { type: "circle", cx: 145, cy: 105, r: 58, fill: "#e2e8f0", label: "" },
        { type: "circle", cx: 174, cy: 105, r: 29, fill: "#dbeafe", label: "m (R)" },
        { type: "com", cx: 145, cy: 105, dx: -52, dy: -6, label: "O_big (4m)" },
        { type: "com", cx: 151, cy: 105, dx: -15, dy: 20, label: "COM" }
      ],
      vectors: [
        { kind: "grav", x1: 145, y1: 105, x2: 145, y2: 152, label: "4mg", lx: 138, anchor: "end" },
        { kind: "grav", x1: 174, y1: 105, x2: 174, y2: 138, label: "mg" }
      ]
    },
    forces: [
      { kind: "grav", name: "$4mg, mg$", desc: "Weights proportional to areas $\\pi(2R)^2$ and $\\pi R^2$." },
      { kind: "norm", name: "$N$", desc: "Normal forces between discs and support balancing weight." }
    ],
    ncert: "Mass is proportional to area ($m \\propto R^2$). Since the small disc sits over the large disc touching its periphery internally, centers are separated by $2R - R = R$.",
    xComp: "Let big disc center be $x_1 = 0$ (mass $4m$) and small disc center be $x_2 = +R$ (mass $m$):$$x_{\\text{com}} = \\frac{4m(0) + m(R)}{4m + m} = \\frac{R}{5}$$",
    yComp: "Both centers lie on the $x$-axis ($y_1 = y_2 = 0$), so $y_{\\text{com}} = 0$.",
    solve: "The COM is at distance $\\frac{R}{5}$ from the bigger disc's centre towards the smaller disc's centre. Correct option: **(D)**."
  },
  {
    id: "O-I-10",
    ex: "O-I",
    exLabel: "Exercise O-I",
    num: 10,
    topic: "A",
    qType: "Single Correct",
    question: "From the circular disc of radius $4R$ two small discs of radius $R$ are cut off (centered at $(3R,0)$ and $(0,3R)$ as shown). The centre of mass of the new structure will be:",
    options: [
      { text: "(A) $\\hat{i}\\frac{R}{5} + \\hat{j}\\frac{R}{5}$", correct: false },
      { text: "(B) $-\\hat{i}\\frac{R}{5} + \\hat{j}\\frac{R}{5}$", correct: false },
      { text: "(C) $\\frac{-3R}{14}(\\hat{i}+\\hat{j})$", correct: true },
      { text: "(D) None of these", correct: false }
    ],
    answer: "(C) $\\frac{-3R}{14}(\\hat{i}+\\hat{j})$",
    fbd: {
      caption: "Disc of radius 4R with two radius-R cavities at (3R,0) and (0,3R)",
      shapes: [
        { type: "circle", cx: 150, cy: 100, r: 64, fill: "#cbd5e1", label: "" },
        { type: "circle", cx: 198, cy: 100, r: 16, fill: "#ffffff", dashed: true, label: "R" },
        { type: "circle", cx: 150, cy: 52, r: 16, fill: "#ffffff", dashed: true, label: "R" },
        { type: "com", cx: 150, cy: 100, dx: -45, dy: -6, label: "O(0,0)" },
        { type: "com", cx: 141, cy: 109, dx: -40, dy: 16, label: "COM" }
      ],
      vectors: [
        { kind: "grav", x1: 141, y1: 109, x2: 141, y2: 154, label: "14mg" }
      ]
    },
    forces: [
      { kind: "grav", name: "$14mg$", desc: "Weight of remaining plate (16m − m − m = 14m)." }
    ],
    ncert: "Using NCERT negative-mass cavity principle: original mass $M = 16m$, each cavity has mass $-m$ at $(3R,0)$ and $(0,3R)$.",
    xComp: "$$x_{\\text{com}} = \\frac{16m(0) - m(3R) - m(0)}{16m - m - m} = \\frac{-3R}{14}$$",
    yComp: "$$y_{\\text{com}} = \\frac{16m(0) - m(0) - m(3R)}{16m - m - m} = \\frac{-3R}{14}$$",
    solve: "$$\\vec{r}_{\\text{com}} = \\frac{-3R}{14}(\\hat{i} + \\hat{j})$$Correct option: **(C)**."
  },
  {
    id: "O-I-11",
    ex: "O-I",
    exLabel: "Exercise O-I",
    num: 11,
    topic: "A",
    qType: "Single Correct",
    question: "The centre of mass of a non uniform rod of length $L$ whose mass per unit length $\\lambda = \\frac{Kx^2}{L}$, where $K$ is a constant and $x$ is the distance from one end is:",
    options: [
      { text: "(A) $\\frac{3L}{4}$", correct: true },
      { text: "(B) $\\frac{L}{8}$", correct: false },
      { text: "(C) $\\frac{K}{L}$", correct: false },
      { text: "(D) $\\frac{3K}{L}$", correct: false }
    ],
    answer: "(A) $\\frac{3L}{4}$",
    fbd: {
      caption: "Non-uniform rod with linear density λ(x) = Kx²/L",
      shapes: [
        { type: "block", x: 50, y: 95, w: 200, h: 14, fill: "#cbd5e1", label: "x = 0  →  x = L" },
        { type: "block", x: 165, y: 95, w: 12, h: 14, fill: "#3b82f6", label: "" },
        { type: "com", cx: 200, cy: 102, dx: -15, dy: -16, label: "COM (3L/4)" }
      ],
      vectors: [
        { kind: "grav", x1: 171, y1: 109, x2: 171, y2: 150, label: "(dm)g" },
        { kind: "norm", x1: 171, y1: 95, x2: 171, y2: 60, label: "dN" }
      ]
    },
    forces: [
      { kind: "grav", name: "$(dm)g$", desc: "Elemental weight $\\lambda dx\\, g$ at position $x$." },
      { kind: "norm", name: "$dN$", desc: "Support distribution balancing the rod." }
    ],
    ncert: "By NCERT integral formula for continuous mass distribution: $x_{\\text{com}} = \\frac{\\int x\\, dm}{\\int dm}$ where $dm = \\lambda(x)\\, dx$.",
    xComp: "$$x_{\\text{com}} = \\frac{\\int_0^L x \\left(\\frac{Kx^2}{L}\\right) dx}{\\int_0^L \\left(\\frac{Kx^2}{L}\\right) dx} = \\frac{\\int_0^L x^3\\, dx}{\\int_0^L x^2\\, dx}$$",
    yComp: "The thin rod lies along the $x$-axis ($y = 0$), so $y_{\\text{com}} = 0$.",
    solve: "$$x_{\\text{com}} = \\frac{[x^4/4]_0^L}{[x^3/3]_0^L} = \\frac{L^4/4}{L^3/3} = \\frac{3L}{4}$$Correct option: **(A)**."
  },
  {
    id: "O-I-12",
    ex: "O-I",
    exLabel: "Exercise O-I",
    num: 12,
    topic: "B",
    qType: "Single Correct",
    question: "A man weighing $80\\text{ kg}$ is standing at the centre of a flat boat and he is $20\\text{ m}$ from the shore. He walks $8\\text{ m}$ on the boat towards the shore and then halts. The boat weighs $200\\text{ kg}$. How far is he from the shore at the end of this time?",
    options: [
      { text: "(A) $11.2\\text{ m}$", correct: false },
      { text: "(B) $13.8\\text{ m}$", correct: false },
      { text: "(C) $14.3\\text{ m}$", correct: true },
      { text: "(D) $15.4\\text{ m}$", correct: false }
    ],
    answer: "(C) $14.3\\text{ m}$",
    fbd: {
      caption: "Man-boat system on frictionless water (shore on right)",
      shapes: [
        { type: "water", x1: 15, x2: 285, y: 145, label: "Frictionless water" },
        { type: "polygon", points: "65,125 225,125 205,148 85,148", fill: "#e2e8f0", label: "Boat (200 kg)" },
        { type: "block", x: 132, y: 88, w: 24, h: 37, fill: "#dbeafe", label: "80kg" },
        { type: "text", x: 268, y: 112, text: "Shore", bold: true }
      ],
      vectors: [
        { kind: "grav", x1: 144, y1: 125, x2: 144, y2: 168, label: "m_m g", lx: 112, anchor: "end" },
        { kind: "norm", x1: 144, y1: 125, x2: 144, y2: 65, label: "N_man" },
        { kind: "fric", x1: 144, y1: 125, x2: 185, y2: 125, label: "f_on man", ly: 116 },
        { kind: "fric", x1: 144, y1: 133, x2: 102, y2: 133, label: "f_on boat", ly: 143, anchor: "end" },
        { kind: "norm", x1: 168, y1: 148, x2: 168, y2: 102, label: "F_buoy" },
        { kind: "vel", x1: 158, y1: 98, x2: 192, y2: 98, label: "Δx_m" },
        { kind: "vel", x1: 90, y1: 138, x2: 56, y2: 138, label: "Δx_b" }
      ]
    },
    forces: [
      { kind: "grav", name: "$m_m g, M_b g$", desc: "Weights of man ($80g$) and boat ($200g$) downward ($-y$)." },
      { kind: "norm", name: "$F_{\\text{buoy}}$", desc: "Upward buoyant force from water ($+y$)." },
      { kind: "fric", name: "$f_{\\text{man/boat}}$", desc: "Internal friction pair along $\\pm x$ (cancels for system: $\\sum F_{\\text{ext},x} = 0$)." }
    ],
    ncert: "Since $\\sum F_{\\text{ext},x} = 0$ and system is initially at rest, $a_{\\text{com},x} = 0 \\Rightarrow \\Delta x_{\\text{com}} = 0$ ($m_m \\Delta x_m + M_b \\Delta x_b = 0$).",
    xComp: "Take $+x$ towards the shore. If boat shifts away by $d$ ($\\Delta x_b = -d$), man shifts towards shore by $\\Delta x_m = +(8 - d)$:$$80(8 - d) + 200(-d) = 0$$",
    yComp: "In $y$-direction, $F_{\\text{buoy}} = (m_m + M_b)g$, so $\\sum F_y = 0$ and $\\Delta y_{\\text{com}} = 0$.",
    solve: "$$640 - 80d - 200d = 0 \\implies 280d = 640 \\implies d = \\frac{16}{7} \\approx 2.286\\text{ m}$$Man moves towards shore by $8 - 2.286 = 5.714\\text{ m}$. Final distance from shore $= 20 - 5.714 = 14.286 \\approx 14.3\\text{ m}$. Correct option: **(C)**."
  },
  {
    id: "O-I-13",
    ex: "O-I",
    exLabel: "Exercise O-I",
    num: 13,
    topic: "B",
    qType: "Single Correct",
    question: "Mr. Verma ($50\\text{ kg}$) and Mr. Mathur ($60\\text{ kg}$) are sitting at the two extremes of a $4\\text{ m}$ long boat ($40\\text{ kg}$) standing still in water. To discuss a mechanics problem, they come to the middle of the boat. Neglecting friction with water, how far does the boat move in the water during the process?",
    options: [
      { text: "(A) $40/3\\text{ cm}$", correct: true },
      { text: "(B) $50/3\\text{ cm}$", correct: false },
      { text: "(C) $110/3\\text{ cm}$", correct: false },
      { text: "(D) $10\\text{ cm}$", correct: false }
    ],
    answer: "(A) $40/3\\text{ cm}$",
    fbd: {
      caption: "Verma (50kg), Boat (40kg, 4m), Mathur (60kg) on water",
      shapes: [
        { type: "water", x1: 15, x2: 285, y: 145, label: "Zero horizontal water drag" },
        { type: "polygon", points: "50,122 250,122 232,147 68,147", fill: "#e2e8f0", label: "Boat (40 kg)" },
        { type: "block", x: 56, y: 90, w: 26, h: 32, fill: "#dbeafe", label: "50kg" },
        { type: "block", x: 218, y: 90, w: 26, h: 32, fill: "#dcfce7", label: "60kg" }
      ],
      vectors: [
        { kind: "grav", x1: 69, y1: 122, x2: 69, y2: 162, label: "50g" },
        { kind: "grav", x1: 231, y1: 122, x2: 231, y2: 162, label: "60g" },
        { kind: "norm", x1: 150, y1: 147, x2: 150, y2: 95, label: "F_buoy" },
        { kind: "fric", x1: 85, y1: 120, x2: 118, y2: 120, label: "f₁", ly: 112 },
        { kind: "fric", x1: 215, y1: 120, x2: 182, y2: 120, label: "f₂", ly: 112, anchor: "end" },
        { kind: "vel", x1: 150, y1: 136, x2: 192, y2: 136, label: "Δx_boat" }
      ]
    },
    forces: [
      { kind: "grav", name: "$50g, 40g, 60g$", desc: "Vertical weights along $-y$." },
      { kind: "norm", name: "$F_{\\text{buoy}}$", desc: "Vertical buoyant force balancing total weight ($+y$)." },
      { kind: "fric", name: "$f_1, f_2$", desc: "Internal friction forces between walkers and boat ($\\sum F_{\\text{ext},x} = 0$)." }
    ],
    ncert: "With $\\sum F_{\\text{ext},x} = 0$ and zero initial velocity, $\\Delta x_{\\text{com}} = 0$.",
    xComp: "Let boat shift by $\\Delta x$ towards $+x$ (right). Verma moves $+2\\text{ m}$ relative to boat ($\\Delta x_V = 2 + \\Delta x$) and Mathur moves $-2\\text{ m}$ relative to boat ($\\Delta x_M = -2 + \\Delta x$):$$50(2 + \\Delta x) + 40(\\Delta x) + 60(-2 + \\Delta x) = 0$$",
    yComp: "Vertical forces balance ($\\sum F_y = 0$), keeping vertical COM unchanged.",
    solve: "$$100 - 120 + (50 + 40 + 60)\\Delta x = 0 \\implies 150\\Delta x = 20 \\implies \\Delta x = \\frac{2}{15}\\text{ m} = \\frac{40}{3}\\text{ cm}$$Correct option: **(A)**."
  },
  {
    id: "O-I-14",
    ex: "O-I",
    exLabel: "Exercise O-I",
    num: 14,
    topic: "B",
    qType: "Single Correct",
    question: "The balloon, the light rope and the monkey shown in figure are at rest in the air. If the monkey reaches the top of the rope, by what distance does the balloon descend? Mass of the balloon $= M$, mass of the monkey $= m$ and the length of the rope ascended by the monkey $= L$.",
    options: [
      { text: "(A) $ML / (m + M)$", correct: false },
      { text: "(B) $mL / (m + M)$", correct: true },
      { text: "(C) $L$", correct: false },
      { text: "(D) $0$", correct: false }
    ],
    answer: "(B) $mL / (m + M)$",
    fbd: {
      caption: "Floating balloon (M) + monkey (m) suspended in equilibrium",
      shapes: [
        { type: "circle", cx: 150, cy: 62, r: 26, fill: "#fef3c7", label: "M" },
        { type: "string", x1: 150, y1: 88, x2: 150, y2: 165, label: "L" },
        { type: "block", x: 138, y: 142, w: 24, h: 24, fill: "#dbeafe", label: "m" },
        { type: "com", cx: 150, cy: 108, dx: 18, dy: 0, label: "COM fixed" }
      ],
      vectors: [
        { kind: "norm", x1: 150, y1: 36, x2: 150, y2: 12, label: "F_buoy=(M+m)g", ly: 24 },
        { kind: "grav", x1: 132, y1: 62, x2: 132, y2: 96, label: "Mg", anchor: "end" },
        { kind: "tens", x1: 150, y1: 88, x2: 150, y2: 112, label: "T_on M", lx: 156 },
        { kind: "tens", x1: 150, y1: 142, x2: 150, y2: 118, label: "T_on m", lx: 156 },
        { kind: "grav", x1: 150, y1: 166, x2: 150, y2: 188, label: "mg" }
      ]
    },
    forces: [
      { kind: "norm", name: "$F_{\\text{buoy}}$", desc: "Upward air buoyancy $= (M+m)g$ balancing total weight in equilibrium." },
      { kind: "grav", name: "$Mg, mg$", desc: "Downward weights of balloon and monkey." },
      { kind: "tens", name: "$T$", desc: "Internal rope tension (upward on monkey, downward on balloon)." }
    ],
    ncert: "Initially at rest in air, so $F_{\\text{buoy}} = (M+m)g$, making $\\sum F_{\\text{ext},y} = 0$. Therefore $\\Delta y_{\\text{com}} = 0$.",
    xComp: "No horizontal forces or motion ($\\Delta x_{\\text{com}} = 0$).",
    yComp: "Let balloon descend by $y$ ($\\Delta y_M = -y$). Since monkey climbs $L$ relative to rope/balloon, $\\Delta y_m = L - y$:$$M(-y) + m(L - y) = 0$$",
    solve: "$$mL = (M + m)y \\implies y = \\frac{mL}{m + M}$$Correct option: **(B)**."
  },
  {
    id: "O-I-15",
    ex: "O-I",
    exLabel: "Exercise O-I",
    num: 15,
    topic: "B",
    qType: "Single Correct",
    question: "A block of mass $M$ is tied to one end of a massless rope. The other end of the rope is in the hands of a man of mass $2M$ as shown in the figure. The block and the man are resting on a rough wedge of mass $M$ as shown in the figure. The whole system is resting on a smooth horizontal surface. The man pulls the rope. Pulley is massless and frictionless. What is the displacement of the wedge when the block meets the pulley? (Man does not leave his position during the pull; initial separation $= 2\\text{ m}$).",
    options: [
      { text: "(A) $0.5\\text{ m}$", correct: true },
      { text: "(B) $1\\text{ m}$", correct: false },
      { text: "(C) Zero", correct: false },
      { text: "(D) $2/3\\text{ m}$", correct: false }
    ],
    answer: "(A) $0.5\\text{ m}$",
    fbd: {
      caption: "Block M + Man 2M + Wedge M on smooth horizontal floor",
      shapes: [
        { type: "ground", x1: 15, x2: 285, y: 155, label: "Smooth horizontal floor" },
        { type: "block", x: 55, y: 130, w: 185, h: 25, fill: "#e2e8f0", label: "Wedge / Plank (M)" },
        { type: "pulley", cx: 70, cy: 112, r: 14, label: "" },
        { type: "block", x: 145, y: 110, w: 30, h: 20, fill: "#dbeafe", label: "M" },
        { type: "block", x: 215, y: 82, w: 22, h: 48, fill: "#dcfce7", label: "2M" },
        { type: "string", x1: 70, y1: 98, x2: 215, y2: 98, label: "T" },
        { type: "string", x1: 84, y1: 118, x2: 145, y2: 118, label: "2m" }
      ],
      vectors: [
        { kind: "grav", x1: 160, y1: 130, x2: 160, y2: 175, label: "4Mg (total)" },
        { kind: "norm", x1: 130, y1: 155, x2: 130, y2: 185, label: "N_floor", ly: 186 },
        { kind: "tens", x1: 145, y1: 115, x2: 115, y2: 115, label: "T", ly: 108 },
        { kind: "fric", x1: 226, y1: 130, x2: 256, y2: 130, label: "f_man" },
        { kind: "vel", x1: 80, y1: 143, x2: 115, y2: 143, label: "Δx" }
      ]
    },
    forces: [
      { kind: "grav", name: "$Mg, Mg, 2Mg$", desc: "Weights of block, wedge, and man along $-y$." },
      { kind: "norm", name: "$N_{\\text{floor}}$", desc: "Upward normal reaction from smooth floor ($+y$)." },
      { kind: "tens", name: "$T$", desc: "Internal rope tension pulling block left, man left, and pulley right ($2T$)." },
      { kind: "fric", name: "$f_{\\text{man}}, f_{\\text{block}}$", desc: "Internal rough-surface friction forces; $\\sum F_{\\text{ext},x} = 0$." }
    ],
    ncert: "Smooth floor exerts zero horizontal external force: $\\sum F_{\\text{ext},x} = 0$ and system starts at rest $\\Rightarrow \\Delta x_{\\text{com}} = 0$.",
    xComp: "Let wedge + man (combined mass $M + 2M = 3M$) move right by $\\Delta x$. Block ($M$) moves $2\\text{ m}$ left relative to wedge, so its ground displacement is $(\\Delta x - 2)$:$$(3M)(\\Delta x) + M(\\Delta x - 2) = 0$$",
    yComp: "Vertical normal reaction balances total weight $4Mg$, so $\\Delta y_{\\text{com}} = 0$.",
    solve: "$$4M\\Delta x = 2M \\implies \\Delta x = 0.5\\text{ m}$$Correct option: **(A)**."
  },
  {
    id: "O-I-16",
    ex: "O-I",
    exLabel: "Exercise O-I",
    num: 16,
    topic: "B",
    qType: "Single Correct",
    question: "Two objects of masses $200\\text{ g}$ and $500\\text{ g}$ possess velocities $10\\hat{i}\\text{ m/s}$ and $(3\\hat{i} + 5\\hat{j})\\text{ m/s}$ respectively. The velocity of their centre of mass in $\\text{m/s}$ is:",
    options: [
      { text: "(A) $5\\hat{i} - 25\\hat{j}$", correct: false },
      { text: "(B) $\\frac{5}{7}\\hat{i} - 25\\hat{j}$", correct: false },
      { text: "(C) $5\\hat{i} + \\frac{25}{7}\\hat{j}$", correct: true },
      { text: "(D) $5\\hat{i} - \\frac{5}{7}\\hat{j}$", correct: false }
    ],
    answer: "(C) $5\\hat{i} + \\frac{25}{7}\\hat{j}$",
    fbd: {
      caption: "Velocities of 200 g and 500 g objects in x-y plane",
      shapes: [
        { type: "circle", cx: 80, cy: 130, r: 12, label: "0.2kg" },
        { type: "circle", cx: 190, cy: 115, r: 16, label: "0.5kg" },
        { type: "com", cx: 158, cy: 120, label: "COM" }
      ],
      vectors: [
        { kind: "vel", x1: 92, y1: 130, x2: 145, y2: 130, label: "v₁=10î" },
        { kind: "vel", x1: 204, y1: 108, x2: 238, y2: 65, label: "v₂=3î+5ĵ" },
        { kind: "grav", x1: 80, y1: 142, x2: 80, y2: 174, label: "m₁g" },
        { kind: "grav", x1: 190, y1: 131, x2: 190, y2: 170, label: "m₂g" }
      ]
    },
    forces: [
      { kind: "grav", name: "$m_1 g, m_2 g$", desc: "Weights of the objects (instantaneous velocity depends only on $m_i, \\vec{v}_i$)." },
      { kind: "vel", name: "$\\vec{v}_1, \\vec{v}_2$", desc: "Velocity vectors in the $x$-$y$ plane." }
    ],
    ncert: "By NCERT definition: $\\vec{v}_{\\text{com}} = \\frac{m_1 \\vec{v}_1 + m_2 \\vec{v}_2}{m_1 + m_2}$.",
    xComp: "$$v_{\\text{com},x} = \\frac{200(10) + 500(3)}{200 + 500} = \\frac{2000 + 1500}{700} = \\frac{3500}{700} = 5\\text{ m/s}$$",
    yComp: "$$v_{\\text{com},y} = \\frac{200(0) + 500(5)}{200 + 500} = \\frac{2500}{700} = \\frac{25}{7}\\text{ m/s}$$",
    solve: "$$\\vec{v}_{\\text{com}} = \\left(5\\hat{i} + \\frac{25}{7}\\hat{j}\\right)\\text{ m/s}$$Correct option: **(C)**."
  },
  {
    id: "O-I-17",
    ex: "O-I",
    exLabel: "Exercise O-I",
    num: 17,
    topic: "B",
    qType: "Single Correct",
    question: "A $2.0\\text{ kg}$ particle has a velocity of $\\vec{v}_1 = (2.0\\hat{i} - 3.0\\hat{j})\\text{ m/s}$, and a $3.0\\text{ kg}$ particle has a velocity $\\vec{v}_2 = (1.0\\hat{i} + 6.0\\hat{j})\\text{ m/s}$. Velocities of both the particles in centroidal (COM) frame are:",
    options: [
      { text: "(A) $(3.4\\hat{i} - 7.8\\hat{j})$ & $(2.4\\hat{i} + 2.6\\hat{j})$", correct: false },
      { text: "(B) $(1.6\\hat{i} - 3.4\\hat{j})$ & $-(0.4\\hat{i} + 2.6\\hat{j})$", correct: false },
      { text: "(C) $(0.6\\hat{i} - 5.4\\hat{j})$ & $-(0.4\\hat{i} + 3.6\\hat{j})$ *(print typo for $-0.4\\hat{i} + 3.6\\hat{j}$)*", correct: true },
      { text: "(D) $(0.3\\hat{i} - 0.4\\hat{j})$ & $-(0.2\\hat{i} + 2.6\\hat{j})$", correct: false }
    ],
    answer: "(C)",
    fbd: {
      caption: "Velocities relative to centroidal (COM) frame",
      shapes: [
        { type: "circle", cx: 85, cy: 90, r: 13, label: "2kg" },
        { type: "circle", cx: 215, cy: 115, r: 16, label: "3kg" },
        { type: "com", cx: 163, cy: 105, label: "COM" }
      ],
      vectors: [
        { kind: "vel", x1: 95, y1: 98, x2: 120, y2: 158, label: "v₁-v_cm" },
        { kind: "vel", x1: 215, y1: 99, x2: 198, y2: 48, label: "v₂-v_cm" },
        { kind: "acc", x1: 163, y1: 105, x2: 205, y2: 70, label: "v_cm" }
      ]
    },
    forces: [
      { kind: "vel", name: "$\\vec{v}_1 - \\vec{v}_{\\text{com}}, \\vec{v}_2 - \\vec{v}_{\\text{com}}$", desc: "Particle velocities in the zero-momentum centroidal frame." }
    ],
    ncert: "In the COM (centroidal) frame, $\\vec{v}_{i,\\text{com}} = \\vec{v}_i - \\vec{v}_{\\text{com}}$, where $\\vec{v}_{\\text{com}} = \\frac{m_1\\vec{v}_1 + m_2\\vec{v}_2}{m_1 + m_2}$.",
    xComp: "$$v_{\\text{com},x} = \\frac{2(2.0) + 3(1.0)}{5} = 1.4\\text{ m/s}$$Relative $x$-velocities: $v_{1x,\\text{com}} = 2.0 - 1.4 = 0.6\\text{ m/s}$, $v_{2x,\\text{com}} = 1.0 - 1.4 = -0.4\\text{ m/s}$.",
    yComp: "$$v_{\\text{com},y} = \\frac{2(-3.0) + 3(6.0)}{5} = 2.4\\text{ m/s}$$Relative $y$-velocities: $v_{1y,\\text{com}} = -3.0 - 2.4 = -5.4\\text{ m/s}$, $v_{2y,\\text{com}} = 6.0 - 2.4 = +3.6\\text{ m/s}$.",
    solve: "$$\\vec{v}_{1,\\text{com}} = (0.6\\hat{i} - 5.4\\hat{j})\\text{ m/s}, \\quad \\vec{v}_{2,\\text{com}} = (-0.4\\hat{i} + 3.6\\hat{j})\\text{ m/s}$$Note: Check $m_1\\vec{v}_{1,\\text{com}} + m_2\\vec{v}_{2,\\text{com}} = 2(0.6\\hat{i}-5.4\\hat{j}) + 3(-0.4\\hat{i}+3.6\\hat{j}) = 0$. The module has a minor parenthesis print typo in **(C)** writing `-(0.4i + 3.6j)` instead of `(-0.4i + 3.6j)`. Correct option: **(C)**."
  },
  {
    id: "O-I-18",
    ex: "O-I",
    exLabel: "Exercise O-I",
    num: 18,
    topic: "B",
    qType: "Single Correct",
    question: "The figure shows the positions and velocities of two $1\\text{ kg}$ particles ($x_1 = 2\\text{ m}$ moving right at $5\\text{ m/s}$, $x_2 = 8\\text{ m}$ moving left at $3\\text{ m/s}$). If the particles move under the mutual attraction of each other, then the position of centre of mass at $t = 1\\text{ s}$ is:",
    options: [
      { text: "(A) $x = 5\\text{ m}$", correct: false },
      { text: "(B) $x = 6\\text{ m}$", correct: true },
      { text: "(C) $x = 3\\text{ m}$", correct: false },
      { text: "(D) $x = 2\\text{ m}$", correct: false }
    ],
    answer: "(B) $x = 6\\text{ m}$",
    fbd: {
      caption: "Two 1 kg particles moving under mutual attraction",
      shapes: [
        { type: "line", x1: 25, y1: 110, x2: 275, y2: 110, color: "#64748b", width: 1.5 },
        { type: "circle", cx: 70, cy: 110, r: 12, label: "1kg" },
        { type: "circle", cx: 230, cy: 110, r: 12, label: "1kg" },
        { type: "com", cx: 150, cy: 110, dx: -16, dy: -14, label: "COM(0)" }
      ],
      vectors: [
        { kind: "vel", x1: 82, y1: 102, x2: 128, y2: 102, label: "v₁=5 m/s", ly: 90 },
        { kind: "vel", x1: 218, y1: 102, x2: 182, y2: 102, label: "v₂=-3 m/s", ly: 90, anchor: "end" },
        { kind: "ext", x1: 82, y1: 116, x2: 118, y2: 116, label: "F_int", ly: 132 },
        { kind: "ext", x1: 218, y1: 116, x2: 182, y2: 116, label: "F_int", ly: 132, anchor: "end" }
      ]
    },
    forces: [
      { kind: "ext", name: "$F_{\\text{int}}$", desc: "Mutual attractive forces (equal and opposite along $x$: $\\sum F_{\\text{ext},x} = 0$)." }
    ],
    ncert: "Mutual attraction is purely internal, so $\\vec{F}_{\\text{ext}} = 0 \\Rightarrow \\vec{a}_{\\text{com}} = 0 \\Rightarrow \\vec{v}_{\\text{com}} = \\text{constant}$.",
    xComp: "$$x_{\\text{com}}(0) = \\frac{1(2) + 1(8)}{1 + 1} = 5\\text{ m}, \\quad v_{\\text{com},x} = \\frac{1(+5) + 1(-3)}{1 + 1} = +1\\text{ m/s}$$",
    yComp: "Motion is entirely along the $x$-axis ($y = 0, v_y = 0$).",
    solve: "$$x_{\\text{com}}(t=1\\text{ s}) = x_{\\text{com}}(0) + v_{\\text{com},x} t = 5 + 1(1) = 6\\text{ m}$$Correct option: **(B)**."
  },
  {
    id: "O-I-19",
    ex: "O-I",
    exLabel: "Exercise O-I",
    num: 19,
    topic: "B",
    qType: "Single Correct",
    question: "Two bodies of masses $m_1$ and $m_2$ are moving with velocity $v_1$ and $v_2$ respectively in the same direction. The total momentum of the system in the frame of reference attached to the centre of mass is ($v$ is relative velocity between the masses):",
    options: [
      { text: "(A) $\\frac{m_1 m_2 v}{m_1 - m_2}$", correct: false },
      { text: "(B) $\\frac{2m_1 m_2 v}{m_1 + m_2}$", correct: false },
      { text: "(C) Zero", correct: true },
      { text: "(D) $\\frac{4m_1 m_2 v}{m_1 + m_2}$", correct: false }
    ],
    answer: "(C) Zero",
    fbd: {
      caption: "Momentum vectors in COM frame (m₁v₁' + m₂v₂' = 0)",
      shapes: [
        { type: "circle", cx: 80, cy: 105, r: 14, label: "m₁" },
        { type: "circle", cx: 220, cy: 105, r: 16, label: "m₂" },
        { type: "com", cx: 155, cy: 105, label: "COM (v_cm)" }
      ],
      vectors: [
        { kind: "vel", x1: 94, y1: 105, x2: 132, y2: 105, label: "p₁' (COM)" },
        { kind: "vel", x1: 204, y1: 105, x2: 168, y2: 105, label: "p₂' (COM)", anchor: "end" }
      ]
    },
    forces: [
      { kind: "vel", name: "$\\vec{p}_1', \\vec{p}_2'$", desc: "Momenta in the COM frame are equal and opposite." }
    ],
    ncert: "By NCERT theorem, the COM frame is the zero-momentum frame: $\\vec{P}_{\\text{com}} = \\sum m_i (\\vec{v}_i - \\vec{v}_{\\text{com}}) = M\\vec{v}_{\\text{com}} - M\\vec{v}_{\\text{com}} = 0$.",
    xComp: "$$P_{x,\\text{com}} = m_1(v_1 - v_{\\text{com}}) + m_2(v_2 - v_{\\text{com}}) = (m_1 v_1 + m_2 v_2) - (m_1+m_2)v_{\\text{com}} = 0$$",
    yComp: "Along $y$, $P_{y,\\text{com}} = 0$ as well.",
    solve: "The total linear momentum of any system in its own centre-of-mass frame is identically **Zero**. Correct option: **(C)**."
  },
  {
    id: "O-I-20",
    ex: "O-I",
    exLabel: "Exercise O-I",
    num: 20,
    topic: "B",
    qType: "Single Correct",
    question: "Velocity of centre of mass of two bodies is $v$ and the sum of the masses of two bodies is $m$. Kinetic energy of the system:",
    options: [
      { text: "(A) will be equal to $\\frac{1}{2}mv^2$", correct: false },
      { text: "(B) will always be less than $\\frac{1}{2}mv^2$", correct: false },
      { text: "(C) will be greater than or equal to $\\frac{1}{2}mv^2$", correct: true },
      { text: "(D) will always be greater than $\\frac{1}{2}mv^2$", correct: false }
    ],
    answer: "(C) will be greater than or equal to $\\frac{1}{2}mv^2$",
    fbd: {
      caption: "Kinetic energy decomposition: K_ground = K_com + ½ M v_cm²",
      shapes: [
        { type: "circle", cx: 90, cy: 105, r: 14, label: "m₁" },
        { type: "circle", cx: 210, cy: 105, r: 16, label: "m₂" },
        { type: "com", cx: 152, cy: 105, label: "COM" }
      ],
      vectors: [
        { kind: "vel", x1: 152, y1: 105, x2: 205, y2: 65, label: "v_cm = v" },
        { kind: "vel", x1: 90, y1: 91, x2: 90, y2: 56, label: "v₁' (rel)" },
        { kind: "vel", x1: 210, y1: 121, x2: 210, y2: 158, label: "v₂' (rel)" }
      ]
    },
    forces: [
      { kind: "vel", name: "$\\vec{v}_{\\text{com}}, \\vec{v}_1', \\vec{v}_2'$", desc: "COM velocity plus internal relative motion." }
    ],
    ncert: "By König's theorem (NCERT extension): $K_{\\text{sys}} = K_{\\text{about COM}} + \\frac{1}{2} M_{\\text{total}} v_{\\text{com}}^2$.",
    xComp: "In $x$ and $y$, $v_i^2 = |\\vec{v}_{\\text{com}} + \\vec{v}_i'|^2$, and $\\sum m_i \\vec{v}_i' = 0$ cancels cross terms.",
    yComp: "Since $K_{\\text{about COM}} = \\frac{1}{2}m_1 v_1'^2 + \\frac{1}{2}m_2 v_2'^2 = \\frac{1}{2}\\mu v_{\\text{rel}}^2 \\ge 0$ (zero when $v_{\\text{rel}} = 0$).",
    solve: "$$K_{\\text{sys}} = K_{\\text{about COM}} + \\frac{1}{2}mv^2 \\ge \\frac{1}{2}mv^2$$Correct option: **(C)**."
  },
  {
    id: "O-I-21",
    ex: "O-I",
    exLabel: "Exercise O-I",
    num: 21,
    topic: "B",
    qType: "Single Correct",
    question: "Statement-1: Two particles of mass $1\\text{ kg}$ and $3\\text{ kg}$ move towards each other under their mutual force of attraction. No other force acts on them. When the relative velocity of approach of the two particles is $2\\text{ m/s}$, their centre of mass has a velocity of $0.5\\text{ m/s}$. When the relative velocity of approach becomes $3\\text{ m/s}$, the velocity of the centre of mass is $0.75\\text{ m/s}$.\nStatement-2: The total kinetic energy as seen from ground is $\\frac{1}{2}\\mu v_{\\text{rel}}^2 + \\frac{1}{2}m v_c^2$ and in absence of external force, total energy remains conserved.",
    options: [
      { text: "(A) Statement-1 is true, statement-2 is true and statement-2 is correct explanation for statement-1.", correct: false },
      { text: "(B) Statement-1 is true, statement-2 is true and statement-2 is NOT the correct explanation for statement-1.", correct: false },
      { text: "(C) Statement-1 is true, statement-2 is false.", correct: false },
      { text: "(D) Statement-1 is false, statement-2 is true.", correct: true }
    ],
    answer: "(D)",
    fbd: {
      caption: "Isolated 1 kg & 3 kg particles under mutual attraction",
      shapes: [
        { type: "circle", cx: 70, cy: 105, r: 12, label: "1kg" },
        { type: "circle", cx: 225, cy: 105, r: 16, label: "3kg" },
        { type: "com", cx: 186, cy: 105, label: "v_cm = const" }
      ],
      vectors: [
        { kind: "ext", x1: 82, y1: 112, x2: 125, y2: 112, label: "F_int", ly: 128 },
        { kind: "ext", x1: 209, y1: 112, x2: 166, y2: 112, label: "F_int", ly: 128, anchor: "end" },
        { kind: "vel", x1: 82, y1: 96, x2: 118, y2: 96, label: "v₁", ly: 86 },
        { kind: "vel", x1: 209, y1: 96, x2: 175, y2: 96, label: "v₂", ly: 86, anchor: "end" }
      ]
    },
    forces: [
      { kind: "ext", name: "$F_{\\text{int}}$", desc: "Mutual attraction; zero external force ($\\sum F_{\\text{ext}} = 0$)." }
    ],
    ncert: "By NCERT Newton's Second Law for a system, $M\\vec{a}_{\\text{com}} = \\vec{F}_{\\text{ext}} = 0$, so $\\vec{v}_{\\text{com}}$ must stay constant.",
    xComp: "Along the line joining particles ($x$), internal attraction changes $v_{\\text{rel}}$, while $v_{\\text{com}}$ cannot change from $0.5\\text{ m/s}$ to $0.75\\text{ m/s}$! Hence Statement-1 is **False**.",
    yComp: "Perpendicular forces and velocities are zero; total kinetic energy identity $K = \\frac{1}{2}\\mu v_{\\text{rel}}^2 + \\frac{1}{2}m v_c^2$ and total mechanical energy conservation hold (Statement-2 is **True**).",
    solve: "Statement-1 is false, Statement-2 is true. Correct option: **(D)**."
  },
  {
    id: "O-I-22",
    ex: "O-I",
    exLabel: "Exercise O-I",
    num: 22,
    topic: "B",
    qType: "Single Correct",
    question: "Seven identical birds are flying south together at constant velocity. A hunter shoots one of them, which immediately dies and falls to the ground. The other six continue flying south at the original velocity. After the one bird has hit the ground, the centre of mass of all seven birds:",
    options: [
      { text: "(A) continues south at the original speed, but is now located some distance behind the flying birds", correct: false },
      { text: "(B) continues south, but at $6/7$ the original velocity", correct: true },
      { text: "(C) continues south, but at $1/7$ the original velocity", correct: false },
      { text: "(D) stops with the dead bird", correct: false }
    ],
    answer: "(B) continues south, but at $6/7$ the original velocity",
    fbd: {
      caption: "6 birds flying at v (+x south), 1 dead bird stopped on ground",
      shapes: [
        { type: "ground", x1: 15, x2: 285, y: 155, label: "Ground (friction stops dead bird)" },
        { type: "circle", cx: 215, cy: 65, r: 16, label: "6m" },
        { type: "circle", cx: 95, cy: 143, r: 11, fill: "#fecaca", label: "m" },
        { type: "com", cx: 198, cy: 76, label: "COM" }
      ],
      vectors: [
        { kind: "vel", x1: 231, y1: 65, x2: 272, y2: 65, label: "v (6 birds)" },
        { kind: "fric", x1: 95, y1: 154, x2: 65, y2: 154, label: "f_ground", ly: 168, anchor: "end" },
        { kind: "norm", x1: 95, y1: 154, x2: 95, y2: 120, label: "N" },
        { kind: "grav", x1: 95, y1: 143, x2: 95, y2: 174, label: "mg" }
      ]
    },
    forces: [
      { kind: "grav", name: "$mg, 6mg$", desc: "Gravity acts downward on all birds (balanced by lift on flying 6, normal on dead bird)." },
      { kind: "fric", name: "$f_{\\text{ground}}$", desc: "External horizontal ground force bringing the dead bird's velocity to $0$." }
    ],
    ncert: "Using $\\vec{v}_{\\text{com}} = \\frac{\\sum m_i \\vec{v}_i}{\\sum m_i}$ after the dead bird stops on the ground ($v_7 = 0$).",
    xComp: "Taking south as $+x$: 6 birds each have velocity $v$ and 1 bird on ground has velocity $0$:$$v_{\\text{com},x} = \\frac{6m(v) + m(0)}{7m} = \\frac{6}{7}v$$",
    yComp: "All birds are at steady altitudes ($v_y = 0$), so $v_{\\text{com},y} = 0$.",
    solve: "The centre of mass moves south at $\\frac{6}{7}$ of the original velocity. Correct option: **(B)**."
  },
  {
    id: "O-I-23",
    ex: "O-I",
    exLabel: "Exercise O-I",
    num: 23,
    topic: "B",
    qType: "Single Correct",
    question: "A non-zero external force acts on a system of particles. The velocity and acceleration of the centre of mass are found to be $v_0$ and $a_C$ respectively at any instant $t$. It is possible that:\n(i) $v_0 = 0, a_C = 0$   (ii) $v_0 \\neq 0, a_C = 0$   (iii) $v_0 = 0, a_C \\neq 0$   (iv) $v_0 \\neq 0, a_C \\neq 0$",
    options: [
      { text: "(A) (iii) and (iv) are true.", correct: true },
      { text: "(B) (i) and (ii) are true.", correct: false },
      { text: "(C) (i) and (iii) are true.", correct: false },
      { text: "(D) (ii), (iii) and (iv) are true.", correct: false }
    ],
    answer: "(A) (iii) and (iv) are true.",
    fbd: {
      caption: "System with net non-zero external force F_ext ≠ 0",
      shapes: [
        { type: "circle", cx: 150, cy: 105, r: 34, fill: "#eff6ff", label: "System M" },
        { type: "com", cx: 150, cy: 105, label: "COM" }
      ],
      vectors: [
        { kind: "ext", x1: 150, y1: 105, x2: 225, y2: 105, label: "F_ext ≠ 0" },
        { kind: "acc", x1: 150, y1: 95, x2: 210, y2: 95, label: "a_C ≠ 0", ly: 83 },
        { kind: "vel", x1: 150, y1: 120, x2: 195, y2: 148, label: "v₀ (0 or ≠0)" }
      ]
    },
    forces: [
      { kind: "ext", name: "$\\vec{F}_{\\text{ext}} \\neq 0$", desc: "Non-zero net external force acting on the system." }
    ],
    ncert: "By NCERT Newton's Second Law for a system of particles: $\\vec{F}_{\\text{ext}} = M\\vec{a}_C$.",
    xComp: "Since $\\vec{F}_{\\text{ext}} \\neq 0$ and $M > 0$, we must have $\\vec{a}_C \\neq 0$ (so (i) and (ii) with $a_C = 0$ are impossible).",
    yComp: "Instantaneous velocity $\\vec{v}_0$ is independent of $\\vec{a}_C$ at instant $t$ (e.g., at release or turning point $v_0 = 0$; during motion $v_0 \\neq 0$).",
    solve: "Both (iii) $v_0 = 0, a_C \\neq 0$ and (iv) $v_0 \\neq 0, a_C \\neq 0$ are possible. Correct option: **(A)**."
  },
  {
    id: "O-I-24",
    ex: "O-I",
    exLabel: "Exercise O-I",
    num: 24,
    topic: "B",
    qType: "Single Correct",
    question: "Lower surface of a plank is rough and lying at rest on a rough horizontal surface. Upper surface of the plank is smooth and has a smooth hemisphere/sphere placed over it held through a light string as shown. After the string is burnt, trajectory of centre of mass of the sphere is:",
    options: [
      { text: "(A) a circle", correct: false },
      { text: "(B) an ellipse", correct: false },
      { text: "(C) a straight line", correct: true },
      { text: "(D) a parabola", correct: false }
    ],
    answer: "(C) a straight line",
    fbd: {
      caption: "Smooth sphere on smooth plank after string is burnt",
      shapes: [
        { type: "ground", x1: 20, x2: 280, y: 162, label: "Rough floor" },
        { type: "block", x: 65, y: 138, w: 170, h: 24, fill: "#e2e8f0", label: "Plank (smooth top)" },
        { type: "circle", cx: 150, cy: 108, r: 30, fill: "#dbeafe", label: "Sphere" },
        { type: "string", x1: 112, y1: 45, x2: 138, y2: 83, dashed: true, label: "Burnt string" },
        { type: "ceiling", x1: 90, x2: 150, y: 45 },
        { type: "com", cx: 150, cy: 108, label: "COM" }
      ],
      vectors: [
        { kind: "grav", x1: 150, y1: 108, x2: 150, y2: 165, label: "mg" },
        { kind: "norm", x1: 150, y1: 138, x2: 150, y2: 70, label: "N (vertical)" }
      ]
    },
    forces: [
      { kind: "grav", name: "$mg$", desc: "Downward weight along $-y$." },
      { kind: "norm", name: "$N$", desc: "Upward normal reaction from smooth horizontal plank along $+y$." },
      { kind: "fric", name: "$f = 0$", desc: "Zero friction on smooth upper surface ($\\sum F_x = 0$)." }
    ],
    ncert: "After the string burns, only vertical forces act on the sphere (smooth horizontal plank gives zero horizontal force). Initial velocity is zero.",
    xComp: "For the sphere: $\\sum F_x = 0$ and $v_x(0) = 0 \\implies v_x(t) = 0$ and $x(t) = \\text{const}$.",
    yComp: "All forces ($mg$ down, $N$ up) act strictly along the vertical $y$-axis.",
    solve: "Since motion starts from rest and acceleration is strictly vertical (zero horizontal displacement), the COM moves along a vertical **straight line**. Correct option: **(C)**."
  },
  {
    id: "O-I-25",
    ex: "O-I",
    exLabel: "Exercise O-I",
    num: 25,
    topic: "B",
    qType: "Single Correct",
    question: "Two masses $m_1$ and $m_2$ ($m_1 > m_2$) are connected to the ends of a light inextensible string which passes over the surface of a smooth fixed pulley. If the system is released from rest, the acceleration of the centre of mass of the system will be ($g$ = acceleration due to gravity):",
    options: [
      { text: "(A) $\\frac{g(m_1 - m_2)}{(m_1 + m_2)}$", correct: false },
      { text: "(B) $\\frac{g(m_1 - m_2)^2}{(m_1 + m_2)^2}$", correct: true },
      { text: "(C) $\\frac{g(m_1 + m_2)}{(m_1 - m_2)}$", correct: false },
      { text: "(D) $\\frac{g(m_1 + m_2)^2}{(m_1 - m_2)}$", correct: false }
    ],
    answer: "(B) $\\frac{g(m_1 - m_2)^2}{(m_1 + m_2)^2}$",
    fbd: {
      caption: "Atwood machine: m₁ > m₂ on smooth fixed pulley",
      shapes: [
        { type: "ceiling", x1: 110, x2: 190, y: 26 },
        { type: "string", x1: 150, y1: 26, x2: 150, y2: 55 },
        { type: "pulley", cx: 150, cy: 55, r: 18 },
        { type: "string", x1: 132, y1: 55, x2: 132, y2: 115 },
        { type: "string", x1: 168, y1: 55, x2: 168, y2: 120 },
        { type: "block", x: 118, y: 115, w: 28, h: 26, fill: "#dbeafe", label: "m₁" },
        { type: "block", x: 155, y: 120, w: 26, h: 24, fill: "#dcfce7", label: "m₂" }
      ],
      vectors: [
        { kind: "tens", x1: 132, y1: 115, x2: 132, y2: 80, label: "T", anchor: "end" },
        { kind: "tens", x1: 168, y1: 120, x2: 168, y2: 85, label: "T" },
        { kind: "grav", x1: 132, y1: 141, x2: 132, y2: 182, label: "m₁g", anchor: "end" },
        { kind: "grav", x1: 168, y1: 144, x2: 168, y2: 176, label: "m₂g" },
        { kind: "acc", x1: 110, y1: 125, x2: 110, y2: 155, label: "a↓", anchor: "end" },
        { kind: "acc", x1: 190, y1: 140, x2: 190, y2: 110, label: "a↑" }
      ]
    },
    forces: [
      { kind: "grav", name: "$m_1 g, m_2 g$", desc: "Downward weights along $-y$." },
      { kind: "tens", name: "$T$", desc: "Upward string tension on both blocks ($2T$ downward on pulley)." }
    ],
    ncert: "By NCERT Atwood's machine equations and $a_{\\text{com},y} = \\frac{m_1 a_{1y} + m_2 a_{2y}}{m_1 + m_2}$.",
    xComp: "Both blocks move strictly vertically ($a_{1x} = a_{2x} = 0 \\Rightarrow a_{\\text{com},x} = 0$).",
    yComp: "Taking downward as $+y$ for $m_1$ and upward for $m_2$: $m_1 g - T = m_1 a$ and $T - m_2 g = m_2 a$, giving:$$a = \\frac{m_1 - m_2}{m_1 + m_2}g$$With downward $+y$: $a_{1y} = +a$, $a_{2y} = -a$.",
    solve: "$$a_{\\text{com}} = \\frac{m_1(+a) + m_2(-a)}{m_1 + m_2} = \\frac{m_1 - m_2}{m_1 + m_2}a = g\\frac{(m_1 - m_2)^2}{(m_1 + m_2)^2}\\text{ (downward)}$$Correct option: **(B)**."
  },
  {
    id: "O-I-26",
    ex: "O-I",
    exLabel: "Exercise O-I",
    num: 26,
    topic: "B",
    qType: "Single Correct",
    question: "If both the blocks ($1\\text{ kg}$ over $2\\text{ kg}$, $\\mu = 0.1$ between them and $\\mu = 0.2$ with ground) are given together a horizontal velocity towards right, then the subsequent acceleration $a_{\\text{cm}}$ of the centre of mass of the system of blocks equals:",
    options: [
      { text: "(A) $0\\text{ m/s}^2$", correct: false },
      { text: "(B) $\\frac{5}{3}\\text{ m/s}^2$", correct: false },
      { text: "(C) $\\frac{7}{3}\\text{ m/s}^2$", correct: false },
      { text: "(D) $2\\text{ m/s}^2$", correct: true }
    ],
    answer: "(D) $2\\text{ m/s}^2$",
    fbd: {
      caption: "Two-block system moving right on rough ground (μ = 0.2)",
      shapes: [
        { type: "ground", x1: 20, x2: 280, y: 158, label: "Rough floor (μ₂ = 0.2)" },
        { type: "block", x: 105, y: 120, w: 90, h: 38, fill: "#e2e8f0", label: "2 kg" },
        { type: "block", x: 120, y: 86, w: 60, h: 34, fill: "#dbeafe", label: "1 kg" }
      ],
      vectors: [
        { kind: "grav", x1: 150, y1: 103, x2: 150, y2: 175, label: "3g = 30N", lx: 156, ly: 176 },
        { kind: "norm", x1: 132, y1: 158, x2: 132, y2: 54, label: "N₂=30N", anchor: "end" },
        { kind: "fric", x1: 105, y1: 156, x2: 52, y2: 156, label: "f_ground=6N", ly: 146, anchor: "end" },
        { kind: "vel", x1: 196, y1: 112, x2: 252, y2: 112, label: "v (right)" }
      ]
    },
    forces: [
      { kind: "grav", name: "$1g, 2g$", desc: "Total downward weight $(1+2)g = 30\\text{ N}$ along $-y$." },
      { kind: "norm", name: "$N_1, N_2$", desc: "Internal normal $N_1 = 10\\text{ N}$; ground normal $N_2 = 30\\text{ N}$ along $+y$." },
      { kind: "fric", name: "$f_{\\text{ground}}$", desc: "External kinetic friction $\\mu_2 N_2 = 0.2(30) = 6\\text{ N}$ leftwards ($-x$). Friction between blocks is internal." }
    ],
    ncert: "By NCERT system equation $M\\vec{a}_{\\text{com}} = \\sum \\vec{F}_{\\text{ext}}$: internal friction between $1\\text{ kg}$ and $2\\text{ kg}$ cancels in pairs.",
    xComp: "Only external horizontal force is ground kinetic friction opposing rightward motion:$$\\sum F_{\\text{ext},x} = -\\mu_2(m_1 + m_2)g = -0.2(3)(10) = -6\\text{ N}$$",
    yComp: "Vertically, $N_2 = (m_1 + m_2)g = 30\\text{ N}$, so $\\sum F_y = 0 \\Rightarrow a_{\\text{com},y} = 0$.",
    solve: "$$|a_{\\text{cm}}| = \\frac{|\\sum F_{\\text{ext},x}|}{m_1 + m_2} = \\frac{6}{3} = 2\\text{ m/s}^2$$Correct option: **(D)**."
  },
  {
    id: "O-I-27",
    ex: "O-I",
    exLabel: "Exercise O-I",
    num: 27,
    topic: "B",
    qType: "Single Correct",
    question: "Two particles of equal masses have velocities $\\vec{v}_1 = 4\\hat{i}$ and $\\vec{v}_2 = 4\\hat{j}$. First particle has an acceleration $\\vec{a}_1 = (5\\hat{i} + 5\\hat{j})\\text{ m s}^{-2}$ while the acceleration of the other particle is zero. The centre of mass of the two particles moves in a path of:",
    options: [
      { text: "(A) Straight line", correct: true },
      { text: "(B) Parabola", correct: false },
      { text: "(C) Circle", correct: false },
      { text: "(D) Ellipse", correct: false }
    ],
    answer: "(A) Straight line",
    fbd: {
      caption: "Equal masses: v_cm and a_cm are collinear (along î + ĵ)",
      shapes: [
        { type: "circle", cx: 80, cy: 135, r: 11, label: "m" },
        { type: "circle", cx: 205, cy: 135, r: 11, label: "m" },
        { type: "com", cx: 142, cy: 135, label: "COM" }
      ],
      vectors: [
        { kind: "vel", x1: 91, y1: 135, x2: 130, y2: 135, label: "v₁=4î", ly: 150 },
        { kind: "vel", x1: 205, y1: 124, x2: 205, y2: 84, label: "v₂=4ĵ" },
        { kind: "acc", x1: 80, y1: 124, x2: 118, y2: 86, label: "a₁=5(î+ĵ)" },
        { kind: "vel", x1: 142, y1: 135, x2: 184, y2: 93, label: "v_cm ∥ a_cm" }
      ]
    },
    forces: [
      { kind: "ext", name: "$m\\vec{a}_1$", desc: "Net external force $m(5\\hat{i} + 5\\hat{j})$ acting on first particle." }
    ],
    ncert: "A particle (or COM) moves in a straight line if initial velocity $\\vec{v}_{\\text{com}}$ is parallel to constant acceleration $\\vec{a}_{\\text{com}}$.",
    xComp: "$$v_{\\text{com},x} = \\frac{4 + 0}{2} = 2\\text{ m/s}, \\quad a_{\\text{com},x} = \\frac{5 + 0}{2} = 2.5\\text{ m/s}^2$$",
    yComp: "$$v_{\\text{com},y} = \\frac{0 + 4}{2} = 2\\text{ m/s}, \\quad a_{\\text{com},y} = \\frac{5 + 0}{2} = 2.5\\text{ m/s}^2$$",
    solve: "$$\\vec{v}_{\\text{com}} = 2(\\hat{i} + \\hat{j}), \\quad \\vec{a}_{\\text{com}} = 2.5(\\hat{i} + \\hat{j})$$Since $\\vec{v}_{\\text{com}} \\parallel \\vec{a}_{\\text{com}}$ and $\\vec{a}_{\\text{com}}$ is constant, COM travels along a **straight line**. Correct option: **(A)**."
  },
  {
    id: "O-I-28",
    ex: "O-I",
    exLabel: "Exercise O-I",
    num: 28,
    topic: "B",
    qType: "Single Correct",
    question: "A projectile is projected in $x$-$y$ plane with velocity $v_0$. At top most point of its trajectory projectile explodes into two identical fragments. Both the fragments land simultaneously on ground and stick there. Taking point of projection as origin and $R$ as range of projectile if explosion had not taken place, which of the following can NOT be position vectors of two pieces, when they land on ground?",
    options: [
      { text: "(A) $\\frac{R}{2}\\hat{i}, \\frac{3R}{2}\\hat{i}$", correct: false },
      { text: "(B) $0\\hat{i}, 2R\\hat{i}$", correct: false },
      { text: "(C) $R\\hat{i} - R\\hat{k}, R\\hat{i} + R\\hat{k}$", correct: false },
      { text: "(D) $2R\\hat{i} + \\frac{R}{2}\\hat{k}, R\\hat{i} - \\frac{R}{2}\\hat{k}$", correct: true }
    ],
    answer: "(D) $2R\\hat{i} + \\frac{R}{2}\\hat{k}, R\\hat{i} - \\frac{R}{2}\\hat{k}$",
    fbd: {
      caption: "Explosion at peak: COM still follows unperturbed parabola to (R,0,0)",
      shapes: [
        { type: "ground", x1: 15, x2: 285, y: 155, label: "Ground (y = 0)" },
        { type: "path", d: "M 40,155 Q 145,20 250,155", dashed: true, color: "#0f172a", label: "COM path" },
        { type: "circle", cx: 145, cy: 87, r: 9, fill: "#fef3c7", label: "M" },
        { type: "com", cx: 250, cy: 155, dx: -15, dy: -16, label: "COM lands at R" }
      ],
      vectors: [
        { kind: "vel", x1: 40, y1: 155, x2: 75, y2: 105, label: "v₀" },
        { kind: "grav", x1: 145, y1: 96, x2: 145, y2: 138, label: "Mg" },
        { kind: "impulse", x1: 145, y1: 87, x2: 185, y2: 87, label: "J_exp" },
        { kind: "impulse", x1: 145, y1: 87, x2: 105, y2: 87, label: "-J_exp", anchor: "end" }
      ]
    },
    forces: [
      { kind: "grav", name: "$Mg$", desc: "Only external force is gravity ($-y$), so $\\vec{a}_{\\text{com}} = -g\\hat{j}$." },
      { kind: "impulse", name: "$\\pm\\vec{J}_{\\text{exp}}$", desc: "Internal explosion impulses cancel pairwise; COM landing point remains $(R, 0, 0)$." }
    ],
    ncert: "Internal explosion does not change the motion of the COM. Since both pieces land simultaneously, at landing time $\\vec{r}_{\\text{com}} = \\frac{\\vec{r}_1 + \\vec{r}_2}{2} = R\\hat{i}$.",
    xComp: "Check $\\frac{x_1 + x_2}{2} = R$: (A) $\\frac{R/2 + 3R/2}{2} = R$; (B) $\\frac{0+2R}{2}=R$; (C) $\\frac{R+R}{2}=R$; (D) $\\frac{2R + R}{2} = 1.5R \\neq R$!",
    yComp: "Simultaneous landing means both pieces have $y = 0$ at landing and $v_{1y}' = v_{2y}' = 0$ at peak, while $z_{\\text{com}} = \\frac{z_1+z_2}{2} = 0$.",
    solve: "Option **(D)** gives $x_{\\text{com}} = 1.5R \\neq R$, which violates COM motion. Correct option: **(D)**."
  },
  {
    id: "O-I-29",
    ex: "O-I",
    exLabel: "Exercise O-I",
    num: 29,
    topic: "B",
    qType: "Single Correct",
    question: "A shell in flight explodes into $n$ equal fragments, $k$ of the fragments reach the ground earlier than the other fragments. The acceleration of their centre of mass subsequently will be:",
    options: [
      { text: "(A) $g$", correct: false },
      { text: "(B) $(n - k)g$", correct: false },
      { text: "(C) $\\frac{(n - k)g}{k}$", correct: false },
      { text: "(D) $\\frac{(n - k)}{n}g$", correct: true }
    ],
    answer: "(D) $\\frac{(n - k)}{n}g$",
    fbd: {
      caption: "k fragments resting on ground (a=0); (n−k) falling in air (a=g)",
      shapes: [
        { type: "ground", x1: 15, x2: 285, y: 158, label: "Ground stops k fragments" },
        { type: "circle", cx: 85, cy: 148, r: 9, fill: "#e2e8f0", label: "k" },
        { type: "circle", cx: 205, cy: 75, r: 12, fill: "#dbeafe", label: "n−k" }
      ],
      vectors: [
        { kind: "grav", x1: 85, y1: 148, x2: 85, y2: 180, label: "kmg" },
        { kind: "norm", x1: 85, y1: 158, x2: 85, y2: 118, label: "N=kmg" },
        { kind: "grav", x1: 205, y1: 87, x2: 205, y2: 135, label: "(n−k)mg" },
        { kind: "acc", x1: 225, y1: 75, x2: 225, y2: 118, label: "g" }
      ]
    },
    forces: [
      { kind: "grav", name: "$n m g$", desc: "Total weight downwards ($-y$)." },
      { kind: "norm", name: "$N = kmg$", desc: "Normal force from ground balancing the $k$ landed fragments ($+y$)." }
    ],
    ncert: "Using $\\vec{a}_{\\text{com}} = \\frac{\\sum m_i \\vec{a}_i}{\\sum m_i}$ (or $\\frac{\\sum \\vec{F}_{\\text{ext}}}{M}$).",
    xComp: "No horizontal forces act after landing ($a_x = 0$).",
    yComp: "The $k$ grounded pieces have $a_y = 0$, while the remaining $(n-k)$ airborne pieces each accelerate downward at $g$:$$a_{\\text{com},y} = \\frac{k m(0) + (n-k)m(g)}{n m} = \\frac{n - k}{n}g$$",
    solve: "$$a_{\\text{com}} = \\frac{(n - k)}{n}g$$Correct option: **(D)**."
  },
  {
    id: "O-I-30",
    ex: "O-I",
    exLabel: "Exercise O-I",
    num: 30,
    topic: "B",
    qType: "Single Correct",
    question: "A body of mass $m$ is dropped and another body of mass $M$ is projected vertically up with speed $u$ simultaneously from the top of a tower of height $H$. If the body reaches the highest point before the dropped body reaches the ground, then maximum height raised by the centre of mass of the system from ground is:",
    options: [
      { text: "(A) $H + \\frac{u^2}{2g}$", correct: false },
      { text: "(B) $\\frac{u^2}{2g}$", correct: false },
      { text: "(C) $H + \\frac{1}{2g}\\left(\\frac{Mu}{m+M}\\right)^2$", correct: true },
      { text: "(D) $H + \\frac{1}{2g}\\left(\\frac{mu}{m+M}\\right)^2$", correct: false }
    ],
    answer: "(C) $H + \\frac{1}{2g}\\left(\\frac{Mu}{m+M}\\right)^2$",
    fbd: {
      caption: "Mass m dropped, mass M thrown up at u from height H",
      shapes: [
        { type: "ground", x1: 15, x2: 285, y: 170, label: "Ground (y = 0)" },
        { type: "block", x: 95, y: 105, w: 110, h: 65, fill: "#e2e8f0", label: "Tower (height H)" },
        { type: "circle", cx: 120, cy: 92, r: 10, label: "m" },
        { type: "circle", cx: 180, cy: 92, r: 12, label: "M" },
        { type: "com", cx: 155, cy: 92, label: "COM" }
      ],
      vectors: [
        { kind: "vel", x1: 180, y1: 80, x2: 180, y2: 36, label: "u↑" },
        { kind: "grav", x1: 120, y1: 102, x2: 120, y2: 136, label: "mg", anchor: "end" },
        { kind: "grav", x1: 180, y1: 104, x2: 180, y2: 142, label: "Mg" },
        { kind: "acc", x1: 155, y1: 92, x2: 155, y2: 130, label: "a_cm=g↓" }
      ]
    },
    forces: [
      { kind: "grav", name: "$mg, Mg$", desc: "Only gravity acts on both bodies in air ($\\sum F_{\\text{ext},y} = -(m+M)g$)." }
    ],
    ncert: "While both masses are in air, $\\vec{a}_{\\text{com}} = -g\\hat{j}$ and $v_{\\text{com},y}(0) = \\frac{m(0) + M(u)}{m + M}$.",
    xComp: "All motion is vertical along $y$-axis ($v_x = 0$).",
    yComp: "Initial COM height is $y_{\\text{com}}(0) = H$. Initial upward COM velocity is $v_{\\text{com},y} = \\frac{Mu}{m+M}$. Since $t_{\\text{com,peak}} = \\frac{Mu}{(m+M)g} < \\frac{u}{g} < t_{\\text{drop}}$, both are still in air when COM reaches its peak!",
    solve: "$$y_{\\text{com,max}} = H + \\frac{v_{\\text{com},y}^2}{2g} = H + \\frac{1}{2g}\\left(\\frac{Mu}{m+M}\\right)^2$$Correct option: **(C)**."
  },
  {
    id: "O-I-31",
    ex: "O-I",
    exLabel: "Exercise O-I",
    num: 31,
    topic: "C",
    qType: "Single Correct",
    question: "A system of $N$ particles is free from any external forces. Which of the following is true for the magnitude of the total momentum of the system?",
    options: [
      { text: "(A) It must be zero", correct: false },
      { text: "(B) It could be non-zero, but it must be constant", correct: true },
      { text: "(C) It could be non-zero, and it might not be constant", correct: false },
      { text: "(D) The answer depends on the nature of the internal forces in the system", correct: false }
    ],
    answer: "(B) It could be non-zero, but it must be constant",
    fbd: {
      caption: "Isolated N-particle system (F_ext = 0)",
      shapes: [
        { type: "circle", cx: 150, cy: 102, r: 44, fill: "#f8fafc", dashed: true, label: "" },
        { type: "circle", cx: 128, cy: 90, r: 10, label: "m₁" },
        { type: "circle", cx: 174, cy: 114, r: 12, label: "m₂" },
        { type: "com", cx: 152, cy: 102, label: "COM" }
      ],
      vectors: [
        { kind: "ext", x1: 128, y1: 90, x2: 155, y2: 104, label: "F₁₂", ly: 86 },
        { kind: "ext", x1: 174, y1: 114, x2: 147, y2: 100, label: "F₂₁", ly: 128 },
        { kind: "vel", x1: 152, y1: 102, x2: 222, y2: 68, label: "P_total = const" }
      ]
    },
    forces: [
      { kind: "ext", name: "$\\vec{F}_{ij} = -\\vec{F}_{ji}$", desc: "Internal Newton's 3rd law pairs cancel out; $\\sum \\vec{F}_{\\text{ext}} = 0$." }
    ],
    ncert: "NCERT Law of Conservation of Linear Momentum: $\\frac{d\\vec{P}_{\\text{total}}}{dt} = \\vec{F}_{\\text{ext}} = 0 \\implies \\vec{P}_{\\text{total}} = \\text{constant}$.",
    xComp: "$P_x = \\sum m_i v_{ix} = \\text{constant}$ (may be non-zero depending on initial conditions).",
    yComp: "$P_y = \\sum m_i v_{iy} = \\text{constant}$ (and $P_z = \\text{constant}$).",
    solve: "Since $\\vec{P}_{\\text{total}}$ is a constant vector (zero or non-zero), its magnitude $|\\vec{P}_{\\text{total}}|$ could be non-zero, **but must be constant**. Correct option: **(B)**."
  },
  {
    id: "O-I-32",
    ex: "O-I",
    exLabel: "Exercise O-I",
    num: 32,
    topic: "C",
    qType: "Single Correct",
    question: "A system of $N$ particles is free from any external forces. Which of the following must be true for the sum of the magnitudes of the momenta of the individual particles in the system?",
    options: [
      { text: "(A) It must be zero", correct: false },
      { text: "(B) It could be non-zero, but it must be constant", correct: false },
      { text: "(C) It could be non-zero, and it might not be constant", correct: true },
      { text: "(D) It could be zero, even if the magnitude of the total momentum is not zero", correct: false }
    ],
    answer: "(C) It could be non-zero, and it might not be constant",
    fbd: {
      caption: "Sum of magnitudes Σ|p_i| can change via internal forces",
      shapes: [
        { type: "circle", cx: 90, cy: 105, r: 13, label: "m₁" },
        { type: "spring", x1: 103, y1: 105, x2: 197, y2: 105, label: "Internal spring" },
        { type: "circle", cx: 210, cy: 105, r: 13, label: "m₂" }
      ],
      vectors: [
        { kind: "vel", x1: 77, y1: 105, x2: 38, y2: 105, label: "p₁" },
        { kind: "vel", x1: 223, y1: 105, x2: 262, y2: 105, label: "p₂" }
      ]
    },
    forces: [
      { kind: "spring", name: "$kx$", desc: "Internal spring/explosion forces change individual $|\\vec{p}_i|$ while preserving $\\sum \\vec{p}_i$." }
    ],
    ncert: "Vector sum $\\sum \\vec{p}_i$ is conserved when $\\vec{F}_{\\text{ext}} = 0$, NOT the scalar sum $\\sum |\\vec{p}_i|$.",
    xComp: "Example: a compressed spring between two masses at rest ($\\sum |p_i| = 0$) releases them with opposite momenta $+p$ and $-p$, so $\\sum |p_i| = 2p > 0$!",
    yComp: "Similarly in $y$, an inelastic collision or internal potential release changes $\\sum |p_i|$ even though $\\sum \\vec{p}_i = \\text{const}$.",
    solve: "The sum of magnitudes $\\sum |\\vec{p}_i|$ could be non-zero and **might not be constant**. Correct option: **(C)**."
  },
  {
    id: "O-I-33",
    ex: "O-I",
    exLabel: "Exercise O-I",
    num: 33,
    topic: "C",
    qType: "Single Correct",
    question: "A body of mass $4\\text{ kg}$ is acted on by a force which varies as shown in the graph below ($F = 10\\text{ N}$ from $t=0$ to $5\\text{ s}$, then decreases linearly to $0$ at $t=9\\text{ s}$). The momentum acquired is:",
    options: [
      { text: "(A) $280\\text{ N-s}$", correct: false },
      { text: "(B) $140\\text{ N-s}$", correct: false },
      { text: "(C) $70\\text{ N-s}$", correct: true },
      { text: "(D) $210\\text{ N-s}$", correct: false }
    ],
    answer: "(C) $70\\text{ N-s}$",
    fbd: {
      caption: "Impulse = Area under Force–Time curve (F_x vs t)",
      shapes: [
        { type: "polygon", points: "60,150 60,65 160,65 240,150", fill: "#dbeafe", label: "Area = 70 N·s" },
        { type: "line", x1: 160, y1: 65, x2: 160, y2: 150, dashed: true },
        { type: "text", x: 110, y: 115, text: "5×10 = 50", bold: true },
        { type: "text", x: 192, y: 128, text: "½(4)(10)=20", bold: true },
        { type: "text", x: 245, y: 164, text: "t = 9s", bold: true }
      ],
      vectors: [
        { kind: "ext", x1: 60, y1: 150, x2: 265, y2: 150, label: "t(s)", ly: 164 },
        { kind: "ext", x1: 60, y1: 150, x2: 60, y2: 35, label: "F(N)", lx: 42 }
      ],
      axes: false
    },
    forces: [
      { kind: "ext", name: "$F(t)$", desc: "Time-varying external force imparting impulse $J = \\int F\\, dt$." }
    ],
    ncert: "By NCERT Impulse-Momentum theorem: $\\Delta \\vec{p} = \\vec{J} = \\int \\vec{F}\\, dt$ = Area under $F$–$t$ graph.",
    xComp: "Along the line of force ($x$-axis):$$\\Delta p_x = \\text{Area}_{0\\to 5} + \\text{Area}_{5\\to 9} = (10 \\times 5) + \\frac{1}{2}(9 - 5)(10)$$",
    yComp: "Force acts along one direction ($F_y = 0 \\implies \\Delta p_y = 0$).",
    solve: "$$\\Delta p = 50 + 20 = 70\\text{ N-s}$$Correct option: **(C)**."
  },
  {
    id: "O-I-34",
    ex: "O-I",
    exLabel: "Exercise O-I",
    num: 34,
    topic: "C",
    qType: "Single Correct",
    question: "Three interacting particles of masses $100\\text{ g}$, $200\\text{ g}$ and $400\\text{ g}$ each have a velocity of $20\\text{ m/s}$ magnitude along the positive direction of $x$-axis, $y$-axis and $z$-axis. Due to force of interaction the third particle stops moving. The velocity of the second particle is $(10\\hat{j} + 5\\hat{k})$. What is the velocity of the first particle?",
    options: [
      { text: "(A) $20\\hat{i} + 20\\hat{j} + 70\\hat{k}$", correct: true },
      { text: "(B) $10\\hat{i} + 20\\hat{j} + 8\\hat{k}$", correct: false },
      { text: "(C) $30\\hat{i} + 10\\hat{j} + 7\\hat{k}$", correct: false },
      { text: "(D) $15\\hat{i} + 5\\hat{j} + 60\\hat{k}$", correct: false }
    ],
    answer: "(A) $20\\hat{i} + 20\\hat{j} + 70\\hat{k}$",
    fbd: {
      caption: "Isolated 3-particle interaction: Σp_initial = Σp_final",
      shapes: [
        { type: "circle", cx: 80, cy: 115, r: 10, label: "0.1" },
        { type: "circle", cx: 150, cy: 115, r: 12, label: "0.2" },
        { type: "circle", cx: 220, cy: 115, r: 15, label: "0.4" }
      ],
      vectors: [
        { kind: "vel", x1: 90, y1: 115, x2: 130, y2: 115, label: "20î" },
        { kind: "vel", x1: 150, y1: 103, x2: 150, y2: 55, label: "20ĵ" },
        { kind: "vel", x1: 220, y1: 100, x2: 255, y2: 75, label: "20k̂" }
      ]
    },
    forces: [
      { kind: "ext", name: "$F_{\\text{int}}$", desc: "Only mutual internal interaction forces act ($\\sum \\vec{F}_{\\text{ext}} = 0$)." }
    ],
    ncert: "Because only internal forces act, total linear momentum $\\vec{P}$ is conserved independently in $x, y, z$.",
    xComp: "$$0.1(20) + 0 + 0 = 0.1 v_{1x} + 0.2(0) + 0.4(0) \\implies v_{1x} = 20\\text{ m/s}$$",
    yComp: "$$0 + 0.2(20) + 0 = 0.1 v_{1y} + 0.2(10) + 0 \\implies 4 = 0.1 v_{1y} + 2 \\implies v_{1y} = 20\\text{ m/s}$$And in $z$: $0.4(20) = 0.1 v_{1z} + 0.2(5) \\implies 8 = 0.1 v_{1z} + 1 \\implies v_{1z} = 70\\text{ m/s}$.",
    solve: "$$\\vec{v}_1 = (20\\hat{i} + 20\\hat{j} + 70\\hat{k})\\text{ m/s}$$Correct option: **(A)**."
  },
  {
    id: "O-I-35",
    ex: "O-I",
    exLabel: "Exercise O-I",
    num: 35,
    topic: "C",
    qType: "Single Correct",
    question: "Three identical particles moving with velocities $v_0\\hat{i}$, $-3v_0\\hat{j}$ and $5v_0\\hat{k}$ collide successively with each other in such a way that they form a single particle. The velocity of resultant particle in $\\hat{i}, \\hat{j}, \\hat{k}$ form is:",
    options: [
      { text: "(A) $v_0(\\hat{i} - 3\\hat{j} + 5\\hat{k})$", correct: false },
      { text: "(B) $\\frac{v_0}{3}(\\hat{i} - 3\\hat{j} + 5\\hat{k})$", correct: true },
      { text: "(C) $\\frac{v_0}{2}(\\hat{i} - 3\\hat{j} + 5\\hat{k})$", correct: false },
      { text: "(D) $\\frac{v_0}{3}(\\hat{i} + 3\\hat{j} + 5\\hat{k})$", correct: false }
    ],
    answer: "(B) $\\frac{v_0}{3}(\\hat{i} - 3\\hat{j} + 5\\hat{k})$",
    fbd: {
      caption: "3 equal masses m coalesce with F_ext = 0",
      shapes: [
        { type: "circle", cx: 70, cy: 105, r: 11, label: "m" },
        { type: "circle", cx: 130, cy: 60, r: 11, label: "m" },
        { type: "circle", cx: 130, cy: 145, r: 11, label: "m" },
        { type: "circle", cx: 225, cy: 105, r: 17, fill: "#dcfce7", label: "3m" }
      ],
      vectors: [
        { kind: "vel", x1: 81, y1: 105, x2: 128, y2: 105, label: "v₀î" },
        { kind: "vel", x1: 130, y1: 71, x2: 130, y2: 102, label: "-3v₀ĵ" },
        { kind: "vel", x1: 130, y1: 134, x2: 158, y2: 112, label: "5v₀k̂" },
        { kind: "vel", x1: 242, y1: 105, x2: 278, y2: 85, label: "v_f" }
      ]
    },
    forces: [
      { kind: "impulse", name: "$J_{\\text{int}}$", desc: "Internal collision impulses cancel; zero external force ($\\vec{v}_{\\text{com}} = \\text{const}$)." }
    ],
    ncert: "Final merged particle moves with the unchanged centre-of-mass velocity $\\vec{v}_{\\text{com}} = \\frac{\\sum m\\vec{v}_i}{3m}$.",
    xComp: "$$3m\\, v_{fx} = m v_0 \\implies v_{fx} = \\frac{v_0}{3}$$",
    yComp: "$$3m\\, v_{fy} = m(-3v_0) \\implies v_{fy} = -v_0$$And along $z$: $3m\\, v_{fz} = m(5v_0) \\implies v_{fz} = \\frac{5v_0}{3}$.",
    solve: "$$\\vec{v}_f = \\frac{v_0}{3}(\\hat{i} - 3\\hat{j} + 5\\hat{k})$$Correct option: **(B)**."
  },
  {
    id: "O-I-36",
    ex: "O-I",
    exLabel: "Exercise O-I",
    num: 36,
    topic: "C",
    qType: "Single Correct",
    question: "Two blocks of masses $m$ and $M$ are moving with speeds $v_1$ and $v_2$ ($v_1 > v_2$) in the same direction on the frictionless surface respectively, $M$ being ahead of $m$. An ideal spring of force constant $k$ is attached to the backside of $M$ (as shown). The maximum compression of the spring when the block collides is:",
    options: [
      { text: "(A) $v_1 \\sqrt{\\frac{m}{k}}$", correct: false },
      { text: "(B) $v_2 \\sqrt{\\frac{M}{k}}$", correct: false },
      { text: "(C) $(v_1 - v_2)\\sqrt{\\frac{mM}{(M+m)K}}$", correct: true },
      { text: "(D) None of above is correct", correct: false }
    ],
    answer: "(C) $(v_1 - v_2)\\sqrt{\\frac{mM}{(M+m)K}}$",
    fbd: {
      caption: "Mass m catches M + spring at max compression (both at v_cm)",
      shapes: [
        { type: "ground", x1: 15, x2: 285, y: 150, label: "Frictionless horizontal surface" },
        { type: "block", x: 55, y: 112, w: 40, h: 38, fill: "#dbeafe", label: "m" },
        { type: "spring", x1: 95, y1: 131, x2: 165, y2: 131, label: "K" },
        { type: "block", x: 165, y: 105, w: 54, h: 45, fill: "#e2e8f0", label: "M" }
      ],
      vectors: [
        { kind: "grav", x1: 75, y1: 150, x2: 75, y2: 180, label: "mg", anchor: "end" },
        { kind: "norm", x1: 75, y1: 112, x2: 75, y2: 78, label: "N₁" },
        { kind: "grav", x1: 192, y1: 150, x2: 192, y2: 185, label: "Mg" },
        { kind: "norm", x1: 192, y1: 105, x2: 192, y2: 65, label: "N₂" },
        { kind: "spring", x1: 95, y1: 131, x2: 68, y2: 131, label: "Kx", ly: 100, anchor: "end" },
        { kind: "spring", x1: 165, y1: 131, x2: 192, y2: 131, label: "Kx", ly: 96 },
        { kind: "vel", x1: 55, y1: 92, x2: 102, y2: 92, label: "v₁" },
        { kind: "vel", x1: 219, y1: 92, x2: 255, y2: 92, label: "v₂" }
      ]
    },
    forces: [
      { kind: "grav", name: "$mg, Mg$", desc: "Weights along $-y$." },
      { kind: "norm", name: "$N_1, N_2$", desc: "Normal reactions along $+y$." },
      { kind: "spring", name: "$Kx$", desc: "Internal spring force (left on $m$, right on $M$; $\\sum F_{\\text{ext},x} = 0$)." }
    ],
    ncert: "Smooth surface implies $p_x$ is conserved and spring force is conservative (mechanical energy conserved). At max compression, $v_{\\text{rel}} = 0$ ($v_1' = v_2' = v_{\\text{com}}$).",
    xComp: "In $x$, $m v_1 + M v_2 = (m+M)v_{\\text{com}} \\implies v_{\\text{com}} = \\frac{mv_1 + Mv_2}{m+M}$.",
    yComp: "Vertical forces cancel ($N_1 = mg, N_2 = Mg$), $\\sum F_y = 0$.",
    solve: "Loss in kinetic energy (equal to $\\frac{1}{2}\\mu v_{\\text{rel}}^2$) converts into spring potential energy:$$\\frac{1}{2}\\left(\\frac{mM}{m+M}\\right)(v_1 - v_2)^2 = \\frac{1}{2}K x_{\\max}^2 \\implies x_{\\max} = (v_1 - v_2)\\sqrt{\\frac{mM}{(M+m)K}}$$Correct option: **(C)**."
  },
  {
    id: "O-I-37",
    ex: "O-I",
    exLabel: "Exercise O-I",
    num: 37,
    topic: "C",
    qType: "Single Correct",
    question: "Two blocks of mass $3\\text{ kg}$ and $6\\text{ kg}$ respectively are placed on a smooth horizontal surface. They are connected by a light spring of force constant $k = 200\\text{ N/m}$. Initially the spring is unstretched. The indicated velocities ($1.0\\text{ m/s}$ left on $3\\text{ kg}$, $2.0\\text{ m/s}$ right on $6\\text{ kg}$) are imparted to the blocks. Find the maximum extension of the spring.",
    options: [
      { text: "(A) $30\\text{ cm}$", correct: true },
      { text: "(B) $10\\text{ cm}$", correct: false },
      { text: "(C) $15\\sqrt{2}\\text{ cm}$", correct: false },
      { text: "(D) $15\\text{ cm}$", correct: false }
    ],
    answer: "(A) $30\\text{ cm}$",
    fbd: {
      caption: "3 kg moving left (1 m/s) and 6 kg moving right (2 m/s)",
      shapes: [
        { type: "ground", x1: 15, x2: 285, y: 152, label: "Smooth floor" },
        { type: "block", x: 55, y: 114, w: 46, h: 38, fill: "#dbeafe", label: "3 kg" },
        { type: "spring", x1: 101, y1: 133, x2: 185, y2: 133, label: "k=200 N/m" },
        { type: "block", x: 185, y: 110, w: 54, h: 42, fill: "#e2e8f0", label: "6 kg" }
      ],
      vectors: [
        { kind: "vel", x1: 85, y1: 98, x2: 45, y2: 98, label: "1.0 m/s", anchor: "end" },
        { kind: "vel", x1: 205, y1: 96, x2: 255, y2: 96, label: "2.0 m/s" },
        { kind: "spring", x1: 101, y1: 133, x2: 128, y2: 133, label: "kx", ly: 123 },
        { kind: "spring", x1: 185, y1: 133, x2: 158, y2: 133, label: "kx", ly: 123, anchor: "end" },
        { kind: "grav", x1: 78, y1: 152, x2: 78, y2: 182, label: "3g" },
        { kind: "grav", x1: 212, y1: 152, x2: 212, y2: 186, label: "6g" },
        { kind: "norm", x1: 78, y1: 114, x2: 78, y2: 76, label: "N₁" },
        { kind: "norm", x1: 212, y1: 110, x2: 212, y2: 68, label: "N₂" }
      ]
    },
    forces: [
      { kind: "grav", name: "$3g, 6g$", desc: "Weights along $-y$." },
      { kind: "norm", name: "$N_1, N_2$", desc: "Normal reactions along $+y$." },
      { kind: "spring", name: "$kx$", desc: "Internal restoring spring tension pulling inward during extension ($\\sum F_{\\text{ext},x} = 0$)." }
    ],
    ncert: "Using COM frame energy: at maximum extension, relative velocity $v_{\\text{rel}} = 0$, so $\\frac{1}{2}\\mu v_{\\text{rel,i}}^2 = \\frac{1}{2}k x_{\\max}^2$.",
    xComp: "Taking right as $+x$: $v_{1x} = -1.0\\text{ m/s}$, $v_{2x} = +2.0\\text{ m/s}$, so $v_{\\text{rel},x} = 2.0 - (-1.0) = 3.0\\text{ m/s}$, and $v_{\\text{com},x} = \\frac{3(-1)+6(2)}{9} = +1\\text{ m/s}$.",
    yComp: "Vertical forces cancel ($N_1 = 3g, N_2 = 6g$), no vertical displacement.",
    solve: "Reduced mass $\\mu = \\frac{3 \\times 6}{3 + 6} = 2\\text{ kg}$.$$\\frac{1}{2}(2)(3.0)^2 = \\frac{1}{2}(200)x_{\\max}^2 \\implies 9 = 100 x_{\\max}^2 \\implies x_{\\max} = 0.3\\text{ m} = 30\\text{ cm}$$Correct option: **(A)**."
  }
];
