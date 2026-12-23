import {
  cn2
} from "./chunk-wz4271k5.js";
import {
  Button2
} from "./chunk-4je1rgy2.js";
import {
  floating,
  mono
} from "./chunk-fgmcbtyt.js";

// src/components/assistant-ui/elements/QuoteReply.tsx
import { PencilLineIcon, QuoteIcon, SparklesIcon } from "lucide-react";
import { jsx, jsxs } from "react/jsx-runtime";
var ICON = {
  quote: QuoteIcon,
  explain: SparklesIcon,
  rewrite: PencilLineIcon
};
function QuoteReply2({
  before,
  selection,
  after,
  actions,
  toolbarVisible,
  quoted,
  onAction,
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxs("div", {
    "data-testid": "QuoteReply",
    "data-slot": "quote-reply",
    className: cn2(cn2("flex w-full max-w-sm flex-col gap-2.5"), className),
    ...props,
    children: [
      /* @__PURE__ */ jsxs("p", {
        className: "relative text-base leading-relaxed",
        children: [
          /* @__PURE__ */ jsx("span", {
            className: "text-muted-foreground",
            children: before
          }),
          /* @__PURE__ */ jsx("span", {
            className: "text-foreground rounded bg-primary/18 px-0.5 bg-primary/25",
            children: selection
          }),
          /* @__PURE__ */ jsx("span", {
            className: "text-muted-foreground",
            children: after
          })
        ]
      }),
      /* @__PURE__ */ jsx("div", {
        className: "flex h-9 items-start",
        children: toolbarVisible && onAction && /* @__PURE__ */ jsx("div", {
          className: cn2(floating, "fade-in zoom-in-95 slide-in-from-top-1 animate-in flex items-center gap-0.5 rounded-full p-1 duration-200"),
          children: actions.map((action) => {
            const Glyph = ICON[action.icon];
            return /* @__PURE__ */ jsxs(Button2, {
              type: "button",
              onClick: () => onAction(action.key),
              variant: "ghost",
              children: [
                /* @__PURE__ */ jsx(Glyph, {
                  "aria-hidden": "true",
                  "data-icon": "inline-start"
                }),
                action.label
              ]
            }, action.key);
          })
        })
      }),
      quoted && /* @__PURE__ */ jsxs("div", {
        className: "fade-in slide-in-from-bottom-1 animate-in flex flex-col gap-1 duration-300",
        children: [
          /* @__PURE__ */ jsx("span", {
            className: cn2(mono, "text-muted-foreground"),
            children: "replying to"
          }),
          /* @__PURE__ */ jsx("div", {
            className: "border-foreground/15 text-muted-foreground border-s-2 ps-2.5 text-sm leading-relaxed",
            children: quoted
          })
        ]
      })
    ]
  });
}

export { QuoteReply2 };
