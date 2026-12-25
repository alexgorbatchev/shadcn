import type { StorybookConfig } from "@storybook/react-vite";
import { createStorybookViteConfig } from "./createStorybookViteConfig.ts";
import { browserDependencies } from "./browserDependencies.ts";
import istanbul from "vite-plugin-istanbul";

const storybookAllowedHosts = (process.env.__VITE_ADDITIONAL_SERVER_ALLOWED_HOSTS ?? "")
  .split(",")
  .map((host) => host.trim())
  .filter(Boolean);

const config: StorybookConfig = {
  stories: ["../src/components/stories/**/!(__screenshots__)/*.stories.tsx", "./*.mdx"],
  staticDirs: process.env.STORYBOOK_SUITE
    ? []
    : [
        { from: "../.cache/llm-docs-public", to: "/" },
        { from: "../llms", to: "/llms" },
      ],
  addons: ["@storybook/addon-docs", "@storybook/addon-a11y"],
  framework: "@storybook/react-vite",
  core: { disableTelemetry: true, allowedHosts: storybookAllowedHosts },
  typescript: {
    reactDocgen: process.env.STORYBOOK_SUITE ? false : "react-docgen-typescript",
    reactDocgenTypescriptOptions: {
      include: ["src/components/**/*.tsx"],
      exclude: ["**/stories/**"],
      fileSystemCache: { directory: ".cache/storybook/docgen" },
    },
  },
  async viteFinal(viteConfig, options) {
    const config = createStorybookViteConfig(viteConfig, {
      configType: options.configType,
      port: options.port,
      rootDirectory: `${import.meta.dirname}/..`,
      allowedHosts: storybookAllowedHosts,
      testSuite: process.env.STORYBOOK_SUITE,
    });
    config.optimizeDeps = {
      ...config.optimizeDeps,
      include: [...(config.optimizeDeps?.include ?? []), ...browserDependencies],
    };
    if (process.env.STORYBOOK_SUITE === "coverage") {
      config.plugins = [
        ...(config.plugins ?? []),
        istanbul({
          include: ["src/**/*.{ts,tsx}"],
          exclude: ["src/**/stories/**", "src/**/__tests__/**", "src/**/types.ts"],
          forceBuildInstrument: true,
        }),
      ];
    }
    return config;
  },
};

export default config;
