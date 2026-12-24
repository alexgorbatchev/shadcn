import {
  cn2
} from "./chunk-hfz4zr92.js";
import {
  Button2
} from "./chunk-j96rq7kq.js";
import {
  indexIn
} from "./chunk-v8ks0cfq.js";
import {
  mono
} from "./chunk-4yssm9ne.js";

// src/components/assistant-ui/elements/MessageBranches.tsx
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import { jsx, jsxs } from "react/jsx-runtime";
function MessageBranches2({ variants, index, onIndexChange, ...props }) {
  const activeIndex = indexIn(variants, index);
  const message = variants[activeIndex] ?? "";
  const hasNavigation = variants.length > 1;
  const goPrevious = () => {
    if (!hasNavigation)
      return;
    onIndexChange(activeIndex === 0 ? variants.length - 1 : activeIndex - 1);
  };
  const goNext = () => {
    if (!hasNavigation)
      return;
    onIndexChange(activeIndex === variants.length - 1 ? 0 : activeIndex + 1);
  };
  return /* @__PURE__ */ jsxs("div", {
    "data-testid": "MessageBranches",
    "data-slot": "message-branches",
    className: cn2("flex max-w-sm flex-col gap-2"),
    ...props,
    children: [
      /* @__PURE__ */ jsx("p", {
        className: "fade-in slide-in-from-bottom-1 animate-in text-foreground/90 min-h-[68px] text-sm leading-relaxed duration-300 motion-reduce:animate-none",
        children: message
      }, activeIndex),
      /* @__PURE__ */ jsxs("div", {
        className: "flex items-center gap-control-gap",
        children: [
          /* @__PURE__ */ jsx(Button2, {
            type: "button",
            "aria-label": "Show previous response",
            disabled: !hasNavigation,
            onClick: goPrevious,
            variant: "ghost",
            size: "icon",
            children: /* @__PURE__ */ jsx(ChevronLeftIcon, {
              "aria-hidden": "true"
            })
          }),
          /* @__PURE__ */ jsx("span", {
            className: cn2(mono, "text-muted-foreground tabular-nums"),
            children: variants.length === 0 ? "0 / 0" : `${activeIndex + 1} / ${variants.length}`
          }),
          /* @__PURE__ */ jsx(Button2, {
            type: "button",
            "aria-label": "Show next response",
            disabled: !hasNavigation,
            onClick: goNext,
            variant: "ghost",
            size: "icon",
            children: /* @__PURE__ */ jsx(ChevronRightIcon, {
              "aria-hidden": "true"
            })
          })
        ]
      })
    ]
  });
}

export { MessageBranches2 };
