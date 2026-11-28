import { describe, expect, it } from "vitest";
import {
  getInternationalPricingService,
  internationalOrderPrefills,
  internationalPricingCatalog,
  internationalPricingServices,
} from "./international-pricing";

const prices = (slug: string) =>
  getInternationalPricingService(slug)!.packages.map((p) => p.price);

describe("international pricing", () => {
  it("carries the owner's prices", () => {
    expect(prices("landing-pages")).toEqual(["€300", "€550", "€850"]);
    expect(prices("website-packages")).toEqual(["€800", "€1,350", "€2,200"]);
    expect(prices("web-apps")).toEqual([
      "from €2,500",
      "from €5,000",
      "from €9,000",
    ]);
    expect(prices("automation-packages")).toEqual([
      "€600",
      "€1,500",
      "from €3,000",
    ]);
  });

  it("sells four services: animation is no longer one", () => {
    expect(internationalPricingServices.map((s) => s.slug)).toEqual([
      "landing-pages",
      "website-packages",
      "web-apps",
      "automation-packages",
    ]);
    expect(getInternationalPricingService("web-apps")!.name).toBe(
      "Apps and digital services",
    );
    expect(Object.keys(internationalOrderPrefills)).not.toContain(
      "web-animation",
    );
  });

  it("derives each 'from' price from the first package, without doubling", () => {
    expect(getInternationalPricingService("web-apps")!.from).toBe(
      "from €2,500",
    );
    expect(getInternationalPricingService("landing-pages")!.from).toBe(
      "from €300",
    );
  });

  it("shows each card's total with 21% VAT, and no extra VAT line", () => {
    expect(internationalPricingCatalog.vat?.cardTotal?.("€350")).toBe(
      "€423.50 incl. VAT",
    );
    expect(internationalPricingCatalog.vat?.line).toBeUndefined();
  });

  it("keeps VAT wording out of the package data itself", () => {
    for (const s of internationalPricingServices) {
      for (const p of s.packages) {
        expect(JSON.stringify(p)).not.toMatch(/VAT|IVA|tax/i);
      }
    }
  });

  it("runs no launch offers: no struck-out prices, no deadlines", () => {
    for (const s of internationalPricingServices) {
      for (const p of s.packages) {
        expect(p.oldPrice, `${s.slug}/${p.name}`).toBeUndefined();
        expect(p.promo, `${s.slug}/${p.name}`).toBeUndefined();
      }
    }
  });

  it("offers legal templates in every package of sites and apps", () => {
    for (const slug of ["landing-pages", "website-packages", "web-apps"]) {
      expect(
        getInternationalPricingService(slug)!.everywhere.join(" "),
      ).toMatch(/legal pages/);
    }
  });

  it("links related pages and order buttons to real services", () => {
    const hrefs = internationalPricingServices.map((s) =>
      internationalPricingCatalog.href(s.id),
    );
    for (const s of internationalPricingServices) {
      for (const r of s.related ?? []) expect(hrefs).toContain(r.href);
    }
    const s = internationalPricingServices[0]!;
    expect(internationalPricingCatalog.orderHref!(s, s.packages[1]!)).toBe(
      "/contact?service=landing-pages&package=plus",
    );
    expect(internationalOrderPrefills["landing-pages/plus"]).toBe(
      "I'd like the Plus package: Landing pages (€550).",
    );
  });
});
