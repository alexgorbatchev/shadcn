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
const rules = {
  "shadcn/icon-text": "error",
  "shadcn/no-hand-styling": "error",
  "shadcn/prefer-library-component": "error",
  "shadcn/possible-component-reimplementation": "warn",
};
const oxlintConfig = { jsPlugins: [{ name: "shadcn", specifier: "@alexgorbatchev/shadcn/oxlint" }], rules };
const bunConfig = `[lint]
plugins = ["@alexgorbatchev/shadcn/oxlint"]
[lint.rules]
${Object.entries(rules)
  .map(([name, severity]) => `"${name}" = "${severity}"`)
  .join("\n")}
`;
// The scratch directory is git-ignored, which both linters would skip. `bun lint` would also load a file named
// `.oxlintrc.json`, and the plugin twice.
const LINTERS = {
  "bun lint": [process.execPath, "lint", "--no-script", "--no-ignore", "--format", "json"],
  oxlint: [
    "node",
    resolve("node_modules/oxlint/bin/oxlint"),
    "--config",
    "oxlint.json",
    "--no-ignore",
    "--format",
    "json",
  ],
};
const icon = 'import { CheckIcon } from "lucide-react";\n';

beforeAll(async () => {
  const archive = new Bun.Archive(await Bun.file(await copyPackedArchive(consumerRoot)).bytes());
  const files = await archive.files();
  await Promise.all([
    ...[...files].map(([path, file]) =>
      Bun.write(`${consumerRoot}/node_modules/@alexgorbatchev/shadcn/${path.replace(/^package\//, "")}`, file),
    ),
    Bun.write(`${consumerRoot}/oxlint.json`, JSON.stringify(oxlintConfig)),
    Bun.write(`${consumerRoot}/bunfig.toml`, bunConfig),
    Bun.write(
      `${consumerRoot}/manual.tsx`,
      `${icon}export const Row = () => <p className="flex items-center"><CheckIcon />Saved</p>;\n`,
    ),
    Bun.write(
      `${consumerRoot}/styled.tsx`,
      `export const Bar = () => <header className="flex border-b">Saved</header>;\n`,
    ),
    Bun.write(`${consumerRoot}/native.tsx`, 'export const Save = () => <button type="submit">Save</button>;\n'),
    Bun.write(
      `${consumerRoot}/composite.tsx`,
      'export const Modal = ({close}) => <div role="dialog" aria-modal="true" onKeyDown={event => event.key === "Escape" && close()} />;\n',
    ),
    Bun.write(
      `${consumerRoot}/slot.tsx`,
      'import { Item as Row } from "@alexgorbatchev/shadcn";\nexport const Action = () => <Row render={<button />} />;\n',
    ),
    Bun.write(
      `${consumerRoot}/owned.tsx`,
      `${icon}import { IconText } from "@alexgorbatchev/shadcn";\nexport const Row = () => <IconText startEnhancer={<CheckIcon />}>Saved</IconText>;\n`,
    ),
  ]);
}, 30_000);
afterAll(() => rm(consumerRoot, { recursive: true, force: true }));

function lint(command: string[], file: string): string[] {
  const { stdout } = Bun.spawnSync([...command, file], { cwd: consumerRoot });
  const report: ILintReport = JSON.parse(stdout.toString());
  expect(report.number_of_files).toBe(1);
  return report.diagnostics.map(({ code }) => code);
}

test.each(Object.entries(LINTERS))(
  "the packed lint plugin runs in %s without other packages",
  (_name, command) => {
    expect(lint(command, "manual.tsx")).toEqual(["shadcn(icon-text)"]);
    expect(lint(command, "styled.tsx")).toEqual(["shadcn(no-hand-styling)"]);
    expect(lint(command, "native.tsx")).toEqual(["shadcn(prefer-library-component)"]);
    expect(lint(command, "composite.tsx")).toEqual(["shadcn(possible-component-reimplementation)"]);
    expect(lint(command, "slot.tsx")).toEqual([]);
    expect(lint(command, "owned.tsx")).toEqual([]);
  },
  30_000,
);
