import {
  Button2
} from "./chunk-p1sd2xb7.js";
import {
  useAnalyticsCallback
} from "./chunk-7rgee5rs.js";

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
