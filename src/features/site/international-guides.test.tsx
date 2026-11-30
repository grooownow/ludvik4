import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { getInternationalGuide } from "./international-content";
import { getLocaleBundle } from "./locale-content";
import {
  InternationalGuideIndexView,
  InternationalGuideView,
} from "./international-pages";

describe("International guides", () => {
  it("lists all three decision tools on the guide hub", () => {
    render(<InternationalGuideIndexView />);

    expect(
      screen.getByRole("link", { name: /Build a website project brief/i }),
    ).toHaveAttribute("href", "/guides/website-project-brief");
    expect(
      screen.getByRole("link", { name: /Score an automation opportunity/i }),
    ).toHaveAttribute("href", "/guides/automation-priority-scorecard");
    expect(
      screen.getByRole("link", { name: /Scope an MVP around one journey/i }),
    ).toHaveAttribute("href", "/guides/mvp-scope-one-user-journey");
  });

  it("renders a useful guide, its related service and Article schema", () => {
    const guide = getInternationalGuide("automation-priority-scorecard");
    expect(guide).toBeDefined();

    const { container } = render(
      <InternationalGuideView guide={guide!} baseUrl="https://ludvik4.dev" />,
    );

    expect(
      screen.getByRole("heading", { name: "How to use the scorecard" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /Explore workflow automation/ }),
    ).toHaveAttribute("href", "/services/workflow-automation");
    expect(container.innerHTML).toContain('"@type":"Article"');
  });

  it.each([
    ["es", "Guías", "Abrir la guía"],
    ["ru", "Гайды", "Открыть гайд"],
  ] as const)(
    "%s: the hub and a guide speak the language and link within it",
    (locale, crumb, open) => {
      const { container, unmount } = render(
        <InternationalGuideIndexView locale={locale} />,
      );
      const main = container.querySelector("main")!;
      expect(main).toHaveTextContent(crumb);
      expect(main).toHaveTextContent(open);
      expect(main).not.toHaveTextContent(/Open the guide|Decision tools/);
      const cards = [...main.querySelectorAll('a[href*="/guides/"]')];
      expect(cards).toHaveLength(3);
      for (const a of cards) {
        expect(a.getAttribute("href")).toMatch(
          new RegExp(`^/${locale}/guides/`),
        );
      }
      unmount();

      const guide = getLocaleBundle(locale).guides[1]!;
      const page = render(
        <InternationalGuideView
          guide={guide}
          baseUrl="https://ludvik4.dev"
          locale={locale}
        />,
      );
      const pageMain = page.container.querySelector("main")!;
      expect(pageMain).not.toHaveTextContent(
        /Turn the worksheet into a delivery scope/,
      );
      expect(
        page.container.querySelector(
          `a[href="/${locale}/services/workflow-automation"]`,
        ),
      ).not.toBeNull();
      expect(page.container.innerHTML).toContain(`"inLanguage":"${locale}"`);
    },
  );
});
