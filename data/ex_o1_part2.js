window.EX_O1_PART2 = [
  {
    id: "O-I-38",
    ex: "O-I",
    exLabel: "Exercise O-I",
    num: 38,
    topic: "C",
    qType: "Single Correct",
    question: "A light spring of spring constant $k$ is kept compressed between two blocks of masses $m$ and $M$ on a smooth horizontal surface. When released, the blocks acquire velocities in opposite directions. The spring loses contact with the blocks when it acquires natural length. If the spring was initially compressed through a distance $x$, find the final speed of $M$.",
    options: [
      { text: "(A) $V = x\\sqrt{\\frac{km}{M(M+m)}}$", correct: true },
      { text: "(B) $V = \\sqrt{\\frac{k}{m+M}}x$", correct: false },
      { text: "(C) $V = \\sqrt{\\frac{kM}{m(M+m)}}x$", correct: false },
      { text: "(D) None of these", correct: false }
    ],
    answer: "(A) $V = x\\sqrt{\\frac{km}{M(M+m)}}$",
    fbd: {
      caption: "Compressed spring releases blocks m and M on smooth floor",
      shapes: [
        { type: "ground", x1: 15, x2: 285, y: 152, label: "Smooth horizontal floor" },
        { type: "block", x: 60, y: 112, w: 42, h: 40, fill: "#dbeafe", label: "m" },
        { type: "spring", x1: 102, y1: 132, x2: 184, y2: 132, label: "k" },
        { type: "block", x: 184, y: 108, w: 54, h: 44, fill: "#e2e8f0", label: "M" }
      ],
      vectors: [
        { kind: "spring", x1: 102, y1: 132, x2: 65, y2: 132, label: "kx", ly: 103, anchor: "end" },
        { kind: "spring", x1: 184, y1: 132, x2: 222, y2: 132, label: "kx", ly: 100 },
        { kind: "vel", x1: 60, y1: 95, x2: 28, y2: 95, label: "v₁", anchor: "end" },
        { kind: "vel", x1: 238, y1: 95, x2: 274, y2: 95, label: "V" },
        { kind: "grav", x1: 81, y1: 152, x2: 81, y2: 182, label: "mg" },
        { kind: "grav", x1: 211, y1: 152, x2: 211, y2: 185, label: "Mg" },
        { kind: "norm", x1: 81, y1: 112, x2: 81, y2: 76, label: "N₁" },
        { kind: "norm", x1: 211, y1: 108, x2: 211, y2: 68, label: "N₂" }
      ]
    },
    forces: [
      { kind: "grav", name: "$mg, Mg$", desc: "Weights along $-y$." },
      { kind: "norm", name: "$N_1, N_2$", desc: "Normal reactions from smooth floor along $+y$." },
      { kind: "spring", name: "$kx$", desc: "Internal outward spring push ($\\sum F_{\\text{ext},x} = 0$)." }
    ],
    ncert: "With $\\sum F_{\\text{ext},x} = 0$ and initial rest, $p_x$ is conserved and spring elastic energy converts entirely into kinetic energy.",
    xComp: "In $x$: $0 = -m v_1 + MV \\implies v_1 = \\frac{M}{m}V$.",
    yComp: "$N_1 = mg, N_2 = Mg \\implies \\sum F_y = 0$.",
    solve: "Energy conservation:$$\\frac{1}{2}kx^2 = \\frac{1}{2}mv_1^2 + \\frac{1}{2}MV^2 = \\frac{1}{2}m\\left(\\frac{M^2 V^2}{m^2}\\right) + \\frac{1}{2}MV^2 = \\frac{1}{2}MV^2\\left(\\frac{M+m}{m}\\right)$$Solving for $V$:$$V = x\\sqrt{\\frac{km}{M(M+m)}}$$Correct option: **(A)**."
  },
  {
    id: "O-I-39",
    ex: "O-I",
    exLabel: "Exercise O-I",
    num: 39,
    topic: "C",
    qType: "Single Correct",
    question: "Block $A$ ($5\\text{ kg}$) rests on a smooth horizontal surface with a compressed spring ($K = 200\\text{ N/m}$, compressed by $10\\text{ cm}$) tied by a string. Block $B$ ($5\\text{ kg}$) moving with $2\\text{ m/s}$ collides with $A$. During collision the string breaks and after collision the spring is in its natural state. Assuming elastic collision and velocities of $A$ and $B$ after collision as $v_1$ and $v_2$, then:",
    options: [
      { text: "(A) $v_1 + v_2 > 2$", correct: false },
      { text: "(B) Initial kinetic energy of system = final kinetic energy of system", correct: false },
      { text: "(C) $v_1^2 + v_2^2 = 4.4\\text{ (m/s)}^2$", correct: true },
      { text: "(D) $v_1 - v_2 = 2$", correct: false }
    ],
    answer: "(C) $v_1^2 + v_2^2 = 4.4\\text{ (m/s)}^2$",
    fbd: {
      caption: "Block B (5kg, 2m/s) hits Block A (5kg) + tied spring (10cm)",
      shapes: [
        { type: "ground", x1: 15, x2: 285, y: 152, label: "Smooth surface" },
        { type: "block", x: 55, y: 112, w: 42, h: 40, fill: "#dbeafe", label: "B (5kg)" },
        { type: "spring", x1: 145, y1: 132, x2: 185, y2: 132, label: "K=200" },
        { type: "block", x: 185, y: 112, w: 42, h: 40, fill: "#e2e8f0", label: "A (5kg)" }
      ],
      vectors: [
        { kind: "vel", x1: 97, y1: 122, x2: 140, y2: 122, label: "2 m/s" },
        { kind: "grav", x1: 76, y1: 152, x2: 76, y2: 182, label: "5g" },
        { kind: "grav", x1: 206, y1: 152, x2: 206, y2: 182, label: "5g" },
        { kind: "norm", x1: 76, y1: 112, x2: 76, y2: 75, label: "N_B" },
        { kind: "norm", x1: 206, y1: 112, x2: 206, y2: 75, label: "N_A" }
      ]
    },
    forces: [
      { kind: "grav", name: "$5g, 5g$", desc: "Weights along $-y$." },
      { kind: "norm", name: "$N_A, N_B$", desc: "Normal reactions along $+y$." },
      { kind: "spring", name: "$Kx$", desc: "Stored spring PE ($\\frac{1}{2}Kx^2 = 1\\text{ J}$) released internally during collision." }
    ],
    ncert: "System is free of external horizontal forces ($p_x$ conserved), and total mechanical energy ($K + U_{\\text{spring}}$) is conserved because bodies are elastic and string releases spring energy.",
    xComp: "In $x$: $5(2) + 5(0) = 5v_1 + 5v_2 \\implies v_1 + v_2 = 2\\text{ m/s}$ (so (A) is false).",
    yComp: "Vertical forces cancel ($N_A = N_B = 5g$), $\\sum F_y = 0$.",
    solve: "Initial mechanical energy $= \\frac{1}{2}(5)(2)^2 + \\frac{1}{2}(200)(0.1)^2 = 10 + 1 = 11\\text{ J}$. Final mechanical energy (spring unstretched, $U_f = 0$):$$\\frac{1}{2}(5)v_1^2 + \\frac{1}{2}(5)v_2^2 = 11 \\implies v_1^2 + v_2^2 = \\frac{22}{5} = 4.4\\text{ (m/s)}^2$$Correct option: **(C)**."
  },
  {
    id: "O-I-40",
    ex: "O-I",
    exLabel: "Exercise O-I",
    num: 40,
    topic: "C",
    qType: "Single Correct",
    question: "For shown situation (block $3m$ pulled left by $F/2$ and block $6m$ pulled right by $F$, connected by spring $K$), find the maximum elongation in the spring. Neglect friction everywhere. Initially, the blocks are at rest and spring is unstretched.",
    options: [
      { text: "(A) $\\frac{4F}{3K}$", correct: true },
      { text: "(B) $\\frac{3F}{4K}$", correct: false },
      { text: "(C) $\\frac{4F}{K}$", correct: false },
      { text: "(D) $\\frac{2F}{K}$", correct: false }
    ],
    answer: "(A) $\\frac{4F}{3K}$",
    fbd: {
      caption: "3m pulled left by F/2, 6m pulled right by F (a_cm = F/18m right)",
      shapes: [
        { type: "ground", x1: 15, x2: 285, y: 152, label: "Frictionless floor" },
        { type: "block", x: 70, y: 112, w: 46, h: 40, fill: "#dbeafe", label: "3m" },
        { type: "spring", x1: 116, y1: 132, x2: 176, y2: 132, label: "K" },
        { type: "block", x: 176, y: 108, w: 54, h: 44, fill: "#e2e8f0", label: "6m" }
      ],
      vectors: [
        { kind: "ext", x1: 70, y1: 132, x2: 25, y2: 132, label: "F/2", anchor: "end" },
        { kind: "ext", x1: 230, y1: 130, x2: 282, y2: 130, label: "F" },
        { kind: "spring", x1: 116, y1: 132, x2: 142, y2: 132, label: "Kx", ly: 116 },
        { kind: "spring", x1: 176, y1: 132, x2: 150, y2: 132, label: "Kx", ly: 116, anchor: "end" },
        { kind: "grav", x1: 93, y1: 152, x2: 93, y2: 182, label: "3mg" },
        { kind: "grav", x1: 203, y1: 152, x2: 203, y2: 184, label: "6mg" },
        { kind: "norm", x1: 93, y1: 112, x2: 93, y2: 75, label: "N₁" },
        { kind: "norm", x1: 203, y1: 108, x2: 203, y2: 68, label: "N₂" }
      ]
    },
    forces: [
      { kind: "ext", name: "$F/2, F$", desc: "External horizontal forces: $F/2$ left ($-x$) on $3m$ and $F$ right ($+x$) on $6m$." },
      { kind: "spring", name: "$Kx$", desc: "Internal spring tension pulling inward on both blocks." },
      { kind: "grav", name: "$3mg, 6mg$", desc: "Weights balanced by $N_1, N_2$ along $y$." }
    ],
    ncert: "Using the COM frame (pseudo force $-m_i a_{\\text{com}}$ acts on each block), work-energy theorem gives $W_{\\text{ext,COM}} = \\frac{1}{2}K x_{\\max}^2$ at max elongation ($v_{\\text{rel}}=0$).",
    xComp: "Net external force $F_{\\text{ext},x} = F - \\frac{F}{2} = \\frac{F}{2}$ right $\\implies a_{\\text{com}} = \\frac{F/2}{9m} = \\frac{F}{18m}$.\nIn COM frame, effective force on $3m$ (left) $= \\frac{F}{2} + 3m\\left(\\frac{F}{18m}\\right) = \\frac{2F}{3}$; on $6m$ (right) $= F - 6m\\left(\\frac{F}{18m}\\right) = \\frac{2F}{3}$.",
    yComp: "$N_1 = 3mg, N_2 = 6mg \\implies \\sum F_y = 0$.",
    solve: "If $3m$ shifts $x_1$ left and $6m$ shifts $x_2$ right in COM frame ($x_1 + x_2 = x_{\\max}$), total work done in COM frame is $\\frac{2F}{3}(x_1+x_2) = \\frac{2F}{3}x_{\\max}$:$$\\frac{2F}{3}x_{\\max} = \\frac{1}{2}K x_{\\max}^2 \\implies x_{\\max} = \\frac{4F}{3K}$$Correct option: **(A)**."
  },
  {
    id: "O-I-41",
    ex: "O-I",
    exLabel: "Exercise O-I",
    num: 41,
    topic: "C",
    qType: "Single Correct",
    question: "A particle of mass $4m$ which is at rest explodes into masses $m$, $m$ & $2m$. Two of the fragments of masses $m$ and $2m$ are found to move with equal speeds $v$ each in opposite directions. The total mechanical energy released in the process of explosion is:",
    options: [
      { text: "(A) $mv^2$", correct: false },
      { text: "(B) $2mv^2$", correct: true },
      { text: "(C) $\\frac{1}{2}mv^2$", correct: false },
      { text: "(D) $4mv^2$", correct: false }
    ],
    answer: "(B) $2mv^2$",
    fbd: {
      caption: "4m at rest explodes into m, m, and 2m (P_total = 0)",
      shapes: [
        { type: "circle", cx: 70, cy: 105, r: 12, label: "m" },
        { type: "circle", cx: 120, cy: 105, r: 12, label: "m" },
        { type: "circle", cx: 225, cy: 105, r: 16, label: "2m" },
        { type: "com", cx: 155, cy: 105, label: "COM fixed" }
      ],
      vectors: [
        { kind: "vel", x1: 58, y1: 105, x2: 22, y2: 105, label: "v", anchor: "end" },
        { kind: "vel", x1: 108, y1: 105, x2: 82, y2: 105, label: "v'", ly: 86 },
        { kind: "vel", x1: 241, y1: 105, x2: 278, y2: 105, label: "v" }
      ]
    },
    forces: [
      { kind: "impulse", name: "$J_{\\text{exp}}$", desc: "Internal explosion forces only; zero external force ($\\sum \\vec{P}_f = 0$)." }
    ],
    ncert: "By momentum conservation from rest, total final momentum must be zero.",
    xComp: "Taking $+x$ along the $2m$ fragment: $0 = 2m(+v) + m(-v) + m(v_3) \\implies v_3 = -v$ (same direction as the first mass $m$).",
    yComp: "All fragments move along the $x$-axis ($v_y = 0$).",
    solve: "$$\\Delta K = \\frac{1}{2}mv^2 + \\frac{1}{2}mv^2 + \\frac{1}{2}(2m)v^2 = 2mv^2$$Correct option: **(B)**."
  },
  {
    id: "O-I-42",
    ex: "O-I",
    exLabel: "Exercise O-I",
    num: 42,
    topic: "D",
    qType: "Single Correct",
    question: "Velocity of a particle of mass $2\\text{ kg}$ varies with time $t$ according to the equation $\\vec{v} = (2t\\hat{i} + 4\\hat{j})\\text{ m/s}$. Here $t$ is in seconds. Find the impulse imparted to the particle in the time interval from $t = 0$ to $t = 2\\text{ s}$.",
    options: [
      { text: "(A) $8\\hat{i}\\text{ N-s}$", correct: true },
      { text: "(B) $10\\hat{i}\\text{ N-s}$", correct: false },
      { text: "(C) $12\\hat{i}\\text{ N-s}$", correct: false },
      { text: "(D) $16\\hat{i}\\text{ N-s}$", correct: false }
    ],
    answer: "(A) $8\\hat{i}\\text{ N-s}$",
    fbd: {
      caption: "Impulse J = Δp = m(v(2) − v(0)) along +x",
      shapes: [
        { type: "circle", cx: 145, cy: 110, r: 16, label: "2 kg" }
      ],
      vectors: [
        { kind: "vel", x1: 145, y1: 94, x2: 145, y2: 52, label: "v(0)=4ĵ" },
        { kind: "vel", x1: 161, y1: 110, x2: 225, y2: 70, label: "v(2)=4î+4ĵ" },
        { kind: "impulse", x1: 161, y1: 118, x2: 235, y2: 118, label: "J = 8î N·s" }
      ]
    },
    forces: [
      { kind: "impulse", name: "$\\vec{J} = \\Delta\\vec{p}$", desc: "Net external impulse acting along $+x$ ($F_x = 4\\text{ N}$, $F_y = 0$)." }
    ],
    ncert: "By NCERT Impulse-Momentum Theorem: $\\vec{J} = \\vec{p}_f - \\vec{p}_i = m(\\vec{v}(2) - \\vec{v}(0))$.",
    xComp: "$v_x(0) = 0$, $v_x(2) = 2(2) = 4\\text{ m/s} \\implies J_x = m(v_x(2) - v_x(0)) = 2(4 - 0) = 8\\text{ N-s}$.",
    yComp: "$v_y(0) = 4\\text{ m/s}$, $v_y(2) = 4\\text{ m/s} \\implies J_y = 2(4 - 4) = 0$.",
    solve: "$$\\vec{J} = 8\\hat{i}\\text{ N-s}$$Correct option: **(A)**."
  },
  {
    id: "O-I-43",
    ex: "O-I",
    exLabel: "Exercise O-I",
    num: 43,
    topic: "D",
    qType: "Single Correct",
    question: "A ball of mass $1\\text{ kg}$ drops vertically on to the floor with a speed of $25\\text{ m/s}$. It rebounds with an initial velocity of $10\\text{ m/s}$. What impulse acts on the ball during contact?",
    options: [
      { text: "(A) $35\\text{ kg m/s}$ downwards", correct: false },
      { text: "(B) $35\\text{ kg m/s}$ upwards", correct: true },
      { text: "(C) $30\\text{ kg m/s}$ downwards", correct: false },
      { text: "(D) $30\\text{ kg m/s}$ upwards", correct: false }
    ],
    answer: "(B) $35\\text{ kg m/s}$ upwards",
    fbd: {
      caption: "Ball (1 kg) bouncing off horizontal floor",
      shapes: [
        { type: "ground", x1: 20, x2: 280, y: 158, label: "Floor" },
        { type: "circle", cx: 150, cy: 136, r: 20, label: "1 kg" }
      ],
      vectors: [
        { kind: "vel", x1: 112, y1: 68, x2: 112, y2: 115, label: "u_y = -25 m/s", anchor: "end" },
        { kind: "vel", x1: 188, y1: 115, x2: 188, y2: 68, label: "v_y = +10 m/s" },
        { kind: "impulse", x1: 150, y1: 156, x2: 150, y2: 62, label: "J = ∫N dt (up)" },
        { kind: "grav", x1: 150, y1: 136, x2: 150, y2: 185, label: "mg (non-imp)" }
      ]
    },
    forces: [
      { kind: "impulse", name: "$J_y = \\int N\\, dt$", desc: "Large upward impulsive normal reaction from floor ($+y$)." },
      { kind: "grav", name: "$mg$", desc: "Weight (negligible impulse over tiny contact time $\\Delta t$)." }
    ],
    ncert: "Impulse equals change in momentum: $\\vec{J} = \\vec{p}_f - \\vec{p}_i = m(\\vec{v}_f - \\vec{v}_i)$.",
    xComp: "No horizontal forces or velocities ($v_x = 0 \\Rightarrow J_x = 0$).",
    yComp: "Taking upward as $+y$: $v_{iy} = -25\\text{ m/s}$, $v_{fy} = +10\\text{ m/s}$:$$J_y = m(v_{fy} - v_{iy}) = 1\\,[10 - (-25)] = +35\\text{ kg m/s}$$",
    solve: "Impulse $= 35\\text{ kg m/s}$ **upwards**. Correct option: **(B)**."
  },
  {
    id: "O-I-44",
    ex: "O-I",
    exLabel: "Exercise O-I",
    num: 44,
    topic: "D",
    qType: "Single Correct",
    question: "A boy hits a baseball with a bat and imparts an impulse $J$ to the ball. The boy hits the ball again with the same force, except that the ball and the bat are in contact for twice the amount of time as in the first hit. The new impulse equals:",
    options: [
      { text: "(A) half the original impulse", correct: false },
      { text: "(B) the original impulse", correct: false },
      { text: "(C) twice the original impulse", correct: true },
      { text: "(D) four times the original impulse", correct: false }
    ],
    answer: "(C) twice the original impulse",
    fbd: {
      caption: "Impulse J = F · Δt (same force F, doubled contact time 2Δt)",
      shapes: [
        { type: "circle", cx: 150, cy: 110, r: 22, label: "Ball" }
      ],
      vectors: [
        { kind: "ext", x1: 85, y1: 110, x2: 128, y2: 110, label: "F_bat", anchor: "end" },
        { kind: "impulse", x1: 172, y1: 110, x2: 245, y2: 110, label: "J' = F(2Δt) = 2J" }
      ]
    },
    forces: [
      { kind: "ext", name: "$F_{\\text{bat}}$", desc: "Applied contact force acting over time $2\\Delta t$." }
    ],
    ncert: "By NCERT definition: Impulse $\\vec{J} = \\vec{F}_{\\text{avg}}\\Delta t$.",
    xComp: "Along hit direction ($x$): $J_1 = F\\Delta t$, $J_2 = F(2\\Delta t) = 2J_1$.",
    yComp: "Perpendicular component is unchanged ($0$).",
    solve: "New impulse $= 2J$ (twice the original impulse). Correct option: **(C)**."
  },
  {
    id: "O-I-45",
    ex: "O-I",
    exLabel: "Exercise O-I",
    num: 45,
    topic: "D",
    qType: "Single Correct",
    question: "Ball $A$ of mass $5.0\\text{ kg}$ moving at $20\\text{ m/s}$ collides with ball $B$ of unknown mass moving at $10\\text{ m/s}$ in the same direction. After the collision, ball $A$ moves at $10\\text{ m/s}$ and ball $B$ at $15\\text{ m/s}$, both still in the same direction. What is the mass of ball $B$?",
    options: [
      { text: "(A) $6.0\\text{ kg}$", correct: false },
      { text: "(B) $10\\text{ kg}$", correct: true },
      { text: "(C) $2.0\\text{ kg}$", correct: false },
      { text: "(D) $12\\text{ kg}$", correct: false }
    ],
    answer: "(B) $10\\text{ kg}$",
    fbd: {
      caption: "Head-on collision along +x between A (5 kg) and B (m_B)",
      shapes: [
        { type: "circle", cx: 85, cy: 110, r: 18, label: "A (5kg)" },
        { type: "circle", cx: 205, cy: 110, r: 22, label: "B (m)" }
      ],
      vectors: [
        { kind: "vel", x1: 60, y1: 72, x2: 115, y2: 72, label: "20→10" },
        { kind: "vel", x1: 180, y1: 72, x2: 242, y2: 72, label: "10→15" },
        { kind: "impulse", x1: 103, y1: 110, x2: 140, y2: 110, label: "-J", ly: 126 },
        { kind: "impulse", x1: 183, y1: 110, x2: 146, y2: 110, label: "+J", ly: 126 }
      ]
    },
    forces: [
      { kind: "impulse", name: "$\\pm J$", desc: "Internal collision impulses along $x$ cancel ($\\sum F_{\\text{ext},x} = 0$)." }
    ],
    ncert: "Conserving linear momentum along the line of collision ($x$-axis): $m_A u_A + m_B u_B = m_A v_A + m_B v_B$.",
    xComp: "$$5.0(20) + m_B(10) = 5.0(10) + m_B(15)$$",
    yComp: "Head-on collision along $x$, so $v_y = 0$.",
    solve: "$$100 + 10m_B = 50 + 15m_B \\implies 5m_B = 50 \\implies m_B = 10\\text{ kg}$$Correct option: **(B)**."
  },
  {
    id: "O-I-46",
    ex: "O-I",
    exLabel: "Exercise O-I",
    num: 46,
    topic: "D",
    qType: "Single Correct",
    question: "A ball is thrown downwards with initial speed $= 6\\text{ m/s}$, from a point at height $= 3.2\\text{ m}$ above a horizontal floor. If the ball rebounds back to the same height then coefficient of restitution equals to:",
    options: [
      { text: "(A) $1/2$", correct: false },
      { text: "(B) $0.75$", correct: false },
      { text: "(C) $0.8$", correct: true },
      { text: "(D) None", correct: false }
    ],
    answer: "(C) $0.8$",
    fbd: {
      caption: "Vertical bounce from floor (y-direction impact)",
      shapes: [
        { type: "ground", x1: 20, x2: 280, y: 158, label: "Horizontal floor" },
        { type: "circle", cx: 150, cy: 136, r: 20, label: "m" }
      ],
      vectors: [
        { kind: "vel", x1: 110, y1: 65, x2: 110, y2: 115, label: "v_in = -10 m/s", anchor: "end" },
        { kind: "vel", x1: 190, y1: 115, x2: 190, y2: 65, label: "v_out = +8 m/s" },
        { kind: "impulse", x1: 150, y1: 158, x2: 150, y2: 75, label: "J_N (up)" },
        { kind: "grav", x1: 150, y1: 136, x2: 150, y2: 185, label: "mg" }
      ]
    },
    forces: [
      { kind: "grav", name: "$mg$", desc: "Gravity acts vertically downward during fall and rise ($g = 10\\text{ m/s}^2$)." },
      { kind: "impulse", name: "$J_N$", desc: "Upward normal impulse at floor ($+y$)." }
    ],
    ncert: "Using kinematics in $y$ to get speeds just before and after impact, then $e = \\frac{v_{\\text{sep},y}}{v_{\\text{app},y}}$.",
    xComp: "No horizontal motion ($v_x = 0$).",
    yComp: "Before impact (falling $h = 3.2\\text{ m}$ from $u_0 = 6\\text{ m/s}$): $v_{\\text{in}}^2 = 6^2 + 2(10)(3.2) = 36 + 64 = 100 \\implies v_{\\text{in}} = 10\\text{ m/s}$.\nAfter impact (rising to $h = 3.2\\text{ m}$): $v_{\\text{out}} = \\sqrt{2(10)(3.2)} = \\sqrt{64} = 8\\text{ m/s}$.",
    solve: "$$e = \\frac{v_{\\text{out}}}{v_{\\text{in}}} = \\frac{8}{10} = 0.8$$Correct option: **(C)**."
  },
  {
    id: "O-I-47",
    ex: "O-I",
    exLabel: "Exercise O-I",
    num: 47,
    topic: "D",
    qType: "Single Correct",
    question: "Two billiard balls undergo a head-on collision. Ball 1 is twice as heavy as ball 2. Initially, ball 1 moves with a speed $v$ towards ball 2 which is at rest. Immediately after the collision, ball 1 travels at a speed of $v/3$ in the same direction. What type of collision has occurred?",
    options: [
      { text: "(A) inelastic", correct: false },
      { text: "(B) elastic", correct: true },
      { text: "(C) completely inelastic", correct: false },
      { text: "(D) cannot be determined from the information given", correct: false }
    ],
    answer: "(B) elastic",
    fbd: {
      caption: "Head-on collision: m₁ = 2m, m₂ = m",
      shapes: [
        { type: "circle", cx: 85, cy: 110, r: 22, label: "2m" },
        { type: "circle", cx: 205, cy: 110, r: 16, label: "m" }
      ],
      vectors: [
        { kind: "vel", x1: 60, y1: 70, x2: 112, y2: 70, label: "v → v/3" },
        { kind: "vel", x1: 205, y1: 70, x2: 262, y2: 70, label: "0 → v₂" },
        { kind: "impulse", x1: 107, y1: 110, x2: 142, y2: 110, label: "-J", ly: 126 },
        { kind: "impulse", x1: 189, y1: 110, x2: 154, y2: 110, label: "+J", ly: 126 }
      ]
    },
    forces: [
      { kind: "impulse", name: "$\\pm J$", desc: "Internal contact impulses along $x$." }
    ],
    ncert: "Find $v_2$ from momentum conservation, then compute $e = \\frac{v_2 - v_1}{u_1 - u_2}$.",
    xComp: "$$2m(v) + m(0) = 2m\\left(\\frac{v}{3}\\right) + m v_2 \\implies v_2 = 2v - \\frac{2v}{3} = \\frac{4v}{3}$$Restitution equation along $x$: $e = \\frac{v_2 - v_1}{u_1 - u_2} = \\frac{4v/3 - v/3}{v - 0} = 1$.",
    yComp: "Head-on collision ($y$-components are zero).",
    solve: "Since $e = 1$ (and $K_f = \\frac{1}{2}(2m)(v/3)^2 + \\frac{1}{2}m(4v/3)^2 = mv^2 = K_i$), the collision is **elastic**. Correct option: **(B)**."
  },
  {
    id: "O-I-48",
    ex: "O-I",
    exLabel: "Exercise O-I",
    num: 48,
    topic: "D",
    qType: "Single Correct",
    question: "Two massless strings of length $5\\text{ m}$ hang from the ceiling very near to each other. Two balls $A$ ($0.25\\text{ kg}$) and $B$ ($0.5\\text{ kg}$) are attached to the strings. Ball $A$ is released from rest at a height $0.45\\text{ m}$. The collision between two balls is completely elastic. Immediately after the collision, the kinetic energy of ball $B$ is $1\\text{ J}$. The velocity of ball $A$ just after the collision is:",
    options: [
      { text: "(A) $5\\text{ m s}^{-1}$ to the right", correct: false },
      { text: "(B) $5\\text{ m s}^{-1}$ to the left", correct: false },
      { text: "(C) $1\\text{ m s}^{-1}$ to the right", correct: false },
      { text: "(D) $1\\text{ m s}^{-1}$ to the left", correct: true }
    ],
    answer: "(D) $1\\text{ m s}^{-1}$ to the left",
    fbd: {
      caption: "Pendulum balls A (0.25 kg) & B (0.5 kg) colliding at bottom",
      shapes: [
        { type: "ceiling", x1: 95, x2: 215, y: 26 },
        { type: "string", x1: 145, y1: 26, x2: 145, y2: 132 },
        { type: "string", x1: 170, y1: 26, x2: 170, y2: 132 },
        { type: "circle", cx: 138, cy: 142, r: 12, fill: "#dbeafe", label: "A" },
        { type: "circle", cx: 174, cy: 142, r: 15, fill: "#dcfce7", label: "B" }
      ],
      vectors: [
        { kind: "tens", x1: 138, y1: 130, x2: 138, y2: 88, label: "T_A", anchor: "end" },
        { kind: "tens", x1: 174, y1: 127, x2: 174, y2: 84, label: "T_B" },
        { kind: "grav", x1: 138, y1: 154, x2: 138, y2: 184, label: "m_A g", anchor: "end" },
        { kind: "grav", x1: 174, y1: 157, x2: 174, y2: 188, label: "m_B g" },
        { kind: "vel", x1: 126, y1: 142, x2: 92, y2: 142, label: "v_A'=1←", anchor: "end" },
        { kind: "vel", x1: 189, y1: 142, x2: 230, y2: 142, label: "v_B'=2→" }
      ]
    },
    forces: [
      { kind: "grav", name: "$m_A g, m_B g$", desc: "Weights downward ($-y$)." },
      { kind: "tens", name: "$T_A, T_B$", desc: "Vertical string tensions ($+y$); no horizontal impulse at bottom ($\\sum F_{\\text{ext},x}=0$)." },
      { kind: "impulse", name: "$\\pm J$", desc: "Horizontal elastic contact impulse between $A$ and $B$." }
    ],
    ncert: "Before impact, gravity converts $m_A g h$ into kinetic energy. During horizontal impact at lowest point, $p_x$ and KE are conserved.",
    xComp: "Speed of $A$ just before impact: $u_A = \\sqrt{2gh} = \\sqrt{2(10)(0.45)} = 3\\text{ m/s}$ (rightwards). Note $K_i = \\frac{1}{2}(0.25)(3)^2 = 1.125\\text{ J}$.\nAfter elastic impact: $K_B' = 1\\text{ J} \\implies v_B' = \\sqrt{\\frac{2(1)}{0.5}} = 2\\text{ m/s}$ rightwards. Momentum: $0.25(3) = 0.25 v_A' + 0.5(2) \\implies 0.75 = 0.25 v_A' + 1.0 \\implies v_A' = -1\\text{ m/s}$.",
    yComp: "At the bottom of the swing, tensions balance weights + centripetal force vertically; strings exert zero horizontal force.",
    solve: "$v_A' = -1\\text{ m/s}$, i.e., $1\\text{ m s}^{-1}$ **to the left**. Correct option: **(D)**."
  },
  {
    id: "O-I-49",
    ex: "O-I",
    exLabel: "Exercise O-I",
    num: 49,
    topic: "D",
    qType: "Single Correct",
    question: "Particle $A$ moves with speed $10\\text{ m/s}$ in a frictionless circular fixed horizontal pipe of radius $5\\text{ m}$ and strikes with $B$ of double mass that of $A$. Coefficient of restitution is $1/2$ and particle $A$ starts its journey at $t = 0$ (opposite ends of a diameter). The time at which second collision occurs is:",
    options: [
      { text: "(A) $\\frac{\\pi}{2}\\text{ s}$", correct: false },
      { text: "(B) $\\frac{2\\pi}{3}\\text{ s}$", correct: false },
      { text: "(C) $\\frac{5\\pi}{2}\\text{ s}$", correct: true },
      { text: "(D) $4\\pi\\text{ s}$", correct: false }
    ],
    answer: "(C) $\\frac{5\\pi}{2}\\text{ s}$",
    fbd: {
      caption: "Top view of horizontal pipe (R = 5 m, m_B = 2m_A, e = 1/2)",
      shapes: [
        { type: "circle", cx: 150, cy: 102, r: 62, fill: "none", label: "" },
        { type: "circle", cx: 150, cy: 102, r: 44, fill: "none", dashed: true, label: "" },
        { type: "circle", cx: 97, cy: 102, r: 9, fill: "#dbeafe", label: "A" },
        { type: "circle", cx: 203, cy: 102, r: 12, fill: "#dcfce7", label: "B" }
      ],
      vectors: [
        { kind: "vel", x1: 97, y1: 93, x2: 97, y2: 52, label: "10 m/s" },
        { kind: "norm", x1: 88, y1: 102, x2: 125, y2: 102, label: "N_pipe", ly: 118 }
      ]
    },
    forces: [
      { kind: "norm", name: "$N_{\\text{pipe}}$", desc: "Radial pipe wall reaction providing centripetal force (no tangential force)." },
      { kind: "impulse", name: "$\\pm J$", desc: "Tangential collision impulse along the circular arc." }
    ],
    ncert: "Along the circular path of arc-length $s$, tangential speed is unchanged between collisions, and relative tangential speed after each collision scales by $e$.",
    xComp: "Initial tangential relative speed $= 10\\text{ m/s}$. Distance from $A$ to $B$ around half-circle $= \\pi R = 5\\pi\\text{ m} \\implies t_1 = \\frac{5\\pi}{10} = \\frac{\\pi}{2}\\text{ s}$.",
    yComp: "After 1st collision, relative separation speed along the pipe is $v_{\\text{rel}}' = e v_{\\text{rel}} = \\frac{1}{2}(10) = 5\\text{ m/s}$! For the 2nd collision, relative angular separation covered is a full circle $2\\pi R = 10\\pi\\text{ m}$.",
    solve: "$$\\Delta t_{1\\to 2} = \\frac{2\\pi R}{v_{\\text{rel}}'} = \\frac{10\\pi}{5} = 2\\pi\\text{ s} \\implies t_2 = \\frac{\\pi}{2} + 2\\pi = \\frac{5\\pi}{2}\\text{ s}$$Correct option: **(C)**."
  },
  {
    id: "O-I-50",
    ex: "O-I",
    exLabel: "Exercise O-I",
    num: 50,
    topic: "D",
    qType: "Single Correct",
    question: "Three blocks are initially placed as shown in the figure. Block $A$ has mass $m$ and initial velocity $v$ to the right. Block $B$ with mass $m$ and block $C$ with mass $4m$ are both initially at rest. Neglect friction. All collisions are elastic. The final velocity of block $A$ is:",
    options: [
      { text: "(A) $0.6v$ to the left", correct: true },
      { text: "(B) $1.4v$ to the left", correct: false },
      { text: "(C) $v$ to the left", correct: false },
      { text: "(D) $0.4v$ to the right", correct: false }
    ],
    answer: "(A) $0.6v$ to the left",
    fbd: {
      caption: "Successive elastic collisions: A(m) → B(m) → C(4m)",
      shapes: [
        { type: "ground", x1: 15, x2: 285, y: 152, label: "Frictionless floor" },
        { type: "block", x: 55, y: 118, w: 30, h: 34, fill: "#dbeafe", label: "A(m)" },
        { type: "block", x: 135, y: 118, w: 30, h: 34, fill: "#dcfce7", label: "B(m)" },
        { type: "block", x: 210, y: 104, w: 48, h: 48, fill: "#e2e8f0", label: "C(4m)" }
      ],
      vectors: [
        { kind: "vel", x1: 70, y1: 102, x2: 112, y2: 102, label: "v" },
        { kind: "grav", x1: 70, y1: 152, x2: 70, y2: 180, label: "mg" },
        { kind: "grav", x1: 150, y1: 152, x2: 150, y2: 180, label: "mg" },
        { kind: "grav", x1: 234, y1: 152, x2: 234, y2: 185, label: "4mg" },
        { kind: "norm", x1: 150, y1: 118, x2: 150, y2: 82, label: "N_B" }
      ]
    },
    forces: [
      { kind: "grav", name: "$mg, mg, 4mg$", desc: "Weights balanced by normal reactions along $y$." },
      { kind: "impulse", name: "$\\pm J$", desc: "Sequential internal elastic impulses along $x$." }
    ],
    ncert: "Using 1D elastic collision formulas sequentially: equal-mass elastic impact exchanges velocities.",
    xComp: "1) $A(m)$ hits $B(m)$: $v_A' = 0, v_B' = v$.\n2) $B(m)$ hits $C(4m)$: $v_B'' = \\frac{m-4m}{m+4m}v = -0.6v$, $v_C'' = \\frac{2m}{5m}v = +0.4v$.\n3) $B$ rebounds left at $0.6v$ and hits stationary $A(m)$: equal masses exchange again $\\implies v_A'' = -0.6v, v_B''' = 0$.",
    yComp: "$N = mg$ on each block ($\\sum F_y = 0$).",
    solve: "Final velocity of $A$ is $0.6v$ **to the left** (while $B$ is at rest and $C$ moves right at $0.4v$, so no further collisions occur). Correct option: **(A)**."
  },
  {
    id: "O-I-51",
    ex: "O-I",
    exLabel: "Exercise O-I",
    num: 51,
    topic: "D",
    qType: "Single Correct",
    question: "In the arrangement shown, the pendulum on the left is pulled aside to height $h$. It is then released and allowed to collide with the other pendulum which is at rest. A perfectly inelastic collision occurs and the system rises to a height $\\frac{1}{4}h$. The ratio of the masses of the pendulums is:",
    options: [
      { text: "(A) $1$", correct: true },
      { text: "(B) $2$", correct: false },
      { text: "(C) $3$", correct: false },
      { text: "(D) $4$", correct: false }
    ],
    answer: "(A) $1$",
    fbd: {
      caption: "Perfectly inelastic pendulum collision rising to h/4",
      shapes: [
        { type: "ceiling", x1: 100, x2: 200, y: 24 },
        { type: "string", x1: 150, y1: 24, x2: 95, y2: 112, dashed: true },
        { type: "string", x1: 150, y1: 24, x2: 150, y2: 140 },
        { type: "circle", cx: 95, cy: 112, r: 12, dashed: true, label: "m₁" },
        { type: "circle", cx: 150, cy: 140, r: 12, fill: "#dcfce7", label: "m₂" }
      ],
      vectors: [
        { kind: "tens", x1: 150, y1: 128, x2: 150, y2: 85, label: "T" },
        { kind: "grav", x1: 150, y1: 152, x2: 150, y2: 185, label: "(m₁+m₂)g" },
        { kind: "vel", x1: 162, y1: 140, x2: 210, y2: 140, label: "V_combined" }
      ]
    },
    forces: [
      { kind: "grav", name: "$m_1 g, m_2 g$", desc: "Vertical weights along $-y$." },
      { kind: "tens", name: "$T$", desc: "String tension along $+y$ at bottom (zero horizontal component at impact)." }
    ],
    ncert: "During collision at lowest point, $p_x$ is conserved ($m_1 u = (m_1+m_2)V$); before and after impact, mechanical energy gives $u=\\sqrt{2gh}$ and $V=\\sqrt{2g(h/4)}$.",
    xComp: "$$m_1\\sqrt{2gh} = (m_1 + m_2)\\sqrt{2g(h/4)} = (m_1 + m_2)\\frac{\\sqrt{2gh}}{2}$$",
    yComp: "At the bottom, vertical forces balance centripetal requirement; rise height comes from $\\frac{1}{2}(m_1+m_2)V^2 = (m_1+m_2)g(h/4)$.",
    solve: "$$m_1 = \\frac{m_1 + m_2}{2} \\implies 2m_1 = m_1 + m_2 \\implies m_1 = m_2 \\implies \\frac{m_1}{m_2} = 1$$Correct option: **(A)**."
  },
  {
    id: "O-I-52",
    ex: "O-I",
    exLabel: "Exercise O-I",
    num: 52,
    topic: "D",
    qType: "Single Correct",
    question: "A $6\\text{ kg}$ mass travelling at $2.5\\text{ m s}^{-1}$ collides head-on with a stationary $4\\text{ kg}$ mass. After the collision the $6\\text{ kg}$ mass travels in its original direction with a speed of $1\\text{ m s}^{-1}$. The final velocity of $4\\text{ kg}$ mass is:",
    options: [
      { text: "(A) $1\\text{ m s}^{-1}$", correct: false },
      { text: "(B) $2.25\\text{ m s}^{-1}$", correct: true },
      { text: "(C) $2\\text{ m s}^{-1}$", correct: false },
      { text: "(D) $0\\text{ m s}^{-1}$", correct: false }
    ],
    answer: "(B) $2.25\\text{ m s}^{-1}$",
    fbd: {
      caption: "Head-on impact between 6 kg and 4 kg",
      shapes: [
        { type: "circle", cx: 85, cy: 110, r: 20, label: "6 kg" },
        { type: "circle", cx: 205, cy: 110, r: 16, label: "4 kg" }
      ],
      vectors: [
        { kind: "vel", x1: 65, y1: 72, x2: 118, y2: 72, label: "2.5→1" },
        { kind: "vel", x1: 205, y1: 72, x2: 262, y2: 72, label: "0→v₂" },
        { kind: "impulse", x1: 105, y1: 110, x2: 140, y2: 110, label: "-J", ly: 126 },
        { kind: "impulse", x1: 189, y1: 110, x2: 154, y2: 110, label: "+J", ly: 126 }
      ]
    },
    forces: [
      { kind: "impulse", name: "$\\pm J$", desc: "Internal contact impulses along $x$." }
    ],
    ncert: "By NCERT momentum conservation in 1D collision: $m_1 u_1 + m_2 u_2 = m_1 v_1 + m_2 v_2$.",
    xComp: "$$6(2.5) + 4(0) = 6(1) + 4 v_2 \\implies 15 = 6 + 4 v_2$$",
    yComp: "1D collision along $x$ ($v_y = 0$).",
    solve: "$$4 v_2 = 9 \\implies v_2 = 2.25\\text{ m s}^{-1}$$Correct option: **(B)**."
  },
  {
    id: "O-I-53",
    ex: "O-I",
    exLabel: "Exercise O-I",
    num: 53,
    topic: "D",
    qType: "Single Correct",
    question: "A block of mass $1\\text{ kg}$ moving with a speed of $4\\text{ m s}^{-1}$ collides with another block of mass $2\\text{ kg}$ which is at rest. The lighter block comes to rest after collision. The loss in KE of the system is:",
    options: [
      { text: "(A) $8\\text{ J}$", correct: false },
      { text: "(B) $4 \\times 10^{-7}\\text{ J}$", correct: false },
      { text: "(C) $4\\text{ J}$", correct: true },
      { text: "(D) $0\\text{ J}$", correct: false }
    ],
    answer: "(C) $4\\text{ J}$",
    fbd: {
      caption: "1 kg block (4 m/s) collides with 2 kg at rest; 1 kg stops",
      shapes: [
        { type: "ground", x1: 15, x2: 285, y: 150, label: "Smooth horizontal track" },
        { type: "block", x: 65, y: 115, w: 36, h: 35, fill: "#dbeafe", label: "1 kg" },
        { type: "block", x: 180, y: 108, w: 46, h: 42, fill: "#e2e8f0", label: "2 kg" }
      ],
      vectors: [
        { kind: "vel", x1: 70, y1: 95, x2: 120, y2: 95, label: "4→0" },
        { kind: "vel", x1: 205, y1: 95, x2: 255, y2: 95, label: "0→v₂" },
        { kind: "grav", x1: 83, y1: 150, x2: 83, y2: 180, label: "1g" },
        { kind: "grav", x1: 203, y1: 150, x2: 203, y2: 182, label: "2g" }
      ]
    },
    forces: [
      { kind: "grav", name: "$1g, 2g$", desc: "Weights balanced by normal reactions." },
      { kind: "impulse", name: "$\\pm J$", desc: "Internal contact impulse along $x$." }
    ],
    ncert: "Conserve $p_x$ to find $v_2$, then compute $\\Delta K = K_i - K_f$.",
    xComp: "$$1(4) + 2(0) = 1(0) + 2 v_2 \\implies v_2 = 2\\text{ m/s}$$",
    yComp: "Vertical forces cancel ($\\sum F_y = 0$).",
    solve: "$$\\Delta K = \\frac{1}{2}(1)(4)^2 - \\frac{1}{2}(2)(2)^2 = 8 - 4 = 4\\text{ J}$$Correct option: **(C)**."
  },
  {
    id: "O-I-54",
    ex: "O-I",
    exLabel: "Exercise O-I",
    num: 54,
    topic: "D",
    qType: "Single Correct",
    question: "A block of wood of mass $9.8\\text{ kg}$ is suspended by a string. A bullet of mass $200\\text{ g}$ strikes horizontally with a velocity of $100\\text{ m s}^{-1}$ and gets embedded in it. The maximum height attained by the block is ($g = 10\\text{ m s}^{-2}$):",
    options: [
      { text: "(A) $0.1\\text{ m}$", correct: false },
      { text: "(B) $0.2\\text{ m}$", correct: true },
      { text: "(C) $0.3\\text{ m}$", correct: false },
      { text: "(D) $0\\text{ m}$", correct: false }
    ],
    answer: "(B) $0.2\\text{ m}$",
    fbd: {
      caption: "Ballistic pendulum: 0.2 kg bullet embeds in 9.8 kg block",
      shapes: [
        { type: "ceiling", x1: 105, x2: 195, y: 24 },
        { type: "string", x1: 150, y1: 24, x2: 150, y2: 112 },
        { type: "block", x: 126, y: 112, w: 48, h: 38, fill: "#e2e8f0", label: "9.8 kg" },
        { type: "block", x: 60, y: 127, w: 18, h: 8, fill: "#be185d", label: "0.2" }
      ],
      vectors: [
        { kind: "vel", x1: 78, y1: 131, x2: 122, y2: 131, label: "100 m/s", ly: 118 },
        { kind: "tens", x1: 150, y1: 112, x2: 150, y2: 65, label: "T" },
        { kind: "grav", x1: 150, y1: 150, x2: 150, y2: 185, label: "Mg" }
      ]
    },
    forces: [
      { kind: "tens", name: "$T$", desc: "Vertical string tension during horizontal impact ($+y$)." },
      { kind: "grav", name: "$Mg$", desc: "Weight ($-y$) acting during upward swing after impact." },
      { kind: "impulse", name: "$\\pm J$", desc: "Internal embedding impulse along $x$." }
    ],
    ncert: "During short horizontal impact, $\\sum F_{\\text{ext},x} = 0 \\Rightarrow p_x$ conserved. After embedding, mechanical energy converts KE to $Mgh$.",
    xComp: "$$0.2(100) = (9.8 + 0.2)V \\implies 20 = 10V \\implies V = 2\\text{ m/s}$$",
    yComp: "During the subsequent swing: $\\frac{1}{2}(10)V^2 = 10 g h \\implies h = \\frac{V^2}{2g}$.",
    solve: "$$h = \\frac{2^2}{2(10)} = \\frac{4}{20} = 0.2\\text{ m}$$Correct option: **(B)**."
  },
  {
    id: "O-I-55",
    ex: "O-I",
    exLabel: "Exercise O-I",
    num: 55,
    topic: "D",
    qType: "Single Correct",
    question: "Mass $m_1$ strikes $m_2$ which is at rest (wall is behind $m_1$ on the left). The ratio of masses $m_1 / m_2$ for which they will collide again (Collisions between ball and wall are elastic; coefficient of restitution between $m_1$ and $m_2$ is $e$, all surfaces smooth):",
    options: [
      { text: "(A) $\\frac{3e}{2 + e}$", correct: false },
      { text: "(B) $\\frac{2e}{2 + e}$", correct: false },
      { text: "(C) $\\frac{e}{2(2 + e)}$", correct: true },
      { text: "(D) $1$", correct: false }
    ],
    answer: "(C) $\\frac{e}{2(2 + e)}$",
    fbd: {
      caption: "Wall on left; m₁ hits m₂, bounces off wall, and catches m₂",
      shapes: [
        { type: "wall", x: 45, y1: 55, y2: 155, side: "left" },
        { type: "ground", x1: 45, x2: 280, y: 155, label: "Smooth floor" },
        { type: "circle", cx: 105, cy: 135, r: 18, fill: "#dbeafe", label: "m₁" },
        { type: "circle", cx: 195, cy: 135, r: 20, fill: "#dcfce7", label: "m₂" }
      ],
      vectors: [
        { kind: "vel", x1: 123, y1: 120, x2: 165, y2: 120, label: "u₁" },
        { kind: "vel", x1: 87, y1: 142, x2: 52, y2: 142, label: "v₁'←wall", anchor: "end" },
        { kind: "vel", x1: 215, y1: 135, x2: 262, y2: 135, label: "v₂'" }
      ]
    },
    forces: [
      { kind: "grav", name: "$m_1 g, m_2 g$", desc: "Balanced by normal reactions along $y$." },
      { kind: "impulse", name: "$J_{\\text{wall}}$", desc: "Elastic wall impulse reverses $m_1$'s velocity when $v_1' < 0$." }
    ],
    ncert: "Apply 1D momentum conservation + restitution $e$ between $m_1$ and $m_2$, then require rebound speed $|v_1'| > v_2'$.",
    xComp: "After 1st collision ($u_2 = 0$):$$v_1' = \\frac{m_1 - e m_2}{m_1 + m_2}u_1, \\quad v_2' = \\frac{(1+e)m_1}{m_1 + m_2}u_1$$For $m_1$ to rebound to the wall, $v_1' < 0 \\implies m_1 < e m_2$. After elastic bounce from wall, $m_1$ moves right with speed $|v_1'| = \\frac{em_2 - m_1}{m_1 + m_2}u_1$.",
    yComp: "Vertical forces cancel ($N = mg$).",
    solve: "To collide again, $|v_1'| > v_2'$:$$e m_2 - m_1 > (1+e)m_1 \\implies e m_2 > (2+e)m_1 \\implies \\frac{m_1}{m_2} < \\frac{e}{2 + e}$$Among the given choices (A), (B), (C), (D), **only (C)** $\\frac{e}{2(2+e)}$ satisfies $\\frac{m_1}{m_2} < \\frac{e}{2+e}$! Correct option: **(C)**."
  },
  {
    id: "O-I-56",
    ex: "O-I",
    exLabel: "Exercise O-I",
    num: 56,
    topic: "D",
    qType: "Single Correct",
    question: "Two identical ball bearings (2 and 3) in contact with each other and resting on a frictionless table are hit head-on by another ball bearing (1) of the same mass moving initially with a speed $V$. If the collision is elastic, which of the following is a possible result after collision?",
    options: [
      { text: "(A) 1 stops; 2 and 3 move together with $V/2$", correct: false },
      { text: "(B) 1 and 2 stop ($V=0$); 3 moves with $V$", correct: true },
      { text: "(C) 1, 2, 3 move together with $V/3$", correct: false },
      { text: "(D) 1 moves at $V/1$, 2 at $V/2$, 3 at $V/3$", correct: false }
    ],
    answer: "(B) $v_1=0, v_2=0, v_3=V$",
    fbd: {
      caption: "Newton's cradle effect: identical balls, elastic collision",
      shapes: [
        { type: "ground", x1: 15, x2: 285, y: 148, label: "Frictionless table" },
        { type: "circle", cx: 80, cy: 130, r: 16, fill: "#cbd5e1", label: "1" },
        { type: "circle", cx: 170, cy: 130, r: 16, fill: "#ffffff", label: "2" },
        { type: "circle", cx: 202, cy: 130, r: 16, fill: "#cbd5e1", label: "3" }
      ],
      vectors: [
        { kind: "vel", x1: 96, y1: 112, x2: 142, y2: 112, label: "V (before)" },
        { kind: "vel", x1: 218, y1: 130, x2: 270, y2: 130, label: "V (3 after)" }
      ]
    },
    forces: [
      { kind: "impulse", name: "$\\pm J$", desc: "Sequential equal-mass elastic impulses $1\\to 2$ then $2\\to 3$." }
    ],
    ncert: "Both linear momentum $p_x$ AND total kinetic energy $K$ must be conserved in an elastic collision.",
    xComp: "1 hits 2: equal masses swap velocities ($v_1=0, v_2=V$). Immediately 2 hits 3: equal masses swap ($v_2=0, v_3=V$). Check conservation: $P_f = mV = P_i$, $K_f = \\frac{1}{2}mV^2 = K_i$.",
    yComp: "Normal reactions balance weights ($N = mg$).",
    solve: "Only **(B)** ($v_1 = 0, v_2 = 0, v_3 = V$) conserves both momentum and kinetic energy. Correct option: **(B)**."
  },
  {
    id: "O-I-57",
    ex: "O-I",
    exLabel: "Exercise O-I",
    num: 57,
    topic: "D",
    qType: "Single Correct",
    question: "A ball of mass $1\\text{ kg}$ strikes a heavy platform, elastically, moving upwards with a velocity of $5\\text{ m/s}$. The speed of the ball just before the collision is $10\\text{ m/s}$ downwards. Then the impulse imparted by the platform on the ball is:",
    options: [
      { text: "(A) $15\\text{ N-s}$", correct: false },
      { text: "(B) $10\\text{ N-s}$", correct: false },
      { text: "(C) $20\\text{ N-s}$", correct: false },
      { text: "(D) $30\\text{ N-s}$", correct: true }
    ],
    answer: "(D) $30\\text{ N-s}$",
    fbd: {
      caption: "Ball (1 kg, 10 m/s down) hits heavy platform (5 m/s up)",
      shapes: [
        { type: "block", x: 75, y: 135, w: 150, h: 20, fill: "#cbd5e1", label: "Heavy platform (M→∞)" },
        { type: "circle", cx: 150, cy: 112, r: 18, fill: "#dbeafe", label: "1 kg" }
      ],
      vectors: [
        { kind: "vel", x1: 112, y1: 48, x2: 112, y2: 96, label: "u_b=-10", anchor: "end" },
        { kind: "vel", x1: 192, y1: 135, x2: 192, y2: 96, label: "u_p=+5" },
        { kind: "vel", x1: 150, y1: 94, x2: 150, y2: 42, label: "v_b=+20↑" },
        { kind: "impulse", x1: 150, y1: 135, x2: 150, y2: 100, label: "J=30 N·s", lx: 110, anchor: "end" }
      ]
    },
    forces: [
      { kind: "impulse", name: "$J_y$", desc: "Upward elastic normal impulse from platform on ball ($+y$)." }
    ],
    ncert: "For an elastic collision ($e=1$) with an infinitely massive platform, platform speed stays $+5\\text{ m/s}$ and $v_{\\text{sep},y} = v_{\\text{app},y}$.",
    xComp: "No horizontal motion ($v_x = 0$).",
    yComp: "Taking upward as $+y$: $u_{by} = -10\\text{ m/s}$, $u_{py} = +5\\text{ m/s}$.\nElastic condition: $v_{by} - 5 = 5 - (-10) = 15 \\implies v_{by} = +20\\text{ m/s}$.",
    solve: "$$J_y = m(v_{by} - u_{by}) = 1\\,[20 - (-10)] = 30\\text{ N-s}$$Correct option: **(D)**."
  },
  {
    id: "O-I-58",
    ex: "O-I",
    exLabel: "Exercise O-I",
    num: 58,
    topic: "D",
    qType: "Single Correct",
    question: "A ball is dropped from height $H$ onto a horizontal surface. If the coefficient of restitution is $e$, then the total time after which it comes to rest is:",
    options: [
      { text: "(A) $\\sqrt{\\frac{2H}{g}}\\left(\\frac{1-e}{1+e}\\right)$", correct: false },
      { text: "(B) $\\sqrt{\\frac{2H}{g}}\\left(\\frac{1+e}{1-e}\\right)$", correct: true },
      { text: "(C) $\\sqrt{\\frac{2H}{g}}\\left(\\frac{1+e^2}{1-e^2}\\right)$", correct: false },
      { text: "(D) $\\sqrt{\\frac{2H}{g}}\\left(\\frac{1-e^2}{1+e^2}\\right)$", correct: false }
    ],
    answer: "(B) $\\sqrt{\\frac{2H}{g}}\\left(\\frac{1+e}{1-e}\\right)$",
    fbd: {
      caption: "Successive vertical bounces with restitution e",
      shapes: [
        { type: "ground", x1: 15, x2: 285, y: 162, label: "Horizontal surface" },
        { type: "path", d: "M 50,45 L 95,162 L 130,85 L 165,162 L 190,115 L 215,162 L 230,136 L 245,162", color: "#059669", dashed: true },
        { type: "circle", cx: 50, cy: 45, r: 9, label: "m" }
      ],
      vectors: [
        { kind: "grav", x1: 50, y1: 54, x2: 50, y2: 95, label: "mg" },
        { kind: "impulse", x1: 95, y1: 162, x2: 95, y2: 122, label: "J₁" },
        { kind: "impulse", x1: 165, y1: 162, x2: 165, y2: 132, label: "J₂" }
      ]
    },
    forces: [
      { kind: "grav", name: "$mg$", desc: "Gravity acts downward during all flights ($-y$)." },
      { kind: "impulse", name: "$J_n$", desc: "Floor normal impulses reduce rebound $v_{y,n} = e^n \\sqrt{2gH}$." }
    ],
    ncert: "After $n$-th bounce, vertical launch speed is $e^n v_0$, so flight time for that bounce is $2\\frac{e^n v_0}{g} = 2 e^n t_0$ where $t_0 = \\sqrt{\\frac{2H}{g}}$.",
    xComp: "Purely vertical bouncing ($v_x = 0$).",
    yComp: "$$T = t_0 + 2 e t_0 + 2 e^2 t_0 + 2 e^3 t_0 + \\dots = t_0\\left[1 + 2\\left(\\frac{e}{1-e}\\right)\\right]$$",
    solve: "$$T = \\sqrt{\\frac{2H}{g}}\\left(\\frac{1 + e}{1 - e}\\right)$$Correct option: **(B)**."
  },
  {
    id: "O-I-59",
    ex: "O-I",
    exLabel: "Exercise O-I",
    num: 59,
    topic: "D",
    qType: "Single Correct",
    question: "A ball of mass $m$ approaches a moving wall of infinite mass with a speed $v$ along the normal to the wall. The speed of the wall is $u$ toward the ball. The speed of the ball after 'elastic' collision with wall is:",
    options: [
      { text: "(A) $u + v$ away from the wall", correct: false },
      { text: "(B) $2u + v$ away from the wall", correct: true },
      { text: "(C) $|u - v|$ away from the wall", correct: false },
      { text: "(D) $|v - 2u|$ away from the wall", correct: false }
    ],
    answer: "(B) $2u + v$ away from the wall",
    fbd: {
      caption: "Ball (v→) hits infinite wall (←u) elastically",
      shapes: [
        { type: "block", x: 185, y: 45, w: 30, h: 120, fill: "#cbd5e1", label: "Wall" },
        { type: "circle", cx: 125, cy: 105, r: 16, fill: "#dbeafe", label: "m" }
      ],
      vectors: [
        { kind: "vel", x1: 80, y1: 80, x2: 125, y2: 80, label: "+v (in)" },
        { kind: "vel", x1: 185, y1: 105, x2: 152, y2: 105, label: "-u (wall)", ly: 90, anchor: "end" },
        { kind: "vel", x1: 109, y1: 132, x2: 45, y2: 132, label: "-(2u+v)", anchor: "end" },
        { kind: "impulse", x1: 185, y1: 125, x2: 148, y2: 125, label: "J_wall", ly: 144 }
      ]
    },
    forces: [
      { kind: "impulse", name: "$J_{\\text{wall}}$", desc: "Normal impulse away from wall along $-x$." }
    ],
    ncert: "In elastic collision ($e=1$), relative speed of separation equals relative speed of approach.",
    xComp: "Taking towards wall as $+x$: $u_{\\text{ball}} = +v$, $u_{\\text{wall}} = -u$. Since wall mass $\\to \\infty$, $v_{\\text{wall}} = -u$.\nRestitution: $(-u) - v_{\\text{ball}} = 1\\,(v - (-u)) = u + v \\implies v_{\\text{ball}} = -(2u + v)$.",
    yComp: "Normal impact along $x$ ($v_y = 0$).",
    solve: "Speed after collision is $2u + v$ **away from the wall**. Correct option: **(B)**."
  },
  {
    id: "O-I-60",
    ex: "O-I",
    exLabel: "Exercise O-I",
    num: 60,
    topic: "D",
    qType: "Single Correct",
    question: "A ball collides with an inclined plane of inclination $\\theta$ after falling through a distance $h$. If it moves horizontally just after the impact, the coefficient of restitution is:",
    options: [
      { text: "(A) $\\tan^2\\theta$", correct: true },
      { text: "(B) $\\cot^2\\theta$", correct: false },
      { text: "(C) $\\tan\\theta$", correct: false },
      { text: "(D) $\\cot\\theta$", correct: false }
    ],
    answer: "(A) $\\tan^2\\theta$",
    fbd: {
      caption: "Ball hits smooth incline θ vertically and bounces horizontally",
      shapes: [
        { type: "incline", points: "40,160 245,160 40,70", fill: "#e2e8f0", label: "θ" },
        { type: "circle", cx: 125, cy: 96, r: 12, fill: "#dbeafe", label: "m" }
      ],
      vectors: [
        { kind: "vel", x1: 125, y1: 42, x2: 125, y2: 83, label: "v₀=√(2gh)" },
        { kind: "vel", x1: 137, y1: 96, x2: 205, y2: 96, label: "v_out (horiz)" },
        { kind: "impulse", x1: 125, y1: 96, x2: 155, y2: 52, label: "J_⊥" },
        { kind: "grav", x1: 125, y1: 108, x2: 125, y2: 145, label: "mg" }
      ]
    },
    forces: [
      { kind: "impulse", name: "$J_\\perp$", desc: "Impulsive normal perpendicular to incline (zero tangential impulse on smooth incline)." },
      { kind: "grav", name: "$mg$", desc: "Weight downward (non-impulsive during collision)." }
    ],
    ncert: "Resolve velocity along the **tangent ($t$)** and **normal ($n$)** to the inclined plane: $v_t$ is unchanged, while $v_n' = e v_n$.",
    xComp: "Before impact, speed is $v_0 = \\sqrt{2gh}$ vertically down: $v_t = v_0\\sin\\theta$ (down incline), $v_n = v_0\\cos\\theta$ (into incline).\nAfter impact: $v_t' = v_0\\sin\\theta$, $v_n' = e v_0\\cos\\theta$ (out of incline).",
    yComp: "Moving horizontally after impact means the **vertical** ($y$) component of final velocity is zero! Projecting $v_t'$ and $v_n'$ onto vertical:$$v_y' = v_n'\\cos\\theta - v_t'\\sin\\theta = 0 \\implies e v_0\\cos^2\\theta = v_0\\sin^2\\theta$$",
    solve: "$$e = \\frac{\\sin^2\\theta}{\\cos^2\\theta} = \\tan^2\\theta$$Correct option: **(A)**."
  },
  {
    id: "O-I-61",
    ex: "O-I",
    exLabel: "Exercise O-I",
    num: 61,
    topic: "D",
    qType: "Single Correct",
    question: "A ball strikes a smooth horizontal ground at an angle of $45^\\circ$ with the vertical. What cannot be the possible angle of its velocity with the vertical after the collision? (Assume $e \\le 1$).",
    options: [
      { text: "(A) $45^\\circ$", correct: false },
      { text: "(B) $30^\\circ$", correct: true },
      { text: "(C) $53^\\circ$", correct: false },
      { text: "(D) $60^\\circ$", correct: false }
    ],
    answer: "(B) $30^\\circ$",
    fbd: {
      caption: "Oblique collision on smooth floor: v_x unchanged, v_y' = e v_y",
      shapes: [
        { type: "ground", x1: 20, x2: 280, y: 152, label: "Smooth horizontal floor" },
        { type: "line", x1: 150, y1: 45, x2: 150, y2: 152, dashed: true, label: "Normal" },
        { type: "circle", cx: 150, cy: 138, r: 12, fill: "#dbeafe", label: "m" }
      ],
      vectors: [
        { kind: "vel", x1: 85, y1: 68, x2: 140, y2: 128, label: "v (45°)" },
        { kind: "vel", x1: 160, y1: 128, x2: 235, y2: 88, label: "v' (θ'≥45°)" },
        { kind: "impulse", x1: 150, y1: 152, x2: 150, y2: 82, label: "J_y (up)" }
      ]
    },
    forces: [
      { kind: "impulse", name: "$J_y$", desc: "Purely vertical normal impulse along $+y$ (smooth floor $\\implies J_x = 0$)." }
    ],
    ncert: "Because ground is smooth, horizontal velocity $v_x$ is conserved; vertical velocity obeys $v_y' = e v_y$ ($0 \\le e \\le 1$).",
    xComp: "$$v_x' = v_x = v\\sin 45^\\circ$$",
    yComp: "$$v_y' = e v_y = e v\\cos 45^\\circ$$",
    solve: "$$\\tan\\theta' = \\frac{v_x'}{v_y'} = \\frac{\\tan 45^\\circ}{e} = \\frac{1}{e} \\ge 1 \\implies \\theta' \\ge 45^\\circ$$Hence $\\theta' = 30^\\circ$ ($< 45^\\circ$) is **impossible**. Correct option: **(B)**."
  },
  {
    id: "O-I-62",
    ex: "O-I",
    exLabel: "Exercise O-I",
    num: 62,
    topic: "D",
    qType: "Single Correct",
    question: "A ball is projected from ground with a velocity $V$ at an angle $\\theta$ to the vertical. On its path it makes an elastic collision with a vertical wall and returns to ground. The total time of flight of the ball is:",
    options: [
      { text: "(A) $\\frac{2V\\sin\\theta}{g}$", correct: false },
      { text: "(B) $\\frac{2V\\cos\\theta}{g}$", correct: true },
      { text: "(C) $\\frac{V\\sin 2\\theta}{g}$", correct: false },
      { text: "(D) $\\frac{V\\cos\\theta}{g}$", correct: false }
    ],
    answer: "(B) $\\frac{2V\\cos\\theta}{g}$",
    fbd: {
      caption: "Projectile bounces elastically off smooth vertical wall",
      shapes: [
        { type: "ground", x1: 20, x2: 245, y: 158, label: "Ground" },
        { type: "wall", x: 245, y1: 35, y2: 158, side: "right" },
        { type: "path", d: "M 55,158 Q 160,30 245,78 Q 165,112 90,158", dashed: true, color: "#059669" },
        { type: "circle", cx: 245, cy: 78, r: 7, fill: "#dbeafe", label: "" }
      ],
      vectors: [
        { kind: "vel", x1: 55, y1: 158, x2: 95, y2: 105, label: "V (θ to vert)" },
        { kind: "impulse", x1: 245, y1: 78, x2: 202, y2: 78, label: "J_x (horiz)" },
        { kind: "grav", x1: 150, y1: 60, x2: 150, y2: 98, label: "mg" }
      ]
    },
    forces: [
      { kind: "impulse", name: "$J_x$", desc: "Smooth vertical wall exerts purely horizontal impulse (reverses $v_x$, leaves $v_y$ unchanged!)." },
      { kind: "grav", name: "$mg$", desc: "Downward gravity controls vertical flight time." }
    ],
    ncert: "Vertical and horizontal motions are independent; a smooth vertical wall exerts zero $y$-impulse so vertical motion is completely unaffected!",
    xComp: "Initial $v_x = V\\sin\\theta$; wall reverses $v_x \\to -V\\sin\\theta$.",
    yComp: "Since angle $\\theta$ is with the **vertical**, initial vertical velocity is $v_y = V\\cos\\theta$ (unaffected by wall, $a_y = -g$).",
    solve: "$$T = \\frac{2 v_y}{g} = \\frac{2V\\cos\\theta}{g}$$Correct option: **(B)**."
  },
  {
    id: "O-I-63",
    ex: "O-I",
    exLabel: "Exercise O-I",
    num: 63,
    topic: "D",
    qType: "Single Correct",
    question: "A particle is projected from a smooth horizontal surface with velocity $v$ at an angle $\\theta$ from horizontal. Coefficient of restitution between the surface and ball is $e$. The distance of the point where ball strikes the surface second time from the point of projection is:",
    options: [
      { text: "(A) $\\frac{v^2\\sin 2\\theta(1+e^2)}{g}$", correct: false },
      { text: "(B) $\\frac{v^2\\sin 2\\theta(1+e^4)}{g}$", correct: false },
      { text: "(C) $\\frac{v^2\\sin 2\\theta(1+e^3)}{g}$", correct: false },
      { text: "(D) $\\frac{v^2\\sin 2\\theta(1+e)}{g}$", correct: true }
    ],
    answer: "(D) $\\frac{v^2\\sin 2\\theta(1+e)}{g}$",
    fbd: {
      caption: "Projectile bouncing once on smooth floor (R₁ + R₂)",
      shapes: [
        { type: "ground", x1: 15, x2: 285, y: 156, label: "Smooth horizontal surface" },
        { type: "path", d: "M 35,156 Q 105,30 175,156 Q 218,75 260,156", dashed: true, color: "#059669" },
        { type: "circle", cx: 175, cy: 148, r: 7, fill: "#dbeafe", label: "" }
      ],
      vectors: [
        { kind: "vel", x1: 35, y1: 156, x2: 72, y2: 105, label: "v (θ)" },
        { kind: "impulse", x1: 175, y1: 156, x2: 175, y2: 112, label: "J_y (no J_x)" },
        { kind: "grav", x1: 105, y1: 93, x2: 105, y2: 128, label: "mg" }
      ]
    },
    forces: [
      { kind: "impulse", name: "$J_y$", desc: "Smooth floor exerts purely vertical impulse ($v_x$ stays constant, $v_y' = e v_y$)." },
      { kind: "grav", name: "$mg$", desc: "Downward gravity throughout flight." }
    ],
    ncert: "Compute each hop's range $R_k = v_x T_k$ where $v_x = v\\cos\\theta$ is constant and $T_k = \\frac{2 v_{y,k}}{g}$.",
    xComp: "$v_x = v\\cos\\theta$ remains constant across the bounce. Range 1: $R_1 = v_x T_1 = \\frac{v^2\\sin 2\\theta}{g}$.",
    yComp: "Before 1st bounce $v_y = v\\sin\\theta$; after 1st bounce $v_y' = e v\\sin\\theta$, so $T_2 = e T_1$ and $R_2 = v_x T_2 = e R_1$.",
    solve: "$$D = R_1 + R_2 = R_1(1 + e) = \\frac{v^2\\sin 2\\theta (1+e)}{g}$$Correct option: **(D)**."
  },
  {
    id: "O-I-64",
    ex: "O-I",
    exLabel: "Exercise O-I",
    num: 64,
    topic: "D",
    qType: "Single Correct",
    question: "Two bodies $A$ and $B$ collide head-on (a) and obliquely (b) as shown. Circle the true statement:",
    options: [
      { text: "(A) They exert equal and opposite forces on each other in (a) but not in (b)", correct: false },
      { text: "(B) They exert equal and opposite force on each other in (b) but not in (a)", correct: false },
      { text: "(C) They exert equal and opposite force on each other in both (a) and (b)", correct: true },
      { text: "(D) The forces are equal and opposite to each other in (a), but only the components parallel to velocities are equal in (b).", correct: false }
    ],
    answer: "(C) They exert equal and opposite force on each other in both (a) and (b)",
    fbd: {
      caption: "Newton's Third Law in head-on (a) and oblique (b) collisions",
      shapes: [
        { type: "circle", cx: 85, cy: 70, r: 16, label: "A" },
        { type: "circle", cx: 117, cy: 70, r: 16, label: "B" },
        { type: "circle", cx: 195, cy: 120, r: 16, label: "A" },
        { type: "circle", cx: 222, cy: 138, r: 16, label: "B" }
      ],
      vectors: [
        { kind: "impulse", x1: 101, y1: 70, x2: 72, y2: 70, label: "-F" },
        { kind: "impulse", x1: 101, y1: 70, x2: 132, y2: 70, label: "+F" },
        { kind: "impulse", x1: 208, y1: 129, x2: 182, y2: 112, label: "-F" },
        { kind: "impulse", x1: 208, y1: 129, x2: 235, y2: 147, label: "+F" }
      ]
    },
    forces: [
      { kind: "impulse", name: "$\\vec{F}_{AB} = -\\vec{F}_{BA}$", desc: "Contact force pair obeys Newton's 3rd Law in every collision." }
    ],
    ncert: "By NCERT Newton's Third Law of Motion, mutual action-reaction forces $\\vec{F}_{AB}$ and $\\vec{F}_{BA}$ are always equal in magnitude and opposite in direction (vectorially).",
    xComp: "$F_{AB,x} = -F_{BA,x}$ in both (a) and (b).",
    yComp: "$F_{AB,y} = -F_{BA,y}$ in both (a) and (b).",
    solve: "Equal and opposite contact forces act in **both (a) and (b)**. Correct option: **(C)**."
  },
  {
    id: "O-I-65",
    ex: "O-I",
    exLabel: "Exercise O-I",
    num: 65,
    topic: "D",
    qType: "Single Correct",
    question: "A mass $m$ moves with a velocity $v$ and collides inelastically with another identical mass at rest. After collision the $1^{\\text{st}}$ mass moves with velocity $\\frac{v}{\\sqrt{3}}$ in a direction perpendicular to the initial direction of motion. Find the speed of the $2^{\\text{nd}}$ mass after collision:",
    options: [
      { text: "(A) $\\frac{2v}{\\sqrt{3}}$", correct: false },
      { text: "(B) $\\frac{v}{\\sqrt{3}}$", correct: false },
      { text: "(C) $v\\sqrt{\\frac{2}{3}}$", correct: false },
      { text: "(D) the situation of the problem is not possible without external impulse", correct: true }
    ],
    answer: "(D) the situation of the problem is not possible without external impulse",
    fbd: {
      caption: "2D collision check: KE_f = (5/6)mv² > KE_i = (1/2)mv² (impossible!)",
      shapes: [
        { type: "circle", cx: 140, cy: 115, r: 14, label: "m₁" },
        { type: "circle", cx: 170, cy: 115, r: 14, label: "m₂" }
      ],
      vectors: [
        { kind: "vel", x1: 65, y1: 115, x2: 122, y2: 115, label: "v (in)" },
        { kind: "vel", x1: 140, y1: 101, x2: 140, y2: 52, label: "v/√3 (+y)" },
        { kind: "vel", x1: 184, y1: 122, x2: 245, y2: 162, label: "v₂'" }
      ]
    },
    forces: [
      { kind: "impulse", name: "$\\pm J$", desc: "Internal collision impulse cannot increase kinetic energy in an inelastic collision." }
    ],
    ncert: "Always verify BOTH momentum conservation AND energy constraint ($K_f < K_i$ for an inelastic collision with no external energy/impulse source!).",
    xComp: "$$mv = 0 + m v_{2x}' \\implies v_{2x}' = v$$",
    yComp: "$$0 = m\\left(\\frac{v}{\\sqrt{3}}\\right) + m v_{2y}' \\implies v_{2y}' = -\\frac{v}{\\sqrt{3}}$$",
    solve: "Compute final kinetic energy from these components:$$K_f = \\frac{1}{2}m\\left(\\frac{v}{\\sqrt{3}}\\right)^2 + \\frac{1}{2}m\\left(v^2 + \\frac{v^2}{3}\\right) = \\frac{1}{2}mv^2\\left(\\frac{5}{3}\\right) = \\frac{5}{6}mv^2 > K_i = \\frac{1}{2}mv^2$$Because kinetic energy **increased** in an inelastic collision, this is **not possible without an external impulse**. Correct option: **(D)**."
  },
  {
    id: "O-I-66",
    ex: "O-I",
    exLabel: "Exercise O-I",
    num: 66,
    topic: "D",
    qType: "Single Correct",
    question: "[JEE Main-2013] Statement-I: A point particle of mass $m$ moving with speed $v$ collides with stationary point particle of mass $M$. If the maximum energy loss possible is given as $f\\left(\\frac{1}{2}mv^2\\right)$, then $f = \\left(\\frac{m}{M+m}\\right)$.\nStatement-II: Maximum energy loss occurs when the particles get stuck together as a result of the collision.",
    options: [
      { text: "(A) Statement-I is true, Statement-II is true, Statement-II is a correct explanation of Statement-I.", correct: false },
      { text: "(B) Statement-I is true, Statement-II is true, Statement-II is not a correct explanation of Statement-I.", correct: false },
      { text: "(C) Statement-I is true, Statement-II is false.", correct: false },
      { text: "(D) Statement-I is false, Statement-II is true.", correct: true }
    ],
    answer: "(D) Statement-I is false, Statement-II is true",
    fbd: {
      caption: "Max energy loss occurs in perfectly inelastic sticking (e = 0)",
      shapes: [
        { type: "circle", cx: 85, cy: 110, r: 12, label: "m" },
        { type: "circle", cx: 205, cy: 110, r: 20, label: "M" }
      ],
      vectors: [
        { kind: "vel", x1: 97, y1: 110, x2: 145, y2: 110, label: "v" },
        { kind: "impulse", x1: 185, y1: 110, x2: 152, y2: 110, label: "J_stick", ly: 128 }
      ]
    },
    forces: [
      { kind: "impulse", name: "$\\pm J$", desc: "Internal sticking impulse ($\\sum F_{\\text{ext}} = 0$)." }
    ],
    ncert: "Maximum KE loss occurs when $v_{\\text{rel,final}} = 0$ (perfectly inelastic collision, $e=0$): $\\Delta K_{\\max} = \\frac{1}{2}\\mu v^2 = \\frac{1}{2}\\frac{mM}{M+m}v^2$.",
    xComp: "$mv = (m+M)V \\implies V = \\frac{mv}{M+m}$.",
    yComp: "1D collision along $x$.",
    solve: "$$\\Delta K_{\\max} = \\frac{1}{2}mv^2 - \\frac{1}{2}(M+m)\\left(\\frac{mv}{M+m}\\right)^2 = \\left(\\frac{M}{M+m}\\right)\\left(\\frac{1}{2}mv^2\\right)$$Thus $f = \\frac{M}{M+m}$ (NOT $\\frac{m}{M+m}$)! So **Statement-I is false** and **Statement-II is true**. Correct option: **(D)**."
  },
  {
    id: "O-I-67",
    ex: "O-I",
    exLabel: "Exercise O-I",
    num: 67,
    topic: "D",
    qType: "Single Correct",
    question: "A ball of mass $m$ moving at a speed $v$ makes a head-on collision with an identical ball at rest. The kinetic energy of the balls after the collision is three fourths of the original. Find the coefficient of restitution.",
    options: [
      { text: "(A) $\\frac{1}{\\sqrt{2}}$", correct: true },
      { text: "(B) $\\sqrt{2}$", correct: false },
      { text: "(C) $\\sqrt{\\frac{3}{2}}$", correct: false },
      { text: "(D) $\\sqrt{\\frac{2}{3}}$", correct: false }
    ],
    answer: "(A) $\\frac{1}{\\sqrt{2}}$",
    fbd: {
      caption: "Identical balls head-on collision with restitution e",
      shapes: [
        { type: "circle", cx: 85, cy: 110, r: 16, label: "m" },
        { type: "circle", cx: 205, cy: 110, r: 16, label: "m" }
      ],
      vectors: [
        { kind: "vel", x1: 70, y1: 75, x2: 118, y2: 75, label: "v → v₁" },
        { kind: "vel", x1: 205, y1: 75, x2: 255, y2: 75, label: "0 → v₂" },
        { kind: "impulse", x1: 101, y1: 110, x2: 138, y2: 110, label: "-J", ly: 126 },
        { kind: "impulse", x1: 189, y1: 110, x2: 152, y2: 110, label: "+J", ly: 126 }
      ]
    },
    forces: [
      { kind: "impulse", name: "$\\pm J$", desc: "Internal contact impulses along $x$." }
    ],
    ncert: "Using $\\Delta K = \\frac{1}{2}\\mu(1 - e^2)v_{\\text{rel}}^2$ (or solving $v_1, v_2$ directly via $p_x$ and $e$).",
    xComp: "Momentum: $v_1 + v_2 = v$; Restitution: $v_2 - v_1 = e v \\implies v_1 = \\frac{1-e}{2}v, v_2 = \\frac{1+e}{2}v$.",
    yComp: "1D collision along $x$ ($v_y = 0$).",
    solve: "$$\\frac{K_f}{K_i} = \\frac{v_1^2 + v_2^2}{v^2} = \\frac{(1-e)^2 + (1+e)^2}{4} = \\frac{1 + e^2}{2} = \\frac{3}{4} \\implies e^2 = \\frac{1}{2} \\implies e = \\frac{1}{\\sqrt{2}}$$Correct option: **(A)**."
  },
  {
    id: "O-I-68",
    ex: "O-I",
    exLabel: "Exercise O-I",
    num: 68,
    topic: "E",
    qType: "Single Correct",
    question: "A bead of mass $m$ and diameter $d$ is sliding back and forth with velocity $v$ on a wire held between two rigid walls of length $L$. Assume that the collisions with the wall are perfectly elastic and there is no friction. The average force that the bouncing bead exerts on one of the walls is:",
    options: [
      { text: "(A) $\\frac{mv^2}{L - d}$", correct: true },
      { text: "(B) $\\frac{mv^2}{L + d}$", correct: false },
      { text: "(C) $\\frac{2mv^2}{L - d}$", correct: false },
      { text: "(D) $\\frac{2mv^2}{L + d}$", correct: false }
    ],
    answer: "(A) $\\frac{mv^2}{L - d}$",
    fbd: {
      caption: "Bead (diameter d) bouncing elastically between walls distance L apart",
      shapes: [
        { type: "wall", x: 45, y1: 55, y2: 155, side: "left" },
        { type: "wall", x: 255, y1: 55, y2: 155, side: "right" },
        { type: "rod", x1: 45, y1: 105, x2: 255, y2: 105, width: 2 },
        { type: "circle", cx: 237, cy: 105, r: 18, fill: "#dbeafe", label: "m, d" }
      ],
      vectors: [
        { kind: "vel", x1: 215, y1: 72, x2: 175, y2: 72, label: "v (round trip 2(L-d))", anchor: "end" },
        { kind: "impulse", x1: 255, y1: 105, x2: 215, y2: 105, label: "J_wall", ly: 132 }
      ]
    },
    forces: [
      { kind: "impulse", name: "$J_{\\text{wall}} = 2mv$", desc: "Elastic wall impulse per bounce along $x$." },
      { kind: "norm", name: "$N_{\\text{wire}}$", desc: "Vertical wire normal balancing $mg$ along $y$." }
    ],
    ncert: "Average force on a wall equals impulse per collision divided by time interval between consecutive hits on THAT same wall.",
    xComp: "Center of bead travels free distance $(L - d)$ one way, so round-trip distance between hits on the same wall is $2(L - d)$:$$\\Delta t = \\frac{2(L - d)}{v}, \\quad \\Delta p_x = 2mv$$",
    yComp: "Wire supports bead vertically ($N_{\\text{wire}} = mg$).",
    solve: "$$F_{\\text{avg}} = \\frac{\\Delta p_x}{\\Delta t} = \\frac{2mv}{2(L-d)/v} = \\frac{mv^2}{L - d}$$Correct option: **(A)**."
  },
  {
    id: "O-I-69",
    ex: "O-I",
    exLabel: "Exercise O-I",
    num: 69,
    topic: "E",
    qType: "Single Correct",
    question: "A continuous stream of particles of mass $m$ and velocity $v$ is emitted from a source at a rate of $n$ per second. The particles travel along a straight line, collide with a body of mass $M$ and get embedded in the body. If the mass $M$ was originally at rest, its velocity when it has received $N$ particles will be:",
    options: [
      { text: "(A) $\\frac{mvn}{Nm + n}$", correct: false },
      { text: "(B) $\\frac{mvN}{Nm + M}$", correct: true },
      { text: "(C) $\\frac{mv}{Nm + M}$", correct: false },
      { text: "(D) $\\frac{Nm + M}{mv}$", correct: false }
    ],
    answer: "(B) $\\frac{mvN}{Nm + M}$",
    fbd: {
      caption: "N particles (mass m, speed v) embed into mass M",
      shapes: [
        { type: "circle", cx: 55, cy: 105, r: 6, fill: "#be185d", label: "" },
        { type: "circle", cx: 80, cy: 105, r: 6, fill: "#be185d", label: "" },
        { type: "circle", cx: 105, cy: 105, r: 6, fill: "#be185d", label: "" },
        { type: "block", x: 175, y: 80, w: 56, h: 50, fill: "#e2e8f0", label: "M + Nm" }
      ],
      vectors: [
        { kind: "vel", x1: 112, y1: 105, x2: 168, y2: 105, label: "v (N×m)" },
        { kind: "vel", x1: 231, y1: 105, x2: 274, y2: 105, label: "V" }
      ]
    },
    forces: [
      { kind: "impulse", name: "$\\pm J$", desc: "Internal embedding impulses between particles and $M$ ($\\sum F_{\\text{ext},x} = 0$)." }
    ],
    ncert: "Treating $M$ + all $N$ embedded particles as a closed system with no external horizontal force, initial momentum equals final momentum.",
    xComp: "$$P_{ix} = N(mv) + M(0) = (M + Nm)V$$",
    yComp: "All motion is along $x$ ($v_y = 0$).",
    solve: "$$V = \\frac{mvN}{Nm + M}$$Correct option: **(B)**."
  },
  {
    id: "O-I-70",
    ex: "O-I",
    exLabel: "Exercise O-I",
    num: 70,
    topic: "E",
    qType: "Single Correct",
    question: "An open water-tight railway wagon of mass $5 \\times 10^3\\text{ kg}$ coasts at an initial velocity $1.2\\text{ m/s}$ without friction on a railway track. Rain drops fall vertically downwards into the wagon. The velocity of the wagon after it has collected $10^3\\text{ kg}$ of water will be:",
    options: [
      { text: "(A) $0.5\\text{ m/s}$", correct: false },
      { text: "(B) $2\\text{ m/s}$", correct: false },
      { text: "(C) $1\\text{ m/s}$", correct: true },
      { text: "(D) $1.5\\text{ m/s}$", correct: false }
    ],
    answer: "(C) $1\\text{ m/s}$",
    fbd: {
      caption: "Wagon (5000 kg) collects vertical rain (1000 kg) on smooth track",
      shapes: [
        { type: "ground", x1: 15, x2: 285, y: 155, label: "Frictionless track" },
        { type: "block", x: 90, y: 108, w: 110, h: 47, fill: "#e2e8f0", label: "Wagon (5×10³ kg)" }
      ],
      vectors: [
        { kind: "vel", x1: 120, y1: 42, x2: 120, y2: 96, label: "rain (v_x=0)" },
        { kind: "vel", x1: 165, y1: 42, x2: 165, y2: 96, label: "v_y" },
        { kind: "vel", x1: 200, y1: 130, x2: 255, y2: 130, label: "v_f" },
        { kind: "norm", x1: 145, y1: 155, x2: 145, y2: 185, label: "N_track", ly: 186 }
      ]
    },
    forces: [
      { kind: "grav", name: "$(M+m_w)g$", desc: "Weight downward ($-y$)." },
      { kind: "norm", name: "$N_{\\text{track}}$", desc: "Vertical normal reaction from track absorbs vertical rain impulse ($+y$). Zero horizontal external force!" }
    ],
    ncert: "Since raindrops fall vertically ($v_{\\text{rain},x} = 0$) and track is frictionless ($\\sum F_{\\text{ext},x} = 0$), horizontal momentum $p_x$ is conserved!",
    xComp: "$$M u_x + m_w(0) = (M + m_w) v_x \\implies (5 \\times 10^3)(1.2) = (5\\times 10^3 + 10^3)v_x$$",
    yComp: "Track normal $N_{\\text{track}}$ absorbs vertical momentum of falling rain ($\\sum F_y \\neq 0$ during impact).",
    solve: "$$v_x = \\frac{6000}{6000} = 1\\text{ m/s}$$Correct option: **(C)**."
  },
  {
    id: "O-I-71",
    ex: "O-I",
    exLabel: "Exercise O-I",
    num: 71,
    topic: "E",
    qType: "Single Correct",
    question: "The carriage of mass $M$ has constant initial velocity $u$ along a straight horizontal track when at $t = 0$, it starts raining. The rain drops have a vertical velocity $u'$ and result into addition of mass $m$ per second to the carriage. The velocity of car after $t$ seconds of start of rain is (Assume frictionless surface):",
    options: [
      { text: "(A) $\\frac{Mu}{M + mt}$", correct: true },
      { text: "(B) $\\frac{Mu + mu'}{M + mt}$", correct: false },
      { text: "(C) $\\frac{(u + u')(M+m)}{M}$", correct: false },
      { text: "(D) $\\frac{M(u+u')}{mt}$", correct: false }
    ],
    answer: "(A) $\\frac{Mu}{M + mt}$",
    fbd: {
      caption: "Carriage (M) + vertical rain (dm/dt = m, u_y = u', u_x = 0)",
      shapes: [
        { type: "ground", x1: 15, x2: 285, y: 155, label: "Frictionless horizontal track" },
        { type: "block", x: 90, y: 110, w: 110, h: 45, fill: "#e2e8f0", label: "M + mt" }
      ],
      vectors: [
        { kind: "vel", x1: 135, y1: 42, x2: 135, y2: 96, label: "u' (vertical)" },
        { kind: "vel", x1: 200, y1: 132, x2: 255, y2: 132, label: "v(t)" },
        { kind: "norm", x1: 145, y1: 155, x2: 145, y2: 185, label: "N_track", ly: 186 }
      ]
    },
    forces: [
      { kind: "norm", name: "$N_{\\text{track}}$", desc: "Vertical normal balances weight + vertical rain impact force ($m u'$)." },
      { kind: "fric", name: "$f = 0$", desc: "Frictionless track ($\\sum F_{\\text{ext},x} = 0$)." }
    ],
    ncert: "Variable mass thrust along $x$: $v_{\\text{rel},x} = 0 - v(t) = -v(t)$, or simply conserve horizontal momentum from $0$ to $t$ since rain brings $0$ $x$-momentum.",
    xComp: "Mass added in time $t$ is $mt$, all entering with $v_{\\text{rain},x} = 0$:$$M u + (mt)(0) = (M + mt) v(t)$$",
    yComp: "Vertical rain speed $u'$ creates extra downward force $m u'$ absorbed by the vertical normal reaction $N_{\\text{track}}$; it has zero $x$-component.",
    solve: "$$v(t) = \\frac{Mu}{M + mt}$$Correct option: **(A)**."
  },
  {
    id: "O-I-72",
    ex: "O-I",
    exLabel: "Exercise O-I",
    num: 72,
    topic: "E",
    qType: "Single Correct",
    question: "A wagon filled with sand has a hole so that sand leaks through the bottom at a constant rate $\\lambda$. An external force $\\vec{F}$ acts on the wagon in the direction of motion. Assuming instantaneous velocity of the wagon to be $\\vec{v}$ and initial mass of system to be $m_0$, the force equation governing the motion of the wagon is:",
    options: [
      { text: "(A) $\\vec{F} = m_0\\frac{d\\vec{v}}{dt} + \\lambda\\vec{v}$", correct: false },
      { text: "(B) $\\vec{F} = m_0\\frac{d\\vec{v}}{dt} - \\lambda\\vec{v}$", correct: false },
      { text: "(C) $\\vec{F} = (m_0 - \\lambda t)\\frac{d\\vec{v}}{dt}$", correct: true },
      { text: "(D) $\\vec{F} = (m_0 - \\lambda t)\\frac{d\\vec{v}}{dt} + \\lambda\\vec{v}$", correct: false }
    ],
    answer: "(C) $\\vec{F} = (m_0 - \\lambda t)\\frac{d\\vec{v}}{dt}$",
    fbd: {
      caption: "Leaking sand wagon: sand exits with same horizontal velocity v",
      shapes: [
        { type: "ground", x1: 15, x2: 285, y: 152, label: "Track" },
        { type: "block", x: 95, y: 102, w: 100, h: 42, fill: "#e2e8f0", label: "m = m₀−λt" },
        { type: "circle", cx: 145, cy: 154, r: 4, fill: "#d97706", label: "" },
        { type: "circle", cx: 145, cy: 168, r: 4, fill: "#d97706", label: "" }
      ],
      vectors: [
        { kind: "ext", x1: 195, y1: 122, x2: 255, y2: 122, label: "F_ext" },
        { kind: "vel", x1: 145, y1: 88, x2: 205, y2: 88, label: "v" },
        { kind: "vel", x1: 145, y1: 168, x2: 195, y2: 168, label: "v_sand,x = v" }
      ]
    },
    forces: [
      { kind: "ext", name: "$\\vec{F}$", desc: "External driving force along $+x$." },
      { kind: "grav", name: "$m(t)g$", desc: "Balanced by track normal reaction along $y$." }
    ],
    ncert: "By NCERT variable mass equation: $\\vec{F}_{\\text{ext}} + \\vec{v}_{\\text{rel}}\\frac{dm}{dt} = m(t)\\frac{d\\vec{v}}{dt}$.",
    xComp: "When sand leaks straight down out of the bottom, just as it leaves it retains the wagon's horizontal velocity $\\vec{v}$, so horizontal relative velocity $\\vec{v}_{\\text{rel},x} = \\vec{v}_{\\text{sand},x} - \\vec{v} = 0$! Hence thrust $= 0$!",
    yComp: "Instantaneous mass is $m(t) = m_0 - \\lambda t$.",
    solve: "$$\\vec{F} = (m_0 - \\lambda t)\\frac{d\\vec{v}}{dt}$$Correct option: **(C)**."
  },
  {
    id: "O-I-73",
    ex: "O-I",
    exLabel: "Exercise O-I",
    num: 73,
    topic: "E",
    qType: "Single Correct",
    question: "A balloon having mass $m$ is filled with gas and is held in hands of a boy. Then suddenly it gets released and gas starts coming out of it with a constant rate. The velocity of the ejected gases is also constant $2\\text{ m/s}$ with respect to the balloon. Find out the velocity of the balloon when the mass of gas is reduced to half (neglect gravity).",
    options: [
      { text: "(A) $\\ln 2$", correct: false },
      { text: "(B) $2\\ln 4$", correct: false },
      { text: "(C) $2\\ln 2$", correct: true },
      { text: "(D) none of these", correct: false }
    ],
    answer: "(C) $2\\ln 2$",
    fbd: {
      caption: "Rocket/balloon propulsion in zero gravity (v_rel = 2 m/s)",
      shapes: [
        { type: "circle", cx: 150, cy: 95, r: 28, fill: "#fef3c7", label: "m → m/2" }
      ],
      vectors: [
        { kind: "vel", x1: 150, y1: 67, x2: 150, y2: 28, label: "v_balloon" },
        { kind: "vel", x1: 150, y1: 123, x2: 150, y2: 165, label: "v_rel = 2 m/s↓" },
        { kind: "ext", x1: 165, y1: 95, x2: 165, y2: 55, label: "F_thrust" }
      ]
    },
    forces: [
      { kind: "ext", name: "$F_{\\text{thrust}}$", desc: "Thrust $-v_{\\text{rel}}\\frac{dm}{dt}$ propelling balloon opposite to exhaust ($+y$). Gravity neglected." }
    ],
    ncert: "By NCERT Tsiolkovsky rocket equation (with $g = 0$): $v - v_0 = v_{\\text{rel}}\\ln\\left(\\frac{m_0}{m_f}\\right)$.",
    xComp: "No motion perpendicular to exhaust axis ($v_x = 0$).",
    yComp: "Initial mass $m_0 = m$ (negligible skin mass), final mass $m_f = m/2$, $v_{\\text{rel}} = 2\\text{ m/s}$:$$m\\frac{dv}{dt} = -v_{\\text{rel}}\\frac{dm}{dt} \\implies \\int_0^v dv = -2\\int_m^{m/2} \\frac{dm'}{m'}$$",
    solve: "$$v = 2\\ln\\left(\\frac{m}{m/2}\\right) = 2\\ln 2\\text{ m/s}$$Correct option: **(C)**."
  },
  {
    id: "O-I-74",
    ex: "O-I",
    exLabel: "Exercise O-I",
    num: 74,
    topic: "E",
    qType: "Single Correct",
    question: "A rocket of mass $4000\\text{ kg}$ is set for vertical firing. How much gas must be ejected per second so that the rocket may have initial upwards acceleration of magnitude $19.6\\text{ m/s}^2$? [Exhaust speed of fuel $= 980\\text{ m/s}$].",
    options: [
      { text: "(A) $240\\text{ kg s}^{-1}$", correct: false },
      { text: "(B) $60\\text{ kg s}^{-1}$", correct: false },
      { text: "(C) $120\\text{ kg s}^{-1}$", correct: true },
      { text: "(D) None", correct: false }
    ],
    answer: "(C) $120\\text{ kg s}^{-1}$",
    fbd: {
      caption: "Vertical rocket launch: F_thrust − Mg = Ma",
      shapes: [
        { type: "polygon", points: "132,125 168,125 158,52 142,52", fill: "#e2e8f0", label: "4000kg" }
      ],
      vectors: [
        { kind: "ext", x1: 150, y1: 52, x2: 150, y2: 14, label: "F_thrust = v_rel(dm/dt)" },
        { kind: "grav", x1: 150, y1: 125, x2: 150, y2: 175, label: "Mg" },
        { kind: "acc", x1: 185, y1: 110, x2: 185, y2: 65, label: "a = 19.6 m/s²↑" }
      ]
    },
    forces: [
      { kind: "ext", name: "$F_{\\text{thrust}}$", desc: "Upward thrust $v_{\\text{rel}}\\left|\\frac{dm}{dt}\\right|$ along $+y$." },
      { kind: "grav", name: "$Mg$", desc: "Downward weight $4000 \\times 9.8\\text{ N}$ along $-y$." }
    ],
    ncert: "By NCERT vertical rocket equation: $v_{\\text{rel}}\\left|\\frac{dm}{dt}\\right| - Mg = Ma$.",
    xComp: "No horizontal forces ($a_x = 0$).",
    yComp: "Along $+y$ (upwards):$$980\\frac{dm}{dt} - 4000(9.8) = 4000(19.6)$$",
    solve: "$$980\\frac{dm}{dt} = 4000(9.8 + 19.6) = 4000(29.4) \\implies \\frac{dm}{dt} = 4000 \\times \\frac{29.4}{980} = 4000 \\times 0.03 = 120\\text{ kg s}^{-1}$$Correct option: **(C)**."
  }
];
