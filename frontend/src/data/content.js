// Central content + asset references for the Dr. Rafael landing page

export const DOCTOR = {
  name: "Dr. Rafael",
  crm: "CRM-SC 32801",
  whatsapp: "5547991600349",
};

export const WHATSAPP_MESSAGE = encodeURIComponent(
  "Olá, Dr. Rafael! Gostaria de agendar uma consulta."
);

export const whatsappUrl = () =>
  `https://wa.me/${DOCTOR.whatsapp}?text=${WHATSAPP_MESSAGE}`;

// Hero background video (processed: text removed, trimmed, brightened, HD)
export const VIDEO = "/dr-rafael-hero.mp4?v=3";
export const HERO_POSTER = "/dr-rafael-hero-poster.jpg?v=3";

// Brand logo (DA monogram)
export const LOGO =
  "https://customer-assets.emergentagent.com/job_premium-health-dr/artifacts/g4jzmdga_favicon.png";

// Real Dr. Rafael photos (uploaded assets)
export const PHOTOS = {
  antropometria:
    "https://customer-assets.emergentagent.com/job_c5fef1bd-2eb5-41d9-9cc6-cc39236261c1/artifacts/mj7lpei5_rafael_antropometria.jpg",
  adipometro:
    "https://customer-assets.emergentagent.com/job_c5fef1bd-2eb5-41d9-9cc6-cc39236261c1/artifacts/x2lful7j_rafael_adipometro_1.jpg",
  tablet:
    "https://customer-assets.emergentagent.com/job_c5fef1bd-2eb5-41d9-9cc6-cc39236261c1/artifacts/upmmkgvg_rafael_tablet.jpg",
  injetaveis:
    "https://customer-assets.emergentagent.com/job_c5fef1bd-2eb5-41d9-9cc6-cc39236261c1/artifacts/zcimes1m_tratamento-dr-rafael-injetaveis.jpeg",
};

export const TREATMENTS = [
  {
    id: "emagrecimento",
    icon: "Scale",
    title: "Emagrecimento",
    tagline: "Protocolo individualizado de perda de peso",
    paragraphs: [
      "O emagrecimento saudável vai muito além de dietas restritivas. Realizamos uma avaliação metabólica completa — composição corporal, exames laboratoriais e histórico clínico — para entender a causa real do ganho de peso.",
      "A partir desse diagnóstico, construímos um plano individualizado que combina reeducação alimentar, ajuste hormonal quando necessário e acompanhamento contínuo, garantindo resultados consistentes e duradouros sem efeito sanfona.",
    ],
    bullets: [
      "Avaliação de composição corporal por adipometria e antropometria",
      "Investigação de resistência à insulina e alterações metabólicas",
      "Plano alimentar e comportamental personalizado",
    ],
  },
  {
    id: "reposicao-hormonal",
    icon: "Activity",
    title: "Reposição Hormonal",
    tagline: "Equilíbrio hormonal com segurança médica",
    paragraphs: [
      "A queda hormonal impacta diretamente energia, humor, libido, disposição e composição corporal. A reposição hormonal moderna, feita com critério médico, devolve qualidade de vida de forma segura.",
      "Cada protocolo é definido após exames detalhados e acompanhamento periódico, respeitando as particularidades e objetivos de cada paciente — sempre com base em evidência científica.",
    ],
    bullets: [
      "Dosagem e monitoramento laboratorial completo",
      "Reposição para homens e mulheres",
      "Acompanhamento clínico contínuo e ajustes finos",
    ],
  },
  {
    id: "terapia-injetavel",
    icon: "Syringe",
    title: "Terapia Injetável",
    tagline: "Nutrientes e ativos aplicados de forma direcionada",
    paragraphs: [
      "As terapias injetáveis potencializam resultados quando indicadas corretamente — repondo vitaminas, minerais e ativos que otimizam metabolismo, imunidade e desempenho.",
      "Toda aplicação é precedida por avaliação médica criteriosa, com produtos de procedência garantida e protocolos ajustados ao objetivo de cada paciente.",
    ],
    bullets: [
      "Protocolos de vitaminas e aminoácidos",
      "Suporte metabólico e de performance",
      "Indicação e acompanhamento estritamente médicos",
    ],
  },
  {
    id: "ganho-de-massa",
    icon: "Dumbbell",
    title: "Ganho de Massa",
    tagline: "Hipertrofia com base médica e nutricional",
    paragraphs: [
      "Ganhar massa muscular de forma eficiente exige estratégia: aporte calórico e proteico adequado, otimização hormonal e recuperação. Alinhamos ciência e prática para acelerar seus resultados.",
      "O acompanhamento une avaliação de composição corporal, ajuste alimentar e, quando indicado, suporte hormonal — sempre priorizando saúde e longevidade.",
    ],
    bullets: [
      "Estratégia nutricional para hipertrofia",
      "Otimização hormonal quando indicada",
      "Monitoramento de evolução por composição corporal",
    ],
  },
  {
    id: "entenda-emagrecimento",
    icon: "BookOpen",
    title: "Entenda sobre Emagrecimento",
    tagline: "A ciência por trás da perda de gordura",
    paragraphs: [
      "Emagrecer é reduzir gordura corporal preservando massa magra. Isso depende de balanço energético, sensibilidade à insulina, sono, estresse e equilíbrio hormonal — não apenas de 'comer menos'.",
      "Entender esses mecanismos é o que diferencia um emagrecimento sustentável de uma dieta passageira. Aqui, cada decisão é baseada no seu metabolismo real, mensurado e acompanhado.",
    ],
    bullets: [
      "Papel da insulina e do gasto energético",
      "Importância do sono e do controle do estresse",
      "Por que preservar massa magra é essencial",
    ],
  },
  {
    id: "entenda-hipertrofia",
    icon: "TrendingUp",
    title: "Entenda sobre Hipertrofia",
    tagline: "Como o músculo cresce de verdade",
    paragraphs: [
      "A hipertrofia é o resultado de estímulo de treino, nutrição adequada e recuperação. O músculo cresce quando há síntese proteica superior à degradação — algo que depende de proteína, hormônios e descanso.",
      "Compreender esse processo evita erros comuns e permite construir um corpo mais forte e saudável, com acompanhamento médico que respeita seus limites e potencializa seus ganhos.",
    ],
    bullets: [
      "Síntese proteica e janela de recuperação",
      "Aporte proteico e calórico ideal",
      "Papel dos hormônios anabólicos naturais",
    ],
  },
];

// Real before/after result photos (uploaded by client)
export const RESULTS = [
  {
    id: "ranolfo",
    name: "Ranolfo",
    tags: ["-7kg", "2 meses"],
    image:
      "https://customer-assets.emergentagent.com/job_premium-health-dr/artifacts/2fx1g1go_resultado_ranolfo.jpg",
  },
  {
    id: "katiany",
    name: "Katiany",
    tags: ["-10kg", "4 meses"],
    image:
      "https://customer-assets.emergentagent.com/job_premium-health-dr/artifacts/8rhp9yd0_resultado_katiany.jpg",
  },
  {
    id: "eliza",
    name: "Eliza",
    tags: ["Lipedema", "Antes & Depois"],
    image:
      "https://customer-assets.emergentagent.com/job_premium-health-dr/artifacts/ix2vp11t_resultado_eliza.jpg",
  },
  {
    id: "julieta",
    name: "Julieta",
    tags: ["Recomposição", "Antes & Depois"],
    image:
      "https://customer-assets.emergentagent.com/job_premium-health-dr/artifacts/fo7iltxo_Julieta_resultado.jpg",
  },
];
