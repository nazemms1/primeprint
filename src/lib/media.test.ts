import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, test } from "vitest";
import { en } from "@/i18n/dictionaries/en";
import { finishImages, heroImages, productImages } from "./media";

const inPublic = (path: string) =>
  existsSync(fileURLToPath(new URL(`../../public${path}`, import.meta.url)));

describe("photos", () => {
  test("every product has its own photo", () => {
    const products = Object.keys(en.products.items);
    expect(Object.keys(productImages).sort()).toEqual(products.sort());
    expect(new Set(Object.values(productImages)).size).toBe(products.length);
  });

  test("every finishing detail has a photo", () => {
    expect(finishImages).toHaveLength(en.finishes.items.length);
  });

  test("every referenced file exists", () => {
    const paths = [
      ...Object.values(productImages),
      ...finishImages,
      ...Object.values(heroImages).map((image) => image.src),
      "/og.jpg",
    ];
    expect(paths.filter((path) => !inPublic(path))).toEqual([]);
  });
});
