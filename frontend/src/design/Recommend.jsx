import React from "react";
import { useFrame } from "./frame";
import { Accent, Area, Box, Btn, Card, Eyebrow, Field, Foot, Input, Mono, Nav, Select, cx } from "./ui";
import { Pixels } from "./pixels";

/**
 * RECOMMEND: o formulário do assinante.
 * À esquerda o título e o que acontece depois de enviar (numerado, como os passos da landing);
 * à direita o cartão com o formulário. No celular, um embaixo do outro.
 *
 * É aqui que fica o desenho dos CAMPOS do site: rótulo mono em cima, campo em pílula de 48 px
 * (a caixa de texto longo tem canto de 22 px), borda de 1 px que escurece no foco, ajuda em
 * cinza embaixo e, no erro, a borda vermelha com o ponto vermelho e a frase.
 * Os campos são de EXEMPLO: troque pelos do formulário de verdade; o desenho é o mesmo.
 */
const NEXT = ["You tell us who they are and why SevenX fits their site.", "We write to them — mentioning you, if you allow it.", "You get an email when they join."];

/** state: form (com um campo em erro, para mostrar o desenho do erro) | sent (depois de enviar). */
const RecommendPage = ({ state = "form" }) => {
  const { m } = useFrame();
  const [left, setLeft] = React.useState(84);
  const form = (
    <Card className={m ? "p-6" : "p-8"}>
      <div className="mb-6 flex items-center justify-between">
        <Mono>Your recommendation</Mono>
        <span className="font-mono text-[10px] text-muted-foreground">* required</span>
      </div>
      <div className="space-y-5">
        <div className={cx("grid gap-5", !m && "grid-cols-2")}>
          <Field label="Their name *">
            <Input defaultValue="Jordan Lee" />
          </Field>
          <Field label="Their email *">
            <Input type="email" defaultValue="jordan@example.com" />
          </Field>
        </div>
        <Field label="Their website *" error="Enter a full address, like https://example.com">
          <Input defaultValue="example" invalid />
        </Field>
        <Field label="Monthly pageviews" help="A rough number is fine.">
          <Select defaultValue="100k">
            <option value="10k">Up to 10,000</option>
            <option value="100k">10,000 – 100,000</option>
            <option value="1m">100,000 – 1 million</option>
            <option value="more">More than 1 million</option>
          </Select>
        </Field>
        <Field label="Why is SevenX a good fit for them?" side={`${left} left`}>
          <Area defaultValue="Their audience is spread over many countries and they run a single ad network today." onChange={(e) => setLeft(Math.max(0, 500 - e.target.value.length))} />
        </Field>
        <Box defaultChecked>They know I'm sharing their contact, and you can mention my name.</Box>
      </div>
      <div className={cx("mt-8 flex gap-3", m ? "flex-col" : "items-center justify-between")}>
        <Btn size="lg" kind="fill" full={m}>
          Send recommendation
        </Btn>
        <span className="font-mono text-xs text-muted-foreground">We reply within 2 business days.</span>
      </div>
    </Card>
  );
  const sent = (
    <Card className={cx("flex flex-col items-center text-center", m ? "p-8" : "p-12")}>
      <Pixels art="mail" px={9} />
      <h2 className="mt-8 text-4xl font-semibold leading-tight">
        Recommendation <Accent>sent.</Accent>
      </h2>
      <p className="mt-4 max-w-sm leading-relaxed text-muted-foreground">Thank you. We'll write to Jordan and let you know when they join.</p>
      <div className={cx("mt-8 flex gap-3", m && "w-full flex-col")}>
        <Btn kind="fill" full={m}>
          Recommend someone else
        </Btn>
        <Btn kind="line" full={m}>
          Back to dashboard
        </Btn>
      </div>
    </Card>
  );
  return (
    <>
      <Nav user="Alex" links={["Dashboard", "Recommend", "Support"]} active="Recommend" />
      <section className={cx("mx-auto max-w-6xl px-6", m ? "pt-12" : "grid grid-cols-[1fr_1.15fr] items-start gap-16 pt-20")}>
        <div className={m ? "mb-10" : "sticky top-8"}>
          <Eyebrow className="mb-6">For subscribers</Eyebrow>
          <h1 className={cx("font-semibold leading-none", m ? "text-5xl" : "text-7xl")}>
            Recommend a <Accent>publisher</Accent>
          </h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-muted-foreground">Know a site that would earn more with smarter routing? Tell us who they are and we take it from there.</p>
          <ol className="mt-10 max-w-md">
            {NEXT.map((t, i) => (
              <li key={t} className="flex items-start gap-4 border-b border-border py-4 last:border-b-0">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border font-mono text-[11px]">{String(i + 1).padStart(2, "0")}</span>
                <span className="pt-1 text-sm leading-relaxed">{t}</span>
              </li>
            ))}
          </ol>
        </div>
        {state === "sent" ? sent : form}
      </section>
      <Foot />
    </>
  );
};

export default RecommendPage;
