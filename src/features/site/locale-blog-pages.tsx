import type { Route } from "next";
import Image from "next/image";
import Link from "next/link";
import { MDXRemote } from "next-mdx-remote-client/rsc";
import { Button } from "@/components/ui/button";
import { type Article, articleMdxComponents } from "@/features/blog";
import { type Locale, localePrefix, localizeHref } from "@/lib/i18n";
import { jsonLdString } from "@/lib/json-ld";
import { LocaleBreadcrumbs } from "./international-pages";
import { getLocaleBundle } from "./locale-content";
import { publicUrl } from "./seo";
import { SiteHeader } from "./site-chrome";

// ludvik4.dev's blog in Spanish and Russian (/es/blog, /ru/blog): the same
// layout as the English /blog pages (src/app/blog), in the page's language.

/**
 * A blog path in the page's language. These pages exist only for published
 * translations, so their own blog links never fall back to English (as
 * `localizeHref` does for articles not yet in TRANSLATED_BLOG_SLUGS).
 */
function blogHref(locale: Locale, path: string): string {
  return `${localePrefix(locale)}${path}`;
}

/** "2026-11-30" as the language writes it, without constructing a Date. */
export function formatArticleDate(locale: Locale, isoDate: string): string {
  if (locale === "en") return isoDate;
  const [year, month, day] = isoDate.split("-");
  return locale === "es"
    ? `${day}/${month}/${year}`
    : `${day}.${month}.${year}`;
}

function BlogFooter({ href, label }: { href: string; label: string }) {
  return (
    <footer className="bg-surface-warm mt-14">
      <div className="text-muted-foreground mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-2 px-6 py-6 font-mono text-sm">
        <span>© 2026 Ludvik4</span>
        <Link href={href as Route} className="hover:text-foreground">
          {label}
        </Link>
      </div>
    </footer>
  );
}

export function LocaleBlogIndexView({
  locale,
  articles,
  baseUrl,
}: {
  locale: Locale;
  articles: Article[];
  baseUrl: string;
}) {
  const { content, ui } = getLocaleBundle(locale);
  const copy = ui.blog;
  const blogUrl = publicUrl("en", baseUrl, blogHref(locale, "/blog"));
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Blog",
        "@id": `${blogUrl}#blog`,
        name: copy.meta.ogTitle,
        description: copy.meta.description,
        url: blogUrl,
        inLanguage: locale,
        publisher: { "@id": `${baseUrl}/#organization` },
        mainEntity: {
          "@type": "ItemList",
          itemListElement: articles.map((article, index) => ({
            "@type": "ListItem",
            position: index + 1,
            url: publicUrl(
              "en",
              baseUrl,
              blogHref(locale, `/blog/${article.slug}`),
            ),
            name: article.title,
          })),
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: ui.breadcrumbs.home,
            item: publicUrl("en", baseUrl, localizeHref(locale, "/")),
          },
          { "@type": "ListItem", position: 2, name: copy.crumb, item: blogUrl },
        ],
      },
    ],
  };

  return (
    <div className="bg-background text-foreground flex min-h-screen flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString(jsonLd) }}
      />
      <SiteHeader content={content} />

      <main className="mx-auto w-full max-w-5xl flex-1 px-6 py-14">
        <LocaleBreadcrumbs locale={locale} items={[{ label: copy.crumb }]} />
        <p className="text-primary mt-10 mb-3 font-mono text-xs font-semibold tracking-widest uppercase">
          {copy.eyebrow}
        </p>
        <h1 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
          {copy.title}
        </h1>
        <p className="text-muted-foreground mt-4 max-w-xl">{copy.intro}</p>

        <div className="mt-10 flex flex-col gap-4">
          {articles.length === 0 ? (
            <p className="text-muted-foreground border-border rounded-2xl border border-dashed p-6 text-sm">
              {copy.empty}
            </p>
          ) : null}
          {articles.map((article) => (
            <Link
              key={article.slug}
              href={blogHref(locale, `/blog/${article.slug}`) as Route}
              className="border-border bg-card hover:border-primary/40 flex flex-col gap-4 rounded-2xl border p-6 transition-colors sm:flex-row sm:items-center sm:gap-6"
            >
              <div className="flex-1">
                <time
                  dateTime={article.date}
                  className="text-muted-foreground font-mono text-xs"
                >
                  {formatArticleDate(locale, article.date)}
                </time>
                <h2 className="mt-2 text-lg font-bold">{article.title}</h2>
                <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
                  {article.description}
                </p>
              </div>
              {article.cover ? (
                <Image
                  src={article.cover}
                  alt={article.coverAlt ?? article.title}
                  width={1600}
                  height={900}
                  sizes="(min-width: 640px) 224px, 100vw"
                  className="aspect-video w-full rounded-xl object-cover sm:w-56 sm:shrink-0"
                />
              ) : null}
            </Link>
          ))}
        </div>
      </main>

      <BlogFooter href={localizeHref(locale, "/")} label={copy.homeLink} />
    </div>
  );
}

export function LocaleArticleView({
  locale,
  article,
  baseUrl,
}: {
  locale: Locale;
  article: Article;
  baseUrl: string;
}) {
  const { content, ui } = getLocaleBundle(locale);
  const copy = ui.blog;
  const url = (path: string) =>
    publicUrl("en", baseUrl, localizeHref(locale, path));
  const articleUrl = publicUrl(
    "en",
    baseUrl,
    blogHref(locale, `/blog/${article.slug}`),
  );
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: article.title,
        description: article.description,
        datePublished: article.date,
        inLanguage: locale,
        url: articleUrl,
        ...(article.cover && { image: `${baseUrl}${article.cover}` }),
        author: {
          "@type": "Organization",
          "@id": `${baseUrl}/#organization`,
          name: "Ludvik4",
          url: baseUrl,
        },
        publisher: {
          "@type": "Organization",
          "@id": `${baseUrl}/#organization`,
          name: "Ludvik4",
          url: baseUrl,
        },
        about: copy.related.map((link) => link.title),
        mainEntityOfPage: articleUrl,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: ui.breadcrumbs.home,
            item: url("/"),
          },
          {
            "@type": "ListItem",
            position: 2,
            name: copy.crumb,
            item: publicUrl("en", baseUrl, blogHref(locale, "/blog")),
          },
          {
            "@type": "ListItem",
            position: 3,
            name: article.title,
            item: articleUrl,
          },
        ],
      },
    ],
  };

  return (
    <div className="bg-background text-foreground flex min-h-screen flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString(jsonLd) }}
      />
      <SiteHeader content={content} />

      <main className="mx-auto w-full max-w-5xl flex-1 px-6 py-14">
        <LocaleBreadcrumbs
          locale={locale}
          items={[
            // Already prefixed: LocaleBreadcrumbs passes it through.
            { label: copy.crumb, href: blogHref(locale, "/blog") },
            { label: article.title },
          ]}
        />
        <article className="mt-6">
          <time
            dateTime={article.date}
            className="text-muted-foreground font-mono text-xs"
          >
            {formatArticleDate(locale, article.date)}
          </time>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-balance sm:text-4xl">
            {article.title}
          </h1>
          {article.cover ? (
            <Image
              src={article.cover}
              alt={article.coverAlt ?? article.title}
              width={1600}
              height={900}
              priority
              sizes="(min-width: 768px) 768px, 100vw"
              className="border-border mt-6 aspect-video w-full rounded-2xl border object-cover"
            />
          ) : null}
          <MDXRemote
            source={article.content}
            components={articleMdxComponents((href) =>
              localizeHref(locale, href),
            )}
          />
        </article>

        <aside className="border-pink-soft mt-12 border-y py-6">
          <p className="text-muted-foreground font-mono text-xs font-semibold tracking-widest uppercase">
            {copy.sourceEyebrow}
          </p>
          <p className="mt-3 max-w-3xl leading-relaxed">{copy.sourceBody}</p>
          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            {copy.related.map((link) => (
              <Link
                key={link.href}
                href={localizeHref(locale, link.href) as Route}
                className="border-border bg-card hover:border-primary/40 rounded-xl border p-4 transition-colors"
              >
                <h2 className="text-sm font-bold">{link.title}</h2>
                <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
                  {link.description}
                </p>
              </Link>
            ))}
          </div>
        </aside>

        <div className="border-pink-soft bg-accent mt-14 rounded-2xl border p-6">
          <h2 className="text-lg font-bold">{copy.ctaTitle}</h2>
          <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
            {copy.ctaBody}
          </p>
          <div className="mt-4">
            <Button asChild size="sm">
              <Link href={localizeHref(locale, "/contact") as Route}>
                {copy.ctaLabel}
              </Link>
            </Button>
          </div>
        </div>
      </main>

      <BlogFooter href={blogHref(locale, "/blog")} label={copy.allArticles} />
    </div>
  );
}
