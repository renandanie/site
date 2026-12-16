export const WHATSAPP_NUMBER = "5511913352181";

export const SEGMENTS = [
  "Clínica / Saúde / Terapias",
  "Estúdio de Pilates / Bem-Estar / Estética",
  "Serviços Locais",
  "Outro",
] as const;

export const INTERESTS = [
  "Gestão de Tráfego Pago",
  "Operação de Closer / Vendas",
  "Tráfego Pago + Closer",
] as const;

export const BUDGETS = [
  "Até R$ 1.000",
  "R$ 1.000 a R$ 2.500",
  "R$ 2.500 a R$ 5.000",
  "Acima de R$ 5.000",
] as const;

export type LeadAnswers = {
  name: string;
  whatsapp: string;
  segment: string;
  interest: string;
  budget: string;
};

export function buildLeadMessage(lead: LeadAnswers) {
  return `Olá Renan! Preenchi o diagnóstico no site. Nome: ${lead.name.trim()} | WhatsApp: ${lead.whatsapp.trim()} | Segmento: ${lead.segment} | Interesse: ${lead.interest} | Verba de anúncios: ${lead.budget}`;
}

export function buildLeadWhatsappUrl(lead: LeadAnswers) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(buildLeadMessage(lead))}`;
}

export function isValidWhatsapp(value: string) {
  const digits = value.replace(/\D/g, "");
  return digits.length >= 10 && digits.length <= 13;
}
