import {
  cn2
} from "./chunk-0crpymmr.js";
import {
  IconText2
} from "./chunk-z3wcfch9.js";
import {
  Badge2
} from "./chunk-y9ggfthm.js";
import {
  card,
  field
} from "./chunk-fw9zexth.js";

// src/components/assistant-ui/elements/ComparisonCard.tsx
import { CheckIcon, MinusIcon } from "lucide-react";
import { jsx, jsxs } from "react/jsx-runtime";
function ComparisonCard2({
  traitLabels,
  options,
  recommendedId,
  reason,
  ...props
}) {
  return /* @__PURE__ */ jsxs("div", {
    "data-testid": "ComparisonCard",
    "data-slot": "comparison-card",
    "data-scroll": "none",
    className: cn2(card, "max-w-md gap-3"),
    ...props,
    children: [
      /* @__PURE__ */ jsx("div", {
        className: "flex gap-2",
        children: options.map((option) => {
          const recommended = option.id === recommendedId;
          return /* @__PURE__ */ jsxs("div", {
            className: cn2("flex min-w-0 flex-1 flex-col gap-2 rounded-md p-panel-sm transition-colors", recommended ? "border border-primary bg-primary/10" : field),
            children: [
              /* @__PURE__ */ jsxs("div", {
                className: "flex flex-col gap-0.5",
                children: [
                  /* @__PURE__ */ jsxs("span", {
                    className: "flex items-baseline gap-1.5",
                    children: [
                      /* @__PURE__ */ jsx("span", {
                        className: "truncate text-base font-medium",
                        children: option.name
                      }),
                      recommended && /* @__PURE__ */ jsx(Badge2, {
                        variant: "outline",
                        className: "shrink-0",
                        children: "pick"
                      })
                    ]
                  }),
                  /* @__PURE__ */ jsx("span", {
                    className: "text-muted-foreground truncate text-sm",
                    children: option.headline
                  })
                ]
              }),
              /* @__PURE__ */ jsx("div", {
                className: "flex flex-col gap-1",
                children: traitLabels.map((label, i) => {
                  const trait = option.traits[i];
                  const absent = !trait;
                  return /* @__PURE__ */ jsx(IconText2, {
                    inline: false,
                    line: "text",
                    gap: "sm",
                    truncate: true,
                    startEnhancer: absent ? /* @__PURE__ */ jsx(MinusIcon, {
                      "aria-hidden": "true",
                      className: "size-3.5"
                    }) : /* @__PURE__ */ jsx(CheckIcon, {
                      "aria-hidden": "true",
                      className: "size-3.5 text-success"
                    }),
                    className: "text-sm",
                    children: /* @__PURE__ */ jsx("span", {
                      className: cn2(absent && "text-muted-foreground"),
                      children: absent ? label : trait
                    })
                  }, `${i}-${label}`);
                })
              })
            ]
          }, option.id);
        })
      }),
      /* @__PURE__ */ jsx("p", {
        className: "text-muted-foreground text-sm leading-relaxed",
        children: reason
      })
    ]
  });
}

export { ComparisonCard2 };
