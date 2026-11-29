import React from "react";
import { ChevronLeft, ChevronRight, Download } from "lucide-react";
import { useFrame } from "./frame";
import { Accent, Btn, Card, Eyebrow, Foot, IconBtn, Live, Mono, Nav, Tag, cx, display } from "./ui";

/**
 * O PAINEL DE NÚMEROS do admin: um desenho só para Payment Methods, Revenue, Statistics e
 * Clicks. A ordem é sempre: cabeçalho (nome do painel, período, exportar, abas) · cartões de
 * número · gráfico principal + divisão · tabela. De um painel para o outro mudam os dados e o
 * tipo do gráfico (linha ou colunas de pontinhos); o resto é o mesmo.
 *
 * OS GRÁFICOS da identidade, que servem para qualquer tela:
 *   LineChart  linha vermelha de 1,5 px (o período atual) sobre a linha tracejada cinza (o
 *              anterior), com a área em pontinhos que somem para baixo
 *   DotBars    colunas feitas de quadradinhos empilhados; a coluna em destaque é a vermelha
 *   Waffle     100 quadradinhos repartidos entre as fatias (no lugar da pizza)
 *   ShareBars  barras finas com o rótulo mono à esquerda e o número à direita
 *   Spark      a linha miúda dentro do cartão de número
 * Sem verde e vermelho de bolsa: a seta ▲▼ diz se subiu ou desceu; o vermelho é só destaque.
 * Todos os números daqui são de exemplo.
 */
const A = "hsl(var(--accent))";
const FG = "hsl(var(--foreground))";
const SOFT = "hsl(var(--muted-foreground))";
const LINE = "hsl(var(--border))";
const N3 = "hsl(var(--lx-n3))";
const mono = { fontFamily: "'Geist Mono', ui-monospace, monospace" };

// série de exemplo, sempre igual para a mesma semente
const wave = (n, base, amp, seed, trend = 0) =>
  Array.from({ length: n }, (_, i) => Math.max(0, base + trend * i + amp * (Math.sin(i * 0.82 + seed) * 0.6 + Math.sin(i * 0.31 + seed * 2.3) * 0.4 + Math.sin(i * 2.1 + seed * 0.7) * 0.22)));
const nice = (max) => {
  const p = 10 ** Math.floor(Math.log10(max));
  return [1, 2, 2.5, 5, 10].map((k) => k * p).find((v) => v >= max) || max;
};
const short = (v) => (v >= 1e6 ? `${(v / 1e6).toFixed(1)}M` : v >= 1e3 ? `${(v / 1e3).toFixed(v >= 1e4 ? 0 : 1)}k` : `${Math.round(v)}`);

/** Linha: período atual (vermelho) sobre o anterior (tracejado). vw × vh = tamanho do desenho. */
export const LineChart = ({ data, prev, labels = [], vw = 860, vh = 300, fmt = short }) => {
  const id = React.useId().replace(/:/g, "");
  const pad = { l: 46, r: 18, t: 18, b: 30 };
  const max = nice(Math.max(...data, ...(prev || [0])) * 1.08);
  const x = (i) => pad.l + (i / (data.length - 1)) * (vw - pad.l - pad.r);
  const y = (v) => pad.t + (1 - v / max) * (vh - pad.t - pad.b);
  const path = (arr) => arr.map((v, i) => `${i ? "L" : "M"}${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join("");
  const last = data.length - 1;
  const every = Math.ceil(labels.length / (vw < 500 ? 4 : 8));
  return (
    <svg viewBox={`0 0 ${vw} ${vh}`} width="100%" style={{ display: "block" }} role="img" aria-label="Line chart">
      <defs>
        <pattern id={`p${id}`} width="7" height="7" patternUnits="userSpaceOnUse">
          <rect x="2" y="2" width="3" height="3" rx="0.6" fill={A} />
        </pattern>
        <linearGradient id={`g${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.85" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <mask id={`m${id}`}>
          <rect x="0" y={pad.t} width={vw} height={vh - pad.t - pad.b} fill={`url(#g${id})`} />
        </mask>
      </defs>
      {[0, 0.25, 0.5, 0.75, 1].map((k) => (
        <g key={k}>
          <path d={`M${pad.l} ${y(max * k)}H${vw - pad.r}`} stroke={LINE} strokeDasharray={k ? "2 6" : undefined} />
          <text x={pad.l - 10} y={y(max * k) + 3.5} textAnchor="end" fontSize="10" fill={SOFT} style={mono}>
            {fmt(max * k)}
          </text>
        </g>
      ))}
      {labels.map((t, i) =>
        i % every === 0 ? (
          <text key={t + i} x={x(i)} y={vh - 8} textAnchor={i === 0 ? "start" : "middle"} fontSize="10" fill={SOFT} style={mono}>
            {t}
          </text>
        ) : null
      )}
      <path d={`${path(data)}L${x(last)} ${y(0)}L${x(0)} ${y(0)}Z`} fill={`url(#p${id})`} mask={`url(#m${id})`} />
      {prev && <path d={path(prev)} fill="none" stroke={SOFT} strokeDasharray="2 4" />}
      <path d={path(data)} fill="none" stroke={A} strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round" />
      <circle cx={x(last)} cy={y(data[last])} r="7" fill={A} opacity="0.2" />
      <circle cx={x(last)} cy={y(data[last])} r="3.5" fill={A} />
    </svg>
  );
};

/** Colunas de quadradinhos empilhados. hi = índice da coluna em destaque (a última, se não vier). */
export const DotBars = ({ data, labels = [], vw = 860, vh = 300, rows = 9, hi }) => {
  const pad = { l: 8, r: 8, t: 8, b: 26 };
  const n = data.length;
  const max = Math.max(...data);
  const cw = (vw - pad.l - pad.r) / n;
  const ch = (vh - pad.t - pad.b) / rows;
  const s = Math.min(cw, ch) * 0.78;
  const on = hi === undefined ? n - 1 : hi;
  const every = Math.ceil(labels.length / (vw < 500 ? 4 : 8));
  return (
    <svg viewBox={`0 0 ${vw} ${vh}`} width="100%" style={{ display: "block" }} role="img" aria-label="Column chart">
      {data.map((v, i) => {
        const fill = Math.max(1, Math.round((v / max) * rows));
        return Array.from({ length: rows }, (_, k) => {
          const lit = k < fill;
          return (
            <rect
              key={`${i}_${k}`}
              x={pad.l + i * cw + (cw - s) / 2}
              y={vh - pad.b - (k + 1) * ch + (ch - s) / 2}
              width={s}
              height={s}
              rx={s * 0.2}
              fill={lit ? (i === on ? A : FG) : LINE}
              opacity={lit ? (i === on ? 1 : 0.86) : 0.55}
            />
          );
        });
      })}
      {labels.map((t, i) =>
        i % every === 0 ? (
          <text key={t + i} x={pad.l + i * cw + cw / 2} y={vh - 6} textAnchor="middle" fontSize="10" fill={SOFT} style={mono}>
            {t}
          </text>
        ) : null
      )}
    </svg>
  );
};

/** 100 quadradinhos repartidos entre as fatias. parts = [[nome, %], ...]; a primeira é a vermelha. */
export const Waffle = ({ parts, cols = 10, size = 220 }) => {
  const colors = [A, FG, N3, LINE];
  const cells = [];
  parts.forEach(([, pct], p) => {
    for (let k = 0; k < Math.round(pct) && cells.length < 100; k += 1) cells.push(p);
  });
  while (cells.length < 100) cells.push(parts.length - 1);
  const rows = Math.ceil(100 / cols);
  const c = 10;
  return (
    <svg viewBox={`0 0 ${cols * c} ${rows * c}`} width={size} style={{ display: "block", maxWidth: "100%" }} role="img" aria-label="Share">
      {cells.map((p, i) => (
        <rect key={i} x={(i % cols) * c + 1.1} y={Math.floor(i / cols) * c + 1.1} width={c - 2.2} height={c - 2.2} rx="1.6" fill={colors[Math.min(p, 3)]} />
      ))}
    </svg>
  );
};

/** Barras finas de divisão: rótulo mono, trilho, número. A primeira é a vermelha. */
export const ShareBars = ({ parts }) => {
  const colors = [A, FG, N3, N3, N3];
  const max = Math.max(...parts.map(([, v]) => v));
  return (
    <ul className="space-y-3.5">
      {parts.map(([name, pct, extra], i) => (
        <li key={name} className="flex items-center gap-3 text-xs">
          <span className="w-24 shrink-0 truncate font-mono text-muted-foreground">{name}</span>
          <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-secondary">
            <span className="block h-full rounded-full" style={{ width: `${(pct / max) * 100}%`, background: colors[Math.min(i, 4)] }} />
          </span>
          <span className="w-12 shrink-0 text-right font-mono tabular-nums">{extra || `${pct}%`}</span>
        </li>
      ))}
    </ul>
  );
};

/** A linha miúda do cartão de número. */
export const Spark = ({ data, w = 84, h = 30 }) => {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const x = (i) => 2 + (i / (data.length - 1)) * (w - 6);
  const y = (v) => h - 4 - ((v - min) / (max - min || 1)) * (h - 8);
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ display: "block", flexShrink: 0 }} aria-hidden="true">
      <path d={data.map((v, i) => `${i ? "L" : "M"}${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join("")} fill="none" stroke={SOFT} strokeLinejoin="round" />
      <circle cx={x(data.length - 1)} cy={y(data[data.length - 1])} r="2.5" fill={A} />
    </svg>
  );
};

/** Cartão de número: rótulo, número grande, variação (seta) e a linha miúda. */
export const StatCard = ({ label, value, delta, spark }) => {
  const { m } = useFrame();
  return (
    <Card className={m ? "p-5" : "p-6"}>
      <Mono>{label}</Mono>
      <p className={cx("font-semibold leading-none", m ? "mt-3 text-[2rem]" : "mt-4 text-5xl")} style={display}>
        {value}
      </p>
      <div className={cx("flex items-end justify-between gap-2", m ? "mt-3" : "mt-5")}>
        <span className="whitespace-nowrap font-mono text-[11px] text-muted-foreground">
          {delta === null || delta === undefined ? (
            "—"
          ) : (
            <>
              <span className="text-foreground">
                {delta >= 0 ? "▲" : "▼"} {Math.abs(delta).toFixed(1)}%
              </span>
              {!m && " vs prev."}
            </>
          )}
        </span>
        {spark && !m && <Spark data={spark} />}
      </div>
    </Card>
  );
};

// ── os quatro painéis (dados de exemplo) ──
const DAYS = Array.from({ length: 30 }, (_, i) => `${String(i + 1).padStart(2, "0")}`);
export const PANELS = [
  {
    id: "payments",
    name: "Payment Methods",
    stats: [
      ["Payments", "1,284", 8.2, wave(14, 40, 12, 1, 1)],
      ["Card", "62%", 1.4, wave(14, 60, 4, 2)],
      ["Crypto", "27%", 3.1, wave(14, 20, 5, 3, 0.5)],
      ["Failed", "1.9%", -0.4, wave(14, 3, 1, 4)],
    ],
    chart: { kind: "bars", title: "Payments per day", data: wave(30, 42, 16, 5, 0.4) },
    share: { kind: "waffle", title: "Share by method", parts: [["Crypto", 27], ["Card", 62], ["PayPal", 8], ["Other", 3]] },
    table: {
      title: "By method",
      cols: ["Method", "Payments", "Volume", "Avg. ticket", "Failed"],
      rows: [
        ["Card · Whop", "796", "$30,330", "$38.10", "1.4%"],
        ["USDT · TRC20", "214", "$11,870", "$55.47", "0.9%"],
        ["PayPal", "103", "$3,410", "$33.11", "3.8%"],
        ["Bitcoin", "88", "$2,640", "$30.00", "2.2%"],
        ["USDT · ERC20", "45", "$470", "$10.44", "4.4%"],
        ["Other", "38", "$200", "$5.26", "7.9%"],
      ],
    },
  },
  {
    id: "revenue",
    name: "Revenue",
    stats: [
      ["Revenue", "$48,920", 12.4, wave(14, 40, 10, 6, 1.4)],
      ["New customers", "$9,140", 5.1, wave(14, 20, 6, 7, 0.4)],
      ["Refunds", "$620", -2.0, wave(14, 6, 2, 8)],
      ["Per customer", "$38.10", 1.2, wave(14, 30, 3, 9, 0.2)],
    ],
    chart: { kind: "line", title: "Revenue per day", data: wave(30, 1300, 420, 10, 22), prev: wave(30, 1150, 380, 11, 12), fmt: (v) => `$${short(v)}` },
    share: { kind: "bars", title: "By plan", parts: [["Lifetime", 46], ["Yearly", 38], ["Monthly", 16]] },
    table: {
      title: "Latest payments",
      cols: ["Date", "Customer", "Plan", "Method", "Amount", "Status"],
      rows: [
        ["Nov 29, 14:02", "maria@example.com", "Lifetime", "USDT · TRC20", "$180.00", "Paid"],
        ["Nov 29, 13:40", "jon@example.com", "Yearly", "Card", "$80.00", "Paid"],
        ["Nov 29, 12:17", "site-owner@example.com", "Monthly", "Card", "$12.00", "Pending"],
        ["Nov 29, 11:55", "lee@example.com", "Lifetime", "Card", "$180.00", "Paid"],
        ["Nov 29, 10:31", "nina@example.com", "Yearly", "PayPal", "$80.00", "Refunded"],
        ["Nov 29, 09:08", "omar@example.com", "Monthly", "Card", "$12.00", "Paid"],
      ],
    },
  },
  {
    id: "statistics",
    name: "Statistics",
    stats: [
      ["Users", "3,912", 4.8, wave(14, 30, 6, 12, 1)],
      ["Active plans", "1,284", 2.9, wave(14, 22, 4, 13, 0.6)],
      ["Conversion", "6.4%", 0.3, wave(14, 6, 1, 14)],
      ["Churn", "1.8%", -0.2, wave(14, 2, 0.6, 15)],
    ],
    chart: { kind: "bars", title: "New users per day", data: wave(30, 110, 46, 16, 1.6) },
    share: { kind: "bars", title: "Active plans", parts: [["Monthly", 51], ["Yearly", 33], ["Lifetime", 16]] },
    table: {
      title: "By plan",
      cols: ["Plan", "Active", "New", "Cancelled", "Share"],
      rows: [
        ["Monthly", "655", "+84", "−31", "51%"],
        ["Yearly", "424", "+37", "−6", "33%"],
        ["Lifetime", "205", "+22", "—", "16%"],
        ["Free (no plan)", "2,628", "+311", "—", "—"],
      ],
    },
  },
  {
    id: "clicks",
    name: "Clicks",
    stats: [
      ["Clicks", "184,260", 9.6, wave(14, 50, 12, 17, 1.2)],
      ["Unique", "121,400", 7.3, wave(14, 40, 9, 18, 0.9)],
      ["Click rate", "3.2%", 0.1, wave(14, 3, 0.5, 19)],
      ["Sign-ups", "1,146", 6.0, wave(14, 12, 4, 20, 0.3)],
    ],
    chart: { kind: "line", title: "Clicks per day", data: wave(30, 5600, 1500, 21, 60), prev: wave(30, 5100, 1300, 22, 30) },
    share: { kind: "bars", title: "Top sources", parts: [["Google", 41], ["Direct", 24], ["X / Twitter", 14], ["YouTube", 12], ["Other", 9]] },
    table: {
      title: "By source",
      cols: ["Source", "Clicks", "Unique", "Click rate", "Sign-ups"],
      rows: [
        ["google.com", "75,540", "49,800", "3.6%", "512"],
        ["(direct)", "44,220", "30,100", "2.9%", "281"],
        ["x.com", "25,800", "16,400", "3.1%", "144"],
        ["youtube.com", "22,110", "15,900", "3.4%", "139"],
        ["reddit.com", "9,340", "5,600", "2.2%", "41"],
        ["Other", "7,250", "3,600", "1.8%", "29"],
      ],
    },
  },
];
const PERIODS = ["7d", "30d", "90d", "12m"];

const StatusTag = ({ v }) =>
  v === "Pending" ? (
    <Tag>
      <Live />
      {v}
    </Tag>
  ) : (
    <Tag className={v === "Paid" ? "!text-foreground" : "line-through"}>{v}</Tag>
  );
const isNum = (v) => /^[\s$+−\-\d.,%—]+$/.test(v);

/** A tabela: no computador, colunas; no celular, cada linha vira um bloco de duas linhas. */
export const DataTable = ({ title, cols, rows, total = 124 }) => {
  const { m } = useFrame();
  return (
    <Card className="overflow-hidden">
      <div className={cx("flex items-center justify-between gap-3", m ? "px-5 pb-3 pt-5" : "px-7 pb-4 pt-6")}>
        <h3 className="text-xl font-semibold">{title}</h3>
        <Mono>Example data</Mono>
      </div>
      {m ? (
        <ul className="border-t border-border">
          {rows.map((r) => (
            <li key={r.join("|")} className="flex items-center justify-between gap-3 border-b border-border px-5 py-3.5">
              <div className="min-w-0">
                <p className="truncate text-sm font-medium">{r[1] && !isNum(r[1]) ? r[1] : r[0]}</p>
                <p className="mt-0.5 truncate font-mono text-[11px] text-muted-foreground">
                  {r
                    .slice(r[1] && !isNum(r[1]) ? 2 : 1, -1)
                    .filter((v) => !isNum(v) || cols.length <= 5)
                    .slice(0, 2)
                    .map((v, i) => (cols.length <= 5 ? `${cols[i + 1]} ${v}` : v))
                    .join(" · ") || r[0]}
                </p>
              </div>
              <div className="flex shrink-0 flex-col items-end gap-1">
                {cols.length > 5 ? (
                  <>
                    <span className="font-mono text-sm tabular-nums">{r[4]}</span>
                    <StatusTag v={r[5]} />
                  </>
                ) : (
                  <>
                    <span className="font-mono text-sm tabular-nums">{r[r.length - 1]}</span>
                    <Mono>{cols[cols.length - 1]}</Mono>
                  </>
                )}
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <table className="w-full text-sm">
          <thead>
            <tr className="border-y border-border">
              {cols.map((c, i) => (
                <th key={c} className={cx("px-7 py-3 font-normal", i && isNum(rows[0][i]) ? "text-right" : "text-left")}>
                  <Mono>{c}</Mono>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.join("|")} className="border-b border-border transition-colors hover:bg-secondary/50">
                {r.map((v, i) => (
                  <td key={cols[i]} className={cx("px-7 py-4", i === 0 && "font-medium", i && isNum(v) && "text-right font-mono tabular-nums", cols[i] === "Date" && "font-mono text-xs font-normal text-muted-foreground")}>
                    {cols[i] === "Status" ? <StatusTag v={v} /> : v}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      )}
      <div className={cx("flex items-center justify-between", m ? "px-5 py-3" : "px-7 py-4")}>
        <span className="font-mono text-xs text-muted-foreground">
          1–{rows.length} of {total}
        </span>
        <span className="flex gap-1">
          <IconBtn label="Previous" className="border border-border">
            <ChevronLeft className="h-4 w-4" />
          </IconBtn>
          <IconBtn label="Next" className="border border-border">
            <ChevronRight className="h-4 w-4" />
          </IconBtn>
        </span>
      </div>
    </Card>
  );
};

/** O painel inteiro. initial = id do painel aberto (payments | revenue | statistics | clicks). */
const PanelPage = ({ initial = "revenue" }) => {
  const { m } = useFrame();
  const [tab, setTab] = React.useState(initial);
  const [period, setPeriod] = React.useState("30d");
  const p = PANELS.find((x) => x.id === tab) || PANELS[1];
  const Chart = p.chart.kind === "line" ? LineChart : DotBars;
  const size = m ? { vw: 320, vh: 210 } : { vw: 700, vh: 290 };
  return (
    <>
      <Nav user="Admin" links={["Dashboard", "Admin", "Support"]} active="Admin" />
      <section className={cx("mx-auto max-w-6xl px-6", m ? "pt-10" : "pt-16")}>
        <Eyebrow className="mb-5">Admin</Eyebrow>
        <div className={cx("flex gap-5", m ? "flex-col" : "items-end justify-between")}>
          <h1 className={cx("font-semibold leading-none", m ? "text-5xl" : "text-6xl")}>
            {p.name} <Accent>{period}</Accent>
          </h1>
          <div className="flex items-center gap-2">
            <div className="flex gap-1 rounded-full border border-border p-1">
              {PERIODS.map((t) => (
                <button key={t} type="button" onClick={() => setPeriod(t)} aria-pressed={period === t} className={cx("h-8 rounded-full px-3 font-mono text-[11px] uppercase tracking-widest transition-colors", period === t ? "lx-fill" : "text-muted-foreground hover:text-foreground")}>
                  {t}
                </button>
              ))}
            </div>
            <Btn size="sm" kind="line" className="h-10">
              <Download className="h-4 w-4" />
              {!m && "Export"}
            </Btn>
          </div>
        </div>

        <div className={cx("mt-8 flex gap-1.5", m && "-mx-6 overflow-x-auto px-6")} role="tablist">
          {PANELS.map((x) => (
            <button key={x.id} type="button" role="tab" aria-selected={tab === x.id} onClick={() => setTab(x.id)} className={cx("shrink-0 whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-colors", tab === x.id ? "lx-fill" : "border border-border text-muted-foreground hover:text-foreground")}>
              {x.name}
            </button>
          ))}
        </div>

        <div className={cx("mt-6 grid gap-4", m ? "grid-cols-2" : "grid-cols-4")}>
          {p.stats.map(([label, value, delta, spark]) => (
            <StatCard key={label} label={label} value={value} delta={delta} spark={spark} />
          ))}
        </div>

        <div className={cx("mt-4 grid gap-4", m ? "grid-cols-1" : "grid-cols-3")}>
          <Card className={cx(m ? "p-5" : "col-span-2 p-7")}>
            <div className="mb-5 flex items-center justify-between gap-3">
              <h3 className="text-xl font-semibold">{p.chart.title}</h3>
              <span className="flex items-center gap-4 font-mono text-[11px] text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-[2px] bg-accent" />
                  {p.chart.kind === "line" ? "This period" : "Today"}
                </span>
                {p.chart.prev && !m && (
                  <span className="flex items-center gap-1.5">
                    <span className="h-px w-4 border-t border-dashed border-muted-foreground" />
                    Previous
                  </span>
                )}
              </span>
            </div>
            <Chart data={p.chart.data} prev={p.chart.prev} labels={DAYS} fmt={p.chart.fmt} {...size} />
          </Card>
          <Card className={m ? "p-5" : "p-7"}>
            <h3 className="mb-6 text-xl font-semibold">{p.share.title}</h3>
            {p.share.kind === "waffle" ? (
              <div className={cx("flex gap-6", m ? "items-center" : "flex-col")}>
                <Waffle parts={p.share.parts} size={m ? 132 : 190} />
                <ul className="flex-1 space-y-2.5">
                  {p.share.parts.map(([name, pct], i) => (
                    <li key={name} className="flex items-center gap-2.5 text-xs">
                      <span className="h-2.5 w-2.5 rounded-[3px]" style={{ background: [A, FG, N3, LINE][i] }} />
                      <span className="flex-1 font-mono text-muted-foreground">{name}</span>
                      <span className="font-mono tabular-nums">{pct}%</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <ShareBars parts={p.share.parts} />
            )}
          </Card>
        </div>

        <div className="mt-4">
          <DataTable {...p.table} />
        </div>
      </section>
      <Foot />
    </>
  );
};

export default PanelPage;
