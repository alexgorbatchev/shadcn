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
}

export function createStorybookViteConfig(viteConfig: UserConfig, options: IStorybookViteOptions): UserConfig {
  const isDevelopmentPreview = options.configType === "DEVELOPMENT" && typeof options.port === "number";
  const developmentAssetBase = `/__storybook/${options.port}/`;
  return mergeConfig(viteConfig, {
    cacheDir: `${options.rootDirectory}/.cache/storybook/${isDevelopmentPreview ? `dev-${options.port}` : options.configType === "PRODUCTION" ? "build" : "tests"}`,
    base: isDevelopmentPreview ? developmentAssetBase : viteConfig.base,
    plugins: [
      react(),
      tailwindcss(),
      createRelativeDocgenPathsPlugin(options.rootDirectory),
      createStorybookBundleBudgetPlugin(),
      ...(isDevelopmentPreview ? [createPreviewAssetBasePlugin(developmentAssetBase)] : []),
    ],
    build: { chunkSizeWarningLimit: STORYBOOK_BUNDLE_BUDGET.maxRawBytes / 1000 },
    server: {
      allowedHosts: options.allowedHosts,
      headers: { "Cache-Control": "no-store" },
      hmr: false,
      // Generated files and linked worktrees outnumber the sources a hundredfold. Watching them uses gigabytes of memory
      // and makes system tools that read watch lists, such as lsof, take minutes.
      watch: { ignored: UNWATCHED_DIRECTORIES.map((directory) => `${options.rootDirectory}/${directory}/**`) },
    },
    resolve: { alias: { "@": `${options.rootDirectory}/src` } },
  });
}
