import { reportBrowserCoverage } from "../.storybook/reportBrowserCoverage";
import { runTestCommand } from "./runTestCommand";

const storyArgs = process.argv.slice(2);
const controller = new AbortController();
const cancel = () => controller.abort();
process.on("SIGINT", cancel);
process.on("SIGTERM", cancel);

async function runStage(name: string, command: string[], env?: NodeJS.ProcessEnv): Promise<void> {
  const started = performance.now();
  console.log(`[${name}] starting...`);
  try {
    await runTestCommand(command, {
      stdio: "pipe",
      cancelSignal: controller.signal,
      env,
    });
    console.log(`[${name}] finished in ${((performance.now() - started) / 1000).toFixed(2)}s`);
  } catch (error) {
    controller.abort();
    console.error(`[${name}] failed in ${((performance.now() - started) / 1000).toFixed(2)}s`);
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
  await Promise.all([
    runStage("vitest-coverage", [
      "bun",
      "run",
      "vitest",
      "run",
      "--config",
      ".storybook/vitest.coverage.config.ts",
      "--coverage",
    ]),
    runStage("storybook-coverage", ["bun", "scripts/runStorybookTests.ts", "coverage", ...storyArgs], {
      STORYBOOK_SKIP_REPORT: "1",
    }),
  ]);
  const plays = await Bun.file(".tmp/coverage/plays-instrumented.json").json();
  await reportBrowserCoverage(plays);
  console.log(`Coverage suite passed in ${((performance.now() - startedAll) / 1000).toFixed(2)}s`);
} finally {
  process.removeListener("SIGINT", cancel);
  process.removeListener("SIGTERM", cancel);
}
