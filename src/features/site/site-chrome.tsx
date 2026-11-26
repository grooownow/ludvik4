import type { Route } from "next";
import Link from "next/link";
import { ConsentSettingsButton } from "@/components/consent-settings-button";
import { TelegramLink } from "@/components/telegram-link";
import { enabledLocales, localizeHref } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { HomeLink } from "./anchor-link";
import { LanguageSwitch } from "./language-switch";
import { MobileMenu } from "./mobile-menu";
import { NavLinks } from "./nav-links";
import { WhatsAppFloat, WhatsAppLink, WhatsAppMark } from "./whatsapp";
import { TELEGRAM_URL, type MarketContent, type ServiceCard } from "./content";
import { uiFor } from "./ui-for";

// Shared presentational chrome for both markets. Purely visual — every string
// comes from the market content object, so the classes (and therefore the
// design) stay identical across RU and EN. There is no RU/EN switch: a build
// serves one market only. ludvik4.dev's own languages (EN/ES/RU) get a switch
// (LanguageSwitch), shown only where the content carries a locale.

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-primary mb-3 font-mono text-xs font-semibold tracking-widest uppercase">
      {children}
    </p>
  );
}

export function Section({
  children,
  className = "",
  id,
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section id={id} className={className}>
      <div className="border-pink-soft mx-auto max-w-5xl border-t px-6 py-14">
        {children}
      </div>
    </section>
  );
}

export function SiteHeader({
  content,
  contactHref,
  variant = "default",
}: {
  content: MarketContent;
  contactHref?: string;
  /** "stage": transparent, over the exhibit stage, scrolls away with it. */
  variant?: "default" | "stage";
}) {
  // ludvik4.dev pages carry their locale; the RU market's do not.
  const locale = content.locale;
  const chrome = locale ? uiFor(locale).chrome : undefined;
  const navigationLabel =
    chrome?.navigation ??
    (content.lang === "ru" ? "Основная навигация" : "Main navigation");
  const menuLabel =
    chrome?.openMenu ?? (content.lang === "ru" ? "Открыть меню" : "Open menu");
  const closeLabel =
    chrome?.closeMenu ??
    (content.lang === "ru" ? "Закрыть меню" : "Close menu");
  const homeHref = localizeHref(locale ?? "en", "/");
  const contact = contactHref ?? localizeHref(locale ?? "en", "/contact");
  const stage = variant === "stage";
  // ludvik4.dev's menu (four links, WhatsApp, language switch) is too wide
  // for a true-centre tagline between lg and 2xl: there the tagline takes
  // the spare width instead and centres in the gap, clear of the menu.
  const gapCentre = Boolean(stage && locale && content.nav.tagline);

  // Text-only menu (docs/specs/immersive-home.md): the wordmark is the one
  // bright word, the links share one muted colour, Contact is pink.
  return (
    <header
      className={cn(
        "z-20",
        stage
          ? "pointer-events-auto absolute inset-x-0 top-0"
          : "border-pink-soft bg-background/90 sticky top-0 border-b backdrop-blur",
      )}
    >
      {/* Three parts. On the stage the wordmark and the menu share the
          spare width equally (flex-1 each), so the tagline between them
          stays on the true centre whatever their own widths. Inner pages
          set the tagline beside the wordmark, on the left (owner,
          2026-11-26), and the menu takes the rest. */}
      <div
        className={cn(
          "flex items-center justify-between gap-3",
          stage ? "px-[3.2vw] pt-[3.4vh]" : "mx-auto max-w-5xl px-6 py-3",
        )}
      >
        <HomeLink
          href={homeHref}
          className={cn(
            "text-foreground font-semibold tracking-tight",
            stage ? "flex-1" : "shrink-0",
            gapCentre && "lg:max-2xl:flex-none",
            stage ? "text-[15px]" : "font-mono text-sm",
          )}
          aria-label={
            chrome?.homeAria ??
            (content.lang === "ru" ? "Ludvik4 — на главную" : "Ludvik4 — home")
          }
        >
          Ludvik4
        </HomeLink>
        {/* Thin, widely tracked capitals in the muted ink: it names the
            category without competing with the wordmark. 65% ink and 11px
            keep it at AA contrast (4.9:1 on the stage pink) and legible on
            phones (UI audit, 2026-11-26). On the stage the left padding
            equals the tracking so the trailing letter gap does not push the
            line off centre. */}
        {content.nav.tagline ? (
          <p
            className={cn(
              "text-foreground/65 shrink-0 text-[11px] font-light tracking-[0.3em] whitespace-nowrap uppercase",
              gapCentre && "lg:max-2xl:flex-1",
              // Phones tighten its tracking so the burger stays on screen
              // (and drop it under 375px, where even that does not fit).
              // The stage sets it larger from tablets up; inner pages keep
              // the compact one, left, a small step from the wordmark, and
              // drop it on phones, where it would push the menu off screen.
              stage
                ? "text-center max-[374px]:hidden max-sm:tracking-[0.1em] sm:pl-[0.3em] sm:text-[16px] xl:pl-[0.4em] xl:tracking-[0.4em]"
                : "ml-3 text-left tracking-[0.22em] max-sm:hidden lg:text-[12px]",
            )}
          >
            {content.nav.tagline}
          </p>
        ) : null}
        <div
          className={cn(
            "flex flex-1 justify-end",
            gapCentre && "lg:max-2xl:flex-none",
            // ludvik4.dev: room for the language switch beside the menu.
            locale && "items-center gap-1 lg:gap-4",
          )}
        >
          {/* Phones and tablets get the burger; the full menu from lg. */}
          <nav
            aria-label={navigationLabel}
            className={cn(
              "text-stage-muted hidden items-center lg:flex",
              stage
                ? "gap-4 text-[13px] whitespace-nowrap xl:gap-8 xl:text-[15px]"
                : "gap-5 font-mono text-sm whitespace-nowrap",
            )}
          >
            <NavLinks
              links={content.nav.links ?? []}
              cta={{
                href: contact,
                label: content.nav.cta,
                placement: "nav",
                className:
                  "text-primary hover:text-primary/80 transition-colors",
              }}
              className="contents"
              itemClassName="hover:text-foreground transition-colors"
            />
          </nav>

          <MobileMenu
            links={content.nav.links ?? []}
            cta={{ href: contact, label: content.nav.cta }}
            navigationLabel={navigationLabel}
            openLabel={menuLabel}
            closeLabel={closeLabel}
          />
          {locale ? (
            // ludvik4.dev: the WhatsApp chat, beside the language switch.
            <WhatsAppLink
              copy={uiFor(locale).whatsapp}
              placement="header"
              aria-label={uiFor(locale).whatsapp.label}
              title={uiFor(locale).whatsapp.label}
              className="text-whatsapp hover:bg-accent focus-visible:ring-ring grid size-10 place-items-center rounded-full transition-colors focus-visible:ring-2 focus-visible:outline-none max-lg:order-first"
            >
              <WhatsAppMark className="size-5" />
            </WhatsAppLink>
          ) : null}
          {locale ? (
            <LanguageSwitch
              current={locale}
              locales={enabledLocales()}
              label={chrome?.language ?? "Language"}
              stage={stage}
              // After the burger in the tree, so the RU build's menu keeps its
              // generated ids; first on screen below lg, last from lg up.
              className="max-lg:order-first"
            />
          ) : null}
        </div>
      </div>
    </header>
  );
}

// One dark footer site-wide, continuing the home's closing band. Its
// data-site-footer marker turns on the overscroll layer in globals.css.
export function SiteFooter({ content }: { content: MarketContent }) {
  // ludvik4.dev only: the RU market's content has no locale.
  const whatsapp = content.locale ? uiFor(content.locale).whatsapp : undefined;
  return (
    <footer
      data-site-footer
      className="bg-intro border-t border-white/10 pb-[env(safe-area-inset-bottom)] text-white/45"
    >
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-2 px-6 py-6 font-mono text-sm">
        {/* The year is the build's: every deploy rebuilds the static page. */}
        <span>
          © Ludvik4 · {new Date().getFullYear()} · {content.home.footerReach}
        </span>
        <span className="flex flex-wrap items-center gap-5">
          {content.footer.links.map((link) =>
            link.href === TELEGRAM_URL ? (
              <TelegramLink
                key={link.href}
                href={link.href}
                placement="footer"
                className="hover:text-white"
              >
                {link.label}
              </TelegramLink>
            ) : link.external ? (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white"
              >
                {link.label}
              </a>
            ) : (
              <Link
                key={link.href}
                href={link.href as Route}
                target={link.newTab ? "_blank" : undefined}
                className="hover:text-white"
              >
                {link.label}
              </Link>
            ),
          )}
          {whatsapp ? (
            <WhatsAppLink
              copy={whatsapp}
              placement="footer"
              className="hover:text-white"
            >
              WhatsApp
            </WhatsAppLink>
          ) : null}
          {/* Renders nothing on RU and on any build without a PostHog key —
              the footer is shared, so the control suppresses itself. */}
          <ConsentSettingsButton className="h-auto p-0 font-mono text-sm font-normal text-white/45 hover:bg-transparent hover:text-white" />
        </span>
      </div>
      {whatsapp ? <WhatsAppFloat copy={whatsapp} /> : null}
    </footer>
  );
}

// Three equal cards read as equal offers: one row on wide screens (3 cols),
// two on tablet (the 3rd card spans the row and lays out title-left /
// description-right so it looks intentional, not a leftover), one on phone.
export function ServiceGrid({ items }: { items: ServiceCard[] }) {
  const stretchLast = items.length === 3;

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((s, i) => {
        const spanRow = stretchLast && i === 2;
        return (
          <div
            key={s.title}
            className={cn(
              "border-border bg-card rounded-2xl border p-6",
              spanRow && "sm:col-span-2 lg:col-span-1",
            )}
          >
            <div
              className={cn(
                spanRow && "sm:flex sm:items-start sm:gap-10 lg:block",
              )}
            >
              <div className={cn(spanRow && "sm:w-2/5 sm:shrink-0 lg:w-auto")}>
                <div className="mb-3 flex items-center gap-2">
                  <span className="bg-primary/50 h-px w-8" />
                  <span className="font-mono text-[10px] tracking-wider text-[#9ca3af] uppercase">
                    {s.module}
                  </span>
                </div>
                <h3 className="text-lg font-bold">{s.title}</h3>
              </div>
              <p
                className={cn(
                  "text-muted-foreground text-sm leading-relaxed",
                  spanRow ? "mt-2 sm:mt-0 lg:mt-2" : "mt-2",
                )}
              >
                {s.body}
              </p>
              {s.href && s.linkLabel ? (
                <Link
                  href={s.href as Route}
                  className="text-primary mt-4 inline-block font-mono text-xs font-semibold"
                >
                  {s.linkLabel} →
                </Link>
              ) : null}
            </div>
          </div>
        );
      })}
    </div>
  );
}
