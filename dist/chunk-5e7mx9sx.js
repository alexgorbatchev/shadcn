import {
  cn2
} from "./chunk-hfz4zr92.js";
import {
  floating
} from "./chunk-4yssm9ne.js";

// src/components/assistant-ui/elements/ComposerMenu.tsx
import { forwardRef, useCallback, useRef } from "react";

// src/components/assistant-ui/hooks/useFitInComposer.ts
import { useLayoutEffect, useState } from "react";
function useFitInComposer(menuRef, align) {
  const [fit, setFit] = useState(null);
  useLayoutEffect(() => {
    const menu = menuRef.current;
    if (!menu)
      return;
    const bounds = menu.closest('[data-slot="composer"]') ?? document.documentElement;
    const measure = () => {
      const parent = menu.offsetParent;
      if (!parent)
        return;
      const { left: min, right: max } = bounds.getBoundingClientRect();
      const left = parent.getBoundingClientRect().left + menu.offsetLeft;
      const width = Math.min(menu.offsetWidth, max - min);
      const shift = Math.max(min - left, Math.min(0, max - left - width));
      setFit((current) => current?.shift === shift && current.maxWidth === max - min ? current : { shift, maxWidth: max - min });
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(bounds);
    observer.observe(menu);
    return () => observer.disconnect();
  }, [menuRef, align]);
  return fit;
}

// src/components/assistant-ui/elements/ComposerMenu.tsx
import { jsx } from "react/jsx-runtime";
var ComposerMenu2 = forwardRef(function ComposerMenu({ open, align = "start", ...props }, ref) {
  const menuRef = useRef(null);
  const fit = useFitInComposer(menuRef, align);
  const composedRef = useCallback((node) => {
    menuRef.current = node;
    if (typeof ref === "function")
      return ref(node);
    if (ref)
      ref.current = node;
    return;
  }, [ref]);
  return /* @__PURE__ */ jsx("div", {
    "data-testid": "ComposerMenu",
    ref: composedRef,
    "data-slot": "composer-menu",
    "data-open": open || undefined,
    inert: !open,
    style: fit ? { maxWidth: fit.maxWidth, translate: `${fit.shift}px 0` } : undefined,
    className: cn2(floating, "absolute bottom-full z-10 mb-2 flex w-72 flex-col gap-0.5 rounded-md p-1.5", align === "start" ? "start-0 origin-bottom-left" : "end-0 origin-bottom-right", "transition-opacity duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none", open ? " opacity-100" : "pointer-events-none opacity-0"),
    ...props
  });
});

export { ComposerMenu2 };
