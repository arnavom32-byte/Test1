/* Declarative SVG Free Body Diagram (FBD) & System Force Renderer */
(function (global) {
  "use strict";

  const COLORS = {
    grav: "#dc2626",     // Weight mg
    norm: "#0284c7",     // Normal N
    tens: "#7c3aed",     // Tension T
    spring: "#7c3aed",   // Spring kx
    fric: "#d97706",     // Friction f
    ext: "#be185d",      // External F
    impulse: "#be185d",  // Impulse J
    vel: "#059669",      // Velocity v_x, v_y
    acc: "#6d28d9",      // Acceleration a
    com: "#0f172a"
  };

  function esc(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function svgEl(tag, attrs, inner) {
    const a = Object.entries(attrs || {})
      .map(([k, v]) => `${k}="${esc(v)}"`)
      .join(" ");
    return inner !== undefined
      ? `<${tag} ${a}>${inner}</${tag}>`
      : `<${tag} ${a}/>`;
  }

  let fbdUid = 0;

  function renderShape(el) {
    const type = el.type;
    if (type === "polygon") {
      return svgEl("polygon", {
        points: el.points,
        fill: el.fill || "#e2e8f0",
        stroke: el.color || "#334155",
        "stroke-width": el.width || 1.8,
        "stroke-dasharray": el.dashed ? "4 3" : "none"
      }) + (el.label ? svgEl("text", { x: el.lx ?? 150, y: el.ly ?? 110, "text-anchor": "middle", "font-size": 10.5, "font-weight": 700, fill: "#0f172a" }, esc(el.label)) : "");
    }
    if (type === "ground") {
      const y = el.y ?? 165;
      const x1 = el.x1 ?? 15;
      const x2 = el.x2 ?? 285;
      let hatches = "";
      for (let x = x1; x <= x2 - 8; x += 12) {
        hatches += svgEl("line", { x1: x, y1: y, x2: x - 6, y2: y + 8, stroke: "#64748b", "stroke-width": 1.2 });
      }
      const lbl = el.label
        ? svgEl("text", { x: (x1 + x2) / 2, y: y + 20, "text-anchor": "middle", "font-size": 10, fill: "#475569" }, esc(el.label))
        : "";
      return svgEl("line", { x1, y1: y, x2, y2: y, stroke: "#334155", "stroke-width": 2 }) + hatches + lbl;
    }

    if (type === "water") {
      const y = el.y ?? 162;
      const x1 = el.x1 ?? 15;
      const x2 = el.x2 ?? 285;
      return svgEl("rect", { x: x1, y, width: x2 - x1, height: 22, fill: "#e0f2fe", stroke: "none" }) +
        svgEl("line", { x1, y1: y, x2, y2: y, stroke: "#0284c7", "stroke-width": 1.8, "stroke-dasharray": "6 3" }) +
        (el.label ? svgEl("text", { x: (x1 + x2) / 2, y: y + 15, "text-anchor": "middle", "font-size": 10, fill: "#0369a1" }, esc(el.label)) : "");
    }

    if (type === "wall") {
      const x = el.x ?? 45;
      const y1 = el.y1 ?? 35;
      const y2 = el.y2 ?? 165;
      const dir = el.side === "right" ? 1 : -1;
      let hatches = "";
      for (let y = y1; y <= y2 - 8; y += 12) {
        hatches += svgEl("line", { x1: x, y1: y, x2: x + dir * 7, y2: y + 6, stroke: "#64748b", "stroke-width": 1.2 });
      }
      return svgEl("line", { x1: x, y1, x2: x, y2, stroke: "#334155", "stroke-width": 2.2 }) + hatches;
    }

    if (type === "ceiling") {
      const y = el.y ?? 25;
      const x1 = el.x1 ?? 70;
      const x2 = el.x2 ?? 230;
      let hatches = "";
      for (let x = x1 + 6; x <= x2; x += 12) {
        hatches += svgEl("line", { x1: x, y1: y, x2: x - 6, y2: y - 7, stroke: "#64748b", "stroke-width": 1.2 });
      }
      return svgEl("line", { x1, y1: y, x2, y2: y, stroke: "#334155", "stroke-width": 2.2 }) + hatches;
    }

    if (type === "incline" || type === "wedge") {
      const pts = el.points || "60,165 210,165 60,75";
      const fill = el.fill || "#e2e8f0";
      const lbl = el.label
        ? svgEl("text", { x: el.lx ?? 110, y: el.ly ?? 145, "text-anchor": "middle", "font-size": 11, "font-weight": 700, fill: "#1e293b" }, esc(el.label))
        : "";
      return svgEl("polygon", { points: pts, fill, stroke: "#334155", "stroke-width": 1.8 }) + lbl;
    }

    if (type === "block" || type === "rect") {
      const x = el.x ?? 120;
      const y = el.y ?? 115;
      const w = el.w ?? 52;
      const h = el.h ?? 36;
      const fill = el.fill || "#f1f5f9";
      const dash = el.dashed ? "4 3" : "none";
      const tr = el.rotate ? `rotate(${el.rotate} ${x + w / 2} ${y + h / 2})` : "";
      const rect = svgEl("rect", { x, y, width: w, height: h, rx: 3, fill, stroke: "#1e293b", "stroke-width": 1.8, "stroke-dasharray": dash, transform: tr });
      const lbl = el.label
        ? svgEl("text", { x: x + w / 2, y: y + h / 2 + 4, "text-anchor": "middle", "font-size": 11, "font-weight": 700, fill: "#0f172a", transform: tr }, esc(el.label))
        : "";
      return rect + lbl;
    }

    if (type === "circle" || type === "ball" || type === "pulley") {
      const cx = el.cx ?? 150;
      const cy = el.cy ?? 100;
      const r = el.r ?? 18;
      const fill = el.fill || (type === "pulley" ? "#e2e8f0" : "#dbeafe");
      const dash = el.dashed ? "4 3" : "none";
      const c = svgEl("circle", { cx, cy, r, fill, stroke: "#1e293b", "stroke-width": 1.8, "stroke-dasharray": dash });
      const dot = type === "pulley" ? svgEl("circle", { cx, cy, r: 2.5, fill: "#1e293b" }) : "";
      const lbl = el.label
        ? svgEl("text", { x: cx, y: cy + 4, "text-anchor": "middle", "font-size": 11, "font-weight": 700, fill: "#0f172a" }, esc(el.label))
        : "";
      return c + dot + lbl;
    }

    if (type === "spring") {
      const x1 = el.x1 ?? 100;
      const y1 = el.y1 ?? 120;
      const x2 = el.x2 ?? 190;
      const y2 = el.y2 ?? 120;
      const coils = el.coils ?? 7;
      const dx = x2 - x1;
      const dy = y2 - y1;
      const len = Math.hypot(dx, dy) || 1;
      const ux = dx / len, uy = dy / len;
      const nx = -uy, ny = ux;
      const amp = el.amp ?? 6;
      const pad = Math.min(10, len * 0.12);
      const pts = [`${x1},${y1}`, `${x1 + ux * pad},${y1 + uy * pad}`];
      const seg = (len - 2 * pad) / coils;
      for (let i = 0; i < coils; i++) {
        const d = pad + seg * (i + 0.5);
        const sign = i % 2 === 0 ? 1 : -1;
        pts.push(`${(x1 + ux * d + nx * amp * sign).toFixed(1)},${(y1 + uy * d + ny * amp * sign).toFixed(1)}`);
      }
      pts.push(`${x2 - ux * pad},${y2 - uy * pad}`, `${x2},${y2}`);
      const p = svgEl("polyline", { points: pts.join(" "), fill: "none", stroke: "#6d28d9", "stroke-width": 1.8 });
      const lbl = el.label
        ? svgEl("text", { x: (x1 + x2) / 2, y: (y1 + y2) / 2 - 10, "text-anchor": "middle", "font-size": 10.5, "font-weight": 700, fill: "#6d28d9" }, esc(el.label))
        : "";
      return p + lbl;
    }

    if (type === "rod" || type === "string" || type === "line") {
      const x1 = el.x1 ?? 60, y1 = el.y1 ?? 100, x2 = el.x2 ?? 200, y2 = el.y2 ?? 100;
      const sw = el.width ?? (type === "rod" ? 4.5 : 1.6);
      const stroke = el.color || (type === "rod" ? "#475569" : "#1e293b");
      const dash = el.dashed ? "4 3" : "none";
      const line = svgEl("line", { x1, y1, x2, y2, stroke, "stroke-width": sw, "stroke-linecap": "round", "stroke-dasharray": dash });
      const lbl = el.label
        ? svgEl("text", { x: el.lx ?? (x1 + x2) / 2, y: el.ly ?? ((y1 + y2) / 2 - 7), "text-anchor": "middle", "font-size": 10.5, "font-weight": 700, fill: "#0f172a" }, esc(el.label))
        : "";
      return line + lbl;
    }

    if (type === "path" || type === "arc") {
      return svgEl("path", {
        d: el.d,
        fill: el.fill || "none",
        stroke: el.color || "#334155",
        "stroke-width": el.width || 1.8,
        "stroke-dasharray": el.dashed ? "4 3" : "none"
      }) + (el.label ? svgEl("text", { x: el.lx ?? 150, y: el.ly ?? 90, "text-anchor": "middle", "font-size": 10.5, "font-weight": 700, fill: "#0f172a" }, esc(el.label)) : "");
    }

    if (type === "com") {
      const cx = el.cx ?? 150, cy = el.cy ?? 100;
      return svgEl("circle", { cx, cy, r: 4.5, fill: "#fff", stroke: "#0f172a", "stroke-width": 1.6 }) +
        svgEl("line", { x1: cx - 6, y1: cy, x2: cx + 6, y2: cy, stroke: "#0f172a", "stroke-width": 1.2 }) +
        svgEl("line", { x1: cx, y1: cy - 6, x2: cx, y2: cy + 6, stroke: "#0f172a", "stroke-width": 1.2 }) +
        svgEl("text", { x: cx + (el.dx ?? 8), y: cy + (el.dy ?? -6), "font-size": 9.5, "font-weight": 800, fill: "#0f172a" }, esc(el.label || "COM"));
    }

    if (type === "text") {
      return svgEl("text", {
        x: el.x ?? 150,
        y: el.y ?? 20,
        "text-anchor": el.anchor || "middle",
        "font-size": el.size || 10.5,
        "font-weight": el.bold ? 700 : 500,
        fill: el.color || "#334155"
      }, esc(el.text));
    }

    return "";
  }

  function renderVector(v, uid) {
    const kind = v.kind || "ext";
    const color = v.color || COLORS[kind] || COLORS.ext;
    const x1 = v.x1, y1 = v.y1, x2 = v.x2, y2 = v.y2;
    const dash = (kind === "vel" || v.dashed) ? "4 2.5" : "none";
    const markerId = `arr-${uid}-${kind}`;
    const line = svgEl("line", {
      x1, y1, x2, y2,
      stroke: color,
      "stroke-width": 2,
      "stroke-dasharray": dash,
      "marker-end": `url(#${markerId})`
    });

    // Place label near arrowhead or custom offset
    const dx = x2 - x1;
    const dy = y2 - y1;
    const tx = v.lx ?? (x2 + (Math.abs(dx) < 6 ? 7 : Math.sign(dx) * 4));
    const ty = v.ly ?? (y2 + (Math.abs(dy) < 6 ? -6 : (dy > 0 ? 11 : -5)));
    const anchor = v.anchor || (Math.abs(dx) < 6 ? "start" : (dx >= 0 ? "start" : "end"));
    const lbl = v.label
      ? svgEl("text", { x: tx, y: ty, "text-anchor": anchor, "font-size": 10.5, "font-weight": 700, fill: color }, esc(v.label))
      : "";
    return line + lbl;
  }

  function renderAxes(axes, uid) {
    if (axes === false) return "";
    const ox = axes?.ox ?? 26;
    const oy = axes?.oy ?? 46;
    const len = 22;
    return svgEl("g", { opacity: 0.85 },
      svgEl("line", { x1: ox, y1: oy, x2: ox + len, y2: oy, stroke: "#475569", "stroke-width": 1.3, "marker-end": `url(#arr-${uid}-axis)` }) +
      svgEl("line", { x1: ox, y1: oy, x2: ox, y2: oy - len, stroke: "#475569", "stroke-width": 1.3, "marker-end": `url(#arr-${uid}-axis)` }) +
      svgEl("text", { x: ox + len + 4, y: oy + 3, "font-size": 9.5, "font-weight": 700, fill: "#475569" }, esc(axes?.xLabel || "+x")) +
      svgEl("text", { x: ox - 3, y: oy - len - 4, "text-anchor": "middle", "font-size": 9.5, "font-weight": 700, fill: "#475569" }, esc(axes?.yLabel || "+y"))
    );
  }

  function renderDefs(uid) {
    const kinds = Object.entries(COLORS).concat([["axis", "#475569"]]);
    return svgEl("defs", {}, kinds.map(([k, color]) =>
      svgEl("marker", {
        id: `arr-${uid}-${k}`,
        viewBox: "0 0 10 10",
        refX: 8,
        refY: 5,
        markerWidth: 6,
        markerHeight: 6,
        orient: "auto-start-reverse"
      }, svgEl("path", { d: "M 0 1.5 L 9 5 L 0 8.5 z", fill: color }))
    ).join(""));
  }

  function renderFBD(spec) {
    if (!spec) return "";
    const uid = ++fbdUid;
    const w = spec.width || 300;
    const h = spec.height || 195;
    const shapesHtml = (spec.shapes || []).map(renderShape).join("");
    const vectorsHtml = (spec.vectors || []).map((v) => renderVector(v, uid)).join("");
    const axesHtml = renderAxes(spec.axes, uid);
    const titleHtml = spec.caption
      ? svgEl("text", { x: w / 2, y: 14, "text-anchor": "middle", "font-size": 10.5, "font-weight": 700, fill: "#334155" }, esc(spec.caption))
      : "";

    return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(spec.caption || "Free Body Diagram")}">${renderDefs(uid)}${titleHtml}${axesHtml}${shapesHtml}${vectorsHtml}</svg>`;
  }

  global.FBDRenderer = {
    render: renderFBD,
    COLORS: COLORS
  };
})(typeof window !== "undefined" ? window : globalThis);
