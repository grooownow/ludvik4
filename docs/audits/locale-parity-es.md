# Locale parity audit — English vs Spanish (ludvik4.dev)

Date: 2026-11-30 · Branch: `feat/locale-parity` · Scope: EN (root routes, `SITE_MARKET="en"`) vs ES (`/es/...`). ludvik4.ru (RU market) and the `/ru` locale are out of scope.
Read-only audit; English is the source of truth. Line numbers refer to the files at the commit `1447007`.

Format: `- [severity] <page/area> — <what differs> — EN: file:line "quote" / ES: file:line "quote" — fix: <what ES needs>`

## Routes (coverage)

Every EN storefront route has an ES twin: `/`, `/services`, `/services/<slug>` (3 detail pages + 5 pricing tabs incl. `consulting`), `/work`, `/work/<slug>` (4 works), `/about`, `/contact`, `/privacy`, `/cookies`, `/legal-notice`, `/terms-of-service`, 404 (`src/app/[locale]/*`). Slugs are identical (sitemap derives `/es/...` from the EN entries via `isTranslatedPath`).

- [high] Guides (known EN-only) — `/guides` and its 3 guides (`internationalGuides`) exist in English only; ES nav links to the English hub — EN: `src/features/site/content.ts:543` `{ href: "/guides", label: "Guides" }` / ES: `src/features/site/locales/es/content.ts:43` `{ href: "/guides", label: "Guías" }` (stays unprefixed: `src/lib/i18n.ts:57` "Blog, guides, Gridfin and qa-pilot exist in English only") — fix: translate the guides hub + 3 guides to ES (`/es/guides/...`), or drop/label the ES nav item as English content.
- [high] Blog (known EN-only) — `/blog` (`src/content/blog/en/`) is English only; the ES About page links to it — EN: `src/features/site/ui-copy.ts:154` "We write about AI-assisted development, specifications, tests and shipping products." / ES: `src/features/site/locales/es/ui.ts:73` "Escribimos (en inglés) sobre desarrollo con IA…" — fix: owner decision; ES currently discloses the language, which is acceptable if the blog stays EN-only.

## Home (`/` vs `/es`)

Rendered by the shared `Home` view (`src/features/site/home.tsx`) from `enContent.home` / `esContent.home`. Sections and order are identical (stage → collection with 6 halls incl. Consulting → work gallery → three steps → about → closing → footer), hall links and CTAs point to the same (prefixed) targets, the 4 work exhibits come from `internationalWork` / `esWork` in the same order, the hall plan notes are translated (`hall-plans.tsx:36`). The legacy `intro`/`hero`/`howItWorks`/`scopes`/`aiBlock`/`about` blocks that ES copies from English (`locales/es/content.ts:47-53`) are not rendered by any live view — not a finding.

- [low] Home SEO — ES description drops "designing and building" and the share title is much longer than EN's — EN: `src/features/site/content.ts:524-526` shareTitle "Ludvik4 — founder-led web product studio", description "A founder-led web product studio based in Spain, designing and building custom websites, business workflow automations, MVPs, and web apps for clients worldwide." / ES: `src/features/site/locales/es/content.ts:22-24` "Ludvik4 — estudio de producto web con su fundadora al frente" / "Estudio de producto web en España con su fundadora al frente: webs a medida, automatizaciones, MVP y aplicaciones web para clientes de todo el mundo." — fix: optional; meaning is preserved, consider a shorter share title (≈60 chars) to match EN's length.

No other differences found on the home: halls, steps, about paragraphs (8+ years, Spain, worldwide), closing and exhibit copy match EN in facts and meaning.

## Nav, header, mobile menu, language switch, footer

Same 4 nav links in the same order, same CTA (`/contact`), same footer links (Privacy, Cookies, Terms, Legal notice, Telegram) opening in a new tab, same WhatsApp chat, translated chrome labels (`locales/es/ui.ts:4-23`). Mobile menu and language switch take their labels from the same objects.

- [low] Nav / breadcrumbs — "About" is rendered as "Estudio" (Studio), not "Sobre mí/Sobre nosotros" — EN: `src/features/site/content.ts:544` `{ href: "/about", label: "About" }`, `ui-copy.ts:110` `about: "About"` / ES: `locales/es/content.ts:44` `{ href: "/about", label: "Estudio" }`, `locales/es/ui.ts:29` `about: "Estudio"` — fix: optional wording; "Sobre nosotros"/"Estudio" both work, but the home about block itself says "Sobre mí" (`locales/es/content.ts:159`), so pick one term.
- See Routes: the ES "Guías" nav item leads to the English-only guides.

## Work index (`/work` vs `/es/work`)

Same view (`CasesIndexView`) with `enCaseSite` / `esCaseSite`; same 4 works, same order, translated UI (`case-sites.ts:141-177`).

- [medium] Work index SEO — ES metadata mirrors the stale `enUi.meta.work` ("Selected Work… public evidence… developer products, documentation"), not what the EN `/work` route actually publishes ("Work", list of the four projects, "shown screen by screen") — EN: `src/app/work/page.tsx:11-18` title "Work", description "Ludvik4 studio projects with their real screens: the smallFriendFiles pet medical file, the Gridfin starter kit, an online Secret Santa game and the qa-pilot plugin.", og "Ludvik4 work" / "Digital products shown screen by screen." / ES: `src/features/site/locales/es/ui.ts:107-113` title "Proyectos seleccionados", description "Proyectos seleccionados de Ludvik4 que puedes comprobar públicamente: productos para desarrolladores, documentación y código a la vista.", og "Productos digitales con pruebas públicas y verificables." — fix: rewrite ES `meta.work` from the EN route copy (and make the EN route read `enUi.meta.work` so they can't drift again).

## Case pages (`/work/<slug>` × 4)

Texts (`enTexts` vs `esTexts`, `case-sites.ts:182-605`) and screens (`case-screens-en.ts` vs `case-screens-es.ts`: 30 captions each, same order) match in structure, facts and numbers (4 languages, 5 languages, 1 January reveal, 1,300+ rules, Should ≤ 8, stacks). The view (`case-pages.tsx`) has no hard-wired English.

- [low] Case pages SEO — ES case metadata has no share image; EN sets the case cover as `og:image` — EN: `src/app/work/[slug]/page.tsx:41-46` `openGraph: { title: enCaseSite.ui.caseTitle(g.title), description: g.line, url: path, images: [image] }` / ES: `src/app/[locale]/work/[slug]/page.tsx:44-48` `localePageMetadata(locale, \`/work/${slug}\`, { title, ogTitle, description: g.line })`(no image) — fix: pass`esCaseSite.seo(slug).image`as the ES og image (extend`localePageMetadata`with`images`).
- [low] qa-pilot case — ES adds a language warning that EN doesn't need — EN: `case-sites.ts:349` `websiteLabel: "Open the landing"` / ES: `case-sites.ts:562` `websiteLabel: "Abrir la landing (en inglés)"` — fix: none required (accurate disclosure); listed only for completeness. The screens are English too (`case-screens-es.ts:431` `/cases/qa-pilot/en/hero-d.webp`).

## Services hub and pricing tabs (`/services`, `/services/{landing-pages,website-packages,web-apps,automation-packages,consulting}`)

Same view (`PricingPageView`); ES texts are merged with EN by position (`localizePricingServices`, `international-pricing.ts:905-938`), so headline prices, "from" prices and slugs always come from English and cannot drift; VAT (21 %) is computed from the same price (`international-pricing.ts:855`, `vat.ts`). Checked every tab line by line (`international-pricing.ts:13-753` vs `locales/es/pricing.ts:11-720`):

- 5 services in the same order, incl. **Consulting** (EN `international-pricing.ts:695-752` / ES `locales/es/pricing.ts:663-719`): lead, needs, related links, 6 examples, 6 benefits, 3 packages, everywhere list and note all present.
- Package names (Basic/Plus/Premium → Básico/Plus/Premium; Consultation/Reviews and design/Technical advisor → Consulta/Análisis y diseño/Asesor técnico), item counts and item order match.
- All in-text numbers match: terms (3–5 working days, 1–2/2–4/2–3/3–4/5–8/4–6 weeks, 2–3/4–6 months, 1–4 weeks, "per month, up to 8 hours"), page limits (5/10/20), journeys (2, up to 4), tools (2/4), support months (1/2/3/4/6, "one to three", "1 to 6"), consulting €50/h, 10-hour pack €500 valid 2 months, AI review €900, audit from €1,000, design from €1,200, AI agents from €1,500, running costs from €20/month.
- Featured flags, `detailHref`s, hub copy, closing block, gallery captions, prefill message and JSON-LD labels are present and equivalent.

No findings on the pricing pages.

## Service detail pages (`/services/websites`, `/services/workflow-automation`, `/services/mvp-development`)

Same view (`InternationalServiceView`); all sections (outcome, fit, deliverables, examples, process, boundaries, related guide, enquiry CTA) present with the same item counts and meaning (`international-content.ts:61-179` vs `locales/es/international-content.ts:6-124`). Consulting has no detail page in EN either (pricing tab only) — consistent.

- [medium] Service detail — related guide block sends ES readers to an English guide under an English title, while the ES copy presents it as a worksheet to fill in — EN: `src/features/site/international-pages.tsx:221-226` `href={\`/guides/${relatedGuide.slug}\`}`…`{relatedGuide.title} →`(titles from`internationalGuides`, English only) / ES: `src/features/site/locales/es/ui.ts:43-45` "Guía de planificación relacionada" / "Rellena esta plantilla práctica antes de pedir presupuesto…" — fix: translate the guides (see Routes) or, until then, mark the link "(en inglés)" in ES.
- [low] Service detail SEO — ES descriptions drop the "Founder-led" positioning of two pages — EN: `international-content.ts:66` "Founder-led website design and development for startups and small businesses: …", `:144` "Founder-led MVP and custom web app development for startup founders and small teams: …" / ES: `locales/es/international-content.ts:11` "Diseño y desarrollo web para startups y pequeños negocios: …", `:89` "Desarrollo de MVP y aplicaciones web a medida para fundadores y equipos pequeños: …" — fix: add "con su fundadora al frente" (as the rest of the ES site says) if the length budget allows.

## About (`/about` vs `/es/about`)

Same view (`InternationalAboutView`), same sections (eyebrow/title/lead, 3 sections, Articles, enquiry CTA) and metadata (`ui-copy.ts:134-156,174-181` vs `locales/es/ui.ts:53-75,93-100`). Facts match (Valencia, founder-led, trusted specialists, qa-pilot). Articles link → English blog (see Routes). No findings.

## Contact (`/contact` vs `/es/contact`) and lead form

Same view (`ContactPageView`) with the same email, Telegram link, lead form fields, privacy notice (Resend, outside the EEA) and package prefills (`locale-pages.tsx:24-41` vs `market-contact.tsx:14-31`). Form labels (`content.ts:189-199` vs `locales/es/content.ts:4-14`) and server messages (`src/features/lead/lead-messages.ts:19-52`) are complete in ES. No findings.

## 404

EN root `src/app/not-found.tsx` ("Page not found" / "Go home") and ES `LocaleNotFoundView` with `esUi.notFound` (`locales/es/ui.ts:82-86`) say the same thing. No findings.

## Legal pages (`/privacy`, `/cookies`, `/legal-notice`, `/terms-of-service`)

Compared paragraph by paragraph: `legal-en.tsx:111-319` and `privacy-page.tsx:26-271` vs `locales/es/legal.tsx:16-471`. Same sections in the same order (privacy 1–10, terms 1–8), same owner data (name, address, NIF Z2391039X, email), same providers (Vercel, Resend, PostHog EU, Sentry, Telegram, WhatsApp), same figures (≈1 minute IP hold, 12-month retention, `ph_` cookie up to 12 months, `ludvik4_lang` 12 months, 14-day withdrawal and refund, 50 %/50 % payment), the consulting payment clause added in `d28a4d0` (EN `legal-en.tsx:269-272` / ES `locales/es/legal.tsx:184-187`), same "last updated" date, internal links kept in ES (`LegalLink`). No content findings.

## SEO: metadata, hreflang, sitemap

- Every ES route has its own title/description (`locales/es/ui.ts:87-138`, pricing `seoTitle`/`lead`, service `title`/`description`, case `meta.caseStudy`), `og:locale es_ES`, a self canonical and EN/ES/x-default hreflang (`locale-seo.ts:31-80`); EN routes emit the matching `languageAlternates`. The sitemap adds an `/es` twin for every translated EN entry (`seo.ts:265-277`), so the 3 service pages, 5 pricing tabs incl. consulting, 4 works, about, contact and legal pages are all listed; guides and blog are correctly excluded.
- [low] Legal pages SEO — EN legal pages set no `openGraph`, so they inherit the default share banner; ES legal pages set `openGraph` via `localePageMetadata` without an image, which (per the repo's own note) drops the banner — EN: `src/app/cookies/page.tsx:5-10` (metadata with no `openGraph`), `src/app/opengraph-image.tsx:6-9` "It reaches the home and every page that does not set its own `openGraph`: a page that does replaces the whole object … image included." / ES: `src/features/site/locale-seo.ts:73-78` `openGraph: { title, description, url, locale }` (no `images`) — fix: give `localePageMetadata` a default `images: [SHARE_IMAGES.es]` (and the case cover on case pages, see Case pages).

## Summary

| Severity | Count | Findings                                                                                                                                                                                                                         |
| -------- | ----- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| high     | 2     | Guides EN-only; blog EN-only (both known)                                                                                                                                                                                        |
| medium   | 2     | Work index metadata copied from stale `enUi.meta.work`; service pages' related-guide link goes to English guides with English titles                                                                                             |
| low      | 6     | Home share title/description wording; "About" → "Estudio"; case pages lack og:image; qa-pilot "(en inglés)" label (informational); "Founder-led" dropped from two service descriptions; ES legal pages lose the default og:image |

What is at parity: every translatable route, the home (6 halls incl. Consulting, order, CTAs), nav/footer/mobile menu/language switch, all 5 pricing tabs incl. Consulting (prices, packages, items, terms, VAT come from EN by construction and every in-text number matches), the 3 service detail pages, the 4 case pages (texts and 30 screen captions), About, Contact + lead form labels and server messages, the 4 legal pages (incl. the new consulting payment clause), 404, hreflang and sitemap coverage.

## Resolution (2026-11-30, branch `feat/locale-parity`)

- Guides: translated (`/es/guides/*`), menu and service pages link to them.
- Blog: next stage, agreed with the owner.
- Work index meta: retranslated from the live EN copy; EN route reads the same object.
- Service detail related guide: now the Spanish guide.
- Case pages: share their cover image.
- Founder-led: restored in the two service descriptions; home description says "diseñamos y desarrollamos".
- Left as is: «Estudio» vs «Sobre mí»; ES legal pages keep no share banner (campaign art stays on the home, `locale-seo.ts`); qa-pilot "(en inglés)" is accurate.
