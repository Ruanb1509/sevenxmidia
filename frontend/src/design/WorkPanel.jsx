import React from "react";
import { Check, Moon, Sun } from "lucide-react";
import { useFrame } from "./frame";
import { Accent, Area, Btn, Card, Input, Live, Mark, Mono, Tag, cx } from "./ui";

/**
 * O PAINEL DE TRABALHO (Seven.x E5 · MAIN): o rascunho do dono passado para a identidade.
 * A estrutura é a do rascunho, peça por peça:
 *   à esquerda  A nome do painel · B dia de trabalho · C as duas telas · D tema claro/escuro
 *   no meio     1 a 4 os passos (Abrir Chrome, Colher dados, Baixar dados, Subir) e, logo
 *               abaixo do Subir, 5 as levas, com 6 o botão "Enviar ao banco" de cada uma
 *   no pé       7 o que está rodando · 8 Cancelar · 9 Logs
 *
 * O que muda do rascunho para a identidade:
 *   - o verde (PRONTA) e o azul (SUBINDO) saem: pronta é etiqueta cheia, subindo é etiqueta
 *     com o ponto vermelho que pulsa, enviada é etiqueta de linha com o tique
 *   - as barras de progresso viram quadradinhos: na leva, um quadradinho por pacote
 *   - o dia de trabalho vai na letra de pontinhos, em vermelho (é o destaque da tela)
 *   - passo feito = círculo cheio; passo rodando = círculo com o ponto vermelho pulsando
 * Os números são os do rascunho (exemplo).
 */

/** Progresso em quadradinhos. cells = quantos quadradinhos; value/total = quanto já foi; live = o da vez pulsa em vermelho. */
export const DotMeter = ({ value, total, cells, live = false, error = 0, size = 8, className = "" }) => {
  const n = cells || total;
  const on = Math.round((value / total) * n);
  return (
    <span className={cx("flex flex-wrap", className)} style={{ gap: Math.max(2, size * 0.42) }} role="img" aria-label={`${value} de ${total}`}>
      {Array.from({ length: n }, (_, i) => {
        const now = live && i === on && on < n;
        const bad = error > 0 && i >= on - error && i < on;
        return (
          <span
            key={i}
            className={cx(now && "animate-pulse")}
            style={{
              width: size,
              height: size,
              borderRadius: size * 0.22,
              background: now || bad ? "hsl(var(--accent))" : i < on ? "hsl(var(--foreground))" : "hsl(var(--border))",
            }}
          />
        );
      })}
    </span>
  );
};

/** Um passo: o círculo com o número, o nome, o estado e, à direita, a ação. state: done | run | idle. */
const Step = ({ n, title, state, strong, rest, warn, action, children }) => {
  const { m } = useFrame();
  return (
    <div className={cx("flex rounded-[28px] border border-border bg-card", m ? "flex-col gap-3 p-5" : "items-center gap-5 px-5 py-4")}>
      <div className="flex items-center gap-4">
        <span className={cx("relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full font-mono text-xs", state === "done" ? "lx-fill" : state === "run" ? "border border-foreground" : "border border-border text-muted-foreground")}>
          {String(n).padStart(2, "0")}
          {state === "run" && (
            <span className="absolute -right-0.5 -top-0.5">
              <Live />
            </span>
          )}
        </span>
        <h3 className={cx("shrink-0 text-xl font-semibold", !m && "w-[170px]")}>{title}</h3>
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-sm">
          <span className="font-semibold">{strong}</span>
          {rest && <span className="text-muted-foreground"> · {rest}</span>}
          {warn && <span className="text-accent"> · {warn}</span>}
        </p>
        {children}
      </div>
      {action}
    </div>
  );
};

const LEVAS = [
  { n: 21, size: "18,4 GiB", packs: 14, state: "pronta", prev: 14, pixel: 14, umbra: 14, mega: 14 },
  { n: 22, size: "19,1 GiB", packs: 16, state: "subindo", prev: 16, pixel: 9, umbra: 6, mega: 0 },
  { n: 20, size: "17,8 GiB", packs: 13, state: "enviada", sent: "enviada às 11:40 · 13 itens aceitos · 0 recusados" },
];

const StateTag = ({ state }) =>
  state === "pronta" ? (
    <Tag kind="fill">Pronta</Tag>
  ) : state === "subindo" ? (
    <Tag className="!text-foreground">
      <Live />
      Subindo
    </Tag>
  ) : (
    <Tag>
      <Check className="h-3 w-3" strokeWidth={3} />
      Enviada
    </Tag>
  );

/** Uma leva: nome e estado · progresso por destino (um quadradinho por pacote) · Mega · enviar ao banco. */
const Leva = ({ leva }) => {
  const { m } = useFrame();
  const head = (
    <div className={cx("shrink-0", !m && "w-[150px]")}>
      <p className="text-lg font-semibold leading-none">Leva {leva.n}</p>
      <p className="mb-3 mt-2 font-mono text-[11px] text-muted-foreground">
        {leva.size} · {leva.packs} pacotes
      </p>
      <StateTag state={leva.state} />
    </div>
  );
  if (leva.state === "enviada")
    return (
      <div className={cx("flex rounded-[22px] border border-border bg-card p-5", m ? "flex-col gap-4" : "items-center gap-6")}>
        {head}
        <p className="text-sm text-muted-foreground">
          {leva.sent} · <span className="font-medium text-foreground underline underline-offset-4">ver recibo</span>
        </p>
      </div>
    );
  const ready = leva.state === "pronta";
  const rows = [
    ["Prévias", leva.prev],
    ["Pixeldrain", leva.pixel],
    ["Umbra", leva.umbra],
  ];
  return (
    <div className={cx("flex rounded-[22px] border border-border bg-card p-5", m ? "flex-col gap-5" : "items-start gap-6")}>
      {head}
      <div className={cx("space-y-3", m ? "w-full" : "w-[270px] shrink-0")}>
        {rows.map(([name, v]) => (
          <div key={name}>
            <p className="mb-1.5 flex items-center justify-between font-mono text-[11px]">
              <span className="text-muted-foreground">{name}</span>
              <span className="tabular-nums">
                {v}/{leva.packs}
              </span>
            </p>
            <DotMeter value={v} total={leva.packs} live={leva.state === "subindo" && v < leva.packs} size={m ? 9 : 10} />
          </div>
        ))}
      </div>
      <div className="min-w-0 flex-1 space-y-2">
        <p className="font-mono text-[11px]">
          <span className="text-muted-foreground">Mega · </span>
          {leva.mega} de {leva.packs} links
        </p>
        <Input placeholder="conta@mega.nz" className="h-10" />
        <Area placeholder="links do Mega, um por linha" className="!min-h-[40px] !rounded-[20px] !py-2.5" rows={1} />
      </div>
      <Btn kind={ready ? "fill" : "line"} disabled={!ready} full={m} className={cx("shrink-0", !ready && "pointer-events-none opacity-40")}>
        <span className="font-mono text-xs opacity-70">5</span>
        Enviar ao banco
      </Btn>
    </div>
  );
};

/** fixed = altura da janela, em pixels (no kit); sem ele, ocupa a altura da tela. */
const WorkPanel = ({ fixed }) => {
  const { m, theme } = useFrame();
  const Toggle = theme === "dark" ? Sun : Moon;
  const [tab, setTab] = React.useState(1);
  const tabs = [
    [1, "Trabalho"],
    [2, "Editor de nomes"],
  ];
  const side = (
    <>
      <div className={cx("flex items-center gap-3", m ? "justify-between" : "px-2 pb-1 pt-2")}>
        <span className="flex items-center gap-3">
          <Mark size={m ? 32 : 36} />
          <Mono>E5 · Main</Mono>
        </span>
        {m && (
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted-foreground">
            <Toggle className="h-4 w-4" />
          </span>
        )}
      </div>
      <Card className={cx("!rounded-[22px]", m ? "flex items-center justify-between gap-3 px-5 py-4" : "p-5")}>
        <div>
          <Mono>Dia de trabalho</Mono>
          <p className={cx("leading-none", m ? "mt-1.5 text-3xl" : "mt-3 text-[2.6rem]")}>
            <Accent>29/11</Accent>
          </p>
        </div>
        <Btn size="sm" kind="line" className={cx("h-8 px-3.5 text-xs", !m && "mt-4")}>
          Alterar dia
        </Btn>
      </Card>
      <nav className={cx("flex gap-1.5", !m && "flex-col")}>
        {tabs.map(([k, t]) => (
          <button key={k} type="button" onClick={() => setTab(k)} aria-pressed={tab === k} className={cx("flex h-11 items-center gap-3 rounded-full px-4 text-sm transition-colors", m && "flex-1 justify-center", tab === k ? "lx-fill font-semibold" : "border border-border font-medium text-muted-foreground hover:text-foreground")}>
            <span className="font-mono text-xs opacity-70">{k}</span>
            {t}
          </button>
        ))}
      </nav>
    </>
  );
  const foot = (
    <div className={cx("flex items-center gap-3 border-t border-border bg-background", m ? "flex-wrap px-4 py-3" : "px-6 py-3.5")}>
      <span className="flex items-center gap-2.5 text-sm font-semibold">
        <Live />
        Subir
      </span>
      <span className={cx("min-w-0 flex-1 truncate font-mono text-xs text-muted-foreground", m && "order-3 basis-full")}>rodando há 12 min · leva 22 · Pixeldrain 9/16</span>
      <Btn size="sm" kind="line" className="text-accent hover:!bg-accent hover:!text-accent-foreground">
        <span className="h-2.5 w-2.5 rounded-[2px] bg-current" />
        Cancelar
      </Btn>
      <Btn size="sm" kind="line">
        Logs
      </Btn>
    </div>
  );
  return (
    <div className={cx("flex", m ? "flex-col" : "h-screen min-h-[860px]")} style={!m && fixed ? { height: fixed, minHeight: 0 } : undefined}>
      <aside className={cx("flex shrink-0 flex-col gap-3", m ? "px-4 pt-4" : "w-[240px] border-r border-border p-4")}>
        {side}
        {!m && (
          <>
            <span className="flex-1" />
            <button type="button" className="flex h-10 items-center gap-2.5 rounded-full border border-border px-4 text-sm text-muted-foreground transition-colors hover:text-foreground">
              <Toggle className="h-4 w-4" />
              Tema claro / escuro
            </button>
          </>
        )}
      </aside>
      <main className="flex min-w-0 flex-1 flex-col">
        <div className={cx("flex-1 space-y-3", m ? "p-4" : "overflow-y-auto p-6")}>
          <Step n={1} title="Abrir Chrome" state="done" strong="aberto" rest="captador ligado" />
          <Step
            n={2}
            title="Colher dados"
            state="done"
            strong="634 links · 75 pacotes"
            rest="colhido às 12:04"
            action={
              <Btn size="sm" kind="line" full={m}>
                Fechar abas colhidas
              </Btn>
            }
          />
          <Step n={3} title="Baixar dados" state="run" strong="baixando" rest="412 de 634 arquivos" warn="3 com erro">
            <DotMeter value={412} total={634} cells={m ? 26 : 46} live size={m ? 8 : 9} className="mt-3" />
          </Step>
          <Step n={4} title="Subir" state="run" strong="subindo a leva 22" rest="3 levas abertas" />

          <div className={cx("relative space-y-3", m ? "pt-2" : "pl-[66px] pt-2")}>
            {!m && <span className="absolute bottom-10 left-[41px] top-[-12px] w-px bg-border" aria-hidden="true" />}
            <p className="flex items-center gap-2 font-mono text-xs text-muted-foreground">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              Levas
            </p>
            {LEVAS.map((l) => (
              <Leva key={l.n} leva={l} />
            ))}
          </div>
        </div>
        {foot}
      </main>
    </div>
  );
};

export default WorkPanel;
