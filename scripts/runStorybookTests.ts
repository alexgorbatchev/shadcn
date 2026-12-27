import { mkdir, mkdtempDisposable } from "node:fs/promises";
import { resolve } from "node:path";
import { runTestCommand, withTestController } from "./runTestCommand";
import { planStorybookTests } from "./planStorybookTests";
import { requireVisualPlatform } from "./requireVisualPlatform";
import { runContrast, type IContrastSchedule } from "./runContrast";
import type { TestStage } from "./createTestStages";

export async function runStorybookTests(
  suite: string,
  args: string[],
  runStage: TestStage,
  schedule?: IContrastSchedule,
): Promise<void> {
  requireVisualPlatform(suite);
  const plan = planStorybookTests(args);
  const ordinary = suite === "ordinary";
  const initialSuite = ordinary ? "stories" : suite;
  const run = async (name: string, prebuiltUrl?: string) =>
    runStage(
      `test-${name}`,
      [
        "bun",
        "./node_modules/.bin/playwright",
        "test",
        "--config",
        ".storybook/playwright.config.ts",
        ...(plan.update ? ["--update-snapshots"] : []),
      ],
      {
        STORYBOOK_SUITE: name,
        STORYBOOK_TEST_PLAN: JSON.stringify(plan),
        ...(prebuiltUrl ? { STORYBOOK_TEST_URL: prebuiltUrl } : {}),
      },
    );

  // Filtered files use the development server with its warm per-suite cache.
  if (plan.files.length) return run(initialSuite);

  // Reuse the uninstrumented interaction build when the weekly sweep is due. Coverage needs its own instrumented build.
  const root = process.env.SHADCN_TEST_ROOT ?? resolve(".tmp");
  await mkdir(root, { recursive: true });
  await using directory = await mkdtempDisposable(`${root}/storybook-test-build-`);
  await runStage(
    "build-test-preview",
    ["bun", "./node_modules/.bin/storybook", "build", "--test", "--preview-only", "--quiet", "-o", directory.path],
    { NODE_ENV: "development", STORYBOOK_SUITE: initialSuite },
  );
  await using server = Bun.serve({
    hostname: "127.0.0.1",
    port: 0,
    fetch(request) {
      const pathname = decodeURIComponent(new URL(request.url).pathname);
      const relativePath = pathname === "/" ? "/index.html" : pathname;
      const file = Bun.file(`${directory.path}${relativePath}`);
      const headers: Record<string, string> = {};
      if (relativePath.startsWith("/assets/")) {
        headers["Cache-Control"] = "public, max-age=31536000, immutable";
      }
      return new Response(file, { headers });
    },
  });
  const url = server.url.origin;
  if (suite === "contrast" && plan.namePattern === undefined) {
    await runContrast("manual", () => run("contrast", url), schedule);
    return;
  }
  await run(initialSuite, url);
  if (ordinary && plan.namePattern === undefined) {
    await runContrast("weekly", () => run("contrast", url), schedule);
  }
}

if (import.meta.main) {
  const [suite, ...args] = process.argv.slice(2);
  if (!suite || !["stories", "coverage", "contrast", "reduced-motion", "visual"].includes(suite)) {
    throw new Error("A Storybook suite is required");
  }
  await withTestController(async (controller) => {
    await runStorybookTests(suite, args, async (_name, command, env) => {
      await runTestCommand(command, { stdio: "inherit", cancelSignal: controller.signal, env });
    });
  });
}
