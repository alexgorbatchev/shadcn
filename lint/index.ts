import type { Plugin } from "@oxlint/plugins";
import { iconTextRule } from "./iconTextRule.ts";
import { noHandStylingRule } from "./noHandStylingRule.ts";
import { possibleComponentReimplementationRule } from "./possibleComponentReimplementationRule.ts";
import { preferLibraryComponentRule } from "./preferLibraryComponentRule.ts";

/** Rules for `bun lint` and oxlint that keep an application on this package's components. */
const plugin: Plugin = {
  meta: { name: "shadcn" },
  rules: {
    "icon-text": iconTextRule,
    "no-hand-styling": noHandStylingRule,
    "prefer-library-component": preferLibraryComponentRule,
    "possible-component-reimplementation": possibleComponentReimplementationRule,
  },
};

export default plugin;
