import { describe, expect, test } from "vitest";
import worker from "./index";

/** Stands in for Cloudflare's static file binding. */
const env = {
  ASSETS: {
    fetch: async (request: Request) =>
      new Response(`file:${new URL(request.url).pathname}`),
  },
};

const visit = (path: string, headers: Record<string, string> = {}) =>
  worker.fetch(new Request(`https://shop.example${path}`, { headers }), env);

describe("front page", () => {
  test("sends an English browser to the English page", async () => {
    const response = await visit("/", { "accept-language": "en-US,en;q=0.9" });
    expect(response.status).toBe(302);
    expect(response.headers.get("location")).toBe("https://shop.example/en");
  });

  test("defaults to Arabic", async () => {
    const response = await visit("/");
    expect(response.headers.get("location")).toBe("https://shop.example/ar");
  });

  test("remembers the visitor's saved language", async () => {
    const response = await visit("/", {
      "accept-language": "ar",
      cookie: "theme=x; NEXT_LOCALE=en",
    });
    expect(response.headers.get("location")).toBe("https://shop.example/en");
  });

  test("keeps campaign parameters and is never cached", async () => {
    const response = await visit("/?utm_source=ig");
    expect(response.headers.get("location")).toBe(
      "https://shop.example/ar?utm_source=ig",
    );
    expect(response.headers.get("cache-control")).toBe("private, no-store");
  });
});

describe("other addresses", () => {
  test("are served from the static files", async () => {
    const response = await visit("/en");
    expect(await response.text()).toBe("file:/en");
  });
});
