import React from "react";
import { KITS } from "./kits";
import { TONES } from "./LogoV4";
import { H, W, K, n, pts, SW, XO, TW, heavyS } from "./LogoV5";
import { heavy, sil5, X_UNION, within, solid } from "./LogoV7";
import { Finish } from "./LogoV8";
import { V9 } from "./LogoV9";

/**
 * Leva 10 do catálogo: a leva 0 (os 30 símbolos, sem letra) MESCLADA com a leva 9.
 * Não é um para um: o símbolo entra de cinco jeitos, sempre no par que encaixa.
 *
 *   X  o símbolo no lugar do X (o S vem de um logo da leva 9)
 *   S  o símbolo no lugar do S (o X vem de um logo da leva 9)
 *   U  o símbolo por baixo das letras da leva 9
 *   T  o símbolo por cima, como textura: a retícula é feita de mini-símbolos
 *   P  o símbolo como ponto final das letras da leva 9
 *
 * Nenhum logo é monocromático: letras e símbolo levam degradês diferentes
 * (a = kit das cores das letras, b = kit das cores do símbolo) e nenhuma
 * dupla de cores se repete.
 */
export const V10_CONFIGS = [
  ["X", "O símbolo no lugar do X · o S vem da leva 9"],
  ["S", "O símbolo no lugar do S · o X vem da leva 9"],
  ["U", "O símbolo por baixo das letras da leva 9"],
  ["T", "O símbolo por cima, como textura · a retícula é feita de mini-símbolos"],
  ["P", "O símbolo como ponto final das letras da leva 9"],
];

/** Um símbolo da leva 0 num quadrado de lado U com canto em (x, y). */
const symEl = (name, x, y, U, key) => {
  const k = KITS.find((q) => q.name === name);
  const [b0, b1] = k.v4.box || [6, 42];
  const sc = U / (b1 - b0);
  return (
    <g key={key} transform={`translate(${n(x - b0 * sc)} ${n(y - b0 * sc)}) scale(${n(sc)})`}>
      {k.mark(TONES)}
    </g>
  );
};

// onde termina o S (sw) e começa o X (xo) nos desenhos da leva 9 que fogem do padrão
const GEO = { 13: { sw: 17.95, xo: 20.75 }, 14: { sw: 15.8, xo: 22.4 }, 15: { sw: 17.1, xo: 19.5 } };
const geoOf = (i) => GEO[i] || { sw: SW, xo: XO };

/** Metade de um logo da leva 9: "s" (só o S) ou "x" (só o X). Devolve as máscaras recortadas. */
const half9 = (i, side, id) => {
  const key = `${id}${side}${i}`;
  const d = V9[i - 1].draw({ id: key });
  const g = geoOf(i);
  const mid = (g.sw + g.xo) / 2;
  const poly = side === "s" ? [[-9, 0], [mid, 0], [mid, d.h], [-9, d.h]] : [[mid, 0], [d.w + 9, 0], [d.w + 9, d.h], [mid, d.h]];
  const els = [d.el, d.el2].filter(Boolean).map((el, j) => (
    <React.Fragment key={j}>
      <clipPath id={`c${key}${j}`}>
        <polygon points={pts(poly)} />
      </clipPath>
      <g clipPath={`url(#c${key}${j})`}>{el}</g>
    </React.Fragment>
  ));
  return { h: d.h, x0: side === "s" ? 0 : g.xo, x1: side === "s" ? g.sw : d.w, els };
};

/** Um logo inteiro da leva 9, recortado na própria caixa (para posicionar dentro de outra composição). */
const whole9 = (i, id) => {
  const d = V9[i - 1].draw({ id });
  const els = [d.el, d.el2].filter(Boolean).map((el, j) => (
    <React.Fragment key={j}>
      <clipPath id={`w${id}${j}`}>
        <rect width={n(d.w)} height={n(d.h)} />
      </clipPath>
      <g clipPath={`url(#w${id}${j})`}>{el}</g>
    </React.Fragment>
  ));
  return { w: d.w, h: d.h, els };
};

// X: S da leva 9 + símbolo no lugar do X
const asX = (i, symName, a, b) => ({ id }) => {
  const s = half9(i, "s", id);
  const x0 = s.x1 + 2.6;
  const U = s.h;
  return {
    w: x0 + U,
    h: U,
    layers: [...s.els.map((el) => ({ el, src: a, gbox: [0, 0, s.x1, U] })), { el: symEl(symName, x0, 0, U), src: b, gbox: [x0, 0, x0 + U, U] }],
  };
};

// S: símbolo no lugar do S + X da leva 9
const asS = (symName, i, a, b) => ({ id }) => {
  const x = half9(i, "x", id);
  const U = x.h;
  const dx = U + 2.6 - x.x0;
  const w = U + 2.6 + x.x1 - x.x0;
  return {
    w,
    h: U,
    layers: [
      { el: symEl(symName, 0, 0, U), src: b, gbox: [0, 0, U, U] },
      ...x.els.map((el) => ({ el: <g transform={`translate(${n(dx)} 0)`}>{el}</g>, src: a, gbox: [U + 2.6, 0, w, U] })),
    ],
  };
};

// U: símbolo grande por baixo das letras; em volta delas, uma folga recortada no símbolo
const behind = (symName, i, a, b, opt = {}) => ({ id }) => {
  const U = opt.U || 40;
  const L = whole9(i, `${id}l`);
  const C = whole9(i, `${id}c`);
  const w = Math.max(L.w, U);
  const h = Math.max(L.h, U);
  const lx = (w - L.w) / 2;
  const ly = (h - L.h) / 2;
  const at = `translate(${n(lx)} ${n(ly)})`;
  return {
    w,
    h,
    layers: [
      {
        src: b,
        el: (
          <>
            <filter id={`d${id}`} filterUnits="userSpaceOnUse" x="-4" y="-4" width={n(w + 8)} height={n(h + 8)} colorInterpolationFilters="sRGB">
              <feColorMatrix type="luminanceToAlpha" result="a" />
              <feMorphology in="a" operator="dilate" radius="1" result="m" />
              <feColorMatrix in="m" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1.6 0" />
            </filter>
            {symEl(symName, (w - U) / 2 + (opt.dx || 0), (h - U) / 2 + (opt.dy || 0), U)}
            <g filter={`url(#d${id})`}>
              <g transform={at}>{C.els}</g>
            </g>
          </>
        ),
      },
      ...L.els.map((el) => ({ el: <g transform={at}>{el}</g>, src: a, gbox: [lx, ly, lx + L.w, ly + L.h] })),
    ],
  };
};

// formas (silhuetas) para a retícula de símbolos
const SIL = {
  heavy: () => ({ el: heavy(), w: TW }),
  pillow: (id) => {
    const d = sil5(24, `${id}f`);
    return { el: d.el, w: d.w };
  },
  octa: (id) => ({ el: sil5(14, `${id}f`).el, w: TW }),
  bridge: (id) => ({ el: sil5(27, `${id}f`).el, w: TW }),
  locked: () => ({
    el: (
      <>
        {heavyS()}
        <g transform="translate(-4.2 0)">
          <polygon points={pts(X_UNION)} fill={W} stroke={K} strokeWidth="2.4" paintOrder="stroke" />
        </g>
      </>
    ),
    w: TW - 4.2,
  }),
};

// T: topo cheio numa cor; embaixo, a retícula feita de mini-símbolos em outra cor
const tone = (symName, form, a, b) => ({ id }) => {
  const s1 = SIL[form](`${id}a`);
  const s2 = SIL[form](`${id}b`);
  const w = s1.w;
  const size = [5.5, 4.9, 4.3, 3.8];
  const ys = [11.7, 17.5, 22.7, 27.3];
  const cells = [];
  size.forEach((sz, j) => {
    for (let x = (j % 2 ? 3 : 0) - 3; x < w + 6; x += 6) cells.push(symEl(symName, x - sz / 2, ys[j] - sz / 2, sz, `${j}_${cells.length}`));
  });
  return {
    w,
    h: H,
    layers: [
      { el: within(id, s1.el, solid(w, -4, 9.6), w, H, "s"), src: a, gbox: [0, 0, w, 14] },
      { el: within(id, s2.el, cells, w, H, "t"), src: b, gbox: [0, 8, w, H] },
    ],
  };
};

// P: as letras da leva 9 com o símbolo como ponto final
const dotted = (i, symName, a, b) => ({ id }) => {
  const L = whole9(i, `${id}l`);
  const U = 8.8;
  const x0 = L.w + 2.2;
  return {
    w: x0 + U,
    h: L.h,
    layers: [...L.els.map((el) => ({ el, src: a, gbox: [0, 0, L.w, L.h] })), { el: symEl(symName, x0, L.h - U, U), src: b, gbox: [x0, L.h - U, x0 + U, L.h] }],
  };
};

const nm = (i) => V9[i - 1].name;
const FORM = { heavy: "a letra pesada", pillow: "a letra gorda", octa: "a letra chanfrada", bridge: "a ligadura (S e X numa peça)", locked: "as letras encaixadas" };
const kx = (i, sym, a, b) => ({ cfg: "X", src: a, name: `S ${nm(i)} + ${sym}`, idea: `O S texturizado do ${nm(i)} (leva 9) e, no lugar do X, o símbolo ${sym} da leva 0, cada um na sua cor.`, draw: asX(i, sym, a, b) });
const ks = (sym, i, a, b) => ({ cfg: "S", src: a, name: `${sym} + X ${nm(i)}`, idea: `O símbolo ${sym} da leva 0 faz o papel do S, ao lado do X do ${nm(i)} (leva 9).`, draw: asS(sym, i, a, b) });
const ku = (sym, i, a, b, opt) => ({ cfg: "U", src: a, name: `${nm(i)} sobre ${sym}`, idea: `O símbolo ${sym} da leva 0, grande, por baixo das letras do ${nm(i)} (leva 9), com uma folga em volta delas.`, draw: behind(sym, i, a, b, opt) });
const kt = (sym, form, a, b) => ({ cfg: "T", src: a, name: `Retícula de ${sym}`, idea: `Sobre ${FORM[form]}, o topo cheio numa cor e, por cima, a retícula feita de mini-símbolos ${sym} em outra.`, draw: tone(sym, form, a, b) });
const kp = (i, sym, a, b) => ({ cfg: "P", src: a, name: `${nm(i)} + ponto ${sym}`, idea: `As letras do ${nm(i)} (leva 9) com o símbolo ${sym} da leva 0 como ponto final, em outra cor.`, draw: dotted(i, sym, a, b) });

export const V10 = [
  // ═════ X: o símbolo no lugar do X ═════
  kx(16, "Striped X", 22, 12),
  kx(3, "Hot Pillow", 4, 26),
  kx(5, "Weave", 6, 30),
  kx(6, "Grid X", 7, 3),
  kx(4, "Wedges", 5, 21),
  kx(8, "Oxblood Diamonds", 10, 25),
  kx(12, "Open Asterisk", 15, 9),
  kx(11, "Cut Square", 14, 18),
  kx(14, "Quincunx", 19, 10),
  kx(15, "Cobalt Links", 21, 13),
  kx(2, "Vermilion Ribbon", 2, 22),
  kx(25, "Heptagon", 24, 14),
  kx(17, "Meet", 25, 28),
  kx(20, "Open Asterisk", 30, 8),
  kx(19, "Striped X", 28, 11),
  kx(1, "Weave", 1, 15),
  kx(24, "Wedges", 10, 27),

  // ═════ S: o símbolo no lugar do S ═════
  ks("Route", 13, 17, 16),
  ks("Route", 4, 5, 23),
  ks("Aurora Slide", 17, 25, 26),
  ks("Aurora Slide", 5, 6, 4),
  ks("Red Split", 8, 10, 29),
  ks("Red Split", 21, 14, 30),

  // ═════ U: o símbolo por baixo ═════
  ku("Orbit", 13, 17, 18, { U: 44 }),
  ku("Violet Trio", 15, 27, 23),
  ku("Seven Rays", 21, 14, 5, { U: 52 }),
  ku("Amber Petals", 9, 12, 30),
  ku("Wedges", 12, 11, 6),
  ku("Heptagon", 16, 22, 14, { U: 42 }),
  ku("Cut Square", 17, 25, 10),
  ku("Orbit", 24, 10, 19, { U: 44 }),
  ku("Aurora Slide", 28, 9, 26),

  // ═════ T: o símbolo por cima, como textura ═════
  kt("Fork", "heavy", 2, 1),
  kt("Seven Dots", "bridge", 27, 3),
  kt("Quincunx", "octa", 14, 7),
  kt("Open Asterisk", "heavy", 21, 9),
  kt("Orbit", "pillow", 24, 18),
  kt("Violet Trio", "locked", 11, 23),
  kt("Hot Pillow", "pillow", 26, 24),
  kt("Blades", "heavy", 5, 8),
  kt("Amber Petals", "bridge", 17, 30),
  kt("Forward", "locked", 16, 20),
  kt("Quadrants", "octa", 28, 13),
  kt("Cobalt Links", "heavy", 22, 21),

  // ═════ P: o símbolo como ponto final ═════
  kp(9, "Seven Dots", 12, 24),
  kp(29, "Orbit", 27, 15),
  kp(18, "Open Asterisk", 25, 5),
  kp(16, "Violet Trio", 22, 26),
];

/** Itens da leva 10 (ela tem mais de 30 logos, então não usa a lista de kits). */
export const V10_ITEMS = V10.map((_, i) => ({ id: i + 1 }));

/** Kit de origem de um logo da leva 10 (paleta da home: a das letras). */
export const v10Source = (kit) => KITS[V10[kit.id - 1].src - 1];

/** O logo da leva 10, com o acabamento da leva 8. */
export const Finished10 = ({ kit, size }) => <Finish specs={V10} kit={kit} size={size} />;

export default Finished10;
