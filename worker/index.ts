import { LOCALE_COOKIE, matchLocale } from "../src/i18n/config";

type Env = { ASSETS: { fetch: (request: Request) => Promise<Response> } };

/**
 * Cloudflare Worker in front of the static export. It only has one job:
 * send the bare address "/" to the visitor's language.
 */
const worker = {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    if (url.pathname !== "/") return env.ASSETS.fetch(request);

    const saved = new RegExp(`(?:^|;\\s*)${LOCALE_COOKIE}=([^;]+)`).exec(
      request.headers.get("cookie") ?? "",
    )?.[1];
    url.pathname = `/${matchLocale(saved, request.headers.get("accept-language"))}`;

    return new Response(null, {
      status: 302,
      headers: {
        location: url.toString(),
        // The answer depends on the visitor, so no shared caching.
        "cache-control": "private, no-store",
      },
    });
  },
};

export default worker;
