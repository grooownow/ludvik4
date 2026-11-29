# Spec: consulting-service — a Consulting service on ludvik4.dev

Status: shipped 2026-11-29 (approved by the owner 2026-11-29)

## Problem

The owner's residence business plan (December 2026) adds consulting to
direction A: advice on web development and AI, technical audits, system
design, bringing AI into a client's processes and development, and hands-on
work in the client's own systems. The examiner compares the plan's prices with
the site, so ludvik4.dev must sell the same service at the same prices. A
sixth home hall also fills the empty slot of the 3 + 2 grid left after
pricing-2027.

## Scope

ludvik4.dev only (EN market: `/`, `/es`, `/ru`). ludvik4.ru is not touched.

1. A fifth service, slug `consulting`, after Automations: "Consulting" /
   "Consultoría" / "Консалтинг". Three packages (excl. VAT):

   | Package            | Price     | Unit (in `term`)     |
   | ------------------ | --------- | -------------------- |
   | Consultation       | €60       | per hour             |
   | Reviews and design | from €900 | one-off, 1–4 weeks   |
   | Technical advisor  | €440      | per month, up to 8 h |

   Inside the packages: hands-on work in the client's code and services
   €50/hour; a 10-hour pack €500 (valid 2 months); AI review of the business
   €900 (credited to the implementation); bringing AI into business processes
   (set up and shown to the team) at automation package prices or €50/hour;
   technical audit from €1,000; system design and spec from €1,200 (credited
   if the studio builds it); AI agents in a development team from €1,500.
   No training or courses are sold (owner, 2026-11-29).

2. Home: a sixth hall "Consulting" before "Something else?", with its own
   line drawing (`consult` exhibit).
3. Apps: the "marketplace for digital goods" example becomes "an online shop
   or marketplace". There is no separate online-shop service.
4. Automations: "Team training" becomes "we show your team how to use it".
5. Mentions: EN FAQ prices, services meta descriptions (EN/ES/RU,
   `src/app/services/page.tsx`), terms of service payment clause (EN/ES/RU).

## UX flow

Unchanged: home → hall → services tab → package → contact with prefill
(`/contact?service=consulting&package=basic|plus|premium`).

## Data model

None. Static strings; ES/RU merge prices by position.

## Edge cases

- "€60" and "€440" stay parseable by `parseEuro`, so the VAT line and JSON-LD
  work; the unit lives in `term`.
- ES/RU lists must still match EN by position (5 services each).

## Test scenarios

- unit: EN consulting packages are €60 / from €900 / €440 with per-hour,
  per-month terms; ES and RU have the service at the same position with
  localized prices; no locale sells training.
- unit: order prefills include `consulting/basic`; sitemap lists
  `/services/consulting` in three languages.
- component: home renders 5 service halls + "Something else?", consulting
  links to `/services/consulting`.
- e2e/browser smoke: `/services/consulting`, `/es/...`, `/ru/...` render.

## Out-of-scope

- A separate SEO page for consulting (like `/services/websites`).
- ludvik4.ru.
