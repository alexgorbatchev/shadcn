import {
  AnalyticsNamedButton
} from "./chunk-7ngta604.js";

// src/components/assistant-ui/native/SelectionToolbar.tsx
import { memo } from "react";
import { SelectionToolbarPrimitive } from "@assistant-ui/react";
import { QuoteIcon } from "lucide-react";
import { jsx, jsxs, Fragment } from "react/jsx-runtime";
function SelectionToolbarRoot2(props) {
  return /* @__PURE__ */ jsx(SelectionToolbarPrimitive.Root, {
    "data-slot": "selection-toolbar",
    ...props,
    render: /* @__PURE__ */ jsx("div", {
      "data-testid": "SelectionToolbarRoot",
      className: "bg-popover flex items-center gap-1 rounded-sm border border-border p-1"
    })
  });
}
function SelectionToolbarQuote2({ children, ...props }) {
  return /* @__PURE__ */ jsx(SelectionToolbarPrimitive.Quote, {
    "data-slot": "selection-toolbar-quote",
    ...props,
    render: /* @__PURE__ */ jsx(AnalyticsNamedButton, {
      component: "SelectionToolbarQuote",
      "data-testid": "SelectionToolbarQuote",
      type: "button",
      variant: "ghost",
      size: "sm"
    }),
    children: children ?? /* @__PURE__ */ jsxs(Fragment, {
      children: [
        /* @__PURE__ */ jsx(QuoteIcon, {
          "aria-hidden": "true",
          "data-icon": "inline-start"
        }),
        "Quote"
      ]
    })
  });
}
var SelectionToolbar2 = Object.assign(memo(function SelectionToolbar(props) {
  return /* @__PURE__ */ jsx(SelectionToolbarRoot2, {
    ...props,
    children: /* @__PURE__ */ jsx(SelectionToolbarQuote2, {})
  });
}), { Root: SelectionToolbarRoot2, Quote: SelectionToolbarQuote2 });

export { SelectionToolbarRoot2, SelectionToolbarQuote2, SelectionToolbar2 };
