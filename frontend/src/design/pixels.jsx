import React from "react";

/**
 * Os desenhos em pontinhos: tudo que o kit ilustra (os motivos das datas, o certo e o X do
 * pagamento, os enfeites soltos) é feito com os mesmos quadradinhos da letra do site.
 * Cada desenho é uma grade de texto:  # = tinta (a cor do texto)   r = vermelho
 *                                     o = tinta fraca              . = vazio
 * Não existe terceira cor: a data entra pelo desenho, nunca por uma cor nova.
 */
export const ART = {
  // ── datas ──
  heart: ["..rr...rr..", ".rrrr.rrrr.", "rrrrrrrrrrr", "rrrrrrrrrrr", "rrrrrrrrrrr", ".rrrrrrrrr.", "..rrrrrrr..", "...rrrrr...", "....rrr....", ".....r....."],
  firework: [
    "......#......",
    "......#......",
    "..r.......r..",
    "...r..#..r...",
    "....r...r....",
    ".............",
    "##.#..r..#.##",
    ".............",
    "....r...r....",
    "...r..#..r...",
    "..r.......r..",
    "......#......",
    "......#......",
  ],
  clover: ["...##.##...", "..#######..", "..#######..", ".#.#####.#.", "####.#.####", "#####r#####", "####.#.####", ".##..#..##.", ".....#.....", "....##.....", "...##......"],
  egg: ["...###...", "..#####..", "..#####..", ".rrrrrrr.", ".#######.", "#r#r#r#r#", "#########", "rrrrrrrrr", "#########", ".#######.", "..#####.."],
  bunny: [".##...##.", ".##...##.", ".##...##.", ".##...##.", ".#######.", "#########", "##.###.##", "#########", "####r####", ".#######.", "..#####.."],
  tulip: [".r.....r.", ".rr.r.rr.", ".rrrrrrr.", ".rrrrrrr.", ".rrrrrrr.", "..rrrrr..", "...rrr...", "....#....", "#...#...#", "##..#..##", ".##.#.##.", "...###..."],
  tie: [".#####.", ".#####.", "..###..", "..###..", ".##rr#.", ".#rr##.", ".rr###.", ".###rr.", ".##rr#.", "..rr#..", "..###..", "...#..."],
  flag: ["#.#.#.rrrrrrr", ".#.#.#.......", "#.#.#.rrrrrrr", ".#.#.#.......", "#.#.#.rrrrrrr", ".............", "rrrrrrrrrrrrr", ".............", "rrrrrrrrrrrrr"],
  star: [".....#.....", "....###....", "....###....", "###########", ".#########.", "..#######..", "..#######..", ".####.####.", ".###...###.", ".#.......#."],
  hat: ["..#######..", "..#######..", "..#######..", "..#######..", "..#######..", "..rrrrrrr..", "..#######..", "###########"],
  gear: ["....###....", ".##.###.##.", ".#########.", "..###.###..", "###..r..###", "###.rrr.###", "###..r..###", "..###.###..", ".#########.", ".##.###.##.", "....###...."],
  hammer: ["#########", "#########", "#########", "...###...", "...###...", "...###...", "...###...", "...###...", "...rrr...", "...rrr...", "...rrr..."],
  pumpkin: ["......##.....", ".....##......", "..####.####..", ".###########.", "###r#####r###", "##rrr###rrr##", "#############", "##r.r.r.r.r##", "###rrrrrrr###", ".###########.", "..#########.."],
  gourd: ["......##.....", ".....##......", "..####.####..", ".###########.", "##.###.###.##", "##.###.###.##", "##.###.###.##", "##.###.###.##", "##.###.###.##", ".###########.", "..#########.."],
  bat: ["#...........#", "##...#.#...##", "###.#####.###", "#############", ".###########.", "..##.###.##..", "......#......"],
  medal: ["rr.......rr", ".rr.....rr.", "..rr...rr..", "...rr.rr...", "....###....", "..#######..", ".####.####.", ".###...###.", ".####.####.", "..#######..", "....###...."],
  turkey: [
    "...####.......",
    "..#.#.##..##..",
    ".#.#.#.##.###r",
    "#.#.#.#.#.##rr",
    ".#.#.#.##.##r.",
    "#.#.#.#.####..",
    ".#.#.########.",
    "#.#.#########.",
    ".#.##########.",
    "..##########..",
    "....#....#....",
    "...##...##....",
  ],
  leaf: ["....#....", "...###...", ".#.###.#.", ".#######.", "#########", ".#######.", "..#####..", "....r....", "....r...."],
  tag: [".....######", "....#######", "...########", "..###r#####", ".###rrr####", "####.r.####", ".##########", "..#########", "...########", "....#######", ".....######"],
  percent: ["rr.....##", "rr....##.", ".....##..", "....##...", "...##....", "..##.....", ".##....rr", "##.....rr"],
  cursor: ["#........", "##.......", "###......", "####.....", "#####....", "######...", "#######..", "########.", "#####....", "##.##....", "#...##...", "....##..."],
  caret: ["rrrr", "rrrr", "rrrr", "rrrr", "rrrr", "rrrr", "rrrr"],
  tree: [".....r.....", "....###....", "...#####...", "....###....", "...#####...", "..##r####..", "...#####...", "..#######..", ".####r##r#.", "..#######..", ".#########.", "###r#####r#", "....###....", "....###...."],
  gift: ["..rr...rr..", ".r..r.r..r.", "..rrrrrrr..", "###########", "#####r#####", ".####r####.", ".####r####.", ".####r####.", ".####r####.", ".#########."],
  snow: ["....#....", ".#..#..#.", "..#.#.#..", "...###...", "####r####", "...###...", "..#.#.#..", ".#..#..#.", "....#...."],

  // ── estados (pagamento, formulário) ──
  check: ["..........rr.", ".........rrr.", "........rrr..", ".......rrr...", "rr....rrr....", "rrr..rrr.....", ".rrrrrr......", "..rrrr.......", "...rr........"],
  cross: ["##.....##", "###...###", ".###.###.", "..#####..", "...###...", "..#####..", ".###.###.", "###...###", "##.....##"],
  mail: ["###########", "##.......##", "#.#.....#.#", "#..#...#..#", "#...#r#...#", "#....r....#", "#.........#", "###########"],

  // ── enfeites soltos (bem pequenos) ──
  mheart: [".r.r.", "rrrrr", "rrrrr", ".rrr.", "..r.."],
  mspark: ["..#..", "..#..", "##.##", "..#..", "..#.."],
  mleaf: ["...##", ".####", "####.", "###..", "#...."],
  mbat: ["#.....#", "##.#.##", "#######", ".#.#.#."],
  mclover: [".#.#.", "#####", ".###.", "..#..", "..#.."],
  megg: [".#.", "###", "rrr", "###", ".#."],
  mstar: ["..#..", "#####", ".###.", ".#.#."],
  msnow: ["..#..", "#.#.#", ".###.", "#.#.#", "..#.."],
  mdot: ["#"],
  mred: ["r"],
};

/** Um desenho em pontinhos. px = lado de cada casa da grade, em pixels. */
export const Pixels = ({ art, px = 3, gap = 0.22, className = "", style, opacity = 1 }) => {
  const rows = typeof art === "string" ? ART[art] : art;
  const w = Math.max(...rows.map((r) => r.length));
  const h = rows.length;
  const s = 1 - gap;
  return (
    <svg width={w * px} height={h * px} viewBox={`0 0 ${w} ${h}`} className={className} style={{ display: "block", flexShrink: 0, opacity, ...style }} aria-hidden="true">
      {rows.flatMap((row, y) =>
        [...row].map((c, x) =>
          c === "." || c === " " ? null : (
            <rect key={`${x}_${y}`} x={x + gap / 2} y={y + gap / 2} width={s} height={s} rx={s * 0.2} fill={c === "r" ? "hsl(var(--accent))" : "currentColor"} opacity={c === "o" ? 0.4 : 1} />
          )
        )
      )}
    </svg>
  );
};

// gerador de números com semente: o enfeite sai sempre igual para a mesma data
const rng = (seed) => {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

/**
 * Enfeites soltos espalhados numa faixa (as folhas, a neve, o confete), em pontinhos.
 * Ficam mais densos nas pontas e somem perto do meio, onde está o texto.
 * glyphs = nomes dos desenhos pequenos; clear = [início, fim] (0 a 1) da zona sem enfeite;
 * keep = [esquerda, direita] em pixels reservados nas pontas (o desenho da data e o botão de fechar).
 */
export const Scatter = ({ glyphs = ["mdot"], seed = 1, count = 18, w = 1280, h = 56, clear = [0.2, 0.8], keep = [76, 124], px = 2.4, className = "" }) => {
  const items = React.useMemo(() => {
    const r = rng(seed * 7919 + 13);
    const out = [];
    const span = [clear[0] * w - keep[0], (1 - clear[1]) * w - keep[1]];
    for (let i = 0; i < count; i += 1) {
      const side = i % 2;
      const t = r() ** 1.4; // mais perto da ponta
      const x = side === 0 ? keep[0] + t * span[0] : w - keep[1] - t * span[1];
      const g = glyphs[Math.floor(r() * glyphs.length)];
      const big = ART[g].length > 1;
      const k = big ? 0.85 + r() * 0.4 : 1 + r() * 1.2;
      const gh = ART[g].length * px * k;
      out.push({ g, x, y: gh / 2 + 3 + r() * Math.max(1, h - gh - 6), o: 0.3 + r() * 0.45, k, key: i });
    }
    return out;
  }, [glyphs, seed, count, w, h, clear, keep]);
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      {items.map((it) => {
        const rows = ART[it.g];
        const gw = Math.max(...rows.map((row) => row.length)) * px * it.k;
        const gh = rows.length * px * it.k;
        return <Pixels key={it.key} art={rows} px={px * it.k} opacity={it.o} style={{ position: "absolute", left: it.x - gw / 2, top: it.y - gh / 2 }} />;
      })}
    </div>
  );
};

export default Pixels;
