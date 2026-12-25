import { dirname, posix, relative } from "node:path";

const RELATIVE_IMPORT = /(?:\bfrom|\bimport)\s*\(?\s*["'](\.{1,2}\/[^"']+\.js)["']/g;

async function moduleClosure(
  directory: string,
  entry: string,
  importsCache: Map<string, Promise<string[]>>,
): Promise<string[]> {
  const seen = new Set<string>();
  const pending = [entry];
  while (pending.length > 0) {
    const file = pending.pop();
    if (file === undefined || seen.has(file)) continue;
    seen.add(file);
    let cached = importsCache.get(file);
    if (!cached) {
      cached = Bun.file(`${directory}/${file}`)
        .text()
        .then((code) => {
          const targets: string[] = [];
          for (const [, specifier] of code.matchAll(RELATIVE_IMPORT)) {
            if (specifier) targets.push(posix.join(posix.dirname(file), specifier));
          }
          return targets;
        });
      importsCache.set(file, cached);
    }
    for (const target of await cached) pending.push(target);
  }
  return [...seen].sort();
}

/**
 * Writes `sources/<entry>.css` for each built entry: one `@source` line for every module the entry loads. Class names
 * live in chunks shared between entries, so a consumer cannot select them by directory; importing the stylesheets of the
 * entries it uses generates only their utilities. `entries` maps a stylesheet name to its built module.
 */
export async function writeTailwindSources(
  directory: string,
  entries: Readonly<Record<string, string>>,
): Promise<number> {
  const names = Object.entries(entries);
  const importsCache = new Map<string, Promise<string[]>>();
  await Promise.all(
    names.map(async ([name, entry]) => {
      const target = `sources/${name}.css`;
      const modules = await moduleClosure(directory, entry, importsCache);
      const lines = modules.map((file) => `@source ${JSON.stringify(relative(dirname(target), file))};\n`);
      await Bun.write(`${directory}/${target}`, lines.join(""));
    }),
  );
  return names.length;
}
