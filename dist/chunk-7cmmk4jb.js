import {
  cn2
} from "./chunk-0crpymmr.js";
import {
  reasoningPreviewContext
} from "./chunk-f8zc8ceg.js";
import {
  useIsomorphicLayoutEffect
} from "./chunk-1wz92wgg.js";
import {
  Collapsible2
} from "./chunk-0ak37v66.js";

// src/components/assistant-ui/elements/ReasoningRoot.tsx
import { forwardRef, useCallback, useRef, useState } from "react";
import { cva } from "class-variance-authority";
import { jsx } from "react/jsx-runtime";
var reasoningVariants = cva("aui-reasoning-root mb-panel w-full", {
  variants: {
    variant: {
      outline: "rounded-lg border px-3 py-2",
      ghost: "",
      muted: "bg-muted/50 rounded-lg px-3 py-2"
    }
  },
  defaultVariants: {
    variant: "outline"
  }
});
var ReasoningRoot3 = forwardRef(function ReasoningRoot({
  variant,
  open: controlledOpen,
  onOpenChange: controlledOnOpenChange,
  defaultOpen = false,
  streaming,
  onAnimationStart,
  children,
  className,
  ...props
}, ref) {
  const [initialOpen] = useState(defaultOpen);
  const [userOpen, setUserOpen] = useState(null);
  const isControlled = controlledOpen !== undefined;
  const isOpen = isControlled ? controlledOpen : userOpen ?? (streaming || initialOpen);
  const isPreview = streaming === true && isOpen;
  const prevStreamingRef = useRef(streaming);
  useIsomorphicLayoutEffect(() => {
    if (prevStreamingRef.current === streaming)
      return;
    prevStreamingRef.current = streaming;
    if (!isControlled && userOpen === null && !initialOpen) {
      onAnimationStart?.();
    }
  }, [streaming, isControlled, userOpen, initialOpen, onAnimationStart]);
  const handleOpenChange = useCallback((open) => {
    onAnimationStart?.();
    if (!isControlled) {
      setUserOpen(open);
    }
    controlledOnOpenChange?.(open);
  }, [onAnimationStart, isControlled, controlledOnOpenChange]);
  return /* @__PURE__ */ jsx(reasoningPreviewContext.Provider, {
    value: isPreview,
    children: /* @__PURE__ */ jsx(Collapsible2, {
      "data-testid": "ReasoningRoot",
      role: "group",
      "aria-label": "Reasoning",
      ref,
      "data-slot": "reasoning-root",
      "data-variant": variant,
      open: isOpen,
      onOpenChange: handleOpenChange,
      ...props,
      className: (state) => cn2("group/reasoning-root [--animation-duration:200ms]", reasoningVariants({ variant }), typeof className === "function" ? className(state) : className),
      children
    })
  });
});

export { ReasoningRoot3 };
