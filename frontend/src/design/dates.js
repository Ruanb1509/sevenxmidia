/**
 * As datas americanas das promoções e a instrução de design de cada uma.
 *
 * A promoção é sempre a mesma e SÓ do plano Lifetime (ver OFFER em tokens.js); o que muda por
 * data é a etiqueta do banner, o desenho em pontinhos e os enfeites soltos. Nenhuma data traz
 * cor nova: preto, branco e o vermelho do site.
 *
 * Cada data:
 *   id, name (como aparece no site, em inglês), pt (nome para o dono), rule (quando cai),
 *   on(ano) → o dia, window [dias antes, dias depois] = janela sugerida da promoção,
 *   badge (texto da etiqueta), art [esquerda, direita] (nomes em pixels.jsx), scatter (enfeites),
 *   black = a faixa fica preta nos dois temas, neutral = data de respeito (sem tema),
 *   how = instrução de design: desenho, vermelho, tom, evitar.
 */
const nth = (y, month, weekday, n) => {
  const first = new Date(y, month, 1);
  return new Date(y, month, 1 + ((weekday - first.getDay() + 7) % 7) + (n - 1) * 7);
};
const last = (y, month, weekday) => {
  const end = new Date(y, month + 1, 0);
  return new Date(y, month, end.getDate() - ((end.getDay() - weekday + 7) % 7));
};
const easter = (y) => {
  const a = y % 19;
  const b = Math.floor(y / 100);
  const c = y % 100;
  const h = (19 * a + b - Math.floor(b / 4) - Math.floor((b - Math.floor((b + 8) / 25) + 1) / 3) + 15) % 30;
  const l = (32 + 2 * (b % 4) + 2 * Math.floor(c / 4) - h - (c % 4)) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  return new Date(y, Math.floor((h + l - 7 * m + 114) / 31) - 1, ((h + l - 7 * m + 114) % 31) + 1);
};
const plus = (d, days) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + days);
const thanksgiving = (y) => nth(y, 10, 4, 4);

export const DATES = [
  {
    id: "new-year",
    name: "New Year",
    pt: "Ano-Novo",
    rule: "1º de janeiro",
    on: (y) => new Date(y, 0, 1),
    window: [6, 1],
    badge: "New Year Sale",
    art: ["firework", "firework"],
    scatter: ["mdot", "mred", "mspark"],
    how: {
      desenho: "Fogos em pontinhos: linhas que saem do centro, e confete de quadradinhos soltos.",
      vermelho: "No miolo e nas diagonais dos fogos; metade do confete.",
      tom: "Começo, virada. Etiqueta: NEW YEAR SALE.",
      evitar: "Dourado, taça de champanhe colorida, o número do ano em cor.",
    },
  },
  {
    id: "mlk",
    name: "Martin Luther King Jr. Day",
    pt: "Dia de Martin Luther King",
    rule: "terceira segunda-feira de janeiro",
    on: (y) => nth(y, 0, 1, 3),
    window: [0, 0],
    neutral: true,
    how: {
      desenho: "Nenhum. É data de respeito, não de festa.",
      vermelho: "Só o de sempre.",
      tom: "Não fazer promoção com o nome da data. Se já houver uma no ar, entra o banner padrão.",
      evitar: "A palavra SALE junto do nome, retrato, frase dele em anúncio.",
    },
  },
  {
    id: "valentines",
    name: "Valentine's Day",
    pt: "Dia dos Namorados americano",
    rule: "14 de fevereiro",
    on: (y) => new Date(y, 1, 14),
    window: [7, 0],
    badge: "Valentine's Offer",
    art: ["heart", "heart"],
    scatter: ["mheart", "mred"],
    how: {
      desenho: "O coração em pontinhos, grande nas pontas e miúdo espalhado.",
      vermelho: "O coração inteiro: aqui o vermelho do site já é a cor da data.",
      tom: "Leve, direto. Etiqueta: VALENTINE'S OFFER.",
      evitar: "Rosa, cupido, laço; o site não ganha fundo vermelho.",
    },
  },
  {
    id: "presidents",
    name: "Presidents' Day",
    pt: "Dia dos Presidentes",
    rule: "terceira segunda-feira de fevereiro",
    on: (y) => nth(y, 1, 1, 3),
    window: [3, 0],
    badge: "Presidents' Day Sale",
    art: ["hat", "star"],
    scatter: ["mstar", "mdot"],
    how: {
      desenho: "A cartola de Lincoln e a estrela, em pontinhos.",
      vermelho: "Só a fita da cartola.",
      tom: "Feriadão de compras (sexta a segunda). Etiqueta: PRESIDENTS' DAY SALE.",
      evitar: "Azul da bandeira, rosto de presidente.",
    },
  },
  {
    id: "st-patricks",
    name: "St. Patrick's Day",
    pt: "Dia de São Patrício",
    rule: "17 de março",
    on: (y) => new Date(y, 2, 17),
    window: [3, 0],
    badge: "St. Patrick's Offer",
    art: ["clover", "clover"],
    scatter: ["mclover", "mdot"],
    how: {
      desenho: "O trevo de três folhas, em pontinhos, na cor do texto.",
      vermelho: "Só o miolo do trevo.",
      tom: "Sorte, brincadeira leve. Etiqueta: ST. PATRICK'S OFFER.",
      evitar: "Verde. A data é verde em todo lugar; aqui ela é reconhecida pelo desenho.",
    },
  },
  {
    id: "easter",
    name: "Easter",
    pt: "Páscoa",
    rule: "domingo de Páscoa (muda todo ano)",
    on: easter,
    window: [7, 0],
    badge: "Easter Offer",
    art: ["egg", "bunny"],
    scatter: ["megg", "mdot"],
    how: {
      desenho: "O ovo com faixas e a cabeça do coelho, em pontinhos.",
      vermelho: "As faixas do ovo e o nariz do coelho.",
      tom: "Família, leve. Etiqueta: EASTER OFFER.",
      evitar: "Tons pastel, símbolo religioso.",
    },
  },
  {
    id: "mothers",
    name: "Mother's Day",
    pt: "Dia das Mães",
    rule: "segundo domingo de maio",
    on: (y) => nth(y, 4, 0, 2),
    window: [7, 0],
    badge: "Mother's Day Offer",
    art: ["tulip", "heart"],
    scatter: ["mheart", "mdot"],
    how: {
      desenho: "A tulipa e o coração, em pontinhos.",
      vermelho: "A flor e o coração; haste e folhas na cor do texto.",
      tom: "Carinho, sem exagero. Etiqueta: MOTHER'S DAY OFFER.",
      evitar: "Rosa, foto, texto meloso.",
    },
  },
  {
    id: "memorial",
    name: "Memorial Day",
    pt: "Memorial Day",
    rule: "última segunda-feira de maio",
    on: (y) => last(y, 4, 1),
    window: [3, 0],
    badge: "Memorial Day Sale",
    art: ["flag", "star"],
    scatter: ["mstar"],
    how: {
      desenho: "A bandeira (estrelas em pontinhos, listras) e a estrela.",
      vermelho: "Só as listras da bandeira.",
      tom: "Sóbrio: é homenagem aos mortos em serviço. Etiqueta: MEMORIAL DAY SALE, sem “happy”.",
      evitar: "Fogos, confete, tom de festa, azul.",
    },
  },
  {
    id: "fathers",
    name: "Father's Day",
    pt: "Dia dos Pais americano",
    rule: "terceiro domingo de junho",
    on: (y) => nth(y, 5, 0, 3),
    window: [7, 0],
    badge: "Father's Day Offer",
    art: ["tie", "tie"],
    scatter: ["mdot"],
    how: {
      desenho: "A gravata, em pontinhos.",
      vermelho: "As listras da gravata.",
      tom: "Direto. Etiqueta: FATHER'S DAY OFFER.",
      evitar: "Azul, bigode de piada.",
    },
  },
  {
    id: "juneteenth",
    name: "Juneteenth",
    pt: "Juneteenth",
    rule: "19 de junho",
    on: (y) => new Date(y, 5, 19),
    window: [0, 0],
    neutral: true,
    how: {
      desenho: "Nenhum. É data de respeito (o fim da escravidão nos EUA).",
      vermelho: "Só o de sempre.",
      tom: "Não fazer promoção com o nome da data. Se já houver uma no ar, entra o banner padrão.",
      evitar: "SALE junto do nome; marcas que fizeram isso foram criticadas.",
    },
  },
  {
    id: "independence",
    name: "4th of July",
    pt: "Independência dos EUA",
    rule: "4 de julho",
    on: (y) => new Date(y, 6, 4),
    window: [3, 0],
    badge: "4th of July Sale",
    art: ["flag", "firework"],
    scatter: ["mstar", "mred", "mdot"],
    how: {
      desenho: "A bandeira e os fogos, em pontinhos; estrelinhas soltas.",
      vermelho: "As listras da bandeira e as diagonais dos fogos.",
      tom: "A data mais festiva do ano. Etiqueta: 4TH OF JULY SALE.",
      evitar: "Azul. O vermelho e o branco do site já são duas das três cores; a terceira fica de fora.",
    },
  },
  {
    id: "labor",
    name: "Labor Day",
    pt: "Dia do Trabalho americano",
    rule: "primeira segunda-feira de setembro",
    on: (y) => nth(y, 8, 1, 1),
    window: [3, 0],
    badge: "Labor Day Sale",
    art: ["gear", "hammer"],
    scatter: ["mdot"],
    how: {
      desenho: "A engrenagem e o martelo, em pontinhos.",
      vermelho: "O miolo da engrenagem e o cabo do martelo.",
      tom: "Fim do verão, feriadão de compras. Etiqueta: LABOR DAY SALE.",
      evitar: "Capacete amarelo, cores de obra.",
    },
  },
  {
    id: "columbus",
    name: "Columbus Day / Indigenous Peoples' Day",
    pt: "Columbus Day / Dia dos Povos Indígenas",
    rule: "segunda segunda-feira de outubro",
    on: (y) => nth(y, 9, 1, 2),
    window: [0, 0],
    neutral: true,
    how: {
      desenho: "Nenhum. A data divide opiniões e tem dois nomes.",
      vermelho: "Só o de sempre.",
      tom: "Se quiser promoção no feriadão, banner padrão, sem nome de data.",
      evitar: "Caravela, qualquer um dos dois nomes na etiqueta.",
    },
  },
  {
    id: "halloween",
    name: "Halloween",
    pt: "Halloween",
    rule: "31 de outubro",
    on: (y) => new Date(y, 9, 31),
    window: [6, 0],
    badge: "Halloween Offer",
    art: ["pumpkin", "bat"],
    scatter: ["mbat", "mdot"],
    how: {
      desenho: "A abóbora com cara e o morcego, em pontinhos.",
      vermelho: "Os olhos e a boca da abóbora, acesos.",
      tom: "Brincadeira. Etiqueta: HALLOWEEN OFFER.",
      evitar: "Laranja e roxo; sangue, susto.",
    },
  },
  {
    id: "veterans",
    name: "Veterans Day",
    pt: "Dia dos Veteranos",
    rule: "11 de novembro",
    on: (y) => new Date(y, 10, 11),
    window: [2, 0],
    badge: "Veterans Day Sale",
    art: ["medal", "flag"],
    scatter: ["mstar"],
    how: {
      desenho: "A medalha e a bandeira, em pontinhos.",
      vermelho: "A fita da medalha e as listras.",
      tom: "Sóbrio, de agradecimento. Etiqueta: VETERANS DAY SALE.",
      evitar: "Arma, tanque, confete, azul.",
    },
  },
  {
    id: "thanksgiving",
    name: "Thanksgiving",
    pt: "Ação de Graças",
    rule: "quarta quinta-feira de novembro",
    on: thanksgiving,
    window: [3, 0],
    badge: "Thanksgiving Offer",
    art: ["turkey", "gourd"],
    scatter: ["mleaf", "mdot"],
    how: {
      desenho: "O peru (a cauda em pontinhos abertos), a abóbora sem cara e folhas soltas.",
      vermelho: "O bico e o papo do peru, o cabinho das folhas.",
      tom: "Gratidão, colheita. Etiqueta: THANKSGIVING OFFER.",
      evitar: "Laranja, marrom e o fundo bege do banner de referência.",
    },
  },
  {
    id: "black-friday",
    name: "Black Friday",
    pt: "Black Friday",
    rule: "sexta-feira depois do Thanksgiving",
    on: (y) => plus(thanksgiving(y), 1),
    window: [0, 2],
    badge: "Black Friday",
    art: ["tag", "percent"],
    scatter: ["mdot", "mred"],
    black: true,
    how: {
      desenho: "A etiqueta de preço e o sinal de porcentagem, em pontinhos.",
      vermelho: "O furo da etiqueta e os dois pontos da porcentagem.",
      tom: "A única data em que a faixa fica PRETA nos dois temas. Etiqueta: BLACK FRIDAY.",
      evitar: "Amarelo de liquidação, letras gritando, várias ofertas ao mesmo tempo.",
    },
  },
  {
    id: "cyber-monday",
    name: "Cyber Monday",
    pt: "Cyber Monday",
    rule: "segunda-feira depois do Thanksgiving",
    on: (y) => plus(thanksgiving(y), 4),
    window: [0, 1],
    badge: "Cyber Monday",
    art: ["cursor", "caret"],
    scatter: ["mdot", "mred"],
    how: {
      desenho: "A seta do mouse e o cursor de texto do site (o bloco vermelho que pisca).",
      vermelho: "O cursor de texto.",
      tom: "É a data mais “de internet”: a que mais combina com o site. Etiqueta: CYBER MONDAY.",
      evitar: "Neon, azul elétrico, efeito de falha.",
    },
  },
  {
    id: "christmas",
    name: "Christmas",
    pt: "Natal",
    rule: "25 de dezembro",
    on: (y) => new Date(y, 11, 25),
    window: [10, 0],
    badge: "Holiday Offer",
    art: ["tree", "gift"],
    scatter: ["msnow", "mdot"],
    how: {
      desenho: "A árvore e o presente, em pontinhos; neve em quadradinhos soltos.",
      vermelho: "As bolas e a estrela da árvore, a fita do presente.",
      tom: "Fim de ano. Etiqueta: HOLIDAY OFFER (nos EUA cobre Natal e as outras festas de dezembro).",
      evitar: "Verde, dourado, Papai Noel.",
    },
  },
];

export const BY_ID = Object.fromEntries(DATES.map((d) => [d.id, d]));
export const THEMED = DATES.filter((d) => !d.neutral);

/** A próxima vez que a data cai (hoje conta), com a janela sugerida da promoção. */
export const nextOf = (d, from = new Date()) => {
  const today = new Date(from.getFullYear(), from.getMonth(), from.getDate());
  let day = d.on(today.getFullYear());
  if (plus(day, d.window[1]) < today) day = d.on(today.getFullYear() + 1);
  return { day, start: plus(day, -d.window[0]), end: plus(day, d.window[1]) };
};

// as regras que valem para todas as datas
export const RULES = [
  ["Nenhuma cor nova", "Preto, branco, o cinza do texto de apoio e o vermelho do site. A data entra pelo desenho, nunca pela cor: Natal sem verde, 4 de Julho sem azul, Halloween sem laranja."],
  ["Tudo em pontinhos", "Todo desenho de data é feito com os quadradinhos da letra do site, numa grade de até 14 × 14 casas. Nada de ilustração, foto, emoji ou ícone de linha."],
  ["O vermelho continua sendo detalhe", "No máximo um terço do desenho (o coração e a tulipa são a exceção: o vermelho é o próprio desenho). O fundo do site nunca fica vermelho."],
  ["Só o Lifetime", "O banner fala Lifetime, o botão leva ao cartão Lifetime e só esse cartão muda nos planos. Monthly e Yearly ficam como são."],
  ["A estrutura não muda", "Etiqueta · oferta · código · contagem · botão, sempre nessa ordem. De uma data para outra muda a etiqueta, o desenho e os enfeites; o valor e o código são os seus."],
  ["A faixa inverte o tema", "Branca no site escuro, preta no site claro, como a faixa rolante da home. Na Black Friday é preta nos dois. O resto da página não muda nada."],
  ["No celular", "Duas linhas: oferta e código em cima, contagem e botão embaixo. O desenho da data fica só à esquerda, pequeno, e os enfeites soltos somem."],
  ["Datas de respeito", "Martin Luther King Jr. Day, Juneteenth e Columbus / Indigenous Peoples' Day não ganham desenho nem “sale” no nome. Se houver promoção no ar, é o banner padrão."],
];
