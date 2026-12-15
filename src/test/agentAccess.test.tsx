import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import Header from "@/components/Header";

describe("Accès au compte Agent", () => {
  it("dirige la création de compte vers l’inscription Agent", () => {
    render(<MemoryRouter><Header /></MemoryRouter>);
    expect(screen.getByRole("link", { name: "Créer un compte" }))
      .toHaveAttribute("href", "https://admin.wafypro.ma/inscription/agent-immo");
  });

  it("conserve l’accès existant pour les clients", () => {
    render(<MemoryRouter><Header /></MemoryRouter>);
    expect(screen.getByRole("link", { name: "Déjà client ?" }))
      .toHaveAttribute("href", "https://admin.wafypro.ma/wafy-agent-immo");
  });
});