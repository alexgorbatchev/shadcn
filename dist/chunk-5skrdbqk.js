import {
  Button2
} from "./chunk-6w7x45f2.js";
import {
  useAnalyticsCallback
} from "./chunk-5mydsjp3.js";

// src/components/analytics/AnalyticsNamedButton.tsx
import { jsx } from "react/jsx-runtime";
function AnalyticsNamedButton({ component, analytics, ...props }) {
  const onClick = useAnalyticsCallback(component, analytics, { name: "ui.activate" }, props.onClick);
  return /* @__PURE__ */ jsx(Button2, {
    ...props,
    analytics: false,
    onClick
  });
}

export { AnalyticsNamedButton };
