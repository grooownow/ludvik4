import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { POST_IMAGES, SHARE_IMAGES } from "./share-images";

// Reads width/height from a PNG's IHDR chunk (bytes 16-23).
function pngSize(publicPath: string) {
  const file = join(process.cwd(), "public", publicPath);
  expect(existsSync(file), `${publicPath} is missing from public/`).toBe(true);
  const bytes = readFileSync(file);
  expect(bytes.subarray(1, 4).toString("ascii")).toBe("PNG");
  return {
    width: bytes.readUInt32BE(16),
    height: bytes.readUInt32BE(20),
    kb: bytes.length / 1024,
  };
}

describe("share images", () => {
  it.each(Object.entries(SHARE_IMAGES))(
    "%s link preview is a 1200 × 630 PNG light enough for WhatsApp",
    (_, image) => {
      const size = pngSize(image.url);
      expect({ width: size.width, height: size.height }).toEqual({
        width: image.width,
        height: image.height,
      });
      expect(image.width / image.height).toBeCloseTo(1.91, 1);
      // WhatsApp drops og:image previews above ~600 KB.
      expect(size.kb).toBeLessThan(300);
    },
  );

  it.each(Object.entries(POST_IMAGES))(
    "%s post artwork matches its declared size",
    (_, set) => {
      for (const image of Object.values(set)) {
        const { width, height } = pngSize(image.url);
        expect({ width, height }).toEqual({
          width: image.width,
          height: image.height,
        });
      }
    },
  );
});
