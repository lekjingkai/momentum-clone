// @vitest-environment node
import { afterEach, describe, expect, it, vi } from "vitest";
import worker, { type Env } from "./index";

const ORIGIN = "https://lekjingkai.github.io";

function makeEnv(allowed = true): Env {
  return {
    PEXELS_KEY: "pexels-secret",
    RAPID_KEY: "rapid-secret",
    OPENWEATHER_KEY: "weather-secret",
    ALLOWED_ORIGINS: `${ORIGIN},http://localhost:5173`,
    LIMITER: { limit: vi.fn(() => Promise.resolve({ success: allowed })) },
  };
}

function call(path: string, env = makeEnv(), origin = ORIGIN) {
  return worker.fetch(new Request(`https://proxy.test${path}`, { headers: { Origin: origin } }), env);
}

function stubUpstream(response: () => Response) {
  const mock = vi.fn<(url: string, init?: RequestInit) => Promise<Response>>(() => Promise.resolve(response()));
  vi.stubGlobal("fetch", mock);
  return mock;
}

describe("proxy worker", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("rejects other origins without calling upstream", async () => {
    const upstream = stubUpstream(() => Response.json({}));
    expect((await call("/quote", makeEnv(), "https://evil.example")).status).toBe(403);
    expect(upstream).not.toHaveBeenCalled();
  });

  it("adds the Pexels key server-side", async () => {
    const upstream = stubUpstream(() => Response.json({ photos: [] }));
    const response = await call("/photo");
    expect(response.status).toBe(200);
    expect(response.headers.get("Access-Control-Allow-Origin")).toBe(ORIGIN);
    const [url, init] = upstream.mock.calls[0]!;
    expect(url).toContain("https://api.pexels.com/v1/search?");
    expect(init?.headers).toEqual({ Authorization: "pexels-secret" });
  });

  it("validates and rounds weather coordinates", async () => {
    const upstream = stubUpstream(() => Response.json({}));
    for (const path of ["/weather", "/weather?lat=&lon=1", "/weather?lat=91&lon=0", "/weather?lat=abc&lon=0"]) {
      expect((await call(path)).status).toBe(400);
    }
    expect(upstream).not.toHaveBeenCalled();

    await call("/weather?lat=1.3521&lon=103.8198&appid=mine");
    const url = new URL(upstream.mock.calls[0]![0]);
    expect(url.searchParams.get("lat")).toBe("1.35");
    expect(url.searchParams.get("lon")).toBe("103.82");
    expect(url.searchParams.get("appid")).toBe("weather-secret");
  });

  it("hides upstream errors", async () => {
    stubUpstream(() => new Response("bad key rapid-secret", { status: 401 }));
    const response = await call("/quote");
    expect(response.status).toBe(502);
    expect(await response.text()).toBe("Upstream request failed");
  });

  it("enforces the rate limit", async () => {
    const upstream = stubUpstream(() => Response.json({}));
    expect((await call("/quote", makeEnv(false))).status).toBe(429);
    expect(upstream).not.toHaveBeenCalled();
  });

  it("returns 404 for unknown paths", async () => {
    expect((await call("/constructor")).status).toBe(404);
  });
});
