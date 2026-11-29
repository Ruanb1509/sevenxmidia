import React from "react";
import { KITS } from "./kits";
import { Finish11, under, longShadow, SILS, stippleFade, texSolid, texFade } from "./LogoV11";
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

/**
 * VERSÃO DE SITE (?site=1): o logo adequado ao site, que é preto e branco.
 * No site o logo entra em PRETO E BRANCO, sem a tinta vermelho/rosa: as letras e o
 * contorno na cor do texto (branco no tema escuro, preto no claro) e a sombra ou o
 * preenchimento num cinza (a mesma cor do texto, mais fraca). Sem brilho e sem grão,
 * chapado como o resto do site.
 * E, como no menu ele tem 40 px de altura e na guia 16 px, os detalhes são simplificados:
 * a sombra longa fica lisa e mais curta, o preenchimento deslocado fica liso (ou em fade
 * liso, no lugar do pontilhado) e o contorno engrossa.
 * O logo inteiro (o do banner e do 500 × 500, em vermelho/rosa) não muda.
 */
const GREY = 0.44; // quanto da cor do texto vai na segunda tinta
const mono = (draw) => (a) => {
  const d = draw(a);
  return { ...d, layers: d.layers.map((ly) => ({ fg: true, flat: true, relief: "none", o: ly.fg ? ly.o : GREY * (ly.o || 1), el: ly.el })) };
};
const SITE_DRAW = [
  longShadow(SILS.hot, { c: ROSA, mode: "solid", len: 5.5 }),
  under(SILS.hot, { c: ROSA, tex: texSolid, ring: 1.15 }),
  under(SILS.pillow, { c: ROSA, tex: texSolid, ring: 0.95 }),
  under(SILS.hot, { c: ROSA, tex: texFade((w, h) => [0, 5, 0, h + 3], [[0.12, "#fff"], [1, "#000"]]), ring: 1.15 }),
  longShadow(SILS.linksArcs, { c: ROSA, mode: "soft", len: 8 }),
].map(mono);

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
].map((s, i) => ({ cfg: "P", ...s, draw: (a) => (a.site && SITE_DRAW[i] ? SITE_DRAW[i](a) : s.draw(a)) }));

/** Itens da leva 13. */
export const V13_ITEMS = V13.map((_, i) => ({ id: i + 1 }));

/** Com estes logos o site fica como é: preto e branco, sem cor nenhuma (o tema do kit 7). */
export const v13Source = () => KITS[6];

/** O logo da leva 13. only, fgO e cO servem para o banner (só as partes de cor, ou o logo esmaecido). */
export const Finished13 = ({ kit, size, ...rest }) => <Finish11 specs={V13} kit={kit} size={size} {...rest} />;

export default Finished13;
