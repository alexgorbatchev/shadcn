import {
  Meter2,
  MeterTrack2,
  MeterIndicator2
} from "./chunk-9d5qce15.js";
import {
  clamp,
  announced
} from "./chunk-v8ks0cfq.js";

// src/components/assistant-ui/elements/ShareMeter.tsx
import { jsx } from "react/jsx-runtime";
var TONE_CLASSES = {
  primary: "bg-track-primary",
  success: "bg-track-success",
  warning: "bg-track-warning",
  destructive: "bg-track-destructive",
  muted: "bg-track-muted"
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
      children: /* @__PURE__ */ jsx(MeterIndicator2, {
        className: TONE_CLASSES[tone]
      })
    })
  });
}

export { ShareMeter2 };
