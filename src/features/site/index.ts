import { env } from "@/lib/env";
import { getMarketContent, type Market } from "./content";
import { buildSiteMetadata } from "./seo";

// Public API of the site (marketing home) slice. `app/` reads only from here.

export { MarketHome } from "./market-home";
export { POST_IMAGES, SHARE_IMAGES } from "./share-images";
export { MarketContact } from "./market-contact";
export { PricingPageView } from "./pricing-page";
export {
  getInternationalPricingService,
  internationalOrderPrefills,
  internationalPricingCatalog,
  internationalPricingServices,
} from "./international-pricing";
export { ORDER_EMAIL, orderConfig } from "./order-config";
export {
  getPricingServiceBySlug,
  pricingHref,
  pricingServices,
} from "./pricing-draft";
export { AboutRuView } from "./about-ru";
export { PrivacyPage } from "./privacy-page";
export { CookiePolicyView, LegalNoticeView, TermsView } from "./legal-en";
export { ConsentRuView, PrivacyPolicyRuView } from "./legal-ru";
export { SiteHeader } from "./site-chrome";
export { Breadcrumbs, type BreadcrumbItem } from "./breadcrumbs";
export { getMarketContent, type Market, type MarketContent } from "./content";
export {
  caseStudies,
  getCaseStudy,
  getServicePage,
  servicePages,
  type CaseStudy,
  type ServicePage,
} from "./commercial-content";
export { CasesPreview, ServicePageView } from "./commercial-pages";
export { CasesIndexView, CaseStudyPageView } from "./case-pages";
export {
  type CaseSite,
  DEV_CASE_SLUGS,
  devRuCaseSite,
  enCaseSite,
  esCaseSite,
  getCaseGallery,
  ruCaseSite,
} from "./case-sites";
export {
  getInternationalGuide,
  getInternationalService,
  getInternationalWork,
  internationalCaseStudies,
  internationalFaq,
  internationalGuides,
  internationalServicePages,
  internationalWork,
  type InternationalGuide,
  type InternationalServicePage,
  type InternationalWorkItem,
} from "./international-content";
export {
  InternationalAboutView,
  InternationalGuideIndexView,
  InternationalGuideView,
  InternationalServiceView,
} from "./international-pages";
export {
  formatArticleDate,
  LocaleArticleView,
  LocaleBlogIndexView,
} from "./locale-blog-pages";
export { buildHumansTxt, buildSecurityTxt } from "./service-files";
export { getLocaleBundle, type LocaleBundle } from "./locale-content";
export { uiFor } from "./ui-for";
export {
  LocaleContact,
  LocaleHome,
  localeNotFoundCopy,
  LocalePricing,
  LocaleServiceSlug,
} from "./locale-pages";
export { LocaleNotFoundView } from "./locale-not-found";
export {
  languageAlternates,
  localeHomeMetadata,
  localeLayoutMetadata,
  localePageMetadata,
  parseLocaleParam,
} from "./locale-seo";
export { HtmlLang } from "./html-lang";
export {
  buildSiteMetadata,
  buildHomeJsonLd,
  buildSitemap,
  buildRobots,
  canonicalPath,
  publicUrl,
  type ArticleRef,
} from "./seo";

/** The market this build serves. */
export const MARKET: Market = env.SITE_MARKET;

/** Both storefronts have market-localized blog content and RSS feeds. */
export const BLOG_ENABLED = true;

/** Resolved content for this build's market. */
export const siteContent = getMarketContent(env.SITE_MARKET);

/** Root metadata for this build's market — consumed by `app/layout.tsx`. */
export const siteMetadata = buildSiteMetadata(siteContent, {
  baseUrl: env.NEXT_PUBLIC_APP_URL,
  hasBlog: BLOG_ENABLED,
  verification: {
    ...(env.SITE_MARKET === "ru" && {
      google: "G5O_0s3CKx2RtlIVLJdoOUr-4UbeLCaWJj66HcQmrlQ",
      yandex: "c5013f9ae7a28ef4",
      other: {
        "zen-verification":
          "e6h1u9CR24KoSJLaDqT7Nvm2K1DMC6PEIbplq2l5MUmKTIc3v1vpdCyJbf2oHRU",
      },
    }),
    ...(env.GOOGLE_SITE_VERIFICATION && {
      google: env.GOOGLE_SITE_VERIFICATION,
    }),
    ...(env.YANDEX_VERIFICATION && { yandex: env.YANDEX_VERIFICATION }),
  },
});
