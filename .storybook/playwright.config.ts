import { defineConfig } from "@playwright/test";
import { resolve } from "node:path";

if (!process.env.STORYBOOK_TEST_PORT) {
  const reservation = Bun.serve({ hostname: "127.0.0.1", port: 0, fetch: () => new Response() });
  process.env.STORYBOOK_TEST_PORT = String(reservation.port);
  reservation.stop(true);
}
const port = process.env.STORYBOOK_TEST_PORT;
const url = `http://127.0.0.1:${port}`;
export default defineConfig({
  testDir: import.meta.dirname,
  testMatch: "*.pw.ts",
  workers: 1,
  retries: 0,
  // One test runs a whole suite. Coverage of the full catalog takes about ten minutes on a busy machine; each story has
  // its own limit in stories.pw.ts.
  timeout: 1_800_000,
  reporter: "list",
  outputDir: "../.tmp/storybook-results",
  snapshotPathTemplate: "{testDir}/../{arg}{ext}",
  use: { baseURL: url },
  webServer: {
    cwd: resolve(import.meta.dirname, ".."),
    command: `bun ./node_modules/.bin/storybook dev --ci --no-open --host 127.0.0.1 --port ${port} --exact-port`,
    url: `${url}/index.json`,
    reuseExistingServer: false,
    timeout: 120_000,
    gracefulShutdown: { signal: "SIGTERM", timeout: 10_000 },
  },
});
