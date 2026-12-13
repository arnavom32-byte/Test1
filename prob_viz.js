/* SVG Probability Diagram Renderer: Venn, Tree, Grid, Bar & Geometric plots */
(function (global) {
  "use strict";

  let vizUid = 0;

  function esc(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function el(tag, attrs, inner) {
    const a = Object.entries(attrs || {})
      .map(([k, v]) => `${k}="${esc(v)}"`)
      .join(" ");
    return inner !== undefined ? `<${tag} ${a}>${inner}</${tag}>` : `<${tag} ${a}/>`;
  }

  function renderVenn2(spec) {
    const aLbl = spec.a || "A";
    const bLbl = spec.b || "B";
    return (
      el("rect", { x: 18, y: 24, width: 264, height: 148, rx: 8, fill: spec.bg || "#f8fafc", stroke: "#334155", "stroke-width": 1.6 }) +
      el("text", { x: 268, y: 40, "text-anchor": "end", "font-size": 10.5, "font-weight": 700, fill: "#475569" }, esc(spec.u || "S")) +
      el("circle", { cx: 118, cy: 98, r: 48, fill: spec.fillA || "rgba(37,99,235,0.16)", stroke: "#1d4ed8", "stroke-width": 1.8 }) +
      el("circle", { cx: 182, cy: 98, r: 48, fill: spec.fillB || "rgba(5,150,105,0.16)", stroke: "#059669", "stroke-width": 1.8 }) +
      el("text", { x: 84, y: 58, "font-size": 11, "font-weight": 700, fill: "#1e40af" }, esc(aLbl)) +
      el("text", { x: 210, y: 58, "font-size": 11, "font-weight": 700, fill: "#065f46" }, esc(bLbl)) +
      el("text", { x: 94, y: 102, "text-anchor": "middle", "font-size": 10, "font-weight": 700, fill: "#0f172a" }, esc(spec.onlyA || "")) +
      el("text", { x: 150, y: 102, "text-anchor": "middle", "font-size": 10, "font-weight": 700, fill: "#0f172a" }, esc(spec.both || "")) +
      el("text", { x: 206, y: 102, "text-anchor": "middle", "font-size": 10, "font-weight": 700, fill: "#0f172a" }, esc(spec.onlyB || "")) +
      el("text", { x: 150, y: 162, "text-anchor": "middle", "font-size": 9.8, "font-weight": 600, fill: "#475569" }, esc(spec.neither || ""))
    );
  }

  function renderVenn3(spec) {
    return (
      el("rect", { x: 16, y: 22, width: 268, height: 158, rx: 8, fill: "#f8fafc", stroke: "#334155", "stroke-width": 1.6 }) +
      el("circle", { cx: 125, cy: 82, r: 40, fill: "rgba(37,99,235,0.14)", stroke: "#1d4ed8", "stroke-width": 1.6 }) +
      el("circle", { cx: 175, cy: 82, r: 40, fill: "rgba(5,150,105,0.14)", stroke: "#059669", "stroke-width": 1.6 }) +
      el("circle", { cx: 150, cy: 124, r: 40, fill: "rgba(124,58,237,0.14)", stroke: "#7c3aed", "stroke-width": 1.6 }) +
      el("text", { x: 86, y: 54, "font-size": 10.5, "font-weight": 700, fill: "#1e40af" }, esc(spec.a || "A")) +
      el("text", { x: 206, y: 54, "font-size": 10.5, "font-weight": 700, fill: "#065f46" }, esc(spec.b || "B")) +
      el("text", { x: 150, y: 173, "text-anchor": "middle", "font-size": 10.5, "font-weight": 700, fill: "#6b21a8" }, esc(spec.c || "C")) +
      el("text", { x: 150, y: 100, "text-anchor": "middle", "font-size": 9.5, "font-weight": 700, fill: "#0f172a" }, esc(spec.center || "A∩B∩C")) +
      el("text", { x: 106, y: 84, "text-anchor": "middle", "font-size": 9, fill: "#334155" }, esc(spec.onlyA || "")) +
      el("text", { x: 194, y: 84, "text-anchor": "middle", "font-size": 9, fill: "#334155" }, esc(spec.onlyB || "")) +
      el("text", { x: 150, y: 142, "text-anchor": "middle", "font-size": 9, fill: "#334155" }, esc(spec.onlyC || ""))
    );
  }

  function renderTree(spec, uid) {
    // Expect branches: [{ label, p, children: [{ label, p, highlight }] }]
    const branches = spec.branches || [];
    const n = branches.length || 1;
    let out = el("circle", { cx: 36, cy: 100, r: 14, fill: "#e0e7ff", stroke: "#1d4ed8", "stroke-width": 1.6 }) +
      el("text", { x: 36, y: 104, "text-anchor": "middle", "font-size": 9.5, "font-weight": 700, fill: "#1e3a8a" }, esc(spec.root || "Start"));

    branches.forEach((b, idx) => {
      const y1 = 36 + ((idx + 0.5) / n) * 132;
      const stroke = b.highlight ? "#be185d" : "#334155";
      out += el("line", { x1: 50, y1: 100, x2: 128, y2: y1, stroke, "stroke-width": 1.7 });
      out += el("text", { x: 88, y: (100 + y1) / 2 - 5, "text-anchor": "middle", "font-size": 9.2, "font-weight": 700, fill: "#0284c7" }, esc(b.p || ""));
      out += el("rect", { x: 128, y: y1 - 12, width: 52, height: 24, rx: 5, fill: b.highlight ? "#fce7f3" : "#f1f5f9", stroke, "stroke-width": 1.4 });
      out += el("text", { x: 154, y: y1 + 4, "text-anchor": "middle", "font-size": 9.2, "font-weight": 700, fill: "#0f172a" }, esc(b.label || ""));

      const kids = b.children || [];
      const kn = kids.length;
      kids.forEach((c, j) => {
        const spread = Math.min(34, 95 / Math.max(n, 1));
        const y2 = y1 + (j - (kn - 1) / 2) * spread;
        const cStroke = c.highlight ? "#059669" : "#64748b";
        out += el("line", { x1: 180, y1: y1, x2: 238, y2: y2, stroke: cStroke, "stroke-width": 1.5 });
        out += el("text", { x: 208, y: (y1 + y2) / 2 - 4, "text-anchor": "middle", "font-size": 8.8, "font-weight": 700, fill: "#7c3aed" }, esc(c.p || ""));
        out += el("rect", { x: 238, y: y2 - 10, width: 52, height: 20, rx: 4, fill: c.highlight ? "#dcfce7" : "#fff", stroke: cStroke, "stroke-width": 1.3 });
        out += el("text", { x: 264, y: y2 + 3.5, "text-anchor": "middle", "font-size": 8.8, "font-weight": 700, fill: "#0f172a" }, esc(c.label || ""));
      });
    });
    return out;
  }

  function renderBars(spec) {
    const bars = spec.bars || [];
    const maxV = Math.max(...bars.map((b) => b.val || 0.01), 0.01);
    const n = bars.length || 1;
    const w = 220 / n;
    let out = el("line", { x1: 42, y1: 150, x2: 274, y2: 150, stroke: "#334155", "stroke-width": 1.6 }) +
      el("line", { x1: 42, y1: 150, x2: 42, y2: 34, stroke: "#334155", "stroke-width": 1.6 });
    bars.forEach((b, i) => {
      const bh = ((b.val || 0) / maxV) * 95;
      const x = 48 + i * w;
      const y = 150 - bh;
      out += el("rect", { x: x + 3, y, width: Math.max(8, w - 6), height: bh, rx: 3, fill: b.highlight ? "#2563eb" : "#93c5fd", stroke: "#1e40af", "stroke-width": 1 });
      out += el("text", { x: x + w / 2, y: 164, "text-anchor": "middle", "font-size": 9, "font-weight": 700, fill: "#334155" }, esc(b.label || ""));
      out += el("text", { x: x + w / 2, y: Math.max(30, y - 4), "text-anchor": "middle", "font-size": 8.5, "font-weight": 700, fill: "#0f172a" }, esc(b.pLabel || ""));
    });
    return out;
  }

  function renderCustom(spec) {
    let out = "";
    (spec.shapes || []).forEach((s) => {
      if (s.type === "rect") out += el("rect", { x: s.x, y: s.y, width: s.w, height: s.h, rx: s.rx || 4, fill: s.fill || "#e2e8f0", stroke: s.stroke || "#334155", "stroke-width": 1.5, "stroke-dasharray": s.dashed ? "4 3" : "none" });
      if (s.type === "circle") out += el("circle", { cx: s.cx, cy: s.cy, r: s.r, fill: s.fill || "#dbeafe", stroke: s.stroke || "#1d4ed8", "stroke-width": 1.5 });
      if (s.type === "line") out += el("line", { x1: s.x1, y1: s.y1, x2: s.x2, y2: s.y2, stroke: s.stroke || "#334155", "stroke-width": s.width || 1.6, "stroke-dasharray": s.dashed ? "4 3" : "none" });
      if (s.type === "path") out += el("path", { d: s.d, fill: s.fill || "none", stroke: s.stroke || "#1d4ed8", "stroke-width": s.width || 1.8 });
      if (s.type === "text") out += el("text", { x: s.x, y: s.y, "text-anchor": s.anchor || "middle", "font-size": s.size || 10, "font-weight": s.bold ? 700 : 500, fill: s.color || "#0f172a" }, esc(s.text));
      if (s.label) out += el("text", { x: s.lx ?? ((s.x || 0) + (s.w || 0) / 2 || s.cx || 150), y: s.ly ?? ((s.y || 0) + (s.h || 0) / 2 + 4 || (s.cy || 100) + 4), "text-anchor": "middle", "font-size": 9.8, "font-weight": 700, fill: "#0f172a" }, esc(s.label));
    });
    return out;
  }

  function renderProbViz(spec) {
    if (!spec) return "";
    const uid = ++vizUid;
    const w = 300;
    const h = 190;
    let body = "";
    if (spec.kind === "venn2") body = renderVenn2(spec);
    else if (spec.kind === "venn3") body = renderVenn3(spec);
    else if (spec.kind === "tree") body = renderTree(spec, uid);
    else if (spec.kind === "bars") body = renderBars(spec);
    else body = renderCustom(spec);

    const caption = spec.caption
      ? el("text", { x: w / 2, y: 14, "text-anchor": "middle", "font-size": 10.2, "font-weight": 700, fill: "#334155" }, esc(spec.caption))
      : "";

    return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(spec.caption || "Probability Diagram")}">${caption}${body}</svg>`;
  }

  global.ProbViz = {
    render: renderProbViz
  };
})(typeof window !== "undefined" ? window : globalThis);
