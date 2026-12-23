import {
  Badge2
} from "./chunk-1exqqrbs.js";

// src/components/assistant-ui/elements/DirectiveText.tsx
import { jsx, jsxs } from "react/jsx-runtime";
function DirectiveText3({ text, formatter, options }) {
  const iconMap = options?.iconMap;
  const fallbackIcon = options?.fallbackIcon;
  const segments = formatter.parse(text);
  return /* @__PURE__ */ jsx("span", {
    "data-testid": "DirectiveText",
    className: "whitespace-pre-wrap",
    children: segments.map((seg, i) => {
      if (seg.kind === "text") {
        return /* @__PURE__ */ jsx("span", {
          className: "whitespace-pre-wrap",
          children: seg.text
        }, i);
      }
      const Icon = iconMap?.[seg.type] ?? fallbackIcon;
      return /* @__PURE__ */ jsxs(Badge2, {
        variant: "default",
        "data-slot": "directive-text-chip",
        "data-directive-type": seg.type,
        "data-directive-id": seg.id,
        "aria-label": `${seg.type}: ${seg.label}`,
        children: [
          Icon && /* @__PURE__ */ jsx(Icon, {}),
          seg.label
        ]
      }, i);
    })
  });
}

export { DirectiveText3 };
