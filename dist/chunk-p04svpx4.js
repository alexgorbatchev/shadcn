import {
  cn2
} from "./chunk-hfz4zr92.js";
import {
  ComposerMenuItem2
} from "./chunk-40hvar3t.js";
import {
  mono
} from "./chunk-4yssm9ne.js";

// src/components/assistant-ui/elements/ComposerPersonItem.tsx
import { jsx, jsxs } from "react/jsx-runtime";
function ComposerPersonItem2({ person, active, ...props }) {
  return /* @__PURE__ */ jsxs(ComposerMenuItem2, {
    "data-testid": "ComposerPersonItem",
    active,
    ...props,
    children: [
      /* @__PURE__ */ jsx("span", {
        "aria-hidden": "true",
        className: "bg-foreground/[0.06] text-muted-foreground flex size-5 shrink-0 items-center justify-center rounded-full text-[9px] font-medium",
        children: person.name[0]
      }),
      /* @__PURE__ */ jsx("span", {
        className: "flex-1 truncate text-start",
        children: person.name
      }),
      /* @__PURE__ */ jsx("span", {
        className: cn2(mono, "text-muted-foreground"),
        children: person.role
      })
    ]
  });
}

export { ComposerPersonItem2 };
