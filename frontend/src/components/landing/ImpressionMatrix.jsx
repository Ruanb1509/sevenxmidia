import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

/**
 * Peça central do hero: uma matriz onde cada quadrado é uma impressão.
 * A cada instante o "script" redistribui quadrados entre 3 redes; ao
 * trocar a região, a divisão muda — é a ideia do produto, visível.
 * É uma SIMULAÇÃO (pesos fixos de exemplo), e está rotulada como tal.
 */
const COLS = 24;
const ROWS = 10;
const TOTAL = COLS * ROWS;

const REGIONS = [
  { id: "all", label: "All regions", w: [0.36, 0.36, 0.28] },
  { id: "t1", label: "Tier 1", w: [0.64, 0.26, 0.1] },
  { id: "t2", label: "Tier 2", w: [0.24, 0.54, 0.22] },
  { id: "t3", label: "Tier 3", w: [0.1, 0.28, 0.62] },
];
const NETWORKS = ["Network A", "Network B", "Network C"];

const pick = (w) => {
  const r = Math.random();
  if (r < w[0]) return 0;
  return r < w[0] + w[1] ? 1 : 2;
};

const ImpressionMatrix = () => {
  const canvasRef = useRef(null);
  const weights = useRef(REGIONS[0].w);
  const [region, setRegion] = useState("all");
  const [share, setShare] = useState([36, 36, 28]);

  useEffect(() => {
    weights.current = REGIONS.find((r) => r.id === region).w;
  }, [region]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext("2d");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const net = new Int8Array(TOTAL);
    const flash = new Float32Array(TOTAL);
    for (let i = 0; i < TOTAL; i += 1) net[i] = pick(weights.current);

    let w = 0;
    let h = 0;
    let raf = 0;
    let visible = true;
    let last = performance.now();
    let sinceShare = 0;
    let carry = 0;
    let colors = [];

    const readColors = () => {
      const s = getComputedStyle(canvas);
      colors = ["--lx-n1", "--lx-n2", "--lx-n3"].map((v) => s.getPropertyValue(v).trim());
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const publishShare = () => {
      const c = [0, 0, 0];
      for (let i = 0; i < TOTAL; i += 1) c[net[i]] += 1;
      setShare(c.map((n) => Math.round((n / TOTAL) * 100)));
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      const cw = w / COLS;
      const ch = h / ROWS;
      const gap = Math.max(2, cw * 0.14);
      for (let i = 0; i < TOTAL; i += 1) {
        const f = flash[i];
        const x = (i % COLS) * cw;
        const y = Math.floor(i / COLS) * ch;
        const grow = f * gap * 0.45;
        ctx.fillStyle = `hsl(${colors[net[i]]} / ${0.3 + 0.7 * f})`;
        ctx.beginPath();
        const rx = x + gap / 2 - grow;
        const ry = y + gap / 2 - grow;
        const rw = cw - gap + grow * 2;
        const rh = ch - gap + grow * 2;
        if (ctx.roundRect) ctx.roundRect(rx, ry, rw, rh, Math.min(rw, rh) * 0.22);
        else ctx.rect(rx, ry, rw, rh);
        ctx.fill();
      }
    };

    const frame = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      // ~1 nova decisão por quadrado a cada 1,6 s
      carry += (TOTAL / 1.6) * dt;
      while (carry >= 1) {
        carry -= 1;
        const i = Math.floor(Math.random() * TOTAL);
        net[i] = pick(weights.current);
        flash[i] = 1;
      }
      for (let i = 0; i < TOTAL; i += 1) {
        if (flash[i] > 0) flash[i] = Math.max(0, flash[i] - dt * 1.6);
      }
      sinceShare += dt;
      if (sinceShare > 0.35) {
        sinceShare = 0;
        publishShare();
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
      draw();
    });
    ro.observe(canvas);
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
      else cancelAnimationFrame(raf);
    });
    io.observe(canvas);
    const mo = new MutationObserver(() => {
      readColors();
      draw();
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
    <div className="h-full rounded-[28px] border border-border bg-card p-6 lg:p-8">
      <div className="mb-5 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
          </span>
          <span className="font-mono text-xs">sxm.js</span>
        </div>
        <span className="rounded-full border border-border px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
          Simulation
        </span>
      </div>

      <div className="mb-4 flex flex-wrap gap-1.5" role="group" aria-label="Visitor region">
        {REGIONS.map((r) => (
          <button
            key={r.id}
            type="button"
            onClick={() => setRegion(r.id)}
            aria-pressed={region === r.id}
            className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
              region === r.id
                ? "lx-fill"
                : "border border-border text-muted-foreground hover:text-foreground"
            }`}
          >
            {r.label}
          </button>
        ))}
      </div>

      <canvas
        ref={canvasRef}
        className="block w-full"
        style={{ aspectRatio: `${COLS} / ${ROWS}` }}
        aria-hidden="true"
      />

      <ul className="mt-5 space-y-2.5">
        {NETWORKS.map((name, i) => (
          <li key={name} className="flex items-center gap-3 text-xs">
            <span className="w-20 shrink-0 font-mono text-muted-foreground">{name}</span>
            <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-secondary">
              <motion.span
                className="block h-full rounded-full"
                style={{ background: `hsl(var(--lx-n${i + 1}))` }}
                animate={{ width: `${share[i]}%` }}
                transition={{ type: "spring", stiffness: 70, damping: 18 }}
              />
            </span>
            <span className="w-9 shrink-0 text-right font-mono tabular-nums">{share[i]}%</span>
          </li>
        ))}
      </ul>

      <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
        Each square is one impression. Switch the region to watch the split change — example
        weights, not live traffic.
      </p>
    </div>
  );
};

export default ImpressionMatrix;
