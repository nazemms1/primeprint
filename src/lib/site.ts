/**
 * Business details shown across the site.
 * Empty values are hidden automatically, so fill them in once confirmed.
 */
export const site = {
  instagram: "primeprint2026",
  /** With country code, e.g. "+963 9xx xxx xxx". Switches quote requests to WhatsApp. */
  whatsapp: "",
  phone: "",
  email: "",
  /** From the shop's Instagram bio. */
  address: {
    ar: "دمشق، شارع خالد بن الوليد، خلف بيتزا الكوخ",
    en: "Khaled Ibn Al-Walid Street, behind Al-Koukh Pizza, Damascus, Syria",
  },
  /** What the map is asked to find. Replace with the exact pin when available. */
  mapQuery: "شارع خالد بن الوليد، دمشق، سوريا",
  /** Used for search engines and link previews. Change it with a custom domain. */
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://primeprint.nazem-msouti.workers.dev",
};

export const instagramUrl = `https://www.instagram.com/${site.instagram}/`;
export const instagramChatUrl = `https://ig.me/m/${site.instagram}`;
export const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.mapQuery)}`;
