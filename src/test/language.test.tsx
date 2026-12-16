import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { beforeEach, describe, expect, it } from "vitest";
import Header from "@/components/Header";
import { LanguageProvider, LANGUAGES } from "@/contexts/LanguageContext";

const renderHeader = () => render(
  <LanguageProvider>
    <MemoryRouter><Header /></MemoryRouter>
  </LanguageProvider>,
);

const openLanguageMenu = () => {
  const trigger = screen.getByRole("button", { name: "Choisir la langue : Français" });
  fireEvent.keyDown(trigger, { key: "Enter", code: "Enter" });
};

describe("Choix de la langue", () => {
  beforeEach(() => {
    window.localStorage.clear();
    document.documentElement.lang = "fr-FR";
    document.documentElement.dir = "ltr";
  });

  it("propose uniquement le français et l’anglais", () => {
    renderHeader();
    openLanguageMenu();

    expect(screen.getAllByRole("menuitemradio")).toHaveLength(2);
    expect(LANGUAGES.map(({ nativeName }) => nativeName)).toEqual([
      "Français", "English",
    ]);
  });

  it("traduit le menu en anglais et mémorise le choix", () => {
    renderHeader();
    openLanguageMenu();
    fireEvent.click(screen.getByRole("menuitemradio", { name: "English" }));

    expect(screen.getByRole("link", { name: "Create an account" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Already a customer?" })).toBeInTheDocument();
    expect(window.localStorage.getItem("wafy-language")).toBe("en");
  });

  it("retrouve la langue enregistrée lors d’une nouvelle visite", () => {
    window.localStorage.setItem("wafy-language", "en");
    renderHeader();

    expect(screen.getByRole("link", { name: "Create an account" })).toBeInTheDocument();
    expect(document.documentElement.lang).toBe("en-GB");
  });

  it.each(["ar", "es", "nl", "it"])("revient au français si la langue annulée %s était enregistrée", (language) => {
    window.localStorage.setItem("wafy-language", language);
    document.documentElement.dir = "rtl";
    renderHeader();
    expect(document.documentElement.dir).toBe("ltr");
    expect(document.documentElement.lang).toBe("fr-FR");
    expect(screen.getByRole("link", { name: "Créer un compte" })).toBeInTheDocument();
  });
});
