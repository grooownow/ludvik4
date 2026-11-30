import { describe, expect, it } from "vitest";
import {
  languageAlternates,
  localeHomeMetadata,
  localeLayoutMetadata,
  localePageMetadata,
  parseLocaleParam,
} from "./locale-seo";

const meta = { title: "T", description: "D" };

describe("locale SEO", () => {
  it("uses the Spanish campaign artwork in home link previews", () => {
    const home = localeHomeMetadata("es");
    const image = {
      url: "/social/ludvik4-es-link-1200x630.png",
      width: 1200,
      height: 630,
      type: "image/png",
    };
    expect(home.openGraph).toMatchObject({
      url: "/es",
      locale: "es_ES",
      siteName: "Ludvik4",
      images: [image],
    });
    expect(home.twitter).toMatchObject({
      card: "summary_large_image",
      images: [image],
    });
  });

  it("uses the Russian campaign artwork in home link previews", () => {
    const home = localeHomeMetadata("ru");
    const image = {
      url: "/social/ludvik4-ru-link-1200x630.png",
      width: 1200,
      height: 630,
      type: "image/png",
    };
    expect(home.openGraph).toMatchObject({
      url: "/ru",
      locale: "ru_RU",
      images: [image],
    });
    expect(home.twitter).toMatchObject({ images: [image] });
  });

  it("keeps the campaign artwork out of the English home and subpages", () => {
    expect(localeHomeMetadata("en")).toEqual({});
    expect(localeLayoutMetadata("ru").openGraph).not.toHaveProperty("images");
    expect(localeLayoutMetadata("es").openGraph).not.toHaveProperty("images");
    expect(
      localePageMetadata("es", "/about", meta).openGraph,
    ).not.toHaveProperty("images");
  });

  it("links English, Spanish and Russian with hreflang, x-default to English", () => {
    expect(languageAlternates("/services")).toEqual({
      languages: {
        en: "/services",
        es: "/es/services",
        ru: "/ru/services",
        "x-default": "/services",
      },
    });
  });

  it("gives a translated case page its cover as share image, like EN", () => {
    const page = localePageMetadata("es", "/work/gridfin", {
      ...meta,
      images: ["/cases/gridfin/es/cover.webp"],
    });
    expect(page.openGraph).toMatchObject({
      images: ["/cases/gridfin/es/cover.webp"],
      locale: "es_ES",
    });
  });

  it("indexes Spanish pages, canonical to themselves", () => {
    const page = localePageMetadata("es", "/about", meta);
    expect(page.alternates?.canonical).toBe("/es/about");
    expect(page.alternates?.languages).toMatchObject({ es: "/es/about" });
    expect(page.robots).toBeUndefined();
  });

  // Opened for search by the owner on 2026-11-30 (it was noindex before).
  it("indexes Russian pages too, canonical to themselves, in hreflang", () => {
    const page = localePageMetadata("ru", "/about", meta);
    expect(page.alternates?.canonical).toBe("/ru/about");
    expect(page.alternates?.languages).toMatchObject({
      en: "/about",
      es: "/es/about",
      ru: "/ru/about",
    });
    expect(page.robots).toBeUndefined();
    expect(localeLayoutMetadata("ru").robots).toMatchObject({ index: true });
    expect(localeLayoutMetadata("ru").alternates?.languages).toMatchObject({
      ru: "/ru",
    });
    expect(localeLayoutMetadata("es").robots).toMatchObject({ index: true });
  });

  it("does not let the root template repeat the brand in the home title", () => {
    expect(localeLayoutMetadata("es").title).toMatchObject({
      absolute: expect.stringMatching(/Ludvik4$/),
      template: "%s · Ludvik4",
    });
  });

  it("accepts only the enabled language prefixes", () => {
    expect(parseLocaleParam("es")).toBe("es");
    expect(parseLocaleParam("ru")).toBe("ru");
    expect(parseLocaleParam("en")).toBeNull();
    expect(parseLocaleParam("fr")).toBeNull();
    expect(parseLocaleParam(undefined)).toBeNull();
  });
});
