import React from "react";
import { X } from "lucide-react";
import { Invert, useFrame } from "./frame";
import { Accent, Btn, Code, Countdown, IconBtn, Live, Tag, cx } from "./ui";
import { Pixels, Scatter } from "./pixels";
import { BY_ID } from "./dates";
import { OFFER } from "./tokens";

/**
 * O BANNER DE PROMOÇÃO do site: a faixa fina no topo da página, acima do menu.
 * É o banner de referência (etiqueta · LIFETIME $20 OFF with CODE · contagem · Get Lifetime · fechar)
 * refeito na identidade: a faixa inverte o tema da página (como a faixa rolante da home), a oferta
 * vai na letra de pontinhos em vermelho, e no lugar das ilustrações coloridas entram os desenhos
 * em pontinhos da data (pixels.jsx), com os enfeites soltos nas pontas.
 *
 *   date  = id da data (dates.js); sem ele, o banner padrão (LIMITED OFFER, sem desenho)
 *   until = quando a promoção acaba (Date ou ms); sem ele, um tempo de exemplo
 *   A promoção é só do plano Lifetime.
 */
const PromoBanner = ({ date, until, offer = OFFER, onClose, onGo }) => {
  const { m, w } = useFrame();
  const d = date ? BY_ID[date] : null;
  const themed = d && !d.neutral ? d : null;
  const badge = themed ? themed.badge : "Limited Offer";
  const seed = themed ? themed.id.length * 31 + themed.id.charCodeAt(0) : 1;
  const [left, right] = themed ? themed.art : [];

  const offerEl = (big) => (
    <span className={cx("flex items-baseline gap-2 whitespace-nowrap font-semibold uppercase", big ? "text-[15px] tracking-wide" : "text-sm tracking-wide")}>
      {offer.plan}
      <Accent className={big ? "text-[26px] leading-none" : "text-[22px] leading-none"}>${offer.off} OFF</Accent>
    </span>
  );

  // celular: duas linhas. Em cima, a etiqueta com a contagem e a oferta; embaixo, o código e o botão.
  if (m)
    return (
      <Invert force={themed && themed.black ? "dark" : undefined} className="relative overflow-hidden border-b border-border">
        <div className="relative flex flex-col gap-2 px-4 pb-3 pt-2.5">
          <div className="flex items-center gap-2.5">
            {left && <Pixels art={left} px={2.4} />}
            <div className="min-w-0 flex-1">
              <p className="mb-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 font-mono text-[9px] font-medium uppercase tracking-widest text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                  {badge}
                </span>
                <Countdown until={until} plain className="text-[10px] tracking-normal text-foreground" />
              </p>
              {offerEl(true)}
            </div>
            <IconBtn label="Close" onClick={onClose} className="-mr-2 self-start">
              <X className="h-4 w-4" />
            </IconBtn>
          </div>
          <div className="flex items-center justify-between gap-2">
            <Code code={offer.code} />
            <Btn size="sm" kind="fill" arrow onClick={onGo}>
              Get {offer.plan}
            </Btn>
          </div>
        </div>
      </Invert>
    );

  return (
    <Invert force={themed && themed.black ? "dark" : undefined} className="relative overflow-hidden border-b border-border">
      {themed && <Scatter glyphs={themed.scatter} seed={seed} w={w} h={52} count={w > 1100 ? 18 : 10} />}
      <div className="relative flex h-[52px] items-center justify-center gap-4 px-14">
        {left && <Pixels art={left} px={3} className="absolute left-5 top-1/2 -translate-y-1/2" />}
        <Tag kind="red">{badge}</Tag>
        <span className="h-4 w-px bg-border" />
        <span className="flex items-baseline gap-2">
          {offerEl(false)}
          <span className="text-sm text-muted-foreground">with</span>
        </span>
        <Code code={offer.code} small />
        <span className="flex items-center gap-2">
          <Live />
          <Countdown until={until} small />
        </span>
        <Btn size="sm" kind="fill" arrow onClick={onGo}>
          Get {offer.plan}
        </Btn>
        {right && <Pixels art={right} px={3} className="absolute right-16 top-1/2 -translate-y-1/2" />}
        <IconBtn label="Close" onClick={onClose} className="absolute right-2 top-1/2 -translate-y-1/2">
          <X className="h-4 w-4" />
        </IconBtn>
      </div>
    </Invert>
  );
};

export default PromoBanner;
