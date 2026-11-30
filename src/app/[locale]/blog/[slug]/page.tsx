import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getPublishedArticleBySlugForLocale,
  getPublishedArticlesForLocale,
} from "@/features/blog";
import {
  LocaleArticleView,
  localePageMetadata,
  parseLocaleParam,
} from "@/features/site";
import { prefixedLocales } from "@/lib/i18n";
import { env } from "@/lib/env";

type Params = { locale: string; slug: string };

// Published translations only: drafts get no page (as on /blog).
export function generateStaticParams() {
  if (env.SITE_MARKET !== "en") return [];
  return prefixedLocales().flatMap((locale) =>
    getPublishedArticlesForLocale(locale).map((article) => ({
      locale,
      slug: article.slug,
    })),
  );
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { locale: raw, slug } = await params;
  const locale = parseLocaleParam(raw);
  if (!locale) return {};
  const article = getPublishedArticleBySlugForLocale(locale, slug);
  if (!article) return {};
  return localePageMetadata(locale, `/blog/${slug}`, {
    title: article.title,
    description: article.description,
    ...(article.cover ? { images: [article.cover] } : {}),
  });
}

export default async function LocaleArticlePage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { locale: raw, slug } = await params;
  const locale = parseLocaleParam(raw);
  if (!locale) notFound();
  const article = getPublishedArticleBySlugForLocale(locale, slug);
  if (!article) notFound();
  return (
    <LocaleArticleView
      locale={locale}
      article={article}
      baseUrl={env.NEXT_PUBLIC_APP_URL}
    />
  );
}
