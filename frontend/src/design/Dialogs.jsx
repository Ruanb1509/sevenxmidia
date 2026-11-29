import React from "react";
import { Eye, X } from "lucide-react";
import { useFrame } from "./frame";
import { Accent, Btn, Card, Eyebrow, Field, IconBtn, Input, Mono, Nav, Tag, cx } from "./ui";

/**
 * OS TRÊS DIÁLOGOS DA CONTA: trocar senha, apagar conta e cancelar assinatura.
 * Todos são a mesma janela: cartão do site (canto de 28 px) no meio da tela, sobre a página
 * escurecida e desfocada; a linha com o ponto vermelho, o título com a palavra em pontinhos,
 * o conteúdo e os botões em pílula no fim (o que confirma fica à direita).
 * No celular a janela vira uma folha que sobe do pé da tela, com os botões um embaixo do outro.
 * Vermelho cheio só existe num lugar do site inteiro: o botão que apaga a conta.
 */
const Shell = ({ eyebrow, title, children, footer }) => {
  const { m } = useFrame();
  return (
    <div role="dialog" aria-modal="true" className={cx("relative w-full border border-border bg-card", m ? "rounded-t-[28px] border-b-0 px-6 pb-7 pt-8" : "max-w-[460px] rounded-[28px] p-8")}>
      {m && <span className="absolute left-1/2 top-3 h-1 w-10 -translate-x-1/2 rounded-full bg-border" />}
      <IconBtn label="Close" className="absolute right-4 top-4">
        <X className="h-4 w-4" />
      </IconBtn>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h3 className="mt-4 text-3xl font-semibold leading-tight">{title}</h3>
      {children}
      <div className={cx("mt-8 flex gap-2", m ? "flex-col-reverse" : "justify-end")}>{footer}</div>
    </div>
  );
};

/** Medidor em quadradinhos (força da senha). */
const Meter = ({ value = 3, of = 5, label }) => (
  <span className="mt-3 flex items-center gap-3">
    <span className="flex gap-1">
      {Array.from({ length: of }, (_, i) => (
        <span key={i} className={cx("h-2 w-5 rounded-[3px]", i < value ? "bg-foreground" : "bg-border")} />
      ))}
    </span>
    <Mono>{label}</Mono>
  </span>
);

const Pass = (props) => (
  <span className="relative block">
    <Input type="password" className="pr-12" {...props} />
    <Eye className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
  </span>
);

export const ChangePassword = () => {
  const { m } = useFrame();
  return (
    <Shell
      eyebrow="Account"
      title={
        <>
          Change your <Accent>password</Accent>
        </>
      }
      footer={
        <>
          <Btn kind="line" full={m}>
            Cancel
          </Btn>
          <Btn kind="fill" full={m}>
            Update password
          </Btn>
        </>
      }
    >
      <div className="mt-6 space-y-4">
        <Field label="Current password">
          <Pass defaultValue="password1" />
        </Field>
        <Field label="New password" side="8+ characters">
          <Pass defaultValue="a-better-one-42" />
          <Meter value={4} label="Strong" />
        </Field>
        <Field label="Confirm new password" error="The two passwords don't match.">
          <Pass defaultValue="a-better-one-4" invalid />
        </Field>
      </div>
    </Shell>
  );
};

export const DeleteAccount = () => {
  const { m } = useFrame();
  return (
    <Shell
      eyebrow="Danger zone"
      title={
        <>
          Delete your <Accent>account?</Accent>
        </>
      }
      footer={
        <>
          <Btn kind="line" full={m}>
            Keep my account
          </Btn>
          <Btn kind="red" full={m}>
            Delete account
          </Btn>
        </>
      }
    >
      <p className="mt-4 leading-relaxed text-muted-foreground">This removes your account for good. It can't be undone.</p>
      <ul className="mt-5 space-y-2.5 rounded-[22px] border border-border bg-background p-5 text-sm">
        {["Your sites and ad network tags", "Your analytics history", "Your plan, with no refund for the time left"].map((t) => (
          <li key={t} className="flex items-start gap-3">
            <X className="mt-0.5 h-4 w-4 shrink-0 text-accent" strokeWidth={3} />
            {t}
          </li>
        ))}
      </ul>
      <Field label="Type DELETE to confirm" className="mt-5">
        <Input placeholder="DELETE" className="font-mono tracking-widest" />
      </Field>
    </Shell>
  );
};

export const CancelSubscription = () => {
  const { m } = useFrame();
  const [why, setWhy] = React.useState("Too expensive");
  return (
    <Shell
      eyebrow="Subscription"
      title={
        <>
          Cancel your <Accent>plan?</Accent>
        </>
      }
      footer={
        <>
          <Btn kind="line" full={m} className="text-accent hover:!bg-accent hover:!text-accent-foreground">
            Cancel subscription
          </Btn>
          <Btn kind="fill" full={m}>
            Keep my plan
          </Btn>
        </>
      }
    >
      <div className="mt-5 rounded-[22px] border border-border bg-background p-5">
        <div className="flex items-center justify-between gap-3">
          <span className="text-sm font-semibold">Yearly · $80/year</span>
          <Tag>Active</Tag>
        </div>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          Your plan stays active until <span className="font-medium text-foreground">March 12, 2027</span>. After that the script stops routing impressions, and you won't be charged again.
        </p>
      </div>
      <div className="mt-5">
        <Mono>Why are you leaving? (optional)</Mono>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {["Too expensive", "Not enough traffic", "Missing a network", "Other"].map((t) => (
            <button key={t} type="button" onClick={() => setWhy(t)} aria-pressed={why === t} className={cx("rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors", why === t ? "lx-fill" : "border border-border text-muted-foreground hover:text-foreground")}>
              {t}
            </button>
          ))}
        </div>
      </div>
    </Shell>
  );
};

/** A página da conta que fica por trás (de onde cada diálogo abre). */
const AccountPage = () => {
  const { m } = useFrame();
  const Row = ({ label, value, action, danger }) => (
    <div className="flex items-center justify-between gap-4 border-b border-border py-5 last:border-b-0">
      <div className="min-w-0">
        <Mono>{label}</Mono>
        <p className="mt-1 truncate text-sm font-medium">{value}</p>
      </div>
      <Btn size="sm" kind="line" className={danger ? "text-accent" : ""}>
        {action}
      </Btn>
    </div>
  );
  return (
    <>
      <Nav user="Alex" />
      <section className={cx("mx-auto max-w-3xl px-6", m ? "pb-10 pt-10" : "pb-16 pt-16")}>
        <Eyebrow className="mb-5">Settings</Eyebrow>
        <h1 className={cx("font-semibold leading-none", m ? "text-5xl" : "text-6xl")}>
          Your <Accent>account</Accent>
        </h1>
        <Card className="mt-10 px-7 py-2">
          <Row label="Email" value="alex@example.com" action="Edit" />
          <Row label="Password" value="Last changed 3 months ago" action="Change password" />
          <Row label="Plan" value="Yearly · renews March 12, 2027" action="Cancel subscription" />
          <Row label="Danger zone" value="Delete this account and its data" action="Delete account" danger />
        </Card>
      </section>
    </>
  );
};

const DIALOGS = { password: ChangePassword, delete: DeleteAccount, cancel: CancelSubscription };

/** Um diálogo aberto por cima da página da conta. which: password | delete | cancel. fill = ocupa a altura da tela (fora do kit). */
const DialogStage = ({ which = "password", fill = false }) => {
  const { m } = useFrame();
  const One = DIALOGS[which] || ChangePassword;
  return (
    <div className="relative overflow-hidden" style={{ minHeight: fill ? "100vh" : m ? 760 : 780 }}>
      <AccountPage />
      <div className={cx("absolute inset-0 flex bg-background/75 backdrop-blur-sm", m ? "items-end" : "items-center justify-center p-6")}>
        <One />
      </div>
    </div>
  );
};

export default DialogStage;
