import {
  CHANNEL_LABELS,
  MIN_FILL_MS,
  orderSchema,
  type OrderRequest,
  type OrderResponse,
} from "../order-schema";
import {
  formatDuration,
  leadReasons,
  oneLine,
  REASON_LABELS,
  REASONS_TO_MARK,
  truncateIp,
  type LeadReason,
} from "../lead-signals";

// The Yandex Cloud function behind the order form, without its I/O: the
// captcha check, the mail and the Telegram signal come in as `deps`, so the
// rules are testable here and cloud/order-function/ only wires them.
// Spec: docs/specs/order-form-ru.md. Never imported by the Next app.

/** The HTTP event a Yandex Cloud Function receives (fields we read). */
export type FunctionEvent = {
  httpMethod: string;
  headers?: Record<string, string | undefined>;
  body?: string;
  isBase64Encoded?: boolean;
  requestContext?: { identity?: { sourceIp?: string; userAgent?: string } };
};

export type FunctionResult = {
  statusCode: number;
  headers: Record<string, string>;
  body: string;
};

export type OrderDeps = {
  /** Origins allowed to call the function (CORS). */
  allowedOrigins: string[];
  verifyCaptcha: (token: string, ip: string) => Promise<boolean>;
  /** Resolves with the SMTP server's reply, which goes into the trace. */
  sendMail: (subject: string, text: string) => Promise<string | void>;
  /** A short signal with no personal data. A failure here never fails the order. */
  notify: (text: string) => Promise<void>;
  /** True when this IP sent too many orders lately. */
  isRateLimited: (ip: string) => boolean;
  /**
   * Put the delivery details (SMTP reply, signal result) into the response.
   * Only for a local check: ORDER_DEBUG_TRACE=1 on the function, never left on.
   */
  debugTrace?: boolean;
  log: (message: string, extra?: unknown) => void;
};

function reply(
  status: number,
  body: OrderResponse | null,
  origin: string | undefined,
  trace?: string[],
): FunctionResult {
  // The console's logs are not always available, so a local check gets the
  // delivery details in the response — gated by the function's own setting,
  // never by a request header, which any client can forge.
  const withTrace = body && trace ? { ...body, trace } : body;
  return {
    statusCode: status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      ...(origin
        ? {
            "Access-Control-Allow-Origin": origin,
            "Access-Control-Allow-Methods": "POST, OPTIONS",
            "Access-Control-Allow-Headers": "Content-Type",
            Vary: "Origin",
          }
        : {}),
    },
    body: withTrace ? JSON.stringify(withTrace) : "",
  };
}

function header(event: FunctionEvent, name: string) {
  const headers = event.headers ?? {};
  const key = Object.keys(headers).find((k) => k.toLowerCase() === name);
  return key ? headers[key] : undefined;
}

/** "Лендинги · Базовый", or "Обсудить проект" when no package was picked. */
function orderTopic(order: OrderRequest) {
  return (
    [order.service, order.plan].filter(Boolean).join(" · ") || "Обсудить проект"
  );
}

/** What the request itself says about the sender (not from the form). */
export type RequestMeta = {
  ip: string;
  userAgent?: string;
  language?: string;
};

const MARK = "[проверить] ";
const NO_DATA = "нет данных";

const CONTACT_INPUT_LABELS = {
  typed: "набран с клавиатуры",
  pasted: "вставлен",
  autofill: "автозаполнение или программа",
} as const;

/** The «Технические данные» block at the bottom of the mail. */
function technicalLines(
  order: OrderRequest,
  meta: RequestMeta,
  reasons: LeadReason[],
) {
  const s = order.signals;
  return [
    "\n— Технические данные —",
    `IP: ${meta.ip}`,
    `Браузер: ${meta.userAgent || NO_DATA}`,
    `Язык браузера: ${meta.language || NO_DATA}`,
    `Часовой пояс: ${s?.timeZone ?? NO_DATA}`,
    `Экран: ${s?.screen ?? NO_DATA}`,
    `Откуда пришёл: ${s ? s.referrer || "прямой заход" : NO_DATA}`,
    `На сайте до отправки: ${s?.onSiteMs !== undefined ? formatDuration(s.onSiteMs) : NO_DATA}`,
    `Заполнял форму: ${formatDuration(order.elapsedMs)}`,
    `Контакт: ${s?.contactInput ? CONTACT_INPUT_LABELS[s.contactInput] : NO_DATA}`,
    s?.webdriver ? "Браузер управляется программой: да" : "",
    reasons.length
      ? `Признаки бота:\n${reasons.map((r) => `- ${REASON_LABELS[r]}`).join("\n")}`
      : "Признаки бота: нет",
  ];
}

/**
 * The mail to the owner: every field, plain text, then the technical data.
 * Two or more reasons put «[проверить]» in front of the subject.
 */
export function orderMail(order: OrderRequest, meta: RequestMeta) {
  const reasons = leadReasons(order, order.signals);
  const marked = reasons.length >= REASONS_TO_MARK;
  const subject = `${marked ? MARK : ""}Заявка: ${orderTopic(order)}`;
  const lines = [
    order.service ? `Услуга: ${order.service}` : "Услуга: не выбрана",
    order.plan
      ? `Пакет: ${order.plan}${order.price ? ` (${order.price})` : ""}`
      : "",
    `Контакт: ${order.contact}`,
    order.channel
      ? `Где удобнее ответить: ${CHANNEL_LABELS[order.channel]}`
      : "",
    order.name ? `Имя: ${order.name}` : "",
    order.page ? `Страница: ${order.page}` : "",
    order.comment ? `\nКомментарий:\n${order.comment}` : "",
    "\nСогласие на обработку персональных данных: дано",
    `Время: ${new Date().toISOString()}`,
    ...technicalLines(order, meta, reasons),
  ];
  return { subject, text: lines.filter(Boolean).join("\n"), reasons, marked };
}

export async function handleOrder(
  event: FunctionEvent,
  deps: OrderDeps,
): Promise<FunctionResult> {
  const requestOrigin = header(event, "origin");
  const origin =
    requestOrigin && deps.allowedOrigins.includes(requestOrigin)
      ? requestOrigin
      : undefined;

  if (event.httpMethod === "OPTIONS") return reply(204, null, origin);
  if (event.httpMethod !== "POST" || !origin) {
    return reply(403, { ok: false, reason: "invalid" }, origin);
  }

  const ip =
    event.requestContext?.identity?.sourceIp ??
    header(event, "x-forwarded-for")?.split(",")[0]?.trim() ??
    "unknown";
  if (deps.isRateLimited(ip)) {
    return reply(429, { ok: false, reason: "rate" }, origin);
  }

  let raw: unknown;
  try {
    const text = event.isBase64Encoded
      ? Buffer.from(event.body ?? "", "base64").toString("utf8")
      : (event.body ?? "");
    raw = JSON.parse(text);
  } catch {
    return reply(400, { ok: false, reason: "invalid" }, origin);
  }

  const parsed = orderSchema.safeParse(raw);
  if (!parsed.success) {
    return reply(400, { ok: false, reason: "invalid" }, origin);
  }
  const order = parsed.data;

  // A filled honeypot or a form sent in under 3 seconds is a bot. It gets a
  // plain success, so it has no reason to retry, and nothing is sent.
  if (order.website || order.elapsedMs < MIN_FILL_MS) {
    deps.log("order dropped as a bot", { honeypot: Boolean(order.website) });
    return reply(200, { ok: true }, origin);
  }

  if (!(await deps.verifyCaptcha(order.captchaToken, ip))) {
    return reply(403, { ok: false, reason: "captcha" }, origin);
  }

  const meta: RequestMeta = {
    ip,
    userAgent: oneLine(
      event.requestContext?.identity?.userAgent ??
        header(event, "user-agent") ??
        "",
    ).slice(0, 500),
    language: oneLine(header(event, "accept-language") ?? "").slice(0, 200),
  };
  const trace: string[] = [];
  const mail = orderMail(order, meta);
  // No contact, no full IP: enough to compare leads if the console logs open.
  deps.log("order received", {
    ip: truncateIp(ip),
    reasons: mail.reasons,
    marked: mail.marked,
  });
  try {
    const smtp = await deps.sendMail(mail.subject, mail.text);
    trace.push(`mail: ${smtp ?? "sent"}`);
  } catch (error) {
    deps.log("order mail failed", String(error));
    trace.push(`mail failed: ${String(error)}`);
    return reply(
      502,
      { ok: false, reason: "server" },
      origin,
      deps.debugTrace ? trace : undefined,
    );
  }

  try {
    await deps.notify(
      `${mail.marked ? MARK : ""}Новая заявка: ${orderTopic(order)}. Подробности на почте.`,
    );
    trace.push("signal: sent");
  } catch (error) {
    deps.log("order signal failed", String(error));
    trace.push(`signal failed: ${String(error)}`);
  }

  return reply(200, { ok: true }, origin, deps.debugTrace ? trace : undefined);
}

/** An in-memory sliding window: at most `limit` orders per IP per window. */
export function createRateLimiter(
  limit: number,
  windowMs: number,
  maxIps = 5000,
) {
  const hits = new Map<string, number[]>();
  return (ip: string, now = Date.now()) => {
    const recent = (hits.get(ip) ?? []).filter((t) => now - t < windowMs);
    recent.push(now);
    // Re-insert so the Map's order is "least recently seen first".
    hits.delete(ip);
    hits.set(ip, recent);
    // Bound the memory without a full reset, which a bot rotating through
    // addresses could trigger to wipe everyone's count: drop idle IPs, then,
    // if a flood within one window still overfills it, the least recently
    // seen ones — down to 80%, so the sweep does not run on every request.
    if (hits.size > maxIps) {
      for (const [key, times] of hits) {
        if (now - times[times.length - 1]! >= windowMs) hits.delete(key);
      }
      for (const key of hits.keys()) {
        if (hits.size <= maxIps * 0.8) break;
        if (key !== ip) hits.delete(key);
      }
    }
    return recent.length > limit;
  };
}
