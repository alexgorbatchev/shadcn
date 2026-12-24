import {
  cn2
} from "./chunk-hfz4zr92.js";
import {
  Button2
} from "./chunk-j96rq7kq.js";
import {
  RowIcon
} from "./chunk-e1zc67xj.js";
import {
  ShimmerLabel2
} from "./chunk-xkx7f1vk.js";
import {
  mono
} from "./chunk-4yssm9ne.js";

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
  return /* @__PURE__ */ jsx(Button2, {
    "data-testid": "ArtifactCard",
    "data-slot": "artifact-card",
    "data-scroll": "none",
    variant: "outline",
    size: "content",
    align: "start",
    fullWidth: true,
    className: "max-w-sm",
    disabled: !props.onClick,
    ...props,
    children: /* @__PURE__ */ jsxs("span", {
      className: "flex w-full min-w-0 items-start gap-2.5",
      children: [
        /* @__PURE__ */ jsx(RowIcon, {
          text: "base",
          children: /* @__PURE__ */ jsx(FileTextIcon, {
            "aria-hidden": "true",
            className: cn2(generating && "animate-pulse motion-reduce:animate-none")
          })
        }),
        /* @__PURE__ */ jsxs("span", {
          className: "flex min-w-0 flex-1 flex-col gap-0.5",
          children: [
            /* @__PURE__ */ jsx("span", {
              className: "truncate text-base font-medium",
              children: title
            }),
            generating ? /* @__PURE__ */ jsxs("span", {
              className: cn2(mono, "flex items-center gap-1 font-normal text-muted-foreground"),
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
              className: cn2(mono, "fade-in blur-in-[2px] animate-in truncate font-normal text-muted-foreground duration-300 motion-reduce:animate-none"),
              children: meta
            })
          ]
        }),
        /* @__PURE__ */ jsx(RowIcon, {
          text: "base",
          children: /* @__PURE__ */ jsx(ArrowUpRightIcon, {
            "aria-hidden": "true"
          })
        })
      ]
    })
  });
}

export { ArtifactCard2 };
