# Roadmap

Now / Next / Later — the working map for Ludvik4. Keep it short: one line per
item, link out to a doc (`docs/site-v0.md`, `docs/site-v0-setup.md`) instead of
writing detail here.

## Now

**[IN REVIEW 2026-11-30 · ludvik4.dev, branch `feat/blog-i18n`, merged to
`main`] The blog in Spanish and Russian.** All seven EN articles are
translated (`src/content/blog/en/es/`, `en/ru/`, same filenames) and ship as
`draft: true`: nothing is visible yet. The routes `/es/blog`, `/ru/blog` and
their articles, hreflang on EN articles, sitemap twins and in-language links
are built and were smoke-tested with the drafts flipped locally.
**Pending (owner):** read the review copies in `tmp-review/blog-es/` and
`tmp-review/blog-ru/`. **To publish:** flip both languages' files to
`draft: false`, list the slugs in `TRANSLATED_BLOG_SLUGS`
(`src/lib/i18n.ts`), extend the EN sitemap expectation in
`src/app/sitemap.test.ts`, run the gates, push
(`docs/rules/content.md` → Translations).

**[DONE 2026-11-30 · ludvik4.dev, branch `feat/locale-parity`, merged to
`main`] Language parity EN / ES / RU and the free first consultation.**
Audit: `docs/audits/locale-parity-es.md`, `docs/audits/locale-parity-ru.md`
(prices, packages and VAT already matched everywhere). Shipped on all three
languages: package totals name the rate («incl. VAT (21%)», «IVA incl.
(21%)», «с НДС (21%)»); a free first consultation (a call of up to 30
minutes, owner's choice; consulting stays €60/h beyond it) above the packages
on every service page, under the home's closing button, in step one, on
/contact and in the form («Your idea or task»). The three planning guides are
translated (`/es/guides`, `/ru/guides`, hreflang, ES sitemap). Audit fixes:
work-index meta retranslated from the live EN copy (one shared object), case
pages share their cover on /es and /ru, founder-led back in two ES
descriptions, RU terms without «срок:», three RU translation slips, the RU
smallFriendFiles card opens the Russian app, RU Gridfin/qa-pilot no longer
claim a Russian landing and label theirs English. ludvik4.ru untouched
(owner). Left as is: ES nav «Estudio» vs home «Sobre mí»; legal pages on /es
and /ru keep no share banner (`locale-seo.ts` keeps campaign art on the home).
**Follow-up 2026-11-30 (branch `feat/ru-indexing`):** the owner opened /ru
for search («мы сейчас не работаем с сайтом в зоне ру»): RU pages are
indexable, in the sitemap and in every hreflang set (en/es/ru/x-default).
**Next stage (agreed):** translate the seven EN blog articles into ES and RU
(done as drafts, see the entry above).

**[DONE 2026-11-29 · ludvik4.dev, branch `feat/consulting-service`, merged to
`main`] Consulting as a fifth service.** `/services/consulting` (EN/ES/RU) with
three formats: consultation €60/hour (hands-on work €50/hour, 10-hour pack
€500), reviews and design from €900 (AI review €900, technical audit from
€1,000, system design from €1,200, AI agents in a dev team from €1,500), and a
technical advisor at €440/month. Prices match the owner's business plan
(section 4.1 of the brief). No training or courses are sold: AI is set up in
the client's processes and shown to the team (automation packages now say so
too). Home has six halls again (3 + 3), the new one with a `consult` plan
drawing. Online shops are not a separate service: the apps tab covers them.
FAQ, meta descriptions and the terms' payment clause mention consulting.
Spec: `docs/specs/consulting-service.md`.

**[DONE 2026-11-29 · ludvik4.dev, branch `feat/pricing-2027`, merged to
`main`] 2027 prices, no animation service.** EN/ES/RU packages now carry the
price list approved for the owner's residence business plan (landing pages
€300/€550/€850, websites €800/€1,350/€2,200, apps and digital services from
€2,500/€5,000/€9,000, automations €600/€1,500/from €3,000); the "until 31
December" offers are gone. Animation is no longer sold as a service: tab,
home hall, hero CTA (now "Start a project"), FAQ, meta and terms mentions
removed; `/services/web-animation` (and `/es`, `/ru`) 308 to the services hub.
"Web apps" is now "Apps and digital services" (slug `web-apps` kept). The home
collection showed five halls (3 + 2 on desktop) until consulting made it six. ludvik4.ru is untouched.
Spec: `docs/specs/pricing-2027.md`. Next (business plan, item A.3): a "How we
work" page with the support subscription (€49/€89/€149).

**[DONE 2026-11-28 · ludvik4.ru, branch `feat/order-lead-signals`, merged to
`main`] Order mail: technical data and a «[проверить]» mark.** Prompted by two
template leads on 2026-11-27 ("отпишите в ватсап", different phones, no
service) that passed every check, likely WhatsApp-account warming. Every order
mail now ends with a technical-data block (full IP, User-Agent,
Accept-Language, time zone, screen, referrer, time on site, contact typed or
pasted); two or more suspicion reasons prefix the subject and the Telegram
signal with `[проверить] `. Nothing is blocked; no cookies or storage. The
function log gets the truncated IP and the reasons only. Privacy policy
updated (edition 28 Nov 2026). Spec: `docs/specs/order-lead-signals.md`.
ludvik4.ru redeploys itself (Deploy RU workflow). **User action:** upload
`cloud/order-function/dist/order-function.zip` to `ludvik4-order`
(`docs/playbooks/order-form-yandex-cloud.md` → «Обновление 2026-11-28»). After a few weeks of marked leads, decide whether
anything should be blocked.

**[DONE 2026-11-27 · all sites] Social artwork replaced with the L4 set.**
The approved light concept (01) now drives every link preview: ludvik4.ru
(home, `/cases`, `/uslugi/*`, Organization logo), ludvik4.dev (root
`opengraph-image`, now serving the static EN PNG instead of generated JSX) and
the `/es` and `/ru` homes. All paths live in
`src/features/site/share-images.ts`; the 1200 × 630 previews and the matching
square, feed (4:5) and story (9:16) post formats for RU, EN and ES sit in
`public/social/`. Removed: `og-image-ru.png`, `ludvik4-facebook-{es,ru}-v1.png`,
`hero-product-illustration.png`. A unit test asserts each file exists, its PNG
size, and the link previews stay under 300 KB (WhatsApp); another serves the
root route and compares bytes. Both builds pass, including function traces,
and `<head>` was checked on both production builds. Known gap (pre-existing):
ludvik4.dev subpages that set their own `openGraph` (`/services`, `/about`,
`/es/*`…) emit no `og:image`, because Next replaces the whole object.
**User action after deploy:** refresh the cached previews in the Facebook
Sharing Debugger and Telegram's @WebpageBot.

**[DESIGN REVIEW · Ludvik4 social sharing]** Four L4 banner directions at
1200 × 630 in `design.pen`, plus a fifth concept alongside them: a tear-off brief
with a QR code for a prefilled Telegram draft. The QR was decoded from the
rendered stub. Round 03 adds a patchbay banner: choose two numbered services
and send the pair. The local `tmp-review/ludvik4-patchbay.html` prototype routes
selected pairs into Telegram draft URLs; selection, replacement, and reset were
verified in Chromium at desktop and mobile widths. The user selected the light
concept (01). The master and all four formats use larger service text and a
lighter headline. The CTA matches the cookie button’s `#FF4FB6`. Verified PNG
exports (link, square, feed, story) are in `tmp-review/ludvik4-social.zip`.
The same four formats are available in English and Spanish on the canvas and
as `tmp-review/ludvik4-social-en.zip` and `tmp-review/ludvik4-social-es.zip`.

**[MONITOR PARTIAL 2026-11-23 · ludvik4.dev] GSC overview improved to 51
indexed / 30 excluded, but the weekly comparison is blocked.** The authenticated
property briefly rendered those totals (vs 50 / 31 on 16 Nov), then the Chrome
profile repeatedly quit and browser control timed out before performance,
exclusion-detail, sitemap-detected and P1 reports loaded. Public checks pass:
root sitemap 58 URLs (up from 54 after the EN/ES gallery release), Gridfin 8;
all eight canonical P1 URLs remain 200/indexable/self-canonical/in sitemap;
legacy blog 404s remain separate. Next: restore a stable authenticated browser
session and rerun the full comparison; do not treat 16 Nov query metrics as
current. Full status: `docs/seo/seo-handoff.md`. No mutation, commit or push.

**[DONE 2026-11-20 · ludvik4.dev, branch
`feat/es-works-gallery`, merged to `main`] Spanish works gallery.** `/es/work` and
`/es/work/<slug>` now use the same screen gallery as `/work` with Spanish
texts and Spanish screens at the English sizes (`public/cases/<slug>/es/`):
smallFriendFiles, Gridfin, Secret Santa; qa-pilot keeps its English screens
(English-only landing). Gridfin and Secret Santa got Spanish case pages, so
every `/work/<slug>` is a translated path (switch, sitemap, hreflang). Home
`/es`: four works with Spanish covers. Old Spanish text cards removed.
`scripts/gen-case-screens.ts <en|es>` replaces the EN-only generator. Spec:
`docs/superpowers/specs/2026-11-20-works-gallery-es.md`. Owner tested
locally; Spanish copy polished before the merge.

**[DONE 2026-11-17 · ludvik4.dev, branch `feat/en-works-gallery`] Works
gallery on .dev.** `/work` and `/work/<slug>` now use the RU `/cases` screen
gallery with English texts and English screens (`public/cases/<slug>/en/`):
smallFriendFiles, Gridfin, Secret Santa, qa-pilot — no FortNoise. `/ru/work`
shows the RU texts/screens; `/es/work` keeps the old text cards (Spanish
gallery is the open follow-up). Home grid: four works (2×2). Gridfin and
Secret Santa case pages are EN/RU only, so `isTranslatedPath` lists only the
two Spanish case studies. Spec: `docs/superpowers/specs/2026-11-17-works-gallery-en.md`.
Gridfin's three screens set `openWhole`: the viewer opens them fitted and a
click zooms (owner's call, 2026-11-18). Merged to `main` and pushed
2026-11-18. Next.js is now 16.4.6 (the two root-params advisories), and
picomatch GHSA-fc5q-39xc-vjpf is in `ignoreGhsas` until a patched release
exists (build-time Sentry path only). Open: the smallfriendfiles.fyi EN hero
shows a Russian app screenshot (fix on the SFF site). The repo runs on Node 26 (`.nvmrc`, CI, Vercel)
since 2026-11-22; exceptions: see `docs/playbooks/production-ru-timeweb.md` and
`docs/playbooks/order-form-yandex-cloud.md`.

**[MONITOR 2026-11-16 · ludvik4.dev] Impressions rose, but four P1 pages need
indexing work.** Rolling seven-day GSC comparison: 58 impressions vs 46
(+26.1%), 0 clicks in both periods, CTR 0%, average position 6.8 vs 7.8.
Index report updated 13 Nov: 50 indexed / 31 excluded, down from 56 / 25 at
the 12 Nov checkpoint. Root, websites, MVP and guides hub are indexed;
workflow automation is discovered/not indexed and the three guide details are
crawled/not indexed. Both sitemaps remain successful (54 root + 8 Gridfin
detected, with overlap); all eight P1 URLs pass technical preflight. The three
GSC 404 examples are obsolete `/blog/*` URLs, not commercial pages. Next:
request indexing for the four P1 exclusions after a live inspection, then
strengthen their contextual links/evidence and publish truthful `lastmod`
values when content actually changes. Full report: `docs/seo/seo-handoff.md`.
No code, console setting, indexing request, commit or push changed.

**[RESEARCHED 2026-11-12 · Spain SEO plan] Spanish commercial discovery is
the next acquisition focus.** Authenticated GSC access works through connected
Chrome: all 19 Spanish sitemap URLs are indexed. Google Web for 14 Oct–10 Nov
records 177 impressions / 0 clicks worldwide and 5 / 0 from Spain; the separate
Google generative-AI report records 13 impressions. Root sitemap processing is
successful (54 discovered, last read 12 Nov), so unchanged resubmission is not
pending. Research, commercial page roles, eight Spanish guide briefs and a
six-week sequence: `docs/seo/spain-search-growth-plan-2026-11-12.md`; current
evidence/access notes: `docs/seo/seo-handoff.md`. Owner review copy in ignored
`tmp-review/seo-plan-spain-2026-11-12.ru.md`. Working audience assumption:
Spanish-speaking small businesses first, EN Spain secondary. Next slice after
plan review: reconcile stale marketing rules, improve three ES commercial
pages, add `/es/guides` and reviewed ES website-brief/automation-scorecard
guides. This session changed reports only; implementation/publication has not
started. EN `/services/workflow-automation` still needs a targeted indexing
investigation; its ES counterparts are indexed.

**[DONE 2026-11-12 · ludvik4.dev] WhatsApp chat button.** A fixed
bottom-right button (captioned pill on desktop; smaller round button on
phones with a × that is remembered), a header icon and a footer link, all
opening `wa.me/34665575316` with a greeting in the page's language; clicks
report `contact.whatsapp_clicked`. Spec: `docs/specs/whatsapp-button.md`.

**[DONE 2026-11-12 · all sites] Museum captions removed.** No exhibit/hall
numbering, no mascot bubble; the mascot's label ends with the "I want this
animation" button; the RU home shows Тайный Санта instead of qa-pilot
(`docs/specs/immersive-home.md` → Change, 2026-11-12).

**[SHIPPED 2026-11-12 · ES home only] Facebook link-preview artwork.**
The approved pink service poster is adapted to 1200 × 630 in
`public/social/ludvik4-facebook-es-v1.png`. `/es` sets explicit Open Graph and
Twitter images through `localeHomeMetadata`; the other pages keep their
existing metadata. New unit checks were observed red before implementation,
then green; all 851 tests pass on Node 24 (Node 26 has existing jsdom
localStorage failures), lint and the EN production build pass, including
`✓ Function traces OK`. A local `facebookexternalhit` request confirms the
image metadata is in `<head>`, resolves to the production HTTPS asset URL,
and the served PNG is 1200 × 630. Browser regression checks on the RU production
build pass: 67 passed, 11 skipped (existing suite), using a separate temporary
PGlite database without resetting the working database.
Owner approved commit, push and publication on 2026-11-12. Released in
`4b16c3f`; Vercel deployment `dpl_EfDChHmNSRq4HurSxvRShXEy4GMt` is Ready.
Production `facebookexternalhit` verification passes: self-canonical `/es`,
expected OG/Twitter image, a public 1200 × 630 PNG matching the approved file
byte for byte, and no campaign image on `/`, `/ru` or `/es/about`. Facebook's
cached preview could not be observed/refreshed because Sharing Debugger
requires owner login. If stale, inspect the URL there and use Scrape Again.
Share target: `https://ludvik4.dev/es`.
Decision: `docs/decisions/0015-spanish-home-share-artwork.md`.

**[DONE 2026-11-12 · RU only] Works section as a screen gallery.** `/cases`
lists all five works (smallFriendFiles, FortNoise, Gridfin, Тайный Санта,
qa-pilot) as rows with screen strips; `/cases/<slug>` tells each work point by
point with its screens; any screen opens a fullscreen gallery
(`src/features/site/case-pages.tsx`, `screen-gallery.tsx`, `scroll-strip.tsx`,
data in `case-gallery.ts`, screens in `public/cases/<slug>/`). The RU header
«Работы» now leads to `/cases`; the home page is unchanged (its four exhibit
tiles; Secret Santa is only on `/cases`). Spec and per-project decisions:
`docs/superpowers/specs/2026-11-11-works-gallery-design.md`; mockups (not in
git) in `.design/works/`. Open: a live bug on ludvik4.ru/gridfin/ (gridfin
repo) — at 360–414px the header CTA «Получить ранний доступ» overflows the
screen; EN/ES `/work` pages were not touched.

**[MONITOR 2026-11-06 · refreshed 2026-11-12] The international sitemap doubled and the prior crawl-
depth regression improved.** `sitemap.xml` grew from 26 to 54 URLs: 35 EN/root
and 19 ES; all 54 return `200`, are self-canonical and indexable. `/ru` remains
intentionally `noindex` and outside the sitemap. New package pages are linked
from the home at depth 1; the three older monitored service-detail pages moved
from depth 3 to 2. Follow-up 2026-11-09: production signals are unchanged, but
GSC was blocked for a fifth run. On 12 Nov connected Chrome restored access:
56 indexed URLs overall, including all 19 ES URLs; root sitemap processing
succeeds with 54 discovered URLs and a 12 Nov read date. The restart and sitemap
submission actions are superseded. Use the current audit and handoff above.
Full evidence: `docs/seo/seo-handoff.md`.

**[2026-10-31 · incident] Vercel Functions Storage over the Hobby 10 GB.**
Cause: `src/features/blog/articles.ts` read articles through a dynamic path,
so Turbopack traced the whole repo into every blog function (~70 MB each) and
Vercel kept 63 deployments. Fixed on `fix/function-tracing`: ignore-marked
paths + `.mdx` includes, sharp excluded; blog function 70 → 10 MB, regular
pages 28 → 8 MB. Guard: `pnpm build` = `scripts/build.ts` (fails on the
whole-project warning) + `scripts/check-function-traces.ts` (allowlist, no
sharp, size budgets); rule in `docs/rules/architecture.md` → Server filesystem
reads. Vercel cleanup done by the agent: 78 old deployments deleted (each
project keeps current prod + up to 2 earlier); retention on all six projects
is preview/canceled/errored 1 day, production 1 week. Preview deploys off for
ludvik4 via `vercel.json` → `git.deploymentEnabled` (`main` only; verified: a
branch push made no deployment, the merge to main deployed). Do NOT use an
Ignored Build Step on `$VERCEL_ENV` — it cancelled a production deploy here
(the variable was not "production" at that step). Same `vercel.json` rule
pushed to main of pawfile (`apps/web/vercel.json`), fortnoise and
secret-santa; all three redeployed READY. It is read from the deployed
commit, so a branch cut before it still deploys previews until it merges main. Usage is GB-months accrued per billing day, so the 11.93 GB figure
stays until the period resets — expected, not a failure. Optional follow-up:
load PGlite lazily so signin/dashboard/auth functions drop ~21 MB.

**[SHIPPED 2026-10-31 · .dev only] ludvik4.dev in English, Spanish and
Russian.** EN stays at the root; `/es/...` and `/ru/...` mirror home,
`/services` + five package pages, the three detail service pages, `/work` and
its case pages, About, Contact (lead form + server messages), the four legal
pages, cookie banner, 404. Blog, guides, Gridfin, qa-pilot stay English (the
switch leads to that language's home). Header language switch (EN/ES/RU,
burger-menu glass panel) saves the choice in the `ludvik4_lang` cookie +
localStorage; `src/middleware.ts` opens a visitor's saved language, else the
browser language (`Accept-Language`), EN build only, never for bots.
Feature flag: `RU_LOCALE_ENABLED` in `src/lib/i18n.ts` (on). `/ru` was
`noindex` and out of hreflang/sitemap until 2026-11-30; since then ES and RU
are both indexed, in the sitemap and in hreflang. Prices are never typed
in translations: ES/RU take the EN price by position (`1500 €`,
`от 1 500 €`), VAT label per language. Spanish uses «tú» (es-ES); Russian
reuses approved ludvik4.ru wording minus everything Russia-specific. The lead
e-mail says which language the enquiry came from. ludvik4.ru unchanged: all
53 RU pages identical to `main` in markup and text (`pnpm build:ru-static`,
scripts stripped; only JS bundle hashes differ). Design (with the agent's
calls): `docs/superpowers/specs/2026-10-31-multilingual-dev-design.md`.
Translation brief + ES/RU glossary (use it for any copy edit):
`docs/superpowers/specs/2026-10-31-multilingual-translation-brief.md`. Still open: lawyer
review of the ES/RU legal pages (translators flagged: no LOPDGDD mention, no
model withdrawal form / art. 98.2 durable-medium consent, "prices exclude
VAT" wording for consumers, Cloudflare Turnstile missing from the privacy
notice's processor list — all inherited from the EN text); optional native
read of the Spanish copy; resubmit the sitemap in Search Console (now with
`/es` URLs); the landing-pages tab's "More about this service" links to
`/services/websites` (pre-existing, all languages).

**[SHIPPED 2026-10-31 · EN only] EN storefront parity.** ludvik4.dev gets the
RU offer in English: five services with packages and EUR prices set by the owner
(`/services`, `international-pricing.ts`; landing €200 / €350 / €500, sites
€500 / €850 / €1,300, web apps from €1,500 / from €3,000 / from €6,000,
animations €150 / €300 / from €700, automations €500 / €900 / €2,000; Plus
offers with a struck-out price until 31 December on landing pages, sites and
automations). Each card shows the price excluding VAT and, in small type, the
total with 21% Spanish VAT for private clients (`vat.ts`). Spain stated
openly, hall links, mascot bubble, package buttons prefilling `/contact`,
`/legal-notice` (NIF), `/cookies`, `/terms-of-service` (`/terms` belongs to
Gridfin). RU output unchanged (byte-compared). Merged `25a1ab7` + `cdb38a1`.
Research (git-ignored): `tmp-review/spain-pricing-2026-10-31.md` (Spanish
market and 18 studio price lists), `tmp-review/legal-research-en-2026-10-31.md`.
Owner decisions: struck-out prices stay (a real offer); the phone number and
the VAT treatment go in the written agreement. Still open: EN contract
templates must carry the phone, the 14-day withdrawal model form and the
legal-guarantee reminder (TRLGDCU art. 97.1 c, j, n); lawyer review of the
legal pages; VIES/ROI with the gestor before the first EU business client;
resubmit the sitemap in Search Console (owner's Google account; the Chrome
extension was not connected); remove the Plus offers after 31 December on both
markets. Blog articles were not translated. Design:
`docs/superpowers/specs/2026-10-31-en-storefront-parity-design.md`.

**[SHIPPED 2026-10-28] Security pass, both markets.** Order function: the
delivery trace is now gated by the function's own `ORDER_DEBUG_TRACE=1`, not
by a forgeable `Origin: http://localhost`; service/plan/price accept one line
of plain words (no links — they reach the Telegram signal and mail subject),
`page` only a site path; the rate limiter evicts idle IPs instead of a full
reset. EN: `/api/gridfin-lead` is same-origin only, its page link must point
at the site, plus a cap across all IPs (30/h per instance); Turnstile fails
closed in production without a secret; `.env*` ignored except the two
templates; `fast-uri` patched (`pnpm audit --prod` clean). Mascot bubble
remembers its dismissal in localStorage. Follow-up 2026-10-29 (done by the agent in the consoles): the rebuilt
function is live, `localhost` is gone from `ALLOWED_ORIGINS` and the captcha
hosts, scaling is capped (2 instances, 4 concurrent requests), and ludvik4.ru
sends HSTS, `X-Frame-Options: DENY`, nosniff, `Referrer-Policy`,
`Permissions-Policy` and `frame-ancestors 'none'` (Timeweb web-server
settings, see `docs/playbooks/production-ru-timeweb.md`); `www.ludvik4.ru` now 301s to the apex (ADR 0003 superseded); gzip/zstd compression on. Later: Turnstile on the Gridfin landing (its own repo), a shared
rate-limit store (Upstash) or Vercel Firewall rules, remove the leftover
template auth routes on EN, a CSP.

**[SHIPPED 2026-10-28 · RU only] Clear first screen, studio voice, services
and prices, order form.** Header tagline, glass burger, mascot bubble, «мы»
voice on the home and «О студии», halls reordered with «Анимации», one page
per service (`/uslugi/<slug>/`: packages, prices, live motion examples), hall
cards link to them, «Кейсы» → «Работы», blog price articles aligned. Order
form live on every RU CTA (Yandex Cloud function + SmartCaptcha, mail +
Telegram via the `tg.ludvik4.dev` relay); public endpoint and captcha key are
baked into `config/ru-static-env.ts`, no Timeweb vars needed. Privacy policy
and consent pages shipped. Still open: lawyer review
of the policy/consent and «152-ФЗ» wording, RKN notice (deferred), Web apps
examples and prices (handoff list). Details:
`docs/specs/ru-clarity-and-pricing-handoff.md`,
`docs/playbooks/order-form-yandex-cloud.md`.

Legal/payment groundwork for RU clients (2026-10-26, research, owner-only
notes outside the repo — path in `docs/legal/contracts-ru/README.md`): EU sanctions (Art. 5n, Reg.
833/2014) rule out companies established in Russia; target sole traders,
self-employed and individuals in Russia (sole traders/self-employed still to
confirm with a lawyer) plus companies outside Russia. Owner registers as
self-employed (НПД) for rubles; no acquiring at first. Contract templates
live in `docs/legal/contracts-ru/` (landing, site, web app and one-off job drafts,
2026-10-28). Next: lawyer review; reword «Работаем по договору» claims to
match.

**[MONITOR 2026-10-26] Sitemap discovery grew, but the new home weakened
commercial discovery.** The root sitemap expanded from 24 to 26 URLs with
`/contact` and `/qa-pilot`; all eight canonical P1 pages and service files pass.
After the immersive-home release, however, `/` no longer links to the three
service pages, which now sit at crawl depth 3. Restore direct Next.js `Link`s
from the relevant collection halls. GSC remains blocked by Google sign-in for a
third weekly run, so current performance and index totals are unverified rather
than inferred from empty public search checks. Full evidence and fix plan:
`docs/seo/seo-handoff.md`.

**[SHIPPED 2026-10-23] Exhibition home, both markets.** The jelly
roly-poly on a pink stage (live WebGL with a quality ladder and rocking
stills), collection halls as drawn plans under a cursor spotlight, three
steps, framed work, about and a closing call to action; contact and RU About
pages. Merged from `feat/immersive-home`; ludvik4.dev and ludvik4.ru both
serve it. Decisions: ADR 0013 (replaces 0012), ADR 0014. Open after release
(older-laptop check, phone layouts below the first screen):
`docs/specs/immersive-home.md` → "Handoff". Old home code kept.
Follow-up 2026-10-24 (PR #18): RU section titles a step smaller on desktop so
they stay on one line (e2e `home-headings.spec.ts`), and the new zod and
body-parser advisories patched (zod ^4.6.7; the dev-only Lighthouse zod 3.x
copy is ignored in `pnpm-workspace.yaml` until chromium-bidi moves to zod 4).
Follow-up 2026-10-24: the About block got the owner's portrait and a
first-person intro on both markets; the dev-only undici advisory is
overridden to 7.30.1.
Follow-up 2026-10-24: phones get a small bottom-right exhibit label (first
line only); the stage strip drops the quarter (desktop: "Est. 2024 ·
Worldwide" left, "Taking projects" right; phones: "Taking projects ·
Worldwide"); the closing band is tighter on desktop; the site footer reads
"Ludvik4 · <year> · Worldwide"; RU section titles reworded ("Всё, что работает
в браузере, — сделаю.", "Три шага, всё прозрачно.", "Работы, которые можно
посмотреть вживую.") and set at 44/50px so they stay on one line.

**[DESIGN EXPLORATION 2026-10-22] Roly-poly jelly mascot.** Two static
3D-style PNG concepts based on `design.pen` node `O7O2hV` were generated
outside Pencil; files, reference and prompts are in
`experiments/nevalyashka/README.md`. User preferred B and requested a wider,
rounder body; `variant-b-rounder-v2.png` is the latest image revision.
`experiments/nevalyashka/rocking-3d.html` is now a standalone volumetric WebGL
motion study with roll/pitch, damped impulses, a moving shadow, camera orbit,
pause and PNG export. Browser behavior and 375/768/1280 layouts verified;
details in the README. Local prototype for visual review, not deployed.

**[SHIPPED 2026-10-21] Live intro on desktop, none on phones.**
PR #14: design.pen's silk and smoosh shaders run live on
desktop, the glass drop refracts the copy and trails the cursor on a spring,
the intro fills the viewport, the header fades in with the scroll, and the
first scroll glides between intro and content. Fuchsia and its switcher are
gone; phones get no intro. Decision: `docs/decisions/0012-live-intro-scene.md`.
CI (Lighthouse included), Deploy RU and the Vercel production deploy all ran
on their own after the merge; both domains serve it. Leftover: ludvik4.ru
still serves the removed fuchsia files (Deploy RU does not delete old files).

**[SHIPPED 2026-10-21] Brand intro above the home hero, both markets.**
PR #13: full-bleed "Ludvik4" intro (candy / fuchsia
artwork from design.pen with a visitor switcher, live WebGL glass drop on
mouse devices) and the jelly robot replacing the hero diagram. Decision and
re-export steps: `docs/decisions/0011-intro-hero-webgl-drop.md`. CI green
(Lighthouse included). The push after the merge triggered neither Vercel nor
Actions, so both prod deploys were started by hand (Vercel API from `main`,
`Deploy RU` via workflow_dispatch); both domains serve the intro.

**[SHIPPED 2026-10-20] qa-pilot landing is embedded on both domains.**
`ludvik4.ru/qa-pilot/` (RU deck + RU/EN switch) and `ludvik4.dev/qa-pilot`
(English only) serve the landing built in a separate artifact session; both
case covers now show the landing, and "open project" leads to it. Source,
regeneration steps and evidence: `docs/specs/qa-pilot-landing.md`. After
deploy, run the smoke loops in both production playbooks.

**[MONITOR 2026-10-19] Discovery grew, but GSC remains blocked for a second
week.** The root sitemap expanded from 21 to 24 URLs with the smallFriendFiles
case and two client-facing English articles. All eight canonical P1 preflights
and all service files pass; four genuinely old `/blog/*` slugs remain `404`.
The monitor's browser still opens Google sign-in, so current performance,
submitted/detected counts, exclusions and URL Inspection states are explicitly
unverified. Public exact-title checks were empty but are not treated as GSC
evidence. Restore the authenticated session or provide exports, then rerun the
comparison. Full evidence and actions: `docs/seo/seo-handoff.md`.

**[SHIPPED 2026-10-12] smallFriendFiles portfolio case is live in both markets.**
Localized homepage cards, index entries and detailed cases describe the pet
medical-file workflow with actual product screenshots. PR #12, all five CI
checks, Vercel and Timeweb deploys passed. Both live cases, discovery feeds
and mobile/tablet/desktop layouts were verified. Footer links now wrap on
small screens. Evidence: `docs/specs/smallfriendfiles-case.md`.

**[FIXED 2026-10-12] Compact internal analytics confirmation is live on EN.**
The status is now a short line with a visible accessible close control, safe-
area padding and a height cap for enlarged text. Dismissal preserves the
analytics exclusion. CI, both builds and local/live mobile checks passed,
including 320×360 with 200% text. Evidence and deployment:
`docs/specs/internal-analytics-notice-fix.md`.

**[SHIPPED 2026-10-12] Two client-facing RU/EN article pairs are live.**
The quote-composition and DIY-AI-versus-developer articles are published on
ludvik4.ru and ludvik4.dev with localized metadata and shared covers. PR #10,
all five CI checks, Vercel and Timeweb deploys passed. All four live URLs,
canonicals, covers, mobile layouts and discovery feeds were verified. Evidence:
`docs/specs/client-editorial-pair-2026-10.md` and
`docs/seo/client-article-publication-2026-10-12.json`. The user explicitly
instructed autonomous publication through completion.

**[MONITOR 2026-10-12] Production remains technically indexable, but the GSC
comparison is blocked by browser authentication.** All eight canonical P1
preflights pass and the root sitemap still contains 21 URLs. Four genuinely old
`/blog/*` slugs return `404`; the English spec-driven-vs-vibe-coding article is
live and is not legacy. The automated Playwright browser was redirected to
Google sign-in, so current clicks, impressions, queries, page rows, index totals
and URL Inspection states are explicitly unverified rather than inferred from
empty public search checks. Restore the authenticated console session or supply
exports, then rerun the missing comparison. Full evidence and actions:
`docs/seo/seo-handoff.md`.

**[MONITOR 2026-10-05] DEV visibility recovered through new English content,
and commercial discovery began.** GSC reports 35 impressions / 1 click for
26 Sep–2 Oct versus 5 / 0. The new spec-first article earned the click and 15
page-level impressions; the new Cursor-rules article earned 10. Homepage,
guides, websites, and MVP each appeared once. P1 remains 7/8 indexed; workflow
still passes every technical check but fresh inspection again says `URL unknown
to Google`. Root-sitemap discovery grew from 19 to 21 URLs. Full evidence and
actions: `docs/seo/seo-handoff.md`.

**[MONITOR 2026-09-21] DEV visibility collapsed, but current-page indexing is
stable.** GSC reports 4 impressions / 0 clicks for 12–18 Sep versus 53 / 0;
all four impressions belong to genuine legacy 404s, while current EN content,
Gridfin, and commercial P1 recorded zero. Submitted indexing remains 19/5 and
P1 remains 7/8. The all-processed change from 24/6 to 23/7 is Google correctly
classifying `/blog/agents-ready-project` as a 404, not a current-route loss.
No manual action, security issue, or technical crawl fault was found. Full
evidence and next actions: `docs/seo/seo-handoff.md`.

**[MONITOR 2026-09-14] DEV visibility lost volume but improved in average
position.** GSC reports 53 impressions / 0 clicks for 5–11 Sep versus 78 / 1;
average position improved from 30.1 to 24.1. Live EN content fell from 48 to 24
impressions, genuine legacy 404s from 29 to 25, while canonical commercial P1
recorded one homepage impression. P1 remains 7/8 indexed; the workflow service
is again consistently classified as discovered/not indexed and still has no
crawl date despite a clean technical preflight. Full evidence and actions:
`docs/seo/seo-handoff.md`.

**[MONITOR 2026-09-07] DEV impressions are flat, but legacy 404 exposure has
grown sharply.** GSC reports 94 impressions / 1 click versus 96 / 1; average
position improved from 41.5 to 30.7. Current EN articles fell from 85 to 61
impressions, while genuine old 404s rose from 9 to 33 and still own the only
click. Canonical P1 remains 7/8 indexed. The workflow service passes every
technical check, but fresh URL Inspection now says `URL unknown to Google`
while the aggregate still calls it discovered. Full evidence and actions:
`docs/seo/seo-handoff.md`.

**[MONITOR 2026-08-31] DEV search visibility is growing through live English
content, not commercial pages.** The corrected weekly split is 109 impressions
on current EN content/docs versus 10 impressions and both clicks on genuine
legacy 404s; the previous report had mistakenly classified two now-live EN
articles as legacy. Overall: 119 impressions / 2 clicks versus 81 / 4.
Canonical P1 remains 7/8 indexed; `/services/workflow-automation` is still
discovered and never crawled despite a clean technical preflight. Full evidence
and actions: `docs/seo/seo-handoff.md`.

**[SHIPPED 2026-08-31] Turnstile captcha is live on ludvik4.dev — second
attempt, after a key mix-up.** The first attempt (2026-08-30) went in with the
**secret key in both slots** — Turnstile site and secret keys look alike
(`0x4AAAAAA…`) and the secret was pasted twice. The widget failed with
`TurnstileError 400020` ("Invalid sitekey" per
[Cloudflare's error codes](https://developers.cloudflare.com/turnstile/troubleshooting/client-side-errors/error-codes/)),
every submission was rejected with `reason: captcha` (fail-closed working as
designed), and the secret sat inlined in the public HTML as `data-sitekey` for
about an hour. Both variables were removed and production redeployed the same
evening; the owner then **rotated the secret in Cloudflare** and supplied the
real site key (`0x4AAAAAAEiKOnIiGtY11oGX`, 24 chars — site keys are short,
secrets are ~35). Both keys were verified against `siteverify` before adding
(a secret answers `invalid-input-response` to a dummy token, a site key
answers `invalid-input-secret`), added to Vercel Production, redeployed.

Verified live in a headless browser: the Managed widget renders "Success!"
above the submit button, no `TurnstileError` in the console, and a 752-char
`cf-turnstile-response` token is injected for a clean visitor. **Worth doing
once when convenient:** submit the form yourself on ludvik4.dev to see an
enquiry arrive end-to-end with the captcha in the path.

Lesson for the next key handover: the site key is the short one; verify
key type against `siteverify` before it goes anywhere public.

**[SHIPPED 2026-08-30] Server-side form errors are English.** The captcha
rejection and the validation fallback were still Russian copy on a form that
ships only on the EN storefront; both now match the rest of the action's
messages, with a test on the action pinning every visible string to ASCII.

**[SHIPPED 2026-08-30] Link spam rejected at validation.** Shipped the same
day as the finding above, as the layer that needs no keys: `leadSchema` now
rejects a name containing a link (a scheme, `www.`, or a bare domain) and
requires the message to still be ≥ 10 characters once every link is stripped,
so "Hi <link> Owner" fails validation while "redesign https://example.com —
the site loses mobile users" still passes. `verifyTurnstile` logs a warning on
every production submission it skips for lack of a secret.

**[PENDING USER] Two open actions from the analytics work.** Neither blocks
anything, both are one-off:

1. Revoke the old Sentry personal token (`sntryu_…`) at
   sentry.io → Personal Tokens. It is superseded by an internal-integration
   token and is no longer referenced anywhere.
2. Open one session replay in PostHog and confirm with your own eyes that the
   contact form's **Your task** textarea is masked. Inputs are masked in both
   the client config and the PostHog project default, but `<textarea>` is
   handled separately by rrweb and this is the one privacy-notice promise never
   verified against a live recording.

**[SHIPPED 2026-08-29] The RU storefront is provably free of foreign
analytics, and any device can now mute itself.** Two changes, from the same
question.

Sentry was never on `ludvik4.ru` — no DSN and no `sentry.io` string in any
chunk of the live site, and a static export has no server runtime to hold the
Node SDK either; a browser check of `/` and `/blog/cursor-rules/` records zero
third-party requests. PostHog _was_, until the `market === "en"` gate shipped
on 2026-08-28 (`6a61fbd`): 191 events over 65 sessions between 28 Jul and
28 Aug are still in PostHog EU. **Deleting them is a pending user decision** —
the owner chose to keep them for now.

What did need fixing was that the guarantee lived in an `if`. Timeweb's deploy
settings still carry `NEXT_PUBLIC_POSTHOG_KEY`, and Next.js inlines every
`NEXT_PUBLIC_*` it can see, so the key literal shipped inside JavaScript served
from ludvik4.ru as dead data. `config/ru-static-env.ts` now blanks it (and
`NEXT_PUBLIC_SENTRY_DSN`) for the RU build; `parseEnv` reads a blank as unset
rather than as an invalid URL. Verified by building with sentinel values and
grepping `out/`. Still worth doing when convenient: remove the variable from
the Timeweb dashboard too.

Second, `?ludvik4_internal=1` on any page mutes that browser — PostHog through
`analyticsEnabled()`, Vercel Web Analytics through `beforeSend`, `=0` to undo.
A visible bar confirms which happened, because the device this exists for is
usually a phone with no console. **The setting is per browser and per device**,
so it has to be opened once on the laptop and once on each phone browser.
Sentry is deliberately not muted. Operations: `docs/playbooks/analytics.md`
→ "Muting your own devices".

**[FINDING 2026-08-29] First traffic audit — 14 real visitors in 30 days, none
on the EN storefront.** PostHog recorded 73 sessions between 30 Jul and 29 Aug.
Classified by device fingerprint (`$timezone` + OS + screen vs. viewport, since
cookieless mode leaves no person to group by): **36 are the owner's own**
(`Europe/Madrid` + macOS + screens `1728x1117`/`1920x1080`), **23 are
automated** (800x600 screens with 1920x1080 viewports, 2000x2000 Facebook
crawlers, viewport equal to screen, `Etc/Unknown`/UTC clocks), leaving
**14 genuine visits — all of them on `ludvik4.ru`**.

Three things follow, in order of weight:

1. **`ludvik4.dev` has had no identifiable real visitor in a month** — and the
   lead form ships only in the EN build. The only working contact channel for
   real traffic is the Telegram link, which produced the month's only two
   conversions (Kaliningrad 05-08, Lisbon 08-08, the latter a 21-minute return
   visit that clicked it three times). No lead form submission all month: the
   single `lead.form_submitted` is the owner's own test on 28-08.
2. **Excluding yourself needs a code switch, not a dashboard filter.** PostHog's
   internal-user filtering keys on person properties, and cookieless mode
   creates no persons; the timezone heuristic used for this audit would also
   swallow a genuine visitor from Spain. Proposed: a `?ludvik4_internal=1` visit
   that stores a flag in `localStorage`, after which the provider either stops
   capturing or stamps `internal: true` for a global filter. **Shipped the same
   day** — see the entry above.
3. **`/blog/cursor-rules/` is the only page with repeat search traffic** — 3 of
   the 5 search visits, all from Yandex.

**[SHIPPED 2026-08-29] Sentry disclosed, and the analytics stack documented.**
Sentry had been live in production for weeks (`SENTRY_DSN` /
`NEXT_PUBLIC_SENTRY_DSN` in Vercel) while `/privacy` named only Vercel, Resend
and PostHog, and the legal source still said "no Sentry … keep disabled". It is
now disclosed as a processor with its own legal basis; `sendDefaultPii` stays
off and the notice records that as a precondition.

Working coordinates, so a later session does not rediscover them:

| What                | Where                                                                                                                                                                 |
| ------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Behaviour dashboard | `https://eu.posthog.com/project/225446/dashboard/922602` — "Ludvik4 — behaviour", 9 tiles, pinned                                                                     |
| Dashboard source    | `scripts/build-posthog-dashboard.ts` — rebuild, do not click                                                                                                          |
| Errors              | Sentry org `ludvik4`, project `ludvik4-site`                                                                                                                          |
| Access              | `SENTRY_AUTH_TOKEN` in `.env.local` — internal integration, Issue & Event + Alerts read/write. Run with `SENTRY_FORCE_ENV_TOKEN=1`, or the CLI prefers a stored login |
| Geography           | Vercel Analytics only — cookieless mode strips the IP before PostHog enriches it                                                                                      |

**Sentry triage 2026-08-29: `ludvik4-site` has zero unresolved issues.** Two
groups have ever existed, and neither needs code:

- `LUDVIK4-SITE-1` ("NetworkError: A network error occurred.", browser SDK, `/`)
  — **resolved**. One event on 2026-07-19, 0 users, never repeated in six weeks;
  its only event has since aged out of retention, so there is nothing left to
  diagnose. Left resolved rather than filtered client-side: a real "the contact
  form could not reach the server" failure is exactly what should be visible, so
  Sentry's regression detection reopens it if it ever recurs.
- `LUDVIK4-SITE-2` ("Failed to find Server Action") — **archived until one real
  user is affected** (`ignoreUserCount: 1`), not forever. The one retained event
  is provably a scanner, not a visitor: a `POST /` `multipart/form-data` whose
  boundary (`e190968d47656`) is no browser's format, `Accept: */*`,
  `Accept-Encoding: gzip` alone, `Connection: close`, a Chrome/131 UA long out of
  date, from AS42708 (hosting, not consumer) — a replay of the EN contact form
  with a stale action id.

No code filter for the server-action error, deliberately. Next.js attributes it
to deployment skew _and_ to "traffic generated by automated security scanning"
([failed-to-find-server-action](https://nextjs.org/docs/messages/failed-to-find-server-action)),
and its canonical fix — Vercel Skew Protection — is Pro/Enterprise only while
this team is on **Hobby**. Bots affect 0 users and real skew victims affect ≥1,
so the existing archive condition already separates noise from signal exactly;
suppressing the error in `onRequestError` would throw that distinction away.
Operations: `docs/playbooks/analytics.md`.

**[SHIPPED 2026-08-29] Cookie consent and session replay on ludvik4.dev.** The
EN site now asks for cookies with a banner built from the project's own
primitives, and consent is an upgrade rather than a gate: a visitor who
declines or ignores it keeps exactly the cookieless analytics shipped the day
before, while allowing cookies adds a stable visitor id (so uniques and
retention stop being inflated by the daily salt rotation) and **session replay**
— the tool ADR 0007 named as missing for "why did they leave". Replay masks all
inputs, so it never records what anyone typed into the contact form. Withdrawal
sits in the footer of every page and in §9 of `/privacy`; it stops the recorder
before clearing the choice. `/privacy` and `docs/legal/privacy-notice-en.md` now
separate the two legal bases: legitimate interest for the cookieless path,
consent for cookies and replay. Spec `docs/specs/analytics-consent.md`, decision
`docs/decisions/0008-consent-as-an-upgrade.md`. Verified in a browser: no cookie
before the choice, one after Allow, none again after withdrawing.

**[SHIPPED 2026-08-28] Analytics event layer on ludvik4.dev.** Two layers:
Vercel Web Analytics on the EN build for pageviews, referrers and the
geolocation PostHog cannot see (cookieless mode strips the IP), and PostHog for
wave-1 named events — `cta.clicked`, the four `lead.form_*` events,
`page.engaged`, `content.scroll_depth`, `nav.outbound_clicked`,
`faq.item_opened`. Fixed a silent bug found on the way: posthog-js@1.398.2
resolved `capture_pageview` to the legacy `true` without a `defaults` option,
so no `<Link>` navigation was ever captured and `$pageleave` — dwell time and
scroll depth with it — never fired. Spec `docs/specs/analytics-events.md`,
decision `docs/decisions/0007-two-layer-analytics.md`, operations
`docs/playbooks/analytics.md`. **Both user actions are now closed** (verified
2026-08-29): Vercel Web Analytics reports `enabledAt` + `hasData: true` on
project `ludvik4`, and stored events carry `$cookieless_mode: True`, which only
happens once cookieless server hash mode is on. Deferred to wave 2:
`page.exit_intent`, `blog.article_read`, `error.page_viewed`.

**[MONITOR 2026-08-28] RU + EN search and audience baseline.** DEV GSC reached
134 impressions / 3 clicks this week versus 43 / 3, but all current clicks and
almost all impressions belong to legacy `/blog/*` 404s; the canonical P1 set
remains 7/8 indexed, with workflow automation still uncrawled. RU reached 83
impressions / 1 click versus 92 / 0 and improved average position from 15.5 to
13.5; three new agent/AI articles started receiving impressions. Historical
PostHog data is RU-only: 48 visitors, 68 sessions and 80 views in 30 days. The
working tree now enables PostHog only on DEV in always-cookieless mode and
updates the EN privacy notice; deploy and cross-market verification remain.
Details: `docs/seo/seo-handoff.md`.

**[DONE 2026-08-17] RU blog publication chronology and scheduled wave.** All 21 Russian articles
now have unique calendar dates. The commercial batch is distributed across
2026-07-27–2026-08-10. The paired articles dated 2026-08-15 and 2026-08-17 are
now published in RU and EN; the 2026-08-19/21 pairs remain drafts. A regression
test enforces at most one RU article per date, including drafts, and verifies
the same three-pair publication wave in both markets.

**[DONE 2026-08-13] Market-localized Ludvik4 engineering blog (ADR 0006).**
Author decision: general AI-assisted development belongs to the Ludvik4 brand;
only Gridfin-specific product operation and internals belong in its guides.
Five substantial topics now exist as paired RU/EN MDX files. Three are live in
both builds: AGENTS.md vs CLAUDE.md vs Cursor Rules, SDD vs vibe coding, and
GitHub Spec Kit vs Application Skeleton. The 2026-08-19/21 pairs remain drafts
and absent from routes, sitemaps, RSS, and `llms.txt`. The EN header/footer
expose `/blog`, while commercial planning worksheets remain in `/guides`.

**[DONE 2026-08-13] Gridfin contextual-link reinforcement.** The published
GitHub Spec Kit, spec-driven development, and Cursor Rules articles now connect
their engineering topic to the RU Gridfin landing and its explicitly labelled
international version. A focused regression test was observed failing first
and now requires both targets in all three articles. EN follow-up content now
follows ADR 0006. Historical legacy `.dev/blog/*` impressions still point to
removed slugs; they do not become redirects or translations automatically just
because a new market-localized blog exists.

**[DONE 2026-08-11] International Work preview isolation.** The Gridfin card
now uses a dedicated English landing capture (`public/cases/gridfin-en.webp`),
and qa-pilot is described as an AI plugin rather than a Codex plugin. The
visible language dropdown on `/gridfin/en` no longer exposes the separate RU
market (the machine-readable RU hreflang remains in `<head>`); the beta promise
is locked to exactly two lines. Content and static-bundle regression tests,
lint, 363 unit/component/integration tests, and 32/32 e2e tests are green.

**[DONE 2026-08-11, round 2] Gridfin landing multilingual — all five
translated locales live.** Same-day follow-up to the EN launch below: the
MT locales (de/es/fr/ja/pt-br), already refreshed from the final EN source
by the launch round (i18n:check 7 locales × 169 keys, 0 issues), are
published under /gridfin/<locale>; /gridfin/sitemap.xml advertises all six
locale roots; the page-level x-default lost its stray trailing slash (the
generator fix is `37c6554` in grooownow/gridfin). `src/app/sitemap.test.ts`
now enforces advertised ⇔ deployed for every sitemap `<loc>` and every
hreflang alternate — proven able to fail by hiding a locale's index.html.
The RU bundle was rebuilt from the same generator so ludvik4.ru/gridfin/
carries slashless dev alternates. Smoke list:
`docs/playbooks/production-en-vercel.md` § /gridfin.

**[DONE 2026-08-11] Gridfin EN landing on
ludvik4.dev/gridfin (ADR 0005).** The reviewed EN bundle, same-origin lead
route, three sitemap entries and llms.txt passages are integrated. Gridfin
canonicals/hreflang use the `.dev` app's slashless URL style; the product
sitemap advertises only the three reviewed EN pages. The RU static export
was rebuilt and contains no EN bundle. Local verification: lint, 358 unit/
component/integration tests, EN production build, 32/32 e2e tests, RU export
and HTTP runtime checks are green. Commit `6390e58` is on `main`; main CI
`31515277373` passed every job. The landing, terms, both supporting pages,
root/product sitemaps and `llms.txt` return `200` in production. All three
indexing preflights and the service-files audit pass with no issues; invalid
lead input returns `400`. The international `/work` page now lists Gridfin as
a developer product and opens its landing in a new tab. Next: submit the
refreshed root sitemap and request indexing for the landing in the existing
Search Console property.

**[PLANNED] Studio site ludvik4.dev in all landing locales
(de/es/fr/ja/pt-br).** Author decision 2026-08-11: beyond /gridfin, the
studio site itself gets localized. Big project — needs its own spec first
(i18n routing for the Next app, ~8 pages × 5 locales of copy, per-market
strategy, hreflang/sitemap model). Not started; next step is a spec/design
session, not code.

**[DONE 2026-08-11] EN semantic content wave 2.** The first supporting content
network is live without changing the approved design system:
`/guides` plus a website-project brief, an automation-priority scorecard, and
an MVP one-user-journey scope worksheet. Each guide links to exactly one
commercial service; the service pages link back; header, footer, sitemap, and
`llms.txt` expose the hub. All twelve production URLs pass indexability
preflight; service files, unit/component/integration tests, EN and RU builds,
the standard e2e suite, and local EN runtime checks are green. Main CI
`31485032481` and RU deploy `31485032490` passed. Public
search checks still return no reliable result for `site:ludvik4.dev` or the
exact EN titles. A live console check corrected the earlier ownership
diagnosis: `krobox@gmail.com` already has access to the URL-prefix property
`https://ludvik4.dev/`. The 12-URL sitemap was resubmitted on 2026-08-11 and
`/guides` was added to Google's priority crawl queue. GSC currently reports 6
indexed pages, `/privacy` as discovered-not-indexed, and 120 historical
impressions / 1 click dominated by legacy `/blog/*` URLs that now return 404.
A weekly Monday 09:00 Codex monitor is active for indexing and query deltas.
Current evidence and next action: `docs/seo/seo-handoff.md`.

**[DONE 2026-08-10] EN international commercial SEO/SRO rebuild.**
`ludvik4.dev` is now designed as an independent
English source for a Europe-based founder-led web product studio, not a
translation of the RU storefront. It has three commercial service pages
(websites, workflow automation, MVP/web apps), Work + the globally publishable
qa-pilot case, About, an eight-URL initial sitemap, expanded `llms.txt`, market-scoped
`humans.txt`/`security.txt`, and supported schema/internal links. RU-only
Gridfin files are physically excluded from the EN build; `/blog*` no longer
redirects EN visitors to a Russian-language domain. Production main-CI
`31420244529`, Vercel, and RU deploy `31420244090` passed. The approved
`#ff4fb6` palette is live on both markets; regression tests now lock the brand
tokens. EN FAQ uses the shared accordion with six visible chevrons. Live DOM
checks confirmed the final colour and icons on both domains.
Strategy: `docs/marketing/en/`; audit:
`docs/seo/en-audit-2026-08-10.md`; plan:
`docs/specs/en-commercial-seo.plan.md`; handoff: `docs/seo/seo-handoff.md`.
Next explicit action: submit the expanded sitemap/priority URLs in Google
Search Console, then run the LLM visibility baseline and monitor LCP/indexing.

**[DONE 2026-08-10] CI unblocked and dependency updates automated.** `main` had
been red since 2026-08-04 — every push and every nightly — on the `Audit
(high/critical)` step: seven high advisories, all on transitive deps (`undici`,
`fast-uri`, `ip-address`, `brace-expansion`, `js-yaml` in both live majors,
`nanoid` via `postcss`). None of them needed an override. Every parent already
declared a caret range the patch satisfied; the lockfile had simply not been
re-resolved since the patches shipped, so `pnpm update` inside the existing
ranges cleared all seven (23 findings → 10, 0 high) with `pnpm-workspace.yaml`
untouched. **That order is now the rule** — refresh the lockfile first, reach
for an override only when no reachable version fixes it (`docs/rules/security.md`).

Renovate (Mend GitHub App, "Renovate Only" + "Scan and Alert") now does that
refresh on a schedule, so the nightly audit stops being a detector with no
fixer behind it. Config: `.github/renovate.json5`; dashboard: issue #3. Three
settings there are load-bearing and should not be casually changed:

- `lockFileMaintenance`, Mondays before 06:00 `Europe/Madrid` — the whole point.
- `minimumReleaseAge: "3 days"`, measured rather than guessed: pnpm 11 applies
  an undocumented resolve-time quarantine (a 22.7h-old publish is refused, a
  37.6h-old one accepted). A lower floor makes Renovate produce lockfiles pnpm
  answers by auto-appending `minimumReleaseAgeExclude` entries on its own.
- `pnpm-workspace.yaml` is disabled for the bot. Left enabled it reads the
  `overrides:` block as dependencies and proposes major bumps of the security
  pins — including `brace-expansion@1 ^1.1.16 → ^5.0.0`, which the file's own
  `auditConfig` comment explains is unsafe. Those entries are debt to delete
  when upstream moves, never upgrade targets.

The sibling template `grooownow/gridfin-template` had the identical failure and
got the identical treatment.

**[DONE 2026-07-27] RU commercial SEO pass.** The home now names the three
services in the H1 and has a valid H1→H2→H3 hierarchy, neutral RU voice, two
public evidence cases, and lighter desktop-only hero delivery. Three
intent-specific service pages plus `/cases` and two case pages are included in
the sitemap and `llms.txt`. Verification tokens for `ludvik4.ru` are present;
Google Search Console and Yandex Webmaster are verified, the sitemap is
submitted to both, and seven original public URLs were queued for indexing.
Google processed the sitemap successfully and found 13 URLs; Yandex accepted
it into its processing queue. Plan: `docs/specs/ru-commercial-seo.plan.md`.

**Dual-market rebuild and deployment (ТЗ 1 + ТЗ 2) — DONE; EN has been live
since 2026-07-25 and RU since 2026-07-27.** Two market storefronts from one codebase via
`SITE_MARKET=ru|en`; positioning → founder-led studio, 4→3 services, RU form
removed, SEO split by market. Plan + deliverables: `docs/specs/dual-market-sites.plan.md`.
Completed follow-ups:

- **[DONE 2026-07-23] RU pricing amounts** — set to сайт/лендинг от 40 000 ₽,
  автоматизация от 40 000 ₽, веб-приложение/компактный SaaS от 110 000 ₽
  (`content.ts` + FAQ pricing answer aligned).
- **[DONE 2026-07-23] EN privacy notice.** `/privacy`, footer/form links,
  controller identity, and layered notice are implemented. The form now uses
  Resend email only; Telegram remains a separate direct-contact link. Production
  still needs the Resend variables listed in `docs/legal/privacy-notice-en.md`.
- **[DONE 2026-07-25] ТЗ 2 — EN half.** `ludvik4.dev` now serves the EN market
  (`SITE_MARKET=en` in the Vercel production env); `/en` 308-redirects to the
  root; `/blog*` 404s; sitemap/robots/canonical are EN-only. Lead form verified
  end-to-end against live Resend. Runbook (deploy, rollback, env, diagnostics):
  `docs/playbooks/production-en-vercel.md`.
- **[DONE 2026-07-27] ТЗ 2 — RU half.** `ludvik4.ru`, DNS, the Timeweb static
  build, and GitHub `main` → SourceCraft `deploy` → Timeweb API autodeploy are
  live on replacement app `228103`. Timeweb fixed the orphaned Caddy vhost in
  ticket `12354415`; apex content and assets were verified byte-for-byte
  against the technical domain before the ticket was closed. `www` serves the
  same build with an apex canonical; a strict `www` → apex redirect is
  intentionally deferred because App Platform cannot configure it and a
  dedicated backend costs 510 RUB/month. Decision:
  `docs/decisions/0003-defer-ru-www-redirect.md`. Runbook:
  `docs/playbooks/production-ru-timeweb.md`.
- **[SUPERSEDED 2026-08-10] `/blog/*` → RU domain 301.** `ludvik4.ru` went live, so
  the blog list, all 5 articles and the RSS feed now 308 from `ludvik4.dev` to
  the same slug on the RU domain (verified end-to-end: 308 → 200). Rules live
  in `config/redirects.ts`, market-scoped so the RU build never redirects its
  own blog. `Disallow: /blog` was dropped from robots at the same time — a
  crawler forbidden to fetch a URL never follows its redirect.
  The international source audit later removed these redirects: routing an
  English buyer to a Russian-language domain contradicted market isolation and
  created an avoidable country association. `/blog*` now returns 404 on EN.

**[DONE 2026-07-26] CI is green again** (red since 2026-07-23 on a single step,
`pnpm audit --audit-level high` in the `quality` job). Fixed by upgrading only —
the planned `ignoreGhsas` allowlist proved unnecessary:

- `next` 16.2.10 → 16.2.11, `next-auth` beta.31 → **beta.32**, `@auth/core`
  0.41.2 → 0.41.3, `postcss` 8.5.16 → 8.5.23. Transitive copies no parent has
  re-released (`sharp`, `postcss`, `fast-uri`, `brace-expansion`, and the
  `@auth/core` pinned by `@auth/drizzle-adapter`) are pulled up by overrides in
  `pnpm-workspace.yaml`, each annotated with its GHSA.
- The next-auth advisories read as unfixable ("patched in >=5.0.0", which does
  not exist) but their **vulnerable** ranges stop at `<=5.0.0-beta.31`, so
  beta.32 clears all three. Correcting an earlier note in this file that said
  no upgrade could.
- **Do not take `next` 16.2.12** (or any hours-old release): it trips the repo's
  `minimumReleaseAge` policy, and installing it makes pnpm write a
  `minimumReleaseAgeExclude` block into `pnpm-workspace.yaml` — a hole in a
  supply-chain guard. 16.2.11 already carries every fix. If that block ever
  reappears in a diff, treat it as a red flag, not noise.
- Still worth doing separately: drop the unused Liftkit auth stack. `/signin`
  (200) and `/dashboard` (307) are published on a brochure site and are the only
  reason the auth advisories apply at all.

**[DONE 2026-08-13] CI audit recovery for unfixable `extract-zip` advisory.**
GHSA-jmr9-qjv8-65gv affects every published `extract-zip` version; upstream has
no patched npm release. The package is present only in the dev-only Lighthouse
dependency chain, and the configured Lighthouse job neither accepts untrusted
archives nor downloads a browser through that package. A targeted
`auditConfig.ignoreGhsas` entry suppresses only this GHSA while every other
high/critical advisory still fails CI. Remove it when Lighthouse adopts
`@puppeteer/browsers` 3.x (which no longer depends on `extract-zip`) or upstream
publishes a fixed release.

SEO/GEO rollout — **13 articles LIVE** with per-article covers. Remaining moves,
guided by `docs/playbooks/seo-geo.md`:

- **[DONE 2026-07-28] New-URL indexing.** The final 21-URL sitemap was
  resubmitted to Google and Yandex. Yandex queued all eight commercial
  articles; Google queued five before its daily manual-request limit, while
  all eight remain discoverable in the sitemap. Console acceptance is not a
  ranking guarantee.
- **[USER, optional] vc.ru brand bio** — pick one of the 3 options offered in
  chat; the chosen one becomes the canonical brand bio.
- **Off-site distribution (ongoing)** — plan + status matrix:
  `docs/playbooks/distribution.md`. The original five articles retain their
  existing adaptations; all eight commercial articles now have fresh vc.ru and
  Дзен drafts beside them. vc.ru draft `3050076` is assembled with its cover
  and waits for the free monthly publication quota to reset. The Ludvik4 Дзен
  channel is created and awaiting domain verification plus its first
  owner-assisted post. Live so far: vc.ru article 1. Habr dropped; GEO also
  runs through the public
  `grooownow/qa-pilot` repo (attribution shipped v0.2.4).
- **Content — after the first indexing check** (`docs/content-plan.md`): build the pillar
  «AI-агенты для разработки» + Claude Code long-tail (настройка / vs Cursor /
  аналоги). First inspect real queries for the commercial batch after 3–4
  weeks.

## Next

Scoped and agreed, not yet started:

- **ludvik4.dev in English, Spanish and Russian** — moved to Now (top).
- **[DONE 2026-07-25] Resend production secrets** — set in the Vercel
  production env and proven by a live test enquiry through the EN form
  (delivery accepted by Resend).
- **[DONE 2026-07-28] Commercial bridge articles** — all eight priorities from
  `docs/specs/ru-commercial-seo.plan.md` are published; each service has at
  least two supporting search entries.

## Later

Ideas worth keeping, not yet scoped:

- **Уведомление в Роскомнадзор** об обработке ПДн (форма заказа RU): владелица
  отложила 2026-10-28. Таблица полей — `docs/legal/privacy-review-2026-10-28.md` → B.
- Add the next case only when a public result and approved screenshot exist.
- Short courses (AI & dev topics for beginners).
- **Full bilingual site (RU / EN)** — a lightweight EN landing `/en` shipped
  2026-07-20 (entry point for the GitHub/qa-pilot audience). Full bilingual
  (every page + all articles, i18n routing) is still deferred. Follow-up:
  point the qa-pilot README "Made by" link to `ludvik4.dev/en` (next qa-pilot
  release, to avoid update-noise churn).
- Lead moderation dashboard (would introduce DB + auth — big lift).

## Shipped

Most recent first:

- **Per-article covers** (2026-07-21) — one brand card per article → hero +
  `/blog` thumbnail + OG/Twitter + Article JSON-LD image; optional
  `cover`/`coverAlt` frontmatter (zod-refined), rule in `docs/rules/content.md`.
  Blog layout widened to match the home (`max-w-5xl`, horizontal list cards),
  publish dates spread 2026-06-11…07-20.
- **Semantic core + content plan + Wave 1** (2026-07-19) — 44-query scored core
  (`docs/seo-core.md`) → clustered `docs/content-plan.md` (method:
  `docs/specs/seo-core-research.md`; audit: `docs/archive/seo-audit.md`). Wave 1
  shipped 3/3: github-spec-kit, agents-md-primer, cursor-rules (5 articles LIVE).
- **Search consoles + canonical** (2026-07-16) — GSC + Yandex.Webmaster verified
  for `https://ludvik4.dev`, `sitemap.xml` submitted in both; `ludvik4.dev` set
  as the primary Vercel domain, `www` 308-redirects to it.
- **First two articles published** (2026-07-16) — AI-agents readiness +
  spec-driven development, rewritten to `docs/rules/content.md` standards
  (primary sources: agents.md, AWS Kiro, GitHub Spec Kit). Blog footer
  layout fix rode along.
- **SEO/GEO foundation** — FAQ section (+FAQPage schema), MDX blog with RSS
  and sitemap, llms.txt, Organization/WebSite JSON-LD graph, search-console
  verification slots, `docs/playbooks/seo-geo.md`.
  Spec: `docs/specs/seo-geo-strategy.md`.
- **Landing MVP** — one-page Ludvik4 brand site: hero + illustration, services
  catalogue, work formats, how-it-works, pricing, about, contact form → email.
  Rose brand from `design.pen`, SEO (OG/JSON-LD/sitemap), deployed to Vercel on
  `ludvik4.dev`. Source of truth: `docs/site-v0.md`.
- **Onboarding** — `/liftoff` Step 0 (environment verified).
