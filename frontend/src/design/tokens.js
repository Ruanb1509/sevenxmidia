/**
 * KIT DE DESIGN DO SITE — o mapa da identidade.
 *
 * Tudo aqui é o que o site em localhost:3000 (a landing, escopo .lx do index.css) usa hoje,
 * só que escrito num lugar só: cores dos dois temas, fontes, medidas e formas. Os desenhos
 * novos do kit (planos, pagamento, diálogos, painel, texto, formulário, banner de promoção,
 * carregamento) são feitos SÓ com isto; nenhuma cor ou fonte nova entra.
 *
 * Os valores de cor são os mesmos do index.css (.lx e .dark .lx). Se um mudar lá, muda aqui.
 */

// ── cores: os tokens do tema claro e do escuro (matiz saturação luminosidade, como no CSS) ──
export const LIGHT = {
  "--background": "0 0% 100%",
  "--foreground": "0 0% 4%",
  "--card": "0 0% 98%",
  "--card-foreground": "0 0% 4%",
  "--primary": "0 0% 4%",
  "--primary-foreground": "0 0% 98%",
  "--secondary": "0 0% 95%",
  "--secondary-foreground": "0 0% 4%",
  "--muted": "0 0% 95%",
  "--muted-foreground": "0 0% 40%",
  "--border": "0 0% 88%",
  "--input": "0 0% 88%",
  "--accent": "2 92% 50%",
  "--accent-foreground": "0 0% 100%",
  "--lx-fill": "0 0% 4%",
  "--lx-on-fill": "0 0% 98%",
  "--lx-n1": "2 92% 50%",
  "--lx-n2": "0 0% 4%",
  "--lx-n3": "0 0% 58%",
};
export const DARK = {
  "--background": "0 0% 2%",
  "--foreground": "0 0% 98%",
  "--card": "0 0% 5%",
  "--card-foreground": "0 0% 98%",
  "--primary": "0 0% 98%",
  "--primary-foreground": "0 0% 4%",
  "--secondary": "0 0% 9%",
  "--secondary-foreground": "0 0% 98%",
  "--muted": "0 0% 9%",
  "--muted-foreground": "0 0% 62%",
  "--border": "0 0% 15%",
  "--input": "0 0% 15%",
  "--accent": "2 100% 58%",
  "--accent-foreground": "0 0% 100%",
  "--lx-fill": "0 0% 98%",
  "--lx-on-fill": "0 0% 4%",
  "--lx-n1": "2 100% 58%",
  "--lx-n2": "0 0% 98%",
  "--lx-n3": "0 0% 44%",
};
export const THEMES = { light: LIGHT, dark: DARK };
export const other = (theme) => (theme === "dark" ? "light" : "dark");

/** "2 100% 58%" → "#FF3029" */
export const hex = (hsl) => {
  const [h, s, l] = hsl.split(" ").map((v) => parseFloat(v));
  const S = s / 100;
  const L = l / 100;
  const c = (1 - Math.abs(2 * L - 1)) * S;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = L - c / 2;
  const [r, g, b] = h < 60 ? [c, x, 0] : h < 120 ? [x, c, 0] : h < 180 ? [0, c, x] : h < 240 ? [0, x, c] : h < 300 ? [x, 0, c] : [c, 0, x];
  return `#${[r, g, b].map((v) => Math.round((v + m) * 255).toString(16).padStart(2, "0")).join("").toUpperCase()}`;
};

// para que serve cada cor (a ordem é a da tabela do kit)
export const COLOR_ROLES = [
  ["--background", "Fundo", "o fundo da página"],
  ["--foreground", "Texto", "texto, ícones e as letras do logo"],
  ["--card", "Cartão", "fundo dos cartões e das janelas"],
  ["--secondary", "Faixa", "seções alternadas, hover e trilhos das barras"],
  ["--border", "Linha", "bordas de 1 px e divisórias"],
  ["--muted-foreground", "Texto de apoio", "parágrafos, legendas e traços dos gráficos"],
  ["--accent", "Vermelho", "só nos detalhes: o ponto, a palavra em pontinhos, a série principal do gráfico"],
  ["--lx-fill", "Bloco cheio", "botão principal, cartão em destaque e a faixa rolante (inverte o tema)"],
  ["--lx-n3", "Cinza do gráfico", "a terceira série dos gráficos"],
];

// ── fontes ──
export const FONTS = [
  {
    id: "geist",
    name: "Geist",
    css: "'Geist', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    weights: "400 · 500 · 600",
    use: "Tudo que é texto e título. Os títulos (h1 a h3) vão em 600, com as letras apertadas (−0,045em) e a escala em 92%.",
    sample: "Maximize your ad revenue",
    style: { fontFamily: "'Geist', sans-serif", fontWeight: 600, letterSpacing: "-0.045em" },
  },
  {
    id: "doto",
    name: "Doto",
    css: "'Doto', monospace",
    weights: "900",
    use: "A letra de pontinhos. Só na palavra de destaque de cada título, sempre em vermelho (−0,06em), e no nome SEVENX. Uma palavra por título, nunca um parágrafo.",
    sample: "intelligent",
    style: { fontFamily: "'Doto', monospace", fontWeight: 900, letterSpacing: "-0.06em", color: "hsl(var(--accent))" },
  },
  {
    id: "mono",
    name: "Geist Mono",
    css: "'Geist Mono', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",
    weights: "400 · 500",
    use: "Rótulos pequenos, a linha acima dos títulos (com o ponto vermelho), numeração 01, 02, código e números de tabela.",
    sample: "● Ad Optimization for Publishers",
    style: { fontFamily: "'Geist Mono', monospace", fontWeight: 400, fontSize: "0.56em", lineHeight: 2.1 },
  },
];

// tamanhos de texto que o site usa (computador → celular)
export const TYPE_SCALE = [
  ["Título do topo (h1)", "Geist 600", "83 px", "46 px", "altura de linha 0,98"],
  ["Título de seção (h2)", "Geist 600", "72 px", "48 px", "altura de linha 1"],
  ["Número grande", "Geist 600", "96 px", "72 px", "letras a −0,05em"],
  ["Título de cartão (h3)", "Geist 600", "24 a 30 px", "24 px", ""],
  ["Texto de abertura", "Geist 400", "18 px", "18 px", "na cor de apoio, linha 1,625"],
  ["Texto", "Geist 400", "14 a 16 px", "14 a 16 px", ""],
  ["Linha acima do título", "Geist Mono 400", "12 px", "12 px", "com o ponto vermelho de 6 px"],
  ["Rótulo", "Geist Mono 500", "10 px", "10 px", "maiúsculas, letras a 0,1em"],
];

// ── formas e medidas ──
export const SHAPES = [
  ["Cartão", "canto de 28 px, borda de 1 px, respiro de 32 px (40 px nos grandes)"],
  ["Janela de código", "canto de 22 px"],
  ["Botão e etiqueta", "sempre pílula (canto total). Alturas: 56 px o principal, 48 px o do cartão, 36 px o pequeno"],
  ["Botão principal", "bloco cheio com um círculo no fim levando a seta; a seta gira 45° ao passar o mouse"],
  ["Menu", "pílula flutuante a 16 px do topo, fundo a 75% com desfoque"],
  ["Largura", "conteúdo até 1152 px (o topo vai até 1408 px), margem lateral de 24 px"],
  ["Seção", "112 px de respiro em cima e embaixo (144 px no computador)"],
  ["Quadradinho", "o ponto da identidade: canto de 20% do lado, vão de 14 a 22% entre eles"],
  ["Linha de gráfico", "1 px na cor de apoio, tracejada (2 4); a série em destaque em vermelho, 1,5 px"],
  ["Movimento", "entra subindo 28 px em 0,7 s (curva 0.2, 0.8, 0.2, 1); botão cresce 3% no mouse e encolhe 5% no clique"],
];

// a oferta dos exemplos (o valor e o código são os do dono; aqui só para os desenhos)
export const OFFER = { plan: "Lifetime", price: 200, off: 20, code: "SX10" };
