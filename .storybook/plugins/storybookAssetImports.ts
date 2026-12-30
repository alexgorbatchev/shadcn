import { dirname, resolve } from "node:path";
import tailwind from "@tailwindcss/postcss";
import postcss from "postcss";

export function storybookAssetImports(): Bun.BunPlugin {
  const css = postcss([tailwind()]);
  return {
    name: "storybook:asset-imports",
    setup(builder) {
      builder.onResolve({ filter: /\?url$/ }, ({ importer, path }) => ({
        path: resolve(dirname(importer), path.slice(0, -4)),
        namespace: "storybook-asset-url",
      }));
      builder.onLoad({ filter: /.*/, namespace: "storybook-asset-url" }, async ({ path }) => ({
        contents: new Uint8Array(await Bun.file(path).arrayBuffer()),
        loader: "file",
      }));
      builder.onResolve({ filter: /\.css\?inline$/ }, ({ importer, path }) => ({
        path: resolve(dirname(importer), path.slice(0, -7)),
        namespace: "storybook-inline-css",
      }));
      builder.onLoad({ filter: /.*/, namespace: "storybook-inline-css" }, async ({ path }) => {
        const result = await css.process(await Bun.file(path).text(), { from: path });
        return { contents: result.css, loader: "text" };
      });
    },
  };
}
