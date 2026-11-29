import React from "react";
import { useTheme } from "next-themes";
import { Layered } from "./LogoV4";
import { Built } from "./LogoV5";
import { Mixed } from "./LogoV6";
import { Remix, v7Source } from "./LogoV7";
import { Finished, siteSrc } from "./LogoV8";
import { Finished9, v9Source } from "./LogoV9";
import { Finished9b, v9bSource } from "./LogoV9b";
import { Finished10, v10Source } from "./LogoV10";
import { Finished11, v11Source } from "./LogoV11";
import { Finished12, v12Source } from "./LogoV12";
import { Finished13, v13Source } from "./LogoV13";
import { Finished14, v14Source } from "./LogoV14";
import { Finished15, v15Source } from "./LogoV15";
import { Finished16, v16Source } from "./LogoV16";
import { Finished17, v17Source } from "./LogoV17";

/**
 * Marca PROVISÓRIA — o logo definitivo ainda vai ser decidido.
 * Usa a mesma letra de quadradinhos (Doto) da palavra de destaque do
 * título, com o ponto vermelho.
 */
const DOT = {
  display: "inline-block",
  width: "0.16em",
  height: "0.16em",
  borderRadius: "50%",
  background: "hsl(var(--accent))",
  marginLeft: "0.06em",
};

const matrix = {
  fontFamily: "'Doto', monospace",
  fontWeight: 900,
  lineHeight: 1,
  letterSpacing: "-0.02em",
  userSelect: "none",
};

/** Nome por extenso, para a navegação e o rodapé. */
export const Wordmark = ({ size = 24, className = "" }) => (
  <span
    className={`inline-flex items-baseline ${className}`}
    role="img"
    aria-label="SevenX"
    style={{ ...matrix, fontSize: size }}
  >
    SEVENX
    <span style={DOT} />
  </span>
);

/** A marca usada como roteador no gráfico do hero. Sem fundo: as letras direto sobre a página. */
export const LogoTile = ({ size = 58 }) => (
  <span
    aria-hidden="true"
    className="inline-flex items-center justify-center"
    style={{ width: size, height: size, color: "hsl(var(--foreground))" }}
  >
    <span className="inline-flex items-baseline" style={{ ...matrix, fontSize: size * 0.6 }}>
      SX
      <span style={{ ...DOT, width: "0.14em", height: "0.14em" }} />
    </span>
  </span>
);

/**
 * Versões do catálogo (ficam todas guardadas; ?v=N na URL escolhe):
 *   1 = o símbolo compõe o S (expoente, canto, vazado...)
 *   2 = S à esquerda e símbolo fundidos numa peça só (sobrepostos, três tons)
 *   3 = bloco quadrado em grade: S à esquerda, símbolo sobre o x à direita
 *   4 = SX + símbolo em degradê por baixo ou ao lado; símbolo-X entra no lugar do X
 *   5 = SX construído: elementos que já são o S e o X, no lugar das letras
 *   6 = leva 4 combinada com a leva 5 (letras de fonte, símbolos e construções misturados)
 *   7 = Halftone e os dez favoritos da leva 4, redesenhados com as construções da leva 5
 *   8 = os logos da leva 7 com acabamento só no logo (grão, luz, relevo), exportados em PNG
 *   9 = os 20 kits que sobraram da leva 4 + ideias livres, já com o acabamento da leva 8
 * 9.5 = a antiga leva 10: união das texturizadas (leva 8) com a leva 9, 48 combinações
 *  10 = a leva 0 (os símbolos sem letra) mesclada com a leva 9, sempre em duas cores
 *  11 = aprofundamento dos dez escolhidos: cores livres, formas novas, fades e texturas
 *  12 = versão final de cada escolhido: o mesmo desenho, só com refinamento (lustre, brilho, cor)
 *  13 = as selecionadas no mediakit, com a cor padronizada no vermelho/rosa
 *  14 = as mesmas selecionadas, padronizadas em preto e branco (logo, banner e site)
 *  15 = a versão 1 com elementos da fonte do site (os quadradinhos), em preto e branco
 *  16 = O LOGO: a versão do pódio com os pontinhos da fonte em vermelho
 *  17 = o logo a 100%: as mesmas letras e pontinhos, com os ajustes que faltavam
 */
export const KIT_VERSIONS = [
  [1, "Símbolo compondo o S"],
  [2, "S e símbolo fundidos numa peça só"],
  [3, "Bloco em grade: S + símbolo sobre o x"],
  [4, "SX + símbolo em degradê (por baixo ou ao lado)"],
  [5, "SX construído: elementos no lugar das letras"],
  [6, "Leva 4 + leva 5 combinadas, em cinco configurações"],
  [7, "Halftone e os dez favoritos, redesenhados juntos"],
  [8, "Leva 7 com acabamento só no logo (PNG), vista como ícone de guia"],
  [9, "Os 20 que sobraram + ideias livres, já com acabamento (PNG)"],
  [9.5, "A antiga leva 10: texturizadas (leva 8) × leva 9"],
  [10, "Leva 0 (símbolos) mesclada com a leva 9, em duas cores"],
  [11, "Aprofundamento dos escolhidos: cores, formas, fades e texturas novas"],
  [12, "Versão final de cada escolhido: o mesmo desenho, só refinado"],
  [13, "As selecionadas no mediakit, com a cor padronizada no vermelho/rosa"],
  [14, "As selecionadas, padronizadas em preto e branco"],
  [15, "A versão 1 com elementos da fonte do site (quadradinhos)"],
  [16, "O logo: a versão do pódio com os pontinhos da fonte em vermelho"],
  [17, "O logo a 100%: os ajustes que faltavam"],
];
export const KIT_VERSION = (() => {
  const v = Number(new URLSearchParams(window.location.search).get("v"));
  return KIT_VERSIONS.some(([n]) => n === v) ? v : 17;
})();

/** Kit que dá a paleta da home. A versão vem do próprio kit (o logo do site) ou, sem ela, da URL. */
export const themeKit = (kit) => {
  const V = kit.v || KIT_VERSION;
  const src = { 17: v17Source, 16: v16Source, 15: v15Source, 14: v14Source, 13: v13Source, 12: v12Source, 11: v11Source, 10: v10Source, 9.5: v9bSource, 9: v9Source }[V];
  return src ? src(kit) : V >= 7 ? v7Source(kit) : kit;
};

const MONO = { a: "currentColor", b: "currentColor", c: "currentColor", ob: 0.5, oc: 0.28 };
const fgOr = (c) => (c === "fg" ? "currentColor" : c);

/** O símbolo puro (SVG 48×48). halo = contorno na cor do fundo, para separar camadas. */
const SymbolSvg = ({ kit, mono, colors, markBg, halo, style }) => {
  const id = React.useId().replace(/:/g, "");
  const src = colors || kit.colors;
  const useGrad = !mono && !colors && kit.grad;
  let pal = MONO;
  if (!mono && src) {
    pal = { a: fgOr(src.a), b: fgOr(src.b || src.a), c: fgOr(src.c || src.b || src.a), ob: 1, oc: 1 };
  }
  const p = { ...pal, a: useGrad ? `url(#g${id})` : pal.a, bg: markBg };
  return (
    <svg viewBox="-4 -4 56 56" style={{ display: "block", overflow: "visible", ...style }} aria-hidden="true">
      <defs>
        {useGrad && (
          <linearGradient id={`g${id}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor={kit.grad[0]} />
            <stop offset="1" stopColor={kit.grad[1]} />
          </linearGradient>
        )}
        {halo && (
          <filter id={`h${id}`} x="-20%" y="-20%" width="140%" height="140%">
            <feMorphology in="SourceAlpha" operator="dilate" radius="3" result="d" />
            <feFlood style={{ floodColor: markBg }} result="f" />
            <feComposite in="f" in2="d" operator="in" result="o" />
            <feMerge>
              <feMergeNode in="o" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        )}
      </defs>
      <g filter={halo ? `url(#h${id})` : undefined}>{kit.mark(p)}</g>
    </svg>
  );
};

// Composições S + símbolo. Tudo em "em" dentro de uma caixa 1×1.
//   s: [tamanho, centroX, centroY]   m (símbolo): [tamanho, centroX, centroY]
const LAYOUTS = {
  exponent: { s: [0.9, 0.38, 0.55], m: [0.36, 0.8, 0.22] },
  corner: { s: [0.94, 0.42, 0.56], m: [0.5, 0.75, 0.27], halo: true },
  tail: { s: [0.84, 0.34, 0.54], m: [0.46, 0.76, 0.52], halo: true },
  foot: { s: [0.92, 0.42, 0.5], m: [0.44, 0.76, 0.74], halo: true },
  lead: { s: [0.84, 0.66, 0.54], m: [0.46, 0.24, 0.52], halo: true },
  under: { s: [1.12, 0.5, 0.56], sTone: 0.36, m: [0.54, 0.5, 0.5], halo: true },
  outline: { s: [1.1, 0.5, 0.56], sOutline: true, m: [0.5, 0.5, 0.5], halo: true },
  carve: { m: [1, 0.5, 0.5], s: [0.62, 0.5, 0.53], sBg: true },
  inside: { m: [1, 0.5, 0.5], s: [0.34, 0.5, 0.52] },
};

/** S + símbolo, sem moldura. size = lado da caixa em px. */
const Combo = ({ kit, size, mono, colors, markBg }) => {
  const spec = kit.s;
  const L = LAYOUTS[spec.layout];
  const [ss, sx, sy] = L.s;
  const [ms, mx, my] = L.m;
  const k = spec.k || 1;

  let sStyle = {};
  if (L.sOutline) sStyle = { WebkitTextFillColor: "transparent", WebkitTextStroke: "0.028em currentColor" };
  if (L.sBg) sStyle = { color: markBg };
  if (spec.stripes) {
    sStyle = {
      WebkitTextFillColor: "transparent",
      backgroundImage: "repeating-linear-gradient(currentColor 0 0.085em, transparent 0.085em 0.13em)",
      WebkitBackgroundClip: "text",
      backgroundClip: "text",
    };
  }

  const letter = (
    <span
      key="s"
      style={{
        position: "absolute",
        left: `${sx}em`,
        top: `${sy}em`,
        transform: "translate(-50%, -50%)",
        lineHeight: 1,
        fontFamily: spec.f,
        fontWeight: spec.w,
        fontStyle: spec.i ? "italic" : "normal",
        opacity: L.sTone || 1,
        ...(spec.st || {}),
        ...sStyle,
      }}
    >
      <span style={{ fontSize: `${ss * k}em` }}>S</span>
    </span>
  );
  const symbol = (
    <span
      key="m"
      style={{
        position: "absolute",
        left: `${mx - ms / 2}em`,
        top: `${my - ms / 2}em`,
        width: `${ms}em`,
        height: `${ms}em`,
      }}
    >
      <SymbolSvg kit={kit} mono={mono} colors={colors} markBg={markBg} halo={L.halo} style={{ width: "100%", height: "100%" }} />
    </span>
  );
  // nas composições "carve"/"inside" o S fica por cima do símbolo
  const sOnTop = spec.layout === "carve" || spec.layout === "inside";

  return (
    <span style={{ position: "relative", display: "block", width: "1em", height: "1em", fontSize: size, userSelect: "none" }}>
      {sOnTop ? [symbol, letter] : [letter, symbol]}
    </span>
  );
};

/**
 * Versão 2: S à esquerda e símbolo fundidos numa peça só (um único SVG).
 *  - o S usa a mesma cor — ou o mesmo degradê, contínuo — do símbolo
 *  - o símbolo entra por cima da ponta direita do S, num tom mais leve
 *  - onde os dois se cruzam aparece um terceiro tom, como tinta sobreposta
 * size = lado do quadrado em px (o logo é sempre 1:1).
 */
// Tudo cabe num QUADRADO 48×48 (o logo é sempre 1:1).
// fs: tamanho da letra · end: onde o texto termina · base: linha de base
// sc/tx/ty: escala e posição do símbolo, que entra por cima da última letra
const FUSED_GEO = {
  S: { fs: 42, end: 27, base: 39, track: 0, sc: 0.83, tx: 13, ty: 4.1 },
};
const WHITE_MASK = { a: "#fff", b: "#fff", c: "#fff", ob: 1, oc: 1, bg: "#000" };

const Fused = ({ kit, size, mono, colors, markBg }) => {
  const G = FUSED_GEO.S;
  const id = React.useId().replace(/:/g, "");
  const spec = kit.s2;
  const src = mono ? null : colors || kit.colors;
  const grad = !mono && !colors && kit.grad;

  let pal = MONO;
  if (src) pal = { a: fgOr(src.a), b: fgOr(src.b || src.a), c: fgOr(src.c || src.b || src.a), ob: 1, oc: 1 };
  const ink = grad ? `url(#g${id})` : pal.a;
  const p = { ...pal, a: ink, bg: markBg };
  // cor sólida para o tom do cruzamento (degradê/variável não serve de tinta)
  const cross = typeof markBg === "string" && !markBg.includes("gradient") ? markBg : "#000";

  const place = `translate(${G.tx} ${G.ty}) scale(${G.sc})`;
  const text = {
    x: G.end,
    y: G.base,
    textAnchor: "end",
    fontFamily: spec.f,
    fontWeight: spec.w,
    fontStyle: spec.i ? "italic" : "normal",
    fontSize: G.fs * (spec.k || 1),
    letterSpacing: G.track,
    style: spec.st,
  };

  return (
    <svg
      viewBox="0 0 48 48"
      style={{ display: "block", height: size, width: size, overflow: "visible", flexShrink: 0 }}
      aria-hidden="true"
    >
      <defs>
        {grad && (
          <linearGradient id={`g${id}`} gradientUnits="userSpaceOnUse" x1="0" y1="8" x2="48" y2="40">
            <stop offset="0" stopColor={kit.grad[0]} />
            <stop offset="1" stopColor={kit.grad[1]} />
          </linearGradient>
        )}
        <mask id={`m${id}`} maskUnits="userSpaceOnUse" x="-8" y="-8" width="64" height="64">
          <g transform={place}>{kit.mark(WHITE_MASK)}</g>
        </mask>
      </defs>
      {/* 1. o S, cheio */}
      <text {...text} fill={ink}>
        S
      </text>
      {/* 2. o símbolo por cima, num tom mais leve */}
      <g transform={place} opacity="0.62">
        {kit.mark(p)}
      </g>
      {/* 3. o cruzamento: a parte do S coberta pelo símbolo ganha um terceiro tom */}
      <text {...text} fill={cross} opacity="0.2" mask={`url(#m${id})`}>
        S
      </text>
    </svg>
  );
};

// ── Versão 3: bloco construído (S + símbolo sobre o x) ─────────────
// Mede a TINTA real das letras (não a caixa da fonte), para alinhar as
// bordas com precisão em qualquer fonte.
const INK_FALLBACK = {
  S: { l: -0.04, r: 0.62, a: 0.72, d: 0.01 },
  x: { l: -0.01, r: 0.53, a: 0.52, d: 0 },
};
const useInk = (spec) => {
  const [ink, setInk] = React.useState(INK_FALLBACK);
  React.useEffect(() => {
    let live = true;
    const font = `${spec.i ? "italic " : ""}${spec.w} 200px ${spec.f}`;
    const measure = () => {
      const c = document.createElement("canvas").getContext("2d");
      c.font = font;
      if (spec.st && spec.st.fontStretch && "fontStretch" in c) c.fontStretch = "expanded";
      const m = (ch) => {
        const t = c.measureText(ch);
        return {
          l: t.actualBoundingBoxLeft / 200,
          r: t.actualBoundingBoxRight / 200,
          a: t.actualBoundingBoxAscent / 200,
          d: t.actualBoundingBoxDescent / 200,
        };
      };
      if (live) setInk({ S: m("S"), x: m("x") });
    };
    if (document.fonts && document.fonts.load) document.fonts.load(font, "Sx").then(measure, measure);
    else measure();
    return () => {
      live = false;
    };
  }, [spec]);
  return ink;
};

/**
 * Bloco quadrado construído em grade:
 *   ┌────┬─────┐   S ocupa a altura toda, à esquerda;
 *   │    │ sím │   à direita, o símbolo fica sobre o x.
 *   │ S  ├─────┤   Topo do símbolo = topo do S, pé do x = pé do S,
 *   │    │  x  │   e o mesmo respiro (GAP) separa as três peças.
 *   └────┴─────┘
 * Uma cor só (ou um degradê contínuo); o x fica um tom abaixo, para a
 * leitura ser S → símbolo → x.
 */
const Block = ({ kit, size, mono, colors, markBg }) => {
  const id = React.useId().replace(/:/g, "");
  const spec = kit.s2;
  const ink = useInk(spec);
  const src = mono ? null : colors || kit.colors;
  const grad = !mono && !colors && kit.grad;

  let pal = MONO;
  if (src) pal = { a: fgOr(src.a), b: fgOr(src.b || src.a), c: fgOr(src.c || src.b || src.a), ob: 1, oc: 1 };
  const fill = grad ? `url(#g${id})` : pal.a;
  const p = { ...pal, a: fill, bg: markBg };

  // grade
  const H = 30; // altura do bloco
  const GAP = 2.4; // respiro único entre as peças
  const SYM = 15.4; // lado do símbolo
  const hx = H - GAP - SYM; // altura do x
  const { S, x } = ink;
  const fS = H / (S.a + S.d);
  const wS = (S.l + S.r) * fS;
  const fx = hx / (x.a + x.d);
  const wx = (x.l + x.r) * fx;
  const col = Math.max(SYM, wx);
  const total = wS + GAP + col;
  const k = Math.min(1, 38 / total); // nunca passa da área segura do quadrado
  const X0 = -total / 2;
  const Y0 = -H / 2;
  const colLeft = X0 + wS + GAP;
  const sc = SYM / 36; // o desenho do símbolo ocupa 36 de 48 unidades

  const common = {
    fontFamily: spec.f,
    fontWeight: spec.w,
    fontStyle: spec.i ? "italic" : "normal",
    style: spec.st,
    fill,
  };

  return (
    <svg viewBox="0 0 48 48" style={{ display: "block", width: size, height: size, overflow: "visible", flexShrink: 0 }} aria-hidden="true">
      {grad && (
        <defs>
          <linearGradient id={`g${id}`} gradientUnits="userSpaceOnUse" x1={X0} y1={Y0} x2={-X0} y2={-Y0}>
            <stop offset="0" stopColor={kit.grad[0]} />
            <stop offset="1" stopColor={kit.grad[1]} />
          </linearGradient>
        </defs>
      )}
      <g transform={`translate(24 24) scale(${k})`}>
        <text {...common} x={X0 + S.l * fS} y={Y0 + S.a * fS} fontSize={fS}>
          S
        </text>
        <g transform={`translate(${colLeft + (col - SYM) / 2 - 6 * sc} ${Y0 - 6 * sc}) scale(${sc})`}>{kit.mark(p)}</g>
        <text {...common} x={colLeft + (col - wx) / 2 + x.l * fx} y={Y0 + H - x.d * fx} fontSize={fx} opacity="0.62">
          x
        </text>
      </g>
    </svg>
  );
};

/**
 * O logo como o site usa (leva 11 em diante): a versão de site, em PNG.
 * No menu e no rodapé entra recortada rente, pela altura; no lugar do quadradinho do hero
 * entra o mesmo logo, sem fundo nenhum.
 */
const SiteLogo = ({ kit, size, v, tile }) => {
  // forcedTheme: tema imposto pela URL (prints); senão, o tema escolhido no site
  const { resolvedTheme, forcedTheme } = useTheme();
  const dark = (forcedTheme || resolvedTheme) !== "light";
  if (tile) {
    // sem fundo: o logo direto sobre a página, na versão do tema
    return (
      <span role="img" aria-label="SevenX" style={{ width: size, height: size, flexShrink: 0, display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
        <img src={siteSrc(kit, dark ? "dark" : "light", v)} alt="" style={{ display: "block", width: "auto", height: "auto", maxWidth: size * 1.2, maxHeight: size, flexShrink: 0 }} />
      </span>
    );
  }
  return <img src={siteSrc(kit, dark ? "dark" : "light", v)} alt="SevenX" style={{ display: "block", height: size, width: "auto", flexShrink: 0 }} />;
};

/**
 * Logo de um kit do catálogo: símbolo + S.
 *  - variant "bare": sem moldura, nas cores do kit
 *  - variant "tile": ícone de app — quadrado na cor do kit, logo por cima
 *  - variant "symbol": só o símbolo, sem o S (referência)
 *  - mono: ignora as cores do kit e usa só fg/bg (versões preto e branco)
 */
export const KitLogo = ({ kit, size = 36, variant = "tile", mono = false, fg, bg, under, v }) => {
  // v: versão (leva) a desenhar; sem ele, vale a da URL
  const ver = v || kit.v || KIT_VERSION;
  // No site (sem cor imposta pelo catálogo), da leva 11 em diante entra a versão de site
  if (ver >= 11 && !fg && variant !== "symbol") return <SiteLogo kit={kit} size={size} v={ver} tile={variant === "tile"} />;
  // Levas 8 a 10: logo com acabamento. A textura fica só no logo; o fundo é sempre neutro.
  if (ver >= 8) {
    const Fin = ver === 17 ? Finished17 : ver === 16 ? Finished16 : ver === 15 ? Finished15 : ver === 14 ? Finished14 : ver === 13 ? Finished13 : ver === 12 ? Finished12 : ver === 11 ? Finished11 : ver === 10 ? Finished10 : ver === 9.5 ? Finished9b : ver === 9 ? Finished9 : Finished;
    if (variant === "tile") {
      return (
        <span
          role="img"
          aria-label="SevenX"
          style={{
            width: size,
            height: size,
            flexShrink: 0,
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            overflow: "hidden",
            borderRadius: size * 0.24,
            background: bg || "hsl(var(--foreground))",
            color: fg || "hsl(var(--background))",
          }}
        >
          <Fin kit={kit} size={size * 0.9} />
        </span>
      );
    }
    return (
      <span role="img" aria-label="SevenX" style={{ display: "inline-flex", flexShrink: 0, color: fg || "hsl(var(--foreground))" }}>
        <Fin kit={kit} size={size} />
      </span>
    );
  }

  // Levas 4 a 7: o logo já é colorido por dentro, sempre sobre fundo neutro
  const Full = ver === 7 ? Remix : ver === 6 ? Mixed : ver === 5 ? Built : Layered;
  if (ver >= 5 && variant === "symbol") {
    return (
      <span role="img" aria-label="SevenX" style={{ display: "inline-flex", flexShrink: 0, color: fg || "hsl(var(--foreground))" }}>
        <Full kit={kit} size={size} mono />
      </span>
    );
  }
  if (ver >= 4 && variant !== "symbol") {
    if (variant === "bare") {
      return (
        <span role="img" aria-label="SevenX" style={{ display: "inline-flex", flexShrink: 0, color: fg || "hsl(var(--foreground))" }}>
          <Full kit={kit} size={size} mono={mono} />
        </span>
      );
    }
    return (
      <span
        role="img"
        aria-label="SevenX"
        style={{
          width: size,
          height: size,
          flexShrink: 0,
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
          borderRadius: size * 0.24,
          // fundo neutro (cor do texto do site): o degradê do logo sempre contrasta
          background: bg || (mono ? "#111" : "hsl(var(--foreground))"),
          color: fg || (mono ? "#fff" : "hsl(var(--background))"),
        }}
      >
        <Full kit={kit} size={size * 0.9} mono={mono} />
      </span>
    );
  }

  if (variant === "bare" || variant === "symbol") {
    const markBg = under || "hsl(var(--background))";
    return (
      <span role="img" aria-label="SevenX" style={{ display: "inline-flex", flexShrink: 0, color: fg || "hsl(var(--foreground))" }}>
        {variant === "symbol" ? (
          <SymbolSvg kit={kit} mono={mono} markBg={markBg} style={{ width: size, height: size }} />
        ) : ver >= 2 ? (
          ver === 3 ? (
            <Block kit={kit} size={size} mono={mono} markBg={markBg} />
          ) : (
            <Fused kit={kit} size={size} mono={mono} markBg={markBg} />
          )
        ) : (
          <Combo kit={kit} size={size} mono={mono} markBg={markBg} />
        )}
      </span>
    );
  }

  const colored = !mono && kit.colors;
  const gradCss = kit.grad ? `linear-gradient(135deg, ${kit.grad[0]}, ${kit.grad[1]})` : null;
  const solid = colored ? kit.tileBg || (kit.colors.a === "fg" ? "#111111" : kit.colors.a) : null;
  const tileBg = bg || (colored ? kit.tileBg || gradCss || solid : mono ? "#111" : "hsl(var(--lx-fill))");
  const on = fg || (colored ? kit.tileOn || "#FFFFFF" : mono ? "#fff" : "hsl(var(--lx-on-fill))");
  // recortes e contornos precisam de uma cor sólida
  const markBg = bg || (colored ? kit.tileBg || (gradCss ? kit.grad[0] : solid) : mono ? "#111" : "hsl(var(--lx-fill))");

  return (
    <span
      role="img"
      aria-label="SevenX"
      style={{
        width: size,
        height: size,
        flexShrink: 0,
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
        borderRadius: size * 0.24,
        background: tileBg,
        color: on,
      }}
    >
      {ver === 3 ? (
        <Block kit={kit} size={size * 0.92} mono={!kit.tileColors || mono} colors={mono ? null : kit.tileColors} markBg={markBg} />
      ) : ver === 2 ? (
        <Fused kit={kit} size={size * 0.76} mono={!kit.tileColors || mono} colors={mono ? null : kit.tileColors} markBg={markBg} />
      ) : (
        <Combo kit={kit} size={size * 0.7} mono={!kit.tileColors || mono} colors={mono ? null : kit.tileColors} markBg={markBg} />
      )}
    </span>
  );
};

export default Wordmark;
