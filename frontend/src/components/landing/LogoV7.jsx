import React from "react";
import { KITS } from "./kits";
import { V5, Paint, H, W, K, rad, n, pts, ln, sD, sFor, pill, T, HV, SW, XO, XW, BW, TW, SL, heavyS, heavyX, SKEW, italic } from "./LogoV5";

/**
 * Leva 7 do catálogo: a Halftone (leva 5) e os dez favoritos da leva 4,
 * REDESENHADOS para fazer sentido juntos, não colados lado a lado.
 *
 *   H  Halftone refeita por cada favorito: a retícula troca de partícula e
 *      de direção conforme a ideia dele (anéis, bolhas, mini-x, faíscas...)
 *   L  cada favorito × outra construção da leva 5, numa peça só
 *   C  combinações de combinações: favorito × Halftone × outra construção
 *
 * src = número do kit de origem (dá as cores do logo e a paleta da home).
 */
export const V7_CONFIGS = [
  ["H", "Halftone × cada favorito · a retícula refeita com a peça de cada um"],
  ["L", "Cada favorito × outra construção da leva 5 · redesenhados como uma peça só"],
  ["C", "Combinações de combinações · favorito × Halftone × outra construção da leva 5"],
];

const ORBIT = 18;
const TRIO = 23;
const PILLOW = 24;
const SPLIT = 29;
const SLIDE = 26;
const ASTER = 9;
const DOTS = 3;
const STREAKS = 11;
const ROUTE = 16;
const FORWARD = 20;

// ── peças ──
const heavy = () => (
  <>
    {heavyS()}
    {heavyX()}
  </>
);
const sil5 = (i, id) => V5[i - 1].draw(`${id}v${i}`);
// contorno único do X pesado (as duas barras unidas)
const X_UNION = (() => {
  const cx = XO + XW / 2;
  const yv = (XW - 2 * BW) / (2 * SL);
  return [
    [XO, 0], [XO + BW, 0], [cx, yv], [TW - BW, 0], [TW, 0], [XO + SL * 14 + BW, 14],
    [TW, H], [TW - BW, H], [cx, H - yv], [XO + BW, H], [XO, H], [XO + SL * 14, 14],
  ];
})();

/** Recorta um padrão pela silhueta. */
const within = (id, sil, pattern, w, h, key = "s") => (
  <>
    <mask id={`${key}${id}`} maskUnits="userSpaceOnUse" x="-3" y="-3" width={n(w + 6)} height={n(h + 6)}>
      {sil}
    </mask>
    <g mask={`url(#${key}${id})`}>{pattern}</g>
  </>
);
const solid = (w, y0, y1) => <rect x="-4" y={n(y0)} width={n(w + 8)} height={n(y1 - y0)} fill={W} />;
/** Linhas de partículas: ys = altura de cada linha; cell(x, y, j, chave). */
const rowsOf = ({ w, ys, dx, cell, shift }) => {
  const out = [];
  ys.forEach((y, j) => {
    const s = shift ? shift(j) : j % 2 ? dx / 2 : 0;
    for (let x = -dx + (s % dx); x < w + dx; x += dx) out.push(cell(x, y, j, `${j}_${out.length}`));
  });
  return out;
};
// partículas
const dot = (x, y, r, k, o) => <circle key={k} cx={n(x)} cy={n(y)} r={n(r)} fill={W} opacity={o} />;
const diamond = (x, y, d, k) => <polygon key={k} points={pts([[x, y - d], [x + d, y], [x, y + d], [x - d, y]])} fill={W} />;
const aster = (x, y, L, sw, k) => {
  let d = "";
  for (let a = 0; a < 360; a += 45) {
    const c = Math.cos(rad(a));
    const s = Math.sin(rad(a));
    d += `M${n(x + c * L * 0.3)} ${n(y + s * L * 0.3)}L${n(x + c * L)} ${n(y + s * L)}`;
  }
  return <path key={k} d={d} fill="none" stroke={W} strokeWidth={sw} strokeLinecap="round" />;
};
const chev = (x, y, a, sw, k) => (
  <path key={k} d={`M${n(x - a * 0.55)} ${n(y - a)}L${n(x + a * 0.55)} ${n(y)}L${n(x - a * 0.55)} ${n(y + a)}`} fill="none" stroke={W} strokeWidth={sw} strokeLinejoin="miter" />
);
const miniX = (x, y, a, sw, k) => (
  <path key={k} d={`M${n(x - a)} ${n(y - a)}L${n(x + a)} ${n(y + a)}M${n(x + a)} ${n(y - a)}L${n(x - a)} ${n(y + a)}`} fill="none" stroke={W} strokeWidth={sw} strokeLinecap="round" />
);
const bowl = (x, y, r, k) => <path key={k} d={`M${n(x - r)} ${n(y)}H${n(x + r)}A${r} ${r} 0 0 1 ${n(x - r)} ${n(y)}Z`} fill={W} />;

// listras que afinam (a partir de y0), para a retícula de linhas
const thinning = (w, y0) => {
  const gaps = [0.8, 1.05, 1.3, 1.55, 1.8, 2.05];
  const bands = [2.4, 2.0, 1.65, 1.3, 1.0, 0.75];
  let y = y0;
  return bands.map((b, k) => {
    y += gaps[k];
    const el = <rect key={k} x="-4" y={n(y)} width={n(w + 8)} height={b} fill={W} />;
    y += b;
    return el;
  });
};
// corte na diagonal da caixa w×h: metade de cima-esquerda (-1) e de baixo-direita (+1)
const diagCut = (w, h, gap = 0.6) => {
  const len = Math.hypot(w, h);
  const u = [w / len, -h / len];
  const nn = [h / len, w / len];
  const side = (sg) => {
    const a = [sg * gap * nn[0] - 50 * u[0], h + sg * gap * nn[1] - 50 * u[1]];
    const b = [w + sg * gap * nn[0] + 50 * u[0], sg * gap * nn[1] + 50 * u[1]];
    return [a, b, [b[0] + sg * 90 * nn[0], b[1] + sg * 90 * nn[1]], [a[0] + sg * 90 * nn[0], a[1] + sg * 90 * nn[1]]];
  };
  return { u, nn, side, dist: (x, y) => x * nn[0] + (y - h) * nn[1] };
};
// losangos do lado de baixo do corte: cheios no alto, encolhendo fileira a fileira
const diamondsFrom = (cut, w, h) => {
  const p = 3.5;
  const hd = [3.6, 3.6, 3.6, 2.9, 2.5, 2.15, 1.85, 1.6, 1.4];
  const out = [];
  for (let j = 0; j < 9; j += 1) {
    for (let i = -1; i < 14; i += 1) {
      const cx = (j % 2 ? p / 2 : 0) + i * p + p / 2;
      const cy = j * p + p / 2;
      if (cut.dist(cx, cy) > -4.5 && cx < w + 4 && cy < h + 4) out.push(diamond(cx, cy, hd[j], `${i}_${j}`));
    }
  }
  return out;
};
// SX partido na diagonal: cima-esquerda cheio (cor do texto), baixo-direita em losangos (degradê)
const splitTone = (id, silA, silB, w, h) => {
  const cut = diagCut(w, h);
  const sl = 2.2;
  const ox = sl * cut.u[0];
  const base = `translate(${n(ox)} 0)`;
  return {
    w: w + ox,
    h: h - sl * cut.u[1],
    el: (
      <g transform={base}>
        <clipPath id={`b${id}`}>
          <polygon points={pts(cut.side(1))} />
        </clipPath>
        <g clipPath={`url(#b${id})`}>
          <g transform={`translate(${n(-sl * cut.u[0])} ${n(-sl * cut.u[1])})`}>{within(id, silB, diamondsFrom(cut, w, h), w, h)}</g>
        </g>
      </g>
    ),
    el2: (
      <g transform={base}>
        <clipPath id={`c${id}`}>
          <polygon points={pts(cut.side(-1))} />
        </clipPath>
        <g clipPath={`url(#c${id})`}>{silA}</g>
      </g>
    ),
  };
};
// pontos em colmeia (seis em volta de um)
const hexDots = (w, h, p, r, x0 = 0, y0 = 0) => {
  const dy = (p * Math.sqrt(3)) / 2;
  const out = [];
  for (let j = 0; y0 + j * dy < h + p; j += 1) {
    for (let x = x0 + (j % 2 ? p / 2 : 0); x < w + p; x += p) out.push(dot(x, y0 + j * dy, r, `${j}_${out.length}`));
  }
  return out;
};

export const V7 = [
  // ═════ H: Halftone refeita por cada favorito ═════
  {
    cfg: "H",
    src: ORBIT,
    name: "Orbit halftone",
    idea: "A retícula vira órbitas: o SX cheio se desfaz em anéis concêntricos que vão afinando, como um planeta nascendo por baixo.",
    draw: ({ id }) => {
      const c = [TW / 2, H + 26];
      const R0 = 44.5;
      const gaps = [0.8, 1.05, 1.3, 1.55, 1.8, 2.05];
      const bands = [2.4, 2.0, 1.65, 1.3, 1.0, 0.75];
      let cur = R0;
      const rings = bands.map((b, k) => {
        cur -= gaps[k];
        const r = cur - b / 2;
        cur -= b;
        return <circle key={k} cx={c[0]} cy={c[1]} r={n(r)} fill="none" stroke={W} strokeWidth={b} />;
      });
      return {
        w: TW,
        h: H,
        el: within(
          id,
          heavy(),
          <>
            {solid(TW, -4, H + 4)}
            <circle cx={c[0]} cy={c[1]} r={R0} fill={K} />
            {rings}
          </>,
          TW,
          H
        ),
      };
    },
  },
  {
    cfg: "H",
    src: TRIO,
    name: "Trio halftone",
    idea: "Os três círculos sobrepostos viram a retícula: bolhas translúcidas que se cruzam (onde cruzam, o tom fecha) e vão encolhendo.",
    draw: ({ id }) => {
      const rs = [3.3, 2.9, 2.5, 2.1, 1.7, 1.35];
      const ys = rs.map((_, j) => 9.2 + j * 3.64);
      return {
        w: TW,
        h: H,
        el: within(id, heavy(), <>{solid(TW, -4, 8.2)}{rowsOf({ w: TW, ys, dx: 4.2, cell: (x, y, j, k) => dot(x, y, rs[j], k, 0.62) })}</>, TW, H),
      };
    },
  },
  {
    cfg: "H",
    src: PILLOW,
    name: "Pillow halftone",
    idea: "As letras gordas do Pillow se desfazem em mini-x almofadados: a retícula é feita do próprio X.",
    draw: ({ id }) => {
      const d = sil5(24, id);
      const a = [1.55, 1.35, 1.15, 1.0, 0.85];
      const sw = [1.5, 1.25, 1.05, 0.9, 0.75];
      const ys = [11.2, 15.0, 18.8, 22.6, 26.2];
      return {
        w: d.w,
        h: H,
        el: within(id, d.el, <>{solid(d.w, -4, 9)}{rowsOf({ w: d.w, ys, dx: 3.9, cell: (x, y, j, k) => miniX(x, y, a[j], sw[j], k) })}</>, d.w, H),
      };
    },
  },
  {
    cfg: "H",
    src: SPLIT,
    name: "Split halftone",
    idea: "O corte diagonal do Red Split decide a retícula: de um lado o SX cheio na cor do texto, do outro ele continua em losangos vermelhos, desencontrado.",
    draw: ({ id }) => splitTone(id, heavy(), heavy(), TW, H),
  },
  {
    cfg: "H",
    src: SLIDE,
    name: "Slide halftone",
    idea: "Os meios-círculos do Aurora Slide viram escamas: cada fileira encolhe e desliza um pouco mais para o lado.",
    draw: ({ id }) => {
      const r = [2.0, 1.8, 1.6, 1.4, 1.2, 1.0];
      const ys = [9.4, 13.0, 16.5, 19.8, 22.9, 25.7];
      return {
        w: TW,
        h: H,
        el: within(id, heavy(), <>{solid(TW, -4, 9.45)}{rowsOf({ w: TW, ys, dx: 4, shift: (j) => j * 0.9, cell: (x, y, j, k) => bowl(x, y, r[j], k) })}</>, TW, H),
      };
    },
  },
  {
    cfg: "H",
    src: ASTER,
    name: "Asterisk halftone",
    idea: "A retícula feita de asteriscos abertos: o SX se desmancha em faíscas cada vez menores.",
    draw: ({ id }) => {
      const L = [2.5, 2.15, 1.85, 1.55, 1.3];
      const sw = [1.55, 1.3, 1.1, 0.92, 0.78];
      const ys = [10.6, 14.6, 18.6, 22.6, 26.6];
      return {
        w: TW,
        h: H,
        el: within(id, heavy(), <>{solid(TW, -4, 8.2)}{rowsOf({ w: TW, ys, dx: 4.2, cell: (x, y, j, k) => aster(x, y, L[j], sw[j], k) })}</>, TW, H),
      };
    },
  },
  {
    cfg: "H",
    src: DOTS,
    name: "Dots halftone",
    idea: "Retícula de pontos em colmeia, seis em volta de um, como no Seven Dots: a clássica de impressão.",
    draw: ({ id }) => {
      const r = [2.0, 1.72, 1.48, 1.27, 1.08, 0.92];
      const ys = r.map((_, j) => 11.3 + j * 2.944);
      return {
        w: TW,
        h: H,
        el: within(id, heavy(), <>{solid(TW, -4, 9.4)}{rowsOf({ w: TW, ys, dx: 3.4, cell: (x, y, j, k) => dot(x, y, r[j], k) })}</>, TW, H),
      };
    },
  },
  {
    cfg: "H",
    src: STREAKS,
    name: "Streaks halftone",
    idea: "Retícula de linhas: o SX em itálico termina em faixas que vão afinando, as faixas do Streaks.",
    draw: ({ id }) => ({
      w: TW + SKEW,
      h: H,
      el: within(id, italic(heavy()), <>{solid(TW + SKEW, -4, 10.35)}{thinning(TW + SKEW, 10.35)}</>, TW + SKEW, H),
    }),
  },
  {
    cfg: "H",
    src: ROUTE,
    name: "Route halftone",
    idea: "A retícula segue rotas: linhas onduladas que viram traços e depois pontos, como caminhos se afastando.",
    draw: ({ id }) => {
      const th = [2.6, 2.2, 1.85, 1.5, 1.2, 0.95];
      const ys = [11.0, 14.3, 17.5, 20.6, 23.6, 26.4];
      const cell = (x, y, j, k) => {
        const ph = x * 0.42;
        const cy = y + 0.7 * Math.sin(ph);
        const sl = 0.7 * 0.42 * Math.cos(ph);
        const c = 1 / Math.hypot(1, sl);
        return <path key={k} d={ln([x - c, cy - sl * c, x + c, cy + sl * c])} stroke={W} strokeWidth={th[j]} strokeLinecap="round" />;
      };
      return {
        w: TW,
        h: H,
        el: within(id, heavy(), <>{solid(TW, -4, 9.6)}{rowsOf({ w: TW, ys, dx: 3.7, shift: () => 0, cell })}</>, TW, H),
      };
    },
  },
  {
    cfg: "H",
    src: FORWARD,
    name: "Forward halftone",
    idea: "A retícula feita das setas do Forward: o SX em itálico se desfaz em setinhas apontando para a frente.",
    draw: ({ id }) => {
      const a = [2.05, 1.8, 1.55, 1.32, 1.1];
      const sw = [1.7, 1.45, 1.22, 1.02, 0.85];
      const ys = [11.2, 15.3, 19.2, 22.9, 26.4];
      const w = TW + SKEW;
      return {
        w,
        h: H,
        el: within(id, italic(heavy()), <>{solid(w, -4, 9.4)}{rowsOf({ w, ys, dx: 4.5, cell: (x, y, j, k) => chev(x, y, a[j], sw[j], k) })}</>, w, H),
      };
    },
  },

  // ═════ L: cada favorito × outra construção da leva 5 ═════
  {
    cfg: "L",
    src: ORBIT,
    name: "Orbit × Arcs",
    idea: "Os anéis abertos do Arcs ganham os planetas do Orbit: um ponto em órbita fecha cada ponta do S.",
    draw: () => {
      const t = 4.4;
      const R = (H - t) / 4;
      const cx = t / 2 + R;
      const ty = t / 2 + R;
      const by = ty + 2 * R;
      const P = (cy, a) => [cx + R * Math.cos(rad(a)), cy + R * Math.sin(rad(a))];
      const a1 = P(ty, -70);
      const b1 = P(by, 110);
      const d1 = P(ty, -28);
      const d2 = P(by, 152);
      const sw = 2 * R + t;
      const RX = 13;
      const th = Math.asin(14 / (RX + t / 2));
      const half = RX - (RX - t / 2) * Math.cos(th);
      const cxx = sw + 2.6 + half;
      const ex = RX - RX * Math.cos(th);
      const ey = RX * Math.sin(th);
      return {
        w: cxx + half,
        h: H,
        el: (
          <g fill="none" stroke={W} strokeWidth={t}>
            <path d={`M${n(a1[0])} ${n(a1[1])}A${n(R)} ${n(R)} 0 1 0 ${n(cx)} 14A${n(R)} ${n(R)} 0 1 1 ${n(b1[0])} ${n(b1[1])}`} />
            <path d={`M${n(cxx - ex)} ${n(14 - ey)}A${RX} ${RX} 0 0 1 ${n(cxx - ex)} ${n(14 + ey)}`} />
            <path d={`M${n(cxx + ex)} ${n(14 - ey)}A${RX} ${RX} 0 0 0 ${n(cxx + ex)} ${n(14 + ey)}`} />
          </g>
        ),
        el2: (
          <>
            {dot(d1[0], d1[1], 2.7, "a")}
            {dot(d2[0], d2[1], 2.7, "b")}
          </>
        ),
      };
    },
  },
  {
    cfg: "L",
    src: TRIO,
    name: "Trio × Overlap",
    idea: "As três redes viram três peças translúcidas em três tons: no S elas se encadeiam, no X as três se cruzam no centro. Onde se sobrepõem, o tom fecha.",
    draw: () => {
      const t = 6.6;
      const s = sFor(t, true);
      const xo = s.w + 2.4;
      const xw = 19;
      const pl = pill(xo, xw, t);
      const c = [xo + xw / 2, 14];
      const f = pl.fwd;
      const ov = 0.2;
      const up = [f[0], f[1], c[0] + (f[2] - c[0]) * ov, c[1] + (f[3] - c[1]) * ov];
      const dn = [c[0] + (f[0] - c[0]) * ov, c[1] + (f[1] - c[1]) * ov, f[2], f[3]];
      return {
        w: xo + xw,
        h: H,
        el: (
          <g fill="none" stroke={W} strokeWidth={t} strokeLinecap="round">
            <path d={s.d} pathLength="100" strokeDasharray="41 200" opacity="0.92" />
            <path d={s.d} pathLength="100" strokeDasharray="36 200" strokeDashoffset="-32" opacity="0.6" />
            <path d={s.d} pathLength="100" strokeDasharray="41 200" strokeDashoffset="-59" opacity="0.4" />
            <path d={ln(pl.back)} opacity="0.92" />
            <path d={ln(up)} opacity="0.6" />
            <path d={ln(dn)} opacity="0.4" />
          </g>
        ),
      };
    },
  },
  {
    cfg: "L",
    src: PILLOW,
    name: "Pillow × Tiles",
    idea: "O ladrilho do Tiles amolece: uma almofada com dois rasgos faz o S, e o X é a própria almofada do Hot Pillow, do mesmo tamanho.",
    draw: () => {
      const a = 19.4;
      const cut = 2.3;
      const bar = (a - 2 * cut) / 3;
      const x2 = a + 2.4;
      const t = 6.9;
      return {
        w: x2 + a,
        h: a,
        el: (
          <>
            <rect width={a} height={a} rx="7.4" fill={W} />
            <g stroke={K} strokeWidth={cut} strokeLinecap="round">
              <path d={`M${6 + cut / 2} ${n(bar + cut / 2)}H${a + 2}`} />
              <path d={`M-2 ${n(2 * bar + cut * 1.5)}H${n(a - 6 - cut / 2)}`} />
            </g>
            <g stroke={W} strokeWidth={t} strokeLinecap="round">
              <path d={ln([x2 + t / 2, t / 2, x2 + a - t / 2, a - t / 2])} />
              <path d={ln([x2 + a - t / 2, t / 2, x2 + t / 2, a - t / 2])} />
            </g>
          </>
        ),
      };
    },
  },
  {
    cfg: "L",
    src: SPLIT,
    name: "Split × Coins",
    idea: "Os discos do Coins partidos como o Red Split: no S as duas metades deslizam ao longo do corte; em cada disco, metade na cor do texto e metade em vermelho.",
    draw: ({ id }) => {
      const R = 9.8;
      const q = 0.54 * R;
      const c2 = 3 * R + 1.8;
      const sl = 0.9;
      const frame = `translate(${R} ${R + sl}) rotate(20)`;
      const curve = (
        <path d={`M${n(-0.5 * q)} ${n(-1.866 * q)}A${n(q)} ${n(q)} 0 0 0 0 0A${n(q)} ${n(q)} 0 0 1 ${n(0.5 * q)} ${n(1.866 * q)}`} fill="none" stroke={K} strokeWidth="2.1" />
      );
      const cross = (
        <g stroke={K} strokeWidth="2.1">
          <path d={ln([-R, -R, R, R])} />
          <path d={ln([R, -R, -R, R])} />
        </g>
      );
      const xFrame = `translate(${c2} ${R + sl})`;
      const wedge = (pp, k) => <polygon key={k} points={pts(pp)} fill={W} />;
      const B = R + 2;
      const disc = (key) => (
        <clipPath id={key}>
          <circle r={R} />
        </clipPath>
      );
      return {
        w: c2 + R,
        h: 2 * R + 2 * sl,
        el: (
          <>
            <g transform={frame}>
              <g transform={`translate(0 ${sl})`}>
                {disc(`a${id}`)}
                <g clipPath={`url(#a${id})`}>
                  <rect x="0" y={-B} width={B} height={2 * B} fill={W} />
                  <circle cy={-q} r={q} fill={W} />
                  <circle cy={q} r={q} fill={K} />
                  {curve}
                </g>
              </g>
            </g>
            <g transform={xFrame}>
              {disc(`b${id}`)}
              <g clipPath={`url(#b${id})`}>
                {wedge([[0, 0], [-B, -B], [B, -B]], "t")}
                {wedge([[0, 0], [-B, B], [B, B]], "b")}
                {cross}
              </g>
            </g>
          </>
        ),
        el2: (
          <>
            <g transform={frame}>
              <g transform={`translate(0 ${-sl})`}>
                {disc(`c${id}`)}
                <g clipPath={`url(#c${id})`}>
                  <rect x={-B} y={-B} width={B} height={2 * B} fill={W} />
                  <circle cy={-q} r={q} fill={K} />
                  <circle cy={q} r={q} fill={W} />
                  {curve}
                </g>
              </g>
            </g>
            <g transform={xFrame}>
              {disc(`d${id}`)}
              <g clipPath={`url(#d${id})`}>
                {wedge([[0, 0], [-B, -B], [-B, B]], "l")}
                {wedge([[0, 0], [B, -B], [B, B]], "r")}
                {cross}
              </g>
            </g>
          </>
        ),
      };
    },
  },
  {
    cfg: "L",
    src: SLIDE,
    name: "Slide × Striped",
    idea: "As cinco faixas do Striped deslizam como o Aurora Slide: cada faixa um passo para o lado, formando um itálico em degraus.",
    draw: ({ id }) => {
      const d = sil5(12, id);
      return {
        w: d.w + 4.8,
        h: H,
        el: (
          <g transform="translate(2.4 0)">
            {[0, 1, 2, 3, 4].map((i) => (
              <React.Fragment key={i}>
                <mask id={`k${id}${i}`} maskUnits="userSpaceOnUse" x="-8" y="-2" width={n(d.w + 16)} height={H + 4}>
                  <rect x="-8" y={n(5.9 * i - 0.3)} width={n(d.w + 16)} height="5" fill={W} />
                </mask>
                <g mask={`url(#k${id}${i})`}>
                  <g transform={`translate(${n((2 - i) * 1.2)} 0)`}>{d.el}</g>
                </g>
              </React.Fragment>
            ))}
          </g>
        ),
      };
    },
  },
  {
    cfg: "L",
    src: ASTER,
    name: "Asterisk × Stencil",
    idea: "O X do Stencil vira o próprio asterisco aberto: quatro braços longos fazem o X e quatro curtos, mais leves, completam a estrela. O S tem as mesmas juntas abertas.",
    draw: () => {
      const s = sFor(4.8, true);
      const xo = s.w + 2.8;
      const xw = 18.5;
      const c = [xo + xw / 2, 14];
      const e = [xw / 2 - 2.4, 14 - 2.4];
      const len = Math.hypot(e[0], e[1]);
      const inn = [(e[0] / len) * 4.6, (e[1] / len) * 4.6];
      return {
        w: xo + xw,
        h: H,
        el: (
          <g fill="none" stroke={W} strokeWidth="4.8" strokeLinecap="round">
            <path d={s.d} pathLength="100" strokeDasharray="23.62 14.57" />
            {[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([sx, sy]) => (
              <path key={`${sx}${sy}`} d={ln([c[0] + sx * inn[0], c[1] + sy * inn[1], c[0] + sx * e[0], c[1] + sy * e[1]])} />
            ))}
            <g opacity="0.55">
              <path d={ln([c[0], 14 - 5.2, c[0], 14 - 9])} />
              <path d={ln([c[0], 14 + 5.2, c[0], 14 + 9])} />
              <path d={ln([c[0] - 5.2, 14, c[0] - 6.85, 14])} />
              <path d={ln([c[0] + 5.2, 14, c[0] + 6.85, 14])} />
            </g>
          </g>
        ),
      };
    },
  },
  {
    cfg: "L",
    src: DOTS,
    name: "Seven Dots × Matrix",
    idea: "O painel de pontos refeito na malha do Seven Dots (seis em volta de um): sete fileiras, e o X ganha diagonais perfeitas de 60 graus.",
    draw: () => {
      const p = 4.6;
      const r = 1.95;
      const dy = (p * Math.sqrt(3)) / 2;
      const S = [[1, 0], [2, 0], [3, 0], [0.5, 1], [1, 2], [1.5, 3], [2.5, 3], [3, 4], [3.5, 5], [1, 6], [2, 6], [3, 6]];
      const X = [];
      for (let j = 0; j < 7; j += 1) {
        const k = Math.abs(3 - j) / 2;
        if (k === 0) X.push([6.5, j]);
        else X.push([6.5 - k, j], [6.5 + k, j]);
      }
      return {
        w: 7.5 * p + 2 * r,
        h: 6 * dy + 2 * r,
        el: [...S, ...X].map(([x, j]) => dot(r + (x - 0.5) * p, r + j * dy, r, `${x}_${j}`)),
      };
    },
  },
  {
    cfg: "L",
    src: STREAKS,
    name: "Streaks × Striped",
    idea: "As cinco faixas do Striped em itálico, com o rastro do Streaks dentro delas: cada faixa começa com um pedaço solto e mais leve, cada vez mais curto.",
    draw: ({ id }) => {
      const d = sil5(12, id);
      const segs = [];
      [0, d.xo].forEach((x0, li) => {
        const end = li === 0 ? (d.sw + d.xo) / 2 : d.w + 4;
        for (let i = 0; i < 5; i += 1) {
          const a = 5.2 - 0.8 * i;
          const y = 5.9 * i - 0.2;
          segs.push(<rect key={`a${li}${i}`} x={n(x0 - 3)} y={n(y)} width={n(a + 3)} height="4.8" fill={W} opacity="0.5" />);
          segs.push(<rect key={`c${li}${i}`} x={n(x0 + a + 1)} y={n(y)} width={n(end - x0 - a - 1)} height="4.8" fill={W} />);
        }
      });
      return {
        w: d.w + SKEW,
        h: H,
        el: italic(within(id, d.el, segs, d.w, H)),
      };
    },
  },
  {
    cfg: "L",
    src: ROUTE,
    name: "Route × Swash",
    idea: "O traço único do Swash vira uma rota: sai de um ponto (o anel, na cor do texto), desenha o S, cruza o X e chega no destino.",
    draw: () => {
      const t = 4.6;
      const R = (H - t) / 4;
      const cx = t / 2 + R;
      const ty = t / 2 + R;
      const by = ty + 2 * R;
      const a = R * Math.SQRT1_2;
      const p0 = [cx + R * Math.cos(rad(150)), by + R * Math.sin(rad(150))];
      const ex = [cx + a, ty - a];
      const yE = H - t / 2;
      const xE = ex[0] + (yE - ex[1]);
      const arm = 7.6;
      const c = [xE - arm, yE - arm];
      const main = `M${n(p0[0])} ${n(p0[1])}A${n(R)} ${n(R)} 0 1 0 ${n(cx)} 14A${n(R)} ${n(R)} 0 1 1 ${n(ex[0])} ${n(ex[1])}L${n(xE)} ${n(yE)}`;
      const fwd = [c[0] - arm, c[1] + arm, c[0] + arm, c[1] - arm];
      const ox = 1.4;
      return {
        w: xE + 3.7 + ox,
        h: yE + 3.7,
        el: (
          <g transform={`translate(${ox} 0)`} fill="none" strokeLinejoin="round">
            <path d={main} stroke={W} strokeWidth={t} />
            <circle cx={n(p0[0])} cy={n(p0[1])} r="5.2" fill={K} />
            <path d={ln(fwd)} stroke={K} strokeWidth={t + 2.4} />
            <path d={ln(fwd)} stroke={W} strokeWidth={t} strokeLinecap="round" />
            <circle cx={n(xE)} cy={n(yE)} r="3.7" fill={W} />
          </g>
        ),
        el2: (
          <g transform={`translate(${ox} 0)`}>
            <circle cx={n(p0[0])} cy={n(p0[1])} r="3.2" fill="none" stroke={W} strokeWidth="1.9" />
          </g>
        ),
      };
    },
  },
  {
    cfg: "L",
    src: FORWARD,
    name: "Forward × Bars",
    idea: "As barras do Bars viram setas: o SX em itálico é fatiado em faixas com a forma da seta do Forward, ganhando força para a frente.",
    draw: ({ id }) => {
      const w = TW + SKEW;
      const s = 5;
      const bands = [];
      for (let a = -3; a - s < w + 2; a += 5) {
        const b = a + 4.1;
        const o = Math.min(1, 0.55 + (0.45 * Math.max(0, a + 3)) / w);
        bands.push(<polygon key={a} points={pts([[a - s, -3], [a, 14], [a - s, 31], [b - s, 31], [b, 14], [b - s, -3]])} fill={W} opacity={n(o)} />);
      }
      return { w, h: H, el: within(id, italic(heavy()), bands, w, H) };
    },
  },

  // ═════ C: combinações de combinações ═════
  {
    cfg: "C",
    src: ORBIT,
    name: "Orbit × Halftone × Coins",
    idea: "Os dois discos do Coins viram planetas: a retícula de pontos faz a sombra de cada esfera, e os cortes em S e em X continuam lá.",
    draw: ({ id }) => {
      const R = 9.8;
      const q = 0.54 * R;
      const c2 = 3 * R + 1.6;
      const p = 2.7;
      const dy = (p * Math.sqrt(3)) / 2;
      const k2 = Math.SQRT1_2;
      const planet = (cx, key, cuts) => {
        const dots = [];
        for (let j = 0; j * dy < 2 * R + p; j += 1) {
          for (let x = cx - R - p + (j % 2 ? p / 2 : 0); x < cx + R + p; x += p) {
            const y = j * dy;
            const u = (x - cx + (y - R)) * k2;
            if (u > -2.8) dots.push(dot(x, y, 1.5 - ((u + 1.5) / (R + 1.5)) * 0.65, `${j}_${dots.length}`));
          }
        }
        const p0 = [cx - 1.06, R - 1.06];
        return (
          <React.Fragment key={key}>
            <clipPath id={`${key}${id}`}>
              <circle cx={cx} cy={R} r={R} />
            </clipPath>
            <g clipPath={`url(#${key}${id})`}>
              <polygon points={pts([[p0[0] + 30 * k2, p0[1] - 30 * k2], [p0[0] - 30 * k2, p0[1] + 30 * k2], [p0[0] - 60 * k2, p0[1]], [p0[0], p0[1] - 60 * k2]])} fill={W} />
              {dots}
              {cuts}
            </g>
          </React.Fragment>
        );
      };
      return {
        w: c2 + R,
        h: 2 * R,
        el: (
          <>
            {planet(
              R,
              "a",
              <path
                transform={`translate(${R} ${R}) rotate(20)`}
                d={`M${n(-0.5 * q)} ${n(-1.866 * q)}A${n(q)} ${n(q)} 0 0 0 0 0A${n(q)} ${n(q)} 0 0 1 ${n(0.5 * q)} ${n(1.866 * q)}`}
                fill="none"
                stroke={K}
                strokeWidth="2.3"
              />
            )}
            {planet(
              c2,
              "b",
              <g stroke={K} strokeWidth="2.3">
                <path d={ln([c2 - R, 0, c2 + R, 2 * R])} />
                <path d={ln([c2 + R, 0, c2 - R, 2 * R])} />
              </g>
            )}
          </>
        ),
      };
    },
  },
  {
    cfg: "C",
    src: TRIO,
    name: "Trio × Halftone × Overlap",
    idea: "Três estados nas peças do Overlap: uma peça translúcida, outra em retícula de pontos, e o cruzamento das duas, onde os pontos passam por cima do tom.",
    draw: ({ id }) => {
      const t = 6.6;
      const s = sFor(t, true);
      const r = s.r;
      const cx = s.cx;
      const tc = [cx, t / 2 + r];
      const bc = [cx, 14 + r];
      const p1 = [bc[0] + r * Math.cos(rad(-50)), bc[1] + r * Math.sin(rad(-50))];
      const p2 = [tc[0] + r * Math.cos(rad(130)), tc[1] + r * Math.sin(rad(130))];
      const top = `M${n(cx + r)} ${t / 2}H${n(cx)}A${n(r)} ${n(r)} 0 0 0 ${n(cx)} 14A${n(r)} ${n(r)} 0 0 1 ${n(p1[0])} ${n(p1[1])}`;
      const bot = `M${n(p2[0])} ${n(p2[1])}A${n(r)} ${n(r)} 0 0 0 ${n(cx)} 14A${n(r)} ${n(r)} 0 0 1 ${n(cx)} ${n(H - t / 2)}H${n(cx - r)}`;
      const xo = s.w + 2.4;
      const xw = 19;
      const pl = pill(xo, xw, t);
      const w = xo + xw;
      return {
        w,
        h: H,
        el: (
          <>
            <g fill="none" stroke={W} strokeWidth={t} strokeLinecap="round" opacity="0.6">
              <path d={top} />
              <path d={ln(pl.back)} />
            </g>
            {within(
              id,
              <g fill="none" stroke={W} strokeWidth={t} strokeLinecap="round">
                <path d={bot} />
                <path d={ln(pl.fwd)} />
              </g>,
              hexDots(w, H, 2.5, 0.95, 0.6, 0.9),
              w,
              H
            )}
          </>
        ),
      };
    },
  },
  {
    cfg: "C",
    src: PILLOW,
    name: "Pillow × Halftone × Echo",
    idea: "O contorno do Echo segura a forma gorda do Pillow; por dentro, o miolo cheio se desfaz em mini-x.",
    draw: ({ id }) => {
      const t = 7.6;
      const s = sFor(t, true);
      const xo = s.w + 2.2;
      const xw = 20;
      const pl = pill(xo, xw, t);
      const w = xo + xw;
      const layer = (stroke, sw, k) => (
        <g key={k} fill="none" stroke={stroke} strokeWidth={sw} strokeLinecap="round">
          <path d={s.d} />
          <path d={ln(pl.back)} />
          <path d={ln(pl.fwd)} />
        </g>
      );
      const a = [1.3, 1.15, 1.0, 0.88, 0.76];
      const sw = [1.3, 1.1, 0.95, 0.82, 0.7];
      const ys = [11.4, 15.0, 18.6, 22.2, 25.6];
      return {
        w,
        h: H,
        el: (
          <>
            {layer(W, t, 1)}
            {layer(K, 5.4, 2)}
            {within(id, layer(W, 4.2, 3), <>{solid(w, -4, 9.5)}{rowsOf({ w, ys, dx: 3.5, cell: (x, y, j, k) => miniX(x, y, a[j], sw[j], k) })}</>, w, H)}
          </>
        ),
      };
    },
  },
  {
    cfg: "C",
    src: SPLIT,
    name: "Split × Halftone × Bridge",
    idea: "A ligadura do Bridge (S e X numa peça só) partida na diagonal: em cima cheia na cor do texto, embaixo em losangos vermelhos.",
    draw: ({ id }) => splitTone(id, sil5(27, `${id}a`).el, sil5(27, `${id}b`).el, TW, H),
  },
  {
    cfg: "C",
    src: SLIDE,
    name: "Slide × Halftone × Striped",
    idea: "As faixas do Striped: as duas de cima cheias, as três de baixo feitas de meios-círculos que encolhem e deslizam, faixa a faixa.",
    draw: ({ id }) => {
      const d = sil5(12, id);
      const cells = [];
      [2.2, 2.0, 1.75].forEach((r, k) => {
        const i = k + 2;
        const yc = 5.9 * i + 2.2;
        const dx = r + 0.55;
        for (let x = -4 + k * 0.9; x < d.w + 4; x += dx) cells.push(<path key={`${k}_${cells.length}`} d={`M${n(x)} ${n(yc - r)}A${r} ${r} 0 0 1 ${n(x)} ${n(yc + r)}Z`} fill={W} />);
      });
      return { w: d.w, h: H, el: within(id, d.el, <>{solid(d.w, -4, 11)}{cells}</>, d.w, H) };
    },
  },
  {
    cfg: "C",
    src: ASTER,
    name: "Asterisk × Halftone × Octa",
    idea: "A retícula ao contrário, nas letras chanfradas do Octa: a base fica cheia e o topo sobe em faíscas, como brasa.",
    draw: ({ id }) => {
      const d = sil5(14, id);
      const L = [2.5, 2.15, 1.85, 1.55, 1.3];
      const sw = [1.55, 1.3, 1.1, 0.92, 0.78];
      const ys = [17.2, 13.2, 9.2, 5.2, 1.4];
      return {
        w: TW,
        h: H,
        el: within(id, d.el, <>{solid(TW, 19.5, H + 4)}{rowsOf({ w: TW, ys, dx: 4.2, cell: (x, y, j, k) => aster(x, y, L[j], sw[j], k) })}</>, TW, H),
      };
    },
  },
  {
    cfg: "C",
    src: DOTS,
    name: "Seven Dots × Halftone × Offset",
    idea: "O contorno deslocado do Offset vira sombra de retícula: letras cheias na cor do texto e, atrás, a sombra em pontos de colmeia.",
    draw: ({ id }) => {
      const o = 2.6;
      const w = TW + o;
      const h = H + o;
      const halo = sD(T / 2, SW - T / 2, T / 2, 14, H - T / 2, HV.r, T / 2 + 1.1, T / 2 + 1.1);
      return {
        w,
        h,
        el: within(
          id,
          <>
            <g transform={`translate(${o} ${o})`}>
              {heavyS()}
              <polygon points={pts(X_UNION)} fill={W} />
            </g>
            <path d={halo} fill="none" stroke={K} strokeWidth={T + 2.2} />
            <polygon points={pts(X_UNION)} fill={K} stroke={K} strokeWidth="2.2" />
          </>,
          hexDots(w, h, 2.3, 0.8, 0.5, 0.7),
          w,
          h
        ),
        el2: (
          <>
            {heavyS()}
            <polygon points={pts(X_UNION)} fill={W} />
          </>
        ),
      };
    },
  },
  {
    cfg: "C",
    src: STREAKS,
    name: "Streaks × Halftone × Bridge",
    idea: "A ligadura do Bridge em itálico, terminando nas faixas que afinam: S e X numa peça só, em velocidade.",
    draw: ({ id }) => {
      const w = TW + SKEW;
      return { w, h: H, el: within(id, italic(sil5(27, id).el), <>{solid(w, -4, 10.35)}{thinning(w, 10.35)}</>, w, H) };
    },
  },
  {
    cfg: "C",
    src: ROUTE,
    name: "Route × Halftone × Beads",
    idea: "A rota pontilhada do Beads com a lógica da retícula: as contas saem grandes e chegam pequenas, ao longo do caminho.",
    draw: () => {
      const r0 = 1.95;
      const r1 = 0.9;
      const rr = (H - 2 * r0) / 4;
      const cx = r0 + rr;
      const tail = 5.4;
      const yT = r0;
      const yB = H - r0;
      const L = 2 * tail + 2 * Math.PI * rr;
      const at = (s) => {
        if (s <= tail) return [cx + tail - s, yT];
        if (s <= tail + Math.PI * rr) {
          const th = -Math.PI / 2 - (s - tail) / rr;
          return [cx + rr * Math.cos(th), yT + rr + rr * Math.sin(th)];
        }
        if (s <= tail + 2 * Math.PI * rr) {
          const th = -Math.PI / 2 + (s - tail - Math.PI * rr) / rr;
          return [cx + rr * Math.cos(th), 14 + rr + rr * Math.sin(th)];
        }
        return [cx - (s - tail - 2 * Math.PI * rr), yB];
      };
      const beads = [];
      for (let k = 0; k <= 11; k += 1) {
        const [x, y] = at((L * k) / 11);
        beads.push(dot(x, y, r0 - ((r0 - r1) * k) / 11, `s${k}`));
      }
      const xo = cx + rr + r0 + 2.8;
      const dxx = 13.09;
      for (let k = 0; k <= 6; k += 1) {
        const y = yT + ((yB - yT) * k) / 6;
        const r = r0 - ((r0 - r1) * k) / 6;
        beads.push(dot(xo + r0 + (dxx * k) / 6, y, r, `b${k}`));
        if (k !== 3) beads.push(dot(xo + r0 + dxx - (dxx * k) / 6, y, r, `f${k}`));
      }
      return { w: xo + dxx + 2 * r0, h: H, el: beads };
    },
  },
  {
    cfg: "C",
    src: FORWARD,
    name: "Forward × Halftone × Slide",
    idea: "O corte ao meio do Slide: a metade de cima cheia, na cor do texto; a de baixo avança para a frente e se desfaz nas setas do Forward.",
    draw: ({ id }) => {
      const sh = 2.8;
      const w = TW + SKEW + sh;
      const a = [2.0, 1.7, 1.42];
      const sw = [1.65, 1.4, 1.15];
      const ys = [17.9, 22.2, 26.0];
      return {
        w,
        h: H,
        el: (
          <>
            <clipPath id={`b${id}`}>
              <rect x="-5" y="14.6" width={n(w + 10)} height="16" />
            </clipPath>
            <g clipPath={`url(#b${id})`}>
              {within(id, <g transform={`translate(${sh} 0)`}>{italic(heavy())}</g>, <>{solid(w, 14, 15.95)}{rowsOf({ w, ys, dx: 4.5, cell: (x, y, j, k) => chev(x, y, a[j], sw[j], k) })}</>, w, H)}
            </g>
          </>
        ),
        el2: (
          <>
            <clipPath id={`a${id}`}>
              <rect x="-5" y="-3" width={n(w + 10)} height="16.4" />
            </clipPath>
            <g clipPath={`url(#a${id})`}>{italic(heavy())}</g>
          </>
        ),
        gbox: [0, 14, w, H],
      };
    },
  },
];

/** Kit de origem de um logo da leva 7 (cores do logo e paleta da home). */
export const v7Source = (kit) => KITS[V7[kit.id - 1].src - 1];

export const Remix = ({ kit, size, mono = false }) => {
  const id = React.useId().replace(/:/g, "");
  const spec = V7[kit.id - 1];
  const d = React.useMemo(() => spec.draw({ id }), [spec, id]);
  return <Paint id={id} {...d} g={KITS[spec.src - 1].v4.g} size={size} mono={mono} />;
};

// peças reaproveitadas pela leva 9
export { heavy, sil5, X_UNION, within, solid, rowsOf, dot, diamond, hexDots };

export default Remix;
