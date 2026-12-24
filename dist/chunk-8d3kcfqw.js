import {
  Meter2,
  MeterTrack2,
  MeterIndicator2
} from "./chunk-r81e178y.js";
import {
  clamp,
  announced
} from "./chunk-v8ks0cfq.js";

// src/components/assistant-ui/elements/ShareMeter.tsx
import { jsx } from "react/jsx-runtime";
var TONE_CLASSES = {
  primary: "bg-primary",
  success: "bg-success",
  warning: "bg-warning",
  destructive: "bg-destructive",
  muted: "bg-muted-foreground"
};
function ShareMeter2({
  label,
  percentage,
  valueText,
  tone = "primary",
  size = "default"
}) {
  return /* @__PURE__ */ jsx(Meter2, {
    "data-testid": "ShareMeter",
    "data-slot": "assistant-share-meter",
    "data-size": size,
    "aria-label": label,
    "aria-valuetext": valueText,
    value: announced(clamp(percentage, 0, 100)),
    className: size === "compact" ? "inline-flex w-16 shrink-0 align-middle" : "w-full",
    children: /* @__PURE__ */ jsx(MeterTrack2, {
      className: size === "compact" ? "bg-input" : undefined,
      children: /* @__PURE__ */ jsx(MeterIndicator2, {
        className: TONE_CLASSES[tone]
      })
    })
  });
}

export { ShareMeter2 };
