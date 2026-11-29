import React from "react";
import { KITS } from "./kits";
import { n } from "./LogoV5";
import { V7 } from "./LogoV7";

/**
 * Leva 8 do catálogo: os 30 logos da leva 7 com ACABAMENTO.
 * A construção é a mesma; o que muda é só a superfície do próprio logo
 * (o fundo não faz parte dele: cada logo é um PNG de fundo transparente):
 *
 *   - degradê de três paradas, com uma luz mais clara no começo
 *   - luz vindo de cima-esquerda e sombra leve embaixo-direita
 *   - fio de luz e fio de sombra nas bordas (relevo), também em cada
 *     partícula da retícula
 *   - grão fino, como papel ou filme
 *
 * Nada sai da forma do logo: sem brilho em volta, sem sombra projetada.
 * Os PNGs ficam em public/kits/vN/png (gerados a partir de /kits?v=N&sprite=…).
 * A leva 9 usa o mesmo acabamento sobre os desenhos dela (ver LogoV9).
 */
const SAFE = 41;

const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mix = (a, b, t) => {
  const A = hex(a);
  const B = hex(b);
  return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * t)).join(",")})`;
};

// tom final do degradê: continua o giro de matiz de c1 para c2 e escurece um pouco
const toHsl = (h) => {
  const [r, g, b] = hex(h).map((v) => v / 255);
  const mx = Math.max(r, g, b);
  const mn = Math.min(r, g, b);
  const l = (mx + mn) / 2;
  const d = mx - mn;
  if (!d) return [0, 0, l];
  const s = d / (1 - Math.abs(2 * l - 1));
  const hh = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return [(hh * 60 + 360) % 360, s, l];
};
const deep = (c1, c2) => {
  const [h1] = toHsl(c1);
  const [h2, s2, l2] = toHsl(c2);
  let dh = h2 - h1;
  if (dh > 180) dh -= 360;
  if (dh < -180) dh += 360;
  const turn = Math.max(-22, Math.min(22, dh * 0.6 || 0));
  let hue = (h2 + turn + 360) % 360;
  // nunca entra na faixa do amarelo-esverdeado ao verde-água: nesse caso não gira (só escurece)
  const banned = (x) => x > 46 && x < 186;
  if (banned(hue)) hue = banned(h2) ? (h2 < 116 ? 42 : 190) : h2;
  return `hsl(${Math.round(hue)} ${Math.round(Math.min(1, s2 * 1.05) * 100)}% ${Math.round(l2 * 0.8 * 100)}%)`;
};

/**
 * Acabamento sobre um desenho qualquer (specs = lista de 30 desenhos com draw e src).
 * As partes "na cor do texto" usam currentColor.
 */
export const Finish = ({ specs, kit, size }) => {
  const id = React.useId().replace(/:/g, "");
  const spec = specs[kit.id - 1];
  const d = React.useMemo(() => spec.draw({ id }), [spec, id]);
  const { w, h, pad = 0 } = d;
  // camadas: cada uma tem a sua máscara e a sua tinta (o degradê de um kit, ou a cor do texto)
  const layers = d.layers || [{ el: d.el, src: spec.src, gbox: d.gbox }, d.el2 && { el: d.el2, fg: true }].filter(Boolean);

  const k = SAFE / Math.max(w, h);
  const fit = `translate(${n(24 - (k * w) / 2)} ${n(24 - (k * h) / 2)}) scale(${n(k)})`;
  const box = { x: -pad, y: -pad, width: n(w + 2 * pad), height: n(h + 2 * pad) };
  const u = (name) => `url(#${name}${id})`;

  return (
    <svg viewBox="0 0 48 48" style={{ display: "block", width: size, height: size, flexShrink: 0 }} aria-hidden="true">
      <defs>
        {layers.map((ly, i) => {
          if (ly.fg) return null;
          const [c1, c2] = KITS[ly.src - 1].v4.g;
          const [gx1, gy1, gx2, gy2] = ly.gbox || [0, 0, w, h];
          return (
            <linearGradient key={`g${i}`} id={`g${i}${id}`} gradientUnits="userSpaceOnUse" x1={n(gx1)} y1={n(gy1)} x2={n(gx2)} y2={n(gy2)}>
              <stop offset="0" stopColor={mix(c1, "#ffffff", 0.34)} />
              <stop offset="0.36" stopColor={c1} />
              <stop offset="0.8" stopColor={c2} />
              <stop offset="1" stopColor={deep(c1, c2)} />
            </linearGradient>
          );
        })}
        {/* luz de cima-esquerda e sombra de baixo-direita */}
        <linearGradient id={`sh${id}`} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2={n(w * 0.75)} y2={n(h)}>
          <stop offset="0" stopColor="#fff" stopOpacity="0.32" />
          <stop offset="0.6" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`sd${id}`} gradientUnits="userSpaceOnUse" x1={n(w * 0.25)} y1="0" x2={n(w)} y2={n(h)}>
          <stop offset="0.4" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity="0.22" />
        </linearGradient>
        {layers.map((ly, i) => (
          <mask key={`m${i}`} id={`m${i}${id}`} maskUnits="userSpaceOnUse" {...box}>
            {ly.el}
          </mask>
        ))}
        {/* grão fino: salpicos escuros e claros */}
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
        {/* relevo: fio de luz na borda de cima-esquerda, fio de sombra embaixo-direita (sempre dentro da forma) */}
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
      </defs>
      <g transform={fit}>
        {layers.map((ly, i) => (
          <g key={i} filter={u("bv")}>
            <g mask={u(`m${i}`)}>
              <rect {...box} fill={ly.fg ? "currentColor" : u(`g${i}`)} />
              <rect {...box} fill={u("sh")} />
              <rect {...box} fill={u("sd")} />
              <rect {...box} filter={u("gr")} opacity={ly.fg ? 0.14 : 0.2} />
            </g>
          </g>
        ))}
      </g>
    </svg>
  );
};

/** O logo da leva 7 com acabamento (leva 8). */
export const Finished = ({ kit, size }) => <Finish specs={V7} kit={kit} size={size} />;

// ── PNGs (fundo transparente) ──
// on: "dark" = versão para fundo escuro (partes na cor do texto em branco)
//     "light" = versão para fundo claro (essas partes em preto)
const num = (kit) => String(kit.id).padStart(2, "0");
/** PNG de 512 px do logo. */
export const pngSrc = (kit, on = "dark", v = 8) => `${process.env.PUBLIC_URL}/kits/v${v}/png/logo-${num(kit)}-${on}.png`;
/** PNG de 64 px, recortado rente, para ícone de guia. */
export const tabSrc = (kit, on = "dark", v = 8) => `${process.env.PUBLIC_URL}/kits/v${v}/png/tab-${num(kit)}-${on}.png`;

/** PNG da versão de site (leva 11 em diante): recortado rente, com 132 px de altura, para o menu. */
export const siteSrc = (kit, on = "dark", v = 11) => `${process.env.PUBLIC_URL}/kits/v${v}/png/site-${num(kit)}-${on}.png`;

/** O logo como imagem PNG. */
export const PngLogo = ({ kit, on = "dark", size, v = 8 }) => (
  <img src={pngSrc(kit, on, v)} width={size} height={size} alt="" style={{ display: "block", width: size, height: size, flexShrink: 0 }} />
);

/**
 * Guia de navegador com o logo como ícone. dark = guia preta, senão branca.
 * zoom 1 = tamanho real (ícone de 16 px); zoom 2 = ampliado.
 */
export const BrowserTab = ({ kit, dark = true, zoom = 1, v = 8 }) => {
  const line = dark ? "#333" : "#cfcfcf";
  const z = (v) => v * zoom;
  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: z(8),
        height: z(34),
        width: z(196),
        padding: `0 ${z(10)}px`,
        background: dark ? "#000" : "#fff",
        border: `1px solid ${line}`,
        borderBottom: "none",
        borderRadius: `${z(9)}px ${z(9)}px 0 0`,
        boxSizing: "border-box",
      }}
    >
      <img src={tabSrc(kit, dark ? "dark" : "light", v)} width={z(16)} height={z(16)} alt="" style={{ display: "block", flexShrink: 0 }} />
      <span
        style={{
          flex: 1,
          minWidth: 0,
          overflow: "hidden",
          whiteSpace: "nowrap",
          textOverflow: "ellipsis",
          font: `${z(12)}px system-ui, -apple-system, "Segoe UI", sans-serif`,
          color: dark ? "#e6e6e6" : "#1d1d1f",
        }}
      >
        SevenX Media
      </span>
      <span style={{ font: `${z(13)}px system-ui, sans-serif`, color: dark ? "#8a8a8a" : "#777", lineHeight: 1 }}>×</span>
    </div>
  );
};

export default Finished;
