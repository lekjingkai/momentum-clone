import { render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import Dashboard from "./Dashboard";

function stubFetch(handler: (url: string) => Response | Promise<Response>) {
  vi.stubGlobal("fetch", vi.fn((input: RequestInfo | URL) => Promise.resolve(handler(String(input)))));
}

describe("Dashboard", () => {
  beforeEach(() => vi.stubEnv("VITE_API_BASE", "https://proxy.test"));
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.unstubAllEnvs();
  });

  it("falls back to the placeholder photo when Pexels fails", async () => {
    stubFetch(() => new Response("{}", { status: 500 }));
    render(<Dashboard />);
    const author = await screen.findByRole("link", { name: "Michael Block" });
    expect(author).toHaveAttribute("href", "https://www.pexels.com/@michael-block-1691617");
  });

  it("credits the fetched photo's photographer", async () => {
    const photo = {
      url: "https://www.pexels.com/photo/1",
      photographer: "Jane Doe",
      photographer_url: "https://www.pexels.com/@jane",
      src: { large2x: "https://images.pexels.com/1.jpg" },
    };
    stubFetch((url) => (url === "https://proxy.test/photo" ? Response.json({ photos: [photo] }) : new Response("{}", { status: 500 })));
    render(<Dashboard />);
    expect(await screen.findByRole("link", { name: "Jane Doe" })).toHaveAttribute("href", "https://www.pexels.com/@jane");
    expect(screen.getByRole("link", { name: "View photo on Pexels" })).toHaveAttribute("href", "https://www.pexels.com/photo/1");
  });
});
