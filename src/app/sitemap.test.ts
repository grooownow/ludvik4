import { describe, expect, it } from "vitest";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import {
  getAllArticles,
  getArticleContentDir,
  getPublishedArticles,
} from "@/features/blog";
import { buildSitemap } from "@/features/site";
import { env } from "@/lib/env";
import sitemap from "./sitemap";

const baseURL = env.NEXT_PUBLIC_APP_URL;
const articles = getPublishedArticles().map((a) => ({
  slug: a.slug,
  date: a.date,
}));
const enArticles = getPublishedArticles(getArticleContentDir("en")).map(
  (a) => ({
    slug: a.slug,
    date: a.date,
  }),
);

describe("buildSitemap", () => {
  it("RU: landing, commercial pages, cases and published articles", () => {
    const urls = buildSitemap("ru", baseURL, articles).map((e) => e.url);

    expect(urls).toContain(`${baseURL}/`);
    expect(urls).toContain(`${baseURL}/blog/`);
    expect(urls).toContain(`${baseURL}/contact/`);
    expect(urls).toContain(`${baseURL}/about/`);
    expect(urls).toContain(`${baseURL}/uslugi/razrabotka-lendinga/`);
    expect(urls).toContain(
      `${baseURL}/uslugi/avtomatizatsiya-biznes-processov/`,
    );
    expect(urls).toContain(`${baseURL}/uslugi/razrabotka-mvp/`);
    // The services hub and each pricing tab's own page.
    expect(urls).toContain(`${baseURL}/uslugi/`);
    for (const slug of [
      "lendingi",
      "razrabotka-sajtov",
      "veb-prilozheniya",
      "animatsiya-dlya-sajta",
      "avtomatizatsii",
    ]) {
      expect(urls).toContain(`${baseURL}/uslugi/${slug}/`);
    }
    expect(urls).toContain(`${baseURL}/cases/`);
    expect(urls).toContain(`${baseURL}/cases/smallfriendfiles/`);
    expect(urls).toContain(`${baseURL}/cases/fortnoise/`);
    expect(urls).toContain(`${baseURL}/cases/gridfin/`);
    expect(urls).toContain(`${baseURL}/cases/secret-santa/`);
    expect(urls).toContain(`${baseURL}/cases/qa-pilot/`);
    // Gridfin landing + its supporting pages (static files in public/gridfin/).
    expect(urls).toContain(`${baseURL}/gridfin/`);
    expect(urls).toContain(`${baseURL}/gridfin/docs/application-skeleton/`);
    expect(urls).toContain(
      `${baseURL}/gridfin/guides/why-ai-needs-engineering-rules/`,
    );
    // qa-pilot landing (static file from resources/ru-public/qa-pilot/).
    expect(urls).toContain(`${baseURL}/qa-pilot/`);
    // No hreflang / cross-market URL — the EN storefront lives on its own domain.
    expect(urls).not.toContain(`${baseURL}/en`);
    for (const a of getPublishedArticles()) {
      expect(urls).toContain(`${baseURL}/blog/${a.slug}/`);
    }
    for (const d of getAllArticles().filter((a) => a.draft)) {
      expect(urls).not.toContain(`${baseURL}/blog/${d.slug}/`);
    }
    expect(urls).toHaveLength(23 + getPublishedArticles().length);
  });

  it("EN: landing, service pages, proof, source pages and EN articles", () => {
    const urls = buildSitemap("en", baseURL, enArticles).map((e) => e.url);
    expect(urls).toEqual([
      `${baseURL}/`,
      `${baseURL}/contact`,
      `${baseURL}/services/websites`,
      `${baseURL}/services/workflow-automation`,
      `${baseURL}/services/mvp-development`,
      `${baseURL}/work`,
      `${baseURL}/work/smallfriendfiles`,
      `${baseURL}/work/gridfin`,
      `${baseURL}/work/secret-santa`,
      `${baseURL}/work/qa-pilot`,
      `${baseURL}/services`,
      `${baseURL}/services/landing-pages`,
      `${baseURL}/services/website-packages`,
      `${baseURL}/services/web-apps`,
      `${baseURL}/services/automation-packages`,
      `${baseURL}/services/consulting`,
      `${baseURL}/about`,
      `${baseURL}/guides`,
      `${baseURL}/guides/website-project-brief`,
      `${baseURL}/guides/automation-priority-scorecard`,
      `${baseURL}/guides/mvp-scope-one-user-journey`,
      `${baseURL}/privacy`,
      `${baseURL}/legal-notice`,
      `${baseURL}/cookies`,
      `${baseURL}/terms-of-service`,
      `${baseURL}/gridfin/en`,
      `${baseURL}/gridfin/en/docs/application-skeleton`,
      `${baseURL}/gridfin/en/guides/why-ai-needs-engineering-rules`,
      `${baseURL}/qa-pilot`,
      `${baseURL}/blog`,
      `${baseURL}/blog/ai-website-diy-or-developer`,
      `${baseURL}/blog/what-development-quote-pays-for`,
      `${baseURL}/blog/cursor-rules-best-practices`,
      `${baseURL}/blog/spec-first-spec-anchored-spec-as-source`,
      `${baseURL}/blog/github-spec-kit-vs-application-skeleton`,
      `${baseURL}/blog/spec-driven-development-vs-vibe-coding`,
      `${baseURL}/blog/agents-md-vs-claude-md-vs-cursor-rules`,
      // The Spanish and Russian storefronts mirror every translated page
      // (/ru indexed since 2026-11-30).
      `${baseURL}/es`,
      `${baseURL}/es/contact`,
      `${baseURL}/es/services/websites`,
      `${baseURL}/es/services/workflow-automation`,
      `${baseURL}/es/services/mvp-development`,
      `${baseURL}/es/work`,
      `${baseURL}/es/work/smallfriendfiles`,
      `${baseURL}/es/work/gridfin`,
      `${baseURL}/es/work/secret-santa`,
      `${baseURL}/es/work/qa-pilot`,
      `${baseURL}/es/services`,
      `${baseURL}/es/services/landing-pages`,
      `${baseURL}/es/services/website-packages`,
      `${baseURL}/es/services/web-apps`,
      `${baseURL}/es/services/automation-packages`,
      `${baseURL}/es/services/consulting`,
      `${baseURL}/es/about`,
      `${baseURL}/es/guides`,
      `${baseURL}/es/guides/website-project-brief`,
      `${baseURL}/es/guides/automation-priority-scorecard`,
      `${baseURL}/es/guides/mvp-scope-one-user-journey`,
      `${baseURL}/es/privacy`,
      `${baseURL}/es/legal-notice`,
      `${baseURL}/es/cookies`,
      `${baseURL}/es/terms-of-service`,
      `${baseURL}/es/blog`,
      `${baseURL}/es/blog/ai-website-diy-or-developer`,
      `${baseURL}/es/blog/what-development-quote-pays-for`,
      `${baseURL}/es/blog/cursor-rules-best-practices`,
      `${baseURL}/es/blog/spec-first-spec-anchored-spec-as-source`,
      `${baseURL}/es/blog/github-spec-kit-vs-application-skeleton`,
      `${baseURL}/es/blog/spec-driven-development-vs-vibe-coding`,
      `${baseURL}/es/blog/agents-md-vs-claude-md-vs-cursor-rules`,
      `${baseURL}/ru`,
      `${baseURL}/ru/contact`,
      `${baseURL}/ru/services/websites`,
      `${baseURL}/ru/services/workflow-automation`,
      `${baseURL}/ru/services/mvp-development`,
      `${baseURL}/ru/work`,
      `${baseURL}/ru/work/smallfriendfiles`,
      `${baseURL}/ru/work/gridfin`,
      `${baseURL}/ru/work/secret-santa`,
      `${baseURL}/ru/work/qa-pilot`,
      `${baseURL}/ru/services`,
      `${baseURL}/ru/services/landing-pages`,
      `${baseURL}/ru/services/website-packages`,
      `${baseURL}/ru/services/web-apps`,
      `${baseURL}/ru/services/automation-packages`,
      `${baseURL}/ru/services/consulting`,
      `${baseURL}/ru/about`,
      `${baseURL}/ru/guides`,
      `${baseURL}/ru/guides/website-project-brief`,
      `${baseURL}/ru/guides/automation-priority-scorecard`,
      `${baseURL}/ru/guides/mvp-scope-one-user-journey`,
      `${baseURL}/ru/privacy`,
      `${baseURL}/ru/legal-notice`,
      `${baseURL}/ru/cookies`,
      `${baseURL}/ru/terms-of-service`,
      `${baseURL}/ru/blog`,
      `${baseURL}/ru/blog/ai-website-diy-or-developer`,
      `${baseURL}/ru/blog/what-development-quote-pays-for`,
      `${baseURL}/ru/blog/cursor-rules-best-practices`,
      `${baseURL}/ru/blog/spec-first-spec-anchored-spec-as-source`,
      `${baseURL}/ru/blog/github-spec-kit-vs-application-skeleton`,
      `${baseURL}/ru/blog/spec-driven-development-vs-vibe-coding`,
      `${baseURL}/ru/blog/agents-md-vs-claude-md-vs-cursor-rules`,
    ]);
  });
});

describe("app sitemap() (default RU market)", () => {
  it("delegates to the market builder and excludes auth routes", () => {
    const urls = sitemap().map((e) => e.url);
    expect(urls).toContain(`${baseURL}/`);
    expect(urls).toContain(`${baseURL}/blog/`);
    expect(urls).not.toContain(`${baseURL}/dashboard`);
    expect(urls).not.toContain(`${baseURL}/signin`);
  });
});

describe("public Gridfin sitemap", () => {
  it("serves a same-host XML sitemap for /gridfin/sitemap.xml", () => {
    const xml = readFileSync(
      path.join(process.cwd(), "resources/ru-public/gridfin/sitemap.xml"),
      "utf8",
    );

    expect(xml).toContain('<?xml version="1.0" encoding="UTF-8"?>');
    expect(xml).toContain("<loc>https://ludvik4.ru/gridfin/</loc>");
    expect(xml).toContain(
      "<loc>https://ludvik4.ru/gridfin/docs/application-skeleton/</loc>",
    );
    expect(xml).toContain(
      "<loc>https://ludvik4.ru/gridfin/guides/why-ai-needs-engineering-rules/</loc>",
    );
    expect(xml).not.toContain("<loc>https://ludvik4.dev/");
    expect(xml).toContain('hreflang="en"');
  });
});

describe("public Gridfin RU landing", () => {
  it("uses Application Skeleton as the central product entity", () => {
    const html = readFileSync(
      path.join(process.cwd(), "resources/ru-public/gridfin/index.html"),
      "utf8",
    );

    expect(html).toContain(
      "<title>Gridfin — agent-native скелет SaaS для Claude Code</title>",
    );
    expect(html).toContain(
      '"applicationSubCategory":"Application Skeleton for Claude Code"',
    );
    expect(html).toContain(
      "<h1>Запускайте качественные сайты и приложения с Claude Code.</h1>",
    );
    expect(html).not.toMatch(/<title>[^<]*(?:starter|стартер)/i);
    expect(html).not.toMatch(/<h1>[^<]*(?:starter|стартер)/i);
  });
});

describe("public Gridfin international bundle", () => {
  const root = path.join(process.cwd(), "public/gridfin");

  it("keeps the RU market out of the .dev bundle", () => {
    const html = readFileSync(path.join(root, "en/index.html"), "utf8");
    const terms = readFileSync(path.join(root, "en/terms/index.html"), "utf8");

    expect(html).toContain(
      '<link rel="canonical" href="https://ludvik4.dev/gridfin/en">',
    );
    const switcher = html.match(
      /<details class="lang">[\s\S]*?<\/details>/,
    )?.[0];
    expect(switcher).toBeDefined();
    expect(switcher).not.toContain("ludvik4.ru");
    expect(switcher).not.toContain("Русский");
    expect(html).toContain(
      '<h2 class="price-heading-split"><span>Beta: you test —</span><span>I fix</span></h2>',
    );
    expect(html).not.toMatch(/Russia|functions\.yandexcloud\.net/);
    expect(terms).toContain("Gridfin International Beta Terms");
    expect(terms).toContain("laws of Spain");
    expect(terms).not.toMatch(/Yandex|Russia|Russian/);
  });

  it("advertises only what is deployed: every sitemap <loc> resolves to a committed file", () => {
    // The ADR 0005 rule generalized past a hardcoded count (the launch round
    // pinned 3 EN URLs; the locale round made that stale in the honest
    // direction). A <loc> whose index.html is missing from public/gridfin is
    // a 404 promised to crawlers — the exact defect this bundle shipped to
    // fix, so it stays impossible by construction.
    const xml = readFileSync(path.join(root, "sitemap.xml"), "utf8");
    const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]!);

    expect(locs.length).toBeGreaterThanOrEqual(3);
    for (const loc of locs) {
      const rel = loc.replace("https://ludvik4.dev/gridfin/", "");
      expect(
        existsSync(path.join(root, rel, "index.html")),
        `${loc} is advertised but ${rel}/index.html is not deployed`,
      ).toBe(true);
    }
    // Slashless style throughout — a trailing slash here would promise a URL
    // that 308s through the app's trailingSlash redirect.
    for (const loc of locs) {
      expect(loc.endsWith("/")).toBe(false);
    }
  });

  it("ships every locale the live hreflang block advertises", () => {
    const html = readFileSync(path.join(root, "en/index.html"), "utf8");
    const alternates = [
      ...html.matchAll(
        /hreflang="[^"]+" href="https:\/\/ludvik4\.dev\/gridfin\/([a-z-]+)"/g,
      ),
    ].map((m) => m[1]!);

    expect(alternates.length).toBeGreaterThanOrEqual(6); // en + 5 locales
    for (const locale of alternates) {
      expect(
        existsSync(path.join(root, locale, "index.html")),
        `hreflang advertises /gridfin/${locale} but the locale is not deployed`,
      ).toBe(true);
    }
  });
});

describe("public qa-pilot landing", () => {
  const ru = () =>
    readFileSync(
      path.join(process.cwd(), "resources/ru-public/qa-pilot/index.html"),
      "utf8",
    );
  const en = () =>
    readFileSync(
      path.join(process.cwd(), "public/qa-pilot/index.html"),
      "utf8",
    );

  it("RU page is canonical on ludvik4.ru, keeps the language switch and defaults to Russian", () => {
    const html = ru();
    expect(html).toContain('<html lang="ru">');
    expect(html).toContain(
      '<link rel="canonical" href="https://ludvik4.ru/qa-pilot/">',
    );
    expect(html).toContain(
      '<link rel="alternate" hreflang="en" href="https://ludvik4.dev/qa-pilot">',
    );
    expect(html).toContain('class="lang-switch"');
    expect(html).toContain('data-lang="en"');
    // Crawlers must render the RU deck regardless of their browser language.
    expect(html).not.toContain("navigator.language");
    expect(html).not.toContain("claude:");
  });

  it("EN page on ludvik4.dev is English-only, with no language switch", () => {
    const html = en();
    expect(html).toContain('<html lang="en">');
    expect(html).toContain(
      '<link rel="canonical" href="https://ludvik4.dev/qa-pilot">',
    );
    expect(html).not.toContain('class="lang-switch"');
    expect(html).not.toContain('data-lang="ru"');
    expect(html).not.toMatch(/[А-Яа-яЁё]/);
    expect(html).not.toContain("claude:");
  });

  it("hides the slide navigator on phone widths in both languages", () => {
    for (const html of [ru(), en()]) {
      const mobile = html.match(
        /@media \(max-width: 820px\) \{[\s\S]*?\n\}/,
      )?.[0];
      expect(mobile).toBeDefined();
      expect(mobile).toContain(".nav { display: none; }");
    }
  });

  it("keeps the qa-pilot title on one line on phones", () => {
    for (const html of [ru(), en()]) {
      const mobile = html.match(
        /@media \(max-width: 820px\) \{[\s\S]*?\n\}/,
      )?.[0];
      expect(mobile).toContain(
        ".slide h1 { white-space: nowrap; font-size: clamp(56px, 17vw, 84px) !important; }",
      );
    }
  });

  it("does not underline the pill-shaped GitHub buttons", () => {
    for (const html of [ru(), en()]) {
      expect(html).toContain(
        ".slide a.repo-link, .slide a.repo-cta { text-decoration: none; }",
      );
    }
  });

  it("ships the share images both pages advertise", () => {
    expect(
      existsSync(
        path.join(
          process.cwd(),
          "resources/ru-public/qa-pilot/assets/og-ru.png",
        ),
      ),
    ).toBe(true);
    expect(
      existsSync(path.join(process.cwd(), "public/qa-pilot/assets/og-en.png")),
    ).toBe(true);
  });
});
