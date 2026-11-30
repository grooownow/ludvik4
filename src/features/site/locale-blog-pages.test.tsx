import { render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import type { Article } from "@/features/blog";
import {
  formatArticleDate,
  LocaleArticleView,
  LocaleBlogIndexView,
} from "./locale-blog-pages";

// MDXRemote is an async server component that never resolves under jsdom;
// the body is covered by article-mdx.test.tsx.
vi.mock("next-mdx-remote-client/rsc", () => ({ MDXRemote: () => null }));

const article: Article = {
  slug: "what-development-quote-pays-for",
  title: "Qué incluye un presupuesto de desarrollo",
  description: "Descripción",
  date: "2026-10-12",
  draft: false,
  cover: "/blog/what-development-quote-pays-for/card.jpg",
  coverAlt: "Portada",
  content: "",
};
const baseUrl = "https://ludvik4.dev";

describe("formatArticleDate", () => {
  it("writes the date the way each language does", () => {
    expect(formatArticleDate("en", "2026-10-12")).toBe("2026-10-12");
    expect(formatArticleDate("es", "2026-10-12")).toBe("12/10/2026");
    expect(formatArticleDate("ru", "2026-10-12")).toBe("12.10.2026");
  });
});

describe("LocaleBlogIndexView", () => {
  it("lists articles in the page's language, linked within it", () => {
    render(
      <LocaleBlogIndexView
        locale="es"
        articles={[article]}
        baseUrl={baseUrl}
      />,
    );
    expect(
      screen.getByRole("heading", { level: 1, name: /Desarrollo asistido/ }),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Qué incluye/ })).toHaveAttribute(
      "href",
      "/es/blog/what-development-quote-pays-for",
    );
    expect(screen.getByText("12/10/2026")).toBeInTheDocument();
  });
});

describe("LocaleArticleView", () => {
  it("keeps the reader in Russian: crumbs, related cards, CTA", () => {
    render(
      <LocaleArticleView locale="ru" article={article} baseUrl={baseUrl} />,
    );
    const crumbs = screen.getByRole("navigation", { name: "Хлебные крошки" });
    expect(
      within(crumbs).getByRole("link", { name: "Главная" }),
    ).toHaveAttribute("href", "/ru");
    expect(
      within(crumbs).getByRole("link", { name: "Статьи" }),
    ).toHaveAttribute("href", "/ru/blog");
    expect(
      screen.getByRole("link", { name: /Студию ведёт основательница/ }),
    ).toHaveAttribute("href", "/ru/about");
    expect(
      screen.getByRole("link", { name: "Обсудить проект" }),
    ).toHaveAttribute("href", "/ru/contact");
    expect(screen.getByRole("link", { name: "Все статьи" })).toHaveAttribute(
      "href",
      "/ru/blog",
    );
    expect(screen.getByText("12.10.2026")).toBeInTheDocument();
  });

  it("publishes Article JSON-LD in the page's language and URL", () => {
    const { container } = render(
      <LocaleArticleView locale="es" article={article} baseUrl={baseUrl} />,
    );
    const ld = JSON.parse(
      container.querySelector('script[type="application/ld+json"]')!
        .textContent!,
    ) as { "@graph": { inLanguage?: string; url?: string }[] };
    expect(ld["@graph"][0]).toMatchObject({
      inLanguage: "es",
      url: "https://ludvik4.dev/es/blog/what-development-quote-pays-for",
    });
  });
});
