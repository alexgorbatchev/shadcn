import type { Plugin } from "@oxlint/plugins";
import { iconTextRule } from "./iconTextRule.ts";
import { noHandStylingRule } from "./noHandStylingRule.ts";

/** Rules for `bun lint` and oxlint that keep an application on this package's components. */
const plugin: Plugin = {
  meta: { name: "shadcn" },
  rules: { "icon-text": iconTextRule, "no-hand-styling": noHandStylingRule },
};

export default plugin;
