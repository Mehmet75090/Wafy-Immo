import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import Header from "@/components/Header";
import { LanguageProvider } from "@/contexts/LanguageContext";

const renderHeader = () => render(
  <LanguageProvider>
    <MemoryRouter><Header /></MemoryRouter>
  </LanguageProvider>,
);

describe("Accès au compte Agent", () => {
  it("dirige la création de compte vers l’inscription Agent", () => {
    renderHeader();
    expect(screen.getByRole("link", { name: "Créer un compte" }))
      .toHaveAttribute("href", "https://admin.wafypro.ma/inscription/agent-immo");
  });

  it("conserve l’accès existant pour les clients", () => {
    renderHeader();
    expect(screen.getByRole("link", { name: "Déjà client ?" }))
      .toHaveAttribute("href", "https://admin.wafypro.ma/wafy-agent-immo");
  });
});