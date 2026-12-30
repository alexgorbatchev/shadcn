import {
  cn2
} from "./chunk-0crpymmr.js";
import {
  Button2
} from "./chunk-9b8pb1x0.js";
import {
  IconSlot2
} from "./chunk-hf8tp1xr.js";
import {
  useReceiptFocus
} from "./chunk-vxvaaptq.js";
import {
  card
} from "./chunk-fw9zexth.js";

// src/components/assistant-ui/elements/RecommendationCard.tsx
import { CheckIcon, ListIcon, XIcon } from "lucide-react";
import { jsx, jsxs, Fragment } from "react/jsx-runtime";
var CONFIDENCE_BARS = [0, 1, 2];
function RecommendationCard2({
  state,
  question,
  children,
  confidenceLabel,
  acceptedLabel,
  rejectedLabel = "Dismissed",
  onAccept,
  onAlternatives,
  onReject,
  acceptLabel = "Accept",
  alternativesLabel = "Alternatives",
  rejectLabel = "Not this",
  fullWidth = false,
  className,
  ...props
}) {
  const { receiptRef, focusHandlers } = useReceiptFocus(props);
  return /* @__PURE__ */ jsxs("div", {
    "data-testid": "RecommendationCard",
    "data-slot": "recommendation-card",
    "data-scroll": "none",
    className: cn2(card, "gap-3", !fullWidth && "max-w-sm", className),
    ...props,
    ...focusHandlers,
    children: [
      /* @__PURE__ */ jsx("p", {
        className: "text-base font-medium",
        children: question
      }),
      /* @__PURE__ */ jsx("div", {
        className: "text-sm leading-relaxed text-muted-foreground",
        children
      }),
      /* @__PURE__ */ jsx("div", {
        className: "flex min-h-8 flex-wrap items-center justify-between gap-2",
        children: state === "idle" ? /* @__PURE__ */ jsxs(Fragment, {
          children: [
            confidenceLabel !== undefined && /* @__PURE__ */ jsxs("div", {
              className: "flex items-center gap-2",
              children: [
                /* @__PURE__ */ jsx("span", {
                  className: "flex items-end gap-0.5",
                  "aria-hidden": true,
                  children: CONFIDENCE_BARS.map((bar) => /* @__PURE__ */ jsx("span", {
                    className: "w-1 rounded-mark bg-success",
                    style: { height: 6 + bar * 3 }
                  }, bar))
                }),
                /* @__PURE__ */ jsx("span", {
                  className: "text-sm text-muted-foreground",
                  children: confidenceLabel
                })
              ]
            }),
            /* @__PURE__ */ jsxs("div", {
              className: "ms-auto flex flex-wrap items-center justify-end gap-control-gap",
              children: [
                onReject && /* @__PURE__ */ jsxs(Button2, {
                  type: "button",
                  onClick: onReject,
                  variant: "ghost",
                  children: [
                    /* @__PURE__ */ jsx(XIcon, {
                      "aria-hidden": "true",
                      "data-icon": "inline-start"
                    }),
                    rejectLabel
                  ]
                }),
                onAlternatives && /* @__PURE__ */ jsxs(Button2, {
                  type: "button",
                  onClick: onAlternatives,
                  variant: "ghost",
                  children: [
                    /* @__PURE__ */ jsx(ListIcon, {
                      "aria-hidden": "true",
                      "data-icon": "inline-start"
                    }),
                    alternativesLabel
                  ]
                }),
                onAccept && /* @__PURE__ */ jsxs(Button2, {
                  type: "button",
                  onClick: onAccept,
                  variant: "default",
                  children: [
                    /* @__PURE__ */ jsx(CheckIcon, {
                      "aria-hidden": "true",
                      "data-icon": "inline-start"
                    }),
                    acceptLabel
                  ]
                })
              ]
            })
          ]
        }) : /* @__PURE__ */ jsxs("div", {
          ref: receiptRef,
          tabIndex: -1,
          className: "fade-in animate-in text-muted-foreground flex items-start gap-2 text-sm duration-300",
          children: [
            /* @__PURE__ */ jsx(IconSlot2, {
              children: state === "accepted" ? /* @__PURE__ */ jsx(CheckIcon, {
                "aria-hidden": "true",
                className: "size-4 text-success"
              }) : /* @__PURE__ */ jsx(XIcon, {
                "aria-hidden": "true",
                className: "size-4"
              })
            }),
            /* @__PURE__ */ jsx("span", {
              className: "min-w-0 wrap-anywhere",
              children: state === "accepted" ? acceptedLabel : rejectedLabel
            })
          ]
        }, state)
      })
    ]
  });
}

export { RecommendationCard2 };
