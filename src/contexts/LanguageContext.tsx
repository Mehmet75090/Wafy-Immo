import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

export const LANGUAGES = [
  { code: "fr", nativeName: "Français", locale: "fr-FR" },
  { code: "en", nativeName: "English", locale: "en-GB" },
  { code: "ar", nativeName: "العربية", locale: "ar-MA" },
  { code: "es", nativeName: "Español", locale: "es-ES" },
  { code: "nl", nativeName: "Nederlands", locale: "nl-NL" },
  { code: "it", nativeName: "Italiano", locale: "it-IT" },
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
  ar: {
    agent: "وكيل عقاري",
    agentShort: "وكيل",
    promoteur: "مطور عقاري",
    promoteurShort: "مطور",
    dailyLife: "يومك المهني",
    howItWorks: "كيف يعمل",
    features: "المميزات",
    pricing: "الأسعار",
    createAccount: "إنشاء حساب",
    existingClient: "لديك حساب؟",
    chooseProfile: "اختر ملفك المهني",
    chooseLanguage: "اختر اللغة",
  },
  es: {
    agent: "Agente inmobiliario",
    agentShort: "Agente",
    promoteur: "Promotor inmobiliario",
    promoteurShort: "Promotor",
    dailyLife: "Tu día a día",
    howItWorks: "Cómo funciona",
    features: "Funciones",
    pricing: "Precios",
    createAccount: "Crear una cuenta",
    existingClient: "¿Ya eres cliente?",
    chooseProfile: "Elige tu perfil",
    chooseLanguage: "Elegir idioma",
  },
  nl: {
    agent: "Vastgoedmakelaar",
    agentShort: "Makelaar",
    promoteur: "Vastgoedontwikkelaar",
    promoteurShort: "Ontwikkelaar",
    dailyLife: "Jouw werkdag",
    howItWorks: "Hoe het werkt",
    features: "Functies",
    pricing: "Prijzen",
    createAccount: "Account aanmaken",
    existingClient: "Al klant?",
    chooseProfile: "Kies je profiel",
    chooseLanguage: "Kies een taal",
  },
  it: {
    agent: "Agente immobiliare",
    agentShort: "Agente",
    promoteur: "Promotore immobiliare",
    promoteurShort: "Promotore",
    dailyLife: "Il tuo lavoro quotidiano",
    howItWorks: "Come funziona",
    features: "Funzionalità",
    pricing: "Prezzi",
    createAccount: "Crea un account",
    existingClient: "Sei già cliente?",
    chooseProfile: "Scegli il tuo profilo",
    chooseLanguage: "Scegli la lingua",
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
  const direction = language === "ar" ? "rtl" : "ltr";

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
