import {
  cn2
} from "./chunk-hfz4zr92.js";
import {
  Button2
} from "./chunk-9dt4nref.js";
import {
  RowIcon
} from "./chunk-e1zc67xj.js";
import {
  useReceiptFocus
} from "./chunk-vxvaaptq.js";
import {
  paper,
  mono
} from "./chunk-4yssm9ne.js";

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
    className: cn2(cn2(paper, "flex w-full flex-col gap-3 rounded-md p-4", !fullWidth && "max-w-sm"), className),
    ...props,
    ...focusHandlers,
    children: [
      /* @__PURE__ */ jsx("p", {
        className: "text-sm font-medium",
        children: question
      }),
      /* @__PURE__ */ jsx("div", {
        className: "text-muted-foreground text-base leading-relaxed",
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
                    className: "w-1 rounded-full bg-success/70",
                    style: { height: 6 + bar * 3 }
                  }, bar))
                }),
                /* @__PURE__ */ jsx("span", {
                  className: cn2(mono, "text-muted-foreground"),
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
            /* @__PURE__ */ jsx(RowIcon, {
              children: state === "accepted" ? /* @__PURE__ */ jsx(CheckIcon, {
                "aria-hidden": "true",
                className: "size-4"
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
