import React from "react";
import { KITS } from "./kits";
import { Finish11, under, longShadow, SILS, stippleFade } from "./LogoV11";
import { V12 } from "./LogoV12";

/**
 * Leva 13 do catálogo: as cinco versões que o dono selecionou no mediakit,
 * com a COR PADRONIZADA no vermelho/rosa (o mesmo degradê das versões finais).
 * Nenhum desenho muda: as três que já eram rosa ficam iguais e as outras
 * duas (uma ia até o roxo, a outra era azul) passam para a mesma tinta.
 *
 * was = de qual versão do mediakit ela vem, como [leva, número].
 */
export const ROSA = ["#FF7F98", "#F0386B", "#B5174E"];

export const V13_CONFIGS = [["P", "As selecionadas no mediakit, com a cor padronizada no vermelho/rosa"]];

const same = (i, was) => ({ was, name: V12[i].name.replace(" · versão final", ""), idea: "Já estava no vermelho/rosa: é a versão final, sem mudança.", draw: V12[i].draw });

export const V13 = [
  same(0, [12, 1]),
  same(3, [12, 4]),
  same(4, [12, 5]),
  {
    was: [11, 12],
    name: "Por baixo · S + X almofada, pontilhado",
    idea: "O degradê ia do rosa até o roxo; agora fica todo no vermelho/rosa. O desenho é o mesmo.",
    draw: under(SILS.hot, { c: ROSA, tex: stippleFade((w, h) => [0, 3, 0, h + 1], [[0.1, "#fff"], [1, "#000"]]) }),
  },
  {
    was: [11, 30],
    name: "Elos e arcos com sombra em fade",
    idea: "A sombra era azul; agora é vermelho/rosa. O desenho é o mesmo.",
    draw: longShadow(SILS.linksArcs, { c: ROSA, mode: "soft", len: 10 }),
  },
].map((s) => ({ cfg: "P", src: 7, ...s }));

/** Itens da leva 13. */
export const V13_ITEMS = V13.map((_, i) => ({ id: i + 1 }));

/** Kit de origem (paleta da home: o site preto e branco). */
export const v13Source = (kit) => KITS[V13[kit.id - 1].src - 1];

/** O logo da leva 13. only, fgO e cO servem para o banner (só as partes de cor, ou o logo esmaecido). */
export const Finished13 = ({ kit, size, ...rest }) => <Finish11 specs={V13} kit={kit} size={size} {...rest} />;

export default Finished13;
