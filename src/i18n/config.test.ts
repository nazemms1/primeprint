import { describe, expect, test } from "vitest";
import { getDirection, getOtherLocale, isLocale, matchLocale } from "./config";

describe("locales", () => {
  test("only Arabic and English are supported", () => {
    expect(isLocale("ar")).toBe(true);
    expect(isLocale("en")).toBe(true);
    expect(isLocale("fr")).toBe(false);
    expect(isLocale("toString")).toBe(false);
  });

  test("Arabic reads right to left and English left to right", () => {
    expect(getDirection("ar")).toBe("rtl");
    expect(getDirection("en")).toBe("ltr");
  });

  test("the language switch points to the other language", () => {
    expect(getOtherLocale("ar")).toBe("en");
    expect(getOtherLocale("en")).toBe("ar");
  });
});

describe("matchLocale", () => {
  test("a saved choice wins over the browser language", () => {
    expect(matchLocale("en", "ar-SY,ar;q=0.9")).toBe("en");
  });

  test("follows the highest quality supported browser language", () => {
    expect(matchLocale(undefined, "fr-FR,en;q=0.5,ar;q=0.8")).toBe("ar");
    expect(matchLocale(undefined, "en-US,en;q=0.9")).toBe("en");
  });

  test("falls back to Arabic when nothing matches", () => {
    expect(matchLocale(undefined, "fr-FR,de;q=0.8")).toBe("ar");
    expect(matchLocale(undefined, null)).toBe("ar");
    expect(matchLocale("xx", "")).toBe("ar");
  });

  test("ignores languages the browser explicitly refuses", () => {
    expect(matchLocale(undefined, "en;q=0,fr")).toBe("ar");
  });
});
