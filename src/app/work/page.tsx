import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  CasesIndexView,
  enCaseSite,
  languageAlternates,
  uiFor,
} from "@/features/site";
import { env } from "@/lib/env";

// The same copy object the /es and /ru work pages translate.
const meta = uiFor("en").meta.work;

export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  alternates: { canonical: "/work", ...languageAlternates("/work") },
  openGraph: {
    title: meta.ogTitle,
    description: meta.ogDescription,
    url: "/work",
  },
};

export default function InternationalWorkPage() {
  if (env.SITE_MARKET !== "en") notFound();
  return <CasesIndexView site={enCaseSite} baseUrl={env.NEXT_PUBLIC_APP_URL} />;
}
