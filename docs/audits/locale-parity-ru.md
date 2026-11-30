# Locale parity audit: ludvik4.dev EN vs RU (`/ru/...`)

Branch `feat/locale-parity`, audited 2026-11-30. Read-only audit: English (root, `SITE_MARKET="en"`) is the source of truth; RU = `src/features/site/locales/ru/` served under `src/app/[locale]/`. ludvik4.ru (`SITE_MARKET="ru"`) is out of scope.

Format: `- [severity] page/area — what differs — EN: file:line "quote" / RU: file:line "quote" — fix`.

## Findings

### Routes (all pages)

All EN storefront routes exist under `/ru`: home, `/services`, 3 detailed service pages (`websites`, `workflow-automation`, `mvp-development`), 5 pricing tabs (`landing-pages`, `website-packages`, `web-apps`, `automation-packages`, `consulting`), `/work` + 4 works, `/about`, `/contact`, `/privacy`, `/cookies`, `/legal-notice`, `/terms-of-service`, localized 404 (`src/app/[locale]/**`, `src/lib/i18n.ts:87-93`). Only exceptions are the two known EN-only sections below.

- [severity: high] Guides (`/guides`, 3 guides) — known EN-only: no `/ru/guides`; the RU header menu still shows "Гайды" and lands on the English index — EN: `src/features/site/content.ts:543` "{ href: "/guides", label: "Guides" }" / RU: `src/features/site/locales/ru/content.ts:32` "{ href: "/guides", label: "Гайды" }" (stays unprefixed per `src/lib/i18n.ts:57` "Blog, guides, Gridfin and qa-pilot exist in English only.") — fix: translate the 3 guides + index into RU (and add `/guides` to `TRANSLATED`), or drop/mark the menu item "(EN)" on RU.
- [severity: high] Blog (`/blog`, `src/content/blog/en/`) — known EN-only: no RU articles; RU About links to the English blog — EN: `src/features/site/international-pages.tsx:278` "href={"/blog" as Route}" / RU: `src/features/site/locales/ru/ui.ts:76` "Пишем о разработке с AI, спецификациях, тестах и запуске продуктов. Статьи — на английском." — fix: owner decision (translate articles or keep the honest "на английском" note, which is already there).

### SEO / metadata / hreflang / sitemap

Titles and descriptions exist for every RU page (`src/features/site/locales/ru/ui.ts:90-141`, layout `locale-seo.ts:84-118`, service/tab pages `src/app/[locale]/services/[slug]/page.tsx:41-45`) and match the meaning of the rendered EN metadata.

- [severity: medium] All `/ru` pages — RU is deliberately `noindex`, left out of every hreflang set and out of the sitemap, while EN and ES are indexed and cross-linked (design decision from spec 2026-10-31 to avoid competing with ludvik4.ru) — EN: `src/features/site/locale-seo.ts:30` "const INDEXED: Locale[] = ["en", "es"];" / RU: `src/features/site/locale-seo.ts:79` "...(indexed ? {} : { robots: { index: false, follow: true } })" and `src/features/site/seo.ts:265` "ludvik4.dev's Spanish pages (Russian ones are noindex: never listed)." — fix: owner decision; for full SEO parity add "ru" to `INDEXED` (gives hreflang `ru`, sitemap `/ru/*` entries, drops noindex), accepting overlap with ludvik4.ru.
- [severity: low] Work case pages — EN case pages set the cover screen as `og:image`, RU case pages pass no image — EN: `src/app/work/[slug]/page.tsx:45` "images: [image]," / RU: `src/app/[locale]/work/[slug]/page.tsx:44` "return localePageMetadata(locale, `/work/${slug}`, {" (title/ogTitle/description only) — fix: pass `devRuCaseSite.seo(slug).image` into the RU (and ES) case metadata as `openGraph.images`.

### Home, nav, footer, mobile menu, 404

Checked `enContent.home` vs `ruContent.home` (`content.ts:518-838` vs `locales/ru/content.ts:7-216`): same sections and order (stage, collection with 6 halls incl. Consulting → `/services/consulting`, work, three steps, about, closing), same hall targets, same facts ("8+ years" / "Больше 8 лет", Spain · worldwide), same CTA targets (`/contact`, `/about`). Nav (4 links + Contact), footer (Privacy, Cookies, Terms, Legal notice, Telegram, WhatsApp, cookie settings), mobile menu (same `nav.links`), language switch, WhatsApp copy, hall-plan labels (`hall-plans.tsx` NOTES.ru incl. "второе мнение") and the 404 copy all match. `intro`/`hero`/`scopes`/`aiBlock`/`howItWorks`/`about` reuse English on RU but are rendered only by the retired `home-en.tsx`/`home-ru.tsx` (not on any live route) — no finding.

- [severity: low] Home work exhibits — the RU smallFriendFiles card shows the English screenshot and opens the English app, while the RU case page for the same work opens the Russian app — EN: `src/features/site/international-content.ts:203` "website: "https://smallfriendfiles.fyi/en"," / RU: `src/features/site/locales/ru/international-content.ts:153` "website: "https://smallfriendfiles.fyi/en"," and `:140` "Английская главная страница smallFriendFiles…" vs `src/features/site/case-gallery.ts:64` "website: "https://smallfriendfiles.fyi/ru"," — fix: pick one for RU (likely `/ru` app URL + a Russian screenshot, like Secret Santa's `secret-santa-ru.webp`).

### Services index and pricing tabs (incl. Consulting)

Prices, "from" prices and the 21% VAT totals are not typed in RU: they are merged from English by position (`international-pricing.ts:905-939`, `vat.ts:51-67`), so every headline price and VAT figure is identical by construction. Compared item by item: all 5 services, 15 packages (item counts 7/5/7, 8/7/9, 6/5/5, 4/6/6, 6/5/4), terms (days/weeks/months), in-text money (€50/h, 10 h = €500 for 2 months, €900, from €1,000, from €1,200, from €1,500, €440/month up to 8 h, from €20/month), benefits, tech, examples, needs, related links, "in every package" lists, gallery captions, hub copy, closing and the order prefill — all present with the same numbers and meaning. Consulting is fully present in RU (hall, tab, packages, benefits, examples, services meta "консалтинг", terms §3 payment, hall plan note).

- [severity: low] Pricing package terms — RU prefixes every term with "срок:" except the Consulting "Reviews and design" term (EN has no prefix anywhere) — EN: `src/features/site/international-pricing.ts:69` "term: "3–5 working days"," and `:460` "term: "1–4 weeks"," / RU: `src/features/site/locales/ru/pricing.ts:67` "term: "срок: 3–5 рабочих дней"," vs `:444` "term: "1–4 недели"," — fix: drop "срок:" from all RU terms (match EN/ES) or add it to the consulting one.
- [severity: low] Apps and digital services, Premium — "vision" translated as "философия" — EN: `src/features/site/international-pricing.ts:291` "Product strategy: vision, positioning and a roadmap" / RU: `src/features/site/locales/ru/pricing.ts:280` "Стратегия продукта: философия, позиционирование, план развития" — fix: "видение".
- [severity: low] Consulting lead — "your tech" rendered as "вашу технику" (reads as hardware/equipment) — EN: `src/features/site/international-pricing.ts:699` "An independent look at your tech and your use of AI." / RU: `src/features/site/locales/ru/pricing.ts:666` "Независимый взгляд на вашу технику и работу с ИИ." — fix: "на ваши технологии" / "на ваш технический стек".
- [severity: low] Consulting examples — "a company with its own IT" narrowed to one IT person — EN: `src/features/site/international-pricing.ts:723` "A company with its own IT" / RU: `src/features/site/locales/ru/pricing.ts:690` "Компания со своим IT-специалистом" — fix: "Компания со своим IT-отделом" (or "своей IT-командой").

### Detailed service pages (websites, workflow-automation, mvp-development)

Same sections in the same order (eyebrow, h1, lead, outcome, fit, includes, examples, process, boundaries, related guide, enquiry CTA → `/ru/contact`), same item counts (3/5/3/4/3 each) and meaning (`international-content.ts:61-179` vs `locales/ru/international-content.ts:11-129`).

- [severity: low] Related planning guide block — on RU service pages the guide link text is the English guide title (guides are EN-only) and the RU intro does not say the guide is in English — EN: `src/features/site/international-pages.tsx:225` "{relatedGuide.title} →" / RU: `src/features/site/locales/ru/ui.ts:46` "guideTitle: "Гайд по подготовке"," — fix: give RU a Russian link label with "(на английском)", or hide the block on RU until guides are translated.

### Work index and case pages

`/ru/work` and the 4 works exist, same order (`case-slugs.ts`), same layouts, points, screens and stacks; index title/lead and work meta match the rendered EN page (`src/app/work/page.tsx`). Note: the RU case texts are not a translation of the EN `enTexts` — `devRuCaseSite` reuses the ludvik4.ru gallery copy (`src/features/site/case-sites.ts:627-647` "const ru = caseGalleries[slug];"), so ludvik4.ru-specific facts leak into `/ru/work`. smallFriendFiles and Secret Santa match EN in substance; Gridfin and qa-pilot do not:

- [severity: medium] Gridfin case — RU says the landing is in Russian and English; on ludvik4.dev the RU "Открыть лендинг" button opens the English-only `/gridfin/en`, and EN says "several languages" — EN: `src/features/site/case-sites.ts:269` "A sales page in several languages…" and `:274` "The landing is live in several languages and early access is open." / RU: `src/features/site/case-gallery.ts:605` "Продающая страница на русском и английском…" and `:610` "Лендинг запущен на русском и английском, идёт ранний доступ." — fix: give `/ru/work/gridfin` its own text following EN ("на нескольких языках") instead of the ludvik4.ru copy.
- [severity: medium] qa-pilot case — RU result claims a Russian-and-English landing; EN says only "its own landing page", and the RU button opens the English-only `ludvik4.dev/qa-pilot` — EN: `src/features/site/case-sites.ts:387` "The plugin is published on GitHub and on its own landing page." / RU: `src/features/site/case-gallery.ts:949` "Плагин опубликован на GitHub и на отдельном лендинге на русском и английском." — fix: RU text for the .dev locale: "на GitHub и на отдельном лендинге".
- [severity: low] Gridfin and qa-pilot "open the landing" buttons — on `/ru` they open English landings without saying so (the ES locale warns "(en inglés)") — EN: `src/features/site/case-sites.ts:241` and `:349` "websiteLabel: "Open the landing"," / RU: `src/features/site/case-gallery.ts:577` and `:911` "websiteLabel: "Открыть лендинг"," — fix: "Открыть лендинг (на английском)" for the .dev RU locale only.

### About

Same structure (breadcrumbs, eyebrow, h1, lead, 3 sections, Articles block, enquiry CTA) and facts (Valencia, founder-led, qa-pilot as evidence) — `ui-copy.ts:134-156` vs `locales/ru/ui.ts:56-78`. Only the extra, accurate "Статьи — на английском." (covered by the Blog finding). No other finding.

### Contact page and contact form

Same eyebrow/title/body, same direct email + Telegram, same form fields, placeholders, submit/submitting/success, same privacy notice (Resend, outside the EEA) and link to `/ru/privacy`; server messages localized in `src/features/lead/lead-messages.ts:53-69`; package prefill built from the same EN prices (`locales/ru/pricing.ts:775-778`). No finding.

### Privacy, Cookies, Legal notice, Terms

Compared paragraph by paragraph (`privacy-page.tsx`, `legal-en.tsx` vs `locales/ru/legal.tsx`): same 10 privacy sections, same providers (Vercel, Resend, PostHog EU, Sentry, Telegram, WhatsApp), same retention (12 months), same cookie facts (`ph_` up to 12 months, `ludvik4_lang` 12 months, Turnstile), same owner data (address, NIF Z2391039X), same payment terms incl. consulting (50/50, hours after each session, packs and advisor prepaid), same 14-day withdrawal, same governing law, same "last updated 12 November 2026", internal links kept in `/ru`. No finding.

## Summary

| Severity  | Count  | Findings                                                                                                                                                                                                                                                |
| --------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| high      | 2      | Guides EN-only; Blog EN-only (both known)                                                                                                                                                                                                               |
| medium    | 3      | RU noindex / no hreflang / no sitemap (deliberate, owner decision); Gridfin case "RU+EN landing" claim; qa-pilot case "RU+EN landing" claim                                                                                                             |
| low       | 8      | case-page og:image missing; smallFriendFiles exhibit EN screenshot/URL; "срок:" prefix inconsistency; "vision" → "философия"; "вашу технику"; "IT-специалистом"; English guide link title on service pages; landing buttons don't say "(на английском)" |
| **total** | **13** |                                                                                                                                                                                                                                                         |

No price, package, term or VAT mismatch exists: RU prices are derived from English at build time and every in-text figure matches. Consulting is fully present in RU. The structural root cause of the two medium case findings is that `/ru/work/*` reuses the ludvik4.ru gallery copy (`case-gallery.ts`) instead of RU texts written from `enTexts`.

## Resolution (2026-11-30, branch `feat/locale-parity`)

- Guides: translated (`/ru/guides/*`, indexed with the rest of /ru since `feat/ru-indexing`); menu and service pages link to them.
- Blog: next stage, agreed with the owner.
- noindex/hreflang/sitemap: owner opened /ru for search the same day (branch `feat/ru-indexing`): indexed, in the sitemap and hreflang.
- Case pages: share their cover image.
- smallFriendFiles home card: Russian screenshot and the `/ru` app.
- Package terms: «срок:» prefix dropped everywhere.
- «философия» → «видение», «вашу технику» → «ваши технологии», «IT-специалистом» → «IT-отделом».
- Gridfin and qa-pilot on /ru/work: no Russian-landing claim; «Открыть лендинг (на английском)».
