import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { SHARE_IMAGES } from "@/features/site";
import { env } from "@/lib/env";

// The market's static link-preview artwork (src/features/site/share-images.ts),
// served through the file convention. It reaches the home and every page that
// does not set its own `openGraph`: a page that does replaces the whole object
// (Next merges metadata shallowly), image included.
//
// Each path is a string literal on purpose: a computed path makes Turbopack
// trace the whole repo into this function (scripts/check-function-traces.ts).

const image = SHARE_IMAGES[env.SITE_MARKET];

export const dynamic = "force-static";
export const alt = image.alt;
export const size = { width: image.width, height: image.height };
export const contentType = image.type;

export default async function Image() {
  const file =
    env.SITE_MARKET === "ru"
      ? join(process.cwd(), "public/social/ludvik4-ru-link-1200x630.png")
      : join(process.cwd(), "public/social/ludvik4-en-link-1200x630.png");
  return new Response(new Uint8Array(await readFile(file)), {
    headers: { "content-type": contentType },
  });
}
