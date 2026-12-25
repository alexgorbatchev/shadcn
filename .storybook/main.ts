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
  storySorts: [
    // Storybook opens the first entry. Only the showcase puts its canvas before Docs.
    (a, b) => {
      const first = a.tags?.includes("landing") ?? false;
      const second = b.tags?.includes("landing") ?? false;
      if (first !== second) return first ? -1 : 1;
      if (first) return Number(a.type === "docs") - Number(b.type === "docs");
      return a.title.localeCompare(b.title, undefined, { numeric: true, sensitivity: "accent" });
    },
  ],
  staticDirs: process.env.STORYBOOK_SUITE
    ? []
    : [
        { from: "../.cache/llm-docs-public", to: "/" },
        { from: "../llms", to: "/llms" },
      ],
  addons: ["@storybook/addon-docs", "@storybook/addon-a11y"],
  framework: "@storybook/react-vite",
  core: { disableTelemetry: true, allowedHosts: storybookAllowedHosts },
  features: process.env.STORYBOOK_SUITE ? { docgenServer: false } : undefined,
  typescript: process.env.STORYBOOK_SUITE ? { reactDocgen: false } : undefined,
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
