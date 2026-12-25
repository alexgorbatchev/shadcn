import { defineConfig } from "@playwright/test";
import { resolve } from "node:path";

const prebuiltUrl = process.env.STORYBOOK_TEST_URL;
if (!prebuiltUrl && !process.env.STORYBOOK_TEST_PORT) {
  const reservation = Bun.serve({ hostname: "127.0.0.1", port: 0, fetch: () => new Response() });
  process.env.STORYBOOK_TEST_PORT = String(reservation.port);
  reservation.stop(true);
}
const port = process.env.STORYBOOK_TEST_PORT;
const suite = process.env.STORYBOOK_SUITE ?? "stories";
const url = prebuiltUrl ?? `http://127.0.0.1:${port}`;
export default defineConfig({
  testDir: import.meta.dirname,
  testMatch: "*.pw.ts",
  workers: suite === "visual" ? 4 : 1,
  fullyParallel: suite === "visual",
  retries: 0,
  // One test runs a whole suite, which takes about ten minutes, or over thirty on an overloaded machine. Each story has
  // its own limit in stories.pw.ts.
  timeout: 7_200_000,
  reporter: "list",
  outputDir: "../.tmp/storybook-results",
  snapshotPathTemplate: "{testDir}/../{arg}{ext}",
  use: { baseURL: url },
  ...(prebuiltUrl
    ? {}
    : {
        webServer: {
          cwd: resolve(import.meta.dirname, ".."),
          // Storybook needs its native Node HTTP streams during long-running tests.
          command: `node ./node_modules/.bin/storybook dev --ci --host 127.0.0.1 --port ${port} --exact-port`,
          env: process.env.NO_COLOR ? { FORCE_COLOR: "0" } : {},
          url: `${url}/index.json`,
          reuseExistingServer: false,
          timeout: 120_000,
          gracefulShutdown: { signal: "SIGTERM", timeout: 10_000 },
        },
      }),
});
