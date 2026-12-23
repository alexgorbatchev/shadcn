import {
  cn2
} from "./chunk-en44w1pn.js";
import {
  useIsomorphicLayoutEffect
} from "./chunk-1wz92wgg.js";
import {
  labelSwap,
  labelSwapIn,
  labelSwapOut
} from "./chunk-fgmcbtyt.js";

// src/components/assistant-ui/elements/SwapLabel.tsx
import { useRef, useState } from "react";
import { jsx } from "react/jsx-runtime";
function SwapLabel2({ active, children }) {
  const firstLayer = useRef(null);
  const secondLayer = useRef(null);
  const layers = [firstLayer, secondLayer];
  const [width, setWidth] = useState(null);
  useIsomorphicLayoutEffect(() => {
    const target = active === 0 ? firstLayer.current : secondLayer.current;
    if (!target)
      return;
    const measure = () => setWidth(Math.ceil(target.getBoundingClientRect().width));
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(target);
    return () => observer.disconnect();
  }, [active]);
  return /* @__PURE__ */ jsx("span", {
    "data-testid": "SwapLabel",
    style: width === null ? undefined : { width },
    className: "grid overflow-x-clip text-start transition-[width] duration-300 motion-reduce:transition-none",
    children: children.map((layer, index) => /* @__PURE__ */ jsx("span", {
      ref: layers[index],
      "aria-hidden": active !== index,
      className: cn2(labelSwap, active === index ? labelSwapIn : labelSwapOut),
      children: layer
    }, index))
  });
}

export { SwapLabel2 };
