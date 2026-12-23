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
  field,
  mono
} from "./chunk-4yssm9ne.js";

// src/components/assistant-ui/elements/MemoryChips.tsx
import { BrainIcon, XIcon } from "lucide-react";
import { jsx, jsxs } from "react/jsx-runtime";
function MemoryChips2({ chips, onForget, ...props }) {
  const fresh = chips.filter((chip) => chip.change !== "existing").length;
  return /* @__PURE__ */ jsxs("div", {
    "data-testid": "MemoryChips",
    "data-slot": "memory-chips",
    className: cn2("flex w-full max-w-sm flex-col gap-2"),
    ...props,
    children: [
      /* @__PURE__ */ jsxs("div", {
        className: "flex items-center gap-1.5",
        children: [
          /* @__PURE__ */ jsx(BrainIcon, {
            "aria-hidden": "true",
            className: cn2("size-4")
          }),
          /* @__PURE__ */ jsx("span", {
            className: cn2(mono, "text-muted-foreground"),
            children: fresh > 0 ? `remembered ${fresh}` : "memory"
          })
        ]
      }),
      /* @__PURE__ */ jsx("div", {
        className: "flex flex-wrap gap-1.5",
        children: chips.map((chip) => /* @__PURE__ */ jsxs("span", {
          className: cn2("fade-in animate-in fill-mode-both flex max-w-full items-start gap-1 rounded-sm border py-1 text-sm duration-300", onForget ? "ps-2 pe-0.5" : "px-2", chip.change === "existing" ? cn2(field, "text-muted-foreground") : "border-transparent bg-primary/15 text-primary"),
          children: [
            /* @__PURE__ */ jsx("span", {
              className: "min-w-0 break-words",
              children: chip.text
            }),
            onForget && /* @__PURE__ */ jsx(RowIcon, {
              className: "w-auto",
              children: /* @__PURE__ */ jsx(Button2, {
                type: "button",
                "aria-label": `Forget "${chip.text}"`,
                onClick: () => onForget(chip.id),
                variant: "ghost",
                size: "icon-xs",
                children: /* @__PURE__ */ jsx(XIcon, {
                  "aria-hidden": "true"
                })
              })
            })
          ]
        }, chip.id))
      })
    ]
  });
}

export { MemoryChips2 };
