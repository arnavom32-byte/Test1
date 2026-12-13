(function () {
  "use strict";

  const TOPIC_META = [
    {
      id: "T1",
      title: "Topic 1: Sample Space, Events & Types (NCERT Class 11 Ch. 16)",
      ncertSummary:
        "A **Sample Space** $S$ is the set of all possible outcomes. Two events are **Mutually Exclusive** if $A \\cap B = \\emptyset$, **Exhaustive** if $\\bigcup E_i = S$, and **Equally Likely** if each outcome has equal chance $P(E_i) = 1/n(S)$."
    },
    {
      id: "T2",
      title: "Topic 2: Classical Probability, Combinatorics & Odds",
      ncertSummary:
        "Classical Definition: $P(E) = \\frac{n(E)}{n(S)}$ (when outcomes are equally likely), $0 \\le P(E) \\le 1$, $P(\\bar{E}) = 1 - P(E)$. **Odds in favour** $= P(E) : P(\\bar{E})$; **Odds against** $= P(\\bar{E}) : P(E)$."
    },
    {
      id: "T3",
      title: "Topic 3: Set Theory, Venn Diagrams & Addition Theorem",
      ncertSummary:
        "**Addition Theorem**: $P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$; for 3 events: $P(A\\cup B\\cup C) = \\sum P(A) - \\sum P(A\\cap B) + P(A\\cap B\\cap C)$. **De Morgan's Laws**: $(A\\cup B)' = A'\\cap B'$, $(A\\cap B)' = A'\\cup B'$."
    },
    {
      id: "T4",
      title: "Topic 4: Conditional Probability & Multiplication Theorem",
      ncertSummary:
        "**Conditional Probability (NCERT Class 12 Ch. 13)**: $P(B \\mid A) = \\frac{P(A \\cap B)}{P(A)}$ ($P(A) > 0$). **Multiplication Rule**: $P(A \\cap B) = P(A)\\cdot P(B \\mid A)$ and $P(A\\cap B\\cap C) = P(A)\\,P(B\\mid A)\\,P(C\\mid A\\cap B)$."
    },
    {
      id: "T5",
      title: "Topic 5: Independent Events & Repeated Trials",
      ncertSummary:
        "Events $A$ and $B$ are **Independent** iff $P(A \\cap B) = P(A)\\,P(B)$ (which also makes $(A',B), (A,B'), (A',B')$ independent). For 3 events, both pairwise AND $P(A\\cap B\\cap C) = P(A)P(B)P(C)$ must hold. At least once in $n$ trials: $1 - (1-p)^n$."
    },
    {
      id: "T6",
      title: "Topic 6: Law of Total Probability & Multi-Stage Trees",
      ncertSummary:
        "If $\\{B_1, B_2, \\dots, B_n\\}$ partition $S$ (mutually exclusive & exhaustive), then **Total Probability**: $P(A) = \\sum_{i=1}^{n} P(B_i)\\,P(A \\mid B_i)$."
    },
    {
      id: "T7",
      title: "Topic 7: Bayes' Theorem (Inverse / Reverse Probability)",
      ncertSummary:
        "**Bayes' Theorem (NCERT Class 12 Ch. 13)**: Given event $A$ has occurred, the updated probability of cause $B_i$ is $P(B_i \\mid A) = \\frac{P(B_i)\\,P(A \\mid B_i)}{\\sum_{j=1}^{n} P(B_j)\\,P(A \\mid B_j)}$."
    },
    {
      id: "T8",
      title: "Topic 8: Binomial Distribution, Random Variables & Geometrical Probability",
      ncertSummary:
        "**Bernoulli Trials**: $P(X = r) = {^nC_r}\\,p^r q^{n-r}$ ($q = 1-p$), Mean $\\mu = np$, Variance $\\sigma^2 = npq$. **Random Variable**: $E(X) = \\sum x_i p_i$, $\\text{Var}(X) = E(X^2) - [E(X)]^2$. **Geometrical**: $P(E) = \\frac{\\text{Favourable Measure}}{\\text{Total Measure}}$."
    }
  ];

  const ALL_DATA = [];
  if (window.PROB_GY1_4) ALL_DATA.push(...window.PROB_GY1_4);
  if (window.PROB_GY5_8) ALL_DATA.push(...window.PROB_GY5_8);
  if (window.PROB_EX1_2) ALL_DATA.push(...window.PROB_EX1_2);
  if (window.PROB_EX3_4) ALL_DATA.push(...window.PROB_EX3_4);
  if (window.PROB_JM) ALL_DATA.push(...window.PROB_JM);
  if (window.PROB_JA) ALL_DATA.push(...window.PROB_JA);

  let state = {
    topic: "ALL",
    src: "ALL",
    search: "",
    showAnswers: true,
    expandedIds: new Set()
  };

  // Expand first question of each topic by default so topic-wise NCERT structure is immediately visible
  TOPIC_META.forEach((tm) => {
    const first = ALL_DATA.find((q) => q.topic === tm.id);
    if (first) state.expandedIds.add(first.id);
  });

  const els = {
    topicTabs: document.getElementById("topicTabs"),
    sourcePills: document.getElementById("sourcePills"),
    search: document.getElementById("searchInput"),
    showAnswers: document.getElementById("showAnswersToggle"),
    expandAll: document.getElementById("expandAllBtn"),
    collapseAll: document.getElementById("collapseAllBtn"),
    printBtn: document.getElementById("printBtn"),
    countLabel: document.getElementById("visibleCountLabel"),
    jumpGrid: document.getElementById("quickJumpGrid"),
    container: document.getElementById("questionsContainer"),
    empty: document.getElementById("emptyState"),
    statsPill: document.getElementById("statsPill")
  };

  els.statsPill.textContent = `${ALL_DATA.length} Questions · 8 Topics`;

  function getFiltered() {
    const q = state.search.trim().toLowerCase();
    return ALL_DATA.filter((item) => {
      if (state.topic !== "ALL" && item.topic !== state.topic) return false;
      if (state.src === "GY" && !item.src.startsWith("GY-")) return false;
      if (state.src !== "ALL" && state.src !== "GY" && item.src !== state.src) return false;
      if (q) {
        const hay = `${item.srcLabel} q${item.num} ${item.num} ${item.topic} ${item.question} ${item.ncert} ${item.breakdown} ${item.solve}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function renderKeyPoints(pts) {
    if (!pts || !pts.length) return "";
    return pts
      .map((p) => `<div class="force-item ${p.kind || "norm"}"><strong>${window.MathRenderer.render(p.name)}:</strong> <span>${window.MathRenderer.render(p.desc)}</span></div>`)
      .join("");
  }

  function buildDetailsHtml(item) {
    const svgHtml = window.ProbViz.render(item.viz);
    return `
      <div class="sol-grid">
        <div class="fbd-panel">
          <div class="panel-title"><span>Probability Diagram / Visual</span></div>
          <div class="fbd-svg-wrap">${svgHtml}</div>
          <div class="force-table">${renderKeyPoints(item.facts)}</div>
        </div>
        <div class="sol-steps-panel">
          <div class="step-box ncert">
            <div class="step-heading">1. Basic NCERT Principle</div>
            <div class="step-content">${window.MathRenderer.render(item.ncert)}</div>
          </div>
          <div class="step-box x-comp">
            <div class="step-heading">2. Sample Space / Event Breakdown</div>
            <div class="step-content">${window.MathRenderer.render(item.breakdown)}</div>
          </div>
          <div class="step-box final-box">
            <div class="step-heading">3. Step-by-Step NCERT Calculation &amp; Answer</div>
            <div class="step-content">${window.MathRenderer.render(item.solve)}</div>
          </div>
        </div>
      </div>
    `;
  }

  function renderCard(item) {
    const expanded = state.expandedIds.has(item.id);
    const ansHtml = state.showAnswers
      ? `<span class="badge badge-ans">Key: ${window.MathRenderer.render(item.answer)}</span>`
      : "";

    let optionsHtml = "";
    if (item.options && item.options.length) {
      optionsHtml = `<div class="q-options">${item.options
        .map((opt) => {
          const isCorr = state.showAnswers && opt.correct;
          return `<div class="q-opt ${isCorr ? "correct-opt" : ""}">${window.MathRenderer.render(opt.text)}</div>`;
        })
        .join("")}</div>`;
    }

    const detailsHtml = expanded ? buildDetailsHtml(item) : "";
    return `
      <article class="q-card" id="card-${item.id}" data-qid="${item.id}">
        <div class="q-card-header">
          <div class="q-badges">
            <span class="badge badge-ex">${item.srcLabel}</span>
            <span class="badge badge-num">Q${item.num}</span>
            <span class="badge badge-topic">${item.topic}</span>
            ${item.qType ? `<span class="badge badge-type">${item.qType}</span>` : ""}
            ${ansHtml}
          </div>
          <button class="sol-toggle-btn" type="button" data-toggle="${item.id}">
            ${expanded ? "Hide NCERT Solution ▲" : "Show Diagram & NCERT Solution ▼"}
          </button>
        </div>
        <div class="q-body">
          <div class="q-statement">${window.MathRenderer.render(item.question)}</div>
          ${optionsHtml}
          <div class="sol-details ${expanded ? "" : "collapsed"}" id="det-${item.id}">
            ${detailsHtml}
          </div>
        </div>
      </article>
    `;
  }

  function render() {
    const list = getFiltered();
    els.countLabel.textContent = `Showing ${list.length} of ${ALL_DATA.length} questions (Ordered Topic-Wise)`;

    // Group topic-wise in T1..T8 order
    const ordered = [];
    let html = "";
    TOPIC_META.forEach((tm) => {
      const items = list.filter((x) => x.topic === tm.id);
      if (!items.length) return;
      ordered.push(...items);
      html += `
        <section class="topic-group-header" id="topic-${tm.id}">
          <h2>${tm.title} <span class="badge badge-ex">${items.length} Qs</span></h2>
          <div class="topic-ncert-box">${window.MathRenderer.render(tm.ncertSummary)}</div>
        </section>
      `;
      html += items.map(renderCard).join("");
    });

    els.jumpGrid.innerHTML = ordered
      .map((item) => `<a class="jump-chip" href="#card-${item.id}" data-jump="${item.id}">${item.topic} · ${item.src} #${item.num}</a>`)
      .join("");

    if (!ordered.length) {
      els.container.innerHTML = "";
      els.empty.classList.remove("hidden");
      return;
    }

    els.empty.classList.add("hidden");
    els.container.innerHTML = html;
  }

  els.topicTabs.addEventListener("click", (e) => {
    const btn = e.target.closest(".tab-btn");
    if (!btn) return;
    els.topicTabs.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    state.topic = btn.dataset.topic;
    render();
  });

  els.sourcePills.addEventListener("click", (e) => {
    const btn = e.target.closest(".pill-btn");
    if (!btn) return;
    els.sourcePills.querySelectorAll(".pill-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    state.src = btn.dataset.src;
    render();
  });

  els.search.addEventListener("input", (e) => {
    state.search = e.target.value;
    render();
  });

  els.showAnswers.addEventListener("change", (e) => {
    state.showAnswers = e.target.checked;
    render();
  });

  els.expandAll.addEventListener("click", () => {
    getFiltered().forEach((item) => state.expandedIds.add(item.id));
    render();
  });

  els.collapseAll.addEventListener("click", () => {
    getFiltered().forEach((item) => state.expandedIds.delete(item.id));
    render();
  });

  els.printBtn.addEventListener("click", () => {
    getFiltered().forEach((item) => state.expandedIds.add(item.id));
    render();
    setTimeout(() => window.print(), 120);
  });

  els.container.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-toggle]");
    if (!btn) return;
    const id = btn.dataset.toggle;
    const item = ALL_DATA.find((x) => x.id === id);
    if (!item) return;
    const det = document.getElementById(`det-${id}`);
    if (state.expandedIds.has(id)) {
      state.expandedIds.delete(id);
      det.classList.add("collapsed");
      btn.textContent = "Show Diagram & NCERT Solution ▼";
    } else {
      state.expandedIds.add(id);
      if (!det.innerHTML.trim()) {
        det.innerHTML = buildDetailsHtml(item);
      }
      det.classList.remove("collapsed");
      btn.textContent = "Hide NCERT Solution ▲";
    }
  });

  els.jumpGrid.addEventListener("click", (e) => {
    const a = e.target.closest("[data-jump]");
    if (!a) return;
    const id = a.dataset.jump;
    if (!state.expandedIds.has(id)) {
      state.expandedIds.add(id);
      const item = ALL_DATA.find((x) => x.id === id);
      const det = document.getElementById(`det-${id}`);
      const btn = document.querySelector(`[data-toggle="${id}"]`);
      if (item && det) {
        det.innerHTML = buildDetailsHtml(item);
        det.classList.remove("collapsed");
        if (btn) btn.textContent = "Hide NCERT Solution ▲";
      }
    }
  });

  render();
})();
