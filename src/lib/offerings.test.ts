import { describe, expect, it } from "vitest";
import { CLOSER_OFFER, PLANS } from "./offerings";

describe("ofertas comerciais de 2027", () => {
  it.each([
    ["Tração & Validação", "R$ 897"],
    ["Escala & Performance", "R$ 1.297"],
    ["Assessoria Full-Funnel", "R$ 1.897"],
    ["Diamante | Alta Performance", "R$ 2.597"],
  ])("mantém o preço do plano %s", (name, price) => {
    expect(PLANS.find((plan) => plan.name === name)?.price).toBe(price);
  });

  it("mantém a faixa e a condição comercial do Closer", () => {
    expect(CLOSER_OFFER.priceRange).toBe("De R$ 1.499 a R$ 1.799/mês");
    expect(CLOSER_OFFER.condition).toBe("ou modelo híbrido sob diagnóstico");
  });
});
