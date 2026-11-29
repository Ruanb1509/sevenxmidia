import React from "react";
import { KITS } from "./kits";
import { V7 } from "./LogoV7";
import { V9 } from "./LogoV9";
import { V9B } from "./LogoV9b";
import { V10 } from "./LogoV10";
import { Finish11, SELECAO } from "./LogoV11";

/**
 * Leva 12 do catálogo: a VERSÃO FINAL de cada um dos dez escolhidos (ver SELECAO).
 * É só refinamento. O desenho é exatamente o do original (cada logo chama a
 * construção original, sem mudar nenhuma forma); o que muda é:
 *
 *   - lustre: volume macio em cada peça (luz em cima-esquerda, sombra embaixo-direita)
 *   - brilho: grão mais fino e degradê mais vivo, com um começo mais claro
 *   - cor: a mesma família de cor do original, mais viva no preto e mais firme no branco
 *
 * Um para um, na mesma ordem da seleção.
 */
export const V12_CONFIGS = [["F", "Versão final de cada escolhido · o mesmo desenho, com lustre, brilho e cor refinados"]];

const SRC = { 8: V7, 9: V9, 9.5: V9B, 10: V10 };

// as mesmas famílias de cor dos originais, refinadas
const ROSA = ["#FF7F98", "#F0386B", "#B5174E"]; // o bordô → rosa da Halftone, mais vivo
const AZUL = ["#79AEFF", "#2F6BFF", "#3540D8"]; // o azul do 31
const COBALTO = ["#6F8BFF", "#4D6BFF", "#3A3FD6"]; // o cobalto dos elos (43 e 46)
const VERMELHO = ["#FF5A3C", "#E3123A"]; // o ponto vermelho
const CORAL = ["#FF9A8C", "#FF3D57", "#D01B5E"]; // o coral da rota
const PAL = [ROSA, ROSA, ROSA, ROSA, ROSA, AZUL, COBALTO, COBALTO, VERMELHO, CORAL];
// lustre de cada tinta: [cor do texto, cor]. Peças finas (contornos, elos, quadradinhos) levam o lustre leve.
const LUSTRE = [["polish", "polish"], ["polish", "polish"], ["polish", "polish"], ["mild", "polish"], ["mild", "polish"], ["mild", "polish"], ["mild", "mild"], ["mild", "mild"], ["mild", "polish"], ["mild", "polish"]];
const NOTE = [
  "A sombra em retícula passa do bordô fosco para um rosa mais vivo, e as letras e cada losango ganham volume.",
  "A sombra em retícula passa do bordô fosco para um rosa mais vivo, e as letras e cada losango ganham volume.",
  "A sombra em retícula passa do bordô fosco para um rosa mais vivo, e a ligadura e cada losango ganham volume.",
  "O contorno fica arredondado como um fio e o preenchimento deslocado ganha um rosa mais vivo.",
  "O contorno fica arredondado como um fio e o preenchimento deslocado ganha um rosa mais vivo.",
  "O azul desce até o anil no pé das letras e cada triângulo da retícula ganha volume.",
  "O cobalto fica mais firme (o original sumia no branco) e os elos e braços ganham volume.",
  "O cobalto fica mais firme (o original sumia no branco) e os elos e arcos ganham volume.",
  "Cada quadradinho ganha volume, como tecla, e o ponto vermelho fica mais limpo.",
  "O traço ganha volume de tubo e o coral desce até o magenta no ponto de chegada.",
];

/** O desenho original, sem mudar nenhuma forma, com o acabamento refinado. */
const refine = ([lev, num], c, [rf, rc]) => ({ id }) => {
  const d = SRC[lev][num - 1].draw({ id });
  const from = d.layers || [{ el: d.el, gbox: d.gbox }, d.el2 && { el: d.el2, fg: true }].filter(Boolean);
  return {
    w: d.w,
    h: d.h,
    layers: from.map((ly) => (ly.fg ? { fg: true, el: ly.el, relief: rf, grain: 0.08 } : { c, v: ly.gbox, el: ly.el, relief: rc, grain: 0.11 })),
  };
};

export const V12 = SELECAO.map((sel, i) => {
  const o = SRC[sel[0]][sel[1] - 1];
  return { cfg: "F", src: 7, from: [sel], name: `${o.name} · versão final`, idea: NOTE[i], draw: refine(sel, PAL[i], LUSTRE[i]) };
});

/** Itens da leva 12 (dez logos, um para cada escolhido). */
export const V12_ITEMS = V12.map((_, i) => ({ id: i + 1 }));

/** Kit de origem (paleta da home: o site preto e branco com o vermelho). */
export const v12Source = (kit) => KITS[V12[kit.id - 1].src - 1];

/** O logo da leva 12, com o acabamento refinado. */
export const Finished12 = ({ kit, size }) => <Finish11 specs={V12} kit={kit} size={size} />;

export default Finished12;
