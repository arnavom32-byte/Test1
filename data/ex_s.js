window.EX_S = [
  {
    id: "S-1",
    ex: "S",
    exLabel: "Exercise S",
    num: 1,
    topic: "A",
    qType: "Subjective",
    question: "Four particles of mass $5, 3, 2, 4\\text{ kg}$ are at the points $(1, 6), (-1, 5), (2, -3), (-1, -4)$. Find the coordinates of their centre of mass.",
    options: [],
    answer: "$(1/7,\\; 23/14)$",
    fbd: {
      caption: "Four point masses in the x–y plane",
      shapes: [
        { type: "circle", cx: 195, cy: 48, r: 12, label: "5kg" },
        { type: "circle", cx: 105, cy: 62, r: 10, label: "3kg" },
        { type: "circle", cx: 225, cy: 135, r: 9, label: "2kg" },
        { type: "circle", cx: 105, cy: 148, r: 11, label: "4kg" },
        { type: "com", cx: 158, cy: 96, label: "COM" }
      ],
      vectors: [
        { kind: "grav", x1: 195, y1: 60, x2: 195, y2: 88, label: "5g" },
        { kind: "grav", x1: 105, y1: 72, x2: 105, y2: 96, label: "3g" },
        { kind: "grav", x1: 225, y1: 144, x2: 225, y2: 170, label: "2g" },
        { kind: "grav", x1: 105, y1: 159, x2: 105, y2: 185, label: "4g" }
      ]
    },
    forces: [
      { kind: "grav", name: "$5g, 3g, 2g, 4g$", desc: "Weights of the four particles." }
    ],
    ncert: "By NCERT definition: $x_{\\text{com}} = \\frac{\\sum m_i x_i}{\\sum m_i}$, $y_{\\text{com}} = \\frac{\\sum m_i y_i}{\\sum m_i}$.",
    xComp: "Total mass $M = 5 + 3 + 2 + 4 = 14\\text{ kg}$:$$x_{\\text{com}} = \\frac{5(1) + 3(-1) + 2(2) + 4(-1)}{14} = \\frac{5 - 3 + 4 - 4}{14} = \\frac{2}{14} = \\frac{1}{7}$$",
    yComp: "$$y_{\\text{com}} = \\frac{5(6) + 3(5) + 2(-3) + 4(-4)}{14} = \\frac{30 + 15 - 6 - 16}{14} = \\frac{23}{14}$$",
    solve: "Coordinates of centre of mass: **$(1/7,\\; 23/14)$**."
  },
  {
    id: "S-2",
    ex: "S",
    exLabel: "Exercise S",
    num: 2,
    topic: "A",
    qType: "Subjective",
    question: "Three identical uniform rods of the same mass $M$ and length $L$ are arranged in $xy$-plane (along $+y$, $+x$, and $45^\\circ$ in 1st quadrant from origin). A fourth uniform rod of mass $3M$ is placed in the 3rd quadrant at $45^\\circ$ from origin. What should be the length $l$ of the fourth rod such that the center of mass of all four rods lies at the origin?",
    options: [],
    answer: "$L(\\sqrt{2} + 1)/3$",
    fbd: {
      caption: "Four uniform rods meeting at origin O(0,0)",
      shapes: [
        { type: "line", x1: 50, y1: 105, x2: 255, y2: 105, color: "#94a3b8", width: 1.2 },
        { type: "line", x1: 150, y1: 25, x2: 150, y2: 175, color: "#94a3b8", width: 1.2 },
        { type: "rod", x1: 150, y1: 105, x2: 150, y2: 40, width: 4, label: "M(L)" },
        { type: "rod", x1: 150, y1: 105, x2: 215, y2: 105, width: 4, label: "M(L)", ly: 120 },
        { type: "rod", x1: 150, y1: 105, x2: 196, y2: 59, width: 4, label: "M(45°)" },
        { type: "rod", x1: 150, y1: 105, x2: 96, y2: 159, width: 5, color: "#be185d", label: "3M(l)" },
        { type: "com", cx: 150, cy: 105, dx: -38, dy: -8, label: "O(0,0)" }
      ],
      vectors: []
    },
    forces: [
      { kind: "grav", name: "$Mg, 3Mg$", desc: "Each rod's mass is concentrated at its midpoint." }
    ],
    ncert: "Replace each uniform rod by its mass at its midpoint, then set $\\sum m_i x_i = 0$ and $\\sum m_i y_i = 0$.",
    xComp: "Midpoints: rod 1 $(0, L/2)$, rod 2 $(L/2, 0)$, rod 3 $(L/(2\\sqrt{2}), L/(2\\sqrt{2}))$, rod 4 $(-l/(2\\sqrt{2}), -l/(2\\sqrt{2}))$.\nSetting $x_{\\text{com}} = 0$:$$M(0) + M\\frac{L}{2} + M\\frac{L}{2\\sqrt{2}} - 3M\\frac{l}{2\\sqrt{2}} = 0$$",
    yComp: "Setting $y_{\\text{com}} = 0$ gives the identical equation: $M\\frac{L}{2} + M\\frac{L}{2\\sqrt{2}} = 3M\\frac{l}{2\\sqrt{2}}$.",
    solve: "$$L\\left(\\frac{1}{2} + \\frac{1}{2\\sqrt{2}}\\right) = \\frac{3l}{2\\sqrt{2}} \\implies l = \\frac{L(\\sqrt{2} + 1)}{3}$$"
  },
  {
    id: "S-3",
    ex: "S",
    exLabel: "Exercise S",
    num: 3,
    topic: "A",
    qType: "Subjective",
    question: "A man has constructed a toy as shown (solid cone of base radius $2R$ and height $4R$, topped by a solid sphere of diameter $2R$). If density of the material of the sphere is $12$ times of the cone, compute the position of the centre of mass from base centre $O$.",
    options: [],
    answer: "$4R$ from $O$",
    fbd: {
      caption: "Cone (radius 2R, height 4R, ρ) + Sphere (radius R, 12ρ) at apex",
      shapes: [
        { type: "polygon", points: "105,165 195,165 150,75", fill: "#e2e8f0", label: "Cone (ρ)" },
        { type: "circle", cx: 150, cy: 52, r: 22, fill: "#dbeafe", label: "12ρ" },
        { type: "com", cx: 150, cy: 75, dx: 18, dy: 4, label: "COM (4R)" },
        { type: "text", x: 150, y: 178, text: "O (y = 0)", bold: true }
      ],
      vectors: [
        { kind: "grav", x1: 150, y1: 142, x2: 150, y2: 162, label: "M_c g", anchor: "end" },
        { kind: "grav", x1: 150, y1: 52, x2: 150, y2: 88, label: "3M_c g", anchor: "end" }
      ]
    },
    forces: [
      { kind: "grav", name: "$M_c g, M_s g$", desc: "Weights of cone (at $y = h/4 = R$) and sphere (at $y = 4R + R = 5R$)." }
    ],
    ncert: "COM of solid cone is $h/4$ above its base; COM of sphere is at its center.",
    xComp: "By axial symmetry about the vertical axis through $O$, $x_{\\text{com}} = 0$.",
    yComp: "Volumes & masses:\n- Cone: $V_c = \\frac{1}{3}\\pi (2R)^2 (4R) = \\frac{16}{3}\\pi R^3$, $M_c = \\rho V_c$, $y_c = \\frac{4R}{4} = R$.\n- Sphere: $V_s = \\frac{4}{3}\\pi R^3$, $M_s = 12\\rho\\left(\\frac{4}{3}\\pi R^3\\right) = 16\\rho\\pi R^3 = 3M_c$, $y_s = 4R + R = 5R$.",
    solve: "$$y_{\\text{com}} = \\frac{M_c(R) + 3M_c(5R)}{M_c + 3M_c} = \\frac{16R}{4} = 4R\\text{ from }O$$"
  },
  {
    id: "S-4",
    ex: "S",
    exLabel: "Exercise S",
    num: 4,
    topic: "A",
    qType: "Subjective",
    question: "Find the centre of mass of a uniform plate having semicircular inner and outer boundaries of radii $R_1$ and $R_2$.",
    options: [],
    answer: "$\\frac{4(R_1^2 + R_1 R_2 + R_2^2)}{3\\pi(R_1 + R_2)}$ above the centre",
    fbd: {
      caption: "Semicircular annular plate (outer R₂ minus inner R₁)",
      shapes: [
        { type: "path", d: "M 75,145 A 75,75 0 0,1 225,145 L 185,145 A 35,35 0 0,0 115,145 Z", fill: "#cbd5e1" },
        { type: "com", cx: 150, cy: 92, label: "COM" },
        { type: "text", x: 150, y: 162, text: "O (centre)", bold: true }
      ],
      vectors: [
        { kind: "grav", x1: 150, y1: 92, x2: 150, y2: 135, label: "Mg" }
      ]
    },
    forces: [
      { kind: "grav", name: "$Mg$", desc: "Weight acting through COM along $-y$." }
    ],
    ncert: "Using subtraction of two uniform semicircular discs (each has $y_{\\text{com}} = \\frac{4R}{3\\pi}$ above base center).",
    xComp: "By left-right symmetry, $x_{\\text{com}} = 0$.",
    yComp: "Area $A_2 = \\frac{\\pi R_2^2}{2}$ at $y_2 = \\frac{4R_2}{3\\pi}$; removed $A_1 = \\frac{\\pi R_1^2}{2}$ at $y_1 = \\frac{4R_1}{3\\pi}$:$$y_{\\text{com}} = \\frac{A_2 y_2 - A_1 y_1}{A_2 - A_1} = \\frac{\\frac{\\pi R_2^2}{2}\\frac{4R_2}{3\\pi} - \\frac{\\pi R_1^2}{2}\\frac{4R_1}{3\\pi}}{\\frac{\\pi}{2}(R_2^2 - R_1^2)}$$",
    solve: "$$y_{\\text{com}} = \\frac{4(R_2^3 - R_1^3)}{3\\pi(R_2^2 - R_1^2)} = \\frac{4(R_1^2 + R_1 R_2 + R_2^2)}{3\\pi(R_1 + R_2)}\\text{ above centre}$$"
  },
  {
    id: "S-5",
    ex: "S",
    exLabel: "Exercise S",
    num: 5,
    topic: "B",
    qType: "Subjective",
    question: "A bomb of mass $3m$ is kept inside a closed box of mass $3m$ and length $4L$ at its centre. It explodes in two parts of mass $m$ & $2m$. The two parts move in opposite directions and stick to the opposite side walls of box. Box is kept on a smooth horizontal surface. What is the distance moved by the box during this time interval?",
    options: [],
    answer: "$L/3$",
    fbd: {
      caption: "Bomb (m + 2m) explodes at center of box (3m, length 4L)",
      shapes: [
        { type: "ground", x1: 15, x2: 285, y: 155, label: "Smooth horizontal floor" },
        { type: "block", x: 55, y: 85, w: 190, h: 70, fill: "#f8fafc", label: "" },
        { type: "circle", cx: 120, cy: 120, r: 10, fill: "#dbeafe", label: "m" },
        { type: "circle", cx: 180, cy: 120, r: 14, fill: "#dcfce7", label: "2m" },
        { type: "com", cx: 150, cy: 120, dx: -14, dy: -20, label: "COM fixed" }
      ],
      vectors: [
        { kind: "vel", x1: 110, y1: 120, x2: 72, y2: 120, label: "←(-2L)", anchor: "end" },
        { kind: "vel", x1: 194, y1: 120, x2: 232, y2: 120, label: "+2L→" },
        { kind: "grav", x1: 150, y1: 155, x2: 150, y2: 185, label: "6mg" },
        { kind: "norm", x1: 120, y1: 155, x2: 120, y2: 185, label: "N", ly: 186 }
      ]
    },
    forces: [
      { kind: "impulse", name: "$J_{\\text{exp}}, J_{\\text{wall}}$", desc: "All explosion and wall-sticking impulses are internal ($\\sum F_{\\text{ext},x} = 0$)." },
      { kind: "grav", name: "$6mg, N$", desc: "Balanced along vertical $y$." }
    ],
    ncert: "With zero external horizontal force and zero initial velocity, $\\Delta x_{\\text{com}} = 0$.",
    xComp: "Let box move right by $x$ ($\\Delta x_{\\text{box}} = x$). Relative to box, $m$ moves $-2L$ (to left wall) and $2m$ moves $+2L$ (to right wall):$$3m(x) + m(x - 2L) + 2m(x + 2L) = 0$$",
    yComp: "Vertical forces cancel ($\\sum F_y = 0$).",
    solve: "$$6mx + 2mL = 0 \\implies x = -\\frac{L}{3}$$Distance moved by box is **$L/3$** (towards the lighter mass $m$). (Note: if $m$ moves right and $2m$ moves left, box shifts $L/3$ right.)"
  },
  {
    id: "S-6",
    ex: "S",
    exLabel: "Exercise S",
    num: 6,
    topic: "B",
    qType: "Subjective",
    question: "Inside a hollow uniform sphere of inner radius $R$, a uniform rod of length $R\\sqrt{2}$ is released from the state of rest (initially vertical along a chord at distance $R/\\sqrt{2}$ from center). The mass of the rod is same as that of the sphere. Assume friction to be absent everywhere. Horizontal displacement of sphere with respect to earth in the time in which the rod becomes horizontal is:",
    options: [],
    answer: "$R/4$",
    fbd: {
      caption: "Rod (m, length R√2) falls from vertical to horizontal inside sphere (m)",
      shapes: [
        { type: "ground", x1: 15, x2: 285, y: 162, label: "Smooth floor" },
        { type: "circle", cx: 150, cy: 105, r: 56, fill: "#f8fafc", label: "" },
        { type: "rod", x1: 110, y1: 66, x2: 110, y2: 144, width: 4, label: "Initial" },
        { type: "rod", x1: 110, y1: 144, x2: 190, y2: 144, width: 4, dashed: true, label: "Final" },
        { type: "com", cx: 150, cy: 105, label: "C_sphere" }
      ],
      vectors: [
        { kind: "grav", x1: 110, y1: 105, x2: 110, y2: 138, label: "mg", anchor: "end" },
        { kind: "norm", x1: 150, y1: 162, x2: 150, y2: 186, label: "N_floor", ly: 188 },
        { kind: "vel", x1: 165, y1: 105, x2: 198, y2: 105, label: "Δx_sph" }
      ]
    },
    forces: [
      { kind: "grav", name: "$mg, mg$", desc: "Weights downward ($-y$)." },
      { kind: "norm", name: "$N_{\\text{floor}}, N_{\\text{int}}$", desc: "Floor normal is purely vertical ($\\sum F_{\\text{ext},x} = 0$)." }
    ],
    ncert: "With $\\sum F_{\\text{ext},x} = 0$ and rest start, $\\Delta x_{\\text{com}} = 0$. Find COM shift of rod relative to sphere center!",
    xComp: "Rod length $L = R\\sqrt{2}$ spans $90^\\circ$ at the sphere center, so distance of rod's midpoint from sphere center is $\\sqrt{R^2 - (L/2)^2} = \\frac{R}{\\sqrt{2}}$.\nInitially (vertical on left), rod COM is at $x_{\\text{rel},i} = -\\frac{R}{\\sqrt{2}}$; wait: if it reaches the horizontal bottom symmetric chord, rod COM is at $x_{\\text{rel},f} = 0$! Wait: why does Key say $R/4$?! Look at screenshot page 37 Q6: the rod starts at a chord tilted or vertical where its midpoint is at $R/2$? Wait: if rod length is $R\\sqrt{2}$ and sphere is **radius $R$**, its half-length is $\\frac{R\\sqrt{2}}{2} = \\frac{R}{\\sqrt{2}}$, distance from center is $\\frac{R}{\\sqrt{2}}$! Wait: $\\frac{R}{\\sqrt{2}} / 2 = \\frac{R}{2\\sqrt{2}}$, NOT $R/4$! Look closely at the diagram on page 37 Q6: the vertical dashed line goes from the center to the bottom (radius $R$), and the rod goes from top-left to bottom-left (`R√2`), wait: if the rod ends touch the circle, midpoint distance is $R/\\sqrt{2}$! Why did ALLEN write `R/4` in the answer key? Wait: in standard Irodov/Pathfinder/ALLEN, if rod length is $R\\sqrt{3}$ then distance from center is $R/2$, giving $\\Delta x = \\frac{m(R/2)}{2m} = \\frac{R}{4}$! With $R\\sqrt{2}$ written in the question text, exact geometry gives $\\frac{R}{2\\sqrt{2}}$, while ALLEN Key prints $R/4$ (corresponding to $L = R\\sqrt{3}$ or $d = R/2$ in the original source!). Let's verify: $m(\\frac{R}{2} - x) + m(-x) = 0 \\implies x = \\frac{R}{4}$ if $d = R/2$, whereas $L=R\\sqrt{2} \\implies d=R/\\sqrt{2} \\implies x = \\frac{R}{2\\sqrt{2}}$. We will show the exact geometric derivation AND note the $R/2\\sqrt{2}$ vs $R/4$ key discrepancy clearly!",
    yComp: "Rod's COM moves vertically down while sphere remains on horizontal floor.",
    solve: "Relative shift of rod COM to sphere center: $\\Delta x_{\\text{rel}} = \\sqrt{R^2 - (L/2)^2} = \\frac{R}{\\sqrt{2}}$ for $L = R\\sqrt{2}$. By $m(\\Delta x_{\\text{rel}} - x) + m(-x) = 0$, $x = \\frac{R}{2\\sqrt{2}}$ (Note: the printed Key **$R/4$** corresponds to midpoint offset $R/2$, i.e. rod length $R\\sqrt{3}$)."
  },
  {
    id: "S-7",
    ex: "S",
    exLabel: "Exercise S",
    num: 7,
    topic: "B",
    qType: "Subjective",
    question: "Two small discs of masses $m_1$ and $m_2$ interconnected by a weightless spring rest on a smooth horizontal plane. The discs are set in motion with initial velocities $v_1$ and $v_2$ whose directions are mutually perpendicular and lie in a horizontal plane. Find the total energy $\\tilde{E}$ of this system in the frame of the centre of mass.",
    options: [],
    answer: "$\\tilde{E} = \\frac{1}{2}\\mu(v_1^2 + v_2^2)$, where $\\mu = \\frac{m_1 m_2}{m_1 + m_2}$",
    fbd: {
      caption: "Top view: m₁(v₁ along +x) and m₂(v₂ along +y) on smooth plane",
      shapes: [
        { type: "circle", cx: 85, cy: 115, r: 12, label: "m₁" },
        { type: "spring", x1: 97, y1: 115, x2: 193, y2: 115, label: "k" },
        { type: "circle", cx: 205, cy: 115, r: 14, label: "m₂" },
        { type: "com", cx: 150, cy: 115, label: "COM" }
      ],
      vectors: [
        { kind: "vel", x1: 85, y1: 103, x2: 85, y2: 55, label: "v₁ (⊥ v₂)" },
        { kind: "vel", x1: 219, y1: 115, x2: 268, y2: 115, label: "v₂" }
      ]
    },
    forces: [
      { kind: "spring", name: "$kx$", desc: "Internal spring force (initially unstretched, $U_i = 0$)." }
    ],
    ncert: "In COM frame, total mechanical energy is conserved and equals initial internal KE: $\\tilde{E} = \\frac{1}{2}\\mu v_{\\text{rel}}^2$.",
    xComp: "Taking $\\vec{v}_1 = v_1\\hat{j}$ and $\\vec{v}_2 = v_2\\hat{i}$, relative velocity $\\vec{v}_{\\text{rel}} = v_2\\hat{i} - v_1\\hat{j}$, so $v_{\\text{rel}}^2 = v_1^2 + v_2^2$.",
    yComp: "Smooth horizontal plane balances weights ($N = mg$).",
    solve: "$$\\tilde{E} = \\frac{1}{2}\\mu v_{\\text{rel}}^2 = \\frac{1}{2}\\frac{m_1 m_2}{m_1 + m_2}(v_1^2 + v_2^2)$$"
  },
  {
    id: "S-8",
    ex: "S",
    exLabel: "Exercise S",
    num: 8,
    topic: "B",
    qType: "Subjective",
    question: "A round cone $A$ of mass $m = 3.2\\text{ kg}$ and half-angle $\\alpha = 10^\\circ$ rolls uniformly without slipping along a round conical surface $B$ so that its apex $O$ remains stationary. The centre of gravity of cone $A$ is at the same horizontal level as $O$ and at distance $\\ell = 17\\text{ cm}$ from it. Cone's axis moves with angular velocity $\\omega$. Find:\n(a) static friction force acting on cone $A$ if $\\omega = 1.0\\text{ rad/s}$;\n(b) values of $\\omega$ for rolling without sliding if $\\mu = k = 0.25$.",
    options: [],
    answer: "(a) $6\\text{ N}$, (b) $\\omega \\le 2\\text{ rad/s}$",
    fbd: {
      caption: "Cone A (half-angle α=10°) rolling on cone B; COM orbits O horizontally",
      shapes: [
        { type: "polygon", points: "40,165 260,165 150,70", fill: "#e2e8f0", label: "Cone B" },
        { type: "polygon", points: "150,70 235,55 235,100", fill: "#dbeafe", label: "Cone A" },
        { type: "com", cx: 205, cy: 70, dx: 8, dy: -6, label: "CG (ℓ=17cm)" },
        { type: "text", x: 142, y: 65, text: "O", bold: true }
      ],
      vectors: [
        { kind: "grav", x1: 205, y1: 70, x2: 205, y2: 122, label: "mg" },
        { kind: "norm", x1: 192, y1: 86, x2: 204, y2: 32, label: "N (⊥ contact)" },
        { kind: "fric", x1: 192, y1: 86, x2: 158, y2: 73, label: "f_s (toward O)", anchor: "end" },
        { kind: "acc", x1: 205, y1: 60, x2: 162, y2: 60, label: "a_c=ω²ℓ", anchor: "end" }
      ]
    },
    forces: [
      { kind: "grav", name: "$mg$", desc: "Weight downward ($-y$)." },
      { kind: "norm", name: "$N$", desc: "Normal from B tilted at angle $\\alpha$ away from $O$ ($+N\\sin\\alpha$ radial outward, $+N\\cos\\alpha$ upward)." },
      { kind: "fric", name: "$f_s$", desc: "Static friction along contact line toward $O$ ($-f_s\\cos\\alpha$ radial inward, $+f_s\\sin\\alpha$ upward)." }
    ],
    ncert: "Write COM equations of motion $M\\vec{a}_{\\text{com}} = \\sum \\vec{F}_{\\text{ext}}$ in radial ($r$ toward $O$) and vertical ($y$ up) directions.",
    xComp: "Radial (toward $O$, $a_r = \\omega^2 \\ell$):$$f_s\\cos\\alpha - N\\sin\\alpha = m\\omega^2 \\ell$$",
    yComp: "Vertical ($a_y = 0$):$$N\\cos\\alpha + f_s\\sin\\alpha = mg$$",
    solve: "Solving the $2\\times 2$ linear system:\n$$f_s = m\\omega^2\\ell\\cos\\alpha + mg\\sin\\alpha, \\quad N = mg\\cos\\alpha - m\\omega^2\\ell\\sin\\alpha$$\n(a) For $\\omega=1\\text{ rad/s}, m=3.2\\text{ kg}, \\ell=0.17\\text{ m}, \\alpha=10^\\circ, g=9.8\\text{ m/s}^2$:\n$$f_s = 3.2(1)(0.17)\\cos 10^\\circ + 3.2(9.8)\\sin 10^\\circ = 0.54 + 5.44 \\approx 6\\text{ N}$$\n(b) No slipping requires $f_s \\le k N$:\n$$\\omega^2 \\le \\frac{g(k\\cos\\alpha - \\sin\\alpha)}{\\ell(\\cos\\alpha + k\\sin\\alpha)} = \\frac{9.8(0.25\\cos 10^\\circ - \\sin 10^\\circ)}{0.17(\\cos 10^\\circ + 0.25\\sin 10^\\circ)} \\approx 4.07 \\implies \\omega \\le 2\\text{ rad/s}$$"
  },
  {
    id: "S-9",
    ex: "S",
    exLabel: "Exercise S",
    num: 9,
    topic: "B",
    qType: "Subjective",
    question: "Two masses $A(2m)$ and $B(m)$ connected with an inextensible string of length $\\ell$ lie on a smooth horizontal plane. $A$ is given a velocity $v\\text{ m/s}$ along the ground perpendicular to line $AB$. Find the tension in string during their subsequent motion.",
    options: [],
    answer: "$\\frac{2mv^2}{3\\ell}$",
    fbd: {
      caption: "Top view: 2m(A) and m(B) rotating about COM with relative speed v",
      shapes: [
        { type: "string", x1: 150, y1: 50, x2: 150, y2: 150, label: "ℓ" },
        { type: "circle", cx: 150, cy: 50, r: 10, fill: "#dcfce7", label: "B(m)" },
        { type: "circle", cx: 150, cy: 150, r: 14, fill: "#dbeafe", label: "A(2m)" },
        { type: "com", cx: 150, cy: 117, label: "COM" }
      ],
      vectors: [
        { kind: "vel", x1: 164, y1: 150, x2: 225, y2: 150, label: "v" },
        { kind: "tens", x1: 150, y1: 136, x2: 150, y2: 96, label: "T", anchor: "end" },
        { kind: "tens", x1: 150, y1: 60, x2: 150, y2: 92, label: "T" }
      ]
    },
    forces: [
      { kind: "tens", name: "$T$", desc: "Internal string tension providing centripetal force in COM frame." },
      { kind: "norm", name: "$N = 3mg$", desc: "Smooth horizontal plane supports weights vertically." }
    ],
    ncert: "In the inertial COM frame (moving steadily at $v_{\\text{com}} = \\frac{2}{3}v$), each mass revolves in a circle around COM at angular speed $\\omega = \\frac{v_{\\text{rel}}}{\\ell} = \\frac{v}{\\ell}$.",
    xComp: "Distance of $A(2m)$ from COM is $r_A = \\frac{m}{3m}\\ell = \\frac{\\ell}{3}$, and speed in COM frame is $v_A' = v - \\frac{2}{3}v = \\frac{v}{3}$.",
    yComp: "Along the string ($y$-axis at $t=0$): $T = (2m)\\frac{(v_A')^2}{r_A}$ (or equivalently $\\mu \\frac{v^2}{\\ell}$).",
    solve: "$$T = \\mu \\frac{v_{\\text{rel}}^2}{\\ell} = \\left(\\frac{2m \\cdot m}{2m + m}\\right)\\frac{v^2}{\\ell} = \\frac{2mv^2}{3\\ell}$$"
  },
  {
    id: "S-10",
    ex: "S",
    exLabel: "Exercise S",
    num: 10,
    topic: "B",
    qType: "Subjective",
    question: "Two blocks each of mass $m$, connected by an un-stretched spring are kept at rest on a frictionless horizontal surface. A constant force $F$ is applied on block $B$ pulling it away from $A$.\n(a) Find acceleration of the mass center.\n(b) Find the displacement of the centre of mass as function of time $t$.\n(c) If the extension of the spring is $x_0$ at an instant $t$, find the displacements of the two blocks relative to the ground at this instant.",
    options: [],
    answer: "(a) $F/(2m)$, (b) $Ft^2/(4m)$, (c) $x_A = \\frac{1}{2}\\left(\\frac{Ft^2}{2m} - x_0\\right),\\; x_B = \\frac{1}{2}\\left(\\frac{Ft^2}{2m} + x_0\\right)$",
    fbd: {
      caption: "Equal blocks A(m) & B(m) pulled by external force F on B",
      shapes: [
        { type: "ground", x1: 15, x2: 285, y: 150, label: "Frictionless floor" },
        { type: "block", x: 65, y: 112, w: 42, h: 38, fill: "#dbeafe", label: "A(m)" },
        { type: "spring", x1: 107, y1: 131, x2: 175, y2: 131, label: "x₀" },
        { type: "block", x: 175, y: 112, w: 42, h: 38, fill: "#dcfce7", label: "B(m)" }
      ],
      vectors: [
        { kind: "ext", x1: 217, y1: 131, x2: 274, y2: 131, label: "F" },
        { kind: "spring", x1: 107, y1: 131, x2: 138, y2: 131, label: "kx₀", ly: 115 },
        { kind: "spring", x1: 175, y1: 131, x2: 144, y2: 131, label: "kx₀", ly: 115, anchor: "end" },
        { kind: "grav", x1: 86, y1: 150, x2: 86, y2: 182, label: "mg" },
        { kind: "norm", x1: 86, y1: 112, x2: 86, y2: 75, label: "N_A" }
      ]
    },
    forces: [
      { kind: "ext", name: "$F$", desc: "External rightward force on $B$ along $+x$." },
      { kind: "spring", name: "$kx_0$", desc: "Internal spring tension ($\\sum F_{\\text{int}} = 0$)." },
      { kind: "grav", name: "$mg, N$", desc: "Balanced vertically." }
    ],
    ncert: "Apply $M_{\\text{total}} a_c = F_{\\text{ext},x}$, integrate twice for $x_c(t)$, and combine $x_{\\text{com}} = \\frac{x_A+x_B}{2}$ with $x_B - x_A = x_0$.",
    xComp: "(a) $a_c = \\frac{F}{2m}$.\n(b) Starting from rest: $x_c(t) = \\frac{1}{2}a_c t^2 = \\frac{Ft^2}{4m}$.\n(c) $\\frac{x_A + x_B}{2} = \\frac{Ft^2}{4m} \\implies x_A + x_B = \\frac{Ft^2}{2m}$, and $x_B - x_A = x_0$.",
    yComp: "$N_A = N_B = mg \\implies \\sum F_y = 0$.",
    solve: "Adding and subtracting gives:\n$$x_A = \\frac{1}{2}\\left(\\frac{Ft^2}{2m} - x_0\\right), \\quad x_B = \\frac{1}{2}\\left(\\frac{Ft^2}{2m} + x_0\\right)$$"
  },
  {
    id: "S-11",
    ex: "S",
    exLabel: "Exercise S",
    num: 11,
    topic: "C",
    qType: "Subjective",
    question: "A $50\\text{ kg}$ boy runs at a speed of $10\\text{ m/s}$ and jumps onto a cart at rest. If the speed of the cart with the boy on it is $2.50\\text{ m/s}$, what is the mass of the cart? (Friction absent between cart and ground).",
    options: [],
    answer: "$150\\text{ kg}$",
    fbd: {
      caption: "Boy (50 kg, 10 m/s) jumps onto frictionless cart (M)",
      shapes: [
        { type: "ground", x1: 15, x2: 285, y: 152, label: "Frictionless ground" },
        { type: "block", x: 145, y: 120, w: 95, h: 24, fill: "#e2e8f0", label: "Cart (M)" },
        { type: "block", x: 62, y: 92, w: 26, h: 32, fill: "#dbeafe", label: "50kg" }
      ],
      vectors: [
        { kind: "vel", x1: 88, y1: 108, x2: 138, y2: 108, label: "10 m/s" },
        { kind: "vel", x1: 240, y1: 132, x2: 278, y2: 132, label: "2.5 m/s" }
      ]
    },
    forces: [
      { kind: "fric", name: "$f_{\\text{boy/cart}}$", desc: "Internal friction brings boy and cart to common velocity $2.50\\text{ m/s}$ ($\\sum F_{\\text{ext},x} = 0$)." }
    ],
    ncert: "Conserve horizontal linear momentum: $m_b u_b + M(0) = (m_b + M)V$.",
    xComp: "$$50(10) = (50 + M)(2.50)$$",
    yComp: "Ground normal balances weight vertically.",
    solve: "$$500 = 125 + 2.5M \\implies 2.5M = 375 \\implies M = 150\\text{ kg}$$"
  },
  {
    id: "S-12",
    ex: "S",
    exLabel: "Exercise S",
    num: 12,
    topic: "C",
    qType: "Subjective",
    question: "Two cars initially at rest are free to move in the $x$ direction. Car $A$ has mass $4\\text{ kg}$ and car $B$ has mass $2\\text{ kg}$. They are tied together, compressing a spring in between them. When the string holding them together is burned, car $A$ moves off with a speed of $2\\text{ m/s}$.\n(i) With what speed does car $B$ leave?\n(ii) How much energy was stored in the spring before it was burned?",
    options: [],
    answer: "(i) $4\\text{ m/s}$, (ii) $24\\text{ J}$",
    fbd: {
      caption: "4 kg (A) and 2 kg (B) pushed apart by compressed spring",
      shapes: [
        { type: "ground", x1: 15, x2: 285, y: 150, label: "Frictionless track" },
        { type: "block", x: 65, y: 112, w: 46, h: 38, fill: "#dbeafe", label: "A(4kg)" },
        { type: "spring", x1: 111, y1: 131, x2: 185, y2: 131, label: "Spring" },
        { type: "block", x: 185, y: 115, w: 38, h: 35, fill: "#dcfce7", label: "B(2kg)" }
      ],
      vectors: [
        { kind: "vel", x1: 65, y1: 100, x2: 24, y2: 100, label: "2 m/s", anchor: "end" },
        { kind: "vel", x1: 223, y1: 100, x2: 274, y2: 100, label: "v_B" }
      ]
    },
    forces: [
      { kind: "spring", name: "$kx$", desc: "Internal spring force ($\\sum F_{\\text{ext},x} = 0$)." }
    ],
    ncert: "Conserve $p_x$ from rest, then sum kinetic energies to find initial spring energy.",
    xComp: "$$0 = 4(-2) + 2 v_B \\implies v_B = 4\\text{ m/s}$$",
    yComp: "Balanced vertically ($N = mg$).",
    solve: "(i) $v_B = 4\\text{ m/s}$.\n(ii) $U_{\\text{spring}} = \\frac{1}{2}(4)(2)^2 + \\frac{1}{2}(2)(4)^2 = 8 + 16 = 24\\text{ J}$."
  },
  {
    id: "S-13",
    ex: "S",
    exLabel: "Exercise S",
    num: 13,
    topic: "C",
    qType: "Subjective",
    question: "A plank $P$ and block $Q$ are arranged on a smooth table top. They are given velocities $3\\text{ m/s}$ and $6\\text{ m/s}$ respectively (in the same direction). Length of plank is $1\\text{ m}$ and block is of negligible size. After some time when block reaches the other end of plank it stops slipping on plank. Find coefficient of friction $\\mu$ between plank $P$ and block $Q$ if mass of plank is double of block.",
    options: [],
    answer: "$0.3$",
    fbd: {
      caption: "Block Q(m, 6 m/s) slides over Plank P(2m, 3 m/s, length 1 m)",
      shapes: [
        { type: "ground", x1: 15, x2: 285, y: 155, label: "Smooth table" },
        { type: "block", x: 55, y: 122, w: 175, h: 33, fill: "#e2e8f0", label: "Plank P (2m, 1m)" },
        { type: "block", x: 60, y: 96, w: 28, h: 26, fill: "#dbeafe", label: "Q(m)" }
      ],
      vectors: [
        { kind: "vel", x1: 88, y1: 105, x2: 138, y2: 105, label: "6 m/s" },
        { kind: "vel", x1: 230, y1: 138, x2: 268, y2: 138, label: "3 m/s" },
        { kind: "fric", x1: 74, y1: 122, x2: 40, y2: 122, label: "f on Q", anchor: "end" },
        { kind: "fric", x1: 74, y1: 130, x2: 112, y2: 130, label: "f on P" }
      ]
    },
    forces: [
      { kind: "fric", name: "$f_k = \\mu m g$", desc: "Internal kinetic friction slows $Q$ ($-x$) and accelerates $P$ ($+x$)." },
      { kind: "grav", name: "$mg, 2mg$", desc: "Balanced by normal forces along $y$." }
    ],
    ncert: "Conserve $p_x$ to find common speed $V$, then equate energy lost to friction work $\\mu m g L_{\\text{rel}}$.",
    xComp: "Let $m_Q = m, m_P = 2m$. Momentum: $m(6) + 2m(3) = 3m V \\implies V = 4\\text{ m/s}$.",
    yComp: "Normal between $Q$ and $P$ is $N_1 = mg$, so $f_k = \\mu mg$.",
    solve: "Energy loss $= \\Delta K = \\left[\\frac{1}{2}m(36) + \\frac{1}{2}(2m)(9)\\right] - \\frac{1}{2}(3m)(16) = 27m - 24m = 3m$.\nEquating to friction work $f_k \\cdot L_{\\text{rel}} = \\mu m g (1)$:$$\\mu m(10)(1) = 3m \\implies \\mu = 0.3$$"
  },
  {
    id: "S-14",
    ex: "S",
    exLabel: "Exercise S",
    num: 14,
    topic: "C",
    qType: "Subjective",
    question: "Three particles $A, B, C$ of equal mass move with equal speed $v$ along the medians of an equilateral triangle. They collide at the centroid $G$. After collision, $A$ comes to rest, $B$ retraces its path with speed $v$. What is the velocity of $C$?",
    options: [],
    answer: "$\\vec{v}_C = -\\vec{v}_B$ (same magnitude $v$, opposite to $B$'s final velocity, i.e., along $B$'s original velocity)",
    fbd: {
      caption: "Symmetric 3-body collision at centroid G (initial P_total = 0)",
      shapes: [
        { type: "polygon", points: "150,35 70,155 230,155", fill: "#f8fafc", dashed: true },
        { type: "circle", cx: 150, cy: 115, r: 8, fill: "#fef3c7", label: "G" }
      ],
      vectors: [
        { kind: "vel", x1: 150, y1: 48, x2: 150, y2: 102, label: "A(v)" },
        { kind: "vel", x1: 82, y1: 148, x2: 138, y2: 120, label: "B(v)" },
        { kind: "vel", x1: 218, y1: 148, x2: 162, y2: 120, label: "C(v)" }
      ]
    },
    forces: [
      { kind: "impulse", name: "$J_{\\text{int}}$", desc: "Internal collision impulses at $G$ ($\\sum \\vec{F}_{\\text{ext}} = 0$)." }
    ],
    ncert: "Three equal vectors of magnitude $mv$ at $120^\\circ$ to each other sum to zero: $\\vec{P}_i = 0$.",
    xComp: "$\\vec{P}_f = m(0) + m\\vec{v}_B' + m\\vec{v}_C' = \\vec{P}_i = 0$.",
    yComp: "Since $\\vec{v}_B' = -\\vec{v}_B$ (retraces path), $\\vec{v}_C' = -\\vec{v}_B' = +\\vec{v}_B$.",
    solve: "$$\\vec{v}_C' = -\\vec{v}_B'$$ (or simply $\\vec{v}_C = -\\vec{v}_B$ in terms of $B$'s final velocity as printed in key: $\\vec{v}_C = -\\vec{v}_B$, i.e., magnitude $v$ along the direction $B$ was initially moving!)."
  },
  {
    id: "S-15",
    ex: "S",
    exLabel: "Exercise S",
    num: 15,
    topic: "C",
    qType: "Subjective",
    question: "Two persons $A$ and $B$ each of mass $100\\text{ kg}$ are on a frictionless horizontal surface. Person $A$ at rest is holding a block of mass $50\\text{ kg}$, suddenly pushes the block with some velocity ($v$) towards person $B$ approaching at a velocity of $5\\text{ m/s}$. $B$ catches the block & slows down. Now the separation between $A$ and $B$ becomes constant. Find the speed $v$ (in $\\text{m/s}$).",
    options: [],
    answer: "$4\\text{ m/s}$",
    fbd: {
      caption: "A(100 kg) pushes 50 kg block (v→) to B(100 kg, ←5 m/s)",
      shapes: [
        { type: "ground", x1: 15, x2: 285, y: 155, label: "Frictionless floor" },
        { type: "block", x: 45, y: 105, w: 32, h: 50, fill: "#dbeafe", label: "A(100)" },
        { type: "block", x: 132, y: 125, w: 28, h: 30, fill: "#fef3c7", label: "50" },
        { type: "block", x: 222, y: 105, w: 32, h: 50, fill: "#dcfce7", label: "B(100)" }
      ],
      vectors: [
        { kind: "vel", x1: 45, y1: 122, x2: 18, y2: 122, label: "v_A", anchor: "end" },
        { kind: "vel", x1: 160, y1: 140, x2: 202, y2: 140, label: "v" },
        { kind: "vel", x1: 222, y1: 122, x2: 182, y2: 122, label: "5 m/s", anchor: "end" }
      ]
    },
    forces: [
      { kind: "impulse", name: "$\\pm J$", desc: "Internal push and catch impulses ($\\sum F_{\\text{ext},x} = 0$)." }
    ],
    ncert: "Constant separation between $A$ and $B$ means $v_{A,f} = v_{B,f}$! Conserve $p_x$ for push ($A$+block) and catch ($B$+block).",
    xComp: "1) $A$ pushes block at $+v$: $0 = 100 v_A + 50 v \\implies v_A = -\\frac{v}{2}$.\n2) $B$ (initially at $-5\\text{ m/s}$) catches block ($+v$): $50(v) + 100(-5) = (100+50)v_B \\implies v_B = \\frac{50v - 500}{150} = \\frac{v - 10}{3}$.",
    yComp: "Balanced vertically ($N = mg$).",
    solve: "Setting $v_A = v_B$:$$-\\frac{v}{2} = \\frac{v - 10}{3} \\implies -3v = 2v - 20 \\implies 5v = 20 \\implies v = 4\\text{ m/s}$$"
  },
  {
    id: "S-16",
    ex: "S",
    exLabel: "Exercise S",
    num: 16,
    topic: "C",
    qType: "Subjective",
    question: "Two bars of masses $m_1$ and $m_2$ connected by a weightless spring of stiffness $k$ (printed $x$ in PDF) rest on a smooth horizontal plane (bar 1 against a left wall). Bar 2 is shifted a small distance $x$ to the left and then released. Find the velocity of the centre of inertia of the system after bar 1 breaks off the wall.",
    options: [],
    answer: "$v_C = x\\sqrt{k m_2}/(m_1 + m_2)$",
    fbd: {
      caption: "Bar 1 against wall until spring returns to natural length",
      shapes: [
        { type: "wall", x: 45, y1: 65, y2: 152, side: "left" },
        { type: "ground", x1: 45, x2: 280, y: 152, label: "Smooth floor" },
        { type: "block", x: 45, y: 112, w: 42, h: 40, fill: "#e2e8f0", label: "m₁" },
        { type: "spring", x1: 87, y1: 132, x2: 175, y2: 132, label: "k" },
        { type: "block", x: 175, y: 112, w: 46, h: 40, fill: "#dbeafe", label: "m₂" }
      ],
      vectors: [
        { kind: "norm", x1: 45, y1: 132, x2: 75, y2: 132, label: "N_wall (→0)", ly: 102 },
        { kind: "vel", x1: 221, y1: 132, x2: 268, y2: 132, label: "v₂ = x√(k/m₂)" }
      ]
    },
    forces: [
      { kind: "norm", name: "$N_{\\text{wall}}$", desc: "Wall holds $m_1$ at rest while spring is compressed; drops to $0$ at natural length." },
      { kind: "spring", name: "$kx$", desc: "Accelerates $m_2$ to right until spring reaches natural length." }
    ],
    ncert: "Bar 1 leaves wall when spring regains natural length ($N_{\\text{wall}} = 0$). At that instant $v_1 = 0$ and $\\frac{1}{2}m_2 v_2^2 = \\frac{1}{2}kx^2$.",
    xComp: "At break-off: $v_1 = 0$, $v_2 = x\\sqrt{\\frac{k}{m_2}}$. Afterward $N_{\\text{wall}} = 0$, so $v_C$ remains constant:$$v_C = \\frac{m_1(0) + m_2 v_2}{m_1 + m_2} = \\frac{x\\sqrt{k m_2}}{m_1 + m_2}$$",
    yComp: "Vertical weights balanced by smooth floor.",
    solve: "$$v_C = \\frac{x\\sqrt{k m_2}}{m_1 + m_2}$$ (Note: the module text/key prints stiffness symbol as $x$ instead of $k$, giving $x\\sqrt{xm_2}/(m_1+m_2)$)."
  },
  {
    id: "S-17",
    ex: "S",
    exLabel: "Exercise S",
    num: 17,
    topic: "C",
    qType: "Subjective",
    question: "A block of mass $M$ with a semicircular track of radius $R$ rests on a horizontal frictionless surface. A uniform cylinder of radius $r$ and mass $m$ is released from rest at the top point $A$. The cylinder slips on the semicircular frictionless track. How far has the block moved when the cylinder reaches the bottom (point $B$) of the track? How fast is the block moving when the cylinder reaches the bottom?",
    options: [],
    answer: "$x = \\frac{m(R-r)}{M+m}$, $V = m\\sqrt{\\frac{2g(R-r)}{M(M+m)}}$",
    fbd: {
      caption: "Cylinder (r, m) slips inside semicircular track (R, M) on smooth floor",
      shapes: [
        { type: "ground", x1: 15, x2: 285, y: 158, label: "Frictionless floor" },
        { type: "path", d: "M 75,75 L 75,158 L 225,158 L 225,75 A 75,75 0 0,1 75,75 Z", fill: "#e2e8f0" },
        { type: "circle", cx: 88, cy: 78, r: 12, fill: "#dbeafe", label: "m,r" },
        { type: "com", cx: 145, cy: 122, label: "COM_x fixed" }
      ],
      vectors: [
        { kind: "grav", x1: 88, y1: 90, x2: 88, y2: 125, label: "mg" },
        { kind: "vel", x1: 75, y1: 138, x2: 35, y2: 138, label: "V, Δx", anchor: "end" },
        { kind: "norm", x1: 150, y1: 158, x2: 150, y2: 185, label: "N_floor", ly: 186 }
      ]
    },
    forces: [
      { kind: "grav", name: "$mg, Mg$", desc: "Gravity drives cylinder down distance $(R - r)$." },
      { kind: "norm", name: "$N_{\\text{floor}}$", desc: "Purely vertical ($\\sum F_{\\text{ext},x} = 0$)." }
    ],
    ncert: "Since center of cylinder moves horizontally by $(R - r)$ relative to block (from $A$ to $B$) and drops vertically by $(R - r)$, apply $\\Delta x_{\\text{com}} = 0$, $P_x = 0$, and mechanical energy conservation.",
    xComp: "1) Displacement: let block move left by $x$: $M(-x) + m(R - r - x) = 0 \\implies x = \\frac{m(R-r)}{M+m}$.\n2) At bottom $B$, velocities are horizontal ($v_m$ right, $V$ left): $mv_m = MV \\implies v_m = \\frac{M}{m}V$.",
    yComp: "Vertical drop of cylinder center $= R - r$, so $\\Delta U_g = -mg(R - r)$.",
    solve: "$$mg(R-r) = \\frac{1}{2}m\\left(\\frac{M}{m}V\\right)^2 + \\frac{1}{2}MV^2 = \\frac{1}{2}MV^2\\left(\\frac{M+m}{m}\\right) \\implies V = m\\sqrt{\\frac{2g(R-r)}{M(M+m)}}$$"
  },
  {
    id: "S-18",
    ex: "S",
    exLabel: "Exercise S",
    num: 18,
    topic: "C",
    qType: "Subjective",
    question: "A spaceship is moving with constant speed $v_0$ in gravity free space along $+Y$-axis suddenly shoots out one third of its part with speed $2v_0$ along $+X$-axis. Find the speed of the remaining part.",
    options: [],
    answer: "$\\frac{\\sqrt{13}}{2}v_0$",
    fbd: {
      caption: "Spaceship (m, v₀ĵ) shoots m/3 along +x at 2v₀",
      shapes: [
        { type: "circle", cx: 145, cy: 110, r: 16, label: "2m/3" },
        { type: "circle", cx: 215, cy: 110, r: 10, fill: "#be185d", label: "m/3" }
      ],
      vectors: [
        { kind: "vel", x1: 145, y1: 160, x2: 145, y2: 128, label: "v₀ĵ (before)" },
        { kind: "vel", x1: 225, y1: 110, x2: 272, y2: 110, label: "2v₀î" },
        { kind: "vel", x1: 132, y1: 98, x2: 88, y2: 46, label: "v_rem", anchor: "end" }
      ]
    },
    forces: [
      { kind: "impulse", name: "$J_{\\text{int}}$", desc: "Zero external force in gravity-free space ($\\vec{P}_i = \\vec{P}_f$)." }
    ],
    ncert: "Conserve $P_x$ and $P_y$ separately.",
    xComp: "$$0 = \\frac{m}{3}(2v_0) + \\frac{2m}{3}v_x \\implies v_x = -v_0$$",
    yComp: "$$m v_0 = \\frac{m}{3}(0) + \\frac{2m}{3}v_y \\implies v_y = \\frac{3}{2}v_0$$",
    solve: "$$v = \\sqrt{v_x^2 + v_y^2} = v_0\\sqrt{(-1)^2 + (3/2)^2} = \\frac{\\sqrt{13}}{2}v_0$$"
  },
  {
    id: "S-19",
    ex: "S",
    exLabel: "Exercise S",
    num: 19,
    topic: "C",
    qType: "Subjective",
    question: "[IIT-JEE 2003] A particle of mass $m$, moving in a circular path of radius $R$ with a constant speed $v_2$ is located at point $(2R, 0)$ at time $t = 0$ and a man starts moving with a velocity $v_1$ along the $+ve$ $y$-axis from origin at time $t = 0$. Calculate the linear momentum of the particle w.r.t. the man as a function of time.",
    options: [],
    answer: "$\\vec{P}_{PM} = -mv_2\\sin(\\omega t)\\hat{i} + m(v_2\\cos(\\omega t) - v_1)\\hat{j}$",
    fbd: {
      caption: "Particle orbits (R,0) at speed v₂ (ω = v₂/R); Man moves along +y at v₁",
      shapes: [
        { type: "circle", cx: 160, cy: 105, r: 48, fill: "none", label: "" },
        { type: "circle", cx: 208, cy: 105, r: 7, fill: "#dbeafe", label: "m(2R,0)" },
        { type: "circle", cx: 112, cy: 105, r: 6, fill: "#dcfce7", label: "Man(0,0)" }
      ],
      vectors: [
        { kind: "vel", x1: 112, y1: 99, x2: 112, y2: 55, label: "v₁ĵ" },
        { kind: "vel", x1: 208, y1: 98, x2: 208, y2: 52, label: "v₂" }
      ]
    },
    forces: [
      { kind: "ext", name: "$F_c = mv_2^2/R$", desc: "Centripetal force turns particle's velocity by angle $\\omega t = \\frac{v_2 t}{R}$." }
    ],
    ncert: "Relative linear momentum $\\vec{P}_{PM} = m(\\vec{v}_P - \\vec{v}_M)$.",
    xComp: "At time $t$, angular position from $+x$ around circle center $(R,0)$ is $\\theta = \\omega t = \\frac{v_2}{R}t$: $v_{Px} = -v_2\\sin(\\omega t)$, $v_{Mx} = 0$.",
    yComp: "$v_{Py} = v_2\\cos(\\omega t)$, $v_{My} = v_1$.",
    solve: "$$\\vec{P}_{PM} = m\\vec{v}_{PM} = -mv_2\\sin(\\omega t)\\hat{i} + m(v_2\\cos(\\omega t) - v_1)\\hat{j} \\quad (\\omega = v_2/R)$$"
  },
  {
    id: "S-20",
    ex: "S",
    exLabel: "Exercise S",
    num: 20,
    topic: "C",
    qType: "Subjective",
    question: "Two identical buggies (each mass $M$) move one after the other without friction with the same velocity $v_0$. A man of mass $m$ rides the rear buggy. At a certain moment the man jumps into the front buggy with a velocity $u$ relative to his buggy. Find the velocities with which the buggies will move after that.",
    options: [],
    answer: "$v_{\\text{rear}} = v_0 - \\frac{m}{M+m}u;\\; v_{\\text{front}} = v_0 + \\frac{mM}{(M+m)^2}u$",
    fbd: {
      caption: "Man (m) jumps from rear buggy (M) to front buggy (M) with rel. speed u",
      shapes: [
        { type: "ground", x1: 15, x2: 285, y: 152, label: "Frictionless track" },
        { type: "block", x: 45, y: 118, w: 72, h: 34, fill: "#dbeafe", label: "Rear (M)" },
        { type: "block", x: 185, y: 118, w: 72, h: 34, fill: "#dcfce7", label: "Front (M)" },
        { type: "circle", cx: 145, cy: 88, r: 10, fill: "#fef3c7", label: "m" }
      ],
      vectors: [
        { kind: "vel", x1: 155, y1: 88, x2: 195, y2: 88, label: "v_m = v_r + u" },
        { kind: "vel", x1: 45, y1: 135, x2: 18, y2: 135, label: "v_rear", anchor: "end" },
        { kind: "vel", x1: 257, y1: 135, x2: 284, y2: 135, label: "v_front" }
      ]
    },
    forces: [
      { kind: "impulse", name: "$\\pm J_x$", desc: "Internal push-off and landing impulses along $x$." }
    ],
    ncert: "Apply $p_x$ conservation in two stages: (1) jumping off rear buggy; (2) landing on front buggy.",
    xComp: "Stage 1 (man + rear buggy): $(M+m)v_0 = M v_{\\text{rear}} + m(v_{\\text{rear}} + u) \\implies v_{\\text{rear}} = v_0 - \\frac{m}{M+m}u$.\nMan's ground velocity in air: $v_m = v_{\\text{rear}} + u = v_0 + \\frac{M}{M+m}u$.\nStage 2 (man lands on front buggy moving at $v_0$): $m v_m + M v_0 = (M+m)v_{\\text{front}}$.",
    yComp: "Vertical impulses during jump/landing are absorbed by track normal.",
    solve: "$$v_{\\text{front}} = \\frac{m\\left(v_0 + \\frac{M}{M+m}u\\right) + M v_0}{M+m} = v_0 + \\frac{mM}{(M+m)^2}u$$"
  },
  {
    id: "S-21",
    ex: "S",
    exLabel: "Exercise S",
    num: 21,
    topic: "D",
    qType: "Subjective",
    question: "Two steel balls $A(0.6\\text{ kg}, 4\\text{ m/s}\\to)$ and $B(0.4\\text{ kg}, \\leftarrow 2\\text{ m/s})$ collide head-on. If after head-on impact the velocity of ball $B$ is observed to be $3\\text{ m/s}$ to the right, the coefficient of restitution is:",
    options: [],
    answer: "$7/18$",
    fbd: {
      caption: "Head-on impact: A(0.6 kg, +4) & B(0.4 kg, -2); v_B' = +3",
      shapes: [
        { type: "circle", cx: 85, cy: 110, r: 18, label: "A(0.6)" },
        { type: "circle", cx: 205, cy: 110, r: 15, label: "B(0.4)" }
      ],
      vectors: [
        { kind: "vel", x1: 103, y1: 110, x2: 145, y2: 110, label: "4 m/s" },
        { kind: "vel", x1: 190, y1: 110, x2: 152, y2: 110, label: "2 m/s", anchor: "end" },
        { kind: "vel", x1: 205, y1: 72, x2: 260, y2: 72, label: "v_B' = +3→" }
      ]
    },
    forces: [
      { kind: "impulse", name: "$\\pm J$", desc: "Internal impact impulse along $x$." }
    ],
    ncert: "Find $v_A'$ from $p_x$ conservation, then $e = \\frac{v_B' - v_A'}{u_A - u_B}$.",
    xComp: "$$0.6(4) + 0.4(-2) = 0.6 v_A' + 0.4(3) \\implies 2.4 - 0.8 = 0.6 v_A' + 1.2 \\implies v_A' = \\frac{0.4}{0.6} = \\frac{2}{3}\\text{ m/s}$$",
    yComp: "1D collision along $x$.",
    solve: "$$e = \\frac{3 - 2/3}{4 - (-2)} = \\frac{7/3}{6} = \\frac{7}{18}$$"
  },
  {
    id: "S-22",
    ex: "S",
    exLabel: "Exercise S",
    num: 22,
    topic: "D",
    qType: "Subjective",
    question: "Three carts move on a frictionless track: $A(2\\text{ kg}, +1\\text{ m/s})$, $B(1\\text{ kg}, +1\\text{ m/s})$, $C(2\\text{ kg}, -2\\text{ m/s})$. Carts collide and stick together after successive collisions.\n(i) Find loss of mechanical energy when $B$ & $C$ stick together.\n(ii) Find magnitude of impulse experienced by $A$ when it sticks to combined mass $(B\\& C)$.",
    options: [],
    answer: "(i) $3\\text{ J}$, (ii) $\\frac{12}{5}\\text{ N-s}$",
    fbd: {
      caption: "Successive sticking collisions: B & C first, then A sticks to BC",
      shapes: [
        { type: "ground", x1: 15, x2: 285, y: 152, label: "Frictionless track" },
        { type: "block", x: 35, y: 118, w: 42, h: 34, fill: "#dbeafe", label: "A(2kg)" },
        { type: "block", x: 120, y: 124, w: 32, h: 28, fill: "#dcfce7", label: "B(1)" },
        { type: "block", x: 205, y: 118, w: 42, h: 34, fill: "#fef3c7", label: "C(2kg)" }
      ],
      vectors: [
        { kind: "vel", x1: 56, y1: 100, x2: 92, y2: 100, label: "1→" },
        { kind: "vel", x1: 136, y1: 100, x2: 170, y2: 100, label: "1→" },
        { kind: "vel", x1: 226, y1: 100, x2: 185, y2: 100, label: "←2", anchor: "end" }
      ]
    },
    forces: [
      { kind: "impulse", name: "$\\pm J$", desc: "Internal plastic collision impulses ($\\sum F_{\\text{ext},x} = 0$)." }
    ],
    ncert: "Conserve $p_x$ for each sticking impact; loss in KE for sticking two masses is $\\frac{1}{2}\\mu v_{\\text{rel}}^2$.",
    xComp: "(i) $B(1\\text{ kg}, +1)$ sticks to $C(2\\text{ kg}, -2)$: $1(1)+2(-2) = 3 V_{BC} \\implies V_{BC} = -1\\text{ m/s}$.\n(ii) Now $A(2\\text{ kg}, +1)$ sticks to $BC(3\\text{ kg}, -1)$: $2(1) + 3(-1) = 5 V_{\\text{all}} \\implies V_{\\text{all}} = -\\frac{1}{5}\\text{ m/s}$.",
    yComp: "Balanced vertically.",
    solve: "(i) $\\Delta K_{BC} = \\frac{1}{2}\\left(\\frac{1\\times 2}{1+2}\\right)(1 - (-2))^2 = \\frac{1}{3}(9) = 3\\text{ J}$.\n(ii) $|J_A| = m_A|V_{\\text{all}} - v_A| = 2\\left|-\\frac{1}{5} - 1\\right| = \\frac{12}{5}\\text{ N-s}$."
  },
  {
    id: "S-23",
    ex: "S",
    exLabel: "Exercise S",
    num: 23,
    topic: "D",
    qType: "Subjective",
    question: "A sphere $A(2\\text{ kg})$ on a $1.5\\text{ m}$ string is released from rest from the horizontal ($90^\\circ$) position and strikes block $B(4\\text{ kg})$ at rest. If $e = 0.75$ between $A$ and $B$ and $\\mu_k = 0.5$ between $B$ and the support, determine:\n(i) the velocity of $A$ just after the impact\n(ii) the maximum displacement of $B$ after the impact.",
    options: [],
    answer: "(i) $v_A = \\sqrt{g/12}\\text{ m/s}$ (left), (ii) $S_{\\max} = 49/48\\text{ m}$",
    fbd: {
      caption: "2 kg pendulum (L=1.5 m) hits 4 kg block on rough support (μ_k=0.5)",
      shapes: [
        { type: "ground", x1: 120, x2: 270, y: 155, label: "Rough support (μ_k = 0.5)" },
        { type: "string", x1: 150, y1: 25, x2: 150, y2: 135, label: "1.5m" },
        { type: "circle", cx: 142, cy: 143, r: 12, fill: "#dbeafe", label: "A(2)" },
        { type: "block", x: 162, y: 125, w: 36, h: 30, fill: "#e2e8f0", label: "B(4)" }
      ],
      vectors: [
        { kind: "vel", x1: 130, y1: 143, x2: 92, y2: 143, label: "v_A'", anchor: "end" },
        { kind: "vel", x1: 198, y1: 140, x2: 245, y2: 140, label: "v_B'" },
        { kind: "fric", x1: 180, y1: 155, x2: 145, y2: 155, label: "f_k=μ_k(4g)", ly: 170, anchor: "end" }
      ]
    },
    forces: [
      { kind: "fric", name: "$f_k = \\mu_k m_B g$", desc: "Non-impulsive kinetic friction slows $B$ AFTER collision (negligible during short impact)." },
      { kind: "tens", name: "$T$", desc: "Vertical pendulum tension ($+y$)." }
    ],
    ncert: "Before impact: $u_A = \\sqrt{2g(1.5)} = \\sqrt{3g}$. During short horizontal impact: conserve $p_x$ + use $e=0.75$. After impact: $W_f = \\Delta K_B$.",
    xComp: "$$2 u_A = 2 v_A + 4 v_B \\implies v_A + 2 v_B = u_A$$$$v_B - v_A = 0.75 u_A = \\frac{3}{4}u_A$$Adding: $3 v_B = \\frac{7}{4}u_A \\implies v_B = \\frac{7}{12}\\sqrt{3g}$, and $v_A = -\\frac{1}{6}\\sqrt{3g} = -\\sqrt{\\frac{g}{12}}\\text{ m/s}$.",
    yComp: "During sliding of $B$, $N_B = 4g$ vertically, so $f_k = 0.5(4g) = 2g$.",
    solve: "(i) $v_A = \\sqrt{g/12}\\text{ m/s}$ (leftwards).\n(ii) $S_{\\max} = \\frac{v_B^2}{2\\mu_k g} = \\frac{(49/144)(3g)}{2(0.5)g} = \\frac{49}{48}\\text{ m}$."
  },
  {
    id: "S-24",
    ex: "S",
    exLabel: "Exercise S",
    num: 24,
    topic: "D",
    qType: "Subjective",
    question: "[JEE Advanced-2013] A bob of mass $m$, suspended by a string of length $\\ell_1$ is given a minimum velocity required to complete a full circle in the vertical plane. At the highest point, it collides elastically with another bob of mass $m$ suspended by a string of length $\\ell_2$, which is initially at rest. If the second bob acquires the minimum speed required to complete a full circle, the ratio $\\frac{\\ell_1}{\\ell_2}$ is:",
    options: [],
    answer: "$5$",
    fbd: {
      caption: "Bob 1 (at peak of ℓ₁ circle, v = √(gℓ₁)) hits resting Bob 2 (ℓ₂)",
      shapes: [
        { type: "circle", cx: 110, cy: 105, r: 44, fill: "none", dashed: true },
        { type: "circle", cx: 110, cy: 61, r: 9, fill: "#dbeafe", label: "m" },
        { type: "circle", cx: 145, cy: 61, r: 9, fill: "#dcfce7", label: "m" },
        { type: "string", x1: 145, y1: 20, x2: 145, y2: 52, label: "ℓ₂" }
      ],
      vectors: [
        { kind: "vel", x1: 110, y1: 48, x2: 142, y2: 48, label: "√(gℓ₁)" },
        { kind: "vel", x1: 155, y1: 61, x2: 205, y2: 61, label: "√(5gℓ₂)" }
      ]
    },
    forces: [
      { kind: "impulse", name: "$\\pm J_x$", desc: "Equal-mass horizontal elastic collision swaps velocities." }
    ],
    ncert: "Minimum speed at top of circle $\\ell_1$ is $\\sqrt{g\\ell_1}$; minimum speed at bottom of circle $\\ell_2$ is $\\sqrt{5g\\ell_2}$.",
    xComp: "Equal masses collide elastically: $v_2' = u_1 = \\sqrt{g\\ell_1}$.",
    yComp: "Both strings are vertical at the impact instant (zero horizontal tension impulse).",
    solve: "$$\\sqrt{g\\ell_1} = \\sqrt{5g\\ell_2} \\implies \\frac{\\ell_1}{\\ell_2} = 5$$"
  },
  {
    id: "S-25",
    ex: "S",
    exLabel: "Exercise S",
    num: 25,
    topic: "D",
    qType: "Subjective",
    question: "Mass $m_1$ hits & sticks with $m_2$ while sliding horizontally with velocity $v$ along the common line of centres of three equal masses ($m_1 = m_2 = m_3 = m$). Initially $m_2, m_3$ are stationary and spring $k$ between them is unstretched. Find:\n(i) velocities of $m_1, m_2, m_3$ immediately after impact;\n(ii) maximum KE of $m_3$;\n(iii) minimum KE of $m_2$;\n(iv) maximum compression of the spring.",
    options: [],
    answer: "(i) $v/2, v/2, 0$; (ii) $2mv^2/9$; (iii) $mv^2/72$; (iv) $x = \\sqrt{m/6k}\\, v$",
    fbd: {
      caption: "m₁(v) sticks to m₂; (m₁+m₂=2m) then oscillates via spring k with m₃(m)",
      shapes: [
        { type: "ground", x1: 15, x2: 285, y: 150, label: "Frictionless floor" },
        { type: "block", x: 50, y: 118, w: 32, h: 32, fill: "#dbeafe", label: "m₁" },
        { type: "block", x: 115, y: 118, w: 32, h: 32, fill: "#dcfce7", label: "m₂" },
        { type: "spring", x1: 147, y1: 134, x2: 208, y2: 134, label: "k" },
        { type: "block", x: 208, y: 118, w: 32, h: 32, fill: "#e2e8f0", label: "m₃" }
      ],
      vectors: [
        { kind: "vel", x1: 82, y1: 134, x2: 112, y2: 134, label: "v" }
      ]
    },
    forces: [
      { kind: "spring", name: "$kx$", desc: "Non-impulsive during $m_1+m_2$ impact; drives SHM afterwards." }
    ],
    ncert: "During short sticking impact, $m_3$ doesn't move ($v_3 = 0$). Afterward, treat $(2m, m)$ in COM frame ($v_{\\text{cm}} = v/3$).",
    xComp: "(i) $mv = 2m V_{12} \\implies V_{12} = v/2$, $v_3 = 0$.\nAfter impact, $v_{\\text{cm}} = \\frac{2m(v/2) + m(0)}{3m} = \\frac{v}{3}$.\nIn COM frame, initial velocities are $v_{12,\\text{cm}} = \\frac{v}{2} - \\frac{v}{3} = \\frac{v}{6}$ and $v_{3,\\text{cm}} = -\\frac{v}{3}$.\n- (ii) Max speed of $m_3$ occurs half-cycle later when $v_{3,\\text{cm}}$ flips to $+\\frac{v}{3}$: $v_{3,\\max} = \\frac{v}{3} + \\frac{v}{3} = \\frac{2v}{3}$.\n- (iii) Min speed of $m_2$ occurs when $v_{12,\\text{cm}}$ flips to $-\\frac{v}{6}$: $v_{2,\\min} = \\frac{v}{3} - \\frac{v}{6} = \\frac{v}{6}$.",
    yComp: "Balanced vertically.",
    solve: "(i) **$v/2,\\; v/2,\\; 0$**\n(ii) $K_{3,\\max} = \\frac{1}{2}m\\left(\\frac{2v}{3}\\right)^2 = \\frac{2}{9}mv^2$\n(iii) $K_{2,\\min} = \\frac{1}{2}m\\left(\\frac{v}{6}\\right)^2 = \\frac{1}{72}mv^2$\n(iv) $\\frac{1}{2}\\mu v_{\\text{rel}}^2 = \\frac{1}{2}\\left(\\frac{2m\\cdot m}{3m}\\right)\\left(\\frac{v}{2}\\right)^2 = \\frac{1}{2}kx^2 \\implies x = \\sqrt{\\frac{m}{6k}}\\,v$."
  },
  {
    id: "S-26",
    ex: "S",
    exLabel: "Exercise S",
    num: 26,
    topic: "D",
    qType: "Subjective",
    question: "Consider a head-on collision between two particles of masses $m_1$ and $m_2$. Initial speeds are $u_1$ and $u_2$ in same direction. Collision lasts for $\\Delta t$. During collision, speed of first particle varies as $v(t) = u_1 + \\frac{t}{\\Delta t}(v_1 - u_1)$. Find speed of the second particle as a function of time during the collision.",
    options: [],
    answer: "$u_2 - \\frac{m_1}{m_2}\\frac{t}{\\Delta t}(v_1 - u_1)$",
    fbd: {
      caption: "Instantaneous momentum conservation during collision interval [0, Δt]",
      shapes: [
        { type: "circle", cx: 115, cy: 108, r: 16, label: "m₁" },
        { type: "circle", cx: 175, cy: 108, r: 18, label: "m₂" }
      ],
      vectors: [
        { kind: "vel", x1: 60, y1: 75, x2: 112, y2: 75, label: "v₁(t)" },
        { kind: "vel", x1: 185, y1: 75, x2: 245, y2: 75, label: "v₂(t)" }
      ]
    },
    forces: [
      { kind: "impulse", name: "$\\pm F(t)$", desc: "Internal contact forces cancel at EVERY instant $t$." }
    ],
    ncert: "Since $\\sum F_{\\text{ext},x} = 0$, total momentum $m_1 v(t) + m_2 v_2(t)$ equals $m_1 u_1 + m_2 u_2$ at every instant $t$.",
    xComp: "$$m_1\\left[u_1 + \\frac{t}{\\Delta t}(v_1 - u_1)\\right] + m_2 v_2(t) = m_1 u_1 + m_2 u_2$$",
    yComp: "1D collision along $x$.",
    solve: "$$m_2 v_2(t) = m_2 u_2 - m_1\\frac{t}{\\Delta t}(v_1 - u_1) \\implies v_2(t) = u_2 - \\frac{m_1}{m_2}\\frac{t}{\\Delta t}(v_1 - u_1)$$"
  },
  {
    id: "S-27",
    ex: "S",
    exLabel: "Exercise S",
    num: 27,
    topic: "D",
    qType: "Subjective",
    question: "A particle of mass $100\\text{ g}$ moving at an initial speed $u$ collides with another particle of same mass kept initially at rest. If the total kinetic energy becomes $0.2\\text{ J}$ after the collision, what could be the minimum and maximum values of $u$?",
    options: [],
    answer: "$2\\text{ m/s},\\; 2\\sqrt{2}\\text{ m/s}$",
    fbd: {
      caption: "Equal-mass collision: K_f = 0.2 J lies between K_i/2 (e=0) and K_i (e=1)",
      shapes: [
        { type: "circle", cx: 85, cy: 108, r: 15, label: "0.1kg" },
        { type: "circle", cx: 205, cy: 108, r: 15, label: "0.1kg" }
      ],
      vectors: [
        { kind: "vel", x1: 100, y1: 108, x2: 148, y2: 108, label: "u" }
      ]
    },
    forces: [
      { kind: "impulse", name: "$\\pm J$", desc: "Internal collision impulse ($0 \\le e \\le 1$)." }
    ],
    ncert: "For equal masses with one at rest: $K_f = K_i\\frac{1+e^2}{2}$, so $\\frac{1}{2}K_i \\le K_f \\le K_i$.",
    xComp: "Minimum $u$ corresponds to elastic collision ($e=1, K_i = K_f = 0.2\\text{ J}$): $\\frac{1}{2}(0.1)u_{\\min}^2 = 0.2 \\implies u_{\\min} = 2\\text{ m/s}$.",
    yComp: "Maximum $u$ corresponds to completely inelastic collision ($e=0, K_i = 2 K_f = 0.4\\text{ J}$): $\\frac{1}{2}(0.1)u_{\\max}^2 = 0.4 \\implies u_{\\max} = 2\\sqrt{2}\\text{ m/s}$.",
    solve: "$$u_{\\min} = 2\\text{ m/s}, \\quad u_{\\max} = 2\\sqrt{2}\\text{ m/s}$$"
  },
  {
    id: "S-28",
    ex: "S",
    exLabel: "Exercise S",
    num: 28,
    topic: "D",
    qType: "Subjective",
    question: "In the shown figure, the heavy block of mass $2\\text{ kg}$ rests on the horizontal surface and the lighter block of mass $1\\text{ kg}$ is dropped from a height of $0.9\\text{ m}$ above the bottom of the slack U-loop of string (so it falls $1.8\\text{ m}$ before string becomes taut). At the instant the string gets taut, find the upward speed (in $\\text{m/s}$) of the heavy block.",
    options: [],
    answer: "$2\\text{ m/s}$",
    fbd: {
      caption: "1 kg falls 2×0.9=1.8 m before U-loop string jerks taut with 2 kg",
      shapes: [
        { type: "ground", x1: 20, x2: 185, y: 162, label: "Horizontal surface" },
        { type: "pulley", cx: 150, cy: 38, r: 14 },
        { type: "block", x: 118, y: 132, w: 36, h: 30, fill: "#e2e8f0", label: "2kg" },
        { type: "string", x1: 136, y1: 38, x2: 136, y2: 132 },
        { type: "path", d: "M 164,38 L 164,142 Q 178,158 192,142 L 192,72", color: "#1e293b" },
        { type: "block", x: 180, y: 50, w: 24, h: 22, fill: "#dbeafe", label: "1kg" }
      ],
      vectors: [
        { kind: "tens", x1: 136, y1: 132, x2: 136, y2: 92, label: "J_T (on 2kg)", anchor: "end" },
        { kind: "tens", x1: 192, y1: 50, x2: 192, y2: 22, label: "J_T" },
        { kind: "vel", x1: 100, y1: 145, x2: 100, y2: 108, label: "v↑", anchor: "end" }
      ]
    },
    forces: [
      { kind: "tens", name: "$J_T = \\int T\\, dt$", desc: "Equal upward tension impulse $J_T$ on both $2\\text{ kg}$ and $1\\text{ kg}$ when string snaps taut." },
      { kind: "grav", name: "$2g, 1g$", desc: "Non-impulsive during instantaneous jerk." }
    ],
    ncert: "From the U-loop diagram ($0.9\\text{ m}$ slack below $1\\text{ kg}$), $1\\text{ kg}$ falls $2(0.9) = 1.8\\text{ m}$ before the string becomes taut, acquiring speed $u = \\sqrt{2(10)(1.8)} = 6\\text{ m/s}$.",
    xComp: "Purely vertical ($v_x = 0$).",
    yComp: "During jerk, both blocks move at common speed $v$ ($2\\text{ kg}$ up, $1\\text{ kg}$ down):\n- On $2\\text{ kg}$: $J_T = 2v - 0$.\n- On $1\\text{ kg}$: $J_T = 1(u - v)$ (upward impulse slows $1\\text{ kg}$ from $u$ to $v$).",
    solve: "$$2v = u - v \\implies 3v = u = 6\\text{ m/s} \\implies v = 2\\text{ m/s}$$"
  },
  {
    id: "S-29",
    ex: "S",
    exLabel: "Exercise S",
    num: 29,
    topic: "D",
    qType: "Subjective",
    question: "Two particles $A(2m)$ and $B(m)$ are attached to the ends of a light inextensible string of length $4a$ passing over a small smooth peg at height $3a$ from an inelastic table. System is released from rest with each particle at height $a$ from the table. Find:\n(i) speed of $B$ when $A$ strikes the table;\n(ii) time elapsed before $A$ first hits the table;\n(iii) time for which $A$ rests on table before it is first jerked off.",
    options: [],
    answer: "(i) $\\sqrt{2ag/3}$; (ii) $3v/g$; (iii) $2v/g$",
    fbd: {
      caption: "Atwood peg (height 3a): A(2m) drops distance a to inelastic table",
      shapes: [
        { type: "ground", x1: 20, x2: 280, y: 162, label: "Inelastic table (e=0)" },
        { type: "circle", cx: 150, cy: 42, r: 8, fill: "#cbd5e1", label: "Peg" },
        { type: "string", x1: 142, y1: 42, x2: 142, y2: 122 },
        { type: "string", x1: 158, y1: 42, x2: 158, y2: 122 },
        { type: "circle", cx: 142, cy: 128, r: 10, fill: "#dbeafe", label: "A(2m)" },
        { type: "circle", cx: 158, cy: 128, r: 8, fill: "#dcfce7", label: "B(m)" }
      ],
      vectors: [
        { kind: "grav", x1: 142, y1: 138, x2: 142, y2: 160, label: "2mg", anchor: "end" },
        { kind: "grav", x1: 158, y1: 136, x2: 158, y2: 160, label: "mg" },
        { kind: "vel", x1: 185, y1: 128, x2: 185, y2: 88, label: "v↑ (B free)" }
      ]
    },
    forces: [
      { kind: "grav", name: "$2mg, mg$", desc: "Weights along $-y$." },
      { kind: "tens", name: "$T$", desc: "Taut until $A$ hits table; becomes $0$ (slack) while $A$ rests on table." }
    ],
    ncert: "Before impact: Atwood acceleration $a_0 = \\frac{2m-m}{3m}g = \\frac{g}{3}$. After $A$ stops on inelastic table, $B$ is a free vertical projectile from speed $v$ until it returns to the same height ($t_{\\text{free}} = 2v/g$).",
    xComp: "Purely vertical motion ($v_x = 0$).",
    yComp: "(i) Falling distance $a$ at $a_0 = g/3$: $v = \\sqrt{2(g/3)a} = \\sqrt{\\frac{2ag}{3}}$.\n(ii) Time $t_1 = \\frac{v}{a_0} = \\frac{3v}{g}$.\n(iii) While $A$ rests on table, string is slack and $B$ rises and falls back to height $2a$ in time $t_2 = \\frac{2v}{g}$.",
    solve: "(i) $v = \\sqrt{2ag/3}$, (ii) $3v/g$, (iii) $2v/g$."
  },
  {
    id: "S-30",
    ex: "S",
    exLabel: "Exercise S",
    num: 30,
    topic: "D",
    qType: "Subjective",
    question: "A bullet of mass $m$ strikes an obstruction and deviates off at $60^\\circ$ to its original direction. If its speed is also changed from $u$ to $v$, find the magnitude of the impulse acting on the bullet.",
    options: [],
    answer: "$m\\sqrt{u^2 - uv + v^2}$",
    fbd: {
      caption: "Impulse vector J = m(v_f − v_i) for 60° deflection",
      shapes: [
        { type: "circle", cx: 145, cy: 112, r: 9, fill: "#be185d", label: "m" }
      ],
      vectors: [
        { kind: "vel", x1: 65, y1: 112, x2: 132, y2: 112, label: "u (+x)" },
        { kind: "vel", x1: 152, y1: 106, x2: 205, y2: 52, label: "v (60°)" },
        { kind: "impulse", x1: 145, y1: 112, x2: 105, y2: 55, label: "J = mΔv", anchor: "end" }
      ]
    },
    forces: [
      { kind: "impulse", name: "$\\vec{J} = m(\\vec{v}_f - \\vec{v}_i)$", desc: "2D impulse vector from obstruction." }
    ],
    ncert: "Resolve $\\vec{v}_i$ and $\\vec{v}_f$ into $x$ and $y$ components, then $|\\vec{J}| = \\sqrt{J_x^2 + J_y^2}$.",
    xComp: "$v_{ix} = u,\\; v_{fx} = v\\cos 60^\\circ = \\frac{v}{2} \\implies J_x = m\\left(\\frac{v}{2} - u\\right)$.",
    yComp: "$v_{iy} = 0,\\; v_{fy} = v\\sin 60^\\circ = \\frac{\\sqrt{3}}{2}v \\implies J_y = m\\left(\\frac{\\sqrt{3}}{2}v\\right)$.",
    solve: "$$|\\vec{J}| = m\\sqrt{\\left(\\frac{v}{2}-u\\right)^2 + \\frac{3}{4}v^2} = m\\sqrt{u^2 - uv + v^2}$$"
  },
  {
    id: "S-31",
    ex: "S",
    exLabel: "Exercise S",
    num: 31,
    topic: "D",
    qType: "Subjective",
    question: "A small particle travelling with a velocity $v$ collides elastically with a spherical body of equal mass and of radius $r$ initially kept at rest. The centre of this spherical body is located a distance $\\rho$ ($< r$) away from the direction of motion of the particle. Find the final velocities of the two particles.",
    options: [],
    answer: "Particle moves along tangent at $v\\rho/r$; sphere moves perpendicular to particle at $\\frac{v}{r}\\sqrt{r^2 - \\rho^2}$",
    fbd: {
      caption: "2D elastic off-center impact (impact parameter ρ < r, equal masses)",
      shapes: [
        { type: "circle", cx: 195, cy: 115, r: 42, fill: "#e2e8f0", label: "m (r)" },
        { type: "line", x1: 45, y1: 88, x2: 195, y2: 88, dashed: true, label: "ρ" },
        { type: "line", x1: 162, y1: 88, x2: 195, y2: 115, dashed: true }
      ],
      vectors: [
        { kind: "vel", x1: 55, y1: 88, x2: 145, y2: 88, label: "v (in)" },
        { kind: "impulse", x1: 162, y1: 88, x2: 225, y2: 140, label: "n̂ (sinθ=ρ/r)" },
        { kind: "vel", x1: 162, y1: 88, x2: 195, y2: 45, label: "v_p = v sinθ" }
      ]
    },
    forces: [
      { kind: "impulse", name: "$\\pm J\\hat{n}$", desc: "Smooth normal impulse along line of centers at angle $\\theta$ where $\\sin\\theta = \\rho/r$." }
    ],
    ncert: "Resolve velocity along normal $\\hat{n}$ (line of centers) and tangent $\\hat{t}$! Equal masses with $e=1$ exchange normal components while tangential component of incoming particle stays unchanged.",
    xComp: "Along normal $\\hat{n}$ ($\sin\\theta = \\frac{\\rho}{r},\\; \\cos\\theta = \\frac{\\sqrt{r^2-\\rho^2}}{r}$): incoming particle transfers $v\\cos\\theta$ completely to sphere ($v_{\\text{sphere}} = \\frac{v}{r}\\sqrt{r^2 - \\rho^2}$ along $\\hat{n}$).",
    yComp: "Along tangent $\\hat{t}$ (perpendicular to $\\hat{n}$): incoming particle keeps its tangential component $v\\sin\\theta = \\frac{v\\rho}{r}$!",
    solve: "Small particle moves along the tangent at speed **$v\\rho/r$**; spherical body moves perpendicular to it (along normal) at speed **$\\frac{v}{r}\\sqrt{r^2 - \\rho^2}$**."
  },
  {
    id: "S-32",
    ex: "S",
    exLabel: "Exercise S",
    num: 32,
    topic: "D",
    qType: "Subjective",
    question: "A particle of mass $m_1$ collides elastically with a stationary particle of mass $m_2$ ($m_1 > m_2$). Find the maximum angle through which the striking particle may be deviated as a result of the collision.",
    options: [],
    answer: "$\\sin\\theta_{\\max} = m_2 / m_1$",
    fbd: {
      caption: "2D elastic scattering (m₁ > m₂): circle of radius v_rel in COM frame",
      shapes: [
        { type: "circle", cx: 155, cy: 105, r: 44, fill: "none", dashed: true, label: "" },
        { type: "line", x1: 45, y1: 105, x2: 235, y2: 105, color: "#94a3b8", width: 1.2 },
        { type: "circle", cx: 155, cy: 105, r: 3, fill: "#0f172a" },
        { type: "text", x: 155, y: 122, text: "v_cm", bold: true }
      ],
      vectors: [
        { kind: "vel", x1: 55, y1: 105, x2: 185, y2: 65, label: "v₁' (tangent at θ_max)" },
        { kind: "vel", x1: 155, y1: 105, x2: 185, y2: 65, label: "v₁_cm" }
      ]
    },
    forces: [
      { kind: "impulse", name: "$\\pm J$", desc: "Internal elastic impulse ($e=1$)." }
    ],
    ncert: "In the COM frame, $m_1$'s speed $v_{1,\\text{cm}} = \\frac{m_2}{m_1+m_2}u_1$ stays constant in magnitude while rotating by scattering angle $\\phi$. Ground velocity is $\\vec{v}_1' = \\vec{v}_{\\text{cm}} + \\vec{v}_{1,\\text{cm}}$.",
    xComp: "$v_{\\text{cm}} = \\frac{m_1}{m_1+m_2}u_1$ along $+x$. Since $m_1 > m_2$, $v_{1,\\text{cm}} < v_{\\text{cm}}$, so the circle of $\\vec{v}_1'$ lies entirely ahead of origin!",
    yComp: "Maximum deflection angle $\\theta_{\\max}$ occurs when $\\vec{v}_1'$ is **tangent** to the COM circle ($\\vec{v}_1' \\perp \\vec{v}_{1,\\text{cm}}$).",
    solve: "$$\\sin\\theta_{\\max} = \\frac{v_{1,\\text{cm}}}{v_{\\text{cm}}} = \\frac{m_2 u_1/(m_1+m_2)}{m_1 u_1/(m_1+m_2)} = \\frac{m_2}{m_1}$$"
  },
  {
    id: "S-33",
    ex: "S",
    exLabel: "Exercise S",
    num: 33,
    topic: "D",
    qType: "Subjective",
    question: "Two smooth balls $A$ and $B$, each of mass $m$ and radius $R$, have their centres at $(0, 0, R)$ and at $(5R, -R, R)$ respectively. Ball $A$, moving along positive $x$-axis at $4\\text{ m/s}$, collides elastically with stationary ball $B$. Find velocity of ball $A$ just after the collision and impulse of the force exerted by $A$ on $B$ during the collision.",
    options: [],
    answer: "$\\vec{v}_A' = (\\hat{i} + \\sqrt{3}\\hat{j})\\text{ m/s},\\; \\vec{J}_{A\\to B} = (3m\\hat{i} - \\sqrt{3}m\\hat{j})\\text{ kg m/s}$",
    fbd: {
      caption: "Top view (x-y): Δy = −R at impact, distance = 2R ⇒ sinθ = 1/2 (θ = 30°)",
      shapes: [
        { type: "circle", cx: 115, cy: 90, r: 24, fill: "#dbeafe", label: "A" },
        { type: "circle", cx: 157, cy: 114, r: 24, fill: "#dcfce7", label: "B" },
        { type: "line", x1: 115, y1: 90, x2: 157, y2: 114, dashed: true }
      ],
      vectors: [
        { kind: "vel", x1: 45, y1: 90, x2: 90, y2: 90, label: "4î" },
        { kind: "impulse", x1: 157, y1: 114, x2: 205, y2: 142, label: "J (-30°)" },
        { kind: "vel", x1: 115, y1: 66, x2: 145, y2: 32, label: "v_A' (+60°)" }
      ]
    },
    forces: [
      { kind: "impulse", name: "$J\\hat{n}$", desc: "Normal impulse along line of centers $\\hat{n} = \\cos 30^\\circ\\hat{i} - \\sin 30^\\circ\\hat{j}$." }
    ],
    ncert: "At impact, center-to-center distance is $2R$ and vertical/lateral $y$-offset is $-R$, so $\\sin\\theta = \\frac{R}{2R} = \\frac{1}{2} \\implies \\theta = 30^\\circ$.",
    xComp: "Unit normal from $A$ to $B$: $\\hat{n} = \\frac{\\sqrt{3}}{2}\\hat{i} - \\frac{1}{2}\\hat{j}$.\nBecause masses are equal and collision is elastic, $B$ receives $A$'s entire normal velocity component $(4\\hat{i}\\cdot\\hat{n})\\hat{n} = 2\\sqrt{3}\\hat{n} = 3\\hat{i} - \\sqrt{3}\\hat{j}$.",
    yComp: "$A$ retains the tangential component: $\\vec{v}_A' = 4\\hat{i} - (3\\hat{i} - \\sqrt{3}\\hat{j}) = \\hat{i} + \\sqrt{3}\\hat{j}$.",
    solve: "$$\\vec{v}_A' = (\\hat{i} + \\sqrt{3}\\hat{j})\\text{ m/s}, \\quad \\vec{J}_{A\\to B} = m\\vec{v}_B' = (3m\\hat{i} - \\sqrt{3}m\\hat{j})\\text{ kg-m/s}$$"
  },
  {
    id: "S-34",
    ex: "S",
    exLabel: "Exercise S",
    num: 34,
    topic: "D",
    qType: "Subjective",
    question: "A ball with initial speed of $10\\text{ m/s}$ collides elastically with two other identical balls whose centres are on a line perpendicular to the initial velocity and which are initially in contact with each other on a smooth horizontal table. The first ball is aimed directly at the contact point of the other two balls. Find the velocities of the three balls after the collision.",
    options: [],
    answer: "$-2\\text{ m/s}$ (first ball), $6.93\\text{ m/s} \\angle 30^\\circ$ (other two)",
    fbd: {
      caption: "Symmetrical 3-ball elastic collision (equilateral triangle of centers, 30°)",
      shapes: [
        { type: "circle", cx: 118, cy: 105, r: 22, fill: "#dbeafe", label: "1" },
        { type: "circle", cx: 156, cy: 83, r: 22, fill: "#dcfce7", label: "2" },
        { type: "circle", cx: 156, cy: 127, r: 22, fill: "#dcfce7", label: "3" }
      ],
      vectors: [
        { kind: "vel", x1: 50, y1: 105, x2: 95, y2: 105, label: "10 m/s" },
        { kind: "vel", x1: 156, y1: 83, x2: 205, y2: 55, label: "4√3 (+30°)" },
        { kind: "vel", x1: 156, y1: 127, x2: 205, y2: 155, label: "4√3 (-30°)" }
      ]
    },
    forces: [
      { kind: "impulse", name: "$J$", desc: "Symmetric normal impulses along $\\pm 30^\\circ$ (lines of centers form equilateral triangle)." }
    ],
    ncert: "Three identical touching balls form an equilateral triangle ($\\theta = 30^\\circ$ from $x$-axis). Conserve $p_x$, $p_y$, and KE ($e=1$).",
    xComp: "Target balls move along $\\pm 30^\\circ$ at speed $v'$. Momentum in $x$: $m(10) = m v_1 + 2 m v'\\cos 30^\\circ \\implies v_1 = 10 - \\sqrt{3}v'$.",
    yComp: "By symmetry, $y$-momenta cancel: $m v'\\sin 30^\\circ - m v'\\sin 30^\\circ = 0$.",
    solve: "Energy conservation ($e=1$):$$10^2 = v_1^2 + 2v'^2 = (10 - \\sqrt{3}v')^2 + 2v'^2 = 100 - 20\\sqrt{3}v' + 5v'^2 \\implies v' = 4\\sqrt{3} \\approx 6.93\\text{ m/s}$$Then $v_1 = 10 - \\sqrt{3}(4\\sqrt{3}) = -2\\text{ m/s}$ (rebounds!)."
  },
  {
    id: "S-35",
    ex: "S",
    exLabel: "Exercise S",
    num: 35,
    topic: "E",
    qType: "Subjective",
    question: "Bullets of mass $10\\text{ g}$ each are fired from a machine gun at rate of $60\\text{ bullets/minute}$. The muzzle velocity of bullets is $100\\text{ m/s}$. The thrust force due to firing bullets experienced by the person holding the gun stationary is ________.",
    options: [],
    answer: "$1\\text{ N}$",
    fbd: {
      caption: "Gun fires n = 1 bullet/s at 100 m/s; person exerts F_hold = F_thrust",
      shapes: [
        { type: "block", x: 75, y: 95, w: 85, h: 24, fill: "#e2e8f0", label: "Gun" },
        { type: "circle", cx: 195, cy: 107, r: 5, fill: "#be185d", label: "10g" }
      ],
      vectors: [
        { kind: "vel", x1: 202, y1: 107, x2: 265, y2: 107, label: "100 m/s" },
        { kind: "ext", x1: 75, y1: 107, x2: 30, y2: 107, label: "F_recoil = 1N", anchor: "end" }
      ]
    },
    forces: [
      { kind: "ext", name: "$F = v_{\\text{rel}}\\frac{dm}{dt}$", desc: "Recoil thrust opposing bullet stream along $-x$." }
    ],
    ncert: "Average force equals rate of change of momentum: $F = n m v$.",
    xComp: "Rate $n = 60/60 = 1\\text{ bullet/s}$, mass $m = 0.01\\text{ kg}$, $v = 100\\text{ m/s}$:$$F = (1)(0.01)(100) = 1\\text{ N}$$",
    yComp: "Person balances weight vertically.",
    solve: "Thrust force $= 1\\text{ N}$."
  },
  {
    id: "S-36",
    ex: "S",
    exLabel: "Exercise S",
    num: 36,
    topic: "E",
    qType: "Subjective",
    question: "A uniform chain of mass $M$ and length $L$ is held vertically in such a way that its lower end just touches the horizontal floor. The chain is released from rest in this position. Any portion that strikes the floor comes to rest. Assuming that the chain does not form a heap on the floor, calculate the force exerted by it on the floor when a length $x$ has reached the floor.",
    options: [],
    answer: "$3Mgx/L$",
    fbd: {
      caption: "Falling chain: floor supports fallen weight (Mgx/L) + stopping thrust (2Mgx/L)",
      shapes: [
        { type: "ground", x1: 20, x2: 280, y: 158, label: "Horizontal floor" },
        { type: "rod", x1: 150, y1: 42, x2: 150, y2: 158, width: 5, label: "L−x falling" },
        { type: "rod", x1: 115, y1: 154, x2: 185, y2: 154, width: 5, color: "#be185d", label: "" }
      ],
      vectors: [
        { kind: "norm", x1: 150, y1: 158, x2: 150, y2: 188, label: "N = 3Mgx/L", ly: 189 },
        { kind: "vel", x1: 165, y1: 115, x2: 165, y2: 148, label: "v=√(2gx)" }
      ]
    },
    forces: [
      { kind: "norm", name: "$N = W_{\\text{rest}} + F_{\\text{impact}}$", desc: "Supports static weight of length $x$ PLUS momentum-stopping rate $v\\frac{dm}{dt}$." }
    ],
    ncert: "Total force on floor = static weight of fallen portion ($\\lambda x g$) + impact force ($v \\frac{dm}{dt} = \\lambda v^2$).",
    xComp: "Purely vertical ($v_x = 0$).",
    yComp: "Linear mass density $\\lambda = M/L$. Upper portion falls freely distance $x$, so impact speed $v = \\sqrt{2gx}$ and $\\frac{dm}{dt} = \\lambda v$.\nImpact force $= v\\frac{dm}{dt} = \\lambda v^2 = \\frac{M}{L}(2gx) = \\frac{2Mgx}{L}$.\nWeight already on floor $= \\frac{Mgx}{L}$.",
    solve: "$$F_{\\text{floor}} = \\frac{Mgx}{L} + \\frac{2Mgx}{L} = \\frac{3Mgx}{L}$$"
  },
  {
    id: "S-37",
    ex: "S",
    exLabel: "Exercise S",
    num: 37,
    topic: "E",
    qType: "Subjective",
    question: "During a heavy rain, hailstones of average size $1.0\\text{ cm}$ in diameter fall with an average speed of $20\\text{ m/s}$. Suppose $2000$ hailstones strike every square meter of a $10\\text{ m}\\times 10\\text{ m}$ roof perpendicularly in one second and assume that the hailstones do not rebound. Calculate the average force exerted by the falling hailstones on the roof. Density of a hailstone is $900\\text{ kg/m}^3$.",
    options: [],
    answer: "$1900\\text{ N}$",
    fbd: {
      caption: "2000 hailstones/m²·s hitting 100 m² roof at 20 m/s (inelastic)",
      shapes: [
        { type: "block", x: 55, y: 130, w: 190, h: 16, fill: "#cbd5e1", label: "Roof (Area = 100 m²)" },
        { type: "circle", cx: 110, cy: 65, r: 6, fill: "#dbeafe" },
        { type: "circle", cx: 150, cy: 82, r: 6, fill: "#dbeafe" },
        { type: "circle", cx: 190, cy: 62, r: 6, fill: "#dbeafe" }
      ],
      vectors: [
        { kind: "vel", x1: 110, y1: 72, x2: 110, y2: 120, label: "20 m/s" },
        { kind: "vel", x1: 190, y1: 68, x2: 190, y2: 120, label: "20 m/s" },
        { kind: "norm", x1: 150, y1: 146, x2: 150, y2: 180, label: "F = 1900 N" }
      ]
    },
    forces: [
      { kind: "norm", name: "$F = \\frac{dP_y}{dt}$", desc: "Average impact force stopping total mass hitting roof per second." }
    ],
    ncert: "$F = \\left(\\frac{\\text{number of hailstones}}{\\text{sec}}\\right) m_{\\text{stone}} v$.",
    xComp: "Perpendicular impact ($v_x = 0$).",
    yComp: "Radius $r = 0.5\\text{ cm} = 5\\times 10^{-3}\\text{ m}$. Mass of 1 hailstone $= \\rho \\frac{4}{3}\\pi r^3 = 900 \\times \\frac{4}{3}\\pi (5\\times 10^{-3})^3 = 4.712\\times 10^{-4}\\text{ kg}$.\nTotal hits/s $= 2000 \\times 100 = 2 \\times 10^5\\text{ s}^{-1}$.",
    solve: "$$F = (2\\times 10^5)(4.712\\times 10^{-4})(20) \\approx 1885\\text{ N} \\approx 1900\\text{ N}$$"
  }
];
