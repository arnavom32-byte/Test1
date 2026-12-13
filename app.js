(function () {
  "use strict";

  const ALL_DATA = [];
  if (window.EX_O1_PART1) ALL_DATA.push(...window.EX_O1_PART1);
  if (window.EX_O1_PART2) ALL_DATA.push(...window.EX_O1_PART2);
  if (window.EX_O2) ALL_DATA.push(...window.EX_O2);
  if (window.EX_S) ALL_DATA.push(...window.EX_S);
  if (window.EX_JEEMAIN) ALL_DATA.push(...window.EX_JEEMAIN);
  if (window.EX_JEEADV) ALL_DATA.push(...window.EX_JEEADV);

  const TOPIC_NAMES = {
    A: "A. Calculation of COM",
    B: "B. Motion of COM & COM Frame",
    C: "C. Momentum Conservation",
    D: "D. Collision & Impulse-Momentum",
    E: "E. Variable Mass Systems"
  };

  let state = {
    exercise: "ALL",
    topic: "ALL",
    search: "",
    showAnswers: true,
    expandedIds: new Set()
  };

  // Expand first 3 by default so user sees full FBD + X/Y immediately
  ALL_DATA.slice(0, 3).forEach((q) => state.expandedIds.add(q.id));

  const els = {
    tabs: document.getElementById("exerciseTabs"),
    topics: document.getElementById("topicPills"),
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

  els.statsPill.textContent = `${ALL_DATA.length} Questions · ${ALL_DATA.length} FBDs`;

  function getFiltered() {
    const q = state.search.trim().toLowerCase();
    return ALL_DATA.filter((item) => {
      if (state.exercise !== "ALL" && item.ex !== state.exercise) return false;
      if (state.topic !== "ALL" && item.topic !== state.topic) return false;
      if (q) {
        const hay = `${item.ex} q${item.num} ${item.num} ${item.question} ${item.ncert} ${item.xComp} ${item.yComp} ${item.solve}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function renderForceRows(forces) {
    if (!forces || !forces.length) return "";
    return forces
      .map(
        (f) =>
          `<div class="force-item ${f.kind || "ext"}"><strong>${window.MathRenderer.render(f.name)}:</strong> <span>${window.MathRenderer.render(f.desc)}</span></div>`
      )
      .join("");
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
            <span class="badge badge-ex">${item.exLabel}</span>
            <span class="badge badge-num">Q${item.num}</span>
            <span class="badge badge-topic">${TOPIC_NAMES[item.topic] || item.topic}</span>
            ${item.qType ? `<span class="badge badge-type">${item.qType}</span>` : ""}
            ${ansHtml}
          </div>
          <button class="sol-toggle-btn" type="button" data-toggle="${item.id}">
            ${expanded ? "Hide FBD & Solution ▲" : "Show FBD & X/Y Solution ▼"}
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

  function buildDetailsHtml(item) {
    const svgHtml = window.FBDRenderer.render(item.fbd);
    return `
      <div class="sol-grid">
        <div class="fbd-panel">
          <div class="panel-title">
            <span>Free Body Diagram (All Forces)</span>
          </div>
          <div class="fbd-svg-wrap">${svgHtml}</div>
          <div class="force-table">
            ${renderForceRows(item.forces)}
          </div>
        </div>

        <div class="sol-steps-panel">
          <div class="step-box ncert">
            <div class="step-heading">1. NCERT Concept &amp; System Choice</div>
            <div class="step-content">${window.MathRenderer.render(item.ncert)}</div>
          </div>
          <div class="step-box x-comp">
            <div class="step-heading">2. X-Component Equations (x, v<sub>x</sub>, ΣF<sub>x</sub>, Σp<sub>x</sub>)</div>
            <div class="step-content">${window.MathRenderer.render(item.xComp)}</div>
          </div>
          <div class="step-box y-comp">
            <div class="step-heading">3. Y-Component &amp; Restitution Equations (y, v<sub>y</sub>, e)</div>
            <div class="step-content">${window.MathRenderer.render(item.yComp)}</div>
          </div>
          <div class="step-box final-box">
            <div class="step-heading">4. Step-by-Step Solve &amp; Final Answer</div>
            <div class="step-content">${window.MathRenderer.render(item.solve)}</div>
          </div>
        </div>
      </div>
    `;
  }

  function render() {
    const list = getFiltered();
    els.countLabel.textContent = `Showing ${list.length} of ${ALL_DATA.length} questions`;

    els.jumpGrid.innerHTML = list
      .map((item) => `<a class="jump-chip" href="#card-${item.id}" data-jump="${item.id}">${item.ex} #${item.num}</a>`)
      .join("");

    if (!list.length) {
      els.container.innerHTML = "";
      els.empty.classList.remove("hidden");
      return;
    }

    els.empty.classList.add("hidden");
    els.container.innerHTML = list.map(renderCard).join("");
  }

  // Event handlers
  els.tabs.addEventListener("click", (e) => {
    const btn = e.target.closest(".tab-btn");
    if (!btn) return;
    els.tabs.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    state.exercise = btn.dataset.ex;
    render();
  });

  els.topics.addEventListener("click", (e) => {
    const btn = e.target.closest(".pill-btn");
    if (!btn) return;
    els.topics.querySelectorAll(".pill-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    state.topic = btn.dataset.topic;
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
      btn.textContent = "Show FBD & X/Y Solution ▼";
    } else {
      state.expandedIds.add(id);
      if (!det.innerHTML.trim()) {
        det.innerHTML = buildDetailsHtml(item);
      }
      det.classList.remove("collapsed");
      btn.textContent = "Hide FBD & Solution ▲";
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
        if (btn) btn.textContent = "Hide FBD & Solution ▲";
      }
    }
  });

  render();
})();
