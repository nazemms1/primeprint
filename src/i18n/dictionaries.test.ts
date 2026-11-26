import { describe, expect, test } from "vitest";
import { ar } from "./dictionaries/ar";
import { en } from "./dictionaries/en";

/** Flattens a dictionary into "a.b.0.c" -> value pairs. */
function flatten(value: unknown, path = ""): [string, unknown][] {
  if (value && typeof value === "object") {
    return Object.entries(value).flatMap(([key, child]) =>
      flatten(child, path ? `${path}.${key}` : key),
    );
  }
  return [[path, value]];
}

const english = flatten(en);
const arabic = flatten(ar);

describe("translations", () => {
  test("Arabic and English have exactly the same entries", () => {
    expect(arabic.map(([key]) => key).sort()).toEqual(
      english.map(([key]) => key).sort(),
    );
    expect(english.length).toBeGreaterThan(50);
  });

  test("no entry is left empty", () => {
    const empty = [...english, ...arabic].filter(
      ([, value]) => typeof value !== "string" || value.trim() === "",
    );
    expect(empty).toEqual([]);
  });

  test("every Arabic entry is really written in Arabic", () => {
    // The switcher shows the other language in its own script.
    const allowedLatin = new Set(["nav.otherLanguage"]);
    const untranslated = arabic.filter(
      ([key, value]) =>
        !allowedLatin.has(key) && !/[؀-ۿ]/.test(String(value)),
    );
    expect(untranslated).toEqual([]);
  });

  test("no English entry contains Arabic text", () => {
    const mixed = english.filter(
      ([key, value]) =>
        key !== "nav.otherLanguage" && /[؀-ۿ]/.test(String(value)),
    );
    expect(mixed).toEqual([]);
  });
});
