import React from "react";
import { useParams } from "react-router-dom";
import { Screen, useViewport } from "./frame";
import { ART, Pixels } from "./pixels";
import PromoBanner from "./PromoBanner";
import { DATES } from "./dates";
import PlansPage from "./Plans";
import StatusPage from "./Status";
import DialogStage from "./Dialogs";
import PanelPage from "./Panel";
import WorkPanel from "./WorkPanel";
import { LegalPage, CryptoPage } from "./TextPage";
import RecommendPage from "./Recommend";
import LoadingScreen, { LoadingStates } from "./Loader";

/**
 * Rota /design/tela/:id — um desenho do kit aberto sozinho, em tela cheia, no tamanho real
 * da janela (é daqui que saem os prints). ?theme=light|dark escolhe o tema; ?data=<id> a data.
 */
const Q = new URLSearchParams(window.location.search);
export const THEME = Q.get("theme") === "light" ? "light" : "dark";
export const DATA = Q.get("data") || "";
// ?w=390 desenha na largura pedida (o celular), qualquer que seja a janela
const FORCED = Number(Q.get("w")) || 0;

// folha de conferência dos desenhos em pontinhos (página de trabalho)
const Motivos = () => (
  <div className="flex flex-wrap gap-6 p-6">
    {Object.keys(ART).map((k) => (
      <div key={k} className="flex flex-col items-center gap-2">
        <div className="flex items-end gap-3">
          <Pixels art={k} px={8} />
          <Pixels art={k} px={3} />
        </div>
        <span className="font-mono text-[10px] text-muted-foreground">{k}</span>
      </div>
    ))}
  </div>
);

// todos os banners, um embaixo do outro (conferência)
const Banners = () => (
  <div className="flex flex-col gap-3 py-3">
    <PromoBanner />
    {DATES.map((d) => (
      <PromoBanner key={d.id} date={d.id} />
    ))}
  </div>
);

const TELAS = {
  motivos: Motivos,
  banners: Banners,
  plans: () => <PlansPage date={DATA || undefined} />,
  "plans-sem-promo": () => <PlansPage promo={false} />,
  "pagamento-ok": () => <StatusPage state="ok" />,
  "pagamento-cancelado": () => <StatusPage state="cancel" />,
  "dialogo-senha": () => <DialogStage which="password" fill />,
  "dialogo-apagar": () => <DialogStage which="delete" fill />,
  "dialogo-cancelar": () => <DialogStage which="cancel" fill />,
  painel: () => <PanelPage initial={DATA || "revenue"} />,
  trabalho: WorkPanel,
  texto: () => <LegalPage doc={DATA || "terms"} />,
  cripto: CryptoPage,
  recommend: () => <RecommendPage state="form" />,
  "recommend-enviado": () => <RecommendPage state="sent" />,
  carregando: () => <LoadingScreen />,
  "carregando-estados": LoadingStates,
};

const Tela = () => {
  const { id } = useParams();
  const vw = useViewport();
  const One = TELAS[id];
  return (
    <div style={FORCED ? { width: FORCED } : undefined}>
      <Screen theme={THEME} w={FORCED || vw} className="min-h-screen">
        {One ? <One /> : <p className="p-10 font-mono text-sm">Tela não encontrada: {id}</p>}
      </Screen>
    </div>
  );
};

export default Tela;
