import type { Metadata } from "next";
import { z } from "zod";
import {
  enabledLocales,
  type Locale,
  localizeHref,
  prefixedLocales,
} from "@/lib/i18n";
import { getLocaleBundle } from "./locale-content";
import { SHARE_IMAGES } from "./share-images";
import type { PageMeta } from "./ui-copy";

// Search surfaces of ludvik4.dev's languages
// (docs/superpowers/specs/2026-10-31-multilingual-dev-design.md → Search):
// - every enabled language (EN, ES, RU) is indexed, in the sitemap, and
//   linked to its twins with hreflang (x-default → EN). The owner opened /ru
//   for search on 2026-11-30: ludvik4.dev is the site being promoted, so its
//   Russian pages no longer stay hidden behind ludvik4.ru.

/** The `[locale]` route segment, validated: only the enabled prefixes. */
export function parseLocaleParam(value: unknown): Exclude<Locale, "en"> | null {
  const parsed = z
    .enum(
      prefixedLocales() as [Exclude<Locale, "en">, ...Exclude<Locale, "en">[]],
    )
    .safeParse(value);
  return parsed.success ? parsed.data : null;
}

/** Languages that are indexed and appear in hreflang: every enabled one. */
function indexedLocales(): Locale[] {
  return enabledLocales();
}

/** hreflang alternates for an English path that has translations. */
export function languageAlternates(path: string) {
  return {
    languages: {
      ...Object.fromEntries(
        indexedLocales().map((locale) => [locale, localizeHref(locale, path)]),
      ),
      "x-default": path,
    },
  };
}

/** Whether a locale's pages may be indexed. */
export function isIndexedLocale(locale: Locale): boolean {
  return indexedLocales().includes(locale);
}

const OG_LOCALE: Record<Locale, string> = {
  en: "en_US",
  es: "es_ES",
  ru: "ru_RU",
};

/**
 * Metadata of a translated page: canonical to itself, hreflang to its twins
 * in every indexed language.
 */
export function localePageMetadata(
  locale: Locale,
  path: string,
  meta: PageMeta & {
    ogTitle?: string;
    ogDescription?: string;
    /** Share images of this page, e.g. a case cover (as the EN page has). */
    images?: string[];
  },
): Metadata {
  const url = localizeHref(locale, path);
  const indexed = isIndexedLocale(locale);
  return {
    title: meta.title,
    description: meta.description,
    alternates: {
      canonical: url,
      ...(indexed ? languageAlternates(path) : {}),
    },
    openGraph: {
      title: meta.ogTitle ?? meta.title,
      description: meta.ogDescription ?? meta.description,
      url,
      locale: OG_LOCALE[locale],
      ...(meta.images ? { images: meta.images } : {}),
    },
    ...(indexed ? {} : { robots: { index: false, follow: true } }),
  };
}

/** Site-wide metadata of a language's pages (the `[locale]` layout). */
export function localeLayoutMetadata(locale: Locale): Metadata {
  const { content } = getLocaleBundle(locale);
  const indexed = isIndexedLocale(locale);
  return {
    // Absolute: the home title already ends in "— Ludvik4"; the root
    // layout's template would add it a second time.
    title: { absolute: content.title, template: "%s · Ludvik4" },
    description: content.description,
    keywords: content.keywords,
    alternates: {
      canonical: localizeHref(locale, "/"),
      ...(indexed ? languageAlternates("/") : {}),
    },
    openGraph: {
      type: "website",
      locale: OG_LOCALE[locale],
      url: localizeHref(locale, "/"),
      siteName: "Ludvik4",
      title: content.shareTitle,
      description: content.description,
    },
    twitter: {
      card: "summary_large_image",
      title: content.shareTitle,
      description: content.description,
    },
    robots: indexed
      ? { index: true, follow: true }
      : {
          index: false,
          follow: true,
          googleBot: { index: false, follow: true },
        },
  };
}

/** Campaign artwork of a language's home link previews (not its subpages). */
const HOME_SHARE_IMAGE: Partial<Record<Locale, { url: string; alt: string }>> =
  {
    es: { url: SHARE_IMAGES.es.url, alt: SHARE_IMAGES.es.alt },
    ru: { url: SHARE_IMAGES.ru.url, alt: SHARE_IMAGES.ru.alt },
  };

/** Campaign artwork belongs to a language's home, not every translated page. */
export function localeHomeMetadata(locale: Locale): Metadata {
  const artwork = HOME_SHARE_IMAGE[locale];
  if (!artwork) return {};
  const { openGraph, twitter } = localeLayoutMetadata(locale);
  const image = { ...artwork, width: 1200, height: 630, type: "image/png" };
  return {
    openGraph: { ...openGraph, images: [image] },
    twitter: { ...twitter, images: [image] },
  };
}

/** Locales listed in the sitemap besides English. */
export function sitemapLocales(): Locale[] {
  return prefixedLocales().filter(isIndexedLocale);
}
