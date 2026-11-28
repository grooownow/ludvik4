# Spec: order lead signals

## Problem

On 2026-11-27 two leads reached the RU order mailbox with the same template
comment ("Если не отвечу на звонок отпишите в ватсап +7…"), different phone
numbers, no service and no channel. Both passed every existing check (origin,
rate limit, honeypot, 3-second timer, Yandex SmartCaptcha), so they came from a
real browser — a human or a captcha farm. The owner wrote to one of them on
WhatsApp and got no reply. The likely scheme is warming up fresh WhatsApp
accounts with inbound messages. The RU site has no analytics and the function
logs nothing about the sender, so there was nothing to judge the leads by.

## Scope

Diagnose and mark, never block (owner's decision, chat 2026-11-27/28): a real
visitor gets no extra step, a suspicious lead still arrives, just marked.

- **Client** (`src/features/order/order-dialog.tsx`, new
  `src/features/order/lead-signals.ts`): at submit, the form adds a
  `signals` object read from the page — no cookies, no local/session storage:
  - `timeZone` — `Intl.DateTimeFormat().resolvedOptions().timeZone`;
  - `screen` — `"<width>x<height>"` from `window.screen`;
  - `referrer` — `document.referrer` (stays the landing document's referrer
    across client-side navigation), trimmed to 300 chars;
  - `onSiteMs` — `Date.now() - performance.timeOrigin` (time since the first
    hard load of the tab's current document);
  - `contactInput` — `pasted` if a paste event hit the contact field, `typed`
    if keys were pressed in it and nothing was pasted, otherwise `autofill`
    (browser autofill or a script setting the value);
  - `webdriver` — `navigator.webdriver === true`.
- **Schema** (`src/features/order/order-schema.ts`): `signals` is optional and
  parsed with a fallback — malformed signals are dropped, never reject a lead.
- **Function** (`src/features/order/server/handle-order.ts`):
  - reads the full IP (`requestContext.identity.sourceIp`, else the first
    `X-Forwarded-For`), User-Agent (`requestContext.identity.userAgent`, else
    the header) and `Accept-Language`;
  - appends a «Технические данные» block to the mail with all of the above,
    formatted for a person ("2 мин 5 с", «вставлен»), and «нет данных» for a
    missing value;
  - computes suspicion reasons; with **two or more**, the subject gets the
    prefix `[проверить] ` and the mail lists the reasons. The Telegram signal
    stays free of personal data and gets the same prefix;
  - logs one line per accepted order: IP truncated (IPv4 → last octet `0`,
    IPv6 → first three groups), the reasons, nothing else personal.
- **Privacy policy** (`src/features/site/legal-ru.tsx`): the technical-data
  bullet says these data also arrive with the lead in the operator's mailbox.
  The consent (`/soglasie`) already lists IP and browser data and the
  anti-spam purpose — unchanged.

### Suspicion reasons

| Reason             | Condition                                                                                            |
| ------------------ | ---------------------------------------------------------------------------------------------------- |
| `phoneOnly`        | the contact is a phone (≥7 digits, no letters, no `@`), no service picked, no channel picked         |
| `messengerRequest` | the comment asks to write in a messenger: WhatsApp (any common RU/EN spelling), Telegram, «отпишите» |
| `pasted`           | `contactInput` is `pasted`                                                                           |
| `quick`            | `onSiteMs` is under 20 000                                                                           |
| `foreignTimeZone`  | `timeZone` is present and not a Russian IANA zone (`Etc/UTC` counts as foreign)                      |
| `webdriver`        | `webdriver` is true                                                                                  |

Both leads of 2026-11-27 hit `phoneOnly` + `messengerRequest`, so they would be
marked.

## UX flow

Nothing changes for the visitor: same form, same steps, same messages. The
owner sees `[проверить] Заявка: …` in the inbox for a suspicious lead and the
«Технические данные» block at the bottom of every lead.

## Data model

No database. The request body gains the optional `signals` object (shape
above). The data live only in the mail and, truncated, in the function log.

## Edge cases

- Old cached page without `signals` → the lead goes through; the block shows
  «нет данных» for client values; only server-side values and reasons that
  need no client data apply.
- Malformed `signals` (wrong types, oversize strings) → dropped, lead goes
  through.
- Control characters or newlines in a client string → collapsed to spaces
  before they reach the mail.
- No `User-Agent`/`Accept-Language` → «нет данных».
- IP unknown → `unknown` in the mail and the log.
- Bot dropped by honeypot/timer → unchanged behavior, no mail.

## Test scenarios

- Unit (`order-schema.test.ts`): valid `signals` pass; malformed `signals`
  are dropped while the rest of the order still parses.
- Unit (`lead-signals.test.ts`): reasons — the 2026-11-27 template lead hits
  `phoneOnly` + `messengerRequest`; a lead with a task, an `@handle` and a
  Russian zone hits none; `quick`, `pasted`, `foreignTimeZone`, `webdriver`
  each fire on their own condition; IP truncation for IPv4/IPv6/unknown.
- Unit (`handle-order.test.ts`): the mail carries the full IP, UA, language
  and formatted client values; the subject gets `[проверить] ` at two reasons
  and not at one; the log line has the truncated IP and no full IP; a lead
  without `signals` still sends.
- Component (`order-dialog.test.tsx`): the request body carries `signals`;
  `contactInput` is `pasted` after a paste and `typed` after typing.

## Out-of-scope

- Blocking or challenging suspicious leads (revisit after a few weeks of data).
- IP reputation/ASN lookups (would send the IP to a third party).
- Any analytics, cookies or consent banner on the RU site.
- The EN storefront and the Gridfin lead function.

## Status

`shipped` 2026-11-28 (code on `main`; live once the owner uploads the function
zip; ludvik4.ru redeploys itself on push — `docs/playbooks/order-form-yandex-cloud.md`).
Approved by the owner in chat 2026-11-28 (full IP, mark
without blocking).
