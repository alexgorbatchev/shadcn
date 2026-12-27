import type { StorybookConfig } from "storybook-react-rsbuild";
import { createStorybookRsbuildConfig } from "./createStorybookRsbuildConfig.ts";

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
  framework: "storybook-react-rsbuild",
  core: { disableTelemetry: true, allowedHosts: storybookAllowedHosts },
  features: process.env.STORYBOOK_SUITE ? { docgenServer: false } : undefined,
  typescript: process.env.STORYBOOK_SUITE ? { reactDocgen: false } : undefined,
  async rsbuildFinal(rsbuildConfig, options) {
    return createStorybookRsbuildConfig(rsbuildConfig, {
      configType: options.configType as "DEVELOPMENT" | "PRODUCTION" | undefined,
      port: options.port,
      rootDirectory: `${import.meta.dirname}/..`,
      testSuite: process.env.STORYBOOK_SUITE,
    });
  },
};

export default config;
