import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPublishedArticlesForLocale } from "@/features/blog";
import {
  LocaleBlogIndexView,
  localePageMetadata,
  parseLocaleParam,
  uiFor,
} from "@/features/site";
import { isTranslatedPath } from "@/lib/i18n";
import { env } from "@/lib/env";

type Params = { locale: string };

// The blog in Spanish and Russian exists once its articles are published in
// both (TRANSLATED_BLOG_SLUGS in src/lib/i18n.ts); until then /es/blog 404s.

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const locale = parseLocaleParam((await params).locale);
  if (!locale || !isTranslatedPath("/blog")) return {};
  const { meta } = uiFor(locale).blog;
  return localePageMetadata(locale, "/blog", meta);
}

export default async function LocaleBlogPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const locale = parseLocaleParam((await params).locale);
  if (!locale || !isTranslatedPath("/blog")) notFound();
  return (
    <LocaleBlogIndexView
      locale={locale}
      articles={getPublishedArticlesForLocale(locale)}
      baseUrl={env.NEXT_PUBLIC_APP_URL}
    />
  );
}
