import {
  MarkdownText2
} from "./chunk-a2as268w.js";
import {
  ReasoningRoot3
} from "./chunk-36tr6kpx.js";
import {
  ReasoningTrigger2
} from "./chunk-js3tn8c0.js";
import {
  ReasoningContent2
} from "./chunk-2z0ggk37.js";
import {
  ReasoningText2
} from "./chunk-9k28wmaz.js";
import {
  ReasoningFade2
} from "./chunk-zbh07dwf.js";
import {
  REASONING_ANIMATION_DURATION
} from "./chunk-fw9zexth.js";

// src/components/assistant-ui/native/Reasoning.tsx
import { forwardRef, memo, useCallback, useRef } from "react";
import {
  useScrollLock,
  useAuiState
} from "@assistant-ui/react";
import { jsx, jsxs } from "react/jsx-runtime";
var ReasoningRoot2 = forwardRef(function ReasoningRoot({ onAnimationStart, ...props }, ref) {
  const collapsibleRef = useRef(null);
  const lockScroll = useScrollLock(collapsibleRef, REASONING_ANIMATION_DURATION);
  const handleAnimationStart = useCallback(() => {
    lockScroll();
    onAnimationStart?.();
  }, [lockScroll, onAnimationStart]);
  const composedRef = useCallback((node) => {
    collapsibleRef.current = node;
    if (typeof ref === "function") {
      const setForwardedRef = ref;
      const cleanup = setForwardedRef(node);
      if (typeof cleanup === "function") {
        return () => {
          collapsibleRef.current = null;
          cleanup();
        };
      }
    } else if (ref) {
      ref.current = node;
    }
    return;
  }, [ref]);
  return /* @__PURE__ */ jsx(ReasoningRoot3, {
    ref: composedRef,
    onAnimationStart: handleAnimationStart,
    ...props
  });
});
var Reasoning2 = Object.assign(memo(function Reasoning(_props) {
  return /* @__PURE__ */ jsx(MarkdownText2, {});
}), {
  Root: ReasoningRoot2,
  Trigger: ReasoningTrigger2,
  Content: ReasoningContent2,
  Text: ReasoningText2,
  Fade: ReasoningFade2
});
var ReasoningGroup2 = memo(function ReasoningGroup({
  children,
  startIndex,
  endIndex
}) {
  const isReasoningStreaming = useAuiState((s) => {
    if (s.message.status?.type !== "running")
      return false;
    for (let index = startIndex;index <= endIndex; index++) {
      if (s.message.parts[index]?.status.type === "running")
        return true;
    }
    return false;
  });
  return /* @__PURE__ */ jsxs(ReasoningRoot2, {
    streaming: isReasoningStreaming,
    children: [
      /* @__PURE__ */ jsx(ReasoningTrigger2, {
        active: isReasoningStreaming
      }),
      /* @__PURE__ */ jsx(ReasoningContent2, {
        "aria-busy": isReasoningStreaming,
        children: /* @__PURE__ */ jsx(ReasoningText2, {
          children
        })
      })
    ]
  });
});
ReasoningGroup2.displayName = "ReasoningGroup";

export { ReasoningRoot2, Reasoning2, ReasoningGroup2 };
