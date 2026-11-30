import type { Route } from "next";
import Link from "next/link";
import type { MDXComponents } from "next-mdx-remote-client/rsc";

/**
 * Typographic mapping for article MDX: token classes only, no plugin.
 * `localize` turns an internal English path into the page's language
 * (ludvik4.dev's /es and /ru articles keep English paths in their markdown).
 */
export function articleMdxComponents(
  localize: (href: string) => string = (href) => href,
): MDXComponents {
  return {
    // `children` is spelled out (not left inside the spread) so jsx-a11y can
    // prove headings/anchors have accessible content.
    h2: ({ children, ...props }) => (
      <h2
        className="mt-10 text-2xl font-semibold tracking-tight text-balance"
        {...props}
      >
        {children}
      </h2>
    ),
    h3: ({ children, ...props }) => (
      <h3 className="mt-8 text-lg font-bold" {...props}>
        {children}
      </h3>
    ),
    p: (props) => (
      <p className="text-foreground/90 mt-5 leading-relaxed" {...props} />
    ),
    ul: (props) => (
      <ul className="mt-5 flex list-disc flex-col gap-2 pl-6" {...props} />
    ),
    ol: (props) => (
      <ol className="mt-5 flex list-decimal flex-col gap-2 pl-6" {...props} />
    ),
    li: (props) => <li className="leading-relaxed" {...props} />,
    // Internal links must stay SPA (hard invariant #1): article markdown like
    // [text](/#contact) renders as <Link>, external URLs as a plain anchor.
    // The contact form moved from the home to /contact, so the articles' many
    // "/#contact" links are pointed there.
    a: ({ children, href = "", ...props }) =>
      href.startsWith("/") ? (
        <Link
          href={localize(href === "/#contact" ? "/contact" : href) as Route}
          className="text-primary underline underline-offset-4"
        >
          {children}
        </Link>
      ) : (
        <a
          className="text-primary underline underline-offset-4"
          target="_blank"
          rel="noopener noreferrer"
          href={href}
          {...props}
        >
          {children}
        </a>
      ),
    strong: (props) => <strong className="font-semibold" {...props} />,
    code: (props) => (
      <code
        className="bg-surface-warm rounded px-1.5 py-0.5 font-mono text-[0.9em]"
        {...props}
      />
    ),
  };
}
