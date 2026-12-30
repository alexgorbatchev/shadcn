import { resolve } from "node:path";
import { createInstrumenter } from "istanbul-lib-instrument";

export function storybookCoverage(root: string): Bun.BunPlugin {
  const source = resolve(root, "src") + "/";
  const instrumenter = createInstrumenter({
    compact: false,
    esModules: true,
    autoWrap: true,
    parserPlugins: ["typescript", "jsx", "decorators-legacy"],
  });
  return {
    name: "storybook:coverage",
    setup(builder) {
      builder.onLoad({ filter: /\.[tj]sx?$/ }, async ({ path, loader }) => {
        if (!path.startsWith(source) || /\/(stories|__tests__)\/|\/types\.ts$/.test(path)) return;
        const code = await Bun.file(path).text();
        return { contents: instrumenter.instrumentSync(code, path), loader };
      });
    },
  };
}
