export interface Env {
  PEXELS_KEY: string;
  RAPID_KEY: string;
  OPENWEATHER_KEY: string;
  // comma-separated list of sites allowed to call this Worker
  ALLOWED_ORIGINS: string;
  LIMITER: RateLimit;
}

const PHOTO_QUERIES = ["ocean", "forest", "beach", "mountain", "frozen", "outdoors", "clouds", "night sky", "space", "universe"];

interface Upstream {
  url: string;
  headers?: Record<string, string>;
  // seconds to cache the upstream response; 0 disables caching
  cacheTtl: number;
}

// Each route builds its own upstream request, so callers can't choose the target URL.
const ROUTES: Record<string, (params: URLSearchParams, env: Env) => Upstream | null> = {
  "/photo": (_params, env) => {
    const query = PHOTO_QUERIES[Math.floor(Math.random() * PHOTO_QUERIES.length)]!;
    const search = new URLSearchParams({ query, per_page: "20", orientation: "landscape" });
    return {
      url: `https://api.pexels.com/v1/search?${search}`,
      headers: { Authorization: env.PEXELS_KEY },
      cacheTtl: 3600,
    };
  },

  "/quote": (_params, env) => ({
    url: "https://quotes15.p.rapidapi.com/quotes/random/",
    headers: { "x-rapidapi-key": env.RAPID_KEY, "x-rapidapi-host": "quotes15.p.rapidapi.com" },
    cacheTtl: 0,
  }),

  "/weather": (params, env) => {
    const lat = parseCoordinate(params.get("lat"), 90);
    const lon = parseCoordinate(params.get("lon"), 180);
    if (lat === null || lon === null) return null;
    // two decimals is about 1 km, which lets nearby requests share a cache entry
    const search = new URLSearchParams({ lat: lat.toFixed(2), lon: lon.toFixed(2), units: "metric", appid: env.OPENWEATHER_KEY });
    return { url: `https://api.openweathermap.org/data/2.5/weather?${search}`, cacheTtl: 600 };
  },
};

function parseCoordinate(value: string | null, limit: number): number | null {
  if (value === null || value.trim() === "") return null;
  const number = Number(value);
  return Number.isFinite(number) && Math.abs(number) <= limit ? number : null;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const origin = request.headers.get("Origin") ?? "";
    if (!env.ALLOWED_ORIGINS.split(",").includes(origin)) {
      return new Response("Forbidden", { status: 403 });
    }

    const headers = { "Access-Control-Allow-Origin": origin, Vary: "Origin" };
    const reply = (body: string, status: number) => new Response(body, { status, headers });

    if (request.method !== "GET") return reply("Method not allowed", 405);

    const url = new URL(request.url);
    const route = Object.hasOwn(ROUTES, url.pathname) ? ROUTES[url.pathname] : undefined;
    if (!route) return reply("Not found", 404);

    const { success } = await env.LIMITER.limit({ key: request.headers.get("CF-Connecting-IP") ?? "unknown" });
    if (!success) return reply("Too many requests", 429);

    const upstream = route(url.searchParams, env);
    if (!upstream) return reply("Bad request", 400);

    try {
      const response = await fetch(upstream.url, {
        headers: upstream.headers,
        // only successful responses are cached, so errors are retried
        ...(upstream.cacheTtl > 0 && {
          cf: { cacheEverything: true, cacheTtlByStatus: { "200-299": upstream.cacheTtl, "300-599": 0 } },
        }),
      });
      // upstream error bodies and headers are not passed on to the browser
      if (!response.ok) return reply("Upstream request failed", 502);
      return new Response(response.body, {
        headers: { ...headers, "Content-Type": "application/json", "Cache-Control": "no-store" },
      });
    } catch {
      return reply("Upstream request failed", 502);
    }
  },
};
