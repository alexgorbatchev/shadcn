import { dirname, join } from "node:path";

export function buildPrototypeCatalog(path: string, importRoot = "./prototypes"): string {
  const prototypeRoot = join(dirname(path), "prototypes");
  const entries = Array.from(new Bun.Glob("*/prototype.ts").scanSync({ cwd: prototypeRoot })).sort();
  const imports = entries.map(
    (entry, index) => `import recipe${index} from ${JSON.stringify(importRoot + "/" + entry)};`,
  );
  const prototypes = entries.map((entry, index) => {
    const id = JSON.stringify(entry.split("/")[0]);
    return `{ ...recipe${index}, id: ${id} }`;
  });
  return [...imports, `export const prototypes = [${prototypes.join(", ")}];`].join("\n");
}
