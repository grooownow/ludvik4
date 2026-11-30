import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { z } from "zod";

// Frontmatter contract for src/content/blog/*.mdx and its EN mirror. Malformed or missing
// fields throw at load time — and loading happens during `next build`
// (generateStaticParams / sitemap / RSS), so a bad article fails the build
// instead of rendering a broken card (docs/specs/seo-geo-strategy.md).
export const articleFrontmatterSchema = z
  .object({
    title: z.string().min(1),
    description: z.string().min(1),
    // ISO calendar date (YYYY-MM-DD) — used for sorting, sitemap lastModified
    // and RSS pubDate.
    date: z.iso.date(),
    draft: z.boolean().default(false),
    // Optional cover image served from public/ (path like
    // `/blog/<slug>/card.jpg`). When set it becomes the article hero, the list
    // thumbnail, the OG/Twitter share image and the Article JSON-LD image.
    // `coverAlt` is then required (a11y + SEO) — enforced below.
    cover: z.string().min(1).optional(),
    coverAlt: z.string().min(1).optional(),
  })
  .refine((data) => !data.cover || Boolean(data.coverAlt), {
    message: "coverAlt is required when cover is set",
    path: ["coverAlt"],
  });

export type ArticleFrontmatter = z.infer<typeof articleFrontmatterSchema>;

export type Article = ArticleFrontmatter & {
  slug: string;
  /** MDX body with frontmatter stripped — ready for the MDX renderer. */
  content: string;
};

// Every dynamic fs path here is /*turbopackIgnore: true*/: without it Turbopack
// traces the whole repo into each blog function (2026-10-31 Functions Storage
// incident). The .mdx files come in via outputFileTracingIncludes in
// next.config.ts. See docs/rules/architecture.md → Server filesystem reads.
const CONTENT_DIR = path.join(
  /*turbopackIgnore: true*/ process.cwd(),
  "src",
  "content",
  "blog",
);
const EN_CONTENT_DIR = path.join(/*turbopackIgnore: true*/ CONTENT_DIR, "en");

export type ArticleMarket = "ru" | "en";

/** The non-recursive content directory for one market. */
export function getArticleContentDir(market: ArticleMarket): string {
  return market === "ru" ? CONTENT_DIR : EN_CONTENT_DIR;
}

/** All articles (drafts included), newest first. */
export function getAllArticles(dir: string = CONTENT_DIR): Article[] {
  const files = fs
    .readdirSync(/*turbopackIgnore: true*/ dir)
    .filter((file) => file.endsWith(".mdx"))
    .sort();

  const articles = files.map((file): Article => {
    const raw = fs.readFileSync(
      path.join(/*turbopackIgnore: true*/ dir, file),
      "utf8",
    );
    const { data, content } = matter(raw);
    const parsed = articleFrontmatterSchema.safeParse(data);
    if (!parsed.success) {
      const details = parsed.error.issues
        .map((issue) => `${issue.path.join(".")}: ${issue.message}`)
        .join("; ");
      throw new Error(`Invalid frontmatter in ${file}: ${details}`);
    }
    return { ...parsed.data, slug: file.replace(/\.mdx$/, ""), content };
  });

  return articles.sort((a, b) => b.date.localeCompare(a.date));
}

/** Published (non-draft) articles, newest first — the only list the site renders. */
export function getPublishedArticles(dir: string = CONTENT_DIR): Article[] {
  return getAllArticles(dir).filter((article) => !article.draft);
}

/** Published articles for the market represented by the current build. */
export function getPublishedArticlesForMarket(
  market: ArticleMarket,
): Article[] {
  return getPublishedArticles(getArticleContentDir(market));
}

/** A single published article, or undefined (drafts stay invisible by slug too). */
export function getPublishedArticleBySlug(
  slug: string,
  dir: string = CONTENT_DIR,
): Article | undefined {
  return getPublishedArticles(dir).find((article) => article.slug === slug);
}

/**
 * ludvik4.dev's languages. English articles live in `en/`; their Spanish and
 * Russian translations keep the same filename in `en/es/` and `en/ru/`.
 */
export type ArticleLocale = "en" | "es" | "ru";

/** The non-recursive content directory of one ludvik4.dev language. */
export function getLocaleArticleDir(locale: ArticleLocale): string {
  return locale === "en"
    ? EN_CONTENT_DIR
    : path.join(/*turbopackIgnore: true*/ EN_CONTENT_DIR, locale);
}

/** Published articles of one ludvik4.dev language, newest first. */
export function getPublishedArticlesForLocale(
  locale: ArticleLocale,
): Article[] {
  return getPublishedArticles(getLocaleArticleDir(locale));
}

/** A published article in one ludvik4.dev language, or undefined. */
export function getPublishedArticleBySlugForLocale(
  locale: ArticleLocale,
  slug: string,
): Article | undefined {
  return getPublishedArticleBySlug(slug, getLocaleArticleDir(locale));
}

/** A published market-localized article, or undefined for drafts/unknown slugs. */
export function getPublishedArticleBySlugForMarket(
  market: ArticleMarket,
  slug: string,
): Article | undefined {
  return getPublishedArticleBySlug(slug, getArticleContentDir(market));
}
