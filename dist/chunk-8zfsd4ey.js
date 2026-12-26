import {
  AnalyticsButton
} from "./chunk-5fcqm47c.js";
import {
  cn2
} from "./chunk-sz57pn6b.js";
import {
  IconSlot2
} from "./chunk-t52zjs20.js";
import {
  floating
} from "./chunk-fw9zexth.js";

// src/components/assistant-ui/elements/ConfidenceMarker.tsx
import { Fragment, useId } from "react";
import { jsx, jsxs } from "react/jsx-runtime";
var UNDERLINE = {
  grounded: "decoration-success",
  inferred: "decoration-warning",
  uncertain: "decoration-destructive decoration-dotted"
};
var LABEL = {
  grounded: "from a source",
  inferred: "inferred",
  uncertain: "unverified"
};
function ConfidenceMarker2({ claims, hoveredId, onHover, ...props }) {
  const basisId = useId();
  const hovered = claims.find((claim) => claim.id === hoveredId);
  return /* @__PURE__ */ jsxs("div", {
    "data-testid": "ConfidenceMarker",
    "data-slot": "confidence-marker",
    className: "flex w-full max-w-sm flex-col gap-2",
    ...props,
    children: [
      /* @__PURE__ */ jsx("p", {
        className: "text-base leading-relaxed",
        children: claims.map((claim) => /* @__PURE__ */ jsxs(Fragment, {
          children: [
            /* @__PURE__ */ jsx(AnalyticsButton, {
              component: "ConfidenceMarker",
              type: "button",
              "aria-describedby": hoveredId === claim.id ? basisId : undefined,
              onMouseEnter: () => onHover?.(claim.id),
              onMouseLeave: () => onHover?.(""),
              onFocus: () => onHover?.(claim.id),
              onBlur: () => onHover?.(""),
              className: cn2("inline cursor-help rounded-xs text-start underline decoration-2 underline-offset-[3px] transition-colors", UNDERLINE[claim.confidence], hoveredId === claim.id && "bg-accent text-accent-foreground"),
              children: claim.text
            }),
            " "
          ]
        }, claim.id))
      }),
      /* @__PURE__ */ jsx("div", {
        className: "flex min-h-9 items-start",
        children: hovered && /* @__PURE__ */ jsxs("span", {
          id: basisId,
          role: "status",
          className: cn2(floating, "fade-in animate-in text-muted-foreground flex min-w-0 items-start gap-1.5 rounded-sm px-2.5 py-1.5 text-sm duration-150"),
          children: [
            /* @__PURE__ */ jsx(IconSlot2, {
              "aria-hidden": true,
              className: "w-2",
              children: /* @__PURE__ */ jsx("span", {
                className: cn2("size-2 rounded-full", hovered.confidence === "grounded" && "bg-success", hovered.confidence === "inferred" && "bg-warning", hovered.confidence === "uncertain" && "bg-destructive")
              })
            }),
            /* @__PURE__ */ jsxs("span", {
              className: "min-w-0 wrap-anywhere",
              children: [
                LABEL[hovered.confidence],
                " · ",
                hovered.basis
              ]
            })
          ]
        })
      })
    ]
  });
}

export { ConfidenceMarker2 };
