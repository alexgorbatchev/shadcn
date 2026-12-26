import {
  Button2
} from "./chunk-s38pbnez.js";

// src/components/assistant-ui/elements/ShowMoreButton.tsx
import { ChevronDownIcon, ChevronUpIcon } from "lucide-react";
import { jsx, jsxs } from "react/jsx-runtime";
function ShowMoreButton({
  isExpanded,
  onExpandedChange,
  controls,
  moreLabel,
  size
}) {
  const Icon = isExpanded ? ChevronUpIcon : ChevronDownIcon;
  return /* @__PURE__ */ jsxs(Button2, {
    variant: "ghost",
    size,
    "aria-expanded": isExpanded,
    "aria-controls": controls,
    onClick: () => onExpandedChange(!isExpanded),
    children: [
      /* @__PURE__ */ jsx(Icon, {
        "aria-hidden": "true",
        "data-icon": "inline-start"
      }),
      isExpanded ? "Show less" : moreLabel
    ]
  });
}

export { ShowMoreButton };
