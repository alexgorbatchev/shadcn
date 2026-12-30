import { createTestDirectory } from "../../scripts/createTestDirectory";
import { expect, test } from "bun:test";
import { mkdir, rm } from "node:fs/promises";
import { pathToFileURL } from "node:url";
import { configureStorybookBuild } from "../configureStorybookBuild.ts";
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

test("Node loads the framework config and Bun builds package source aliases", async () => {
  const root = await createTestDirectory("storybook-alias");
  try {
    await Bun.write(`${root}/main.ts`, 'import { cn } from "@/utils/cn"; console.log(cn("p-2", "p-3"));\n');
    const url = pathToFileURL(`${process.cwd()}/.storybook/main.ts`).href;
    const source = `
      import { importModule } from "storybook/internal/common";
      const config = await importModule(${JSON.stringify(url)});
      console.log(typeof config.bunFinal);
    `;
    const loaded = await runConsumerCommand(
      ["node", "--throw-deprecation", "--input-type=module", "--eval", source],
      process.cwd(),
    );
    expect(loaded.trim()).toBe("function");
    await Bun.build(
      configureStorybookBuild({
        entrypoints: [`${root}/main.ts`],
        outdir: `${root}/dist`,
        target: "node",
      }),
    );
    const output = await runConsumerCommand(["node", `${root}/dist/main.js`], root);
    expect(output.trim()).toBe("p-3");
  } finally {
    await rm(root, { recursive: true, force: true });
  }
}, 30_000);

test("the production build rejects oversized transferred JavaScript", async () => {
  const root = await createTestDirectory("storybook-budget");
  try {
    const payload = Array.from({ length: 12 }, () =>
      Buffer.from(crypto.getRandomValues(new Uint8Array(65_536))).toString("hex"),
    ).join("");
    await Bun.write(`${root}/main.ts`, `export const payload = ${JSON.stringify(payload)};\n`);
    const build = Bun.build(configureStorybookBuild({ entrypoints: [`${root}/main.ts`], minify: true }));
    await expect(build).rejects.toThrow(/exceeds the Storybook JavaScript budget/);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
}, 30_000);

test("the coverage build preserves source maps and instruments source", () => {
  const config = configureStorybookBuild({ entrypoints: [], minify: true }, "coverage");
  expect(config.minify).toBe(false);
  expect(config.sourcemap).toBe("linked");
  expect(config.define).toMatchObject({ "process.env.NODE_ENV": '"development"' });
  expect(config.plugins?.map(({ name }) => name)).toContain("storybook:coverage");
});
