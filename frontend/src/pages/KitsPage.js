import React from "react";
import { KITS } from "../components/landing/kits";
import { KitLogo, KIT_VERSION, KIT_VERSIONS } from "../components/landing/Logo";
import { V5 } from "../components/landing/LogoV5";
import { V6, V6_CONFIGS } from "../components/landing/LogoV6";
import { V7, V7_CONFIGS } from "../components/landing/LogoV7";
import { PngLogo, BrowserTab, tabSrc } from "../components/landing/LogoV8";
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
 * Catálogo interno dos 30 logos (rota /kits): símbolo + letra S.
 * Página de trabalho para escolher o logo — não faz parte do site público.
 */
const BLACK = "#050505";
const WHITE = "#fafafa";
// a partir da leva 4 o logo já é colorido por dentro: o ícone usa fundo neutro
const FULL = KIT_VERSION >= 4;
// nas levas 5 e 6 cada logo é uma construção nova, com nome e ideia próprios
const BUILT = KIT_VERSION >= 5;
// levas 6 e 7: cada logo tem nome, ideia e grupo próprios
const SPECS = KIT_VERSION === 17 ? V17 : KIT_VERSION === 16 ? V16 : KIT_VERSION === 15 ? V15 : KIT_VERSION === 14 ? V14 : KIT_VERSION === 13 ? V13 : KIT_VERSION === 12 ? V12 : KIT_VERSION === 11 ? V11 : KIT_VERSION === 10 ? V10 : KIT_VERSION === 9.5 ? V9B : KIT_VERSION === 9 ? V9 : KIT_VERSION >= 7 ? V7 : KIT_VERSION === 6 ? V6 : null;
// as levas 9.5 e 10 têm mais logos que kits (48 e 78); as outras, os 30 kits
const ITEMS = KIT_VERSION === 17 ? V17_ITEMS : KIT_VERSION === 16 ? V16_ITEMS : KIT_VERSION === 15 ? V15_ITEMS : KIT_VERSION === 14 ? V14_ITEMS : KIT_VERSION === 13 ? V13_ITEMS : KIT_VERSION === 12 ? V12_ITEMS : KIT_VERSION === 10 ? V10_ITEMS : KIT_VERSION === 9.5 ? V9B_ITEMS : KITS;
// levas 8 e 9: logos com acabamento só no logo, em PNG, vistos em preto e branco puros
const FIN = KIT_VERSION >= 8;
const PURE = { dark: "#000000", light: "#ffffff" };
const MIXED = !!SPECS;
const label = (kit) => (MIXED ? SPECS[kit.id - 1] : BUILT ? V5[kit.id - 1] : kit);

const Swatch = ({ bg, children, label }) => (
  <div className="flex flex-col items-center gap-2">
    <div
      className="flex h-[128px] w-[128px] items-center justify-center rounded-2xl"
      style={{ background: bg, border: "1px solid rgba(128,128,128,0.25)" }}
    >
      {children}
    </div>
    <span className="font-mono text-[10px] uppercase tracking-widest text-neutral-500">{label}</span>
  </div>
);

// Folha compacta (?sheet=1): os 30 de uma vez, no preto e no branco
const SHEET = new URLSearchParams(window.location.search).get("sheet") === "1";
const Sheet = () => (
  <div style={{ background: BLACK, padding: 16 }}>
    {[
      [BLACK, WHITE],
      [WHITE, BLACK],
    ].map(([bg, fg]) => (
      <div key={bg} style={{ display: "grid", gridTemplateColumns: "repeat(6, 232px)", gap: 8, marginBottom: 8 }}>
        {ITEMS.map((kit) => (
          <div
            key={kit.id}
            style={{
              position: "relative",
              height: 232,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: bg,
              border: "1px solid rgba(128,128,128,0.3)",
              borderRadius: 14,
            }}
          >
            <span style={{ position: "absolute", left: 8, top: 6, font: "11px Geist Mono, monospace", color: "#888" }}>
              {String(kit.id).padStart(2, "0")}
            </span>
            <KitLogo kit={kit} variant="bare" size={176} fg={fg} under={bg} />
          </div>
        ))}
      </div>
    ))}
  </div>
);

// Folha da leva 8: os 30 no preto puro e no branco puro (SVG ao vivo, para conferir o acabamento)
const Sheet8 = () => (
  <div style={{ background: "#000", padding: 16 }}>
    {["dark", "light"].map((on) => (
      <div key={on} style={{ display: "grid", gridTemplateColumns: "repeat(6, 232px)", gap: 8, marginBottom: 8 }}>
        {ITEMS.map((kit) => (
          <div
            key={kit.id}
            style={{
              position: "relative",
              height: 232,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: PURE[on],
              color: on === "dark" ? "#fff" : "#000",
              border: "1px solid rgba(128,128,128,0.3)",
              borderRadius: 14,
            }}
          >
            <span style={{ position: "absolute", left: 8, top: 6, font: "11px Geist Mono, monospace", color: "#888" }}>
              {String(kit.id).padStart(2, "0")}
            </span>
            <KitLogo kit={kit} variant="bare" size={176} fg={on === "dark" ? "#fff" : "#000"} />
          </div>
        ))}
      </div>
    ))}
  </div>
);

// Folha para gerar os PNGs: 30 logos de 512 px, lado a lado, sobre fundo transparente
const SPRITE = new URLSearchParams(window.location.search).get("sprite");
const Sprite = () => (
  <>
    <style>{"html, body, #root, .App { background: transparent !important; }"}</style>
    <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 512px)", color: SPRITE === "light" ? "#000" : "#fff" }}>
      {ITEMS.map((kit) => (
        <div key={kit.id} style={{ width: 512, height: 512 }}>
          <KitLogo kit={kit} variant="bare" size={512} fg={SPRITE === "light" ? "#000" : "#fff"} />
        </div>
      ))}
    </div>
  </>
);

const KitCard = ({ kit }) => {
  const num = String(kit.id).padStart(2, "0");

  return (
    <article className="overflow-hidden rounded-3xl border border-neutral-800 bg-neutral-950">
      <header className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-neutral-800 px-6 py-4">
        <h2 className="text-lg font-semibold text-neutral-100" style={{ fontFamily: "Geist, sans-serif" }}>
          <span className="mr-3 font-mono text-sm text-neutral-500">{num}</span>
          {label(kit).name}
        </h2>
        <a
          href={`/?kit=${kit.id}&v=${KIT_VERSION}`}
          target="_blank"
          rel="noreferrer"
          className="font-mono text-[11px] uppercase tracking-widest text-neutral-400 underline-offset-4 hover:text-white hover:underline"
        >
          {FIN ? "Abrir home com este ícone na guia ↗" : "Abrir home ao vivo ↗"}
        </a>
        <p className="w-full text-sm text-neutral-400">{label(kit).idea}</p>
      </header>

      {FIN && (
        <div className="flex flex-wrap items-start gap-x-6 gap-y-5 px-6 py-6">
          <Swatch bg={PURE.dark} label="PNG no preto">
            <PngLogo kit={kit} on="dark" size={100} v={KIT_VERSION} />
          </Swatch>
          <Swatch bg={PURE.light} label="PNG no branco">
            <PngLogo kit={kit} on="light" size={100} v={KIT_VERSION} />
          </Swatch>
          {["dark", "light"].map((on) => (
            <div key={on} className="flex flex-col gap-2">
              <div className="flex flex-col items-start gap-3 rounded-2xl px-4 pb-0 pt-4" style={{ background: PURE[on], border: "1px solid rgba(128,128,128,0.25)", height: 128 }}>
                <BrowserTab kit={kit} dark={on === "dark"} v={KIT_VERSION} />
                <BrowserTab kit={kit} dark={on === "dark"} zoom={1.5} v={KIT_VERSION} />
              </div>
              <span className="text-center font-mono text-[10px] uppercase tracking-widest text-neutral-500">
                Guia {on === "dark" ? "preta" : "branca"} · real e 1,5×
              </span>
            </div>
          ))}
          {["dark", "light"].map((on) => (
            <div key={on} className="flex flex-col gap-2">
              <div className="flex items-end gap-4 rounded-2xl px-5" style={{ background: PURE[on], border: "1px solid rgba(128,128,128,0.25)", height: 128, paddingBottom: 30 }}>
                {[16, 24, 32, 48, 64].map((sz) => (
                  <img key={sz} src={tabSrc(kit, on, KIT_VERSION)} width={sz} height={sz} alt="" />
                ))}
              </div>
              <span className="text-center font-mono text-[10px] uppercase tracking-widest text-neutral-500">16 · 24 · 32 · 48 · 64 px</span>
            </div>
          ))}
        </div>
      )}
      <div className={`flex-wrap items-start gap-4 px-6 py-6 ${FIN ? "hidden" : "flex"}`}>
        <Swatch bg={BLACK} label="No preto">
          <KitLogo kit={kit} variant="bare" size={92} fg={WHITE} under={BLACK} />
        </Swatch>
        <Swatch bg={WHITE} label="No branco">
          <KitLogo kit={kit} variant="bare" size={92} fg={BLACK} under={WHITE} />
        </Swatch>
        <Swatch bg="#0c0c0c" label="Ícone">
          {FULL ? (
            <KitLogo kit={kit} size={92} bg="#141416" fg={WHITE} />
          ) : kit.colors ? (
            <KitLogo kit={kit} size={92} />
          ) : (
            <KitLogo kit={kit} mono size={92} bg={WHITE} fg={BLACK} />
          )}
        </Swatch>
        <Swatch bg={WHITE} label="Mono preto">
          <KitLogo kit={kit} variant="bare" mono size={92} fg={BLACK} under={WHITE} />
        </Swatch>
        <Swatch bg={BLACK} label={BUILT ? "Mono branco" : "Só símbolo"}>
          <KitLogo kit={kit} variant="symbol" size={BUILT ? 92 : 64} fg={WHITE} under={BLACK} />
        </Swatch>
        <Swatch bg="#0c0c0c" label="Pequeno">
          <span className="flex items-end gap-3">
            {[40, 28, 20].map((sz) =>
              FULL ? (
                <KitLogo key={sz} kit={kit} size={sz} bg="#141416" fg={WHITE} />
              ) : kit.colors ? (
                <KitLogo key={sz} kit={kit} size={sz} />
              ) : (
                <KitLogo key={sz} kit={kit} mono size={sz} bg={WHITE} fg={BLACK} />
              )
            )}
          </span>
        </Swatch>
      </div>

      {!FIN && (
        <img
          src={`${process.env.PUBLIC_URL}/kits/v${KIT_VERSION}/kit-${num}.png`}
          alt={`Home com o logo ${num}`}
          loading="lazy"
          className="block w-full border-t border-neutral-800"
        />
      )}
    </article>
  );
};

// as levas 6 e 7 são agrupadas por configuração (como as peças foram combinadas)
const groupOf = (kit) => (MIXED ? SPECS[kit.id - 1].cfg : kit.group);
const GROUPS = MIXED
  ? KIT_VERSION === 17
    ? V17_CONFIGS
    : KIT_VERSION === 16
    ? V16_CONFIGS
    : KIT_VERSION === 15
    ? V15_CONFIGS
    : KIT_VERSION === 14
    ? V14_CONFIGS
    : KIT_VERSION === 13
    ? V13_CONFIGS
    : KIT_VERSION === 12
    ? V12_CONFIGS
    : KIT_VERSION === 11
    ? V11_CONFIGS
    : KIT_VERSION === 10
    ? V10_CONFIGS
    : KIT_VERSION === 9.5
    ? V9B_CONFIGS
    : KIT_VERSION === 9
    ? V9_CONFIGS
    : KIT_VERSION >= 7
    ? V7_CONFIGS
    : V6_CONFIGS
  : FULL
  ? [
      ["mono", "01–10 · Site preto e branco"],
      ["color", "11–20 · Site preto e branco"],
      ["theme", "21–30 · A cor do logo vira a paleta do site"],
    ]
  : [
      ["mono", "01–10 · Preto e branco"],
      ["color", "11–20 · Uma cor, site preto e branco"],
      ["theme", "21–30 · A cor do símbolo vira a paleta do site"],
    ];

const KitsPage = () =>
  SPRITE ? (
    <Sprite />
  ) : SHEET ? (
    FIN ? (
      <Sheet8 />
    ) : (
      <Sheet />
    )
  ) : (
  <div className="min-h-screen bg-black px-5 py-12 text-neutral-200" style={{ fontFamily: "Geist, sans-serif" }}>
    <div className="mx-auto max-w-[1500px]">
      <h1 className="text-4xl font-semibold tracking-tight text-white" style={{ fontFamily: "Geist, sans-serif" }}>
        SevenX — {ITEMS.length} logos
      </h1>
      <nav className="mt-6 flex flex-wrap gap-2">
        {KIT_VERSIONS.map(([n, label]) => (
          <a
            key={n}
            href={`/kits?v=${n}`}
            className={`rounded-full border px-4 py-2 text-sm ${
              n === KIT_VERSION
                ? "border-white bg-white font-semibold text-black"
                : "border-neutral-700 text-neutral-300 hover:border-neutral-400"
            }`}
          >
            Versão {n} · {label}
          </a>
        ))}
      </nav>
      <p className="mt-4 max-w-3xl text-neutral-400">
        {ITEMS.length} logos nesta versão. As versões ficam todas guardadas: troque acima.{" "}
        {FIN
          ? "Cada card mostra o PNG no preto puro e no branco puro, como ícone de guia do navegador e nos tamanhos de 16 a 64 px."
          : "Cada card mostra o logo no preto, no branco, como ícone, em uma cor só e nos tamanhos pequenos, mais o print da home com ele aplicado."}
      </p>

      {GROUPS.map(([group, title]) => (
        <section key={group}>
          <h3 className="mb-5 mt-12 font-mono text-xs uppercase tracking-[0.2em] text-neutral-500">{title}</h3>
          <div className="grid gap-6 xl:grid-cols-2">
            {ITEMS.filter((k) => groupOf(k) === group).map((kit) => (
              <KitCard key={kit.id} kit={kit} />
            ))}
          </div>
        </section>
      ))}
    </div>
  </div>
  );

export default KitsPage;
