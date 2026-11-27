import { spawn } from "node:child_process";
import { existsSync } from "node:fs";
import { cp, mkdir, rename, rm } from "node:fs/promises";
import { dirname, join } from "node:path";
import { ruStaticEnv } from "../config/ru-static-env";

const root = process.cwd();
const stashRoot = join(root, `.static-export-${process.pid}`);
const ruOnlyPublicRoot = join(root, "resources/ru-public");
const serverOnlyPaths = [
  "src/app/api/auth",
  "src/app/api/gridfin-lead",
  "src/app/dashboard",
  "src/app/signin",
  "src/app/opengraph-image.tsx",
  // Its test imports the stashed route (Next type-checks tests during build).
  "src/app/opengraph-image.test.ts",
  // src/app/about is no longer stashed: RU renders its own About (AboutRuView).
  "src/app/guides",
  "src/app/services",
  "src/app/cookies",
  "src/app/legal-notice",
  "src/app/terms-of-service",
  "src/app/work",
  // ludvik4.dev's Spanish and Russian storefront (/es, /ru): EN build only.
  "src/app/[locale]",
  "src/middleware.ts",
  // Its test imports the stashed file (Next type-checks tests during build).
  "src/middleware.test.ts",
  // Next 16.3 type-checks tests during build; this integration test imports
  // the auth route stashed above and is irrelevant to the static RU export.
  "tests/integration/auth-route.test.ts",
  // The international Gridfin bundle (EN first; reviewed locales may follow), served by
  // the EN Vercel app. Left in place, `next export` would copy it into out/
  // and the RU-bundle cp below would merge over it. Stash it like the
  // server-only routes so only the RU bundle is copied to ludvik4.ru.
  "public/gridfin",
  // EN-only qa-pilot landing; ludvik4.ru gets its RU page (with language
  // switch) from resources/ru-public/qa-pilot instead.
  "public/qa-pilot",
];

// Paths that may legitimately be absent. Both gridfin surfaces land only
// with the EN publication round (ADR 0005): the bundle and its same-origin
// lead route are being built in a parallel working tree, so main can hold
// the stash entries before the paths exist. A missing CORE server-only
// route, by contrast, means the tree is broken and MUST fail loudly, so
// the skip is not blanket.
const optionalPaths = new Set(["public/gridfin", "src/app/api/gridfin-lead"]);

async function move(source: string, destination: string) {
  try {
    await rename(source, destination);
  } catch (error) {
    if (
      !(error instanceof Error) ||
      !("code" in error) ||
      error.code !== "EXDEV"
    ) {
      throw error;
    }

    await cp(source, destination, { recursive: true });
    await rm(source, { recursive: true, force: true });
  }
}

async function runBuild(): Promise<number> {
  return new Promise((resolve, reject) => {
    const child = spawn("next", ["build"], {
      stdio: "inherit",
      shell: false,
      // config/ru-static-env.ts — market, export mode, and the blanking of
      // the public analytics vars so no foreign-service key is inlined into
      // the artifact served from ludvik4.ru.
      env: ruStaticEnv(process.env),
    });
    child.once("error", reject);
    child.once("exit", (code) => resolve(code ?? 1));
  });
}

async function main() {
  const moved: Array<{ source: string; stash: string }> = [];

  try {
    // Next's generated route validators include the full app tree. Reusing
    // `.next` after the EN build leaves references to routes intentionally
    // stashed below, so the RU export must always start from a clean cache.
    await rm(join(root, ".next"), { recursive: true, force: true });

    for (const relativePath of serverOnlyPaths) {
      const source = join(root, relativePath);
      if (optionalPaths.has(relativePath) && !existsSync(source)) {
        continue;
      }
      const stash = join(stashRoot, relativePath);
      await mkdir(dirname(stash), { recursive: true });
      await move(source, stash);
      moved.push({ source, stash });
    }

    process.exitCode = await runBuild();
    if (process.exitCode === 0) {
      await Promise.all(
        ["gridfin", "qa-pilot"].map((bundle) =>
          cp(join(ruOnlyPublicRoot, bundle), join(root, `out/${bundle}`), {
            recursive: true,
          }),
        ),
      );
    }
  } finally {
    await Promise.all(
      moved.map(async ({ source, stash }) => {
        await mkdir(dirname(source), { recursive: true });
        await move(stash, source);
      }),
    );
    await rm(stashRoot, { recursive: true, force: true });
  }
}

main().catch((error) => {
  console.error(
    `RU static build failed: ${error instanceof Error ? error.message : String(error)}`,
  );
  process.exitCode = 1;
});
