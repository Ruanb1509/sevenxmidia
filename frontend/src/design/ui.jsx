import React from "react";
import { ArrowRight, ArrowUpRight, Check, ChevronDown, Copy, Sun, Moon, X } from "lucide-react";
import { useFrame } from "./frame";
import { siteSrc } from "../components/landing/LogoV8";
import { SITE_LOGO } from "../components/landing/kits";

/**
 * As peças de interface do site, tiradas da landing (LandingPage.js / LandingNav.jsx) para
 * os desenhos novos do kit usarem as mesmas: a linha acima do título com o ponto vermelho,
 * a palavra em pontinhos, os botões em pílula, o cartão, o menu, os campos de formulário.
 * Nada aqui inventa cor, fonte ou canto: só repete o que a landing já faz.
 */
export const cx = (...a) => a.filter(Boolean).join(" ");

/** As letras grandes do site (títulos e números). */
export const display = { fontFamily: "var(--lx-display), sans-serif", letterSpacing: "-0.05em" };

/** A linha pequena acima dos títulos: ponto vermelho + texto mono. */
export const Eyebrow = ({ children, className = "" }) => (
  <p className={cx("flex items-center gap-2 font-mono text-xs text-muted-foreground", className)}>
    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
    {children}
  </p>
);

/** A palavra de destaque do título: letra de pontinhos (Doto), em vermelho. */
export const Accent = ({ children, className = "" }) => <span className={cx("lx-serif font-normal text-accent", className)}>{children}</span>;

/** Rótulo pequeno em maiúsculas (mono). */
export const Mono = ({ children, className = "" }) => <span className={cx("font-mono text-[10px] font-medium uppercase tracking-widest text-muted-foreground", className)}>{children}</span>;

/** Etiqueta em pílula. kind: line (borda), fill (bloco cheio), red (vermelho). */
export const Tag = ({ children, kind = "line", className = "" }) => (
  <span
    className={cx(
      "inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-widest",
      kind === "line" && "border border-border text-muted-foreground",
      kind === "fill" && "lx-fill",
      kind === "red" && "bg-accent text-accent-foreground",
      className
    )}
  >
    {children}
  </span>
);

/** O ponto vermelho que pulsa (o "ao vivo" do site). */
export const Live = ({ className = "" }) => (
  <span className={cx("relative flex h-2 w-2 shrink-0", className)}>
    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
    <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
  </span>
);

/**
 * Botão em pílula.
 *  size lg (56 px): kind fill = o principal, com o círculo e a seta; line = o secundário.
 *  size md (48 px): o do cartão. kind fill, line, red (ação que apaga) ou soft.
 *  size sm (36 px): o do menu.
 */
export const Btn = ({ kind = "fill", size = "md", arrow = false, full = false, children, className = "", as: As = "button", ...rest }) => {
  const type = As === "button" ? { type: "button" } : {};
  if (size === "lg" && kind === "fill")
    return (
      <As {...type} className={cx("lx-fill group inline-flex h-14 shrink-0 items-center gap-3 whitespace-nowrap rounded-full pl-7 pr-2 text-base font-semibold transition-transform hover:scale-[1.03] active:scale-95", full && "w-full justify-between", className)} {...rest}>
        {children}
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-background text-foreground transition-transform group-hover:rotate-45">
          <ArrowUpRight className="h-5 w-5" />
        </span>
      </As>
    );
  const sizes = { lg: "h-14 px-7 text-base", md: "h-12 px-6 text-sm", sm: "h-9 px-4 text-sm" };
  const kinds = {
    fill: "lx-fill font-semibold hover:scale-[1.02]",
    line: "border border-border font-medium hover:bg-foreground hover:text-background",
    soft: "bg-secondary font-medium hover:bg-foreground hover:text-background",
    red: "bg-accent font-semibold text-accent-foreground hover:scale-[1.02]",
    ghost: "font-medium text-muted-foreground hover:bg-secondary hover:text-foreground",
  };
  return (
    <As {...type} className={cx("group inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full transition-all active:scale-95", sizes[size], kinds[kind], full && "w-full", className)} {...rest}>
      {children}
      {arrow && <ArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1" />}
    </As>
  );
};

/** Botão redondo só com ícone (fechar, copiar, paginação). */
export const IconBtn = ({ children, label, className = "", ...rest }) => (
  <button type="button" aria-label={label} className={cx("flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground", className)} {...rest}>
    {children}
  </button>
);

/** O cartão do site. */
export const Card = ({ className = "", children, ...rest }) => (
  <div className={cx("rounded-[28px] border border-border bg-card", className)} {...rest}>
    {children}
  </div>
);

/** Item de lista com o tique vermelho (a lista dos planos). */
export const Tick = ({ children, soft = false }) => (
  <li className="flex items-start gap-3">
    <Check className={cx("mt-0.5 h-4 w-4 shrink-0", soft ? "" : "text-accent")} strokeWidth={3} />
    <span className="text-sm">{children}</span>
  </li>
);

/** O logo do site (a versão de site), no tema da tela. */
export const Mark = ({ size = 40, className = "" }) => {
  const { theme } = useFrame();
  return <img src={siteSrc({ id: SITE_LOGO.kit }, theme, SITE_LOGO.v)} alt="SevenX" className={className} style={{ display: "block", height: size, width: "auto", maxWidth: "none", flexShrink: 0 }} />;
};

/** O menu flutuante em pílula. user = nome de quem está logado (troca Login/Register pelo avatar). */
export const Nav = ({ links = ["How it works", "Features", "Pricing"], user, active }) => {
  const { m, theme } = useFrame();
  const Toggle = theme === "dark" ? Sun : Moon;
  return (
    <header className="px-4 pt-4">
      <nav className="mx-auto flex max-w-6xl items-center justify-between rounded-full border border-border bg-background/75 py-2 pl-3 pr-2 backdrop-blur-xl">
        <Mark size={40} />
        {!m && (
          <div className="flex items-center gap-1">
            {links.map((t) => (
              <span key={t} className={cx("rounded-full px-4 py-2 text-sm transition-colors", t === active ? "bg-secondary text-foreground" : "text-muted-foreground hover:bg-secondary hover:text-foreground")}>
                {t}
              </span>
            ))}
          </div>
        )}
        <div className="flex items-center gap-1.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-full text-muted-foreground">
            <Toggle className="h-4 w-4" />
          </span>
          {user ? (
            <span className="flex items-center gap-2 rounded-full border border-border py-1 pl-1 pr-3 text-sm font-medium">
              <span className="lx-fill flex h-7 w-7 items-center justify-center rounded-full font-mono text-[10px]">{user.slice(0, 2).toUpperCase()}</span>
              {!m && user}
              <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
            </span>
          ) : (
            <>
              {!m && <span className="rounded-full px-4 py-2 text-sm font-medium">Login</span>}
              <span className="lx-fill rounded-full px-4 py-2 text-sm font-semibold">Register</span>
            </>
          )}
        </div>
      </nav>
    </header>
  );
};

/** O fim da página: a linha, os links em pílula e o copyright. */
export const Foot = () => {
  const { m } = useFrame();
  return (
    <footer className={cx("mx-auto max-w-6xl px-6", m ? "pb-8 pt-16" : "pb-10 pt-24")}>
      <div className={cx("flex border-t border-border pt-6", m ? "flex-col gap-4" : "items-center justify-between")}>
        <div className="flex flex-wrap gap-2">
          {["Terms of Service", "Privacy Policy", "Refund Policy", "About"].map((t) => (
            <span key={t} className="rounded-full border border-border px-4 py-2 text-sm text-muted-foreground">
              {t}
            </span>
          ))}
        </div>
        <p className="text-xs text-muted-foreground">© 2024-2026 SevenX Media. All rights reserved.</p>
      </div>
    </footer>
  );
};

// ── formulário ──
const fieldBase = "w-full border border-border bg-background text-sm outline-none transition-colors placeholder:text-muted-foreground/60 hover:border-muted-foreground/50 focus:border-foreground";

/** Um campo: rótulo mono em cima, o controle, e a mensagem embaixo (ajuda em cinza, erro com o ponto vermelho). */
export const Field = ({ label, side, help, error, children, className = "" }) => (
  <label className={cx("block", className)}>
    <span className="mb-2 flex items-center justify-between gap-3">
      <Mono>{label}</Mono>
      {side && <span className="font-mono text-[10px] text-muted-foreground">{side}</span>}
    </span>
    {children}
    {error ? (
      <span className="mt-2 flex items-center gap-2 text-xs text-accent">
        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
        {error}
      </span>
    ) : help ? (
      <span className="mt-2 block text-xs text-muted-foreground">{help}</span>
    ) : null}
  </label>
);
export const Input = ({ invalid, className = "", ...rest }) => <input className={cx(fieldBase, "h-12 rounded-full px-5", invalid && "!border-accent", className)} {...rest} />;
export const Area = ({ invalid, className = "", ...rest }) => <textarea className={cx(fieldBase, "min-h-[120px] resize-y rounded-[22px] px-5 py-4 leading-relaxed", invalid && "!border-accent", className)} {...rest} />;
export const Select = ({ children, className = "", ...rest }) => (
  <span className="relative block">
    <select className={cx(fieldBase, "h-12 appearance-none rounded-full pl-5 pr-11", className)} {...rest}>
      {children}
    </select>
    <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
  </span>
);
/** Caixinha de marcar: quadradinho de canto arredondado; marcada, vira bloco cheio. */
export const Box = ({ children, defaultChecked = false }) => {
  const [on, setOn] = React.useState(defaultChecked);
  return (
    <button type="button" role="checkbox" aria-checked={on} onClick={() => setOn(!on)} className="flex items-start gap-3 text-left text-sm">
      <span className={cx("mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors", on ? "lx-fill border-transparent" : "border-border bg-background")}>{on && <Check className="h-3.5 w-3.5" strokeWidth={3} />}</span>
      <span className="text-muted-foreground">{children}</span>
    </button>
  );
};

/** O código da promoção: pílula tracejada; clicar copia. */
export const Code = ({ code, small = false, className = "" }) => {
  const [done, setDone] = React.useState(false);
  const copy = () => {
    const ok = () => {
      setDone(true);
      window.setTimeout(() => setDone(false), 1500);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(code).then(ok, () => {});
  };
  return (
    <button
      type="button"
      onClick={copy}
      title="Copy code"
      className={cx("inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-dashed border-foreground/40 font-mono transition-colors hover:border-foreground", small ? "h-7 px-2.5 text-[11px]" : "h-8 px-3 text-xs", className)}
    >
      <span className="text-[10px] uppercase tracking-widest text-muted-foreground">Code</span>
      <span className="font-medium tracking-wider">{code}</span>
      {done ? <Check className="h-3.5 w-3.5 text-accent" strokeWidth={3} /> : <Copy className="h-3.5 w-3.5 text-muted-foreground" />}
    </button>
  );
};

/** Contagem regressiva. until = data do fim; sem ela, um tempo de exemplo (1d 09h 25m 58s) que vai descendo. */
const DEMO = ((1 * 24 + 9) * 60 + 25) * 60 + 58;
export const useCountdown = (until) => {
  const [left, setLeft] = React.useState(() => (until ? Math.max(0, Math.floor((until - Date.now()) / 1000)) : DEMO));
  React.useEffect(() => {
    const t = window.setInterval(() => setLeft((s) => (until ? Math.max(0, Math.floor((until - Date.now()) / 1000)) : s > 0 ? s - 1 : DEMO)), 1000);
    return () => window.clearInterval(t);
  }, [until]);
  const p = (v) => String(v).padStart(2, "0");
  return [
    [p(Math.floor(left / 86400)), "d"],
    [p(Math.floor((left % 86400) / 3600)), "h"],
    [p(Math.floor((left % 3600) / 60)), "m"],
    [p(left % 60), "s"],
  ];
};
export const Countdown = ({ until, small = false, plain = false, className = "" }) => {
  const parts = useCountdown(until);
  // plain: só o texto, numa linha (para o celular)
  if (plain)
    return (
      <span className={cx("whitespace-nowrap font-mono normal-case tabular-nums", className)} aria-label="Time left">
        {parts.map(([v, u]) => `${v}${u}`).join(" ")}
      </span>
    );
  return (
    <span className={cx("inline-flex items-center gap-1 font-mono tabular-nums", className)} aria-label="Time left">
      {parts.map(([v, u]) => (
        <span key={u} className={cx("inline-flex items-center justify-center rounded-lg border border-border bg-background", small ? "h-6 min-w-[34px] px-1 text-[11px]" : "h-7 min-w-[40px] px-1.5 text-xs")}>
          <span className="flex items-baseline">
            <span className="font-medium">{v}</span>
            <span className="ml-px text-[9px] text-muted-foreground">{u}</span>
          </span>
        </span>
      ))}
    </span>
  );
};

export { X as CloseIcon };
