import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import LanguageSelector from "@/components/LanguageSelector";
import SiteTranslator from "@/components/SiteTranslator";
import { LanguageProvider } from "@/contexts/LanguageContext";

vi.mock("@/data/translations/en.json", () => ({
  default: { Bonjour: "Hello" },
}));

const renderTranslatedContent = () => render(
  <LanguageProvider>
    <SiteTranslator />
    <LanguageSelector />
    <p>Bonjour</p>
  </LanguageProvider>,
);

const openLanguageMenu = (name: string) => {
  fireEvent.keyDown(screen.getByRole("button", { name }), { key: "Enter", code: "Enter" });
};

describe("Traduction du contenu", () => {
  beforeEach(() => {
    window.localStorage.clear();
    document.documentElement.lang = "fr-FR";
    document.documentElement.dir = "ltr";
  });

  it("traduit le contenu puis restaure le français", async () => {
    renderTranslatedContent();
    openLanguageMenu("Choisir la langue : Français");
    fireEvent.click(await screen.findByRole("menuitemradio", { name: "English" }));
    expect(await screen.findByText("Hello")).toBeInTheDocument();

    openLanguageMenu("Choose language : English");
    fireEvent.click(await screen.findByRole("menuitemradio", { name: "Français" }));
    expect(await screen.findByText("Bonjour")).toBeInTheDocument();
  });
});
