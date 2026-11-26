export type QuoteRequest = {
  name: string;
  /** A product id, or an empty string while nothing is chosen. */
  product: string;
  quantity: string;
  needsDesign: boolean;
  details: string;
};

export type QuoteErrors = Partial<Record<"name" | "product" | "quantity", true>>;

export type QuoteMessageLabels = {
  intro: string;
  name: string;
  product: string;
  quantity: string;
  design: string;
  designReady: string;
  designNeeded: string;
  details: string;
};

export type QuoteChannel = { type: "whatsapp" | "instagram"; url: string };

/** Reads a quantity typed with Western, Arabic-Indic or Persian digits. */
export function normalizeQuantity(value: string): number | null {
  const western = value
    .trim()
    .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660))
    .replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 0x06f0));

  if (!/^\d+$/.test(western)) return null;
  const quantity = Number(western);
  return quantity > 0 ? quantity : null;
}

export function validateQuote(request: QuoteRequest): QuoteErrors {
  const errors: QuoteErrors = {};
  if (!request.name.trim()) errors.name = true;
  if (!request.product) errors.product = true;
  if (normalizeQuantity(request.quantity) === null) errors.quantity = true;
  return errors;
}

export function buildQuoteMessage(
  request: QuoteRequest,
  labels: QuoteMessageLabels,
  productName: string,
): string {
  const lines = [
    labels.intro,
    "",
    `${labels.name}: ${request.name.trim()}`,
    `${labels.product}: ${productName}`,
    `${labels.quantity}: ${normalizeQuantity(request.quantity)}`,
    `${labels.design}: ${request.needsDesign ? labels.designNeeded : labels.designReady}`,
  ];
  const details = request.details.trim();
  if (details) lines.push(`${labels.details}: ${details}`);
  return lines.join("\n");
}

/** WhatsApp accepts a prefilled message; Instagram only opens the chat. */
export function getQuoteChannel(
  contact: { whatsapp: string; instagram: string },
  message: string,
): QuoteChannel {
  const number = contact.whatsapp.replace(/\D/g, "");
  if (number) {
    return {
      type: "whatsapp",
      url: `https://wa.me/${number}?text=${encodeURIComponent(message)}`,
    };
  }
  return { type: "instagram", url: `https://ig.me/m/${contact.instagram}` };
}
