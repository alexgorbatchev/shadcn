import {
  cn2
} from "./chunk-en44w1pn.js";
import {
  Button2
} from "./chunk-x6tgqrw6.js";
import {
  field,
  mono
} from "./chunk-fgmcbtyt.js";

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
          className: cn2("fade-in animate-in fill-mode-both group flex items-center gap-1 rounded-full py-1 pr-1 pl-2.5 text-sm duration-300", chip.change === "existing" ? cn2(field, "text-muted-foreground") : "bg-primary/12 text-primary bg-primary/15 text-primary"),
          children: [
            chip.text,
            onForget && /* @__PURE__ */ jsx(Button2, {
              type: "button",
              "aria-label": `Forget "${chip.text}"`,
              onClick: () => onForget(chip.id),
              variant: "ghost",
              size: "icon",
              children: /* @__PURE__ */ jsx(XIcon, {
                "aria-hidden": "true",
                "data-icon": "inline-start"
              })
            })
          ]
        }, chip.id))
      })
    ]
  });
}

export { MemoryChips2 };
