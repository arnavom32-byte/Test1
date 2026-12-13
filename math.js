/* Offline LaTeX-subset -> HTML math formatter (zero CDN dependencies) */
(function (global) {
  "use strict";

  const GREEK_AND_SYM = {
    "\\alpha": "α",
    "\\beta": "β",
    "\\gamma": "γ",
    "\\delta": "δ",
    "\\Delta": "Δ",
    "\\theta": "θ",
    "\\phi": "φ",
    "\\pi": "π",
    "\\mu": "μ",
    "\\omega": "ω",
    "\\Omega": "Ω",
    "\\lambda": "λ",
    "\\rho": "ρ",
    "\\sigma": "σ",
    "\\tau": "τ",
    "\\ell": "ℓ",
    "\\sum": "∑",
    "\\prod": "∏",
    "\\int": "∫",
    "\\infty": "∞",
    "\\cup": "∪",
    "\\cap": "∩",
    "\\bigcup": "⋃",
    "\\bigcap": "⋂",
    "\\setminus": "∖",
    "\\emptyset": "∅",
    "\\subset": "⊂",
    "\\subseteq": "⊆",
    "\\notin": "∉",
    "\\mid": "|",
    "\\lfloor": "⌊",
    "\\rfloor": "⌋",
    "\\lceil": "⌈",
    "\\rceil": "⌉",
    "\\spadesuit": "♠",
    "\\heartsuit": "♥",
    "\\diamondsuit": "♦",
    "\\clubsuit": "♣",
    "\\det": "det",
    "\\bmod": " mod ",
    "\\times": "×",
    "\\cdot": "·",
    "\\pm": "±",
    "\\mp": "∓",
    "\\le": "≤",
    "\\leq": "≤",
    "\\ge": "≥",
    "\\geq": "≥",
    "\\neq": "≠",
    "\\ne": "≠",
    "\\ll": "≪",
    "\\gg": "≫",
    "\\in": "∈",
    "\\approx": "≈",
    "\\equiv": "≡",
    "\\sim": "∼",
    "\\propto": "∝",
    "\\Rightarrow": "⇒",
    "\\implies": "⇒",
    "\\iff": "⇔",
    "\\Leftrightarrow": "⇔",
    "\\leftrightarrow": "↔",
    "\\to": "→",
    "\\rightarrow": "→",
    "\\leftarrow": "←",
    "\\uparrow": "↑",
    "\\downarrow": "↓",
    "\\perp": "⊥",
    "\\parallel": "∥",
    "\\angle": "∠",
    "\\circ": "°",
    "\\degree": "°",
    "\\dots": "…",
    "\\ldots": "…",
    "\\cdots": "⋯",
    "\\sin": "sin",
    "\\cos": "cos",
    "\\tan": "tan",
    "\\cot": "cot",
    "\\sec": "sec",
    "\\csc": "csc",
    "\\ln": "ln",
    "\\log": "log",
    "\\max": "max",
    "\\min": "min",
    "\\avg": "avg",
    "\\quad": "  ",
    "\\qquad": "    ",
    "\\%": "%",
    "\\&": "&",
    "\\{": "{",
    "\\}": "}",
    "\\|": "‖",
    "\\,": " ",
    "\\;": " ",
    "\\:": " ",
    "\\!": "",
    "\\ ": " "
  };

  function escapeHtml(s) {
    return s
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function readBraced(str, idx) {
    if (str[idx] !== "{") {
      if (str[idx] === "\\") {
        const m = str.slice(idx).match(/^\\(?:[a-zA-Z]+|.)/);
        if (m) return { content: m[0], next: idx + m[0].length };
      }
      return { content: str[idx] || "", next: idx + 1 };
    }
    let depth = 0;
    let i = idx;
    while (i < str.length) {
      if (str[i] === "{") depth++;
      else if (str[i] === "}") {
        depth--;
        if (depth === 0) {
          return { content: str.slice(idx + 1, i), next: i + 1 };
        }
      }
      i++;
    }
    return { content: str.slice(idx + 1), next: str.length };
  }

  function convertExpr(expr) {
    let out = "";
    let i = 0;
    while (i < expr.length) {
      const ch = expr[i];
      if (ch === "\\") {
        if ((expr.startsWith("\\left", i) || expr.startsWith("\\right", i)) && !/[a-zA-Z]/.test(expr[i + (expr.startsWith("\\left", i) ? 5 : 6)] || "")) {
          let j = i + (expr.startsWith("\\left", i) ? 5 : 6);
          while (expr[j] === " ") j++;
          const delim = expr[j] || "";
          if (delim === "\\") {
            const dm = expr.slice(j).match(/^\\(?:[{}|]|lfloor|rfloor|lceil|rceil)/);
            if (dm) {
              out += GREEK_AND_SYM[dm[0]] || "";
              i = j + dm[0].length;
              continue;
            }
          }
          if (delim === ".") {
            i = j + 1;
            continue;
          }
          if ("()[]|".includes(delim)) {
            out += escapeHtml(delim);
            i = j + 1;
            continue;
          }
        }
        if (expr.startsWith("\\pmod", i) && !/[a-zA-Z]/.test(expr[i + 5] || "")) {
          let j = i + 5;
          while (expr[j] === " ") j++;
          const body = readBraced(expr, j);
          out += ` (mod ${convertExpr(body.content)})`;
          i = body.next;
          continue;
        }
        if (expr.startsWith("\\begin{", i)) {
          const mEnv = expr.slice(i).match(/^\\begin\{(pmatrix|bmatrix)\}/);
          if (mEnv) {
            const envName = mEnv[1];
            const endTag = `\\end{${envName}}`;
            const endIdx = expr.indexOf(endTag, i + mEnv[0].length);
            if (endIdx !== -1) {
              const rawMat = expr.slice(i + mEnv[0].length, endIdx);
              const rows = rawMat.split("\\\\").map((r) => r.split("&").map((c) => `<span>${convertExpr(c.trim())}</span>`).join(""));
              const openB = envName === "pmatrix" ? "(" : "[";
              const closeB = envName === "pmatrix" ? ")" : "]";
              out += `${openB}<span class="m-mat">${rows.map((r) => `<span class="m-mat-row">${r}</span>`).join("")}</span>${closeB}`;
              i = endIdx + endTag.length;
              continue;
            }
          }
        }
        if (expr.startsWith("\\frac", i) && !/[a-zA-Z]/.test(expr[i + 5] || "")) {
          let j = i + 5;
          while (expr[j] === " ") j++;
          const num = readBraced(expr, j);
          j = num.next;
          while (expr[j] === " ") j++;
          const den = readBraced(expr, j);
          out += `<span class="m-frac"><span class="m-num">${convertExpr(num.content)}</span><span class="m-den">${convertExpr(den.content)}</span></span>`;
          i = den.next;
          continue;
        }
        if (expr.startsWith("\\binom", i) && !/[a-zA-Z]/.test(expr[i + 6] || "")) {
          let j = i + 6;
          while (expr[j] === " ") j++;
          const top = readBraced(expr, j);
          j = top.next;
          while (expr[j] === " ") j++;
          const bot = readBraced(expr, j);
          out += `(<span class="m-binom"><span class="m-num">${convertExpr(top.content)}</span><span class="m-den">${convertExpr(bot.content)}</span></span>)`;
          i = bot.next;
          continue;
        }
        if ((expr.startsWith("\\bar", i) || expr.startsWith("\\overline", i)) && !/[a-zA-Z]/.test(expr[i + (expr.startsWith("\\bar", i) ? 4 : 9)] || "")) {
          let j = i + (expr.startsWith("\\bar", i) ? 4 : 9);
          while (expr[j] === " ") j++;
          const body = readBraced(expr, j);
          out += `<span class="m-bar">${convertExpr(body.content)}</span>`;
          i = body.next;
          continue;
        }
        if (expr.startsWith("\\sqrt", i) && !/[a-zA-Z]/.test(expr[i + 5] || "")) {
          let j = i + 5;
          while (expr[j] === " ") j++;
          const body = readBraced(expr, j);
          out += `<span class="m-sqrt"><span class="m-sqrt-rad">√</span><span class="m-sqrt-body">${convertExpr(body.content)}</span></span>`;
          i = body.next;
          continue;
        }
        if (expr.startsWith("\\vec", i) && !/[a-zA-Z]/.test(expr[i + 4] || "")) {
          let j = i + 4;
          while (expr[j] === " ") j++;
          const body = readBraced(expr, j);
          out += `<span class="m-vec">${convertExpr(body.content)}</span>`;
          i = body.next;
          continue;
        }
        if (expr.startsWith("\\hat", i) && !/[a-zA-Z]/.test(expr[i + 4] || "")) {
          let j = i + 4;
          while (expr[j] === " ") j++;
          const body = readBraced(expr, j);
          out += `<span class="m-hat">${convertExpr(body.content)}</span>`;
          i = body.next;
          continue;
        }
        if (expr.startsWith("\\tilde", i) && !/[a-zA-Z]/.test(expr[i + 6] || "")) {
          let j = i + 6;
          while (expr[j] === " ") j++;
          const body = readBraced(expr, j);
          out += `<span class="m-tilde">${convertExpr(body.content)}</span>`;
          i = body.next;
          continue;
        }
        if (expr.startsWith("\\text", i) && !/[a-zA-Z]/.test(expr[i + 5] || "")) {
          let j = i + 5;
          while (expr[j] === " ") j++;
          const body = readBraced(expr, j);
          out += `<span class="m-text">${escapeHtml(body.content)}</span>`;
          i = body.next;
          continue;
        }
        const m = expr.slice(i).match(/^\\(?:[a-zA-Z]+|[()\[\]|,;:%&{}! ])/);
        if (m && GREEK_AND_SYM[m[0]] !== undefined) {
          out += GREEK_AND_SYM[m[0]];
          i += m[0].length;
          if (/^\\[a-zA-Z]+$/.test(m[0]) && expr[i] === " ") {
            if (/^\\(sin|cos|tan|cot|sec|csc|ln|log)$/.test(m[0])) {
              out += " ";
            }
            i++;
          }
          continue;
        }
        out += escapeHtml(ch);
        i++;
        continue;
      }

      if (ch === "_" || ch === "^") {
        const tag = ch === "_" ? "sub" : "sup";
        let j = i + 1;
        while (expr[j] === " ") j++;
        const arg = readBraced(expr, j);
        out += `<${tag}>${convertExpr(arg.content)}</${tag}>`;
        i = arg.next;
        continue;
      }

      if (ch === "{") {
        const grp = readBraced(expr, i);
        out += convertExpr(grp.content);
        i = grp.next;
        continue;
      }

      if (ch === "-") {
        out += "−";
        i++;
        continue;
      }

      out += escapeHtml(ch);
      i++;
    }
    return out;
  }

  function renderMathText(raw) {
    if (raw === null || raw === undefined) return "";
    const str = String(raw);
    const parts = str.split(/(\$\$[^$]+\$\$|\$[^$]+\$)/g);
    return parts
      .map((part) => {
        if (part.startsWith("$$") && part.endsWith("$$")) {
          const inner = part.slice(2, -2).trim();
          return `<span class="eq-line"><span class="m-math">${convertExpr(inner)}</span></span>`;
        }
        if (part.startsWith("$") && part.endsWith("$")) {
          const inner = part.slice(1, -1);
          return `<span class="m-math">${convertExpr(inner)}</span>`;
        }
        return escapeHtml(part).replace(/\n/g, "<br>");
      })
      .join("");
  }

  global.MathRenderer = {
    render: renderMathText,
    convertExpr: convertExpr
  };
})(typeof window !== "undefined" ? window : globalThis);
