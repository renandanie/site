export type Plan = {
  name: string;
  tagline: string;
  price: string;
  description: string;
  features: string[];
  highlight?: boolean;
};

export const PLANS: Plan[] = [
  {
    name: "Tração & Validação",
    tagline: "COMEÇAR COM ESTRUTURA",
    price: "R$ 897",
    description:
      "Para consultórios, estúdios e negócios locais que precisam iniciar com estrutura profissional no Google Ads OU Meta Ads.",
    features: [
      "Gestão de Google Ads ou Meta Ads",
      "Estrutura e configuração de campanhas",
      "Otimização de verba e público",
      "Relatório de performance e suporte",
    ],
  },
  {
    name: "Escala & Performance",
    tagline: "CRESCER COM PREVISIBILIDADE",
    price: "R$ 1.297",
    description:
      "Gestão multicanal Google + Meta Ads com otimização contínua de ROI, suporte em página de captura e acompanhamento próximo.",
    features: [
      "Gestão integrada Google + Meta Ads",
      "Otimização contínua de ROI",
      "Suporte em página de captura",
      "Acompanhamento próximo e relatórios",
    ],
    highlight: true,
  },
  {
    name: "Assessoria Full-Funnel",
    tagline: "MÍDIA E CONVERSÃO INTEGRADAS",
    price: "R$ 1.897",
    description:
      "Gestão multicanal + rastreamento avançado de conversão, suporte na integração com CRM/WhatsApp e reuniões quinzenais.",
    features: [
      "Gestão multicanal Google + Meta Ads",
      "Rastreamento avançado de conversões",
      "Integração com CRM e WhatsApp",
      "Reuniões quinzenais de performance",
    ],
  },
  {
    name: "Diamante | Alta Performance",
    tagline: "OPERAÇÃO MÁXIMA",
    price: "R$ 2.597",
    description:
      "Gestão completa de tráfego pago + direcionamento estratégico de conteúdo/autoridade nas redes + análise de funil comercial e reuniões semanais de performance.",
    features: [
      "Gestão completa de tráfego pago",
      "Direcionamento de conteúdo e autoridade",
      "Análise estratégica do funil comercial",
      "Reuniões semanais de performance",
    ],
  },
];

export const CLOSER_OFFER = {
  priceRange: "De R$ 1.499 a R$ 1.799/mês",
  condition: "ou modelo híbrido sob diagnóstico",
};
