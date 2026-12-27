import { cp, rm } from "node:fs/promises";
import { resolve } from "node:path";
import { LayersIcon } from "lucide-react";
import { renderToStaticMarkup, renderToString } from "react-dom/server";
import { createRsbuild } from "@rsbuild/core";
import { pluginReact } from "@rsbuild/plugin-react";
import tailwindcss from "@tailwindcss/postcss";
import manifest from "../../package.json";
import { THEME_PRESETS } from "../../src/theme/constants";
import { PRESET_STORAGE_KEY, THEME_STORAGE_KEY } from "./constants";
import { createCatalog } from "./createCatalog";
import { featureSetup } from "./featureSetup";
import { Site } from "./components/Site";
import * as home from "./components/Home";
import type { ICatalog, IComponentReference, ISite, Page } from "./types";

const project = resolve(import.meta.dirname, "../..");
const output = resolve(project, ".tmp/site");
const storybook = resolve(project, "storybook-static");
const repository = manifest.repository.url.replace(/^git\+/, "").replace(/\.git$/, "");
const readme = await Bun.file(resolve(project, "README.md")).text();
const install = readme.split("\n").find((line) => line.startsWith(`bun add ${manifest.name} `));
const fonts = readme.match(/`(bun add @fontsource-variable\/jetbrains-mono@[^`]+)`/)?.[1];
if (!install || !fonts) throw new Error("Missing installation commands in README");
const references = createCatalog({
  packageName: manifest.name,
  peers: await featureSetup(readme),
  references: await Bun.file(resolve(project, ".cache/story-references.json")).json(),
  index: await Bun.file(resolve(storybook, "index.json")).json(),
});
const catalog: ICatalog = {
  name: manifest.name,
  version: manifest.version,
  components: references.map(({ entry }) => entry),
};
const site: ISite = {
  name: catalog.name,
  version: catalog.version,
  repository,
  components: catalog.components.map(({ name, category, path, exports }) => ({ name, category, path, exports })),
};

// The client needs only names and routes for search. Story code stays on the page that uses it.
const rsbuild = await createRsbuild({
  cwd: import.meta.dirname,
  rsbuildConfig: {
    plugins: [pluginReact()],
    source: {
      entry: { main: resolve(import.meta.dirname, "main.tsx") },
      define: { __SITE__: JSON.stringify(site) },
    },
    output: {
      assetPrefix: "auto",
      distPath: { root: output },
      cleanDistPath: true,
      manifest: true,
    },
    html: { mountId: "root" },
    splitChunks: {
      cacheGroups: {
        charts: { name: "charts", test: /node_modules[\\/]recharts[\\/]/, chunks: "all" },
      },
    },
    tools: {
      htmlPlugin: false,
      postcss: { postcssOptions: { plugins: [tailwindcss()] } },
      rspack: {
        resolve: {
          extensionAlias: {
            ".js": [".ts", ".tsx", ".js"],
          },
        },
      },
    },
  },
});
await rsbuild.build();
interface IRsbuildManifest {
  entries?: { main?: { initial?: { js?: string[]; css?: string[] } } };
}
const rsbuildManifest: IRsbuildManifest = await Bun.file(resolve(output, "manifest.json")).json();
const clientJs = (rsbuildManifest.entries?.main?.initial?.js ?? []).map((file) => file.replace(/^\.\//, ""));
const clientCss = (rsbuildManifest.entries?.main?.initial?.css ?? []).map((file) => file.replace(/^\.\//, ""));
if (!clientJs.length || !clientCss.length) throw new Error("Documentation assets missing");
// Apply the saved palette before styles load. ThemeProvider takes over at hydration.
const initialPalette = `<script>
try {
  const root = document.documentElement;
  const mode = JSON.parse(localStorage.getItem("${THEME_STORAGE_KEY}"));
  root.dataset.theme = mode === "light" || mode === "dark" ? mode : matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  const preset = JSON.parse(localStorage.getItem("${PRESET_STORAGE_KEY}"));
  if (${JSON.stringify(THEME_PRESETS.map(({ value }) => value))}.includes(preset)) root.dataset.themePreset = preset;
} catch { /* With storage blocked, the stylesheet follows the system. */ }
</script>`;
await rm(resolve(output, "manifest.json"), { force: true });
await Promise.all([
  cp(storybook, resolve(output, "storybook"), { recursive: true }),
  cp(resolve(storybook, "llms"), resolve(output, "llms"), { recursive: true }),
  cp(resolve(storybook, "llms.txt"), resolve(output, "llms.txt")),
  cp(resolve(project, "patches/@base-ui%2Freact@1.9.0.patch"), resolve(output, "docs/base-ui-react-1.9.0.patch")),
  // Existing Storybook clients fetch this index directly before opening iframe.html.
  cp(resolve(storybook, "index.json"), resolve(output, "index.json")),
  Bun.write(
    resolve(output, "favicon.svg"),
    renderToStaticMarkup(<LayersIcon strokeWidth={2.5} style={{ colorScheme: "light dark", color: "CanvasText" }} />),
  ),
  Bun.write(resolve(output, "catalog.json"), JSON.stringify(catalog, null, 2)),
  Bun.write(
    resolve(output, "iframe.html"),
    `<!doctype html><html lang="en"><title>Storybook</title>
<script>location.replace("./storybook/iframe.html" + location.search + location.hash)</script>
<a href="./storybook/">Open Storybook</a></html>`,
  ),
]);

async function writePage(path: string, title: string, page: Page): Promise<void> {
  const root = "../".repeat(path.split("/").length - 1) || "./";
  const alternate =
    page.kind === "reference" ? page.entry.markdown : page.kind === "docs" ? "llms/setup.md" : "llms.txt";
  const json = page.kind === "reference" ? page.entry.json : "catalog.json";
  if (page.kind === "reference") {
    const { entry, description, source, props, examples } = page;
    const reference: IComponentReference = {
      package: site.name,
      version: site.version,
      ...entry,
      description,
      source,
      props,
      examples: examples.map(({ name, kind, code, id, slug }) => ({
        name,
        kind,
        code,
        path: `${entry.path}?example=${slug}`,
        storybook: `storybook/?path=/story/${id}`,
      })),
    };
    await Bun.write(resolve(output, json), JSON.stringify(reference, null, 2));
  }
  const body = renderToString(<Site site={site} root={root} page={page} {...home} />);
  const data = JSON.stringify({ page, root }).replaceAll("<", "\\u003c");
  const description =
    page.kind === "reference"
      ? `${page.entry.name} in ${catalog.name}. Explore ${page.examples.length} examples, source and Markdown documentation.`
      : manifest.description;
  await Bun.write(
    resolve(output, path, "index.html"),
    `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
${
  page.kind === "home"
    ? `<script>
const story = new URLSearchParams(location.search).get("path");
if (story?.startsWith("/docs/") || story?.startsWith("/story/")) location.replace("./storybook/" + location.search + location.hash);
</script>`
    : ""
}
<title>${Bun.escapeHTML(title)} · ${Bun.escapeHTML(site.name)}</title>
<meta name="description" content="${Bun.escapeHTML(description)}">
<link rel="canonical" href="${new URL(path, manifest.homepage)}">
<link rel="icon" href="${root}favicon.svg" type="image/svg+xml">
<link rel="alternate" type="text/markdown" href="${root}${alternate}">
<link rel="alternate" type="application/json" href="${root}${json}">
${initialPalette}
${clientCss.map((file) => `<link rel="stylesheet" href="${root}${file}">`).join("\n")}
${clientJs.map((file) => `<script type="module" src="${root}${file}"></script>`).join("\n")}
</head>
<body>
<div id="root">${body}</div>
<script type="application/json" id="page">${data}</script>
</body>
</html>
`,
  );
}

await writePage("", "React components for dense interfaces", { kind: "home" });
await writePage("docs/", "Getting started", { kind: "docs", install, fonts });
await writePage("components/", "Components", { kind: "components" });
await writePage("agents/", "For agents", { kind: "agents" });
for (const page of references) await writePage(page.entry.path, page.entry.name, page);
console.log(`Built documentation for ${references.length} components with Storybook at storybook/.`);
