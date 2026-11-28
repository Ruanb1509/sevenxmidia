import React from "react";

/**
 * Leva 5 do catálogo: o "SX" CONSTRUÍDO.
 *
 * Aqui não entra letra de fonte. Cada logo é um S e um X montados com o
 * mesmo tipo de peça (listras, pontos, arcos, fitas, blocos...), na mesma
 * lógica do "Striped X": um elemento que JÁ É a letra. Como as duas letras
 * nascem das mesmas peças e recebem um degradê contínuo, viram uma coisa só.
 *
 * Cada desenho devolve { w, h, el }: o conteúdo de uma máscara (branco =
 * tinta, preto = recorte, opacidade = tom mais leve) numa caixa w×h. O
 * componente encaixa essa caixa no quadrado 48×48 e pinta com o degradê.
 * el2 (opcional) é uma segunda tinta, na cor do texto.
 */

const H = 28; // altura das letras, na unidade de construção
const SAFE = 41; // lado útil dentro do quadrado 48×48
const W = "#fff";
const K = "#000";
const rad = (d) => (d * Math.PI) / 180;
const n = (v) => Math.round(v * 1000) / 1000;
const pts = (a) => a.map((p) => `${n(p[0])},${n(p[1])}`).join(" ");
const ln = (a) => `M${n(a[0])} ${n(a[1])}L${n(a[2])} ${n(a[3])}`;
const shift = (a, dx) => [a[0] + dx, a[1], a[2] + dx, a[3]];

// ── S modular: linha central (cauda de cima, volta à esquerda, volta à direita, cauda de baixo)
const sD = (x0, x1, yT, yM, yB, r, e0 = 0, e1 = 0) =>
  [
    `M${n(x1 + e0)} ${n(yT)}`,
    `H${n(x0 + r)}`,
    `A${n(r)} ${n(r)} 0 0 0 ${n(x0)} ${n(yT + r)}`,
    `V${n(yM - r)}`,
    `A${n(r)} ${n(r)} 0 0 0 ${n(x0 + r)} ${n(yM)}`,
    `H${n(x1 - r)}`,
    `A${n(r)} ${n(r)} 0 0 1 ${n(x1)} ${n(yM + r)}`,
    `V${n(yB - r)}`,
    `A${n(r)} ${n(r)} 0 0 1 ${n(x1 - r)} ${n(yB)}`,
    `H${n(x0 - e1)}`,
  ].join("");

// S de duas voltas para um traço de espessura t (round = pontas redondas)
const sFor = (t, round = false) => {
  const r = (H - t) / 4;
  const x0 = t / 2;
  const w = 2 * r + t;
  const e = round ? 0 : t / 2;
  return { d: sD(x0, w - t / 2, t / 2, 14, H - t / 2, r, e, e), w, cx: x0 + r, r, t };
};

// meia-largura horizontal de uma barra inclinada de espessura t num X de largura xw
const solveHw = (xw, t) => {
  let hw = t / 2;
  for (let i = 0; i < 10; i += 1) {
    const k = (xw - 2 * hw) / H;
    hw = (t / 2) * Math.sqrt(1 + k * k);
  }
  return hw;
};
// diagonais do X como linhas, passando do topo e do pé (a máscara corta reto)
const diag = (xo, xw, hw, ext = 4) => {
  const k = (xw - 2 * hw) / H;
  return {
    back: [xo + hw - k * ext, -ext, xo + xw - hw + k * ext, H + ext],
    fwd: [xo + xw - hw + k * ext, -ext, xo + hw - k * ext, H + ext],
    k,
    len: (H + 2 * ext) * Math.sqrt(1 + k * k),
  };
};
// diagonais do X como pílulas (pontas redondas, sem passar da caixa)
const pill = (xo, xw, t) => ({
  back: [xo + t / 2, t / 2, xo + xw - t / 2, H - t / 2],
  fwd: [xo + xw - t / 2, t / 2, xo + t / 2, H - t / 2],
});

// ── conjunto pesado (base de vários logos) ──
const T = 6.2;
const HV = sFor(T); // S pesado: largura 17,1
const SW = HV.w;
const CX = HV.cx;
const XO = SW + 2.6;
const XW = 19.8;
const BW = 7;
const TW = XO + XW;
const SL = (XW - BW) / H; // inclinação das barras do X
const xBack = (xo = XO, xw = XW, bw = BW) => [
  [xo, 0],
  [xo + bw, 0],
  [xo + xw, H],
  [xo + xw - bw, H],
];
const xFwd = (xo = XO, xw = XW, bw = BW) => [
  [xo + xw - bw, 0],
  [xo + xw, 0],
  [xo + bw, H],
  [xo, H],
];
// pontas do S cortadas no mesmo ângulo das barras do X
const sCuts = (sw = SW, t = T, sl = SL) => (
  <>
    <polygon points={pts([[sw + sl * 0.2, -0.2], [sw + 2, -0.2], [sw + 2, t + 0.2], [sw - sl * (t + 0.2), t + 0.2]])} fill={K} />
    <polygon points={pts([[-2, H + 0.2], [-sl * 0.2, H + 0.2], [sl * (t + 0.2), H - t - 0.2], [-2, H - t - 0.2]])} fill={K} />
  </>
);
const heavyS = () => (
  <>
    <path d={HV.d} fill="none" stroke={W} strokeWidth={T} />
    {sCuts()}
  </>
);
const heavyX = (xo = XO, xw = XW, bw = BW) => (
  <>
    <polygon points={pts(xBack(xo, xw, bw))} fill={W} />
    <polygon points={pts(xFwd(xo, xw, bw))} fill={W} />
  </>
);
const SKEW = H * Math.tan(rad(12));
const italic = (children) => <g transform={`translate(${n(SKEW)} 0) skewX(-12)`}>{children}</g>;

export const V5 = [
  // 01
  {
    name: "Swash",
    idea: "Um traço só: a ponta de cima do S segue em frente e vira a diagonal do X.",
    draw: () => {
      const t = 4.6;
      const R = (H - t) / 4;
      const cx = t / 2 + R;
      const ty = t / 2 + R;
      const by = ty + 2 * R;
      const a = R * Math.SQRT1_2;
      const p0 = [cx + R * Math.cos(rad(150)), by + R * Math.sin(rad(150))];
      const ex = [cx + a, ty - a];
      const yE = H - t / 2;
      const xE = ex[0] + (yE - ex[1]);
      const arm = 7.6;
      const c = [xE - arm, yE - arm];
      const main = `M${n(p0[0])} ${n(p0[1])}A${n(R)} ${n(R)} 0 1 0 ${n(cx)} 14A${n(R)} ${n(R)} 0 1 1 ${n(ex[0])} ${n(ex[1])}L${n(xE)} ${n(yE)}`;
      const fwd = [c[0] - arm, c[1] + arm, c[0] + arm, c[1] - arm];
      return {
        w: xE + t / 2,
        h: H,
        el: (
          <g fill="none" strokeLinejoin="round">
            <path d={main} stroke={W} strokeWidth={t} strokeLinecap="round" />
            <path d={ln(fwd)} stroke={K} strokeWidth={t + 2.4} />
            <path d={ln(fwd)} stroke={W} strokeWidth={t} strokeLinecap="round" />
          </g>
        ),
      };
    },
  },
  // 02
  {
    name: "Weave",
    idea: "S pesado e X trançado: uma barra passa por cima da outra, e o S repete o corte no meio.",
    draw: () => ({
      w: TW,
      sw: SW, xo: XO,
      h: H,
      el: (
        <>
          {heavyS()}
          <polygon
            points={pts([[-1, -1], [SW + 1, -1], [SW + 1, 10.9], [CX + SL * 3.1, 10.9], [CX - SL * 3.1, 17.1], [-1, 17.1]])}
            fill={K}
            opacity="0.3"
          />
          <path d={ln([CX + SL * 3.9, 14 - 3.9, CX - SL * 3.9, 14 + 3.9])} stroke={K} strokeWidth="1.3" />
          <polygon points={pts(xFwd())} fill={W} opacity="0.7" />
          <polygon points={pts(xBack())} fill={W} stroke={K} strokeWidth="2.4" paintOrder="stroke" />
        </>
      ),
    }),
  },
  // 03
  {
    name: "Seven",
    idea: "O S é feito de exatamente sete pontos (S de seven); o X segue na mesma grade.",
    draw: () => {
      const p = 5.6;
      const r = 2.3;
      const S = [[1, 0], [2, 0], [0, 1], [1, 2], [2, 3], [0, 4], [1, 4]];
      const X = [[0, 0], [2, 0], [0, 1], [2, 1], [1, 2], [0, 3], [2, 3], [0, 4], [2, 4]];
      const all = [...S, ...X.map(([c, rw]) => [c + 4, rw])];
      return {
        w: 6 * p + 2 * r,
        sw: 2 * p + 2 * r, xo: 4 * p,
        h: 4 * p + 2 * r,
        el: all.map(([c, rw]) => <circle key={`${c}-${rw}`} cx={n(r + c * p)} cy={n(r + rw * p)} r={r} fill={W} />),
      };
    },
  },
  // 04
  {
    name: "Brackets",
    idea: "Sinais de código: dois colchetes [ ] desencontrados formam o S, dois sinais > < formam o X.",
    draw: () => {
      const t = 4.8;
      const sw = 16;
      const g = 2.6;
      const xo = sw + 3;
      const xw = 22;
      const m = 2.537;
      const dx = 4.73;
      const x0 = xo + m - (dx * 4) / 14;
      const xa = xo + m + dx;
      const mir = (x) => 2 * (xo + xw / 2) - x;
      return {
        w: xo + xw,
        h: H,
        el: (
          <g fill="none" stroke={W} strokeWidth={t} strokeLinejoin="miter">
            <path d={`M${sw} ${t / 2}H${t / 2}V14H${sw / 2 - g / 2}`} />
            <path d={`M${sw / 2 + g / 2} 14H${sw - t / 2}V${H - t / 2}H0`} />
            <path d={`M${n(x0)} -4L${n(xa)} 14L${n(x0)} 32`} />
            <path d={`M${n(mir(x0))} -4L${n(mir(xa))} 14L${n(mir(x0))} 32`} />
          </g>
        ),
      };
    },
  },
  // 05
  {
    name: "Ticks",
    idea: "As duas letras desenhadas com tracinhos, como raios: abrem em leque nas curvas do S.",
    draw: () => {
      const t = 5.6;
      const s = sFor(t);
      const L = 2 * (s.w - s.cx) + 2 * Math.PI * s.r;
      const dash = 1;
      const per = (L - dash) / 24;
      const xo = s.w + 2.6;
      const xw = 18.5;
      const dg = diag(xo, xw, solveHw(xw, t));
      const off = (((dash / 2 - dg.len / 2) % per) + per) % per;
      const da = `${dash} ${n(per - dash)}`;
      return {
        w: xo + xw,
        h: H,
        el: (
          <g fill="none" strokeWidth={t}>
            <path d={s.d} stroke={W} strokeDasharray={da} />
            <path d={ln(dg.back)} stroke={W} strokeDasharray={da} strokeDashoffset={n(off)} />
            <path d={ln(dg.fwd)} stroke={K} strokeWidth={t + 2.4} />
            <path d={ln(dg.fwd)} stroke={W} strokeDasharray={da} strokeDashoffset={n(off)} />
          </g>
        ),
      };
    },
  },
  // 06
  {
    name: "Coins",
    idea: "Dois discos iguais: um cortado por uma curva em S, o outro cortado em X.",
    draw: () => {
      const R = 9.8;
      const q = 0.54 * R; // raio das duas voltas da curva em S
      const c2 = 3 * R + 1.6;
      return {
        w: c2 + R,
        sw: 2 * R, xo: c2 - R,
        h: 2 * R,
        el: (
          <>
            <circle cx={R} cy={R} r={R} fill={W} />
            <path
              transform={`translate(${R} ${R}) rotate(20)`}
              d={`M${n(-0.5 * q)} ${n(-1.866 * q)}A${n(q)} ${n(q)} 0 0 0 0 0A${n(q)} ${n(q)} 0 0 1 ${n(0.5 * q)} ${n(1.866 * q)}`}
              fill="none"
              stroke={K}
              strokeWidth="2.1"
            />
            <circle cx={c2} cy={R} r={R} fill={W} />
            <g stroke={K} strokeWidth="2.1">
              <path d={ln([c2 - R, 0, c2 + R, 2 * R])} />
              <path d={ln([c2 + R, 0, c2 - R, 2 * R])} />
            </g>
          </>
        ),
      };
    },
  },
  // 07
  {
    name: "Pixels",
    idea: "S e X em pixels quadrados, como a fonte de quadradinhos do título da home.",
    draw: () => {
      const u = 3.5;
      const p = 4.3;
      const S = [".###", "#...", ".##.", "...#", "###."];
      const X = ["#...#", ".#.#.", "..#..", ".#.#.", "#...#"];
      const xo = 5 * p;
      const cells = [];
      const sq = (x, y, k) => cells.push(<rect key={k} x={n(x)} y={n(y)} width={u} height={u} rx="0.7" fill={W} />);
      S.forEach((row, r) => [...row].forEach((ch, c) => ch === "#" && sq(c * p, r * p, `s${c}${r}`)));
      X.forEach((row, r) => [...row].forEach((ch, c) => ch === "#" && sq(xo + c * p, r * p, `x${c}${r}`)));
      return { w: xo + 4 * p + u, h: 4 * p + u, el: cells };
    },
  },
  // 08
  {
    name: "Blades",
    idea: "Seis lâminas inclinadas: três fazem o S, três fazem o X.",
    draw: () => {
      const sw = 17;
      const t = 6;
      const g = 1.3;
      const bd = 7.2;
      const xo = sw + 2.6;
      return {
        w: xo + XW + SKEW,
        h: H,
        el: italic(
          <>
            <polygon points={pts([[0, 0], [sw, 0], [sw, t], [0, t]])} fill={W} />
            <polygon points={pts([[0, t + g], [bd, t + g], [sw, H - t - g], [sw - bd, H - t - g]])} fill={W} opacity="0.7" />
            <polygon points={pts([[0, H - t], [sw, H - t], [sw, H], [0, H]])} fill={W} />
            <polygon points={pts(xFwd(xo))} fill={W} opacity="0.7" />
            <polygon points={pts(xBack(xo))} fill={W} stroke={K} strokeWidth="2.6" paintOrder="stroke" />
          </>
        ),
      };
    },
  },
  // 09
  {
    name: "Stencil",
    idea: "Traço redondo com as juntas abertas: o S em três pedaços, o X em quatro braços que não se tocam.",
    draw: () => {
      const s = sFor(4.8, true);
      const xo = s.w + 2.8;
      const xw = 18.5;
      const c = [xo + xw / 2, 14];
      const e = [xw / 2 - 2.4, 14 - 2.4];
      const len = Math.hypot(e[0], e[1]);
      const inn = [(e[0] / len) * 4.5, (e[1] / len) * 4.5];
      return {
        w: xo + xw,
        sw: s.w, xo,
        h: H,
        el: (
          <g fill="none" stroke={W} strokeWidth="4.8" strokeLinecap="round">
            <path d={s.d} pathLength="100" strokeDasharray="23.62 14.57" />
            {[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([sx, sy]) => (
              <path key={`${sx}${sy}`} d={ln([c[0] + sx * inn[0], c[1] + sy * inn[1], c[0] + sx * e[0], c[1] + sy * e[1]])} />
            ))}
          </g>
        ),
      };
    },
  },
  // 10
  {
    name: "Tiles",
    idea: "Dois ladrilhos iguais: dois rasgos transformam um em S, um corte em X faz o outro.",
    draw: () => {
      const a = 19.4;
      const cut = 2.3;
      const bar = (a - 2 * cut) / 3;
      const x2 = a + 2.2;
      return {
        w: x2 + a,
        sw: a, xo: x2,
        h: a,
        el: (
          <>
            <rect width={a} height={a} rx="5.4" fill={W} />
            <g stroke={K} strokeWidth={cut} strokeLinecap="round">
              <path d={`M${5.6 + cut / 2} ${n(bar + cut / 2)}H${a + 2}`} />
              <path d={`M-2 ${n(2 * bar + cut * 1.5)}H${n(a - 5.6 - cut / 2)}`} />
            </g>
            <rect x={x2} width={a} height={a} rx="5.4" fill={W} />
            <g stroke={K} strokeWidth={cut}>
              <path d={ln([x2 - 1, -1, x2 + a + 1, a + 1])} />
              <path d={ln([x2 + a + 1, -1, x2 - 1, a + 1])} />
            </g>
          </>
        ),
      };
    },
  },
  // 11
  {
    name: "Scanlines",
    idea: "As letras em itálico, varridas por oito linhas finas: velocidade.",
    draw: (id) => {
      const t = 5.886;
      const s = sFor(t);
      const xo = s.w + 2.6;
      const bw = 6.7;
      const sl = (XW - bw) / H;
      const band = 2.2;
      const gap = (H - 8 * band) / 7;
      return {
        w: xo + XW + SKEW,
        sw: s.w, xo, ital: true,
        h: H,
        el: italic(
          <>
            <mask id={`a${id}`} maskUnits="userSpaceOnUse" x="-12" y="0" width="72" height={H}>
              <path d={s.d} fill="none" stroke={W} strokeWidth={t} />
              {sCuts(s.w, t, sl)}
              {heavyX(xo, XW, bw)}
            </mask>
            <g mask={`url(#a${id})`}>
              {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
                <rect key={i} x="-12" y={n(i * (band + gap))} width="72" height={band} fill={W} />
              ))}
            </g>
          </>
        ),
      };
    },
  },
  // 12
  {
    name: "Striped",
    idea: "A lógica do Striped X levada para as duas letras: S e X em cinco faixas.",
    draw: () => {
      const sw = 17.5;
      const band = 4.4;
      const gap = 1.5;
      const tv = 6.4;
      const xo = sw + 2.6;
      const y = (i) => i * (band + gap);
      return {
        w: xo + XW,
        sw, xo,
        h: H,
        el: (
          <>
            <path d={`M8 0H${sw - 1.2}A1.2 1.2 0 0 1 ${sw} 1.2V20A8 8 0 0 1 ${sw - 8} 28H1.2A1.2 1.2 0 0 1 0 26.8V8A8 8 0 0 1 8 0Z`} fill={W} />
            <rect x={tv} y={band} width={sw} height={band + 2 * gap} fill={K} />
            <rect x={-tv} y={y(3) - gap} width={sw} height={band + 2 * gap} fill={K} />
            <path d={`M${sw + 1} ${y(2) - 0.4}H${sw - band}V${y(2)}a${band} ${band} 0 0 1 ${band} ${band}h1z`} fill={K} />
            <path d={`M-1 ${y(2) + band + 0.4}H${band}V${y(2) + band}a${band} ${band} 0 0 1 -${band} -${band}h-1z`} fill={K} />
            {heavyX(xo)}
            {[0, 1, 2, 3].map((i) => (
              <rect key={i} x="-1" y={n(y(i) + band)} width={xo + XW + 2} height={gap} fill={K} />
            ))}
          </>
        ),
      };
    },
  },
  // 13
  {
    name: "Pieces",
    idea: "As letras desmontadas em peças: dois meios-anéis e duas caudas no S; quatro braços e um miolo no X.",
    draw: () => {
      const cx = XO + XW / 2;
      const yv = (XW - 2 * BW) / (2 * SL);
      const rh = [[cx, yv], [XO + SL * 14 + BW, 14], [cx, H - yv], [XO + SL * 14, 14]];
      return {
        w: TW,
        h: H,
        el: (
          <>
            {heavyS()}
            <rect x={CX} y="-1" width={SW - CX + 0.5} height={T + 1.2} fill={K} opacity="0.38" />
            <rect x="-3" y={H - T - 0.2} width={CX + 3} height={T + 1.2} fill={K} opacity="0.38" />
            <path d={`M${n(CX)} -1V${H + 1}`} stroke={K} strokeWidth="1.3" />
            {heavyX()}
            <polygon points={pts(rh)} fill={K} fillOpacity="0.38" stroke={K} strokeWidth="1.3" />
          </>
        ),
      };
    },
  },
  // 14
  {
    name: "Octa",
    idea: "Só retas e chanfros: um S de cantos cortados ao lado de um X de mesma espessura.",
    draw: () => ({
      w: TW,
      sw: SW, xo: XO,
      h: H,
      el: (
        <>
          <path
            d="M17.1 3.1H6.6L3.1 6.6V10.5L6.6 14H10.5L14 17.5V21.4L10.5 24.9H0"
            fill="none"
            stroke={W}
            strokeWidth={T}
            strokeLinejoin="miter"
          />
          <polygon points="17.3,2.6 17.3,6.4 13.5,6.4" fill={K} />
          <polygon points="-0.2,21.6 3.6,21.6 -0.2,25.4" fill={K} />
          {heavyX()}
        </>
      ),
    }),
  },
  // 15
  {
    name: "Bars",
    idea: "As letras fatiadas em barras verticais que vão ganhando força: receita subindo.",
    draw: (id) => {
      const bar = 2.74;
      const pitch = 3.59;
      const xw = 5 * pitch + bar;
      const xs = [0, 1, 2, 3, 4].map((i) => i * pitch).concat([0, 1, 2, 3, 4, 5].map((i) => XO + i * pitch));
      return {
        w: XO + xw,
        h: H,
        el: (
          <>
            <mask id={`a${id}`} maskUnits="userSpaceOnUse" x="0" y="0" width={XO + xw} height={H}>
              {heavyS()}
              {heavyX(XO, xw, BW)}
            </mask>
            <g mask={`url(#a${id})`}>
              {xs.map((x, i) => (
                <rect key={x} x={n(x)} y="0" width={bar} height={H} fill={W} opacity={n(0.7 + (0.3 * i) / 10)} />
              ))}
            </g>
          </>
        ),
      };
    },
  },
  // 16
  {
    name: "Beads",
    idea: "Uma rota pontilhada: as contas seguem o caminho do S e as duas diagonais do X.",
    draw: () => {
      const d = 3.7;
      const r = (H - d) / 4;
      const x0 = d / 2;
      const tail = 5.4;
      const sPath = sD(x0, x0 + 2 * r, d / 2, 14, H - d / 2, r, tail - r, tail - r);
      const L = 2 * Math.PI * r + 2 * tail;
      const sp = (L - 0.02) / 11;
      const sw = 2 * r + d;
      const xo = sw + 2.8;
      const dxx = 13.09;
      const lx = Math.hypot(dxx, H - d);
      const spx = (lx - 0.02) / 6;
      const b = [xo + d / 2, d / 2, xo + d / 2 + dxx, H - d / 2];
      const f = [xo + d / 2 + dxx, d / 2, xo + d / 2, H - d / 2];
      return {
        w: xo + dxx + d,
        sw, xo,
        h: H,
        el: (
          <g fill="none" stroke={W} strokeWidth={d} strokeLinecap="round">
            <path d={sPath} strokeDasharray={`0 ${n(sp)}`} />
            <path d={ln(b)} strokeDasharray={`0 ${n(spx)}`} />
            <path d={ln(f)} strokeDasharray={`0 ${n(spx)}`} />
          </g>
        ),
      };
    },
  },
  // 17
  {
    name: "Bundle",
    idea: "Três linhas paralelas (as três redes) desenham o S e se trançam no X.",
    draw: () => {
      const lw = 1.9;
      const o = 3;
      const bt = 2 * o + lw;
      const yT = bt / 2;
      const r = (14 - yT) / 2;
      const cx = yT + r;
      const sw = 2 * r + bt;
      const line = (d) =>
        `M${n(sw)} ${n(yT - d)}H${n(cx)}A${n(r + d)} ${n(r + d)} 0 0 0 ${n(cx)} ${n(14 + d)}A${n(r - d)} ${n(r - d)} 0 0 1 ${n(cx)} ${n(H - yT - d)}H0`;
      const xo = sw + 2.8;
      const xw = 20;
      const dg = diag(xo, xw, solveHw(xw, bt));
      const oh = o * Math.sqrt(1 + dg.k * dg.k);
      return {
        w: xo + xw,
        sw, xo,
        h: H,
        el: (
          <g fill="none" stroke={W} strokeWidth={lw}>
            {[-o, 0, o].map((d) => (
              <path key={d} d={line(d)} />
            ))}
            {[-1, 0, 1].map((j) => (
              <path key={`b${j}`} d={ln(shift(dg.back, j * oh))} />
            ))}
            <path d={ln(dg.fwd)} stroke={K} strokeWidth={bt + 2.2} />
            {[-1, 0, 1].map((j) => (
              <path key={`f${j}`} d={ln(shift(dg.fwd, j * oh))} />
            ))}
          </g>
        ),
      };
    },
  },
  // 18
  {
    name: "Arcs",
    idea: "Só arcos: dois anéis abertos fazem o S, dois arcos de costas um para o outro fazem o X.",
    draw: () => {
      const t = 4.4;
      const R = (H - t) / 4;
      const cx = t / 2 + R;
      const ty = t / 2 + R;
      const by = ty + 2 * R;
      const a = [cx + R * Math.cos(rad(-35)), ty + R * Math.sin(rad(-35))];
      const b = [cx + R * Math.cos(rad(145)), by + R * Math.sin(rad(145))];
      const sw = 2 * R + t;
      const RX = 13;
      const th = Math.asin(14 / (RX + t / 2));
      const half = RX - (RX - t / 2) * Math.cos(th);
      const cxx = sw + 2.6 + half;
      const ex = RX - RX * Math.cos(th);
      const ey = RX * Math.sin(th);
      return {
        w: cxx + half,
        sw, xo: cxx - half,
        h: H,
        el: (
          <g fill="none" stroke={W} strokeWidth={t}>
            <path d={`M${n(a[0])} ${n(a[1])}A${n(R)} ${n(R)} 0 1 0 ${n(cx)} 14A${n(R)} ${n(R)} 0 1 1 ${n(b[0])} ${n(b[1])}`} />
            <path d={`M${n(cxx - ex)} ${n(14 - ey)}A${RX} ${RX} 0 0 1 ${n(cxx - ex)} ${n(14 + ey)}`} />
            <path d={`M${n(cxx + ex)} ${n(14 - ey)}A${RX} ${RX} 0 0 0 ${n(cxx + ex)} ${n(14 + ey)}`} />
          </g>
        ),
      };
    },
  },
  // 19
  {
    name: "Matrix",
    idea: "Um painel de LEDs 11×7 com o SX aceso: a mesma linguagem da fonte de quadradinhos da home.",
    draw: () => {
      const p = 3.8;
      const r = 1.5;
      const S = [".###.", "#...#", "#....", ".###.", "....#", "#...#", ".###."];
      const X = ["#...#", "#...#", ".#.#.", "..#..", ".#.#.", "#...#", "#...#"];
      const dots = [];
      for (let row = 0; row < 7; row += 1) {
        for (let col = 0; col < 11; col += 1) {
          const on = col < 5 ? S[row][col] === "#" : col > 5 ? X[row][col - 6] === "#" : false;
          dots.push(<circle key={`${col}-${row}`} cx={n(r + col * p)} cy={n(r + row * p)} r={r} fill={W} opacity={on ? 1 : 0.2} />);
        }
      }
      return { w: 10 * p + 2 * r, h: 6 * p + 2 * r, el: dots };
    },
  },
  // 20
  {
    name: "Double",
    idea: "Linha dupla em itálico: duas faixas correm juntas pelo S e se trançam no X.",
    draw: () => {
      const lw = 2.3;
      const o = 1.95;
      const yT = T / 2;
      const r = HV.r;
      const line = (d) =>
        `M${n(SW)} ${n(yT - d)}H${n(CX)}A${n(r + d)} ${n(r + d)} 0 0 0 ${n(CX)} ${n(14 + d)}A${n(r - d)} ${n(r - d)} 0 0 1 ${n(CX)} ${n(H - yT - d)}H0`;
      const dg = diag(XO, XW, BW / 2);
      const oh = o * Math.sqrt(1 + dg.k * dg.k);
      return {
        w: TW + SKEW,
        sw: SW, xo: XO, ital: true,
        h: H,
        el: italic(
          <g fill="none" stroke={W} strokeWidth={lw}>
            <path d={line(-o)} />
            <path d={line(o)} />
            <path d={ln(shift(dg.back, -oh))} />
            <path d={ln(shift(dg.back, oh))} />
            <path d={ln(dg.fwd)} stroke={K} strokeWidth={T + 2.2} />
            <path d={ln(shift(dg.fwd, -oh))} />
            <path d={ln(shift(dg.fwd, oh))} />
          </g>
        ),
      };
    },
  },
  // 21
  {
    name: "Tube",
    idea: "Letras ocas, como elos: um tubo faz o S e dois elos cruzados fazem o X.",
    draw: () => {
      const t = 6.6;
      const inn = 3.4;
      const s = sFor(t, true);
      const xo = s.w + 2.4;
      const xw = 19;
      const pl = pill(xo, xw, t);
      return {
        w: xo + xw,
        sw: s.w, xo,
        h: H,
        el: (
          <g fill="none" strokeLinecap="round">
            <path d={s.d} stroke={W} strokeWidth={t} />
            <path d={s.d} stroke={K} strokeWidth={inn} />
            <path d={ln(pl.fwd)} stroke={W} strokeWidth={t} opacity="0.72" />
            <path d={ln(pl.fwd)} stroke={K} strokeWidth={inn} />
            <path d={ln(pl.back)} stroke={W} strokeWidth={t} />
            <path d={ln(pl.back)} stroke={K} strokeWidth={inn} />
          </g>
        ),
      };
    },
  },
  // 22
  {
    name: "Chisel",
    idea: "Traço de pena chata, como uma fita: engrossa e afina sozinho conforme a direção, no S e no X.",
    draw: () => {
      const L = 5; // largura da pena
      const base = 1.5; // traço mais fino
      const nx = Math.cos(rad(-45));
      const ny = Math.sin(rad(-45));
      const mx = (L / 2) * nx + base / 2; // sobra horizontal da pena
      const my = (L / 2) * -ny + base / 2; // sobra vertical
      const R = (H - 2 * my) / 4;
      const cx = mx + R;
      const ty = my + R;
      const by = ty + 2 * R;
      const a = [cx + R * Math.cos(rad(-40)), ty + R * Math.sin(rad(-40))];
      const b = [cx + R * Math.cos(rad(140)), by + R * Math.sin(rad(140))];
      const sPath = `M${n(a[0])} ${n(a[1])}A${n(R)} ${n(R)} 0 1 0 ${n(cx)} 14A${n(R)} ${n(R)} 0 1 1 ${n(b[0])} ${n(b[1])}`;
      const sw = cx + R + mx;
      const xo = sw + 2.2;
      const xw = 18.6;
      const back = ln([xo + mx, my, xo + xw - mx, H - my]);
      const fwd = ln([xo + xw - mx, my, xo + mx, H - my]);
      const steps = 28;
      const pen = (d, k) =>
        Array.from({ length: steps + 1 }, (_, i) => {
          const t = (i / steps - 0.5) * L;
          return <path key={`${k}${i}`} d={d} transform={`translate(${n(t * nx)} ${n(t * ny)})`} />;
        });
      return {
        w: xo + xw,
        sw, xo,
        h: H,
        el: (
          <g fill="none" stroke={W} strokeWidth={base} strokeLinecap="round" strokeLinejoin="round">
            {pen(sPath, "s")}
            {pen(back, "b")}
            {pen(fwd, "f")}
          </g>
        ),
      };
    },
  },
  // 23
  {
    name: "Overlap",
    idea: "Peças translúcidas: dois ganchos se sobrepõem no meio do S, duas barras no meio do X. Onde cruzam, nasce um terceiro tom.",
    draw: () => {
      const t = 6.6;
      const s = sFor(t, true);
      const r = s.r;
      const cx = s.cx;
      const tc = [cx, t / 2 + r];
      const bc = [cx, 14 + r];
      const p1 = [bc[0] + r * Math.cos(rad(-50)), bc[1] + r * Math.sin(rad(-50))];
      const p2 = [tc[0] + r * Math.cos(rad(130)), tc[1] + r * Math.sin(rad(130))];
      const top = `M${n(cx + r)} ${t / 2}H${n(cx)}A${n(r)} ${n(r)} 0 0 0 ${n(cx)} 14A${n(r)} ${n(r)} 0 0 1 ${n(p1[0])} ${n(p1[1])}`;
      const bot = `M${n(p2[0])} ${n(p2[1])}A${n(r)} ${n(r)} 0 0 0 ${n(cx)} 14A${n(r)} ${n(r)} 0 0 1 ${n(cx)} ${n(H - t / 2)}H${n(cx - r)}`;
      const xo = s.w + 2.4;
      const xw = 19;
      const pl = pill(xo, xw, t);
      return {
        w: xo + xw,
        sw: s.w, xo,
        h: H,
        el: (
          <g fill="none" stroke={W} strokeWidth={t} strokeLinecap="round" opacity="1">
            <path d={top} opacity="0.62" />
            <path d={bot} opacity="0.62" />
            <path d={ln(pl.back)} opacity="0.62" />
            <path d={ln(pl.fwd)} opacity="0.62" />
          </g>
        ),
      };
    },
  },
  // 24
  {
    name: "Pillow",
    idea: "Bem gordo e macio: o S vira um bloco redondo com dois rasgos, ao lado de um X almofadado.",
    draw: () => {
      const t = 7.6;
      const s = sFor(t, true);
      const xo = s.w + 2.2;
      const xw = 20;
      const pl = pill(xo, xw, t);
      return {
        w: xo + xw,
        sw: s.w, xo,
        h: H,
        el: (
          <g fill="none" stroke={W} strokeWidth={t} strokeLinecap="round">
            <path d={s.d} />
            <path d={ln(pl.back)} />
            <path d={ln(pl.fwd)} />
          </g>
        ),
      };
    },
  },
  // 25
  {
    name: "Halftone",
    idea: "As letras cheias no topo vão se desfazendo em losangos, como retícula de impressão.",
    draw: (id) => {
      const p = 3.5;
      const hd = [3.6, 3.6, 3.6, 2.95, 2.5, 2.15, 1.9, 1.7];
      const cells = [];
      hd.forEach((d, j) => {
        for (let i = -1; i < 13; i += 1) {
          const cx = (j % 2 ? p / 2 : 0) + i * p + p / 2;
          const cy = j * p + p / 2;
          cells.push(<polygon key={`${i}-${j}`} points={pts([[cx, cy - d], [cx + d, cy], [cx, cy + d], [cx - d, cy]])} fill={W} />);
        }
      });
      return {
        w: TW,
        h: H,
        el: (
          <>
            <mask id={`a${id}`} maskUnits="userSpaceOnUse" x="0" y="0" width={TW} height={H}>
              {heavyS()}
              {heavyX()}
            </mask>
            <g mask={`url(#a${id})`}>{cells}</g>
          </>
        ),
      };
    },
  },
  // 26
  {
    name: "Slide",
    idea: "As letras cortadas ao meio, com a metade de baixo deslizando para o lado.",
    draw: (id) => {
      const sh = 2.8;
      const sil = (
        <>
          {heavyS()}
          {heavyX()}
        </>
      );
      return {
        w: TW + sh,
        h: H,
        el: (
          <>
            <clipPath id={`a${id}`}>
              <rect x="-5" y="-1" width="60" height="14.4" />
            </clipPath>
            <clipPath id={`b${id}`}>
              <rect x="-5" y="14.6" width="60" height="14.4" />
            </clipPath>
            <g clipPath={`url(#a${id})`}>{sil}</g>
            <g clipPath={`url(#b${id})`} opacity="0.7">
              <g transform={`translate(${sh} 0)`}>{sil}</g>
            </g>
          </>
        ),
      };
    },
  },
  // 27
  {
    name: "Bridge",
    idea: "Ligadura: o traço de cima do S atravessa e desce como barra do X. As duas letras viram uma peça só.",
    draw: () => ({
      w: TW,
      h: H,
      el: (
        <>
          <polygon points={pts(xFwd())} fill={W} />
          <polygon points={pts(xBack())} fill={W} stroke={K} strokeWidth="2.4" paintOrder="stroke" />
          <path d={HV.d} fill="none" stroke={W} strokeWidth={T} />
          <polygon points={pts([[-2, H + 0.2], [-SL * 0.2, H + 0.2], [SL * (T + 0.2), H - T - 0.2], [-2, H - T - 0.2]])} fill={K} />
          <rect x={CX} y="0" width={XO + 3 - CX} height={T} fill={W} />
        </>
      ),
    }),
  },
  // 28
  {
    name: "Offset",
    idea: "As letras cheias com um contorno fino deslocado atrás, como impressão fora de registro.",
    draw: () => {
      const o = 2.4;
      const lw = 1;
      const g = 1;
      const r = HV.r;
      const sPath = (e) => sD(T / 2, SW - T / 2, T / 2, 14, H - T / 2, r, e, e);
      const cx = XO + XW / 2;
      const yv = (XW - 2 * BW) / (2 * SL);
      const xUnion = [
        [XO, 0], [XO + BW, 0], [cx, yv], [TW - BW, 0], [TW, 0], [XO + SL * 14 + BW, 14],
        [TW, H], [TW - BW, H], [cx, H - yv], [XO + BW, H], [XO, H], [XO + SL * 14, 14],
      ];
      return {
        w: TW + o + lw / 2,
        h: H + o + lw / 2,
        el: (
          <>
            <g transform={`translate(${o} ${o})`} fill="none">
              <path d={sPath(T / 2 + lw / 2)} stroke={W} strokeWidth={T + lw} />
              <path d={sPath(T / 2 - lw / 2 + 0.01)} stroke={K} strokeWidth={T - lw} />
              <polygon points={pts(xUnion)} stroke={W} strokeWidth={lw} />
            </g>
            <g fill="none">
              <path d={sPath(T / 2 + g)} stroke={K} strokeWidth={T + 2 * g} />
              <path d={sPath(T / 2)} stroke={W} strokeWidth={T} />
            </g>
            <polygon points={pts(xUnion)} fill={W} stroke={K} strokeWidth={2 * g} paintOrder="stroke" />
          </>
        ),
      };
    },
  },
  // 29
  {
    name: "Split",
    idea: "O SX partido na diagonal: uma metade na cor do texto, a outra no degradê, desencontradas.",
    draw: (id) => {
      const len = Math.hypot(TW, H);
      const u = [TW / len, -H / len];
      const nn = [H / len, TW / len];
      const sl = 2.4;
      const ox = sl * u[0];
      const half = (sgn) => {
        const p1 = [0 + sgn * 0.6 * nn[0] - 40 * u[0], H + sgn * 0.6 * nn[1] - 40 * u[1]];
        const p2 = [TW + sgn * 0.6 * nn[0] + 40 * u[0], 0 + sgn * 0.6 * nn[1] + 40 * u[1]];
        return [p1, p2, [p2[0] + sgn * 70 * nn[0], p2[1] + sgn * 70 * nn[1]], [p1[0] + sgn * 70 * nn[0], p1[1] + sgn * 70 * nn[1]]];
      };
      const sil = (
        <>
          {heavyS()}
          {heavyX()}
        </>
      );
      const base = `translate(${n(ox)} 0)`;
      return {
        w: TW + ox,
        h: H - sl * u[1],
        el: (
          <g transform={base}>
            <clipPath id={`b${id}`}>
              <polygon points={pts(half(1))} />
            </clipPath>
            <g clipPath={`url(#b${id})`}>
              <g transform={`translate(${n(-sl * u[0])} ${n(-sl * u[1])})`}>{sil}</g>
            </g>
          </g>
        ),
        el2: (
          <g transform={base}>
            <clipPath id={`c${id}`}>
              <polygon points={pts(half(-1))} />
            </clipPath>
            <g clipPath={`url(#c${id})`}>{sil}</g>
          </g>
        ),
      };
    },
  },
  // 30
  {
    name: "Echo",
    idea: "Um miolo fino com um contorno em volta, como eco: as duas letras em linha dupla concêntrica.",
    draw: () => {
      const t = 7.4;
      const s = sFor(t, true);
      const xo = s.w + 2.2;
      const xw = 19.5;
      const pl = pill(xo, xw, t);
      const layer = (stroke, sw, k) => (
        <g key={k} stroke={stroke} strokeWidth={sw}>
          <path d={s.d} />
          <path d={ln(pl.back)} />
          <path d={ln(pl.fwd)} />
        </g>
      );
      return {
        w: xo + xw,
        sw: s.w, xo,
        h: H,
        el: (
          <g fill="none" strokeLinecap="round">
            {layer(W, t, 1)}
            {layer(K, 4.8, 2)}
            {layer(W, 2.6, 3)}
          </g>
        ),
      };
    },
  },
];

/**
 * Pinta um desenho: encaixa a caixa w×h no quadrado 48×48, aplica o degradê
 * na máscara `el` e a cor do texto na máscara `el2`.
 * pad: folga da máscara além da caixa · gbox: trecho que o degradê percorre
 */
export const Paint = ({ id, w, h, el, el2, pad = 0, gbox, g, size, mono = false }) => {
  const k = SAFE / Math.max(w, h);
  const fit = `translate(${n(24 - (k * w) / 2)} ${n(24 - (k * h) / 2)}) scale(${n(k)})`;
  const box = { x: -pad, y: -pad, width: n(w + 2 * pad), height: n(h + 2 * pad) };
  const [gx1, gy1, gx2, gy2] = gbox || [0, 0, w, h];
  return (
    <svg viewBox="0 0 48 48" style={{ display: "block", width: size, height: size, flexShrink: 0 }} aria-hidden="true">
      <defs>
        <linearGradient id={`g${id}`} gradientUnits="userSpaceOnUse" x1={n(gx1)} y1={n(gy1)} x2={n(gx2)} y2={n(gy2)}>
          {mono ? (
            <>
              <stop offset="0" stopColor="currentColor" />
              <stop offset="1" stopColor="currentColor" stopOpacity="0.62" />
            </>
          ) : (
            <>
              <stop offset="0" stopColor={g[0]} />
              <stop offset="1" stopColor={g[1]} />
            </>
          )}
        </linearGradient>
        <mask id={`m${id}`} maskUnits="userSpaceOnUse" {...box}>
          {el}
        </mask>
        {el2 && (
          <mask id={`n${id}`} maskUnits="userSpaceOnUse" {...box}>
            {el2}
          </mask>
        )}
      </defs>
      <g transform={fit}>
        <rect {...box} fill={`url(#g${id})`} mask={`url(#m${id})`} />
        {el2 && <rect {...box} fill="currentColor" mask={`url(#n${id})`} />}
      </g>
    </svg>
  );
};

export const Built = ({ kit, size, mono = false }) => {
  const id = React.useId().replace(/:/g, "");
  const spec = V5[kit.id - 1];
  const d = React.useMemo(() => spec.draw(id), [spec, id]);
  return <Paint id={id} {...d} g={kit.v4.g} size={size} mono={mono} />;
};

// peças reaproveitadas pelas levas 6 e 7
export { H, W, K, rad, n, pts, ln, sD, sFor, pill, T, HV, SW, CX, XO, XW, BW, TW, SL, xBack, xFwd, sCuts, heavyS, heavyX, SKEW, italic };

export default Built;
