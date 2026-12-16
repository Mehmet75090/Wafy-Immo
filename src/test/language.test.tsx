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

  it("propose les six langues de la maquette", () => {
    renderHeader();
    openLanguageMenu();

    expect(screen.getAllByRole("menuitemradio")).toHaveLength(6);
    expect(LANGUAGES.map(({ nativeName }) => nativeName)).toEqual([
      "Français", "English", "العربية", "Español", "Nederlands", "Italiano",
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

  it("affiche l’arabe de droite à gauche", () => {
    renderHeader();
    openLanguageMenu();
    fireEvent.click(screen.getByRole("menuitemradio", { name: "العربية" }));

    expect(document.documentElement.dir).toBe("rtl");
    expect(document.documentElement.lang).toBe("ar-MA");
    expect(screen.getByRole("link", { name: "إنشاء حساب" })).toBeInTheDocument();
  });
});
