import { resolve } from "node:path";
import { mergeRsbuildConfig, type RsbuildConfig } from "@rsbuild/core";
import { pluginReact } from "@rsbuild/plugin-react";
import tailwindcss from "@tailwindcss/postcss";
import { createStorybookRsbuildBundleBudgetPlugin } from "./plugins/createStorybookRsbuildBundleBudgetPlugin.ts";

const UNWATCHED_DIRECTORIES = [".cache", ".state", ".tmp", ".workspaces", "dist", "storybook-static"];
const ISTANBUL_LOADER = `${import.meta.dirname}/plugins/istanbulLoader.mjs`;

interface IStorybookRsbuildOptions {
  configType?: "DEVELOPMENT" | "PRODUCTION";
  rootDirectory: string;
  port?: number;
  testSuite?: string;
}

export function createStorybookRsbuildConfig(
  rsbuildConfig: RsbuildConfig,
  options: IStorybookRsbuildOptions,
): RsbuildConfig {
  const rootDirectory = resolve(options.rootDirectory);
  const isTestSuite = Boolean(options.testSuite);
  const isDevelopmentPreview = !isTestSuite && options.configType === "DEVELOPMENT" && typeof options.port === "number";
  const developmentAssetBase = `/__storybook/${options.port}/`;
  const isTestBuild = isTestSuite && options.configType === "PRODUCTION";
  const isCoverage = options.testSuite === "coverage";

  return mergeRsbuildConfig(rsbuildConfig, {
    plugins: [pluginReact(), ...(isTestSuite ? [] : [createStorybookRsbuildBundleBudgetPlugin()])],
    resolve: {
      alias: {
        "@": resolve(rootDirectory, "src"),
      },
    },
    ...(isTestBuild ? { source: { define: { "process.env.NODE_ENV": JSON.stringify("development") } } } : {}),
    dev: {
      hmr: false,
      liveReload: false,
      ...(isDevelopmentPreview ? { assetPrefix: developmentAssetBase } : {}),
    },
    ...(isTestSuite ? {} : { server: { headers: { "Cache-Control": "no-store" } } }),
    output: isTestBuild
      ? {
          minify: false,
          sourceMap: { js: isCoverage ? "source-map" : false },
        }
      : {},
    ...(!isTestSuite
      ? {
          splitChunks: {
            maxSize: 1_000_000,
          },
        }
      : {}),
    tools: {
      postcss: {
        postcssOptions: {
          plugins: [tailwindcss()],
        },
      },
      rspack: {
        watchOptions: {
          ignored: UNWATCHED_DIRECTORIES.map((directory) => `${resolve(rootDirectory, directory)}/**`),
        },
        ...(isCoverage
          ? {
              module: {
                rules: [
                  {
                    test: /\.[tj]sx?$/,
                    enforce: "post" as const,
                    include: [resolve(rootDirectory, "src")],
                    exclude: [/\/stories\//, /\/__tests__\//, /\/types\.ts$/],
                    use: [{ loader: ISTANBUL_LOADER }],
                  },
                ],
              },
            }
          : {}),
      },
    },
  });
}
