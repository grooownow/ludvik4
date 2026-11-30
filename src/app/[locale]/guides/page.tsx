import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getLocaleBundle,
  InternationalGuideIndexView,
  localePageMetadata,
  parseLocaleParam,
} from "@/features/site";
import { env } from "@/lib/env";

type Params = { locale: string };

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const locale = parseLocaleParam((await params).locale);
  if (!locale || env.SITE_MARKET !== "en") return {};
  return localePageMetadata(
    locale,
    "/guides",
    getLocaleBundle(locale).ui.guides.meta,
  );
}

export default async function LocaleGuidesPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const locale = parseLocaleParam((await params).locale);
  if (!locale || env.SITE_MARKET !== "en") notFound();
  return <InternationalGuideIndexView locale={locale} />;
}
