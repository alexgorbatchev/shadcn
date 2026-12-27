import {
  cn2
} from "./chunk-sz57pn6b.js";
import {
  IconText2
} from "./chunk-823emc7r.js";
import {
  Button2
} from "./chunk-n55bgxnb.js";
import {
  field
} from "./chunk-fw9zexth.js";

// src/components/assistant-ui/elements/MemoryChips.tsx
import { BrainIcon, XIcon } from "lucide-react";
import { jsx, jsxs } from "react/jsx-runtime";
var MEMORY_CHANGE_LABEL = { added: "Added", updated: "Updated", existing: "Saved" };
function MemoryChips2({ chips, onForget, ...props }) {
  const changeCount = chips.filter((chip) => chip.change !== "existing").length;
  return /* @__PURE__ */ jsxs("div", {
    "data-testid": "MemoryChips",
    "data-slot": "memory-chips",
    className: cn2("flex w-full max-w-sm flex-col gap-2"),
    ...props,
    children: [
      /* @__PURE__ */ jsx(IconText2, {
        inline: false,
        line: "text",
        gap: "sm",
        startEnhancer: /* @__PURE__ */ jsx(BrainIcon, {
          "aria-hidden": "true",
          className: "size-4 text-foreground"
        }),
        className: "text-sm text-muted-foreground",
        children: changeCount === 0 ? "Memory" : `Memory · ${changeCount} ${changeCount === 1 ? "change" : "changes"}`
      }),
      /* @__PURE__ */ jsx("div", {
        className: "flex flex-wrap gap-1.5",
        children: chips.map((chip) => /* @__PURE__ */ jsxs("span", {
          className: cn2("fade-in animate-in fill-mode-both flex max-w-full items-start gap-1 rounded-sm border py-1 text-sm duration-300", onForget ? "ps-2 pe-1" : "px-2", chip.change === "existing" ? cn2(field, "text-muted-foreground") : "border-transparent bg-primary/15 text-primary"),
          children: [
            /* @__PURE__ */ jsxs("span", {
              className: "min-w-0 break-words",
              children: [
                /* @__PURE__ */ jsxs("span", {
                  className: "font-medium text-foreground",
                  children: [
                    MEMORY_CHANGE_LABEL[chip.change],
                    ": "
                  ]
                }),
                chip.text
              ]
            }),
            onForget && /* @__PURE__ */ jsx(Button2, {
              type: "button",
              "aria-label": `Forget "${chip.text}"`,
              onClick: () => onForget(chip.id),
              variant: "outline",
              size: "icon-xs",
              className: "size-[1lh]",
              children: /* @__PURE__ */ jsx(XIcon, {
                "aria-hidden": "true",
                className: "size-3.5"
              })
            })
          ]
        }, chip.id))
      })
    ]
  });
}

export { MemoryChips2 };
