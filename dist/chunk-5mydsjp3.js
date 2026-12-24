import {
  useAnalytics2
} from "./chunk-7ny0vyek.js";
import {
  useAnalyticsEnabled
} from "./chunk-8ssktt4b.js";

// src/analytics/analyticsSource.ts
function analyticsSource(value) {
  if (typeof value !== "object" || value === null)
    return;
  if (value instanceof Event)
    return value;
  if ("nativeEvent" in value)
    return analyticsSource(value.nativeEvent);
  if ("event" in value)
    return analyticsSource(value.event);
  return;
}
function isAnalyticsCanceled(value) {
  if (typeof value !== "object" || value === null)
    return false;
  return "isCanceled" in value && value.isCanceled === true || "defaultPrevented" in value && value.defaultPrevented === true;
}
function isAnalyticsProgrammatic(value) {
  return typeof value === "object" && value !== null && (("isUserInteraction" in value) && value.isUserInteraction === false || ("event" in value) && analyticsSource(value.event)?.type === "base-ui");
}

// src/hooks/useAnalyticsCallback.ts
function useAnalyticsCallback(component, analytics, detail, callback) {
  const enabled = useAnalyticsEnabled(analytics);
  const track = useAnalytics2(component, analytics);
  return (...args) => {
    callback?.(...args);
    if (!enabled)
      return;
    if (args.some(isAnalyticsCanceled) || args.some(isAnalyticsProgrammatic))
      return;
    const event = typeof detail === "function" ? detail(...args) : detail;
    const source = args.map(analyticsSource).find((candidate) => candidate !== undefined);
    queueMicrotask(() => {
      if (!args.some(isAnalyticsCanceled))
        track(event, source);
    });
  };
}

export { useAnalyticsCallback };
