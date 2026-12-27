import {
  cn2
} from "./chunk-sz57pn6b.js";
import {
  Button2
} from "./chunk-4qx0c2jr.js";
import {
  Alert2,
  AlertTitle2,
  AlertDescription2
} from "./chunk-yjtb6yvb.js";
import {
  IconSlot2
} from "./chunk-fsemjvmp.js";
import {
  mono
} from "./chunk-fw9zexth.js";

// src/components/assistant-ui/elements/GuardrailNotice.tsx
import { ShieldIcon } from "lucide-react";
import { jsx, jsxs } from "react/jsx-runtime";
function GuardrailNotice2({
  title,
  explanation,
  policy,
  alternatives,
  onPick,
  ...props
}) {
  return /* @__PURE__ */ jsx(Alert2, {
    "data-testid": "GuardrailNotice",
    ...props,
    children: /* @__PURE__ */ jsxs("div", {
      className: "flex items-start gap-2",
      children: [
        /* @__PURE__ */ jsx(IconSlot2, {
          children: /* @__PURE__ */ jsx(ShieldIcon, {
            "aria-hidden": "true",
            className: "size-4 text-warning"
          })
        }),
        /* @__PURE__ */ jsxs("div", {
          className: "flex min-w-0 flex-1 flex-col gap-2",
          children: [
            /* @__PURE__ */ jsxs("div", {
              className: "flex flex-col gap-0.5",
              children: [
                /* @__PURE__ */ jsxs("div", {
                  className: "flex items-baseline gap-2",
                  children: [
                    /* @__PURE__ */ jsx(AlertTitle2, {
                      children: title
                    }),
                    /* @__PURE__ */ jsx("span", {
                      className: cn2(mono, "ms-auto shrink-0 text-muted-foreground"),
                      children: policy
                    })
                  ]
                }),
                /* @__PURE__ */ jsx(AlertDescription2, {
                  children: explanation
                })
              ]
            }),
            alternatives.length > 0 && /* @__PURE__ */ jsxs("div", {
              className: "flex flex-col gap-1.5",
              children: [
                /* @__PURE__ */ jsx("span", {
                  className: "text-sm text-muted-foreground",
                  children: "try instead"
                }),
                alternatives.map((alternative) => onPick ? /* @__PURE__ */ jsx(Button2, {
                  type: "button",
                  onClick: () => onPick(alternative),
                  variant: "ghost",
                  align: "start",
                  size: "content",
                  fullWidth: true,
                  children: alternative
                }, alternative) : /* @__PURE__ */ jsx("span", {
                  className: "text-start text-sm text-foreground",
                  children: alternative
                }, alternative))
              ]
            })
          ]
        })
      ]
    })
  });
}

export { GuardrailNotice2 };
