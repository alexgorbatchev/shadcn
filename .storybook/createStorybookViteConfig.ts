import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { mergeConfig, type UserConfig } from "vite";
import { STORYBOOK_BUNDLE_BUDGET } from "./constants.ts";
import { createPreviewAssetBasePlugin } from "./plugins/createPreviewAssetBasePlugin.ts";
import { createRelativeDocgenPathsPlugin } from "./plugins/createRelativeDocgenPathsPlugin.ts";
import { createStorybookBundleBudgetPlugin } from "./plugins/createStorybookBundleBudgetPlugin.ts";

const UNWATCHED_DIRECTORIES = [".cache", ".state", ".tmp", ".workspaces", "dist", "storybook-static"];

interface IStorybookViteOptions {
  configType?: "DEVELOPMENT" | "PRODUCTION";
  rootDirectory: string;
  allowedHosts: string[];
  port?: number;
  testSuite?: string;
}

export function createStorybookViteConfig(viteConfig: UserConfig, options: IStorybookViteOptions): UserConfig {
  const isTestSuite = Boolean(options.testSuite);
  const isDevelopmentPreview = !isTestSuite && options.configType === "DEVELOPMENT" && typeof options.port === "number";
  const developmentAssetBase = `/__storybook/${options.port}/`;
  const cacheSubdirectory = isTestSuite
    ? `tests-${options.testSuite}`
    : isDevelopmentPreview
      ? `dev-${options.port}`
      : options.configType === "PRODUCTION"
        ? "build"
        : "tests";
  const isTestBuild = isTestSuite && options.configType === "PRODUCTION";
  const config = mergeConfig(viteConfig, {
    cacheDir: `${options.rootDirectory}/.cache/storybook/${cacheSubdirectory}`,
    base: isDevelopmentPreview ? developmentAssetBase : viteConfig.base,
    plugins: [
      react(),
      tailwindcss(),
      ...(isTestSuite
        ? []
        : [createRelativeDocgenPathsPlugin(options.rootDirectory), createStorybookBundleBudgetPlugin()]),
      ...(isDevelopmentPreview ? [createPreviewAssetBasePlugin(developmentAssetBase)] : []),
    ],
    ...(isTestBuild ? { define: { "process.env.NODE_ENV": JSON.stringify("development") } } : {}),
    build: isTestBuild
      ? {
          minify: false,
          reportCompressedSize: false,
          sourcemap: options.testSuite === "coverage",
          chunkSizeWarningLimit: Number.POSITIVE_INFINITY,
        }
      : { chunkSizeWarningLimit: STORYBOOK_BUNDLE_BUDGET.maxRawBytes / 1000 },
    server: {
      allowedHosts: options.allowedHosts,
      ...(isTestSuite ? {} : { headers: { "Cache-Control": "no-store" } }),
      hmr: false,
      // Generated files and linked worktrees outnumber the sources a hundredfold. Watching them uses gigabytes of memory
      // and makes system tools that read watch lists, such as lsof, take minutes.
      watch: { ignored: UNWATCHED_DIRECTORIES.map((directory) => `${options.rootDirectory}/${directory}/**`) },
    },
    resolve: { alias: { "@": `${options.rootDirectory}/src` } },
  });
  // Storybook shares its HTTP server with Vite. Behind devhost the browser sees the proxy's port instead.
  const ws = config.server?.ws;
  if (isDevelopmentPreview && options.allowedHosts.length && ws && ws.server && ws.port === options.port) {
    ws.port = undefined;
  }
  return config;
}
