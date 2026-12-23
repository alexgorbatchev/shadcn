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
  mono
} from "./chunk-4yssm9ne.js";

// src/components/assistant-ui/elements/StoppedRun.tsx
import { ArrowRightIcon, SquareIcon, XIcon } from "lucide-react";
import { jsx, jsxs } from "react/jsx-runtime";
function StoppedRun2({
  words,
  reason,
  onContinue,
  onDiscard,
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxs("div", {
    "data-testid": "StoppedRun",
    "data-slot": "stopped-run",
    className: cn2(cn2("flex w-full max-w-sm flex-col gap-3"), className),
    ...props,
    children: [
      /* @__PURE__ */ jsxs("p", {
        className: "text-foreground text-base leading-relaxed",
        children: [
          words.join(" "),
          /* @__PURE__ */ jsx("span", {
            "aria-hidden": true,
            className: "bg-foreground/20 ms-1 inline-block h-[1em] w-[2px] translate-y-[0.15em] rounded-full"
          })
        ]
      }),
      /* @__PURE__ */ jsxs("div", {
        className: "flex flex-wrap items-center gap-2",
        children: [
          /* @__PURE__ */ jsxs("span", {
            className: cn2("bg-secondary", mono, "text-muted-foreground inline-flex max-w-full items-start gap-1.5 rounded-sm px-2 py-1"),
            children: [
              /* @__PURE__ */ jsx(RowIcon, {
                children: /* @__PURE__ */ jsx(SquareIcon, {
                  "aria-hidden": "true",
                  className: "size-3.5"
                })
              }),
              /* @__PURE__ */ jsx("span", {
                className: "min-w-0 wrap-anywhere",
                children: reason
              })
            ]
          }),
          /* @__PURE__ */ jsxs("div", {
            className: "flex flex-wrap gap-2",
            children: [
              /* @__PURE__ */ jsxs(Button2, {
                type: "button",
                onClick: onContinue,
                variant: "ghost",
                children: [
                  /* @__PURE__ */ jsx(ArrowRightIcon, {
                    "aria-hidden": "true",
                    "data-icon": "inline-start",
                    className: "rtl:rotate-180"
                  }),
                  "Continue"
                ]
              }),
              /* @__PURE__ */ jsxs(Button2, {
                type: "button",
                onClick: onDiscard,
                variant: "ghost",
                children: [
                  /* @__PURE__ */ jsx(XIcon, {
                    "aria-hidden": "true",
                    "data-icon": "inline-start"
                  }),
                  "Discard"
                ]
              })
            ]
          })
        ]
      })
    ]
  });
}

export { StoppedRun2 };
