import React from "react";
import { ChevronDown, Copy } from "lucide-react";
import { useFrame } from "./frame";
import { Accent, Btn, Card, Eyebrow, Field, Foot, Input, Live, Mono, Nav, Tag, cx, display } from "./ui";

/**
 * A PÁGINA DE TEXTO (Terms, Privacy, Refund) e a página PAY WITH CRYPTO (o passo a passo).
 *
 * Texto: à esquerda fica o índice numerado (01, 02…), que acompanha a rolagem; à direita o
 * texto, numa coluna estreita para ler bem. Título com a palavra em pontinhos, data em mono,
 * e as abas em pílula para trocar de documento. No celular o índice vira um botão.
 *
 * Cripto: os passos numerados, um embaixo do outro, ligados pela linha (como o "How it works"
 * da landing), e ao lado o resumo do pedido. O endereço e os valores são de EXEMPLO: a página
 * é só o desenho, não cobra nada.
 */
const DOCS = {
  terms: {
    tab: "Terms of Service",
    title: ["Terms of", "Service"],
    updated: "July 7, 2026",
    sections: [
      {
        t: "Service Description",
        p: [
          "SevenX Media (\"we\", \"our\", \"us\") operates sevenxmedia.io, a SaaS platform that provides ad optimization technology for web publishers. For each website visitor, our script selects — based on the visitor's region — the ad network expected to perform well for that audience, and routes the impression accordingly.",
          "You maintain your own accounts with each ad network, and each network pays you directly under its own terms. SevenX Media does not collect, hold, or intermediate your advertising revenue — our only charge is the subscription fee for the Service.",
        ],
      },
      { t: "Acceptance of Terms", p: ["By creating an account or using the platform, you agree to these Terms. If you do not agree, do not use the Service."] },
      { t: "Eligibility", p: ["You must be at least 18 years old and legally able to enter into this agreement."] },
      {
        t: "Subscription Plans and Billing",
        p: ["We offer monthly, annual, and lifetime plans. Recurring plans renew automatically unless canceled. Payments are processed by third-party providers and we do not store card data."],
        list: ["Monthly — billed every month", "Yearly — billed once a year", "Lifetime — one payment, no renewals"],
        note: "Promotional prices apply to the Lifetime plan only and are valid until the date shown on the offer.",
      },
      { t: "Cancellation", p: ["You can cancel a recurring plan at any time from your account. Your access continues until the end of the period already paid."] },
      { t: "Contact", p: ["Questions about these Terms: support@sevenxmedia.io."] },
    ],
  },
  privacy: {
    tab: "Privacy Policy",
    title: ["Privacy", "Policy"],
    updated: "July 7, 2026",
    sections: [
      {
        t: "Information We Collect",
        p: ["We collect minimal information necessary to provide our services:"],
        list: ["Email address — used for account authentication and service communications", "Payment information — processed by our payment providers (we do not store card details)", "Usage data — basic analytics to improve our service"],
      },
      { t: "How We Use Your Information", p: ["Your information is used exclusively to provide and maintain the Service, to process your subscription, and to contact you about your account."] },
      {
        t: "Your Visitors",
        p: ["The script collects only the technical information needed to route each impression — such as the visitor's region. We don't store personally identifiable data from your visitors."],
        note: "We never sell personal data.",
      },
      { t: "Data Retention", p: ["We keep account data while your account is active. You can ask us to delete it at any time."] },
      { t: "Contact", p: ["Questions about this policy: support@sevenxmedia.io."] },
    ],
  },
};

/** Página de texto. doc: terms | privacy. */
export const LegalPage = ({ doc = "terms" }) => {
  const { m } = useFrame();
  const [which, setWhich] = React.useState(DOCS[doc] ? doc : "terms");
  const [at, setAt] = React.useState(0);
  const d = DOCS[which];
  const num = (i) => String(i + 1).padStart(2, "0");
  return (
    <>
      <Nav />
      <section className={cx("mx-auto max-w-6xl px-6", m ? "pt-12" : "pt-20")}>
        <Eyebrow className="mb-6">Legal</Eyebrow>
        <h1 className={cx("font-semibold leading-none", m ? "text-5xl" : "text-7xl")}>
          {d.title[0]} <Accent>{d.title[1]}</Accent>
        </h1>
        <div className={cx("mt-8 flex gap-4", m ? "flex-col" : "items-center justify-between")}>
          <div className="flex flex-wrap gap-1.5">
            {Object.entries(DOCS).map(([k, x]) => (
              <button key={k} type="button" onClick={() => setWhich(k)} aria-pressed={which === k} className={cx("rounded-full px-4 py-2 text-sm font-medium transition-colors", which === k ? "lx-fill" : "border border-border text-muted-foreground hover:text-foreground")}>
                {x.tab}
              </button>
            ))}
            <span className="rounded-full border border-border px-4 py-2 text-sm font-medium text-muted-foreground">Refund Policy</span>
          </div>
          <span className="font-mono text-xs text-muted-foreground">Last updated: {d.updated}</span>
        </div>

        <div className={cx("mt-12 border-t border-border", m ? "pt-6" : "grid grid-cols-[240px_1fr] gap-16 pt-12")}>
          {m ? (
            <button type="button" className="mb-8 flex h-12 w-full items-center justify-between rounded-full border border-border px-5 text-sm">
              <span className="flex items-center gap-3">
                <Mono>On this page</Mono>
                <span className="font-medium">
                  {num(at)} {d.sections[at].t}
                </span>
              </span>
              <ChevronDown className="h-4 w-4 text-muted-foreground" />
            </button>
          ) : (
            <aside>
              <div className="sticky top-8">
                <Mono>On this page</Mono>
                <ol className="mt-5 space-y-1">
                  {d.sections.map((s, i) => (
                    <li key={s.t}>
                      <button type="button" onClick={() => setAt(i)} className={cx("flex w-full items-baseline gap-3 rounded-full px-3 py-2 text-left text-sm transition-colors", at === i ? "bg-secondary text-foreground" : "text-muted-foreground hover:text-foreground")}>
                        <span className={cx("font-mono text-[11px]", at === i && "text-accent")}>{num(i)}</span>
                        {s.t}
                      </button>
                    </li>
                  ))}
                </ol>
              </div>
            </aside>
          )}

          <article className="max-w-2xl">
            {d.sections.map((s, i) => (
              <section key={s.t} className={cx(i && (m ? "mt-10" : "mt-14"))}>
                <span className="font-mono text-xs text-accent">{num(i)}</span>
                <h2 className={cx("mt-2 font-semibold leading-tight", m ? "text-3xl" : "text-4xl")}>{s.t}</h2>
                {s.p.map((t) => (
                  <p key={t} className="mt-4 leading-relaxed text-muted-foreground">
                    {t}
                  </p>
                ))}
                {s.list && (
                  <ul className="mt-5 space-y-3">
                    {s.list.map((t) => (
                      <li key={t} className="flex items-start gap-3 text-sm leading-relaxed">
                        <span className="mt-[7px] h-2 w-2 shrink-0 rounded-[2px] bg-foreground" />
                        {t}
                      </li>
                    ))}
                  </ul>
                )}
                {s.note && (
                  <p className="mt-6 flex items-start gap-3 rounded-[22px] border border-border bg-card p-5 text-sm leading-relaxed">
                    <span className="mt-[7px] h-2 w-2 shrink-0 rounded-[2px] bg-accent" />
                    {s.note}
                  </p>
                )}
              </section>
            ))}
          </article>
        </div>
      </section>
      <Foot />
    </>
  );
};

// um "QR" de enfeite, em quadradinhos (não é um código de verdade)
const QR = ({ size = 148 }) => {
  const n = 21;
  const cells = [];
  let a = 99;
  const r = () => {
    a = (a * 1103515245 + 12345) % 2147483648;
    return a / 2147483648;
  };
  const eye = (x, y, ox, oy) => {
    const dx = x - ox;
    const dy = y - oy;
    if (dx < 0 || dy < 0 || dx > 6 || dy > 6) return null;
    return dx === 0 || dy === 0 || dx === 6 || dy === 6 || (dx > 1 && dx < 5 && dy > 1 && dy < 5);
  };
  for (let y = 0; y < n; y += 1)
    for (let x = 0; x < n; x += 1) {
      const e = [eye(x, y, 0, 0), eye(x, y, n - 7, 0), eye(x, y, 0, n - 7)].find((v) => v !== null);
      const gap = (x < 8 && y < 8) || (x > n - 9 && y < 8) || (x < 8 && y > n - 9);
      const on = e !== undefined ? e : gap ? false : r() < 0.48;
      if (on) cells.push([x, y]);
    }
  return (
    <svg viewBox={`0 0 ${n} ${n}`} width={size} height={size} style={{ display: "block", flexShrink: 0 }} role="img" aria-label="QR code (example)">
      {cells.map(([x, y]) => (
        <rect key={`${x}_${y}`} x={x + 0.1} y={y + 0.1} width="0.8" height="0.8" rx="0.16" fill="currentColor" />
      ))}
    </svg>
  );
};

/** Uma linha de dado para copiar (valor, endereço). */
const CopyRow = ({ label, value, big = false }) => (
  <div>
    <Mono>{label}</Mono>
    <div className="mt-2 flex items-center gap-2 rounded-full border border-border bg-background py-1.5 pl-5 pr-1.5">
      <span className={cx("min-w-0 flex-1 truncate font-mono", big ? "text-base font-medium" : "text-xs")}>{value}</span>
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-secondary text-muted-foreground">
        <Copy className="h-4 w-4" />
      </span>
    </div>
  </div>
);

const COINS = ["USDT · TRC20", "USDT · ERC20", "Bitcoin", "Ethereum"];

/** Pay with crypto: o passo a passo. Só o desenho; endereço e valores são de exemplo. */
export const CryptoPage = () => {
  const { m } = useFrame();
  const [coin, setCoin] = React.useState(COINS[0]);
  const steps = [
    {
      t: "Choose the coin and the network",
      body: (
        <>
          <p className="max-w-md leading-relaxed text-muted-foreground">The network must be the same in your wallet and here.</p>
          <div className="mt-4 flex flex-wrap gap-1.5">
            {COINS.map((c) => (
              <button key={c} type="button" onClick={() => setCoin(c)} aria-pressed={coin === c} className={cx("rounded-full px-3.5 py-2 text-xs font-medium transition-colors", coin === c ? "lx-fill" : "border border-border text-muted-foreground hover:text-foreground")}>
                {c}
              </button>
            ))}
          </div>
        </>
      ),
    },
    {
      t: "Send the exact amount",
      body: (
        <Card className={cx("!rounded-[22px]", m ? "p-5" : "p-6")}>
          <div className={cx("flex gap-6", m ? "flex-col" : "items-center")}>
            <div className={cx("rounded-2xl border border-border bg-background p-3", m && "self-center")}>
              <QR size={m ? 150 : 132} />
            </div>
            <div className="min-w-0 flex-1 space-y-4">
              <CopyRow label="Amount" value="180.00 USDT" big />
              <CopyRow label={`Address · ${coin}`} value="TXe4mpL3AddR3ss0nLyF0rTh1sM0ckup9zQ" />
            </div>
          </div>
          <p className="mt-5 flex items-start gap-3 border-t border-border pt-5 text-sm leading-relaxed">
            <span className="mt-[7px] h-2 w-2 shrink-0 rounded-[2px] bg-accent" />
            <span>
              Send only <span className="font-semibold">{coin}</span>. Another coin or another network can't be recovered.
            </span>
          </p>
        </Card>
      ),
    },
    {
      t: "Paste the transaction hash",
      body: (
        <div className="max-w-md space-y-4">
          <Field label="Transaction hash (TXID)" help="Your wallet shows it right after you send.">
            <Input placeholder="e.g. 9f2c…a41b" className="font-mono" />
          </Field>
          <Field label="Your account email">
            <Input type="email" defaultValue="you@example.com" />
          </Field>
        </div>
      ),
    },
    {
      t: "We confirm and activate your plan",
      body: (
        <>
          <p className="max-w-md leading-relaxed text-muted-foreground">Usually within 30 minutes of the network confirming the payment. You get an email as soon as Lifetime is active.</p>
          <div className={cx("mt-5 flex gap-3", m ? "flex-col" : "items-center")}>
            <Btn size="lg" kind="fill" full={m}>
              I've sent the payment
            </Btn>
            <span className="flex items-center gap-2 font-mono text-xs text-muted-foreground">
              <Live />
              Waiting for your payment
            </span>
          </div>
        </>
      ),
    },
  ];
  const summary = (
    <Card className={m ? "p-6" : "p-8"}>
      <div className="flex items-center justify-between">
        <Mono>Your order</Mono>
        <Tag>Example</Tag>
      </div>
      <p className="mt-5 text-2xl font-semibold">Lifetime</p>
      <p className="mt-1 text-sm text-muted-foreground">Pay once, no renewals</p>
      <div className="mt-6 space-y-3 border-t border-border pt-6 text-sm">
        {[
          ["Price", "$200.00"],
          ["Code SX10", "−$20.00"],
        ].map(([k, v]) => (
          <div key={k} className="flex justify-between">
            <span className="text-muted-foreground">{k}</span>
            <span className="font-mono tabular-nums">{v}</span>
          </div>
        ))}
      </div>
      <div className="mt-6 flex items-end justify-between border-t border-border pt-6">
        <Mono>Total</Mono>
        <span className="text-5xl font-semibold leading-none" style={display}>
          $180
        </span>
      </div>
      <p className="mt-2 text-right font-mono text-xs text-muted-foreground">= 180.00 USDT</p>
    </Card>
  );
  return (
    <>
      <Nav active="Pricing" />
      <section className={cx("mx-auto max-w-6xl px-6", m ? "pt-12" : "pt-20")}>
        <Eyebrow className="mb-6">Payment</Eyebrow>
        <h1 className={cx("font-semibold leading-none", m ? "text-5xl" : "text-7xl")}>
          Pay with <Accent>crypto</Accent>
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">Four steps. It takes about five minutes, and your plan is active as soon as the network confirms.</p>

        <div className={cx("mt-12", m ? "space-y-10" : "grid grid-cols-[1fr_360px] items-start gap-16")}>
          {m && summary}
          <ol className="relative">
            <div className="absolute bottom-6 left-[19px] top-6 w-px bg-border" aria-hidden="true" />
            {steps.map((s, i) => (
              <li key={s.t} className={cx("relative flex gap-5 last:pb-0", m ? "pb-9" : "gap-6 pb-12")}>
                <span className={cx("z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-mono text-xs", i === 1 ? "lx-fill" : "border border-border bg-background")}>{String(i + 1).padStart(2, "0")}</span>
                <div className="min-w-0 flex-1 pt-1">
                  <h3 className="mb-3 text-2xl font-semibold">{s.t}</h3>
                  {s.body}
                </div>
              </li>
            ))}
          </ol>
          {!m && <div className="sticky top-8">{summary}</div>}
        </div>
      </section>
      <Foot />
    </>
  );
};

export default LegalPage;
