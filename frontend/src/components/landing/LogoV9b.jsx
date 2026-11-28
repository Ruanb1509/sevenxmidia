import React from "react";
import { KITS } from "./kits";
import { H, W, K, n, pts, sD, T, HV, SW, TW, heavyS, heavyX } from "./LogoV5";
import { V7, heavy, sil5, X_UNION, within, solid } from "./LogoV7";
import { Finish } from "./LogoV8";
import { V9 } from "./LogoV9";

/**
 * Leva 9.5 do catálogo (a antiga leva 10): a UNIÃO das texturizadas (leva 8) com a leva 9.
 * Não é um para um: cada logo junta um desenho de uma leva com um da outra,
 * de cinco jeitos, e só entra o par que encaixa.
 *
 *   T  textura de um na forma do outro
 *   D  duas texturas: uma faz o S, outra faz o X
 *   U  textura por baixo: o preenchimento texturizado deslocado atrás de um contorno
 *   O  textura por cima: na cor do texto, sobre a letra em degradê
 *   X  troca de letras: o S de um logo com o X de outro
 *
 * Os desenhos são referenciados como [leva, número]: [8, n] = leva 8 (V7), [9, n] = leva 9 (V9).
 * src = kit de origem das cores.
 */
export const V9B_CONFIGS = [
  ["T", "Textura de um na forma do outro"],
  ["D", "Duas texturas · uma faz o S, a outra faz o X"],
  ["U", "Textura por baixo · o preenchimento texturizado deslocado atrás do contorno"],
  ["O", "Textura por cima · na cor do texto, sobre as letras em degradê"],
  ["X", "Troca de letras · o S de um logo com o X de outro"],
];

const ref = ([lev, i]) => (lev === 8 ? V7[i - 1] : V9[i - 1]);

/** Silhueta e padrão de um desenho feito com within() (silhueta recortando um padrão). */
const parts = (r, id) => {
  const d = ref(r).draw({ id: `${id}p${r[0]}${r[1]}` });
  const kids = React.Children.toArray(d.el.props.children);
  return { w: d.w, h: d.h, sil: kids[0].props.children, pat: kids[1].props.children };
};

// formas (silhuetas) disponíveis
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

// T: padrão de um desenho dentro de outra forma
const transfer = (form, pat) => ({ id }) => {
  const s = SIL[form](id);
  return { w: s.w, h: H, el: within(id, s.el, parts(pat, id).pat, s.w, H) };
};

// D: um padrão no S, outro no X
const dual = (a, b) => ({ id }) => ({
  w: TW,
  h: H,
  el: (
    <>
      {within(id, heavyS(), parts(a, id).pat, TW, H, "s")}
      {within(id, heavyX(), parts(b, id).pat, TW, H, "t")}
    </>
  ),
});

// U: contorno na cor do texto por cima; atrás, o preenchimento texturizado deslocado
const OCTA = (e) => `M${n(17.1 + e)} 3.1H6.6L3.1 6.6V10.5L6.6 14H10.5L14 17.5V21.4L10.5 24.9H${n(-e)}`;
const under = (kind, pat) => ({ id }) => {
  const o = 2.5;
  const a = 0.75;
  const sPath = (e) => (kind === "octa" ? OCTA(e) : sD(T / 2, SW - T / 2, T / 2, 14, H - T / 2, HV.r, T / 2 + e, T / 2 + e));
  const join = kind === "octa" ? "miter" : "round";
  const fillSil = (
    <>
      <path d={sPath(0)} fill="none" stroke={W} strokeWidth={T} strokeLinejoin={join} />
      <polygon points={pts(X_UNION)} fill={W} />
    </>
  );
  const w = TW + o + 2 * a;
  const h = H + o + 2 * a;
  return {
    w,
    h,
    el: (
      <g transform={`translate(${a + o} ${a + o})`}>{within(id, fillSil, parts(pat, id).pat, TW, H)}</g>
    ),
    el2: (
      <g transform={`translate(${a} ${a})`} fill="none" strokeLinejoin={join}>
        <path d={sPath(a)} stroke={W} strokeWidth={T + 2 * a} />
        <path d={sPath(-a)} stroke={K} strokeWidth={T - 2 * a} />
        <polygon points={pts(X_UNION)} stroke={W} strokeWidth={2 * a} />
      </g>
    ),
    gbox: [a + o, a + o, w, h],
  };
};

// O: padrão na cor do texto por cima; por baixo, a letra em degradê (cheia ou com um preenchimento)
const over = (form, base, top) => ({ id }) => {
  const s1 = SIL[form](`${id}a`);
  const s2 = SIL[form](`${id}b`);
  const basePat = base ? parts(base, `${id}a`).pat : solid(s1.w, -4, H + 4);
  return {
    w: s1.w,
    h: H,
    el: within(id, s1.el, basePat, s1.w, H, "s"),
    el2: within(id, s2.el, parts(top, `${id}b`).pat, s2.w, H, "t"),
  };
};

// X: o S de um desenho com o X de outro. geo = onde termina o S (sw) e começa o X (xo) em cada um
const GEO = {
  "8-11": { sw: 16.2, xo: 18.8 }, // Orbit × Arcs
  "8-12": { sw: 17.3, xo: 19.7 }, // Trio × Overlap
  "8-16": { sw: 16.4, xo: 19.2 }, // Asterisk × Stencil
  "9-13": { sw: 17.95, xo: 20.75 }, // Converge
  "9-15": { sw: 17.1, xo: 19.5 }, // Links
};
const halfOf = (r, side, id) => {
  const key = `${id}${side}${r[0]}${r[1]}`;
  const d = ref(r).draw({ id: key });
  const g = GEO[`${r[0]}-${r[1]}`];
  const mid = (g.sw + g.xo) / 2;
  const poly = side === "s" ? [[-9, -3], [mid, -3], [mid, d.h + 3], [-9, d.h + 3]] : [[mid, -3], [d.w + 9, -3], [d.w + 9, d.h + 3], [mid, d.h + 3]];
  const clip = (el, k) =>
    el ? (
      <>
        <clipPath id={`c${key}${k}`}>
          <polygon points={pts(poly)} />
        </clipPath>
        <g clipPath={`url(#c${key}${k})`}>{el}</g>
      </>
    ) : null;
  return { x0: side === "s" ? 0 : g.xo, x1: side === "s" ? g.sw : d.w, el: clip(d.el, "a"), el2: clip(d.el2, "b") };
};
const swap = (a, b) => ({ id }) => {
  const s = halfOf(a, "s", id);
  const x = halfOf(b, "x", id);
  const dx = s.x1 + 2.6 - x.x0;
  const mv = (el) => (el ? <g transform={`translate(${n(dx)} 0)`}>{el}</g> : null);
  return {
    w: s.x1 + 2.6 + x.x1 - x.x0,
    h: H,
    el: (
      <>
        {s.el}
        {mv(x.el)}
      </>
    ),
    el2:
      s.el2 || x.el2 ? (
        <>
          {s.el2}
          {mv(x.el2)}
        </>
      ) : undefined,
  };
};

const srcOf = (r) => ref(r).src;
const FORM = { heavy: "a letra pesada", pillow: "a letra gorda do Pillow", octa: "a letra chanfrada do Octa", bridge: "a ligadura (S e X numa peça)", locked: "as letras encaixadas" };
const cap = (t0) => t0[0].toUpperCase() + t0.slice(1);

// ── as combinações ──
const t = (form, pat, name) => ({ cfg: "T", src: srcOf(pat), name, idea: `A textura do ${ref(pat).name} (leva ${pat[0]}) aplicada sobre ${FORM[form]}.`, draw: transfer(form, pat) });
const d2 = (a, b, name) => ({ cfg: "D", src: srcOf(a), name, idea: `O S leva a textura do ${ref(a).name} (leva ${a[0]}) e o X leva a do ${ref(b).name} (leva ${b[0]}).`, draw: dual(a, b) });
const u = (kind, pat, name) => ({ cfg: "U", src: srcOf(pat), name, idea: `Contorno das letras na cor do texto; atrás, deslocado, o preenchimento com a textura do ${ref(pat).name} (leva ${pat[0]}).`, draw: under(kind, pat) });
const o2 = (form, base, top, name) => ({
  cfg: "O",
  src: srcOf(top),
  name,
  idea: base
    ? `Por baixo, o ${ref(base).name} (leva ${base[0]}) em degradê; por cima, na cor do texto, a textura do ${ref(top).name} (leva ${top[0]}).`
    : `${cap(FORM[form])} em degradê por baixo; por cima, na cor do texto, a textura do ${ref(top).name} (leva ${top[0]}).`,
  draw: over(form, base, top),
});
const x2 = (a, b, name) => ({ cfg: "X", src: srcOf(a), name, idea: `O S do ${ref(a).name} (leva ${a[0]}) com o X do ${ref(b).name} (leva ${b[0]}).`, draw: swap(a, b) });

export const V9B = [
  // ═════ T: textura de um na forma do outro ═════
  t("bridge", [8, 1], "Orbit × Bridge"),
  t("locked", [8, 1], "Orbit × Interlocked"),
  t("locked", [8, 2], "Trio × Interlocked"),
  t("bridge", [8, 5], "Slide × Bridge"),
  t("bridge", [8, 7], "Dots × Bridge"),
  t("locked", [8, 9], "Route × Interlocked"),
  t("bridge", [8, 6], "Asterisk × Bridge"),
  t("octa", [8, 9], "Route × Octa"),
  t("pillow", [9, 20], "Petals × Pillow"),
  t("pillow", [9, 25], "Perforated × Pillow"),
  t("pillow", [9, 16], "Ribbon × Pillow"),
  t("pillow", [9, 4], "Sunburst × Pillow"),
  t("pillow", [9, 10], "Quadrants × Pillow"),
  t("pillow", [9, 5], "Wedges × Pillow"),

  // ═════ D: duas texturas ═════
  d2([8, 7], [9, 6], "Dots + Quincunx"),
  d2([8, 1], [9, 4], "Orbit + Sunburst"),
  d2([8, 2], [9, 20], "Trio + Petals"),
  d2([8, 5], [9, 5], "Slide + Wedges"),
  d2([8, 3], [9, 17], "Pillow + Halftone"),
  d2([8, 6], [9, 11], "Asterisk + Heptagon"),
  d2([8, 8], [9, 1], "Streaks + Fork"),
  d2([8, 9], [9, 2], "Route + Weave"),
  d2([9, 17], [8, 7], "Halftone + Dots"),
  d2([9, 12], [8, 1], "Rise + Orbit"),
  d2([9, 25], [8, 2], "Perforated + Trio"),
  d2([9, 16], [8, 5], "Ribbon + Slide"),

  // ═════ U: textura por baixo ═════
  u("heavy", [9, 17], "Halftone por baixo"),
  u("heavy", [8, 1], "Orbit por baixo"),
  u("octa", [8, 6], "Asterisk por baixo"),
  u("heavy", [8, 7], "Dots por baixo"),
  u("octa", [9, 5], "Wedges por baixo"),
  u("heavy", [9, 4], "Sunburst por baixo"),

  // ═════ O: textura por cima ═════
  o2("heavy", null, [8, 1], "Orbit por cima"),
  o2("heavy", null, [8, 2], "Trio por cima"),
  o2("heavy", [9, 16], [8, 7], "Dots sobre Ribbon"),
  o2("heavy", [9, 19], [8, 6], "Asterisk sobre Steps"),
  o2("heavy", null, [8, 9], "Route por cima"),
  o2("heavy", [9, 8], [8, 5], "Slide sobre Cut"),
  o2("pillow", null, [8, 3], "Pillow por cima"),
  o2("bridge", null, [8, 5], "Slide sobre Bridge"),

  // ═════ X: troca de letras ═════
  x2([8, 11], [9, 13], "S Orbit + X Converge"),
  x2([8, 16], [9, 13], "S Stencil + X Converge"),
  x2([9, 15], [8, 16], "S Links + X Asterisk"),
  x2([9, 13], [8, 11], "S Converge + X Arcs"),
  x2([9, 13], [8, 16], "S Converge + X Asterisk"),
  x2([9, 15], [8, 11], "S Links + X Arcs"),
  x2([8, 11], [9, 15], "S Orbit + X Links"),
  x2([8, 12], [9, 15], "S Trio + X Links"),
];

/** Itens da leva 9.5 (ela tem mais de 30 logos, então não usa a lista de kits). */
export const V9B_ITEMS = V9B.map((_, i) => ({ id: i + 1 }));

/** Kit de origem de um logo da leva 9.5 (cores do logo e paleta da home). */
export const v9bSource = (kit) => KITS[V9B[kit.id - 1].src - 1];

/** O logo da leva 9.5, já com o acabamento da leva 8. */
export const Finished9b = ({ kit, size }) => <Finish specs={V9B} kit={kit} size={size} />;

export default Finished9b;
