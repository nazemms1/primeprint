import { describe, expect, test } from "vitest";
import {
  buildQuoteMessage,
  getQuoteChannel,
  normalizeQuantity,
  validateQuote,
  type QuoteRequest,
} from "./quote";

const request: QuoteRequest = {
  name: "Sami",
  product: "businessCards",
  quantity: "500",
  needsDesign: true,
  details: "Matte lamination",
};

const labels = {
  intro: "Hello, I would like a quote",
  name: "Name",
  product: "Product",
  quantity: "Quantity",
  design: "Design",
  designReady: "I have a file",
  designNeeded: "I need design",
  details: "Details",
};

describe("normalizeQuantity", () => {
  test("accepts Western, Arabic-Indic and Persian digits", () => {
    expect(normalizeQuantity(" 500 ")).toBe(500);
    expect(normalizeQuantity("٥٠٠")).toBe(500);
    expect(normalizeQuantity("۵۰۰")).toBe(500);
  });

  test("rejects anything that is not a positive whole number", () => {
    for (const value of ["", "0", "-5", "1.5", "many", "5e3"]) {
      expect(normalizeQuantity(value)).toBeNull();
    }
  });
});

describe("validateQuote", () => {
  test("a complete request has no errors", () => {
    expect(validateQuote(request)).toEqual({});
  });

  test("reports every missing required field", () => {
    expect(
      validateQuote({ ...request, name: "  ", product: "", quantity: "0" }),
    ).toEqual({ name: true, product: true, quantity: true });
  });
});

describe("buildQuoteMessage", () => {
  test("lists the order line by line", () => {
    expect(buildQuoteMessage(request, labels, "Business cards")).toBe(
      [
        "Hello, I would like a quote",
        "",
        "Name: Sami",
        "Product: Business cards",
        "Quantity: 500",
        "Design: I need design",
        "Details: Matte lamination",
      ].join("\n"),
    );
  });

  test("leaves out empty details", () => {
    const message = buildQuoteMessage(
      { ...request, details: "   ", needsDesign: false },
      labels,
      "Business cards",
    );
    expect(message).not.toContain("Details");
    expect(message).toContain("Design: I have a file");
  });
});

describe("getQuoteChannel", () => {
  test("uses WhatsApp with the message when a number is configured", () => {
    expect(
      getQuoteChannel(
        { whatsapp: "+963 999-000-111", instagram: "shop" },
        "a b\nc",
      ),
    ).toEqual({
      type: "whatsapp",
      url: "https://wa.me/963999000111?text=a%20b%0Ac",
    });
  });

  test("falls back to an Instagram direct message without a number", () => {
    expect(getQuoteChannel({ whatsapp: "", instagram: "shop" }, "hi")).toEqual({
      type: "instagram",
      url: "https://ig.me/m/shop",
    });
  });
});
