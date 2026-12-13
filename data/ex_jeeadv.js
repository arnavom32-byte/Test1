window.EX_JEEADV = [
  {
    id: "JEE-ADV-1",
    ex: "JEE-ADV",
    exLabel: "JEE-Advanced",
    num: 1,
    topic: "D",
    qType: "Single Correct",
    question: "[JEE Advanced-2014] A tennis ball is dropped on a horizontal smooth surface. It bounces back to its original position after hitting the surface. The force on the ball during the collision is proportional to the length of compression of the ball. Which sketch describes the variation of its kinetic energy $K$ with time $t$ most appropriately?",
    options: [
      { text: "(A) Concave-down in air, V-shaped dip at bounce", correct: false },
      { text: "(B) Concave-up parabola in air, smooth U-dip to $K=0$ at bounce", correct: true },
      { text: "(C) Flat plateau at bounce", correct: false },
      { text: "(D) Linear $K$–$t$ segments", correct: false }
    ],
    answer: "(B)",
    fbd: {
      caption: "K(t): K = ½mg²t² (concave-up) in air; K ∝ cos²(ωt) during spring-like bounce",
      shapes: [
        { type: "line", x1: 35, y1: 155, x2: 270, y2: 155, color: "#334155", width: 1.5 },
        { type: "line", x1: 35, y1: 155, x2: 35, y2: 35, color: "#334155", width: 1.5 },
        { type: "path", d: "M 45,155 Q 100,145 128,60 Q 150,155 150,155 Q 150,155 172,60 Q 200,145 255,155", color: "#1d4ed8", width: 2.2 },
        { type: "text", x: 150, y: 172, text: "Smooth minimum K=0 at max compression", bold: true }
      ],
      vectors: [],
      axes: false
    },
    forces: [
      { kind: "grav", name: "$mg$", desc: "Constant downward force during free fall/rise ($v = gt \\implies K = \\frac{1}{2}mg^2 t^2$)." },
      { kind: "spring", name: "$kx$", desc: "Hooke's-law elastic compression during impact ($v \\approx v_0\\cos\\omega t \\implies K = K_0\\cos^2\\omega t$)." }
    ],
    ncert: "Analyze $K(t)$ analytically in both stages: (1) free fall under $mg$; (2) SHM compression under restoring force $F = kx$.",
    xComp: "Purely vertical motion ($v_x = 0$).",
    yComp: "In air: $v_y(t) = -gt \\implies K(t) = \\frac{1}{2}mg^2 t^2$, which is **concave upward** ($\\frac{d^2K}{dt^2} > 0$). During elastic compression ($F = kx$), $v_y = v_0\\cos\\omega t \\implies K(t) = K_0\\cos^2\\omega t$, which touches $K=0$ **smoothly** ($\\frac{dK}{dt} = 0$ at bottom) and rises symmetrically.",
    solve: "Only sketch **(B)** shows concave-up free fall/rise parabolas joined by a smooth U-shaped dip to $K=0$. Correct option: **(B)**."
  },
  {
    id: "JEE-ADV-2",
    ex: "JEE-ADV",
    exLabel: "JEE-Advanced",
    num: 2,
    topic: "C",
    qType: "Multiple Correct",
    question: "[JEE Advanced-2017] A block of mass $M$ has a circular cut of radius $R$ with a frictionless surface. Block rests on smooth table with right edge initially at $x = 0$. Point mass $m$ is released from rest at topmost point and slides down. When mass loses contact with block, its position is $x$ and velocity is $v$. Which option(s) is/are correct?",
    options: [
      { text: "(A) $x$-component of displacement of COM of block $M$ is $-\\frac{mR}{M+m}$", correct: true },
      { text: "(B) Position of point mass is $x = -\\sqrt{2}\\frac{mR}{M+m}$", correct: false },
      { text: "(C) Velocity of point mass $m$ is $v = \\sqrt{\\frac{2gR}{1 + \\frac{m}{M}}}$", correct: true },
      { text: "(D) Velocity of block $M$ is $V = -\\frac{m}{M}\\sqrt{2gR}$", correct: false }
    ],
    answer: "(A), (C)",
    fbd: {
      caption: "Mass m leaves quarter-circular slot (radius R) at right edge of M",
      shapes: [
        { type: "ground", x1: 15, x2: 285, y: 158, label: "Frictionless table" },
        { type: "path", d: "M 75,75 L 145,75 A 65,65 0 0,0 210,140 L 210,158 L 75,158 Z", fill: "#e2e8f0", label: "M" },
        { type: "circle", cx: 145, cy: 75, r: 8, fill: "#dbeafe", label: "m" },
        { type: "line", x1: 210, y1: 55, x2: 210, y2: 168, dashed: true, label: "x=0" }
      ],
      vectors: [
        { kind: "grav", x1: 145, y1: 83, x2: 145, y2: 120, label: "mg" },
        { kind: "vel", x1: 75, y1: 138, x2: 32, y2: 138, label: "V (left)", anchor: "end" },
        { kind: "vel", x1: 210, y1: 140, x2: 258, y2: 140, label: "v (exit)" }
      ]
    },
    forces: [
      { kind: "grav", name: "$mg, Mg$", desc: "Gravity drops $m$ by $R$." },
      { kind: "norm", name: "$N_{\\text{table}}, N_{\\text{slot}}$", desc: "Table normal is strictly vertical ($\\sum F_{\\text{ext},x} = 0$)." }
    ],
    ncert: "Mass $m$ loses contact right at the horizontal bottom edge of the quarter-circle (relative displacement $+R$ in $x$, $-R$ in $y$). Apply $\\Delta x_{\\text{cm}} = 0$, $p_x = 0$, and energy conservation.",
    xComp: "1) Displacement: $M\\Delta x_M + m(\\Delta x_M + R) = 0 \\implies \\Delta x_M = -\\frac{mR}{M+m}$ **(A)**. Position of $m$ at exit is $x_m = 0 + \\Delta x_M = -\\frac{mR}{M+m}$ ((B) false).\n2) Momentum: $m v + M V = 0 \\implies V = -\\frac{m}{M}v$.",
    yComp: "At exit, tangent to quarter-circle is horizontal, so $v_y = 0$. Energy conservation:$$mgR = \\frac{1}{2}mv^2 + \\frac{1}{2}M\\left(\\frac{m}{M}v\\right)^2 = \\frac{1}{2}mv^2\\left(1 + \\frac{m}{M}\\right)$$",
    solve: "$$v = \\sqrt{\\frac{2gR}{1 + m/M}}$$ (**(C)** true; $V = -\\frac{m}{M}\\sqrt{\\frac{2gR}{1+m/M}}$, so (D) false). Correct options: **(A, C)**."
  },
  {
    id: "JEE-ADV-3",
    ex: "JEE-ADV",
    exLabel: "JEE-Advanced",
    num: 3,
    topic: "A",
    qType: "Single Correct",
    question: "[JEE Advanced-2017] Consider regular polygons with number of sides $n = 3, 4, 5, \\dots$ The center of mass of all the polygons is at height $h$ from the ground. They roll on a horizontal surface about the leading vertex without slipping. The maximum increase in height of the locus of the center of mass for each polygon is $\\Delta$. Then $\\Delta$ depends on $n$ and $h$ as:",
    options: [
      { text: "(A) $\\Delta = h\\sin^2\\left(\\frac{\\pi}{n}\\right)$", correct: false },
      { text: "(B) $\\Delta = h\\sin\\left(\\frac{2\\pi}{n}\\right)$", correct: false },
      { text: "(C) $\\Delta = h\\left(\\frac{1}{\\cos(\\pi/n)} - 1\\right)$", correct: true },
      { text: "(D) $\\Delta = h\\tan^2\\left(\\frac{\\pi}{2n}\\right)$", correct: false }
    ],
    answer: "(C) $\\Delta = h\\left(\\frac{1}{\\cos(\\pi/n)} - 1\\right)$",
    fbd: {
      caption: "Regular n-gon rolling over vertex: COM height rises from h to R = h/cos(π/n)",
      shapes: [
        { type: "ground", x1: 20, x2: 280, y: 158, label: "Rolling pivot vertex" },
        { type: "polygon", points: "100,158 200,158 200,58 100,58", fill: "#dbeafe", label: "" },
        { type: "line", x1: 150, y1: 108, x2: 200, y2: 158, dashed: true, label: "R" },
        { type: "line", x1: 150, y1: 108, x2: 150, y2: 158, dashed: true, label: "h" },
        { type: "com", cx: 150, cy: 108, label: "COM" }
      ],
      vectors: [
        { kind: "grav", x1: 150, y1: 108, x2: 150, y2: 145, label: "Mg" }
      ]
    },
    forces: [
      { kind: "grav", name: "$Mg$", desc: "Acts through COM; vertex reaction provides pivot." }
    ],
    ncert: "Each side subtends central angle $\\frac{2\\pi}{n}$, so half-angle from apothem $h$ to vertex radius $R$ is $\\frac{\\pi}{n}$.",
    xComp: "Rolling pivots over leading vertex.",
    yComp: "Initial COM height $= h$. Maximum COM height occurs when vertex radius $R = \\frac{h}{\\cos(\\pi/n)}$ stands vertical.",
    solve: "$$\\Delta = R - h = h\\left(\\frac{1}{\\cos(\\pi/n)} - 1\\right)$$Correct option: **(C)**."
  },
  {
    id: "JEE-ADV-4",
    ex: "JEE-ADV",
    exLabel: "JEE-Advanced",
    num: 4,
    topic: "D",
    qType: "Numerical",
    question: "[JEE Advanced-2018] A solid horizontal surface is covered with a thin layer of oil. A rectangular block of mass $m = 0.4\\text{ kg}$ is at rest on this surface. An impulse of $1.0\\text{ N s}$ is applied to the block at $t = 0$ so that it starts moving along the $x$-axis with a velocity $v(t) = v_0 e^{-t/\\tau}$, where $v_0$ is a constant and $\\tau = 4\\text{ s}$. The displacement of the block, in metres, at $t = \\tau$ is ______. (Take $e^{-1} = 0.37$).",
    options: [],
    answer: "$6.3$ ($6.29, 6.31$)",
    fbd: {
      caption: "Impulse J = 1.0 N·s gives v₀ = 2.5 m/s; viscous drag gives v(t) = v₀e^(-t/τ)",
      shapes: [
        { type: "ground", x1: 15, x2: 285, y: 152, label: "Oiled surface (viscous drag)" },
        { type: "block", x: 105, y: 112, w: 70, h: 40, fill: "#dbeafe", label: "0.4 kg" }
      ],
      vectors: [
        { kind: "impulse", x1: 45, y1: 132, x2: 102, y2: 132, label: "J = 1.0 N·s" },
        { kind: "vel", x1: 175, y1: 132, x2: 245, y2: 132, label: "v(t)=v₀e^(-t/τ)" },
        { kind: "fric", x1: 140, y1: 152, x2: 88, y2: 152, label: "f_visc", ly: 170, anchor: "end" }
      ]
    },
    forces: [
      { kind: "impulse", name: "$J = 1.0\\text{ N-s}$", desc: "Instantaneous initial impulse at $t = 0$ sets $v_0 = J/m$." },
      { kind: "fric", name: "$f_{\\text{visc}}$", desc: "Oil drag produces exponential velocity decay $v(t) = v_0 e^{-t/\\tau}$." }
    ],
    ncert: "Impulse-Momentum Theorem gives $v_0 = J/m$, then integrate $x(\\tau) = \\int_0^\\tau v(t)\\,dt$.",
    xComp: "$$v_0 = \\frac{J}{m} = \\frac{1.0}{0.4} = 2.5\\text{ m/s}$$Displacement at $t = \\tau = 4\\text{ s}$:$$x(\\tau) = \\int_0^\\tau v_0 e^{-t/\\tau}\\,dt = v_0\\tau(1 - e^{-1})$$",
    yComp: "Balanced vertically ($N = mg$).",
    solve: "$$x = (2.5)(4)(1 - 0.37) = 10 \\times 0.63 = 6.3\\text{ m}$$"
  },
  {
    id: "JEE-ADV-5",
    ex: "JEE-ADV",
    exLabel: "JEE-Advanced",
    num: 5,
    topic: "D",
    qType: "Multiple Correct",
    question: "[JEE Advanced-2019] A small particle of mass $m$ moving inside a heavy, hollow and straight frictionless tube along the tube axis undergoes elastic collision at two ends (length $L$). When $L = L_0$, particle speed is $v = v_0$. The piston moves inward at very low speed $V \\ll \\frac{dL}{L}v_0$. Which statement(s) is/are correct?",
    options: [
      { text: "(1) The rate at which the particle strikes the piston is $v/L$", correct: false },
      { text: "(2) After each collision with the piston, the particle speed increases by $2V$", correct: true },
      { text: "(3) The particle's kinetic energy increases by a factor of $4$ when the piston is moved inward from $L_0$ to $\\frac{1}{2}L_0$", correct: true },
      { text: "(4) If the piston moves inward by $dL$, the particle speed increases by $2v\\frac{dL}{L}$", correct: false }
    ],
    answer: "(2), (3)",
    fbd: {
      caption: "Particle (m, v) bouncing between fixed wall and moving piston (←V)",
      shapes: [
        { type: "wall", x: 45, y1: 65, y2: 145, side: "left" },
        { type: "line", x1: 45, y1: 65, x2: 245, y2: 65, color: "#334155", width: 2 },
        { type: "line", x1: 45, y1: 145, x2: 245, y2: 145, color: "#334155", width: 2 },
        { type: "block", x: 205, y: 70, w: 35, h: 70, fill: "#cbd5e1", label: "Piston" },
        { type: "circle", cx: 120, cy: 105, r: 8, fill: "#dbeafe", label: "m" }
      ],
      vectors: [
        { kind: "vel", x1: 128, y1: 105, x2: 178, y2: 105, label: "v" },
        { kind: "vel", x1: 205, y1: 90, x2: 175, y2: 90, label: "V", anchor: "end" }
      ]
    },
    forces: [
      { kind: "impulse", name: "$J_{\\text{piston}}$", desc: "Elastic collision with piston moving inward at $V$ increases speed by $2V$ per round trip." }
    ],
    ncert: "Round-trip distance between consecutive piston hits is $2L$, so strike rate is $\\frac{v}{2L}$ ((1) false). Elastic hit against piston moving at $V$ raises speed by $2V$ **(2)**.",
    xComp: "Rate of collisions $= \\frac{v}{2L}$. In time $dt$, number of collisions $= \\frac{v\\,dt}{2L}$, so:$$dv = \\left(\\frac{v\\,dt}{2L}\\right)(2V) = v\\frac{V\\,dt}{L} = v\\frac{|dL|}{L}$$Thus (4) is false (factor of 2 extra!). Integrating $\\frac{dv}{v} = -\\frac{dL}{L}$ gives $v L = \\text{const}$.",
    yComp: "Motion is 1D along tube axis ($x$).",
    solve: "When $L_0 \\to \\frac{1}{2}L_0$, $v \\to 2v_0$, so kinetic energy $K = \\frac{1}{2}mv^2$ increases by a factor of $2^2 = 4$ **(3)**. Correct statements: **(2, 3)**."
  },
  {
    id: "JEE-ADV-6",
    ex: "JEE-ADV",
    exLabel: "JEE-Advanced",
    num: 6,
    topic: "B",
    qType: "Numerical",
    question: "[JEE Advanced-2021 Stem Q6–7] A projectile is thrown from point $O$ on ground at $45^\\circ$ from vertical with speed $5\\sqrt{2}\\text{ m/s}$. At the highest point it splits into two equal parts. One part falls vertically down to the ground, $0.5\\text{ s}$ after splitting. The other part, $t$ seconds after splitting, falls to the ground at distance $x$ meters from $O$ ($g = 10\\text{ m/s}^2$). The value of $t$ is ____.",
    options: [],
    answer: "$0.50$",
    fbd: {
      caption: "Split at peak (H = 1.25 m, x₀ = 2.5 m): part 1 drops vertically in 0.5s",
      shapes: [
        { type: "ground", x1: 15, x2: 285, y: 162, label: "Ground" },
        { type: "path", d: "M 35,162 Q 80,68 125,68", dashed: true, color: "#475569" },
        { type: "path", d: "M 125,68 L 125,162", dashed: true, color: "#1d4ed8" },
        { type: "path", d: "M 125,68 Q 190,68 255,162", dashed: true, color: "#059669" },
        { type: "circle", cx: 125, cy: 68, r: 8, fill: "#fef3c7" }
      ],
      vectors: [
        { kind: "vel", x1: 35, y1: 162, x2: 68, y2: 125, label: "5√2 (45°)" },
        { kind: "vel", x1: 125, y1: 68, x2: 185, y2: 68, label: "v₂x' = 10" },
        { kind: "grav", x1: 125, y1: 76, x2: 125, y2: 112, label: "m₁g" }
      ]
    },
    forces: [
      { kind: "grav", name: "$mg$", desc: "Gravity acts vertically downward ($-y$)." },
      { kind: "impulse", name: "$\\pm\\vec{J}_{\\text{split}}$", desc: "Internal splitting impulse ($p_x$ and $p_y$ conserved at peak)." }
    ],
    ncert: "Find peak height $H$, then use part 1's $0.5\\text{ s}$ fall time to determine $v_{1y}'$ and hence $v_{2y}'$ via $p_y$ conservation!",
    xComp: "$u_x = 5\\sqrt{2}\\sin 45^\\circ = 5\\text{ m/s}$. Part 1 falls vertically ($v_{1x}'=0$), so $2m(5) = m(0) + m v_{2x}' \\implies v_{2x}' = 10\\text{ m/s}$.",
    yComp: "$u_y = 5\\text{ m/s}$, so peak height $H = \\frac{u_y^2}{2g} = \\frac{25}{20} = 1.25\\text{ m}$.\nPart 1 falls $1.25\\text{ m}$ in $t_1 = 0.5\\text{ s}$: $1.25 = v_{1y,\\text{down}}(0.5) + \\frac{1}{2}(10)(0.5)^2 = 0.5 v_{1y,\\text{down}} + 1.25 \\implies v_{1y}' = 0$!\nBy $p_y$ conservation at peak ($0 = m v_{1y}' + m v_{2y}'$): $v_{2y}' = 0$ as well!",
    solve: "Part 2 starts from rest vertically at height $1.25\\text{ m}$, so its fall time is identical:$$t = \\sqrt{\\frac{2(1.25)}{10}} = 0.50\\text{ s}$$"
  },
  {
    id: "JEE-ADV-7",
    ex: "JEE-ADV",
    exLabel: "JEE-Advanced",
    num: 7,
    topic: "B",
    qType: "Numerical",
    question: "[JEE Advanced-2021 Stem Q6–7] From the same setup as Q6, the value of $x$ (distance in meters from point $O$ where the second part hits the ground) is ____.",
    options: [],
    answer: "$7.50$",
    fbd: {
      caption: "x_total = x_peak (2.5 m) + v₂x' · t (10 × 0.5 = 5.0 m)",
      shapes: [
        { type: "ground", x1: 15, x2: 285, y: 162, label: "x = 2.5 + 5.0 = 7.50 m" },
        { type: "path", d: "M 35,162 Q 80,68 125,68 Q 190,68 255,162", dashed: true, color: "#059669" }
      ],
      vectors: [
        { kind: "vel", x1: 125, y1: 68, x2: 190, y2: 68, label: "v₂x' = 10 m/s" }
      ]
    },
    forces: [
      { kind: "grav", name: "$m_2 g$", desc: "Gravity acts along $-y$; $v_{2x}' = 10\\text{ m/s}$ remains constant." }
    ],
    ncert: "Combine horizontal peak position $x_0$ with horizontal travel $v_{2x}'\\,t$ after split.",
    xComp: "Time to peak $t_0 = \\frac{u_y}{g} = \\frac{5}{10} = 0.5\\text{ s} \\implies x_0 = u_x t_0 = 5(0.5) = 2.5\\text{ m}$.\nAfter split, $v_{2x}' = 10\\text{ m/s}$ for $t = 0.5\\text{ s}$, giving $\\Delta x = 10(0.5) = 5.0\\text{ m}$.",
    yComp: "Fall time $t = 0.50\\text{ s}$ from Q6.",
    solve: "$$x = x_0 + \\Delta x = 2.5 + 5.0 = 7.50\\text{ m}$$"
  },
  {
    id: "JEE-ADV-8",
    ex: "JEE-ADV",
    exLabel: "JEE-Advanced",
    num: 8,
    topic: "D",
    qType: "Multiple Correct",
    question: "[JEE Advanced-2023] A frictionless curved slide on a terrace of height $3h$ becomes horizontal at its lower end. A ball of mass $m$ is released from rest at height $h$ above terrace, leaves slide with $\\vec{u}_0 = u_0\\hat{x}$, falls to ground at distance $d$ making angle $\\theta$ with horizontal, and bounces off with velocity $\\vec{v}$ reaching max height $h_1$. Coefficient of restitution of ground is $1/\\sqrt{3}$. Which statement(s) is/are correct?",
    options: [
      { text: "(A) $\\vec{u}_0 = \\sqrt{2gh}\\,\\hat{x}$", correct: true },
      { text: "(B) $\\vec{v} = \\sqrt{2gh}\\,(\\hat{x} - \\hat{z})$", correct: false },
      { text: "(C) $\\theta = 60^\\circ$", correct: true },
      { text: "(D) $d/h_1 = 2\\sqrt{3}$", correct: true }
    ],
    answer: "(A), (C), (D)",
    fbd: {
      caption: "Slide (drop h) → Terrace drop (3h) → Bounce (e = 1/√3) to h₁",
      shapes: [
        { type: "ground", x1: 15, x2: 285, y: 162, label: "Ground (z=0)" },
        { type: "block", x: 35, y: 78, w: 80, h: 84, fill: "#e2e8f0", label: "Building (3h)" },
        { type: "path", d: "M 45,35 Q 60,78 115,78", color: "#1e293b", width: 2.5 },
        { type: "path", d: "M 115,78 Q 165,85 195,162 Q 230,115 265,162", dashed: true, color: "#059669" }
      ],
      vectors: [
        { kind: "vel", x1: 115, y1: 78, x2: 155, y2: 78, label: "u₀=√(2gh) x̂" },
        { kind: "vel", x1: 195, y1: 162, x2: 228, y2: 128, label: "v=√(2gh)(x̂+ẑ)" },
        { kind: "impulse", x1: 195, y1: 162, x2: 195, y2: 122, label: "J_z" }
      ],
      axes: { ox: 255, oy: 45, xLabel: "+x", yLabel: "+z" }
    },
    forces: [
      { kind: "grav", name: "$mg$", desc: "Gravity acts in $-\\hat{z}$ direction." },
      { kind: "impulse", name: "$J_z$", desc: "Smooth ground impulse reverses and scales $v_z$ to $+e|v_{z,\\text{in}}|$ along $+\\hat{z}$." }
    ],
    ncert: "Use energy conservation on the slide, projectile kinematics for $3h$ fall, and restitution $v_z' = +e|v_z|$ at bounce.",
    xComp: "Energy on slide: $u_0 = \\sqrt{2gh} \\implies \\vec{u}_0 = \\sqrt{2gh}\\,\\hat{x}$ **(A)**.\nFall time through $3h$: $t = \\sqrt{\\frac{2(3h)}{g}} = \\sqrt{\\frac{6h}{g}}$.\nHorizontal distance: $d = u_0 t = \\sqrt{2gh}\\sqrt{\\frac{6h}{g}} = 2\\sqrt{3}\\,h$.",
    yComp: "(Along vertical $z$-axis): Just before hitting ground, $v_{z,\\text{in}} = -gt = -\\sqrt{6gh}$.\nImpact angle: $\\tan\\theta = \\frac{|v_{z,\\text{in}}|}{u_0} = \\frac{\\sqrt{6gh}}{\\sqrt{2gh}} = \\sqrt{3} \\implies \\theta = 60^\\circ$ **(C)**.\nAfter bounce ($e = 1/\\sqrt{3}$): $v_z' = +\\frac{1}{\\sqrt{3}}\\sqrt{6gh} = +\\sqrt{2gh}$ (along $+\\hat{z}$, NOT $-\\hat{z}$, so (B) is false!).",
    solve: "Rebound max height: $h_1 = \\frac{(v_z')^2}{2g} = \\frac{2gh}{2g} = h$. Thus $\\frac{d}{h_1} = \\frac{2\\sqrt{3}h}{h} = 2\\sqrt{3}$ **(D)**. Correct options: **(A, C, D)**."
  }
];
