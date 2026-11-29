# Plan: consulting-service

Touch-points (content lives in `src/features/site/`):

- `international-pricing.ts` — `CONSULTING_*` constants, the `consulting`
  service last; apps example; automation "team training" wording.
- `locales/es/pricing.ts`, `locales/ru/pricing.ts` — the same, by position.
- `content.ts` (EN home), `locales/es/content.ts`, `locales/ru/content.ts` —
  the consulting hall; `HallExhibit` gains `consult`.
- `hall-plans.tsx` — the `consult` drawing and its note per language.
- `international-content.ts` — FAQ price answer.
- `ui-copy.ts`, `locales/es/ui.ts`, `locales/ru/ui.ts`,
  `src/app/services/page.tsx` — meta descriptions.
- `legal-en.tsx`, `locales/es/legal.tsx`, `locales/ru/legal.tsx` — payment.
- Tests: `international-pricing.test.ts`, `locale-content.test.ts`,
  `home.test.tsx`, `content.test.ts`, `sitemap.test.ts`, `pricing-page.test.tsx`.

No schema change, no env var, no route file.

Open decisions: none (unit in `term`, order after Automations, no training).

NO UNRESOLVED DECISIONS
