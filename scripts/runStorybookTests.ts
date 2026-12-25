import { mkdir, mkdtempDisposable } from "node:fs/promises";
import { resolve } from "node:path";
import { runTestCommand } from "./runTestCommand";
import { planStorybookTests } from "./planStorybookTests";

const [suite, ...args] = process.argv.slice(2);
if (!suite || !["stories", "coverage", "contrast", "reduced-motion", "visual"].includes(suite)) {
  throw new Error("A Storybook suite is required");
}
const plan = planStorybookTests(args);
const controller = new AbortController();
const cancel = () => controller.abort();
process.on("SIGINT", cancel);
process.on("SIGTERM", cancel);

// Full-catalog suites run 5-6x faster against an unminified development-mode static test build served over Bun.serve
// than against a single-threaded Vite dev server. Filtered runs stay on storybook dev with the warm per-suite cache.
const useStaticTestBuild = plan.files.length === 0;
let staticServer: ReturnType<typeof Bun.serve> | undefined;
let staticBuildDirectory: Awaited<ReturnType<typeof mkdtempDisposable>> | undefined;

try {
  let prebuiltUrl: string | undefined;
  if (useStaticTestBuild) {
    const root = process.env.SHADCN_TEST_ROOT ?? resolve(".tmp");
    await mkdir(root, { recursive: true });
    staticBuildDirectory = await mkdtempDisposable(`${root}/storybook-test-build-`);
    const outDir = staticBuildDirectory.path;
    await runTestCommand(
      ["bun", "./node_modules/.bin/storybook", "build", "--test", "--preview-only", "--quiet", "-o", outDir],
      {
        stdio: "inherit",
        cancelSignal: controller.signal,
        env: { NODE_ENV: "development", STORYBOOK_SUITE: suite },
      },
    );
    staticServer = Bun.serve({
      hostname: "127.0.0.1",
      port: 0,
      fetch(request) {
        const pathname = decodeURIComponent(new URL(request.url).pathname);
        const relativePath = pathname === "/" ? "/index.html" : pathname;
        const file = Bun.file(`${outDir}${relativePath}`);
        const headers: Record<string, string> = {};
        if (relativePath.startsWith("/assets/")) {
          headers["Cache-Control"] = "public, max-age=31536000, immutable";
        }
        return new Response(file, { headers });
      },
    });
    prebuiltUrl = staticServer.url.origin;
  }

  await runTestCommand(
    [
      "bun",
      "./node_modules/.bin/playwright",
      "test",
      "--config",
      ".storybook/playwright.config.ts",
      ...(plan.update ? ["--update-snapshots"] : []),
    ],
    {
      stdio: "inherit",
      cancelSignal: controller.signal,
      env: {
        STORYBOOK_SUITE: suite,
        STORYBOOK_TEST_PLAN: JSON.stringify(plan),
        ...(prebuiltUrl ? { STORYBOOK_TEST_URL: prebuiltUrl } : {}),
      },
    },
  );
} finally {
  staticServer?.stop(true);
  await staticBuildDirectory?.[Symbol.asyncDispose]();
  process.removeListener("SIGINT", cancel);
  process.removeListener("SIGTERM", cancel);
}
