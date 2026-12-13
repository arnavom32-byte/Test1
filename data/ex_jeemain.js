window.EX_JEEMAIN = [
  {
    id: "JEE-MAIN-1",
    ex: "JEE-MAIN",
    exLabel: "JEE-Main",
    num: 1,
    topic: "D",
    qType: "Single Correct",
    question: "[JEE Main-2015] A particle of mass $m$ moving in the $x$ direction with speed $2v$ is hit by another particle of mass $2m$ moving in the $y$ direction with speed $v$. If the collision is perfectly inelastic, the percentage loss in the energy during the collision is close to:",
    options: [
      { text: "(1) $56\\%$", correct: true },
      { text: "(2) $62\\%$", correct: false },
      { text: "(3) $44\\%$", correct: false },
      { text: "(4) $50\\%$", correct: false }
    ],
    answer: "(1) $56\\%$",
    fbd: {
      caption: "2D perfectly inelastic collision: m(2v î) + 2m(v ĵ) → 3m(V)",
      shapes: [
        { type: "circle", cx: 95, cy: 112, r: 12, label: "m" },
        { type: "circle", cx: 155, cy: 158, r: 15, label: "2m" },
        { type: "circle", cx: 155, cy: 112, r: 18, fill: "#dcfce7", label: "3m" }
      ],
      vectors: [
        { kind: "vel", x1: 107, y1: 112, x2: 136, y2: 112, label: "2vî" },
        { kind: "vel", x1: 155, y1: 143, x2: 155, y2: 130, label: "vĵ" },
        { kind: "vel", x1: 173, y1: 98, x2: 235, y2: 45, label: "V = (2/3)v(î+ĵ)" }
      ]
    },
    forces: [
      { kind: "impulse", name: "$\\pm\\vec{J}$", desc: "Internal sticking impulses ($\\sum \\vec{F}_{\\text{ext}} = 0$)." }
    ],
    ncert: "Conserve $P_x$ and $P_y$ separately to find final velocity $\\vec{V}$, then calculate $\\frac{K_i - K_f}{K_i} \\times 100\\%$.",
    xComp: "$m(2v) = 3m V_x \\implies V_x = \\frac{2}{3}v$.",
    yComp: "$2m(v) = 3m V_y \\implies V_y = \\frac{2}{3}v$.",
    solve: "$K_i = \\frac{1}{2}m(2v)^2 + \\frac{1}{2}(2m)v^2 = 3mv^2$.\n$K_f = \\frac{1}{2}(3m)(V_x^2 + V_y^2) = \\frac{3}{2}m\\left(\\frac{4}{9}v^2 + \\frac{4}{9}v^2\\right) = \\frac{4}{3}mv^2$.\n$$\\%\\text{ loss} = \\frac{3 - 4/3}{3}\\times 100\\% = \\frac{5}{9}\\times 100\\% \\approx 55.6\\% \\approx 56\\%$$Correct option: **(1)**."
  },
  {
    id: "JEE-MAIN-2",
    ex: "JEE-MAIN",
    exLabel: "JEE-Main",
    num: 2,
    topic: "A",
    qType: "Single Correct",
    question: "[JEE Main-2015] Distance of the centre of mass of a solid uniform cone from its vertex is $z_0$. If the radius of its base is $R$ and its height is $h$, then $z_0$ is equal to:",
    options: [
      { text: "(1) $\\frac{5h}{8}$", correct: false },
      { text: "(2) $\\frac{3h^2}{8R}$", correct: false },
      { text: "(3) $\\frac{h^2}{4R}$", correct: false },
      { text: "(4) $\\frac{3h}{4}$", correct: true }
    ],
    answer: "(4) $\\frac{3h}{4}$",
    fbd: {
      caption: "Solid cone COM at z₀ = 3h/4 from vertex (h/4 from base)",
      shapes: [
        { type: "polygon", points: "150,35 90,155 210,155", fill: "#dbeafe", label: "" },
        { type: "com", cx: 150, cy: 125, label: "COM (z₀=3h/4)" },
        { type: "text", x: 150, y: 26, text: "Vertex (z=0)", bold: true }
      ],
      vectors: [
        { kind: "grav", x1: 150, y1: 125, x2: 150, y2: 168, label: "Mg" }
      ]
    },
    forces: [
      { kind: "grav", name: "$Mg$", desc: "Weight acts through COM at $3h/4$ below apex." }
    ],
    ncert: "Integrating circular disc slices of radius $r = \\frac{R}{h}z$ and mass $dm = \\rho\\pi r^2 dz$ from vertex $z=0$ to $z=h$.",
    xComp: "By axial symmetry, $x_{\\text{com}} = y_{\\text{com}} = 0$.",
    yComp: "$$z_0 = \\frac{\\int_0^h z\\,(\\rho\\pi (R z/h)^2 dz)}{\\int_0^h \\rho\\pi (R z/h)^2 dz} = \\frac{\\int_0^h z^3 dz}{\\int_0^h z^2 dz} = \\frac{h^4/4}{h^3/3}$$",
    solve: "$$z_0 = \\frac{3h}{4}$$Correct option: **(4)**."
  },
  {
    id: "JEE-MAIN-3",
    ex: "JEE-MAIN",
    exLabel: "JEE-Main",
    num: 3,
    topic: "D",
    qType: "Single Correct",
    question: "[JEE Main-2018] It is found that if a neutron suffers an elastic collinear collision with deuterium at rest, fractional loss of its energy is $p_d$; while for its similar collision with carbon nucleus at rest, fractional loss of energy is $p_c$. The values of $p_d$ and $p_c$ are respectively:",
    options: [
      { text: "(1) $(.28, .89)$", correct: false },
      { text: "(2) $(0, 0)$", correct: false },
      { text: "(3) $(0, 1)$", correct: false },
      { text: "(4) $(.89, .28)$", correct: true }
    ],
    answer: "(4) $(.89, .28)$",
    fbd: {
      caption: "Elastic head-on collision: neutron (1u) hits target (m₂ u)",
      shapes: [
        { type: "circle", cx: 85, cy: 108, r: 12, fill: "#dbeafe", label: "n(1)" },
        { type: "circle", cx: 205, cy: 108, r: 22, fill: "#e2e8f0", label: "m₂" }
      ],
      vectors: [
        { kind: "vel", x1: 97, y1: 108, x2: 145, y2: 108, label: "u" },
        { kind: "impulse", x1: 183, y1: 108, x2: 152, y2: 108, label: "±J", ly: 126 }
      ]
    },
    forces: [
      { kind: "impulse", name: "$\\pm J$", desc: "Internal elastic impulse ($e=1$)." }
    ],
    ncert: "In 1D elastic collision of mass $m_1$ with stationary $m_2$, fractional KE loss of $m_1$ is $\\frac{\\Delta K_1}{K_1} = \\frac{4 m_1 m_2}{(m_1 + m_2)^2}$.",
    xComp: "$v_1' = \\frac{m_1 - m_2}{m_1 + m_2}u \\implies 1 - \\left(\\frac{v_1'}{u}\\right)^2 = \\frac{4m_1 m_2}{(m_1+m_2)^2}$.",
    yComp: "Collinear 1D collision.",
    solve: "- Deuterium ($m_2 = 2, m_1 = 1$): $p_d = \\frac{4(1)(2)}{(1+2)^2} = \\frac{8}{9} \\approx 0.89$.\n- Carbon ($m_2 = 12, m_1 = 1$): $p_c = \\frac{4(1)(12)}{(1+12)^2} = \\frac{48}{169} \\approx 0.28$.\nCorrect option: **(4)**."
  },
  {
    id: "JEE-MAIN-4",
    ex: "JEE-MAIN",
    exLabel: "JEE-Main",
    num: 4,
    topic: "D",
    qType: "Single Correct",
    question: "[JEE Main-2018] In a collinear collision, a particle with an initial speed $v_0$ strikes a stationary particle of the same mass. If the final total kinetic energy is $50\\%$ greater than the original kinetic energy, the magnitude of the relative velocity between the two particles after collision is:",
    options: [
      { text: "(1) $\\sqrt{2}\\,v_0$", correct: true },
      { text: "(2) $\\frac{v_0}{2}$", correct: false },
      { text: "(3) $\\frac{v_0}{\\sqrt{2}}$", correct: false },
      { text: "(4) $\\frac{v_0}{4}$", correct: false }
    ],
    answer: "(1) $\\sqrt{2}\\,v_0$",
    fbd: {
      caption: "Super-elastic collision (K_f = 1.5 K_i) of equal masses m, m",
      shapes: [
        { type: "circle", cx: 85, cy: 108, r: 15, label: "m" },
        { type: "circle", cx: 205, cy: 108, r: 15, label: "m" }
      ],
      vectors: [
        { kind: "vel", x1: 100, y1: 108, x2: 145, y2: 108, label: "v₀" }
      ]
    },
    forces: [
      { kind: "impulse", name: "$\\pm J$", desc: "Internal super-elastic impulse ($p_x$ conserved, $K_f = \\frac{3}{2}K_i$)." }
    ],
    ncert: "Using COM energy decomposition: $K = K_{\\text{cm}} + \\frac{1}{2}\\mu v_{\\text{rel}}^2$. Here $K_{\\text{cm}}$ is constant!",
    xComp: "$K_i = \\frac{1}{2}mv_0^2$, with $v_{\\text{cm}} = \\frac{v_0}{2}$ so $K_{\\text{cm}} = \\frac{1}{2}(2m)(v_0/2)^2 = \\frac{1}{4}mv_0^2 = \\frac{1}{2}K_i$.\nSince $K_f = 1.5 K_i = \\frac{3}{4}mv_0^2$, internal relative KE is $\\frac{1}{2}\\mu v_{\\text{rel}}^2 = K_f - K_{\\text{cm}} = \\frac{1}{2}mv_0^2$.",
    yComp: "Collinear along $x$.",
    solve: "With $\\mu = m/2$:$$\\frac{1}{2}\\left(\\frac{m}{2}\\right)v_{\\text{rel}}^2 = \\frac{1}{2}mv_0^2 \\implies v_{\\text{rel}}^2 = 2v_0^2 \\implies v_{\\text{rel}} = \\sqrt{2}\\,v_0$$Correct option: **(1)**."
  },
  {
    id: "JEE-MAIN-5",
    ex: "JEE-MAIN",
    exLabel: "JEE-Main",
    num: 5,
    topic: "E",
    qType: "Single Correct",
    question: "[JEE Main-2018] The mass of a hydrogen molecule is $3.32 \\times 10^{-27}\\text{ kg}$. If $10^{23}$ hydrogen molecules strike, per second, a fixed wall of area $2\\text{ cm}^2$ at an angle of $45^\\circ$ to the normal, and rebound elastically with a speed of $10^3\\text{ m/s}$, then the pressure on the wall is nearly:",
    options: [
      { text: "(1) $4.70 \\times 10^3\\text{ N/m}^2$", correct: false },
      { text: "(2) $2.35 \\times 10^2\\text{ N/m}^2$", correct: false },
      { text: "(3) $4.70 \\times 10^2\\text{ N/m}^2$", correct: false },
      { text: "(4) $2.35 \\times 10^3\\text{ N/m}^2$", correct: true }
    ],
    answer: "(4) $2.35 \\times 10^3\\text{ N/m}^2$",
    fbd: {
      caption: "Molecules hit wall at 45° to normal and rebound elastically",
      shapes: [
        { type: "wall", x: 185, y1: 35, y2: 165, side: "right" },
        { type: "line", x1: 95, y1: 100, x2: 185, y2: 100, dashed: true, label: "Normal" }
      ],
      vectors: [
        { kind: "vel", x1: 110, y1: 50, x2: 182, y2: 98, label: "v (45°)" },
        { kind: "vel", x1: 182, y1: 102, x2: 110, y2: 150, label: "v (45°)" },
        { kind: "impulse", x1: 185, y1: 100, x2: 138, y2: 100, label: "Δp_n = 2mv cos45°", anchor: "end" }
      ]
    },
    forces: [
      { kind: "impulse", name: "$\\Delta p_n$", desc: "Normal wall force per molecule $= 2mv\\cos 45^\\circ$; tangential component unchanged." }
    ],
    ncert: "Normal force $F = n\\,(2mv\\cos\\theta)$ and pressure $P = F/A$.",
    xComp: "Along normal ($x$): $\\Delta p_x = 2 m v \\cos 45^\\circ$.",
    yComp: "Parallel to wall ($y$): $\\Delta p_y = 0$.",
    solve: "$$P = \\frac{n(2mv\\cos 45^\\circ)}{A} = \\frac{10^{23} \\times 2(3.32\\times 10^{-27})(10^3)(1/\\sqrt{2})}{2\\times 10^{-4}} = \\frac{3.32\\times 10^{-1}}{1.414\\times 10^{-4}} \\approx 2.35 \\times 10^3\\text{ N/m}^2$$Correct option: **(4)**."
  },
  {
    id: "JEE-MAIN-6",
    ex: "JEE-MAIN",
    exLabel: "JEE-Main",
    num: 6,
    topic: "A",
    qType: "Single Correct",
    question: "[JEE Main-2019 April] A uniform rectangular thin sheet $ABCD$ of mass $M$ has length $a$ and breadth $b$. If the shaded top-right quadrant $HBGO$ ($[a/2,a]\\times[b/2,b]$) is cut off, the coordinates of the centre of mass of the remaining portion will be:",
    options: [
      { text: "(1) $\\left(\\frac{2a}{3}, \\frac{2b}{3}\\right)$", correct: false },
      { text: "(2) $\\left(\\frac{5a}{3}, \\frac{5b}{3}\\right)$", correct: false },
      { text: "(3) $\\left(\\frac{3a}{4}, \\frac{3b}{4}\\right)$", correct: false },
      { text: "(4) $\\left(\\frac{5a}{12}, \\frac{5b}{12}\\right)$", correct: true }
    ],
    answer: "(4) $\\left(\\frac{5a}{12}, \\frac{5b}{12}\\right)$",
    fbd: {
      caption: "a×b rectangle minus top-right (a/2)×(b/2) quadrant",
      shapes: [
        { type: "polygon", points: "70,155 210,155 210,100 140,100 140,45 70,45", fill: "#dbeafe" },
        { type: "block", x: 140, y: 45, w: 70, h: 55, fill: "#ffffff", dashed: true, label: "Cut M/4" },
        { type: "com", cx: 128, cy: 109, label: "COM (5a/12, 5b/12)" }
      ],
      vectors: [
        { kind: "grav", x1: 128, y1: 109, x2: 128, y2: 148, label: "(3M/4)g" }
      ]
    },
    forces: [
      { kind: "grav", name: "$(3M/4)g$", desc: "Weight of remaining 3 quadrants." }
    ],
    ncert: "Using subtraction: full sheet $M$ at $(a/2, b/2)$ minus quadrant $M/4$ at $(3a/4, 3b/4)$.",
    xComp: "$$x_{\\text{com}} = \\frac{M(a/2) - (M/4)(3a/4)}{M - M/4} = \\frac{a/2 - 3a/16}{3/4} = \\frac{5a/16}{3/4} = \\frac{5a}{12}$$",
    yComp: "$$y_{\\text{com}} = \\frac{M(b/2) - (M/4)(3b/4)}{3M/4} = \\frac{5b}{12}$$",
    solve: "COM coordinate: $\\left(\\frac{5a}{12}, \\frac{5b}{12}\\right)$. Correct option: **(4)**."
  },
  {
    id: "JEE-MAIN-7",
    ex: "JEE-MAIN",
    exLabel: "JEE-Main",
    num: 7,
    topic: "C",
    qType: "Single Correct",
    question: "[JEE Main-2019 April] A wedge of mass $M = 4m$ lies on a frictionless plane. A particle of mass $m$ approaches the wedge with speed $v$. There is no friction between the particle and the plane or between the particle and the wedge. The maximum height climbed by the particle on the wedge is given by:",
    options: [
      { text: "(1) $\\frac{2v^2}{7g}$", correct: false },
      { text: "(2) $\\frac{v^2}{g}$", correct: false },
      { text: "(3) $\\frac{2v^2}{5g}$", correct: true },
      { text: "(4) $\\frac{v^2}{2g}$", correct: false }
    ],
    answer: "(3) $\\frac{2v^2}{5g}$",
    fbd: {
      caption: "Particle m(v) climbs smooth movable wedge M = 4m",
      shapes: [
        { type: "ground", x1: 15, x2: 285, y: 155, label: "Frictionless plane" },
        { type: "path", d: "M 125,155 L 235,155 L 235,75 Q 200,135 125,155 Z", fill: "#e2e8f0", label: "M=4m" },
        { type: "circle", cx: 70, cy: 145, r: 9, fill: "#dbeafe", label: "m" }
      ],
      vectors: [
        { kind: "vel", x1: 79, y1: 145, x2: 118, y2: 145, label: "v" },
        { kind: "norm", x1: 185, y1: 155, x2: 185, y2: 185, label: "N_floor", ly: 186 }
      ]
    },
    forces: [
      { kind: "grav", name: "$mg, 4mg$", desc: "Gravity converts relative KE into $mgh$." },
      { kind: "norm", name: "$N_{\\text{floor}}$", desc: "Purely vertical ($\\sum F_{\\text{ext},x} = 0$)." }
    ],
    ncert: "At max height, particle and wedge share common horizontal velocity $V$. Conserve $p_x$ and mechanical energy.",
    xComp: "$$mv = (m + 4m)V \\implies V = \\frac{v}{5}$$",
    yComp: "Loss in KE $= \\frac{1}{2}\\mu v^2$ converts into $mgh$:$$\\frac{1}{2}mv^2 - \\frac{1}{2}(5m)\\left(\\frac{v}{5}\\right)^2 = mgh$$",
    solve: "$$\\frac{1}{2}mv^2\\left(1 - \\frac{1}{5}\\right) = mgh \\implies \\frac{2}{5}v^2 = gh \\implies h = \\frac{2v^2}{5g}$$Correct option: **(3)**."
  },
  {
    id: "JEE-MAIN-8",
    ex: "JEE-MAIN",
    exLabel: "JEE-Main",
    num: 8,
    topic: "C",
    qType: "Single Correct",
    question: "[JEE Main-2019 April] A man (mass $= 50\\text{ kg}$) and his son (mass $= 20\\text{ kg}$) are standing on a frictionless surface facing each other. The man pushes his son so that he starts moving at a speed of $0.70\\text{ m s}^{-1}$ with respect to the man. The speed of the man with respect to the surface is:",
    options: [
      { text: "(1) $0.20\\text{ m s}^{-1}$", correct: true },
      { text: "(2) $0.14\\text{ m s}^{-1}$", correct: false },
      { text: "(3) $0.47\\text{ m s}^{-1}$", correct: false },
      { text: "(4) $0.28\\text{ m s}^{-1}$", correct: false }
    ],
    answer: "(1) $0.20\\text{ m s}^{-1}$",
    fbd: {
      caption: "Man (50 kg) pushes son (20 kg): relative speed = 0.70 m/s",
      shapes: [
        { type: "ground", x1: 15, x2: 285, y: 152, label: "Frictionless ice" },
        { type: "block", x: 95, y: 100, w: 30, h: 52, fill: "#dbeafe", label: "50" },
        { type: "block", x: 175, y: 116, w: 24, h: 36, fill: "#dcfce7", label: "20" }
      ],
      vectors: [
        { kind: "vel", x1: 95, y1: 122, x2: 45, y2: 122, label: "v_m", anchor: "end" },
        { kind: "vel", x1: 199, y1: 128, x2: 262, y2: 128, label: "0.70 - v_m" }
      ]
    },
    forces: [
      { kind: "impulse", name: "$\\pm J$", desc: "Internal push impulse along $x$ ($\\sum F_{\\text{ext},x} = 0$)." }
    ],
    ncert: "Speed of son relative to ground is $v_s = v_{\\text{rel}} - v_m = 0.70 - v_m$. Conserve $p_x$.",
    xComp: "$$0 = -50 v_m + 20(0.70 - v_m)$$",
    yComp: "Balanced vertically ($N = mg$).",
    solve: "$$70 v_m = 14 \\implies v_m = 0.20\\text{ m s}^{-1}$$Correct option: **(1)**."
  },
  {
    id: "JEE-MAIN-9",
    ex: "JEE-MAIN",
    exLabel: "JEE-Main",
    num: 9,
    topic: "D",
    qType: "Single Correct",
    question: "[JEE Main-2020 Jan] A particle of mass $m$ is dropped from a height $h$ above the ground. At the same time another particle of the same mass is thrown vertically upwards from the ground with a speed of $\\sqrt{2gh}$. If they collide head-on completely inelastically, the time taken for the combined mass to reach the ground, in units of $\\sqrt{\\frac{h}{g}}$, is:",
    options: [
      { text: "(1) $\\frac{1}{2}$", correct: false },
      { text: "(2) $\\sqrt{\\frac{1}{2}}$", correct: false },
      { text: "(3) $\\sqrt{\\frac{3}{4}}$", correct: false },
      { text: "(4) $\\sqrt{\\frac{3}{2}}$", correct: true }
    ],
    answer: "(4) $\\sqrt{\\frac{3}{2}}$",
    fbd: {
      caption: "Masses meet at 3h/4 in time t₁, stick (v_y=0 at peak!), fall 3h/4",
      shapes: [
        { type: "ground", x1: 20, x2: 280, y: 162, label: "Ground (y = 0)" },
        { type: "circle", cx: 150, cy: 62, r: 12, fill: "#dcfce7", label: "2m" }
      ],
      vectors: [
        { kind: "vel", x1: 112, y1: 30, x2: 112, y2: 60, label: "v₁=-gt₁", anchor: "end" },
        { kind: "vel", x1: 188, y1: 105, x2: 188, y2: 65, label: "v₂=√(2gh)-gt₁" },
        { kind: "grav", x1: 150, y1: 74, x2: 150, y2: 122, label: "2mg" }
      ]
    },
    forces: [
      { kind: "grav", name: "$2mg$", desc: "Gravity acts vertically throughout." },
      { kind: "impulse", name: "$\\pm J_y$", desc: "Internal sticking impulse ($p_y$ conserved during brief collision)." }
    ],
    ncert: "Find collision time $t_1$ and height $y_c$, conserve $p_y$ at impact, then solve free fall from $y_c$.",
    xComp: "Purely vertical motion ($v_x = 0$).",
    yComp: "Relative speed is $u_{\\text{rel}} = \\sqrt{2gh}$, so collision time $t_1 = \\frac{h}{\\sqrt{2gh}} = \\sqrt{\\frac{h}{2g}}$.\nCollision height: $y_c = h - \\frac{1}{2}g t_1^2 = h - \\frac{h}{4} = \\frac{3h}{4}$.\nVelocities just before collision: $v_1 = -g\\sqrt{\\frac{h}{2g}} = -\\sqrt{\\frac{gh}{2}}$, $v_2 = \\sqrt{2gh} - \\sqrt{\\frac{gh}{2}} = +\\sqrt{\\frac{gh}{2}}$.\nSticking momentum: $2m V_y = m v_1 + m v_2 = 0 \\implies V_y = 0$!",
    solve: "Combined mass falls from rest from height $3h/4$:$$t_2 = \\sqrt{\\frac{2(3h/4)}{g}} = \\sqrt{\\frac{3}{2}}\\sqrt{\\frac{h}{g}}$$Correct option: **(4)**."
  },
  {
    id: "JEE-MAIN-10",
    ex: "JEE-MAIN",
    exLabel: "JEE-Main",
    num: 10,
    topic: "D",
    qType: "Single Correct",
    question: "[JEE Main-2020 Jan] Two particles of equal mass $m$ have respective initial velocities $u\\hat{i}$ and $u\\left(\\frac{\\hat{i}+\\hat{j}}{2}\\right)$. They collide completely inelastically. The energy lost in the process is:",
    options: [
      { text: "(1) $\\frac{3}{4}mu^2$", correct: false },
      { text: "(2) $\\frac{1}{8}mu^2$", correct: true },
      { text: "(3) $\\sqrt{\\frac{2}{3}}mu^2$", correct: false },
      { text: "(4) $\\frac{1}{3}mu^2$", correct: false }
    ],
    answer: "(2) $\\frac{1}{8}mu^2$",
    fbd: {
      caption: "2D completely inelastic impact: ΔK = ½ μ |v₁ − v₂|²",
      shapes: [
        { type: "circle", cx: 145, cy: 110, r: 14, fill: "#dcfce7", label: "2m" }
      ],
      vectors: [
        { kind: "vel", x1: 65, y1: 110, x2: 130, y2: 110, label: "uî" },
        { kind: "vel", x1: 95, y1: 155, x2: 135, y2: 118, label: "u(î+ĵ)/2" }
      ]
    },
    forces: [
      { kind: "impulse", name: "$\\pm \\vec{J}$", desc: "Internal plastic impulse." }
    ],
    ncert: "Energy lost in completely inelastic collision is $\\Delta K = \\frac{1}{2}\\mu |\\vec{v}_1 - \\vec{v}_2|^2$.",
    xComp: "$v_{\\text{rel},x} = u - \\frac{u}{2} = \\frac{u}{2}$.",
    yComp: "$v_{\\text{rel},y} = 0 - \\frac{u}{2} = -\\frac{u}{2}$.",
    solve: "$$|\\vec{v}_{\\text{rel}}|^2 = \\frac{u^2}{4} + \\frac{u^2}{4} = \\frac{u^2}{2}, \\quad \\mu = \\frac{m}{2} \\implies \\Delta K = \\frac{1}{2}\\left(\\frac{m}{2}\\right)\\left(\\frac{u^2}{2}\\right) = \\frac{1}{8}mu^2$$Correct option: **(2)**."
  },
  {
    id: "JEE-MAIN-11",
    ex: "JEE-MAIN",
    exLabel: "JEE-Main",
    num: 11,
    topic: "D",
    qType: "Numerical",
    question: "[JEE Main-2020 Sep] A particle of mass $m$ is moving along the $x$-axis with initial velocity $u\\hat{i}$. It collides elastically with a particle of mass $10m$ at rest and then moves with half its initial kinetic energy. If $\\sin\\theta_1 = \\sqrt{n}\\sin\\theta_2$, then value of $n$ is ______.",
    options: [],
    answer: "$10.00$",
    fbd: {
      caption: "2D elastic scattering: m(uî) hits 10m(0); K₁' = K_i/2",
      shapes: [
        { type: "circle", cx: 145, cy: 108, r: 16, fill: "#e2e8f0", label: "10m" }
      ],
      vectors: [
        { kind: "vel", x1: 55, y1: 108, x2: 128, y2: 108, label: "uî" },
        { kind: "vel", x1: 145, y1: 95, x2: 205, y2: 45, label: "v₁ (θ₁)" },
        { kind: "vel", x1: 158, y1: 118, x2: 215, y2: 152, label: "v₂ (θ₂)" }
      ]
    },
    forces: [
      { kind: "impulse", name: "$\\pm\\vec{J}$", desc: "Internal elastic impulse ($p_x, p_y, K$ conserved)." }
    ],
    ncert: "Conserve $p_y$ perpendicular to initial motion and use KE partition.",
    xComp: "KE partition: $K_1' = \\frac{1}{2}K_i \\implies K_2' = K_i - K_1' = \\frac{1}{2}K_i = K_1'$.\nHence $\\frac{1}{2}m v_1^2 = \\frac{1}{2}(10m)v_2^2 \\implies v_1 = \\sqrt{10}\\,v_2$.",
    yComp: "Since initial $p_y = 0$:$$0 = m v_1 \\sin\\theta_1 - 10m v_2 \\sin\\theta_2 \\implies \\sin\\theta_1 = \\frac{10 v_2}{v_1}\\sin\\theta_2$$",
    solve: "$$\\sin\\theta_1 = \\frac{10}{\\sqrt{10}}\\sin\\theta_2 = \\sqrt{10}\\sin\\theta_2 \\implies n = 10.00$$"
  },
  {
    id: "JEE-MAIN-12",
    ex: "JEE-MAIN",
    exLabel: "JEE-Main",
    num: 12,
    topic: "D",
    qType: "Single Correct",
    question: "[JEE Main-2020 Sep] A block of mass $1.9\\text{ kg}$ is at rest at the edge of a table of height $1\\text{ m}$. A bullet of mass $0.1\\text{ kg}$ collides with the block and sticks to it. If the velocity of the bullet is $20\\text{ m/s}$ in the horizontal direction just before the collision then the kinetic energy just before the combined system strikes the floor is ($g = 10\\text{ m/s}^2$, no rotation):",
    options: [
      { text: "(1) $21\\text{ J}$", correct: true },
      { text: "(2) $23\\text{ J}$", correct: false },
      { text: "(3) $19\\text{ J}$", correct: false },
      { text: "(4) $20\\text{ J}$", correct: false }
    ],
    answer: "(1) $21\\text{ J}$",
    fbd: {
      caption: "0.1 kg bullet (20 m/s) embeds in 1.9 kg block on 1 m high table",
      shapes: [
        { type: "block", x: 35, y: 100, w: 120, h: 65, fill: "#f1f5f9", label: "Table (h = 1m)" },
        { type: "ground", x1: 15, x2: 285, y: 165, label: "Floor" },
        { type: "block", x: 118, y: 74, w: 36, h: 26, fill: "#dbeafe", label: "1.9kg" },
        { type: "path", d: "M 154,87 Q 210,95 245,165", dashed: true, color: "#059669" }
      ],
      vectors: [
        { kind: "vel", x1: 55, y1: 87, x2: 114, y2: 87, label: "20 m/s (0.1)" },
        { kind: "grav", x1: 210, y1: 125, x2: 210, y2: 158, label: "2g" }
      ]
    },
    forces: [
      { kind: "grav", name: "$2g$", desc: "Gravity adds $Mgh$ during 1 m drop after collision." }
    ],
    ncert: "First find $V$ right after sticking via $p_x$ conservation, then add $Mgh$ via energy conservation.",
    xComp: "$$0.1(20) = (1.9 + 0.1)V \\implies 2 = 2V \\implies V = 1\\text{ m/s}$$",
    yComp: "Initial KE after impact $= \\frac{1}{2}(2)(1)^2 = 1\\text{ J}$. Falling height $h = 1\\text{ m}$ adds $\\Delta K = Mgh = 2(10)(1) = 20\\text{ J}$.",
    solve: "$$K_{\\text{floor}} = 1 + 20 = 21\\text{ J}$$Correct option: **(1)**."
  },
  {
    id: "JEE-MAIN-13",
    ex: "JEE-MAIN",
    exLabel: "JEE-Main",
    num: 13,
    topic: "D",
    qType: "Single Correct",
    question: "[JEE Main-2020 Sep] Particle $A$ of mass $m_1$ moving with velocity $(\\sqrt{3}\\hat{i}+\\hat{j})\\text{ m s}^{-1}$ collides with another particle $B$ of mass $m_2$ at rest. If $m_1 = 2m_2$ and after collision $\\vec{V}_1 = (\\hat{i}+\\sqrt{3}\\hat{j})\\text{ m s}^{-1}$, the angle between $\\vec{V}_1$ and $\\vec{V}_2$ is:",
    options: [
      { text: "(1) $60^\\circ$", correct: false },
      { text: "(2) $15^\\circ$", correct: false },
      { text: "(3) $-45^\\circ$", correct: false },
      { text: "(4) $105^\\circ$", correct: true }
    ],
    answer: "(4) $105^\\circ$",
    fbd: {
      caption: "V₁ at 60° (î+√3ĵ) and V₂ at −45° (î−ĵ) ⇒ angle = 105°",
      shapes: [
        { type: "circle", cx: 145, cy: 108, r: 8, fill: "#fef3c7", label: "" }
      ],
      vectors: [
        { kind: "vel", x1: 65, y1: 148, x2: 136, y2: 112, label: "u₁ (30°)" },
        { kind: "vel", x1: 145, y1: 108, x2: 185, y2: 40, label: "V₁ (60°)" },
        { kind: "vel", x1: 145, y1: 108, x2: 210, y2: 170, label: "V₂ (-45°)" }
      ]
    },
    forces: [
      { kind: "impulse", name: "$\\pm\\vec{J}$", desc: "Internal collision impulse ($\\vec{P}_i = \\vec{P}_f$)." }
    ],
    ncert: "Use $m_1 \\vec{u}_1 = m_1 \\vec{V}_1 + m_2 \\vec{V}_2$ in $x$ and $y$.",
    xComp: "$2(\\sqrt{3}) = 2(1) + V_{2x} \\implies V_{2x} = 2(\\sqrt{3} - 1)$.",
    yComp: "$2(1) = 2(\\sqrt{3}) + V_{2y} \\implies V_{2y} = -2(\\sqrt{3} - 1)$.",
    solve: "$\\vec{V}_1 = \\hat{i} + \\sqrt{3}\\hat{j}$ makes $+60^\\circ$ with $+x$. $\\vec{V}_2 = 2(\\sqrt{3}-1)(\\hat{i} - \\hat{j})$ makes $-45^\\circ$ with $+x$. Angle between them $= 60^\\circ - (-45^\\circ) = 105^\\circ$. Correct option: **(4)**."
  },
  {
    id: "JEE-MAIN-14",
    ex: "JEE-MAIN",
    exLabel: "JEE-Main",
    num: 14,
    topic: "A",
    qType: "Numerical",
    question: "[JEE Main-2020 Sep] The centre of mass of a solid hemisphere of radius $8\\text{ cm}$ is $X\\text{ cm}$ from the centre of the flat surface. Then value of $X$ is ______.",
    options: [],
    answer: "$3.00$",
    fbd: {
      caption: "Solid hemisphere (R = 8 cm): COM at 3R/8 = 3 cm",
      shapes: [
        { type: "path", d: "M 85,135 A 65,65 0 0,1 215,135 Z", fill: "#dbeafe" },
        { type: "com", cx: 150, cy: 110, label: "COM (3R/8)" }
      ],
      vectors: [
        { kind: "grav", x1: 150, y1: 110, x2: 150, y2: 155, label: "Mg" }
      ]
    },
    forces: [
      { kind: "grav", name: "$Mg$", desc: "Weight acts through COM at $3R/8$ from flat face center." }
    ],
    ncert: "Standard NCERT COM result for solid hemisphere: $y_{\\text{com}} = \\frac{3R}{8}$.",
    xComp: "By axial symmetry, $x_{\\text{com}} = 0$.",
    yComp: "$y_{\\text{com}} = \\frac{3R}{8} = \\frac{3(8)}{8} = 3\\text{ cm}$.",
    solve: "$$X = 3.00$$"
  },
  {
    id: "JEE-MAIN-15",
    ex: "JEE-MAIN",
    exLabel: "JEE-Main",
    num: 15,
    topic: "D",
    qType: "Numerical",
    question: "[JEE Main-2021 March] A ball of mass $10\\text{ kg}$ moving with velocity $10\\sqrt{3}\\text{ m s}^{-1}$ along $X$-axis hits another ball of mass $20\\text{ kg}$ at rest. After collision, first ball comes to rest and second disintegrates into two equal pieces: one moves along $Y$-axis at $10\\text{ m/s}$, second moves at $20\\text{ m/s}$ at angle $\\theta$ (degree) below $X$-axis. Value of $\\theta$ to nearest integer is ______.",
    options: [],
    answer: "$30$",
    fbd: {
      caption: "10 kg(10√3 î) → 20 kg splits into 10 kg(10 ĵ) & 10 kg(20 m/s at -θ)",
      shapes: [
        { type: "circle", cx: 145, cy: 108, r: 9, fill: "#fef3c7" }
      ],
      vectors: [
        { kind: "vel", x1: 55, y1: 108, x2: 135, y2: 108, label: "10√3 î (10kg)" },
        { kind: "vel", x1: 145, y1: 108, x2: 145, y2: 45, label: "10 ĵ (10kg)" },
        { kind: "vel", x1: 145, y1: 108, x2: 220, y2: 152, label: "20 at -θ (10kg)" }
      ]
    },
    forces: [
      { kind: "impulse", name: "$J_{\\text{int}}$", desc: "Internal collision & fragmentation impulses ($\\sum \\vec{F}_{\\text{ext}} = 0$)." }
    ],
    ncert: "Conserve $P_x$ and $P_y$ across the collision.",
    xComp: "$$10(10\\sqrt{3}) = 10(0) + 10(20\\cos\\theta) \\implies \\cos\\theta = \\frac{100\\sqrt{3}}{200} = \\frac{\\sqrt{3}}{2}$$",
    yComp: "Check $y$-momentum: $0 = 10(10) - 10(20\\sin\\theta) \\implies \\sin\\theta = \\frac{1}{2}$.",
    solve: "$$\\theta = 30^\\circ$$"
  },
  {
    id: "JEE-MAIN-16",
    ex: "JEE-MAIN",
    exLabel: "JEE-Main",
    num: 16,
    topic: "D",
    qType: "Single Correct",
    question: "[JEE Main-2021 March] A large block of wood of mass $M = 5.99\\text{ kg}$ is hanging from two long massless cords. A bullet of mass $m = 10\\text{ g}$ is fired into the block and gets embedded in it. The (block + bullet) rises vertically $h = 9.8\\text{ cm}$. Speed of bullet just before collision is ($g = 9.8\\text{ m s}^{-2}$):",
    options: [
      { text: "(1) $841.4\\text{ m/s}$", correct: false },
      { text: "(2) $811.4\\text{ m/s}$", correct: false },
      { text: "(3) $831.4\\text{ m/s}$", correct: true },
      { text: "(4) $821.4\\text{ m/s}$", correct: false }
    ],
    answer: "(3) $831.4\\text{ m/s}$",
    fbd: {
      caption: "Ballistic pendulum: 10g bullet embeds in 5.99 kg block, rises 9.8 cm",
      shapes: [
        { type: "ceiling", x1: 100, x2: 200, y: 24 },
        { type: "string", x1: 132, y1: 24, x2: 132, y2: 110 },
        { type: "string", x1: 168, y1: 24, x2: 168, y2: 110 },
        { type: "block", x: 120, y: 110, w: 60, h: 36, fill: "#e2e8f0", label: "5.99kg" }
      ],
      vectors: [
        { kind: "vel", x1: 45, y1: 128, x2: 116, y2: 128, label: "v (0.01kg)" },
        { kind: "tens", x1: 150, y1: 110, x2: 150, y2: 65, label: "2T" },
        { kind: "grav", x1: 150, y1: 146, x2: 150, y2: 184, label: "6g" }
      ]
    },
    forces: [
      { kind: "tens", name: "$2T$", desc: "Vertical cord tensions during horizontal impact." },
      { kind: "grav", name: "$(M+m)g$", desc: "Weight during swing of $h = 0.098\\text{ m}$." }
    ],
    ncert: "Combine $m v = (M+m)V$ with $V = \\sqrt{2gh}$.",
    xComp: "$0.01\\,v = (5.99 + 0.01)V = 6V$.",
    yComp: "$V = \\sqrt{2(9.8)(0.098)} = 0.98\\sqrt{2}\\text{ m/s}$.",
    solve: "$$v = 600(0.98\\sqrt{2}) = 588\\sqrt{2} \\approx 588(1.414) = 831.4\\text{ m/s}$$Correct option: **(3)**."
  },
  {
    id: "JEE-MAIN-17",
    ex: "JEE-MAIN",
    exLabel: "JEE-Main",
    num: 17,
    topic: "D",
    qType: "Single Correct",
    question: "[JEE Main-2021 March] A rubber ball is released from a height of $5\\text{ m}$ above the floor. It bounces back repeatedly, always rising to $\\frac{81}{100}$ of the height through which it falls. Find the average speed of the ball ($g = 10\\text{ m s}^{-2}$):",
    options: [
      { text: "(1) $3.0\\text{ m s}^{-1}$", correct: false },
      { text: "(2) $3.50\\text{ m s}^{-1}$", correct: false },
      { text: "(3) $2.0\\text{ m s}^{-1}$", correct: false },
      { text: "(4) $2.50\\text{ m s}^{-1}$", correct: true }
    ],
    answer: "(4) $2.50\\text{ m s}^{-1}$",
    fbd: {
      caption: "Repeated bounces with e² = 81/100 ⇒ e = 0.9",
      shapes: [
        { type: "ground", x1: 15, x2: 285, y: 162, label: "Floor" },
        { type: "path", d: "M 55,40 L 95,162 L 135,65 L 175,162 L 210,85 L 245,162", dashed: true, color: "#059669" }
      ],
      vectors: [
        { kind: "grav", x1: 55, y1: 45, x2: 55, y2: 88, label: "mg" },
        { kind: "impulse", x1: 95, y1: 162, x2: 95, y2: 120, label: "J_n" }
      ]
    },
    forces: [
      { kind: "grav", name: "$mg$", desc: "Gravity throughout flights." },
      { kind: "impulse", name: "$J_n$", desc: "Normal bounce impulses." }
    ],
    ncert: "$v_{\\text{avg}} = \\frac{\\text{Total Distance}}{\\text{Total Time}}$, where $D = H\\frac{1+e^2}{1-e^2}$ and $T = \\sqrt{\\frac{2H}{g}}\\frac{1+e}{1-e}$.",
    xComp: "Purely vertical ($v_x = 0$).",
    yComp: "Here $e^2 = 0.81 \\implies e = 0.9$, and $t_0 = \\sqrt{\\frac{2(5)}{10}} = 1\\text{ s}$.\n$D = 5\\left(\\frac{1+0.81}{1-0.81}\\right) = 5\\left(\\frac{1.81}{0.19}\\right)\\text{ m}$.\n$T = 1\\left(\\frac{1+0.9}{1-0.9}\\right) = 19\\text{ s}$.",
    solve: "$$v_{\\text{avg}} = \\frac{5 \\times 1.81}{0.19 \\times 19} = \\frac{9.05}{3.61} \\approx 2.50\\text{ m s}^{-1}$$Correct option: **(4)**."
  },
  {
    id: "JEE-MAIN-18",
    ex: "JEE-MAIN",
    exLabel: "JEE-Main",
    num: 18,
    topic: "A",
    qType: "Numerical",
    question: "[JEE Main-2021 March] The disc of mass $M$ with uniform surface mass density $\\sigma$ is shown. The centre of mass of the quarter disc (radius $a$, shaded area) is at $\\left(\\frac{x}{3}\\frac{a}{\\pi}, \\frac{x}{3}\\frac{a}{\\pi}\\right)$ where $x$ is ______.",
    options: [],
    answer: "$4$",
    fbd: {
      caption: "Quarter disc of radius a in 1st quadrant",
      shapes: [
        { type: "path", d: "M 130,145 L 210,145 A 80,80 0 0,0 130,65 Z", fill: "#dbeafe" },
        { type: "com", cx: 164, cy: 111, label: "COM (4a/3π, 4a/3π)" }
      ],
      vectors: [
        { kind: "grav", x1: 164, y1: 111, x2: 164, y2: 148, label: "(M/4)g" }
      ]
    },
    forces: [
      { kind: "grav", name: "$(M/4)g$", desc: "Weight acts through $(4a/3\\pi, 4a/3\\pi)$." }
    ],
    ncert: "By NCERT COM of a uniform quarter disc of radius $a$ (note PDF text says 'area' as a typo for radius $a$): $x_{\\text{com}} = y_{\\text{com}} = \\frac{4a}{3\\pi}$.",
    xComp: "Integrating polar wedges $r\\,dr\\,d\\theta$ from $0$ to $\\pi/2$: $x_{\\text{com}} = \\frac{\\int_0^a r^2 dr \\int_0^{\\pi/2} \\cos\\theta\\,d\\theta}{\\pi a^2/4} = \\frac{a^3/3}{\\pi a^2/4} = \\frac{4a}{3\\pi}$.",
    yComp: "By symmetry about $y = x$, $y_{\\text{com}} = \\frac{4a}{3\\pi}$.",
    solve: "Comparing $\\frac{4a}{3\\pi}$ with $\\frac{x}{3}\\frac{a}{\\pi}$ gives **$x = 4$**."
  },
  {
    id: "JEE-MAIN-19",
    ex: "JEE-MAIN",
    exLabel: "JEE-Main",
    num: 19,
    topic: "D",
    qType: "Single Correct",
    question: "[JEE Main-2021 July] Two billiard balls of equal mass $30\\text{ g}$ strike a rigid wall with same speed of $108\\text{ kmph}$ at different angles: ball (a) hits normally ($0^\\circ$), ball (b) hits at $45^\\circ$ to normal. If balls reflect with the same speed, ratio of magnitudes of impulses imparted to ball (a) and ball (b) by the wall along $X$-direction is:",
    options: [
      { text: "(1) $1 : 1$", correct: false },
      { text: "(2) $\\sqrt{2} : 1$", correct: true },
      { text: "(3) $2 : 1$", correct: false },
      { text: "(4) $1 : \\sqrt{2}$", correct: false }
    ],
    answer: "(2) $\\sqrt{2} : 1$",
    fbd: {
      caption: "Ball (a) normal hit vs Ball (b) 45° oblique hit on rigid wall",
      shapes: [
        { type: "wall", x: 115, y1: 35, y2: 160, side: "right" },
        { type: "wall", x: 245, y1: 35, y2: 160, side: "right" },
        { type: "text", x: 75, y: 175, text: "Ball (a): 0°", bold: true },
        { type: "text", x: 205, y: 175, text: "Ball (b): 45°", bold: true }
      ],
      vectors: [
        { kind: "vel", x1: 55, y1: 98, x2: 112, y2: 98, label: "u" },
        { kind: "impulse", x1: 115, y1: 118, x2: 65, y2: 118, label: "2mu", anchor: "end" },
        { kind: "vel", x1: 175, y1: 55, x2: 242, y2: 98, label: "u (45°)" },
        { kind: "impulse", x1: 245, y1: 98, x2: 195, y2: 98, label: "2mu cos45°", anchor: "end" }
      ],
      axes: false
    },
    forces: [
      { kind: "impulse", name: "$J_{ax}, J_{bx}$", desc: "Normal wall impulses along $-X$." }
    ],
    ncert: "$J_x = m|\\Delta v_x|$.",
    xComp: "- Ball (a): $v_{ax} = +u \\to -u \\implies J_{ax} = 2mu$.\n- Ball (b): $v_{bx} = +u\\cos 45^\\circ \\to -u\\cos 45^\\circ \\implies J_{bx} = 2mu\\cos 45^\\circ = \\sqrt{2}mu$.",
    yComp: "Parallel component $v_{by} = -u\\sin 45^\\circ$ is unchanged ($J_y = 0$).",
    solve: "$$\\frac{J_{ax}}{J_{bx}} = \\frac{2mu}{\\sqrt{2}mu} = \\sqrt{2} : 1$$Correct option: **(2)**."
  },
  {
    id: "JEE-MAIN-20",
    ex: "JEE-MAIN",
    exLabel: "JEE-Main",
    num: 20,
    topic: "D",
    qType: "Numerical",
    question: "[JEE Main-2021 July] A body of mass $2\\text{ kg}$ moving with a speed of $4\\text{ m/s}$ makes an elastic collision with another body at rest and continues to move in the original direction but with one fourth of its initial speed. The speed of the two body centre of mass is $\\frac{x}{10}\\text{ m/s}$. Then value of $x$ is ______.",
    options: [],
    answer: "$25$",
    fbd: {
      caption: "2 kg (4 m/s → 1 m/s) collides elastically with m₂ at rest",
      shapes: [
        { type: "circle", cx: 85, cy: 108, r: 16, label: "2 kg" },
        { type: "circle", cx: 205, cy: 108, r: 14, label: "m₂" },
        { type: "com", cx: 130, cy: 108, label: "v_cm" }
      ],
      vectors: [
        { kind: "vel", x1: 65, y1: 72, x2: 118, y2: 72, label: "4 → 1" }
      ]
    },
    forces: [
      { kind: "impulse", name: "$\\pm J$", desc: "Internal elastic impulse ($v_{\\text{cm}}$ constant)." }
    ],
    ncert: "Find $m_2$ from elastic formula $v_1' = \\frac{m_1-m_2}{m_1+m_2}u_1$, then evaluate $v_{\\text{cm}} = \\frac{m_1 u_1}{m_1 + m_2}$.",
    xComp: "$$1 = \\frac{2 - m_2}{2 + m_2}(4) \\implies 2 + m_2 = 8 - 4m_2 \\implies 5m_2 = 6 \\implies m_2 = 1.2\\text{ kg}$$",
    yComp: "1D along $x$.",
    solve: "$$v_{\\text{cm}} = \\frac{2(4)}{2 + 1.2} = \\frac{8}{3.2} = 2.5\\text{ m/s} = \\frac{25}{10}\\text{ m/s} \\implies x = 25$$"
  },
  {
    id: "JEE-MAIN-21",
    ex: "JEE-MAIN",
    exLabel: "JEE-Main",
    num: 21,
    topic: "D",
    qType: "Numerical",
    question: "[JEE Main-2021 Aug] A bullet of $10\\text{ g}$, moving with velocity $v$, collides head-on with the stationary bob of a pendulum and recoils with velocity $100\\text{ m/s}$. Length of pendulum is $0.5\\text{ m}$ and mass of bob is $1\\text{ kg}$. Minimum value of $v =$ ____ $\\text{m/s}$ so that the pendulum describes a circle ($g = 10\\text{ m/s}^2$).",
    options: [],
    answer: "$400$",
    fbd: {
      caption: "10 g bullet recoils at -100 m/s; 1 kg bob needs √(5gL) = 5 m/s",
      shapes: [
        { type: "ceiling", x1: 110, x2: 190, y: 24 },
        { type: "string", x1: 150, y1: 24, x2: 150, y2: 122, label: "0.5m" },
        { type: "circle", cx: 150, cy: 136, r: 14, fill: "#dcfce7", label: "1kg" },
        { type: "circle", cx: 80, cy: 136, r: 5, fill: "#be185d", label: "10g" }
      ],
      vectors: [
        { kind: "vel", x1: 88, y1: 126, x2: 130, y2: 126, label: "v (in)" },
        { kind: "vel", x1: 128, y1: 148, x2: 75, y2: 148, label: "100←", anchor: "end" },
        { kind: "vel", x1: 164, y1: 136, x2: 225, y2: 136, label: "V_bob = 5 m/s" }
      ]
    },
    forces: [
      { kind: "tens", name: "$T$", desc: "Vertical tension during impact." },
      { kind: "grav", name: "$Mg$", desc: "Gravity requires $V_{\\text{bob}} \\ge \\sqrt{5gL}$." }
    ],
    ncert: "Minimum bottom speed for full vertical circle is $V_{\\text{bob}} = \\sqrt{5gL} = \\sqrt{5(10)(0.5)} = 5\\text{ m/s}$. Conserve $p_x$.",
    xComp: "$$0.01\\,v + 0 = 0.01(-100) + 1(5) \\implies 0.01\\,v = -1 + 5 = 4$$",
    yComp: "Vertical tension absorbs zero $x$-momentum at bottom.",
    solve: "$$v = \\frac{4}{0.01} = 400\\text{ m/s}$$"
  },
  {
    id: "JEE-MAIN-22",
    ex: "JEE-MAIN",
    exLabel: "JEE-Main",
    num: 22,
    topic: "C",
    qType: "Numerical",
    question: "[JEE Main-2021 Aug] A block moving horizontally on a smooth surface with a speed of $40\\text{ m s}^{-1}$ splits into two equal parts. If one of the parts moves at $60\\text{ m s}^{-1}$ in the same direction, then the fractional change in the kinetic energy will be $x : 4$ where $x =$ ____.",
    options: [],
    answer: "$1$",
    fbd: {
      caption: "Mass m at 40 m/s splits into m/2(60 m/s) and m/2(20 m/s)",
      shapes: [
        { type: "ground", x1: 15, x2: 285, y: 152, label: "Smooth floor" },
        { type: "block", x: 105, y: 114, w: 32, h: 38, fill: "#dbeafe", label: "m/2" },
        { type: "block", x: 175, y: 114, w: 32, h: 38, fill: "#dcfce7", label: "m/2" }
      ],
      vectors: [
        { kind: "vel", x1: 137, y1: 132, x2: 168, y2: 132, label: "20" },
        { kind: "vel", x1: 207, y1: 132, x2: 272, y2: 132, label: "60 m/s" }
      ]
    },
    forces: [
      { kind: "impulse", name: "$\\pm J$", desc: "Internal splitting impulse ($\\sum F_{\\text{ext},x} = 0$)." }
    ],
    ncert: "Conserve $p_x$ to find the second piece's speed, then calculate $\\frac{K_f - K_i}{K_i}$.",
    xComp: "$$m(40) = \\frac{m}{2}(60) + \\frac{m}{2}v_2 \\implies 40 = 30 + \\frac{v_2}{2} \\implies v_2 = 20\\text{ m/s}$$",
    yComp: "Balanced vertically ($N = mg$).",
    solve: "$K_i = \\frac{1}{2}m(40)^2 = 800m$; $K_f = \\frac{1}{4}m(60^2 + 20^2) = 1000m$. Fractional change $= \\frac{1000 - 800}{800} = \\frac{1}{4} = \\frac{x}{4} \\implies x = 1$."
  },
  {
    id: "JEE-MAIN-23",
    ex: "JEE-MAIN",
    exLabel: "JEE-Main",
    num: 23,
    topic: "C",
    qType: "Single Correct",
    question: "[JEE Main-2022 June] A body of mass $M$ at rest explodes into three pieces, in the ratio of masses $1 : 1 : 2$. Two smaller pieces fly off perpendicular to each other with velocities of $30\\text{ m s}^{-1}$ and $40\\text{ m s}^{-1}$ respectively. The velocity of the third piece will be:",
    options: [
      { text: "(1) $15\\text{ m s}^{-1}$", correct: false },
      { text: "(2) $25\\text{ m s}^{-1}$", correct: true },
      { text: "(3) $35\\text{ m s}^{-1}$", correct: false },
      { text: "(4) $50\\text{ m s}^{-1}$", correct: false }
    ],
    answer: "(2) $25\\text{ m s}^{-1}$",
    fbd: {
      caption: "Explosion from rest into m, m, 2m",
      shapes: [
        { type: "circle", cx: 145, cy: 110, r: 9, fill: "#fef3c7" }
      ],
      vectors: [
        { kind: "vel", x1: 145, y1: 110, x2: 215, y2: 110, label: "m: 30î" },
        { kind: "vel", x1: 145, y1: 110, x2: 145, y2: 40, label: "m: 40ĵ" },
        { kind: "vel", x1: 145, y1: 110, x2: 88, y2: 168, label: "2m: 25", anchor: "end" }
      ]
    },
    forces: [
      { kind: "impulse", name: "$J_{\\text{int}}$", desc: "Internal explosion ($\\sum \\vec{P}_f = 0$)." }
    ],
    ncert: "Vector momentum sum $= 0$: $\\vec{p}_3 = -(\\vec{p}_1 + \\vec{p}_2)$.",
    xComp: "$p_{3x} = -m(30) \\implies 2m v_{3x} = -30m \\implies v_{3x} = -15\\text{ m/s}$.",
    yComp: "$p_{3y} = -m(40) \\implies 2m v_{3y} = -40m \\implies v_{3y} = -20\\text{ m/s}$.",
    solve: "$$|\\vec{v}_3| = \\sqrt{(-15)^2 + (-20)^2} = 25\\text{ m s}^{-1}$$Correct option: **(2)**."
  },
  {
    id: "JEE-MAIN-24",
    ex: "JEE-MAIN",
    exLabel: "JEE-Main",
    num: 24,
    topic: "A",
    qType: "Numerical",
    question: "[JEE Main-2022 July] The distance of centre of mass from end $A$ of a one dimensional rod ($AB$) having mass density $\\rho = \\rho_0\\left(1 - \\frac{x^2}{L^2}\\right)\\text{ kg/m}$ and length $L$ (in meter) is $\\frac{3L}{\\alpha}\\text{ m}$. The value of $\\alpha$ is ______.",
    options: [],
    answer: "$8$",
    fbd: {
      caption: "Non-uniform rod with linear density ρ(x) = ρ₀(1 − x²/L²)",
      shapes: [
        { type: "block", x: 45, y: 98, w: 210, h: 14, fill: "#cbd5e1", label: "A (x=0)  →  B (x=L)" },
        { type: "com", cx: 124, cy: 105, dx: -14, dy: -16, label: "COM (3L/8)" }
      ],
      vectors: [
        { kind: "grav", x1: 124, y1: 112, x2: 124, y2: 152, label: "Mg" }
      ]
    },
    forces: [
      { kind: "grav", name: "$Mg$", desc: "Total weight concentrated at $x_{\\text{com}}$." }
    ],
    ncert: "$x_{\\text{com}} = \\frac{\\int_0^L x\\,\\rho(x)\\,dx}{\\int_0^L \\rho(x)\\,dx}$.",
    xComp: "Total mass: $M = \\rho_0\\int_0^L\\left(1 - \\frac{x^2}{L^2}\\right)dx = \\rho_0\\left(L - \\frac{L}{3}\\right) = \\frac{2}{3}\\rho_0 L$.\nMoment: $\\int_0^L x\\,\\rho_0\\left(1 - \\frac{x^2}{L^2}\\right)dx = \\rho_0\\left(\\frac{L^2}{2} - \\frac{L^2}{4}\\right) = \\frac{1}{4}\\rho_0 L^2$.",
    yComp: "1D along $x$ ($y_{\\text{com}} = 0$).",
    solve: "$$x_{\\text{com}} = \\frac{\\frac{1}{4}\\rho_0 L^2}{\\frac{2}{3}\\rho_0 L} = \\frac{3L}{8} = \\frac{3L}{\\alpha} \\implies \\alpha = 8$$"
  },
  {
    id: "JEE-MAIN-25",
    ex: "JEE-MAIN",
    exLabel: "JEE-Main",
    num: 25,
    topic: "C",
    qType: "Numerical",
    question: "[JEE Main-2022 June] A man of $60\\text{ kg}$ is running on the road and suddenly jumps into a stationary trolley car of mass $120\\text{ kg}$. Then the trolley car starts moving with velocity $2\\text{ m s}^{-1}$. The velocity of the running man was ____ $\\text{m s}^{-1}$, when he jumps into the car.",
    options: [],
    answer: "$6$",
    fbd: {
      caption: "Man (60 kg, u) jumps into trolley (120 kg, 0) → 2 m/s",
      shapes: [
        { type: "ground", x1: 15, x2: 285, y: 152, label: "Smooth road" },
        { type: "block", x: 145, y: 118, w: 95, h: 34, fill: "#e2e8f0", label: "120 kg" },
        { type: "block", x: 58, y: 94, w: 26, h: 34, fill: "#dbeafe", label: "60" }
      ],
      vectors: [
        { kind: "vel", x1: 84, y1: 110, x2: 138, y2: 110, label: "u = 6 m/s" },
        { kind: "vel", x1: 240, y1: 135, x2: 278, y2: 135, label: "2 m/s" }
      ]
    },
    forces: [
      { kind: "fric", name: "$f_{\\text{int}}$", desc: "Internal friction brings man + trolley to common velocity ($\\sum F_{\\text{ext},x} = 0$)." }
    ],
    ncert: "Conserve $p_x$: $m_1 u = (m_1 + m_2)V$.",
    xComp: "$$60\\, u = (60 + 120)(2) = 360$$",
    yComp: "Road normal absorbs vertical jump impact.",
    solve: "$$u = \\frac{360}{60} = 6\\text{ m s}^{-1}$$"
  },
  {
    id: "JEE-MAIN-26",
    ex: "JEE-MAIN",
    exLabel: "JEE-Main",
    num: 26,
    topic: "E",
    qType: "Single Correct",
    question: "[JEE Main-2022 July] Sand is being dropped from a stationary dropper at a rate of $0.5\\text{ kg s}^{-1}$ on a conveyor belt moving with a velocity of $5\\text{ m s}^{-1}$. The power needed to keep belt moving with the same velocity will be:",
    options: [
      { text: "(1) $1.25\\text{ W}$", correct: false },
      { text: "(2) $2.5\\text{ W}$", correct: false },
      { text: "(3) $6.25\\text{ W}$", correct: false },
      { text: "(4) $12.5\\text{ W}$", correct: true }
    ],
    answer: "(4) $12.5\\text{ W}$",
    fbd: {
      caption: "Sand (0.5 kg/s, v_x=0) accelerated to belt speed 5 m/s",
      shapes: [
        { type: "block", x: 45, y: 122, w: 205, h: 18, fill: "#e2e8f0", label: "Belt (v = 5 m/s)" },
        { type: "circle", cx: 115, cy: 65, r: 5, fill: "#d97706" },
        { type: "circle", cx: 115, cy: 85, r: 5, fill: "#d97706" },
        { type: "circle", cx: 115, cy: 105, r: 5, fill: "#d97706" }
      ],
      vectors: [
        { kind: "ext", x1: 205, y1: 131, x2: 265, y2: 131, label: "F_ext = 2.5N" },
        { kind: "vel", x1: 145, y1: 102, x2: 205, y2: 102, label: "v = 5 m/s" }
      ]
    },
    forces: [
      { kind: "ext", name: "$F_{\\text{ext}} = v\\frac{dm}{dt}$", desc: "External motor force supplies momentum to newly dropped sand ($0 \\to v$)." }
    ],
    ncert: "With constant belt speed $v$, external force $F = v\\frac{dm}{dt}$ and power $P = F v = v^2\\frac{dm}{dt}$ (half goes into sand KE, half into friction heat!).",
    xComp: "$F = (5)(0.5) = 2.5\\text{ N}$.",
    yComp: "Belt supports vertical weight + rain impact.",
    solve: "$$P = F v = (2.5)(5) = 12.5\\text{ W}$$Correct option: **(4)**."
  },
  {
    id: "JEE-MAIN-27",
    ex: "JEE-MAIN",
    exLabel: "JEE-Main",
    num: 27,
    topic: "D",
    qType: "Single Correct",
    question: "[JEE Main-2023 Jan] A ball of mass $200\\text{ g}$ rests on a vertical post of height $20\\text{ m}$. A bullet of mass $10\\text{ g}$, travelling in horizontal direction, hits the centre of the ball. After collision both travel independently. The ball hits ground at distance $30\\text{ m}$ and bullet at distance $120\\text{ m}$ from foot of the post. Initial velocity of bullet will be ($g = 10\\text{ m/s}^2$):",
    options: [
      { text: "(1) $120\\text{ m/s}$", correct: false },
      { text: "(2) $60\\text{ m/s}$", correct: false },
      { text: "(3) $400\\text{ m/s}$", correct: false },
      { text: "(4) $360\\text{ m/s}$", correct: true }
    ],
    answer: "(4) $360\\text{ m/s}$",
    fbd: {
      caption: "Bullet (10g) hits Ball (200g) on 20 m post; lands at 120 m & 30 m",
      shapes: [
        { type: "ground", x1: 15, x2: 285, y: 162, label: "Ground" },
        { type: "block", x: 55, y: 78, w: 12, h: 84, fill: "#cbd5e1", label: "" },
        { type: "circle", cx: 61, cy: 70, r: 9, fill: "#dbeafe", label: "0.2" },
        { type: "path", d: "M 61,70 Q 115,85 145,162", dashed: true, color: "#1d4ed8", label: "30m" },
        { type: "path", d: "M 61,70 Q 185,78 265,162", dashed: true, color: "#be185d", label: "120m" }
      ],
      vectors: [
        { kind: "vel", x1: 18, y1: 70, x2: 50, y2: 70, label: "u" }
      ]
    },
    forces: [
      { kind: "grav", name: "$mg$", desc: "Gives identical fall time $t = \\sqrt{2h/g} = 2\\text{ s}$ for both." },
      { kind: "impulse", name: "$\\pm J_x$", desc: "Horizontal impact ($p_x$ conserved)." }
    ],
    ncert: "Use horizontal projectile range $x = v_x t$ to get post-collision $v_x$, then conserve $p_x$.",
    xComp: "Fall time: $t = \\sqrt{\\frac{2(20)}{10}} = 2\\text{ s}$.\nPost-collision speeds: $v_{\\text{ball}}' = \\frac{30}{2} = 15\\text{ m/s}$, $v_{\\text{bullet}}' = \\frac{120}{2} = 60\\text{ m/s}$.\nConservation of $p_x$: $0.01\\,u = 0.2(15) + 0.01(60) = 3 + 0.6 = 3.6$.",
    yComp: "Initial $v_{iy} = 0$ right after horizontal central hit.",
    solve: "$$u = \\frac{3.6}{0.01} = 360\\text{ m/s}$$Correct option: **(4)**."
  },
  {
    id: "JEE-MAIN-28",
    ex: "JEE-MAIN",
    exLabel: "JEE-Main",
    num: 28,
    topic: "E",
    qType: "Single Correct",
    question: "[JEE Main-2023 Jan] A machine gun of mass $10\\text{ kg}$ fires $20\\text{ g}$ bullets at the rate of $180$ bullets per minute with a speed of $100\\text{ m s}^{-1}$ each. The recoil velocity of the gun is:",
    options: [
      { text: "(1) $0.02\\text{ m/s}$", correct: false },
      { text: "(2) $2.5\\text{ m/s}$", correct: false },
      { text: "(3) $1.5\\text{ m/s}$", correct: false },
      { text: "(4) $0.6\\text{ m/s}$", correct: true }
    ],
    answer: "(4) $0.6\\text{ m/s}$",
    fbd: {
      caption: "10 kg gun fires 3 bullets/s (20 g each) at 100 m/s",
      shapes: [
        { type: "block", x: 75, y: 95, w: 80, h: 24, fill: "#e2e8f0", label: "Gun (10kg)" },
        { type: "circle", cx: 190, cy: 107, r: 5, fill: "#be185d" }
      ],
      vectors: [
        { kind: "vel", x1: 198, y1: 107, x2: 265, y2: 107, label: "100 m/s (3/s)" },
        { kind: "vel", x1: 75, y1: 107, x2: 28, y2: 107, label: "0.6 m/s", anchor: "end" }
      ]
    },
    forces: [
      { kind: "impulse", name: "$\\pm J$", desc: "Internal firing impulse (momentum per second $= 3\\times 0.02\\times 100 = 6\\text{ kg m/s}^2$, recoil speed per second $= 0.6\\text{ m/s}$)." }
    ],
    ncert: "In 1 second ($n = 180/60 = 3$ bullets), gun recoil momentum equals total bullet momentum in 1 s: $M V = (n m) v$.",
    xComp: "$$10\\,V = (3 \\times 0.02)(100) = 6 \\implies V = 0.6\\text{ m/s}$$",
    yComp: "Gun held horizontally ($v_y = 0$).",
    solve: "Recoil velocity $= 0.6\\text{ m/s}$ (in 1 s burst, matching the official key). Correct option: **(4)**."
  },
  {
    id: "JEE-MAIN-29",
    ex: "JEE-MAIN",
    exLabel: "JEE-Main",
    num: 29,
    topic: "D",
    qType: "Single Correct",
    question: "[JEE Main-2023 Jan] Figures (a), (b), (c) and (d) show variation of force with time:\n(a) triangle $0\\to 1\\text{ s}$, height $0.5\\text{ N}$\n(b) rectangle $0\\to 2.0\\text{ s}$, height $0.5\\text{ N}$\n(c) triangle $0\\to 1.0\\text{ s}$, height $0.75\\text{ N}$\n(d) triangle $0\\to 2.0\\text{ s}$, height $0.5\\text{ N}$.\nThe impulse is highest in figure:",
    options: [
      { text: "(1) Fig (c)", correct: false },
      { text: "(2) Fig (b)", correct: true },
      { text: "(3) Fig (a)", correct: false },
      { text: "(4) Fig (d)", correct: false }
    ],
    answer: "(2) Fig (b)",
    fbd: {
      caption: "Impulse = Area under F(t) vs t graph",
      shapes: [
        { type: "block", x: 105, y: 65, w: 90, h: 75, fill: "#dbeafe", label: "Fig(b): 0.5×2 = 1.0 N·s" }
      ],
      vectors: [
        { kind: "ext", x1: 85, y1: 140, x2: 245, y2: 140, label: "t (2.0s)" },
        { kind: "ext", x1: 85, y1: 140, x2: 85, y2: 35, label: "F (0.5N)" }
      ],
      axes: false
    },
    forces: [
      { kind: "ext", name: "$F(t)$", desc: "Time-varying force; $J = \\int F\\,dt$." }
    ],
    ncert: "Compare area under each $F$–$t$ curve.",
    xComp: "- Fig (a): $\\frac{1}{2}(1.0)(0.5) = 0.25\\text{ N-s}$.\n- Fig (b): $(2.0)(0.5) = 1.00\\text{ N-s}$.\n- Fig (c): $\\frac{1}{2}(1.0)(0.75) = 0.375\\text{ N-s}$.\n- Fig (d): $\\frac{1}{2}(2.0)(0.5) = 0.50\\text{ N-s}$.",
    yComp: "Scalar area comparison.",
    solve: "**Fig (b)** has the highest impulse ($1.0\\text{ N-s}$). Correct option: **(2)**."
  },
  {
    id: "JEE-MAIN-30",
    ex: "JEE-MAIN",
    exLabel: "JEE-Main",
    num: 30,
    topic: "D",
    qType: "Numerical",
    question: "[JEE Main-2024 Jan] A body starts falling freely from height $H$ hits an inclined plane in its path at height $h$. As a result of this perfectly elastic impact, the direction of the velocity of the body becomes horizontal. The value of $\\frac{H}{h}$ for which the body will take the maximum time to reach the ground is ______.",
    options: [],
    answer: "$2$",
    fbd: {
      caption: "Falls (H−h) vertically, bounces horizontally at height h",
      shapes: [
        { type: "ground", x1: 15, x2: 285, y: 162, label: "Ground (y = 0)" },
        { type: "incline", points: "85,120 135,120 85,80", fill: "#e2e8f0" },
        { type: "path", d: "M 108,35 L 108,98 Q 190,102 245,162", dashed: true, color: "#059669" }
      ],
      vectors: [
        { kind: "vel", x1: 108, y1: 98, x2: 175, y2: 98, label: "v = √(2g(H-h))" },
        { kind: "impulse", x1: 108, y1: 98, x2: 140, y2: 65, label: "J_⊥ (elastic)" }
      ]
    },
    forces: [
      { kind: "grav", name: "$mg$", desc: "Gravity determines both fall times." },
      { kind: "impulse", name: "$J_\\perp$", desc: "Elastic $45^\\circ$ incline redirects vertical speed $v$ into horizontal $v$ ($v_y'=0$)." }
    ],
    ncert: "Total time $T = t_{\\text{before}} + t_{\\text{after}} = \\sqrt{\\frac{2(H-h)}{g}} + \\sqrt{\\frac{2h}{g}}$. Maximize $T$ wrt $h$ using $\\frac{dT}{dh} = 0$.",
    xComp: "Horizontal velocity after bounce is $\\sqrt{2g(H-h)}$ (no effect on vertical time $t_{\\text{after}}$).",
    yComp: "$$\\frac{dT}{dh} = \\sqrt{\\frac{2}{g}}\\left(-\\frac{1}{2\\sqrt{H-h}} + \\frac{1}{2\\sqrt{h}}\\right) = 0$$",
    solve: "$$\\sqrt{H - h} = \\sqrt{h} \\implies H - h = h \\implies H = 2h \\implies \\frac{H}{h} = 2$$"
  },
  {
    id: "JEE-MAIN-31",
    ex: "JEE-MAIN",
    exLabel: "JEE-Main",
    num: 31,
    topic: "D",
    qType: "Single Correct",
    question: "[JEE Main-2024 April] A particle moves in $x$-$y$ plane under the influence of a force $\\vec{F}$ such that its linear momentum is $\\vec{P}(t) = \\hat{i}\\cos(kt) - \\hat{j}\\sin(kt)$. If $k$ is constant, the angle between $\\vec{F}$ and $\\vec{P}$ will be:",
    options: [
      { text: "(1) $\\frac{\\pi}{2}$", correct: true },
      { text: "(2) $\\frac{\\pi}{6}$", correct: false },
      { text: "(3) $\\frac{\\pi}{4}$", correct: false },
      { text: "(4) $\\frac{\\pi}{3}$", correct: false }
    ],
    answer: "(1) $\\frac{\\pi}{2}$",
    fbd: {
      caption: "Circular momentum vector: F = dP/dt is perpendicular to P",
      shapes: [
        { type: "circle", cx: 150, cy: 105, r: 44, fill: "none", dashed: true }
      ],
      vectors: [
        { kind: "vel", x1: 150, y1: 105, x2: 185, y2: 78, label: "P(t)" },
        { kind: "ext", x1: 185, y1: 78, x2: 215, y2: 115, label: "F = dP/dt (⊥ P)" }
      ]
    },
    forces: [
      { kind: "ext", name: "$\\vec{F} = \\frac{d\\vec{P}}{dt}$", desc: "Force derived from time rate of change of momentum." }
    ],
    ncert: "By Newton's 2nd Law $\\vec{F} = \\frac{d\\vec{P}}{dt}$. Use dot product $\\vec{F}\\cdot\\vec{P}$ to find angle.",
    xComp: "$P_x = \\cos(kt) \\implies F_x = \\frac{dP_x}{dt} = -k\\sin(kt)$.",
    yComp: "$P_y = -\\sin(kt) \\implies F_y = \\frac{dP_y}{dt} = -k\\cos(kt)$.",
    solve: "$$\\vec{F}\\cdot\\vec{P} = (-k\\sin kt)(\\cos kt) + (-k\\cos kt)(-\\sin kt) = 0 \\implies \\theta = \\frac{\\pi}{2}$$Correct option: **(1)**."
  },
  {
    id: "JEE-MAIN-32",
    ex: "JEE-MAIN",
    exLabel: "JEE-Main",
    num: 32,
    topic: "A",
    qType: "Numerical",
    question: "[JEE Main-2024 April] A uniform thin metal plate of mass $10\\text{ kg}$ with dimensions is shown ($3\\times 2$ rectangle $[0,3]\\times[0,2]$ with top-middle $1\\times 1$ square $[1,2]\\times[1,2]$ cut out). The ratio of $x$ and $y$ coordinates of center of mass of plate is $\\frac{n}{9}$. The value of $n$ is ______.",
    options: [],
    answer: "$15$",
    fbd: {
      caption: "U-shaped plate: 3×2 rectangle minus 1×1 cutout [1,2]×[1,2]",
      shapes: [
        { type: "polygon", points: "60,155 240,155 240,55 180,55 180,105 120,105 120,55 60,55", fill: "#dbeafe" },
        { type: "block", x: 120, y: 55, w: 60, h: 50, fill: "#ffffff", dashed: true, label: "Cut 1×1" },
        { type: "com", cx: 150, cy: 110, label: "COM (3/2, 9/10)" }
      ],
      vectors: [
        { kind: "grav", x1: 150, y1: 110, x2: 150, y2: 150, label: "10g" }
      ]
    },
    forces: [
      { kind: "grav", name: "$10g$", desc: "Uniform plate weight through COM." }
    ],
    ncert: "Use subtraction method: full $3\\times 2$ area $A_1 = 6$ at $(1.5, 1)$ minus cutout $1\\times 1$ area $A_2 = 1$ at $(1.5, 1.5)$.",
    xComp: "By symmetry about $x = 1.5$: $x_{\\text{com}} = 1.5 = \\frac{3}{2}$.",
    yComp: "$$y_{\\text{com}} = \\frac{6(1) - 1(1.5)}{6 - 1} = \\frac{4.5}{5} = \\frac{9}{10}$$",
    solve: "$$\\frac{x_{\\text{com}}}{y_{\\text{com}}} = \\frac{3/2}{9/10} = \\frac{30}{18} = \\frac{15}{9} = \\frac{n}{9} \\implies n = 15$$"
  }
];
