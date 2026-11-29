import React from "react";
import { pngSrc } from "../components/landing/LogoV8";
import { V11, SELECAO } from "../components/landing/LogoV11";
import { V12 } from "../components/landing/LogoV12";
import ACCENT from "../components/landing/mediakit.json";

/**
 * Rota /mediakit: o mediakit de cada versão (as 10 versões finais e as 30 da leva 11):
 *   - banner 1500 × 500, com o logo de perfil por cima, como aparece num perfil
 *   - logo 500 × 500, no preto e no branco
 *   - a homepage do site com o logo aplicado
 * Cada versão tem um botão de seleção (dá para marcar várias). Com as marcadas
 * dá para filtrar a página e montar o pódio final (1º, 2º e 3º).
 * A seleção fica guardada no navegador (localStorage).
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

/** O banner, em 1500 × 500: o logo num quadradinho, o nome e a marca d'água do logo, cortada na direita. */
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

const RENDER = new URLSearchParams(window.location.search).get("banner");

// ── seleção e pódio, guardados no navegador ──
const KEY = "sx-mediakit-v1";
const load = () => {
  try {
    return JSON.parse(window.localStorage.getItem(KEY)) || {};
  } catch (e) {
    return {};
  }
};

const line = "1px solid rgba(128,128,128,0.25)";
const Label = ({ children }) => <span className="font-mono text-[10px] uppercase tracking-widest text-neutral-500">{children}</span>;
const Down = ({ href, children }) => (
  <a href={href} download className="font-mono text-[10px] uppercase tracking-widest text-neutral-400 underline-offset-4 hover:text-white hover:underline">
    {children} ↓
  </a>
);
const PLACES = ["1º", "2º", "3º"];

const Card = ({ it, on, toggle, place, pod }) => (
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
          <span className="mr-3 rounded-full border border-neutral-700 px-2.5 py-1 font-mono text-[11px] font-normal text-neutral-300">{it.label}</span>
          {it.name}
        </h3>
        <p className="mt-1 text-sm text-neutral-500">{it.sub}</p>
      </div>
      {on && (
        <div className="flex items-center gap-1.5">
          <Label>Pódio</Label>
          {PLACES.map((p, k) => (
            <button
              key={p}
              type="button"
              onClick={() => place(it.key, k)}
              data-testid={`pod-${it.key}-${k + 1}`}
              className={`h-9 w-11 rounded-full text-sm font-semibold transition-colors ${pod[k] === it.key ? "bg-white text-black" : "border border-neutral-700 text-neutral-300 hover:border-white"}`}
            >
              {p}
            </button>
          ))}
        </div>
      )}
    </header>

    <div className="flex flex-wrap items-start gap-5">
      {/* banner + logo de perfil, como num perfil */}
      <div className="flex flex-col gap-2">
        <Label>Banner 1500 × 500 + logo de perfil</Label>
        <div style={{ position: "relative", width: 600, maxWidth: "100%", paddingBottom: 40 }}>
          <img src={bannerSrc(it)} alt="" loading="lazy" style={{ display: "block", width: "100%", aspectRatio: "3 / 1", borderRadius: 16, border: line }} />
          <img
            src={logo500(it, "light")}
            alt=""
            loading="lazy"
            style={{ position: "absolute", left: 30, bottom: 0, width: 100, height: 100, borderRadius: "50%", border: "6px solid #0a0a0a", boxSizing: "border-box" }}
          />
        </div>
        <Down href={bannerSrc(it)}>banner</Down>
      </div>

      {/* logo 500 × 500 */}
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

      {/* homepage do site com o logo */}
      <div className="flex flex-col gap-2">
        <Label>Homepage do site</Label>
        <a href={homeSrc(it, "dark")} target="_blank" rel="noreferrer" title="Abrir o print inteiro">
          <img src={homeSrc(it, "dark")} alt="" loading="lazy" style={{ display: "block", width: 400, maxWidth: "100%", aspectRatio: "1280 / 760", borderRadius: 12, border: line }} />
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
  </article>
);

const Podium = ({ pod, place }) => (
  <div className="mt-4 flex flex-wrap items-end gap-3" data-testid="podio">
    {[1, 0, 2].map((k) => {
      const it = pod[k] && BY_KEY[pod[k]];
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
  const [sel, setSel] = React.useState(() => (load().sel || []).filter((k) => BY_KEY[k]));
  const [pod, setPod] = React.useState(() => (load().pod || [null, null, null]).map((k) => (BY_KEY[k] ? k : null)));
  const [only, setOnly] = React.useState(false);
  const [copied, setCopied] = React.useState(false);

  React.useEffect(() => {
    try {
      window.localStorage.setItem(KEY, JSON.stringify({ sel, pod }));
    } catch (e) {
      // sem armazenamento: a seleção vale só enquanto a página estiver aberta
    }
  }, [sel, pod]);

  const toggle = (key) => {
    if (sel.includes(key)) {
      setSel(sel.filter((k) => k !== key));
      setPod(pod.map((k) => (k === key ? null : k)));
    } else setSel([...sel, key]);
  };
  const place = (key, pos) => {
    const next = pod.map((k) => (k === key ? null : k));
    next[pos] = pod[pos] === key ? null : key;
    setPod(next);
  };
  const clear = () => {
    setSel([]);
    setPod([null, null, null]);
    setOnly(false);
  };

  // a lista, na ordem da página, para mandar na conversa
  const chosen = ITEMS.filter((it) => sel.includes(it.key));
  const text = [
    `Selecionadas (${chosen.length}): ${chosen.map((it) => it.label).join("; ") || "nenhuma"}`,
    `Pódio: ${PLACES.map((p, k) => `${p} ${pod[k] ? BY_KEY[pod[k]].label : "—"}`).join("; ")}`,
  ].join("\n");
  const copy = () => {
    const done = () => {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, () => {});
  };
  const shown = only ? chosen : ITEMS;
  const pill = "rounded-full px-4 py-2 text-sm transition-colors";

  return (
    <div className="min-h-screen bg-black px-5 pb-16 text-neutral-200" style={{ fontFamily: "Geist, sans-serif" }}>
      <div className="mx-auto max-w-[1560px]">
        {/* barra fixa: contagem, filtro e lista */}
        <div className="sticky top-0 z-20 -mx-5 flex flex-wrap items-center gap-2 border-b border-neutral-800 bg-black/90 px-5 py-3 backdrop-blur">
          <span className="mr-2 text-sm font-semibold text-white" data-testid="contagem">
            {sel.length} de {ITEMS.length} selecionadas
          </span>
          <button type="button" onClick={() => setOnly(false)} className={`${pill} ${!only ? "bg-white font-semibold text-black" : "border border-neutral-700 text-neutral-300 hover:border-neutral-400"}`}>
            Ver todas
          </button>
          <button
            type="button"
            onClick={() => setOnly(true)}
            disabled={!sel.length}
            data-testid="so-selecionadas"
            className={`${pill} ${only ? "bg-white font-semibold text-black" : "border border-neutral-700 text-neutral-300 hover:border-neutral-400"} disabled:cursor-not-allowed disabled:opacity-40`}
          >
            Ver só as selecionadas
          </button>
          <button type="button" onClick={copy} disabled={!sel.length} className={`${pill} border border-neutral-700 text-neutral-300 hover:border-neutral-400 disabled:cursor-not-allowed disabled:opacity-40`}>
            {copied ? "Lista copiada ✓" : "Copiar a lista"}
          </button>
          <button type="button" onClick={clear} disabled={!sel.length} className={`${pill} border border-neutral-800 text-neutral-500 hover:border-neutral-500 hover:text-neutral-200 disabled:cursor-not-allowed disabled:opacity-40`}>
            Limpar
          </button>
          <a href="/selecao" className={`${pill} ml-auto border border-neutral-800 text-neutral-500 hover:border-neutral-500 hover:text-neutral-200`}>
            Voltar para a seleção
          </a>
        </div>

        <h1 className="pt-10 text-4xl font-semibold tracking-tight text-white" style={{ fontFamily: "Geist, sans-serif" }}>
          SevenX — mediakit
        </h1>
        <p className="mt-3 max-w-3xl text-neutral-400">
          O mediakit de cada versão: banner 1500 × 500 com o logo de perfil por cima, logo 500 × 500 no preto e no branco, e a homepage do site com o
          logo aplicado. Marque quantas quiser em Selecionar, filtre em Ver só as selecionadas e, entre elas, marque 1º, 2º e 3º para montar o pódio.
        </p>

        {sel.length > 0 && (
          <section className="pt-8">
            <h2 className="text-2xl font-semibold text-white" style={{ fontFamily: "Geist, sans-serif" }}>
              Pódio final
            </h2>
            <Podium pod={pod} place={place} />
            <pre className="mt-4 max-w-4xl whitespace-pre-wrap rounded-xl bg-neutral-950 p-3 font-mono text-xs text-neutral-400" style={{ border: line }} data-testid="lista">
              {text}
            </pre>
          </section>
        )}

        {GROUPS.map(([g, title]) => {
          const list = shown.filter((it) => it.group === g);
          if (!list.length) return null;
          return (
            <section key={g} className="pt-10">
              <h2 className="mb-4 text-2xl font-semibold text-white" style={{ fontFamily: "Geist, sans-serif" }}>
                {title} <span className="font-mono text-sm font-normal text-neutral-500">{list.length}</span>
              </h2>
              <div className="flex flex-col gap-4">
                {list.map((it) => (
                  <Card key={it.key} it={it} on={sel.includes(it.key)} toggle={toggle} place={place} pod={pod} />
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
};

// ?banner=V-N: só o banner, para gerar o arquivo
const BannerOnly = () => {
  const it = BY_KEY[RENDER];
  return (
    <>
      <style>{"html, body, #root, .App { margin: 0; background: #0a0a0b !important; overflow: hidden; }"}</style>
      {it ? <Banner it={it} /> : null}
    </>
  );
};

export default RENDER ? BannerOnly : MediaKitPage;
