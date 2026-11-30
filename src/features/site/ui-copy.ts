// Interface copy of the ludvik4.dev storefront that does not live in the
// content objects: headings and labels hard-wired into the views, the About
// page, page metadata. One object per locale; Spanish and Russian live in
// ./locales/<locale>/ui.ts and follow this shape, so a missing string fails tsc.

export type PageMeta = { title: string; description: string };

export type UiCopy = {
  chrome: {
    navigation: string;
    openMenu: string;
    closeMenu: string;
    homeAria: string;
    /** Accessible name of the language switch. */
    language: string;
  };
  stage: { scroll: string; push: string };
  /** The WhatsApp chat (docs/specs/whatsapp-button.md). */
  whatsapp: {
    /** Accessible name of the icon-only links, and the footer link text. */
    label: string;
    /** The desktop floating pill's text. */
    caption: string;
    /** Prefilled in the chat; the visitor sends or edits it. */
    greeting: string;
    /** The phone ×. */
    hide: string;
  };
  gallery: { open: string; newWindow: string; about: string };
  /** Screen-reader note on a work card that opens in a new tab. */
  newTab: string;
  breadcrumbs: {
    aria: string;
    home: string;
    services: string;
    work: string;
    about: string;
  };
  enquiry: { title: string; body: string; cta: string };
  service: {
    outcome: string;
    fit: string;
    includes: string;
    examples: string;
    process: string;
    boundaries: string;
    guideTitle: string;
    guideBody: string;
  };
  workIndex: { eyebrow: string; title: string; lead: string };
  workPage: { problem: string; built: string; result: string };
  about: {
    eyebrow: string;
    title: string;
    lead: string;
    sections: { title: string; body: string }[];
    articlesTitle: string;
    articlesBody: string;
    articlesLink: string;
  };
  legal: {
    eyebrow: string;
    updatedLabel: string;
    updated: string;
    back: string;
  };
  notFound: { title: string; body: string; cta: string };
  /** The blog's chrome (/blog and its articles), ludvik4.dev only. */
  blog: {
    crumb: string;
    eyebrow: string;
    title: string;
    intro: string;
    empty: string;
    homeLink: string;
    allArticles: string;
    sourceEyebrow: string;
    sourceBody: string;
    ctaTitle: string;
    ctaBody: string;
    ctaLabel: string;
    /** Cards under every article: English paths, localized when rendered. */
    related: { href: string; title: string; description: string }[];
    meta: PageMeta & { ogTitle: string };
  };
  /** The planning guides' chrome (/guides and its pages). */
  guides: {
    crumb: string;
    eyebrow: string;
    title: string;
    lead: string;
    open: string;
    scopeTitle: string;
    scopeBody: string;
    meta: PageMeta & { ogTitle: string; ogDescription: string };
  };
  meta: {
    services: PageMeta;
    about: PageMeta & { ogTitle: string; ogDescription: string };
    contact: PageMeta & { ogTitle: string };
    work: PageMeta & { ogTitle: string; ogDescription: string };
    /** "<title> — Case Study" and its share title. */
    caseStudy: (title: string) => { title: string; ogTitle: string };
    privacy: PageMeta;
    cookies: PageMeta;
    legalNotice: PageMeta;
    terms: PageMeta;
  };
  /** VAT line under each package price: "€423.50 incl. VAT". */
  vatLabel: string;
};

export const enUi: UiCopy = {
  chrome: {
    navigation: "Main navigation",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    homeAria: "Ludvik4 — home",
    language: "Language",
  },
  stage: { scroll: "Scroll to the collection", push: "Push the roly-poly" },
  whatsapp: {
    label: "Message us on WhatsApp",
    caption: "Question or proposal? Message us on WhatsApp",
    greeting: "Hi! I'm writing from ludvik4.dev.",
    hide: "Hide the WhatsApp button",
  },
  gallery: {
    open: "Open",
    newWindow: "(opens in a new window)",
    about: "about the project",
  },
  newTab: " (opens in a new tab)",
  breadcrumbs: {
    aria: "Breadcrumbs",
    home: "Home",
    services: "Services",
    work: "Work",
    about: "About",
  },
  enquiry: {
    title: "Discuss a similar project",
    body: "Describe the problem, current situation, and outcome you need. We will suggest a sensible first step.",
    cta: "Send a project enquiry",
  },
  service: {
    outcome: "Outcome",
    fit: "When this is a good fit",
    includes: "What the engagement includes",
    examples: "Typical projects",
    process: "Delivery process",
    boundaries: "Baseline boundaries",
    guideTitle: "Related planning guide",
    guideBody:
      "Use the practical worksheet before requesting an estimate. It makes the starting context, open questions, and first useful scope easier to review.",
  },
  workIndex: {
    eyebrow: "Selected work",
    title: "Products with public evidence",
    lead: "Work appears here when the product, code, or outcome can be checked publicly. Explore a pet records application, an open-source testing tool, and a product for structured AI-assisted development.",
  },
  workPage: { problem: "Problem", built: "What I built", result: "Result" },
  about: {
    eyebrow: "About Ludvik4",
    title: "A founder-led web product studio in Spain",
    lead: "From Valencia, we design and build focused websites, workflow automations, and web applications for founders and small teams worldwide. Every project has one accountable lead from the first problem statement through launch and handover.",
    sections: [
      {
        title: "Direct communication, explicit scope",
        body: "You work directly with the person making product and engineering decisions. We turn the initial idea or operational problem into a written scope, surface assumptions early, and keep delivery tied to an observable outcome rather than an expanding feature list.",
      },
      {
        title: "Small by design, not limited to one discipline",
        body: "The studio stays founder-led. Trusted specialists join only when the agreed work needs a dedicated discipline; accountability and day-to-day communication do not move to an account layer.",
      },
      {
        title: "Engineering evidence over AI theatre",
        body: "AI is part of the toolchain, alongside specifications, version control, automated tests, review, and deployment checks. Public open-source work such as qa-pilot shows how those controls are applied in practice.",
      },
    ],
    articlesTitle: "Articles",
    articlesBody:
      "We write about AI-assisted development, specifications, tests and shipping products.",
    articlesLink: "Read the articles →",
  },
  legal: {
    eyebrow: "Legal",
    updatedLabel: "Last updated:",
    updated: "12 November 2026",
    back: "Back to Ludvik4",
  },
  guides: {
    crumb: "Guides",
    eyebrow: "Decision tools",
    title: "Practical guides for planning a digital product",
    lead: "Short, reusable worksheets for clarifying a website brief, choosing an automation opportunity, and defining a credible MVP boundary before development starts.",
    open: "Open the guide",
    scopeTitle: "Turn the worksheet into a delivery scope",
    scopeBody:
      "The guide is a planning aid, not an estimate. The related service page explains the normal deliverables, process, and baseline boundaries for this kind of engagement.",
    meta: {
      title: "Digital Product Planning Guides",
      description:
        "Practical Ludvik4 worksheets for planning a website, prioritising workflow automation, and scoping an MVP around one complete user journey.",
      ogTitle: "Digital Product Planning Guides — Ludvik4",
      ogDescription:
        "Practical decision tools for website, automation, and MVP projects.",
    },
  },
  blog: {
    crumb: "Articles",
    eyebrow: "Articles",
    title: "AI-assisted development, examined in practice",
    intro:
      "Practical comparisons and engineering notes on coding agents, specifications, rules, tests, and quality gates.",
    empty: "The first articles are in progress.",
    homeLink: "Back to home",
    allArticles: "All articles",
    sourceEyebrow: "About this article",
    sourceBody:
      "Ludvik4 publishes practical engineering notes from building websites, workflow automations, MVPs, and AI-assisted development systems. The links below connect the method to inspectable work and project planning.",
    ctaTitle: "Planning a product or workflow?",
    ctaBody:
      "Describe the problem and the outcome you need. I will suggest a sensible first step.",
    ctaLabel: "Discuss your project",
    related: [
      {
        href: "/about",
        title: "Founder-led delivery",
        description:
          "How written scope, tests, and quality gates fit the studio model.",
      },
      {
        href: "/work/qa-pilot",
        title: "qa-pilot",
        description:
          "Inspect an open-source quality workflow for AI-assisted development.",
      },
      {
        href: "/guides/mvp-scope-one-user-journey",
        title: "Scope one complete user journey",
        description:
          "A worksheet for turning a product idea into a focused first release.",
      },
    ],
    meta: {
      title: "Articles",
      description:
        "Ludvik4 articles on AI coding agents, spec-driven development, engineering controls, and building focused digital products.",
      ogTitle: "Ludvik4 Articles",
    },
  },
  notFound: {
    title: "Page not found",
    body: "The page you are looking for does not exist or has been moved.",
    cta: "Go home",
  },
  meta: {
    services: {
      title: "Services and Prices",
      description:
        "Landing pages, websites, apps and digital services, automations and consulting: what each package includes, timelines and prices in euros.",
    },
    about: {
      title: "About the Studio",
      description:
        "Ludvik4 is a founder-led web product studio based in Spain, working worldwide on websites, workflow automation, MVPs, and custom web applications.",
      ogTitle: "About Ludvik4",
      ogDescription:
        "A founder-led web product studio in Spain, working worldwide.",
    },
    contact: {
      title: "Contact",
      description:
        "Tell Ludvik4 about your website, automation or web app project — send a request or message on Telegram.",
      ogTitle: "Contact — Ludvik4",
    },
    work: {
      title: "Work",
      description:
        "Ludvik4 studio projects with their real screens: the smallFriendFiles pet medical file, the Gridfin starter kit, an online Secret Santa game and the qa-pilot plugin.",
      ogTitle: "Ludvik4 work",
      ogDescription: "Digital products shown screen by screen.",
    },
    caseStudy: (title) => ({
      title: `${title} — Case Study`,
      ogTitle: `${title} — Ludvik4 Case Study`,
    }),
    privacy: {
      title: "Privacy Notice",
      description:
        "How Ludvik4 collects, uses, retains, and protects personal data.",
    },
    cookies: {
      title: "Cookie Policy",
      description:
        "Which cookies Ludvik4 uses, why, and how to change your choice.",
    },
    legalNotice: {
      title: "Legal Notice",
      description:
        "Who runs Ludvik4: owner, address, tax ID and contact details.",
    },
    terms: {
      title: "Terms of Service",
      description:
        "How Ludvik4 works with clients: scope, payment, rights and withdrawal.",
    },
  },
  vatLabel: "incl. VAT (21%)",
};
