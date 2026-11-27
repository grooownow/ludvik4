// Social artwork in public/social/. One place for every path, so a new
// language or a redesign touches this file only.
//
// SHARE_IMAGES are link previews (og:image / twitter:image): 1200 × 630, the
// 1.91:1 card Facebook, X, Threads, LinkedIn, Telegram and WhatsApp all read.
// Platforms cache previews by URL, so replaced artwork needs a new filename.
//
// POST_IMAGES are not referenced by any page: they are the matching formats for
// posting by hand (Instagram/Facebook feed 1:1 and 4:5, Threads 4:5,
// Instagram/Facebook/WhatsApp/Telegram stories 9:16), kept next to the preview
// so the whole set ships and is versioned together.

type SocialImage = {
  url: string;
  width: number;
  height: number;
  type: "image/png";
  alt: string;
};

const RU_ALT =
  "Ludvik4 Digital Agency: цифровые продукты для бизнеса — сайты и приложения, автоматизация задач, аудит и обновление сайта, видимость в поисковиках и нейросетях.";

const EN_ALT =
  "Ludvik4 Digital Agency: digital products for your business — websites and apps, task automation, website audits and updates, visibility in search engines and AI.";

const ES_ALT =
  "Ludvik4 Digital Agency: productos digitales para empresas — sitios web y aplicaciones, automatización de tareas, auditoría y actualización de tu web, visibilidad en buscadores y en IA.";

function png(url: string, width: number, height: number, alt: string) {
  return { url, width, height, type: "image/png", alt } satisfies SocialImage;
}

export const SHARE_IMAGES = {
  en: png("/social/ludvik4-en-link-1200x630.png", 1200, 630, EN_ALT),
  es: png("/social/ludvik4-es-link-1200x630.png", 1200, 630, ES_ALT),
  ru: png("/social/ludvik4-ru-link-1200x630.png", 1200, 630, RU_ALT),
} satisfies Record<string, SocialImage>;

function posts(lang: string, alt: string) {
  return {
    square: png(
      `/social/ludvik4-${lang}-square-1080x1080.png`,
      1080,
      1080,
      alt,
    ),
    feed: png(`/social/ludvik4-${lang}-feed-1080x1350.png`, 1080, 1350, alt),
    story: png(`/social/ludvik4-${lang}-story-1080x1920.png`, 1080, 1920, alt),
  };
}

export const POST_IMAGES = {
  en: posts("en", EN_ALT),
  es: posts("es", ES_ALT),
  ru: posts("ru", RU_ALT),
} satisfies Record<string, Record<string, SocialImage>>;
