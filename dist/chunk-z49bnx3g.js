import {
  AnalyticsButton
} from "./chunk-5fcqm47c.js";
import {
  RowIcon
} from "./chunk-e1zc67xj.js";

// src/components/assistant-ui/native/ComposerQuotePreview.tsx
import { memo } from "react";
import { ComposerPrimitive } from "@assistant-ui/react";
import { QuoteIcon, XIcon } from "lucide-react";
import { jsx, jsxs } from "react/jsx-runtime";
function ComposerQuotePreviewRoot2(props) {
  return /* @__PURE__ */ jsx(ComposerPrimitive.Quote, {
    "data-slot": "composer-quote",
    ...props,
    render: /* @__PURE__ */ jsx("div", {
      "data-testid": "ComposerQuotePreviewRoot",
      className: "bg-secondary mx-1 mt-1 flex items-start gap-1 rounded-sm px-2 py-1"
    })
  });
}
function ComposerQuotePreviewIcon2() {
  return /* @__PURE__ */ jsx(RowIcon, {
    text: "sm",
    children: /* @__PURE__ */ jsx(QuoteIcon, {
      "aria-hidden": "true",
      className: "size-3.5 text-muted-foreground"
    })
  });
}
function ComposerQuotePreviewText2(props) {
  return /* @__PURE__ */ jsx(ComposerPrimitive.QuoteText, {
    "data-slot": "composer-quote-text",
    ...props,
    render: /* @__PURE__ */ jsx("span", {
      "data-testid": "ComposerQuotePreviewText",
      className: "text-muted-foreground line-clamp-2 min-w-0 flex-1 text-sm"
    })
  });
}
function ComposerQuotePreviewDismiss2({ children, ...props }) {
  return /* @__PURE__ */ jsx(ComposerPrimitive.QuoteDismiss, {
    "data-slot": "composer-quote-dismiss",
    ...props,
    render: /* @__PURE__ */ jsx(AnalyticsButton, {
      component: "ComposerQuotePreviewDismiss",
      type: "button",
      "aria-label": "Dismiss quote",
      "data-testid": "ComposerQuotePreviewDismiss",
      className: "relative touch-target flex h-[1lh] w-5 shrink-0 items-center justify-center rounded-sm text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
    }),
    children: children ?? /* @__PURE__ */ jsx(XIcon, {
      "aria-hidden": "true",
      className: "size-3.5 shrink-0"
    })
  });
}
var ComposerQuotePreview2 = Object.assign(memo(function ComposerQuotePreview(props) {
  return /* @__PURE__ */ jsxs(ComposerQuotePreviewRoot2, {
    ...props,
    children: [
      /* @__PURE__ */ jsx(ComposerQuotePreviewIcon2, {}),
      /* @__PURE__ */ jsx(ComposerQuotePreviewText2, {}),
      /* @__PURE__ */ jsx(ComposerQuotePreviewDismiss2, {})
    ]
  });
}), {
  Root: ComposerQuotePreviewRoot2,
  Icon: ComposerQuotePreviewIcon2,
  Text: ComposerQuotePreviewText2,
  Dismiss: ComposerQuotePreviewDismiss2
});

export { ComposerQuotePreviewRoot2, ComposerQuotePreviewIcon2, ComposerQuotePreviewText2, ComposerQuotePreviewDismiss2, ComposerQuotePreview2 };
