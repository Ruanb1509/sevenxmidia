import React from "react";
import { KITS } from "./kits";
import { H, W, K, rad, n, pts, ln, sD, sFor, pill, T, HV, SW, XO, XW, TW, SL, heavyS, heavyX, SKEW, italic } from "./LogoV5";
import { heavy, sil5, X_UNION, within, solid, rowsOf, dot, diamond } from "./LogoV7";
import { Finish } from "./LogoV8";

/**
 * Leva 9 do catálogo: os 20 kits da leva 4 que NÃO entraram nos favoritos,
 * cada um redesenhado com ideias livres, e mais dez ideias que ninguém pediu.
 * Já saem no formato final da leva 8: acabamento só no logo, PNG transparente.
 *
 *   R  os 20 que sobraram, um redesenho para cada
 *   F  ideias livres
 *
 * src = número do kit de origem (cores do logo e paleta da home).
 */
export const V9_CONFIGS = [
  ["R", "Os 20 que sobraram da leva 4 · um redesenho para cada, com a peça dele virando textura ou construção"],
  ["F", "Ideias livres · coisas que você não pediu"],
];

// retícula original (losangos em tijolo, encolhendo de cima para baixo)
const HD = [3.6, 3.6, 3.6, 2.95, 2.5, 2.15, 1.9, 1.7];
const diamonds = (w, size) => {
  const p = 3.5;
  const out = [];
  for (let j = 0; j < 9; j += 1) {
    for (let i = -1; i < Math.ceil(w / p) + 2; i += 1) {
      const cx = (j % 2 ? p / 2 : 0) + i * p + p / 2;
      const cy = j * p + p / 2;
      const d = size ? size(cx, cy, j) : HD[j] || 0;
      if (d > 0) out.push(diamond(cx, cy, d, `${i}_${j}`));
    }
  }
  return out;
};
// faixas diagonais (x + y constante), para tons alternados
const diagBands = (w, pitch, width, props) => {
  const out = [];
  for (let c = -32; c < w + 36; c += pitch) {
    out.push(<polygon key={c} points={pts([[c + 4, -4], [c + width + 4, -4], [c + width - 32, 32], [c - 32, 32]])} {...props} />);
  }
  return out;
};
const poly7 = (x, y, r, k) => {
  const p = [];
  for (let i = 0; i < 7; i += 1) p.push([x + r * Math.cos(rad(-90 + (i * 360) / 7)), y + r * Math.sin(rad(-90 + (i * 360) / 7))]);
  return <polygon key={k} points={pts(p)} fill={W} />;
};
const BIT_S = [".###.", "#...#", "#....", ".###.", "....#", "#...#", ".###."];
const BIT_X = ["#...#", "#...#", ".#.#.", "..#..", ".#.#.", "#...#", "#...#"];

export const V9 = [
  // ═════ R: os 20 que sobraram ═════
  {
    cfg: "R",
    src: 1,
    name: "Fork",
    idea: "O caminho que se abre: o SX cheio vira troncos, e cada tronco se divide em dois dentes que afinam.",
    draw: ({ id }) => {
      const els = [];
      for (let x = -1.2; x < TW + 3; x += 3.3) {
        els.push(<rect key={`a${els.length}`} x={n(x)} y="10.4" width="2.35" height="7.4" fill={W} />);
        [0, 1.4].forEach((o) => {
          els.push(<polygon key={`p${els.length}`} points={pts([[x + o, 17.6], [x + o + 0.95, 17.6], [x + o + 0.76, 29], [x + o + 0.19, 29]])} fill={W} />);
        });
      }
      return { w: TW, h: H, el: within(id, heavy(), <>{solid(TW, -4, 10.6)}{els}</>, TW, H) };
    },
  },
  {
    cfg: "R",
    src: 2,
    name: "Weave",
    idea: "A retícula trançada: barrinhas deitadas e em pé se alternam como um cesto e vão encolhendo.",
    draw: ({ id }) => {
      const sc = [1, 0.9, 0.8, 0.7, 0.6];
      const ys = [11.2, 14.9, 18.6, 22.3, 26.0];
      const dx = 3.7;
      const cell = (x, y, j, k) => {
        const flat = (Math.round(x / dx) + j) % 2 === 0;
        const L = 3.15 * sc[j];
        const t = 1.5 * sc[j];
        const [w, h] = flat ? [L, t] : [t, L];
        return <rect key={k} x={n(x - w / 2)} y={n(y - h / 2)} width={n(w)} height={n(h)} rx={n(t / 2)} fill={W} />;
      };
      return { w: TW, h: H, el: within(id, heavy(), <>{solid(TW, -4, 9.2)}{rowsOf({ w: TW, ys, dx, shift: () => 0, cell })}</>, TW, H) };
    },
  },
  {
    cfg: "R",
    src: 4,
    name: "Meet",
    idea: "As duas setas que se encontram: em cada letra, as setinhas da esquerda e da direita apontam para o meio.",
    draw: ({ id }) => {
      const a = [2.05, 1.8, 1.55, 1.32, 1.1];
      const sw = [1.7, 1.45, 1.22, 1.02, 0.85];
      const ys = [11.2, 15.3, 19.2, 22.9, 26.4];
      const cell = (x, y, j, k) => {
        const mid = x < (SW + XO) / 2 ? SW / 2 : XO + XW / 2;
        const d = x < mid ? 1 : -1;
        return (
          <path key={k} d={`M${n(x - d * a[j] * 0.55)} ${n(y - a[j])}L${n(x + d * a[j] * 0.55)} ${n(y)}L${n(x - d * a[j] * 0.55)} ${n(y + a[j])}`} fill="none" stroke={W} strokeWidth={sw[j]} strokeLinejoin="miter" />
        );
      };
      return { w: TW, h: H, el: within(id, heavy(), <>{solid(TW, -4, 9.4)}{rowsOf({ w: TW, ys, dx: 4.5, cell })}</>, TW, H) };
    },
  },
  {
    cfg: "R",
    src: 5,
    name: "Sunburst",
    idea: "Os raios do Seven Rays: o SX cheio se abre em raios que partem de cima e vão afinando.",
    draw: ({ id }) => {
      const c = [TW / 2, -40];
      const R0 = 50.6;
      const R1 = 72;
      const rays = [];
      for (let a = 90 - 20; a <= 90 + 20.01; a += 1.9) {
        const d = [Math.cos(rad(a)), Math.sin(rad(a))];
        const q = [-d[1], d[0]];
        const p0 = [c[0] + d[0] * (R0 - 0.8), c[1] + d[1] * (R0 - 0.8)];
        const p1 = [c[0] + d[0] * R1, c[1] + d[1] * R1];
        rays.push(
          <polygon key={rays.length} points={pts([[p0[0] - q[0] * 0.9, p0[1] - q[1] * 0.9], [p0[0] + q[0] * 0.9, p0[1] + q[1] * 0.9], [p1[0] + q[0] * 0.3, p1[1] + q[1] * 0.3], [p1[0] - q[0] * 0.3, p1[1] - q[1] * 0.3]])} fill={W} />
        );
      }
      return { w: TW, h: H, el: within(id, heavy(), <><circle cx={c[0]} cy={c[1]} r={R0} fill={W} />{rays}</>, TW, H) };
    },
  },
  {
    cfg: "R",
    src: 6,
    name: "Wedges",
    idea: "As fatias do Wedges viram a retícula: fileiras de triângulos apontando para baixo, cada vez menores.",
    draw: ({ id }) => {
      const b = [3.6, 3.05, 2.55, 2.1, 1.7, 1.35];
      const ys = [9.4, 13.2, 16.7, 19.9, 22.8, 25.5];
      const cell = (x, y, j, k) => <polygon key={k} points={pts([[x - b[j] / 2, y], [x + b[j] / 2, y], [x, y + b[j] * 0.95]])} fill={W} />;
      return { w: TW, h: H, el: within(id, heavy(), <>{solid(TW, -4, 9.45)}{rowsOf({ w: TW, ys, dx: 3.6, cell })}</>, TW, H) };
    },
  },
  {
    cfg: "R",
    src: 7,
    name: "Quincunx",
    idea: "Os quadrados do Quincunx em xadrez: o SX se desfaz em pixels, como imagem carregando.",
    draw: ({ id }) => {
      const sz = [3.0, 2.6, 2.25, 1.9, 1.6, 1.3, 1.05];
      const cells = [];
      sz.forEach((s, j) => {
        for (let i = -1; i < 15; i += 1) {
          if ((i + j) % 2 === 0) cells.push(<rect key={`${i}_${j}`} x={n(i * 3 + 1.5 - s / 2)} y={n(9 + j * 3 + 1.5 - s / 2)} width={s} height={s} fill={W} />);
        }
      });
      return { w: TW, h: H, el: within(id, heavy(), <>{solid(TW, -4, 9)}{cells}</>, TW, H) };
    },
  },
  {
    cfg: "R",
    src: 8,
    name: "Blades",
    idea: "O SX em itálico se desfaz em lâminas inclinadas, no mesmo ângulo das letras.",
    draw: ({ id }) => {
      const hh = [2.5, 2.2, 1.9, 1.6, 1.3];
      const ww = [3.3, 2.9, 2.5, 2.1, 1.7];
      const ys = [11.0, 14.6, 18.1, 21.5, 24.8];
      const cell = (x, y, j, k) => <rect key={k} x={n(x - ww[j] / 2)} y={n(y - hh[j] / 2)} width={ww[j]} height={hh[j]} fill={W} />;
      return {
        w: TW + SKEW,
        h: H,
        el: italic(within(id, heavy(), <>{solid(TW, -4, 9.75)}{rowsOf({ w: TW, ys, dx: 4.1, cell })}</>, TW, H)),
      };
    },
  },
  {
    cfg: "R",
    src: 10,
    name: "Cut",
    idea: "O corte em X do Cut Square repetido nas letras: o SX fica lapidado em facetas de dois tons.",
    draw: ({ id }) => {
      const lines = [];
      for (let c = -32; c < TW + 36; c += 9.5) {
        lines.push(<path key={`a${c}`} d={ln([c + 4, -4, c - 32, 32])} stroke={K} strokeWidth="0.8" />);
        lines.push(<path key={`b${c}`} d={ln([c - 4, -4, c + 32, 32])} stroke={K} strokeWidth="0.8" />);
      }
      return {
        w: TW,
        h: H,
        el: within(id, heavy(), <>{solid(TW, -4, H + 4)}{diagBands(TW, 19, 9.5, { fill: K, opacity: 0.3 })}{lines}</>, TW, H),
      };
    },
  },
  {
    cfg: "R",
    src: 12,
    name: "Striped",
    idea: "As listras do Striped X na ligadura: S e X numa peça só, cortados em cinco faixas.",
    draw: ({ id }) => ({
      w: TW,
      h: H,
      el: within(id, sil5(27, id).el, [0, 1, 2, 3, 4].map((i) => <rect key={i} x="-4" y={n(i * 5.9)} width={TW + 8} height="4.4" fill={W} />), TW, H),
    }),
  },
  {
    cfg: "R",
    src: 13,
    name: "Quadrants",
    idea: "Ladrilho Bauhaus: as letras preenchidas com quartos de círculo que giram de casa em casa.",
    draw: ({ id }) => {
      const p = H / 6;
      const cells = [];
      for (let j = 0; j < 6; j += 1) {
        for (let i = 0; i < 9; i += 1) {
          const x = i * p;
          const y = j * p;
          const o = (i + 2 * j) % 4;
          const d = [
            `M${n(x)} ${n(y)}h${n(p)}A${n(p)} ${n(p)} 0 0 1 ${n(x)} ${n(y + p)}Z`,
            `M${n(x + p)} ${n(y)}v${n(p)}A${n(p)} ${n(p)} 0 0 1 ${n(x)} ${n(y)}Z`,
            `M${n(x + p)} ${n(y + p)}h${n(-p)}A${n(p)} ${n(p)} 0 0 1 ${n(x + p)} ${n(y)}Z`,
            `M${n(x)} ${n(y + p)}v${n(-p)}A${n(p)} ${n(p)} 0 0 1 ${n(x + p)} ${n(y + p)}Z`,
          ][o];
          cells.push(<path key={`${i}_${j}`} d={d} fill={W} />);
        }
      }
      return { w: TW, h: H, el: within(id, heavy(), <><rect x="-4" y="-4" width={TW + 8} height={H + 8} fill={W} opacity="0.45" />{cells}</>, TW, H) };
    },
  },
  {
    cfg: "R",
    src: 14,
    name: "Heptagon",
    idea: "Nas letras chanfradas do Octa, a retícula é feita de heptágonos em colmeia.",
    draw: ({ id }) => {
      const r = [2.1, 1.85, 1.6, 1.38, 1.18, 1.0];
      const ys = r.map((_, j) => 11.2 + j * 3.12);
      return {
        w: TW,
        h: H,
        el: within(id, sil5(14, id).el, <>{solid(TW, -4, 9.3)}{rowsOf({ w: TW, ys, dx: 3.6, cell: (x, y, j, k) => poly7(x, y, r[j], k) })}</>, TW, H),
      };
    },
  },
  {
    cfg: "R",
    src: 15,
    name: "Rise",
    idea: "Receita subindo: a base do SX é cheia e o topo sobe em barras que afinam.",
    draw: ({ id }) => {
      const bars = [];
      for (let x = -1; x < TW + 3; x += 2.7) bars.push(<polygon key={bars.length} points={pts([[x, 14.9], [x + 2.75, 14.9], [x + 1.93, -1], [x + 0.82, -1]])} fill={W} />);
      return { w: TW, h: H, el: within(id, heavy(), <>{solid(TW, 14.7, H + 4)}{bars}</>, TW, H) };
    },
  },
  {
    cfg: "R",
    src: 17,
    name: "Converge",
    idea: "Três caminhos chegando num ponto: o S é feito de três linhas, e no X as três linhas de cada braço convergem para o centro.",
    draw: () => {
      const lw = 1.9;
      const o = 3;
      const bt = 2 * o + lw;
      const yT = bt / 2;
      const r = (14 - yT) / 2;
      const cx = yT + r;
      const sw = 2 * r + bt;
      const line = (d) =>
        `M${n(sw)} ${n(yT - d)}H${n(cx)}A${n(r + d)} ${n(r + d)} 0 0 0 ${n(cx)} ${n(14 + d)}A${n(r - d)} ${n(r - d)} 0 0 1 ${n(cx)} ${n(H - yT - d)}H0`;
      const xo = sw + 2.8;
      const xw = 19;
      const c = [xo + xw / 2, 14];
      const arms = [];
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sy]) => {
        const v = [sx * (xw / 2 - 3.2), sy * 14];
        const len = Math.hypot(v[0], v[1]);
        const d = [v[0] / len, v[1] / len];
        const far = [c[0] + d[0] * 18, c[1] + d[1] * 18];
        [-1, 0, 1].forEach((j) => arms.push(<path key={`${sx}${sy}${j}`} d={ln([far[0] - d[1] * 3 * j, far[1] + d[0] * 3 * j, c[0], c[1]])} />));
      });
      return {
        w: xo + xw,
        h: H,
        el: (
          <g fill="none" stroke={W} strokeWidth={lw} strokeLinejoin="round">
            {[-o, 0, o].map((d) => (
              <path key={d} d={line(d)} />
            ))}
            {arms}
          </g>
        ),
      };
    },
  },
  {
    cfg: "R",
    src: 19,
    name: "Grid",
    idea: "O painel do Grid X: uma grade de pontos 7×5 com o SX aceso e o resto apagado.",
    draw: () => {
      const p = 5.6;
      const r = 2.3;
      const S = [".##", "#..", ".#.", "..#", "##."];
      const X = ["#.#", "#.#", ".#.", "#.#", "#.#"];
      const dots = [];
      for (let row = 0; row < 5; row += 1) {
        for (let col = 0; col < 7; col += 1) {
          const on = col < 3 ? S[row][col] === "#" : col > 3 ? X[row][col - 4] === "#" : false;
          dots.push(dot(r + col * p, r + row * p, r, `${col}_${row}`, on ? 1 : 0.13));
        }
      }
      return { w: 6 * p + 2 * r, h: 4 * p + 2 * r, el: dots };
    },
  },
  {
    cfg: "R",
    src: 21,
    name: "Links",
    idea: "Corrente: o S é feito de quatro elos ocos encadeados, um por cima do outro, e o X de dois elos cruzados.",
    draw: () => {
      const t = 6.2;
      const inn = 3.2;
      const s = sFor(t, true);
      const seg = (a, len, over, k) => {
        const dash = { pathLength: "100", strokeDasharray: `${len} 300`, strokeDashoffset: -a };
        return (
          <g key={k} fill="none" strokeLinecap="round">
            {over && <path d={s.d} {...dash} stroke={K} strokeWidth={t + 1.8} />}
            <path d={s.d} {...dash} stroke={W} strokeWidth={t} />
            <path d={s.d} {...dash} stroke={K} strokeWidth={inn} />
          </g>
        );
      };
      const xo = s.w + 2.4;
      const xw = 19;
      const pl = pill(xo, xw, t);
      return {
        w: xo + xw,
        h: H,
        el: (
          <>
            {seg(0, 30, false, 1)}
            {seg(46, 31, false, 3)}
            {seg(23, 31, true, 2)}
            {seg(70, 30, true, 4)}
            <g fill="none" strokeLinecap="round">
              <path d={ln(pl.back)} stroke={W} strokeWidth={t} />
              <path d={ln(pl.back)} stroke={K} strokeWidth={inn} />
              <path d={ln(pl.fwd)} stroke={K} strokeWidth={t + 1.8} />
              <path d={ln(pl.fwd)} stroke={W} strokeWidth={t} />
              <path d={ln(pl.fwd)} stroke={K} strokeWidth={inn} />
            </g>
          </>
        ),
      };
    },
  },
  {
    cfg: "R",
    src: 22,
    name: "Ribbon",
    idea: "Fita listrada: faixas diagonais em dois tons atravessam as duas letras, como uma fita enrolada.",
    draw: ({ id }) => ({
      w: TW,
      h: H,
      el: within(id, heavy(), <>{solid(TW, -4, H + 4)}{diagBands(TW, 8.4, 4.2, { fill: K, opacity: 0.36 })}</>, TW, H),
    }),
  },
  {
    cfg: "R",
    src: 25,
    name: "Halftone",
    idea: "A Halftone original, a sua favorita, agora com o acabamento: cheia no topo, desfazendo-se em losangos.",
    draw: ({ id }) => ({ w: TW, h: H, el: within(id, heavy(), diamonds(TW), TW, H) }),
  },
  {
    cfg: "R",
    src: 27,
    name: "Link",
    idea: "As peças ligadas do Sunset Link: S e X fundidos pela ligadura, desfazendo-se em losangos.",
    draw: ({ id }) => ({ w: TW, h: H, el: within(id, sil5(27, id).el, diamonds(TW), TW, H) }),
  },
  {
    cfg: "R",
    src: 28,
    name: "Steps",
    idea: "Mosaico em degraus: o SX cortado em ladrilhos, com o tom subindo na diagonal de três em três.",
    draw: ({ id }) => {
      const cells = [];
      for (let j = 0; j < 7; j += 1) {
        for (let i = -1; i < 11; i += 1) {
          cells.push(<rect key={`${i}_${j}`} x={n(i * 4 - 0.25 + 0.35)} y={n(j * 4 + 0.35)} width="3.3" height="3.3" rx="0.6" fill={W} opacity={[1, 0.8, 0.6][(((i + j) % 3) + 3) % 3]} />);
        }
      }
      return { w: TW, h: H, el: within(id, heavy(), cells, TW, H) };
    },
  },
  {
    cfg: "R",
    src: 30,
    name: "Petals",
    idea: "A retícula de pétalas: folhinhas que se alternam para um lado e para o outro e vão encolhendo.",
    draw: ({ id }) => {
      const a = [2.5, 2.2, 1.9, 1.6, 1.3];
      const ys = [11.3, 15.0, 18.6, 22.1, 25.5];
      const dx = 3.8;
      const cell = (x, y, j, k) => {
        const s = a[j];
        const rot = (Math.round(x / (dx / 2)) + j) % 2 ? 45 : -45;
        return <path key={k} d={`M0 ${-s}Q${n(s * 0.95)} 0 0 ${s}Q${n(-s * 0.95)} 0 0 ${-s}Z`} transform={`translate(${n(x)} ${n(y)}) rotate(${rot})`} fill={W} />;
      };
      return { w: TW, h: H, el: within(id, heavy(), <>{solid(TW, -4, 9.2)}{rowsOf({ w: TW, ys, dx, cell })}</>, TW, H) };
    },
  },

  // ═════ F: ideias livres ═════
  {
    cfg: "F",
    src: 14,
    name: "Outline halftone",
    idea: "Só o contorno das letras, com a retícula de losangos presa por dentro.",
    draw: ({ id }) => {
      const wall = 1.2;
      const sP = (e) => sD(T / 2, SW - T / 2, T / 2, 14, H - T / 2, HV.r, e, e);
      return {
        w: TW,
        h: H,
        el: (
          <>
            <path d={sP(T / 2)} fill="none" stroke={W} strokeWidth={T} />
            <path d={sP(T / 2 - wall)} fill="none" stroke={K} strokeWidth={T - 2 * wall} />
            <clipPath id={`x${id}`}>
              <polygon points={pts(X_UNION)} />
            </clipPath>
            <polygon points={pts(X_UNION)} fill="none" stroke={W} strokeWidth={2 * wall} clipPath={`url(#x${id})`} />
            {within(
              id,
              <>
                <path d={sP(T / 2 - wall - 0.6)} fill="none" stroke={W} strokeWidth={T - 2 * (wall + 0.6)} />
                <polygon points={pts(X_UNION)} fill={W} stroke={K} strokeWidth={2 * (wall + 0.6)} />
              </>,
              diamonds(TW),
              TW,
              H
            )}
          </>
        ),
      };
    },
  },
  {
    cfg: "F",
    src: 25,
    name: "Halftone duo",
    idea: "A Halftone em duas cores: o S na cor do texto e o X em degradê, os dois se desfazendo juntos.",
    draw: ({ id }) => ({
      w: TW,
      h: H,
      el: within(id, heavyX(), diamonds(TW), TW, H),
      el2: within(id, heavyS(), diamonds(TW), TW, H, "t"),
      gbox: [XO, 0, TW, H],
    }),
  },
  {
    cfg: "F",
    src: 4,
    name: "Halftone rising",
    idea: "A Halftone ao contrário: a base cheia e o topo subindo em losangos.",
    draw: ({ id }) => ({ w: TW, h: H, el: within(id, heavy(), diamonds(TW, (cx, cy, j) => HD[7 - j] || 0), TW, H) }),
  },
  {
    cfg: "F",
    src: 10,
    name: "Halftone sideways",
    idea: "A retícula abrindo para os lados: cheia no meio, o S se desfaz para a esquerda e o X para a direita.",
    draw: ({ id }) => {
      const mid = (SW + XO) / 2;
      return {
        w: TW,
        h: H,
        el: within(id, heavy(), diamonds(TW, (cx) => { const d = Math.abs(cx - mid); return d < 7 ? 3.6 : Math.max(1.5, 3.6 - ((d - 7) / 13) * 2.1); }), TW, H),
      };
    },
  },
  {
    cfg: "F",
    src: 19,
    name: "Perforated",
    idea: "A retícula em negativo: em vez de partículas, furos em losango que crescem até sobrar só uma renda.",
    draw: ({ id }) => {
      const hole = [0, 0, 0.55, 0.85, 1.15, 1.42, 1.66, 1.9];
      const p = 3.5;
      const holes = [];
      hole.forEach((d, j) => {
        if (!d) return;
        for (let i = -1; i < 14; i += 1) {
          const cx = (j % 2 ? p / 2 : 0) + i * p + p / 2;
          const cy = j * p + p / 2;
          holes.push(<polygon key={`${i}_${j}`} points={pts([[cx, cy - d], [cx + d, cy], [cx, cy + d], [cx - d, cy]])} fill={K} />);
        }
      });
      return { w: TW, h: H, el: within(id, heavy(), <>{solid(TW, -4, H + 4)}{holes}</>, TW, H) };
    },
  },
  {
    cfg: "F",
    src: 7,
    name: "Red Dot",
    idea: "A cara da home aprovada: o SX em quadradinhos, na cor do texto, com o ponto vermelho no fim.",
    draw: () => {
      const p = 3.8;
      const s = 3.0;
      const cells = [];
      for (let row = 0; row < 7; row += 1) {
        for (let col = 0; col < 5; col += 1) {
          if (BIT_S[row][col] === "#") cells.push(<rect key={`s${col}${row}`} x={n(col * p)} y={n(row * p)} width={s} height={s} rx="0.75" fill={W} />);
          if (BIT_X[row][col] === "#") cells.push(<rect key={`x${col}${row}`} x={n((col + 6) * p)} y={n(row * p)} width={s} height={s} rx="0.75" fill={W} />);
        }
      }
      const dx = 11 * p + 0.5;
      return {
        w: dx + 4.4,
        h: 6 * p + s,
        el: <rect x={n(dx)} y={n(6 * p + s - 4.4)} width="4.4" height="4.4" rx="1.1" fill={W} />,
        el2: cells,
        gbox: [dx, 6 * p + s - 4.4, dx + 4.4, 6 * p + s],
      };
    },
  },
  {
    cfg: "F",
    src: 7,
    name: "Red row",
    idea: "Preto e branco com o vermelho só no detalhe, como o site: a Halftone na cor do texto e uma única fileira de losangos em vermelho.",
    draw: ({ id }) => ({
      w: TW,
      h: H,
      el: within(id, heavy(), diamonds(TW, (cx, cy, j) => (j === 4 ? HD[j] : 0)), TW, H),
      el2: within(id, heavy(), diamonds(TW, (cx, cy, j) => (j === 4 ? 0 : HD[j] || 0)), TW, H, "t"),
      gbox: [0, 12, TW, 20],
    }),
  },
  {
    cfg: "F",
    src: 12,
    name: "Belt",
    idea: "Um cinto de retícula: topo e base cheios, e no meio os losangos encolhem e voltam a crescer.",
    draw: ({ id }) => {
      const hd = [3.6, 3.6, 2.7, 1.9, 1.9, 2.7, 3.6, 3.6];
      return { w: TW, h: H, el: within(id, heavy(), diamonds(TW, (cx, cy, j) => hd[j] || 0), TW, H) };
    },
  },
  {
    cfg: "F",
    src: 27,
    name: "Interlocked",
    idea: "As letras encaixadas: o X entra por cima do S, mais juntas e maiores dentro do quadrado, com a retícula embaixo.",
    draw: ({ id }) => {
      const sh = 4.2;
      const w = TW - sh;
      return {
        w,
        h: H,
        el: within(
          id,
          <>
            {heavyS()}
            <g transform={`translate(${-sh} 0)`}>
              <polygon points={pts(X_UNION)} fill={W} stroke={K} strokeWidth="2.4" paintOrder="stroke" />
            </g>
          </>,
          diamonds(w),
          w,
          H
        ),
      };
    },
  },
  {
    cfg: "F",
    src: 13,
    name: "Bridge duo",
    idea: "A ligadura em duas cores: o S na cor do texto estende o traço de cima até tocar o X em degradê; os dois terminam em losangos.",
    draw: ({ id }) => {
      const L = (y) => XO + SL * y - 0.5;
      const sSide = [[-5, -5], [L(-5), -5], [L(T), T], [XO - 1.3, T], [XO - 1.3, H + 5], [-5, H + 5]];
      const xSide = [[L(-5) + 1, -5], [TW + 5, -5], [TW + 5, H + 5], [XO - 1.3, H + 5], [XO - 1.3, T], [L(T) + 1, T]];
      const part = (poly, key, mk) => (
        <>
          <clipPath id={`${key}${id}`}>
            <polygon points={pts(poly)} />
          </clipPath>
          <g clipPath={`url(#${key}${id})`}>{within(id, sil5(27, `${id}${key}`).el, diamonds(TW), TW, H, mk)}</g>
        </>
      );
      return { w: TW, h: H, el: part(xSide, "p", "s"), el2: part(sSide, "q", "t"), gbox: [XO, 0, TW, H] };
    },
  },
];

/** Kit de origem de um logo da leva 9 (cores do logo e paleta da home). */
export const v9Source = (kit) => KITS[V9[kit.id - 1].src - 1];

/** O logo da leva 9, já com o acabamento da leva 8. */
export const Finished9 = ({ kit, size }) => <Finish specs={V9} kit={kit} size={size} />;

export default Finished9;
