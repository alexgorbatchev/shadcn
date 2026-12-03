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
try {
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
      env: { STORYBOOK_SUITE: suite, STORYBOOK_TEST_PLAN: JSON.stringify(plan) },
    },
  );
} finally {
  process.removeListener("SIGINT", cancel);
  process.removeListener("SIGTERM", cancel);
}
