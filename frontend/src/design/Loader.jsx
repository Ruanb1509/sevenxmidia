import React from "react";
import "./kit.css";
import { useFrame } from "./frame";
import { Btn, Card, Mono, cx } from "./ui";
import { letters, lettersInside, shadowCells, XC, HR } from "../components/landing/LogoV15";

/**
 * A IDENTIDADE DE CARREGAMENTO: o que aparece enquanto o site ou uma tela ainda não chegou,
 * para a tela nunca ficar preta e vazia.
 *
 *   LogoLoader     o logo do site com os pontinhos vermelhos acendendo em onda, na diagonal
 *                  da sombra. Com `progress` (0 a 1) vira barra: acende só o que já foi.
 *                  Passando o mouse (ou o dedo), os pontinhos perto crescem.
 *   DotField       o fundo: a grade de quadradinhos do site, com uma onda que passa e os
 *                  quadradinhos que acendem em vermelho perto do mouse.
 *   LoadingScreen  a tela cheia: fundo + logo + a palavra Loading com os três quadradinhos.
 *   Wait           os três quadradinhos, para dentro de botão ("Processing").
 *   SkeletonCard   o cartão que ainda não tem dado.
 *
 * As letras e a grade dos pontinhos são as do logo do site (leva 16); nada é redesenhado.
 */
const RIGHT = XC + HR;
const inside = lettersInside(false);
const mk = (cells, side) => {
  const w = Math.max(RIGHT, ...cells.map(([x, , f]) => x + (side * f) / 2));
  const h = Math.max(28, ...cells.map(([, y, f]) => y + (side * f) / 2));
  const diag = cells.map(([x, y]) => x + y);
  const lo = Math.min(...diag);
  const hi = Math.max(...diag);
  // t: posição de cada pontinho na diagonal (0 = perto do topo-esquerda, 1 = fim da sombra)
  return { side, w, h, cells: cells.map(([x, y, f]) => ({ x, y, f, t: (x + y - lo) / (hi - lo) })) };
};
const GRIDS = {
  // a grade fina do logo inteiro e a grossa da versão de site (para tamanhos pequenos)
  fine: mk(shadowCells(inside, RIGHT), 1.56),
  coarse: mk(shadowCells(inside, RIGHT, { pitch: 3.2, long: 6.4, gap: 1.6, full: 3.4, min: 0.62 }), 2.45),
};
const DUR = 1.9;

export const LogoLoader = ({ size = 112, grid, progress, interactive = true, className = "" }) => {
  const g = GRIDS[grid || (size < 64 ? "coarse" : "fine")];
  const id = React.useId().replace(/:/g, "");
  const ref = React.useRef(null);
  const [hot, setHot] = React.useState(null);
  const stepped = typeof progress === "number";
  const move = (e) => {
    if (!interactive || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    setHot([((e.clientX - r.left) / r.width) * (g.w + 2) - 1, ((e.clientY - r.top) / r.height) * (g.h + 2) - 1]);
  };
  return (
    <svg
      ref={ref}
      viewBox={`-1 -1 ${g.w + 2} ${g.h + 2}`}
      className={cx("sx-loader", stepped && "sx-step", className)}
      style={{ display: "block", height: size, width: (size * (g.w + 2)) / (g.h + 2), overflow: "visible", flexShrink: 0 }}
      role="img"
      aria-label="Loading"
      onPointerMove={move}
      onPointerLeave={() => setHot(null)}
    >
      <defs>
        <mask id={`m${id}`}>
          <rect x="-2" y="-2" width={g.w + 4} height={g.h + 4} fill="#000" />
          {letters(false)}
        </mask>
      </defs>
      <g fill="hsl(var(--accent))">
        {g.cells.map((c) => {
          const s = g.side * c.f;
          const near = hot ? Math.max(0, 1 - Math.hypot(c.x - hot[0], c.y - hot[1]) / 9) : 0;
          return (
            <g key={`${c.x}_${c.y}`} className="sx-h" style={{ transform: `scale(${1 + near * 0.9})` }}>
              <rect
                className="sx-d"
                x={c.x - s / 2}
                y={c.y - s / 2}
                width={s}
                height={s}
                rx={s * 0.19}
                style={stepped ? { opacity: c.t <= progress ? 1 : 0.14 } : { animationDelay: `${(c.t * DUR * 0.6 - DUR).toFixed(2)}s` }}
              />
            </g>
          );
        })}
      </g>
      <rect x="-2" y="-2" width={g.w + 4} height={g.h + 4} fill="currentColor" mask={`url(#m${id})`} />
    </svg>
  );
};

/** O fundo vivo: a grade de quadradinhos, uma onda que passa na diagonal e o mouse acendendo em vermelho. */
export const DotField = ({ pitch = 26, className = "" }) => {
  const ref = React.useRef(null);
  React.useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext("2d");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0;
    let h = 0;
    let raf = 0;
    let fg = "0 0% 98%";
    let red = "2 100% 58%";
    let mouse = null;
    const read = () => {
      const s = getComputedStyle(canvas);
      fg = s.getPropertyValue("--foreground").trim() || fg;
      red = s.getPropertyValue("--accent").trim() || red;
    };
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const draw = (now) => {
      ctx.clearRect(0, 0, w, h);
      const phase = ((now / 1000) * 0.16) % 1.6;
      const span = w + h;
      const ox = ((w % pitch) + pitch) / 2;
      const oy = ((h % pitch) + pitch) / 2;
      for (let y = oy; y < h; y += pitch)
        for (let x = ox; x < w; x += pitch) {
          const wave = Math.max(0, 1 - Math.abs((x + y) / span - (phase - 0.3)) * 7);
          const near = mouse ? Math.max(0, 1 - Math.hypot(x - mouse[0], y - mouse[1]) / 150) : 0;
          const s = 2.6 + wave * 1.6 + near * 4.2;
          ctx.fillStyle = near > 0.02 ? `hsl(${red} / ${0.12 + near * 0.88})` : `hsl(${fg} / ${0.07 + wave * 0.22})`;
          ctx.beginPath();
          if (ctx.roundRect) ctx.roundRect(x - s / 2, y - s / 2, s, s, s * 0.22);
          else ctx.rect(x - s / 2, y - s / 2, s, s);
          ctx.fill();
        }
      if (!reduce) raf = requestAnimationFrame(draw);
    };
    const onMove = (e) => {
      const r = canvas.getBoundingClientRect();
      // dentro de uma prévia reduzida do kit, o retângulo vem na escala da tela: converte para a do desenho
      const k = r.width ? w / r.width : 1;
      mouse = [(e.clientX - r.left) * k, (e.clientY - r.top) * k];
      if (reduce) draw(0);
    };
    const onLeave = () => {
      mouse = null;
    };
    read();
    resize();
    raf = requestAnimationFrame(draw);
    const ro = new ResizeObserver(() => {
      resize();
      if (reduce) draw(0);
    });
    ro.observe(canvas);
    const host = canvas.parentElement;
    host.addEventListener("pointermove", onMove);
    host.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
    };
  }, [pitch]);
  // a cor vem dos tokens do tema: quando o tema muda, o componente é montado de novo pela chave
  return <canvas ref={ref} className={cx("absolute inset-0 h-full w-full", className)} aria-hidden="true" />;
};

/** Os três quadradinhos de espera. */
export const Wait = ({ className = "" }) => (
  <span className={cx("sx-wait inline-flex items-end gap-[0.22em]", className)} aria-hidden="true">
    <span />
    <span />
    <span />
  </span>
);

/** A tela cheia de carregamento. progress (0 a 1) é opcional; label = o que está carregando. */
export const LoadingScreen = ({ label = "Loading", progress, height }) => {
  const { m, theme } = useFrame();
  const stepped = typeof progress === "number";
  return (
    <div className="relative flex flex-col items-center justify-center overflow-hidden bg-background" style={{ height: height || "100vh", minHeight: 420 }}>
      <DotField key={theme} />
      <div className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(closest-side, hsl(var(--background)) 22%, hsl(var(--background) / 0) 72%)" }} />
      <div className="relative flex flex-col items-center">
        <LogoLoader size={m ? 88 : 124} progress={progress} />
        <p className="mt-9 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.32em] text-muted-foreground">
          {label}
          {stepped ? <span className="tabular-nums tracking-normal text-foreground">{Math.round(progress * 100)}%</span> : <Wait className="text-accent" />}
        </p>
      </div>
    </div>
  );
};

/** O cartão que ainda não tem dado: os blocos pulsam e o logo pequeno avisa que está vindo. */
export const SkeletonCard = () => (
  <Card className="p-6">
    <div className="flex items-center justify-between">
      <span className="sx-skel h-2.5 w-24" />
      <LogoLoader size={26} interactive={false} />
    </div>
    <span className="sx-skel mt-6 block h-9 w-40" />
    <div className="mt-6 space-y-2.5">
      <span className="sx-skel block h-2.5 w-full" />
      <span className="sx-skel block h-2.5 w-4/5" />
      <span className="sx-skel block h-2.5 w-3/5" />
    </div>
  </Card>
);

/** Os estados pequenos, lado a lado (para o kit): cartão sem dado, botão esperando, linha de texto. */
export const LoadingStates = () => {
  const { m } = useFrame();
  const [p, setP] = React.useState(0.64);
  React.useEffect(() => {
    const t = window.setInterval(() => setP((v) => (v >= 1 ? 0 : Math.min(1, v + 0.04))), 260);
    return () => window.clearInterval(t);
  }, []);
  return (
    <div className={cx("grid gap-4", m ? "grid-cols-1 p-4" : "grid-cols-3 p-8")}>
      <div>
        <Mono>Cartão sem dado</Mono>
        <div className="mt-3">
          <SkeletonCard />
        </div>
      </div>
      <div>
        <Mono>Com progresso conhecido</Mono>
        <Card className="mt-3 flex flex-col items-center p-6">
          <LogoLoader size={64} grid="fine" progress={p} interactive={false} />
          <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
            Confirming payment <span className="tracking-normal text-foreground">{Math.round(p * 100)}%</span>
          </p>
        </Card>
      </div>
      <div>
        <Mono>Dentro de botão e de texto</Mono>
        <Card className="mt-3 flex flex-col items-start gap-4 p-6">
          <Btn kind="fill" className="pointer-events-none">
            Processing <Wait />
          </Btn>
          <Btn kind="line" className="pointer-events-none">
            Saving <Wait className="text-accent" />
          </Btn>
          <p className="flex items-center gap-2 font-mono text-xs text-muted-foreground">
            Loading your sites <Wait className="text-accent" />
          </p>
        </Card>
      </div>
    </div>
  );
};

export default LoadingScreen;
