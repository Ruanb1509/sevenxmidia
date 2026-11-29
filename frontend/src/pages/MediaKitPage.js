import React from "react";
import { pngSrc } from "../components/landing/LogoV8";
import { V11, SELECAO } from "../components/landing/LogoV11";
import { V12 } from "../components/landing/LogoV12";
import { V13, Finished13 } from "../components/landing/LogoV13";
import { V14, Finished14 } from "../components/landing/LogoV14";
import { V15 } from "../components/landing/LogoV15";
import { V16, Finished16 } from "../components/landing/LogoV16";
import { V17, Finished17, shape } from "../components/landing/LogoV17";
import { ln } from "../components/landing/LogoV5";
import SPEC17 from "../components/landing/logo17.json";
import ACCENT from "../components/landing/mediakit.json";

/**
 * Rota /mediakit.
 *
 * Em cima: as versões SELECIONADAS pelo dono, padronizadas em PRETO E BRANCO (leva 14:
 * logo, banner e site), e os botões do pódio final (1º, 2º, 3º). As mesmas cinco em
 * vermelho/rosa (leva 13) ficam guardadas, recolhidas.
 * Embaixo, recolhidas: as 40 versões de antes (10 finais + 30 da leva 11), com os
 * botões de seleção, para marcar mais alguma se for o caso.
 *
 * O mediakit de cada versão: banner 1500 × 500 (com o logo de perfil por cima, como
 * num perfil), logo 500 × 500 no preto e no branco, e a homepage do site com o logo.
 * A seleção e o pódio ficam guardados no navegador (localStorage).
 *
 * No topo, "O que faltava para os 100%" (leva 17): o logo do pódio com o que a conferência
 * de fechamento de um logo apontou (letras na mesma régua, ícone de guia desenhado no pixel,
 * versão de uma cor, arquivo em vetor e regras de uso), ao lado do logo de hoje (leva 16),
 * que continua sendo o do site até o dono aprovar.
 *
 * ?banner=V-N desenha só o banner dessa versão, em 1500 × 500 (é de onde saem os arquivos).
 * Página de trabalho, fora do site público.
 */
const nn = (id) => String(id).padStart(2, "0");
const dir = (v) => `${process.env.PUBLIC_URL}/kits/v${v}`;
const bannerSrc = (it) => `${dir(it.v)}/kit/banner-${nn(it.id)}.png`;
const logo500 = (it, on) => `${dir(it.v)}/kit/logo500-${nn(it.id)}-${on}.png`;
const homeSrc = (it, on) => `${dir(it.v)}/site/home-${nn(it.id)}-${on}.jpg`;
const from = ([v, id]) => `leva ${String(v).replace(".", ",")} nº ${id}`;

// as 40 de antes
const ITEMS = [
  ...V12.map((s, i) => ({
    key: `12-${i + 1}`,
    v: 12,
    id: i + 1,
    group: "final",
    label: `Final do ${from(SELECAO[i])}`,
    name: s.name.replace(" · versão final", ""),
    sub: "Versão final (só refinamento) do escolhido.",
  })),
  ...V11.map((s, i) => ({
    key: `11-${i + 1}`,
    v: 11,
    id: i + 1,
    group: "leva11",
    label: `Leva 11 nº ${i + 1}`,
    name: s.name,
    sub: `Vem do ${s.from.map(from).join(" + ")}.`,
  })),
];
const BY_KEY = Object.fromEntries(ITEMS.map((it) => [it.key, it]));
const GROUPS = [
  ["final", "Versões finais dos escolhidos"],
  ["leva11", "Leva 11"],
];

// as selecionadas, padronizadas em preto e branco (leva 14)
const PICKS = V14.map((s, i) => {
  const was = BY_KEY[`${V13[i].was[0]}-${V13[i].was[1]}`];
  return { key: `14-${i + 1}`, v: 14, id: i + 1, label: `Selecionada ${i + 1}`, name: s.name, sub: `Era: ${was.label}. ${s.idea}`, was };
});
const PICK_BY_KEY = Object.fromEntries(PICKS.map((it) => [it.key, it]));
// as mesmas cinco como estavam antes, em vermelho/rosa (leva 13)
const ROSE = V13.map((s, i) => ({ key: `13-${i + 1}`, v: 13, id: i + 1, label: `Selecionada ${i + 1}`, name: s.name }));

/** O banner antigo (das 40 de antes), em 1500 × 500. */
const Banner = ({ it }) => {
  const kit = { id: it.id };
  const src = pngSrc(kit, "dark", it.v);
  const mask = { WebkitMaskImage: `url(${src})`, maskImage: `url(${src})`, WebkitMaskSize: "contain", maskSize: "contain", WebkitMaskRepeat: "no-repeat", maskRepeat: "no-repeat", WebkitMaskPosition: "center", maskPosition: "center" };
  return (
    <div style={{ position: "relative", width: 1500, height: 500, overflow: "hidden", background: "#0a0a0b", fontFamily: "Geist, sans-serif" }}>
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(900px 520px at 16% 46%, rgba(255,255,255,0.08), rgba(255,255,255,0) 62%)" }} />
      <div style={{ position: "absolute", left: 770, top: -215, width: 930, height: 930, background: "#fff", opacity: 0.06, ...mask }} />
      <div style={{ position: "absolute", inset: 22, borderRadius: 26, border: "1.5px solid rgba(255,255,255,0.07)" }} />
      <div
        style={{
          position: "absolute",
          left: 170,
          top: 150,
          width: 200,
          height: 200,
          borderRadius: 46,
          background: "linear-gradient(145deg, #1c1c1f, #0b0b0d)",
          border: "1px solid rgba(255,255,255,0.09)",
          boxShadow: "0 34px 70px rgba(0,0,0,0.65)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <img src={src} width={176} height={176} alt="" />
      </div>
      <div style={{ position: "absolute", left: 432, top: 0, height: 500, display: "flex", alignItems: "center", fontSize: 104, fontWeight: 600, letterSpacing: "-0.035em", color: "#f4f4f4" }}>
        Seven<span style={{ color: ACCENT[it.key] || "#ffffff" }}>X</span>
      </div>
    </div>
  );
};

/**
 * O banner novo (leva 13), em 1500 × 500, feito com o próprio logo:
 * o logo grande e nítido à esquerda, sobre uma luz vermelho/rosa; a marca do site
 * (letra de quadradinhos + ponto), sem frase nenhuma; e, à direita, as partes
 * de cor do mesmo logo, gigantes, entrando aos poucos e cortadas na borda.
 */
const BannerV2 = ({ id }) => {
  const kit = { id };
  const fade = "linear-gradient(90deg, rgba(0,0,0,0) 14%, rgba(0,0,0,0.05) 22%, rgba(0,0,0,0.2) 31%, rgba(0,0,0,0.58) 45%, #000 63%)";
  return (
    <div style={{ position: "relative", width: 1500, height: 500, overflow: "hidden", background: "#050505", color: "#fff" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(640px 430px at 21% 48%, rgba(240,56,107,0.28), rgba(240,56,107,0) 72%), radial-gradient(760px 520px at 100% 100%, rgba(181,23,78,0.36), rgba(181,23,78,0) 70%)",
        }}
      />
      <div style={{ position: "absolute", left: 640, top: -390, width: 1300, height: 1300, WebkitMaskImage: fade, maskImage: fade }}>
        <Finished13 kit={kit} size={1300} only="color" cO={0.72} />
      </div>
      <div style={{ position: "absolute", left: 92, top: 30 }}>
        <Finished13 kit={kit} size={440} />
      </div>
      <div style={{ position: "absolute", left: 590, top: 0, height: 500, display: "flex", alignItems: "center" }}>
        <span style={{ display: "inline-flex", alignItems: "baseline", fontFamily: "'Doto', monospace", fontWeight: 900, fontSize: 100, lineHeight: 1, letterSpacing: "-0.02em" }}>
          SEVENX
          <span style={{ display: "inline-block", width: "0.16em", height: "0.16em", borderRadius: "50%", background: "#F0386B", marginLeft: "0.06em" }} />
        </span>
      </div>
      <svg width="1500" height="500" style={{ position: "absolute", inset: 0, mixBlendMode: "overlay", opacity: 0.5 }} aria-hidden="true">
        <filter id="bgrain">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="4" />
          <feColorMatrix values="0 0 0 0 0.5  0 0 0 0 0.5  0 0 0 0 0.5  0 0 0 1.4 -0.35" />
        </filter>
        <rect width="1500" height="500" filter="url(#bgrain)" />
      </svg>
    </div>
  );
};

/**
 * O banner em PRETO E BRANCO (leva 14), em 1500 × 500: a mesma composição do banner
 * anterior, sem cor nenhuma. O logo em preto e branco grande à esquerda, sobre uma luz
 * branca fraca; a marca do site com o ponto branco; e, à direita, a segunda tinta do
 * logo (o cinza), gigante, entrando aos poucos e cortada na borda.
 */
// clear = sem fundo (PNG transparente): saem o preto, as luzes e o grão do fundo; ink = cor das peças
// Fin = o logo a desenhar; dot = cor do ponto da marca (o logo final usa o vermelho dos pontinhos)
const BannerPB = ({ id, clear = false, ink = "#fff", Fin = Finished14, dot }) => {
  const kit = { id };
  const fade = "linear-gradient(90deg, rgba(0,0,0,0) 14%, rgba(0,0,0,0.05) 22%, rgba(0,0,0,0.2) 31%, rgba(0,0,0,0.58) 45%, #000 63%)";
  return (
    <div style={{ position: "relative", width: 1500, height: 500, overflow: "hidden", background: clear ? "transparent" : "#050505", color: ink }}>
      {!clear && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(640px 430px at 21% 48%, rgba(255,255,255,0.1), rgba(255,255,255,0) 72%), radial-gradient(760px 520px at 100% 100%, rgba(255,255,255,0.09), rgba(255,255,255,0) 70%)",
          }}
        />
      )}
      <div style={{ position: "absolute", left: 640, top: -390, width: 1300, height: 1300, WebkitMaskImage: fade, maskImage: fade }}>
        <Fin kit={kit} size={1300} only="color" cO={0.78} />
      </div>
      <div style={{ position: "absolute", left: 92, top: 30 }}>
        <Fin kit={kit} size={440} />
      </div>
      <div style={{ position: "absolute", left: 590, top: 0, height: 500, display: "flex", alignItems: "center" }}>
        <span style={{ display: "inline-flex", alignItems: "baseline", fontFamily: "'Doto', monospace", fontWeight: 900, fontSize: 100, lineHeight: 1, letterSpacing: "-0.02em" }}>
          SEVENX
          <span style={{ display: "inline-block", width: "0.16em", height: "0.16em", borderRadius: "50%", background: dot || ink, marginLeft: "0.06em" }} />
        </span>
      </div>
      {!clear && (
        <svg width="1500" height="500" style={{ position: "absolute", inset: 0, mixBlendMode: "overlay", opacity: 0.5 }} aria-hidden="true">
          <filter id="bgrain">
            <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="4" />
            <feColorMatrix values="0 0 0 0 0.5  0 0 0 0 0.5  0 0 0 0 0.5  0 0 0 1.4 -0.35" />
          </filter>
          <rect width="1500" height="500" filter="url(#bgrain)" />
        </svg>
      )}
    </div>
  );
};

const QUERY = new URLSearchParams(window.location.search);
const RENDER = QUERY.get("banner");
// &bg=0 → sem fundo (transparente); &on=light → peças em preto, para fundo claro
const CLEAR = QUERY.get("bg") === "0";
const INK = QUERY.get("on") === "light" ? "#000" : "#fff";

// ── seleção e pódio, guardados no navegador ──
const KEY = "sx-mediakit-v2";
const OLD = "sx-mediakit-v1";
const read = (k) => {
  try {
    return JSON.parse(window.localStorage.getItem(k)) || {};
  } catch (e) {
    return {};
  }
};
// a seleção feita na primeira versão da página continua valendo
const load = () => {
  const now = read(KEY);
  return { sel: now.sel || read(OLD).sel || [], pod: (now.pod || [null, null, null]).map((k) => (k ? k.replace(/^13-/, "14-") : k)) };
};

const line = "1px solid rgba(128,128,128,0.25)";
const Label = ({ children }) => <span className="font-mono text-[10px] uppercase tracking-widest text-neutral-500">{children}</span>;
const Down = ({ href, children }) => (
  <a href={href} download className="font-mono text-[10px] uppercase tracking-widest text-neutral-400 underline-offset-4 hover:text-white hover:underline">
    {children} ↓
  </a>
);
const PLACES = ["1º", "2º", "3º"];

// o mediakit de uma versão: banner + logo de perfil, logo 500 × 500 e homepage
const Kit = ({ it, wide }) => (
  <div className="flex flex-wrap items-start gap-5">
    <div className="flex flex-col gap-2">
      <Label>Banner 1500 × 500 + logo de perfil</Label>
      <div style={{ position: "relative", width: wide ? 780 : 600, maxWidth: "100%", paddingBottom: wide ? 48 : 40 }}>
        <a href={bannerSrc(it)} target="_blank" rel="noreferrer" title="Abrir o banner em tamanho real">
          <img src={bannerSrc(it)} alt="" loading="lazy" style={{ display: "block", width: "100%", aspectRatio: "3 / 1", borderRadius: 16, border: line }} />
        </a>
        <img
          src={logo500(it, "light")}
          alt=""
          loading="lazy"
          style={{ position: "absolute", left: wide ? 36 : 30, bottom: 0, width: wide ? 116 : 100, height: wide ? 116 : 100, borderRadius: "50%", border: "6px solid #0a0a0a", boxSizing: "border-box" }}
        />
      </div>
      <Down href={bannerSrc(it)}>banner</Down>
    </div>

    <div className="flex flex-col gap-2">
      <Label>Logo 500 × 500</Label>
      <div className="flex gap-2">
        {["dark", "light"].map((bg) => (
          <div key={bg} className="flex flex-col gap-2">
            <img src={logo500(it, bg)} alt="" loading="lazy" width={150} height={150} style={{ display: "block", borderRadius: 12, border: line }} />
            <Down href={logo500(it, bg)}>{bg === "dark" ? "no preto" : "no branco"}</Down>
          </div>
        ))}
      </div>
    </div>

    <div className="flex flex-col gap-2">
      <Label>Homepage do site</Label>
      <a href={homeSrc(it, "dark")} target="_blank" rel="noreferrer" title="Abrir o print inteiro">
        <img src={homeSrc(it, "dark")} alt="" loading="lazy" style={{ display: "block", width: wide ? 380 : 400, maxWidth: "100%", aspectRatio: "1280 / 760", borderRadius: 12, border: line }} />
      </a>
      <span className="flex gap-4">
        <a href={`/?kit=${it.id}&v=${it.v}`} target="_blank" rel="noreferrer" className="font-mono text-[10px] uppercase tracking-widest text-neutral-400 underline-offset-4 hover:text-white hover:underline">
          abrir o site ↗
        </a>
        <a href={homeSrc(it, "light")} target="_blank" rel="noreferrer" className="font-mono text-[10px] uppercase tracking-widest text-neutral-400 underline-offset-4 hover:text-white hover:underline">
          print no tema claro ↗
        </a>
      </span>
    </div>
  </div>
);

const Tag = ({ children }) => <span className="mr-3 rounded-full border border-neutral-700 px-2.5 py-1 font-mono text-[11px] font-normal text-neutral-300">{children}</span>;

// recorte em tamanho real (1:1) de um print da home (1280 px de largura); clicar abre o print inteiro
const Crop = ({ src, x, y, w, h }) => (
  <a href={src} target="_blank" rel="noreferrer" title="Abrir o print inteiro" style={{ display: "block", width: w, height: h, overflow: "hidden", borderRadius: 10, border: line, flexShrink: 0 }}>
    <img src={src} alt="" loading="lazy" style={{ display: "block", width: 1280, maxWidth: "none", marginLeft: -x, marginTop: -y }} />
  </a>
);
const tabSrc = (it, on) => `${dir(it.v)}/png/tab-${nn(it.id)}-${on}.png`;

// o logo adequado ao site (preto e branco): recortes do site de verdade (menu, título e quadradinho) e ícone de guia
const OnSite = ({ it }) => (
  <div className="mt-4 rounded-xl p-3" style={{ border: line }}>
    <Label>No site, em tamanho real · menu, título e o logo no meio do gráfico, sem o quadradinho de fundo</Label>
    <div className="mt-2 flex flex-wrap items-start gap-2">
      <div className="flex flex-col gap-2">
        {["dark", "light"].map((on) => (
          <Crop key={on} src={homeSrc(it, on)} x={56} y={8} w={430} h={74} />
        ))}
      </div>
      {["dark", "light"].map((on) => (
        <Crop key={on} src={homeSrc(it, on)} x={30} y={398} w={470} h={156} />
      ))}
      {["dark", "light"].map((on) => (
        <Crop key={on} src={homeSrc(it, on)} x={810} y={470} w={120} h={156} />
      ))}
      <div className="flex flex-col gap-2">
        {["dark", "light"].map((on) => (
          <span key={on} className="flex items-center gap-2 rounded-xl px-3" style={{ height: 74, background: on === "dark" ? "#000" : "#fff", border: line }}>
            {[16, 24, 32, 48].map((sz) => (
              <img key={sz} src={tabSrc(it, on)} width={sz} height={sz} alt="" />
            ))}
          </span>
        ))}
      </div>
    </div>
  </div>
);

// kit sem fundo (PNG transparente): por enquanto, só da versão que o dono pediu
const CLEAR_KIT = new Set(["14-1", "16-1", "17-1"]);
const clearSrc = (it, what, on) => `${dir(it.v)}/kit/t/${what}-${nn(it.id)}-${on}.png`;
const CHECK = {
  dark: "repeating-conic-gradient(#262626 0% 25%, #161616 0% 50%) 50% / 22px 22px",
  light: "repeating-conic-gradient(#ffffff 0% 25%, #e4e4e4 0% 50%) 50% / 22px 22px",
};
const INK_NAME = { dark: "para fundo escuro", light: "para fundo claro" };
const ClearKit = ({ it }) => (
  <div className="mt-4 rounded-xl p-3" style={{ border: line }}>
    <Label>Sem fundo · PNG transparente (o xadrez é só para mostrar a transparência)</Label>
    <div className="mt-2 flex flex-wrap items-start gap-4">
      {["dark", "light"].map((on) => (
        <div key={on} className="flex flex-col gap-2">
          <a href={clearSrc(it, "banner", on)} target="_blank" rel="noreferrer" style={{ display: "block", width: 540, maxWidth: "100%", borderRadius: 12, border: line, background: CHECK[on], overflow: "hidden" }}>
            <img src={clearSrc(it, "banner", on)} alt="" loading="lazy" style={{ display: "block", width: "100%", aspectRatio: "3 / 1" }} />
          </a>
          <Down href={clearSrc(it, "banner", on)}>banner 1500 × 500, {INK_NAME[on]}</Down>
        </div>
      ))}
      {["dark", "light"].map((on) => (
        <div key={on} className="flex flex-col gap-2">
          <a href={clearSrc(it, "logo500", on)} target="_blank" rel="noreferrer" style={{ display: "block", width: 180, borderRadius: 12, border: line, background: CHECK[on], overflow: "hidden" }}>
            <img src={clearSrc(it, "logo500", on)} alt="" loading="lazy" width={180} height={180} style={{ display: "block" }} />
          </a>
          <Down href={clearSrc(it, "logo500", on)}>logo 500 × 500, {INK_NAME[on]}</Down>
        </div>
      ))}
    </div>
  </div>
);

// O LOGO: a versão do pódio com os pontinhos da fonte em vermelho (leva 16)
const WIN = { key: "16-1", v: 16, id: 1, label: "O logo", name: V16[0].name, sub: V16[0].idea };

// ── O LOGO A 100% (leva 17): o mesmo logo do pódio com o que faltava ──
const CEM = { key: "17-1", v: 17, id: 1, label: "O logo a 100%", name: V17[0].name, sub: V17[0].idea };
const kit17 = (f) => `${dir(17)}/kit/${f}`;
const logoPng = (it, on) => `${dir(it.v)}/png/logo-${nn(it.id)}-${on}.png`;
const sitePng = (it, on) => `${dir(it.v)}/png/site-${nn(it.id)}-${on}.png`;
const pct = (x) => `${Math.round(100 * x)}%`;
const BGS = { dark: "#000", light: "#fff" };
const ON_NAME = { dark: "escuro", light: "claro" };
const ONS = ["dark", "light"];
const BOX17 = V17[0].draw({ id: 1 }); // largura e altura do logo, nas unidades do desenho

// as letras chapadas com as linhas de conferência: altura (vermelho) e ângulo (cinza)
const Guides = ({ spec }) => {
  const g = shape(spec);
  const e = g.HT / 2 + 2.5;
  return (
    <svg viewBox="-4 -7 58 42" width="100%" style={{ display: "block", background: "#000", borderRadius: 12, border: line }} aria-hidden="true">
      <path d={g.sPath} fill="#fff" />
      <g fill="none" stroke="#fff" strokeWidth={g.HT} strokeLinecap="round">
        {g.xLines.map((l, i) => (
          <path key={i} d={ln(l)} />
        ))}
      </g>
      <g fill="none" stroke="#8a8a8a" strokeWidth="0.22" strokeDasharray="0.9 0.7">
        <path d={`M${g.SWt + 0.8 * g.sl * g.tS} ${-0.8 * g.tS}L${g.SWt - 1.9 * g.sl * g.tS} ${1.9 * g.tS}`} />
        <path d={`M${g.XC + g.HA + e} ${14 - g.HA - e}L${g.XC - g.HA - e} ${14 + g.HA + e}`} />
      </g>
      <g fill="none" stroke="#FF3029" strokeWidth="0.22" strokeDasharray="0.9 0.7">
        <path d="M-4 0H54" />
        <path d="M-4 28H54" />
      </g>
    </svg>
  );
};
const facts = (s) => [
  ["Altura do X", s.XH === 28 ? "a mesma do S" : `${pct(s.XH / 28)} da altura do S (não encosta nem em cima nem embaixo)`],
  ["Traço do X", `${pct(s.HT / s.tS - 1)} mais grosso que o do S`],
  ["Corte das pontas do S", `${Math.round((Math.atan(s.sl) * 180) / Math.PI)}°${s.sl === 1 ? ", o mesmo ângulo do X e da sombra" : "; o X e a sombra estão a 45°"}`],
  ["Vão entre as letras", `${pct(s.gap / 28)} da altura das letras`],
];

const Step = ({ n, title, text, children }) => (
  <div className="rounded-xl p-3" style={{ border: line }}>
    <h4 className="text-base font-semibold text-neutral-100" style={{ fontFamily: "Geist, sans-serif", letterSpacing: "normal" }}>
      <span className="mr-2 font-mono" style={{ color: "#FF3029" }}>
        {n}
      </span>
      {title}
    </h4>
    <p className="mb-3 mt-1 max-w-3xl text-sm text-neutral-400">{text}</p>
    {children}
  </div>
);
// um quadro no preto ou no branco, que é onde o logo é testado
const Tile = ({ on, children, pad = 16, style }) => (
  <div className="flex items-center justify-center" style={{ background: BGS[on], borderRadius: 12, border: line, padding: pad, ...style }}>
    {children}
  </div>
);
// imagem pequena em tamanho real (zoom 1) ou ampliada sem borrar, para ver os pixels
const Pixel = ({ src, px, zoom = 1 }) => (
  <img src={src} alt="" width={px * zoom} height={px * zoom} style={{ display: "block", imageRendering: zoom > 1 ? "pixelated" : "auto" }} />
);
const Cap = ({ children, on = "dark" }) => (
  <span className="font-mono text-[10px] uppercase tracking-widest" style={{ color: on === "dark" ? "#8a8a8a" : "#6b6b6b" }}>
    {children}
  </span>
);

const Cem = () => {
  const resp = (SPEC17.logo.tS * 120) / BOX17.h; // a área de respiro, na escala do desenho de 120 px de altura
  return (
    <article className="rounded-2xl bg-neutral-950 p-4" style={{ border: "2px solid #FF3029" }}>
      <div className="flex flex-wrap gap-4">
        {[
          [WIN, "Antes · o logo de hoje (o que o site usa)"],
          [CEM, "Depois · o mesmo logo com o que faltava"],
        ].map(([it, lab]) => (
          <div key={it.key} className="flex flex-col gap-2">
            <Label>{lab}</Label>
            <div className="flex gap-2">
              {ONS.map((on) => (
                <Tile key={on} on={on} pad={0}>
                  <a href={logoPng(it, on)} target="_blank" rel="noreferrer" title="Abrir em tamanho real">
                    <img src={logoPng(it, on)} alt="" width={340} height={340} style={{ display: "block" }} />
                  </a>
                </Tile>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 flex flex-col gap-4">
        <Step
          n="1"
          title="As duas letras na mesma régua"
          text="O X era mais baixo que o S e ficava solto no meio; o traço dele era bem mais grosso; e as pontas do S eram cortadas num ângulo que não aparece em mais nenhum lugar do logo. Agora as duas têm a mesma altura (linhas vermelhas), o peso ficou mais próximo sem o X deixar de ser a almofada gorda, e o logo inteiro usa um ângulo só (linhas cinza): 45° no corte do S, nos braços do X e na direção da sombra."
        >
          <div className="flex flex-wrap gap-4">
            {[
              ["Antes", SPEC17.antes],
              ["Depois", SPEC17.logo],
            ].map(([lab, spec]) => (
              <div key={lab} style={{ width: 440, maxWidth: "100%" }}>
                <Guides spec={spec} />
                <table className="mt-2 w-full text-sm">
                  <tbody>
                    {facts(spec).map(([k, v]) => (
                      <tr key={k}>
                        <td className="py-0.5 pr-3 align-top text-neutral-500" style={{ whiteSpace: "nowrap" }}>
                          {lab} · {k}
                        </td>
                        <td className="py-0.5 text-neutral-200">{v}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ))}
          </div>
        </Step>

        <Step
          n="2"
          title="Ícone de guia desenhado no pixel"
          text="Na guia do navegador o logo tem 16 pixels. Hoje ele é o desenho grande encolhido, e os pontinhos vermelhos viram uma mancha. O novo é desenhado na grade de pixels: o traço do S tem 2 pixels cheios, a abertura 1, as letras 8 de altura, e a sombra vermelha vira 2 pixels na diagonal. À esquerda de cada quadro, o tamanho real; à direita, o mesmo ícone ampliado."
        >
          <div className="flex flex-wrap gap-2">
            {ONS.map((on) => (
              <Tile key={on} on={on} pad={14} style={{ alignItems: "flex-start", gap: 22 }}>
                {[
                  ["hoje", kit17(`icone/antes-16-${on}.png`)],
                  ["novo", kit17(`icone/sevenx-icone-16-para-fundo-${ON_NAME[on]}.png`)],
                ].map(([lab, src]) => (
                  <div key={lab} className="flex flex-col gap-2">
                    <Cap on={on}>{lab} · 16 px</Cap>
                    <div className="flex items-start gap-3">
                      <Pixel src={src} px={16} />
                      <Pixel src={src} px={16} zoom={9} />
                    </div>
                  </div>
                ))}
                <div className="flex flex-col gap-2">
                  <Cap on={on}>novo · 32 e 48 px</Cap>
                  <div className="flex items-start gap-3">
                    <Pixel src={kit17(`icone/sevenx-icone-32-para-fundo-${ON_NAME[on]}.png`)} px={32} />
                    <Pixel src={kit17(`icone/sevenx-icone-48-para-fundo-${ON_NAME[on]}.png`)} px={48} />
                  </div>
                </div>
              </Tile>
            ))}
          </div>
          <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
            {ONS.flatMap((on) => [16, 32, 48].map((px) => [on, px])).map(([on, px]) => (
              <Down key={`${on}${px}`} href={kit17(`icone/sevenx-icone-${px}-para-fundo-${ON_NAME[on]}.png`)}>
                {px} px, para fundo {ON_NAME[on]}
              </Down>
            ))}
          </div>
        </Step>

        <Step
          n="3"
          title="Versão de uma cor"
          text="Para quando o vermelho não pode entrar: carimbo, gravação, bordado, marca-d'água, impressão em uma tinta. O logo inteiro em branco ou inteiro em preto, e continua sendo o mesmo logo."
        >
          <div className="flex flex-wrap gap-2">
            {[
              ["dark", "branco"],
              ["light", "preto"],
            ].map(([on, cor]) => (
              <div key={on} className="flex flex-col gap-2">
                <Tile on={on} pad={22}>
                  <img src={kit17(`uma-cor/sevenx-logo-uma-cor-${cor}.png`)} alt="" width={300} style={{ display: "block" }} />
                </Tile>
                <span className="flex gap-4">
                  <Down href={kit17(`uma-cor/sevenx-logo-uma-cor-${cor}.svg`)}>{cor}, vetor (svg)</Down>
                  <Down href={kit17(`uma-cor/sevenx-logo-uma-cor-${cor}.png`)}>png sem fundo</Down>
                </span>
              </div>
            ))}
          </div>
        </Step>

        <Step
          n="4"
          title="Arquivo em vetor"
          text="Até aqui o logo só existia em PNG, que tem tamanho fixo. O vetor (SVG) é o desenho chapado, sem o relevo, e aumenta para qualquer tamanho sem perder nada: é o arquivo que gráfica, adesivo, fachada e outro designer pedem. O PNG com relevo continua sendo o da tela."
        >
          <div className="flex flex-wrap gap-2">
            {ONS.map((on) => (
              <div key={on} className="flex flex-col gap-2">
                <Tile on={on} pad={22}>
                  <img src={kit17(`vetor/sevenx-logo-para-fundo-${ON_NAME[on]}.png`)} alt="" width={300} style={{ display: "block" }} />
                </Tile>
                <span className="flex gap-4">
                  <Down href={kit17(`vetor/sevenx-logo-para-fundo-${ON_NAME[on]}.svg`)}>para fundo {ON_NAME[on]}, vetor (svg)</Down>
                  <Down href={kit17(`vetor/sevenx-logo-para-fundo-${ON_NAME[on]}.png`)}>png sem fundo</Down>
                </span>
              </div>
            ))}
          </div>
        </Step>

        <Step n="5" title="Regras de uso" text="O mínimo para o logo sair igual em qualquer lugar, feito por qualquer pessoa: quanto espaço deixar em volta, qual versão usar em cada tamanho e quais são as cores.">
          <div className="flex flex-wrap items-start gap-2">
            <div className="flex flex-col gap-2">
              <Tile on="light" pad={18}>
                <div style={{ padding: resp, border: "1px dashed #F5120A" }}>
                  <img src={kit17("vetor/sevenx-logo-para-fundo-claro.png")} alt="" style={{ display: "block", height: 120, width: "auto", maxWidth: "none", outline: "1px solid rgba(0,0,0,0.18)" }} />
                </div>
              </Tile>
              <span className="max-w-xs text-sm text-neutral-400">
                <b className="font-semibold text-neutral-200">Respiro.</b> Em volta do logo fica livre, no mínimo, a espessura do S (a faixa tracejada). Nada de texto, borda ou outra marca dentro dela.
              </span>
            </div>

            <div className="flex flex-col gap-2">
              <Tile on="dark" pad={18} style={{ alignItems: "flex-end", gap: 26, minHeight: 194 }}>
                <div className="flex flex-col items-center gap-2">
                  <img src={logoPng(CEM, "dark")} alt="" width={119} height={119} style={{ display: "block", margin: "-27px 0" }} />
                  <Cap>completo · 64 px ou mais</Cap>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <img src={sitePng(CEM, "dark")} alt="" style={{ display: "block", height: 28, width: "auto", maxWidth: "none" }} />
                  <Cap>de site · 28 a 64 px</Cap>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <Pixel src={kit17("icone/sevenx-icone-16-para-fundo-escuro.png")} px={16} />
                  <Cap>ícone · abaixo de 28 px</Cap>
                </div>
              </Tile>
              <span className="max-w-md text-sm text-neutral-400">
                <b className="font-semibold text-neutral-200">Tamanho.</b> Medido pela altura do logo, cada versão no tamanho mínimo dela: o logo completo (pontinhos pequenos) a partir de 64 px; a versão de site (pontinhos maiores) de 28 a 64 px; abaixo disso, o ícone (16, 32 e 48 px).
              </span>
            </div>

            <div className="flex flex-col gap-2">
              <div className="flex gap-2">
                {[
                  ["#FFFFFF", "branco", "letras no fundo escuro"],
                  ["#000000", "preto", "letras no fundo claro"],
                  ["#FF3029", "vermelho", "pontinhos no fundo escuro"],
                  ["#F5120A", "vermelho", "pontinhos no fundo claro"],
                ].map(([hex, nome, uso]) => (
                  <div key={hex} className="flex flex-col gap-1" style={{ width: 108 }}>
                    <div style={{ height: 64, borderRadius: 10, background: hex, border: line }} />
                    <span className="font-mono text-xs text-neutral-200">{hex}</span>
                    <span className="text-xs text-neutral-500">
                      {nome} · {uso}
                    </span>
                  </div>
                ))}
              </div>
              <span className="max-w-md text-sm text-neutral-400">
                <b className="font-semibold text-neutral-200">Cores e fundo.</b> Só essas, que são as do site. O logo vai sobre preto ou sobre branco; em cima de foto ou de cor, usa-se a versão de uma cor. Não esticar, não inclinar, não trocar as cores, não pôr contorno nem sombra por fora.
              </span>
            </div>
          </div>
        </Step>
      </div>

      <details className="mt-4 rounded-xl p-3" style={{ border: line }}>
        <summary className="cursor-pointer text-base font-semibold text-neutral-100">
          O kit desta versão <span className="font-mono text-sm font-normal text-neutral-500">banner, logo 500 × 500, sem fundo e no site · clique para abrir</span>
        </summary>
        <div className="mt-4">
          <Kit it={CEM} wide />
          <ClearKit it={CEM} />
          <OnSite it={CEM} />
        </div>
      </details>
    </article>
  );
};

// a versão 1 com elementos da fonte do site (leva 15): as opções, sem fundo
const FONT = V15.map((s, i) => ({ key: `15-${i + 1}`, v: 15, id: i + 1, label: `Opção ${i + 1}`, name: s.name, sub: s.idea }));
const FontCard = ({ it }) => (
  <article id={`mk-${it.key}`} className="rounded-2xl bg-neutral-950 p-4" style={{ border: "2px solid #262626" }}>
    <header className="mb-4">
      <h3 className="text-base font-semibold text-neutral-100">
        <Tag>{it.label}</Tag>
        {it.name}
      </h3>
      <p className="mt-1 text-sm text-neutral-500">{it.sub}</p>
    </header>
    <div className="flex flex-wrap items-start gap-5">
      <div className="flex flex-col gap-2">
        <Label>O logo, no preto e no branco</Label>
        <div className="flex gap-2">
          {["dark", "light"].map((on) => (
            <div key={on} className="flex items-center justify-center rounded-xl" style={{ width: 240, height: 240, background: on === "dark" ? "#000" : "#fff", border: line }}>
              <img src={pngSrc({ id: it.id }, on, it.v)} alt="" loading="lazy" width={220} height={220} />
            </div>
          ))}
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <Label>Sem fundo · logo 500 × 500 em PNG transparente</Label>
        <div className="flex gap-2">
          {["dark", "light"].map((on) => (
            <div key={on} className="flex flex-col gap-2">
              <a href={clearSrc(it, "logo500", on)} target="_blank" rel="noreferrer" style={{ display: "block", width: 160, borderRadius: 12, border: line, background: CHECK[on], overflow: "hidden" }}>
                <img src={clearSrc(it, "logo500", on)} alt="" loading="lazy" width={160} height={160} style={{ display: "block" }} />
              </a>
              <Down href={clearSrc(it, "logo500", on)}>{INK_NAME[on]}</Down>
            </div>
          ))}
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <Label>Homepage do site</Label>
        <a href={homeSrc(it, "dark")} target="_blank" rel="noreferrer" title="Abrir o print inteiro">
          <img src={homeSrc(it, "dark")} alt="" loading="lazy" style={{ display: "block", width: 380, maxWidth: "100%", aspectRatio: "1280 / 760", borderRadius: 12, border: line }} />
        </a>
        <a href={`/?kit=${it.id}&v=${it.v}`} target="_blank" rel="noreferrer" className="font-mono text-[10px] uppercase tracking-widest text-neutral-400 underline-offset-4 hover:text-white hover:underline">
          abrir o site ↗
        </a>
      </div>
    </div>
    <OnSite it={it} />
  </article>
);

// uma das selecionadas: com os botões do pódio
const Pick = ({ it, pod, place }) => {
  const at = pod.indexOf(it.key);
  return (
    <article id={`mk-${it.key}`} className="rounded-2xl bg-neutral-950 p-4" style={{ border: at >= 0 ? "2px solid #ffffff" : "2px solid #262626" }}>
      <header className="mb-4 flex flex-wrap items-center gap-x-4 gap-y-2">
        <div className="flex items-center gap-1.5">
          <Label>Pódio</Label>
          {PLACES.map((p, k) => (
            <button
              key={p}
              type="button"
              onClick={() => place(it.key, k)}
              aria-pressed={pod[k] === it.key}
              data-testid={`pod-${it.key}-${k + 1}`}
              className={`h-10 w-12 rounded-full text-sm font-semibold transition-colors ${pod[k] === it.key ? "bg-white text-black" : "border border-neutral-600 text-neutral-200 hover:border-white"}`}
            >
              {p}
            </button>
          ))}
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="text-base font-semibold text-neutral-100">
            <Tag>{it.label}</Tag>
            {it.name}
          </h3>
          <p className="mt-1 text-sm text-neutral-500">{it.sub}</p>
        </div>
      </header>
      <Kit it={it} wide />
      {CLEAR_KIT.has(it.key) && <ClearKit it={it} />}
      <OnSite it={it} />
    </article>
  );
};

// uma das 40 de antes: com o botão de seleção
const Card = ({ it, on, toggle }) => (
  <article id={`mk-${it.key}`} className="rounded-2xl bg-neutral-950 p-4" style={{ border: on ? "2px solid #ffffff" : "2px solid #262626" }}>
    <header className="mb-4 flex flex-wrap items-center gap-x-4 gap-y-2">
      <button
        type="button"
        onClick={() => toggle(it.key)}
        aria-pressed={on}
        data-testid={`sel-${it.key}`}
        className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${on ? "bg-white text-black" : "border border-neutral-600 text-neutral-200 hover:border-white"}`}
      >
        {on ? "✓ Selecionada" : "Selecionar"}
      </button>
      <div className="min-w-0 flex-1">
        <h3 className="text-base font-semibold text-neutral-100">
          <Tag>{it.label}</Tag>
          {it.name}
        </h3>
        <p className="mt-1 text-sm text-neutral-500">{it.sub}</p>
      </div>
    </header>
    <Kit it={it} />
  </article>
);

const Podium = ({ pod, place }) => (
  <div className="mt-4 flex flex-wrap items-end gap-3" data-testid="podio">
    {[1, 0, 2].map((k) => {
      const it = pod[k] && PICK_BY_KEY[pod[k]];
      return (
        <div key={k} className="flex flex-col items-center gap-2 rounded-2xl bg-neutral-950 px-4 pb-4 pt-3" style={{ border: line, width: 210, minHeight: [248, 216, 200][k] }}>
          <span className="text-2xl font-semibold text-white">{PLACES[k]}</span>
          {it ? (
            <>
              <img src={logo500(it, "dark")} alt="" width={132} height={132} style={{ borderRadius: 12, border: line }} />
              <span className="text-center font-mono text-[11px] text-neutral-300">{it.label}</span>
              <button type="button" onClick={() => place(it.key, k)} className="font-mono text-[10px] uppercase tracking-widest text-neutral-500 hover:text-white">
                tirar
              </button>
            </>
          ) : (
            <span className="px-2 pt-6 text-center text-sm text-neutral-600">vazio — marque {PLACES[k]} numa das selecionadas</span>
          )}
        </div>
      );
    })}
  </div>
);

const MediaKitPage = () => {
  const [sel, setSel] = React.useState(() => load().sel.filter((k) => BY_KEY[k]));
  const [pod, setPod] = React.useState(() => load().pod.map((k) => (PICK_BY_KEY[k] ? k : null)));
  const [only, setOnly] = React.useState(false);
  const [copied, setCopied] = React.useState(false);

  React.useEffect(() => {
    try {
      window.localStorage.setItem(KEY, JSON.stringify({ sel, pod }));
    } catch (e) {
      // sem armazenamento: vale só enquanto a página estiver aberta
    }
  }, [sel, pod]);

  const toggle = (key) => setSel(sel.includes(key) ? sel.filter((k) => k !== key) : [...sel, key]);
  const place = (key, pos) => {
    const next = pod.map((k) => (k === key ? null : k));
    next[pos] = pod[pos] === key ? null : key;
    setPod(next);
  };

  // o texto para mandar na conversa
  const chosen = ITEMS.filter((it) => sel.includes(it.key));
  const done = pod.filter(Boolean).length;
  const text = [
    `Pódio: ${PLACES.map((p, k) => `${p} ${pod[k] ? `${PICK_BY_KEY[pod[k]].label} (${PICK_BY_KEY[pod[k]].name})` : "—"}`).join("; ")}`,
    `Marcadas nas 40 de antes (${chosen.length}): ${chosen.map((it) => it.label).join("; ") || "nenhuma"}`,
  ].join("\n");
  const copy = () => {
    if (navigator.clipboard && navigator.clipboard.writeText)
      navigator.clipboard.writeText(text).then(
        () => {
          setCopied(true);
          window.setTimeout(() => setCopied(false), 1600);
        },
        () => {}
      );
  };
  const shown = only ? chosen : ITEMS;
  const pill = "rounded-full px-4 py-2 text-sm transition-colors";
  const off = "border border-neutral-700 text-neutral-300 hover:border-neutral-400";

  return (
    <div className="min-h-screen bg-black px-5 pb-16 text-neutral-200" style={{ fontFamily: "Geist, sans-serif" }}>
      <div className="mx-auto max-w-[1560px]">
        <div className="sticky top-0 z-20 -mx-5 flex flex-wrap items-center gap-2 border-b border-neutral-800 bg-black/90 px-5 py-3 backdrop-blur">
          <span className="mr-2 text-sm font-semibold text-white" data-testid="contagem">
            Pódio: {done} de 3 definidos
          </span>
          <a href="#cem" className={`${pill} bg-white font-semibold text-black`}>
            O que faltava
          </a>
          <a href="#logo" className={`${pill} ${off}`}>
            O logo de hoje
          </a>
          <a href="#selecionadas" className={`${pill} ${off}`}>
            As {PICKS.length} selecionadas
          </a>
          <a href="#fonte" className={`${pill} ${off}`}>
            As 3 opções em cinza
          </a>
          <a href="#antes" className={`${pill} ${off}`}>
            As 40 de antes
          </a>
          <button type="button" onClick={copy} className={`${pill} ${off}`}>
            {copied ? "Copiado ✓" : "Copiar o pódio"}
          </button>
          <a href="/selecao" className={`${pill} ml-auto border border-neutral-800 text-neutral-500 hover:border-neutral-500 hover:text-neutral-200`}>
            Voltar para a seleção
          </a>
        </div>

        <h1 className="pt-10 text-4xl font-semibold tracking-tight text-white" style={{ fontFamily: "Geist, sans-serif" }}>
          SevenX — mediakit
        </h1>
        <p className="mt-3 max-w-3xl text-neutral-400">
          Só a versão que você colocou no pódio, com os pontinhos da fonte do site em vermelho. Em cima, o que faltava para ela ficar 100%; logo
          abaixo, o logo de hoje, que é o que o site usa. O resto continua guardado mais abaixo, recolhido.
        </p>

        <section id="cem" className="pt-8" style={{ scrollMarginTop: 80 }}>
          <h2 className="mb-1 text-2xl font-semibold text-white" style={{ fontFamily: "Geist, sans-serif" }}>
            O que faltava para os 100%
          </h2>
          <p className="mb-4 max-w-3xl text-sm text-neutral-400">
            Passei o logo pela conferência que se faz antes de fechar um logo: se as letras estão acertadas entre si, se ele aguenta tamanho pequeno,
            se funciona em uma cor só, se existe em vetor e se tem regra de uso. Faltavam cinco coisas. Abaixo está a mesma versão com as cinco
            resolvidas. O logo de hoje não foi mexido e continua no site até você aprovar esta.
          </p>
          <Cem />
        </section>

        <section id="logo" className="pt-12" style={{ scrollMarginTop: 80 }}>
          <h2 className="mb-1 text-2xl font-semibold text-white" style={{ fontFamily: "Geist, sans-serif" }}>
            O logo de hoje
          </h2>
          <p className="mb-4 max-w-3xl text-sm text-neutral-400">
            As letras em preto e branco e, no lugar da sombra em losangos, os quadradinhos da fonte do site em vermelho. Abaixo: banner, logo 500 × 500,
            os mesmos arquivos sem fundo e o logo no site de verdade.
          </p>
          <article className="rounded-2xl bg-neutral-950 p-4" style={{ border: "2px solid #ffffff" }}>
            <h3 className="mb-4 text-base font-semibold text-neutral-100">
              <Tag>{WIN.label}</Tag>
              {WIN.name}
            </h3>
            <Kit it={WIN} wide />
            <ClearKit it={WIN} />
            <OnSite it={WIN} />
          </article>
        </section>

        <section className="pt-10">
          <h2 className="text-2xl font-semibold text-white" style={{ fontFamily: "Geist, sans-serif" }}>
            Pódio final
          </h2>
          <Podium pod={pod} place={place} />
          <pre className="mt-4 max-w-4xl whitespace-pre-wrap rounded-xl bg-neutral-950 p-3 font-mono text-xs text-neutral-400" style={{ border: line }} data-testid="lista">
            {text}
          </pre>
        </section>

        <details id="selecionadas" className="pt-12" style={{ scrollMarginTop: 80 }}>
          <summary className="cursor-pointer text-2xl font-semibold text-white" style={{ fontFamily: "Geist, sans-serif" }}>
            As {PICKS.length} selecionadas, em preto e branco <span className="font-mono text-sm font-normal text-neutral-500">guardadas · clique para abrir</span>
          </summary>
          <p className="mb-4 mt-2 max-w-3xl text-sm text-neutral-400">
            Tudo em preto e branco: letras e contorno em branco (ou preto, no fundo branco) e a sombra ou o preenchimento em cinza. Nenhum desenho
            mudou.
          </p>
          <div className="flex flex-col gap-4">
            {PICKS.map((it) => (
              <Pick key={it.key} it={it} pod={pod} place={place} />
            ))}
          </div>
        </details>

        <details id="fonte" className="pt-12" style={{ scrollMarginTop: 80 }}>
          <summary className="cursor-pointer text-2xl font-semibold text-white" style={{ fontFamily: "Geist, sans-serif" }}>
            As 3 opções de antes, com os quadradinhos em cinza <span className="font-mono text-sm font-normal text-neutral-500">guardadas · clique para abrir</span>
          </summary>
          <p className="mb-4 mt-2 max-w-3xl text-sm text-neutral-400">
            Feitas a partir da mesma versão do pódio, antes de os pontinhos passarem para o vermelho. O logo de cima é a opção 1 em vermelho.
          </p>
          <div className="flex flex-col gap-4">
            {FONT.map((it) => (
              <FontCard key={it.key} it={it} />
            ))}
          </div>
        </details>

        <details id="rosa" className="pt-12" style={{ scrollMarginTop: 80 }}>
          <summary className="cursor-pointer text-2xl font-semibold text-white" style={{ fontFamily: "Geist, sans-serif" }}>
            As mesmas cinco em vermelho/rosa <span className="font-mono text-sm font-normal text-neutral-500">guardadas · clique para abrir</span>
          </summary>
          <p className="mb-4 mt-2 max-w-3xl text-sm text-neutral-400">Como estavam antes de passar para preto e branco: logo e banner em vermelho/rosa.</p>
          <div className="flex flex-col gap-4">
            {ROSE.map((it) => (
              <article key={it.key} className="rounded-2xl bg-neutral-950 p-4" style={{ border: "2px solid #262626" }}>
                <h3 className="mb-4 text-base font-semibold text-neutral-100">
                  <Tag>{it.label}</Tag>
                  {it.name}
                </h3>
                <Kit it={it} wide />
              </article>
            ))}
          </div>
        </details>

        <details id="antes" className="pt-12" style={{ scrollMarginTop: 80 }}>
          <summary className="cursor-pointer text-2xl font-semibold text-white" style={{ fontFamily: "Geist, sans-serif" }}>
            As 40 de antes <span className="font-mono text-sm font-normal text-neutral-500">{sel.length} marcadas · clique para abrir</span>
          </summary>
          <p className="mb-4 mt-2 max-w-3xl text-sm text-neutral-400">
            As 10 versões finais e as 30 da leva 11, como estavam (cores e banners antigos). As que você marcou continuam marcadas; se marcar mais
            alguma, eu padronizo e faço o banner novo dela também.
          </p>
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={() => setOnly(false)} className={`${pill} ${!only ? "bg-white font-semibold text-black" : off}`}>
              Ver todas
            </button>
            <button type="button" onClick={() => setOnly(true)} disabled={!sel.length} data-testid="so-selecionadas" className={`${pill} ${only ? "bg-white font-semibold text-black" : off} disabled:cursor-not-allowed disabled:opacity-40`}>
              Ver só as marcadas
            </button>
          </div>
          {GROUPS.map(([g, title]) => {
            const list = shown.filter((it) => it.group === g);
            if (!list.length) return null;
            return (
              <section key={g} className="pt-8">
                <h3 className="mb-4 text-xl font-semibold text-white" style={{ fontFamily: "Geist, sans-serif" }}>
                  {title} <span className="font-mono text-sm font-normal text-neutral-500">{list.length}</span>
                </h3>
                <div className="flex flex-col gap-4">
                  {list.map((it) => (
                    <Card key={it.key} it={it} on={sel.includes(it.key)} toggle={toggle} />
                  ))}
                </div>
              </section>
            );
          })}
        </details>
      </div>
    </div>
  );
};

// ?banner=V-N: só o banner, para gerar o arquivo
const BannerOnly = () => {
  const it = BY_KEY[RENDER];
  const m = /^(13|14|16|17)-(\d+)$/.exec(RENDER || "");
  const One = m && m[1] === "13" ? BannerV2 : BannerPB;
  const extra = m && m[1] === "16" ? { Fin: Finished16, dot: "#FF3029" } : m && m[1] === "17" ? { Fin: Finished17, dot: "#FF3029" } : {};
  return (
    <>
      <style>{`html, body, #root, .App { margin: 0; background: ${CLEAR ? "transparent" : "#050505"} !important; overflow: hidden; }`}</style>
      {m ? <One id={Number(m[2])} clear={CLEAR} ink={INK} {...extra} /> : it ? <Banner it={it} /> : null}
    </>
  );
};

export default RENDER ? BannerOnly : MediaKitPage;
