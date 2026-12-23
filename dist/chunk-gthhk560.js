import {
  useAnalytics2
} from "./chunk-r4m2rwnx.js";
import {
  useAnalyticsEnabled
} from "./chunk-sngtcwn2.js";

// src/hooks/useAnalyticsInput.ts
import { useLayoutEffect, useRef } from "react";
function useAnalyticsInput(component, analytics, handlers) {
  const enabled = useAnalyticsEnabled(analytics);
  const dirty = useRef(false);
  useLayoutEffect(() => {
    dirty.current = false;
  }, [enabled]);
  const track = useAnalytics2(component, analytics);
  return {
    onChange(event) {
      handlers.onChange?.(event);
      if (enabled && !event.defaultPrevented)
        dirty.current = true;
    },
    onBlur(event) {
      handlers.onBlur?.(event);
      const changed = dirty.current;
      dirty.current = false;
      if (changed && !event.defaultPrevented)
        track({ name: "ui.commit" }, event.nativeEvent);
    }
  };
}

export { useAnalyticsInput };
