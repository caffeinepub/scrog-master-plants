export interface PlantData {
  name: string;
  description: string;
  vegetativeDays: number;
  floweringDays: number;
  lightHoursVeg: number;
  lightHoursFlower: number;
  tempMin: number;
  tempMax: number;
  humidityMin: number;
  humidityMax: number;
  fertilizerVeg: number;
  fertilizerFlower: number;
  tips: string[];
  difficulty: string;
}

export const ALL_PLANTS: PlantData[] = [
  {
    name: "Cannabis Sativa",
    description:
      "Planta de crescimento alto e esguio, com galhos longos e flores leves. A Sativa responde excepcionalmente bem ao SCROG pela sua tendencia de esticar durante a floracao, preenchendo a rede de forma natural.",
    vegetativeDays: 70,
    floweringDays: 80,
    lightHoursVeg: 18,
    lightHoursFlower: 12,
    tempMin: 21,
    tempMax: 30,
    humidityMin: 40,
    humidityMax: 70,
    fertilizerVeg: 9,
    fertilizerFlower: 8,
    tips: [
      "Inicie o SCROG com 18/6 e 5-7 semanas de vegetativo para galhos bem desenvolvidos",
      "Mude para 12/12 com apenas 50-60% da rede preenchida - o stretch de Sativa preenche o resto",
      "pH ideal entre 6.0 e 7.0 em solo, ou 5.5-6.5 em hidroponia",
      "Controle a umidade abaixo de 50% na floracao para evitar mofo em colas densas",
      "Faca lollipopping nos galhos inferiores no 21 dia de floracao para concentrar energia nos topos",
    ],
    difficulty: "Medium",
  },
  {
    name: "Cannabis Indica",
    description:
      "Planta compacta e robusta, ideal para espacos menores. As Indicas crescem em largura e produzem flores densas e resinosas. No SCROG, preenchem a rede rapidamente com muitos galhos curtos.",
    vegetativeDays: 50,
    floweringDays: 60,
    lightHoursVeg: 18,
    lightHoursFlower: 12,
    tempMin: 18,
    tempMax: 28,
    humidityMin: 40,
    humidityMax: 65,
    fertilizerVeg: 8,
    fertilizerFlower: 10,
    tips: [
      "Monte a rede a 20-25 cm acima do vaso - Indicas crescem menos em altura",
      "Inicie o florescimento com 70-80% da rede preenchida pois o stretch e limitado",
      "Reduza umidade para 40-50% na floracao para evitar podridao nas colas compactas",
      "Use vasos de 11-15L para 1-2 plantas por m2 com rede bem trabalhada",
      "Desfolhe levemente pois as Indicas tendem a ser mais frondosas e bloqueiam a luz",
    ],
    difficulty: "Easy",
  },
  {
    name: "Cannabis Hibrida",
    description:
      "Combinacao de caracteristicas Sativa e Indica. As hibridas oferecem o melhor dos dois mundos: boa producao com tempo de cultivo moderado. Sao as mais populares para SCROG por serem equilibradas.",
    vegetativeDays: 60,
    floweringDays: 65,
    lightHoursVeg: 18,
    lightHoursFlower: 12,
    tempMin: 20,
    tempMax: 28,
    humidityMin: 40,
    humidityMax: 65,
    fertilizerVeg: 9,
    fertilizerFlower: 9,
    tips: [
      "Verifique se o hibrido e Sativa-dominante (mais stretch) ou Indica-dominante (mais compacta)",
      "Inicie o florescimento com 60-70% da rede preenchida como regra geral",
      "pH 6.0-6.8 em solo para melhor absorcao de nutrientes",
      "Topping + SCROG e a combinacao ideal para maximizar o numero de topos principais",
    ],
    difficulty: "Medium",
  },
  {
    name: "Cannabis Ruderalis",
    description:
      "Variedade autoflorescente de origem russa. Floresce automaticamente por idade, sem depender do fotoperiodo. Plantas pequenas mas de ciclo ultra-rapido.",
    vegetativeDays: 25,
    floweringDays: 40,
    lightHoursVeg: 20,
    lightHoursFlower: 20,
    tempMin: 15,
    tempMax: 25,
    humidityMin: 40,
    humidityMax: 60,
    fertilizerVeg: 6,
    fertilizerFlower: 7,
    tips: [
      "Use LST suave em vez de topping - o ciclo curto nao permite recuperacao de estresse alto",
      "Monte a rede bem baixa (15-20 cm) pois Ruderalis e compacta",
      "Mantenha 20h de luz durante todo o ciclo para maxima producao",
    ],
    difficulty: "Hard",
  },
  {
    name: "OG Kush",
    description:
      "Uma das geneticas mais iconicas do mundo, OG Kush e uma Indica-dominante com aroma terroso de pinho e limao. Compacta e robusta, excelente para SCROG em espacos fechados.",
    vegetativeDays: 55,
    floweringDays: 63,
    lightHoursVeg: 18,
    lightHoursFlower: 12,
    tempMin: 18,
    tempMax: 26,
    humidityMin: 40,
    humidityMax: 60,
    fertilizerVeg: 8,
    fertilizerFlower: 10,
    tips: [
      "Sensivel a nutrientes - comece com 70% da dose recomendada para evitar burn",
      "Monte a rede a 20-25 cm do vaso - o stretch e moderado (30-40% durante floracao)",
      "pH rigoroso entre 6.0-6.5 em solo; OG Kush e sensivel a deficiencias de Mg e Ca",
      "Reduza umidade para 45% ou menos na floracao",
    ],
    difficulty: "Medium",
  },
  {
    name: "White Widow",
    description:
      "Classico holandes dos anos 90, White Widow e uma hibrida equilibrada coberta de cristais de resina. Robusta, resistente e muito adaptavel, ideal para iniciantes no SCROG.",
    vegetativeDays: 56,
    floweringDays: 60,
    lightHoursVeg: 18,
    lightHoursFlower: 12,
    tempMin: 20,
    tempMax: 28,
    humidityMin: 40,
    humidityMax: 65,
    fertilizerVeg: 8,
    fertilizerFlower: 9,
    tips: [
      "Muito resistente a variacoes de temperatura - ideal para primeiros cultivos com SCROG",
      "Preenche a rede de forma equilibrada; inicie floracao com 65-70% da rede ocupada",
      "Producao de resina intensa - desfolhe levemente para maximizar luz nos topos",
    ],
    difficulty: "Easy",
  },
  {
    name: "Blue Dream",
    description:
      "A Sativa-dominante mais cultivada nos EUA, Blue Dream e o cruzamento de Blueberry com Haze. Crescimento vigoroso e rapido com aroma adocicado de mirtilo.",
    vegetativeDays: 63,
    floweringDays: 67,
    lightHoursVeg: 18,
    lightHoursFlower: 12,
    tempMin: 21,
    tempMax: 29,
    humidityMin: 40,
    humidityMax: 65,
    fertilizerVeg: 9,
    fertilizerFlower: 8,
    tips: [
      "Crescimento explosivo na vegetacao - faca Topping cedo (3-4 semana) para controle",
      "Inicie o florescimento com apenas 50-55% da rede - o stretch de Blue Dream e intenso",
      "Cal-Mag extra recomendado durante floracao pelo alto metabolismo da planta",
    ],
    difficulty: "Easy",
  },
  {
    name: "Northern Lights",
    description:
      "Uma das Indicas puras mais famosas, Northern Lights e compacta, rapida e extremamente produtiva. Galhos robustos que seguram colas pesadas.",
    vegetativeDays: 45,
    floweringDays: 56,
    lightHoursVeg: 18,
    lightHoursFlower: 12,
    tempMin: 18,
    tempMax: 27,
    humidityMin: 40,
    humidityMax: 60,
    fertilizerVeg: 8,
    fertilizerFlower: 10,
    tips: [
      "Ciclo muito rapido - planeje 4-5 semanas de vegetativo no maximo antes do SCROG",
      "Stretch minimo (20-30%) - floresça com 75-80% da rede preenchida",
      "Uma das geneticas mais resistentes a erros de cultivo - ideal para aprender SCROG",
    ],
    difficulty: "Easy",
  },
  {
    name: "AK-47",
    description:
      "AK-47 e uma Sativa-dominante amigavel e muito produtiva. Hibrida multigeracoes, floresce rapido para uma Sativa e produz colas longas cobertas de resina branca.",
    vegetativeDays: 56,
    floweringDays: 63,
    lightHoursVeg: 18,
    lightHoursFlower: 12,
    tempMin: 20,
    tempMax: 28,
    humidityMin: 40,
    humidityMax: 65,
    fertilizerVeg: 9,
    fertilizerFlower: 8,
    tips: [
      "Galhos laterais vigorosos - AK-47 preenche a rede de forma natural e uniforme",
      "Inicie floracao com 60-65% da rede preenchida - stretch moderado de 40-50%",
      "Producao de resina muito alta - proteja da umidade acima de 55% na floracao",
    ],
    difficulty: "Easy",
  },
  {
    name: "Gorilla Glue #4",
    description:
      "GG4 e uma hibrida pesada conhecida por producao absurda de resina. Estrutura compacta com colas enormes e densas. Uma maquina de producao para cultivadores experientes de SCROG.",
    vegetativeDays: 60,
    floweringDays: 63,
    lightHoursVeg: 18,
    lightHoursFlower: 12,
    tempMin: 20,
    tempMax: 28,
    humidityMin: 40,
    humidityMax: 60,
    fertilizerVeg: 9,
    fertilizerFlower: 10,
    tips: [
      "Producao de resina extrema - use luvas ao manipular na floracao tardia",
      "Colas muito pesadas - adicione suporte adicional na segunda metade da floracao",
      "Controle rigoroso de umidade abaixo de 50% - colas compactas sao suscetiveis a mofo",
    ],
    difficulty: "Medium",
  },
  {
    name: "Girl Scout Cookies",
    description:
      "GSC e uma Indica-dominante americana de alta potencia e aroma complexo de baunilha e terra. Compacta e produtiva, muito popular entre cultivadores de SCROG.",
    vegetativeDays: 56,
    floweringDays: 63,
    lightHoursVeg: 18,
    lightHoursFlower: 12,
    tempMin: 20,
    tempMax: 27,
    humidityMin: 40,
    humidityMax: 60,
    fertilizerVeg: 8,
    fertilizerFlower: 10,
    tips: [
      "GSC responde muito bem ao Topping + LST antes do SCROG",
      "Stretch moderado (30-40%) - floresça com 70-75% da rede preenchida",
      "Sensivel a nitrogenio em excesso na floracao - reduza N apos a 2a semana",
    ],
    difficulty: "Medium",
  },
  {
    name: "Amnesia Haze",
    description:
      "Sativa pura de ciclo longo e producao epica, Amnesia Haze e campea de cups europeus. Crescimento explosivo com aroma citrico intenso.",
    vegetativeDays: 63,
    floweringDays: 84,
    lightHoursVeg: 18,
    lightHoursFlower: 12,
    tempMin: 21,
    tempMax: 30,
    humidityMin: 40,
    humidityMax: 65,
    fertilizerVeg: 9,
    fertilizerFlower: 8,
    tips: [
      "Ciclo longo (12-14 semanas de floracao) - planeje com antecedencia",
      "Stretch muito intenso (50-80%) - floresça com apenas 40-50% da rede preenchida",
      "Ventilacao excelente obrigatoria - colas longas de Haze sao vulneraveis a mofo",
    ],
    difficulty: "Hard",
  },
];

export function searchPlants(term: string): PlantData[] {
  if (!term.trim()) return [];
  const lower = term.toLowerCase();
  return ALL_PLANTS.filter(
    (p) =>
      p.name.toLowerCase().includes(lower) ||
      p.description.toLowerCase().includes(lower),
  );
}
