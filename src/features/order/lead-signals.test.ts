import { describe, expect, it } from "vitest";
import {
  formatDuration,
  leadReasons,
  oneLine,
  truncateIp,
  type LeadSignals,
} from "./lead-signals";

// The two leads of 2026-11-27, as the function received them.
const template = {
  service: "",
  channel: undefined,
  contact: "+79009023035",
  comment: "Если не отвечу на звонок отпишите в ватсап +79009023035",
};

const person = {
  service: "Лендинги",
  channel: "telegram",
  contact: "@client",
  comment: "Нужен лендинг для студии йоги, есть тексты и фото",
};

const calm: LeadSignals = {
  timeZone: "Europe/Moscow",
  onSiteMs: 95_000,
  contactInput: "typed",
  webdriver: false,
};

describe("leadReasons", () => {
  it("marks the 2026-11-27 template lead as phone-only with a messenger request", () => {
    expect(leadReasons(template, calm)).toEqual([
      "phoneOnly",
      "messengerRequest",
    ]);
  });

  it("finds nothing in a person's lead with a task", () => {
    expect(leadReasons(person, calm)).toEqual([]);
  });

  it.each([
    "напишите в WhatsApp",
    "лучше в вотсап",
    "пишите в вацап",
    "можно в телеграм",
  ])("reads %j as a messenger request", (comment) => {
    expect(leadReasons({ ...person, comment }, calm)).toEqual([
      "messengerRequest",
    ]);
  });

  it("does not take a phone with a service or a channel for phone-only", () => {
    const phone = { ...person, contact: "+7 900 123-45-67" };
    expect(leadReasons({ ...phone, service: "" }, calm)).toEqual([]);
    expect(leadReasons({ ...phone, channel: undefined }, calm)).toEqual([]);
  });

  it.each([
    [{ contactInput: "pasted" }, "pasted"],
    [{ onSiteMs: 12_000 }, "quick"],
    [{ timeZone: "Asia/Ho_Chi_Minh" }, "foreignTimeZone"],
    [{ timeZone: "Etc/UTC" }, "foreignTimeZone"],
    [{ webdriver: true }, "webdriver"],
  ] as const)("flags %o as %s", (change, reason) => {
    expect(leadReasons(person, { ...calm, ...change })).toEqual([reason]);
  });

  it("accepts every Russian zone and needs no signals at all", () => {
    for (const timeZone of ["Europe/Kaliningrad", "Asia/Kamchatka"]) {
      expect(leadReasons(person, { ...calm, timeZone })).toEqual([]);
    }
    expect(leadReasons(person, undefined)).toEqual([]);
  });
});

describe("truncateIp", () => {
  it.each([
    ["91.122.4.17", "91.122.4.0"],
    ["2a02:6b8:c0e:500:1:2:3:4", "2a02:6b8:c0e::"],
    ["unknown", "unknown"],
  ])("turns %s into %s", (ip, expected) => {
    expect(truncateIp(ip)).toBe(expected);
  });
});

describe("formatting", () => {
  it("writes durations for a person", () => {
    expect(formatDuration(4_400)).toBe("4 с");
    expect(formatDuration(125_000)).toBe("2 мин 5 с");
    expect(formatDuration(3_780_000)).toBe("1 ч 3 мин");
  });

  it("keeps a value on one line", () => {
    expect(oneLine(" a\r\nBcc: x\u0000y\t ")).toBe("a Bcc: x y");
  });
});
