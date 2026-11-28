import { describe, expect, it } from "vitest";
import { buildRedirects } from "../../config/redirects";

const find = (market: "ru" | "en", source: string) =>
  buildRedirects(market).find((r) => r.source === source);

describe("retired /en landing", () => {
  it.each(["ru", "en"] as const)(
    "%s build permanently redirects /en to the root",
    (market) => {
      expect(find(market, "/en")).toEqual({
        source: "/en",
        destination: "/",
        permanent: true,
      });
      expect(find(market, "/en/:path*")?.destination).toBe("/");
    },
  );
});

describe("retired animation service", () => {
  it.each([
    ["/services/web-animation", "/services"],
    ["/es/services/web-animation", "/es/services"],
    ["/ru/services/web-animation", "/ru/services"],
  ])("EN build sends %s to %s for good", (source, destination) => {
    expect(find("en", source)).toEqual({
      source,
      destination,
      permanent: true,
    });
  });

  it("RU build has no such rule: ludvik4.ru keeps its own /uslugi", () => {
    expect(find("ru", "/services/web-animation")).toBeUndefined();
  });
});

describe("market isolation", () => {
  it.each(["ru", "en"] as const)(
    "%s build has no cross-market blog redirect",
    (market) => {
      expect(find(market, "/blog")).toBeUndefined();
      expect(find(market, "/blog/:path*")).toBeUndefined();
    },
  );

  it("EN redirect targets contain no RU-market host", () => {
    expect(JSON.stringify(buildRedirects("en"))).not.toContain("ludvik4.ru");
  });
});

describe("redirect targets", () => {
  it("every cross-domain destination is an absolute https URL", () => {
    for (const rule of buildRedirects("en")) {
      if (rule.destination.startsWith("/")) continue;
      expect(rule.destination.startsWith("https://")).toBe(true);
    }
  });

  it("no rule redirects a market to its own path (a redirect loop)", () => {
    for (const market of ["ru", "en"] as const) {
      for (const rule of buildRedirects(market)) {
        expect(rule.destination).not.toBe(rule.source);
      }
    }
  });
});
