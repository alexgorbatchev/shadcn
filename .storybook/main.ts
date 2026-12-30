import { defineStorybookConfig } from "@alexgorbatchev/bun-browser-test/storybook";
import { configureStorybookBuild } from "./configureStorybookBuild.ts";

const storybookAllowedHosts = (process.env.STORYBOOK_ALLOWED_HOSTS ?? "")
  .split(",")
  .map((host) => host.trim())
  .filter(Boolean);

export default defineStorybookConfig({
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
  core: { disableTelemetry: true, allowedHosts: storybookAllowedHosts },
  features: process.env.STORYBOOK_SUITE ? { docgenServer: false } : undefined,
  bunDev: { isolateAssetsByPort: true, reloadOnRebuild: false },
  bunFinal(config) {
    return configureStorybookBuild(config, process.env.STORYBOOK_SUITE);
  },
});
