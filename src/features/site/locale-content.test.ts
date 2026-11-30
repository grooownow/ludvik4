import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { isTranslatedPath, splitLocale } from "@/lib/i18n";
import { getLocaleBundle } from "./locale-content";
import { parseEuro } from "./vat";

const en = getLocaleBundle("en");
const translated = [getLocaleBundle("es"), getLocaleBundle("ru")];

/** Every string field named like a link, anywhere in `value`. */
function hrefs(value: unknown, out: string[] = []): string[] {
  if (Array.isArray(value)) value.forEach((v) => hrefs(v, out));
  else if (value && typeof value === "object") {
    for (const [key, entry] of Object.entries(value)) {
      if (/href$/i.test(key) && typeof entry === "string") out.push(entry);
      else hrefs(entry, out);
    }
  }
  return out;
}

/** All the visible strings of a bundle's data (not its components). */
function strings(value: unknown, out: string[] = []): string[] {
  if (typeof value === "string") out.push(value);
  else if (Array.isArray(value)) value.forEach((v) => strings(v, out));
  else if (value && typeof value === "object") {
    for (const [key, entry] of Object.entries(value)) {
      if (/href$|^(image|website|slug|id|exhibit)$/i.test(key)) continue;
      strings(entry, out);
    }
  }
  return out;
}

describe.each(translated)("$locale bundle", (bundle) => {
  const { locale } = bundle;

  it("keeps the English slugs, images and live links", () => {
    expect(bundle.servicePages.map((p) => p.slug)).toEqual(
      en.servicePages.map((p) => p.slug),
    );
    // The same works in the same order. A live link may point at the
    // product's own page in the language (/gridfin/es, smallfriendfiles.fyi/es,
    // the Secret Santa case page); the cover image may be the language's own
    // screenshot (src/features/site/case-sites.ts), but always one that ships.
    expect(bundle.work.map((item) => item.slug)).toEqual(
      en.work.map((item) => item.slug),
    );
    const site = (url: string) =>
      url
        .replace(/\/(es|ru)(\/work)/, "$2")
        .replace(/(smallfriendfiles\.fyi)\/[a-z-]+$/, "$1")
        .replace(/\/gridfin\/[a-z-]+$/, "/gridfin");
    expect(bundle.work.map((item) => site(item.website))).toEqual(
      en.work.map((item) => site(item.website)),
    );
    for (const { image } of bundle.work) {
      expect(existsSync(join(process.cwd(), "public", image)), image).toBe(
        true,
      );
    }
    expect(bundle.pricingServices.map((s) => s.slug)).toEqual(
      en.pricingServices.map((s) => s.slug),
    );
  });

  it("sells every package at the English price", () => {
    const amounts = (b: typeof en) =>
      b.pricingServices.flatMap((s) =>
        s.packages.map((p) => [
          parseEuro(p.price),
          p.oldPrice ? parseEuro(p.oldPrice) : undefined,
        ]),
      );
    expect(amounts(bundle)).toEqual(amounts(en));
    for (const service of bundle.pricingServices) {
      for (const pack of service.packages) {
        expect(parseEuro(pack.price), pack.price).toBeDefined();
      }
    }
  });

  it("links within its own language, or to English-only pages", () => {
    const links = [
      ...hrefs(bundle.content),
      ...hrefs(bundle.servicePages),
      ...hrefs(bundle.work),
      ...hrefs(bundle.pricingServices),
    ].filter((href) => href.startsWith("/"));
    expect(links.length).toBeGreaterThan(10);
    for (const href of links) {
      const { locale: linkLocale, path } = splitLocale(href);
      if (linkLocale === "en") {
        expect(isTranslatedPath(path), `${href} must be localized`).toBe(false);
      } else {
        expect(linkLocale, href).toBe(locale);
      }
    }
  });

  it("is actually translated", () => {
    expect(bundle.content.title).not.toBe(en.content.title);
    expect(bundle.ui).not.toBe(en.ui);
    expect(bundle.ui.about.title).not.toBe(en.ui.about.title);
    expect(bundle.pricingCatalog.copy.lead).not.toBe(
      en.pricingCatalog.copy.lead,
    );
    expect(bundle.servicePages[0]!.h1).not.toBe(en.servicePages[0]!.h1);
    expect(bundle.work[0]!.lead).not.toBe(en.work[0]!.lead);
    expect(bundle.content.lang).toBe(locale);
    expect(bundle.content.locale).toBe(locale);
  });

  it("orders packages from /contact in its own language", () => {
    const pack = bundle.pricingServices[0]!.packages[1]!;
    expect(
      bundle.pricingCatalog.orderHref?.(bundle.pricingServices[0]!, pack),
    ).toBe(`/${locale}/contact?service=landing-pages&package=plus`);
    expect(bundle.orderPrefills["landing-pages/plus"]).toContain(pack.price);
  });

  it("never mentions the blocked messenger", () => {
    const text = [
      ...strings(bundle.content),
      ...strings(bundle.ui),
      ...strings(bundle.pricingServices),
      ...strings(bundle.pricingCatalog.copy),
    ].join("\n");
    expect(text).not.toMatch(/\bMAX\b|\bМАКС\b/);
  });
});

describe("the Russian locale of ludvik4.dev", () => {
  it("carries nothing Russia-specific: it sells the EU offer in Russian", () => {
    const ru = getLocaleBundle("ru");
    const text = [
      ...strings(ru.content),
      ...strings(ru.ui),
      ...strings(ru.servicePages),
      ...strings(ru.work),
      ...strings(ru.pricingServices),
      ...strings(ru.pricingCatalog.copy),
      ...Object.values(ru.orderPrefills),
    ].join("\n");
    expect(text).not.toMatch(
      /152-ФЗ|Роскомнадзор|РКН|₽|руб\.|рубл|1С|Битрикс|Bitrix|\bVK\b|ВКонтакте|Авито|Яндекс|Yandex|самозанят|НПД/i,
    );
  });

  it("writes euro amounts the Russian way", () => {
    const ru = getLocaleBundle("ru");
    expect(ru.pricingServices[2]!.packages[0]!.price).toBe("от 2 500 €");
  });

  it("names the app service broadly and runs no launch offers", () => {
    const ru = getLocaleBundle("ru");
    expect(ru.pricingServices[2]!.name).toBe("Приложения и цифровые сервисы");
    expect(
      ru.pricingServices.flatMap((s) => s.packages.map((p) => p.promo)),
    ).toEqual(Array(15).fill(undefined));
  });

  it("sells consulting at the English prices, without training", () => {
    const ru = getLocaleBundle("ru");
    const consulting = ru.pricingServices[4]!;
    expect(consulting.slug).toBe("consulting");
    expect(consulting.name).toBe("Консалтинг");
    expect(
      consulting.packages.map((p) => [p.price.replace(/\s/g, " "), p.term]),
    ).toEqual([
      ["60 €", "в час"],
      ["от 900 €", "1–4 недели"],
      ["440 €", "в месяц, до 8 часов"],
    ]);
    expect(
      ru.pricingCatalog.vat
        ?.cardTotal?.(consulting.packages[0]!.price)
        ?.replace(/\s/g, " "),
    ).toBe("72,60 € с НДС (21%)");
    expect(JSON.stringify(ru.pricingServices.slice(3))).not.toMatch(
      /обучени|курс(?!ор)/i,
    );
  });
});

describe("the Spanish locale", () => {
  it("writes euro amounts the Spanish way and adds IVA", () => {
    const es = getLocaleBundle("es");
    const plus = es.pricingServices[0]!.packages[1]!;
    expect(plus.price).toBe("550 €");
    expect(es.pricingCatalog.vat?.cardTotal?.(plus.price)).toBe(
      "665,50 € IVA incl. (21%)",
    );
  });

  it("names the app service broadly and runs no launch offers", () => {
    const es = getLocaleBundle("es");
    expect(es.pricingServices[2]!.name).toBe(
      "Aplicaciones y servicios digitales",
    );
    expect(
      es.pricingServices.flatMap((s) => s.packages.map((p) => p.promo)),
    ).toEqual(Array(15).fill(undefined));
  });

  it("sells consulting at the English prices, without training", () => {
    const es = getLocaleBundle("es");
    const consulting = es.pricingServices[4]!;
    expect(consulting.slug).toBe("consulting");
    expect(consulting.name).toBe("Consultoría");
    expect(
      consulting.packages.map((p) => [p.price.replace(/\s/g, " "), p.term]),
    ).toEqual([
      ["60 €", "por hora"],
      ["desde 900 €", "1–4 semanas"],
      ["440 €", "al mes, hasta 8 horas"],
    ]);
    expect(JSON.stringify(es.pricingServices.slice(3))).not.toMatch(
      /formaci[oó]n|\bcursos?\b/i,
    );
  });
});

// The owner's offer of 2026-11-30, in every ludvik4.dev language: a free
// first consultation (up to 30 minutes), above the packages, under the home's
// closing button, in step one, on /contact and in the form; VAT with its rate.
describe.each([
  { locale: "en", free: /free/i, rate: "(21%)" },
  { locale: "es", free: /gratis/i, rate: "(21%)" },
  { locale: "ru", free: /бесплатн/i, rate: "(21%)" },
] as const)("$locale: free first consultation", ({ locale, free, rate }) => {
  const { content, pricingCatalog } = getLocaleBundle(locale);

  it("is promised above the packages, up to 30 minutes", () => {
    expect(pricingCatalog.copy.freeConsult).toMatch(free);
    expect(pricingCatalog.copy.freeConsult).toMatch(/30/);
  });

  it("is promised on the home, on /contact and in the form", () => {
    expect(content.home.closing.note).toMatch(free);
    expect(content.home.steps.items[0]!.body).toMatch(free);
    expect(content.contact.body).toMatch(free);
    expect(content.contact.form?.labels?.messagePlaceholder).toMatch(free);
  });

  it("names the VAT rate under each price", () => {
    expect(pricingCatalog.vat?.cardTotal?.("€100")).toContain(rate);
  });
});

describe("ludvik4.dev/ru matches EN where the ludvik4.ru copy differed", () => {
  const ru = getLocaleBundle("ru");

  it("writes package terms without the «срок:» prefix, as EN does", () => {
    for (const service of ru.pricingServices) {
      for (const pack of service.packages) {
        expect(pack.term).not.toMatch(/^срок:/);
      }
    }
  });
});

// Parity audit 2026-11-30: the planning guides exist in every language, with
// the English structure, and link within the reader's language.
describe.each(["es", "ru"] as const)("%s planning guides", (locale) => {
  const enGuides = getLocaleBundle("en").guides;
  const guides = getLocaleBundle(locale).guides;

  it("mirror the English guides: same slugs, sections, rows and decisions", () => {
    expect(guides.map((g) => g.slug)).toEqual(enGuides.map((g) => g.slug));
    guides.forEach((guide, i) => {
      const source = enGuides[i]!;
      expect(guide.sections.map((s) => s.items.length)).toEqual(
        source.sections.map((s) => s.items.length),
      );
      expect(guide.worksheet).toHaveLength(source.worksheet.length);
      expect(guide.decisions).toHaveLength(source.decisions.length);
      expect(guide.title).not.toBe(source.title);
    });
  });

  it("send the reader to the service page in the same language", () => {
    for (const guide of guides) {
      expect(guide.relatedService.href).toMatch(
        new RegExp(`^/${locale}/services/`),
      );
    }
  });

  it("are linked from the menu in the same language", () => {
    const nav = getLocaleBundle(locale).content.nav.links ?? [];
    expect(nav.map((l) => l.href)).toContain(`/${locale}/guides`);
  });
});
