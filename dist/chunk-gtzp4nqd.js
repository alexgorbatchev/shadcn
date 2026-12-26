import {
  cn2
} from "./chunk-sz57pn6b.js";
import {
  Button2
} from "./chunk-s38pbnez.js";
import {
  UserBubble
} from "./chunk-7k4mw693.js";
import {
  take
} from "./chunk-v8ks0cfq.js";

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
      variant === "bubble" ? /* @__PURE__ */ jsx(UserBubble, {
        children: userMessage
      }) : /* @__PURE__ */ jsx("p", {
        className: "max-w-[80%] self-end text-end text-sm leading-relaxed",
        children: userMessage
      }),
      /* @__PURE__ */ jsxs("div", {
        className: "group/message flex flex-col items-start",
        children: [
          /* @__PURE__ */ jsxs("p", {
            className: cn2("text-sm leading-relaxed", streaming && "min-h-[68px]"),
            children: [
              shown.map((word, index) => {
                const fresh = streaming && shown.length - 1 - index < 2;
                return /* @__PURE__ */ jsxs("span", {
                  className: "fade-in animate-in fill-mode-both duration-500 motion-reduce:animate-none",
                  children: [
                    /* @__PURE__ */ jsx("span", {
                      className: cn2("transition-colors duration-700 motion-reduce:transition-none", fresh && "text-primary"),
                      children: word
                    }),
                    " "
                  ]
                }, `${word}-${index}`);
              }),
              streaming && shown.length > 0 && /* @__PURE__ */ jsx("span", {
                "aria-hidden": true,
                className: "-mb-0.5 ms-0.5 inline-block h-4 w-0.5 animate-pulse rounded-full bg-primary motion-reduce:animate-none"
              })
            ]
          }),
          (onCopy || onRegenerate) && /* @__PURE__ */ jsxs("div", {
            className: "flex items-center gap-control-gap pt-1 opacity-0 transition-opacity group-focus-within/message:opacity-100 group-hover/message:opacity-100 motion-reduce:transition-none",
            children: [
              onCopy && /* @__PURE__ */ jsx(Button2, {
                type: "button",
                "aria-label": "Copy response",
                onClick: onCopy,
                variant: "secondary",
                size: "icon",
                children: /* @__PURE__ */ jsx(CopyIcon, {
                  "aria-hidden": "true"
                })
              }),
              onRegenerate && /* @__PURE__ */ jsx(Button2, {
                type: "button",
                "aria-label": "Regenerate response",
                onClick: onRegenerate,
                variant: "secondary",
                size: "icon",
                children: /* @__PURE__ */ jsx(RefreshCwIcon, {
                  "aria-hidden": "true"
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
