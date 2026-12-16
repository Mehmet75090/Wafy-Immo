import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

export const LANGUAGES = [
  { code: "fr", nativeName: "Français", locale: "fr-FR" },
  { code: "en", nativeName: "English", locale: "en-GB" },
] as const;

export type LanguageCode = (typeof LANGUAGES)[number]["code"];
type TranslationKey = keyof typeof translations.fr;

const STORAGE_KEY = "wafy-language";

const translations = {
  fr: {
    agent: "Agent immobilier",
    agentShort: "Agent",
    promoteur: "Promoteur immobilier",
    promoteurShort: "Promoteur",
    dailyLife: "Votre quotidien",
    howItWorks: "Comment ça marche",
    features: "Fonctionnalités",
    pricing: "Tarifs",
    createAccount: "Créer un compte",
    existingClient: "Déjà client ?",
    chooseProfile: "Choisir votre profil",
    chooseLanguage: "Choisir la langue",
  },
  en: {
    agent: "Real estate agent",
    agentShort: "Agent",
    promoteur: "Property developer",
    promoteurShort: "Developer",
    dailyLife: "Your daily work",
    howItWorks: "How it works",
    features: "Features",
    pricing: "Pricing",
    createAccount: "Create an account",
    existingClient: "Already a customer?",
    chooseProfile: "Choose your profile",
    chooseLanguage: "Choose language",
  },
} as const;

interface LanguageContextValue {
  language: LanguageCode;
  setLanguage: (language: LanguageCode) => void;
  locale: string;
  direction: "ltr" | "rtl";
  t: (key: TranslationKey) => string;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

const getInitialLanguage = (): LanguageCode => {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (LANGUAGES.some(({ code }) => code === saved)) return saved as LanguageCode;
  } catch {
    // The selector still works when storage is unavailable.
  }
  return "fr";
};

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguageState] = useState<LanguageCode>(getInitialLanguage);
  const current = LANGUAGES.find(({ code }) => code === language) ?? LANGUAGES[0];
  const direction = "ltr";

  useEffect(() => {
    document.documentElement.lang = current.locale;
    document.documentElement.dir = direction;
  }, [current.locale, direction]);

  const value = useMemo<LanguageContextValue>(() => ({
    language,
    locale: current.locale,
    direction,
    setLanguage: (nextLanguage) => {
      setLanguageState(nextLanguage);
      try {
        window.localStorage.setItem(STORAGE_KEY, nextLanguage);
      } catch {
        // Keep the language for this visit when storage is unavailable.
      }
    },
    t: (key) => translations[language][key],
  }), [current.locale, direction, language]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used within LanguageProvider");
  return context;
};
