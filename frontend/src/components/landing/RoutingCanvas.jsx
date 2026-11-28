import React, { useEffect, useRef, useState } from "react";
import { LogoTile, KitLogo } from "./Logo";

/**
 * Gráfico do hero — versão própria da SevenX.
 * Cada quadradinho é uma impressão. Ela entra pela esquerda (algumas
 * mostram a bandeira do país do visitante), chega ao roteador —
 * desenhado como o logo — e sai na cor da rede escolhida. A escolha
 * segue o tier da região do visitante. As porcentagens à direita são contadas a
 * partir do que realmente chegou em cada rede na animação.
 * É uma simulação com pesos de exemplo, e está rotulada como tal.
 */
const LANES = [0.2, 0.5, 0.8];
const NETWORKS = ["Network A", "Network B", "Network C"];
const TIER_WEIGHTS = [
  [0.64, 0.26, 0.1],
  [0.24, 0.54, 0.22],
  [0.1, 0.28, 0.62],
];
const REGIONS = [
  ["US", 0],
  ["DE", 0],
  ["GB", 0],
  ["CA", 0],
  ["FR", 0],
  ["BR", 1],
  ["MX", 1],
  ["ES", 1],
  ["IN", 2],
  ["ID", 2],
  ["PH", 2],
];

// ── Bandeiras ──────────────────────────────────────────────────────
// Desenhadas à mão (emoji de bandeira não renderiza no Windows) e
// pré-renderizadas uma vez em canvases pequenos, para custar pouco.
const FW = 22;
const FH = 15;

const bands = (g, colors, vertical, weights) => {
  const ws = weights || colors.map(() => 1);
  const total = ws.reduce((a, b) => a + b, 0);
  let pos = 0;
  colors.forEach((c, i) => {
    const len = (ws[i] / total) * (vertical ? FW : FH);
    g.fillStyle = c;
    if (vertical) g.fillRect(pos, 0, len + 0.5, FH);
    else g.fillRect(0, pos, FW, len + 0.5);
    pos += len;
  });
};
const dot = (g, x, y, r, color) => {
  g.fillStyle = color;
  g.beginPath();
  g.arc(x, y, r, 0, Math.PI * 2);
  g.fill();
};
const line = (g, x1, y1, x2, y2, width, color) => {
  g.strokeStyle = color;
  g.lineWidth = width;
  g.beginPath();
  g.moveTo(x1, y1);
  g.lineTo(x2, y2);
  g.stroke();
};

const FLAG_PAINTERS = {
  DE: (g) => bands(g, ["#000000", "#DD0000", "#FFCE00"]),
  FR: (g) => bands(g, ["#0055A4", "#FFFFFF", "#EF4135"], true),
  ID: (g) => bands(g, ["#CE1126", "#FFFFFF"]),
  ES: (g) => bands(g, ["#AA151B", "#F1BF00", "#AA151B"], false, [1, 2, 1]),
  MX: (g) => {
    bands(g, ["#006847", "#FFFFFF", "#CE1126"], true);
    dot(g, FW / 2, FH / 2, 1.7, "#8A6A3B");
  },
  IN: (g) => {
    bands(g, ["#FF9933", "#FFFFFF", "#138808"]);
    g.strokeStyle = "#000080";
    g.lineWidth = 0.8;
    g.beginPath();
    g.arc(FW / 2, FH / 2, 1.8, 0, Math.PI * 2);
    g.stroke();
  },
  BR: (g) => {
    g.fillStyle = "#009C3B";
    g.fillRect(0, 0, FW, FH);
    g.fillStyle = "#FFDF00";
    g.beginPath();
    g.moveTo(FW / 2, 1.8);
    g.lineTo(FW - 2, FH / 2);
    g.lineTo(FW / 2, FH - 1.8);
    g.lineTo(2, FH / 2);
    g.closePath();
    g.fill();
    dot(g, FW / 2, FH / 2, 3.3, "#002776");
  },
  CA: (g) => {
    bands(g, ["#D52B1E", "#FFFFFF", "#D52B1E"], true, [1, 2, 1]);
    // folha de bordo simplificada
    const cx = FW / 2;
    const pts = [
      [0, -4], [1.2, -1.6], [3.2, -2], [2.2, 0.4], [3.4, 1.4], [0.6, 2],
      [0.6, 4], [-0.6, 4], [-0.6, 2], [-3.4, 1.4], [-2.2, 0.4], [-3.2, -2], [-1.2, -1.6],
    ];
    g.fillStyle = "#D52B1E";
    g.beginPath();
    pts.forEach(([x, y], i) => (i ? g.lineTo(cx + x, FH / 2 + y) : g.moveTo(cx + x, FH / 2 + y)));
    g.closePath();
    g.fill();
  },
  PH: (g) => {
    bands(g, ["#0038A8", "#CE1126"]);
    g.fillStyle = "#FFFFFF";
    g.beginPath();
    g.moveTo(0, 0);
    g.lineTo(FW * 0.45, FH / 2);
    g.lineTo(0, FH);
    g.closePath();
    g.fill();
    dot(g, FW * 0.15, FH / 2, 1.4, "#FCD116");
  },
  US: (g) => {
    const stripes = [];
    for (let i = 0; i < 7; i += 1) stripes.push(i % 2 ? "#FFFFFF" : "#B22234");
    bands(g, stripes);
    g.fillStyle = "#3C3B6E";
    g.fillRect(0, 0, FW * 0.45, (FH / 7) * 4);
  },
  GB: (g) => {
    g.fillStyle = "#012169";
    g.fillRect(0, 0, FW, FH);
    line(g, 0, 0, FW, FH, 3, "#FFFFFF");
    line(g, FW, 0, 0, FH, 3, "#FFFFFF");
    line(g, 0, 0, FW, FH, 1.1, "#C8102E");
    line(g, FW, 0, 0, FH, 1.1, "#C8102E");
    line(g, FW / 2, 0, FW / 2, FH, 4.8, "#FFFFFF");
    line(g, 0, FH / 2, FW, FH / 2, 4.8, "#FFFFFF");
    line(g, FW / 2, 0, FW / 2, FH, 2.6, "#C8102E");
    line(g, 0, FH / 2, FW, FH / 2, 2.6, "#C8102E");
  },
};

const buildFlags = () => {
  const SCALE = 3;
  const out = {};
  Object.keys(FLAG_PAINTERS).forEach((code) => {
    const c = document.createElement("canvas");
    c.width = FW * SCALE;
    c.height = FH * SCALE;
    const g = c.getContext("2d");
    g.scale(SCALE, SCALE);
    g.beginPath();
    if (g.roundRect) g.roundRect(0, 0, FW, FH, 3.5);
    else g.rect(0, 0, FW, FH);
    g.clip();
    FLAG_PAINTERS[code](g);
    out[code] = c;
  });
  return out;
};

const COUNT = 520;
const smooth = (u) => u * u * (3 - 2 * u);

const pickLane = (tier) => {
  const w = TIER_WEIGHTS[tier];
  const r = Math.random();
  if (r < w[0]) return 0;
  return r < w[0] + w[1] ? 1 : 2;
};

const RoutingCanvas = ({ kit, className = "" }) => {
  const canvasRef = useRef(null);
  const routerLabelRef = useRef(null);
  const [share, setShare] = useState([36, 36, 28]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext("2d");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let w = 0;
    let h = 0;
    let routerX = 0.68;
    let raf = 0;
    let visible = true;
    let last = performance.now();
    let clock = 0;
    let sinceShare = 0;
    const arrived = [36, 36, 28];
    let colors = { fg: "", accent: "", fill: "", onFill: "", border: "", nets: [] };

    // Os tokens da landing vivem em .lx, então lemos do próprio canvas
    const readColors = () => {
      const s = getComputedStyle(canvas);
      const v = (name) => s.getPropertyValue(name).trim();
      colors = {
        fg: v("--foreground"),
        accent: v("--accent"),
        fill: v("--lx-fill"),
        onFill: v("--lx-on-fill"),
        border: v("--border"),
        nets: [v("--lx-n1"), v("--lx-n2"), v("--lx-n3")],
      };
    };

    const spawn = (scatter) => {
      const [code, tier] = REGIONS[Math.floor(Math.random() * REGIONS.length)];
      return {
        t: scatter ? Math.random() : 0,
        speed: 0.06 + Math.random() * 0.06,
        start: 0.04 + Math.random() * 0.92,
        lane: pickLane(tier),
        code: Math.random() < 0.085 ? code : null,
        end: (Math.random() - 0.5) * 0.09,
        off: (Math.random() - 0.5) * 10,
        phase: Math.random() * Math.PI * 2,
        size: 2.2 + Math.random() * 2.6,
      };
    };

    const flags = buildFlags();
    const parts = Array.from({ length: COUNT }, () => spawn(true));

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      routerX = w < 640 ? 0.46 : 0.68;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (routerLabelRef.current) routerLabelRef.current.style.left = `${routerX * 100}%`;
    };

    const square = (x, y, s) => {
      ctx.beginPath();
      if (ctx.roundRect) ctx.roundRect(x - s / 2, y - s / 2, s, s, s * 0.28);
      else ctx.rect(x - s / 2, y - s / 2, s, s);
      ctx.fill();
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      const rx = w * routerX;
      const ry = h * 0.5;

      // Trilhos pontilhados do roteador até cada rede
      ctx.setLineDash([2, 7]);
      ctx.lineWidth = 1;
      ctx.strokeStyle = `hsl(${colors.fg} / 0.14)`;
      for (let i = 0; i < 3; i += 1) {
        const ty = LANES[i] * h;
        const mid = rx + (w - rx) * 0.5;
        ctx.beginPath();
        ctx.moveTo(rx, ry);
        ctx.bezierCurveTo(mid, ry, mid, ty, w, ty);
        ctx.stroke();
      }
      ctx.setLineDash([]);

      for (let i = 0; i < parts.length; i += 1) {
        const p = parts[i];
        const x = p.t * w;
        let y;
        const routed = x >= rx;
        if (!routed) {
          const e = smooth(x / rx);
          const wave = Math.sin(clock * 0.8 + p.phase + x * 0.01) * 12 * (1 - e);
          y = p.start * h + (ry + p.off - p.start * h) * e + wave;
        } else {
          const e = smooth((x - rx) / (w - rx));
          const target = (LANES[p.lane] + p.end) * h;
          y = ry + p.off + (target - (ry + p.off)) * e;
        }
        const fade = Math.max(0, Math.min(1, p.t / 0.06, (1 - p.t) / 0.05));

        // Bandeira do país do visitante: só antes da decisão. Some ao
        // encostar no roteador e, no desktop, não passa sobre o título.
        let flagAlpha = 0;
        if (p.code !== null && !routed) {
          const near = Math.max(0, Math.min(1, (rx - x - 30) / 45));
          // começa depois da coluna de texto (até ~720px) e nunca a menos de 200px do roteador
          const from = Math.max(rx * 0.56, Math.min(720, rx - 200));
          const clear = w < 640 ? 1 : Math.max(0, Math.min(1, (x - from) / 40));
          flagAlpha = fade * near * clear;
        }

        const size = p.code !== null && routed ? p.size + 2 : p.size;
        const alpha = fade * (routed ? 0.95 : 0.34) * (1 - flagAlpha);
        if (alpha > 0.01) {
          ctx.fillStyle = `hsl(${routed ? colors.nets[p.lane] : colors.fg} / ${alpha})`;
          square(x, y, size);
        }
        if (flagAlpha > 0.01) {
          ctx.globalAlpha = flagAlpha;
          ctx.drawImage(flags[p.code], x - FW / 2, y - FH / 2, FW, FH);
          ctx.globalAlpha = 1;
        }
      }

      // Brilho pulsante atrás do roteador (o logo em si é HTML, por cima)
      const pulse = 1 + Math.sin(clock * 2.2) * 0.1;
      const glow = ctx.createRadialGradient(rx, ry, 0, rx, ry, 70 * pulse);
      glow.addColorStop(0, `hsl(${colors.accent} / 0.16)`);
      glow.addColorStop(1, `hsl(${colors.accent} / 0)`);
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(rx, ry, 70 * pulse, 0, Math.PI * 2);
      ctx.fill();
    };

    const frame = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      clock += dt;
      const decay = Math.exp(-dt / 5);
      arrived[0] *= decay;
      arrived[1] *= decay;
      arrived[2] *= decay;
      for (let i = 0; i < parts.length; i += 1) {
        const p = parts[i];
        p.t += p.speed * dt;
        if (p.t >= 1) {
          arrived[p.lane] += 1;
          parts[i] = spawn(false);
        }
      }
      sinceShare += dt;
      if (sinceShare > 0.5) {
        sinceShare = 0;
        const total = arrived[0] + arrived[1] + arrived[2] || 1;
        const a = Math.round((arrived[0] / total) * 100);
        const b = Math.round((arrived[1] / total) * 100);
        setShare([a, b, 100 - a - b]);
      }
      draw();
      if (visible) raf = requestAnimationFrame(frame);
    };

    const start = () => {
      cancelAnimationFrame(raf);
      last = performance.now();
      if (reduce) draw();
      else raf = requestAnimationFrame(frame);
    };

    readColors();
    resize();
    start();

    const ro = new ResizeObserver(() => {
      resize();
      if (reduce) draw();
    });
    ro.observe(canvas);

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
      else cancelAnimationFrame(raf);
    });
    io.observe(canvas);

    // Troca de tema (classe .dark no <html>) → relê as cores
    const mo = new MutationObserver(() => {
      readColors();
      if (reduce) draw();
    });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      mo.disconnect();
    };
  }, []);

  return (
    <div className={`relative ${className}`} aria-hidden="true">
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

      {/* Roteador: a marca, com o rótulo do script embaixo */}
      <span
        ref={routerLabelRef}
        className="absolute top-1/2 flex -translate-x-1/2 -translate-y-[29px] flex-col items-center gap-2.5"
        style={{ left: "68%" }}
      >
        {kit ? <KitLogo kit={kit} size={58} /> : <LogoTile size={58} />}
        <span className="rounded-full border border-border bg-background/85 px-3 py-1 font-mono text-[11px] text-accent backdrop-blur">
          sxm.js
        </span>
      </span>

      {NETWORKS.map((name, n) => (
        <span
          key={name}
          className="absolute right-3 flex -translate-y-1/2 items-center gap-2 rounded-full border border-border bg-background/85 py-1 pl-2.5 pr-3 font-mono text-[11px] backdrop-blur sm:right-5"
          style={{ top: `${LANES[n] * 100}%` }}
        >
          <span
            className="h-2 w-2 rounded-[3px]"
            style={{ background: `hsl(var(--lx-n${n + 1}))` }}
          />
          <span className="hidden sm:inline">{name}</span>
          <span className="tabular-nums text-muted-foreground">{share[n]}%</span>
        </span>
      ))}

      <span className="absolute bottom-4 right-3 font-mono text-[10px] uppercase tracking-widest text-muted-foreground/70 sm:right-5">
        Simulation · example weights
      </span>
    </div>
  );
};

export default RoutingCanvas;
