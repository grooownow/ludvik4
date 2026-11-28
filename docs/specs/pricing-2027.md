# Spec: pricing-2027 — ludvik4.dev prices for the 2027 business plan

## Problem

The prices on ludvik4.dev (EN, ES, RU) are the launch prices from
2026-10-31: lower than the 2027 price list the owner approved on 2026-11-28
from the market research (`Pet-projects/business-plan/research/ceny-rynok-es-eu.md`).
Three packages carry a "until 31 December" launch offer, animation is sold as
a service of its own, and "Web apps" undersells a line that also covers
desktop programs and other digital services. The site goes into the owner's
residence business plan (December 2026), where an examiner compares the
plan's prices with the site's. They have to match.

## Scope

ludvik4.dev only (the EN market build: `/`, `/es`, `/ru`). ludvik4.ru
(`pricing-draft.ts`, `/uslugi`, roubles) is not touched.

1. New package prices (excl. VAT; the VAT total under each card is derived):

   | Service                   | Basic       | Plus        | Premium     |
   | ------------------------- | ----------- | ----------- | ----------- |
   | Landing pages             | €300        | €550        | €850        |
   | Websites                  | €800        | €1,350      | €2,200      |
   | Apps and digital services | from €2,500 | from €5,000 | from €9,000 |
   | Automations               | €600        | €1,500      | from €3,000 |

2. No launch offers: drop every `oldPrice` and `promo` on EN, ES and RU.
3. Animation is no longer a service: the `web-animation` tab and page go in
   all three languages, with the home hall, the hero's "I want this
   animation" CTA (it now opens the contact page without a service), the order
   prefill and the mentions in meta descriptions, the FAQ and the terms of
   service. Old URLs `/services/web-animation`, `/es/services/web-animation`
   and `/ru/services/web-animation` redirect permanently to the language's
   `/services`. Animation inside a package (e.g. "Custom animation in your
   brand's style" in Premium) stays: it is part of the design, not a service.
4. "Web apps" becomes "Apps and digital services" / "Aplicaciones y
   servicios digitales" / "Приложения и цифровые сервисы" wherever the five
   (now four) services are named: the services tab, its SEO title and lead,
   "related" links, the home hall, meta descriptions, the FAQ, terms of
   service. The slug `web-apps` stays (URL stability). The MVP detail page
   (`/services/mvp-development`) keeps its own wording.
5. Terms of service: "Last updated" moves to 29 November 2026 in all three
   languages, since the payment clause changes.

## UX flow

Unchanged: home → hall → services tab → package → contact with prefill.
The home collection shows five halls instead of six (four services and
"Something else?").

## Data model

None. Prices are static strings in `international-pricing.ts`; ES and RU
merge them by position (`localizePricingServices`).

## Edge cases

- Old animation links (search results, shared links) → 308 to `/services`
  of the same language, not 404.
- `/contact?service=web-animation` from an old link → the contact page with
  no prefill (unknown keys are ignored).
- ES/RU lists must still match the EN list by position (the merge throws
  otherwise) — 4 services each.

## Test scenarios

- unit: EN package prices per service equal the table; no package has
  `oldPrice` or `promo` in EN, ES, RU; there is no `web-animation` service in
  any language; the app service is named per language.
- unit: redirects contain the three animation rules on the EN market and
  none on RU.
- unit: sitemap has no `web-animation` URL; order prefills have no
  `web-animation` key.
- component: home renders 4 service halls + "Something else?", no animation
  link; the hero CTA points to `/contact`.
- e2e/browser smoke: `/services`, `/es/services`, `/ru/services` show the new
  prices; `/services/web-animation` redirects.

## Out-of-scope

- The support subscription (€49/€89/€149) on the site — with "How we work"
  (business-plan item A.3).
- Package contents and timelines (only the animation-service mentions change).
- ludvik4.ru and its roubles.

## Status

`approved` — the owner approved the price table, the removal of animation
and the rename in chat on 2026-11-29.
