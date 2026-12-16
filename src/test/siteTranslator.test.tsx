import { fireEvent, render, screen } from "@testing-library/react";
import { useState } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import LanguageSelector from "@/components/LanguageSelector";
import SiteTranslator from "@/components/SiteTranslator";
import { LanguageProvider } from "@/contexts/LanguageContext";

vi.mock("@/data/translations/en.json", () => ({
  default: { Bonjour: "Hello", Merci: "Thank you" },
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

  it("traduit aussi les nouveaux contenus et les mises à jour sans perdre leur texte français", async () => {
    const ChangingContent = () => {
      const [updated, setUpdated] = useState(false);
      return <>
        <button data-no-translate onClick={() => setUpdated(true)}>Update</button>
        <p>{updated ? "Merci" : "Bonjour"}</p>
        {updated && <input aria-label="Bonjour" placeholder="Merci" />}
      </>;
    };
    window.localStorage.setItem("wafy-language", "en");
    render(<LanguageProvider><SiteTranslator /><LanguageSelector /><ChangingContent /></LanguageProvider>);
    expect(await screen.findByText("Hello")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Update" }));
    expect(await screen.findByText("Thank you")).toBeInTheDocument();
    expect(await screen.findByRole("textbox", { name: "Hello" })).toHaveAttribute("placeholder", "Thank you");
    openLanguageMenu("Choose language : English");
    fireEvent.click(await screen.findByRole("menuitemradio", { name: "Français" }));
    expect(await screen.findByText("Merci")).toBeInTheDocument();
    expect(await screen.findByRole("textbox", { name: "Bonjour" })).toHaveAttribute("placeholder", "Merci");
  });
});
