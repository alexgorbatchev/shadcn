import {
  cn2
} from "./chunk-hfz4zr92.js";
import {
  ComposerMenuItem2
} from "./chunk-dk25wn65.js";

// src/components/assistant-ui/elements/ComposerCommandItem.tsx
import { jsx, jsxs } from "react/jsx-runtime";
function ComposerCommandItem2({ command, active, ...props }) {
  return /* @__PURE__ */ jsxs(ComposerMenuItem2, {
    "data-testid": "ComposerCommandItem",
    active,
    shortcut: active ? "Enter" : undefined,
    ...props,
    children: [
      /* @__PURE__ */ jsx(command.icon, {
        "aria-hidden": "true",
        className: cn2("size-4")
      }),
      /* @__PURE__ */ jsxs("span", {
        className: "font-medium",
        children: [
          "/",
          command.name
        ]
      }),
      /* @__PURE__ */ jsx("span", {
        className: "text-muted-foreground flex-1 truncate text-start text-sm",
        children: command.description
      })
    ]
  });
}

export { ComposerCommandItem2 };
