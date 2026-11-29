import React from "react";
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
 * VERSÃO DE SITE (?site=1): o mesmo logo adequado ao site. No menu ele tem 40 px de
 * altura e na guia 16 px; nesse tamanho os losangos e o pontilhado viram borrão e o
 * contorno fica fino demais. Então, só na versão de site:
 *   - a sombra longa fica lisa e mais curta
 *   - o preenchimento deslocado fica liso (ou em fade liso, no lugar do pontilhado)
 *   - o contorno engrossa
 * O logo inteiro (o do banner e do 500 × 500) não muda.
 */
const SITE_DRAW = [
  longShadow(SILS.hot, { c: ROSA, mode: "solid", len: 5.5 }),
  under(SILS.hot, { c: ROSA, tex: texSolid, ring: 1.15 }),
  under(SILS.pillow, { c: ROSA, tex: texSolid, ring: 0.95 }),
  under(SILS.hot, { c: ROSA, tex: texFade((w, h) => [0, 5, 0, h + 3], [[0.12, "#fff"], [1, "#000"]]), ring: 1.15 }),
  null, // a sombra em fade já encurta sozinha na versão de site
];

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

/**
 * O tema do site com estes logos: a home aprovada (preto e branco, com cor só nos
 * detalhes), com os detalhes na mesma tinta do logo, e não mais em preto e branco puro.
 */
const SITE_THEME = { "--accent": "343 86% 58%", "--accent-foreground": "0 0% 100%", "--lx-n1": "343 86% 58%" };
export const v13Source = () => ({ theme: SITE_THEME });

/** O logo da leva 13. only, fgO e cO servem para o banner (só as partes de cor, ou o logo esmaecido). */
export const Finished13 = ({ kit, size, ...rest }) => <Finish11 specs={V13} kit={kit} size={size} {...rest} />;

export default Finished13;
