import {
  useAnalyticsCallback
} from "./chunk-5mydsjp3.js";

// src/components/analytics/AnalyticsButton.tsx
import { jsx } from "react/jsx-runtime";
function AnalyticsButton({ component, analytics, ...props }) {
  const onClick = useAnalyticsCallback(component, analytics, { name: "ui.activate" }, props.onClick);
  return /* @__PURE__ */ jsx("button", {
    ...props,
    onClick
  });
}

export { AnalyticsButton };
