import {
  clamp,
  announced
} from "./chunk-v8ks0cfq.js";

// src/components/assistant-ui/elements/ShareMeter.tsx
import { jsxs } from "react/jsx-runtime";
function ShareMeter2({
  label,
  percentage,
  valueText,
  tone = "primary",
  size = "default"
}) {
  const value = announced(clamp(percentage, 0, 100));
  return /* @__PURE__ */ jsxs("meter", {
    "data-testid": "ShareMeter",
    "data-slot": "assistant-share-meter",
    "data-tone": tone,
    "data-size": size,
    "aria-label": label,
    "aria-valuetext": valueText,
    min: 0,
    max: 100,
    value,
    children: [
      value,
      "%"
    ]
  });
}

export { ShareMeter2 };
