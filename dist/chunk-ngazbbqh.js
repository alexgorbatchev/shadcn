import {
  cn2
} from "./chunk-wz4271k5.js";
import {
  reasoningPreviewContext
} from "./chunk-f8zc8ceg.js";

// src/components/assistant-ui/elements/ReasoningText.tsx
import { useContext, useEffect, useRef } from "react";
import { jsx } from "react/jsx-runtime";
function ReasoningText2({ children, className, ...props }) {
  const isPreview = useContext(reasoningPreviewContext);
  const scrollRef = useRef(null);
  const contentRef = useRef(null);
  useEffect(() => {
    if (!isPreview)
      return;
    const scrollEl = scrollRef.current;
    const contentEl = contentRef.current;
    if (!scrollEl || !contentEl)
      return;
    let pinned = true;
    let lastScrollTop = scrollEl.scrollTop;
    let lastScrollHeight = scrollEl.scrollHeight;
    const isAtBottom = () => Math.abs(scrollEl.scrollHeight - scrollEl.scrollTop - scrollEl.clientHeight) <= 1 || scrollEl.scrollHeight <= scrollEl.clientHeight;
    const pin = () => {
      if (!pinned)
        return;
      scrollEl.scrollTop = scrollEl.scrollHeight;
    };
    const onScroll = () => {
      if (isAtBottom()) {
        pinned = true;
      } else if (scrollEl.scrollTop < lastScrollTop && scrollEl.scrollHeight === lastScrollHeight) {
        pinned = false;
      }
      lastScrollTop = scrollEl.scrollTop;
      lastScrollHeight = scrollEl.scrollHeight;
    };
    pin();
    scrollEl.addEventListener("scroll", onScroll);
    const observer = new ResizeObserver(pin);
    observer.observe(contentEl);
    return () => {
      scrollEl.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, [isPreview]);
  return /* @__PURE__ */ jsx("div", {
    "data-testid": "ReasoningText",
    ref: scrollRef,
    "data-slot": "reasoning-text",
    className: cn2(cn2("aui-reasoning-text relative z-0 max-h-64 overflow-y-auto ps-6 pt-2 pb-2 leading-relaxed text-pretty", "transform-gpu transition-[transform,opacity] ease-[cubic-bezier(0.32,0.72,0,1)]", "motion-reduce:animate-none", "group-data-open/collapsible-content:animate-in", "group-data-closed/collapsible-content:animate-out", "group-data-open/collapsible-content:fade-in-0", "group-data-closed/collapsible-content:fade-out-0", "group-data-open/collapsible-content:slide-in-from-top-4", "group-data-closed/collapsible-content:slide-out-to-top-4", "group-data-open/collapsible-content:blur-in-[2px]", "group-data-closed/collapsible-content:blur-out-[2px]", "group-data-open/collapsible-content:animation-duration-(--animation-duration)", "group-data-closed/collapsible-content:animation-duration-(--animation-duration)"), className),
    ...props,
    children: /* @__PURE__ */ jsx("div", {
      ref: contentRef,
      className: "aui-reasoning-text-content space-y-4",
      children
    })
  });
}

export { ReasoningText2 };
