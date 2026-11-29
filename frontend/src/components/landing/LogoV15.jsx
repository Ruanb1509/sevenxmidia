import React from "react";
import { KITS } from "./kits";
import { H, W, n, ln, T, HV, SW, XW, BW, heavyS } from "./LogoV5";
import { Finish11, longShadow } from "./LogoV11";

/**
 * Leva 15 do catálogo: a VERSÃO 1 (S pesado + X almofada com sombra longa, em preto
 * e branco) com ELEMENTOS DA FONTE DO SITE. A fonte do site (Doto) é feita de
 * quadradinhos numa grade; aqui eles entram no logo de três jeitos:
 *
 *   1  as letras ficam como são e a sombra longa vira quadradinhos da fonte
 *   2  o mesmo, mais o ponto final da marca do site (SX.)
 *   3  o logo inteiro escrito com os quadradinhos: letras e sombra
 *
 * Tudo em preto e branco (o padrão do dono): a cor do texto e um cinza. Os quadradinhos
 * são calculados na grade (não são um padrão recortado), então nenhum sai cortado.
 * A versão de site (?site=1) é chapada e simplificada para tamanho pequeno.
 */
export const V15_CONFIGS = [["Q", "A versão 1 com elementos da fonte do site (os quadradinhos) · em preto e branco"]];

// ── a versão 1: S pesado + X almofada, no mesmo lugar ──
const SL = (XW - BW) / H; // inclinação do corte nas pontas do S
const R = HV.r; // raio dos dois meios-anéis do S
const HT = 10.9; // espessura das pílulas do X almofada
const HA = 6.6;
const HR = HA + HT / 2;
const XC = SW + 2.6 + 14; // centro do X
const hotX = (cx) => (
  <g fill="none" stroke={W} strokeWidth={HT} strokeLinecap="round">
    <path d={ln([cx - HA, 14 - HA, cx + HA, 14 + HA])} />
    <path d={ln([cx + HA, 14 - HA, cx - HA, 14 + HA])} />
  </g>
);
// o ponto final da marca do site (SX.), como um quadradinho maior da fonte
const DOT = 4.6;
const DOT_X = XC + HR + 1.7;
const dotEl = <rect x={n(DOT_X)} y={n(H - DOT)} width={DOT} height={DOT} rx="1.05" fill={W} />;
const letters = (withDot) => (
  <>
    {heavyS()}
    {hotX(XC)}
    {withDot && dotEl}
  </>
);

// ── as formas em conta: um ponto (x, y) está dentro da letra? g = folga em volta ──
const segD = (px, py, ax, ay, bx, by) => {
  const dx = bx - ax;
  const dy = by - ay;
  const t = Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy)));
  return Math.hypot(px - ax - t * dx, py - ay - t * dy);
};
const inS = (x, y, g = 0) => {
  const hw = T / 2 + g;
  const c1 = T / 2 + R; // x do centro dos meios-anéis e y do centro do de cima
  const c2 = H - T / 2 - R; // y do centro do de baixo
  // as pontas são cortadas na inclinação das barras do X
  if (y < T + g && x > SW - SL * y + g) return false;
  if (y > H - T - g && x < SL * (H - y) - g) return false;
  if (Math.abs(y - T / 2) <= hw && x >= c1 && x <= SW + g) return true; // barra de cima
  if (Math.abs(y - (H - T / 2)) <= hw && x <= c1 && x >= -g) return true; // barra de baixo
  if (x <= c1 && Math.abs(Math.hypot(x - c1, y - c1) - R) <= hw) return true; // meio-anel da esquerda
  if (x >= c1 && Math.abs(Math.hypot(x - c1, y - c2) - R) <= hw) return true; // meio-anel da direita
  return false;
};
const inX = (x, y, cx, g = 0) => Math.min(segD(x, y, cx - HA, 14 - HA, cx + HA, 14 + HA), segD(x, y, cx + HA, 14 - HA, cx - HA, 14 + HA)) <= HT / 2 + g;
const inDot = (x, y, g = 0) => x >= DOT_X - g && x <= DOT_X + DOT + g && y >= H - DOT - g && y <= H + g;

// ── os quadradinhos da fonte ──
const P = 2; // passo da grade
const SQ = 1.56; // lado do quadradinho (o resto é o vão entre eles)
const sq = (x, y, f = 1) => {
  const s = SQ * f;
  return <rect key={`${x}_${y}`} x={n(x - s / 2)} y={n(y - s / 2)} width={n(s)} height={n(s)} rx={n(0.3 * f)} fill={W} />;
};
// quadradinhos encostados, sem vão (versão de site)
const block = (x, y) => <rect key={`${x}_${y}`} x={n(x - P / 2 - 0.15)} y={n(y - P / 2 - 0.15)} width={P + 0.3} height={P + 0.3} fill={W} />;

const GREY = 0.5; // a segunda tinta: a cor do texto, mais fraca
const GREY_SITE = 0.44;
const flat = (el, o) => ({ fg: true, flat: true, relief: "none", o, el });
// versão de site: tudo chapado; o que era a tinta de cor vira o cinza
const mono = (d) => ({ ...d, layers: d.layers.map((ly) => flat(ly.el, ly.fg ? undefined : GREY_SITE)) });

const LONG = 7.2;
/** O ponto está dentro das letras da versão 1 (com ou sem o ponto final)? g = folga em volta. */
const lettersInside = (withDot) => (x, y, g) => inS(x, y, g) || inX(x, y, XC, g) || (withDot && inDot(x, y, g));
/**
 * Os quadradinhos da sombra longa: os pontos da grade que a letra alcança quando é arrastada
 * na diagonal, fora da letra e da folga em volta dela. Cada um sai como [x, y, tamanho de 0 a 1]:
 * cheio perto da letra (até full) e encolhendo até min no fim (long). Não sobra quadradinho solto.
 */
const shadowCells = (inside, right, { pitch = P, long = LONG, gap = 0.95, full = 2.6, min = 0.36 } = {}) => {
  const all = [];
  for (let y = pitch; y <= H + long; y += pitch) {
    for (let x = pitch; x <= right + long; x += pitch) {
      if (inside(x, y, gap)) continue; // dentro da letra, ou na folga em volta dela
      let k = null;
      for (let q = 0.2; q <= long + 1e-6 && k === null; q += 0.2) if (inside(x - q, y - q, 0)) k = q;
      if (k !== null) all.push([x, y, k <= full ? 1 : Math.max(min, 1 - (1 - min) * ((k - full) / (long - full)))]);
    }
  }
  const key = (x, y) => `${Math.round(x * 100)}_${Math.round(y * 100)}`;
  const has = new Set(all.map(([x, y]) => key(x, y)));
  return all.filter(([x, y]) => [[pitch, 0], [-pitch, 0], [0, pitch], [0, -pitch]].some(([dx, dy]) => has.has(key(x + dx, y + dy))));
};

/** Letras como são + sombra longa em quadradinhos da fonte, que encolhem ao se afastar da letra. */
const squareShadow = (withDot) => {
  const right = withDot ? DOT_X + DOT : XC + HR;
  const cells = shadowCells(lettersInside(withDot), right);
  const w = Math.max(right, ...cells.map(([x, , f]) => x + (SQ * f) / 2)) + 0.1;
  const h = Math.max(H, ...cells.map(([, y, f]) => y + (SQ * f) / 2)) + 0.1;
  const site = longShadow(() => ({ el: letters(withDot), w: right }), { c: ["#ffffff"], mode: "solid", len: 5.5 });
  return (a) =>
    a.site
      ? mono(site(a))
      : {
          w,
          h,
          layers: [
            { fg: true, tone: true, o: GREY, relief: "mild", grain: 0.08, el: cells.map(([x, y, f]) => sq(x, y, f)) },
            { fg: true, relief: "polish", grain: 0.08, el: letters(withDot) },
          ],
        };
};

/** O logo inteiro na grade da fonte: cada quadradinho aceso é um ponto da letra; a sombra são as letras deslocadas na diagonal. */
const allSquares = () => {
  const XP = 34; // o X centrado num ponto da grade, para ficar simétrico
  const key = (x, y) => `${x}_${y}`;
  const on = new Map();
  for (let y = P; y < H; y += P) for (let x = P; x <= XP + HR; x += P) if (inS(x, y) || inX(x, y, XP)) on.set(key(x, y), [x, y]);
  // sem ponta de um quadradinho só (as pontas redondas do X deixavam um sobrando em cada braço)
  [...on.values()].forEach(([x, y]) => {
    const near = [[P, 0], [-P, 0], [0, P], [0, -P]].filter(([dx, dy]) => on.has(key(x + dx, y + dy))).length;
    if (near < 2) on.delete(key(x, y));
  });
  const shade = new Map();
  [1, 2, 3].forEach((m) => {
    on.forEach(([x, y]) => {
      const k = key(x + m * P, y + m * P);
      if (!on.has(k) && !shade.has(k)) shade.set(k, [x + m * P, y + m * P, [1, 0.78, 0.5][m - 1]]);
    });
  });
  const L = [...on.values()];
  const S = [...shade.values()];
  const w = Math.max(...S.map(([x]) => x)) + P / 2 + 0.1;
  const h = Math.max(...S.map(([, y]) => y)) + P / 2 + 0.1;
  return (a) =>
    a.site
      ? { w, h, layers: [flat(S.map(([x, y]) => block(x, y)), GREY_SITE), flat(L.map(([x, y]) => block(x, y)))] }
      : {
          w,
          h,
          layers: [
            { fg: true, tone: true, o: GREY, relief: "mild", grain: 0.08, el: S.map(([x, y, f]) => sq(x, y, f)) },
            { fg: true, relief: "mild", grain: 0.08, el: L.map(([x, y]) => sq(x, y)) },
          ],
        };
};

export const V15 = [
  {
    name: "Sombra em quadradinhos",
    idea: "As letras da versão 1 ficam como são. A sombra longa passa a ser feita com os quadradinhos da fonte do site, que encolhem até sumir.",
    draw: squareShadow(false),
  },
  {
    name: "Sombra em quadradinhos + ponto",
    idea: "O mesmo, e o logo ganha o ponto final da marca do site (o SX.), como um quadradinho maior da fonte.",
    draw: squareShadow(true),
  },
  {
    name: "Tudo em quadradinhos",
    idea: "O logo inteiro escrito na grade da fonte: as letras em quadradinhos na cor do texto e a sombra em quadradinhos cinza.",
    draw: allSquares(),
  },
].map((s) => ({ cfg: "Q", ...s }));

/** Itens da leva 15. */
export const V15_ITEMS = V15.map((_, i) => ({ id: i + 1 }));

/** Com estes logos o site fica como é: preto e branco, sem cor nenhuma (o tema do kit 7). */
export const v15Source = () => KITS[6];

/** O logo da leva 15. */
export const Finished15 = ({ kit, size, ...rest }) => <Finish11 specs={V15} kit={kit} size={size} {...rest} />;

// peças reaproveitadas pela leva 16 (o logo final)
export { letters, lettersInside, shadowCells, XC, HR };

export default Finished15;
