# Plan: order lead signals

Spec: `docs/specs/order-lead-signals.md`.

- `src/features/order/lead-signals.ts` — pure, shared by client and function:
  `LeadSignals` schema, `leadReasons(order, signals)`, `truncateIp(ip)`,
  `REASON_LABELS`. Client-only reader `readLeadSignals(contactInput)` in the
  same file, guarded by `typeof window`.
- `src/features/order/order-schema.ts` — `signals: leadSignalsSchema.optional().catch(undefined)`.
- `src/features/order/order-dialog.tsx` — paste/keydown tracking on the
  contact input (refs), `signals` in the request body.
- `src/features/order/server/handle-order.ts` — read IP/UA/language, pass to
  `orderMail`, subject prefix, tech block, log line; `FunctionEvent` gains
  `requestContext.identity.userAgent`.
- `src/features/site/legal-ru.tsx` — one sentence in the technical-data bullet.
- No route, no schema migration, no new env var.
- Deploy: `pnpm order:build` → owner uploads the zip; RU site redeploy (owner's
  usual flow, `docs/playbooks/production-ru-timeweb.md`).

## Open decisions

None — the owner settled full IP and mark-without-block; the two-reason
threshold and the 20-second limit are written into the spec.

NO UNRESOLVED DECISIONS
