import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { MemoryRouter } from "react-router-dom";

const contract = {
  id: "1", token: "a".repeat(64), status: "en_attente", company_name: "Agence Atlas", legal_form: "SARL", address: "", rc: "", ice: "",
  representative_name: "Sara", representative_role: "gérante", email: "", whatsapp: "0612345678", plan: "pro", formula: "mensuelle",
  installments: 1, options: [], payment_method: "virement", activation_date: null, whatsapp_numbers: "", billing_contact: "",
  users_to_create: "", accepted_at: null, accepted_name: null, accepted_ip: null, created_by: null,
  created_at: "2026-12-16T10:00:00Z", updated_at: "2026-12-16T10:00:00Z",
};

vi.mock("@/integrations/supabase/client", () => {
  const session = { user: { id: "u1", email: "hello@wafypro.ma" } };
  const list: any = { select: () => list, order: () => list, limit: () => Promise.resolve({ data: [contract], error: null }) };
  return {
    supabase: {
      auth: {
        onAuthStateChange: () => ({ data: { subscription: { unsubscribe: () => {} } } }),
        getSession: () => Promise.resolve({ data: { session } }),
        signOut: () => Promise.resolve(),
      },
      rpc: () => Promise.resolve({ data: true, error: null }),
      from: () => list,
    },
  };
});

import AdminContracts from "@/pages/AdminContracts";

const renderPage = () =>
  render(
    <QueryClientProvider client={new QueryClient({ defaultOptions: { queries: { retry: false } } })}>
      <MemoryRouter><AdminContracts /></MemoryRouter>
    </QueryClientProvider>,
  );

describe("espace contrats", () => {
  it("propose l'envoi du lien secret au client par WhatsApp", async () => {
    renderPage();
    const link = await screen.findByRole("link", { name: "Envoyer par WhatsApp" });
    const url = new URL(link.getAttribute("href")!);
    expect(url.origin + url.pathname).toBe("https://wa.me/212612345678");
    expect(url.searchParams.get("text")).toContain(`/contrat/${contract.token}`);
  });

  it("affiche le modèle vide du contrat, sans client ni choix coché", async () => {
    renderPage();
    fireEvent.click(await screen.findByRole("button", { name: "Voir le modèle du contrat" }));
    const template = await screen.findByTestId("contract-template");
    expect(within(template).getByText("Annexe 2 – Fiche de souscription")).toBeInTheDocument();
    expect(within(template).getByTestId("contract-client").textContent).toContain("Raison sociale : —");
    expect(within(template).queryByText("Abonnement choisi")).toBeNull();
    expect(within(template).queryByTestId("contract-summary")).toBeNull();
    expect(screen.getByTestId("whatsapp-template").textContent).toContain("lien confidentiel");
  });
});
