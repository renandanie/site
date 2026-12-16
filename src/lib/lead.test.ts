import { describe, expect, it } from "vitest";
import { buildLeadMessage, buildLeadWhatsappUrl, isValidWhatsapp } from "./lead";

const lead = {
  name: "Ana Souza",
  whatsapp: "(11) 99999-0000",
  segment: "Serviços Locais",
  interest: "Tráfego Pago + Closer",
  budget: "R$ 1.000 a R$ 2.500",
};

describe("diagnóstico enviado ao WhatsApp", () => {
  it("monta a mensagem com as respostas do lead", () => {
    expect(buildLeadMessage(lead)).toBe(
      "Olá Renan! Preenchi o diagnóstico no site. Nome: Ana Souza | WhatsApp: (11) 99999-0000 | Segmento: Serviços Locais | Interesse: Tráfego Pago + Closer | Verba de anúncios: R$ 1.000 a R$ 2.500",
    );
  });

  it("usa o número de WhatsApp já configurado no site", () => {
    expect(buildLeadWhatsappUrl(lead).startsWith("https://wa.me/5511913352181?text=")).toBe(true);
  });

  it("recusa WhatsApp com poucos dígitos", () => {
    expect(isValidWhatsapp("1199")).toBe(false);
    expect(isValidWhatsapp("(11) 91335-2181")).toBe(true);
  });
});
