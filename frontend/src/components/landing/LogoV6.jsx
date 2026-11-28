import React from "react";
import { KITS, SF, WIDE } from "./kits";
import { useCaps, TONES } from "./LogoV4";
import { V5, Paint, H, W, K, rad, n, pts, sD, sFor, HV, T, SW, SKEW, sCuts } from "./LogoV5";

/**
 * Leva 6 do catálogo: a leva 4 COMBINADA com a leva 5.
 *
 * Da leva 4 vêm as letras de fonte, os símbolos e a lógica de duas cores
 * (letra na cor do texto, o resto em degradê). Da leva 5 vêm as letras
 * construídas e os tratamentos (listras, corte, contorno...).
 * São cinco configurações, seis logos em cada:
 *   A  S da fonte + X construído
 *   B  S construído + X-símbolo da leva 4
 *   C  S construído em degradê + X da fonte
 *   D  construção da leva 5 em duas cores
 *   E  letras da fonte com tratamento da leva 5
 */
export const V6_CONFIGS = [
  ["A", "A · S da fonte (leva 4) + X construído (leva 5)"],
  ["B", "B · S construído (leva 5) + X-símbolo da leva 4"],
  ["C", "C · S construído em degradê (leva 5) + X da fonte (leva 4)"],
  ["D", "D · Construção da leva 5 nas duas cores da leva 4"],
  ["E", "E · Letras da fonte (leva 4) com tratamento da leva 5"],
];

// fontes (objetos fixos: a medição das letras depende da referência)
const F = {
  clash: { f: SF.clash, w: 700 },
  archivo: { f: SF.archivo, w: 900 },
  archivoWide: { f: SF.archivo, w: 900, st: WIDE },
  space: { f: SF.space, w: 700 },
  bricolage: { f: SF.bricolage, w: 800 },
  playfair: { f: SF.playfair, w: 900 },
  bagel: { f: SF.bagel, w: 400 },
  unbounded: { f: SF.unbounded, w: 800 },
  interItalic: { f: SF.interTight, w: 900, i: true },
};

const TAN = Math.tan(rad(12));

/** Metade de um desenho da leva 5: "s" (só o S) ou "x" (só o X). */
const half = (i, side, id) => {
  const d = V5[i - 1].draw(`${id}${side}${i}`);
  const c = (d.sw + d.xo) / 2;
  const top = d.ital ? c + SKEW : c;
  const bot = d.ital ? c + SKEW - d.h * TAN : c;
  const poly =
    side === "s"
      ? [[-90, 0], [top, 0], [bot, d.h], [-90, d.h]]
      : [[top, 0], [220, 0], [220, d.h], [bot, d.h]];
  const key = `h${id}${side}${i}`;
  return {
    h: d.h,
    x0: side === "s" ? 0 : d.xo,
    x1: side === "s" ? d.sw + (d.ital ? SKEW : 0) : d.w,
    el: (
      <>
        <clipPath id={key}>
          <polygon points={pts(poly)} />
        </clipPath>
        <g clipPath={`url(#${key})`}>{d.el}</g>
      </>
    ),
  };
};

/** Uma letra da fonte com altura de caixa-alta h, tinta começando em x. */
const glyph = (ch, caps, font, h, x, props = {}) => {
  const f = h / caps.X.a;
  const m = caps[ch];
  return {
    w: (m.l + m.r) * f,
    el: (
      <text
        key={ch}
        x={n(x + m.l * f)}
        y={h}
        fontFamily={font.f}
        fontWeight={font.w}
        fontStyle={font.i ? "italic" : "normal"}
        fontSize={n(f)}
        style={font.st}
        fill={W}
        {...props}
      >
        {ch}
      </text>
    ),
  };
};
/** As duas letras da fonte, lado a lado. */
const pair = (caps, font, h, track, props) => {
  const s = glyph("S", caps, font, h, 0, props);
  const x = glyph("X", caps, font, h, s.w + track, props);
  return { w: s.w + track + x.w, sw: s.w, el: [s.el, x.el] };
};

/** Um símbolo da leva 4 num quadrado de lado U com canto em (x, y). */
const sym = (name, x, y, U, box) => {
  const k = KITS.find((q) => q.name === name);
  const [b0, b1] = box || k.v4.box || [6, 42];
  const sc = U / (b1 - b0);
  return <g transform={`translate(${n(x - b0 * sc)} ${n(y - b0 * sc)}) scale(${n(sc)})`}>{k.mark(TONES)}</g>;
};

// ── receitas ──
// A: S da fonte (cor do texto) + X construído (degradê)
const fontS = (i, gap = 2.4) => ({ id, caps, font }) => {
  const x = half(i, "x", id);
  const s = glyph("S", caps, font, x.h, 0);
  const x0 = s.w + gap;
  return {
    w: x0 + x.x1 - x.x0,
    h: x.h,
    pad: 1,
    el: <g transform={`translate(${n(x0 - x.x0)} 0)`}>{x.el}</g>,
    el2: s.el,
    gbox: [x0, 0, x0 + x.x1 - x.x0, x.h],
  };
};
// B: S construído (cor do texto) + X-símbolo da leva 4 (degradê)
const withSymbol = (sEl, sw, name, box, gap = 2.6) => ({
  w: sw + gap + H,
  h: H,
  el: sym(name, sw + gap, 0, H, box),
  el2: sEl,
  gbox: [sw + gap, 0, sw + gap + H, H],
});
// C: S construído (degradê) + X da fonte (cor do texto)
const fontX = (i, gap = 2.4) => ({ id, caps, font }) => {
  const s = half(i, "s", id);
  const x = glyph("X", caps, font, s.h, s.x1 + gap);
  return { w: s.x1 + gap + x.w, h: s.h, pad: 1, el: s.el, el2: x.el, gbox: [0, 0, s.x1, s.h] };
};
// D: desenho da leva 5 em duas cores (S na cor do texto, X em degradê)
const twoTone = (i) => ({ id }) => {
  const s = half(i, "s", id);
  const x = half(i, "x", id);
  return { w: x.x1, h: s.h, el: x.el, el2: s.el, gbox: [x.x0, 0, x.x1, s.h] };
};

export const V6 = [
  // ───── A: S da fonte + X construído ─────
  { cfg: "A", name: "Arc X", idea: "S da Clash Display com o X de dois arcos da leva 5.", font: F.clash, draw: fontS(18) },
  { cfg: "A", name: "Bundle X", idea: "S pesado da Archivo com o X de três linhas trançadas.", font: F.archivo, draw: fontS(17) },
  { cfg: "A", name: "Bead X", idea: "S da Space Grotesk com o X pontilhado.", font: F.space, draw: fontS(16) },
  { cfg: "A", name: "Stencil X", idea: "S da Bricolage com o X de quatro braços soltos.", font: F.bricolage, draw: fontS(9) },
  { cfg: "A", name: "Chisel X", idea: "S serifado da Playfair com o X de pena chata: os dois engrossam e afinam.", font: F.playfair, draw: fontS(22) },
  { cfg: "A", name: "Echo X", idea: "S gordo da Bagel com o X de contorno duplo.", font: F.bagel, draw: fontS(30, 2) },

  // ───── B: S construído + X-símbolo da leva 4 ─────
  {
    cfg: "B",
    name: "Blocks",
    idea: "S em bloco, de voltas arredondadas, com os cinco quadrados do Quincunx no lugar do X.",
    draw: () => {
      const t = 6.6;
      const sw = 16.8;
      const d = sD(t / 2, sw - t / 2, t / 2, 14, H - t / 2, 4.6, t / 2, t / 2);
      return withSymbol(<path d={d} fill="none" stroke={W} strokeWidth={t} strokeLinejoin="round" />, sw, "Quincunx");
    },
  },
  {
    cfg: "B",
    name: "Open",
    idea: "S de traço redondo em três pedaços com o asterisco aberto da leva 4: as juntas nunca se tocam.",
    draw: () => {
      const s = sFor(3.6, true);
      return withSymbol(
        <path d={s.d} pathLength="100" strokeDasharray="25.95 11.08" fill="none" stroke={W} strokeWidth="3.6" strokeLinecap="round" />,
        s.w,
        "Open Asterisk"
      );
    },
  },
  {
    cfg: "B",
    name: "Hepta",
    idea: "S chanfrado da leva 5 com o heptágono vazado em X.",
    draw: ({ id }) => {
      const s = half(14, "s", id);
      return withSymbol(s.el, s.x1, "Heptagon");
    },
  },
  {
    cfg: "B",
    name: "Ring & Disc",
    idea: "S de dois anéis abertos com o disco cortado em X (Wedges).",
    draw: ({ id }) => {
      const s = half(18, "s", id);
      return withSymbol(s.el, s.x1, "Wedges");
    },
  },
  {
    cfg: "B",
    name: "Linked",
    idea: "S de traço redondo com os dois elos cruzados (Links) no lugar do X.",
    draw: () => {
      const s = sFor(4, true);
      return withSymbol(<path d={s.d} fill="none" stroke={W} strokeWidth="4" strokeLinecap="round" />, s.w, "Cobalt Links");
    },
  },
  {
    cfg: "B",
    name: "Cut",
    idea: "S pesado da leva 5, com as pontas no ângulo do corte, e o quadrado recortado em X.",
    draw: () =>
      withSymbol(
        <>
          <path d={HV.d} fill="none" stroke={W} strokeWidth={T} />
          {sCuts()}
        </>,
        SW,
        "Cut Square"
      ),
  },

  // ───── C: S construído em degradê + X da fonte ─────
  { cfg: "C", name: "Coin S", idea: "O disco cortado em S vira o símbolo; o X é o da Clash Display.", font: F.clash, draw: fontX(6, 2.2) },
  { cfg: "C", name: "Tile S", idea: "O ladrilho com dois rasgos faz o S; o X é o da Archivo, pesado.", font: F.archivo, draw: fontX(10, 2.2) },
  { cfg: "C", name: "Bundle S", idea: "S de três linhas ao lado de um X cheio da Bricolage.", font: F.bricolage, draw: fontX(17) },
  { cfg: "C", name: "Chisel S", idea: "S de pena chata com o X serifado da Playfair.", font: F.playfair, draw: fontX(22) },
  { cfg: "C", name: "Striped S", idea: "O inverso do Striped X da leva 4: aqui o S é listrado e o X é cheio.", font: F.archivo, draw: fontX(12) },
  {
    cfg: "C",
    name: "Seven + X",
    idea: "Sete pontos fazem o S (seven) e a letra X fecha: Seven X.",
    font: F.space,
    draw: ({ caps, font }) => {
      const p = 5.5;
      const r = 2.6;
      const dots = [[1, 0], [2, 0], [0, 1], [1, 2], [2, 3], [0, 4], [1, 4]];
      const sw = 2 * p + 2 * r;
      const h = 4 * p + 2 * r;
      const x = glyph("X", caps, font, h, sw + 2.8);
      return {
        w: sw + 2.8 + x.w,
        h,
        pad: 1,
        el: dots.map(([c, rw]) => <circle key={`${c}${rw}`} cx={n(r + c * p)} cy={n(r + rw * p)} r={r} fill={W} />),
        el2: x.el,
        gbox: [0, 0, sw, h],
      };
    },
  },

  // ───── D: construção da leva 5 em duas cores ─────
  { cfg: "D", name: "Striped duo", idea: "As cinco faixas da leva 5, com o S na cor do texto e o X em degradê.", draw: twoTone(12) },
  { cfg: "D", name: "Double duo", idea: "Linha dupla em itálico: S na cor do texto, X em degradê.", draw: twoTone(20) },
  { cfg: "D", name: "Tiles duo", idea: "Dois ladrilhos: o do S na cor do texto, o do X em degradê.", draw: twoTone(10) },
  { cfg: "D", name: "Weave duo", idea: "S pesado na cor do texto e X trançado em degradê.", draw: twoTone(2) },
  { cfg: "D", name: "Pillow duo", idea: "S gordo na cor do texto, X almofadado em degradê.", draw: twoTone(24) },
  { cfg: "D", name: "Scan duo", idea: "Itálico varrido por linhas: S na cor do texto, X em degradê.", draw: twoTone(11) },

  // ───── E: letras da fonte com tratamento da leva 5 ─────
  {
    cfg: "E",
    name: "Serif slide",
    idea: "SX serifado da Playfair cortado ao meio: a metade de cima na cor do texto, a de baixo desliza em degradê.",
    font: F.playfair,
    draw: ({ id, caps, font }) => {
      const p = pair(caps, font, H, 2.4);
      const sh = 2.4;
      return {
        w: p.w + sh,
        h: H,
        pad: 1,
        el: (
          <>
            <clipPath id={`b${id}`}>
              <rect x="-5" y="14.6" width={n(p.w + 14)} height="16" />
            </clipPath>
            <g clipPath={`url(#b${id})`}>
              <g transform={`translate(${sh} 0)`}>{p.el}</g>
            </g>
          </>
        ),
        el2: (
          <>
            <clipPath id={`a${id}`}>
              <rect x="-5" y="-3" width={n(p.w + 14)} height="16.4" />
            </clipPath>
            <g clipPath={`url(#a${id})`}>{p.el}</g>
          </>
        ),
        gbox: [0, 14, p.w + sh, H],
      };
    },
  },
  {
    cfg: "E",
    name: "Italic scan",
    idea: "SX itálico da Inter Tight varrido por oito linhas, como o Scanlines da leva 5.",
    font: F.interItalic,
    draw: ({ id, caps, font }) => {
      const p = pair(caps, font, H, 0.2);
      const band = 2.2;
      const gap = (H - 8 * band) / 7;
      return {
        w: p.w,
        h: H,
        el: (
          <>
            <mask id={`a${id}`} maskUnits="userSpaceOnUse" x="-2" y="-2" width={n(p.w + 4)} height={H + 4}>
              {p.el}
            </mask>
            <g mask={`url(#a${id})`}>
              {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
                <rect key={i} x="-2" y={n(i * (band + gap))} width={n(p.w + 4)} height={band} fill={W} />
              ))}
            </g>
          </>
        ),
      };
    },
  },
  {
    cfg: "E",
    name: "Wide bands",
    idea: "SX largo da Archivo em cinco faixas: a lógica do Striped X nas duas letras da fonte.",
    font: F.archivoWide,
    draw: ({ id, caps, font }) => {
      const p = pair(caps, font, H, 1.8);
      const band = 4.4;
      const gap = 1.5;
      return {
        w: p.w,
        h: H,
        el: (
          <>
            <mask id={`a${id}`} maskUnits="userSpaceOnUse" x="-2" y="-2" width={n(p.w + 4)} height={H + 4}>
              {p.el}
            </mask>
            <g mask={`url(#a${id})`}>
              {[0, 1, 2, 3, 4].map((i) => (
                <rect key={i} x="-2" y={n(i * (band + gap))} width={n(p.w + 4)} height={band} fill={W} />
              ))}
            </g>
          </>
        ),
      };
    },
  },
  {
    cfg: "E",
    name: "Offset type",
    idea: "SX da Unbounded cheio, com o contorno fino deslocado atrás (o Offset da leva 5).",
    font: F.unbounded,
    draw: ({ caps, font }) => {
      const o = 2.3;
      const out = pair(caps, font, H, 2.4, { fill: "none", stroke: W, strokeWidth: 1, strokeLinejoin: "round" });
      const main = pair(caps, font, H, 2.4, { stroke: K, strokeWidth: 2, paintOrder: "stroke", strokeLinejoin: "round" });
      return {
        w: main.w + o + 0.5,
        h: H + o + 0.5,
        pad: 1,
        el: (
          <>
            <g transform={`translate(${o} ${o})`}>{out.el}</g>
            {main.el}
          </>
        ),
      };
    },
  },
  {
    cfg: "E",
    name: "Split type",
    idea: "SX da Clash partido na diagonal: metade na cor do texto, metade em degradê, desencontradas.",
    font: F.clash,
    draw: ({ id, caps, font }) => {
      const p = pair(caps, font, H, 2);
      const len = Math.hypot(p.w, H);
      const u = [p.w / len, -H / len];
      const nn = [H / len, p.w / len];
      const sl = 2.2;
      const ox = sl * u[0];
      const side = (sg) => {
        const a = [sg * 0.55 * nn[0] - 50 * u[0], H + sg * 0.55 * nn[1] - 50 * u[1]];
        const b = [p.w + sg * 0.55 * nn[0] + 50 * u[0], sg * 0.55 * nn[1] + 50 * u[1]];
        return [a, b, [b[0] + sg * 80 * nn[0], b[1] + sg * 80 * nn[1]], [a[0] + sg * 80 * nn[0], a[1] + sg * 80 * nn[1]]];
      };
      const base = `translate(${n(ox)} 0)`;
      return {
        w: p.w + ox,
        h: H - sl * u[1],
        pad: 1,
        el: (
          <g transform={base}>
            <clipPath id={`b${id}`}>
              <polygon points={pts(side(1))} />
            </clipPath>
            <g clipPath={`url(#b${id})`}>
              <g transform={`translate(${n(-sl * u[0])} ${n(-sl * u[1])})`}>{p.el}</g>
            </g>
          </g>
        ),
        el2: (
          <g transform={base}>
            <clipPath id={`c${id}`}>
              <polygon points={pts(side(-1))} />
            </clipPath>
            <g clipPath={`url(#c${id})`}>{p.el}</g>
          </g>
        ),
      };
    },
  },
  {
    cfg: "E",
    name: "Echo type",
    idea: "SX gordo da Bagel com um contorno em volta, como o Echo da leva 5.",
    font: F.bagel,
    draw: ({ caps, font }) => {
      const g = 1.2;
      const ring = 1.1;
      const m = g + ring;
      const track = 2 * m + 0.9;
      const a = pair(caps, font, H, track, { stroke: W, strokeWidth: 2 * m, strokeLinejoin: "round" });
      const b = pair(caps, font, H, track, { fill: K, stroke: K, strokeWidth: 2 * g, strokeLinejoin: "round" });
      const c = pair(caps, font, H, track);
      return {
        w: c.w + 2 * m,
        h: H + 2 * m,
        pad: 1,
        el: (
          <g transform={`translate(${m} ${m})`}>
            {a.el}
            {b.el}
            {c.el}
          </g>
        ),
      };
    },
  },
];

const NO_FONT = F.archivo;

export const Mixed = ({ kit, size, mono = false }) => {
  const id = React.useId().replace(/:/g, "");
  const spec = V6[kit.id - 1];
  const font = spec.font || NO_FONT;
  const caps = useCaps(font);
  const d = React.useMemo(() => spec.draw({ id, caps, font }), [spec, id, caps, font]);
  return <Paint id={id} {...d} g={kit.v4.g} size={size} mono={mono} />;
};

export default Mixed;
