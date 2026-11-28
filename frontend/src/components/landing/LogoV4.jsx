import React from "react";

/**
 * Leva 4 do catálogo: "SX" + o símbolo em DEGRADÊ.
 *
 *  - modo "x": o símbolo já é um X (Striped X, Weave, Meet…), então ele
 *    ENTRA NO LUGAR do X: S + símbolo, mesma altura, mesma linha de base.
 *  - modo "u": o símbolo fica POR BAIXO das letras SX, centrado.
 *  - modo "r" / "l": o símbolo fica AO LADO (direita / esquerda), entrando
 *    um pouco por baixo das letras.
 *
 * Tudo cabe num quadrado 48×48. As letras ficam em cor sólida; o símbolo
 * recebe um degradê contínuo. Onde o símbolo passa por baixo das letras,
 * ele é recortado com uma folga em volta delas, para a leitura ficar limpa.
 */

// Mede a tinta real das letras (em fração do tamanho da fonte)
const FALLBACK = {
  S: { l: -0.04, r: 0.62, a: 0.73, d: 0.01 },
  X: { l: -0.01, r: 0.67, a: 0.72, d: 0 },
};
export const useCaps = (spec) => {
  const [caps, setCaps] = React.useState(FALLBACK);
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
      if (live) setCaps({ S: m("S"), X: m("X") });
    };
    if (document.fonts && document.fonts.load) document.fonts.load(font, "SX").then(measure, measure);
    else measure();
    return () => {
      live = false;
    };
  }, [spec]);
  return caps;
};

// O símbolo vira uma máscara (branco = aparece); os tons secundários viram transparência
export const TONES = { a: "#fff", b: "#fff", c: "#fff", ob: 0.78, oc: 0.55, bg: "#000" };

const C = 16; // altura das letras, na unidade de construção
const SAFE = 41; // lado útil dentro do quadrado 48×48
const CUT = 1; // folga em volta das letras quando o símbolo passa por baixo

export const Layered = ({ kit, size, mono = false }) => {
  const id = React.useId().replace(/:/g, "");
  const v = kit.v4;
  const spec = v.s || kit.s2;
  const caps = useCaps(spec);

  // ── letras ──
  const f = C / caps.X.a; // tamanho da fonte para a altura de caixa-alta valer C
  const wS = (caps.S.l + caps.S.r) * f;
  const wX = (caps.X.l + caps.X.r) * f;
  const isX = v.m === "x";
  const track = v.tr ?? C * 0.05;
  const wL = isX ? wS : wS + track + wX;
  const xL = -wL / 2;

  // ── símbolo ──
  let U;
  let cx;
  let cy = v.dy || 0;
  if (isX) {
    U = C * (v.k || 1);
    cx = wL / 2 + (v.gap ?? C * 0.09) + U / 2;
  } else if (v.m === "u") {
    U = v.U;
    cx = v.dx || 0;
  } else {
    U = v.U;
    cx = v.m === "r" ? wL / 2 - v.ov + U / 2 : -wL / 2 + v.ov - U / 2;
    if (v.va === "b") cy = C / 2 - U / 2;
  }
  const [b0, b1] = v.box || [6, 42];
  const sc = U / (b1 - b0);
  const place = `translate(${cx - U / 2 - b0 * sc} ${cy - U / 2 - b0 * sc}) scale(${sc})`;

  // ── encaixe no quadrado ──
  const minX = Math.min(xL, cx - U / 2);
  const maxX = Math.max(wL / 2, cx + U / 2);
  const minY = Math.min(-C / 2, cy - U / 2);
  const maxY = Math.max(C / 2, cy + U / 2);
  const k = SAFE / Math.max(maxX - minX, maxY - minY);
  const fit = `translate(${24 - (k * (minX + maxX)) / 2} ${24 - (k * (minY + maxY)) / 2}) scale(${k})`;

  const font = {
    fontFamily: spec.f,
    fontWeight: spec.w,
    fontStyle: spec.i ? "italic" : "normal",
    fontSize: f,
    style: spec.st,
  };
  const glyphs = (props) => (
    <>
      <text {...font} {...props} x={xL + caps.S.l * f} y={C / 2}>
        S
      </text>
      {!isX && (
        <text {...font} {...props} x={xL + wS + track + caps.X.l * f} y={C / 2}>
          X
        </text>
      )}
    </>
  );

  return (
    <svg viewBox="0 0 48 48" style={{ display: "block", width: size, height: size, overflow: "visible", flexShrink: 0 }} aria-hidden="true">
      <defs>
        <linearGradient id={`g${id}`} gradientUnits="userSpaceOnUse" x1={cx - U / 2} y1={cy - U / 2} x2={cx + U / 2} y2={cy + U / 2}>
          {mono ? (
            <>
              <stop offset="0" stopColor="currentColor" stopOpacity="0.95" />
              <stop offset="1" stopColor="currentColor" stopOpacity="0.4" />
            </>
          ) : (
            <>
              <stop offset="0" stopColor={v.g[0]} />
              <stop offset="1" stopColor={v.g[1]} />
            </>
          )}
        </linearGradient>
        <mask id={`m${id}`} maskUnits="userSpaceOnUse" x={minX - 6} y={minY - 6} width={maxX - minX + 12} height={maxY - minY + 12}>
          <g transform={place}>{kit.mark(TONES)}</g>
          {!isX && glyphs({ fill: "#000", stroke: "#000", strokeWidth: CUT * 2, strokeLinejoin: "round" })}
        </mask>
      </defs>
      <g transform={fit}>
        <rect x={cx - U / 2 - 4} y={cy - U / 2 - 4} width={U + 8} height={U + 8} fill={`url(#g${id})`} mask={`url(#m${id})`} />
        {glyphs({ fill: "currentColor" })}
      </g>
    </svg>
  );
};

export default Layered;
