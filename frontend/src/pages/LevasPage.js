import React from "react";
import { KITS } from "../components/landing/kits";
import { Layered } from "../components/landing/LogoV4";
import { Built, V5 } from "../components/landing/LogoV5";

/**
 * Rota /levas: as levas 4 e 5 do catálogo de logos numa página só,
 * sem trocar de versão. Página de trabalho, fora do site público.
 */
const BLACK = "#050505";
const WHITE = "#fafafa";

const LEVAS = [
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
];

const Tile = ({ bg, fg, children }) => (
  <div
    className="flex flex-1 items-center justify-center rounded-xl"
    style={{ aspectRatio: "1 / 1", background: bg, color: fg, border: "1px solid rgba(128,128,128,0.25)" }}
  >
    {children}
  </div>
);

const Card = ({ kit, leva }) => {
  const { Logo } = leva;
  return (
    <a
      href={`/?kit=${kit.id}&v=${leva.v}`}
      target="_blank"
      rel="noreferrer"
      title="Abrir a home com este logo"
      className="group block rounded-2xl border border-neutral-800 bg-neutral-950 p-3 transition-colors hover:border-neutral-500"
    >
      <div className="mb-2.5 flex items-baseline justify-between gap-2">
        <span className="truncate text-sm font-semibold text-neutral-100">
          <span className="mr-2 font-mono text-xs font-normal text-neutral-500">{String(kit.id).padStart(2, "0")}</span>
          {leva.name(kit)}
        </span>
        <span className="shrink-0 font-mono text-[10px] uppercase tracking-widest text-neutral-600 group-hover:text-white">
          home ↗
        </span>
      </div>
      <div className="flex gap-2">
        <Tile bg={BLACK} fg={WHITE}>
          <Logo kit={kit} size={84} />
        </Tile>
        <Tile bg={WHITE} fg={BLACK}>
          <Logo kit={kit} size={84} />
        </Tile>
      </div>
    </a>
  );
};

const LevasPage = () => (
  <div className="min-h-screen bg-black px-5 py-12 text-neutral-200" style={{ fontFamily: "Geist, sans-serif" }}>
    <div className="mx-auto max-w-[1560px]">
      <h1 className="text-4xl font-semibold tracking-tight text-white" style={{ fontFamily: "Geist, sans-serif" }}>
        SevenX — levas 4 e 5 juntas
      </h1>
      <p className="mt-3 max-w-3xl text-neutral-400">
        Os 60 logos desta rodada numa página só, cada um no preto e no branco. Clique em qualquer um para abrir a
        home com ele aplicado.
      </p>
      <nav className="mt-5 flex flex-wrap gap-2 text-sm">
        {LEVAS.map((l) => (
          <a key={l.v} href={`#leva-${l.v}`} className="rounded-full border border-neutral-700 px-4 py-2 text-neutral-200 hover:border-neutral-400">
            Ir para a {l.title.toLowerCase()}
          </a>
        ))}
        <a href="/kits" className="rounded-full border border-neutral-800 px-4 py-2 text-neutral-500 hover:border-neutral-500 hover:text-neutral-200">
          Catálogo completo, com os prints da home
        </a>
      </nav>

      {LEVAS.map((leva) => (
        <section key={leva.v} id={`leva-${leva.v}`} className="pt-12">
          <h2 className="text-2xl font-semibold text-white" style={{ fontFamily: "Geist, sans-serif" }}>
            {leva.title}
          </h2>
          <p className="mb-5 mt-1 max-w-3xl text-sm text-neutral-400">{leva.sub}</p>
          <div className="grid gap-3" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(232px, 1fr))" }}>
            {KITS.map((kit) => (
              <Card key={kit.id} kit={kit} leva={leva} />
            ))}
          </div>
        </section>
      ))}
    </div>
  </div>
);

export default LevasPage;
