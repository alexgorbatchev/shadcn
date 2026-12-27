import { createTestDirectory } from "../../scripts/createTestDirectory";
import { expect, test } from "bun:test";
import { createRsbuild } from "@rsbuild/core";
import { createCoverageMap } from "@vitest/istanbul-lib-coverage";
import { mkdir, rm } from "node:fs/promises";
import { pathToFileURL } from "node:url";
import { createStorybookRsbuildConfig } from "../createStorybookRsbuildConfig.ts";
import { alignBrowserCoverage } from "../reportBrowserCoverage.ts";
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

test("Node-loaded Storybook configuration builds package source aliases", async () => {
  const root = await createTestDirectory("storybook-alias");
  await mkdir(root, { recursive: true });
  try {
    await Bun.write(`${root}/main.ts`, 'import { cn } from "@/utils/cn"; console.log(cn("p-2", "p-3"));\n');
    const source = `
      import { createRsbuild } from "@rsbuild/core";
      import { importModule } from "storybook/internal/common";
      const config = await importModule(${JSON.stringify(pathToFileURL(`${process.cwd()}/.storybook/main.ts`).href)});
      const rsbuildConfig = await config.rsbuildFinal({
        root: ${JSON.stringify(root)},
        logLevel: "silent",
        source: { entry: { index: ${JSON.stringify(`${root}/main.ts`)} } },
        output: { target: "node", distPath: { root: ${JSON.stringify(`${root}/dist`)} }, filenameHash: false },
      }, { configType: "PRODUCTION" });
      const rsbuild = await createRsbuild({ cwd: ${JSON.stringify(root)}, rsbuildConfig });
      await rsbuild.build();
    `;
    await runConsumerCommand(["node", "--throw-deprecation", "--input-type=module", "--eval", source], process.cwd());
    const output = await runConsumerCommand(["node", `${root}/dist/index.js`], root);
    expect(output.trim()).toBe("p-3");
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
    const rsbuildConfig = createStorybookRsbuildConfig(
      {
        root,
        logLevel: "silent",
        source: { entry: { index: `${root}/main.ts` } },
        output: { distPath: { root: `${root}/dist` } },
      },
      { configType: "PRODUCTION", rootDirectory: root },
    );
    const rsbuild = await createRsbuild({ cwd: root, rsbuildConfig });
    await expect(rsbuild.build()).rejects.toThrow(/exceeds the Storybook JavaScript budget/);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
}, 30_000);

test("development, test, and coverage suites configure isolation, watch ignores, and instrumentation", () => {
  const preview = createStorybookRsbuildConfig({}, { configType: "DEVELOPMENT", port: 6006, rootDirectory: "/repo" });
  expect(preview.dev?.assetPrefix).toBe("/__storybook/6006/");
  expect(preview.dev?.hmr).toBe(false);
  expect(preview.server?.headers).toEqual({ "Cache-Control": "no-store" });
  expect(preview.tools?.rspack).toMatchObject({
    watchOptions: {
      ignored: expect.arrayContaining(["/repo/.cache/**", "/repo/.workspaces/**", "/repo/dist/**"]),
    },
  });

  const staticSuite = createStorybookRsbuildConfig(
    {},
    { configType: "PRODUCTION", rootDirectory: "/repo", testSuite: "coverage" },
  );
  expect(staticSuite.server?.headers).toBeUndefined();
  expect(staticSuite.output?.minify).toBe(false);
  expect(staticSuite.output?.sourceMap).toEqual({ js: "source-map" });
  expect(staticSuite.source?.define).toMatchObject({ "process.env.NODE_ENV": '"development"' });
  expect(staticSuite.tools?.rspack).toMatchObject({
    module: {
      rules: [expect.objectContaining({ enforce: "post", include: ["/repo/src"] })],
    },
  });
});

test("alignBrowserCoverage merges matching SWC and Oxc function and branch entries without double-counting", () => {
  const file = "/repo/src/components/Example.tsx";
  const decl = { start: { line: 10, column: 9 }, end: { line: 10, column: 16 } };
  const coverage = createCoverageMap({
    [file]: {
      path: file,
      statementMap: { "0": { start: { line: 1, column: 0 }, end: { line: 1, column: 10 } } },
      s: { "0": 1 },
      fnMap: {
        "0": {
          name: "Example",
          decl,
          loc: { start: { line: 10, column: 34 }, end: { line: 20, column: 1 } },
          line: 10,
        },
      },
      f: { "0": 0 },
      branchMap: {
        "0": {
          type: "if",
          line: 12,
          loc: { start: { line: 12, column: 2 }, end: { line: 14, column: 3 } },
          locations: [
            { start: { line: 12, column: 2 }, end: { line: 14, column: 3 } },
            { start: { line: 12, column: 2 }, end: { line: 14, column: 3 } },
          ],
        },
      },
      b: { "0": [1, 0] },
    },
  });
  const browser = createCoverageMap({
    [file]: {
      path: file,
      statementMap: { "0": { start: { line: 1, column: 0 }, end: { line: 1, column: 10 } } },
      s: { "0": 2 },
      fnMap: {
        "0": {
          name: "Example",
          decl,
          loc: { start: { line: 10, column: 18 }, end: { line: 20, column: 1 } },
          line: 10,
        },
      },
      f: { "0": 4 },
      branchMap: {
        "0": {
          type: "if",
          line: 12,
          loc: { start: { line: 12, column: 2 }, end: { line: 14, column: 1 } },
          locations: [
            { start: { line: 12, column: 2 }, end: { line: 14, column: 1 } },
            { start: { line: 12, column: 2 }, end: { line: 14, column: 1 } },
          ],
        },
      },
      b: { "0": [0, 3] },
    },
  });
  alignBrowserCoverage(coverage, browser);
  coverage.merge(browser);
  const summary = coverage.getCoverageSummary().data;
  expect(summary.functions.total).toBe(1);
  expect(summary.functions.pct).toBe(100);
  expect(summary.branches.total).toBe(2);
  expect(summary.branches.pct).toBe(100);
});
