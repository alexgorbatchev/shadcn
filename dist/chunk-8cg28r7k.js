import {
  cn2
} from "./chunk-wz4271k5.js";
import {
  Button2
} from "./chunk-4je1rgy2.js";
import {
  ShimmerLabel2
} from "./chunk-2h77j0vd.js";
import {
  mono
} from "./chunk-fgmcbtyt.js";

// src/components/assistant-ui/elements/ArtifactCard.tsx
import { ArrowUpRightIcon, FileTextIcon } from "lucide-react";
import { jsx, jsxs } from "react/jsx-runtime";
function ArtifactCard2({
  title,
  meta,
  generating = false,
  words = 0,
  ...props
}) {
  return /* @__PURE__ */ jsxs(Button2, {
    "data-testid": "ArtifactCard",
    "data-slot": "artifact-card",
    "data-scroll": "none",
    variant: "outline",
    disabled: !props.onClick,
    ...props,
    children: [
      /* @__PURE__ */ jsx(FileTextIcon, {
        "aria-hidden": "true",
        "data-icon": "inline-start",
        className: cn2(generating && "animate-pulse motion-reduce:animate-none")
      }),
      /* @__PURE__ */ jsxs("span", {
        className: "min-w-0 flex-1",
        children: [
          /* @__PURE__ */ jsx("span", {
            className: "block truncate text-base font-medium",
            children: title
          }),
          generating ? /* @__PURE__ */ jsxs("span", {
            className: cn2(mono, "text-muted-foreground flex items-center gap-1"),
            children: [
              /* @__PURE__ */ jsx(ShimmerLabel2, {
                children: "Writing"
              }),
              /* @__PURE__ */ jsx("span", {
                children: "·"
              }),
              /* @__PURE__ */ jsxs("span", {
                className: "tabular-nums",
                children: [
                  words,
                  " words"
                ]
              })
            ]
          }) : /* @__PURE__ */ jsx("span", {
            className: cn2(mono, "fade-in blur-in-[2px] animate-in text-muted-foreground duration-300 motion-reduce:animate-none"),
            children: meta
          })
        ]
      }),
      /* @__PURE__ */ jsx(ArrowUpRightIcon, {
        "aria-hidden": "true",
        "data-icon": "inline-start"
      })
    ]
  });
}

export { ArtifactCard2 };
