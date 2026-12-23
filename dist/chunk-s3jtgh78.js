import {
  cn2
} from "./chunk-hfz4zr92.js";
import {
  Progress2
} from "./chunk-0yvjztrv.js";
import {
  ToggleGroup2,
  ToggleGroupItem2
} from "./chunk-6e8myk79.js";
import {
  pct,
  announced
} from "./chunk-v8ks0cfq.js";
import {
  field,
  mono
} from "./chunk-4yssm9ne.js";

// src/components/assistant-ui/elements/ReasoningEffort.tsx
import { jsx, jsxs } from "react/jsx-runtime";
var fmt = (n) => n.toLocaleString("en-US");
function ReasoningEffort2({
  levels,
  selectedKey,
  spent,
  onSelect,
  className,
  ...props
}) {
  const selected = levels.find((level) => level.key === selectedKey);
  const budget = selected?.budget ?? 0;
  const used = pct(spent, budget);
  return /* @__PURE__ */ jsxs("div", {
    "data-testid": "ReasoningEffort",
    "data-slot": "reasoning-effort",
    className: cn2(cn2("flex w-full max-w-sm flex-col gap-2.5"), className),
    ...props,
    children: [
      /* @__PURE__ */ jsxs("div", {
        className: "flex items-baseline justify-between",
        children: [
          /* @__PURE__ */ jsx("span", {
            className: "text-base font-medium",
            children: "Thinking"
          }),
          /* @__PURE__ */ jsxs("span", {
            className: cn2(mono, "text-muted-foreground tabular-nums"),
            children: [
              fmt(spent),
              " / ",
              fmt(budget)
            ]
          })
        ]
      }),
      onSelect ? /* @__PURE__ */ jsx(ToggleGroup2, {
        value: [selectedKey],
        onValueChange: (keys) => {
          const key = keys[0];
          if (key)
            onSelect(key);
        },
        "aria-label": "Thinking effort",
        variant: "outline",
        spacing: 0,
        children: levels.map((level) => /* @__PURE__ */ jsx(ToggleGroupItem2, {
          value: level.key,
          children: level.label
        }, level.key))
      }) : /* @__PURE__ */ jsx("div", {
        className: cn2(field, "grid auto-cols-fr grid-flow-col gap-0.5 rounded-sm p-0.5"),
        children: levels.map((level) => /* @__PURE__ */ jsx("span", {
          "aria-current": level.key === selectedKey ? "true" : undefined,
          className: cn2("px-2 py-1 text-center text-sm", level.key === selectedKey ? "bg-secondary text-foreground" : "text-muted-foreground"),
          children: level.label
        }, level.key))
      }),
      /* @__PURE__ */ jsx(Progress2, {
        "aria-label": "Thinking budget used",
        value: announced(used),
        "aria-valuetext": `${fmt(spent)} of ${fmt(budget)}`
      })
    ]
  });
}

export { ReasoningEffort2 };
