import {
  AnalyticsButton
} from "./chunk-tcefvfr8.js";
import {
  cn2
} from "./chunk-en44w1pn.js";
import {
  floating,
  mono
} from "./chunk-fgmcbtyt.js";

// src/components/assistant-ui/elements/ConfidenceMarker.tsx
import { useId } from "react";
import { jsx, jsxs } from "react/jsx-runtime";
var UNDERLINE = {
  grounded: "decoration-success/50",
  inferred: "decoration-warning/60",
  uncertain: "decoration-destructive/50 decoration-dotted"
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
        children: claims.map((claim) => /* @__PURE__ */ jsxs(AnalyticsButton, {
          component: "ConfidenceMarker",
          type: "button",
          "aria-describedby": hoveredId === claim.id ? basisId : undefined,
          onMouseEnter: () => onHover?.(claim.id),
          onMouseLeave: () => onHover?.(""),
          onFocus: () => onHover?.(claim.id),
          onBlur: () => onHover?.(""),
          className: cn2("focus-visible:ring-foreground/20 inline cursor-help rounded text-start underline decoration-2 underline-offset-[3px] transition-colors outline-none focus-visible:ring-1", UNDERLINE[claim.confidence], hoveredId === claim.id ? "text-foreground/95" : "text-foreground/70"),
          children: [
            claim.text,
            " "
          ]
        }, claim.id))
      }),
      /* @__PURE__ */ jsx("div", {
        className: "flex h-9 items-start",
        children: hovered && /* @__PURE__ */ jsxs("span", {
          id: basisId,
          role: "status",
          className: cn2(floating, mono, "fade-in animate-in text-muted-foreground flex items-center gap-1.5 rounded-full px-2.5 py-1.5 duration-150"),
          children: [
            /* @__PURE__ */ jsx("span", {
              "aria-hidden": true,
              className: cn2("size-1.5 rounded-full", hovered.confidence === "grounded" && "bg-success", hovered.confidence === "inferred" && "bg-warning", hovered.confidence === "uncertain" && "bg-destructive")
            }),
            LABEL[hovered.confidence],
            " · ",
            hovered.basis
          ]
        })
      })
    ]
  });
}

export { ConfidenceMarker2 };
