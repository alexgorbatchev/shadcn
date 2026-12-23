import {
  cn2
} from "./chunk-en44w1pn.js";
import {
  Button2
} from "./chunk-x6tgqrw6.js";
import {
  take
} from "./chunk-v8ks0cfq.js";
import {
  paper
} from "./chunk-fgmcbtyt.js";

// src/components/assistant-ui/elements/MessagePair.tsx
import { CopyIcon, RefreshCwIcon } from "lucide-react";
import { jsx, jsxs } from "react/jsx-runtime";
function MessagePair2({
  userMessage,
  words,
  visibleWords,
  streaming,
  variant = "bubble",
  onCopy,
  onRegenerate,
  ...props
}) {
  const shown = take(words, visibleWords);
  return /* @__PURE__ */ jsxs("div", {
    "data-testid": "MessagePair",
    "data-slot": "message-pair",
    className: cn2("flex w-full max-w-sm flex-col gap-5"),
    ...props,
    children: [
      /* @__PURE__ */ jsx("p", {
        className: cn2("max-w-[85%] self-end text-sm", variant === "bubble" ? cn2(paper, "rounded-md px-3.5 py-2") : "text-foreground/90 text-end"),
        children: userMessage
      }),
      /* @__PURE__ */ jsxs("div", {
        className: "group/message flex flex-col items-start",
        children: [
          /* @__PURE__ */ jsxs("p", {
            className: "min-h-[68px] text-sm leading-relaxed",
            children: [
              shown.map((word, index) => {
                const fresh = streaming && shown.length - 1 - index < 2;
                return /* @__PURE__ */ jsxs("span", {
                  className: "fade-in animate-in fill-mode-both duration-500 motion-reduce:animate-none",
                  children: [
                    /* @__PURE__ */ jsx("span", {
                      className: cn2("transition-colors duration-700 motion-reduce:transition-none", fresh && "text-primary text-primary"),
                      children: word
                    }),
                    " "
                  ]
                }, `${word}-${index}`);
              }),
              streaming && shown.length > 0 && /* @__PURE__ */ jsx("span", {
                "aria-hidden": true,
                className: "-mb-0.5 ml-0.5 inline-block h-4 w-0.5 animate-pulse rounded-full bg-primary motion-reduce:animate-none bg-primary"
              })
            ]
          }),
          (onCopy || onRegenerate) && /* @__PURE__ */ jsxs("div", {
            className: "flex items-center gap-1 pt-1 opacity-0 transition-opacity group-focus-within/message:opacity-100 group-hover/message:opacity-100 motion-reduce:transition-none",
            children: [
              onCopy && /* @__PURE__ */ jsx(Button2, {
                type: "button",
                "aria-label": "Copy response",
                onClick: onCopy,
                variant: "ghost",
                size: "icon",
                children: /* @__PURE__ */ jsx(CopyIcon, {
                  "aria-hidden": "true",
                  "data-icon": "inline-start"
                })
              }),
              onRegenerate && /* @__PURE__ */ jsx(Button2, {
                type: "button",
                "aria-label": "Regenerate response",
                onClick: onRegenerate,
                variant: "ghost",
                size: "icon",
                children: /* @__PURE__ */ jsx(RefreshCwIcon, {
                  "aria-hidden": "true",
                  "data-icon": "inline-start"
                })
              })
            ]
          })
        ]
      })
    ]
  });
}

export { MessagePair2 };
