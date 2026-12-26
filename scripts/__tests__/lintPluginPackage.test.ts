import { createTestDirectory } from "../createTestDirectory";
import { afterAll, beforeAll, expect, test } from "bun:test";
import { rm } from "node:fs/promises";
import { resolve } from "node:path";
import { copyPackedArchive } from "./helpers";

interface ILintReport {
  diagnostics: { code: string }[];
  number_of_files: number;
}

const consumerRoot = await createTestDirectory("lint-consumer");
const config = {
  jsPlugins: [{ name: "shadcn", specifier: "@alexgorbatchev/shadcn/oxlint" }],
  rules: { "shadcn/icon-text": "error" },
};
const icon = 'import { CheckIcon } from "lucide-react";\n';

beforeAll(async () => {
  const archive = new Bun.Archive(await Bun.file(await copyPackedArchive(consumerRoot)).bytes());
  const files = await archive.files();
  await Promise.all([
    ...[...files].map(([path, file]) =>
      Bun.write(`${consumerRoot}/node_modules/@alexgorbatchev/shadcn/${path.replace(/^package\//, "")}`, file),
    ),
    Bun.write(`${consumerRoot}/.oxlintrc.json`, JSON.stringify(config)),
    Bun.write(
      `${consumerRoot}/manual.tsx`,
      `${icon}export const Row = () => <p className="flex items-center"><CheckIcon />Saved</p>;\n`,
    ),
    Bun.write(
      `${consumerRoot}/owned.tsx`,
      `${icon}import { IconText } from "@alexgorbatchev/shadcn";\nexport const Row = () => <IconText startEnhancer={<CheckIcon />}>Saved</IconText>;\n`,
    ),
  ]);
}, 30_000);
afterAll(() => rm(consumerRoot, { recursive: true, force: true }));

function lint(file: string): string[] {
  // The scratch directory is git-ignored, which oxlint would skip.
  const oxlint = resolve("node_modules/oxlint/bin/oxlint");
  const { stdout } = Bun.spawnSync(["node", oxlint, "--no-ignore", "--format", "json", file], { cwd: consumerRoot });
  const report: ILintReport = JSON.parse(stdout.toString());
  expect(report.number_of_files).toBe(1);
  return report.diagnostics.map(({ code }) => code);
}

test("the packed lint plugin rejects a hand-made icon row and accepts IconText without other packages", () => {
  expect(lint("manual.tsx")).toEqual(["shadcn(icon-text)"]);
  expect(lint("owned.tsx")).toEqual([]);
}, 30_000);
