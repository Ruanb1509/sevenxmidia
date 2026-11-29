import React from "react";

/**
 * Catálogo de 30 logos para escolher: um SÍMBOLO geométrico combinado
 * com a letra S (ver S_SPEC). Cada um é desenhado com formas geométricas simples numa
 * caixa 48×48, a partir de ideias do produto: um caminho que se divide,
 * rotas que se cruzam, três redes, sete pontos.
 *
 * Cada símbolo recebe uma paleta p:
 *   p.a / p.b / p.c  cores (no modo mono, tudo vira currentColor)
 *   p.ob / p.oc      opacidade dos tons secundários (só pesa no mono)
 *   p.bg             cor do fundo, para os recortes
 *
 * Kits 1–10: preto e branco. 11–20: uma cor, site preto e branco.
 * 21–30: a cor do símbolo vira a paleta do site.
 * A home só usa um kit quando a URL traz ?kit=N.
 */

const rad = (deg) => (deg * Math.PI) / 180;
const pt = (r, deg, cx = 24, cy = 24) => [cx + r * Math.cos(rad(deg)), cy + r * Math.sin(rad(deg))];
const f2 = (n) => Math.round(n * 100) / 100;

// Fatias horizontais de um X (duas barras inclinadas), para o símbolo listrado
const STRIPES = (() => {
  const slope = 21 / 36;
  const rows = [
    [6, 11.5],
    [13.6, 19.1],
    [21.25, 26.75],
    [28.9, 34.4],
    [36.5, 42],
  ];
  const out = [];
  rows.forEach(([y0, y1]) => {
    const back = (y) => 8 + slope * (y - 6);
    const fwd = (y) => 29 - slope * (y - 6);
    [back, fwd].forEach((x) => {
      out.push(
        `${f2(x(y0))},${y0} ${f2(x(y0) + 11)},${y0} ${f2(x(y1) + 11)},${y1} ${f2(x(y1))},${y1}`
      );
    });
  });
  return out;
})();

const M = {
  // 01 um caminho que se abre em três
  fork: (p) => (
    <g fill="none" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M8 24H21" stroke={p.a} />
      <path d="M21 24L39 10" stroke={p.a} />
      <path d="M21 24L39 38" stroke={p.a} />
      <path d="M21 24H40" stroke={p.b} opacity={p.ob} />
    </g>
  ),
  // 02 duas rotas que se cruzam, uma passando por cima
  weave: (p) => (
    <>
      <polygon points="8,6 19,6 40,42 29,42" fill={p.a} />
      <polygon points="29,6 40,6 30.75,21.87 25.25,12.43" fill={p.b} opacity={p.ob} />
      <polygon points="19,42 8,42 17.25,26.13 22.75,35.57" fill={p.b} opacity={p.ob} />
    </>
  ),
  // 03 sete pontos (seis em volta de um)
  sevenDots: (p) => (
    <>
      <circle cx="24" cy="24" r="5" fill={p.b} opacity={p.ob} />
      {[0, 60, 120, 180, 240, 300].map((d) => {
        const [x, y] = pt(13, d - 90);
        return <circle key={d} cx={f2(x)} cy={f2(y)} r="5" fill={p.a} />;
      })}
    </>
  ),
  // 04 duas setas que se encontram
  chevrons: (p) => (
    <g fill="none" strokeWidth="7" strokeLinejoin="miter">
      <path d="M9 8L21 24L9 40" stroke={p.a} />
      <path d="M39 8L27 24L39 40" stroke={p.b} opacity={p.ob} />
    </g>
  ),
  // 05 sete raios em volta de um centro vazio
  sunburst: (p) => (
    <g stroke={p.a} strokeWidth="4.6" strokeLinecap="round">
      {[0, 1, 2, 3, 4, 5, 6].map((k) => {
        const d = -90 + (k * 360) / 7;
        const [x1, y1] = pt(8, d);
        const [x2, y2] = pt(19, d);
        return <path key={k} d={`M${f2(x1)} ${f2(y1)}L${f2(x2)} ${f2(y2)}`} />;
      })}
    </g>
  ),
  // 06 círculo recortado em X
  wedges: (p) => (
    <>
      {[0, 90, 180, 270].map((r) => (
        <path
          key={r}
          transform={`rotate(${r} 24 24)`}
          d="M24 20.9L11.98 8.88A17 17 0 0 1 36.02 8.88Z"
          fill={r === 90 ? p.b : p.a}
          opacity={r === 90 ? p.ob : 1}
        />
      ))}
    </>
  ),
  // 07 cinco quadrados formando um X
  quincunx: (p) => (
    <>
      {[
        [7, 7],
        [31, 7],
        [7, 31],
        [31, 31],
      ].map(([x, y]) => (
        <rect key={`${x}${y}`} x={x} y={y} width="10" height="10" rx="2.6" fill={p.a} />
      ))}
      <rect x="19" y="19" width="10" height="10" rx="2.6" fill={p.b} opacity={p.ob} />
    </>
  ),
  // 08 duas lâminas inclinadas, uma maior que a outra
  blades: (p) => (
    <>
      <polygon points="8,41 18,7 29,7 19,41" fill={p.a} />
      <polygon points="25,41 30.6,22 41.6,22 36,41" fill={p.b} opacity={p.ob} />
    </>
  ),
  // 09 asterisco de eixos abertos (os braços não se tocam no centro)
  asterisk: (p) => (
    <g strokeWidth="5" strokeLinecap="round">
      {[0, 45, 90, 135, 180, 225, 270, 315].map((d) => {
        const [x1, y1] = pt(7, d);
        const [x2, y2] = pt(18, d);
        return (
          <path
            key={d}
            d={`M${f2(x1)} ${f2(y1)}L${f2(x2)} ${f2(y2)}`}
            stroke={d === 315 ? p.b : p.a}
            opacity={d === 315 ? p.ob : 1}
          />
        );
      })}
    </g>
  ),
  // 10 quadrado arredondado recortado em X
  squareX: (p) => (
    <>
      <rect x="6" y="6" width="36" height="36" rx="10" fill={p.a} />
      <g stroke={p.bg} strokeWidth="4.5">
        <path d="M4 4L44 44" />
        <path d="M44 4L4 44" />
      </g>
    </>
  ),
  // 11 três faixas inclinadas, cada uma mais curta
  streaks: (p) => (
    <>
      <polygon points="11,8 43,8 39,17 7,17" fill={p.a} />
      <polygon points="11,19.5 35,19.5 31,28.5 7,28.5" fill={p.b} opacity={p.ob} />
      <polygon points="11,31 27,31 23,40 7,40" fill={p.c} opacity={p.oc} />
    </>
  ),
  // 12 X feito de listras
  stripedX: (p) => (
    <g fill={p.a}>
      {STRIPES.map((pts) => (
        <polygon key={pts} points={pts} />
      ))}
    </g>
  ),
  // 13 quatro peças: dois quartos de círculo e dois quadrados
  quadrants: (p) => (
    <>
      <path d="M23 23H6A17 17 0 0 1 23 6Z" fill={p.a} />
      <path d="M25 25H42A17 17 0 0 1 25 42Z" fill={p.a} />
      <rect x="25" y="6" width="17" height="17" rx="3" fill={p.b} opacity={p.ob} />
      <rect x="6" y="25" width="17" height="17" rx="3" fill={p.b} opacity={p.ob} />
    </>
  ),
  // 14 heptágono (sete lados) com um X vazado
  heptagon: (p) => {
    const pts = [0, 1, 2, 3, 4, 5, 6]
      .map((k) => pt(19.5, -90 + (k * 360) / 7, 24, 24.8).map(f2).join(","))
      .join(" ");
    return (
      <>
        <polygon points={pts} fill={p.a} strokeLinejoin="round" stroke={p.a} strokeWidth="3" />
        <g stroke={p.bg} strokeWidth="4.2" strokeLinecap="round">
          <path d="M17.5 18.3L30.5 31.3" />
          <path d="M30.5 18.3L17.5 31.3" />
        </g>
      </>
    );
  },
  // 15 três barras subindo, com o topo inclinado
  bars: (p) => (
    <>
      <polygon points="7,42 17,42 17,26 7,30" fill={p.c} opacity={p.oc} />
      <polygon points="19,42 29,42 29,16 19,20" fill={p.b} opacity={p.ob} />
      <polygon points="31,42 41,42 41,6 31,10" fill={p.a} />
    </>
  ),
  // 16 rota: de um ponto a outro
  route: (p) => (
    <>
      <path d="M11 37C11 22 37 26 37 11" fill="none" stroke={p.a} strokeWidth="6" strokeLinecap="round" />
      <circle cx="11" cy="37" r="5.5" fill={p.b} opacity={p.ob} />
      <circle cx="37" cy="11" r="5.5" fill={p.a} />
    </>
  ),
  // 17 três caminhos convergindo num ponto (o gráfico do hero)
  converge: (p) => (
    <>
      <g fill="none" stroke={p.a} strokeWidth="4.6" strokeLinecap="round">
        <path d="M7 10C21 10 23 24 36 24" />
        <path d="M7 24H36" />
        <path d="M7 38C21 38 23 24 36 24" />
      </g>
      <circle cx="37" cy="24" r="6" fill={p.b} opacity={p.ob} />
    </>
  ),
  // 18 órbita: anel com um ponto
  orbit: (p) => (
    <>
      <circle cx="24" cy="24" r="14.5" fill="none" stroke={p.a} strokeWidth="5.5" />
      <circle cx="34.25" cy="13.75" r="6.6" fill={p.bg} />
      <circle cx="34.25" cy="13.75" r="4.6" fill={p.b} opacity={p.ob} />
    </>
  ),
  // 19 grade de nove pontos com o X aceso
  gridX: (p) => (
    <>
      {[10, 24, 38].map((y) =>
        [10, 24, 38].map((x) => {
          const on = (x === y) || (x + y === 48);
          return <circle key={`${x}-${y}`} cx={x} cy={y} r="4.6" fill={p.a} opacity={on ? 1 : 0.24} />;
        })
      )}
    </>
  ),
  // 20 avanço: duas setas para a frente
  forward: (p) => (
    <g fill="none" strokeWidth="7" strokeLinejoin="miter">
      <path d="M8 9L20 24L8 39" stroke={p.b} opacity={p.ob} />
      <path d="M25 9L37 24L25 39" stroke={p.a} />
    </g>
  ),
  // 21 dois elos cruzados
  links: (p) => (
    <g fill="none" strokeWidth="5.5">
      <rect x="17" y="5" width="14" height="38" rx="7" stroke={p.b} opacity={p.ob} transform="rotate(-45 24 24)" />
      <rect x="17" y="5" width="14" height="38" rx="7" stroke={p.a} transform="rotate(45 24 24)" />
    </g>
  ),
  // 22 duas fitas cruzadas
  ribbonX: (p) => (
    <>
      <rect x="5" y="18.5" width="38" height="11" rx="5.5" fill={p.b} opacity={p.ob} transform="rotate(-45 24 24)" />
      <rect x="5" y="18.5" width="38" height="11" rx="5.5" fill={p.a} transform="rotate(45 24 24)" />
    </>
  ),
  // 23 três círculos sobrepostos (as três redes)
  venn: (p) => (
    <>
      <circle cx="24" cy="16" r="11" fill={p.a} opacity="0.92" />
      <circle cx="15.5" cy="30.5" r="11" fill={p.b} opacity={Math.min(p.ob, 0.88)} />
      <circle cx="32.5" cy="30.5" r="11" fill={p.c} opacity={Math.min(Math.max(p.oc, 0.4), 0.88)} />
    </>
  ),
  // 24 X macio, de cantos redondos
  pillowX: (p) => (
    <>
      <rect x="5" y="17" width="38" height="14" rx="7" fill={p.a} transform="rotate(45 24 24)" />
      <rect x="5" y="17" width="38" height="14" rx="7" fill={p.a} transform="rotate(-45 24 24)" />
    </>
  ),
  // 25 quatro losangos em volta de um X vazio
  diamonds: (p) => (
    <>
      {[
        [24, 11, "a"],
        [37, 24, "b"],
        [24, 37, "a"],
        [11, 24, "b"],
      ].map(([cx, cy, k]) => (
        <polygon
          key={`${cx}-${cy}`}
          points={`${cx},${cy - 9} ${cx + 9},${cy} ${cx},${cy + 9} ${cx - 9},${cy}`}
          fill={p[k]}
          opacity={k === "b" ? p.ob : 1}
          strokeLinejoin="round"
          stroke={p[k]}
          strokeWidth="2"
        />
      ))}
    </>
  ),
  // 26 dois meios-círculos deslizando um sobre o outro
  slide: (p) => (
    <>
      <path d="M5 22.5A14.5 14.5 0 0 1 34 22.5Z" fill={p.a} />
      <path d="M14 25.5A14.5 14.5 0 0 0 43 25.5Z" fill={p.b} opacity={p.ob} />
    </>
  ),
  // 27 três peças ligadas em triângulo
  trilink: (p) => (
    <>
      {["a", "b", "c"].map((k, i) => (
        <rect
          key={k}
          x="12"
          y="5.5"
          width="24"
          height="10"
          rx="5"
          fill={p[k]}
          opacity={k === "a" ? 1 : k === "b" ? p.ob : Math.max(p.oc, 0.3)}
          transform={`rotate(${i * 120} 24 25.5)`}
        />
      ))}
    </>
  ),
  // 28 degraus subindo na diagonal
  steps: (p) => (
    <>
      <rect x="6" y="31" width="11" height="11" rx="3" fill={p.c} opacity={p.oc} />
      <rect x="18.5" y="18.5" width="11" height="11" rx="3" fill={p.b} opacity={p.ob} />
      <rect x="31" y="6" width="11" height="11" rx="3" fill={p.a} />
    </>
  ),
  // 29 círculo partido na diagonal, as metades desencontradas
  splitCircle: (p) => (
    <g transform="rotate(-45 24 24)">
      <path d="M3 22.5A17.5 17.5 0 0 1 38 22.5Z" fill={p.a} />
      <path d="M10 25.5A17.5 17.5 0 0 0 45 25.5Z" fill={p.b} opacity={p.ob} />
    </g>
  ),
  // 30 quatro pétalas
  petals: (p) => (
    <>
      <circle cx="15" cy="15" r="9.5" fill={p.a} />
      <circle cx="33" cy="33" r="9.5" fill={p.a} />
      <circle cx="33" cy="15" r="9.5" fill={p.b} opacity={p.ob} />
      <circle cx="15" cy="33" r="9.5" fill={p.b} opacity={p.ob} />
    </>
  ),
};

// ── o "S" de cada logo ─────────────────────────────────────────────
// f: fonte · w: peso · i: itálico · layout: como S e símbolo se combinam
//   exponent  símbolo pequeno no alto, à direita do S (como um expoente)
//   corner    símbolo maior, sobrepondo o canto de cima do S
//   tail      símbolo saindo do meio do S, à direita
//   foot      símbolo sobrepondo o pé do S, embaixo à direita
//   lead      símbolo à esquerda, entrando no S
//   under     S enorme por baixo, apagado, com o símbolo por cima
//   outline   S enorme só em contorno, com o símbolo por cima
//   carve     S vazado (cor do fundo) dentro do símbolo
//   inside    S pequeno dentro do símbolo
// k: ajuste de tamanho do S para fontes mais largas ou estreitas
export const SF = {
  instrument: "'Instrument Serif', serif",
  fraunces: "'Fraunces', serif",
  bodoni: "'Bodoni Moda', serif",
  playfair: "'Playfair Display', serif",
  gloock: "'Gloock', serif",
  abril: "'Abril Fatface', serif",
  archivo: "'Archivo', sans-serif",
  interTight: "'Inter Tight', sans-serif",
  unbounded: "'Unbounded', sans-serif",
  space: "'Space Grotesk', sans-serif",
  bricolage: "'Bricolage Grotesque', sans-serif",
  syne: "'Syne', sans-serif",
  clash: "'Clash Display', sans-serif",
  bagel: "'Bagel Fat One', sans-serif",
  doto: "'Doto', monospace",
  geistMono: "'Geist Mono', monospace",
};
export const WONK = { fontVariationSettings: "'opsz' 144, 'SOFT' 100, 'WONK' 1" };
export const WIDE = { fontStretch: "125%" };

const S_SPEC = [
  /* 01 Fork          */ { f: SF.space, w: 700, layout: "tail" },
  /* 02 Weave         */ { f: SF.interTight, w: 900, i: true, layout: "exponent" },
  /* 03 Seven Dots    */ { f: SF.instrument, w: 400, layout: "exponent", k: 1.12 },
  /* 04 Meet          */ { f: SF.archivo, w: 900, st: WIDE, layout: "outline", k: 0.86 },
  /* 05 Seven Rays    */ { f: SF.fraunces, w: 900, i: true, st: WONK, layout: "corner" },
  /* 06 Wedges        */ { f: SF.bodoni, w: 900, layout: "corner" },
  /* 07 Quincunx      */ { f: SF.doto, w: 900, layout: "exponent", k: 1.05 },
  /* 08 Blades        */ { f: SF.interTight, w: 900, i: true, layout: "foot" },
  /* 09 Open Asterisk */ { f: SF.instrument, w: 400, i: true, layout: "exponent", k: 1.15 },
  /* 10 Cut Square    */ { f: SF.clash, w: 700, layout: "outline" },
  /* 11 Streaks       */ { f: SF.archivo, w: 900, i: true, st: WIDE, layout: "lead", k: 0.86 },
  /* 12 Striped X     */ { f: SF.archivo, w: 900, layout: "exponent", stripes: true },
  /* 13 Quadrants     */ { f: SF.abril, w: 400, layout: "corner" },
  /* 14 Heptagon      */ { f: SF.gloock, w: 400, layout: "corner" },
  /* 15 Rise          */ { f: SF.space, w: 700, layout: "foot" },
  /* 16 Route         */ { f: SF.instrument, w: 400, i: true, layout: "under", k: 1.1 },
  /* 17 Converge      */ { f: SF.space, w: 700, layout: "lead" },
  /* 18 Orbit         */ { f: SF.bricolage, w: 800, layout: "inside" },
  /* 19 Grid X        */ { f: SF.doto, w: 900, layout: "corner", k: 1.05 },
  /* 20 Forward       */ { f: SF.interTight, w: 900, i: true, layout: "tail" },
  /* 21 Cobalt Links  */ { f: SF.unbounded, w: 800, layout: "under", k: 0.8 },
  /* 22 Ribbon        */ { f: SF.fraunces, w: 900, i: true, st: WONK, layout: "exponent" },
  /* 23 Violet Trio   */ { f: SF.bricolage, w: 800, layout: "foot" },
  /* 24 Hot Pillow    */ { f: SF.bagel, w: 400, layout: "exponent" },
  /* 25 Diamonds      */ { f: SF.bodoni, w: 700, i: true, layout: "corner" },
  /* 26 Aurora Slide  */ { f: SF.clash, w: 700, layout: "under" },
  /* 27 Sunset Link   */ { f: SF.syne, w: 800, layout: "corner", k: 0.78 },
  /* 28 Ice Steps     */ { f: SF.space, w: 700, layout: "exponent" },
  /* 29 Red Split     */ { f: SF.playfair, w: 900, layout: "corner" },
  /* 30 Amber Petals  */ { f: SF.fraunces, w: 900, st: WONK, layout: "carve" },
];

// Versão 2 (S e símbolo fundidos): a fonte é escolhida pelo PESO do símbolo,
// para os dois parecerem desenhados juntos. k ajusta a altura do S.
const S2_SPEC = [
  /* 01 Fork          */ { f: SF.space, w: 700 },
  /* 02 Weave         */ { f: SF.interTight, w: 900, i: true },
  /* 03 Seven Dots    */ { f: SF.bricolage, w: 800 },
  /* 04 Meet          */ { f: SF.archivo, w: 900, st: WIDE, k: 0.86 },
  /* 05 Seven Rays    */ { f: SF.fraunces, w: 900, i: true, st: WONK },
  /* 06 Wedges        */ { f: SF.clash, w: 700 },
  /* 07 Quincunx      */ { f: SF.doto, w: 900 },
  /* 08 Blades        */ { f: SF.interTight, w: 900, i: true },
  /* 09 Open Asterisk */ { f: SF.fraunces, w: 700, i: true, st: WONK },
  /* 10 Cut Square    */ { f: SF.clash, w: 700 },
  /* 11 Streaks       */ { f: SF.archivo, w: 900, i: true, st: WIDE, k: 0.86 },
  /* 12 Striped X     */ { f: SF.archivo, w: 900 },
  /* 13 Quadrants     */ { f: SF.bricolage, w: 800 },
  /* 14 Heptagon      */ { f: SF.unbounded, w: 800, k: 0.86 },
  /* 15 Rise          */ { f: SF.space, w: 700 },
  /* 16 Route         */ { f: SF.bricolage, w: 700 },
  /* 17 Converge      */ { f: SF.space, w: 700 },
  /* 18 Orbit         */ { f: SF.bricolage, w: 800 },
  /* 19 Grid X        */ { f: SF.doto, w: 900 },
  /* 20 Forward       */ { f: SF.interTight, w: 900, i: true },
  /* 21 Cobalt Links  */ { f: SF.unbounded, w: 700, k: 0.86 },
  /* 22 Ribbon        */ { f: SF.bricolage, w: 800 },
  /* 23 Violet Trio   */ { f: SF.bricolage, w: 800 },
  /* 24 Hot Pillow    */ { f: SF.bagel, w: 400 },
  /* 25 Diamonds      */ { f: SF.playfair, w: 900 },
  /* 26 Aurora Slide  */ { f: SF.clash, w: 700 },
  /* 27 Sunset Link   */ { f: SF.unbounded, w: 800, k: 0.86 },
  /* 28 Ice Steps     */ { f: SF.doto, w: 900 },
  /* 29 Red Split     */ { f: SF.clash, w: 700 },
  /* 30 Amber Petals  */ { f: SF.bagel, w: 400 },
];

// ── Leva 4: "SX" + símbolo em degradê ──────────────────────────────
// g: as duas cores do degradê
// m: "x" o símbolo já é um X e entra no lugar dele (S + símbolo)
//    "u" símbolo por baixo das letras SX, centrado
//    "r"/"l" símbolo ao lado (direita/esquerda)
// U: lado do símbolo (as letras têm altura 16) · dx/dy: deslocamento
// ov: quanto o símbolo entra por baixo das letras · va "b": pé alinhado
// box: limites reais do desenho do símbolo, quando fogem do padrão [6,42]
// s: fonte própria das letras nesta leva (senão usa a de S2_SPEC)
const V4 = [
  /* 01 Fork          */ { g: ["#FF5A36", "#FFB02E"], m: "r", U: 30, ov: 6 },
  /* 02 Weave         */ { g: ["#6D5BFF", "#C36DFF"], m: "x" },
  /* 03 Seven Dots    */ { g: ["#00C2FF", "#5B7CFF"], m: "r", U: 20, ov: -1.5 },
  /* 04 Meet          */ { g: ["#FF3D77", "#FF8A3D"], m: "x", box: [5, 43] },
  /* 05 Seven Rays    */ { g: ["#FFB800", "#FF5E3A"], m: "u", U: 46, box: [3, 45] },
  /* 06 Wedges        */ { g: ["#2F6BFF", "#7FB2FF"], m: "x", box: [4, 44] },
  /* 07 Quincunx      */ { g: ["#FF2B2B", "#FF7A59"], m: "x", box: [7, 41] },
  /* 08 Blades        */ { g: ["#8B4DFF", "#FF4DB8"], m: "r", U: 26, ov: 2, va: "b" },
  /* 09 Open Asterisk */ { g: ["#FF4D4D", "#FF9A3D"], m: "x", box: [3.5, 44.5] },
  /* 10 Cut Square    */ { g: ["#00B4D8", "#2F6BFF"], m: "x" },
  /* 11 Streaks       */ { g: ["#FF6A00", "#FFC14D"], m: "l", U: 18, ov: 4 },
  /* 12 Striped X     */ { g: ["#2F6BFF", "#6FE0FF"], m: "x" },
  /* 13 Quadrants     */ { g: ["#FF4D6D", "#FFB36B"], m: "u", U: 40 },
  /* 14 Heptagon      */ { g: ["#8B4DFF", "#5B7CFF"], m: "x", box: [3, 46] },
  /* 15 Rise          */ { g: ["#00B4D8", "#6D5BFF"], m: "r", U: 27, ov: 7, va: "b" },
  /* 16 Route         */ { g: ["#FF3D57", "#FF8FA3"], m: "r", U: 25, ov: 3 },
  /* 17 Converge      */ { g: ["#2F7BFF", "#9B5CFF"], m: "l", U: 22, ov: 1.5 },
  /* 18 Orbit         */ { g: ["#F1641E", "#FFC107"], m: "r", U: 30, ov: 9, box: [6.7, 41.3] },
  /* 19 Grid X        */ { g: ["#FF1E8E", "#9B5CFF"], m: "x" },
  /* 20 Forward       */ { g: ["#9B5CFF", "#5EE7FF"], m: "r", U: 26, ov: 2.5 },
  /* 21 Cobalt Links  */ { g: ["#4D6BFF", "#9DB0FF"], m: "x", box: [4.5, 43.5] },
  /* 22 Ribbon        */ { g: ["#FF3D00", "#FF9A3D"], m: "x" },
  /* 23 Violet Trio   */ { g: ["#A47CFF", "#6B3BFF"], m: "u", U: 42, box: [4.5, 43.5] },
  /* 24 Hot Pillow    */ { g: ["#FF3399", "#FF8A5C"], m: "x" },
  /* 25 Diamonds      */ { g: ["#B03050", "#E8788F"], m: "x", box: [2, 46] },
  /* 26 Aurora Slide  */ { g: ["#5EE7FF", "#C86BFF"], m: "u", U: 42 },
  /* 27 Sunset Link   */ { g: ["#FF7A3D", "#FF2E7E"], m: "u", U: 46, box: [4, 44] },
  /* 28 Ice Steps     */ { g: ["#0A6BEB", "#6FC3FF"], m: "r", U: 26, ov: 3, va: "b", s: { f: SF.space, w: 700 } },
  /* 29 Red Split     */ { g: ["#FF2B2B", "#FF7A59"], m: "u", U: 42, box: [4, 44] },
  /* 30 Amber Petals  */ { g: ["#FFB81A", "#FF7A00"], m: "u", U: 42 },
];

// ── paletas do site (kits 21–30). Tokens em "H S% L%". ─────────────
const pal = (t) => ({
  "--background": t.bg,
  "--foreground": t.fg,
  "--card": t.card,
  "--card-foreground": t.fg,
  "--primary": t.fg,
  "--primary-foreground": t.bg,
  "--secondary": t.sec,
  "--secondary-foreground": t.fg,
  "--muted": t.sec,
  "--muted-foreground": t.mut,
  "--border": t.bor,
  "--input": t.bor,
  "--accent": t.acc,
  "--accent-foreground": t.onFill,
  "--lx-fill": t.fill || t.acc,
  "--lx-on-fill": t.onFill,
  "--lx-n1": t.acc,
  "--lx-n2": t.fg,
  "--lx-n3": t.n3,
});

// Kits 1–20: o site fica preto e branco (sem o vermelho do visual padrão)
const MONO_SITE = {
  "--accent": "var(--foreground)",
  "--accent-foreground": "var(--background)",
  "--lx-n1": "var(--foreground)",
  "--lx-n2": "0 0% 60%",
  "--lx-n3": "0 0% 40%",
};

// "fg" numa cor = usa a cor do texto (branco no escuro, preto no claro)
export const KITS = [
  // ───── 1–10: preto e branco ─────
  { name: "Fork", idea: "Um caminho que se abre em três: o script escolhendo a rede.", mark: M.fork },
  { name: "Weave", idea: "Duas rotas que se cruzam, uma por cima da outra.", mark: M.weave },
  { name: "Seven Dots", idea: "Sete pontos, seis em volta de um: o 'seven' sem escrever.", mark: M.sevenDots },
  { name: "Meet", idea: "Duas setas que se encontram no meio e formam um X.", mark: M.chevrons },
  { name: "Seven Rays", idea: "Sete raios em volta de um centro vazio.", mark: M.sunburst },
  { name: "Wedges", idea: "Círculo recortado em X, quatro fatias.", mark: M.wedges },
  { name: "Quincunx", idea: "Cinco quadrados formando um X, como pixels.", mark: M.quincunx },
  { name: "Blades", idea: "Duas lâminas inclinadas, uma maior que a outra: movimento para a frente.", mark: M.blades },
  { name: "Open Asterisk", idea: "Asterisco de braços que não se tocam; herda o asterisco do logo antigo.", mark: M.asterisk },
  { name: "Cut Square", idea: "Quadrado arredondado recortado em X.", mark: M.squareX },

  // ───── 11–20: uma cor, site preto e branco ─────
  { name: "Streaks", idea: "Três faixas inclinadas, cada uma mais curta: velocidade.", mark: M.streaks, colors: { a: "#FF6A00", b: "#FF9A4D", c: "#FFC9A3" } },
  { name: "Striped X", idea: "X feito de listras horizontais.", mark: M.stripedX, colors: { a: "#2F6BFF" } },
  { name: "Quadrants", idea: "Quatro peças: dois quartos de círculo e dois quadrados.", mark: M.quadrants, colors: { a: "#FF4D6D", b: "#FFB3C1" } },
  { name: "Heptagon", idea: "Sete lados com um X vazado no meio.", mark: M.heptagon, colors: { a: "#8B4DFF" } },
  { name: "Rise", idea: "Três barras subindo, com o topo inclinado: receita crescendo.", mark: M.bars, colors: { a: "#00B4D8", b: "#52CBE5", c: "#A8E4F1" } },
  { name: "Route", idea: "Uma rota de um ponto a outro.", mark: M.route, colors: { a: "#FF3D57", b: "fg" } },
  { name: "Converge", idea: "Três caminhos chegando num ponto: é o gráfico do hero em miniatura.", mark: M.converge, colors: { a: "fg", b: "#2F7BFF" }, tileBg: "#2F7BFF" },
  { name: "Orbit", idea: "Um anel com um ponto em órbita.", mark: M.orbit, colors: { a: "fg", b: "#F1641E" }, tileBg: "#F1641E" },
  { name: "Grid X", idea: "Nove pontos com o X aceso.", mark: M.gridX, colors: { a: "#FF1E8E" } },
  { name: "Forward", idea: "Duas setas para a frente: avanço, velocidade.", mark: M.forward, colors: { a: "#9B5CFF", b: "#D2B8FF" } },

  // ───── 21–30: a cor do símbolo vira a paleta do site ─────
  {
    name: "Cobalt Links", idea: "Dois elos cruzados em azul cobalto.", mark: M.links, colors: { a: "#4D6BFF", b: "#9DB0FF" },
    theme: pal({ bg: "228 45% 4%", fg: "220 30% 97%", card: "228 38% 7%", sec: "228 28% 11%", mut: "225 14% 66%", bor: "228 22% 17%", acc: "230 100% 65%", onFill: "0 0% 100%", n3: "228 30% 42%" }),
  },
  {
    name: "Vermilion Ribbon", idea: "Duas fitas cruzadas em vermelhão sobre papel creme.", mark: M.ribbonX, colors: { a: "#FF3D00", b: "#FF9A73" },
    theme: pal({ bg: "40 36% 94%", fg: "20 16% 8%", card: "40 45% 97%", sec: "40 22% 88%", mut: "25 8% 36%", bor: "35 16% 79%", acc: "14 100% 50%", onFill: "0 0% 100%", n3: "30 8% 62%" }),
  },
  {
    name: "Violet Trio", idea: "Três círculos sobrepostos: as três redes.", mark: M.venn, colors: { a: "#A47CFF", b: "#6B3BFF", c: "#D4C2FF" },
    theme: pal({ bg: "262 48% 4%", fg: "260 30% 97%", card: "262 38% 8%", sec: "262 28% 12%", mut: "260 14% 68%", bor: "262 22% 19%", acc: "258 100% 74%", onFill: "262 60% 8%", n3: "262 30% 44%" }),
  },
  {
    name: "Hot Pillow", idea: "X macio em degradê rosa→laranja.", mark: M.pillowX, colors: { a: "#FF3399" }, grad: ["#FF3399", "#FF8A5C"],
    theme: pal({ bg: "330 22% 3%", fg: "330 20% 97%", card: "330 18% 7%", sec: "330 14% 11%", mut: "330 8% 66%", bor: "330 12% 17%", acc: "330 100% 60%", onFill: "0 0% 100%", n3: "20 100% 68%" }),
  },
  {
    name: "Oxblood Diamonds", idea: "Quatro losangos em bordô sobre creme.", mark: M.diamonds, colors: { a: "#7C1D2E", b: "#B5596A" },
    theme: pal({ bg: "42 40% 93%", fg: "350 32% 9%", card: "42 48% 96%", sec: "42 24% 87%", mut: "350 8% 36%", bor: "40 18% 78%", acc: "349 62% 30%", onFill: "42 40% 95%", n3: "30 10% 62%" }),
  },
  {
    name: "Aurora Slide", idea: "Dois meios-círculos deslizando, ciano e violeta.", mark: M.slide, colors: { a: "#5EE7FF", b: "#B06BFF" }, grad: ["#5EE7FF", "#C86BFF"],
    theme: pal({ bg: "240 35% 4%", fg: "230 30% 97%", card: "240 28% 7%", sec: "240 22% 11%", mut: "235 14% 67%", bor: "240 18% 17%", acc: "189 100% 68%", onFill: "240 50% 6%", n3: "268 100% 71%" }),
  },
  {
    name: "Sunset Link", idea: "Três peças ligadas em triângulo, do laranja ao rosa.", mark: M.trilink, colors: { a: "#FF7A3D", b: "#FF4E63", c: "#FF2E7E" }, grad: ["#FF7A3D", "#FF2E7E"],
    theme: pal({ bg: "20 22% 3%", fg: "30 30% 97%", card: "20 18% 7%", sec: "20 14% 11%", mut: "25 8% 66%", bor: "20 12% 17%", acc: "19 100% 62%", onFill: "0 0% 100%", n3: "337 100% 59%" }),
  },
  {
    name: "Ice Steps", idea: "Degraus subindo na diagonal, azul sobre fundo gelo.", mark: M.steps, colors: { a: "#0A6BEB", b: "#5B9DF5", c: "#A9CBFA" },
    theme: pal({ bg: "214 62% 96%", fg: "222 52% 10%", card: "0 0% 100%", sec: "214 42% 91%", mut: "220 16% 40%", bor: "214 32% 83%", acc: "214 92% 48%", onFill: "0 0% 100%", n3: "214 32% 66%" }),
  },
  {
    name: "Red Split", idea: "Círculo partido na diagonal, uma metade vermelha. Usa o visual atual da home.", mark: M.splitCircle, colors: { a: "fg", b: "#FF2B2B" }, tileBg: "#FAFAFA", tileColors: { a: "#0A0A0A", b: "#FF2B2B" },
    theme: pal({ bg: "0 0% 2%", fg: "0 0% 98%", card: "0 0% 5%", sec: "0 0% 9%", mut: "0 0% 62%", bor: "0 0% 15%", acc: "2 100% 58%", fill: "0 0% 98%", onFill: "0 0% 4%", n3: "0 0% 44%" }),
  },
  {
    name: "Amber Petals", idea: "Quatro pétalas em âmbar e laranja.", mark: M.petals, colors: { a: "#FFB81A", b: "#FF7A00" }, tileOn: "#1A1200",
    theme: pal({ bg: "40 12% 4%", fg: "45 30% 96%", card: "40 10% 7%", sec: "40 8% 11%", mut: "40 6% 64%", bor: "40 8% 17%", acc: "41 100% 55%", onFill: "40 60% 6%", n3: "29 100% 50%" }),
  },
].map((k, i) => ({ ...k, s: S_SPEC[i], s2: S2_SPEC[i], v4: V4[i], id: i + 1, group: i < 10 ? "mono" : i < 20 ? "color" : "theme" }));

/**
 * O LOGO DO SITE: a versão que o dono colocou no pódio (a selecionada 1), com os pontinhos
 * da fonte do site em vermelho. É a leva 16, nº 1. A home usa este logo quando a URL não
 * pede outro. ?kit=0 mostra a marca provisória antiga (SEVENX. em quadradinhos).
 */
export const SITE_LOGO = { v: 16, kit: 1 };

/** Kit pedido na URL (?kit=N). Sem parâmetro: o logo do site. Com ?kit=0: null (marca provisória). */
export const getActiveKit = () => {
  const q = new URLSearchParams(window.location.search);
  if (!q.has("kit")) return { ...KITS[SITE_LOGO.kit - 1], id: SITE_LOGO.kit, v: SITE_LOGO.v };
  const n = Number(q.get("kit"));
  if (n >= 1 && n <= KITS.length) return KITS[n - 1];
  // as levas 9.5 e 10 têm mais logos que kits: o item só carrega o número (cores e paleta vêm do desenho)
  if ([9.5, 10].includes(Number(q.get("v"))) && n > KITS.length && n <= 120) return { ...KITS[(n - 1) % KITS.length], id: n };
  return null;
};

/** Variáveis CSS que o kit aplica na raiz da landing. */
export const kitStyle = (kit) => kit.theme || MONO_SITE;
