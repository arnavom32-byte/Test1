window.EX_O2 = [
  {
    id: "O-II-1",
    ex: "O-II",
    exLabel: "Exercise O-II",
    num: 1,
    topic: "A",
    qType: "Single Correct",
    question: "A sector cut from a uniform disk of radius $12\\text{ cm}$ and a uniform rod of the same mass bent into shape of an arc are arranged facing each other as shown in the figure (same half-angle $\\alpha$). If center of mass of the combination is at the origin, what is the radius of the arc?",
    options: [
      { text: "(A) $8\\text{ cm}$", correct: true },
      { text: "(B) $9\\text{ cm}$", correct: false },
      { text: "(C) $12\\text{ cm}$", correct: false },
      { text: "(D) $18\\text{ cm}$", correct: false }
    ],
    answer: "(A) $8\\text{ cm}$",
    fbd: {
      caption: "Equal-mass arc (left) and disc sector (right), COM at origin O",
      shapes: [
        { type: "path", d: "M 150,105 L 195,55 A 68,68 0 0,1 195,155 Z", fill: "#dbeafe", label: "" },
        { type: "path", d: "M 118,70 A 48,48 0 0,0 118,140", fill: "none", color: "#1e293b", width: 4 },
        { type: "line", x1: 150, y1: 105, x2: 118, y2: 70, dashed: true },
        { type: "line", x1: 150, y1: 105, x2: 118, y2: 140, dashed: true },
        { type: "com", cx: 150, cy: 105, dx: 5, dy: -12, label: "O (COM)" }
      ],
      vectors: [
        { kind: "grav", x1: 105, y1: 105, x2: 105, y2: 145, label: "Mg (arc)", anchor: "end" },
        { kind: "grav", x1: 194, y1: 105, x2: 194, y2: 145, label: "Mg (sector)" }
      ]
    },
    forces: [
      { kind: "grav", name: "$Mg, Mg$", desc: "Equal weights at $x_1 = -\\frac{R_{\\text{arc}}\\sin\\alpha}{\\alpha}$ and $x_2 = +\\frac{2 R_{\\text{sec}}\\sin\\alpha}{3\\alpha}$." }
    ],
    ncert: "NCERT COM of circular arc $= \\frac{R\\sin\\alpha}{\\alpha}$ and circular sector $= \\frac{2R\\sin\\alpha}{3\\alpha}$ from center along axis of symmetry.",
    xComp: "For equal masses $M$ with COM at origin $x_{\\text{com}} = 0$:$$M\\left(-\\frac{R_{\\text{arc}}\\sin\\alpha}{\\alpha}\\right) + M\\left(\\frac{2 R_{\\text{sec}}\\sin\\alpha}{3\\alpha}\\right) = 0$$",
    yComp: "Both shapes are symmetric about the $x$-axis ($y_{\\text{com}} = 0$).",
    solve: "$$R_{\\text{arc}} = \\frac{2}{3}R_{\\text{sec}} = \\frac{2}{3}(12\\text{ cm}) = 8\\text{ cm}$$Correct option: **(A)**."
  },
  {
    id: "O-II-2",
    ex: "O-II",
    exLabel: "Exercise O-II",
    num: 2,
    topic: "A",
    qType: "Single Correct",
    question: "A piece of paper is in form of a square of side $2a$. Two right-side corners of this square are folded to make it appear like Figure-2. Both corners are put together at centre of square $O$. If $O$ is taken to be $(0, 0)$, the centre of mass of new system will be at:",
    options: [
      { text: "(A) $(-a/8, 0)$", correct: false },
      { text: "(B) $(-a/6, 0)$", correct: false },
      { text: "(C) $(a/12, 0)$", correct: false },
      { text: "(D) $(-a/12, 0)$", correct: true }
    ],
    answer: "(D) $(-a/12, 0)$",
    fbd: {
      caption: "Square (2a×2a): two right corner triangles folded onto O(0,0)",
      shapes: [
        { type: "polygon", points: "85,45 145,45 205,105 145,165 85,165", fill: "#dbeafe" },
        { type: "polygon", points: "145,45 205,45 205,105", fill: "none", dashed: true },
        { type: "polygon", points: "145,165 205,165 205,105", fill: "none", dashed: true },
        { type: "polygon", points: "145,45 205,105 145,105", fill: "#93c5fd" },
        { type: "polygon", points: "145,165 205,105 145,105", fill: "#93c5fd" },
        { type: "com", cx: 145, cy: 105, dx: 8, dy: -8, label: "O(0,0)" },
        { type: "com", cx: 136, cy: 105, dx: -38, dy: 14, label: "COM(-a/12,0)" }
      ],
      vectors: [
        { kind: "ext", x1: 185, y1: 65, x2: 162, y2: 88, label: "Δx=-a/3" },
        { kind: "grav", x1: 136, y1: 105, x2: 136, y2: 145, label: "Mg" }
      ]
    },
    forces: [
      { kind: "grav", name: "$Mg$", desc: "Total weight of folded sheet (mass $M$ unchanged)." }
    ],
    ncert: "Using $\\Delta \\vec{r}_{\\text{com}} = \\frac{\\sum m_i \\Delta \\vec{r}_i}{M_{\\text{total}}}$ when parts of mass $m_i$ shift position.",
    xComp: "Total square area $= 4a^2$ (mass $M$). Each folded corner triangle has area $\\frac{1}{2}a^2$ (mass $M/8$). Before folding, their COMs are at $x = \\frac{0+a+a}{3} = \\frac{2a}{3}$. After folding corner $(a,\\pm a)$ to $O(0,0)$, vertices are $(0,0),(0,\\pm a),(a,0)$, so new COM is at $x = \\frac{0+0+a}{3} = \\frac{a}{3}$. Thus each shifts by $\\Delta x = \\frac{a}{3} - \\frac{2a}{3} = -\\frac{a}{3}$.",
    yComp: "By symmetry about the $x$-axis, top and bottom triangles have opposite $y$, so $y_{\\text{com}} = 0$.",
    solve: "$$x_{\\text{com}} = \\frac{2 \\times (M/8) \\times (-a/3)}{M} = -\\frac{a}{12} \\implies \\left(-\\frac{a}{12}, 0\\right)$$Correct option: **(D)**."
  },
  {
    id: "O-II-3",
    ex: "O-II",
    exLabel: "Exercise O-II",
    num: 3,
    topic: "B",
    qType: "Single Correct",
    question: "In a vertical plane inside a smooth hollow thin semicircular tube of mass $m$ and mean radius $R$, a block of same mass $m$ is released from top. When it is slightly disturbed, it moves towards right. By the time the block reaches the right end of the tube, the displacement of the tube will be:",
    options: [
      { text: "(A) $\\frac{2R}{\\pi}$", correct: false },
      { text: "(B) $\\frac{4R}{\\pi}$", correct: false },
      { text: "(C) $\\frac{R}{2}$", correct: true },
      { text: "(D) $R$", correct: false }
    ],
    answer: "(C) $\\frac{R}{2}$",
    fbd: {
      caption: "Block (m) slides inside smooth semicircular tube (m) on smooth floor",
      shapes: [
        { type: "ground", x1: 20, x2: 280, y: 155, label: "Smooth horizontal floor" },
        { type: "path", d: "M 75,155 A 75,75 0 0,1 225,155", color: "#334155", width: 5 },
        { type: "circle", cx: 150, cy: 80, r: 8, fill: "#dbeafe", label: "m" },
        { type: "com", cx: 150, cy: 105, label: "COM_x fixed" }
      ],
      vectors: [
        { kind: "grav", x1: 150, y1: 88, x2: 150, y2: 122, label: "mg" },
        { kind: "norm", x1: 150, y1: 155, x2: 150, y2: 185, label: "N_floor", ly: 186 },
        { kind: "vel", x1: 162, y1: 80, x2: 198, y2: 88, label: "v_block" },
        { kind: "vel", x1: 75, y1: 142, x2: 40, y2: 142, label: "Δx_tube", anchor: "end" }
      ]
    },
    forces: [
      { kind: "grav", name: "$mg, mg$", desc: "Weights of block and tube along $-y$." },
      { kind: "norm", name: "$N_{\\text{floor}}, N_{\\text{int}}$", desc: "Floor normal is vertical ($+y$); normal between block and tube is internal ($\\sum F_{\\text{ext},x} = 0$)." }
    ],
    ncert: "With no horizontal external force and zero initial velocity, $\\Delta x_{\\text{com}} = 0 \\implies m\\Delta x_{\\text{block}} + m\\Delta x_{\\text{tube}} = 0$.",
    xComp: "Let tube move left by $x$ ($\\Delta x_{\\text{tube}} = -x$). Block moves $+R$ relative to tube, so $\\Delta x_{\\text{block}} = R - x$:$$m(R - x) + m(-x) = 0$$",
    yComp: "Block moves downward by $R$ while tube remains on floor ($y$-COM drops because gravity acts vertically).",
    solve: "$$2x = R \\implies x = \\frac{R}{2}$$Correct option: **(C)**."
  },
  {
    id: "O-II-4",
    ex: "O-II",
    exLabel: "Exercise O-II",
    num: 4,
    topic: "B",
    qType: "Single Correct",
    question: "An isolated particle of mass $m$ is moving in horizontal plane $(x\\text{-}y)$ along the $x$-axis at a certain height above the ground. It suddenly explodes into two fragments of masses $\\frac{m}{4}$ and $\\frac{3m}{4}$. An instant later, the smaller fragment is at $y = +15\\text{ cm}$. The larger fragment at this instant is at:",
    options: [
      { text: "(A) $y = -5\\text{ cm}$", correct: true },
      { text: "(B) $y = +20\\text{ cm}$", correct: false },
      { text: "(C) $y = +5\\text{ cm}$", correct: false },
      { text: "(D) $y = -20\\text{ cm}$", correct: false }
    ],
    answer: "(A) $y = -5\\text{ cm}$",
    fbd: {
      caption: "Horizontal x-y plane explosion (COM stays on x-axis, y_cm = 0)",
      shapes: [
        { type: "circle", cx: 180, cy: 62, r: 10, fill: "#dbeafe", label: "m/4" },
        { type: "circle", cx: 180, cy: 132, r: 15, fill: "#dcfce7", label: "3m/4" },
        { type: "com", cx: 180, cy: 114, label: "COM (y=0)" }
      ],
      vectors: [
        { kind: "vel", x1: 60, y1: 114, x2: 140, y2: 114, label: "v_cm (along x)" },
        { kind: "impulse", x1: 180, y1: 114, x2: 180, y2: 76, label: "+J_y" },
        { kind: "impulse", x1: 180, y1: 114, x2: 180, y2: 158, label: "-J_y" }
      ]
    },
    forces: [
      { kind: "impulse", name: "$\\pm J$", desc: "Internal explosion impulses in horizontal $x$-$y$ plane ($\\sum F_{\\text{ext},y} = 0$)." }
    ],
    ncert: "Initial $y$-coordinate and $y$-velocity of COM are both zero, and explosion is internal ($\\sum F_{\\text{ext},y}=0$), so $y_{\\text{com}} = 0$ always.",
    xComp: "COM keeps moving along $x$-axis at unchanged speed.",
    yComp: "$$y_{\\text{com}} = \\frac{\\frac{m}{4}(+15) + \\frac{3m}{4}y_2}{m} = 0$$",
    solve: "$$\\frac{15}{4} + \\frac{3}{4}y_2 = 0 \\implies y_2 = -5\\text{ cm}$$Correct option: **(A)**."
  },
  {
    id: "O-II-5",
    ex: "O-II",
    exLabel: "Exercise O-II",
    num: 5,
    topic: "B",
    qType: "Single Correct",
    question: "A particle of mass $2m$ is connected by an inextensible string of length $1.2\\text{ m}$ to a ring of mass $m$ which is free to slide on a horizontal smooth rod. Initially the ring and the particle are at the same level with the string taut and parallel to the rod. Both are then released simultaneously. The distance in meters moved by the ring when the string becomes vertical is:",
    options: [
      { text: "(A) $0$", correct: false },
      { text: "(B) $0.4$", correct: false },
      { text: "(C) $0.8$", correct: true },
      { text: "(D) $1.2$", correct: false }
    ],
    answer: "(C) $0.8$",
    fbd: {
      caption: "Ring (m) on smooth rod + Particle (2m) on string of length 1.2 m",
      shapes: [
        { type: "rod", x1: 35, y1: 72, x2: 265, y2: 72, width: 4, label: "Smooth horizontal rod" },
        { type: "block", x: 138, y: 63, w: 22, h: 18, fill: "#dbeafe", label: "m" },
        { type: "string", x1: 160, y1: 72, x2: 235, y2: 72, label: "L = 1.2m" },
        { type: "circle", cx: 235, cy: 72, r: 11, fill: "#dcfce7", label: "2m" }
      ],
      vectors: [
        { kind: "norm", x1: 149, y1: 63, x2: 149, y2: 32, label: "N_rod" },
        { kind: "grav", x1: 149, y1: 81, x2: 149, y2: 114, label: "mg" },
        { kind: "grav", x1: 235, y1: 83, x2: 235, y2: 132, label: "2mg" },
        { kind: "tens", x1: 160, y1: 72, x2: 192, y2: 72, label: "T", ly: 90 },
        { kind: "tens", x1: 224, y1: 72, x2: 198, y2: 72, label: "T", ly: 90, anchor: "end" }
      ]
    },
    forces: [
      { kind: "grav", name: "$mg, 2mg$", desc: "Vertical weights along $-y$." },
      { kind: "norm", name: "$N_{\\text{rod}}$", desc: "Smooth rod exerts strictly vertical normal force ($\\sum F_{\\text{ext},x} = 0$)." },
      { kind: "tens", name: "$T$", desc: "Internal string tension." }
    ],
    ncert: "Zero horizontal external force and rest start $\\implies \\Delta x_{\\text{com}} = 0$. When string becomes vertical, particle has same $x$ as ring!",
    xComp: "Initially ring is at $x=0$ and particle at $x=L=1.2\\text{ m}$. When string is vertical, both are at $x = x_{\\text{ring}} = x_{\\text{com}}$:$$x_{\\text{com}} = \\frac{m(0) + 2m(1.2)}{m + 2m} = \\frac{2.4}{3} = 0.8\\text{ m}$$",
    yComp: "Particle drops vertically by $L$, pulled by gravity and vertical tension.",
    solve: "Distance moved by ring $= 0.8\\text{ m}$. Correct option: **(C)**."
  },
  {
    id: "O-II-6",
    ex: "O-II",
    exLabel: "Exercise O-II",
    num: 6,
    topic: "B",
    qType: "Single Correct",
    question: "A uniform rod of length $\\ell$ and mass $m$ is allowed to rotate in a horizontal plane about a vertical axis $OO'$ passing through one of its ends with an angular velocity $\\omega$. Then the tension in the rod in terms of distance $x$ measured from the axis of rotation is:",
    options: [
      { text: "(A) $\\frac{1}{2}m\\omega^2\\ell\\left(1 - \\frac{x^2}{\\ell^2}\\right)$", correct: true },
      { text: "(B) $m\\omega^2\\ell\\left(1 - \\frac{x^2}{\\ell^2}\\right)$", correct: false },
      { text: "(C) $\\frac{1}{2}m\\omega^2\\ell\\left(1 + \\frac{x^2}{\\ell^2}\\right)$", correct: false },
      { text: "(D) $m\\omega^2\\ell\\left(1 + \\frac{x^2}{\\ell^2}\\right)$", correct: false }
    ],
    answer: "(A) $\\frac{1}{2}m\\omega^2\\ell\\left(1 - \\frac{x^2}{\\ell^2}\\right)$",
    fbd: {
      caption: "Outer rod segment [x, ℓ] pulled inward by tension T(x)",
      shapes: [
        { type: "line", x1: 55, y1: 40, x2: 55, y2: 165, width: 2, dashed: true, label: "Axis OO'" },
        { type: "block", x: 55, y: 95, w: 180, h: 16, fill: "#e2e8f0", label: "" },
        { type: "block", x: 145, y: 95, w: 90, h: 16, fill: "#93c5fd", label: "Outer part (ℓ−x)" },
        { type: "com", cx: 190, cy: 103, dx: -14, dy: -14, label: "COM (x+ℓ)/2" }
      ],
      vectors: [
        { kind: "tens", x1: 145, y1: 103, x2: 95, y2: 103, label: "T(x) = m_out ω² r_cm", anchor: "end" },
        { kind: "grav", x1: 190, y1: 111, x2: 190, y2: 152, label: "m_out g" },
        { kind: "norm", x1: 190, y1: 95, x2: 190, y2: 58, label: "N" }
      ]
    },
    forces: [
      { kind: "tens", name: "$T(x)$", desc: "Radial inward tension providing centripetal force $m_{\\text{out}}\\omega^2 r_{\\text{com}}$." },
      { kind: "grav", name: "$m_{\\text{out}}g$", desc: "Balanced by vertical support $N$ at pivot/plane." }
    ],
    ncert: "Using COM centripetal equation $T(x) = m_{\\text{outer}} \\omega^2 r_{\\text{com,outer}}$ for the segment from $x$ to $\\ell$.",
    xComp: "Mass of segment $[x, \\ell]$ is $m_{\\text{outer}} = \\frac{m}{\\ell}(\\ell - x)$, and its COM lies at $r_{\\text{com}} = \\frac{x + \\ell}{2}$:$$T(x) = \\left[\\frac{m}{\\ell}(\\ell - x)\\right] \\omega^2 \\left(\\frac{\\ell + x}{2}\\right) = \\frac{m\\omega^2}{2\\ell}(\\ell^2 - x^2)$$",
    yComp: "Horizontal plane rotation: vertical forces cancel ($\\sum F_y = 0$).",
    solve: "$$T(x) = \\frac{1}{2}m\\omega^2\\ell\\left(1 - \\frac{x^2}{\\ell^2}\\right)$$Correct option: **(A)**."
  },
  {
    id: "O-II-7",
    ex: "O-II",
    exLabel: "Exercise O-II",
    num: 7,
    topic: "B",
    qType: "Single Correct",
    question: "A fan and a sail are mounted vertically on a cart that is initially at rest on a horizontal table. When the fan is turned on, an air stream is blown towards the right and is incident on the sail. The cart is free to move with negligible resistance forces. After the fan has been turned on, the cart will:",
    options: [
      { text: "(A) move to the right and then to the left", correct: false },
      { text: "(B) remain at rest", correct: true },
      { text: "(C) move towards the right", correct: false },
      { text: "(D) move towards the left", correct: false }
    ],
    answer: "(B) remain at rest",
    fbd: {
      caption: "Fan + Sail mounted on same cart: internal air momentum cancels",
      shapes: [
        { type: "ground", x1: 15, x2: 285, y: 155, label: "Frictionless table" },
        { type: "block", x: 65, y: 130, w: 170, h: 16, fill: "#e2e8f0", label: "Cart" },
        { type: "block", x: 92, y: 72, w: 14, h: 58, fill: "#cbd5e1", label: "Fan" },
        { type: "block", x: 195, y: 65, w: 12, h: 65, fill: "#dbeafe", label: "Sail" }
      ],
      vectors: [
        { kind: "ext", x1: 92, y1: 95, x2: 52, y2: 95, label: "F_air→fan (-F)", anchor: "end" },
        { kind: "ext", x1: 195, y1: 95, x2: 235, y2: 95, label: "F_air→sail (+F)" },
        { kind: "grav", x1: 150, y1: 146, x2: 150, y2: 180, label: "Mg" },
        { kind: "norm", x1: 150, y1: 130, x2: 150, y2: 95, label: "N", ly: 60 }
      ]
    },
    forces: [
      { kind: "ext", name: "$F_{\\text{fan}}, F_{\\text{sail}}$", desc: "Action-reaction pair through air stream: fan pushes air right (recoil $-F$ on fan), sail stops air ($+F$ on sail). Net internal horizontal force $= 0$." },
      { kind: "grav", name: "$Mg, N$", desc: "Weight balanced by normal force from table." }
    ],
    ncert: "By Newton's 3rd Law & Conservation of Momentum for the closed cart+fan+sail system, internal air forces cancel ($\\sum F_{\\text{ext},x} = 0$).",
    xComp: "In $x$-direction: $F_{\\text{on fan}} + F_{\\text{on sail}} = -\\frac{\\Delta p_{\\text{air}}}{\\Delta t} + \\frac{\\Delta p_{\\text{air}}}{\\Delta t} = 0 \\implies a_{\\text{cart},x} = 0$.",
    yComp: "$N = Mg \\implies a_y = 0$.",
    solve: "Starting from rest with zero net horizontal external force, the cart will **remain at rest**. Correct option: **(B)**."
  },
  {
    id: "O-II-8",
    ex: "O-II",
    exLabel: "Exercise O-II",
    num: 8,
    topic: "C",
    qType: "Single Correct",
    question: "A test tube of mass $20\\text{ g}$ is filled with a gas and fitted with a stopper of $2\\text{ g}$. It is suspended horizontally by means of a thread of $1\\text{ m}$ length and heated. When the stopper kicks out, the tube just completes a circle in vertical plane. The velocity with which the stopper kicked out is:",
    options: [
      { text: "(A) $7\\text{ m s}^{-1}$", correct: false },
      { text: "(B) $10\\text{ m s}^{-1}$", correct: false },
      { text: "(C) $70\\text{ m s}^{-1}$", correct: true },
      { text: "(D) $0.1\\text{ m s}^{-1}$", correct: false }
    ],
    answer: "(C) $70\\text{ m s}^{-1}$",
    fbd: {
      caption: "Test tube (20 g) + stopper (2 g) at bottom of 1 m thread",
      shapes: [
        { type: "ceiling", x1: 110, x2: 190, y: 24 },
        { type: "string", x1: 150, y1: 24, x2: 150, y2: 122, label: "l = 1m" },
        { type: "block", x: 132, y: 122, w: 36, h: 18, fill: "#dbeafe", label: "20g" },
        { type: "block", x: 174, y: 124, w: 12, h: 14, fill: "#be185d", label: "2g" }
      ],
      vectors: [
        { kind: "tens", x1: 150, y1: 122, x2: 150, y2: 75, label: "T" },
        { kind: "grav", x1: 150, y1: 140, x2: 150, y2: 178, label: "Mg" },
        { kind: "vel", x1: 132, y1: 131, x2: 78, y2: 131, label: "v_tube=√(5gl)", anchor: "end" },
        { kind: "vel", x1: 186, y1: 131, x2: 248, y2: 131, label: "v_stopper" }
      ]
    },
    forces: [
      { kind: "tens", name: "$T$", desc: "Vertical thread tension along $+y$ (zero horizontal impulse)." },
      { kind: "grav", name: "$Mg$", desc: "Vertical weight ($g = 9.8\\text{ m/s}^2$)." },
      { kind: "impulse", name: "$\\pm J$", desc: "Internal gas pressure impulse along $x$." }
    ],
    ncert: "Minimum bottom speed to complete a vertical circle of radius $l=1\\text{ m}$ is $v_{\\text{tube}} = \\sqrt{5gl}$. Conserve $p_x$ during ejection.",
    xComp: "With $g = 9.8\\text{ m/s}^2$: $v_{\\text{tube}} = \\sqrt{5(9.8)(1)} = \\sqrt{49} = 7\\text{ m/s}$.\nHorizontal momentum conservation: $0 = m_{\\text{stopper}} v_s - m_{\\text{tube}} v_{\\text{tube}} \\implies 2 v_s = 20(7)$.",
    yComp: "Thread tension and gravity are purely vertical during the short kick-out.",
    solve: "$$v_s = \\frac{20 \\times 7}{2} = 70\\text{ m s}^{-1}$$Correct option: **(C)**."
  },
  {
    id: "O-II-9",
    ex: "O-II",
    exLabel: "Exercise O-II",
    num: 9,
    topic: "C",
    qType: "Single Correct",
    question: "A particle of mass $m$ is moving along the $x$-axis with speed $v$ when it collides with a particle of mass $2m$ initially at rest. After the collision, the first particle has come to rest, and the second particle has split into two equal-mass pieces that move at equal angles $\\theta > 0$ with the $x$-axis. Which statement correctly describes the speeds of the two pieces?",
    options: [
      { text: "(A) Each piece moves with speed $v$", correct: false },
      { text: "(B) One of the pieces moves with speed $v$, the other with speed less than $v$", correct: false },
      { text: "(C) Each piece moves with speed $v/2$", correct: false },
      { text: "(D) Each piece moves with speed greater than $v/2$", correct: true }
    ],
    answer: "(D) Each piece moves with speed greater than $v/2$",
    fbd: {
      caption: "2D split: m stops, 2m splits into two m's at ±θ",
      shapes: [
        { type: "circle", cx: 115, cy: 105, r: 12, label: "m(0)" },
        { type: "circle", cx: 205, cy: 65, r: 12, fill: "#dcfce7", label: "m" },
        { type: "circle", cx: 205, cy: 145, r: 12, fill: "#dcfce7", label: "m" }
      ],
      vectors: [
        { kind: "vel", x1: 45, y1: 105, x2: 100, y2: 105, label: "v (in)" },
        { kind: "vel", x1: 145, y1: 105, x2: 193, y2: 72, label: "v₁ (+θ)" },
        { kind: "vel", x1: 145, y1: 105, x2: 193, y2: 138, label: "v₂ (-θ)" }
      ]
    },
    forces: [
      { kind: "impulse", name: "$J_{\\text{int}}$", desc: "Internal collision & splitting impulses ($\\sum F_{\\text{ext}} = 0$)." }
    ],
    ncert: "Conserve both $p_x$ and $p_y$ separately in 2D.",
    xComp: "$$mv = m v_1 \\cos\\theta + m v_2 \\cos\\theta \\implies (v_1 + v_2)\\cos\\theta = v$$",
    yComp: "$$0 = m v_1 \\sin\\theta - m v_2 \\sin\\theta \\implies v_1 = v_2 \\quad (\\text{since } \\theta > 0)$$",
    solve: "$$2 v_1 \\cos\\theta = v \\implies v_1 = v_2 = \\frac{v}{2\\cos\\theta}$$Since $\\theta > 0$, $\\cos\\theta < 1$, so each piece moves with speed **greater than $v/2$**. Correct option: **(D)**."
  },
  {
    id: "O-II-10",
    ex: "O-II",
    exLabel: "Exercise O-II",
    num: 10,
    topic: "C",
    qType: "Single Correct",
    question: "Two particles of mass $m$, constrained to move along the circumference of a smooth circular hoop of equal mass $m$, are initially located at opposite ends of a diameter and given equal velocities $v_0$ upwards in gravity-free space. Their velocity just before collision is:",
    options: [
      { text: "(A) $\\frac{1}{\\sqrt{3}}v_0$", correct: false },
      { text: "(B) $\\frac{\\sqrt{3}}{2}v_0$", correct: false },
      { text: "(C) $\\frac{2}{\\sqrt{3}}v_0$", correct: false },
      { text: "(D) $\\frac{\\sqrt{7}}{3}v_0$", correct: true }
    ],
    answer: "(D) $\\frac{\\sqrt{7}}{3}v_0$",
    fbd: {
      caption: "Hoop (m) + 2 beads (m each) meeting at top in zero-g",
      shapes: [
        { type: "circle", cx: 150, cy: 105, r: 52, fill: "none", label: "Hoop (m)" },
        { type: "circle", cx: 98, cy: 105, r: 8, fill: "#dbeafe", label: "m" },
        { type: "circle", cx: 202, cy: 105, r: 8, fill: "#dbeafe", label: "m" },
        { type: "circle", cx: 150, cy: 53, r: 7, fill: "#dcfce7", dashed: true, label: "" }
      ],
      vectors: [
        { kind: "vel", x1: 98, y1: 97, x2: 98, y2: 52, label: "v₀" },
        { kind: "vel", x1: 202, y1: 97, x2: 202, y2: 52, label: "v₀" },
        { kind: "vel", x1: 142, y1: 42, x2: 172, y2: 42, label: "v_x (rel)" },
        { kind: "vel", x1: 150, y1: 53, x2: 150, y2: 22, label: "v_y = 2v₀/3" }
      ]
    },
    forces: [
      { kind: "norm", name: "$N_{\\text{hoop}}$", desc: "Internal smooth constraint normals between hoop and beads ($\\sum F_{\\text{ext}} = 0$)." }
    ],
    ncert: "In gravity-free space with zero net external force and zero angular momentum about COM (symmetric opposing ends), hoop moves purely vertically while beads meet at top.",
    xComp: "Just before colliding at the top of the hoop, beads move horizontally opposite wrt hoop at speed $u_x$ ($v_{1x}=-u_x, v_{2x}=+u_x$), while hoop has $V_x = 0$.",
    yComp: "At the top, the tangent to the hoop is horizontal, so beads have zero vertical velocity relative to the hoop ($v_{1y} = v_{2y} = V_y$). By $y$-momentum conservation:$$m v_0 + m v_0 + m(0) = 3m V_y \\implies V_y = \\frac{2}{3}v_0$$",
    solve: "By energy conservation (smooth, no gravity):$$\\frac{1}{2}(2m)v_0^2 = \\frac{1}{2}(3m)V_y^2 + \\frac{1}{2}(2m)u_x^2 \\implies v_0^2 = \\frac{3}{2}\\left(\\frac{4}{9}v_0^2\\right) + u_x^2 \\implies u_x^2 = \\frac{1}{3}v_0^2$$Total speed of each particle just before collision:$$v = \\sqrt{u_x^2 + V_y^2} = v_0\\sqrt{\\frac{1}{3} + \\frac{4}{9}} = \\frac{\\sqrt{7}}{3}v_0$$Correct option: **(D)**."
  },
  {
    id: "O-II-11",
    ex: "O-II",
    exLabel: "Exercise O-II",
    num: 11,
    topic: "C",
    qType: "Single Correct",
    question: "A particle of mass $m = 0.1\\text{ kg}$ is released from rest from a point $A$ of a wedge of mass $M = 2.4\\text{ kg}$ free to slide on a frictionless horizontal plane ($60^\\circ$ slope). When the velocity of the wedge is $0.2\\text{ m/s}$, the velocity of the particle in $\\text{m/s}$ relative to the wedge is:",
    options: [
      { text: "(A) $4.8$", correct: false },
      { text: "(B) $5$", correct: false },
      { text: "(C) $7.5$", correct: false },
      { text: "(D) $10$", correct: true }
    ],
    answer: "(D) $10$",
    fbd: {
      caption: "Block m (0.1 kg) slides down 60° smooth wedge M (2.4 kg)",
      shapes: [
        { type: "ground", x1: 15, x2: 285, y: 156, label: "Frictionless horizontal floor" },
        { type: "incline", points: "95,156 205,156 95,48", fill: "#e2e8f0", label: "M (60°)" },
        { type: "block", x: 132, y: 80, w: 22, h: 18, rotate: 44, fill: "#dbeafe", label: "m" }
      ],
      vectors: [
        { kind: "grav", x1: 143, y1: 89, x2: 143, y2: 128, label: "mg" },
        { kind: "norm", x1: 143, y1: 89, x2: 175, y2: 60, label: "N₁" },
        { kind: "norm", x1: 130, y1: 156, x2: 130, y2: 185, label: "N_floor", ly: 186 },
        { kind: "vel", x1: 95, y1: 136, x2: 45, y2: 136, label: "V=0.2←", anchor: "end" },
        { kind: "vel", x1: 148, y1: 96, x2: 186, y2: 134, label: "v_rel (60°)" }
      ]
    },
    forces: [
      { kind: "grav", name: "$mg, Mg$", desc: "Vertical weights along $-y$." },
      { kind: "norm", name: "$N_{\\text{floor}}$", desc: "Vertical floor reaction ($+y$). Zero horizontal external force ($\\sum F_{\\text{ext},x} = 0$)." },
      { kind: "norm", name: "$N_1$", desc: "Internal normal pair between block and wedge." }
    ],
    ncert: "With zero horizontal external force and rest start, $P_x = 0$ always. Write ground velocity of particle using $\\vec{v}_p = \\vec{v}_{\\text{rel}} + \\vec{V}_{\\text{wedge}}$.",
    xComp: "Let wedge move left at $V = 0.2\\text{ m/s}$ ($-x$). Particle slides down $60^\\circ$ incline at speed $v_{\\text{rel}}$ relative to wedge, so its horizontal ground velocity is $v_{px} = v_{\\text{rel}}\\cos 60^\\circ - V$:$$m(v_{\\text{rel}}\\cos 60^\\circ - V) - M V = 0 \\implies m v_{\\text{rel}}\\cos 60^\\circ = (M + m)V$$",
    yComp: "Particle has $v_{py} = -v_{\\text{rel}}\\sin 60^\\circ$; $N_{\\text{floor}}$ balances $Mg + N_1\\cos 60^\\circ$.",
    solve: "$$0.1\\, v_{\\text{rel}}(0.5) = (2.4 + 0.1)(0.2) \\implies 0.05\\, v_{\\text{rel}} = 0.5 \\implies v_{\\text{rel}} = 10\\text{ m/s}$$Correct option: **(D)**."
  },
  {
    id: "O-II-12",
    ex: "O-II",
    exLabel: "Exercise O-II",
    num: 12,
    topic: "D",
    qType: "Single Correct",
    question: "A ball of mass $m$ collides horizontally with a stationary wedge on a rough horizontal surface in two orientations: (I) hits vertical face, (II) hits inclined face. Neglect friction between ball and wedge.\nSaurav: Momentum of system in $x$-direction will change by significant amount in both cases.\nRahul: There are no impulsive external forces in $y$-direction in both cases hence total momentum of system in $y$-direction can be treated as conserved in both cases.",
    options: [
      { text: "(A) Saurav is wrong and Rahul is correct", correct: false },
      { text: "(B) Saurav is correct and Rahul is wrong", correct: false },
      { text: "(C) Both are correct", correct: false },
      { text: "(D) Both are wrong", correct: true }
    ],
    answer: "(D) Both are wrong",
    fbd: {
      caption: "Case I (vertical face: N_ground non-impulsive) vs Case II (inclined: N_ground & f impulsive)",
      shapes: [
        { type: "ground", x1: 15, x2: 140, y: 150, label: "(I) Rough" },
        { type: "incline", points: "55,150 125,150 55,90", fill: "#e2e8f0" },
        { type: "circle", cx: 42, cy: 120, r: 9, fill: "#dbeafe", label: "m" },
        { type: "ground", x1: 160, x2: 285, y: 150, label: "(II) Rough" },
        { type: "incline", points: "190,150 260,150 260,90", fill: "#e2e8f0" },
        { type: "circle", cx: 215, cy: 112, r: 9, fill: "#dbeafe", label: "m" }
      ],
      vectors: [
        { kind: "impulse", x1: 55, y1: 120, x2: 85, y2: 120, label: "J_x" },
        { kind: "impulse", x1: 223, y1: 118, x2: 245, y2: 140, label: "J_incl" },
        { kind: "impulse", x1: 225, y1: 150, x2: 225, y2: 118, label: "N_imp", anchor: "end" },
        { kind: "fric", x1: 225, y1: 150, x2: 185, y2: 150, label: "f_imp", ly: 165, anchor: "end" }
      ]
    },
    forces: [
      { kind: "impulse", name: "$J_{\\text{contact}}$", desc: "Case I: horizontal only ($J_y=0$). Case II: has downward component on wedge." },
      { kind: "fric", name: "$f_{\\text{ground}}$", desc: "Case I: non-impulsive ($f\\Delta t\\to 0$). Case II: becomes impulsive ($\\mu N_{\\text{imp}}$)!" }
    ],
    ncert: "An external force is impulsive only if it spikes to $\\sim 1/\\Delta t$ during collision; normal reaction spikes only when an object is pushed into the surface.",
    xComp: "In Case I, impact on the vertical face has zero $y$-component, so ground $N$ and rough friction $f \\le \\mu N$ remain finite (non-impulsive) $\\implies p_x$ IS conserved in Case I! Hence Saurav is **wrong**.",
    yComp: "In Case II, the inclined face pushes the wedge downward, making ground normal $N_{\\text{imp}}$ impulsive in $+y$ (and friction impulsive in $x$). Thus $p_y$ is NOT conserved in Case II! Hence Rahul is **wrong**.",
    solve: "**Both Saurav and Rahul are wrong**. Correct option: **(D)**."
  },
  {
    id: "O-II-13",
    ex: "O-II",
    exLabel: "Exercise O-II",
    num: 13,
    topic: "D",
    qType: "Single Correct",
    question: "A force exerts an impulse $I$ on a particle changing its speed from $u$ to $2u$. The applied force and the initial velocity are oppositely directed along the same line. The work done by the force is:",
    options: [
      { text: "(A) $\\frac{3}{2}Iu$", correct: false },
      { text: "(B) $\\frac{1}{2}Iu$", correct: true },
      { text: "(C) $Iu$", correct: false },
      { text: "(D) $2Iu$", correct: false }
    ],
    answer: "(B) $\\frac{1}{2}Iu$",
    fbd: {
      caption: "Force opposite to +u reverses velocity to -2u",
      shapes: [
        { type: "circle", cx: 150, cy: 110, r: 16, label: "m" }
      ],
      vectors: [
        { kind: "vel", x1: 150, y1: 88, x2: 205, y2: 88, label: "v_i = +u" },
        { kind: "ext", x1: 134, y1: 110, x2: 75, y2: 110, label: "F (impulse I)", anchor: "end" },
        { kind: "vel", x1: 134, y1: 135, x2: 45, y2: 135, label: "v_f = -2u", anchor: "end" }
      ]
    },
    forces: [
      { kind: "ext", name: "$F$", desc: "External force opposing $+u$, imparting impulse $I = |m\\Delta v_x|$." }
    ],
    ncert: "Impulse gives $\\Delta p = m(v_f - v_i)$, while Work-Energy Theorem gives $W = \\Delta K$.",
    xComp: "Taking initial velocity as $+u$, opposing force accelerates particle to $v_f = -2u$:$$I = |m(-2u - u)| = 3mu \\implies mu = \\frac{I}{3}$$",
    yComp: "1D motion along $x$ ($v_y = 0$).",
    solve: "$$W = \\Delta K = \\frac{1}{2}m(2u)^2 - \\frac{1}{2}mu^2 = \\frac{3}{2}mu^2 = \\frac{3}{2}\\left(\\frac{I}{3}\\right)u = \\frac{1}{2}Iu$$Correct option: **(B)**."
  },
  {
    id: "O-II-14",
    ex: "O-II",
    exLabel: "Exercise O-II",
    num: 14,
    topic: "D",
    qType: "Single Correct",
    question: "The diagram shows the velocity–time graph for two masses $R$ and $S$ that collided elastically (R drops from $0.8\\text{ m/s}$ [misprinted $1.8$ in diagram] to $0.4\\text{ m/s}$; S rises from $0$ to $1.2\\text{ m/s}$ during $t=1\\text{ s}$ to $t=3\\text{ s}$). Which statements are true?\nI. $R$ and $S$ moved in the same direction after collision.\nII. Velocities of $R$ and $S$ were equal at mid-time of collision.\nIII. Mass of $R$ was greater than mass of $S$.",
    options: [
      { text: "(A) I only", correct: false },
      { text: "(B) II only", correct: false },
      { text: "(C) I and II only", correct: false },
      { text: "(D) I, II and III", correct: true }
    ],
    answer: "(D) I, II and III",
    fbd: {
      caption: "v–t graph of elastic collision (y-axis mid-tick is 0.8 m/s; '1.8' is print typo)",
      shapes: [
        { type: "line", x1: 55, y1: 155, x2: 265, y2: 155, color: "#334155", width: 1.5 },
        { type: "line", x1: 55, y1: 155, x2: 55, y2: 35, color: "#334155", width: 1.5 },
        { type: "line", x1: 55, y1: 95, x2: 105, y2: 95, color: "#1d4ed8", width: 2.2 },
        { type: "line", x1: 105, y1: 95, x2: 195, y2: 125, color: "#1d4ed8", width: 2.2 },
        { type: "line", x1: 195, y1: 125, x2: 255, y2: 125, color: "#1d4ed8", width: 2.2, label: "R (0.4)" },
        { type: "line", x1: 55, y1: 155, x2: 105, y2: 155, color: "#059669", width: 2.2 },
        { type: "line", x1: 105, y1: 155, x2: 195, y2: 65, color: "#059669", width: 2.2 },
        { type: "line", x1: 195, y1: 65, x2: 255, y2: 65, color: "#059669", width: 2.2, label: "S (1.2)" },
        { type: "text", x: 150, y: 172, text: "t = 2s (mid-time, v_R = v_S = 0.6)", bold: true }
      ],
      vectors: [],
      axes: false
    },
    forces: [
      { kind: "impulse", name: "$\\pm F(t)$", desc: "Equal and opposite contact forces during $t \\in [1, 3]\\text{ s}$." }
    ],
    ncert: "In an elastic collision, $v_{\\text{sep}} = v_{\\text{app}}$ and $m_R|\\Delta v_R| = m_S|\\Delta v_S|$.",
    xComp: "Note on PDF print typo: the $v$-axis lists $1.2$ above $1.8$ above $0.4$; for an elastic collision $v_{Ri}-v_{Si} = v_{Sf}-v_{Rf} = 1.2 - 0.4 = 0.8\\text{ m/s}$, so the middle value is $0.8\\text{ m/s}$ (not $1.8$).\n- I: Both $v_{Rf}=+0.4 > 0$ and $v_{Sf}=+1.2 > 0$ (same direction: **True**).\n- II: Lines intersect at $t=2\\text{ s}$ (mid-time, $v=0.6\\text{ m/s}$: **True**).\n- III: $m_R(0.8-0.4) = m_S(1.2-0) \\implies m_R = 3m_S > m_S$ (**True**).",
    yComp: "1D collision along $x$.",
    solve: "Statements **I, II and III** are all true. Correct option: **(D)**."
  },
  {
    id: "O-II-15",
    ex: "O-II",
    exLabel: "Exercise O-II",
    num: 15,
    topic: "D",
    qType: "Single Correct",
    question: "Two balls of masses $m_1$ and $m_2$ are placed one over the other (with a small gap) and dropped on to the ground. What is the ratio $m_1 / m_2$ for which the upper ball ultimately receives the largest possible fraction of the total energy? Take all collisions as elastic and neglect air resistance.",
    options: [
      { text: "(A) $1 : 1$", correct: false },
      { text: "(B) $1 : 2$", correct: false },
      { text: "(C) $1 : 3$", correct: true },
      { text: "(D) $1 : 4$", correct: false }
    ],
    answer: "(C) $1 : 3$",
    fbd: {
      caption: "m₂ bounces off floor (+v) and hits falling m₁ (-v) elastically",
      shapes: [
        { type: "ground", x1: 20, x2: 280, y: 160, label: "Elastic ground" },
        { type: "circle", cx: 150, cy: 76, r: 16, fill: "#dbeafe", label: "m₁" },
        { type: "circle", cx: 150, cy: 126, r: 22, fill: "#dcfce7", label: "m₂" }
      ],
      vectors: [
        { kind: "vel", x1: 112, y1: 60, x2: 112, y2: 96, label: "v↓ (m₁)", anchor: "end" },
        { kind: "vel", x1: 192, y1: 138, x2: 192, y2: 98, label: "v↑ (m₂)" },
        { kind: "impulse", x1: 150, y1: 102, x2: 150, y2: 65, label: "J_up" },
        { kind: "impulse", x1: 150, y1: 102, x2: 150, y2: 142, label: "J_down", lx: 120, anchor: "end" }
      ]
    },
    forces: [
      { kind: "impulse", name: "$J_{\\text{floor}}, \\pm J$", desc: "Floor bounces $m_2$ to $+v$; then internal elastic collision occurs between $m_1$ and $m_2$." }
    ],
    ncert: "Upper ball receives 100% of total energy when $m_2$ comes completely to rest ($v_2' = 0$) after colliding with $m_1$!",
    xComp: "Purely vertical ($v_x = 0$).",
    yComp: "Just before mutual impact, $u_1 = -v$ and $u_2 = +v$. Using elastic collision formula with $v_2' = 0$:$$v_2' = \\frac{(m_2 - m_1)u_2 + 2m_1 u_1}{m_1 + m_2} = \\frac{(m_2 - m_1)v + 2m_1(-v)}{m_1 + m_2} = 0$$",
    solve: "$$m_2 - 3m_1 = 0 \\implies \\frac{m_1}{m_2} = \\frac{1}{3}$$Correct option: **(C)**."
  },
  {
    id: "O-II-16",
    ex: "O-II",
    exLabel: "Exercise O-II",
    num: 16,
    topic: "D",
    qType: "Single Correct",
    question: "Block $A$ ($m$) is hanging from a vertical spring of spring constant $k$ and is at rest. Block $B$ ($m$) strikes block $A$ with velocity $v$ upwards and sticks to it. Then the value of $v$ for which the spring just attains natural length is:",
    options: [
      { text: "(A) $\\sqrt{\\frac{60mg^2}{k}}$", correct: false },
      { text: "(B) $\\sqrt{\\frac{6mg^2}{k}}$", correct: true },
      { text: "(C) $\\sqrt{\\frac{10mg^2}{k}}$", correct: false },
      { text: "(D) $\\sqrt{\\frac{mg^2}{k}}$", correct: false }
    ],
    answer: "(B) $\\sqrt{\\frac{6mg^2}{k}}$",
    fbd: {
      caption: "Block B(m, v↑) sticks to hanging A(m) at extension x₀ = mg/k",
      shapes: [
        { type: "ceiling", x1: 110, x2: 190, y: 22 },
        { type: "spring", x1: 150, y1: 22, x2: 150, y2: 96, label: "k" },
        { type: "block", x: 132, y: 96, w: 36, h: 24, fill: "#dbeafe", label: "A(m)" },
        { type: "block", x: 132, y: 138, w: 36, h: 22, fill: "#dcfce7", label: "B(m)" }
      ],
      vectors: [
        { kind: "vel", x1: 150, y1: 138, x2: 150, y2: 112, label: "v↑", lx: 176 },
        { kind: "spring", x1: 150, y1: 96, x2: 150, y2: 52, label: "kx₀=mg", anchor: "end" },
        { kind: "grav", x1: 132, y1: 115, x2: 132, y2: 152, label: "mg", anchor: "end" }
      ]
    },
    forces: [
      { kind: "spring", name: "$kx_0 = mg$", desc: "Non-impulsive spring force (constant during short impact)." },
      { kind: "grav", name: "$2mg$", desc: "Non-impulsive weight acting during upward travel of $x_0$." }
    ],
    ncert: "Step 1: Momentum conservation in $y$ during short sticking impact ($V = v/2$). Step 2: Energy conservation from impact position to natural length ($v_f = 0$).",
    xComp: "Purely vertical ($v_x = 0$).",
    yComp: "Initial equilibrium extension: $x_0 = \\frac{mg}{k}$.\nImpact: $mv = (m+m)V \\implies V = \\frac{v}{2}$.\nEnergy from impact ($y=0$, speed $V$) to natural length ($y=+x_0$, speed $0$):$$\\frac{1}{2}(2m)\\left(\\frac{v}{2}\\right)^2 + \\frac{1}{2}k x_0^2 = (2m)g x_0 + 0$$",
    solve: "$$\\frac{mv^2}{4} = 2mg\\left(\\frac{mg}{k}\\right) - \\frac{1}{2}k\\left(\\frac{mg}{k}\\right)^2 = \\frac{3 m^2 g^2}{2k} \\implies v = \\sqrt{\\frac{6mg^2}{k}}$$Correct option: **(B)**."
  },
  {
    id: "O-II-17",
    ex: "O-II",
    exLabel: "Exercise O-II",
    num: 17,
    topic: "D",
    qType: "Single Correct",
    question: "In a smooth stationary cart of length $d$, a small block is projected along its length with velocity $v$ towards front. Coefficient of restitution for each collision is $e$. The cart rests on a smooth ground and can move freely. The time taken by block to come to rest w.r.t. cart is:",
    options: [
      { text: "(A) $\\frac{ed}{(1-e)v}$", correct: false },
      { text: "(B) $\\frac{ed}{(1+e)v}$", correct: false },
      { text: "(C) $\\frac{d}{e}$", correct: false },
      { text: "(D) infinite", correct: true }
    ],
    answer: "(D) infinite",
    fbd: {
      caption: "Block bouncing back and forth inside smooth free cart (length d)",
      shapes: [
        { type: "ground", x1: 15, x2: 285, y: 155, label: "Smooth floor" },
        { type: "polygon", points: "55,95 55,142 235,142 235,95 225,95 225,132 65,132 65,95", fill: "#e2e8f0" },
        { type: "circle", cx: 61, cy: 148, r: 7, label: "" },
        { type: "circle", cx: 229, cy: 148, r: 7, label: "" },
        { type: "block", x: 92, y: 112, w: 28, h: 20, fill: "#dbeafe", label: "m" }
      ],
      vectors: [
        { kind: "vel", x1: 120, y1: 122, x2: 175, y2: 122, label: "v_rel(n)=eⁿv" },
        { kind: "impulse", x1: 225, y1: 122, x2: 190, y2: 122, label: "J_n", ly: 108 }
      ]
    },
    forces: [
      { kind: "impulse", name: "$\\pm J$", desc: "Internal wall collisions; zero external horizontal force ($\\sum F_{\\text{ext},x} = 0$)." }
    ],
    ncert: "Relative speed between block and cart decreases geometrically: $v_{\\text{rel},n} = e^n v$, while cart length $d$ stays constant.",
    xComp: "Time for $n$-th traversal of length $d$ is $t_n = \\frac{d}{e^n v}$:$$T = \\frac{d}{v}\\left(1 + \\frac{1}{e} + \\frac{1}{e^2} + \\dots\\right)$$",
    yComp: "Vertical weights balanced by normal reactions ($\\sum F_y = 0$).",
    solve: "Since $e < 1 \\implies \\frac{1}{e} > 1$, the geometric series $\\sum (1/e)^n$ **diverges to $\\infty$** (infinite time). Correct option: **(D)**."
  },
  {
    id: "O-II-18",
    ex: "O-II",
    exLabel: "Exercise O-II",
    num: 18,
    topic: "D",
    qType: "Single Correct",
    question: "A tennis ball bounces down a flight of stairs, striking each step in turn and rebounding to half of height of the step. The coefficient of restitution is:",
    options: [
      { text: "(A) $1/2$", correct: false },
      { text: "(B) $\\frac{1}{\\sqrt{3}}$", correct: true },
      { text: "(C) $\\left(\\frac{1}{\\sqrt{2}}\\right)^{1-2}$", correct: false },
      { text: "(D) $\\left(\\frac{1}{\\sqrt{2}}\\right)^{1-4}$", correct: false }
    ],
    answer: "(B) $\\frac{1}{\\sqrt{3}}$",
    fbd: {
      caption: "Ball bouncing down stairs of step height h, rising h/2 above each step",
      shapes: [
        { type: "polygon", points: "40,80 110,80 110,120 180,120 180,160 250,160 250,175 40,175", fill: "#e2e8f0" },
        { type: "path", d: "M 75,80 Q 108,38 142,120 Q 178,78 212,160", dashed: true, color: "#059669" },
        { type: "circle", cx: 142, cy: 114, r: 6, fill: "#dbeafe", label: "" }
      ],
      vectors: [
        { kind: "impulse", x1: 142, y1: 120, x2: 142, y2: 88, label: "J_y" },
        { kind: "grav", x1: 108, y1: 58, x2: 108, y2: 90, label: "mg" }
      ]
    },
    forces: [
      { kind: "grav", name: "$mg$", desc: "Gravity controls vertical fall and rise heights." },
      { kind: "impulse", name: "$J_y$", desc: "Vertical step impulse reduces $v_y \\to e v_y$." }
    ],
    ncert: "For steady bouncing on identical steps of height $h$, the ball rises $h/2$ above step $k$, then falls $(h/2 + h) = \\frac{3h}{2}$ to step $k+1$!",
    xComp: "Horizontal motion carries the ball from step to step ($v_x = \\text{const}$).",
    yComp: "Before hitting step $k+1$, fall height $H_{\\text{fall}} = \\frac{3h}{2}$, so $v_{\\text{in},y} = \\sqrt{2g(3h/2)}$. Rebound height $H_{\\text{reb}} = \\frac{h}{2}$, so $v_{\\text{out},y} = \\sqrt{2g(h/2)}$.",
    solve: "$$e = \\frac{v_{\\text{out},y}}{v_{\\text{in},y}} = \\sqrt{\\frac{h/2}{3h/2}} = \\frac{1}{\\sqrt{3}}$$Correct option: **(B)**."
  },
  {
    id: "O-II-19",
    ex: "O-II",
    exLabel: "Exercise O-II",
    num: 19,
    topic: "D",
    qType: "Single Correct",
    question: "From what minimum height $h$ must the system ($A$ of mass $m$, spring $k$, $B$ of mass $2m$ at height $h$ above ground) be released when spring is unstretched so that after perfectly inelastic collision ($e = 0$) of $B$ with ground, $B$ may be lifted off the ground?",
    options: [
      { text: "(A) $mg/(4k)$", correct: false },
      { text: "(B) $4mg/k$", correct: true },
      { text: "(C) $mg/(2k)$", correct: false },
      { text: "(D) none", correct: false }
    ],
    answer: "(B) $4mg/k$",
    fbd: {
      caption: "After B(2m) stops on ground (e=0), A(m) rebounds upward to stretch spring by 2mg/k",
      shapes: [
        { type: "ground", x1: 20, x2: 280, y: 162, label: "Inelastic ground (e=0)" },
        { type: "block", x: 132, y: 42, w: 36, h: 24, fill: "#dbeafe", label: "A(m)" },
        { type: "spring", x1: 150, y1: 66, x2: 150, y2: 118, label: "k" },
        { type: "block", x: 128, y: 118, w: 44, h: 26, fill: "#e2e8f0", label: "B(2m)" }
      ],
      vectors: [
        { kind: "grav", x1: 132, y1: 54, x2: 132, y2: 88, label: "mg", anchor: "end" },
        { kind: "grav", x1: 128, y1: 135, x2: 128, y2: 172, label: "2mg", anchor: "end" },
        { kind: "spring", x1: 150, y1: 118, x2: 150, y2: 88, label: "kx≥2mg" },
        { kind: "vel", x1: 178, y1: 54, x2: 178, y2: 90, label: "v=√(2gh)↓" }
      ]
    },
    forces: [
      { kind: "grav", name: "$mg, 2mg$", desc: "Weights of $A$ and $B$ along $-y$." },
      { kind: "spring", name: "$kx$", desc: "Spring tension lifts $B$ off ground when $kx \\ge 2mg$." }
    ],
    ncert: "During free fall of $h$, spring stays unstretched and $A$ reaches $v = \\sqrt{2gh}$ just as $B$ hits ground and stops ($e=0$). Then apply energy conservation on $A$ alone.",
    xComp: "Purely vertical ($v_x = 0$).",
    yComp: "To lift $B(2m)$, spring must extend upward by $x_1 = \\frac{2mg}{k}$. Taking natural length position of $A$ (after $B$ hits ground) as $y = 0$:$$\\frac{1}{2}m v^2 + 0 = m g x_1 + \\frac{1}{2}k x_1^2$$",
    solve: "$$mgh = mg\\left(\\frac{2mg}{k}\\right) + \\frac{1}{2}k\\left(\\frac{4m^2g^2}{k^2}\\right) = \\frac{4m^2g^2}{k} \\implies h = \\frac{4mg}{k}$$Correct option: **(B)**."
  },
  {
    id: "O-II-20",
    ex: "O-II",
    exLabel: "Exercise O-II",
    num: 20,
    topic: "D",
    qType: "Single Correct",
    question: "Two balls of same mass are dropped from the same height $h$, onto the floor. The first ball bounces to a height $h/4$ after the collision & the second ball to a height $h/16$. The impulses applied by the first & second ball on the floor are $I_1$ and $I_2$ respectively. Then:",
    options: [
      { text: "(A) $5I_1 = 6I_2$", correct: true },
      { text: "(B) $6I_1 = 5I_2$", correct: false },
      { text: "(C) $I_1 = 2I_2$", correct: false },
      { text: "(D) $2I_1 = I_2$", correct: false }
    ],
    answer: "(A) $5I_1 = 6I_2$",
    fbd: {
      caption: "Impulse I = m(v_in + v_out) for rebounds to h/4 and h/16",
      shapes: [
        { type: "ground", x1: 20, x2: 280, y: 155, label: "Floor" },
        { type: "circle", cx: 95, cy: 135, r: 16, fill: "#dbeafe", label: "Ball 1" },
        { type: "circle", cx: 205, cy: 135, r: 16, fill: "#dcfce7", label: "Ball 2" }
      ],
      vectors: [
        { kind: "impulse", x1: 95, y1: 155, x2: 95, y2: 75, label: "I₁=(3/2)mv" },
        { kind: "impulse", x1: 205, y1: 155, x2: 205, y2: 88, label: "I₂=(5/4)mv" }
      ]
    },
    forces: [
      { kind: "impulse", name: "$I_1, I_2$", desc: "Normal floor impulses along $y$." }
    ],
    ncert: "With $v = \\sqrt{2gh}$, rebound speeds are $v_1' = \\sqrt{2g(h/4)} = v/2$ and $v_2' = \\sqrt{2g(h/16)} = v/4$.",
    xComp: "No horizontal motion ($v_x = 0$).",
    yComp: "$$I_1 = m\\left(v + \\frac{v}{2}\\right) = \\frac{3}{2}mv, \\quad I_2 = m\\left(v + \\frac{v}{4}\\right) = \\frac{5}{4}mv$$",
    solve: "$$\\frac{I_1}{I_2} = \\frac{3/2}{5/4} = \\frac{6}{5} \\implies 5I_1 = 6I_2$$Correct option: **(A)**."
  },
  {
    id: "O-II-21",
    ex: "O-II",
    exLabel: "Exercise O-II",
    num: 21,
    topic: "D",
    qType: "Single Correct",
    question: "Two identical balls of radii $r$ are kept on a horizontal plane with their centers $d$ distance apart. A third ball, identical to previous ones, collides elastically with both the balls symmetrically. If the third ball comes to rest after the collision, $d$ should be:",
    options: [
      { text: "(A) $3r$", correct: false },
      { text: "(B) $2\\sqrt{2}r$", correct: true },
      { text: "(C) $(\\sqrt{2}+1)r$", correct: false },
      { text: "(D) $(\\sqrt{2}+2)r$", correct: false }
    ],
    answer: "(B) $2\\sqrt{2}r$",
    fbd: {
      caption: "Top view: symmetric 3-ball elastic collision (θ = 45°)",
      shapes: [
        { type: "circle", cx: 112, cy: 70, r: 24, fill: "#e2e8f0", label: "m" },
        { type: "circle", cx: 188, cy: 70, r: 24, fill: "#e2e8f0", label: "m" },
        { type: "circle", cx: 150, cy: 112, r: 24, fill: "#dbeafe", label: "m" },
        { type: "line", x1: 112, y1: 70, x2: 188, y2: 70, dashed: true, label: "d" }
      ],
      vectors: [
        { kind: "vel", x1: 150, y1: 175, x2: 150, y2: 138, label: "v (in)" },
        { kind: "impulse", x1: 150, y1: 112, x2: 112, y2: 70, label: "J (θ)" },
        { kind: "impulse", x1: 150, y1: 112, x2: 188, y2: 70, label: "J (θ)" }
      ]
    },
    forces: [
      { kind: "impulse", name: "$J$", desc: "Symmetric normal impulses along lines of centers at angle $\\theta$ where $\\sin\\theta = \\frac{d/2}{2r} = \\frac{d}{4r}$." }
    ],
    ncert: "Apply momentum conservation along incoming direction ($y$) and $e=1$ along each line of impact ($\\hat{n}$).",
    xComp: "By symmetry, target balls receive equal $x$-components $\\mp J\\sin\\theta$ ($\\Delta p_x = 0$).",
    yComp: "Since incoming ball stops: $mv = 2 J\\cos\\theta$. Target balls get speed $v' = J/m$. Along line of impact ($e=1$): $v\\cos\\theta - 0 = v' - 0 \\implies J = mv\\cos\\theta$.",
    solve: "$$mv = 2(mv\\cos\\theta)\\cos\\theta \\implies \\cos^2\\theta = \\frac{1}{2} \\implies \\theta = 45^\\circ$$Thus $\\sin 45^\\circ = \\frac{d}{4r} \\implies d = 4r\\frac{1}{\\sqrt{2}} = 2\\sqrt{2}r$. Correct option: **(B)**."
  },
  {
    id: "O-II-22",
    ex: "O-II",
    exLabel: "Exercise O-II",
    num: 22,
    topic: "D",
    qType: "Single Correct",
    question: "Particles $P$ ($20\\text{ g}$) and $Q$ ($40\\text{ g}$) are projected from $A$ and $B$ ($AB = 245\\text{ m}$) at $45^\\circ$ and $135^\\circ$ with initial speed $49\\text{ m/s}$. Both travel in the same vertical plane and collide. After collision $P$ retraces its path. The separation of $Q$ from its initial position when it hits the ground is:",
    options: [
      { text: "(A) $245\\text{ m}$", correct: false },
      { text: "(B) $\\frac{245}{3}\\text{ m}$", correct: false },
      { text: "(C) $\\frac{245}{2}\\text{ m}$", correct: true },
      { text: "(D) $\\frac{245}{\\sqrt{2}}\\text{ m}$", correct: false }
    ],
    answer: "(C) $\\frac{245}{2}\\text{ m}$",
    fbd: {
      caption: "Symmetric projectiles (R = 245 m) collide at midpoint peak",
      shapes: [
        { type: "ground", x1: 15, x2: 285, y: 156, label: "AB = 245 m" },
        { type: "path", d: "M 45,156 Q 95,40 150,40", dashed: true, color: "#1d4ed8" },
        { type: "path", d: "M 255,156 Q 205,40 150,40", dashed: true, color: "#059669" },
        { type: "circle", cx: 142, cy: 40, r: 8, fill: "#dbeafe", label: "P" },
        { type: "circle", cx: 158, cy: 40, r: 10, fill: "#dcfce7", label: "Q" }
      ],
      vectors: [
        { kind: "vel", x1: 45, y1: 156, x2: 75, y2: 118, label: "49(45°)" },
        { kind: "vel", x1: 255, y1: 156, x2: 225, y2: 118, label: "49(135°)", anchor: "end" },
        { kind: "grav", x1: 158, y1: 50, x2: 158, y2: 105, label: "Q drops straight" }
      ]
    },
    forces: [
      { kind: "grav", name: "$m_P g, m_Q g$", desc: "Gravity (non-impulsive during collision)." },
      { kind: "impulse", name: "$\\pm J_x$", desc: "Horizontal collision impulse at peak ($\\sum F_{\\text{ext},x} = 0$)." }
    ],
    ncert: "Compute free horizontal range ($R = \\frac{u^2\\sin 2\\theta}{g} = \\frac{49^2}{9.8} = 245\\text{ m}$). Since $AB = 245\\text{ m} = R$, they meet exactly at their highest point ($x = 245/2\\text{ m}$) where $v_y = 0$!",
    xComp: "At peak, $v_{Px} = +u_x, v_{Qx} = -u_x$. Since $P$ retraces its path, $v_{Px}' = -u_x$ (and $v_{Py}'=0$). By $p_x$ conservation:$$20(u_x) + 40(-u_x) = 20(-u_x) + 40 v_{Qx}' \\implies 40 v_{Qx}' = 0 \\implies v_{Qx}' = 0$$",
    yComp: "At peak $v_{Py} = v_{Qy} = 0$; $P$ retraces so $v_{Py}'=0 \\implies v_{Qy}'=0$. Thus $Q$ falls straight down!",
    solve: "$Q$ lands directly below the collision midpoint, at distance $\\frac{245}{2}\\text{ m}$ from $B$. Correct option: **(C)**."
  },
  {
    id: "O-II-23",
    ex: "O-II",
    exLabel: "Exercise O-II",
    num: 23,
    topic: "D",
    qType: "Single Correct",
    question: "A smooth sphere is moving on a horizontal surface with a velocity vector $(2\\hat{i} + 2\\hat{j})\\text{ m/s}$ immediately before it hits a vertical wall. The wall is parallel to vector $\\hat{j}$ and coefficient of restitution between sphere and wall is $e = 1/2$. The velocity of the sphere after it hits the wall is:",
    options: [
      { text: "(A) $\\hat{i} - \\hat{j}$", correct: false },
      { text: "(B) $-\\hat{i} + 2\\hat{j}$", correct: true },
      { text: "(C) $-\\hat{i} - \\hat{j}$", correct: false },
      { text: "(D) $2\\hat{i} - \\hat{j}$", correct: false }
    ],
    answer: "(B) $-\\hat{i} + 2\\hat{j}$",
    fbd: {
      caption: "Top view: smooth wall along +y (ĵ), normal along î",
      shapes: [
        { type: "wall", x: 185, y1: 35, y2: 165, side: "right" },
        { type: "circle", cx: 168, cy: 105, r: 16, fill: "#dbeafe", label: "m" }
      ],
      vectors: [
        { kind: "vel", x1: 95, y1: 155, x2: 155, y2: 112, label: "2î+2ĵ" },
        { kind: "vel", x1: 155, y1: 96, x2: 105, y2: 45, label: "-î+2ĵ" },
        { kind: "impulse", x1: 185, y1: 105, x2: 138, y2: 105, label: "J_x (normal)", anchor: "end" }
      ]
    },
    forces: [
      { kind: "impulse", name: "$J_x$", desc: "Smooth wall exerts normal impulse only perpendicular to $\\hat{j}$ (along $-\\hat{i}$)." }
    ],
    ncert: "Velocity parallel to smooth wall ($\\hat{j}$) stays unchanged; component normal to wall ($\\hat{i}$) reverses and scales by $e$.",
    xComp: "$$v_x' = -e v_x = -\\frac{1}{2}(2) = -1\\text{ m/s}$$",
    yComp: "Since wall is parallel to $\\hat{j}$ and smooth ($J_y = 0$):$$v_y' = v_y = +2\\text{ m/s}$$",
    solve: "$$\\vec{v}' = (-\\hat{i} + 2\\hat{j})\\text{ m/s}$$Correct option: **(B)**."
  },
  {
    id: "O-II-24",
    ex: "O-II",
    exLabel: "Exercise O-II",
    num: 24,
    topic: "D",
    qType: "Single Correct",
    question: "A board is moving with velocity $v$ on a rough horizontal plane. The upper surface of the board is smooth on which a ball falls vertically with velocity $v$ and rebounds with velocity $v/2$. The mass of the board is same as that of ball. After the collision, the board comes to rest. The coefficient of friction between the board and the ground can be:",
    options: [
      { text: "(A) $\\frac{1}{2}$", correct: false },
      { text: "(B) $\\frac{2}{3}$", correct: true },
      { text: "(C) $\\frac{1}{4}$", correct: false },
      { text: "(D) $\\frac{3}{5}$", correct: false }
    ],
    answer: "(B) $\\frac{2}{3}$",
    fbd: {
      caption: "Impulsive vertical normal creates impulsive ground friction on board",
      shapes: [
        { type: "ground", x1: 20, x2: 280, y: 155, label: "Rough floor (μ)" },
        { type: "block", x: 95, y: 128, w: 110, h: 27, fill: "#e2e8f0", label: "Board (m)" },
        { type: "circle", cx: 150, cy: 114, r: 13, fill: "#dbeafe", label: "Ball(m)" }
      ],
      vectors: [
        { kind: "vel", x1: 125, y1: 52, x2: 125, y2: 100, label: "v↓", anchor: "end" },
        { kind: "vel", x1: 175, y1: 100, x2: 175, y2: 65, label: "v/2↑" },
        { kind: "vel", x1: 95, y1: 141, x2: 45, y2: 141, label: "v (stops)", anchor: "end" },
        { kind: "impulse", x1: 150, y1: 128, x2: 150, y2: 168, label: "J_y=(3/2)mv" },
        { kind: "fric", x1: 195, y1: 155, x2: 255, y2: 155, label: "J_f = μJ_y" }
      ]
    },
    forces: [
      { kind: "impulse", name: "$J_y$", desc: "Vertical ball-board impulse $= m(v/2 - (-v)) = \\frac{3}{2}mv$ transmitted to ground normal ($N_{\\text{imp}}$)." },
      { kind: "fric", name: "$J_f = \\mu J_y$", desc: "Impulsive friction opposing board's motion to stop its $mv$ momentum." }
    ],
    ncert: "During short impact, floor normal impulse equals $J_y = \\int N\\,dt$, so friction impulse stopping the board is $J_f = \\mu J_y$ (or $\\le \\mu_{\\min} J_y$ with equality at threshold).",
    xComp: "Horizontal momentum change of board of mass $m$: $J_f = mv - 0 = mv$. Since $J_f = \\mu J_y$:$$\\mu\\left(\\frac{3}{2}mv\\right) = mv$$",
    yComp: "Ball impact changes $p_y$: $J_y = m\\left(\\frac{v}{2} - (-v)\\right) = \\frac{3}{2}mv$.",
    solve: "$$\\mu = \\frac{2}{3}$$Correct option: **(B)**."
  },
  {
    id: "O-II-25",
    ex: "O-II",
    exLabel: "Exercise O-II",
    num: 25,
    topic: "A",
    qType: "Multiple Correct",
    question: "The centre of mass of a system of particles is at the origin. Which of the following statements is **incorrect**?",
    options: [
      { text: "(A) The number of particles to the right of the origin is equal to the number of particles to the left", correct: true },
      { text: "(B) The total mass of the particles to the right of the origin is same as the total mass to the left of the origin", correct: true },
      { text: "(C) The number of particles on $X$-axis should be equal to the number of particles on $Y$-axis", correct: true },
      { text: "(D) If there is a particle on the positive $X$-axis, there must be at least one particle on the negative $X$-axis.", correct: true }
    ],
    answer: "(A), (B), (C), (D)",
    fbd: {
      caption: "Counterexample: 2kg at (1,0), 1kg at (-1,1), 1kg at (-1,-1) has COM=(0,0)",
      shapes: [
        { type: "circle", cx: 205, cy: 105, r: 15, label: "2kg (1,0)" },
        { type: "circle", cx: 105, cy: 55, r: 10, label: "1kg" },
        { type: "circle", cx: 105, cy: 155, r: 10, label: "1kg" },
        { type: "com", cx: 155, cy: 105, label: "COM (0,0)" }
      ],
      vectors: []
    },
    forces: [
      { kind: "grav", name: "$m_i g$", desc: "Position of COM depends on mass-weighted moments $\\sum m_i x_i = 0$ and $\\sum m_i y_i = 0$, not particle counts or equal half-masses." }
    ],
    ncert: "COM at origin requires ONLY $\\sum m_i x_i = 0$ and $\\sum m_i y_i = 0$.",
    xComp: "Counterexample: $4\\text{ kg}$ at $(1,0)$ and $1\\text{ kg}$ at $(-4,0)$ has $x_{\\text{com}}=0$, disproving (A) and (B) (different counts and different masses!). Also $2\\text{ kg}$ at $(1,0)$ plus $1\\text{ kg}$ at $(-1,1)$ and $1\\text{ kg}$ at $(-1,-1)$ has COM at $(0,0)$ with NO particle on negative $x$-axis, disproving (D)!",
    yComp: "Counterexample $4\\text{ kg}$ at $(1,0)$ and $1\\text{ kg}$ at $(-4,0)$ has 2 particles on $X$-axis and 0 on $Y$-axis, disproving (C).",
    solve: "All four statements **(A), (B), (C), (D)** are **incorrect**. Correct choices: **(A, B, C, D)**."
  },
  {
    id: "O-II-26",
    ex: "O-II",
    exLabel: "Exercise O-II",
    num: 26,
    topic: "A",
    qType: "Multiple Correct",
    question: "Assuming potential energy $U$ at ground level to be zero, four solids of the same material (same density $\\rho$) and characteristic dimension $D$ stand on ground: $P$ = Solid sphere (diameter $D$), $Q$ = Solid cube (side $D$), $R$ = Solid cone (base diameter $D$, height $D$), $S$ = Solid cylinder (base diameter $D$, height $D$). Compare $U = M g y_{\\text{com}}$:",
    options: [
      { text: "(A) $U_S > U_P$", correct: true },
      { text: "(B) $U_Q > U_S$", correct: true },
      { text: "(C) $U_P > U_Q$", correct: false },
      { text: "(D) $U_S > U_R$", correct: true }
    ],
    answer: "(A), (B), (D)",
    fbd: {
      caption: "Same material ρ & height D: U = ρ V g y_cm",
      shapes: [
        { type: "ground", x1: 15, x2: 285, y: 155, label: "U = 0 reference" },
        { type: "circle", cx: 52, cy: 130, r: 25, label: "P" },
        { type: "block", x: 92, y: 105, w: 50, h: 50, label: "Q" },
        { type: "polygon", points: "155,155 205,155 180,105", fill: "#dbeafe", label: "R" },
        { type: "block", x: 222, y: 105, w: 50, h: 50, fill: "#dcfce7", label: "S" }
      ],
      vectors: [
        { kind: "grav", x1: 52, y1: 130, x2: 52, y2: 170, label: "y=D/2" },
        { kind: "grav", x1: 180, y1: 142, x2: 180, y2: 172, label: "y=D/4" }
      ]
    },
    forces: [
      { kind: "grav", name: "$Mg$", desc: "Mass $M = \\rho V$ differs for each shape!" }
    ],
    ncert: "Gravitational PE of an extended uniform solid is $U = M g y_{\\text{com}} = \\rho V g y_{\\text{com}}$.",
    xComp: "Horizontal symmetry centers each body over its base.",
    yComp: "Let $c = \\rho g D^4$:\n- Sphere $P$: $V = \\frac{\\pi}{6}D^3,\\; y_{\\text{cm}} = \\frac{D}{2} \\implies U_P = \\frac{\\pi}{12}c \\approx 0.262c$\n- Cube $Q$: $V = D^3,\\; y_{\\text{cm}} = \\frac{D}{2} \\implies U_Q = 0.500c$\n- Cone $R$: $V = \\frac{\\pi}{12}D^3,\\; y_{\\text{cm}} = \\frac{D}{4} \\implies U_R = \\frac{\\pi}{48}c \\approx 0.065c$\n- Cylinder $S$: $V = \\frac{\\pi}{4}D^3,\\; y_{\\text{cm}} = \\frac{D}{2} \\implies U_S = \\frac{\\pi}{8}c \\approx 0.393c$",
    solve: "Order: $U_Q > U_S > U_P > U_R$. Hence **(A), (B), (D)** are correct."
  },
  {
    id: "O-II-27",
    ex: "O-II",
    exLabel: "Exercise O-II",
    num: 27,
    topic: "B",
    qType: "Multiple Correct",
    question: "A man of mass $80\\text{ kg}$ stands on a plank of mass $40\\text{ kg}$. The plank is lying on a smooth horizontal floor. Initially both are at rest. The man starts walking on the plank towards north and stops after moving a distance of $6\\text{ m}$ on the plank. Then:",
    options: [
      { text: "(A) The centre of mass of plank-man system remains stationary.", correct: true },
      { text: "(B) The plank will slide to the north by a distance $4\\text{ m}$", correct: false },
      { text: "(C) The plank will slide to the south by a distance $4\\text{ m}$", correct: true },
      { text: "(D) The plank will slide to the south by a distance $12\\text{ m}$", correct: false }
    ],
    answer: "(A), (C)",
    fbd: {
      caption: "Man (80 kg) walks 6 m North on plank (40 kg) over smooth floor",
      shapes: [
        { type: "ground", x1: 15, x2: 285, y: 152, label: "Smooth floor (μ=0)" },
        { type: "block", x: 65, y: 130, w: 170, h: 22, fill: "#e2e8f0", label: "Plank (40kg)" },
        { type: "block", x: 115, y: 90, w: 28, h: 40, fill: "#dbeafe", label: "80kg" }
      ],
      vectors: [
        { kind: "fric", x1: 129, y1: 130, x2: 172, y2: 130, label: "f_man (N)", ly: 118 },
        { kind: "fric", x1: 129, y1: 138, x2: 86, y2: 138, label: "f_plank (S)", ly: 149, anchor: "end" },
        { kind: "grav", x1: 150, y1: 152, x2: 150, y2: 184, label: "120g" },
        { kind: "norm", x1: 150, y1: 130, x2: 150, y2: 65, label: "N_floor" }
      ]
    },
    forces: [
      { kind: "fric", name: "$f_{\\text{man/plank}}$", desc: "Internal friction pair; zero external horizontal force ($\\sum F_{\\text{ext},x} = 0$)." },
      { kind: "norm", name: "$N_{\\text{floor}}, 120g$", desc: "Balanced along vertical $y$." }
    ],
    ncert: "With zero external horizontal force and zero initial velocity, COM remains stationary (A). Use $m_m\\Delta x_m + M_p\\Delta x_p = 0$.",
    xComp: "Take North as $+x$. Let plank slide South ($-x$) by $d$: $\\Delta x_p = -d$, $\\Delta x_m = 6 - d$:$$80(6 - d) + 40(-d) = 0 \\implies 480 = 120d \\implies d = 4\\text{ m (South)}$$",
    yComp: "Vertical forces cancel ($\\sum F_y = 0$).",
    solve: "COM remains stationary **(A)** and plank slides South by $4\\text{ m}$ **(C)**. Correct options: **(A, C)**."
  },
  {
    id: "O-II-28",
    ex: "O-II",
    exLabel: "Exercise O-II",
    num: 28,
    topic: "B",
    qType: "Multiple Correct",
    question: "For a two-body system in absence of external forces, the kinetic energy as measured from ground frame is $K_0$ and from centre of mass frame is $K_{\\text{cm}}$. Choose the CORRECT statement(s):",
    options: [
      { text: "(A) The kinetic energy as measured from center of mass frame is least", correct: true },
      { text: "(B) Only the portion of energy $K_{\\text{cm}}$ can be transformed from one form to another due to internal changes in the system.", correct: true },
      { text: "(C) The system always retains at least $K_0 - K_{\\text{cm}}$ amount of kinetic energy as measured from ground frame irrespective of any kind of internal changes in the system.", correct: true },
      { text: "(D) The system always retains at least $K_{\\text{cm}}$ amount of kinetic energy as measured from ground frame irrespective of any kind of internal changes in the system.", correct: false }
    ],
    answer: "(A), (B), (C)",
    fbd: {
      caption: "K_ground = K_cm + ½ M v_cm² (K_0 − K_cm = ½ M v_cm² = invariant)",
      shapes: [
        { type: "circle", cx: 100, cy: 105, r: 14, label: "m₁" },
        { type: "circle", cx: 200, cy: 105, r: 16, label: "m₂" },
        { type: "com", cx: 155, cy: 105, label: "COM (v_cm)" }
      ],
      vectors: [
        { kind: "vel", x1: 155, y1: 105, x2: 225, y2: 65, label: "v_cm = const" }
      ]
    },
    forces: [
      { kind: "ext", name: "$\\vec{F}_{\\text{ext}} = 0$", desc: "Zero external force guarantees $\\vec{v}_{\\text{cm}} = \\text{constant}$." }
    ],
    ncert: "By König's theorem, in any frame moving at $\\vec{u}$, $K_{\\text{frame}} = K_{\\text{cm}} + \\frac{1}{2}M|\\vec{v}_{\\text{cm}} - \\vec{u}|^2$, minimized when $\\vec{u} = \\vec{v}_{\\text{cm}}$.",
    xComp: "Since $\\vec{F}_{\\text{ext}} = 0$, $v_{\\text{cm},x}$ and $v_{\\text{cm},y}$ are constant, so $\\frac{1}{2}M v_{\\text{cm}}^2 = K_0 - K_{\\text{cm}}$ is fixed regardless of internal collisions/springs.",
    yComp: "Only $K_{\\text{cm}}$ can drop to $0$ (if particles stick together), leaving $\\frac{1}{2}Mv_{\\text{cm}}^2 = K_0 - K_{\\text{cm}}$ intact.",
    solve: "Statements **(A), (B), (C)** are true; (D) is false (if $v_{\\text{cm}}=0$ and particles stick, ground KE becomes $0 < K_{\\text{cm}}$). Correct options: **(A, B, C)**."
  },
  {
    id: "O-II-29",
    ex: "O-II",
    exLabel: "Exercise O-II",
    num: 29,
    topic: "B",
    qType: "Multiple Correct",
    question: "$X$ and $Y$ components of acceleration of C.M. of block $m_1$ on smooth horizontal table connected by pulley string to hanging block $m_2$ are:",
    options: [
      { text: "(A) $(a_{\\text{CM}})_X = \\frac{m_1 m_2 g}{m_1 + m_2}$", correct: false },
      { text: "(B) $(a_{\\text{CM}})_X = \\frac{m_1 m_2 g}{(m_1 + m_2)^2}$", correct: true },
      { text: "(C) $(a_{\\text{CM}})_Y = \\left(\\frac{m_2}{m_1 + m_2}\\right)^2 g$", correct: true },
      { text: "(D) $(a_{\\text{CM}})_Y = \\left(\\frac{m_2}{m_1 + m_2}\\right) g$", correct: false }
    ],
    answer: "(B), (C)",
    fbd: {
      caption: "m₁ on smooth table connected to hanging m₂ via pulley",
      shapes: [
        { type: "block", x: 40, y: 80, w: 155, h: 90, fill: "#f1f5f9", label: "Smooth table" },
        { type: "pulley", cx: 205, cy: 76, r: 12 },
        { type: "block", x: 80, y: 50, w: 38, h: 30, fill: "#dbeafe", label: "m₁" },
        { type: "string", x1: 118, y1: 64, x2: 205, y2: 64 },
        { type: "string", x1: 217, y1: 76, x2: 217, y2: 124 },
        { type: "block", x: 204, y: 124, w: 26, h: 28, fill: "#dcfce7", label: "m₂" }
      ],
      vectors: [
        { kind: "tens", x1: 118, y1: 64, x2: 152, y2: 64, label: "T" },
        { kind: "tens", x1: 217, y1: 124, x2: 217, y2: 96, label: "T" },
        { kind: "grav", x1: 99, y1: 80, x2: 99, y2: 115, label: "m₁g" },
        { kind: "norm", x1: 99, y1: 50, x2: 99, y2: 18, label: "N" },
        { kind: "grav", x1: 217, y1: 152, x2: 217, y2: 185, label: "m₂g" },
        { kind: "acc", x1: 80, y1: 42, x2: 118, y2: 42, label: "a→" },
        { kind: "acc", x1: 240, y1: 125, x2: 240, y2: 158, label: "a↓" }
      ]
    },
    forces: [
      { kind: "grav", name: "$m_1 g, m_2 g$", desc: "Weights downward." },
      { kind: "norm", name: "$N = m_1 g$", desc: "Table normal balances $m_1 g$." },
      { kind: "tens", name: "$T$", desc: "Tension accelerates $m_1$ in $+x$ and opposes $m_2 g$ in $y$." }
    ],
    ncert: "Common acceleration magnitude $a = \\frac{m_2 g}{m_1 + m_2}$. Compute $a_{\\text{CM},X}$ and $a_{\\text{CM},Y}$ separately.",
    xComp: "$a_{1x} = a$, $a_{2x} = 0 \\implies (a_{\\text{CM}})_X = \\frac{m_1 a + m_2(0)}{m_1 + m_2} = \\frac{m_1 m_2 g}{(m_1 + m_2)^2}$ **(B)**.",
    yComp: "$a_{1y} = 0$, $|a_{2y}| = a \\implies (a_{\\text{CM}})_Y = \\frac{m_1(0) + m_2 a}{m_1 + m_2} = \\left(\\frac{m_2}{m_1 + m_2}\\right)^2 g$ **(C)**.",
    solve: "Correct options: **(B, C)**."
  },
  {
    id: "O-II-30",
    ex: "O-II",
    exLabel: "Exercise O-II",
    num: 30,
    topic: "B",
    qType: "Multiple Correct",
    question: "Two charges moving under their own mutual attraction separated by a large distance initially. Then choose the correct statement(s):",
    options: [
      { text: "(A) If both are free, mechanical energy is conserved.", correct: true },
      { text: "(B) If one is fixed and other is free, mechanical energy is conserved.", correct: true },
      { text: "(C) If one is fixed and other is free, momentum is conserved.", correct: false },
      { text: "(D) If both are free, momentum is conserved.", correct: true }
    ],
    answer: "(A), (B), (D)",
    fbd: {
      caption: "Two charges: free-free (F_ext=0) vs one-fixed (F_clamp≠0)",
      shapes: [
        { type: "circle", cx: 85, cy: 105, r: 14, label: "+q₁" },
        { type: "circle", cx: 215, cy: 105, r: 14, label: "-q₂" }
      ],
      vectors: [
        { kind: "ext", x1: 99, y1: 105, x2: 142, y2: 105, label: "F_e" },
        { kind: "ext", x1: 201, y1: 105, x2: 158, y2: 105, label: "-F_e" },
        { kind: "norm", x1: 85, y1: 105, x2: 40, y2: 105, label: "F_clamp (if fixed)", anchor: "end" }
      ]
    },
    forces: [
      { kind: "ext", name: "$\\pm F_e$", desc: "Conservative electrostatic attraction." },
      { kind: "norm", name: "$F_{\\text{clamp}}$", desc: "External constraint force (zero displacement $\\Rightarrow W=0$, non-zero impulse $\\Rightarrow \\Delta p \\neq 0$)." }
    ],
    ncert: "Conservative internal forces conserve mechanical energy even if one charge is fixed (work by clamp $= 0$). Momentum is conserved ONLY when no external constraint force acts.",
    xComp: "If one is fixed, external clamp force $-F_e$ acts along $x$, so $P_x$ is NOT conserved ((C) false).",
    yComp: "When both are free, $\\sum \\vec{F}_{\\text{ext}} = 0$, so both $\\vec{P}$ **(D)** and $E$ **(A)** are conserved.",
    solve: "Correct options: **(A, B, D)**."
  },
  {
    id: "O-II-31",
    ex: "O-II",
    exLabel: "Exercise O-II",
    num: 31,
    topic: "B",
    qType: "Multiple Correct",
    question: "Figure shows a smooth curved wedge $M$ on a smooth horizontal floor on which a small block $m$ is released from rest. Mark the correct statement(s) regarding motion of block on wedge till block attains maximum height on wedge:",
    options: [
      { text: "(A) Acceleration of centre of mass of system is initially vertically down then vertically up.", correct: false },
      { text: "(B) Initially centre of mass moves down and then up.", correct: true },
      { text: "(C) At the maximum height block and wedge move with common velocity.", correct: true },
      { text: "(D) Centre of mass of wedge moves towards left then right", correct: false }
    ],
    answer: "(B), (C)",
    fbd: {
      caption: "Block m slides down & up smooth bowl wedge M on smooth floor",
      shapes: [
        { type: "ground", x1: 15, x2: 285, y: 158, label: "Smooth floor" },
        { type: "path", d: "M 75,75 L 75,158 L 225,158 L 225,75 Q 150,160 75,75 Z", fill: "#e2e8f0" },
        { type: "circle", cx: 92, cy: 96, r: 8, fill: "#dbeafe", label: "m" },
        { type: "com", cx: 145, cy: 132, label: "COM" }
      ],
      vectors: [
        { kind: "grav", x1: 150, y1: 132, x2: 150, y2: 175, label: "(M+m)g" },
        { kind: "norm", x1: 120, y1: 158, x2: 120, y2: 185, label: "N_floor", ly: 186 }
      ]
    },
    forces: [
      { kind: "grav", name: "$(M+m)g$", desc: "Downward weight." },
      { kind: "norm", name: "$N_{\\text{floor}}$", desc: "Purely vertical normal force ($\\sum F_{\\text{ext},x} = 0$)." }
    ],
    ncert: "Because $\\sum F_{\\text{ext},x} = 0$ and initial $v=0$, $v_{\\text{com},x} = 0$ always. At max height, $v_{\\text{rel}} = 0$ so both share common velocity ($0$).",
    xComp: "Wedge starts at rest, moves LEFT while $m$ goes to bottom, then decelerates to rest (never moves right before max height; (D) false). At max height both have common velocity $0$ **(C)**.",
    yComp: "Block (and thus COM) moves down to the bottom and then rises up **(B)**. Acceleration $a_{\\text{com},y}$ is down at start, up at bottom, and down again near top of the right side (so (A) is false!).",
    solve: "Correct options: **(B, C)**."
  },
  {
    id: "O-II-32",
    ex: "O-II",
    exLabel: "Exercise O-II",
    num: 32,
    topic: "C",
    qType: "Multiple Correct",
    question: "Two blocks $A$ and $B$ are joined together with a compressed spring on a smooth floor. When released, the two blocks appear to be moving with unequal speeds ($10\\text{ m/s}$ left, $15\\text{ m/s}$ right). Select **incorrect** statement(s):",
    options: [
      { text: "(A) The centre of mass of the system will remain stationary.", correct: false },
      { text: "(B) Mass of block $A$ is equal to mass of block $B$.", correct: true },
      { text: "(C) The centre of mass of the system will move towards right.", correct: true },
      { text: "(D) It is an impossible physical situation.", correct: true }
    ],
    answer: "(B), (C), (D)",
    fbd: {
      caption: "Unequal speeds 10 m/s (A) and 15 m/s (B) ⇒ m_A ≠ m_B, COM stays at rest",
      shapes: [
        { type: "ground", x1: 15, x2: 285, y: 152, label: "Smooth horizontal floor" },
        { type: "block", x: 70, y: 112, w: 46, h: 40, fill: "#dbeafe", label: "A" },
        { type: "spring", x1: 116, y1: 132, x2: 184, y2: 132, label: "K=500" },
        { type: "block", x: 184, y: 112, w: 40, h: 40, fill: "#dcfce7", label: "B" }
      ],
      vectors: [
        { kind: "vel", x1: 70, y1: 102, x2: 28, y2: 102, label: "10 m/s", anchor: "end" },
        { kind: "vel", x1: 224, y1: 102, x2: 274, y2: 102, label: "15 m/s" }
      ]
    },
    forces: [
      { kind: "spring", name: "$kx$", desc: "Purely internal force; $\\sum F_{\\text{ext},x} = 0$." }
    ],
    ncert: "Starting from rest with $\\sum F_{\\text{ext},x} = 0$, COM MUST remain stationary: $m_A v_A = m_B v_B$.",
    xComp: "$$m_A(10) = m_B(15) \\implies \\frac{m_A}{m_B} = \\frac{3}{2} \\neq 1$$",
    yComp: "Vertical weights balanced by normal forces.",
    solve: "Statement (A) is **true**. Therefore **(B), (C), (D)** are all **incorrect** statements. Correct choices: **(B, C, D)**."
  },
  {
    id: "O-II-33",
    ex: "O-II",
    exLabel: "Exercise O-II",
    num: 33,
    topic: "C",
    qType: "Multiple Correct",
    question: "Horizontal surface is smooth, but friction is present between block $m$ and wedge $m$. Block is given velocity $v_0$ at $t = 0$. After achieving height $h$ on wedge, block comes to rest with respect to wedge at $t = t_0$. Then from $t = 0$ to $t = t_0$:",
    options: [
      { text: "(A) Work done by friction on the block is negative", correct: true },
      { text: "(B) Work done by friction on the wedge is negative", correct: false },
      { text: "(C) Work done by block on the wedge is positive", correct: true },
      { text: "(D) Work done by wedge on the block is positive", correct: false }
    ],
    answer: "(A), (C)",
    fbd: {
      caption: "Block slides up rough wedge; wedge accelerates right",
      shapes: [
        { type: "ground", x1: 15, x2: 285, y: 158, label: "Smooth floor" },
        { type: "incline", points: "110,158 230,158 230,78", fill: "#e2e8f0", label: "m" },
        { type: "block", x: 162, y: 100, w: 22, h: 16, rotate: -34, fill: "#dbeafe", label: "m" }
      ],
      vectors: [
        { kind: "fric", x1: 173, y1: 108, x2: 145, y2: 127, label: "f_on block", anchor: "end" },
        { kind: "norm", x1: 173, y1: 108, x2: 152, y2: 80, label: "N" },
        { kind: "vel", x1: 230, y1: 140, x2: 274, y2: 140, label: "v_wedge" }
      ]
    },
    forces: [
      { kind: "fric", name: "$f$", desc: "On block: down-left along incline (opposes both $+x$ and $+y$ motion of block). On wedge: up-right along incline." },
      { kind: "norm", name: "$N$", desc: "Pushes wedge right ($+x$), doing positive work on wedge." }
    ],
    ncert: "By Work-Energy Theorem: $W_{\\text{net}} = \\Delta K$. Wedge starts at rest and gains speed $v_0/2$ horizontally.",
    xComp: "Wedge only moves right ($+x$). Both normal reaction and friction from block on wedge push wedge rightwards $\\implies W_{\\text{block}\\to\\text{wedge}} = \\Delta K_{\\text{wedge}} > 0$ **(C)**! And friction on wedge has $+x$ component, so $W_{f\\text{ on wedge}} > 0$ ((B) false).",
    yComp: "Block moves right ($+x$) and up ($+y$), while friction on block points down-left ($-x, -y$), so $W_{f\\text{ on block}} < 0$ **(A)**. Since block loses KE and gains less PE than KE lost (heat + wedge KE), $W_{\\text{wedge}\\to\\text{block}} < 0$ ((D) false).",
    solve: "Correct options: **(A, C)**."
  },
  {
    id: "O-II-34",
    ex: "O-II",
    exLabel: "Exercise O-II",
    num: 34,
    topic: "C",
    qType: "Multiple Correct",
    question: "A blast breaks a body initially at rest of mass $0.5\\text{ kg}$ into three pieces: two smaller pieces of equal mass ($m$) and the third double the mass ($2m$) of either small piece. After the blast the two smaller masses move at right angles to one another with equal speed $v$. Find true statements:",
    options: [
      { text: "(A) All the three pieces share the energy of blast equally", correct: true },
      { text: "(B) The speed of bigger mass is $\\sqrt{2}$ times the speed of either of the smaller mass", correct: false },
      { text: "(C) The direction of motion of bigger mass makes an angle of $135^\\circ$ with the direction of smaller pieces", correct: true },
      { text: "(D) The bigger piece carries double the energy of either piece.", correct: false }
    ],
    answer: "(A), (C)",
    fbd: {
      caption: "Explosion into m(+x), m(+y), and 2m (at 135° from both)",
      shapes: [
        { type: "circle", cx: 150, cy: 105, r: 9, fill: "#fef3c7", label: "" },
        { type: "com", cx: 150, cy: 105, label: "COM(0)" }
      ],
      vectors: [
        { kind: "vel", x1: 150, y1: 105, x2: 220, y2: 105, label: "m: v (+x)" },
        { kind: "vel", x1: 150, y1: 105, x2: 150, y2: 38, label: "m: v (+y)" },
        { kind: "vel", x1: 150, y1: 105, x2: 96, y2: 159, label: "2m: v/√2 (135°)", anchor: "end" }
      ]
    },
    forces: [
      { kind: "impulse", name: "$J_{\\text{blast}}$", desc: "Internal explosion forces ($\\sum \\vec{P} = 0$)." }
    ],
    ncert: "Conserve momentum along $x$ and $y$ independently.",
    xComp: "$0 = mv + 2m v_{3x} \\implies v_{3x} = -v/2$.",
    yComp: "$0 = mv + 2m v_{3y} \\implies v_{3y} = -v/2$. Thus $v_3 = \\frac{v}{\\sqrt{2}}$ at $135^\\circ$ from $+x$ and $+y$ **(C)**.",
    solve: "Kinetic energies: $K_1 = K_2 = \\frac{1}{2}mv^2$, and $K_3 = \\frac{1}{2}(2m)\\left(\\frac{v}{\\sqrt{2}}\\right)^2 = \\frac{1}{2}mv^2$! All three carry equal energy **(A)**. Correct options: **(A, C)**."
  },
  {
    id: "O-II-35",
    ex: "O-II",
    exLabel: "Exercise O-II",
    num: 35,
    topic: "C",
    qType: "Multiple Correct",
    question: "Block of mass $m$ is projected with velocity $v_0$ towards a smooth wedge $M$ on a smooth floor. Block does not have sufficient energy to overcome wedge. Mark the correct option(s):",
    options: [
      { text: "(A) when block is at the maximum height on wedge, block and wedge have velocity equal to velocity of centre of mass of block wedge system", correct: true },
      { text: "(B) wedge acquires maximum speed with respect to ground when block returns to lowest point on wedge.", correct: true },
      { text: "(C) momentum of wedge and block is conserved at all times", correct: false },
      { text: "(D) centre of mass of wedge and block remains stationary", correct: false }
    ],
    answer: "(A), (B)",
    fbd: {
      caption: "Block m climbs and slides back down smooth movable wedge M",
      shapes: [
        { type: "ground", x1: 15, x2: 285, y: 155, label: "Smooth floor" },
        { type: "path", d: "M 130,155 L 220,155 L 220,82 Q 195,142 130,155 Z", fill: "#e2e8f0" },
        { type: "block", x: 65, y: 132, w: 26, h: 23, fill: "#dbeafe", label: "m" }
      ],
      vectors: [
        { kind: "vel", x1: 91, y1: 142, x2: 125, y2: 142, label: "v₀" },
        { kind: "grav", x1: 78, y1: 155, x2: 78, y2: 185, label: "mg" },
        { kind: "norm", x1: 185, y1: 155, x2: 185, y2: 185, label: "N_floor", ly: 186 }
      ]
    },
    forces: [
      { kind: "norm", name: "$N_{\\text{floor}}, (M+m)g$", desc: "Net vertical force $N_{\\text{floor}} - (M+m)g \\neq 0$ while block climbs/descends ($p_y$ NOT conserved)." }
    ],
    ncert: "$p_x$ is conserved ($v_{\\text{cm},x} = \\frac{mv_0}{m+M} \\neq 0$), whereas $p_y$ is NOT conserved ((C) false) and COM moves right ((D) false).",
    xComp: "At maximum height on wedge, $v_{\\text{rel}} = 0$, so both move at $v_{\\text{cm},x}$ **(A)**. While block is on wedge, normal pushes wedge right continuously; wedge speed maximizes when block returns to floor **(B)** (just like elastic collision!).",
    yComp: "Block decelerates vertically while rising, changing $p_y$.",
    solve: "Correct options: **(A, B)**."
  },
  {
    id: "O-II-36",
    ex: "O-II",
    exLabel: "Exercise O-II",
    num: 36,
    topic: "D",
    qType: "Multiple Correct",
    question: "In head-on elastic collision of two bodies of equal masses:",
    options: [
      { text: "(A) the velocities are interchanged", correct: true },
      { text: "(B) the speeds are interchanged", correct: true },
      { text: "(C) the momenta are interchanged", correct: true },
      { text: "(D) the faster body slows down and the slower body speeds up.", correct: true }
    ],
    answer: "(A), (B), (C), (D)",
    fbd: {
      caption: "Head-on elastic collision of equal masses (m₁ = m₂ = m)",
      shapes: [
        { type: "circle", cx: 85, cy: 108, r: 16, label: "m" },
        { type: "circle", cx: 205, cy: 108, r: 16, label: "m" }
      ],
      vectors: [
        { kind: "vel", x1: 60, y1: 72, x2: 118, y2: 72, label: "u₁ → u₂" },
        { kind: "vel", x1: 190, y1: 72, x2: 245, y2: 72, label: "u₂ → u₁" }
      ]
    },
    forces: [
      { kind: "impulse", name: "$\\pm J$", desc: "Internal elastic impulse exchanges velocities." }
    ],
    ncert: "With $m_1=m_2$ and $e=1$: $v_1 = u_2$ and $v_2 = u_1$.",
    xComp: "Momentum $v_1+v_2 = u_1+u_2$ and restitution $v_2-v_1 = u_1-u_2 \\implies v_1=u_2, v_2=u_1$. Note: for a collision to occur, the body behind is faster and slows down while the body ahead is slower and speeds up (for standard same-direction catch-up; note ALLEN marks all A,B,C,D).",
    yComp: "1D along $x$.",
    solve: "Velocities **(A)**, speeds **(B)**, and momenta **(C)** are interchanged, and faster slows / slower speeds up **(D)**. Correct options: **(A, B, C, D)**."
  },
  {
    id: "O-II-37",
    ex: "O-II",
    exLabel: "Exercise O-II",
    num: 37,
    topic: "D",
    qType: "Multiple Correct",
    question: "A particle moving with kinetic energy $= 3\\text{ J}$ makes an elastic head-on collision with a stationary particle which has twice its mass. During the impact:",
    options: [
      { text: "(A) The minimum kinetic energy of the system is $1\\text{ J}$.", correct: true },
      { text: "(B) The maximum elastic potential energy of the system is $2\\text{ J}$.", correct: true },
      { text: "(C) Momentum and total kinetic energy of the system are conserved at every instant.", correct: false },
      { text: "(D) The ratio of kinetic energy to potential energy of the system first decreases and then increases.", correct: true }
    ],
    answer: "(A), (B), (D)",
    fbd: {
      caption: "During elastic impact (m hits 2m): K converts to U_elastic then back",
      shapes: [
        { type: "circle", cx: 105, cy: 108, r: 14, label: "m" },
        { type: "circle", cx: 133, cy: 108, r: 20, label: "2m" }
      ],
      vectors: [
        { kind: "vel", x1: 50, y1: 108, x2: 90, y2: 108, label: "v (3 J)" },
        { kind: "impulse", x1: 119, y1: 108, x2: 88, y2: 108, label: "-F" },
        { kind: "impulse", x1: 119, y1: 108, x2: 152, y2: 108, label: "+F" }
      ]
    },
    forces: [
      { kind: "impulse", name: "$\\pm F(t)$", desc: "Conservative elastic deformation forces during impact ($K + U_{\\text{elastic}} = 3\\text{ J}$)." }
    ],
    ncert: "Momentum is conserved at EVERY instant; total mechanical energy $K+U$ is conserved, so $K$ drops to minimum $\\frac{1}{2}(m+2m)v_{\\text{cm}}^2$ at maximum compression.",
    xComp: "$$v_{\\text{cm}} = \\frac{mv}{3m} = \\frac{v}{3} \\implies K_{\\min} = \\frac{1}{2}(3m)\\left(\\frac{v}{3}\\right)^2 = \\frac{1}{3}\\left(\\frac{1}{2}mv^2\\right) = 1\\text{ J}$$",
    yComp: "Max deformation energy $U_{\\max} = 3 - 1 = 2\\text{ J}$ **(B)**; $K/U$ falls from $\\infty$ to $1/2$ and rises back to $\\infty$ **(D)**. Total KE is NOT conserved during intermediate compression instants ((C) false).",
    solve: "Correct options: **(A, B, D)**."
  },
  {
    id: "O-II-38",
    ex: "O-II",
    exLabel: "Exercise O-II",
    num: 38,
    topic: "D",
    qType: "Multiple Correct",
    question: "A ball moving with a velocity $v$ hits a massive wall moving towards the ball with a velocity $u$. An elastic impact lasts for a time $\\Delta t$.",
    options: [
      { text: "(A) The average elastic force acting on the ball is $\\frac{m(u+v)}{\\Delta t}$", correct: false },
      { text: "(B) The average elastic force acting on the ball is $\\frac{2m(u+v)}{\\Delta t}$", correct: true },
      { text: "(C) The kinetic energy of the ball increases by $2mu(u+v)$", correct: true },
      { text: "(D) The kinetic energy of the ball remains the same after the collision.", correct: false }
    ],
    answer: "(B), (C)",
    fbd: {
      caption: "Ball (v→) bounces off massive wall (←u) in time Δt",
      shapes: [
        { type: "block", x: 185, y: 45, w: 30, h: 118, fill: "#cbd5e1", label: "Wall" },
        { type: "circle", cx: 125, cy: 105, r: 16, fill: "#dbeafe", label: "m" }
      ],
      vectors: [
        { kind: "vel", x1: 75, y1: 82, x2: 120, y2: 82, label: "+v" },
        { kind: "vel", x1: 185, y1: 105, x2: 152, y2: 105, label: "-u" },
        { kind: "vel", x1: 109, y1: 132, x2: 45, y2: 132, label: "-(2u+v)", anchor: "end" }
      ]
    },
    forces: [
      { kind: "impulse", name: "$F_{\\text{avg}}\\Delta t$", desc: "Wall does positive work on ball as wall moves $-u\\Delta t$ during contact." }
    ],
    ncert: "After elastic impact with wall moving at $-u$, ball velocity is $v' = -(2u + v)$.",
    xComp: "$$F_{\\text{avg}} = \\frac{|\\Delta p_x|}{\\Delta t} = \\frac{m\\,(v - (-(2u+v)))}{\\Delta t} = \\frac{2m(u+v)}{\\Delta t}$$",
    yComp: "1D collision along $x$.",
    solve: "$$\\Delta K = \\frac{1}{2}m(2u+v)^2 - \\frac{1}{2}mv^2 = \\frac{1}{2}m(4u^2 + 4uv) = 2mu(u+v)$$Correct options: **(B, C)**."
  },
  {
    id: "O-II-39",
    ex: "O-II",
    exLabel: "Exercise O-II",
    num: 39,
    topic: "D",
    qType: "Multiple Correct",
    question: "In a one-dimensional collision between two identical particles $A$ and $B$, $B$ is stationary and $A$ has momentum $p$ before impact. During impact, $B$ gives impulse $J$ to $A$.",
    options: [
      { text: "(A) The total momentum of the $A$ plus $B$ system is $p$ before and after the impact, and $(p-J)$ during the impact.", correct: false },
      { text: "(B) During the impact $A$ gives impulse of magnitude $J$ to $B$", correct: true },
      { text: "(C) The coefficient of restitution is $\\frac{2J}{p} - 1$", correct: true },
      { text: "(D) The coefficient of restitution is $\\frac{J}{p} + 1$", correct: false }
    ],
    answer: "(B), (C)",
    fbd: {
      caption: "Identical particles A(p) and B(0); internal impulse J",
      shapes: [
        { type: "circle", cx: 95, cy: 105, r: 16, label: "A(p)" },
        { type: "circle", cx: 195, cy: 105, r: 16, label: "B(0)" }
      ],
      vectors: [
        { kind: "impulse", x1: 111, y1: 105, x2: 75, y2: 105, label: "-J (on A)", anchor: "end" },
        { kind: "impulse", x1: 179, y1: 105, x2: 215, y2: 105, label: "+J (on B)" }
      ]
    },
    forces: [
      { kind: "impulse", name: "$\\pm J$", desc: "Newton's 3rd law pair; total momentum stays $p$ BEFORE, DURING, and AFTER impact ((A) false, (B) true)." }
    ],
    ncert: "After impact, $p_A' = p - J$ and $p_B' = J$ (with equal masses $m$).",
    xComp: "$$e = \\frac{v_B' - v_A'}{u_A - u_B} = \\frac{p_B' - p_A'}{p - 0} = \\frac{J - (p - J)}{p} = \\frac{2J}{p} - 1$$",
    yComp: "1D collision along $x$.",
    solve: "Correct options: **(B, C)**."
  },
  {
    id: "O-II-40",
    ex: "O-II",
    exLabel: "Exercise O-II",
    num: 40,
    topic: "D",
    qType: "Multiple Correct",
    question: "A ball is projected from a point $O$ on one of two smooth parallel vertical walls (distance $a$ apart) with velocity $(u, v)$ against the other wall at $A$, reflects to $B$ on the first wall, and lands at $C$ on the second wall in the same horizontal plane. If $b$ is the free range and $e$ the coefficient of restitution:",
    options: [
      { text: "(A) Total time taken in moving from $O$ to $C$ is $\\frac{a}{e^2 u}(e^2 + e + 1)$", correct: true },
      { text: "(B) Free range on horizontal plane $b = \\frac{2uv}{g}$", correct: true },
      { text: "(C) $be^2 = a(e^2 + e + 1)$", correct: true },
      { text: "(D) All above options are correct", correct: true }
    ],
    answer: "(A), (B), (C), (D)",
    fbd: {
      caption: "Ball bounces O → A (right wall) → B (left wall) → C (right wall)",
      shapes: [
        { type: "wall", x: 65, y1: 35, y2: 162, side: "left" },
        { type: "wall", x: 235, y1: 35, y2: 162, side: "right" },
        { type: "ground", x1: 65, x2: 235, y: 162, label: "Distance a" },
        { type: "path", d: "M 65,162 Q 150,80 235,88 Q 150,45 65,68 Q 150,95 235,162", dashed: true, color: "#059669" }
      ],
      vectors: [
        { kind: "vel", x1: 65, y1: 162, x2: 105, y2: 120, label: "(u, v)" },
        { kind: "impulse", x1: 235, y1: 88, x2: 195, y2: 88, label: "J_x (e u)" },
        { kind: "impulse", x1: 65, y1: 68, x2: 105, y2: 68, label: "J_x (e²u)" }
      ]
    },
    forces: [
      { kind: "impulse", name: "$J_x$", desc: "Smooth vertical walls apply purely horizontal impulses; vertical velocity $v_y$ is unaffected." },
      { kind: "grav", name: "$mg$", desc: "Vertical gravity controls total time of flight $T = \\frac{2v}{g}$." }
    ],
    ncert: "Decompose $x$ (wall-to-wall with restitution $e$) and $y$ (unperturbed vertical projectile).",
    xComp: "Horizontal speeds across legs $O\\to A$, $A\\to B$, $B\\to C$ are $u, eu, e^2 u$. Total time:$$T = \\frac{a}{u} + \\frac{a}{eu} + \\frac{a}{e^2 u} = \\frac{a}{e^2 u}(e^2 + e + 1)$$",
    yComp: "Since vertical motion is unaffected, $T = \\frac{2v}{g}$ and free range $b = uT = \\frac{2uv}{g}$. Equating $T = \\frac{b}{u}$ gives $be^2 = a(e^2 + e + 1)$.",
    solve: "All options **(A), (B), (C), (D)** are correct."
  },
  {
    id: "O-II-41",
    ex: "O-II",
    exLabel: "Exercise O-II",
    num: 41,
    topic: "B",
    qType: "Comprehension",
    question: "[Paragraph for Q41–42] A uniform chain of length $2L$ is hanging in equilibrium position over a small smooth pulley. If end $B$ is given a slight downward displacement $x$, find the acceleration of end $B$.",
    options: [
      { text: "(A) $\\frac{x}{L}g$", correct: true },
      { text: "(B) $\\frac{2x}{L}g$", correct: false },
      { text: "(C) $\\frac{x}{2}g$", correct: false },
      { text: "(D) $g$", correct: false }
    ],
    answer: "(A) $\\frac{x}{L}g$",
    fbd: {
      caption: "Chain of length 2L displaced down by x on right side B",
      shapes: [
        { type: "ceiling", x1: 110, x2: 190, y: 22 },
        { type: "pulley", cx: 150, cy: 48, r: 16 },
        { type: "rod", x1: 134, y1: 48, x2: 134, y2: 120, width: 4, label: "L-x" },
        { type: "rod", x1: 166, y1: 48, x2: 166, y2: 165, width: 4, label: "L+x" }
      ],
      vectors: [
        { kind: "grav", x1: 134, y1: 120, x2: 134, y2: 155, label: "m_A g", anchor: "end" },
        { kind: "grav", x1: 166, y1: 165, x2: 166, y2: 190, label: "m_B g" },
        { kind: "acc", x1: 185, y1: 95, x2: 185, y2: 135, label: "a↓" }
      ]
    },
    forces: [
      { kind: "grav", name: "$\\lambda(L+x)g, \\lambda(L-x)g$", desc: "Weights of right and left hanging chain sections." },
      { kind: "norm", name: "$N_{\\text{pulley}}$", desc: "Smooth pulley constraint force guiding chain around bend." }
    ],
    ncert: "Net driving weight along chain path is $(m_B - m_A)g$ acting on total chain mass $M = \\lambda(2L)$.",
    xComp: "No horizontal motion of chain ends ($a_x = 0$).",
    yComp: "Length difference is $(L+x) - (L-x) = 2x$:$$a = \\frac{\\lambda(2x)g}{\\lambda(2L)} = \\frac{x}{L}g$$",
    solve: "Acceleration of end $B$ is $\\frac{x}{L}g$. Correct option: **(A)**."
  },
  {
    id: "O-II-42",
    ex: "O-II",
    exLabel: "Exercise O-II",
    num: 42,
    topic: "B",
    qType: "Comprehension",
    question: "[Paragraph for Q41–42] Find the velocity $v$ of the string/chain when it slips out of the pulley (height of pulley from floor $> 2L$).",
    options: [
      { text: "(A) $\\sqrt{\\frac{gL}{2}}$", correct: false },
      { text: "(B) $\\sqrt{2gL}$", correct: false },
      { text: "(C) $\\sqrt{gL}$", correct: true },
      { text: "(D) none of these", correct: false }
    ],
    answer: "(C) $\\sqrt{gL}$",
    fbd: {
      caption: "Chain slips off pulley at x = L (COM drops from L/2 below pulley to L)",
      shapes: [
        { type: "pulley", cx: 150, cy: 42, r: 14 },
        { type: "rod", x1: 164, y1: 42, x2: 164, y2: 168, width: 4, label: "2L" },
        { type: "com", cx: 164, cy: 105, label: "COM_f (-L)" }
      ],
      vectors: [
        { kind: "vel", x1: 164, y1: 168, x2: 164, y2: 192, label: "v = √(gL)" }
      ]
    },
    forces: [
      { kind: "grav", name: "$Mg$", desc: "Conservative gravity lowers COM from $y_i = -L/2$ to $y_f = -L$." }
    ],
    ncert: "Integrate $v\\frac{dv}{dx} = a = \\frac{g}{L}x$ from $x=0$ to $x=L$ (or use COM energy $\\Delta U_g = Mg\\frac{L}{2} = \\frac{1}{2}Mv^2$).",
    xComp: "No horizontal motion ($v_x = 0$).",
    yComp: "$$\\int_0^v v\\,dv = \\int_0^L \\frac{g}{L}x\\,dx \\implies \\frac{v^2}{2} = \\frac{gL}{2}$$",
    solve: "$$v = \\sqrt{gL}$$Correct option: **(C)**."
  },
  {
    id: "O-II-43",
    ex: "O-II",
    exLabel: "Exercise O-II",
    num: 43,
    topic: "C",
    qType: "Comprehension",
    question: "[Paragraph for Q43–45] $2\\text{ kg}$ and $3\\text{ kg}$ blocks are placed on a smooth horizontal surface and connected by an initially unstretched spring. $2\\text{ kg}$ is given $4v_0$ left and $3\\text{ kg}$ is given $v_0$ right. The maximum energy stored in the spring in the subsequent motion will be:",
    options: [
      { text: "(A) $5v_0^2$", correct: false },
      { text: "(B) $15v_0^2$", correct: true },
      { text: "(C) zero", correct: false },
      { text: "(D) $10v_0^2$", correct: false }
    ],
    answer: "(B) $15v_0^2$",
    fbd: {
      caption: "2 kg (←4v₀) and 3 kg (v₀→) connected by spring on smooth floor",
      shapes: [
        { type: "ground", x1: 15, x2: 285, y: 150, label: "Smooth floor" },
        { type: "block", x: 68, y: 112, w: 42, h: 38, fill: "#dbeafe", label: "2 kg" },
        { type: "spring", x1: 110, y1: 131, x2: 184, y2: 131, label: "k" },
        { type: "block", x: 184, y: 108, w: 48, h: 42, fill: "#dcfce7", label: "3 kg" }
      ],
      vectors: [
        { kind: "vel", x1: 68, y1: 98, x2: 26, y2: 98, label: "4v₀", anchor: "end" },
        { kind: "vel", x1: 232, y1: 98, x2: 274, y2: 98, label: "v₀" },
        { kind: "spring", x1: 110, y1: 131, x2: 138, y2: 131, label: "kx", ly: 116 }
      ]
    },
    forces: [
      { kind: "spring", name: "$kx$", desc: "Internal spring tension ($\\sum F_{\\text{ext},x} = 0$)." }
    ],
    ncert: "Maximum spring energy equals the entire internal kinetic energy in the COM frame: $U_{\\max} = \\frac{1}{2}\\mu v_{\\text{rel}}^2$.",
    xComp: "$v_{\\text{rel},x} = v_0 - (-4v_0) = 5v_0$, and $\\mu = \\frac{2 \\times 3}{2 + 3} = \\frac{6}{5}\\text{ kg}$.",
    yComp: "$N = mg$ vertically.",
    solve: "$$U_{\\max} = \\frac{1}{2}\\left(\\frac{6}{5}\\right)(5v_0)^2 = \\frac{3}{5}(25v_0^2) = 15v_0^2$$Correct option: **(B)**."
  },
  {
    id: "O-II-44",
    ex: "O-II",
    exLabel: "Exercise O-II",
    num: 44,
    topic: "C",
    qType: "Comprehension",
    question: "[Paragraph for Q43–45] Maximum speed of $3\\text{ kg}$ block in the subsequent motion will be:",
    options: [
      { text: "(A) $v_0$", correct: false },
      { text: "(B) $2v_0$", correct: false },
      { text: "(C) $3v_0$", correct: true },
      { text: "(D) $4v_0$", correct: false }
    ],
    answer: "(C) $3v_0$",
    fbd: {
      caption: "3 kg block SHM in COM frame (v_cm = -v₀, amplitude v'_3 = 2v₀)",
      shapes: [
        { type: "block", x: 184, y: 108, w: 48, h: 42, fill: "#dcfce7", label: "3 kg" },
        { type: "com", cx: 145, cy: 129, label: "v_cm = -v₀" }
      ],
      vectors: [
        { kind: "vel", x1: 184, y1: 92, x2: 115, y2: 92, label: "v_3,max = -3v₀", anchor: "end" }
      ]
    },
    forces: [
      { kind: "spring", name: "$kx$", desc: "Each block performs SHM about the moving COM." }
    ],
    ncert: "In COM frame, speed oscillates between $\\pm v_{3,\\text{com}}$. Ground speed is $v_{\\text{cm}} \\pm |v_{3,\\text{com}}|$.",
    xComp: "$$v_{\\text{cm},x} = \\frac{2(-4v_0) + 3(+v_0)}{5} = -v_0$$In COM frame, $v_{3,\\text{com}} = v_0 - (-v_0) = 2v_0$. Half a cycle later, $v_{3,\\text{com}}$ reverses to $-2v_0$.",
    yComp: "Purely horizontal ($v_y = 0$).",
    solve: "Maximum ground speed of $3\\text{ kg}$ block $= |v_{\\text{cm},x} - 2v_0| = |-v_0 - 2v_0| = 3v_0$. Correct option: **(C)**."
  },
  {
    id: "O-II-45",
    ex: "O-II",
    exLabel: "Exercise O-II",
    num: 45,
    topic: "C",
    qType: "Comprehension",
    question: "[Paragraph for Q43–45] Maximum speed of $2\\text{ kg}$ block in the subsequent motion will be:",
    options: [
      { text: "(A) $v_0$", correct: false },
      { text: "(B) $2v_0$", correct: false },
      { text: "(C) $3v_0$", correct: false },
      { text: "(D) $4v_0$", correct: true }
    ],
    answer: "(D) $4v_0$",
    fbd: {
      caption: "2 kg block SHM in COM frame (v_cm = -v₀, amplitude v'_2 = 3v₀)",
      shapes: [
        { type: "block", x: 75, y: 108, w: 46, h: 42, fill: "#dbeafe", label: "2 kg" },
        { type: "com", cx: 155, cy: 129, label: "v_cm = -v₀" }
      ],
      vectors: [
        { kind: "vel", x1: 75, y1: 92, x2: 18, y2: 92, label: "v_2,max = -4v₀", anchor: "end" }
      ]
    },
    forces: [
      { kind: "spring", name: "$kx$", desc: "Restoring spring SHM about COM." }
    ],
    ncert: "Maximum ground speed $= |v_{\\text{cm}}| + |v_{2,\\text{com}}|$.",
    xComp: "With $v_{\\text{cm},x} = -v_0$, initial COM-frame velocity of $2\\text{ kg}$ block is $v_{2,\\text{com}} = -4v_0 - (-v_0) = -3v_0$ (oscillating between $-3v_0$ and $+3v_0$).",
    yComp: "Purely horizontal ($v_y = 0$).",
    solve: "Maximum ground speed $= |-v_0 - 3v_0| = 4v_0$. Correct option: **(D)**."
  },
  {
    id: "O-II-46",
    ex: "O-II",
    exLabel: "Exercise O-II",
    num: 46,
    topic: "A",
    qType: "Matrix Match",
    question: "Match the COM coordinate statement in Column-I with the stick-symbol objects in Column-II (constructed out of sticks of equal length and mass):\n(A) $x > 0, y = 0$   (B) $x = 0, y > 0$   (C) $x > 0, y > 0$   (D) $x = 0, y = 0$",
    options: [],
    answer: "(A)→P; (B)→S; (C)→Q, R; (D)→T",
    fbd: {
      caption: "Symmetry analysis of stick symbols P, Q, R, S, T about axes",
      shapes: [
        { type: "line", x1: 55, y1: 25, x2: 55, y2: 165, color: "#94a3b8", width: 1 },
        { type: "line", x1: 15, y1: 95, x2: 95, y2: 95, color: "#94a3b8", width: 1 },
        { type: "rod", x1: 55, y1: 55, x2: 55, y2: 135, width: 3 },
        { type: "rod", x1: 75, y1: 55, x2: 75, y2: 135, width: 3 },
        { type: "rod", x1: 45, y1: 65, x2: 75, y2: 65, width: 3 },
        { type: "rod", x1: 45, y1: 125, x2: 75, y2: 125, width: 3 },
        { type: "text", x: 55, y: 178, text: "P (x>0, y=0)", bold: true },

        { type: "line", x1: 150, y1: 25, x2: 150, y2: 165, color: "#94a3b8", width: 1 },
        { type: "line", x1: 110, y1: 95, x2: 190, y2: 95, color: "#94a3b8", width: 1 },
        { type: "rod", x1: 132, y1: 55, x2: 132, y2: 130, width: 3 },
        { type: "rod", x1: 168, y1: 55, x2: 168, y2: 130, width: 3 },
        { type: "rod", x1: 132, y1: 55, x2: 168, y2: 55, width: 3 },
        { type: "text", x: 150, y: 178, text: "S (x=0, y>0)", bold: true },

        { type: "line", x1: 245, y1: 25, x2: 245, y2: 165, color: "#94a3b8", width: 1 },
        { type: "line", x1: 205, y1: 95, x2: 285, y2: 95, color: "#94a3b8", width: 1 },
        { type: "rod", x1: 228, y1: 55, x2: 228, y2: 100, width: 3 },
        { type: "rod", x1: 262, y1: 90, x2: 262, y2: 135, width: 3 },
        { type: "text", x: 245, y: 178, text: "T (x=0, y=0)", bold: true }
      ],
      vectors: [],
      axes: false
    },
    forces: [
      { kind: "grav", name: "$m_i g$", desc: "Each stick has equal mass $m$ centered at its midpoint." }
    ],
    ncert: "Use reflection symmetry in $x$ and $y$ (and $180^\\circ$ point inversion symmetry around $(0,0)$).",
    xComp: "- In **P**, sticks are shifted right ($x_{\\text{com}}>0$) and symmetric top/bottom ($y=0$) $\\implies$ **(A)**.\n- In **S**, sticks are symmetric left/right ($x=0$) and top bar makes $y>0$ $\\implies$ **(B)**.\n- In **Q** and **R**, extra mass lies in $+x$ and $+y$ ($x>0, y>0$) $\\implies$ **(C)**.",
    yComp: "- In **T**, the left-upper stick pair and right-lower stick pair are $180^\\circ$ rotationally symmetric about $(0,0)$, giving $x_{\\text{com}} = 0, y_{\\text{com}} = 0$ $\\implies$ **(D)**.",
    solve: "**(A)→P; (B)→S; (C)→Q, R; (D)→T**."
  },
  {
    id: "O-II-47",
    ex: "O-II",
    exLabel: "Exercise O-II",
    num: 47,
    topic: "B",
    qType: "Matrix Match",
    question: "Match each two-body frictionless system (released from rest, except D given downward $u$ on left block) with the motion of its centre of mass in Column-II:\n(A) Block $m$ on smooth wedge $M$ on smooth floor\n(B) Block $m$ on smooth horizontal table tied to hanging block $m$\n(C) Monkey and block of same mass $m$ on smooth pulley\n(D) Two equal blocks $m, m$ on smooth pulley, left given $u\\downarrow$",
    options: [],
    answer: "(A)→Q; (B)→P,Q; (C)→R; (D)→S",
    fbd: {
      caption: "Net F_ext,x and F_ext,y govern COM shift in A, B, C, D",
      shapes: [
        { type: "incline", points: "20,90 80,90 20,40", fill: "#e2e8f0", label: "A" },
        { type: "block", x: 100, y: 50, w: 45, h: 40, fill: "#f1f5f9", label: "B" },
        { type: "pulley", cx: 200, cy: 40, r: 10 },
        { type: "block", x: 182, y: 68, w: 14, h: 16, label: "m" },
        { type: "circle", cx: 218, cy: 76, r: 8, label: "m" },
        { type: "text", x: 255, y: 65, text: "C & D", bold: true }
      ],
      vectors: [
        { kind: "acc", x1: 45, y1: 105, x2: 45, y2: 145, label: "A: Q(↓)" },
        { kind: "acc", x1: 115, y1: 105, x2: 145, y2: 135, label: "B: P,Q" },
        { kind: "acc", x1: 200, y1: 105, x2: 200, y2: 140, label: "C: R(↑)" }
      ],
      axes: false
    },
    forces: [
      { kind: "norm", name: "$N$", desc: "In (A) $N_{\\text{floor}}$ is vertical ($F_{\\text{ext},x}=0$). In (B) corner pulley gives $+x$ force on string." },
      { kind: "tens", name: "$T$", desc: "In (C), monkey pulls rope so $T > mg$ on BOTH monkey and block! In (D), $T = mg$." }
    ],
    ncert: "Apply $\\sum F_{\\text{ext},x} = M a_{\\text{com},x}$ and $\\sum F_{\\text{ext},y} = M a_{\\text{com},y}$.",
    xComp: "- (A): Smooth floor $\\implies \\sum F_{\\text{ext},x} = 0$, no $x$-shift; block moves down $\\implies$ **Q**.\n- (B): Hanging block pulls table block right ($+x$) while falling down ($-y$) $\\implies$ **P, Q**.",
    yComp: "- (C): Monkey climbs up so $T > mg$; identical tension $T$ pulls block up with equal upward acceleration! Both accelerate up $\\implies$ **R**.\n- (D): Equal masses moving at $+u\\downarrow$ and $+u\\uparrow$: $P_y = m(-u)+m(+u)=0$, $a_y = 0 \\implies$ COM **does not shift (S)**.",
    solve: "**(A)→Q; (B)→P, Q; (C)→R; (D)→S**."
  },
  {
    id: "O-II-48",
    ex: "O-II",
    exLabel: "Exercise O-II",
    num: 48,
    topic: "C",
    qType: "Matrix Match",
    question: "Block $A(m)$ has velocity $u$ rightwards and block $B(2m)$ is at rest, joined by unstretched spring $K$ on smooth surface. Match Column-I with Column-II:\n(A) Velocity of $A$   (B) Velocity of $B$   (C) Kinetic energy of system   (D) Potential energy of spring",
    options: [],
    answer: "(A)→Q; (B)→Q; (C)→P, R; (D)→Q, S",
    fbd: {
      caption: "2m(B) at rest, m(A) moving right at u: v_cm = u/3",
      shapes: [
        { type: "ground", x1: 15, x2: 285, y: 150, label: "Smooth floor" },
        { type: "block", x: 70, y: 112, w: 46, h: 38, fill: "#e2e8f0", label: "B(2m)" },
        { type: "spring", x1: 116, y1: 131, x2: 184, y2: 131, label: "K" },
        { type: "block", x: 184, y: 116, w: 36, h: 34, fill: "#dbeafe", label: "A(m)" }
      ],
      vectors: [
        { kind: "vel", x1: 220, y1: 132, x2: 268, y2: 132, label: "u" }
      ]
    },
    forces: [
      { kind: "spring", name: "$Kx$", desc: "Internal spring SHM about $v_{\\text{cm}} = u/3$." }
    ],
    ncert: "$v_{\\text{cm}} = \\frac{mu}{3m} = \\frac{u}{3}$. In COM frame, $v_{A,\\text{com}} \\in [-2u/3, +2u/3]$ and $v_{B,\\text{com}} \\in [-u/3, +u/3]$.",
    xComp: "- $v_A = \\frac{u}{3} + v_{A,\\text{com}} \\in [-\\frac{u}{3}, +u]$, passes through $0$ $\\implies$ **(A)→Q**.\n- $v_B = \\frac{u}{3} + v_{B,\\text{com}} \\in [0, +\\frac{2u}{3}]$, equals $0$ periodically $\\implies$ **(B)→Q**.",
    yComp: "- System KE $= K_{\\text{cm}} + \\frac{1}{2}(3m)(u/3)^2 \\ge \\frac{1}{6}mu^2 > 0$ (never 0: **P**) and is minimum at max compression (**R**) [and likewise at max extension].\n- Spring PE $= 0$ at natural length (**Q**) and maximum at max extension (**S**) [and max compression].",
    solve: "Matching the official module key: **(A)→Q; (B)→Q; (C)→P, R; (D)→Q, S**."
  },
  {
    id: "O-II-49",
    ex: "O-II",
    exLabel: "Exercise O-II",
    num: 49,
    topic: "D",
    qType: "Matrix Match",
    question: "Match the before/after 1D collisions of $2\\text{ kg}$ and $8\\text{ kg}$ blocks with type of collision:\n(A) Before: $2\\text{ kg}(3\\to),\\, 8\\text{ kg}(1.5\\to)$; After: both $1.8\\to$\n(B) Before: $2\\text{ kg}(2\\to),\\, 8\\text{ kg}(1\\leftarrow)$; After: $2\\text{ kg}(1\\to),\\, 8\\text{ kg}(2\\leftarrow)$\n(C) Before: $2\\text{ kg}(3\\to),\\, 8\\text{ kg}(1\\leftarrow)$; After: $2\\text{ kg}(3.4\\leftarrow),\\, 8\\text{ kg}(0.6\\to)$",
    options: [],
    answer: "(A)→Q; (B)→S; (C)→P",
    fbd: {
      caption: "Momentum (p_i = p_f) & Restitution (e) check for A, B, C",
      shapes: [
        { type: "block", x: 40, y: 40, w: 42, h: 26, label: "2kg" },
        { type: "block", x: 100, y: 40, w: 50, h: 26, label: "8kg" },
        { type: "text", x: 220, y: 56, text: "(A) P=18, v₁'=v₂'=1.8 ⇒ e=0 (Q)", bold: true },
        { type: "text", x: 155, y: 105, text: "(B) P_i=-4 ≠ P_f=-14 ⇒ Not possible (S)", bold: true },
        { type: "text", x: 155, y: 152, text: "(C) P=-2, v_sep=4=v_app ⇒ e=1 (P)", bold: true }
      ],
      vectors: [],
      axes: false
    },
    forces: [
      { kind: "impulse", name: "$\\pm J$", desc: "Internal contact impulse requires $P_{ix} = P_{fx}$ and $0 \\le e \\le 1$." }
    ],
    ncert: "Check $P_{ix} = P_{fx}$ and $e = \\frac{v_{2x}-v_{1x}}{u_{1x}-u_{2x}}$ for each row.",
    xComp: "- **(A)**: $P_i = 2(3)+8(1.5)=18$, $P_f = (2+8)(1.8)=18$, $v_1'=v_2' \\implies e=0$ (**Perfectly Inelastic Q**).\n- **(B)**: $P_i = 2(2)+8(-1)=-4$, $P_f = 2(1)+8(-2)=-14 \\neq P_i$ (**Collision not possible S**).\n- **(C)**: $P_i = 2(3)+8(-1)=-2$, $P_f = 2(-3.4)+8(0.6)=-2$; $v_{\\text{sep}} = 0.6 - (-3.4) = 4$, $v_{\\text{app}} = 3 - (-1) = 4 \\implies e = 1$ (**Elastic P**).",
    yComp: "1D collisions along $x$.",
    solve: "**(A)→Q; (B)→S; (C)→P**."
  },
  {
    id: "O-II-50",
    ex: "O-II",
    exLabel: "Exercise O-II",
    num: 50,
    topic: "D",
    qType: "Matrix Match",
    question: "A particle of mass $m$, kinetic energy $K$ and momentum $p$ collides head-on elastically with another particle of mass $2m$ at rest. After collision, match:\n(A) Momentum of 1st particle   (B) Momentum of 2nd particle   (C) KE of 1st particle   (D) KE of 2nd particle\nColumn-II: (P) $3p/4$   (Q) $-K/9$   (R) $-p/3$   (S) $8K/9$   (T) None",
    options: [],
    answer: "(A)→R; (B)→T; (C)→T; (D)→S",
    fbd: {
      caption: "Elastic head-on collision: m(p, K) hits 2m(0)",
      shapes: [
        { type: "circle", cx: 85, cy: 108, r: 14, label: "m" },
        { type: "circle", cx: 205, cy: 108, r: 20, label: "2m" }
      ],
      vectors: [
        { kind: "vel", x1: 60, y1: 72, x2: 112, y2: 72, label: "p → -p/3" },
        { kind: "vel", x1: 190, y1: 72, x2: 262, y2: 72, label: "0 → 4p/3" }
      ]
    },
    forces: [
      { kind: "impulse", name: "$\\pm J$", desc: "Internal elastic impulse ($e=1$)." }
    ],
    ncert: "Using 1D elastic formulas for $m_1 = m, m_2 = 2m, u_2 = 0$: $v_1' = \\frac{m-2m}{3m}u_1 = -\\frac{u_1}{3}$, $v_2' = \\frac{2m}{3m}u_1 = \\frac{2u_1}{3}$.",
    xComp: "- $p_1' = m\\left(-\\frac{u_1}{3}\\right) = -\\frac{p}{3}$ $\\implies$ **(A)→R**.\n- $p_2' = (2m)\\left(\\frac{2u_1}{3}\\right) = \\frac{4p}{3}$ (not listed $\\implies$ **(B)→T**).",
    yComp: "- $K_1' = \\frac{1}{2}m\\left(\\frac{u_1}{3}\\right)^2 = +\\frac{K}{9}$ (note Q is $-K/9$, so **(C)→T**).\n- $K_2' = K - \\frac{K}{9} = \\frac{8K}{9}$ $\\implies$ **(D)→S**.",
    solve: "**(A)→R; (B)→T; (C)→T; (D)→S**."
  }
];
