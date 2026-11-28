import { z } from "zod";

// What the order form tells the function about the visitor's browser, and the
// rules that mark a lead as worth a second look. Nothing here blocks a lead:
// a marked one still reaches the mailbox, with the reasons listed.
// No cookies and no storage — every value is read from the page at submit.
// Spec: docs/specs/order-lead-signals.md.

export const REFERRER_MAX = 300;
/** Under this long on the site before sending is suspicious. */
export const QUICK_ON_SITE_MS = 20_000;
/** A lead is marked at this many reasons or more. */
export const REASONS_TO_MARK = 2;

export const CONTACT_INPUTS = ["typed", "pasted", "autofill"] as const;
export type ContactInput = (typeof CONTACT_INPUTS)[number];

/** Newlines and other control characters become one space: one line in the mail. */
export function oneLine(value: string) {
  return value.replace(/[\p{Cc}\s]+/gu, " ").trim();
}

export const leadSignalsSchema = z.object({
  timeZone: z
    .string()
    .regex(/^[\w+\-/]{1,64}$/)
    .optional(),
  screen: z
    .string()
    .regex(/^\d{1,5}x\d{1,5}$/)
    .optional(),
  referrer: z.string().max(REFERRER_MAX).transform(oneLine).optional(),
  onSiteMs: z.number().int().nonnegative().optional(),
  contactInput: z.enum(CONTACT_INPUTS).optional(),
  webdriver: z.boolean().optional(),
});

export type LeadSignals = z.infer<typeof leadSignalsSchema>;

/** Reads the signals in the browser. `contactInput` comes from the form. */
export function readLeadSignals(contactInput: ContactInput): LeadSignals {
  const signals: LeadSignals = { contactInput };
  try {
    signals.timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  } catch {
    // An old browser without Intl: the mail says «нет данных».
  }
  if (window.screen?.width) {
    signals.screen = `${window.screen.width}x${window.screen.height}`;
  }
  // The landing document's referrer: client-side navigation keeps it.
  if (document.referrer) {
    signals.referrer = document.referrer.slice(0, REFERRER_MAX);
  }
  if (performance.timeOrigin) {
    signals.onSiteMs = Math.max(
      0,
      Math.round(Date.now() - performance.timeOrigin),
    );
  }
  signals.webdriver = navigator.webdriver === true;
  return signals;
}

// IANA zones that lie in Russia (tzdata, zone1970.tab, country code RU).
const RUSSIAN_TIME_ZONES = new Set([
  "Europe/Kaliningrad",
  "Europe/Moscow",
  "Europe/Simferopol",
  "Europe/Kirov",
  "Europe/Volgograd",
  "Europe/Astrakhan",
  "Europe/Saratov",
  "Europe/Ulyanovsk",
  "Europe/Samara",
  "Asia/Yekaterinburg",
  "Asia/Omsk",
  "Asia/Novosibirsk",
  "Asia/Barnaul",
  "Asia/Tomsk",
  "Asia/Novokuznetsk",
  "Asia/Krasnoyarsk",
  "Asia/Irkutsk",
  "Asia/Chita",
  "Asia/Yakutsk",
  "Asia/Khandyga",
  "Asia/Vladivostok",
  "Asia/Ust-Nera",
  "Asia/Magadan",
  "Asia/Sakhalin",
  "Asia/Srednekolymsk",
  "Asia/Kamchatka",
  "Asia/Anadyr",
]);

// WhatsApp in the spellings people use, Telegram, and "отпишите/напишите в".
const MESSENGER_RE =
  /whats\s*app|wa\.me|в[ао]т?[сц]+ап|вац+ап|уотсап|телеграм|telegram|t\.me\/|отпиш|напишите\s+в/i;

export const REASON_LABELS = {
  phoneOnly: "только телефон: без услуги и без способа связи",
  messengerRequest: "в комментарии просят написать в мессенджер",
  pasted: "контакт вставлен, а не набран",
  quick: "меньше 20 секунд на сайте до отправки",
  foreignTimeZone: "часовой пояс не российский",
  webdriver: "браузер управляется программой (webdriver)",
} as const;

export type LeadReason = keyof typeof REASON_LABELS;

function isPhone(contact: string) {
  return (
    /^[\d\s+()\-.]+$/.test(contact) && contact.replace(/\D/g, "").length >= 7
  );
}

/** Why this lead looks like a bot or a template; empty when nothing matched. */
export function leadReasons(
  order: {
    service: string;
    channel?: string;
    contact: string;
    comment: string;
  },
  signals: LeadSignals | undefined,
): LeadReason[] {
  const reasons: LeadReason[] = [];
  if (isPhone(order.contact) && !order.service && !order.channel) {
    reasons.push("phoneOnly");
  }
  if (MESSENGER_RE.test(order.comment)) reasons.push("messengerRequest");
  if (signals?.contactInput === "pasted") reasons.push("pasted");
  if (signals?.onSiteMs !== undefined && signals.onSiteMs < QUICK_ON_SITE_MS) {
    reasons.push("quick");
  }
  if (signals?.timeZone && !RUSSIAN_TIME_ZONES.has(signals.timeZone)) {
    reasons.push("foreignTimeZone");
  }
  if (signals?.webdriver) reasons.push("webdriver");
  return reasons;
}

/** An IP for the log: IPv4 loses its last octet, IPv6 keeps three groups. */
export function truncateIp(ip: string) {
  const v4 = ip.match(/^(\d{1,3}\.\d{1,3}\.\d{1,3})\.\d{1,3}$/);
  if (v4) return `${v4[1]}.0`;
  if (ip.includes(":")) {
    return `${ip.split(":").slice(0, 3).join(":")}::`;
  }
  return "unknown";
}

/** 125 000 → "2 мин 5 с". */
export function formatDuration(ms: number) {
  const total = Math.round(ms / 1000);
  const hours = Math.floor(total / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  const seconds = total % 60;
  if (hours) return `${hours} ч ${minutes} мин`;
  if (minutes) return `${minutes} мин ${seconds} с`;
  return `${seconds} с`;
}
