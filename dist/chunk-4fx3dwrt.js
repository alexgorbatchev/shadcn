import {
  IconSlot2
} from "./chunk-t52zjs20.js";

// src/components/assistant-ui/native/QuoteBlock.tsx
import { memo } from "react";
import { QuoteIcon } from "lucide-react";
import { jsx, jsxs } from "react/jsx-runtime";
function QuoteBlockRoot2(props) {
  return /* @__PURE__ */ jsx("blockquote", {
    "data-testid": "QuoteBlockRoot",
    "data-slot": "quote-block",
    className: "mb-1 flex items-start gap-1",
    ...props
  });
}
function QuoteBlockIcon2() {
  return /* @__PURE__ */ jsx(IconSlot2, {
    text: "sm",
    children: /* @__PURE__ */ jsx(QuoteIcon, {
      "aria-hidden": "true",
      className: "size-3.5 text-muted-foreground"
    })
  });
}
function QuoteBlockText2(props) {
  return /* @__PURE__ */ jsx("p", {
    "data-testid": "QuoteBlockText",
    "data-slot": "quote-block-text",
    className: "text-muted-foreground line-clamp-2 min-w-0 text-sm italic",
    ...props
  });
}
var QuoteBlock2 = Object.assign(memo(function QuoteBlock({ text }) {
  return /* @__PURE__ */ jsxs(QuoteBlockRoot2, {
    children: [
      /* @__PURE__ */ jsx(QuoteBlockIcon2, {}),
      /* @__PURE__ */ jsx(QuoteBlockText2, {
        children: text
      })
    ]
  });
}), { Root: QuoteBlockRoot2, Icon: QuoteBlockIcon2, Text: QuoteBlockText2 });

export { QuoteBlockRoot2, QuoteBlockIcon2, QuoteBlockText2, QuoteBlock2 };
