import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getLocaleBundle,
  InternationalGuideView,
  localePageMetadata,
  parseLocaleParam,
} from "@/features/site";
import { prefixedLocales } from "@/lib/i18n";
import { env } from "@/lib/env";

type Params = { locale: string; slug: string };

export function generateStaticParams() {
  if (env.SITE_MARKET !== "en") return [];
  return prefixedLocales().flatMap((locale) =>
    getLocaleBundle(locale).guides.map((guide) => ({
      locale,
      slug: guide.slug,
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
  const guide = getLocaleBundle(locale).guides.find((g) => g.slug === slug);
  if (!guide) return {};
  return localePageMetadata(locale, `/guides/${slug}`, {
    title: guide.title,
    description: guide.description,
  });
}

export default async function LocaleGuidePage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { locale: raw, slug } = await params;
  const locale = parseLocaleParam(raw);
  if (!locale) notFound();
  const guide = getLocaleBundle(locale).guides.find((g) => g.slug === slug);
  if (!guide) notFound();
  return (
    <InternationalGuideView
      guide={guide}
      baseUrl={env.NEXT_PUBLIC_APP_URL}
      locale={locale}
    />
  );
}
