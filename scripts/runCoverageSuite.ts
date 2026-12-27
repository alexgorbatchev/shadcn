import { reportBrowserCoverage } from "../.storybook/reportBrowserCoverage";
import { createTestStages } from "./createTestStages";
import { withTestController } from "./runTestCommand";

const storyArgs = process.argv.slice(2);
await withTestController(async (controller) => {
  const { runStage, parallel } = createTestStages(controller);
  const startedAll = performance.now();
  await parallel([
    runStage("native-coverage", [
      "bun",
      "run",
      "bun-browser-test",
      "--suite",
      "native",
      "--coverage",
      "--exclude",
      ".storybook/__tests__/PrototypeWorkbench.test.tsx",
    ]),
    runStage("storybook-coverage", ["bun", "scripts/runStorybookTests.ts", "coverage", ...storyArgs], {
      STORYBOOK_SKIP_REPORT: "1",
    }),
  ]);
  const plays = await Bun.file(".tmp/coverage/plays-instrumented.json").json();
  await reportBrowserCoverage(plays);
  console.log(`Coverage suite passed in ${((performance.now() - startedAll) / 1000).toFixed(2)}s`);
});
