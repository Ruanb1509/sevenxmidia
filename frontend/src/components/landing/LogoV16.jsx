import React from "react";
import { H, W, n } from "./LogoV5";
import { Finish11 } from "./LogoV11";
import { letters, lettersInside, shadowCells, XC, HR } from "./LogoV15";

/**
 * Leva 16 do catálogo: O LOGO.
 * É a versão que o dono colocou no pódio (a selecionada 1: S pesado + X almofada com
 * sombra longa), com os PONTINHOS DA FONTE DO SITE EM VERMELHO: a sombra longa deixa
 * de ser em losangos cinza e passa a ser feita com os quadradinhos da fonte (Doto),
 * no vermelho que o site usa nos detalhes. As letras continuam em preto e branco
 * (a cor do texto). É um logo só; é o que o site usa (ver SITE_LOGO em kits.jsx).
 *
 * A versão de site (?site=1) é a mesma coisa para tamanho pequeno: chapada, com
 * quadradinhos maiores e em menor número, para continuarem aparecendo a 40 px.
 */
export const V16_CONFIGS = [["V", "O logo: a versão do pódio com os pontinhos da fonte do site em vermelho"]];

// o vermelho dos detalhes do site (hsl 2 100% 58% no tema escuro, 2 92% 50% no claro)
export const RED = ["#FF4A3C", "#F21F14"];

const RIGHT = XC + HR;
const inside = lettersInside(false);
const dots = (cells, side) =>
  cells.map(([x, y, f]) => {
    const s = side * f;
    return <rect key={`${x}_${y}`} x={n(x - s / 2)} y={n(y - s / 2)} width={n(s)} height={n(s)} rx={n(s * 0.19)} fill={W} />;
  });
const boxOf = (cells, side) => [Math.max(RIGHT, ...cells.map(([x, , f]) => x + (side * f) / 2)) + 0.1, Math.max(H, ...cells.map(([, y, f]) => y + (side * f) / 2)) + 0.1];

// o logo inteiro: grade fina (passo 2), como a da fonte em tamanho grande
const SIDE = 1.56;
const CELLS = shadowCells(inside, RIGHT);
const [BW, BH] = boxOf(CELLS, SIDE);
// a versão de site: grade mais grossa (passo 3,2), duas fileiras de quadradinhos
const SIDE_S = 2.45;
const CELLS_S = shadowCells(inside, RIGHT, { pitch: 3.2, long: 6.4, gap: 1.6, full: 3.4, min: 0.62 });
const [SW_, SH_] = boxOf(CELLS_S, SIDE_S);

export const V16 = [
  {
    cfg: "V",
    name: "SX com os pontinhos da fonte em vermelho",
    idea: "A versão do pódio: as letras em preto e branco e, no lugar da sombra em losangos, os quadradinhos da fonte do site em vermelho, que encolhem até sumir.",
    draw: (a) =>
      a.site
        ? {
            w: SW_,
            h: SH_,
            layers: [
              { c: RED, v: [0, 0, SW_, SH_], flat: true, relief: "none", el: dots(CELLS_S, SIDE_S) },
              { fg: true, flat: true, relief: "none", el: letters(false) },
            ],
          }
        : {
            w: BW,
            h: BH,
            layers: [
              { c: RED, v: [0, 0, BW, BH], relief: "mild", grain: 0.08, el: dots(CELLS, SIDE) },
              { fg: true, relief: "polish", grain: 0.08, el: letters(false) },
            ],
          },
  },
];

/** Itens da leva 16 (um logo só). */
export const V16_ITEMS = V16.map((_, i) => ({ id: i + 1 }));

/** Com este logo o site fica no visual padrão aprovado: preto e branco, com o vermelho só nos detalhes. */
export const v16Source = () => ({ theme: {} });

/** O logo. only e cO servem para o banner (só os pontinhos, gigantes, no fundo). */
export const Finished16 = ({ kit, size, ...rest }) => <Finish11 specs={V16} kit={kit} size={size} {...rest} />;

export default Finished16;
