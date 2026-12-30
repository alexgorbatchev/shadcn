import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

const mergeClasses = extendTailwindMerge<"text-trim">({
  extend: {
    classGroups: { "text-trim": ["text-trim-cap", "control-text-trim"] },
    theme: {
      radius: ["mark"],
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
        "section",
        "turn",
      ],
    },
  },
});

export function cn(...inputs: ClassValue[]): string {
  return mergeClasses(clsx(inputs));
}
