import {
  cn2
} from "./chunk-sz57pn6b.js";
import {
  TooltipProvider2,
  Tooltip2,
  TooltipTrigger2,
  TooltipContent2,
  Button2
} from "./chunk-s38pbnez.js";

// src/components/assistant-ui/elements/TooltipIconButton.tsx
import { jsx, jsxs } from "react/jsx-runtime";
function TooltipIconButton2({
  children,
  tooltip,
  side = "bottom",
  variant = "ghost",
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx(TooltipProvider2, {
    delay: 0,
    children: /* @__PURE__ */ jsxs(Tooltip2, {
      children: [
        /* @__PURE__ */ jsx(TooltipTrigger2, {
          render: /* @__PURE__ */ jsx(Button2, {
            variant,
            size: "icon",
            "aria-label": tooltip,
            ...props,
            className: (state) => cn2("[--icon-button-hover:color-mix(in_srgb,var(--foreground)_12%,transparent)] enabled:not-data-disabled:cursor-pointer enabled:not-data-disabled:[&:hover]:bg-[linear-gradient(var(--icon-button-hover),var(--icon-button-hover))] aria-pressed:bg-accent", variant === "ghost" && "data-disabled:border-solid data-disabled:border-transparent", typeof className === "function" ? className(state) : className)
          }),
          children
        }),
        /* @__PURE__ */ jsx(TooltipContent2, {
          side,
          children: tooltip
        })
      ]
    })
  });
}

export { TooltipIconButton2 };
