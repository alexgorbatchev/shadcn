import {
  AnalyticsContext,
  useAnalytics2
} from "../../chunk-r4m2rwnx.js";

// src/components/analytics/AnalyticsProvider.tsx
import { useContext, useLayoutEffect, useRef } from "react";
import { jsx } from "react/jsx-runtime";
"use client";
function AnalyticsProvider({ children, ...configuration }) {
  const parent = useContext(AnalyticsContext);
  const enabled = configuration.enabled !== false && parent?.enabled !== false;
  const current = useRef({ ...configuration, enabled });
  const active = useRef(false);
  const seen = useRef(new WeakMap);
  useLayoutEffect(() => {
    current.current = { ...configuration, enabled };
    active.current = true;
    return () => {
      active.current = false;
    };
  });
  function report(error) {
    try {
      current.current.onError?.(error);
    } catch {}
  }
  function send(event, source) {
    const { enabled = true, transport, filter } = current.current;
    if (!active.current || !enabled)
      return;
    try {
      if (filter && !filter(event))
        return;
      if (source) {
        const names = seen.current.get(source) ?? new Set;
        if (names.has(event.name))
          return;
        names.add(event.name);
        seen.current.set(source, names);
      }
      const result = transport.track(event);
      if (result)
        result.catch(report);
    } catch (error) {
      report(error);
    }
  }
  return /* @__PURE__ */ jsx(AnalyticsContext, {
    value: { enabled, scope: [], properties: {}, send },
    children
  });
}
// src/components/analytics/AnalyticsScope.tsx
import { useContext as useContext2, useLayoutEffect as useLayoutEffect2, useRef as useRef2 } from "react";
import { jsx as jsx2 } from "react/jsx-runtime";
"use client";
function AnalyticsScope({ children, name, properties, enabled = true }) {
  const parent = useContext2(AnalyticsContext);
  const current = useRef2(enabled);
  useLayoutEffect2(() => {
    current.current = enabled;
    return () => {
      current.current = false;
    };
  }, [enabled]);
  function send(event, source) {
    if (current.current)
      parent?.send(event, source);
  }
  return /* @__PURE__ */ jsx2(AnalyticsContext, {
    value: {
      enabled: enabled && parent?.enabled === true,
      scope: [...parent?.scope ?? [], name],
      properties: { ...parent?.properties, ...properties },
      send
    },
    children
  });
}
// src/components/analytics/AnalyticsImpression.tsx
import { useContext as useContext3, useEffect, useEffectEvent, useRef as useRef3, useState } from "react";
import { useRender } from "@base-ui/react/use-render";
"use client";
function AnalyticsImpression({
  analytics,
  component,
  threshold = 0.5,
  durationMs = 1000,
  repeat = false,
  render,
  ref,
  ...props
}) {
  const context = useContext3(AnalyticsContext);
  const enabled = context?.enabled === true && analytics !== false;
  const [element, setElement] = useState(null);
  const hasReported = useRef3(false);
  const track = useAnalytics2(component, analytics);
  const report = useEffectEvent(() => track({ name: "ui.impression" }));
  useEffect(() => {
    if (!element || !enabled)
      return;
    let timer;
    let isIntersecting = false;
    let reportedThisVisit = false;
    function clear() {
      clearTimeout(timer);
      timer = undefined;
    }
    function update() {
      clear();
      if (!isIntersecting || document.visibilityState !== "visible") {
        reportedThisVisit = false;
        return;
      }
      if (reportedThisVisit || hasReported.current && !repeat)
        return;
      timer = setTimeout(() => {
        hasReported.current = true;
        reportedThisVisit = true;
        report();
      }, durationMs);
    }
    const observer = new IntersectionObserver((entries) => {
      const entry = entries[entries.length - 1];
      isIntersecting = Boolean(entry?.isIntersecting && entry.intersectionRatio >= threshold);
      update();
    }, { threshold });
    observer.observe(element);
    document.addEventListener("visibilitychange", update);
    return () => {
      clear();
      observer.disconnect();
      document.removeEventListener("visibilitychange", update);
    };
  }, [element, enabled, threshold, durationMs, repeat]);
  return useRender({ defaultTagName: "div", render, ref: [ref ?? null, setElement], props });
}
export {
  AnalyticsImpression,
  AnalyticsProvider,
  AnalyticsScope,
  useAnalytics2 as useAnalytics
};
