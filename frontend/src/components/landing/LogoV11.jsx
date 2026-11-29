import React from "react";
import { KITS } from "./kits";
import { H, W, K, rad, n, pts, ln, sFor, pill, T, SW, TW, heavyS } from "./LogoV5";
import { heavy, sil5, X_UNION, within } from "./LogoV7";

/**
 * Leva 11 do catálogo: APROFUNDAMENTO dos dez logos escolhidos pelo dono
 * (ver SELECAO). Cores livres, formas novas, e três ferramentas que as
 * levas anteriores não tinham:
 *
 *   - fade de verdade: a sombra longa apaga com a distância da letra
 *   - retícula de verdade: qualquer fade vira pontos redondos (ou pontilhado)
 *   - volume: as formas macias ganham luz larga e brilho, como balão
 *
 * Cada desenho devolve { w, h, layers }. Cada camada tem a sua máscara
 * (el: branco = tinta, preto = recorte, cinza = tinta mais rala) e a sua
 * tinta: fg (cor do texto), c (cores do degradê, na direção v) ou raw
 * (elementos já coloridos). O acabamento é o da leva 8 e fica só no logo.
 *
 * from = de quais escolhidos o logo vem, como [leva, número].
 */
export const SELECAO = [
  [10, 77],
  [10, 76],
  [10, 74],
  [10, 61],
  [10, 51],
  [9.5, 31],
  [9.5, 43],
  [9.5, 46],
  [9, 26],
  [8, 19],
];

export const V11_CONFIGS = [
  ["CA", "Camadas · a sombra longa vira faixas de cor empilhadas"],
  ["FA", "Sombra longa em fade · a sombra some com a distância: suave, em pontos ou em pontilhado"],
  ["IN", "Inflado · as formas macias ganham volume, luz e brilho"],
  ["PB", "Por baixo · contorno por cima e preenchimento deslocado, com texturas novas"],
  ["SO", "Sobreimpressão · tintas fora de registro e peças de cores diferentes"],
  ["RD", "Red Dot · a matriz de pontos"],
  ["RO", "Rota · o traço único que faz o S e cruza o X"],
  ["FC", "Facetado · a letra chanfrada dobrada como fita de papel"],
  ["MX", "Misturas · peças de dois escolhidos num logo só"],
];

// ─────────────────────────── cores ───────────────────────────
const P = {
  sol: ["#FF9A2E", "#FF3B5C", "#B02BFF"], // laranja → vermelho-rosa → violeta
  eletrico: ["#19C2FF", "#3F63FF", "#A23BFF"], // céu → azul → violeta
  brasa: ["#FFB52E", "#FF6A1F", "#EE1D3C"], // âmbar → laranja → vermelho
  framboesa: ["#FF6B8E", "#E0245E", "#8E1F9B"], // rosa → framboesa → ameixa
  red: ["#FF5A3C", "#E3123A"], // o vermelho da marca
};
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const toHex = (a) => `#${a.map((v) => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, "0")).join("")}`;
const mixC = (a, b, t) => {
  const A = hex(a);
  const B = hex(b);
  return toHex(A.map((v, i) => v + (B[i] - v) * t));
};
const ramp = (cols, t) => {
  const x = Math.max(0, Math.min(1, t)) * (cols.length - 1);
  const i = Math.min(cols.length - 2, Math.floor(x));
  return mixC(cols[i], cols[i + 1], x - i);
};
const tint = (c) => [mixC(c, "#ffffff", 0.18), c];

// ?site=1 → VERSÃO DE SITE: o mesmo logo com os detalhes ajustados para tamanho pequeno
// (menu do site a 40 px e ícone de guia a 16 px): sombra mais curta, pontos maiores, pixels fundidos.
const SITE = new URLSearchParams(window.location.search).get("site") === "1";

// ─────────────────────────── acabamento ───────────────────────────
const SAFE = 41;

// only="color" desenha só as partes de cor; fgO e cO esmaecem a cor do texto e as cores (para o banner)
export const Finish11 = ({ specs, kit, size, only, fgO = 1, cO = 1 }) => {
  const id = React.useId().replace(/:/g, "");
  const spec = specs[kit.id - 1];
  const d = React.useMemo(() => spec.draw({ id, site: SITE }), [spec, id]);
  const { w, h, layers } = d;
  const k = SAFE / Math.max(w, h);
  const fit = `translate(${n(24 - (k * w) / 2)} ${n(24 - (k * h) / 2)}) scale(${n(k)})`;
  const box = { x: 0, y: 0, width: n(w), height: n(h) };
  const u = (name) => `url(#${name}${id})`;

  return (
    <svg viewBox="0 0 48 48" style={{ display: "block", width: size, height: size, flexShrink: 0 }} aria-hidden="true">
      <defs>
        {layers.map((ly, i) => {
          if (!ly.c) return null;
          const [x1, y1, x2, y2] = ly.v || [0, 0, w, h];
          return (
            <linearGradient key={`g${i}`} id={`g${i}${id}`} gradientUnits="userSpaceOnUse" x1={n(x1)} y1={n(y1)} x2={n(x2)} y2={n(y2)}>
              {ly.c.map((col, j) => (
                <stop key={j} offset={ly.c.length > 1 ? n(j / (ly.c.length - 1)) : 0} stopColor={col} />
              ))}
            </linearGradient>
          );
        })}
        {/* luz de cima-esquerda e sombra de baixo-direita */}
        <linearGradient id={`sh${id}`} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2={n(w * 0.75)} y2={n(h)}>
          <stop offset="0" stopColor="#fff" stopOpacity="0.3" />
          <stop offset="0.6" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`sd${id}`} gradientUnits="userSpaceOnUse" x1={n(w * 0.25)} y1="0" x2={n(w)} y2={n(h)}>
          <stop offset="0.4" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity="0.2" />
        </linearGradient>
        {layers.map((ly, i) => (
          <mask key={`m${i}`} id={`m${i}${id}`} maskUnits="userSpaceOnUse" {...box}>
            {ly.el}
          </mask>
        ))}
        {/* grão fino */}
        <filter id={`gr${id}`} filterUnits="userSpaceOnUse" {...box} colorInterpolationFilters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency="3.1" numOctaves="2" seed={kit.id} result="t" />
          <feColorMatrix in="t" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  2.6 0 0 0 -1.05" result="dk" />
          <feColorMatrix in="t" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 -2.6 0 0 1.5" result="lt" />
          <feComponentTransfer in="lt" result="lt2">
            <feFuncA type="linear" slope="0.7" />
          </feComponentTransfer>
          <feMerge>
            <feMergeNode in="dk" />
            <feMergeNode in="lt2" />
          </feMerge>
        </filter>
        {/* relevo fino: fio de luz em cima-esquerda, fio de sombra embaixo-direita */}
        <filter id={`bv${id}`} filterUnits="userSpaceOnUse" {...box} colorInterpolationFilters="sRGB">
          <feOffset in="SourceAlpha" dx="0.24" dy="0.3" result="o1" />
          <feComposite in="SourceAlpha" in2="o1" operator="out" result="e1" />
          <feGaussianBlur in="e1" stdDeviation="0.1" result="e1b" />
          <feFlood floodColor="#fff" floodOpacity="0.5" />
          <feComposite in2="e1b" operator="in" result="hi0" />
          <feComposite in="hi0" in2="SourceAlpha" operator="in" result="hi" />
          <feOffset in="SourceAlpha" dx="-0.24" dy="-0.32" result="o2" />
          <feComposite in="SourceAlpha" in2="o2" operator="out" result="e2" />
          <feGaussianBlur in="e2" stdDeviation="0.14" result="e2b" />
          <feFlood floodColor="#000" floodOpacity="0.26" />
          <feComposite in2="e2b" operator="in" result="lo0" />
          <feComposite in="lo0" in2="SourceAlpha" operator="in" result="lo" />
          <feMerge>
            <feMergeNode in="SourceGraphic" />
            <feMergeNode in="lo" />
            <feMergeNode in="hi" />
          </feMerge>
        </filter>
        {/* volume: luz larga e macia em cima-esquerda, sombra larga embaixo-direita (como um balão) */}
        <filter id={`pf${id}`} filterUnits="userSpaceOnUse" {...box} colorInterpolationFilters="sRGB">
          <feGaussianBlur in="SourceAlpha" stdDeviation="0.95" result="b" />
          <feOffset in="b" dx="1" dy="1.25" result="o1" />
          <feComposite in="SourceAlpha" in2="o1" operator="out" result="e1" />
          <feFlood floodColor="#fff" floodOpacity="0.5" />
          <feComposite in2="e1" operator="in" result="hi" />
          <feOffset in="b" dx="-1" dy="-1.25" result="o2" />
          <feComposite in="SourceAlpha" in2="o2" operator="out" result="e2" />
          <feFlood floodColor="#000" floodOpacity="0.42" />
          <feComposite in2="e2" operator="in" result="lo" />
          <feMerge>
            <feMergeNode in="SourceGraphic" />
            <feMergeNode in="lo" />
            <feMergeNode in="hi" />
          </feMerge>
        </filter>
        {/* lustre: o meio-termo entre o relevo fino e o volume de balão, para refinar sem mudar o desenho */}
        <filter id={`pl${id}`} filterUnits="userSpaceOnUse" {...box} colorInterpolationFilters="sRGB">
          <feGaussianBlur in="SourceAlpha" stdDeviation="0.5" result="b" />
          <feOffset in="b" dx="0.5" dy="0.65" result="o1" />
          <feComposite in="SourceAlpha" in2="o1" operator="out" result="e1" />
          <feFlood floodColor="#fff" floodOpacity="0.5" />
          <feComposite in2="e1" operator="in" result="hi" />
          <feOffset in="b" dx="-0.5" dy="-0.65" result="o2" />
          <feComposite in="SourceAlpha" in2="o2" operator="out" result="e2" />
          <feFlood floodColor="#000" floodOpacity="0.36" />
          <feComposite in2="e2" operator="in" result="lo" />
          <feMerge>
            <feMergeNode in="SourceGraphic" />
            <feMergeNode in="lo" />
            <feMergeNode in="hi" />
          </feMerge>
        </filter>
        {/* lustre leve, para peças finas (contornos, elos, quadradinhos) */}
        <filter id={`pm${id}`} filterUnits="userSpaceOnUse" {...box} colorInterpolationFilters="sRGB">
          <feGaussianBlur in="SourceAlpha" stdDeviation="0.3" result="b" />
          <feOffset in="b" dx="0.3" dy="0.4" result="o1" />
          <feComposite in="SourceAlpha" in2="o1" operator="out" result="e1" />
          <feFlood floodColor="#fff" floodOpacity="0.34" />
          <feComposite in2="e1" operator="in" result="hi" />
          <feOffset in="b" dx="-0.3" dy="-0.4" result="o2" />
          <feComposite in="SourceAlpha" in2="o2" operator="out" result="e2" />
          <feFlood floodColor="#000" floodOpacity="0.32" />
          <feComposite in2="e2" operator="in" result="lo" />
          <feMerge>
            <feMergeNode in="SourceGraphic" />
            <feMergeNode in="lo" />
            <feMergeNode in="hi" />
          </feMerge>
        </filter>
      </defs>
      <g transform={fit}>
        {layers.map((ly, i) => (only === "color" && ly.fg && !ly.tone ? null : (
          <g key={i} filter={ly.relief === "none" ? undefined : u({ puff: "pf", polish: "pl", mild: "pm" }[ly.relief] || "bv")} opacity={(ly.o || 1) * (ly.fg && !ly.tone ? fgO : cO)}>
            <g mask={u(`m${i}`)}>
              {ly.raw || <rect {...box} fill={ly.fg ? "currentColor" : u(`g${i}`)} />}
              {!ly.flat && <rect {...box} fill={u("sh")} />}
              {!ly.flat && <rect {...box} fill={u("sd")} />}
              {!ly.flat && <rect {...box} filter={u("gr")} opacity={ly.grain || (ly.fg ? 0.14 : 0.2)} />}
            </g>
          </g>
        )))}
      </g>
    </svg>
  );
};

// ─────────────────────────── ferramentas de máscara ───────────────────────────
const M4 = 4;
const FR = (w, h) => ({ filterUnits: "userSpaceOnUse", x: -M4, y: -M4, width: n(w + 2 * M4), height: n(h + 2 * M4), colorInterpolationFilters: "sRGB" });
const full = (w, h, fill, extra) => <rect x={-M4} y={-M4} width={n(w + 2 * M4)} height={n(h + 2 * M4)} fill={fill} {...extra} />;
const lin = (ch, slope, icpt = 0) => React.createElement(`feFunc${ch}`, { type: "linear", slope: n(slope), intercept: n(icpt) });
const rgb = (slope, icpt) => (
  <>
    {lin("R", slope, icpt)}
    {lin("G", slope, icpt)}
    {lin("B", slope, icpt)}
  </>
);

/**
 * Engorda, contorna ou derrete uma forma qualquer (desfoque + limiar):
 *   ring = só o contorno · gap = a forma engordada, em preto (folga) · goo = a forma derretida, em branco
 */
const morph = (key, w, h, kind, sd) => (
  <filter id={key} {...FR(w, h)}>
    <feColorMatrix type="luminanceToAlpha" result="l" />
    <feComponentTransfer in="l" result="t">
      {lin("A", 6, -0.6)}
    </feComponentTransfer>
    <feGaussianBlur in="t" stdDeviation={sd || (kind === "ring" ? 0.85 : kind === "goo" ? 1.25 : 1.05)} result="b" />
    {kind === "ring" && (
      <>
        <feComponentTransfer in="b" result="d">
          {lin("A", 9, -1.3)}
        </feComponentTransfer>
        <feComponentTransfer in="b" result="e">
          {lin("A", 9, -6.7)}
        </feComponentTransfer>
        <feComposite in="d" in2="e" operator="out" result="o" />
        <feFlood floodColor="#fff" result="f" />
        <feComposite in="f" in2="o" operator="in" />
      </>
    )}
    {kind === "gap" && (
      <>
        <feComponentTransfer in="b" result="d">
          {lin("A", 9, -1.3)}
        </feComponentTransfer>
        <feColorMatrix in="d" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" />
      </>
    )}
    {kind === "goo" && (
      <>
        <feComponentTransfer in="b" result="d">
          {lin("A", 12, -2.6)}
        </feComponentTransfer>
        <feFlood floodColor="#fff" result="f" />
        <feComposite in="f" in2="d" operator="in" />
      </>
    )}
  </filter>
);

/** Um fade reto, em tons de cinza: branco onde a tinta é cheia, preto onde ela some. v = direção. */
const fadeField = (key, w, h, v, stops = [[0.12, "#fff"], [1, "#000"]]) => (
  <>
    <linearGradient id={`ff${key}`} gradientUnits="userSpaceOnUse" x1={n(v[0])} y1={n(v[1])} x2={n(v[2])} y2={n(v[3])}>
      {stops.map(([o, col], i) => (
        <stop key={i} offset={o} stopColor={col} />
      ))}
    </linearGradient>
    {full(w, h, `url(#ff${key})`)}
  </>
);

/**
 * Retícula de verdade: um campo em tons de cinza vira pontos redondos
 * (mais claro = ponto maior, até fechar). p = passo da malha.
 * O campo e a tela (um cone por célula) são somados meio a meio e cortados no meio.
 */
const halftone = (key, field, w, h, { p = 2.4, ang = 45 } = {}) => (
  <>
    <radialGradient id={`hr${key}`} cx="0.5" cy="0.5" r="0.7071">
      <stop offset="0" stopColor="#ebebeb" />
      <stop offset="1" stopColor="#141414" />
    </radialGradient>
    <pattern id={`hp${key}`} patternUnits="userSpaceOnUse" width={p} height={p} patternTransform={`rotate(${ang})`}>
      <rect width={p} height={p} fill={`url(#hr${key})`} />
    </pattern>
    <filter id={`hf${key}`} {...FR(w, h)}>
      <feComponentTransfer>{rgb(24, -11.5)}</feComponentTransfer>
    </filter>
    <g filter={`url(#hf${key})`}>
      {full(w, h, K)}
      {field}
      {full(w, h, `url(#hp${key})`, { opacity: 0.5 })}
    </g>
  </>
);

/** Pontilhado: o mesmo campo desfeito em grãos soltos, como tinta de spray. */
const stipple = (key, field, w, h, { freq = 1.9, seed = 7 } = {}) => (
  <>
    <filter id={`sf${key}`} {...FR(w, h)}>
      <feTurbulence type="fractalNoise" baseFrequency={freq} numOctaves="2" seed={seed} result="t" />
      <feColorMatrix in="t" values="2.6 0 0 0 -0.8  2.6 0 0 0 -0.8  2.6 0 0 0 -0.8  0 0 0 0 1" result="nz" />
      <feComposite in="SourceGraphic" in2="nz" operator="arithmetic" k1="0" k2="1.5" k3="1" k4="-1.25" result="s" />
      <feComponentTransfer in="s">{rgb(14, -0.4)}</feComponentTransfer>
    </filter>
    <g filter={`url(#sf${key})`}>
      {full(w, h, K)}
      {field}
    </g>
  </>
);

/**
 * Rastro: arrasta a forma (branca sobre preto) na direção dir e apaga com a
 * distância. Cada etapa dobra o alcance; o resultado é a forma cheia seguida
 * de uma cauda que vai a zero no comprimento len.
 */
const trailFilter = (key, w, h, { len = 10, q = 0.985, dir = [1, 1], stages = 6 } = {}) => {
  const d0 = len / (2 ** stages - 1);
  const e = q ** (2 ** stages - 1);
  return (
    <filter id={key} {...FR(w, h)}>
      {Array.from({ length: stages }, (_, j) => {
        const off = d0 * 2 ** j;
        const src = j ? `g${j}` : "SourceGraphic";
        return (
          <React.Fragment key={j}>
            <feOffset in={src} dx={n(off * dir[0])} dy={n(off * dir[1])} result={`o${j}`} />
            <feComponentTransfer in={`o${j}`} result={`f${j}`}>
              {rgb(q ** (2 ** j), 0)}
            </feComponentTransfer>
            <feBlend in={`f${j}`} in2={src} mode="lighten" result={`g${j + 1}`} />
          </React.Fragment>
        );
      })}
      {q < 1 ? <feComponentTransfer in={`g${stages}`}>{rgb(1 / (1 - e), -e / (1 - e))}</feComponentTransfer> : <feComponentTransfer in={`g${stages}`}>{rgb(1, 0)}</feComponentTransfer>}
    </filter>
  );
};

// ─────────────────────────── formas ───────────────────────────
// letra gorda (a do Pillow): S de dois meios-anéis e X de duas pílulas
const PT = 7.6;
const PS = sFor(PT, true);
const PXO = PS.w + 2.2;
const PXW = 20;
const PPL = pill(PXO, PXW, PT);
const PW = PXO + PXW;
const fatS = <path d={PS.d} fill="none" stroke={W} strokeWidth={PT} strokeLinecap="round" />;
const fat = (extra) => (
  <g fill="none" stroke={W} strokeWidth={PT} strokeLinecap="round">
    <path d={PS.d} />
    <path d={ln(PPL.back)} />
    <path d={ln(PPL.fwd)} />
    {extra}
  </g>
);
// X almofada (o símbolo Hot Pillow, desenhado direto): duas pílulas grossas cruzadas
const HT = 10.9;
const HA = 6.6;
const HR = HA + HT / 2;
const hotLines = (cx, cy = 14) => ({ back: [cx - HA, cy - HA, cx + HA, cy + HA], fwd: [cx + HA, cy - HA, cx - HA, cy + HA] });
const hotX = (cx, cy = 14) => {
  const l = hotLines(cx, cy);
  return (
    <g fill="none" stroke={W} strokeWidth={HT} strokeLinecap="round">
      <path d={ln(l.back)} />
      <path d={ln(l.fwd)} />
    </g>
  );
};
// S de elos ocos (o do Links) e X de dois arcos de costas (o do Arcs)
const LT = 6.2;
const LIN = 3.2;
const LK = sFor(LT, true);
const LSEG = [
  [0, 30],
  [23, 31],
  [46, 31],
  [70, 30],
];
const dash = ([a, len]) => ({ pathLength: "100", strokeDasharray: `${len} 300`, strokeDashoffset: -a });
const link = (i, over, cuts = []) => (
  <g key={i} fill="none" strokeLinecap="round">
    {over && <path d={LK.d} {...dash(LSEG[i])} stroke={K} strokeWidth={LT + 1.8} />}
    <path d={LK.d} {...dash(LSEG[i])} stroke={W} strokeWidth={LT} />
    <path d={LK.d} {...dash(LSEG[i])} stroke={K} strokeWidth={LIN} />
    {cuts.map((j) => (
      <path key={j} d={LK.d} {...dash(LSEG[j])} stroke={K} strokeWidth={LT + 1.8} />
    ))}
  </g>
);
const linksS = () => (
  <>
    {link(0, false)}
    {link(2, false)}
    {link(1, true)}
    {link(3, true)}
  </>
);
const arcsX = (x0, t = 5.6) => {
  const RX = 13;
  const th = Math.asin(14 / (RX + t / 2));
  const half = RX - (RX - t / 2) * Math.cos(th);
  const cx = x0 + half;
  const ex = RX - RX * Math.cos(th);
  const ey = RX * Math.sin(th);
  return {
    w: 2 * half,
    el: (
      <g fill="none" stroke={W} strokeWidth={t}>
        <path d={`M${n(cx - ex)} ${n(14 - ey)}A${RX} ${RX} 0 0 1 ${n(cx - ex)} ${n(14 + ey)}`} />
        <path d={`M${n(cx + ex)} ${n(14 - ey)}A${RX} ${RX} 0 0 0 ${n(cx + ex)} ${n(14 + ey)}`} />
      </g>
    ),
  };
};
const AX0 = LK.w + 2.4;
const ARC = arcsX(AX0);

const SILS = {
  heavy: () => ({ el: heavy(), w: TW }),
  pillow: () => ({ el: fat(), w: PW }),
  bridge: (id) => ({ el: sil5(27, `${id}f`).el, w: TW }),
  octa: (id) => ({ el: sil5(14, `${id}f`).el, w: TW }),
  // S pesado + X almofada (o par do 77 e do 61)
  hot: () => ({
    el: (
      <>
        {heavyS()}
        {hotX(SW + 2.4 + HR)}
      </>
    ),
    w: SW + 2.4 + 2 * HR,
  }),
  // tudo macio: S gordo + X almofada
  soft: () => ({
    el: (
      <>
        {fatS}
        {hotX(PS.w + 2 + HR)}
      </>
    ),
    w: PS.w + 2 + 2 * HR,
  }),
  // ligadura gorda: o traço de cima do S gordo segue em frente e desce como barra do X
  softBridge: () => ({ el: fat(<path d={ln([PS.w - PT / 2, PT / 2, PXO + PT / 2, PT / 2])} />), w: PW }),
  // S de elos + X de arcos (o par do 46)
  linksArcs: () => ({
    el: (
      <>
        {linksS()}
        {ARC.el}
      </>
    ),
    w: AX0 + ARC.w,
  }),
};

// brilhos (reflexos estreitos) para as formas infladas
const glint = (key, w, h, strokes, o = 0.85) => ({
  c: ["#ffffff"],
  o,
  flat: true,
  relief: "none",
  el: (
    <>
      <filter id={`gl${key}`} {...FR(w, h)}>
        <feGaussianBlur stdDeviation="0.24" />
      </filter>
      <g filter={`url(#gl${key})`} fill="none" stroke={W} strokeLinecap="round">
        {strokes}
      </g>
    </>
  ),
});
const glS = (
  <>
    <path d={PS.d} transform="translate(-1.35 -1.55)" pathLength="100" strokeDasharray="20 5 2.5 300" strokeDashoffset="-7" strokeWidth="1.25" />
    <path d={PS.d} transform="translate(-1.2 -1.6)" pathLength="100" strokeDasharray="9 300" strokeDashoffset="-52" strokeWidth="1.1" />
  </>
);
const glPX = (
  <>
    <path d={ln(PPL.fwd)} transform="translate(-1.5 -1.5)" pathLength="100" strokeDasharray="24 6 3 300" strokeDashoffset="-9" strokeWidth="1.25" />
    <path d={ln(PPL.back)} transform="translate(-1.1 -0.5)" pathLength="100" strokeDasharray="9 300" strokeDashoffset="-4" strokeWidth="1.1" />
  </>
);
const glHot = (cx, cy = 14) => {
  const l = hotLines(cx, cy);
  return (
    <>
      <path d={ln(l.fwd)} transform="translate(-1.9 -1.9)" pathLength="100" strokeDasharray="22 7 4 300" strokeDashoffset="-6" strokeWidth="1.5" />
      <circle cx={n(l.back[0] - 1.9)} cy={n(l.back[1] - 1.9)} r="0.85" fill={W} stroke="none" />
    </>
  );
};

// ─────────────────────────── construções ───────────────────────────
/** Camadas: a letra na cor do texto e, atrás, cópias deslocadas, cada uma numa cor. gap = folga entre elas. */
const stack = (silFn, cols0, d0, gap0, small) => ({ id, site }) => {
  const [cols, d, gap] = site && small ? small : [cols0, d0, gap0];
  const s = silFn(id);
  const N = cols.length;
  const w = s.w + N * d;
  const h = (s.h || H) + N * d;
  const at = (k) => `translate(${n(k * d)} ${n(k * d)})`;
  const layers = [];
  for (let k = N; k >= 1; k -= 1) {
    layers.push({
      c: tint(cols[k - 1]),
      v: [k * d, k * d, k * d + s.w, k * d + H],
      el: gap ? (
        <>
          {morph(`q${id}${k}`, w, h, "gap", gap)}
          <g transform={at(k)}>{s.el}</g>
          <g filter={`url(#q${id}${k})`}>
            <g transform={at(k - 1)}>{s.el}</g>
          </g>
        </>
      ) : (
        <g transform={at(k)}>{s.el}</g>
      ),
    });
  }
  layers.push({ fg: true, el: s.el });
  return { w, h, layers };
};

/** Sombra longa em fade: suave (soft), em pontos (dots) ou em pontilhado (stipple). */
const longShadow = (silFn, { c, mode = "soft", len: len0 = 10, p: p0 = 2.4 }) => ({ id, site }) => {
  const len = site ? Math.min(len0, 8) : len0;
  const p = site ? 2.9 : p0;
  const s = silFn(id);
  const reach = mode === "solid" ? 1 : 0.9;
  const w = s.w + len * reach;
  const h = (s.h || H) + len * reach;
  const field = (
    <g filter={`url(#tr${id})`}>
      {full(w, h, K)}
      {s.el}
    </g>
  );
  const body = mode === "dots" ? halftone(`h${id}`, field, w, h, { p }) : mode === "stipple" ? stipple(`s${id}`, field, w, h) : field;
  return {
    w,
    h,
    layers: [
      {
        c,
        relief: mode === "soft" ? "none" : undefined,
        el: (
          <>
            {trailFilter(`tr${id}`, w, h, mode === "solid" ? { len, q: 1 } : { len })}
            {morph(`g${id}`, w, h, "gap")}
            {body}
            <g filter={`url(#g${id})`}>{s.el}</g>
          </>
        ),
      },
      { fg: true, el: s.el },
    ],
  };
};

/** Por baixo: contorno na cor do texto por cima; atrás, deslocado, o preenchimento com a textura tex. */
const under = (silFn, { c, tex, ring }) => ({ id, site }) => {
  const o = 2.6;
  // ring = desfoque do contorno (0,85 por padrão): maior = contorno mais grosso, para tamanho pequeno
  const a = ring ? Math.max(0.8, ring * 0.88) : 0.8;
  const s = silFn(id);
  const sh = s.h || H;
  const w = s.w + o + 2 * a;
  const h = sh + o + 2 * a;
  return {
    w,
    h,
    layers: [
      { c, el: <g transform={`translate(${a + o} ${a + o})`}>{within(id, s.el, tex(`${id}t`, s.w, sh, site), s.w, sh)}</g> },
      {
        fg: true,
        el: (
          <g transform={`translate(${a} ${a})`}>
            {morph(`e${id}`, s.w, sh, "ring", ring)}
            <g filter={`url(#e${id})`}>{s.el}</g>
          </g>
        ),
      },
    ],
  };
};

/** Sobreimpressão: duas cópias fora de registro, cada uma numa tinta; onde elas se cruzam, a cor do texto. */
const overprint = (silFn, c1, c2, o = 2.6, tex) => ({ id }) => {
  const s = silFn(id);
  const sh = s.h || H;
  const w = s.w + o;
  const h = sh + o;
  const mv = <g transform={`translate(${o} ${o})`}>{s.el}</g>;
  return {
    w,
    h,
    layers: [
      { c: c2, el: tex ? within(`${id}u`, mv, tex(`${id}x`, w, h), w, h) : mv },
      { c: c1, v: [0, 0, s.w, sh], el: s.el },
      { fg: true, el: within(id, s.el, mv, w, h) },
    ],
  };
};

// ── facetas (fita dobrada) ──
const facets = (pth, hw) => {
  const nr = (a, b) => {
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]);
    return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l];
  };
  const o = pth.map((p, i) => {
    const a = i > 0 ? nr(pth[i - 1], p) : null;
    const b = i < pth.length - 1 ? nr(p, pth[i + 1]) : null;
    let m = a || b;
    if (a && b) {
      const kk = 1 + a[0] * b[0] + a[1] * b[1];
      m = [(a[0] + b[0]) / kk, (a[1] + b[1]) / kk];
    }
    return [
      [p[0] + hw * m[0], p[1] + hw * m[1]],
      [p[0] - hw * m[0], p[1] - hw * m[1]],
    ];
  });
  return pth.slice(1).map((_, i) => [o[i][0], o[i + 1][0], o[i + 1][1], o[i][1]]);
};
const OCTA_P = [[17.1, 3.1], [6.6, 3.1], [3.1, 6.6], [3.1, 10.5], [6.6, 14], [10.5, 14], [14, 17.5], [14, 21.4], [10.5, 24.9], [0, 24.9]];
const S_FACETS = facets(OCTA_P, T / 2);
// quanto cada faceta escurece (+) ou clareia (−), com a luz vindo de cima-esquerda
const S_TONE = [-0.16, 0.24, 0.07, 0.32, -0.14, 0.24, 0.07, 0.32, -0.04];
const X_ARMS = [
  [X_UNION[0], X_UNION[1], X_UNION[2], X_UNION[11]],
  [X_UNION[3], X_UNION[4], X_UNION[5], X_UNION[2]],
  [X_UNION[5], X_UNION[6], X_UNION[7], X_UNION[8]],
  [X_UNION[8], X_UNION[9], X_UNION[10], X_UNION[11]],
];
const X_TONE = [-0.16, 0.22, 0.06, 0.32];
const S_CUTS = (
  <>
    <polygon points="17.3,2.6 17.3,6.4 13.5,6.4" fill={K} />
    <polygon points="-0.2,21.6 3.6,21.6 -0.2,25.4" fill={K} />
  </>
);
const tones = (polys, vals, sign) => polys.map((q, i) => (vals[i] * sign > 0 ? <polygon key={i} points={pts(q)} fill={W} opacity={Math.abs(vals[i])} /> : null));
// camadas de uma forma facetada: a cor, a sombra das dobras e a luz das dobras
const faceted = (c, base, polys, vals, wrap = (x) => x, v) => [
  { c, v, el: wrap(base) },
  {
    c: ["#000000"],
    flat: true,
    relief: "none",
    el: wrap(
      <>
        {tones(polys, vals, 1)}
        {S_CUTS}
      </>
    ),
  },
  {
    c: ["#ffffff"],
    flat: true,
    relief: "none",
    el: wrap(
      <>
        {tones(polys, vals, -1)}
        {S_CUTS}
      </>
    ),
  },
];
const OCTA_POLYS = [...S_FACETS, ...X_ARMS];
const OCTA_VALS = [...S_TONE, ...X_TONE];
// pirâmide vista de cima: quatro triângulos separados por um vão em X
const pyramid = (cx, cy, hs, g) => {
  const k = g * Math.SQRT2;
  return [
    [[cx - hs + k, cy - hs], [cx + hs - k, cy - hs], [cx, cy - k]],
    [[cx + hs, cy - hs + k], [cx + hs, cy + hs - k], [cx + k, cy]],
    [[cx + hs - k, cy + hs], [cx - hs + k, cy + hs], [cx, cy + k]],
    [[cx - hs, cy + hs - k], [cx - hs, cy - hs + k], [cx - k, cy]],
  ];
};

// ── matriz de pontos (a do Red Dot) ──
const BIT_S = [".###.", "#...#", "#....", ".###.", "....#", "#...#", ".###."];
const BIT_X = ["#...#", "#...#", ".#.#.", "..#..", ".#.#.", "#...#", "#...#"];
const MP = 3.8;
const MS = 3.0;
const cellsOf = (bits, dc = 0) => {
  const out = [];
  bits.forEach((row, r) => row.split("").forEach((ch, c) => ch === "#" && out.push([c + dc, r])));
  return out;
};
const CELL_S = cellsOf(BIT_S);
const CELLS = [...CELL_S, ...cellsOf(BIT_X, 6)];
const MW = 10 * MP + MS;
const MH = 6 * MP + MS;
// fused = os quadradinhos encostam um no outro (versão de site), ocupando a mesma área
const squares = (cs = CELLS, fused = false) =>
  cs.map(([c, r]) =>
    fused ? (
      <rect key={`${c}_${r}`} x={n((c * MW) / 11)} y={n((r * MH) / 7)} width={n(MW / 11 + 0.04)} height={n(MH / 7 + 0.04)} fill={W} />
    ) : (
      <rect key={`${c}_${r}`} x={n(c * MP)} y={n(r * MP)} width={MS} height={MS} rx="0.75" fill={W} />
    )
  );
// vizinhos acesos da matriz (lado a lado, ou em diagonal quando não há caminho reto entre eles)
const JOINS = (() => {
  const on = new Set(CELLS.map(([c, r]) => `${c}_${r}`));
  const has = (c, r) => on.has(`${c}_${r}`);
  const out = [];
  CELLS.forEach(([c, r]) => {
    if (has(c + 1, r)) out.push([c, r, c + 1, r]);
    if (has(c, r + 1)) out.push([c, r, c, r + 1]);
    [1, -1].forEach((dc) => {
      if (has(c + dc, r + 1) && !has(c + dc, r) && !has(c, r + 1)) out.push([c, r, c + dc, r + 1]);
    });
  });
  return out;
})();
const DOT_X = 11 * MP + 0.5;
const dotSq = <rect x={n(DOT_X)} y={n(MH - 4.4)} width="4.4" height="4.4" rx="1.1" fill={W} />;
const DOT_V = [DOT_X, MH - 4.4, DOT_X + 4.4, MH];

// ── rota (o traço único do Swash): S de dois arcos que segue em diagonal e é cruzado por uma barra ──
const route = (t, arm = 7.6) => {
  const R = (H - t) / 4;
  const cx = t / 2 + R;
  const ty = t / 2 + R;
  const by = ty + 2 * R;
  const a = R * Math.SQRT1_2;
  const p0 = [cx + R * Math.cos(rad(150)), by + R * Math.sin(rad(150))];
  const ex = [cx + a, ty - a];
  const yE = H - t / 2;
  const xE = ex[0] + (yE - ex[1]);
  const c = [xE - arm, yE - arm];
  const L1 = R * rad(240);
  const L2 = R * rad(225);
  const L3 = (yE - ex[1]) * Math.SQRT2;
  // ponto a s unidades do começo do traço
  const at = (s) => {
    if (s <= L1) {
      const th = rad(150) - s / R;
      return [cx + R * Math.cos(th), by + R * Math.sin(th)];
    }
    if (s <= L1 + L2) {
      const th = rad(90) + (s - L1) / R;
      return [cx + R * Math.cos(th), ty + R * Math.sin(th)];
    }
    const q = (s - L1 - L2) * Math.SQRT1_2;
    return [ex[0] + q, ex[1] + q];
  };
  return {
    R,
    p0,
    xE,
    yE,
    L1,
    len: L1 + L2 + L3,
    at,
    main: `M${n(p0[0])} ${n(p0[1])}A${n(R)} ${n(R)} 0 1 0 ${n(cx)} 14A${n(R)} ${n(R)} 0 1 1 ${n(ex[0])} ${n(ex[1])}L${n(xE)} ${n(yE)}`,
    fwd: [c[0] - arm, c[1] + arm, c[0] + arm, c[1] - arm],
  };
};
const RT = route(4.6);
const ROX = 1.4;
const RF = route(7, 5.6);
const RFX = 1.7;
const routeFatSil = () => ({
  w: RF.xE + 4.9 + RFX,
  h: RF.yE + 4.9,
  el: (
    <g transform={`translate(${RFX} 0)`} fill="none" strokeLinejoin="round">
      <path d={RF.main} stroke={W} strokeWidth="7" />
      <circle cx={n(RF.p0[0])} cy={n(RF.p0[1])} r="4.6" fill={W} />
      <path d={ln(RF.fwd)} stroke={K} strokeWidth="9.4" strokeLinecap="round" />
      <path d={ln(RF.fwd)} stroke={W} strokeWidth="7" strokeLinecap="round" />
      <circle cx={n(RF.xE)} cy={n(RF.yE)} r="4.9" fill={W} />
    </g>
  ),
});

// texturas para o preenchimento deslocado
const dotsFade = (v, stops, p = 2.3) => (key, w, h, site) => halftone(key, fadeField(key, w, h, v(w, h), stops), w, h, { p: site ? p * 1.3 : p });
const stippleFade = (v, stops) => (key, w, h) => stipple(key, fadeField(key, w, h, v(w, h), stops), w, h);

// ─────────────────────────── os 30 logos ───────────────────────────
const SUNSET5 = ["#FFB23E", "#FF6B3D", "#FF2D6B", "#D12BD6", "#7B2BFF"];
const SUNSET4 = ["#FFB23E", "#FF5A3D", "#F0267A", "#9B2BFF"];

const LIST = [
  // ═════ CA: camadas ═════
  {
    cfg: "CA",
    from: [[10, 76]],
    name: "Camadas · letra gorda",
    idea: "A sombra longa do 76 deixa de ser retícula e vira cinco faixas de cor empilhadas atrás da letra gorda, do âmbar ao violeta.",
    draw: stack(SILS.pillow, SUNSET5, 1.45),
  },
  {
    cfg: "CA",
    from: [[10, 77]],
    name: "Camadas finas · S + X almofada",
    idea: "O par do 77 com nove camadas finas atrás: do azul-céu ao rosa, tão juntas que viram um degradê em degraus.",
    draw: stack(SILS.hot, Array.from({ length: 9 }, (_, k) => ramp(["#22D3FF", "#3F63FF", "#A23BFF", "#FF3D9A"], k / 8)), 0.85),
  },
  {
    cfg: "CA",
    from: [[10, 74]],
    name: "Eco · ligadura",
    idea: "A ligadura do 74 com quatro ecos atrás, cada um numa cor da brasa e separado do outro por uma folga.",
    draw: stack(SILS.bridge, ["#FFB52E", "#FF7A1F", "#F0263C", "#B0124F"], 2.2, 0.75, [["#FFB52E", "#FF5A1F", "#D4174A"], 2.7, 0.8]),
  },

  // ═════ FA: sombra longa em fade ═════
  {
    cfg: "FA",
    from: [[10, 76]],
    name: "Sombra em fade · letra gorda",
    idea: "A sombra longa do 76 some de verdade: sai cheia da letra e vai apagando com a distância, do laranja ao violeta.",
    draw: longShadow(SILS.pillow, { c: P.sol, mode: "soft", len: 11 }),
  },
  {
    cfg: "FA",
    from: [[10, 74]],
    name: "Sombra em pontos · ligadura",
    idea: "A mesma sombra do 74 em retícula de verdade: os pontos nascem grudados na letra e encolhem conforme se afastam dela.",
    draw: longShadow(SILS.bridge, { c: P.eletrico, mode: "dots", len: 11 }),
  },
  {
    cfg: "FA",
    from: [[10, 77]],
    name: "Sombra em pontilhado · S + X almofada",
    idea: "A sombra do 77 feita de grãos soltos, como tinta de spray: densa perto da letra, rala no fim.",
    draw: longShadow(SILS.hot, { c: P.brasa, mode: "stipple", len: 11 }),
  },

  // ═════ IN: inflado ═════
  {
    cfg: "IN",
    from: [[10, 51], [10, 76]],
    name: "Inflado · letra gorda",
    idea: "A letra gorda do 51 e do 76 cheia de ar: luz larga em cima, sombra embaixo e reflexos, como balão.",
    draw: ({ id }) => ({
      w: PW,
      h: H,
      layers: [
        { c: P.sol, relief: "puff", el: fat() },
        glint(
          id,
          PW,
          H,
          <>
            {glS}
            {glPX}
          </>
        ),
      ],
    }),
  },
  {
    cfg: "IN",
    from: [[9.5, 46]],
    name: "Elos em relevo · S de elos + X de arcos",
    idea: "O par do 46 com volume: cada elo do S e cada arco do X ganha luz de um lado e sombra do outro.",
    draw: () => ({
      w: AX0 + ARC.w,
      h: H,
      layers: [
        { c: ["#5B8CFF", "#4A3DF0"], v: [0, 0, LK.w, H], el: linksS() },
        { c: ["#19C2FF", "#3F63FF", "#8B3DFF"], v: [AX0, 0, AX0 + ARC.w, H], relief: "puff", el: ARC.el },
      ],
    }),
  },
  {
    cfg: "IN",
    from: [[10, 61], [10, 77]],
    name: "Inflado · S gordo + X almofada, duas tintas",
    idea: "O par do 61 e do 77 todo macio: o S troca para a letra gorda, infla junto com o X almofada, e cada um leva uma tinta.",
    draw: ({ id }) => {
      const cx = PS.w + 2 + HR;
      const w = PS.w + 2 + 2 * HR;
      return {
        w,
        h: H,
        layers: [
          { c: ["#FFA62E", "#FF3B5C"], v: [0, 0, PS.w, H], relief: "puff", el: fatS },
          { c: ["#FF3D8B", "#8E2BFF"], v: [cx - HR, 14 - HR, cx + HR, 14 + HR], relief: "puff", el: hotX(cx) },
          glint(
            id,
            w,
            H,
            <>
              {glS}
              {glHot(cx)}
            </>
          ),
        ],
      };
    },
  },
  {
    cfg: "IN",
    from: [[10, 74], [10, 76]],
    name: "Ligadura gorda inflada",
    idea: "Forma nova: a ligadura do 74 feita com a letra gorda do 76. O traço de cima do S segue em frente e desce como barra do X, tudo inflado.",
    draw: ({ id }) => ({
      w: PW,
      h: H,
      layers: [
        { c: P.brasa, relief: "puff", el: SILS.softBridge().el },
        glint(
          id,
          PW,
          H,
          <>
            {glS}
            <path d={ln([14.5, 2.25, 22.4, 2.25])} strokeWidth="1.2" />
            <path d={ln(PPL.fwd)} transform="translate(-1.5 -1.5)" pathLength="100" strokeDasharray="24 6 3 300" strokeDashoffset="-9" strokeWidth="1.25" />
          </>
        ),
      ],
    }),
  },

  // ═════ PB: por baixo ═════
  {
    cfg: "PB",
    from: [[10, 51]],
    name: "Por baixo · letra gorda, pontos em fade",
    idea: "O 51 com retícula de verdade: o preenchimento deslocado sai cheio em cima e se desfaz em pontos na diagonal, do laranja ao violeta.",
    draw: under(SILS.pillow, { c: P.sol, tex: dotsFade((w, h) => [0, 0, w, h], [[0.2, "#fff"], [0.98, "#000"]]) }),
  },
  {
    cfg: "PB",
    from: [[10, 61]],
    name: "Por baixo · S + X almofada, pontilhado",
    idea: "O 61 com o preenchimento em pontilhado: cheio no alto, vai rareando em grãos até sumir embaixo.",
    draw: under(SILS.hot, { c: P.framboesa, tex: stippleFade((w, h) => [0, 3, 0, h + 1], [[0.1, "#fff"], [1, "#000"]]) }),
  },
  {
    cfg: "PB",
    from: [[9.5, 31]],
    name: "Por baixo · chanfrada facetada",
    idea: "O 31 sem os triângulos soltos: o preenchimento deslocado vira uma fita dobrada, com cada trecho da letra chanfrada num tom.",
    draw: ({ id }) => {
      const o = 2.6;
      const a = 0.8;
      const s = SILS.octa(id);
      const w = TW + o + 2 * a;
      const h = H + o + 2 * a;
      const mv = (x) => <g transform={`translate(${a + o} ${a + o})`}>{x}</g>;
      return {
        w,
        h,
        layers: [
          ...faceted(P.eletrico, s.el, OCTA_POLYS, OCTA_VALS, mv),
          {
            fg: true,
            el: (
              <g transform={`translate(${a} ${a})`}>
                {morph(`e${id}`, TW, H, "ring")}
                <g filter={`url(#e${id})`}>{s.el}</g>
              </g>
            ),
          },
        ],
      };
    },
  },
  {
    cfg: "SO",
    from: [[8, 19], [9.5, 43]],
    name: "Fora de registro · rota",
    idea: "O traço único do 19, engordado, impresso duas vezes fora de registro: uma tinta quente, uma fria, e a cor do texto onde as duas se cruzam.",
    draw: overprint(routeFatSil, ["#FF9A2E", "#FF3B5C"], ["#3F8BFF", "#8E2BFF"], 2.5),
  },

  // ═════ SO: sobreimpressão ═════
  {
    cfg: "SO",
    from: [[10, 51], [9.5, 43]],
    name: "Fora de registro · letra gorda",
    idea: "A letra gorda impressa duas vezes, fora de registro: uma tinta quente, uma fria, e a cor do texto onde as duas se cruzam.",
    draw: overprint(SILS.pillow, ["#FF8A2E", "#FF2D55"], ["#2D8BFF", "#8E2BFF"], 2.7),
  },
  {
    cfg: "SO",
    from: [[9.5, 43]],
    name: "Elo por elo · S de elos + X asterisco",
    idea: "O 43 com o fade feito peça por peça: cada elo do S e cada braço do X leva uma cor, do azul-céu ao laranja; a cruz curta fica na cor do texto.",
    draw: () => {
      const cols = Array.from({ length: 8 }, (_, i) => ramp(["#19C2FF", "#3F63FF", "#A23BFF", "#FF3D9A", "#FF8A2E"], i / 7));
      const XA = 5.4;
      const cxa = LK.w + 2.6 + 9.25;
      const e = [6.55, 11.3];
      const el = Math.hypot(e[0], e[1]);
      const inn = [(e[0] / el) * 5, (e[1] / el) * 5];
      const arm = ([sx, sy]) => [cxa + sx * inn[0], 14 + sy * inn[1], cxa + sx * e[0], 14 + sy * e[1]];
      const dirs = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
      const plus = [
        [cxa, 14 - 5.6, cxa, 14 - 9.4],
        [cxa, 14 + 5.6, cxa, 14 + 9.4],
        [cxa - 5.6, 14, cxa - 6.55, 14],
        [cxa + 5.6, 14, cxa + 6.55, 14],
      ];
      const w = LK.w + 2.6 + 18.5;
      return {
        w,
        h: H,
        layers: [
          { c: tint(cols[0]), el: link(0, false, [1]) },
          { c: tint(cols[2]), el: link(2, false, [1, 3]) },
          { c: tint(cols[1]), el: link(1, false) },
          { c: tint(cols[3]), el: link(3, false) },
          {
            fg: true,
            el: (
              <g fill="none" strokeLinecap="round">
                {plus.map((q, i) => (
                  <path key={i} d={ln(q)} stroke={W} strokeWidth={XA} />
                ))}
                {dirs.map((q, i) => (
                  <path key={`k${i}`} d={ln(arm(q))} stroke={K} strokeWidth={XA + 1.7} />
                ))}
              </g>
            ),
          },
          ...dirs.map((q, i) => ({ c: tint(cols[4 + i]), el: <path d={ln(arm(q))} fill="none" stroke={W} strokeWidth={XA} strokeLinecap="round" /> })),
        ],
      };
    },
  },
  {
    cfg: "SO",
    from: [[10, 74], [9.5, 31]],
    name: "Fora de registro · letra pesada, uma tinta em pontos",
    idea: "Duas impressões da letra pesada: a de cima lisa, em brasa; a de baixo, deslocada, só em pontos azuis. Onde cruzam, a cor do texto.",
    draw: overprint(SILS.heavy, P.brasa, ["#19C2FF", "#3F63FF"], 2.7, (key, w, h) => halftone(key, full(w, h, "#a6a6a6"), w, h, { p: 2 })),
  },

  // ═════ RD: Red Dot ═════
  {
    cfg: "RD",
    from: [[9, 26]],
    name: "Red Dot líquido",
    idea: "Os quadradinhos do 26 derretem e se ligam: a matriz vira uma letra contínua, que continua lendo no tamanho da guia. O ponto vermelho fica.",
    draw: ({ id }) => {
      const m = 0.9;
      const w = MW + 2 * m + 0.6 + 4.8;
      const h = MH + 2 * m;
      const ctr = (c, r) => [c * MP + MS / 2, r * MP + MS / 2];
      return {
        w,
        h,
        layers: [
          {
            fg: true,
            el: (
              <>
                {morph(`o${id}`, w, h, "goo", 0.6)}
                <g filter={`url(#o${id})`}>
                  <g transform={`translate(${m} ${m})`} fill="none" stroke={W} strokeWidth="2.5" strokeLinecap="round">
                    {CELLS.map(([c, r]) => (
                      <circle key={`${c}_${r}`} cx={n(ctr(c, r)[0])} cy={n(ctr(c, r)[1])} r="1.5" fill={W} stroke="none" />
                    ))}
                    {JOINS.map(([c0, r0, c1, r1]) => (
                      <path key={`${c0}_${r0}_${c1}_${r1}`} d={ln([...ctr(c0, r0), ...ctr(c1, r1)])} />
                    ))}
                  </g>
                </g>
              </>
            ),
          },
          { c: P.red, v: [w - 4.8, h - 5, w, h], el: <circle cx={n(w - 2.4)} cy={n(h - 2.4 - 0.25)} r="2.4" fill={W} /> },
        ],
      };
    },
  },
  {
    cfg: "RD",
    from: [[9, 26]],
    name: "Painel redondo",
    idea: "O 26 dentro de um painel: um disco de pontinhos coloridos que encolhem até a borda, com o SX aceso na cor do texto e o ponto vermelho no fim.",
    draw: ({ site }) => {
      const q = 3.4;
      const m = 1.5;
      const on = new Set(CELLS.map(([c, r]) => `${c + 1}_${r + 3}`));
      const offs = [];
      const ons = [];
      for (let r = 0; r < 13; r += 1) {
        for (let c = 0; c < 13; c += 1) {
          const key = `${c}_${r}`;
          const x = n(m + c * q);
          const y = n(m + r * q);
          if (on.has(key)) ons.push(<circle key={key} cx={x} cy={y} r={site ? 1.64 : 1.34} fill={W} />);
          else if (!(c === 12 && r === 9)) {
            const rr = 0.72 * (1 - (Math.hypot(c - 6, r - 6) / 7.1) ** 2);
            if (rr > 0.14) offs.push(<circle key={key} cx={x} cy={y} r={n(rr)} fill={W} />);
          }
        }
      }
      const side = 2 * m + 12 * q;
      const dx = m + 12 * q;
      const dy = m + 9 * q;
      return {
        w: side,
        h: side,
        layers: [
          { c: P.sol, el: offs },
          { fg: true, el: ons },
          { c: P.red, v: [dx - 1.6, dy - 1.6, dx + 1.6, dy + 1.6], el: <circle cx={n(dx)} cy={n(dy)} r="1.6" fill={W} /> },
        ],
      };
    },
  },
  {
    cfg: "RD",
    from: [[9, 26], [10, 76]],
    name: "Pixels com rastro",
    idea: "O 26 com a sombra longa do 76: cada quadradinho deixa um rastro vermelho que apaga, como cometa.",
    draw: ({ id, site }) => {
      const len = 7;
      const w = DOT_X + 4.4 + len * 0.9;
      const h = MH + len * 0.9;
      const all = (
        <>
          {squares(CELLS, site)}
          {dotSq}
        </>
      );
      return {
        w,
        h,
        layers: [
          {
            c: P.red,
            relief: "none",
            el: (
              <>
                {trailFilter(`tr${id}`, w, h, { len, q: 0.975 })}
                {morph(`g${id}`, w, h, "gap", 0.55)}
                <g filter={`url(#tr${id})`}>
                  {full(w, h, K)}
                  {all}
                </g>
                <g filter={`url(#g${id})`}>{all}</g>
              </>
            ),
          },
          { fg: true, el: squares(CELLS, site) },
          { c: P.red, v: DOT_V, el: dotSq },
        ],
      };
    },
  },
  {
    cfg: "RD",
    from: [[9, 26], [10, 77]],
    name: "Pixels em camadas",
    idea: "O 26 em blocos: atrás de cada quadradinho, quatro camadas de cor deslocadas dão espessura à matriz.",
    draw: ({ site }) => {
      const d = 0.95;
      const N = SUNSET4.length;
      const w = DOT_X + 4.4 + N * d;
      const h = MH + N * d;
      const all = (
        <>
          {squares(CELLS, site)}
          {dotSq}
        </>
      );
      const layers = [];
      for (let k = N; k >= 1; k -= 1) layers.push({ c: tint(SUNSET4[k - 1]), el: <g transform={`translate(${n(k * d)} ${n(k * d)})`}>{all}</g> });
      layers.push({ fg: true, el: squares(CELLS, site) }, { c: P.red, v: DOT_V, el: dotSq });
      return { w, h, layers };
    },
  },

  // ═════ RO: rota ═════
  {
    cfg: "RO",
    from: [[8, 19], [9, 26]],
    name: "Rota em contas",
    idea: "O traço único do 19 vira um colar: as contas crescem do começo ao destino e mudam de cor ao longo do caminho, do laranja ao violeta.",
    draw: ({ site }) => {
      const size = (s) => (site ? 1.2 : 0.8) + (site ? 1.15 : 1.5) * (s / RT.len) ** 0.85;
      const beads = [];
      let s = 6.7;
      while (s < RT.len - 3.7 - size(s) - 0.4) {
        const [x, y] = RT.at(s);
        beads.push([x, y, size(s), s / RT.len]);
        s += size(s) + size(s + 2.2 * size(s)) + 0.42;
      }
      beads.push([RT.xE, RT.yE, 3.7, 1]);
      const dots = (col) => beads.map(([x, y, r, t], i) => <circle key={i} cx={n(x)} cy={n(y)} r={n(r)} fill={col ? ramp(P.sol, t) : W} />);
      return {
        w: RT.xE + 3.7 + ROX,
        h: RT.yE + 3.7,
        layers: [
          {
            raw: <g transform={`translate(${ROX} 0)`}>{dots(true)}</g>,
            el: (
              <g transform={`translate(${ROX} 0)`}>
                {dots(false)}
                <path d={ln(RT.fwd)} fill="none" stroke={K} strokeWidth="7" strokeLinecap="round" />
              </g>
            ),
          },
          {
            fg: true,
            el: (
              <g transform={`translate(${ROX} 0)`} fill="none">
                <circle cx={n(RT.p0[0])} cy={n(RT.p0[1])} r="3.2" stroke={W} strokeWidth="1.9" />
                <path d={ln(RT.fwd)} stroke={W} strokeWidth="4.6" strokeLinecap="round" />
              </g>
            ),
          },
        ],
      };
    },
  },
  {
    cfg: "RO",
    from: [[8, 19], [10, 76]],
    name: "Rota gorda inflada",
    idea: "O 19 com o peso da letra gorda: o mesmo traço único, grosso e cheio de ar, saindo do anel e chegando no ponto.",
    draw: ({ id }) => {
      const t = 7;
      const r = route(t, 5.6);
      const ox = 1.7;
      const w = r.xE + 4.9 + ox;
      const h = r.yE + 4.9;
      const at = `translate(${ox} 0)`;
      return {
        w,
        h,
        layers: [
          {
            c: P.sol,
            relief: "puff",
            el: (
              <g transform={at} fill="none" strokeLinejoin="round">
                <path d={r.main} stroke={W} strokeWidth={t} />
                <circle cx={n(r.p0[0])} cy={n(r.p0[1])} r="6.3" fill={K} />
                <path d={ln(r.fwd)} stroke={K} strokeWidth={t + 2.4} strokeLinecap="round" />
                <path d={ln(r.fwd)} stroke={W} strokeWidth={t} strokeLinecap="round" />
                <circle cx={n(r.xE)} cy={n(r.yE)} r="4.9" fill={W} />
              </g>
            ),
          },
          { fg: true, el: <circle transform={at} cx={n(r.p0[0])} cy={n(r.p0[1])} r="3.9" fill="none" stroke={W} strokeWidth="2.3" /> },
          glint(
            id,
            w,
            h,
            <g transform={at}>
              <path d={r.main} transform="translate(-1.2 -1.4)" strokeDasharray={`${n(r.R * rad(92))} 400`} strokeDashoffset={n(-(r.L1 + r.R * rad(104)))} strokeWidth="1.2" />
              <path d={ln(r.fwd)} transform="translate(-1.35 -1.35)" pathLength="100" strokeDasharray="20 300" strokeDashoffset="-62" strokeWidth="1.2" />
              <circle cx={n(r.xE - 1.7)} cy={n(r.yE - 1.9)} r="0.9" fill={W} stroke="none" />
            </g>
          ),
        ],
      };
    },
  },
  {
    cfg: "RO",
    from: [[8, 19]],
    name: "Rota que engrossa",
    idea: "O 19 com fade de espessura: o traço nasce fino no anel, engrossa pelo caminho e muda de cor até virar o ponto de chegada.",
    draw: () => {
      const size = (s) => 1 + 1.9 * (s / RT.len) ** 1.15;
      const beads = [];
      for (let s = 4.6; s < RT.len; s += 0.22) {
        const [x, y] = RT.at(s);
        beads.push([x, y, size(s), s / RT.len]);
      }
      beads.push([RT.xE, RT.yE, 4.3, 1]);
      const cols = ["#FFB52E", "#FF6A1F", "#FF2D6B", "#B02BFF"];
      const dots = (col) => beads.map(([x, y, r, t], i) => <circle key={i} cx={n(x)} cy={n(y)} r={n(r)} fill={col ? ramp(cols, t) : W} />);
      return {
        w: RT.xE + 4.3 + ROX,
        h: RT.yE + 4.3,
        layers: [
          {
            raw: <g transform={`translate(${ROX} 0)`}>{dots(true)}</g>,
            el: (
              <g transform={`translate(${ROX} 0)`}>
                {dots(false)}
                <path d={ln(RT.fwd)} fill="none" stroke={K} strokeWidth="7" strokeLinecap="round" />
              </g>
            ),
          },
          {
            fg: true,
            el: (
              <g transform={`translate(${ROX} 0)`} fill="none">
                <circle cx={n(RT.p0[0])} cy={n(RT.p0[1])} r="2.9" stroke={W} strokeWidth="1.7" />
                <path d={ln(RT.fwd)} stroke={W} strokeWidth="4.6" strokeLinecap="round" />
              </g>
            ),
          },
        ],
      };
    },
  },

  // ═════ FC: facetado ═════
  {
    cfg: "FC",
    from: [[9.5, 31]],
    name: "Origami",
    idea: "A letra chanfrada do 31 dobrada como fita de papel: cada trecho reto é uma face, com luz ou sombra conforme a dobra, do azul-céu ao rosa.",
    draw: ({ id }) => ({ w: TW, h: H, layers: faceted(["#19C2FF", "#3F63FF", "#A23BFF", "#FF3D9A"], SILS.octa(id).el, OCTA_POLYS, OCTA_VALS) }),
  },
  {
    cfg: "FC",
    from: [[9.5, 31]],
    name: "Origami + pirâmide",
    idea: "O S em fita dobrada e, no lugar do X, uma pirâmide vista de cima: quatro faces de tons diferentes, e o X é o vão entre elas.",
    draw: () => {
      const x0 = SW + 2.6;
      const tri = pyramid(x0 + 13, 14, 13, 1.25);
      const sPath = (
        <>
          <path d="M17.1 3.1H6.6L3.1 6.6V10.5L6.6 14H10.5L14 17.5V21.4L10.5 24.9H0" fill="none" stroke={W} strokeWidth={T} strokeLinejoin="miter" />
          {S_CUTS}
        </>
      );
      const base = (
        <>
          {sPath}
          {tri.map((q, i) => (
            <polygon key={i} points={pts(q)} fill={W} />
          ))}
        </>
      );
      return { w: x0 + 26, h: H, layers: faceted(P.brasa, base, [...S_FACETS, ...tri], [...S_TONE, -0.18, 0.2, 0.36, 0.05]) };
    },
  },

  // ═════ MX: misturas ═════
  {
    cfg: "MX",
    from: [[9, 26], [10, 77]],
    name: "O ponto virou o X",
    idea: "O S em quadradinhos do 26 e, no lugar do X, o X almofada do 77 em vermelho e inflado: o ponto vermelho cresceu até virar a letra.",
    draw: ({ id, site }) => {
      const sw = 4 * MP + MS;
      const cx = sw + 2.6 + HR;
      const cy = MH / 2;
      const w = sw + 2.6 + 2 * HR;
      return {
        w,
        h: MH,
        layers: [
          { fg: true, el: squares(CELL_S, site) },
          { c: P.red, v: [cx - HR, cy - HR, cx + HR, cy + HR], relief: "puff", el: hotX(cx, cy) },
          glint(id, w, MH, glHot(cx, cy)),
        ],
      };
    },
  },
  {
    cfg: "MX",
    from: [[10, 51], [10, 76]],
    name: "Fade de tinta · letra gorda",
    idea: "Uma letra, duas tintas: a cor do texto em cima se desfaz em pontos na diagonal e deixa aparecer a cor que está por baixo.",
    draw: ({ id }) => ({
      w: PW,
      h: H,
      layers: [
        { c: P.sol, el: fat() },
        { fg: true, el: within(id, fat(), halftone(`h${id}`, fadeField(`h${id}`, PW, H, [3, 0, PW - 4, H], [[0.16, "#fff"], [0.9, "#000"]]), PW, H, { p: 2.2 }), PW, H) },
      ],
    }),
  },
  {
    cfg: "MX",
    from: [[9.5, 46], [10, 77]],
    name: "S de elos + X almofada",
    idea: "O S oco do 46, na cor do texto, ao lado do X almofada do 77 inflado e em cor: o vazado contra o cheio.",
    draw: ({ id }) => {
      const cx = LK.w + 2.2 + HR;
      const w = LK.w + 2.2 + 2 * HR;
      return {
        w,
        h: H,
        layers: [
          { fg: true, el: linksS() },
          { c: ["#FF7A2E", "#FF2D6B", "#B02BFF"], v: [cx - HR, 14 - HR, cx + HR, 14 + HR], relief: "puff", el: hotX(cx) },
          glint(id, w, H, glHot(cx)),
        ],
      };
    },
  },
  {
    cfg: "MX",
    from: [[9.5, 46], [10, 74]],
    name: "Elos e arcos com sombra em fade",
    idea: "O par do 46 na cor do texto com a sombra longa do 74, agora em fade suave do azul-céu ao violeta.",
    draw: longShadow(SILS.linksArcs, { c: P.eletrico, mode: "soft", len: 10 }),
  },
];

// paleta da home: a do site preto e branco com o vermelho (kit 7)
export const V11 = LIST.map((s) => ({ src: 7, ...s }));

/** Kit de origem de um logo da leva 11 (paleta da home). */
export const v11Source = (kit) => KITS[V11[kit.id - 1].src - 1];

/** O logo da leva 11, com o acabamento. */
export const Finished11 = ({ kit, size }) => <Finish11 specs={V11} kit={kit} size={size} />;

// preenchimentos simples, para a versão de site: liso, ou um fade liso (sem pontos)
const texSolid = (key, w, h) => full(w, h, W);
const texFade = (v, stops) => (key, w, h) => fadeField(key, w, h, v(w, h), stops);

// peças reaproveitadas pela leva 13 (as selecionadas, com a cor padronizada)
export { under, longShadow, SILS, stippleFade, texSolid, texFade };

export default Finished11;
