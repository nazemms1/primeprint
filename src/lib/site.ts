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
  address: { ar: "", en: "" },
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
};

export const instagramUrl = `https://www.instagram.com/${site.instagram}/`;
export const instagramChatUrl = `https://ig.me/m/${site.instagram}`;
