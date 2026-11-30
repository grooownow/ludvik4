import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  InternationalGuideIndexView,
  languageAlternates,
  uiFor,
} from "@/features/site";
import { env } from "@/lib/env";

// The same copy object the /es and /ru guides pages translate.
const meta = uiFor("en").guides.meta;

export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  alternates: { canonical: "/guides", ...languageAlternates("/guides") },
  openGraph: {
    title: meta.ogTitle,
    description: meta.ogDescription,
    url: "/guides",
  },
};

export default function InternationalGuidesPage() {
  if (env.SITE_MARKET !== "en") notFound();
  return <InternationalGuideIndexView />;
}
