import { resolve } from "node:path";
import { storybookAssetImports } from "./plugins/storybookAssetImports.ts";
import { storybookBundleBudget } from "./plugins/storybookBundleBudget.ts";
import { storybookCoverage } from "./plugins/storybookCoverage.ts";

const root = resolve(import.meta.dirname, "..");

export function configureStorybookBuild(config: Bun.BuildConfig, suite?: string): Bun.BuildConfig {
  const plugins = [storybookAssetImports(), ...(config.plugins ?? [])];
  if (suite === "coverage") plugins.push(storybookCoverage(root));
  if (!suite && config.minify) plugins.push(storybookBundleBudget());
  return {
    ...config,
    tsconfig: resolve(root, "tsconfig.json"),
    plugins,
    ...(suite
      ? {
          minify: false,
          sourcemap: suite === "coverage" ? "linked" : "none",
          define: { ...config.define, "process.env.NODE_ENV": '"development"' },
        }
      : {}),
  };
}
