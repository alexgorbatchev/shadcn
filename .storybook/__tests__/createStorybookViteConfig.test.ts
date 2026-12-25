import { createTestDirectory } from "../../scripts/createTestDirectory";
import { expect, test } from "bun:test";
import { strict as assert } from "node:assert";
import { once } from "node:events";
import { mkdir, rm } from "node:fs/promises";
import { createServer as createHttpServer } from "node:http";
import { pathToFileURL } from "node:url";
import { chromium } from "playwright";
import { build, createLogger, createServer } from "vite";
import { createStorybookViteConfig } from "../createStorybookViteConfig.ts";
import { runConsumerCommand } from "../../scripts/__tests__/helpers.js";

test.each(["node", process.execPath])(
  "Storybook loads concurrent TypeScript configs without deprecations under %s",
  async (runtime) => {
    const root = await createTestDirectory("storybook-loader");
    await mkdir(root, { recursive: true });
    try {
      await Promise.all([
        Bun.write(`${root}/value.ts`, "export enum Scale { Two = 2 }; export const value: number = Scale.Two * 21;\n"),
        Bun.write(`${root}/main.ts`, 'import { value } from "./value.js"; export default value;\n'),
      ]);
      const source = `
      import { importModule } from "storybook/internal/common";
      const url = ${JSON.stringify(pathToFileURL(`${root}/main.ts`).href)};
      console.log(JSON.stringify(await Promise.all([importModule(url), importModule(url)])));
    `;
      const stdout = await runConsumerCommand(
        [runtime, "--throw-deprecation", "--input-type=module", "--eval", source],
        process.cwd(),
      );
      expect(stdout).toBe("[42,42]\n");
    } finally {
      await rm(root, { recursive: true, force: true });
    }
  },
);

test("the React build handles client directives and forwards unrelated bundler warnings", async () => {
  const root = await createTestDirectory("storybook-directives");
  await mkdir(root, { recursive: true });
  try {
    await Promise.all([
      Bun.write(`${root}/client.ts`, '"use client"; export const client = 2;\n'),
      Bun.write(`${root}/other.ts`, '"use auditing"; export const other = 3;\n'),
      Bun.write(`${root}/main.ts`, 'export { client } from "./client.ts"; export { other } from "./other.ts";\n'),
    ]);
    const warnings: string[] = [];
    await build({
      configFile: false,
      ...createStorybookViteConfig(
        {
          root,
          customLogger: createLogger("silent"),
          build: {
            write: false,
            lib: { entry: `${root}/main.ts`, formats: ["es"] },
            rolldownOptions: {
              onwarn(warning) {
                warnings.push(warning.code ?? "UNKNOWN");
              },
            },
          },
        },
        { configType: "PRODUCTION", rootDirectory: root, allowedHosts: [] },
      ),
    });
    expect(warnings).toEqual(["MODULE_LEVEL_DIRECTIVE"]);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test("Node-loaded Storybook configuration builds package source aliases", async () => {
  const root = await createTestDirectory("storybook-alias");
  await mkdir(root, { recursive: true });
  try {
    await Bun.write(`${root}/main.ts`, 'import { cn } from "@/utils/cn"; export const value = cn("p-2", "p-3");\n');
    const source = `
      import { importModule } from "storybook/internal/common";
      import { build, createLogger, createServer } from "vite";
      const config = await importModule(${JSON.stringify(pathToFileURL(`${process.cwd()}/.storybook/main.ts`).href)});
      const result = await build(await config.viteFinal({
        configFile: false,
        customLogger: createLogger("silent"),
        build: { write: false, lib: { entry: ${JSON.stringify(`${root}/main.ts`)}, formats: ["es"] } },
      }, { configType: "PRODUCTION" }));
      const chunk = [result].flat().flatMap(build => build.output).find(item => item.type === "chunk" && item.isEntry);
      const module = await import("data:text/javascript;base64," + Buffer.from(chunk.code).toString("base64"));
      console.log(module.value);
    `;
    const stdout = await runConsumerCommand(
      ["node", "--throw-deprecation", "--input-type=module", "--eval", source],
      process.cwd(),
    );
    expect(stdout.trim().split("\n").at(-1)).toBe("p-3");
  } finally {
    await rm(root, { recursive: true, force: true });
  }
}, 30_000);

test("the production build rejects oversized transferred JavaScript", async () => {
  const root = await createTestDirectory("storybook-budget");
  await mkdir(root, { recursive: true });
  try {
    const payload = Array.from({ length: 12 }, () =>
      Buffer.from(crypto.getRandomValues(new Uint8Array(65_536))).toString("hex"),
    ).join("");
    await Bun.write(`${root}/main.ts`, `export const payload = ${JSON.stringify(payload)};\n`);
    await expect(
      build({
        configFile: false,
        ...createStorybookViteConfig(
          {
            root,
            customLogger: createLogger("silent"),
            build: { write: false, lib: { entry: `${root}/main.ts`, formats: ["es"] } },
          },
          { configType: "PRODUCTION", rootDirectory: root, allowedHosts: [] },
        ),
      }),
    ).rejects.toMatchObject({
      errors: [expect.objectContaining({ plugin: "storybook:bundle-budget", pluginCode: "STORYBOOK_BUNDLE_BUDGET" })],
    });
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test("the development server watches sources but not generated files or linked worktrees", async () => {
  const root = await createTestDirectory("storybook-watch");
  const generated = [".cache", ".state", ".tmp", ".workspaces", "dist", "storybook-static"];
  await Promise.all(["src", ...generated].map((directory) => Bun.write(`${root}/${directory}/nested/file.ts`, "")));
  let ready: Promise<unknown> | undefined;
  const server = await createServer({
    configFile: false,
    logLevel: "silent",
    ...createStorybookViteConfig(
      {
        root,
        server: { middlewareMode: true },
        optimizeDeps: { noDiscovery: true },
        plugins: [{ name: "watcher-ready", configureServer: ({ watcher }) => void (ready = once(watcher, "ready")) }],
      },
      { rootDirectory: root, allowedHosts: [] },
    ),
  });
  try {
    await ready;
    // On a busy machine the watcher reports that it is ready before it has listed the deepest directory.
    while (!(`${root}/src/nested` in server.watcher.getWatched())) await Bun.sleep(10);
    const watched = Object.keys(server.watcher.getWatched());
    expect(watched.filter((path) => generated.some((directory) => path.startsWith(`${root}/${directory}`)))).toEqual(
      [],
    );
  } finally {
    await server.close();
    await rm(root, { recursive: true, force: true });
  }
});

test("the routed preview opens the Vite socket on the browser's port", async () => {
  const root = await createTestDirectory("storybook-socket");
  await using host = createHttpServer();
  const server = await createServer({
    configFile: false,
    ...createStorybookViteConfig(
      {
        root,
        server: { middlewareMode: true, hmr: { server: host, port: 6006 } },
        optimizeDeps: { noDiscovery: true },
      },
      { configType: "DEVELOPMENT", port: 6006, rootDirectory: root, allowedHosts: ["preview.example.test"] },
    ),
  });
  try {
    await Bun.write(`${root}/iframe.html`, "<html><head></head><body>Preview</body></html>");
    host.on("request", server.middlewares);
    host.listen(0, "127.0.0.1");
    await once(host, "listening");
    const address = host.address();
    assert(address && typeof address !== "string");
    await using browser = await chromium.launch();
    const page = await browser.newPage();
    const socket = Promise.withResolvers<URL>();
    await page.routeWebSocket("**/*", (route) => socket.resolve(new URL(route.url())));
    await page.goto(`http://127.0.0.1:${address.port}/__storybook/6006/iframe.html`);
    const url = await socket.promise;
    expect(url.host).toBe(new URL(page.url()).host);
    expect(url.pathname).toBe("/__storybook/6006/");
  } finally {
    await server.close();
    await rm(root, { recursive: true, force: true });
  }
}, 15_000);

test("test suites use a persistent per-suite cache and unminified development test builds", () => {
  const devSuite = createStorybookViteConfig(
    {},
    { configType: "DEVELOPMENT", port: 41234, rootDirectory: "/repo", allowedHosts: [], testSuite: "visual" },
  );
  expect(devSuite.cacheDir).toBe("/repo/.cache/storybook/tests-visual");
  expect(devSuite.server?.headers).toBeUndefined();

  const staticSuite = createStorybookViteConfig(
    {},
    { configType: "PRODUCTION", rootDirectory: "/repo", allowedHosts: [], testSuite: "coverage" },
  );
  expect(staticSuite.cacheDir).toBe("/repo/.cache/storybook/tests-coverage");
  expect(staticSuite.build?.minify).toBe(false);
  expect(staticSuite.build?.sourcemap).toBe(true);
  expect(staticSuite.define).toMatchObject({ "process.env.NODE_ENV": '"development"' });

  const preview = createStorybookViteConfig(
    {},
    { configType: "DEVELOPMENT", port: 6006, rootDirectory: "/repo", allowedHosts: [] },
  );
  expect(preview.cacheDir).toBe("/repo/.cache/storybook/dev-6006");
  expect(preview.server?.headers).toEqual({ "Cache-Control": "no-store" });
});
