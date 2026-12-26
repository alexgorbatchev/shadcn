import {
  cn2
} from "./chunk-sz57pn6b.js";
import {
  PopoverContent2,
  PopoverTitle2
} from "./chunk-h9p7zgmt.js";
import {
  Command2
} from "./chunk-xq56x38s.js";
import {
  useModelSelectorContext
} from "./chunk-ydfx8r6d.js";
import {
  ModelSelectorFocusAnchor2
} from "./chunk-xem8d3ap.js";
import {
  ModelSelectorSearch2
} from "./chunk-93rqdpjy.js";
import {
  ModelSelectorList2
} from "./chunk-x27b25eh.js";
import {
  ModelSelectorEffort2
} from "./chunk-zdjfc6ax.js";

// src/components/assistant-ui/elements/ModelSelectorContent.tsx
import { jsx, jsxs, Fragment } from "react/jsx-runtime";
function ModelSelectorContent2({
  align = "start",
  side = "bottom",
  searchable,
  popupWidth = "trigger",
  children,
  ...props
}) {
  const { value } = useModelSelectorContext();
  const isUnfiltered = searchable === false || !searchable && children === undefined;
  return /* @__PURE__ */ jsxs(PopoverContent2, {
    ...props,
    "data-slot": "model-selector-content",
    align,
    side,
    className: cn2("max-w-(--available-width) gap-0 p-0", props.fit !== "content" && popupWidth === "trigger" && "w-(--anchor-width)"),
    children: [
      /* @__PURE__ */ jsx("div", {
        className: "sr-only",
        children: /* @__PURE__ */ jsx(PopoverTitle2, {
          children: "Choose model"
        })
      }),
      /* @__PURE__ */ jsxs(Command2, {
        className: "p-0",
        label: "Model",
        shouldFilter: !isUnfiltered,
        defaultValue: value,
        children: [
          isUnfiltered && /* @__PURE__ */ jsx(ModelSelectorFocusAnchor2, {}),
          children ?? /* @__PURE__ */ jsxs(Fragment, {
            children: [
              searchable && /* @__PURE__ */ jsx(ModelSelectorSearch2, {}),
              /* @__PURE__ */ jsx(ModelSelectorList2, {}),
              /* @__PURE__ */ jsx(ModelSelectorEffort2, {})
            ]
          })
        ]
      })
    ]
  });
}

export { ModelSelectorContent2 };
