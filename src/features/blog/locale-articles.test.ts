import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { TRANSLATED_BLOG_SLUGS } from "@/lib/i18n";
import {
  getAllArticles,
  getLocaleArticleDir,
  getPublishedArticlesForLocale,
} from "./articles";

// ludvik4.dev's blog in Spanish and Russian: every English article has both
// translations, with the English structure, links and cover; a translation
// is published only together with its twin and its slug in
// TRANSLATED_BLOG_SLUGS (src/lib/i18n.ts), which turns on its routing.

const en = getAllArticles(getLocaleArticleDir("en"));
const raw = (locale: "en" | "es" | "ru", slug: string) =>
  fs.readFileSync(
    path.join(getLocaleArticleDir(locale), `${slug}.mdx`),
    "utf8",
  );

/** Headings, list items, links and code fences: the shape of an article. */
function shape(source: string) {
  const body = source.replace(/^---[\s\S]*?---/, "");
  const count = (re: RegExp) => (body.match(re) ?? []).length;
  return {
    h2: count(/^## /gm),
    h3: count(/^### /gm),
    links: count(/\]\(/g),
    fences: count(/^```/gm),
  };
}

/** Link targets of an article, with the one allowed Gridfin change undone. */
function links(source: string, locale: "en" | "es" | "ru") {
  return [...source.matchAll(/\]\(([^)\s]+)\)/g)].map(([, href]) =>
    locale === "es" ? href!.replace("/gridfin/es", "/gridfin/en") : href!,
  );
}

describe.each(["es", "ru"] as const)("%s blog translations", (locale) => {
  const translated = getAllArticles(getLocaleArticleDir(locale));

  it("translate every English article, and nothing else", () => {
    expect(translated.map((a) => a.slug).sort()).toEqual(
      en.map((a) => a.slug).sort(),
    );
  });

  it("keep the English date, cover, structure and link targets", () => {
    for (const article of translated) {
      const source = en.find((a) => a.slug === article.slug)!;
      expect(article.date, article.slug).toBe(source.date);
      expect(article.cover, article.slug).toBe(source.cover);
      expect(Boolean(article.coverAlt)).toBe(Boolean(source.coverAlt));
      expect(article.coverAlt).not.toBe(source.coverAlt ?? "");
      expect(article.title, article.slug).not.toBe(source.title);
      expect(shape(raw(locale, article.slug)), article.slug).toEqual(
        shape(raw("en", article.slug)),
      );
      expect(links(raw(locale, article.slug), locale), article.slug).toEqual(
        links(raw("en", article.slug), "en"),
      );
    }
  });

  it("never mention the blocked messenger or browser", () => {
    for (const article of translated) {
      expect(raw(locale, article.slug)).not.toMatch(
        /\bMAX\b|\bМАКС\b|max\.ru|Yandex Browser|Яндекс[ .]Браузер/,
      );
    }
  });
});

describe("the Russian blog translations of ludvik4.dev", () => {
  it("carry nothing Russia-specific: the EU offer in Russian", () => {
    for (const article of getAllArticles(getLocaleArticleDir("ru"))) {
      expect(raw("ru", article.slug), article.slug).not.toMatch(
        /152-ФЗ|Роскомнадзор|РКН|₽|руб\.|рубл|1С|Битрикс|Bitrix|\bVK\b|ВКонтакте|Авито|Яндекс|Yandex|самозанят|НПД/i,
      );
    }
  });
});

describe("TRANSLATED_BLOG_SLUGS", () => {
  const published = (locale: "es" | "ru") =>
    getPublishedArticlesForLocale(locale)
      .map((a) => a.slug)
      .sort();

  it("lists exactly the articles published in both Spanish and Russian", () => {
    expect([...TRANSLATED_BLOG_SLUGS].sort()).toEqual(published("es"));
    expect(published("ru")).toEqual(published("es"));
  });

  it("lists only articles that are published in English", () => {
    const english = getPublishedArticlesForLocale("en").map((a) => a.slug);
    for (const slug of TRANSLATED_BLOG_SLUGS) {
      expect(english).toContain(slug);
    }
  });
});
