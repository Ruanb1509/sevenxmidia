import React from "react";
import { KITS } from "./kits";
import { TONES } from "./LogoV4";
import { H, W, K, n, pts, SW, XO, XW, BW, TW, heavyS, heavyX } from "./LogoV5";
import { V7, heavy, sil5, X_UNION, within, solid, rowsOf, dot, diamond } from "./LogoV7";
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
  ["Z", "Do 49 em diante · Halftone por baixo, nas cores da Halftone: contorno na cor do texto, retícula bordô deslocada atrás"],
  ["ZX", "Halftone por baixo com o símbolo no lugar de uma letra · a mesma retícula atravessa letra e símbolo"],
  ["ZU", "O símbolo em retícula por baixo das letras lisas"],
  ["ZL", "Sombra longa em retícula · letras lisas na cor do texto, e a retícula bordô escorrendo por baixo, para a direita"],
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

// ════════════════════════════════════════════════════════════════════
// Do 49 em diante: cores padronizadas (as da Halftone: bordô → rosa, kit 25,
// mais a cor do texto) e mesclas adaptadas para virar uma peça só.
// As 48 primeiras não foram alteradas.
// ════════════════════════════════════════════════════════════════════
const INK = 25; // kit das cores da Halftone

// retículas de losangos (a assinatura da Halftone), para qualquer largura
const HD = [3.6, 3.6, 3.6, 2.95, 2.5, 2.15, 1.9, 1.7];
const dia = (w, size) => {
  const p = 3.5;
  const out = [];
  for (let j = 0; j < 9; j += 1) {
    for (let i = -1; i < Math.ceil(w / p) + 2; i += 1) {
      const cx = (j % 2 ? p / 2 : 0) + i * p + p / 2;
      const cy = j * p + p / 2;
      const d = size(cx, cy, j);
      if (d > 0) out.push(diamond(cx, cy, d, `${i}_${j}`));
    }
  }
  return out;
};
const PAT = {
  down: (w) => dia(w, (x, y, j) => HD[j] || 0),
  up: (w) => dia(w, (x, y, j) => HD[7 - j] || 0),
  belt: (w) => dia(w, (x, y, j) => [3.6, 3.6, 2.7, 1.9, 1.9, 2.7, 3.6, 3.6][j] || 0),
  side: (w) => dia(w, (x) => { const d = Math.abs(x - w / 2); return d < 7 ? 3.6 : Math.max(1.5, 3.6 - ((d - 7) / (w / 2 - 7)) * 2.1); }),
  lace: (w) => (
    <>
      {solid(w, -4, H + 4)}
      {[0, 0, 0.55, 0.85, 1.15, 1.42, 1.66, 1.9].flatMap((d, j) =>
        d
          ? Array.from({ length: Math.ceil(w / 3.5) + 3 }, (_, i) => {
              const cx = (j % 2 ? 1.75 : 0) + (i - 1) * 3.5 + 1.75;
              const cy = j * 3.5 + 1.75;
              return <polygon key={`${i}_${j}`} points={pts([[cx, cy - d], [cx + d, cy], [cx, cy + d], [cx - d, cy]])} fill={K} />;
            })
          : []
      )}
    </>
  ),
  dots: (w) => {
    const r = [2.0, 1.72, 1.48, 1.27, 1.08, 0.92];
    return (
      <>
        {solid(w, -4, 9.4)}
        {rowsOf({ w, ys: r.map((_, j) => 11.3 + j * 2.944), dx: 3.4, cell: (x, y, j, k) => dot(x, y, r[j], k) })}
      </>
    );
  },
  lines: (w) => {
    const gaps = [0.75, 0.95, 1.2, 1.4, 1.65, 1.9];
    const bands = [2.4, 2.0, 1.65, 1.3, 1.0, 0.75];
    let y = 8.6;
    return (
      <>
        {solid(w, -4, 8.6)}
        {bands.map((b, k) => {
          y += gaps[k];
          const el = <rect key={k} x="-4" y={n(y)} width={n(w + 8)} height={b} fill={W} />;
          y += b;
          return el;
        })}
      </>
    );
  },
  // os anéis do Orbit halftone (leva 8), que vêm prontos para a largura das letras pesadas
  rings: (w, id) => {
    const d = V7[0].draw({ id: `${id}r` });
    return (
      <>
        {React.Children.toArray(d.el.props.children)[1].props.children}
        <rect x="-4" y="25.9" width={n(w + 8)} height="12" fill={K} />
      </>
    );
  },
};

// formas para o contorno + retícula por baixo
const withSymX = (sym) => () => ({
  el: (
    <>
      {heavyS()}
      {symEl(sym, SW + 2.6, 0, H)}
    </>
  ),
  w: SW + 2.6 + H,
});
const withSymS = (sym) => () => ({
  el: (
    <>
      {symEl(sym, 0, 0, H)}
      {heavyX(H + 2.6, XW, BW)}
    </>
  ),
  w: H + 2.6 + XW,
});

// filtros: contorno suave de uma forma qualquer, e folga em volta dela
const edge = (key, w, h, kind) => (
  <filter id={key} filterUnits="userSpaceOnUse" x="-4" y="-4" width={n(w + 8)} height={n(h + 8)} colorInterpolationFilters="sRGB">
    <feColorMatrix type="luminanceToAlpha" result="l" />
    <feComponentTransfer in="l" result="t">
      <feFuncA type="linear" slope="6" intercept="-0.6" />
    </feComponentTransfer>
    <feGaussianBlur in="t" stdDeviation={kind === "ring" ? 0.85 : 1.05} result="b" />
    <feComponentTransfer in="b" result="d">
      <feFuncA type="linear" slope="9" intercept="-1.3" />
    </feComponentTransfer>
    {kind === "ring" ? (
      <>
        <feComponentTransfer in="b" result="e">
          <feFuncA type="linear" slope="9" intercept="-6.7" />
        </feComponentTransfer>
        <feComposite in="d" in2="e" operator="out" result="o" />
        <feFlood floodColor="#fff" result="f" />
        <feComposite in="f" in2="o" operator="in" />
      </>
    ) : (
      <feColorMatrix in="d" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" />
    )}
  </filter>
);

// Z: contorno na cor do texto por cima; atrás, deslocada, a forma preenchida com a retícula bordô
const zUnder = (silFn, pat) => ({ id }) => {
  const o = 2.5;
  const a = 0.8;
  const s1 = silFn(`${id}a`);
  const s2 = silFn(`${id}b`);
  const w = s1.w + o + 2 * a;
  const h = H + o + 2 * a;
  return {
    w,
    h,
    layers: [
      { src: INK, gbox: [a + o, a + o, w, h], el: <g transform={`translate(${a + o} ${a + o})`}>{within(id, s1.el, PAT[pat](s1.w, id), s1.w, H)}</g> },
      {
        fg: true,
        el: (
          <g transform={`translate(${a} ${a})`}>
            {edge(`e${id}`, s1.w, H, "ring")}
            <g filter={`url(#e${id})`}>{s2.el}</g>
          </g>
        ),
      },
    ],
  };
};

// ZU: letras lisas na cor do texto; por baixo, o símbolo grande preenchido com a retícula bordô
const zBehind = (sym, silFn, U = 42) => ({ id }) => {
  const L1 = silFn(`${id}a`);
  const L2 = silFn(`${id}b`);
  const w = Math.max(L1.w, U);
  const h = Math.max(H, U);
  const at = `translate(${n((w - L1.w) / 2)} ${n((h - H) / 2)})`;
  const sx = (w - U) / 2;
  const sy = (h - U) / 2;
  const fill = dia(w, (x, y) => { const t = (y - sy) / U; return t < 0.34 ? 3.6 : Math.max(1.5, 3.6 - ((t - 0.34) / 0.66) * 2.2); });
  const rows = [];
  // a retícula precisa cobrir a altura do símbolo (mais alta que as letras)
  for (let j = 9; j < Math.ceil(h / 3.5) + 1; j += 1) {
    for (let i = -1; i < Math.ceil(w / 3.5) + 2; i += 1) {
      const cx = (j % 2 ? 1.75 : 0) + i * 3.5 + 1.75;
      const cy = j * 3.5 + 1.75;
      const t = (cy - sy) / U;
      rows.push(diamond(cx, cy, Math.max(1.5, 3.6 - ((t - 0.34) / 0.66) * 2.2), `x${i}_${j}`));
    }
  }
  return {
    w,
    h,
    layers: [
      {
        src: INK,
        el: (
          <>
            {edge(`g${id}`, w, h, "gap")}
            {within(id, symEl(sym, sx, sy, U), [...fill, ...rows], w, h)}
            <g filter={`url(#g${id})`}>
              <g transform={at}>{L2.el}</g>
            </g>
          </>
        ),
      },
      { fg: true, el: <g transform={at}>{L1.el}</g> },
    ],
  };
};

const PNAME = { down: "retícula descendo", up: "retícula subindo", belt: "cinto de retícula", side: "retícula abrindo para os lados", lace: "renda de furos", dots: "pontos em colmeia", lines: "listras que afinam", rings: "anéis do Orbit" };
const kz = (label, silFn, pat) => ({ cfg: "Z", src: INK, name: `Por baixo · ${label}`, idea: `Contorno d${label.startsWith("letras") ? "as" : "a"} ${label} na cor do texto; atrás, deslocada, a mesma forma preenchida com ${PNAME[pat]} nas cores da Halftone.`, draw: zUnder(silFn, pat) });
const kzx = (sym, pat = "down") => ({ cfg: "ZX", src: INK, name: `Por baixo · S + ${sym}`, idea: `O símbolo ${sym} da leva 0 no lugar do X, adaptado: o mesmo contorno fecha o S e o símbolo, e a mesma ${PNAME[pat]} atravessa os dois por baixo.`, draw: zUnder(withSymX(sym), pat) });
const kzs = (sym, pat = "down") => ({ cfg: "ZX", src: INK, name: `Por baixo · ${sym} + X`, idea: `O símbolo ${sym} da leva 0 no lugar do S, adaptado: o mesmo contorno fecha o símbolo e o X, e a mesma ${PNAME[pat]} atravessa os dois por baixo.`, draw: zUnder(withSymS(sym), pat) });
const kzu = (sym, form, U) => ({ cfg: "ZU", src: INK, name: `${sym} em retícula por baixo`, idea: `Letras lisas na cor do texto (${FORM[form]}); por baixo, o símbolo ${sym} da leva 0, grande, preenchido com a retícula da Halftone.`, draw: zBehind(sym, SIL[form], U) });

// ZL: letras lisas na cor do texto; por baixo, a sombra longa das próprias letras, em retícula bordô
const LONG = 6.9;
// arrasta a forma na diagonal (63 cópias a cada 0,11), dobrando o alcance a cada etapa
const smear = (key, w, h) => (
  <filter id={key} filterUnits="userSpaceOnUse" x="-4" y="-4" width={n(w + 8)} height={n(h + 8)} colorInterpolationFilters="sRGB">
    <feColorMatrix type="luminanceToAlpha" result="s0" />
    {[0.11, 0.22, 0.44, 0.88, 1.76, 3.52].map((d, k) => (
      <React.Fragment key={k}>
        <feOffset in={`s${k}`} dx={d} dy={d} result={`o${k}`} />
        <feMerge result={`s${k + 1}`}>
          <feMergeNode in={`s${k}`} />
          <feMergeNode in={`o${k}`} />
        </feMerge>
      </React.Fragment>
    ))}
    <feFlood floodColor="#fff" result="f" />
    <feComposite in="f" in2="s6" operator="in" />
  </filter>
);
const zLong = (silFn) => ({ id }) => {
  const L1 = silFn(`${id}a`);
  const L2 = silFn(`${id}b`);
  const L3 = silFn(`${id}c`);
  const w = L1.w + LONG;
  const h = H + LONG;
  const p = 3.5;
  const fill = [];
  for (let j = 0; j < Math.ceil(h / p) + 1; j += 1) {
    for (let i = -1; i < Math.ceil(w / p) + 2; i += 1) {
      const cx = (j % 2 ? p / 2 : 0) + i * p + p / 2;
      const cy = j * p + p / 2;
      const t = cy / h;
      fill.push(diamond(cx, cy, t < 0.3 ? 3.6 : Math.max(1.35, 3.6 - ((t - 0.3) / 0.7) * 2.35), `${i}_${j}`));
    }
  }
  return {
    w,
    h,
    layers: [
      {
        src: INK,
        el: (
          <>
            {smear(`m${id}`, w, h)}
            {edge(`g${id}`, w, h, "gap")}
            {within(id, <g filter={`url(#m${id})`}>{L3.el}</g>, fill, w, h)}
            <g filter={`url(#g${id})`}>{L2.el}</g>
          </>
        ),
      },
      { fg: true, el: L1.el },
    ],
  };
};
const kl = (label, silFn) => ({ cfg: "ZL", src: INK, name: `Sombra longa · ${label}`, idea: `${label[0].toUpperCase()}${label.slice(1)} lisa${label.startsWith("letras") ? "s" : ""} na cor do texto; por baixo, a própria forma arrastada na diagonal vira uma sombra longa em retícula, nas cores da Halftone.`, draw: zLong(silFn) });
const klx = (sym) => ({ cfg: "ZL", src: INK, name: `Sombra longa · S + ${sym}`, idea: `O S e, no lugar do X, o símbolo ${sym} da leva 0, lisos na cor do texto; uma sombra longa só, em retícula nas cores da Halftone, sai dos dois.`, draw: zLong(withSymX(sym)) });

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

  // ═════ Z (49–58): Halftone por baixo, nas cores da Halftone ═════
  kz("ligadura", SIL.bridge, "down"),
  kz("letras encaixadas", SIL.locked, "down"),
  kz("letra gorda", SIL.pillow, "down"),
  kz("letra chanfrada", SIL.octa, "up"),
  kz("letra pesada, abrindo para os lados", SIL.heavy, "side"),
  kz("letra pesada, com cinto", SIL.heavy, "belt"),
  kz("letra pesada, em renda", SIL.heavy, "lace"),
  kz("letra pesada, em pontos", SIL.heavy, "dots"),
  kz("letra pesada, em listras", SIL.heavy, "lines"),
  kz("letra pesada, em anéis", SIL.heavy, "rings"),

  // ═════ ZX (59–66): Halftone por baixo com o símbolo no lugar de uma letra ═════
  kzx("Wedges"),
  kzx("Cut Square"),
  kzx("Hot Pillow"),
  kzx("Heptagon"),
  kzx("Weave"),
  kzx("Vermilion Ribbon", "belt"),
  kzx("Oxblood Diamonds", "up"),
  kzs("Aurora Slide"),

  // ═════ ZU (67–72): o símbolo em retícula por baixo das letras lisas ═════
  kzu("Oxblood Diamonds", "heavy", 46),
  kzu("Cut Square", "heavy", 42),
  kzu("Wedges", "heavy", 44),
  kzu("Amber Petals", "bridge", 42),
  kzu("Quadrants", "heavy", 42),
  kzu("Violet Trio", "locked", 44),

  // ═════ ZL (73–78): sombra longa em retícula ═════
  kl("letra pesada", SIL.heavy),
  kl("ligadura", SIL.bridge),
  kl("letras encaixadas", SIL.locked),
  kl("letra gorda", SIL.pillow),
  klx("Hot Pillow"),
  klx("Quincunx"),
];

/** Itens da leva 10 (ela tem mais de 30 logos, então não usa a lista de kits). */
export const V10_ITEMS = V10.map((_, i) => ({ id: i + 1 }));

/** Kit de origem de um logo da leva 10 (paleta da home: a das letras). */
export const v10Source = (kit) => KITS[V10[kit.id - 1].src - 1];

/** O logo da leva 10, com o acabamento da leva 8. */
export const Finished10 = ({ kit, size }) => <Finish specs={V10} kit={kit} size={size} />;

export default Finished10;
