import React from "react";
import { useFrame } from "./frame";
import { Accent, Btn, Card, Eyebrow, Foot, Mono, Nav, cx } from "./ui";
import { Pixels } from "./pixels";

/**
 * PAGAMENTO CONCLUÍDO e PAGAMENTO CANCELADO (/success e /cancel): um desenho só.
 * Muda o desenho em pontinhos dentro do anel (o certo, em vermelho; o X, na cor do texto),
 * a palavra de destaque do título, as linhas do resumo e os botões. O vermelho aqui é o
 * destaque do "deu certo"; o cancelado não é erro, então fica na cor do texto.
 */
const COPY = {
  ok: {
    art: "check",
    word: "complete.",
    text: "Thank you. Your Lifetime access is active, and the receipt is on its way to your inbox.",
    rows: [
      ["Plan", "Lifetime"],
      ["Amount", "$180.00"],
      ["Code", "SX10 · −$20.00"],
      ["Receipt sent to", "you@example.com"],
    ],
    primary: "Go to dashboard",
    secondary: "View plans",
  },
  cancel: {
    art: "cross",
    word: "cancelled.",
    text: "Nothing was charged and your account didn't change. You can try again whenever you want.",
    rows: [
      ["Plan", "Lifetime"],
      ["Amount", "$180.00 · not charged"],
      ["Code", "SX10 · still valid"],
    ],
    primary: "Try again",
    secondary: "Back to home",
  },
};

/** O anel tracejado em quadradinhos com o desenho dentro. */
const Badge = ({ art, size = 148 }) => (
  <span className="relative flex items-center justify-center" style={{ width: size, height: size }}>
    <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" aria-hidden="true">
      <circle cx="50" cy="50" r="47" fill="none" stroke="hsl(var(--border))" strokeWidth="2.2" strokeDasharray="2.2 4.36" />
    </svg>
    <Pixels art={art} px={size / 21} />
  </span>
);

const StatusPage = ({ state = "ok" }) => {
  const { m } = useFrame();
  const c = COPY[state] || COPY.ok;
  return (
    <>
      <Nav user="Alex" />
      <section className={cx("mx-auto flex max-w-xl flex-col items-center px-6 text-center", m ? "pb-6 pt-12" : "pb-10 pt-20")}>
        <Badge art={c.art} size={m ? 124 : 148} />
        <Eyebrow className="mb-5 mt-9 justify-center">Payment</Eyebrow>
        <h1 className={cx("font-semibold leading-none", m ? "text-5xl" : "text-7xl")}>
          Payment <Accent>{c.word}</Accent>
        </h1>
        <p className="mt-6 text-lg leading-relaxed text-muted-foreground">{c.text}</p>

        <Card className="mt-10 w-full px-7 py-2 text-left">
          {c.rows.map(([k, v]) => (
            <div key={k} className="flex items-center justify-between gap-4 border-b border-border py-4 last:border-b-0">
              <Mono>{k}</Mono>
              <span className="text-right text-sm font-medium">{v}</span>
            </div>
          ))}
        </Card>

        <div className={cx("mt-8 flex gap-3", m ? "w-full flex-col" : "items-center")}>
          <Btn size="lg" kind="fill" full={m}>
            {c.primary}
          </Btn>
          <Btn size="lg" kind="line" full={m}>
            {c.secondary}
          </Btn>
        </div>
        <p className="mt-8 font-mono text-xs text-muted-foreground">Questions? support@sevenxmedia.io</p>
      </section>
      <Foot />
    </>
  );
};

export default StatusPage;
