import {
  AnalyticsButton
} from "./chunk-5fcqm47c.js";

// src/components/assistant-ui/native/FollowupSuggestionsRow.tsx
import { AuiIf, useAuiState, ThreadPrimitive } from "@assistant-ui/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { jsx, jsxs, Fragment } from "react/jsx-runtime";
var FollowupSuggestionsRow = () => {
  const suggestions = useAuiState((s) => s.thread.suggestions);
  const scrollRef = useRef(null);
  const rtlRef = useRef(null);
  const [fades, setFades] = useState({ left: false, right: false });
  const updateFades = useCallback(() => {
    const el = scrollRef.current;
    if (!el)
      return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    const fromStart = Math.abs(el.scrollLeft);
    const rtl = rtlRef.current ??= getComputedStyle(el).direction === "rtl";
    const [left, right] = rtl ? [maxScroll - fromStart, fromStart] : [fromStart, maxScroll - fromStart];
    setFades((prev) => {
      const next = { left: left > 1, right: right > 1 };
      return prev.left === next.left && prev.right === next.right ? prev : next;
    });
  }, []);
  useEffect(() => {
    updateFades();
    const el = scrollRef.current;
    if (!el?.firstElementChild)
      return;
    const observer = new ResizeObserver(updateFades);
    observer.observe(el);
    observer.observe(el.firstElementChild);
    return () => observer.disconnect();
  }, [updateFades]);
  const maskImage = `linear-gradient(to right, ${fades.left ? "transparent, black 32px" : "black"}, ${fades.right ? "black calc(100% - 32px), transparent" : "black"})`;
  return /* @__PURE__ */ jsx("div", {
    ref: scrollRef,
    onScroll: updateFades,
    className: "aui-thread-followup-suggestions -my-1 w-full [scrollbar-width:none] overflow-x-auto py-1 [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden",
    style: { maskImage, WebkitMaskImage: maskImage },
    children: /* @__PURE__ */ jsx("div", {
      className: "mx-auto flex min-h-control-sm w-max items-center gap-2 px-0.5",
      children: suggestions.map((suggestion, idx) => /* @__PURE__ */ jsxs(ThreadPrimitive.Suggestion, {
        prompt: suggestion.prompt,
        send: true,
        render: /* @__PURE__ */ jsx(AnalyticsButton, {
          component: "FollowupSuggestionsRow",
          className: "aui-thread-followup-suggestion border-frame-edge hover:bg-foreground/[0.03] hover:border-foreground/25 rounded-md border px-2.5 py-1 text-sm whitespace-nowrap transition-colors ease-in motion-reduce:transition-none"
        }),
        children: [
          suggestion.title ?? suggestion.prompt,
          suggestion.label && /* @__PURE__ */ jsxs(Fragment, {
            children: [
              " ",
              /* @__PURE__ */ jsx("span", {
                className: "aui-thread-followup-suggestion-label text-muted-foreground ms-1",
                children: suggestion.label
              })
            ]
          })
        ]
      }, idx))
    })
  });
};
function ThreadFollowupSuggestions2() {
  return /* @__PURE__ */ jsx(AuiIf, {
    condition: (s) => !s.thread.isEmpty && !s.thread.isRunning && s.thread.suggestions.length > 0,
    children: /* @__PURE__ */ jsx(FollowupSuggestionsRow, {})
  });
}

export { ThreadFollowupSuggestions2 };
