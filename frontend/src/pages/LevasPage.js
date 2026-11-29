import React from "react";
import { KITS } from "../components/landing/kits";
import { KitLogo } from "../components/landing/Logo";
import { Layered } from "../components/landing/LogoV4";
import { Built, V5 } from "../components/landing/LogoV5";
import { Mixed, V6, V6_CONFIGS } from "../components/landing/LogoV6";
import { Remix, V7, V7_CONFIGS } from "../components/landing/LogoV7";
import { PngLogo, BrowserTab } from "../components/landing/LogoV8";
import { V9, V9_CONFIGS } from "../components/landing/LogoV9";
import { V9B, V9B_CONFIGS, V9B_ITEMS } from "../components/landing/LogoV9b";
import { V10, V10_CONFIGS, V10_ITEMS } from "../components/landing/LogoV10";
import { V11, V11_CONFIGS } from "../components/landing/LogoV11";
import { V12, V12_CONFIGS, V12_ITEMS } from "../components/landing/LogoV12";
import { V13, V13_CONFIGS, V13_ITEMS } from "../components/landing/LogoV13";
import { V14, V14_CONFIGS, V14_ITEMS } from "../components/landing/LogoV14";
import { V15, V15_CONFIGS, V15_ITEMS } from "../components/landing/LogoV15";
import { V16, V16_CONFIGS, V16_ITEMS } from "../components/landing/LogoV16";
import { V17, V17_CONFIGS, V17_ITEMS } from "../components/landing/LogoV17";

/**
 * Rota /levas: as levas 6 a 17 do catálogo de logos numa página só,
 * sem trocar de versão. Página de trabalho, fora do site público.
 */
const BLACK = "#050505";
const WHITE = "#fafafa";

const LEVAS = [
  {
    v: 0,
    title: "Leva 0",
    sub: "Só os símbolos, sem letra: os 30 logos como eram antes de entrar o S. Não tem home própria (nas levas 1 a 3 eles aparecem junto com o S).",
    name: (kit) => kit.name,
    symbols: true,
    min: 360,
  },
  {
    v: 1,
    title: "Leva 1",
    sub: "O símbolo compondo o S: como expoente, no canto, saindo do meio, vazado ou por dentro.",
    name: (kit) => kit.name,
    legacy: true,
    min: 360,
  },
  {
    v: 2,
    title: "Leva 2",
    sub: "S e símbolo fundidos numa peça só: o símbolo entra por cima da ponta do S, com tons de opacidade.",
    name: (kit) => kit.name,
    legacy: true,
    min: 360,
  },
  {
    v: 3,
    title: "Leva 3",
    sub: "Bloco em grade: o S à esquerda e, à direita, o símbolo sobre o x.",
    name: (kit) => kit.name,
    legacy: true,
    min: 360,
  },
  {
    v: 4,
    title: "Leva 4",
    sub: "Letras SX + símbolo em degradê, por baixo ou ao lado. Quando o símbolo já é um X, ele entra no lugar do X.",
    Logo: Layered,
    name: (kit) => kit.name,
  },
  {
    v: 5,
    title: "Leva 5",
    sub: "SX construído: elementos que já são o S e o X, no lugar das letras.",
    Logo: Built,
    name: (kit) => V5[kit.id - 1].name,
  },
  {
    v: 6,
    title: "Leva 6",
    sub: "A leva 4 combinada com a leva 5, em cinco configurações (seis logos em cada).",
    Logo: Mixed,
    name: (kit) => V6[kit.id - 1].name,
    groups: V6_CONFIGS,
    groupOf: (kit) => V6[kit.id - 1].cfg,
  },
  {
    v: 7,
    title: "Leva 7",
    sub: "A Halftone e os dez favoritos da leva 4, redesenhados com as construções da leva 5 para fazerem sentido juntos.",
    Logo: Remix,
    name: (kit) => V7[kit.id - 1].name,
    groups: V7_CONFIGS,
    groupOf: (kit) => V7[kit.id - 1].cfg,
  },
  {
    v: 8,
    title: "Leva 8",
    sub: "Os mesmos 30 logos da leva 7 com acabamento só no logo (grão, luz e relevo), exportados em PNG de fundo transparente. Cada um no preto puro, no branco puro e como ícone de guia do navegador.",
    name: (kit) => V7[kit.id - 1].name,
    groups: V7_CONFIGS,
    groupOf: (kit) => V7[kit.id - 1].cfg,
    png: true,
    min: 470,
  },
  {
    v: 9,
    title: "Leva 9",
    sub: "Os 20 kits da leva 4 que ficaram de fora dos favoritos, cada um redesenhado, e mais dez ideias livres. Já no formato final da leva 8: acabamento só no logo, PNG transparente, preto e branco puros e ícone de guia.",
    name: (kit) => V9[kit.id - 1].name,
    groups: V9_CONFIGS,
    groupOf: (kit) => V9[kit.id - 1].cfg,
    png: true,
    min: 470,
  },
  {
    v: 9.5,
    title: "Leva 9.5",
    sub: "A antiga leva 10, guardada: a união das texturizadas (leva 8) com a leva 9, em 48 combinações cruzadas.",
    name: (kit) => V9B[kit.id - 1].name,
    groups: V9B_CONFIGS,
    groupOf: (kit) => V9B[kit.id - 1].cfg,
    items: V9B_ITEMS,
    png: true,
    min: 470,
  },
  {
    v: 10,
    title: "Leva 10",
    sub: "A leva 0 (os 30 símbolos, sem letra) mesclada com a leva 9. O símbolo entra no lugar do X, no lugar do S, por baixo das letras, por cima como textura ou como ponto final. Nenhum é monocromático: letras e símbolo têm cores diferentes, e nenhuma dupla de cores se repete. Do 49 em diante as cores são padronizadas nas da Halftone (bordô → rosa, mais a cor do texto) e as mesclas seguem a ideia da Halftone por baixo.",
    name: (kit) => V10[kit.id - 1].name,
    groups: V10_CONFIGS,
    groupOf: (kit) => V10[kit.id - 1].cfg,
    items: V10_ITEMS,
    png: true,
    min: 470,
  },
  {
    v: 11,
    title: "Leva 11",
    sub: "O aprofundamento dos dez escolhidos (página /selecao): cores livres, formas novas e três ferramentas novas — fade de verdade na sombra longa, retícula de pontos redondos e volume nas formas macias.",
    name: (kit) => V11[kit.id - 1].name,
    groups: V11_CONFIGS,
    groupOf: (kit) => V11[kit.id - 1].cfg,
    png: true,
    min: 470,
  },
  {
    v: 12,
    title: "Leva 12",
    sub: "A versão final de cada um dos dez escolhidos (página /selecao). É só refinamento: o desenho é o do original, com lustre, brilho e cor refinados.",
    name: (kit) => V12[kit.id - 1].name,
    groups: V12_CONFIGS,
    groupOf: (kit) => V12[kit.id - 1].cfg,
    items: V12_ITEMS,
    png: true,
    min: 470,
  },
  {
    v: 13,
    title: "Leva 13",
    sub: "As cinco versões selecionadas no mediakit (página /mediakit), com a cor padronizada no vermelho/rosa das versões finais. Nenhum desenho mudou.",
    name: (kit) => V13[kit.id - 1].name,
    groups: V13_CONFIGS,
    groupOf: (kit) => V13[kit.id - 1].cfg,
    items: V13_ITEMS,
    png: true,
    min: 470,
  },
  {
    v: 14,
    title: "Leva 14",
    sub: "As mesmas cinco selecionadas, padronizadas em preto e branco (o padrão para logo, banner e site). A tinta de cor virou um cinza; nenhum desenho mudou.",
    name: (kit) => V14[kit.id - 1].name,
    groups: V14_CONFIGS,
    groupOf: (kit) => V14[kit.id - 1].cfg,
    items: V14_ITEMS,
    png: true,
    min: 470,
  },
  {
    v: 15,
    title: "Leva 15",
    sub: "A versão 1 (S pesado + X almofada com sombra longa, em preto e branco) com elementos da fonte do site: os quadradinhos entram na sombra, viram o ponto final ou escrevem o logo inteiro.",
    name: (kit) => V15[kit.id - 1].name,
    groups: V15_CONFIGS,
    groupOf: (kit) => V15[kit.id - 1].cfg,
    items: V15_ITEMS,
    png: true,
    min: 470,
  },
  {
    v: 16,
    title: "Leva 16",
    sub: "O logo: a versão que foi para o pódio (a selecionada 1), com os pontinhos da fonte do site em vermelho no lugar da sombra em losangos. É o logo que o site usa.",
    name: (kit) => V16[kit.id - 1].name,
    groups: V16_CONFIGS,
    groupOf: (kit) => V16[kit.id - 1].cfg,
    items: V16_ITEMS,
    png: true,
    min: 470,
  },
  {
    v: 17,
    title: "Leva 17",
    sub: "O logo a 100%: o da leva 16 com o que faltava na conferência de logo pronto. As duas letras na mesma altura, com o peso mais próximo e um ângulo só (45°); o resto é igual. O ícone de guia é desenhado no pixel.",
    name: (kit) => V17[kit.id - 1].name,
    groups: V17_CONFIGS,
    groupOf: (kit) => V17[kit.id - 1].cfg,
    items: V17_ITEMS,
    png: true,
    min: 470,
  },
];

// a página mostra só da leva 6 em diante; as anteriores continuam salvas no catálogo (/kits)
const SHOWN = LEVAS.filter((l) => l.v >= 6);

const Tile = ({ bg, fg, children }) => (
  <div
    className="flex flex-1 items-center justify-center rounded-xl"
    style={{ aspectRatio: "1 / 1", background: bg, color: fg, border: "1px solid rgba(128,128,128,0.25)" }}
  >
    {children}
  </div>
);

// ícone só com o símbolo: quadrado na cor do kit (ou branco, nos kits preto e branco)
const SymbolIcon = ({ kit }) => {
  const grad = kit.grad ? `linear-gradient(135deg, ${kit.grad[0]}, ${kit.grad[1]})` : null;
  const flat = kit.colors ? kit.tileBg || (kit.colors.a === "fg" ? "#111111" : kit.colors.a) : "#fafafa";
  const on = kit.tileColors ? kit.tileColors.a : kit.colors ? kit.tileOn || "#ffffff" : "#050505";
  return (
    <span
      style={{ width: 84, height: 84, borderRadius: 20, display: "inline-flex", alignItems: "center", justifyContent: "center", background: (kit.colors && !kit.tileBg && grad) || flat }}
    >
      <KitLogo kit={kit} variant="symbol" mono size={58} fg={on} under={kit.grad && !kit.tileBg ? kit.grad[0] : flat} v={1} />
    </span>
  );
};

const Card = ({ kit, leva }) => {
  const { Logo } = leva;
  const Box = leva.symbols ? "div" : "a";
  const link = leva.symbols ? {} : { href: `/?kit=${kit.id}&v=${leva.v}`, target: "_blank", rel: "noreferrer", title: "Abrir a home com este logo" };
  return (
    <Box
      {...link}
      className="group block rounded-2xl border border-neutral-800 bg-neutral-950 p-3 transition-colors hover:border-neutral-500"
    >
      <div className="mb-2.5 flex min-h-[2.4rem] items-start justify-between gap-2">
        <span className="text-sm font-semibold leading-snug text-neutral-100">
          <span className="mr-2 font-mono text-xs font-normal text-neutral-500">{String(kit.id).padStart(2, "0")}</span>
          {leva.name(kit)}
        </span>
        <span className="shrink-0 font-mono text-[10px] uppercase tracking-widest text-neutral-600 group-hover:text-white">
          {leva.symbols ? "" : "home ↗"}
        </span>
      </div>
      {leva.symbols ? (
        <div className="flex gap-2">
          <Tile bg="#000" fg="#fff">
            <KitLogo kit={kit} variant="symbol" size={76} fg="#fff" under="#000" v={1} />
          </Tile>
          <Tile bg="#fff" fg="#000">
            <KitLogo kit={kit} variant="symbol" size={76} fg="#000" under="#fff" v={1} />
          </Tile>
          <Tile bg="#0c0c0c" fg="#fff">
            <SymbolIcon kit={kit} />
          </Tile>
        </div>
      ) : leva.legacy ? (
        <div className="flex gap-2">
          <Tile bg="#000" fg="#fff">
            <KitLogo kit={kit} variant="bare" size={84} fg="#fff" under="#000" v={leva.v} />
          </Tile>
          <Tile bg="#fff" fg="#000">
            <KitLogo kit={kit} variant="bare" size={84} fg="#000" under="#fff" v={leva.v} />
          </Tile>
          <Tile bg="#0c0c0c" fg="#fff">
            {kit.colors ? <KitLogo kit={kit} size={84} v={leva.v} /> : <KitLogo kit={kit} mono size={84} bg="#fafafa" fg="#050505" v={leva.v} />}
          </Tile>
        </div>
      ) : leva.png ? (
        <div className="flex items-stretch gap-2">
          {["dark", "light"].map((on) => (
            <div
              key={on}
              className="flex items-center justify-center rounded-xl"
              style={{ width: 112, height: 112, flexShrink: 0, background: on === "dark" ? "#000" : "#fff", border: "1px solid rgba(128,128,128,0.25)" }}
            >
              <PngLogo kit={kit} on={on} size={92} v={leva.v} />
            </div>
          ))}
          <div className="flex min-w-0 flex-1 flex-col justify-between">
            {["dark", "light"].map((on) => (
              <div
                key={on}
                className="flex items-end rounded-xl px-2 pt-3"
                style={{ height: 52, background: on === "dark" ? "#000" : "#fff", border: "1px solid rgba(128,128,128,0.25)" }}
              >
                <BrowserTab kit={kit} dark={on === "dark"} v={leva.v} />
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="flex gap-2">
          <Tile bg={BLACK} fg={WHITE}>
            <Logo kit={kit} size={84} />
          </Tile>
          <Tile bg={WHITE} fg={BLACK}>
            <Logo kit={kit} size={84} />
          </Tile>
        </div>
      )}
    </Box>
  );
};

const LevasPage = () => (
  <div className="min-h-screen bg-black px-5 py-12 text-neutral-200" style={{ fontFamily: "Geist, sans-serif" }}>
    <div className="mx-auto max-w-[1560px]">
      <h1 className="text-4xl font-semibold tracking-tight text-white" style={{ fontFamily: "Geist, sans-serif" }}>
        SevenX — levas 6 a 17
      </h1>
      <p className="mt-3 max-w-3xl text-neutral-400">
        Da leva 6 em diante, numa página só, cada logo no preto e no branco. Nas levas 8 a 17 eles são PNGs com
        acabamento e aparecem também como ícone de guia do navegador. As levas 0 a 5 continuam salvas no catálogo
        completo. Clique em qualquer logo para abrir a home com ele.
      </p>
      <nav className="mt-5 flex flex-wrap gap-2 text-sm">
        {SHOWN.map((l) => (
          <a key={l.v} href={`#leva-${l.v}`} className="rounded-full border border-neutral-700 px-4 py-2 text-neutral-200 hover:border-neutral-400">
            Ir para a {l.title.toLowerCase()}
          </a>
        ))}
        <a href="/selecao" className="rounded-full border border-neutral-500 px-4 py-2 text-white hover:border-white">
          Seleção: os escolhidos, as versões finais e a leva 11
        </a>
        <a href="/kits" className="rounded-full border border-neutral-800 px-4 py-2 text-neutral-500 hover:border-neutral-500 hover:text-neutral-200">
          Catálogo completo, com os prints da home
        </a>
      </nav>

      {SHOWN.map((leva) => (
        <section key={leva.v} id={`leva-${leva.v}`} className="pt-12">
          <h2 className="text-2xl font-semibold text-white" style={{ fontFamily: "Geist, sans-serif" }}>
            {leva.title}
          </h2>
          <p className="mb-5 mt-1 max-w-3xl text-sm text-neutral-400">{leva.sub}</p>
          {(leva.groups || [[null, null]]).map(([key, title]) => (
            <React.Fragment key={key || "all"}>
              {title && (
                <h3 className="mb-3 mt-7 font-mono text-xs uppercase tracking-[0.18em] text-neutral-500">{title}</h3>
              )}
              <div className="grid gap-3" style={{ gridTemplateColumns: `repeat(auto-fill, minmax(${leva.min || 232}px, 1fr))` }}>
                {(leva.items || KITS).filter((kit) => !key || leva.groupOf(kit) === key).map((kit) => (
                  <Card key={kit.id} kit={kit} leva={leva} />
                ))}
              </div>
            </React.Fragment>
          ))}
        </section>
      ))}
    </div>
  </div>
);

export default LevasPage;
