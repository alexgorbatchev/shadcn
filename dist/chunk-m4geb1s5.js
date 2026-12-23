import {
  useAnalytics2
} from "./chunk-7ny0vyek.js";
import {
  useAnalyticsCallback
} from "./chunk-5mydsjp3.js";

// src/components/analytics/AnalyticsLink.tsx
import { useRender } from "@base-ui/react/use-render";

// src/hooks/useLinkAnalyticsCallback.ts
function useLinkAnalyticsCallback(component, analytics, callback, isRendered) {
  const deferred = useAnalyticsCallback(component, analytics, { name: "ui.activate" }, callback);
  const track = useAnalytics2(component, analytics);
  if (!isRendered)
    return deferred;
  return (event) => {
    callback?.(event);
    if (!event.defaultPrevented)
      track({ name: "ui.activate" }, event.nativeEvent);
  };
}

// src/components/analytics/AnalyticsLink.tsx
function AnalyticsLink({ component, analytics, render, ...props }) {
  const onClick = useLinkAnalyticsCallback(component, analytics, props.onClick, render !== undefined);
  return useRender({ defaultTagName: "a", props: { ...props, onClick }, render });
}

export { useLinkAnalyticsCallback, AnalyticsLink };
