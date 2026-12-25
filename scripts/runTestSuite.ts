import { runTestCommand } from "./runTestCommand";

interface IStageResult {
  name: string;
  durationMs: number;
}

const controller = new AbortController();
const cancel = () => controller.abort();
process.on("SIGINT", cancel);
process.on("SIGTERM", cancel);

async function runStage(name: string, command: string[], env?: NodeJS.ProcessEnv): Promise<IStageResult> {
  const started = performance.now();
  console.log(`[${name}] starting...`);
  try {
    await runTestCommand(command, {
      stdio: "pipe",
      cancelSignal: controller.signal,
      env,
    });
    const durationMs = performance.now() - started;
    console.log(`[${name}] passed in ${(durationMs / 1000).toFixed(2)}s`);
    return { name, durationMs };
  } catch (error) {
    controller.abort();
    const durationMs = performance.now() - started;
    console.error(`[${name}] failed in ${(durationMs / 1000).toFixed(2)}s`);
    if (error && typeof error === "object") {
      if ("stdout" in error && typeof error.stdout === "string" && error.stdout.trim()) {
        console.error(error.stdout);
      }
      if ("stderr" in error && typeof error.stderr === "string" && error.stderr.trim()) {
        console.error(error.stderr);
      }
    }
    throw error;
  }
}

const startedAll = performance.now();
try {
  // Phase 1: generate LLM docs, run prototype tests (before dist/ exists), and run native browser tests.
  // Keep test-stories after test-native so the two heavy browser suites do not starve each other on shared hosts.
  const llmDocs = runStage("llm-docs", ["bun", "scripts/buildLlmDocs.ts"]);
  const prototypeCli = runStage("prototype-cli", ["bun", "test", "--config=./cli/bunfig.toml", "--coverage", "cli"]);
  const prototypeVitest = runStage("prototype-vitest", [
    "bun",
    "run",
    "vitest",
    "run",
    "--config",
    ".storybook/vitest.prototype.config.ts",
    "--coverage",
  ]);
  const nativeTests = runStage("test-native", [
    "bun",
    "run",
    "vitest",
    "run",
    "--config",
    ".storybook/vitest.native.config.ts",
    "--exclude",
    ".storybook/__tests__/PrototypeWorkbench.test.tsx",
  ]);

  const buildStorybook = llmDocs.then(() => runStage("build-storybook", ["bun", "run", "storybook", "build"]));
  const previewPipeline = buildStorybook.then(() =>
    runStage("test-preview", ["bun", "test", "scripts/storybookPreview.test.ts"]),
  );

  const buildPackage = Promise.all([llmDocs, prototypeCli, prototypeVitest]).then(() =>
    runStage("build", ["bun", "scripts/build.ts"], { SHADCN_SKIP_LLM_DOCS: "1" }),
  );
  const sitePipeline = Promise.all([buildPackage, buildStorybook])
    .then(() => runStage("build-site", ["bun", "scripts/site/buildSite.tsx"], { NODE_ENV: "production" }))
    .then(() => runStage("test-site", ["bun", "test", "scripts/sitePreview.test.ts"]));

  const storiesPipeline = nativeTests.then(() =>
    runStage("test-stories", ["bun", "scripts/runStorybookTests.ts", "stories"]),
  );
  const packagePipeline = Promise.all([buildPackage, nativeTests]).then(() =>
    runStage("test-package", ["bun", "scripts/runPackageTests.ts"]),
  );

  await Promise.all([storiesPipeline, previewPipeline, packagePipeline, sitePipeline]);
  console.log(`All test suites passed in ${((performance.now() - startedAll) / 1000).toFixed(2)}s`);
} finally {
  process.removeListener("SIGINT", cancel);
  process.removeListener("SIGTERM", cancel);
}
