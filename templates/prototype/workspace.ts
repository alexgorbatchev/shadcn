import { mkdirSync, writeFileSync } from "node:fs";
import { rm } from "node:fs/promises";
import { resolve } from "node:path";
import { parseArgs } from "node:util";
import page from "./index.html";
import tailwind from "bun-plugin-tailwind";
import { buildPrototypeCatalog } from "./buildPrototypeCatalog";
import { prototypeBuildPlugin } from "./prototypePlugin";

const {
  positionals: [action],
  values,
} = parseArgs({
  args: Bun.argv.slice(2),
  allowPositionals: true,
  options: { port: { type: "string" } },
});

if (action === "build") {
  await rm("dist", { force: true, recursive: true });
  await Bun.build({
    entrypoints: ["./index.html"],
    outdir: "dist",
    target: "browser",
    minify: true,
    plugins: [tailwind, prototypeBuildPlugin],
  });
} else if (action === "start") {
  const catalog = resolve(import.meta.dirname, "src/prototypeCatalog.ts");
  const generated = resolve(import.meta.dirname, ".cache/prototypeCatalog.ts");
  mkdirSync(resolve(import.meta.dirname, ".cache"), { recursive: true });
  let lastCatalog = "";
  const refreshCatalog = () => {
    const next = buildPrototypeCatalog(catalog, "../src/prototypes");
    if (next === lastCatalog) return;
    writeFileSync(generated, next);
    lastCatalog = next;
  };
  refreshCatalog();
  // Bun watches imported files. Scan the small recipe directory to discover paths it has not imported yet.
  setInterval(refreshCatalog, 500).unref();
  const server = Bun.serve({
    hostname: "127.0.0.1",
    port: Number(values.port ?? "5173"),
    development: { hmr: true, console: false },
    routes: { "/": page },
  });
  console.log(`Prototype workbench ready at ${server.url}`);
}
