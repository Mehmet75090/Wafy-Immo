import { describe, expect, it } from "vitest";
import { CONTRACT_OPTIONS, CONTRACT_PLANS, annualPriceMad, contractLink, contractSummary } from "@/data/agentContract";
import { CONTRACT_ARTICLES, CONTRACT_CGU } from "@/data/agentContractText";

describe("contrat d'abonnement Agent", () => {
  it("reprend la grille Starter 250, Pro 450, Business 950 DH HT/mois", () => {
    expect(CONTRACT_PLANS.map((p) => [p.name, p.monthlyMad])).toEqual([["Starter", 250], ["Pro", 450], ["Business", 950]]);
  });

  it("applique la remise annuelle de 20 % : 2 400, 4 320 et 9 120 DH HT", () => {
    expect(CONTRACT_PLANS.map(annualPriceMad)).toEqual([2400, 4320, 9120]);
  });

  it("offre l'activation de l'agent vocal avec Business et la facture 800 DH sinon", () => {
    const base = { formula: "mensuelle", installments: 1, options: ["voice_activation", "voice_300"] };
    expect(contractSummary({ ...base, plan: "business" }).optionsMad).toBe(660);
    expect(contractSummary({ ...base, plan: "pro" }).optionsMad).toBe(800 + 660);
  });

  it("limite le paiement échelonné à 3 échéances et à la formule annuelle", () => {
    expect(contractSummary({ plan: "pro", formula: "annuelle", installments: 5, options: [] })).toMatchObject({ installments: 3, installmentMad: 1440, period: "an" });
    expect(contractSummary({ plan: "pro", formula: "mensuelle", installments: 3, options: [] })).toMatchObject({ installments: 1, subscriptionMad: 450, period: "mois" });
  });

  it("contient les 10 articles, les 11 sections des CGU et les 6 options", () => {
    expect(CONTRACT_ARTICLES).toHaveLength(10);
    expect(CONTRACT_CGU).toHaveLength(11);
    expect(CONTRACT_OPTIONS).toHaveLength(6);
  });

  it("génère un lien vers le site public, jamais vers l'aperçu", () => {
    const token = "a".repeat(64);
    expect(contractLink(token, "https://id-preview--x.lovable.app")).toBe(`https://immo.wafypro.ma/contrat/${token}`);
    expect(contractLink(token, "https://wafyimmo.lovable.app")).toBe(`https://wafyimmo.lovable.app/contrat/${token}`);
  });
});

describe("envoi du contrat par WhatsApp", () => {
  it("convertit un numéro marocain local ou international au format WhatsApp", async () => {
    const { whatsappDigits } = await import("@/data/agentContract");
    expect(whatsappDigits("06 12 34 56 78")).toBe("212612345678");
    expect(whatsappDigits("+212 612-345678")).toBe("212612345678");
    expect(whatsappDigits("00212612345678")).toBe("212612345678");
    expect(whatsappDigits("")).toBe("");
  });

  it("prépare un message contenant le lien secret public du client", async () => {
    const { contractWhatsappUrl } = await import("@/data/agentContract");
    const url = new URL(
      contractWhatsappUrl(
        { company_name: "Agence Atlas", representative_name: "Sara", whatsapp: "0612345678", token: "abc" },
        "http://localhost:8080",
      ),
    );
    expect(url.origin + url.pathname).toBe("https://wa.me/212612345678");
    const text = url.searchParams.get("text");
    expect(text).toContain("Bonjour Sara");
    expect(text).toContain("Agence Atlas");
    expect(text).toContain("https://immo.wafypro.ma/contrat/abc");
  });
});
