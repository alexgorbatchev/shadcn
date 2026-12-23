import {
  cn2
} from "./chunk-en44w1pn.js";
import {
  ShimmerLabel2
} from "./chunk-228jkv3n.js";

// src/components/assistant-ui/elements/GenerationLoader.tsx
import { jsx, jsxs } from "react/jsx-runtime";
var CELL_SHAPES = {
  dots: "rounded-full",
  squares: "rounded-[1px]",
  rounded: "rounded-[3px]"
};
function GenerationLoader2({
  label,
  tick,
  variant = "dots",
  className,
  ...props
}) {
  const pixelOffset = Math.floor(tick / 3);
  return /* @__PURE__ */ jsxs("div", {
    "data-testid": "GenerationLoader",
    role: "status",
    "data-slot": "generation-loader",
    className: cn2(cn2("flex flex-col items-center gap-4"), className),
    ...props,
    children: [
      /* @__PURE__ */ jsx("div", {
        "aria-hidden": true,
        className: "grid grid-cols-3 gap-1",
        children: Array.from({ length: 9 }, (_, index) => {
          const active = (index * 2 + pixelOffset) % 9 < 3;
          return /* @__PURE__ */ jsx("span", {
            "data-testid": `GenerationLoader--cell-${index}`,
            className: cn2("bg-foreground size-2 transition-opacity duration-300 motion-reduce:transition-none", CELL_SHAPES[variant], active ? "opacity-90" : "opacity-15")
          }, index);
        })
      }),
      /* @__PURE__ */ jsx(ShimmerLabel2, {
        children: label
      })
    ]
  });
}

export { GenerationLoader2 };
