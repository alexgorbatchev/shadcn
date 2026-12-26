import {
  cn2
} from "./chunk-sz57pn6b.js";
import {
  Button2
} from "./chunk-s38pbnez.js";
import {
  ScrollAreaContent2,
  ScrollBar2
} from "./chunk-fefyfnqp.js";
import {
  UserBubble
} from "./chunk-7k4mw693.js";
import {
  paper
} from "./chunk-fw9zexth.js";

// src/components/assistant-ui/elements/ScrollAnchor.tsx
import { ScrollArea as ScrollAreaPrimitive } from "@base-ui/react/scroll-area";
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
  return /* @__PURE__ */ jsxs(ScrollAreaPrimitive.Root, {
    "data-testid": "ScrollAnchor",
    "data-slot": "scroll-anchor",
    className: cn2(cn2(paper, "relative h-64 w-full max-w-sm overflow-hidden rounded-md"), className),
    ...props,
    children: [
      /* @__PURE__ */ jsx(ScrollAreaPrimitive.Viewport, {
        ref: viewportRef,
        role: "log",
        "data-slot": "scroll-area-viewport",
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
        className: "h-full p-panel focus-visible:-outline-offset-2",
        children: /* @__PURE__ */ jsx(ScrollAreaContent2, {
          ref: contentRef,
          className: "flex flex-col gap-2.5",
          style: { minWidth: 0 },
          children: messages.map((message, index) => message.role === "user" ? /* @__PURE__ */ jsx(UserBubble, {
            children: message.text
          }, index) : /* @__PURE__ */ jsx("p", {
            className: "max-w-[85%] self-start text-sm leading-relaxed wrap-break-word",
            children: message.text
          }, index))
        })
      }),
      /* @__PURE__ */ jsx(ScrollBar2, {}),
      !isFollowing && unreadCount > 0 ? /* @__PURE__ */ jsxs(Button2, {
        type: "button",
        size: "sm",
        hitArea: "large",
        onClick: () => onFollowingChange(true),
        className: "absolute bottom-2 left-1/2 -translate-x-1/2",
        children: [
          /* @__PURE__ */ jsx(ArrowDownIcon, {
            "aria-hidden": "true",
            "data-icon": "inline-start"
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
