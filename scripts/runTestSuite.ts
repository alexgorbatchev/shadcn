import { createTestStages } from "./createTestStages";
import { withTestController } from "./runTestCommand";
import { runStorybookTests } from "./runStorybookTests";

await withTestController(async (controller) => {
  const { runStage, parallel } = createTestStages(controller);
  const startedAll = performance.now();
  // Phase 1: generate LLM docs, run prototype tests (before dist/ exists), and run native browser tests.
  // Keep test-stories after test-native so the two heavy browser suites do not starve each other on shared hosts.
  const llmDocs = runStage("llm-docs", ["bun", "scripts/buildLlmDocs.ts"]);
  const prototypeCli = runStage("prototype-cli", ["bun", "test", "--config=./cli/bunfig.toml", "--coverage", "cli"]);
  const lintRules = runStage("test-lint-rules", ["bun", "test", "./lint"]);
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

  const buildPackage = parallel([llmDocs, prototypeCli, prototypeVitest]).then(() =>
    runStage("build", ["bun", "scripts/build.ts"], { SHADCN_SKIP_LLM_DOCS: "1" }),
  );
  const sitePipeline = parallel([buildPackage, buildStorybook])
    .then(() => runStage("build-site", ["bun", "scripts/site/buildSite.tsx"], { NODE_ENV: "production" }))
    .then(() => runStage("test-site", ["bun", "test", "scripts/sitePreview.test.ts"]));

  const storiesPipeline = nativeTests.then(() => runStorybookTests("ordinary", [], runStage));
  const packagePipeline = parallel([buildPackage, nativeTests]).then(() =>
    runStage("test-package", ["bun", "scripts/runPackageTests.ts"]),
  );

  await parallel([lintRules, storiesPipeline, previewPipeline, packagePipeline, sitePipeline]);
  console.log(`All test suites passed in ${((performance.now() - startedAll) / 1000).toFixed(2)}s`);
});
