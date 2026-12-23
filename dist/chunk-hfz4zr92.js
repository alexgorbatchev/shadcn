// src/utils/cn.ts
import { clsx } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";
var mergeClasses = extendTailwindMerge({
  extend: {
    theme: {
      spacing: [
        "control",
        "control-xs",
        "control-sm",
        "control-lg",
        "control-x",
        "control-y",
        "control-icon-x",
        "control-sm-icon-x",
        "control-gap",
        "tag",
        "tag-x",
        "panel",
        "panel-sm",
        "field-gap",
        "section"
      ]
    }
  }
});
function cn2(...inputs) {
  return mergeClasses(clsx(inputs));
}

export { cn2 };
