import { readFileSync } from "node:fs";
import { join } from "node:path";
import { afterEach, describe, expect, it, vi } from "vitest";

const publicPng = (name: string) =>
  readFileSync(join(process.cwd(), "public", "social", name));

async function serve(market: "ru" | "en") {
  vi.resetModules();
  vi.stubEnv("SITE_MARKET", market);
  const route = await import("./opengraph-image");
  const res = await route.default();
  return { route, res, bytes: Buffer.from(await res.arrayBuffer()) };
}

describe("root opengraph-image", () => {
  afterEach(() => vi.unstubAllEnvs());

  it("serves the English link artwork byte for byte on ludvik4.dev", async () => {
    const { route, res, bytes } = await serve("en");
    expect(res.headers.get("content-type")).toBe("image/png");
    expect(bytes.equals(publicPng("ludvik4-en-link-1200x630.png"))).toBe(true);
    expect(route.size).toEqual({ width: 1200, height: 630 });
    expect(route.alt).toMatch(/^Ludvik4 Digital Agency/);
  });

  it("serves the Russian link artwork for the RU market", async () => {
    const { bytes } = await serve("ru");
    expect(bytes.equals(publicPng("ludvik4-ru-link-1200x630.png"))).toBe(true);
  });
});
