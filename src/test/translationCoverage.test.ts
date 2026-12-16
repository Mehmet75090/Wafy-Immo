import { describe, expect, it } from "vitest";
import en from "@/data/translations/en.json";

describe("Couverture des langues du site", () => {
  const dictionaries = { en };
  const sourceKeys = Object.keys(en).sort();

  for (const [language, dictionary] of Object.entries(dictionaries)) {
    it(`fournit la même couverture complète pour ${language}`, () => {
      expect(sourceKeys.length).toBeGreaterThan(1300);
      expect(Object.keys(dictionary).sort()).toEqual(sourceKeys);
      expect(Object.values(dictionary).every((value) => typeof value === "string" && value.trim().length > 0)).toBe(true);
    });
  }
});