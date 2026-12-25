import { dirname, isAbsolute, resolve } from "node:path";
import ts from "typescript";
import manifest from "../../package.json";

// Assistant UI has a separate entry for each family. Follow the shipped chunks and declarations
// so an example requiring one family doesn't suggest installing the entire catalog.
async function assistantPeers(): Promise<Map<string, string[]>> {
  const modules = new Map<string, string[]>();
  const scanner = new Bun.Transpiler({ loader: "js" });
  async function imports(file: string): Promise<string[]> {
    const known = modules.get(file);
    if (known) return known;
    const source = await Bun.file(file).text();
    const declaration = file.endsWith(".d.ts");
    const specifiers = declaration
      ? ts.preProcessFile(source, true, true).importedFiles.map((item) => item.fileName)
      : scanner.scanImports(source).map((item) => item.path);
    const paths = specifiers.map((path) =>
      path.startsWith(".")
        ? resolve(dirname(file), declaration ? path.replace(/\.js$/, ".d.ts") : path)
        : path
            .split("/")
            .slice(0, path.startsWith("@") ? 2 : 1)
            .join("/"),
    );
    modules.set(file, paths);
    return paths;
  }

  async function peers(entry: { import: string; types: string }): Promise<Set<string>> {
    const files = new Set([resolve(entry.import), resolve(entry.types)]);
    const names = new Set<string>();
    for (const file of files) {
      for (const path of await imports(file)) {
        if (isAbsolute(path)) files.add(path);
        else if (Object.hasOwn(manifest.peerDependencies, path)) names.add(path);
      }
    }
    return names;
  }

  const core = await peers(manifest.exports["."]);
  const families = new Map<string, string[]>();
  for (const [name, entry] of Object.entries(manifest.exports)) {
    if (!name.startsWith("./assistant-ui") || typeof entry === "string") continue;
    const required = await peers(entry);
    families.set(name.slice(2), [...required].filter((peer) => !core.has(peer)).sort());
  }
  return families;
}

export async function featureSetup(readme: string): Promise<Map<string, string>> {
  const commands = new Map<string, string>();
  for (const [, suffix, column] of readme.matchAll(/^\| `\/([^`]+)`\s*\|[^|]+\|([^|]+)\|/gm)) {
    const install = Array.from(column.matchAll(/`(bun add [^`]+)`/g), (match) => match[1]);
    if (install.length) commands.set(suffix, install.join("\n"));
  }
  const versions: Record<string, string> = manifest.peerDependencies;
  for (const [suffix, names] of await assistantPeers()) {
    if (!names.length) continue;
    commands.set(suffix, `bun add ${names.map((name) => `${name}@${versions[name]}`).join(" ")}`);
  }
  return commands;
}
