import React from "react";
import { H, W, n, ln } from "./LogoV5";
import { Finish11 } from "./LogoV11";
import { shadowCells } from "./LogoV15";
import SPEC from "./logo17.json";

/**
 * Leva 17 do catálogo: O LOGO A 100%.
 * É o logo da leva 16 (a versão do pódio com os pontinhos da fonte em vermelho) com o
 * que faltava para ficar pronto, segundo a conferência que se faz antes de entregar um
 * logo (ver a seção "O que faltava" no mediakit):
 *
 *   - as duas letras ficam com a mesma altura (o X tinha 86% da altura do S e flutuava no meio)
 *   - o peso das duas se aproxima, sem o X deixar de ser a almofada gorda: o traço do X era
 *     76% mais grosso que o do S, passa a ser 46% (o S engrossa, o X afina)
 *   - um ângulo só: as pontas do S são cortadas a 45°, o ângulo dos braços do X e da sombra
 *   - o vão entre as letras fecha, do tamanho das aberturas do próprio S
 *   - a espessura do S é o dobro da abertura dele (7 e 3,5), o que cai em pixels inteiros no
 *     ícone de guia (2 pixels de traço, 1 de abertura, 8 de altura)
 *   - o S vira um contorno único (vetor), sem recortes por cima
 *   - a grade dos pontinhos é a mesma, recalculada para as letras novas, sem pontinhos soltos
 *
 * As medidas ficam em logo17.json, que também alimenta os arquivos em vetor (SVG),
 * a versão de uma cor e o ícone de guia desenhado no pixel (ver scratchpad/logo17.py).
 */
export const V17_CONFIGS = [["F", "O logo a 100%: as mesmas letras e os mesmos pontinhos, com os ajustes que faltavam"]];

export const RED = SPEC.red;

/**
 * A geometria das letras a partir das medidas: tS = espessura do S, sl = inclinação do corte das
 * pontas do S (1 = 45°), HT = espessura do X, XH = altura do X, gap = vão entre as letras.
 * Também é usada no desenho de conferência do mediakit (antes × depois).
 */
export const shape = ({ tS, sl, HT, XH, gap }) => {
  const r = (H - tS) / 4;
  const c1 = tS / 2 + r; // x do centro dos dois meios-anéis
  const cy1 = tS / 2 + r;
  const cy2 = H - tS / 2 - r;
  const Ro = r + tS / 2;
  const Ri = r - tS / 2;
  const SWt = 2 * r + tS; // largura do S
  const HA = (XH - HT) / 2;
  const XC = SWt + gap + XH / 2;
  const right = XC + XH / 2;
  const oy = Math.max(0, (XH - H) / 2); // só vale se o X for mais alto que o S (hoje os dois têm a mesma altura)

  // o S num contorno só: barra de cima, meio-anel da esquerda, meio-anel da direita, barra de baixo
  const sPath = [
    `M${n(SWt)} 0`,
    `L${n(c1)} 0`,
    `A${n(Ro)} ${n(Ro)} 0 0 0 ${n(c1 - Ro)} ${n(cy1)}`,
    `A${n(Ro)} ${n(Ro)} 0 0 0 ${n(c1)} ${n(cy1 + Ro)}`,
    `A${n(Ri)} ${n(Ri)} 0 0 1 ${n(c1 + Ri)} ${n(cy2)}`,
    `A${n(Ri)} ${n(Ri)} 0 0 1 ${n(c1)} ${n(cy2 + Ri)}`,
    `L${n(sl * tS)} ${n(H - tS)}`,
    `L0 ${H}`,
    `L${n(c1)} ${H}`,
    `A${n(Ro)} ${n(Ro)} 0 0 0 ${n(c1 + Ro)} ${n(cy2)}`,
    `A${n(Ro)} ${n(Ro)} 0 0 0 ${n(c1)} ${n(cy2 - Ro)}`,
    `A${n(Ri)} ${n(Ri)} 0 0 1 ${n(c1 - Ri)} ${n(cy1)}`,
    `A${n(Ri)} ${n(Ri)} 0 0 1 ${n(c1)} ${n(cy1 - Ri)}`,
    `L${n(SWt - sl * tS)} ${n(tS)}`,
    "Z",
  ].join("");
  const xLines = [
    [XC - HA, 14 - HA, XC + HA, 14 + HA],
    [XC + HA, 14 - HA, XC - HA, 14 + HA],
  ];
  return { tS, sl, HT, XH, gap, r, c1, cy1, cy2, SWt, HA, XC, right, oy, sPath, xLines };
};

/** Monta o logo a partir das medidas (as das letras, mais as da grade dos pontinhos). */
export const build = (spec) => {
  const { pitch, side, long, sitePitch, siteSide, siteLong } = spec;
  const { tS, sl, HT, r, c1, cy1, cy2, SWt, right, oy, sPath, xLines } = shape(spec);
  const lettersEl = (
    <g transform={`translate(0 ${n(oy)})`}>
      <path d={sPath} fill={W} />
      <g fill="none" stroke={W} strokeWidth={HT} strokeLinecap="round">
        {xLines.map((l, i) => (
          <path key={i} d={ln(l)} />
        ))}
      </g>
    </g>
  );

  // as formas em conta, para a grade dos pontinhos: o ponto (x, y) está dentro da letra? g = folga
  const segD = (px, py, [ax, ay, bx, by]) => {
    const dx = bx - ax;
    const dy = by - ay;
    const t = Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy)));
    return Math.hypot(px - ax - t * dx, py - ay - t * dy);
  };
  const inS = (x, y, g = 0) => {
    const hw = tS / 2 + g;
    if (y < tS + g && x > SWt - sl * y + g) return false; // ponta de cima, cortada
    if (y > H - tS - g && x < sl * (H - y) - g) return false; // ponta de baixo, cortada
    if (Math.abs(y - tS / 2) <= hw && x >= c1 && x <= SWt + g) return true;
    if (Math.abs(y - (H - tS / 2)) <= hw && x <= c1 && x >= -g) return true;
    if (x <= c1 && Math.abs(Math.hypot(x - c1, y - cy1) - r) <= hw) return true;
    if (x >= c1 && Math.abs(Math.hypot(x - c1, y - cy2) - r) <= hw) return true;
    return false;
  };
  const inX = (x, y, g = 0) => Math.min(segD(x, y, xLines[0]), segD(x, y, xLines[1])) <= HT / 2 + g;
  const inside = (x, y, g) => inS(x, y, g) || inX(x, y, g);

  const dots = (cells, s0) => (
    <g transform={`translate(0 ${n(oy)})`}>
      {cells.map(([x, y, f]) => {
        const s = s0 * f;
        return <rect key={`${x}_${y}`} x={n(x - s / 2)} y={n(y - s / 2)} width={n(s)} height={n(s)} rx={n(s * 0.19)} fill={W} />;
      })}
    </g>
  );
  const boxOf = (cells, s0) => [
    Math.max(right, ...cells.map(([x, , f]) => x + (s0 * f) / 2)) + 0.1,
    Math.max(H + oy, ...cells.map(([, y, f]) => y + (s0 * f) / 2)) + oy + 0.1,
  ];
  // grupinhos de um ou dois pontinhos isolados saem (sobravam dois na abertura do S)
  const prune = (cells, p) => {
    const key = (x, y) => `${Math.round(x * 100)}_${Math.round(y * 100)}`;
    const left = new Map(cells.map((c) => [key(c[0], c[1]), c]));
    const out = [];
    while (left.size) {
      const [k0, c0] = left.entries().next().value;
      left.delete(k0);
      const group = [c0];
      for (let i = 0; i < group.length; i += 1) {
        const [x, y] = group[i];
        [[p, 0], [-p, 0], [0, p], [0, -p]].forEach(([dx, dy]) => {
          const k = key(x + dx, y + dy);
          if (left.has(k)) {
            group.push(left.get(k));
            left.delete(k);
          }
        });
      }
      if (group.length >= 3) out.push(...group);
    }
    return out;
  };
  const full = prune(shadowCells(inside, right, { pitch, long, gap: side / 2 + 0.17 }), pitch);
  const small = prune(shadowCells(inside, right, { pitch: sitePitch, long: siteLong, gap: siteSide / 2 + 0.38, full: sitePitch + 0.2, min: 0.62 }), sitePitch);
  const [w, h] = boxOf(full, side);
  const [ws, hs] = boxOf(small, siteSide);

  return (a) =>
    a.site
      ? {
          w: ws,
          h: hs,
          layers: [
            { c: RED, v: [0, 0, ws, hs], flat: true, relief: "none", el: dots(small, siteSide) },
            { fg: true, flat: true, relief: "none", el: lettersEl },
          ],
        }
      : {
          w,
          h,
          layers: [
            { c: RED, v: [0, 0, w, h], relief: "mild", grain: 0.08, el: dots(full, side) },
            { fg: true, relief: "polish", grain: 0.08, el: lettersEl },
          ],
        };
};

// ?cand=1 mostra candidatos lado a lado (para escolher as medidas); o logo é o primeiro
const base = SPEC.logo;
const CANDS = new URLSearchParams(window.location.search).get("cand") === "1" ? SPEC.candidates || [] : [];

export const V17 = [
  {
    cfg: "F",
    name: "SX a 100%",
    idea: "O logo com o que faltava: as duas letras na mesma altura, com o peso mais próximo e um ângulo só (45°), e os pontinhos vermelhos recalculados para elas.",
    draw: build(base),
  },
  ...CANDS.map((c, i) => ({ cfg: "F", name: `candidato ${i + 1}`, idea: JSON.stringify(c), draw: build({ ...base, ...c }) })),
];

/** Itens da leva 17. */
export const V17_ITEMS = V17.map((_, i) => ({ id: i + 1 }));

/** Com este logo o site fica no visual padrão aprovado: preto e branco, com o vermelho só nos detalhes. */
export const v17Source = () => ({ theme: {} });

/** O logo a 100%. */
export const Finished17 = ({ kit, size, ...rest }) => <Finish11 specs={V17} kit={kit} size={size} {...rest} />;

export default Finished17;
