import {
  AnalyticsButton
} from "./chunk-tcefvfr8.js";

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
    render: /* @__PURE__ */ jsx(AnalyticsButton, {
      component: "SelectionToolbarQuote",
      "data-testid": "SelectionToolbarQuote",
      type: "button",
      className: "text-popover-foreground hover:bg-accent flex items-center gap-1 rounded-sm px-2 py-1 text-sm transition-colors"
    }),
    children: children ?? /* @__PURE__ */ jsxs(Fragment, {
      children: [
        /* @__PURE__ */ jsx(QuoteIcon, {
          "aria-hidden": "true",
          className: "size-3.5 shrink-0"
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
