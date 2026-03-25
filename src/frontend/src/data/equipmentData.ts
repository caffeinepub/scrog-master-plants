export interface Equipment {
  tier: "bom" | "melhor" | "premium";
  name: string;
  specs: string;
  highlight: string;
  priceRange: string;
}

export interface EquipmentCategory {
  id: string;
  label: string;
  icon: string;
  description: string;
  items: Equipment[];
}

export const equipmentCategories: EquipmentCategory[] = [
  {
    id: "iluminacao",
    label: "Iluminação LED",
    icon: "Sun",
    description: "LEDs de alto rendimento para cobertura uniforme no SCROG",
    items: [
      {
        tier: "bom",
        name: "LED QB 240W Full Spectrum",
        specs: "240W, espectro completo 3000K+660nm, cobertura até 1,2m²",
        highlight: "Ótima entrada para tendas 80×80. Eficiência 2,1 µmol/J.",
        priceRange: "R$ 280–420",
      },
      {
        tier: "melhor",
        name: "LED QB 480W Samsung LM301H",
        specs: "480W, chips Samsung LM301H, eficiência 2,8 µmol/J, até 2,4m²",
        highlight:
          "Melhor custo-benefício do mercado. Dimmer integrado 0–100%.",
        priceRange: "R$ 650–900",
      },
      {
        tier: "premium",
        name: "LED COB 650W Profissional",
        specs: "650W, driver Mean Well HLG, dimmable 0–100%, cobertura 4m²",
        highlight:
          "Penetração de dossel superior. Ideal para SCROGs densos de alto rendimento.",
        priceRange: "R$ 1.400–2.100",
      },
    ],
  },
  {
    id: "ventilacao",
    label: "Ventilação/Exaustão",
    icon: "Wind",
    description: "Renovação de ar e controle de temperatura e odor",
    items: [
      {
        tier: "bom",
        name: "Exaustor Inline 125mm 280m³/h",
        specs: "280m³/h, 125mm, 65W, ruído 38dB",
        highlight: "Suficiente para tendas até 1m². Fácil de instalar.",
        priceRange: "R$ 180–260",
      },
      {
        tier: "melhor",
        name: "Exaustor Inline 150mm 450m³/h com controlador",
        specs: "450m³/h, 150mm, controlador de velocidade PWM incluso",
        highlight:
          "Controle preciso da velocidade reduz ruído e prolonga vida útil.",
        priceRange: "R$ 320–480",
      },
      {
        tier: "premium",
        name: "Exaustor Centrífugo 200mm 800m³/h Silencioso",
        specs: "800m³/h, 200mm, 120W, ruído ≤42dB, rolamentos EC",
        highlight: "Fluxo potente e silencioso. Ideal para grow rooms maiores.",
        priceRange: "R$ 750–1.100",
      },
    ],
  },
  {
    id: "filtro",
    label: "Filtro de Carvão",
    icon: "Filter",
    description: "Eliminação de odores com carvão ativado de alta performance",
    items: [
      {
        tier: "bom",
        name: "Filtro Carvão 125mm 400m³/h",
        specs: "125mm, 400m³/h, carvão RC412 australiano, duração ~1 ano",
        highlight: "Remove 99% dos odores. Compatível com exaustor 125mm.",
        priceRange: "R$ 150–220",
      },
      {
        tier: "melhor",
        name: "Filtro Carvão 150mm 600m³/h Premium",
        specs:
          "150mm, 600m³/h, carvão ativado premium, flange dupla, duração ~18 meses",
        highlight:
          "Camada mais espessa de carvão garante filtragem superior e maior durabilidade.",
        priceRange: "R$ 260–380",
      },
      {
        tier: "premium",
        name: "Filtro Carvão 200mm 800m³/h Longa Duração",
        specs: "200mm, 800m³/h, carvão virgem pré-ativado, duração ~2 anos",
        highlight:
          "Melhor filtragem disponível. Ideal para grows com alta carga de odor.",
        priceRange: "R$ 480–680",
      },
    ],
  },
  {
    id: "tenda",
    label: "Tenda de Cultivo",
    icon: "Home",
    description:
      "Estrutura de cultivo com reflexão interna otimizada para SCROG",
    items: [
      {
        tier: "bom",
        name: "Tenda 80×80×160cm Lona 600D",
        specs:
          "80×80×160cm, lona Oxford 600D, reflexão interna 95%, hastes 19mm",
        highlight:
          "Ideal para 1–2 plantas em SCROG. Boa relação custo-tamanho.",
        priceRange: "R$ 220–320",
      },
      {
        tier: "melhor",
        name: "Tenda 120×120×200cm Lona 1680D",
        specs: "120×120×200cm, lona dupla 1680D, zíper anti-luz, hastes 22mm",
        highlight:
          "Espaço ideal para SCROGs de 2–4 plantas. Acabamento robusto sem vazamentos de luz.",
        priceRange: "R$ 480–680",
      },
      {
        tier: "premium",
        name: "Tenda 150×150×200cm Aço + Lona 1680D",
        specs:
          "150×150×200cm, estrutura aço inox 25mm, lona 1680D removível, janelas de observação",
        highlight:
          "Estrutura profissional para grandes SCROGs. Suporta equipamentos pesados.",
        priceRange: "R$ 950–1.400",
      },
    ],
  },
  {
    id: "substrato",
    label: "Substrato",
    icon: "Layers",
    description:
      "Meios de cultivo para máxima absorção de nutrientes e drenagem",
    items: [
      {
        tier: "bom",
        name: "Substrato Universal Fibra de Coco 50L",
        specs: "50L, pH 5.8–6.2, EC neutro, lavado e tamponado",
        highlight:
          "Base versátil para iniciantes. Boa retenção hídrica com drenagem adequada.",
        priceRange: "R$ 55–85",
      },
      {
        tier: "melhor",
        name: "Mix Profissional Perlita + Coco 50L",
        specs:
          "50L, proporção 70/30 coco+perlita, drenagem otimizada, pré-inoculado",
        highlight:
          "Drenagem superior evita encharcamento. Ideal para nutrição hidropônica orgânica.",
        priceRange: "R$ 90–130",
      },
      {
        tier: "premium",
        name: "Substrato Premium Orgânico com Micorriza 50L",
        specs:
          "50L, mix proprietário com micorrizas, húmus de minhoca, perlita grossa",
        highlight:
          "Micorrizas aumentam absorção de nutrientes em até 40%. Menor dependência de fertilizantes.",
        priceRange: "R$ 180–260",
      },
    ],
  },
  {
    id: "nutricao",
    label: "Nutrição",
    icon: "Droplets",
    description: "Fertilizantes e suplementos para cada fase do cultivo",
    items: [
      {
        tier: "bom",
        name: "Kit Nutrição Básico 3 Partes",
        specs: "Grow / Bloom / Micro, 1L cada, NPK balanceado por fase",
        highlight:
          "Cobre todas as fases com um único kit. Formulação mineral de alta absorção.",
        priceRange: "R$ 120–180",
      },
      {
        tier: "melhor",
        name: "Kit Nutrição Completo 6 Partes + CalMag",
        specs:
          "6 produtos (base + bloom boost + raiz + CalMag + estimulador floral), 500mL–1L",
        highlight:
          "CalMag integrado previne deficiências em coco. Aumento notável de terpenos.",
        priceRange: "R$ 280–420",
      },
      {
        tier: "premium",
        name: "Sistema Nutrição Orgânico Completo 10 Produtos",
        specs:
          "10 produtos: aminoácidos, auxinas, silício, humates, enzimas, biostimulantes",
        highlight:
          "Perfil de terpenos de nível profissional. Colheita com sabor e aroma superiores.",
        priceRange: "R$ 600–950",
      },
    ],
  },
  {
    id: "medidores",
    label: "Medidores & Timers",
    icon: "Gauge",
    description: "Monitore e automatize pH, EC, temperatura e ciclos de luz",
    items: [
      {
        tier: "bom",
        name: "pH/EC Meter Combo + Timer Analógico",
        specs:
          "pH precisão ±0.1, EC ±2%, timer analógico 24h com intervalos 15min",
        highlight:
          "Kit completo para iniciantes. Calibração simples com solução tampão incluída.",
        priceRange: "R$ 95–140",
      },
      {
        tier: "melhor",
        name: "pH/EC/TDS Digital + Timer Digital 24h",
        specs:
          "pH ±0.01, EC/TDS dual range, calibração automática, timer digital 16 programas",
        highlight:
          "Calibração automática garante leituras confiáveis. Timer digital para controle preciso do fotoperíodo.",
        priceRange: "R$ 220–350",
      },
      {
        tier: "premium",
        name: "Monitor Contínuo pH+EC+Temp Wireless",
        specs:
          "Monitoramento em tempo real, app mobile, alertas automáticos, data logging 30 dias",
        highlight:
          "Visualize dados remotamente. Alertas instantâneos para desvios críticos de pH ou temperatura.",
        priceRange: "R$ 480–750",
      },
    ],
  },
];
