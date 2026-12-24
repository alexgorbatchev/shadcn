import {
  Button2
} from "./chunk-j96rq7kq.js";
import {
  ToggleGroup2,
  ToggleGroupItem2
} from "./chunk-ada3e0s1.js";

// src/components/assistant-ui/elements/MessageActions.tsx
import { CheckIcon, CopyIcon, EllipsisIcon, RefreshCwIcon, ThumbsDownIcon, ThumbsUpIcon } from "lucide-react";
import { jsx, jsxs } from "react/jsx-runtime";
function MessageActions2({
  copied,
  reaction,
  regenerating,
  onCopy,
  onReactionChange,
  onRegenerate,
  onMore,
  ...props
}) {
  return /* @__PURE__ */ jsxs("div", {
    "data-testid": "MessageActions",
    role: "group",
    "aria-label": "Response actions",
    className: "flex items-center gap-control-gap",
    ...props,
    children: [
      /* @__PURE__ */ jsx(Button2, {
        variant: copied ? "success" : "ghost",
        size: "icon-sm",
        "aria-label": copied ? "Copied response" : "Copy response",
        onClick: onCopy,
        children: copied ? /* @__PURE__ */ jsx(CheckIcon, {
          "aria-hidden": "true"
        }) : /* @__PURE__ */ jsx(CopyIcon, {
          "aria-hidden": "true"
        })
      }),
      /* @__PURE__ */ jsxs(ToggleGroup2, {
        value: reaction ? [reaction] : [],
        "aria-label": "Response rating",
        onValueChange: (next) => {
          const selected = next[0];
          onReactionChange(selected === "up" || selected === "down" ? selected : null);
        },
        children: [
          /* @__PURE__ */ jsx(ToggleGroupItem2, {
            value: "up",
            "aria-label": "Mark response helpful",
            children: /* @__PURE__ */ jsx(ThumbsUpIcon, {
              "aria-hidden": "true"
            })
          }),
          /* @__PURE__ */ jsx(ToggleGroupItem2, {
            value: "down",
            "aria-label": "Mark response unhelpful",
            children: /* @__PURE__ */ jsx(ThumbsDownIcon, {
              "aria-hidden": "true"
            })
          })
        ]
      }),
      /* @__PURE__ */ jsx(Button2, {
        variant: "ghost",
        size: "icon-sm",
        "aria-label": "Regenerate response",
        "aria-busy": regenerating,
        onClick: onRegenerate,
        children: /* @__PURE__ */ jsx(RefreshCwIcon, {
          "aria-hidden": "true",
          className: regenerating ? "animate-spin motion-reduce:animate-none" : undefined
        })
      }),
      /* @__PURE__ */ jsx(Button2, {
        variant: "ghost",
        size: "icon-sm",
        "aria-label": "More response actions",
        onClick: onMore,
        children: /* @__PURE__ */ jsx(EllipsisIcon, {
          "aria-hidden": "true"
        })
      })
    ]
  });
}

export { MessageActions2 };
