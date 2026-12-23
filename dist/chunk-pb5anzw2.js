import {
  AnalyticsButton
} from "./chunk-5fcqm47c.js";
import {
  cn2
} from "./chunk-wz4271k5.js";
import {
  paper,
  field,
  inkButton
} from "./chunk-fgmcbtyt.js";

// src/components/assistant-ui/elements/ScrollAnchor.tsx
import { useLayoutEffect, useRef } from "react";
import { ArrowDownIcon } from "lucide-react";
import { jsx, jsxs } from "react/jsx-runtime";
function ScrollAnchor2({
  messages,
  isFollowing,
  unreadCount,
  onFollowingChange,
  className,
  ...props
}) {
  const viewportRef = useRef(null);
  const contentRef = useRef(null);
  const isFollowingRef = useRef(isFollowing);
  useLayoutEffect(() => {
    isFollowingRef.current = isFollowing;
  }, [isFollowing]);
  useLayoutEffect(() => {
    if (!isFollowing)
      return;
    const viewport = viewportRef.current;
    const content = contentRef.current;
    if (!viewport || !content)
      return;
    const follow = () => {
      if (isFollowingRef.current)
        viewport.scrollTo({ top: viewport.scrollHeight });
    };
    follow();
    const observer = new ResizeObserver(follow);
    observer.observe(content);
    return () => observer.disconnect();
  }, [isFollowing, messages.length]);
  return /* @__PURE__ */ jsxs("div", {
    "data-testid": "ScrollAnchor",
    "data-slot": "scroll-anchor",
    className: cn2(cn2(paper, "relative h-64 w-full max-w-sm overflow-hidden rounded-md"), className),
    ...props,
    children: [
      /* @__PURE__ */ jsx("div", {
        ref: viewportRef,
        role: "log",
        "aria-label": "Conversation messages",
        "aria-live": "polite",
        "aria-relevant": "additions text",
        tabIndex: 0,
        onScroll: (event) => {
          const viewport = event.currentTarget;
          const isAtLatest = viewport.scrollHeight - viewport.scrollTop - viewport.clientHeight <= 1;
          isFollowingRef.current = isAtLatest;
          if (isAtLatest !== isFollowing)
            onFollowingChange(isAtLatest);
        },
        className: "h-full overflow-y-auto p-4 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring",
        children: /* @__PURE__ */ jsx("div", {
          ref: contentRef,
          className: "flex flex-col gap-2.5",
          children: messages.map((message, index) => /* @__PURE__ */ jsx("div", {
            className: cn2("max-w-[85%] text-sm leading-relaxed", message.role === "user" ? cn2(field, "self-end rounded-md px-3 py-1.5") : "self-start text-muted-foreground"),
            children: message.text
          }, index))
        })
      }),
      !isFollowing && unreadCount > 0 ? /* @__PURE__ */ jsxs(AnalyticsButton, {
        component: "ScrollAnchor",
        type: "button",
        onClick: () => onFollowingChange(true),
        className: cn2(inkButton, "absolute bottom-2 left-1/2 flex -translate-x-1/2 items-center gap-1 rounded-full px-3 py-1 text-sm"),
        children: [
          /* @__PURE__ */ jsx(ArrowDownIcon, {
            "aria-hidden": "true",
            className: cn2("size-4")
          }),
          unreadCount,
          " new ",
          unreadCount === 1 ? "message" : "messages"
        ]
      }) : null
    ]
  });
}

export { ScrollAnchor2 };
