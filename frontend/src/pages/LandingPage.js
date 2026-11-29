import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import { Check, ArrowRight, ArrowUpRight, Plus } from "lucide-react";
import { toast } from "sonner";
import LandingNav from "../components/landing/LandingNav";
import { Wordmark, KitLogo } from "../components/landing/Logo";
import { getActiveKit, kitStyle } from "../components/landing/kits";
import { themeKit, KIT_VERSION } from "../components/landing/Logo";
import { tabSrc } from "../components/landing/LogoV8";
import ImpressionMatrix from "../components/landing/ImpressionMatrix";
import RoutingCanvas from "../components/landing/RoutingCanvas";
import {
  BarsGlyph,
  BranchGlyph,
  PulseGlyph,
  ShieldGlyph,
  LinkGlyph,
  TrendGlyph,
} from "../components/landing/FeatureGlyphs";

// Whop plan IDs
const WHOP_PLANS = {
  monthly: "plan_onwM5nKi3rqUs",
  yearly: "plan_fOaWp9ercfoBx",
  lifetime: "plan_pI0m0CKux1fFU",
};

const SCRIPT_HOST = (
  process.env.REACT_APP_BACKEND_URL || "https://sevenxmidiabackend.vercel.app"
).replace(/\/$/, "");

const TICKER = [
  ["Your own", "ad network accounts"],
  ["Networks pay you", "directly"],
  ["One decision", "per visitor"],
  ["Routing", "by region"],
  ["One script tag", "to install"],
];

const STATS = [
  { value: "3", label: "ad networks compared per impression, at most" },
  { value: "1", label: "script tag to install on your site" },
  { value: "0%", label: "of your ad revenue passes through us" },
];

const STEPS = [
  {
    title: "Install",
    text: "Paste one script tag before the closing </head> tag of your site.",
  },
  {
    title: "Connect",
    text: "Add the ad tags from your own ad network accounts in the dashboard.",
  },
  {
    title: "Route",
    text: "For each visitor, the script selects the network most likely to perform well for that visitor's region.",
  },
  {
    title: "Track",
    text: "Follow estimated revenue, network distribution, and traffic breakdown in your dashboard.",
  },
];

const FEATURES = [
  {
    title: "Smart Network Selection",
    text: "Our script uses the visitor's region to choose, in real time, the ad network most likely to perform well for that audience.",
    Glyph: BranchGlyph,
  },
  {
    title: "Clear Analytics",
    text: "Follow estimated revenue, network distribution, and traffic breakdown in a simple publisher dashboard. Final figures always come from each ad network's own reporting.",
    Glyph: BarsGlyph,
  },
  {
    title: "Lightning Fast",
    text: "Lightweight script with minimal latency, so network selection happens instantly without slowing your site down.",
    Glyph: PulseGlyph,
  },
  {
    title: "Privacy-Conscious",
    text: "The script collects only the technical information needed to route each impression — such as the visitor's region. We don't store personally identifiable data from your visitors.",
    Glyph: ShieldGlyph,
  },
  {
    title: "Publisher Support",
    text: "Dedicated support to help you integrate the script and optimize your revenue setup.",
    Glyph: LinkGlyph,
  },
  {
    title: "Revenue Focused",
    text: "Built to help you improve revenue per impression by distributing traffic across networks based on performance data.",
    Glyph: TrendGlyph,
  },
];

const PLANS = [
  {
    id: "monthly",
    name: "Monthly",
    price: "$12",
    unit: "/mo",
    cta: "Subscribe Monthly",
    features: [
      "Ad network optimization script",
      "Compares up to 2 ad networks per impression",
      "Revenue analytics dashboard",
      "Email support",
    ],
  },
  {
    id: "yearly",
    name: "Yearly",
    price: "$80",
    unit: "/year",
    savings: "Save 45% vs Monthly",
    cta: "Subscribe Yearly",
    popular: true,
    features: [
      "Everything in Monthly",
      "Compares up to 2 ad networks per impression",
      "Lower effective monthly cost (~$6.67/mo)",
    ],
  },
  {
    id: "lifetime",
    name: "Lifetime",
    price: "$200",
    unit: " one-time",
    cta: "Get Lifetime",
    features: [
      "Everything in Yearly",
      "Compares up to 3 ad networks at once",
      "Pay once, no renewals",
    ],
  },
];

// ?still=1 → sem animações de entrada (usado para gerar os prints do catálogo)
const STILL = new URLSearchParams(window.location.search).has("still");

const EASE = [0.2, 0.8, 0.2, 1];
// com ?still=1 as seções já nascem no lugar (os prints da página inteira não podem pegar a entrada no meio)
const reveal = STILL
  ? {}
  : {
      initial: { opacity: 0, y: 28 },
      whileInView: { opacity: 1, y: 0 },
      viewport: { once: true, margin: "-80px" },
      transition: { duration: 0.7, ease: EASE },
    };

const Eyebrow = ({ children, className = "" }) => (
  <p className={`flex items-center gap-2 font-mono text-xs text-muted-foreground ${className}`}>
    <span className="h-1.5 w-1.5 rounded-full bg-accent" />
    {children}
  </p>
);

/** Título do hero: cada palavra sobe de trás de uma máscara. */
const HEADLINE = [
  ["Maximize"],
  ["your"],
  ["ad"],
  ["revenue"],
  ["with"],
  ["intelligent", true],
  ["network"],
  ["selection."],
];

const Headline = () => (
  <h1
    className="text-[2.9rem] font-semibold leading-[0.98] sm:text-6xl lg:text-[4.6rem] xl:text-[5.2rem]"
    data-testid="hero-title"
  >
    {HEADLINE.map(([word, accent], i) => (
      <span key={word} className="-mb-[0.12em] inline-block overflow-hidden pb-[0.12em] align-bottom">
        <motion.span
          className={`inline-block ${accent ? "lx-serif pr-[0.08em] text-accent" : ""}`}
          initial={STILL ? false : { y: "115%" }}
          animate={{ y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 + i * 0.07, ease: EASE }}
        >
          {word}
        </motion.span>
        {i < HEADLINE.length - 1 && " "}
      </span>
    ))}
  </h1>
);

/** Janela de código com o snippet real sendo "digitado". */
const CodeWindow = () => {
  const lines = [
    `<script src="${SCRIPT_HOST}/sxm.js"`,
    `        data-site="sxm_pub_••••••••" async></script>`,
  ];
  return (
    <div className="overflow-hidden rounded-[22px] border border-border bg-card">
      <div className="flex items-center gap-2 border-b border-border px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-border" />
        <span className="h-2.5 w-2.5 rounded-full bg-border" />
        <span className="h-2.5 w-2.5 rounded-full bg-border" />
        <span className="ml-3 font-mono text-xs text-muted-foreground">index.html</span>
      </div>
      <pre className="overflow-x-auto p-5 font-mono text-[12.5px] leading-7 sm:text-sm sm:leading-8">
        <span className="text-muted-foreground">{"<head>\n  ...\n"}</span>
        {lines.map((line, i) => (
          <motion.span
            key={line}
            className="block overflow-hidden whitespace-pre text-accent"
            initial={{ width: STILL ? "100%" : 0 }}
            whileInView={{ width: "100%" }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 1.5, delay: 0.3 + i * 1.5, ease: "linear" }}
          >
            {"  "}
            {line}
            {i === lines.length - 1 && <span className="lx-caret" />}
          </motion.span>
        ))}
        <span className="text-muted-foreground">{"</head>"}</span>
      </pre>
    </div>
  );
};

const LandingPage = () => {
  const [loading, setLoading] = useState(null);
  const [active, setActive] = useState(0);
  // O logo do site (o do pódio) ou, com ?kit=N, outro do catálogo. ?kit=0: sem logo (marca provisória)
  const [kit] = useState(getActiveKit);
  // Levas 8 e 9: o logo escolhido vira o ícone da guia do navegador enquanto a home está aberta
  useEffect(() => {
    const link = document.querySelector('link[rel="icon"]');
    const ver = kit ? kit.v || KIT_VERSION : KIT_VERSION;
    if (!kit || ver < 8 || !link) return undefined;
    const prev = { href: link.getAttribute("href"), type: link.getAttribute("type") };
    const dark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    link.setAttribute("type", "image/png");
    link.setAttribute("href", tabSrc(kit, dark ? "dark" : "light", ver));
    return () => {
      link.setAttribute("href", prev.href);
      if (prev.type) link.setAttribute("type", prev.type);
    };
  }, [kit]);

  const handleCheckout = (planType) => {
    try {
      const whopPlanId = WHOP_PLANS[planType];
      if (!whopPlanId) {
        toast.info("Lifetime checkout is being set up. Contact support@sevenxmedia.io to purchase.");
        return;
      }
      setLoading(planType);
      // Whop checkout - direct redirect
      window.location.href = `https://whop.com/checkout/${whopPlanId}`;
    } catch (error) {
      console.error("Checkout error:", error);
      toast.error(error.message || "Failed to initiate checkout.");
      setLoading(null);
    }
  };

  const scrollToPricing = () =>
    document.getElementById("pricing").scrollIntoView({ behavior: "smooth" });

  return (
    <MotionConfig reducedMotion="user">
      <div
        className="lx min-h-screen overflow-x-clip bg-background text-foreground"
        style={kit ? kitStyle(themeKit(kit)) : undefined}
      >
        <LandingNav kit={kit} />

        {/* ───────── Hero ───────── */}
        <section className="relative overflow-hidden" data-testid="hero-section">
          {/* Desktop: o gráfico ocupa o hero inteiro, atrás do texto */}
          <RoutingCanvas kit={kit} className="!absolute inset-0 hidden lg:block" />
          <div className="pointer-events-none absolute inset-0 hidden bg-gradient-to-r from-background from-5% via-background/55 via-35% to-transparent to-60% lg:block" />

          <div className="relative mx-auto max-w-[88rem] px-6 pb-20 pt-16 lg:px-10 lg:pb-44 lg:pt-36">
            <div className="max-w-2xl">
              <motion.div
                initial={STILL ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <Eyebrow className="mb-7">
                  <span data-testid="hero-badge">Ad Optimization for Publishers</span>
                </Eyebrow>
              </motion.div>
              <Headline />
              <motion.p
                initial={STILL ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.75 }}
                className="mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground"
                data-testid="hero-subtitle"
              >
                SevenX Media is an ad optimization service for web publishers with international
                audiences. For each visitor, our script selects the ad network most likely to
                perform well for that visitor's region — helping you make better use of every
                impression.
              </motion.p>
              <motion.div
                initial={STILL ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.9 }}
                className="mt-10 flex flex-wrap items-center gap-3"
              >
                <button
                  type="button"
                  onClick={scrollToPricing}
                  className="lx-fill group inline-flex h-14 items-center gap-3 rounded-full pl-7 pr-2 text-base font-semibold transition-transform hover:scale-[1.03] active:scale-95"
                  data-testid="hero-cta-button"
                >
                  View Plans
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-background text-foreground transition-transform group-hover:rotate-45">
                    <ArrowUpRight className="h-5 w-5" />
                  </span>
                </button>
                <a
                  href="#how-it-works"
                  className="inline-flex h-14 items-center rounded-full border border-border px-7 text-base font-medium transition-colors hover:bg-secondary"
                >
                  How it works
                </a>
              </motion.div>
            </div>
            <RoutingCanvas kit={kit} className="mt-14 h-72 lg:hidden" />

          </div>
        </section>

        {/* ───────── Faixa rolante ───────── */}
        <div className="relative z-10 -rotate-1 scale-[1.02] overflow-hidden lx-fill py-4" aria-hidden="true">
          <div className="lx-marquee">
            {[0, 1].map((copy) => (
              <div key={copy} className="flex shrink-0 items-center">
                {TICKER.map(([a, b]) => (
                  <span key={a} className="flex items-center gap-6 pr-6 text-2xl sm:text-3xl">
                    <span className="font-semibold tracking-tight" style={{ fontFamily: "var(--lx-display), sans-serif" }}>
                      {a} <span className="lx-serif">{b}</span>
                    </span>
                    <Plus className="h-5 w-5" strokeWidth={3} />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* ───────── About / Mission ───────── */}
        <section className="mx-auto max-w-6xl px-6 py-28 lg:py-36">
          <motion.div {...reveal}>
            <Eyebrow className="mb-8">About SevenX Media</Eyebrow>
            <p
              className="max-w-5xl text-3xl font-medium leading-[1.22] sm:text-4xl lg:text-[2.9rem]"
              style={{ fontFamily: "var(--lx-display), sans-serif", letterSpacing: "-0.03em" }}
            >
              SevenX Media is an ad optimization platform for web publishers.{" "}
              <span className="text-muted-foreground">
                Our script routes each visitor to the ad network expected to perform best for that
                visitor's region. You keep your own ad network accounts —{" "}
              </span>
              <span className="lx-serif text-accent">each network pays you directly</span>
              <span className="text-muted-foreground">
                , and our script simply decides which of your networks serves each impression.
              </span>
            </p>
          </motion.div>

          <div className="mt-16 grid gap-4 lg:grid-cols-3">
            {STATS.map((s, i) => (
              <motion.div
                key={s.label}
                {...reveal}
                transition={{ ...reveal.transition, delay: i * 0.1 }}
                className="rounded-[28px] border border-border bg-card p-8"
              >
                <p
                  className="text-7xl font-semibold leading-none lg:text-8xl"
                  style={{ fontFamily: "var(--lx-display), sans-serif", letterSpacing: "-0.05em" }}
                >
                  {s.value}
                </p>
                <p className="mt-6 max-w-[15rem] text-sm leading-relaxed text-muted-foreground">
                  {s.label}
                </p>
              </motion.div>
            ))}
          </div>

          <div className="mt-4 grid items-stretch gap-4 lg:grid-cols-2">
            <motion.div
              {...reveal}
              className="rounded-[28px] border border-border bg-card p-8 lg:p-10"
            >
              <h3 className="mb-5 text-3xl font-semibold">
                Our <span className="lx-serif font-normal">Mission</span>
              </h3>
              <p className="leading-relaxed text-muted-foreground">
                SevenX Media helps web publishers get more out of their traffic. Instead of serving
                every visitor through a single fixed ad network, we distribute impressions across
                multiple networks based on regional performance — a simple way to improve overall
                results, especially for sites with audiences in many different countries. Your ad
                revenue never passes through us: the networks you work with keep paying you
                directly, and our only charge is the subscription.
              </p>
              <ul className="mt-6">
                {[
                  "Automated ad network selection per visitor",
                  "Geolocation & contextual optimization",
                  "Revenue analytics dashboard",
                  "Publisher-focused support",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-4 border-b border-border py-3.5 last:border-b-0"
                  >
                    <span className="lx-fill flex h-6 w-6 shrink-0 items-center justify-center rounded-full">
                      <Check className="h-3.5 w-3.5" strokeWidth={3} />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
            <motion.div {...reveal} transition={{ ...reveal.transition, delay: 0.1 }}>
              <ImpressionMatrix />
            </motion.div>
          </div>
        </section>

        {/* ───────── How it works ───────── */}
        <section id="how-it-works" className="scroll-mt-24 bg-secondary/50 py-28 lg:py-36">
          <div className="mx-auto max-w-6xl px-6">
            <motion.div {...reveal} className="mb-14 max-w-2xl">
              <Eyebrow className="mb-6">Process</Eyebrow>
              <h2 className="text-5xl font-semibold leading-none sm:text-6xl lg:text-7xl">
                How it <span className="lx-serif font-normal text-accent">works</span>
              </h2>
            </motion.div>

            <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
              <motion.div {...reveal} className="lg:sticky lg:top-28">
                <CodeWindow />
              </motion.div>

              <ol className="relative">
                <div className="absolute bottom-6 left-[19px] top-6 w-px bg-border" aria-hidden="true">
                  <span className="lx-travel absolute -left-[3px] h-[7px] w-[7px] rounded-full bg-accent" />
                </div>
                {STEPS.map((step, i) => (
                  <motion.li
                    key={step.title}
                    {...reveal}
                    transition={{ ...reveal.transition, delay: i * 0.1 }}
                    className="relative flex gap-6 pb-10 last:pb-0"
                  >
                    <span className="z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border bg-background font-mono text-xs">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div className="pt-1">
                      <h3 className="mb-2 text-2xl font-semibold">{step.title}</h3>
                      <p className="max-w-md leading-relaxed text-muted-foreground">{step.text}</p>
                    </div>
                  </motion.li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* ───────── Features ───────── */}
        <section id="features" className="scroll-mt-24 mx-auto max-w-6xl px-6 py-28 lg:py-36">
          <motion.div {...reveal} className="mb-14 max-w-3xl">
            <Eyebrow className="mb-6">Why us</Eyebrow>
            <h2 className="text-5xl font-semibold leading-none sm:text-6xl lg:text-7xl">
              Why Choose <span className="lx-serif font-normal text-accent">SevenX Media?</span>
            </h2>
            <p className="mt-6 text-lg text-muted-foreground">
              The advantages our optimization script brings to your publisher revenue
            </p>
          </motion.div>

          <motion.ul {...reveal} className="border-t border-border">
            {FEATURES.map(({ title, text, Glyph }, i) => {
              const open = active === i;
              return (
                <li key={title} className="border-b border-border">
                  <button
                    type="button"
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    onClick={() => setActive(i)}
                    aria-expanded={open}
                    className="group flex w-full items-baseline gap-5 py-6 text-left sm:gap-10"
                  >
                    <span className="w-8 shrink-0 font-mono text-xs text-muted-foreground">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={`flex-1 text-3xl font-semibold transition-colors duration-300 sm:text-5xl ${
                        open ? "text-foreground" : "text-muted-foreground/60"
                      }`}
                      style={{
                        fontFamily: "var(--lx-display), sans-serif",
                        letterSpacing: "-0.035em",
                      }}
                    >
                      {title}
                    </span>
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center self-center rounded-full border border-border transition-all duration-300 ${
                        open ? "lx-fill rotate-45 border-transparent" : ""
                      }`}
                    >
                      <Plus className="h-4 w-4" />
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {open && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: EASE }}
                        className="overflow-hidden"
                      >
                        <div className="flex flex-col gap-6 pb-8 pl-[52px] sm:flex-row sm:items-center sm:justify-between sm:pl-[72px]">
                          <p className="max-w-xl leading-relaxed text-muted-foreground">{text}</p>
                          <div className="shrink-0 sm:pr-16">
                            <Glyph />
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </motion.ul>
        </section>

        {/* ───────── Pricing ───────── */}
        <section
          id="pricing"
          className="scroll-mt-24 bg-secondary/50 px-6 py-28 lg:py-36"
          data-testid="pricing-section"
        >
          <div className="mx-auto max-w-6xl">
            <motion.div {...reveal} className="mb-16 text-center">
              <Eyebrow className="mb-6 justify-center">Pricing</Eyebrow>
              <h2
                className="text-5xl font-semibold leading-none sm:text-6xl lg:text-7xl"
                data-testid="pricing-title"
              >
                Choose Your <span className="lx-serif font-normal text-accent">Plan</span>
              </h2>
              <p className="mt-6 text-lg text-muted-foreground" data-testid="pricing-subtitle">
                Select the perfect plan for your needs
              </p>
            </motion.div>

            <div className="grid items-stretch gap-4 md:grid-cols-3">
              {PLANS.map((plan, i) => {
                const hot = plan.popular;
                const soft = hot ? "opacity-70" : "text-muted-foreground";
                return (
                  <motion.div
                    key={plan.id}
                    {...reveal}
                    transition={{ ...reveal.transition, delay: i * 0.1 }}
                    whileHover={{ y: -6 }}
                    className={`relative flex flex-col rounded-[28px] p-8 ${
                      hot ? "lx-fill" : "border border-border bg-card"
                    }`}
                    data-testid={`${plan.id}-plan-card`}
                  >
                    <div className="mb-10 flex items-center justify-between">
                      <h3
                        className="text-2xl font-semibold"
                        data-testid={`${plan.id}-plan-title`}
                      >
                        {plan.name}
                      </h3>
                      {hot && (
                        <span
                          className="rounded-full bg-background px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-widest text-foreground"
                          data-testid="popular-badge"
                        >
                          Popular
                        </span>
                      )}
                    </div>
                    <div>
                      <span
                        className="text-7xl font-semibold leading-none"
                        style={{
                          fontFamily: "var(--lx-display), sans-serif",
                          letterSpacing: "-0.05em",
                        }}
                        data-testid={`${plan.id}-plan-price`}
                      >
                        {plan.price}
                      </span>
                      <span className={soft}>{plan.unit}</span>
                    </div>
                    <p
                      className="mt-3 h-5 text-sm font-medium"
                      data-testid={plan.savings ? "yearly-plan-savings" : undefined}
                    >
                      {plan.savings}
                    </p>
                    <ul
                      className={`my-8 flex-1 space-y-3.5 border-t pt-8 ${
                        hot ? "border-current/20" : "border-border"
                      }`}
                      style={hot ? { borderColor: "hsl(var(--lx-on-fill) / 0.2)" } : undefined}
                    >
                      {plan.features.map((f) => (
                        <li key={f} className="flex items-start gap-3">
                          <Check
                            className={`mt-0.5 h-4 w-4 shrink-0 ${hot ? "" : "text-accent"}`}
                            strokeWidth={3}
                          />
                          <span className="text-sm">{f}</span>
                        </li>
                      ))}
                    </ul>
                    <button
                      type="button"
                      onClick={() => handleCheckout(plan.id)}
                      disabled={loading === plan.id}
                      className={`group flex h-12 w-full items-center justify-center gap-2 rounded-full text-sm font-semibold transition-transform active:scale-95 disabled:opacity-60 ${
                        hot
                          ? "bg-background text-foreground hover:scale-[1.02]"
                          : "border border-border hover:bg-foreground hover:text-background"
                      }`}
                      data-testid={`${plan.id}-plan-button`}
                    >
                      {loading === plan.id ? "Processing..." : plan.cta}
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </button>
                    <p className={`mt-3 text-center text-xs ${soft}`}>
                      Checkout via <span className="font-semibold">Whop</span>
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ───────── Footer ───────── */}
        <footer className="px-6 pb-10 pt-28" data-testid="footer">
          <div className="mx-auto max-w-6xl">
            <motion.div {...reveal} className="flex flex-col items-start gap-10 pb-24">
              {kit ? <KitLogo kit={kit} variant="bare" size={84} /> : <Wordmark size={40} />}
              <h2 className="text-6xl font-semibold leading-[0.95] sm:text-8xl lg:text-[9rem]">
                Every impression,
                <br />
                <span className="lx-serif font-normal text-accent">routed.</span>
              </h2>
              <Link
                to="/register"
                className="lx-fill group inline-flex h-14 items-center gap-3 rounded-full pl-7 pr-2 text-base font-semibold transition-transform hover:scale-[1.03] active:scale-95"
              >
                Create your account
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-background text-foreground transition-transform group-hover:rotate-45">
                  <ArrowUpRight className="h-5 w-5" />
                </span>
              </Link>
            </motion.div>

            <div className="grid gap-10 border-t border-border py-12 md:grid-cols-2">
              <div>
                <p className="mb-4 text-sm font-semibold">
                  © 2024-2026 SevenX Media (sevenxmedia.io). All rights reserved.
                </p>
                <p className="mb-2 text-sm text-muted-foreground">
                  Contact support:{" "}
                  <a href="mailto:support@sevenxmedia.io" className="text-accent hover:underline">
                    support@sevenxmedia.io
                  </a>
                </p>
                <p className="max-w-md text-xs leading-relaxed text-muted-foreground">
                  SevenX Media is an independent tool and is not affiliated with, endorsed by, or
                  certified by any ad network. All trademarks belong to their respective owners.
                </p>
              </div>
              <div className="md:text-right">
                <p className="mb-2 text-sm font-semibold">7X PUBLICIDADE E PROPAGANDA LTDA</p>
                <p className="mb-3 text-sm text-muted-foreground">CNPJ: 57.264.127/0001-35</p>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Rua Senhor dos Passos, 278, Sala 604, Centro
                  <br />
                  Sete Lagoas - MG, 35700-016
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 border-t border-border pt-6">
              {[
                ["/terms", "Terms of Service", "footer-terms-link"],
                ["/privacy", "Privacy Policy", "footer-privacy-link"],
                ["/refund", "Refund Policy", "footer-refund-link"],
                ["/about", "About", "footer-about-link"],
              ].map(([to, text, testid]) => (
                <Link
                  key={to}
                  to={to}
                  className="rounded-full border border-border px-4 py-2 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                  data-testid={testid}
                >
                  {text}
                </Link>
              ))}
            </div>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
};

export default LandingPage;
