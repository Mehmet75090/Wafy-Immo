import { useEffect, useState } from "react";
import { useLanguage, type LanguageCode } from "@/contexts/LanguageContext";

type TranslationDictionary = Record<string, string>;

const dictionaryLoaders: Record<Exclude<LanguageCode, "fr">, () => Promise<{ default: TranslationDictionary }>> = {
  en: () => import("@/data/translations/en.json"),
  ar: () => import("@/data/translations/ar.json"),
  es: () => import("@/data/translations/es.json"),
  nl: () => import("@/data/translations/nl.json"),
  it: () => import("@/data/translations/it.json"),
};

const TRANSLATABLE_ATTRIBUTES = ["alt", "title", "placeholder", "aria-label", "content"] as const;
const originalTexts = new WeakMap<Text, string>();
const appliedTexts = new WeakMap<Text, string>();
const originalAttributes = new WeakMap<Element, Partial<Record<(typeof TRANSLATABLE_ATTRIBUTES)[number], string>>>();
const appliedAttributes = new WeakMap<Element, Partial<Record<(typeof TRANSLATABLE_ATTRIBUTES)[number], string>>>();

const normalize = (value: string) => value.replace(/\s+/g, " ").trim();

const translatedValue = (original: string, language: LanguageCode, dictionary: TranslationDictionary) => {
  const source = normalize(original);
  if (!source || !/[A-Za-zÀ-ÿ]/.test(source)) return original;
  if (language === "fr") return original;
  const translated = dictionary[source];
  if (!translated) return original;

  const leading = original.match(/^\s*/)?.[0] ?? "";
  const trailing = original.match(/\s*$/)?.[0] ?? "";
  return `${leading}${translated}${trailing}`;
};

const shouldSkip = (element: Element | null) => {
  if (!element) return true;
  if (["SCRIPT", "STYLE", "SVG", "NOSCRIPT"].includes(element.tagName)) return true;
  return Boolean(element.closest("[data-no-translate]"));
};

const SiteTranslator = () => {
  const { language } = useLanguage();
  const [dictionary, setDictionary] = useState<TranslationDictionary>({});

  useEffect(() => {
    let active = true;
    setDictionary({});
    if (language === "fr") return () => { active = false; };

    dictionaryLoaders[language]().then((module) => {
      if (active) setDictionary(module.default);
    });
    return () => { active = false; };
  }, [language]);

  useEffect(() => {
    let frame = 0;

    const translateText = (node: Text) => {
      if (shouldSkip(node.parentElement)) return;
      const current = node.nodeValue ?? "";
      if (!originalTexts.has(node) || (appliedTexts.has(node) && appliedTexts.get(node) !== current)) {
        originalTexts.set(node, current);
      }
      const original = originalTexts.get(node) ?? "";
      const next = language === "fr" ? original : translatedValue(original, language, dictionary);
      if (current !== next) node.nodeValue = next;
      appliedTexts.set(node, next);
    };

    const translateAttributes = (element: Element) => {
      if (shouldSkip(element)) return;
      const originals = originalAttributes.get(element) ?? {};
      const applied = appliedAttributes.get(element) ?? {};
      for (const attribute of TRANSLATABLE_ATTRIBUTES) {
        const current = element.getAttribute(attribute);
        if (current === null) continue;
        if (!(attribute in originals) || (attribute in applied && applied[attribute] !== current)) {
          originals[attribute] = current;
        }
        const original = originals[attribute] ?? "";
        const next = language === "fr" ? original : translatedValue(original, language, dictionary);
        if (current !== next) element.setAttribute(attribute, next);
        applied[attribute] = next;
      }
      originalAttributes.set(element, originals);
      appliedAttributes.set(element, applied);
    };

    const translatePage = () => {
      frame = 0;
      const walker = document.createTreeWalker(document.documentElement, NodeFilter.SHOW_TEXT, {
        acceptNode(node) {
          return shouldSkip(node.parentElement) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
        },
      });
      let node: Node | null;
      while ((node = walker.nextNode())) translateText(node as Text);

      document.querySelectorAll("meta[name],meta[property],[alt],[title],[placeholder],[aria-label]").forEach(translateAttributes);
    };

    const scheduleTranslation = () => {
      if (!frame) frame = window.requestAnimationFrame(translatePage);
    };

    translatePage();
    if (language === "fr") return;

    const observer = new MutationObserver(scheduleTranslation);
    observer.observe(document.documentElement, {
      subtree: true,
      childList: true,
      characterData: true,
      attributes: true,
      attributeFilter: [...TRANSLATABLE_ATTRIBUTES],
    });
    return () => {
      observer.disconnect();
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [dictionary, language]);

  return null;
};

export default SiteTranslator;
