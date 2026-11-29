import React from "react";
import { useFrame } from "./frame";
import { Accent, Btn, Code, Countdown, Eyebrow, Foot, Live, Nav, Tag, Tick, cx, display } from "./ui";
import { Pixels } from "./pixels";
import PromoBanner from "./PromoBanner";
import { BY_ID } from "./dates";
import { OFFER } from "./tokens";

/**
 * A PÁGINA DE PLANOS (/plans), com o cartão do Lifetime em promoção.
 * Os três cartões são os da seção de preços da landing, sem tirar nem pôr. Só o Lifetime
 * muda quando há promoção: ganha a moldura de pontinhos vermelhos, o preço novo com o antigo
 * riscado, a etiqueta da data, a contagem, o código e o desenho da data no canto. Monthly e
 * Yearly ficam exatamente como são (a promoção é só do Lifetime).
 * No celular o cartão em promoção sobe para o primeiro lugar.
 */
export const PLANS = [
  {
    id: "monthly",
    name: "Monthly",
    price: "$12",
    unit: "/mo",
    cta: "Subscribe Monthly",
    features: ["Ad network optimization script", "Compares up to 2 ad networks per impression", "Revenue analytics dashboard", "Email support"],
  },
  {
    id: "yearly",
    name: "Yearly",
    price: "$80",
    unit: "/year",
    savings: "Save 45% vs Monthly",
    cta: "Subscribe Yearly",
    popular: true,
    features: ["Everything in Monthly", "Compares up to 2 ad networks per impression", "Lower effective monthly cost (~$6.67/mo)"],
  },
  {
    id: "lifetime",
    name: "Lifetime",
    price: "$200",
    unit: " one-time",
    cta: "Get Lifetime",
    features: ["Everything in Yearly", "Compares up to 3 ad networks at once", "Pay once, no renewals"],
  },
];

/** A moldura de pontinhos vermelhos (só o cartão em promoção tem). */
export const DotFrame = ({ r = 28 }) => (
  <svg className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true">
    <rect x="1.5" y="1.5" rx={r - 1.5} fill="none" stroke="hsl(var(--accent))" strokeWidth="3" strokeDasharray="3 5" style={{ width: "calc(100% - 3px)", height: "calc(100% - 3px)" }} />
  </svg>
);

/** Um cartão de plano, como na landing. */
export const PlanCard = ({ plan }) => {
  const hot = plan.popular;
  const soft = hot ? "opacity-70" : "text-muted-foreground";
  return (
    <div className={cx("relative flex flex-col rounded-[28px] p-8", hot ? "lx-fill" : "border border-border bg-card")}>
      <div className="mb-10 flex items-center justify-between">
        <h3 className="text-2xl font-semibold">{plan.name}</h3>
        {hot && <span className="rounded-full bg-background px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-widest text-foreground">Popular</span>}
      </div>
      <div>
        <span className="text-7xl font-semibold leading-none" style={display}>
          {plan.price}
        </span>
        <span className={soft}>{plan.unit}</span>
      </div>
      <p className="mt-3 h-5 text-sm font-medium">{plan.savings}</p>
      <ul className={cx("my-8 flex-1 space-y-3.5 border-t pt-8", !hot && "border-border")} style={hot ? { borderColor: "hsl(var(--lx-on-fill) / 0.2)" } : undefined}>
        {plan.features.map((f) => (
          <Tick key={f} soft={hot}>
            {f}
          </Tick>
        ))}
      </ul>
      <Btn full arrow kind="line" className={hot ? "!border-transparent bg-background font-semibold text-foreground hover:scale-[1.02]" : "font-semibold"}>
        {plan.cta}
      </Btn>
      <p className={cx("mt-3 text-center text-xs", soft)}>
        Checkout via <span className="font-semibold">Whop</span>
      </p>
    </div>
  );
};

/** O cartão do Lifetime em promoção. date = id da data (dates.js) ou nada (LIMITED OFFER). */
export const LifetimeCard = ({ date, until, offer = OFFER }) => {
  const plan = PLANS[2];
  const d = date ? BY_ID[date] : null;
  const themed = d && !d.neutral ? d : null;
  return (
    <div className="relative flex flex-col rounded-[28px] bg-card p-8">
      <DotFrame />
      {themed && <Pixels art={themed.art[0]} px={4.4} className="absolute right-7 top-7" />}
      <div className="mb-10 flex items-center justify-between">
        <h3 className="text-2xl font-semibold">{plan.name}</h3>
      </div>
      <div className="flex items-end gap-3">
        <span className="text-7xl font-semibold leading-none" style={display}>
          ${offer.price - offer.off}
        </span>
        <span className="pb-1 leading-tight">
          <span className="block text-xl font-medium text-muted-foreground line-through decoration-accent decoration-2">${offer.price}</span>
          <span className="text-muted-foreground">one-time</span>
        </span>
      </div>
      <p className="mt-3 flex h-5 items-center gap-2 text-sm font-medium">
        <Tag kind="red">{themed ? themed.badge : "Limited Offer"}</Tag>
        Save ${offer.off}
      </p>
      <ul className="my-8 flex-1 space-y-3.5 border-t border-border pt-8">
        {plan.features.map((f) => (
          <Tick key={f}>{f}</Tick>
        ))}
      </ul>
      <div className="mb-3 flex items-center justify-between gap-2">
        <span className="flex items-center gap-2 text-xs text-muted-foreground">
          <Live />
          <Countdown until={until} plain className="text-foreground" />
        </span>
        <Code code={offer.code} small />
      </div>
      <Btn full arrow kind="fill">
        {plan.cta}
      </Btn>
      <p className="mt-3 text-center text-xs text-muted-foreground">
        Checkout via <span className="font-semibold">Whop</span>
      </p>
    </div>
  );
};

/** O título da seção de preços, igual ao da landing. */
export const PlansHead = () => {
  const { m } = useFrame();
  return (
    <div className={cx("text-center", m ? "mb-10" : "mb-16")}>
      <Eyebrow className="mb-6 justify-center">Pricing</Eyebrow>
      <h1 className={cx("font-semibold leading-none", m ? "text-5xl" : "text-7xl")}>
        Choose Your <Accent>Plan</Accent>
      </h1>
      <p className="mt-6 text-lg text-muted-foreground">Select the perfect plan for your needs</p>
    </div>
  );
};

/** A página inteira. promo = false mostra os planos sem promoção (como na landing). */
const PlansPage = ({ date, promo = true }) => {
  const { m } = useFrame();
  const cards = PLANS.map((p) => (promo && p.id === "lifetime" ? <LifetimeCard key={p.id} date={date} /> : <PlanCard key={p.id} plan={p} />));
  // no celular, o cartão em promoção vem primeiro
  const order = m && promo ? [cards[2], cards[0], cards[1]] : cards;
  return (
    <>
      {promo && <PromoBanner date={date} />}
      <Nav active="Pricing" />
      <section className={cx("mx-auto max-w-6xl px-6", m ? "pb-4 pt-14" : "pb-8 pt-24")}>
        <PlansHead />
        <div className={m ? "flex flex-col gap-4" : "grid grid-cols-3 items-stretch gap-4"}>{order}</div>
        {promo && (
          <p className="mt-8 flex items-start justify-center gap-2 text-center font-mono text-xs text-muted-foreground">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
            The offer applies to the Lifetime plan only. Enter the code at checkout.
          </p>
        )}
      </section>
      <Foot />
    </>
  );
};

export default PlansPage;
