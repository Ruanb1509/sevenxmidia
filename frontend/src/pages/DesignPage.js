import React from "react";
import { Screen } from "../design/frame";
import { THEMES, COLOR_ROLES, FONTS, TYPE_SCALE, SHAPES, OFFER, hex } from "../design/tokens";
import { Accent, Area, Box, Btn, Card, Code, Countdown, Eyebrow, Field, Input, Live, Mono, Nav, Select, Tag, Tick } from "../design/ui";
import PromoBanner from "../design/PromoBanner";
import PlansPage, { LifetimeCard } from "../design/Plans";
import StatusPage from "../design/Status";
import DialogStage from "../design/Dialogs";
import PanelPage, { DotBars, LineChart, ShareBars, StatCard, Waffle } from "../design/Panel";
import { CryptoPage, LegalPage } from "../design/TextPage";
import RecommendPage from "../design/Recommend";
import WorkPanel, { DotMeter } from "../design/WorkPanel";
import LoadingScreen, { LoadingStates } from "../design/Loader";
import { Pixels } from "../design/pixels";
import { DATES, RULES, nextOf } from "../design/dates";
import SITE from "../design/site.json";
import { siteSrc } from "../components/landing/LogoV8";
import { SITE_LOGO } from "../components/landing/kits";

/**
 * Rota /design — O KIT DE DESIGN DO SITE (página de trabalho, fora do site público).
 *
 *   1 Identidade     o que o site em localhost:3000 usa: logo, fontes, tamanhos, cores, formas e peças
 *   2 Mapa do site   a home como está hoje, seção por seção, no computador e no celular (prints salvos)
 *   3 Telas          os desenhos novos, feitos só com a identidade: planos com o Lifetime em promoção,
 *                    pagamento concluído/cancelado, os três diálogos da conta, o painel de números do
 *                    admin, a página de texto, Pay with crypto, Recommend e o painel de trabalho
 *   4 Gráficos       os gráficos da identidade, soltos
 *   5 Promoções      o banner de promoção e as datas americanas: banner, cartão do Lifetime e a
 *                    instrução de design de cada data
 *   6 Carregamento   a tela e os estados de carregamento com o logo
 *
 * Cada desenho aparece em versão de computador e de celular e abre sozinho em /design/tela/<id>.
 * O botão de tema troca todas as prévias de uma vez. Os desenhos vivem em src/design/.
 */
const line = "1px solid rgba(128,128,128,0.25)";
const PUB = process.env.PUBLIC_URL;
const Label = ({ children }) => <span className="font-mono text-[10px] uppercase tracking-widest text-neutral-500">{children}</span>;
const P = ({ children, className = "" }) => <p className={`max-w-3xl text-sm leading-relaxed text-neutral-400 ${className}`}>{children}</p>;
const H3 = ({ children }) => (
  <h3 className="text-lg font-semibold text-white" style={{ fontFamily: "Geist, sans-serif", letterSpacing: "normal" }}>
    {children}
  </h3>
);
const Out = ({ href, children }) => (
  <a href={href} target="_blank" rel="noreferrer" className="font-mono text-[10px] uppercase tracking-widest text-neutral-400 underline-offset-4 hover:text-white hover:underline">
    {children} ↗
  </a>
);

/** Prévia de computador: o desenho na largura de projeto, reduzido para caber. As páginas longas rolam dentro do quadro. */
const Desk = ({ theme, w = 1280, scale = 0.7, h = 1080, children }) => (
  <div style={{ width: w * scale, maxWidth: "100%", maxHeight: h * scale, overflowX: "hidden", overflowY: "auto", borderRadius: 14, border: line, flexShrink: 0 }}>
    <div style={{ width: w, zoom: scale }}>
      <Screen theme={theme} w={w}>
        {children}
      </Screen>
    </div>
  </div>
);
/** Prévia de celular: 390 px de largura, com a altura de uma tela de celular (rola dentro, como no aparelho). */
const Phone = ({ theme, scale = 0.8, h = 844, children }) => (
  <div className="sx-phone" style={{ width: 390 * scale + 12, maxHeight: h * scale + 12, overflowX: "hidden", overflowY: "auto", borderRadius: 30, border: "6px solid #1c1c1c", flexShrink: 0, boxSizing: "border-box" }}>
    <div style={{ width: 390, zoom: scale }}>
      <Screen theme={theme} w={390}>
        {children}
      </Screen>
    </div>
  </div>
);

const Sec = ({ id, n, title, children }) => (
  <section id={id} className="pt-16" style={{ scrollMarginTop: 70 }}>
    <h2 className="mb-2 text-3xl font-semibold text-white" style={{ fontFamily: "Geist, sans-serif", letterSpacing: "-0.02em" }}>
      <span className="mr-3 font-mono text-base font-normal" style={{ color: "#FF3029" }}>
        {n}
      </span>
      {title}
    </h2>
    {children}
  </section>
);

/** Um desenho do kit: título, explicação, a prévia de computador e a de celular, e os links de tela cheia. */
const Block = ({ id, title, text, theme, tela, query = "", extra, children, deskH, phoneH, only }) => {
  const q = (more) => `/design/tela/${tela}?theme=${theme}${query ? `&${query}` : ""}${more}`;
  return (
    <article id={id} className="mt-6 rounded-2xl bg-neutral-950 p-4" style={{ border: line, scrollMarginTop: 70 }}>
      <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <div>
          <H3>{title}</H3>
          <P className="mt-1">{text}</P>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          {extra}
          <Out href={q("")}>tela cheia</Out>
          {only !== "desk" && <Out href={q("&w=390")}>no celular</Out>}
        </div>
      </div>
      <div className="flex flex-wrap items-start gap-4">
        <div className="flex min-w-0 flex-col gap-2">
          <Label>Computador · 1280 px</Label>
          <Desk theme={theme} h={deskH}>
            {children}
          </Desk>
        </div>
        {only !== "desk" && (
          <div className="flex flex-col gap-2">
            <Label>Celular · 390 px · role dentro</Label>
            <Phone theme={theme} h={phoneH}>
              {children}
            </Phone>
          </div>
        )}
      </div>
    </article>
  );
};

const Pills = ({ value, onChange, options }) => (
  <div className="flex flex-wrap gap-1">
    {options.map(([k, t]) => (
      <button key={k} type="button" onClick={() => onChange(k)} aria-pressed={value === k} className={`rounded-full px-3 py-1.5 text-xs transition-colors ${value === k ? "bg-white font-semibold text-black" : "border border-neutral-700 text-neutral-300 hover:border-neutral-400"}`}>
        {t}
      </button>
    ))}
  </div>
);

// ── 2 · o mapa do site ──
const MAP = [
  ["topo", "Topo", "Menu em pílula que flutua; a linha com o ponto vermelho; o título de 83 px com uma palavra em pontinhos; texto de abertura; botão principal e secundário. O gráfico de roteamento ocupa o fundo (no celular desce para baixo do texto). Fecha com a faixa rolante, inclinada 1°."],
  ["sobre", "Sobre e números", "A frase grande, parte em cinza e um trecho em pontinhos; três cartões com o número de 96 px; o cartão da missão com a lista de tiques; a matriz de impressões (cada quadradinho é uma impressão)."],
  ["como-funciona", "Como funciona", "Fundo alternado; a janela de código (canto de 22 px) sendo digitada; os quatro passos numerados, ligados pela linha por onde corre o ponto vermelho."],
  ["recursos", "Recursos", "Lista que abre e fecha: numeração mono, título de 48 px que acende, o botão redondo e o desenho de linha de cada recurso."],
  ["planos", "Planos", "Três cartões. O do meio é o bloco cheio, com a etiqueta Popular. O preço em 72 px; a lista com o tique vermelho; o botão em pílula."],
  ["rodape", "Rodapé", "O logo grande, o título de 144 px, o botão principal, os dados da empresa e os links em pílula."],
];
const SiteShot = ({ device, theme, part, width }) => {
  const info = SITE[`${device}-${theme}`];
  const [y0, y1] = info.parts[part];
  const src = `${PUB}/design/site/${device}-${theme}-${part}.jpg`;
  const h = ((y1 - y0) / info.w) * width;
  return (
    <a href={src} target="_blank" rel="noreferrer" title="Abrir o print em tamanho real" style={{ display: "block", width, maxWidth: "100%", height: Math.min(h, 520), overflowY: h > 520 ? "auto" : "hidden", borderRadius: device === "mobile" ? 22 : 12, border: line, flexShrink: 0 }}>
      <img src={src} alt="" loading="lazy" style={{ display: "block", width: "100%" }} />
    </a>
  );
};

// ── 5 · as datas ──
const fmt = (d) => d.toLocaleDateString("pt-BR", { weekday: "short", day: "2-digit", month: "short", year: "numeric" }).replace(/\./g, "");
const DateCard = ({ d, theme }) => {
  const nx = nextOf(d);
  return (
    <article id={`data-${d.id}`} className="rounded-2xl bg-neutral-950 p-4" style={{ border: line, scrollMarginTop: 70 }}>
      <div className="mb-3 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <H3>
          {d.name} <span className="ml-2 text-sm font-normal text-neutral-500">{d.pt}</span>
        </H3>
        <span className="font-mono text-[11px] text-neutral-400">
          {d.rule} · próxima: {fmt(nx.day)}
          {!d.neutral && ` · promoção de ${fmt(nx.start)} a ${fmt(nx.end)}`}
        </span>
      </div>
      {d.neutral ? (
        <div className="flex flex-wrap items-start gap-4">
          <div className="rounded-xl px-4 py-3 text-sm text-neutral-300" style={{ border: line, maxWidth: 560 }}>
            <b className="font-semibold text-white">Data de respeito: sem desenho e sem promoção com o nome da data.</b> {d.how.tom}
            <span className="mt-1 block text-neutral-500">Evitar: {d.how.evitar}</span>
          </div>
        </div>
      ) : (
        <>
          <div style={{ borderRadius: 12, border: line, overflow: "hidden" }}>
            <Screen theme={theme} w={1500}>
              <PromoBanner date={d.id} />
            </Screen>
          </div>
          <div className="mt-4 flex flex-wrap items-start gap-4">
            <div className="flex flex-col gap-2">
              <Label>Banner no celular</Label>
              <div style={{ width: 340, borderRadius: 18, border: line, overflow: "hidden" }}>
                <div style={{ width: 390, zoom: 340 / 390 }}>
                  <Screen theme={theme} w={390}>
                    <PromoBanner date={d.id} />
                  </Screen>
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <Label>O cartão do Lifetime nesta data</Label>
              <div style={{ width: 300, borderRadius: 18, border: line, overflow: "hidden" }}>
                <div style={{ width: 375, zoom: 0.8 }}>
                  <Screen theme={theme} w={375} className="p-3">
                    <LifetimeCard date={d.id} />
                  </Screen>
                </div>
              </div>
            </div>
            <div className="flex min-w-[260px] flex-1 flex-col gap-2">
              <Label>Instrução de design</Label>
              <dl className="text-sm">
                {[
                  ["Desenho", d.how.desenho],
                  ["Vermelho", d.how.vermelho],
                  ["Tom", d.how.tom],
                  ["Evitar", d.how.evitar],
                ].map(([k, v]) => (
                  <div key={k} className="flex gap-3 border-b border-neutral-800 py-2 last:border-b-0">
                    <dt className="w-20 shrink-0 font-mono text-[11px] uppercase tracking-widest text-neutral-500">{k}</dt>
                    <dd className="text-neutral-300">{v}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-2 flex items-end gap-4">
                {d.art.map((a, i) => (
                  <span key={`${a}${i}`} className="rounded-lg p-2 text-white" style={{ ...THEMES.dark, border: line, background: "#000" }}>
                    <Pixels art={a} px={5} />
                  </span>
                ))}
                <span className="font-mono text-[10px] text-neutral-500">os desenhos da data, em pontinhos</span>
              </div>
            </div>
          </div>
        </>
      )}
    </article>
  );
};

// ?so=<seção> mostra só uma seção (identidade, mapa, telas, graficos, promocoes, carregando);
// ?data=<id> só uma data; ?tema=claro já abre com as prévias no tema claro (é daqui que saem as folhas do zip)
const QUERY = new URLSearchParams(window.location.search);
const ONLY = QUERY.get("so");
const ONLY_DATE = QUERY.get("data");
const show = (id) => !ONLY || ONLY === id;

const NAV = [
  ["identidade", "Identidade"],
  ["mapa", "Mapa do site"],
  ["telas", "Telas"],
  ["graficos", "Gráficos"],
  ["promocoes", "Promoções e datas"],
  ["carregando", "Carregamento"],
];

const DesignPage = () => {
  const [theme, setTheme] = React.useState(QUERY.get("tema") === "claro" ? "light" : "dark");
  const [date, setDate] = React.useState("thanksgiving");
  const [pay, setPay] = React.useState("ok");
  const [dialog, setDialog] = React.useState("password");
  const [doc, setDoc] = React.useState("terms");
  const [rec, setRec] = React.useState("form");
  const themed = DATES.filter((d) => !d.neutral);
  // abrir já na seção pedida (/design#telas, /design#data-christmas…)
  React.useEffect(() => {
    const el = window.location.hash && document.getElementById(window.location.hash.slice(1));
    if (el) el.scrollIntoView();
  }, []);
  const logo = (on) => siteSrc({ id: SITE_LOGO.kit }, on, SITE_LOGO.v);
  const pill = "rounded-full px-4 py-2 text-sm transition-colors";
  const off = "border border-neutral-700 text-neutral-300 hover:border-neutral-400";

  return (
    <div className="min-h-screen bg-black px-5 pb-24 text-neutral-200" style={{ fontFamily: "Geist, sans-serif" }}>
      <div className="mx-auto max-w-[1560px]">
        <div className="sticky top-0 z-30 -mx-5 flex flex-wrap items-center gap-2 border-b border-neutral-800 bg-black/90 px-5 py-3 backdrop-blur">
          {NAV.map(([id, t]) => (
            <a key={id} href={`#${id}`} className={`${pill} ${off}`}>
              {t}
            </a>
          ))}
          <span className="ml-auto flex items-center gap-2">
            <Label>Tema das prévias</Label>
            <Pills
              value={theme}
              onChange={setTheme}
              options={[
                ["dark", "Escuro"],
                ["light", "Claro"],
              ]}
            />
            <a href="/mediakit" className={`${pill} border border-neutral-800 text-neutral-500 hover:border-neutral-500 hover:text-neutral-200`}>
              Mediakit do logo
            </a>
          </span>
        </div>

        <h1 className="pt-10 text-4xl font-semibold tracking-tight text-white" style={{ fontFamily: "Geist, sans-serif" }}>
          SevenX — kit de design do site
        </h1>
        <P className="mt-3 !text-base">
          O site em <span className="font-mono text-neutral-200">localhost:3000</span> fica como está. Aqui está o desenho dele guardado (fontes, cores, formas, peças e cada seção), e as telas que faltavam, feitas só com essa identidade: nada de cor ou fonte nova. Tudo tem versão de computador e de celular; o botão “tema das prévias” troca claro e escuro em todas de uma vez.
        </P>

        {/* ───────── 1 · identidade ───────── */}
        {show("identidade") && (
        <Sec id="identidade" n="1" title="A identidade">
          <P>Preto e branco, com o vermelho só nos detalhes. Três fontes, cada uma com um papel. Tudo em pílula ou em cartão de canto largo. O quadradinho da letra de pontinhos é o elemento que se repete: no logo, nos títulos, nos gráficos, no progresso e nos desenhos das datas.</P>

          <div className="mt-6 grid gap-4 xl:grid-cols-[360px_1fr]">
            <article className="rounded-2xl bg-neutral-950 p-4" style={{ border: line }}>
              <H3>Logo</H3>
              <div className="mt-3 flex gap-2">
                {["dark", "light"].map((on) => (
                  <span key={on} className="flex h-28 flex-1 items-center justify-center rounded-xl" style={{ background: on === "dark" ? "#000" : "#fff", border: line }}>
                    <img src={logo(on)} alt="" style={{ height: 56, width: "auto" }} />
                  </span>
                ))}
              </div>
              <P className="mt-3">
                É o logo que o site usa (leva 16). Arquivos, banner e regras de uso estão no <a href="/mediakit" className="text-neutral-200 underline underline-offset-4">mediakit do logo</a>.
              </P>
            </article>

            <article className="rounded-2xl bg-neutral-950 p-4" style={{ border: line }}>
              <H3>Fontes</H3>
              <div className="mt-3 grid gap-3 md:grid-cols-3">
                {FONTS.map((f) => (
                  <div key={f.id} className="rounded-xl p-4" style={{ border: line }}>
                    <div className="flex items-baseline justify-between">
                      <span className="text-base font-semibold text-white">{f.name}</span>
                      <span className="font-mono text-[11px] text-neutral-500">{f.weights}</span>
                    </div>
                    <Screen theme="dark" w={400} className="mt-3 !bg-transparent">
                      <p className="truncate text-[2rem] leading-tight" style={f.style}>
                        {f.sample}
                      </p>
                    </Screen>
                    <p className="mt-3 text-sm leading-relaxed text-neutral-400">{f.use}</p>
                    <p className="mt-2 break-all font-mono text-[10px] text-neutral-600">{f.css}</p>
                  </div>
                ))}
              </div>
            </article>
          </div>

          <div className="mt-4 grid gap-4 xl:grid-cols-2">
            <article className="rounded-2xl bg-neutral-950 p-4" style={{ border: line }}>
              <H3>Tamanhos de texto</H3>
              <table className="mt-3 w-full text-sm">
                <thead>
                  <tr className="text-left">
                    {["Uso", "Fonte", "Computador", "Celular", ""].map((t) => (
                      <th key={t} className="border-b border-neutral-800 py-2 pr-3 font-normal">
                        <Label>{t}</Label>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {TYPE_SCALE.map((r) => (
                    <tr key={r[0]}>
                      {r.map((c, i) => (
                        <td key={i} className={`border-b border-neutral-900 py-2 pr-3 ${i === 0 ? "text-neutral-100" : i > 1 && i < 4 ? "font-mono text-xs text-neutral-300" : "text-neutral-400"}`}>
                          {c}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </article>
            <article className="rounded-2xl bg-neutral-950 p-4" style={{ border: line }}>
              <H3>Formas e medidas</H3>
              <dl className="mt-3 text-sm">
                {SHAPES.map(([k, v]) => (
                  <div key={k} className="flex gap-3 border-b border-neutral-900 py-2 last:border-b-0">
                    <dt className="w-36 shrink-0 text-neutral-100">{k}</dt>
                    <dd className="text-neutral-400">{v}</dd>
                  </div>
                ))}
              </dl>
            </article>
          </div>

          <article className="mt-4 rounded-2xl bg-neutral-950 p-4" style={{ border: line }}>
            <H3>Cores</H3>
            <P className="mt-1">As mesmas nove nos dois temas. O número é o que está no CSS do site; ao lado, o mesmo valor em hexadecimal.</P>
            {["dark", "light"].map((t) => (
              <div key={t} className="mt-4">
                <Label>Tema {t === "dark" ? "escuro" : "claro"}</Label>
                <div className="mt-2 grid grid-cols-3 gap-2 md:grid-cols-5 xl:grid-cols-9">
                  {COLOR_ROLES.map(([token, nome, uso]) => (
                    <div key={token}>
                      <div style={{ height: 56, borderRadius: 10, background: `hsl(${THEMES[t][token]})`, border: line }} />
                      <p className="mt-1.5 text-xs font-semibold text-neutral-100">{nome}</p>
                      <p className="font-mono text-[11px] text-neutral-300">{hex(THEMES[t][token])}</p>
                      <p className="font-mono text-[10px] text-neutral-600">{token}</p>
                      {t === "dark" && <p className="mt-1 text-[11px] leading-snug text-neutral-500">{uso}</p>}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </article>

          <article className="mt-4 rounded-2xl bg-neutral-950 p-4" style={{ border: line }}>
            <H3>Peças</H3>
            <P className="mt-1">As peças da landing, que as telas novas reaproveitam, e as de formulário, que a landing não tinha.</P>
            <div className="mt-4 overflow-hidden rounded-xl" style={{ border: line }}>
              <Screen theme={theme} w={1280}>
                <Nav />
                <div className="grid gap-x-10 gap-y-10 p-8 lg:grid-cols-3">
                  <div>
                    <Mono>Título</Mono>
                    <Eyebrow className="mb-4 mt-4">A linha com o ponto vermelho</Eyebrow>
                    <h2 className="text-5xl font-semibold leading-none">
                      One word in <Accent>dots</Accent>
                    </h2>
                    <p className="mt-4 text-lg leading-relaxed text-muted-foreground">O texto de abertura, na cor de apoio.</p>
                  </div>
                  <div>
                    <Mono>Botões</Mono>
                    <div className="mt-4 flex flex-wrap items-center gap-3">
                      <Btn size="lg" kind="fill">
                        View Plans
                      </Btn>
                      <Btn size="lg" kind="line">
                        How it works
                      </Btn>
                    </div>
                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      <Btn kind="fill" arrow>
                        Get Lifetime
                      </Btn>
                      <Btn kind="line" arrow>
                        Subscribe
                      </Btn>
                      <Btn kind="red">Delete account</Btn>
                    </div>
                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      <Btn size="sm" kind="fill">
                        Register
                      </Btn>
                      <Btn size="sm" kind="line">
                        Export
                      </Btn>
                      <Btn size="sm" kind="ghost">
                        Login
                      </Btn>
                    </div>
                  </div>
                  <div>
                    <Mono>Etiquetas e sinais</Mono>
                    <div className="mt-4 flex flex-wrap items-center gap-2">
                      <Tag>Simulation</Tag>
                      <Tag kind="fill">Popular</Tag>
                      <Tag kind="red">Limited offer</Tag>
                      <Tag>
                        <Live />
                        Live
                      </Tag>
                    </div>
                    <div className="mt-4 flex flex-wrap items-center gap-3">
                      <Code code={OFFER.code} />
                      <Countdown />
                    </div>
                    <ul className="mt-5 space-y-2.5">
                      <Tick>Lista com o tique vermelho</Tick>
                      <Tick>Pay once, no renewals</Tick>
                    </ul>
                  </div>
                  <div>
                    <Mono>Cartão</Mono>
                    <Card className="mt-4 p-8">
                      <p className="text-7xl font-semibold leading-none" style={{ fontFamily: "var(--lx-display), sans-serif", letterSpacing: "-0.05em" }}>
                        0%
                      </p>
                      <p className="mt-6 text-sm leading-relaxed text-muted-foreground">of your ad revenue passes through us</p>
                    </Card>
                  </div>
                  <div className="space-y-4">
                    <Mono>Campos</Mono>
                    <Field label="Email" help="Ajuda em cinza, embaixo.">
                      <Input defaultValue="you@example.com" />
                    </Field>
                    <Field label="Website" error="No erro: borda e ponto vermelhos, e a frase.">
                      <Input defaultValue="example" invalid />
                    </Field>
                  </div>
                  <div className="space-y-4">
                    <Mono>&nbsp;</Mono>
                    <Field label="Plan">
                      <Select defaultValue="l">
                        <option value="m">Monthly</option>
                        <option value="y">Yearly</option>
                        <option value="l">Lifetime</option>
                      </Select>
                    </Field>
                    <Field label="Message" side="500 left">
                      <Area placeholder="Texto longo: canto de 22 px." className="!min-h-[84px]" />
                    </Field>
                    <Box defaultChecked>Caixinha de marcar.</Box>
                  </div>
                </div>
              </Screen>
            </div>
          </article>
        </Sec>
        )}

        {/* ───────── 2 · mapa do site ───────── */}
        {show("mapa") && (
        <Sec id="mapa" n="2" title="O mapa do site">
          <P>
            A home como está hoje, guardada seção por seção. São prints de verdade (não redesenho): à esquerda o computador (1440 px), à direita o celular (390 px). Clicar abre o print em tamanho real; as seções longas rolam dentro do quadro. A página inteira:{" "}
            {["desktop", "mobile"].map((dv) => (
              <a key={dv} href={`${PUB}/design/site/${dv}-${theme}.jpg`} target="_blank" rel="noreferrer" className="mr-3 text-neutral-200 underline underline-offset-4">
                {dv === "desktop" ? "computador" : "celular"} ↗
              </a>
            ))}
          </P>
          <div className="mt-6 flex flex-col gap-4">
            {MAP.map(([part, name, text], i) => (
              <article key={part} className="rounded-2xl bg-neutral-950 p-4" style={{ border: line }}>
                <div className="mb-3">
                  <H3>
                    <span className="mr-2 font-mono text-sm font-normal text-neutral-500">{String(i + 1).padStart(2, "0")}</span>
                    {name}
                  </H3>
                  <P className="mt-1">{text}</P>
                </div>
                <div className="flex flex-wrap items-start gap-4">
                  <SiteShot device="desktop" theme={theme} part={part} width={900} />
                  <SiteShot device="mobile" theme={theme} part={part} width={300} />
                </div>
              </article>
            ))}
          </div>
        </Sec>
        )}

        {/* ───────── 3 · telas ───────── */}
        {show("telas") && (
        <Sec id="telas" n="3" title="As telas">
          <P>Os desenhos que faltavam, na ordem da sua lista, mais o painel de trabalho. São componentes de verdade (dá para clicar e digitar), mas são só o desenho: nenhum cobra, envia ou apaga nada. Os textos e números são de exemplo.</P>

          <Block
            id="tela-planos"
            title="1 · Planos (/plans), com o Lifetime em promoção"
            text="Os três cartões são os da home, sem mexer. Só o Lifetime muda: moldura de pontinhos vermelhos, preço novo com o antigo riscado, etiqueta da data, contagem, código e o desenho da data no canto. No celular o cartão em promoção sobe para primeiro. O banner da promoção entra no topo."
            theme={theme}
            tela="plans"
            query={`data=${date}`}
            extra={
              <label className="flex items-center gap-2">
                <Label>Data</Label>
                <select value={date} onChange={(e) => setDate(e.target.value)} className="rounded-full border border-neutral-700 bg-black px-3 py-1.5 text-xs text-neutral-200">
                  <option value="">Sem data (Limited offer)</option>
                  {themed.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.name}
                    </option>
                  ))}
                </select>
              </label>
            }
          >
            <PlansPage date={date || undefined} />
          </Block>

          <Block
            id="tela-pagamento"
            title="2 · Pagamento concluído e cancelado (/success e /cancel)"
            text="Um desenho só. Muda o desenho em pontinhos dentro do anel (o certo em vermelho, o X na cor do texto), a palavra de destaque, as linhas do resumo e os botões. Cancelado não é erro, por isso não fica vermelho."
            theme={theme}
            tela={pay === "ok" ? "pagamento-ok" : "pagamento-cancelado"}
            extra={
              <Pills
                value={pay}
                onChange={setPay}
                options={[
                  ["ok", "Concluído"],
                  ["cancel", "Cancelado"],
                ]}
              />
            }
          >
            <StatusPage state={pay} />
          </Block>

          <Block
            id="tela-dialogos"
            title="3 · Os três diálogos da conta"
            text="A mesma janela nos três: cartão de canto largo sobre a página escurecida, a linha com o ponto vermelho, o título, o conteúdo e os botões em pílula (o que confirma fica à direita). No celular vira uma folha que sobe do pé da tela. O único botão vermelho cheio do site é o de apagar a conta."
            theme={theme}
            tela={{ password: "dialogo-senha", delete: "dialogo-apagar", cancel: "dialogo-cancelar" }[dialog]}
            extra={
              <Pills
                value={dialog}
                onChange={setDialog}
                options={[
                  ["password", "Trocar senha"],
                  ["delete", "Apagar conta"],
                  ["cancel", "Cancelar assinatura"],
                ]}
              />
            }
          >
            <DialogStage which={dialog} />
          </Block>

          <Block
            id="tela-painel"
            title="4 · Painel de números do admin"
            text="Um desenho para os quatro: Payment Methods, Revenue, Statistics e Clicks (as abas da prévia trocam de um para o outro). A ordem é sempre cabeçalho com período e exportar · quatro cartões de número · gráfico principal com a divisão ao lado · tabela. No celular a tabela vira lista."
            theme={theme}
            tela="painel"
          >
            <PanelPage />
          </Block>

          <Block
            id="tela-texto"
            title="5 · Página de texto (Terms, Privacy)"
            text="Índice numerado à esquerda, que acompanha a leitura; o texto numa coluna estreita; as abas em pílula trocam de documento. No celular o índice vira um botão. O texto é o que já está no site."
            theme={theme}
            tela="texto"
            query={`data=${doc}`}
            extra={
              <Pills
                value={doc}
                onChange={setDoc}
                options={[
                  ["terms", "Terms"],
                  ["privacy", "Privacy"],
                ]}
              />
            }
          >
            <LegalPage key={doc} doc={doc} />
          </Block>

          <Block
            id="tela-cripto"
            title="5 · Pay with crypto (o passo a passo)"
            text="Quatro passos numerados, ligados pela linha, com o resumo do pedido ao lado (no celular, em cima). É só o exemplar: o endereço, o código de barras em quadradinhos e os valores são de mentira; as informações de verdade são as suas."
            theme={theme}
            tela="cripto"
          >
            <CryptoPage />
          </Block>

          <Block
            id="tela-recommend"
            title="6 · Recommend (o formulário do assinante)"
            text="Título e o que acontece depois à esquerda, formulário à direita. É aqui que está o desenho dos campos: rótulo mono, campo em pílula, ajuda em cinza e o erro com a borda e o ponto vermelhos. Os campos são de exemplo; troque pelos do seu formulário."
            theme={theme}
            tela={rec === "form" ? "recommend" : "recommend-enviado"}
            extra={
              <Pills
                value={rec}
                onChange={setRec}
                options={[
                  ["form", "Formulário"],
                  ["sent", "Depois de enviar"],
                ]}
              />
            }
          >
            <RecommendPage state={rec} />
          </Block>

          <Block
            id="tela-trabalho"
            title="Painel de trabalho (Seven.x E5 · Main)"
            text="O seu rascunho, peça por peça, na identidade: à esquerda nome, dia de trabalho, as duas telas e o tema; no meio os quatro passos e, logo abaixo do Subir, as levas com o botão de enviar ao banco; no pé, o que está rodando, Cancelar e Logs. O verde e o azul do rascunho saem: pronta é etiqueta cheia, subindo tem o ponto vermelho que pulsa. O progresso vira quadradinhos (na leva, um por pacote)."
            theme={theme}
            tela="trabalho"
          >
            <WorkPanel fixed={1010} />
          </Block>
        </Sec>
        )}

        {/* ───────── 4 · gráficos ───────── */}
        {show("graficos") && (
        <Sec id="graficos" n="4" title="Os gráficos">
          <P>Cinco tipos resolvem tudo. Linha fina em cinza, a série que importa em vermelho, e quadradinhos no lugar de barra cheia e de pizza. Sem verde e vermelho de “subiu e caiu”: a seta diz a direção.</P>
          <div className="mt-6 overflow-hidden rounded-2xl" style={{ border: line }}>
            <Screen theme={theme} w={1280} className="p-6">
              <div className="grid gap-4 lg:grid-cols-3">
                <Card className="p-6 lg:col-span-2">
                  <Mono>Linha · o período atual sobre o anterior</Mono>
                  <div className="mt-4">
                    <LineChart data={[12, 14, 13, 17, 16, 19, 18, 22, 21, 25, 24, 28, 27, 31]} prev={[10, 12, 12, 13, 15, 15, 17, 17, 19, 20, 20, 22, 23, 24]} labels={["01", "02", "03", "04", "05", "06", "07", "08", "09", "10", "11", "12", "13", "14"]} vw={760} vh={250} />
                  </div>
                </Card>
                <Card className="p-6">
                  <Mono>100 quadradinhos · no lugar da pizza</Mono>
                  <div className="mt-4 flex items-center gap-5">
                    <Waffle
                      parts={[
                        ["Crypto", 27],
                        ["Card", 62],
                        ["PayPal", 8],
                        ["Other", 3],
                      ]}
                      size={150}
                    />
                    <ul className="space-y-2 font-mono text-xs">
                      {[
                        ["Crypto", "27%", "hsl(var(--accent))"],
                        ["Card", "62%", "hsl(var(--foreground))"],
                        ["PayPal", "8%", "hsl(var(--lx-n3))"],
                        ["Other", "3%", "hsl(var(--border))"],
                      ].map(([n, v, c]) => (
                        <li key={n} className="flex items-center gap-2">
                          <span className="h-2.5 w-2.5 rounded-[3px]" style={{ background: c }} />
                          <span className="w-14 text-muted-foreground">{n}</span>
                          {v}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Card>
                <Card className="p-6 lg:col-span-2">
                  <Mono>Colunas de quadradinhos · a de hoje em vermelho</Mono>
                  <div className="mt-4">
                    <DotBars data={[4, 6, 5, 8, 7, 9, 6, 8, 10, 9, 12, 11, 13, 12, 14, 13, 15, 14, 16, 18]} labels={Array.from({ length: 20 }, (_, i) => String(i + 1).padStart(2, "0"))} vw={760} vh={210} rows={7} />
                  </div>
                </Card>
                <div className="flex flex-col gap-4">
                  <Card className="p-6">
                    <Mono>Barras finas de divisão</Mono>
                    <div className="mt-4">
                      <ShareBars
                        parts={[
                          ["Lifetime", 46],
                          ["Yearly", 38],
                          ["Monthly", 16],
                        ]}
                      />
                    </div>
                  </Card>
                  <Card className="p-6">
                    <Mono>Progresso em quadradinhos</Mono>
                    <DotMeter value={9} total={16} live size={10} className="mt-4" />
                    <p className="mt-2 font-mono text-[11px] text-muted-foreground">9 de 16 · o da vez pulsa</p>
                  </Card>
                </div>
                <StatCard label="Revenue" value="$48,920" delta={12.4} spark={[3, 4, 4, 6, 5, 7, 8, 7, 9, 11]} />
                <StatCard label="Refunds" value="$620" delta={-2} spark={[6, 5, 6, 4, 5, 4, 3, 4, 3, 3]} />
                <StatCard label="Conversion" value="6.4%" delta={0.3} spark={[5, 5, 6, 5, 6, 6, 7, 6, 7, 7]} />
              </div>
            </Screen>
          </div>
        </Sec>
        )}

        {/* ───────── 5 · promoções e datas ───────── */}
        {show("promocoes") && (
        <Sec id="promocoes" n="5" title="Promoções e datas americanas">
          <P>
            O banner de referência (etiqueta, “Lifetime ${OFFER.off} off” com o código, contagem, botão e fechar) refeito na identidade. A promoção é uma só e é só do Lifetime; o valor e o código (${OFFER.off} e {OFFER.code}, do seu exemplo) são os seus. De uma data para outra muda a etiqueta, o desenho em pontinhos e os enfeites soltos.
          </P>

          {!ONLY_DATE && (
            <>
          <article className="mt-6 rounded-2xl bg-neutral-950 p-4" style={{ border: line }}>
            <H3>O banner padrão (sem data)</H3>
            <P className="mt-1">Fica acima do menu, na largura toda. A faixa inverte o tema da página, como a faixa rolante da home. No celular são duas linhas.</P>
            <div className="mt-4 flex flex-wrap items-start gap-4">
              <div style={{ flex: "1 1 700px", minWidth: 0, borderRadius: 12, border: line, overflow: "hidden" }}>
                <Screen theme={theme} w={1280}>
                  <PromoBanner />
                  <Nav />
                  <div className="h-10" />
                </Screen>
              </div>
              <div style={{ width: 340, borderRadius: 18, border: line, overflow: "hidden" }}>
                <div style={{ width: 390, zoom: 340 / 390 }}>
                  <Screen theme={theme} w={390}>
                    <PromoBanner />
                    <Nav />
                    <div className="h-6" />
                  </Screen>
                </div>
              </div>
            </div>
          </article>

          <article className="mt-4 rounded-2xl bg-neutral-950 p-4" style={{ border: line }}>
            <H3>As regras que valem para todas as datas</H3>
            <ol className="mt-3 grid gap-x-8 gap-y-3 text-sm md:grid-cols-2">
              {RULES.map(([k, v], i) => (
                <li key={k} className="flex gap-3">
                  <span className="font-mono text-xs" style={{ color: "#FF3029" }}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-neutral-400">
                    <b className="font-semibold text-neutral-100">{k}.</b> {v}
                  </span>
                </li>
              ))}
            </ol>
          </article>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {DATES.map((d) => (
              <a key={d.id} href={`#data-${d.id}`} className={`rounded-full px-3 py-1.5 text-xs ${d.neutral ? "border border-neutral-800 text-neutral-500" : "border border-neutral-700 text-neutral-300 hover:border-neutral-400"}`}>
                {d.name}
              </a>
            ))}
          </div>
            </>
          )}
          <div className="mt-4 flex flex-col gap-4">
            {DATES.filter((d) => !ONLY_DATE || d.id === ONLY_DATE).map((d) => (
              <DateCard key={d.id} d={d} theme={theme} />
            ))}
          </div>
        </Sec>
        )}

        {/* ───────── 6 · carregamento ───────── */}
        {show("carregando") && (
        <Sec id="carregando" n="6" title="Carregamento">
          <P>
            Para a tela nunca ficar preta e vazia enquanto o site ou uma página ainda não chegou. O logo fica no meio e os pontinhos vermelhos dele acendem em onda, na diagonal da sombra; atrás, a grade de quadradinhos do site, com uma onda que passa. Passe o mouse: os quadradinhos perto acendem em vermelho e os pontinhos do logo crescem.
          </P>
          <article className="mt-6 rounded-2xl bg-neutral-950 p-4" style={{ border: line }}>
            <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
              <H3>A tela cheia</H3>
              <div className="flex gap-4">
                <Out href={`/design/tela/carregando?theme=${theme}`}>tela cheia</Out>
                <Out href={`/design/tela/carregando?theme=${theme}&w=390`}>no celular</Out>
              </div>
            </div>
            <div className="flex flex-wrap items-start gap-4">
              <div style={{ flex: "1 1 640px", minWidth: 0, borderRadius: 14, border: line, overflow: "hidden" }}>
                <Screen theme={theme} w={1280}>
                  <LoadingScreen height={520} />
                </Screen>
              </div>
              <div style={{ width: 300, borderRadius: 30, border: "6px solid #1c1c1c", overflow: "hidden", boxSizing: "border-box" }}>
                <Screen theme={theme} w={390}>
                  <LoadingScreen height={508} />
                </Screen>
              </div>
            </div>
          </article>
          <article className="mt-4 rounded-2xl bg-neutral-950 p-4" style={{ border: line }}>
            <H3>Os estados pequenos</H3>
            <P className="mt-1">Quando só um pedaço está esperando: o cartão sem dado, o logo como barra de progresso (quando se sabe quanto falta) e os três quadradinhos dentro de botão e de texto.</P>
            <div className="mt-4 overflow-hidden rounded-xl" style={{ border: line }}>
              <Screen theme={theme} w={1280}>
                <LoadingStates />
              </Screen>
            </div>
          </article>
          <article className="mt-4 rounded-2xl bg-neutral-950 p-4" style={{ border: line }}>
            <H3>Onde usar</H3>
            <dl className="mt-3 text-sm">
              {[
                [
                  "Antes de o site abrir",
                  <>
                    A tela cheia, sem depender do programa do site ter chegado: a versão pronta, só em HTML e CSS, está em{" "}
                    <a href={`${PUB}/design/carregando.html`} target="_blank" rel="noreferrer" className="text-neutral-200 underline underline-offset-4">
                      /design/carregando.html
                    </a>{" "}
                    (o próprio arquivo diz onde colar).
                  </>,
                ],
                ["Trocando de página ou conferindo o login", "A tela cheia."],
                ["Um cartão ou uma tabela esperando dado", "O cartão sem dado, no lugar do conteúdo."],
                ["Depois de clicar num botão", "Os três quadradinhos dentro do próprio botão, que fica travado até acabar."],
                ["Quando se sabe quanto falta", "O logo como barra: os pontinhos acendem conforme avança, com o número ao lado."],
              ].map(([k, v]) => (
                <div key={k} className="flex gap-3 border-b border-neutral-900 py-2 last:border-b-0">
                  <dt className="w-72 shrink-0 text-neutral-100">{k}</dt>
                  <dd className="text-neutral-400">{v}</dd>
                </div>
              ))}
            </dl>
          </article>
        </Sec>
        )}
      </div>
    </div>
  );
};

export default DesignPage;
