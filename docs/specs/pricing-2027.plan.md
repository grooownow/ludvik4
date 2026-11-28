# Plan: pricing-2027

Touch-points (no new slice: content lives in `src/features/site/`):

- `international-pricing.ts` — EN prices, no offers, drop the animation
  service and its constants, rename apps, drop the `web-animation` prefill.
- `locales/es/pricing.ts`, `locales/ru/pricing.ts` — drop `promo`, the
  animation service and its constants, rename apps, drop `prefill.animation`.
- `content.ts` (EN home only), `locales/es/content.ts`, `locales/ru/content.ts` —
  drop the animation hall, hero CTA → `/contact`, rename the apps hall.
- `international-content.ts` — FAQ prices and names.
- `ui-copy.ts`, `locales/*/ui.ts`, `src/app/services/page.tsx` — meta
  descriptions; terms "updated" date.
- `legal-en.tsx`, `locales/es/legal.tsx`, `locales/ru/legal.tsx` — payment clause.
- `config/redirects.ts` — three permanent animation redirects, EN market only.
- Tests: `international-pricing.test.ts`, `pricing-page.test.tsx`,
  `sitemap.test.ts`, `home.test.tsx`, `home-stage.test.tsx`, `content.test.ts`,
  `order-prefill.test.ts`, redirects test.

No schema change, no env var, no route file added. `PricingLocaleCopy.prefill`
loses `animation`; `galleryCaptions` stays (ludvik4.ru's animation tab uses
the shared gallery).

Open decisions: none (hero CTA, five halls, terms date are recorded in the spec).

NO UNRESOLVED DECISIONS
