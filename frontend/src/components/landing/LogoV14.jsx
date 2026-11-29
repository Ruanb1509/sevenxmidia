import React from "react";
import { KITS } from "./kits";
import { Finish11 } from "./LogoV11";
import { V13 } from "./LogoV13";

/**
 * Leva 14 do catálogo: as cinco selecionadas, padronizadas em PRETO E BRANCO.
 * É o padrão do dono para tudo: logo, banner e site. Nenhum desenho muda em
 * relação à leva 13 (que fica guardada em vermelho/rosa): a tinta de cor vira
 * um cinza, que é a própria cor do texto mais fraca. Assim ela acompanha o fundo:
 * letras e contorno em branco com cinza no fundo preto, em preto com cinza no branco.
 *
 * O logo inteiro (banner e logo 500 × 500) mantém o acabamento e a textura (losangos,
 * pontilhado, fade). A versão de site (?site=1) é a chapada e simplificada da leva 13.
 */
export const V14_CONFIGS = [["B", "As selecionadas, padronizadas em preto e branco"]];

const TONE = 0.5; // quanto da cor do texto vai na segunda tinta (o cinza)

// tone = marca a segunda tinta (o que era cor), para o banner poder usá-la sozinha
const pb = (d) => ({ ...d, layers: d.layers.map((ly) => (ly.fg ? ly : { ...ly, c: undefined, v: undefined, fg: true, tone: true, o: TONE * (ly.o || 1) })) });

export const V14 = V13.map((s, i) => ({
  cfg: "B",
  was: [13, i + 1],
  name: s.name,
  idea: "O mesmo desenho em preto e branco: letras e contorno na cor do texto, sombra ou preenchimento em cinza.",
  draw: (a) => (a.site ? s.draw(a) : pb(s.draw({ ...a, site: false }))),
}));

/** Itens da leva 14. */
export const V14_ITEMS = V14.map((_, i) => ({ id: i + 1 }));

/** Com estes logos o site fica como é: preto e branco, sem cor nenhuma (o tema do kit 7). */
export const v14Source = () => KITS[6];

/** O logo da leva 14. only e cO servem para o banner (só a segunda tinta, gigante, no fundo). */
export const Finished14 = ({ kit, size, ...rest }) => <Finish11 specs={V14} kit={kit} size={size} {...rest} />;

export default Finished14;
