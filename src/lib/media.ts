import type { ProductId } from "@/i18n/get-dictionary";

/**
 * Photos of real work, taken from the shop's Instagram page.
 * To replace one, drop a new file in public/work and update its path here.
 */
export const productImages: Record<ProductId, string> = {
  bags: "/work/bags.webp",
  businessCards: "/work/business-cards.webp",
  posters: "/work/posters.webp",
  boxes: "/work/boxes.webp",
  hangTags: "/work/hang-tags.webp",
  commercial: "/work/prints.webp",
};

/** Same order as the "finishes" entries in the dictionaries. */
export const finishImages = [
  "/work/finish-foil.webp",
  "/work/finish-die-cut.webp",
  "/work/finish-lamination.webp",
  "/work/finish-handles.webp",
];

export const heroImages = {
  bags: { src: "/work/hero-bags.webp", width: 720, height: 960 },
  printer: { src: "/work/hero-printer.webp", width: 640, height: 480 },
  foil: { src: "/work/hero-foil.webp", width: 720, height: 540 },
};
