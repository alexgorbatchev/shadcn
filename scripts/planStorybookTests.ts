import { parseArgs } from "node:util";

export function planStorybookTests(args: string[]) {
  const { values, positionals } = parseArgs({
    args,
    options: {
      testNamePattern: { type: "string", short: "t" },
      update: { type: "boolean", short: "u" },
    },
    strict: true,
    allowPositionals: true,
  });
  if (values.testNamePattern) new RegExp(values.testNamePattern);
  return { files: positionals, namePattern: values.testNamePattern, update: values.update ?? false };
}

export function selectStoryFiles(
  entries: { id: string; importPath: string; type: string }[],
  filters: string[],
): string[] {
  // Vitest file filters are alternatives, rather than an intersection.
  const matches = entries.filter(
    (entry) =>
      entry.type === "story" && (!filters.length || filters.some((filter) => entry.importPath.includes(filter))),
  );
  if (!matches.length) throw new Error(`No Storybook stories match ${filters.join(", ") || "the catalog"}`);
  return matches.map((entry) => entry.id);
}
