import { render, screen } from "@testing-library/react";
import type { ComponentType } from "react";
import { describe, expect, it } from "vitest";
import { localizeHref } from "@/lib/i18n";
import { articleMdxComponents } from "./article-mdx";

type AnchorProps = { href?: string; children?: React.ReactNode };

function renderLink(
  href: string,
  localize?: (href: string) => string,
): HTMLElement {
  const A = articleMdxComponents(localize).a as ComponentType<AnchorProps>;
  render(<A href={href}>link</A>);
  return screen.getByRole("link", { name: "link" });
}

describe("articleMdxComponents", () => {
  it("keeps English article links as they are, /#contact → /contact", () => {
    expect(renderLink("/services/websites")).toHaveAttribute(
      "href",
      "/services/websites",
    );
  });

  it("sends the English contact anchor to /contact", () => {
    expect(renderLink("/#contact")).toHaveAttribute("href", "/contact");
  });

  it("localizes internal links of a translated article", () => {
    const toSpanish = (href: string) => localizeHref("es", href);
    expect(renderLink("/services/websites", toSpanish)).toHaveAttribute(
      "href",
      "/es/services/websites",
    );
  });

  it("localizes the contact anchor too", () => {
    const toRussian = (href: string) => localizeHref("ru", href);
    expect(renderLink("/#contact", toRussian)).toHaveAttribute(
      "href",
      "/ru/contact",
    );
  });

  it("opens external links in a new tab, never localized", () => {
    const link = renderLink("https://agents.md/", (href) => `/es${href}`);
    expect(link).toHaveAttribute("href", "https://agents.md/");
    expect(link).toHaveAttribute("target", "_blank");
  });
});
