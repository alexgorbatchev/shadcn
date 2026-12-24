import {
  cn2
} from "./chunk-sz57pn6b.js";

// src/components/assistant-ui/elements/ReasoningFade.tsx
import { jsx } from "react/jsx-runtime";
function ReasoningFade2({ side = "bottom", className, ...props }) {
  if (side === "top") {
    return /* @__PURE__ */ jsx("div", {
      "data-testid": "ReasoningFade",
      "data-slot": "reasoning-fade",
      className: cn2(cn2("aui-reasoning-fade pointer-events-none absolute inset-x-0 top-0 z-10 h-8", "bg-[linear-gradient(to_bottom,var(--color-background),transparent)]", "group-data-[variant=muted]/reasoning-root:bg-[linear-gradient(to_bottom,color-mix(in_oklab,var(--color-muted)_50%,var(--color-background)),transparent)]", "fade-in-0 animate-in", "animation-duration-(--animation-duration)"), className),
      ...props
    });
  }
  return /* @__PURE__ */ jsx("div", {
    "data-testid": "ReasoningFade",
    "data-slot": "reasoning-fade",
    className: cn2(cn2("aui-reasoning-fade pointer-events-none absolute inset-x-0 bottom-0 z-10 h-8", "bg-[linear-gradient(to_top,var(--color-background),transparent)]", "group-data-[variant=muted]/reasoning-root:bg-[linear-gradient(to_top,color-mix(in_oklab,var(--color-muted)_50%,var(--color-background)),transparent)]", "fade-in-0 animate-in", "animation-duration-(--animation-duration)"), className),
    ...props
  });
}

export { ReasoningFade2 };
