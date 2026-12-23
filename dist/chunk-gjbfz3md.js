import {
  cn2
} from "./chunk-hfz4zr92.js";
import {
  ComposerMenuItem2
} from "./chunk-40hvar3t.js";
import {
  mono
} from "./chunk-4yssm9ne.js";

// src/components/assistant-ui/elements/ComposerModelItem.tsx
import { CheckIcon } from "lucide-react";
import { jsx, jsxs } from "react/jsx-runtime";
function ComposerModelItem2({ entry, selected, ...props }) {
  return /* @__PURE__ */ jsxs(ComposerMenuItem2, {
    "data-testid": "ComposerModelItem",
    active: selected,
    ...props,
    children: [
      /* @__PURE__ */ jsx("span", {
        className: "flex-1 text-start",
        children: entry.name
      }),
      /* @__PURE__ */ jsx("span", {
        className: cn2(mono, "text-muted-foreground tabular-nums"),
        children: entry.meta
      }),
      /* @__PURE__ */ jsx("span", {
        className: "flex w-4 justify-end",
        children: selected && /* @__PURE__ */ jsx(CheckIcon, {
          "aria-hidden": "true",
          className: cn2("size-4")
        })
      })
    ]
  });
}

export { ComposerModelItem2 };
