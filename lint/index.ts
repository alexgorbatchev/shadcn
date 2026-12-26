import type { Plugin } from "@oxlint/plugins";
import { iconTextRule } from "./iconTextRule.ts";

/** Oxlint rules that keep an application on this package's components. */
const plugin: Plugin = {
  meta: { name: "shadcn" },
  rules: { "icon-text": iconTextRule },
};

export default plugin;
