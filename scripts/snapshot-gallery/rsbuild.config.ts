import { readdirSync } from "node:fs";
import { join, relative, resolve } from "node:path";
import { defineConfig } from "@rsbuild/core";
import { pluginReact } from "@rsbuild/plugin-react";
import tailwindcss from "@tailwindcss/postcss";

const repoRoot = resolve(import.meta.dirname, "../..");

function collectComponentSources(directory: string, results: string[] = []): string[] {
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const full = join(directory, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === "stories" || entry.name === "__tests__") continue;
      collectComponentSources(full, results);
    } else if (entry.name.endsWith(".tsx")) {
      results.push(`../../../${relative(repoRoot, full).replaceAll("\\", "/")}`);
    }
  }
  return results;
}

export default defineConfig({
  plugins: [pluginReact()],
  source: {
    entry: { index: resolve(import.meta.dirname, "main.tsx") },
    define: {
      __SNAPSHOT_SOURCES__: JSON.stringify(collectComponentSources(resolve(repoRoot, "src/components"))),
    },
  },
  html: {
    title: "Snapshot gallery",
    mountId: "root",
  },
  server: {
    host: "127.0.0.1",
    strictPort: true,
    headers: { "Cache-Control": "no-store" },
  },
  output: {
    distPath: {
      root: process.env.SNAPSHOT_GALLERY_OUT_DIR ?? resolve(repoRoot, ".tmp/snapshot-gallery"),
      js: "assets",
      css: "assets",
      image: "assets",
    },
    dataUriLimit: { image: 0 },
    cleanDistPath: true,
  },
  splitChunks: {
    cacheGroups: {
      reactRuntime: {
        name: "react-runtime",
        test: /[\\/]node_modules[\\/](?:react|react-dom|scheduler)(?:[\\/]|$)/,
        chunks: "all",
      },
    },
  },
  tools: {
    postcss: {
      postcssOptions: {
        plugins: [tailwindcss()],
      },
    },
    rspack: {
      resolve: {
        extensionAlias: {
          ".js": [".ts", ".tsx", ".js"],
        },
      },
    },
  },
});
