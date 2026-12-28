import { mkdir, rm } from "node:fs/promises";
import { basename } from "node:path";
import ts from "typescript";
import manifest from "../package.json";
import config from "../tsconfig.json";
import { buildLlmDocs } from "./buildLlmDocs";
import { writeTailwindSources } from "./writeTailwindSources";

const PATCHED_PEERS = ["@shadcn/react", "input-otp", "@headless-tree/core", "@headless-tree/react"];

// The lint plugin runs in a linter, not in an application, so it is built on its own.
const { "./oxlint": lintPlugin, ...applicationExports } = manifest.exports;

const entrypoints = await Promise.all(
  Object.values(applicationExports)
    .filter((entry) => typeof entry !== "string")
    .map(async (entry) => {
      const sourcePath = entry.import.replace("./dist/", "src/").replace(/\.js$/, ".ts");
      return (await Bun.file(sourcePath).exists()) ? sourcePath : sourcePath.replace(/\.ts$/, ".tsx");
    }),
);

await rm("dist", { recursive: true, force: true });
await mkdir("dist", { recursive: true });
// Start native Bun builds in parallel with the synchronous TypeScript 6 declaration emit.
const libraryBuildPromise = Bun.build({
  entrypoints,
  root: "src",
  outdir: "dist",
  splitting: true,
  target: "browser",
  format: "esm",
  jsx: { development: false },
  // The consuming application decides whether library diagnostics run.
  define: { "process.env.NODE_ENV": "process.env.NODE_ENV" },
  packages: "bundle",
  // Consumers install every peer themselves; anything else is bundled. Patched peers stay bundled so consumers run the
  // fixes, while their installed copies supply the types the declarations reference.
  external: Object.keys(manifest.peerDependencies).filter((name) => !PATCHED_PEERS.includes(name)),
  minify: false,
});
const prototypeBuildPromise = Bun.build({
  entrypoints: ["cli/main.ts"],
  outdir: "dist",
  naming: "prototype.js",
  target: "bun",
  format: "esm",
  packages: "bundle",
});
const lintBuildPromise = Bun.build({
  entrypoints: ["lint/index.ts"],
  outdir: "dist",
  naming: basename(lintPlugin.import),
  target: "node",
  format: "esm",
  packages: "bundle",
});
const parsed = ts.parseJsonConfigFileContent({ ...config, include: ["src"] }, ts.sys, process.cwd(), {
  module: ts.ModuleKind.NodeNext,
  moduleResolution: ts.ModuleResolutionKind.NodeNext,
  noEmit: false,
  noEmitOnError: true,
  declaration: true,
  emitDeclarationOnly: true,
  allowImportingTsExtensions: false,
  outDir: "dist",
  rootDir: "src",
});
const program = ts.createProgram(
  [...entrypoints, ...parsed.fileNames.filter((fileName) => fileName.endsWith(".d.ts"))],
  parsed.options,
);
const diagnostics = [...parsed.errors, ...ts.getPreEmitDiagnostics(program), ...program.emit().diagnostics];
if (diagnostics.length > 0) {
  throw new Error(
    ts.formatDiagnosticsWithColorAndContext(diagnostics, {
      getCurrentDirectory: ts.sys.getCurrentDirectory,
      getCanonicalFileName: (name) => name,
      getNewLine: () => ts.sys.newLine,
    }),
  );
}
const [result, prototypeBuild, lintBuild] = await Promise.all([
  libraryBuildPromise,
  prototypeBuildPromise,
  lintBuildPromise,
]);
if (!result.success) {
  throw new AggregateError(result.logs, "Library build failed");
}
if (!prototypeBuild.success) throw new AggregateError(prototypeBuild.logs, "Prototype CLI build failed");
if (!lintBuild.success) throw new AggregateError(lintBuild.logs, "Lint plugin build failed");
const [, sourceCount] = await Promise.all([
  Promise.all([
    // Oxlint's own plugin types would make it a dependency of every consumer that type-checks this package.
    Bun.write(
      lintPlugin.types,
      "declare const plugin: { meta: { name: string }; rules: Record<string, object> };\nexport default plugin;\n",
    ),
    Bun.write("dist/theme.css", Bun.file("src/theme.css")),
    Bun.write("dist/typeset.css", Bun.file("src/typeset.css")),
    Bun.write("dist/fonts.css", Bun.file("src/fonts.css")),
    Bun.write("dist/assistant-ui.css", Bun.file("src/components/assistant-ui/assistant-ui.css")),
    Bun.write("dist/generative-ui.css", Bun.file("src/components/assistant-ui/generative-ui.css")),
    Bun.write("dist/assistant-ui/markdown.css", Bun.file("src/components/assistant-ui/markdown.css")),
    Bun.write("dist/assistant-ui/geo-map.css", Bun.file("src/components/assistant-ui/geo-map.css")),
    Bun.write("dist/event-calendar.css", Bun.file("src/components/event-calendar/event-calendar.css")),
  ]),
  writeTailwindSources(
    "dist",
    Object.fromEntries(
      Object.entries(applicationExports).flatMap(([path, entry]) =>
        typeof entry === "string" || path === "./testing"
          ? []
          : [[path === "." ? "core" : path.replace("./", ""), entry.import.replace("./dist/", "")]],
      ),
    ),
  ),
]);
if (process.env.SHADCN_SKIP_LLM_DOCS !== "1") {
  await buildLlmDocs(process.cwd());
}
console.log(
  `Built ${result.outputs.length} JavaScript asset(s), exported theme/font stylesheets and ${sourceCount} Tailwind source list(s), and LLM documentation.`,
);
