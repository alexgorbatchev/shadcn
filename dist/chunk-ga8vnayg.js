import {
  PopoverContent2,
  PopoverTitle2
} from "./chunk-bf8kbj33.js";
import {
  Command2
} from "./chunk-k78fyn60.js";
import {
  useModelSelectorContext
} from "./chunk-ydfx8r6d.js";
import {
  ModelSelectorFocusAnchor2
} from "./chunk-kfm3bwry.js";
import {
  ModelSelectorSearch2
} from "./chunk-ag40f953.js";
import {
  ModelSelectorList2
} from "./chunk-pj7j5yrk.js";
import {
  ModelSelectorEffort2
} from "./chunk-3yjgqn2w.js";

// src/components/assistant-ui/elements/ModelSelectorContent.tsx
import { jsx, jsxs, Fragment } from "react/jsx-runtime";
function ModelSelectorContent2({
  align = "start",
  side = "bottom",
  sideOffset = 6,
  searchable,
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
    sideOffset,
    children: [
      /* @__PURE__ */ jsx("div", {
        className: "sr-only",
        children: /* @__PURE__ */ jsx(PopoverTitle2, {
          children: "Choose model"
        })
      }),
      /* @__PURE__ */ jsxs(Command2, {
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
