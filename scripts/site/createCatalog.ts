import type { StoryIndex } from "storybook/internal/types";
import ts from "typescript";
import type { StoryExample, StoryReference } from "../llm-docs/types";
import type { ICatalogEntry, IReference } from "./types";

interface ICatalogSources {
  packageName: string;
  references: StoryReference[];
  index: StoryIndex;
  peers: Map<string, string>;
}

function slug(name: string): string {
  return name
    .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
    .replace(/([A-Z])([A-Z][a-z])/g, "$1-$2")
    .toLowerCase();
}

// Include all optional entries used by the copyable examples, even when the trigger,
// popup and root are distributed separately. Storybook imports are internal to the showcase.
function exampleEntries(packageName: string, primary: string, examples: StoryExample[]): Set<string> {
  const entries = new Set([primary.slice(packageName.length + 1) || "core"]);
  const prefix = packageName + "/";
  for (const example of examples) {
    if (example.kind !== "component") continue;
    for (const { fileName } of ts.preProcessFile(example.code).importedFiles) {
      if (fileName.startsWith(prefix)) entries.add(fileName.slice(prefix.length));
    }
  }
  return entries;
}

export function createCatalog({ packageName, references, index, peers }: ICatalogSources): IReference[] {
  const paths = new Set<string>();
  const stories = Map.groupBy(Object.values(index.entries), (entry) => entry.importPath);
  const pages = references.map((reference): IReference => {
    const { name, category, component, sourcePath, sourceUrl, parts } = reference;
    if (!sourceUrl) throw new Error(`Missing source URL for ${sourcePath}`);
    const path = `components/${category}/${slug(name)}/`;
    if (paths.has(path) || !/^components\/[a-z0-9/-]+\/$/.test(path))
      throw new Error(`Invalid or duplicate component path: ${path}`);
    paths.add(path);
    const entries = stories.get(`./${sourcePath}`) ?? [];
    const docs = entries.find((entry) => entry.type === "docs");
    const examples = entries.flatMap((entry) => {
      if (entry.type !== "story") return [];
      const example = entry.exportName && reference.examples[entry.exportName];
      if (!example) throw new Error(`Missing reference for ${entry.id}`);
      const slug = entry.id.split("--")[1];
      if (!slug) throw new Error(`Missing example slug for ${entry.id}`);
      return [{ name: entry.name, id: entry.id, slug, ...example }];
    });
    if (!docs || !examples.length) throw new Error(`Incomplete Storybook build for ${sourcePath}`);
    const features = component ? exampleEntries(packageName, component.path, examples) : new Set<string>();
    const commands = new Set<string>();
    const styles: string[] = [];
    for (const feature of features) {
      styles.push(`@import "${packageName}/sources/${feature}.css";`);
      const command = peers.get(feature);
      if (command) commands.add(command);
    }
    const install = [...commands].join("\n") || undefined;
    if ([...features].some((feature) => feature.startsWith("assistant-ui/"))) {
      styles.push(`@import "${packageName}/assistant-ui.css";`);
      if (install?.includes("@assistant-ui/react-markdown@"))
        styles.push(`@import "${packageName}/assistant-ui/markdown.css";`);
      if (install?.includes("leaflet@")) styles.push(`@import "${packageName}/assistant-ui/geo-map.css";`);
    }
    if (features.has("event-calendar")) styles.push(`@import "${packageName}/event-calendar.css";`);
    if (features.has("image-crop")) styles.push('@import "react-image-crop/dist/ReactCrop.css";');
    const entry: ICatalogEntry = {
      name,
      category,
      exports: component ? [component.name, ...parts] : [],
      path,
      markdown: `llms/${reference.path}`,
      json: `${path}reference.json`,
      storybook: `storybook/?path=/docs/${docs.id}`,
      exampleCount: examples.length,
      import: component ? `import { ${component.name} } from "${component.path}";` : undefined,
      install,
      stylesheet: component ? styles.join("\n") : undefined,
    };
    return {
      kind: "reference",
      entry,
      source: sourceUrl,
      description: reference.description.split(/(?<=\.)\s/)[0],
      examples,
      props: reference.props,
    };
  });
  // Keep the general-purpose controls ahead of the two larger Assistant UI catalogs.
  return pages.sort(
    (a, b) =>
      Number(a.entry.category.startsWith("assistant-ui/")) - Number(b.entry.category.startsWith("assistant-ui/")),
  );
}
