import React from "react";
import { KITS } from "../components/landing/kits";
import { V7 } from "../components/landing/LogoV7";
import { PngLogo, BrowserTab, tabSrc } from "../components/landing/LogoV8";
import { V9 } from "../components/landing/LogoV9";
import { V9B } from "../components/landing/LogoV9b";
import { V10 } from "../components/landing/LogoV10";
import { V11, V11_CONFIGS, SELECAO } from "../components/landing/LogoV11";
import { V12 } from "../components/landing/LogoV12";

/**
 * Rota /selecao, nesta ordem:
 *   1. os logos escolhidos pelo dono, exatamente como estão (originais)
 *   2. a versão final de cada um: o mesmo desenho, só refinado (leva 12)
 *   3. a leva 11: as 30 versões feitas a partir dos escolhidos
 * As versões finais e a leva 11 aparecem também na VERSÃO DE SITE: recortes do site
 * de verdade (menu e quadradinho, tema escuro e claro) e ícone de guia.
 * Página de trabalho, fora do site público.
 */
const SPECS = { 8: V7, 9: V9, 9.5: V9B, 10: V10 };
const nameOf = ([v, id]) => SPECS[v][id - 1].name;
const ideaOf = ([v, id]) => SPECS[v][id - 1].idea;
const tag = ([v, id]) => `Leva ${String(v).replace(".", ",")} · nº ${id}`;
const anchor = ([v, id]) => `sel-${String(v).replace(".", "-")}-${id}`;
const PURE = { dark: "#000000", light: "#ffffff" };
const line = "1px solid rgba(128,128,128,0.25)";
const num = (kit) => String(kit.id).padStart(2, "0");
// print de verdade da home (1280 × 760) com o logo aplicado
const homeSrc = (kit, on, v) => `${process.env.PUBLIC_URL}/kits/v${v}/site/home-${num(kit)}-${on}.jpg`;

const Label = ({ children }) => <span className="font-mono text-[10px] uppercase tracking-widest text-neutral-500">{children}</span>;

// o logo no preto e no branco puros, como ícone de guia e nos tamanhos pequenos
const Views = ({ kit, v, big = 150 }) => (
  <div className="flex flex-wrap items-stretch gap-2">
    {["dark", "light"].map((on) => (
      <div key={on} className="flex items-center justify-center rounded-xl" style={{ width: big + 22, height: big + 22, flexShrink: 0, background: PURE[on], border: line }}>
        <PngLogo kit={kit} on={on} size={big} v={v} />
      </div>
    ))}
    <div className="flex min-w-[210px] flex-1 flex-col gap-2">
      {["dark", "light"].map((on) => (
        <div key={on} className="flex flex-1 items-end justify-between gap-3 rounded-xl px-3 pt-3" style={{ background: PURE[on], border: line }}>
          <BrowserTab kit={kit} dark={on === "dark"} v={v} />
          <span className="flex items-end gap-2 pb-2">
            {[16, 24, 32].map((sz) => (
              <img key={sz} src={tabSrc(kit, on, v)} width={sz} height={sz} alt="" />
            ))}
          </span>
        </div>
      ))}
    </div>
  </div>
);

// recorte em tamanho real (1:1) de um print da home; clicar abre o print inteiro
const Crop = ({ src, x, y, w, h }) => (
  <a href={src} target="_blank" rel="noreferrer" title="Abrir o print inteiro" style={{ display: "block", width: w, height: h, overflow: "hidden", borderRadius: 10, border: line, flexShrink: 0 }}>
    <img src={src} alt="" loading="lazy" style={{ display: "block", width: 1280, maxWidth: "none", marginLeft: -x, marginTop: -y }} />
  </a>
);

/** A versão de site de um logo: como ele aparece no site de verdade. */
const SiteView = ({ kit, v }) => (
  <div className="mt-2 rounded-xl p-3" style={{ border: line }}>
    <div className="mb-2 flex flex-wrap items-baseline justify-between gap-2">
      <Label>Versão de site · recortes do site de verdade, em tamanho real</Label>
      <a href={`/?kit=${kit.id}&v=${v}`} target="_blank" rel="noreferrer" className="font-mono text-[10px] uppercase tracking-widest text-neutral-300 underline-offset-4 hover:text-white hover:underline">
        abrir o site com este logo ↗
      </a>
    </div>
    <div className="flex flex-wrap gap-2">
      <div className="flex flex-col gap-2">
        {["dark", "light"].map((on) => (
          <Crop key={on} src={homeSrc(kit, on, v)} x={56} y={8} w={430} h={74} />
        ))}
      </div>
      {["dark", "light"].map((on) => (
        <Crop key={on} src={homeSrc(kit, on, v)} x={810} y={470} w={120} h={156} />
      ))}
    </div>
    <div className="mt-2 flex flex-wrap gap-2">
      {["dark", "light"].map((on) => (
        <div key={on} className="flex flex-1 items-end justify-between gap-3 rounded-xl px-3 pt-3" style={{ minWidth: 300, background: PURE[on], border: line }}>
          <BrowserTab kit={kit} dark={on === "dark"} v={v} />
          <span className="flex items-end gap-2 pb-2">
            {[16, 24, 32, 48].map((sz) => (
              <img key={sz} src={tabSrc(kit, on, v)} width={sz} height={sz} alt="" />
            ))}
          </span>
        </div>
      ))}
    </div>
  </div>
);

const Chosen = ({ sel }) => {
  const [v, id] = sel;
  const kit = { id };
  return (
    <article id={anchor(sel)} className="rounded-2xl border border-neutral-800 bg-neutral-950 p-4">
      <header className="mb-3 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h3 className="text-base font-semibold text-neutral-100">
          <span className="mr-3 rounded-full border border-neutral-700 px-2.5 py-1 font-mono text-[11px] font-normal text-neutral-300">{tag(sel)}</span>
          {nameOf(sel)}
        </h3>
        <a href={`/?kit=${id}&v=${v}`} target="_blank" rel="noreferrer" className="font-mono text-[10px] uppercase tracking-widest text-neutral-500 hover:text-white">
          site ↗
        </a>
        <p className="w-full text-sm text-neutral-400">{ideaOf(sel)}</p>
      </header>
      <Views kit={kit} v={v} />
    </article>
  );
};

// a versão final de um escolhido: o original pequeno ao lado, para comparar
const Final = ({ sel, i }) => {
  const [v, id] = sel;
  const kit = { id: i + 1 };
  const orig = { id };
  return (
    <article id={`final-${i + 1}`} className="rounded-2xl border border-neutral-800 bg-neutral-950 p-4">
      <header className="mb-3 flex flex-wrap items-baseline gap-x-4 gap-y-1">
        <h3 className="text-base font-semibold text-neutral-100">
          <a href={`#${anchor(sel)}`} className="mr-3 rounded-full border border-neutral-700 px-2.5 py-1 font-mono text-[11px] font-normal text-neutral-300 hover:border-neutral-400">
            Final do {tag(sel).toLowerCase()}
          </a>
          {nameOf(sel)}
        </h3>
        <p className="w-full text-sm text-neutral-400">O que mudou: {V12[i].idea} O desenho é o mesmo.</p>
      </header>
      <div className="flex flex-wrap items-end gap-2">
        <div className="flex flex-col gap-1">
          <Label>Original</Label>
          <div className="flex gap-2">
            {["dark", "light"].map((on) => (
              <div key={on} className="flex items-center justify-center rounded-xl" style={{ width: 104, height: 104, background: PURE[on], border: line }}>
                <PngLogo kit={orig} on={on} size={90} v={v} />
              </div>
            ))}
          </div>
        </div>
        <span className="pb-10 text-xl text-neutral-600">→</span>
        <div className="flex flex-col gap-1">
          <Label>Versão final</Label>
          <div className="flex gap-2">
            {["dark", "light"].map((on) => (
              <div key={on} className="flex items-center justify-center rounded-xl" style={{ width: 168, height: 168, background: PURE[on], border: line }}>
                <PngLogo kit={kit} on={on} size={150} v={12} />
              </div>
            ))}
          </div>
        </div>
      </div>
      <SiteView kit={kit} v={12} />
    </article>
  );
};

const Novo = ({ kit }) => {
  const spec = V11[kit.id - 1];
  return (
    <article id={`l11-${kit.id}`} className="rounded-2xl border border-neutral-800 bg-neutral-950 p-4">
      <header className="mb-3 flex flex-wrap items-baseline gap-x-4 gap-y-1">
        <h3 className="text-base font-semibold text-neutral-100">
          <span className="mr-2 font-mono text-xs font-normal text-neutral-500">{num(kit)}</span>
          {spec.name}
        </h3>
        <p className="w-full text-sm text-neutral-400">{spec.idea}</p>
        <p className="flex w-full flex-wrap items-center gap-1.5 pt-1 font-mono text-[10px] uppercase tracking-widest text-neutral-500">
          vem de
          {spec.from.map((sel) => (
            <a key={anchor(sel)} href={`#${anchor(sel)}`} className="rounded-full border border-neutral-700 px-2 py-0.5 text-neutral-300 hover:border-neutral-400">
              {tag(sel)}
            </a>
          ))}
        </p>
      </header>
      <div className="flex flex-wrap items-center gap-2">
        {["dark", "light"].map((on) => (
          <div key={on} className="flex items-center justify-center rounded-xl" style={{ width: 168, height: 168, flexShrink: 0, background: PURE[on], border: line }}>
            <PngLogo kit={kit} on={on} size={150} v={11} />
          </div>
        ))}
        <span className="px-1">
          <Label>Logo inteiro · PNG no preto e no branco</Label>
        </span>
      </div>
      <SiteView kit={kit} v={11} />
    </article>
  );
};

const SelecaoPage = () => (
  <div className="min-h-screen bg-black px-5 py-12 text-neutral-200" style={{ fontFamily: "Geist, sans-serif" }}>
    <div className="mx-auto max-w-[1560px]">
      <h1 className="text-4xl font-semibold tracking-tight text-white" style={{ fontFamily: "Geist, sans-serif" }}>
        SevenX — seleção
      </h1>
      <p className="mt-3 max-w-3xl text-neutral-400">
        Em cima, os {SELECAO.length} logos escolhidos, exatamente como estão. Depois, a versão final de cada um (o mesmo desenho, só refinado). Por
        último, a leva 11, com as 30 versões feitas a partir deles. As versões finais e a leva 11 aparecem também na versão de site, com recortes
        do site de verdade (menu e quadradinho, no tema escuro e no claro) e como ícone de guia.
      </p>
      <nav className="mt-5 flex flex-wrap gap-2 text-sm">
        <a href="#escolhidos" className="rounded-full border border-neutral-700 px-4 py-2 text-neutral-200 hover:border-neutral-400">
          Os escolhidos
        </a>
        <a href="#finais" className="rounded-full border border-neutral-700 px-4 py-2 text-neutral-200 hover:border-neutral-400">
          Versões finais
        </a>
        <a href="#leva-11" className="rounded-full border border-neutral-700 px-4 py-2 text-neutral-200 hover:border-neutral-400">
          Leva 11
        </a>
        <a href="/mediakit" className="rounded-full border border-neutral-500 px-4 py-2 text-white hover:border-white">
          Mediakit: selecionar e montar o pódio
        </a>
        <a href="/levas" className="rounded-full border border-neutral-800 px-4 py-2 text-neutral-500 hover:border-neutral-500 hover:text-neutral-200">
          Todas as levas (6 em diante)
        </a>
      </nav>

      <section id="escolhidos" className="pt-12">
        <h2 className="text-2xl font-semibold text-white" style={{ fontFamily: "Geist, sans-serif" }}>
          Os escolhidos
        </h2>
        <p className="mb-5 mt-1 max-w-3xl text-sm text-neutral-400">Os originais das levas 8, 9, 9,5 e 10. Nada foi alterado neles.</p>
        <div className="grid gap-3" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(620px, 1fr))" }}>
          {SELECAO.map((sel) => (
            <Chosen key={anchor(sel)} sel={sel} />
          ))}
        </div>
      </section>

      <section id="finais" className="pt-14">
        <h2 className="text-2xl font-semibold text-white" style={{ fontFamily: "Geist, sans-serif" }}>
          Versões finais
        </h2>
        <p className="mb-5 mt-1 max-w-3xl text-sm text-neutral-400">
          Uma para cada escolhido, na mesma ordem. É só refinamento: nenhuma forma mudou. Cada logo ganhou lustre (volume macio nas peças), grão
          mais fino e a mesma cor do original, mais viva no preto e mais firme no branco.
        </p>
        <div className="grid gap-3" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(720px, 1fr))" }}>
          {SELECAO.map((sel, i) => (
            <Final key={anchor(sel)} sel={sel} i={i} />
          ))}
        </div>
      </section>

      <section id="leva-11" className="pt-14">
        <h2 className="text-2xl font-semibold text-white" style={{ fontFamily: "Geist, sans-serif" }}>
          Leva 11
        </h2>
        <p className="mb-5 mt-1 max-w-3xl text-sm text-neutral-400">
          As 30 versões feitas a partir dos escolhidos, terminadas, cada uma com a versão de site. Na versão de site o desenho é o mesmo, com os
          detalhes ajustados para tamanho pequeno (sombra mais curta, pontos maiores, pixels fundidos) e recortado rente para ocupar a altura do menu.
        </p>
        {V11_CONFIGS.map(([key, title]) => (
          <React.Fragment key={key}>
            <h3 className="mb-3 mt-8 font-mono text-xs uppercase tracking-[0.18em] text-neutral-500">{title}</h3>
            <div className="grid gap-3" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(720px, 1fr))" }}>
              {KITS.filter((kit) => V11[kit.id - 1] && V11[kit.id - 1].cfg === key).map((kit) => (
                <Novo key={kit.id} kit={kit} />
              ))}
            </div>
          </React.Fragment>
        ))}
      </section>
    </div>
  </div>
);

export default SelecaoPage;
